const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const root = __dirname;
const port = Number(process.env.PORT || 5500);
const kickToken = process.env.KICK_ACCESS_TOKEN || "";
// Conexión con el mod:
//  - MOD_API_URL: URL del mod que devuelve el tiempo de los jugadores (modo "pull").
//  - MOD_API_TOKEN: token opcional que se manda al mod como "Authorization: Bearer ...".
//  - MOD_PUSH_TOKEN: si el mod prefiere enviar los datos, hace POST /api/time con este token (modo "push").
const modApiUrl = process.env.MOD_API_URL || "";
const modApiToken = process.env.MOD_API_TOKEN || "";
const modPushToken = process.env.MOD_PUSH_TOKEN || "";
const modCacheMs = Number(process.env.MOD_CACHE_MS || 2000);
const dataDir = path.join(root, "data");
const snapshotPath = path.join(dataDir, "time.json");
let modSnapshot = { payload: null, receivedAt: 0 };
let modFetchPromise = null;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png"
};

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(payload));
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        request.destroy();
        reject(new Error("Request body too large"));
      }
    });
    request.on("end", () => resolve(body));
    request.on("error", reject);
  });
}

async function readJsonBody(request) {
  const body = await readRequestBody(request);
  if (!body) return {};
  return JSON.parse(body);
}

function ensureDataDir() {
  fs.mkdirSync(dataDir, { recursive: true });
}

function loadSnapshot() {
  try {
    modSnapshot = JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
  } catch (error) {
    modSnapshot = { payload: null, receivedAt: 0 };
  }
}

function saveSnapshot(payload) {
  modSnapshot = { payload, receivedAt: Date.now() };
  ensureDataDir();
  fs.writeFile(snapshotPath, JSON.stringify(modSnapshot), () => {});
}

function getBearerToken(request) {
  const authorization = request.headers.authorization || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : "";
}

async function pullFromMod() {
  const headers = { Accept: "application/json" };
  if (modApiToken) headers.Authorization = `Bearer ${modApiToken}`;
  const response = await fetch(modApiUrl, { headers, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`El mod respondió ${response.status}`);
  saveSnapshot(await response.json());
}

async function handleTimeGet(request, response) {
  const isFresh = Date.now() - modSnapshot.receivedAt < modCacheMs;

  if (modApiUrl && !isFresh) {
    // Una sola petición al mod aunque haya muchos visitantes a la vez.
    modFetchPromise = modFetchPromise || pullFromMod().finally(() => { modFetchPromise = null; });
    try {
      await modFetchPromise;
    } catch (error) {
      if (!modSnapshot.payload) {
        sendJson(response, 502, { ok: false, error: error.message });
        return;
      }
    }
  }

  if (!modSnapshot.payload) {
    sendJson(response, 503, { ok: false, error: "Todavía no hay datos del mod" });
    return;
  }

  // Antigüedad de los datos: la web la usa para compensar el retraso y avisar si el mod dejó de enviar.
  response.setHeader("X-Mod-Age-Ms", String(Math.max(0, Date.now() - modSnapshot.receivedAt)));
  response.setHeader("Access-Control-Expose-Headers", "X-Mod-Age-Ms");
  sendJson(response, 200, modSnapshot.payload);
}

async function handleTimePush(request, response) {
  if (!modPushToken || getBearerToken(request) !== modPushToken) {
    sendJson(response, 401, { ok: false, error: "Token inválido" });
    return;
  }

  try {
    saveSnapshot(await readJsonBody(request));
    sendJson(response, 200, { ok: true });
  } catch (error) {
    sendJson(response, 400, { ok: false, error: "JSON inválido" });
  }
}

function normalizeKickPayload(payload) {
  const data = Array.isArray(payload?.data) ? payload.data[0] : payload?.data || payload;
  const livestream = data?.livestream || data?.stream || data?.current_livestream;

  return {
    ok: true,
    is_live: Boolean(data?.is_live || livestream?.is_live || livestream?.id || livestream?.session_title),
    title: livestream?.session_title || livestream?.title || data?.stream_title || "",
    viewer_count: livestream?.viewer_count || livestream?.viewers || data?.viewer_count || 0
  };
}

async function requestJson(url, headers = {}) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`Kick responded ${response.status}`);
  return response.json();
}

async function handleKickLive(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const channel = String(url.searchParams.get("channel") || "").replace(/[^a-zA-Z0-9_-]/g, "");

  if (!channel) {
    sendJson(response, 400, { ok: false, error: "Missing channel" });
    return;
  }

  const kickHeaders = {
    Accept: "application/json",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  };

  try {
    if (kickToken) {
      const payload = await requestJson(`https://api.kick.com/public/v1/channels/${channel}`, {
        ...kickHeaders,
        Authorization: `Bearer ${kickToken}`
      });
      sendJson(response, 200, normalizeKickPayload(payload));
      return;
    }

    const payload = await requestJson(`https://kick.com/api/v2/channels/${channel}`, kickHeaders);
    sendJson(response, 200, normalizeKickPayload(payload));
  } catch (error) {
    sendJson(response, 200, { ok: true, is_live: false, title: "", viewer_count: 0 });
  }
}

// ---------- Skins de Minecraft desde Mojang ----------
// GET /api/skin/<nombre o uuid> devuelve el PNG de la skin actual, pedido a la API oficial de Mojang.
// Los servicios públicos (mc-heads, minotar…) a veces dan skins viejas o la de Steve; esto no.
// Se guarda en memoria 6 h (los fallos, 15 min) para no pasar del límite de peticiones de Mojang.

const SKIN_TTL_MS = 6 * 60 * 60 * 1000;
const SKIN_FAIL_TTL_MS = 15 * 60 * 1000;
const skinCache = new Map();
const skinInFlight = new Map();

async function fetchMojangSkin(id) {
  const signal = () => AbortSignal.timeout(8000);
  let uuid = id.replace(/-/g, "");
  if (!/^[0-9a-f]{32}$/i.test(uuid)) {
    const profile = await fetch(`https://api.mojang.com/users/profiles/minecraft/${encodeURIComponent(id)}`, { signal: signal() });
    if (!profile.ok) return null;
    uuid = (await profile.json()).id;
    if (!uuid) return null;
  }
  const session = await fetch(`https://sessionserver.mojang.com/session/minecraft/profile/${uuid}`, { signal: signal() });
  if (!session.ok) return null;
  const property = ((await session.json()).properties || []).find((item) => item.name === "textures");
  if (!property) return null;
  const textures = JSON.parse(Buffer.from(property.value, "base64").toString("utf8")).textures || {};
  const skinUrl = textures.SKIN && textures.SKIN.url;
  // Sin skin propia: que el navegador use su respaldo.
  if (!skinUrl) return null;
  const image = await fetch(skinUrl.replace(/^http:/, "https:"), { signal: signal() });
  if (!image.ok) return null;
  return Buffer.from(await image.arrayBuffer());
}

async function handleSkin(request, response, pathname) {
  const id = decodeURIComponent(pathname.slice("/api/skin/".length));
  if (!/^[A-Za-z0-9_]{1,16}$/.test(id) && !/^[0-9a-fA-F-]{32,36}$/.test(id)) {
    sendJson(response, 400, { ok: false, error: "Nombre inválido" });
    return;
  }
  const key = id.toLowerCase();
  const cached = skinCache.get(key);
  let png = cached && Date.now() - cached.at < (cached.png ? SKIN_TTL_MS : SKIN_FAIL_TTL_MS) ? cached.png : undefined;

  if (png === undefined) {
    if (!skinInFlight.has(key)) {
      skinInFlight.set(key, fetchMojangSkin(id)
        .catch(() => null)
        .then((result) => {
          if (skinCache.size > 1000) skinCache.clear();
          skinCache.set(key, { at: Date.now(), png: result });
          return result;
        })
        .finally(() => skinInFlight.delete(key)));
    }
    png = await skinInFlight.get(key);
  }

  if (!png) {
    response.writeHead(404, { "Cache-Control": "public, max-age=600" });
    response.end();
    return;
  }
  response.writeHead(200, {
    "Content-Type": "image/png",
    "Content-Length": png.length,
    "Cache-Control": "public, max-age=3600"
  });
  response.end(png);
}

function serveStatic(request, response) {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const decodedPath = decodeURIComponent(requestUrl.pathname);
  const routePath = decodedPath === "/" ? "index.html" : decodedPath;
  const filePath = path.normalize(path.join(root, routePath));

  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }

    response.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
    response.end(content);
  });
}

const server = http.createServer((request, response) => {
  if (request.method === "OPTIONS") {
    sendJson(response, 200, { ok: true });
    return;
  }

  const pathname = request.url.split("?")[0];

  if (request.method === "GET" && pathname === "/healthz") {
    sendJson(response, 200, { ok: true, has_data: Boolean(modSnapshot.payload) });
    return;
  }

  if (request.method === "GET" && pathname === "/api/time") {
    handleTimeGet(request, response);
    return;
  }

  if (request.method === "POST" && pathname === "/api/time") {
    handleTimePush(request, response);
    return;
  }

  if (request.method === "GET" && pathname.startsWith("/api/skin/")) {
    handleSkin(request, response, pathname).catch(() => {
      if (!response.headersSent) sendJson(response, 500, { ok: false });
    });
    return;
  }

  if (request.url.startsWith("/api/kick-live")) {
    handleKickLive(request, response);
    return;
  }

  serveStatic(request, response);
});

loadSnapshot();

server.listen(port, process.env.HOST || "127.0.0.1", () => {
  console.log(`Paella Nation In Time en http://127.0.0.1:${port}`);
  console.log(modApiUrl ? `Leyendo tiempo del mod: ${modApiUrl}` : "MOD_API_URL no configurada: esperando POST /api/time del mod");
});
