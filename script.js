// Participantes de Paella Nation In Time por zona (1 = ricos, 2 = media, 3 = pobre).
// Datos sacados de "PROYECTO PAELLA IN TIME - INVITADOS.pdf" y del evento anterior.
// minecraftName: nombre en el servidor. aliases: otros nombres (IG, Twitch, Kick, TikTok); la web
// también los usa para reconocer al jugador cuando el mod manda su nombre de Minecraft.
const creators = [
  // ---- Zona 1 · Ricos ----
  {"id": 1, "zone": 1, "name": "harimsito_xd", "minecraftName": "Harimsito_XD", "streamPlatform": "kick", "streamName": "harimsito-xd", "aliases": ["harimsito-xd", "harimsito_xd"]},
  {"id": 2, "zone": 1, "name": "ValentinaRogil", "streamName": "valentinarogil", "aliases": ["ValentinaRogil", "valentinarogil"]}, // falta nombre de Minecraft
  {"id": 3, "zone": 1, "name": "soypiini", "minecraftName": "soypiini", "streamName": "soypiini", "aliases": ["Soypiini"]},
  {"id": 4, "zone": 1, "name": "xeljota", "minecraftName": "xElJota", "streamName": "xeljota", "aliases": ["xeljota"]},
  {"id": 5, "zone": 1, "name": "Ari_Escamilla", "minecraftName": "Ariiwoky", "streamName": "ari_escamilla", "aliases": ["Ari_Escamilla", "Ariiwoky"]},
  {"id": 6, "zone": 1, "name": "Bambirini", "minecraftName": "Bambirinii", "streamName": "bambirini", "aliases": ["Bambirini", "bambirini", "bambirini1", "bambiriniii"]},
  {"id": 7, "zone": 1, "name": "the_bori__", "minecraftName": "THEBORII", "streamPlatform": "tiktok", "streamName": "thebori", "aliases": ["the_bori__", "thebori", "THEBORII"]},
  {"id": 8, "zone": 1, "name": "simple_ianx", "minecraftName": "X_ianx_X", "streamName": "simple_ianx", "aliases": ["simple_ianx"]},
  {"id": 9, "zone": 1, "name": "papikayll", "minecraftName": "papikayl", "streamName": "papikayl_", "aliases": ["papikayl_", "papikayll"]},
  {"id": 10, "zone": 1, "name": "matcrash15", "minecraftName": "Matcrash_15", "streamName": "Matcrash_15", "aliases": ["Matcrash_15", "matcrash15"]},
  {"id": 11, "zone": 1, "name": "frank_gamer.20", "minecraftName": "Frank_Gamer", "streamPlatform": "kick", "streamName": "frank-gamer19", "aliases": ["frank-gamer19", "frank_gamer.20"]},
  {"id": 12, "zone": 1, "name": "sompra.ez", "streamName": "elsompra", "aliases": ["elsompra", "sompra.ez", "sompraez"]}, // falta nombre de Minecraft
  {"id": 13, "zone": 1, "name": "litrphof", "streamName": "litrph", "aliases": ["litrph", "litrphof", "litrphtwitch"]}, // falta nombre de Minecraft
  {"id": 14, "zone": 1, "name": "svkotto", "minecraftName": "Svkinho", "streamName": "svkottoo", "aliases": ["svkotto", "svkottoo"]},
  {"id": 15, "zone": 1, "name": "Ivaneofi", "minecraftName": "ivaneofi", "streamName": "ivaneofi", "aliases": ["Ivaneofi"]},
  {"id": 16, "zone": 1, "name": "luisdjg_", "minecraftName": "LuisDJG", "streamName": "luisdjg_", "aliases": ["luisdjg_"]},
  {"id": 17, "zone": 1, "name": "zitrocol", "minecraftName": "ZitroCOL", "streamName": "zitrocol", "aliases": ["ZitroSSJ", "zitro.clips"]},
  {"id": 18, "zone": 1, "name": "elshark__", "minecraftName": "ElShark_", "streamPlatform": "kick", "streamName": "elshark", "aliases": ["elshark", "elshark__"]},
  // ---- Zona 2 · Media ----
  {"id": 19, "zone": 2, "name": "valenpeach", "streamName": "valenpeach", "aliases": ["valenpeach"]}, // falta nombre de Minecraft
  {"id": 20, "zone": 2, "name": "keri_tv", "minecraftName": "keri_tv", "streamName": "keri_tv", "aliases": ["keri_tv", "xKERI_TVx"]},
  {"id": 21, "zone": 2, "name": "_el_koshi", "minecraftName": "Elkoyi95", "streamName": "el_koyi", "aliases": ["_el_koshi", "el_koyi", "thekoyi", "Elkoyi95"]},
  {"id": 22, "zone": 2, "name": "simonardila", "minecraftName": "Simonardila", "streamName": "simonardila", "aliases": ["simonardila"]},
  {"id": 23, "zone": 2, "name": "lgalea_", "streamName": "l_galea", "aliases": ["l-galea", "l_galea", "lgalea_"], "minecraftName": "L_Galea"},
  {"id": 24, "zone": 2, "name": "photis._", "minecraftName": "TTVPhotis", "streamName": "phootis", "aliases": ["phootis", "photis._"]},
  {"id": 25, "zone": 2, "name": "fayber_7", "minecraftName": "Fayber_7", "streamName": "fayber_7", "aliases": ["atePlay", "fateplay", "fayber_7"]},
  {"id": 26, "zone": 2, "name": "carlogato_", "minecraftName": "CarloGato", "streamPlatform": "kick", "streamName": "CarloGato", "aliases": ["CarloGato", "CarloGato_", "carlogato_"]},
  {"id": 27, "zone": 2, "name": "kelosg7", "minecraftName": "KelosG7s", "streamName": "kelosg7", "aliases": ["kelosg7"]},
  {"id": 28, "zone": 2, "name": "MilzyVT", "minecraftName": "MilzyVT", "streamName": "milzyvt", "aliases": ["milzyvt", "milzyvtuber"]},
  {"id": 29, "zone": 2, "name": "nicole_pumm", "minecraftName": "nicole_pumm", "streamName": "nicole_pumm", "aliases": ["nicole_pumm"]},
  {"id": 30, "zone": 2, "name": "sandia.enjoyer", "minecraftName": "saaandia", "streamName": "sandia_enjoyer", "aliases": ["sandia.enjoyer", "sandia_enjoyer"]},
  {"id": 31, "zone": 2, "name": "luna_xfs04", "streamPlatform": "kick", "streamName": "luna-xfs04", "aliases": ["luna_xfs04"]}, // falta nombre de Minecraft
  {"id": 32, "zone": 2, "name": "grena__rd", "minecraftName": "grena_rd", "streamPlatform": "kick", "streamName": "grena-rd", "aliases": ["grena__rd"]},
  {"id": 33, "zone": 2, "name": "mrgolden.20", "streamName": "mrgolden20", "aliases": ["mrgolden.20", "mrgolden20"]}, // falta nombre de Minecraft
  {"id": 34, "zone": 2, "name": "barbiediosa9", "streamName": "barbiediosa", "aliases": ["barbiediosa", "barbiediosa9"]}, // falta nombre de Minecraft
  {"id": 35, "zone": 2, "name": "lapecosagg", "streamName": "lapecosagg", "aliases": ["lapecosagg"]}, // falta nombre de Minecraft
  {"id": 36, "zone": 2, "name": "sutd33", "minecraftName": "sutd33", "streamName": "sutd33", "aliases": []},
  // ---- Zona 3 · Pobre ----
  {"id": 37, "zone": 3, "name": "SrDadaTV", "minecraftName": "SrDadaTV", "streamName": "SrDadaTV", "aliases": ["SrDadaTV"]},
  {"id": 38, "zone": 3, "name": "valdrocck", "streamName": "valdrocck", "aliases": ["valdrocck", "valdrocckofic"]}, // falta nombre de Minecraft
  {"id": 39, "zone": 3, "name": "josueee_ry", "aliases": ["josueee_ry"]}, // falta nombre de Minecraft
  {"id": 40, "zone": 3, "name": "javiamf", "minecraftName": "javiamf", "streamName": "javiamf", "aliases": ["javiamf"]},
  {"id": 41, "zone": 3, "name": "lara.daniel___", "minecraftName": "d4ni_jr", "streamName": "d4ni_jr", "aliases": ["d4ni_jr", "lara.daniel___"]},
  {"id": 42, "zone": 3, "name": "Shustine", "minecraftName": "Shustineuwu", "streamName": "shustineuwu", "aliases": ["Shustine", "shustineuwu"]},
  {"id": 43, "zone": 3, "name": "ishadownplay", "minecraftName": "iShadowMC", "streamName": "ishadownplay", "aliases": ["ishadownplay", "iShadownplay"]},
  {"id": 44, "zone": 3, "name": "ouroflamel", "streamName": "ouroflamel", "aliases": ["ouroflamel"]}, // falta nombre de Minecraft
  {"id": 45, "zone": 3, "name": "copitocosplay", "streamName": "CopitoSan", "aliases": ["CopitoSan", "copitocosplay"]}, // falta nombre de Minecraft
  {"id": 46, "zone": 3, "name": "mishellgomeez", "minecraftName": "MishellGomez", "streamName": "mishellgomez", "aliases": ["Mishell", "mishellgomeez", "mishellgomez"]},
  {"id": 47, "zone": 3, "name": "malgwastaken", "minecraftName": "Mal_G", "streamName": "mal_g", "aliases": ["mal_g", "malgwastaken"]},
  {"id": 48, "zone": 3, "name": "ekco01", "minecraftName": "Ekco01", "streamName": "ekco_01", "aliases": ["ekco01", "ekco_01"]},
  {"id": 49, "zone": 3, "name": "Abdara", "minecraftName": "abdara", "streamName": "abdara12", "aliases": ["Abdara", "abdara.12", "abdara12"]},
  {"id": 50, "zone": 3, "name": "fefoneitor6", "minecraftName": "fefoneitor", "streamName": "fefoneitor", "aliases": ["fefoneitor6"]},
  {"id": 51, "zone": 3, "name": "Rouzbel", "minecraftName": "Rouzbel", "streamName": "Rouzbel_", "aliases": ["Rouzbel1", "rouzbel1"]},
  {"id": 52, "zone": 3, "name": "Mike", "minecraftName": "6MrMike9", "streamPlatform": "tiktok", "streamName": "6torres9", "aliases": ["6Mrmike9", "6torres9", "Mike"]},
  {"id": 53, "zone": 3, "name": "electroinsanity", "minecraftName": "Electrolnsanity", "streamName": "electroinsanity", "aliases": ["electroinsanity"]},
  {"id": 54, "zone": 3, "name": "LitDeivi", "minecraftName": "LitDeivi", "streamName": "litdeivi", "aliases": ["litdeivi", "litdeivi_"]},
  // Registrados después en la whitelist.
  {"id": 55, "zone": 2, "name": "RaiGamess", "minecraftName": "RaiGamess", "streamName": "raigamess", "aliases": ["RaiGamess"]},
  {"id": 56, "zone": 1, "name": "Santiibuxi", "minecraftName": "Santiibuxi", "streamName": "santiibuxi", "aliases": ["Santi", "santiibuxi"]},
  {"id": 58, "zone": 1, "name": "Yuuka999", "minecraftName": "Yuuka999", "aliases": ["Yuuka", "yuuka999"]},
  {"id": 59, "zone": 3, "name": "elcheloos", "minecraftName": "elcheloos", "streamName": "elcheloos", "aliases": ["elcheloos"]},
  {"id": 60, "zone": 2, "name": "darkiuns", "minecraftName": "soydarkiuns", "streamName": "darkiuns", "aliases": ["darkiuns", "soydarkiuns"]},
  {"id": 61, "zone": 3, "name": "zTiick_", "minecraftName": "zTiick_", "streamName": "ztick", "aliases": ["ztick", "ztiick"]},
];

// ---------- Utilidades heredadas del tracker original ----------
function makeTwitchSlug(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "");
}

function streamUrl(player) {
  if (player.streamPlatform === "kick") return `https://kick.com/${player.streamName}`;
  if (player.streamPlatform === "tiktok") return `https://www.tiktok.com/@${player.streamName}`;
  return `https://www.twitch.tv/${player.streamName}`;
}

function streamPlatformLabel(player) {
  if (player.streamPlatform === "kick") return "Kick";
  if (player.streamPlatform === "tiktok") return "TikTok";
  return "Twitch";
}

function normalizeStaticPlayerKey(value) {
  return String(value).trim().toLowerCase();
}

function matchesStaticPlayer(player, values) {
  const keys = [
    player.id,
    player.name,
    player.minecraftName,
    player.twitchName,
    player.streamName
  ].filter((value) => value !== undefined && value !== null);

  return values.some((value) => {
    if (typeof value === "number") return player.id === value;

    const normalizedValue = normalizeStaticPlayerKey(value);
    return keys.some((key) => normalizeStaticPlayerKey(key) === normalizedValue);
  });
}

function makePalette(name, id) {
  const seed = [...name].reduce((sum, char) => sum + char.charCodeAt(0), id * 17);
  const skins = ["#9d6b4f", "#b47a5e", "#d09a75", "#6f4938", "#e0b08d", "#8a5f4a"];
  const hairs = ["#1b1713", "#3b2517", "#6b3b17", "#e09d26", "#f5f5f5", "#111827", "#5b2b83"];
  const eyes = ["#202426", "#1f67ff", "#22ffaa", "#8f3dff", "#ff2b4f", "#f2f2f2"];

  return {
    skin: skins[seed % skins.length],
    hair: hairs[(seed * 3) % hairs.length],
    eye: eyes[(seed * 5) % eyes.length],
    accent: seed % 4 === 0 ? "#23ff86" : seed % 4 === 1 ? "#ff234f" : seed % 4 === 2 ? "#ff9e2f" : "#ffffff",
    shadow: "rgba(0, 0, 0, 0.22)"
  };
}

function avatarPattern(player) {
  const { skin, hair, eye, accent, shadow } = player.palette;
  const hasMask = player.id % 9 === 0;
  const hasHood = player.id % 11 === 0;
  const hasGlow = player.id % 5 === 0;
  const hairline = player.id % 3;
  const pixels = Array(64).fill(skin);

  const set = (indexes, color) => indexes.forEach((index) => pixels[index] = color);

  set([0, 1, 2, 3, 4, 5, 6, 7], hair);
  set(hairline === 0 ? [8, 9, 10, 11, 12, 13] : hairline === 1 ? [8, 9, 10, 14, 15] : [8, 9, 14, 15], hair);
  set([16, 23, 24, 31], darken(skin));
  set([26, 29], eye);
  set([27, 28], hasGlow ? accent : "#f7f7f7");
  set([34, 35, 36, 37], shadow);
  set([43, 44], darken(skin));
  set([50, 51, 52, 53], darken(skin));

  if (hasMask) {
    set([16, 17, 18, 19, 20, 21, 22, 23, 24, 31, 32, 39], "#101413");
    set([27, 28], accent);
  }

  if (hasHood) {
    set([0, 1, 2, 5, 6, 7, 8, 15, 16, 23, 24, 31, 32, 39, 40, 47], accent);
  }

  if (player.id % 7 === 0) {
    set([2, 3, 4, 10, 11, 12], "#f1f1f1");
  }

  return pixels;
}

function darken(color) {
  if (color.startsWith("rgba")) return color;
  const value = color.replace("#", "");
  const rgb = [0, 2, 4].map((start) => Math.max(0, parseInt(value.slice(start, start + 2), 16) - 32));
  return `rgb(${rgb.join(",")})`;
}

function renderPixelAvatar(avatar, player) {
  avatar.classList.add("is-pixel");
  avatar.classList.remove("has-skin-texture");
  avatar.replaceChildren();

  avatarPattern(player).forEach((color) => {
    const pixel = document.createElement("span");
    pixel.className = "px";
    pixel.style.background = color;
    avatar.append(pixel);
  });
}

function avatarUrls(player) {
  if (player.minecraftUuid) {
    return [
      `https://crafthead.net/cube/${player.minecraftUuid}/128`,
      `https://crafthead.net/helm/${player.minecraftUuid}/128`,
      `https://crafatar.com/avatars/${player.minecraftUuid}?size=128&overlay`,
      `https://crafthead.net/avatar/${player.minecraftUuid}/128`,
      `https://api.mcheads.org/head/${encodeURIComponent(player.minecraftName)}/128`
    ];
  }

  const name = encodeURIComponent(player.minecraftName);
  return [
    `https://minotar.net/helm/${name}/128`,
    `https://crafthead.net/avatar/${name}/128`,
    `https://mc-heads.net/avatar/${name}/128.png`,
    `https://api.mcheads.org/head/${name}/128`,
    `https://visage.surgeplay.com/face/128/${name}`
  ];
}

// ---------- Cara con las dos capas de la skin ----------
// Se descarga la skin completa y se dibuja la cara base y, encima, la segunda capa
// (pelo, gorros, gafas) un poco más grande y con sombra, para que se vea en relieve.

const skinCache = new Map();

function skinUrls(player) {
  const id = encodeURIComponent(player.minecraftUuid || player.minecraftName);
  // Primero nuestro servidor, que la pide directamente a Mojang (siempre la skin actual).
  // Los servicios públicos quedan de respaldo: a veces dan skins viejas o la de Steve.
  return [
    `/api/skin/${id}?v=2`,
    `https://minotar.net/skin/${id}`,
    `https://crafthead.net/skin/${id}`,
    `https://mc-heads.net/skin/${id}`
  ];
}

function loadSkin(player) {
  const key = String(player.minecraftUuid || player.minecraftName || "").toLowerCase();
  if (!key) return Promise.reject(new Error("sin nombre"));
  if (!skinCache.has(key)) {
    const urls = skinUrls(player);
    skinCache.set(key, new Promise((resolve, reject) => {
      const tryUrl = (index) => {
        if (index >= urls.length) {
          reject(new Error("sin skin"));
          return;
        }
        const image = new Image();
        image.crossOrigin = "anonymous";
        image.decoding = "async";
        image.onload = () => (image.naturalWidth === 64 && image.naturalHeight >= 32 ? resolve(prepareSkin(image)) : tryUrl(index + 1));
        image.onerror = () => tryUrl(index + 1);
        image.src = urls[index];
      };
      tryUrl(0);
    }));
  }
  return skinCache.get(key);
}

// Decide si la segunda capa se dibuja: si está vacía, o es una skin antigua (64x32)
// con esa zona totalmente opaca (Minecraft tampoco la muestra), solo se pinta la cara base.
function prepareSkin(image) {
  let hasOverlay = true;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 8;
    canvas.height = 8;
    const context = canvas.getContext("2d");
    context.drawImage(image, 40, 8, 8, 8, 0, 0, 8, 8);
    const data = context.getImageData(0, 0, 8, 8).data;
    let opaque = 0;
    let visible = 0;
    for (let index = 3; index < data.length; index += 4) {
      if (data[index] > 0) visible += 1;
      if (data[index] === 255) opaque += 1;
    }
    hasOverlay = visible > 0 && !(image.naturalHeight === 32 && opaque === 64);
  } catch {
    hasOverlay = true;
  }
  return { image, hasOverlay };
}

function drawLayeredHead(canvas) {
  const skin = canvas.skin;
  const size = Math.round(canvas.parentElement?.getBoundingClientRect().width || 0);
  if (!skin || !size) return;
  const ratio = Math.max(1, Math.round(window.devicePixelRatio || 1));
  canvas.width = size * ratio;
  canvas.height = size * ratio;
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.imageSmoothingEnabled = false;

  // Cada píxel de la capa exterior mide "unit"; los de la base, un píxel de pantalla menos.
  const unit = Math.max(2, Math.floor(size / 8));
  const outer = unit * 8;
  const base = skin.hasOverlay ? (unit - 1) * 8 : outer;
  const outerAt = (size - outer) / 2;
  const baseAt = (size - base) / 2;

  context.drawImage(skin.image, 8, 8, 8, 8, baseAt, baseAt, base, base);
  if (skin.hasOverlay) {
    context.shadowColor = "rgba(0, 0, 0, 0.55)";
    context.shadowBlur = unit * 0.7;
    context.shadowOffsetY = unit * 0.3;
    context.drawImage(skin.image, 40, 8, 8, 8, outerAt, outerAt, outer, outer);
  }
}

const headResizeObserver = "ResizeObserver" in window
  ? new ResizeObserver((entries) => entries.forEach((entry) => {
    const canvas = entry.target.querySelector("canvas.layered-head");
    if (canvas) drawLayeredHead(canvas);
  }))
  : null;

function upgradeToLayeredHead(avatar, player) {
  const token = Symbol("head");
  avatar.headToken = token;
  loadSkin(player).then((skin) => {
    if (avatar.headToken !== token) return;
    const canvas = document.createElement("canvas");
    canvas.className = "layered-head";
    canvas.skin = skin;
    avatar.classList.remove("is-pixel", "has-skin-texture");
    avatar.replaceChildren(canvas);
    drawLayeredHead(canvas);
    headResizeObserver?.observe(avatar);
  }).catch(() => {
    // Si no hay skin se queda la cara normal que ya se estaba mostrando.
  });
}

// ---------- Cabeza en cubo 3D (podio) ----------
// Las seis caras de la cabeza salen de la skin; la segunda capa es otro cubo un poco más grande.
// Coordenadas de cada cara en la skin: [x, y] de un cuadrado de 8x8.
const HEAD_FACES = {
  front: [8, 8], back: [24, 8], right: [0, 8], left: [16, 8], top: [8, 0], bottom: [16, 0]
};
const HAT_OFFSET = 32;

function buildCube(skin, offsetX, className) {
  const cube = document.createElement("div");
  cube.className = `head-cube ${className}`;
  Object.entries(HEAD_FACES).forEach(([side, [x, y]]) => {
    const face = document.createElement("canvas");
    face.className = `head-face head-${side}`;
    face.width = 8;
    face.height = 8;
    const context = face.getContext("2d");
    context.imageSmoothingEnabled = false;
    context.drawImage(skin.image, x + offsetX, y, 8, 8, 0, 0, 8, 8);
    cube.append(face);
  });
  return cube;
}

function renderHead3D(avatar, player) {
  // Mientras carga la skin se ve la cara normal.
  renderMinecraftHead(avatar, player);
  const token = Symbol("head3d");
  avatar.headToken = token;
  loadSkin(player).then((skin) => {
    if (avatar.headToken !== token) return;
    const head = document.createElement("div");
    head.className = "head-3d";
    head.append(buildCube(skin, 0, "is-base"));
    if (skin.hasOverlay) head.append(buildCube(skin, HAT_OFFSET, "is-hat"));
    // Cada cabeza empieza en un punto distinto del giro.
    head.style.animationDelay = `${-Math.random() * 8}s`;
    avatar.classList.remove("is-pixel", "has-skin-texture");
    avatar.classList.add("has-head-3d");
    avatar.replaceChildren(head);
  }).catch(() => {
    // Sin skin se queda la cara plana.
  });
}

function renderMinecraftHead(avatar, player) {
  if (player.skinTexture) {
    renderSkinTexture(avatar, player);
    return;
  }

  upgradeToLayeredHead(avatar, player);
  avatar.classList.remove("is-pixel");
  avatar.classList.remove("has-skin-texture");
  avatar.replaceChildren();

  const image = document.createElement("img");
  const urls = avatarUrls(player);
  let urlIndex = 0;

  image.alt = "";
  image.decoding = "async";
  image.loading = "lazy";
  image.src = urls[urlIndex];
  image.addEventListener("error", () => {
    // Ya se sustituyó por la cara con capas.
    if (!image.isConnected) return;
    urlIndex += 1;

    if (urlIndex < urls.length) {
      image.src = urls[urlIndex];
      return;
    }

    renderPixelAvatar(avatar, player);
  });
  avatar.append(image);
}

function renderSkinTexture(avatar, player) {
  avatar.classList.remove("is-pixel");
  avatar.classList.add("has-skin-texture");
  avatar.replaceChildren();

  const skinHead = document.createElement("div");
  const base = document.createElement("img");
  const overlay = document.createElement("img");

  skinHead.className = "skin-head";
  base.className = "skin-layer skin-base";
  overlay.className = "skin-layer skin-overlay";
  base.alt = "";
  overlay.alt = "";
  base.decoding = "async";
  overlay.decoding = "async";
  base.loading = "lazy";
  overlay.loading = "lazy";
  base.src = player.skinTexture;
  overlay.src = player.skinTexture;
  base.addEventListener("error", () => {
    player.skinTexture = "";
    renderMinecraftHead(avatar, player);
  }, { once: true });

  skinHead.append(base, overlay);
  avatar.append(skinHead);
}

async function fetchText(url, options = {}) {
  const { timeoutMs = 12000, ...fetchOptions } = options;
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  const response = await fetch(url, {
    cache: "no-store",
    ...fetchOptions,
    signal: controller.signal,
    headers: {
      "Accept": "text/plain, application/json;q=0.9, */*;q=0.8",
      ...(fetchOptions.headers || {})
    }
  });
  window.clearTimeout(timeoutId);

  if (!response.ok) return null;
  return response.text();
}

function parseJsonPayload(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    const objectStart = text.indexOf("{");
    const arrayStart = text.indexOf("[");
    const starts = [objectStart, arrayStart].filter((index) => index >= 0);
    if (!starts.length) return null;

    const start = Math.min(...starts);
    const end = text[start] === "{" ? text.lastIndexOf("}") : text.lastIndexOf("]");
    if (end <= start) return null;

    try {
      return JSON.parse(text.slice(start, end + 1));
    } catch (nestedError) {
      return null;
    }
  }
}

async function fetchJson(url, options = {}) {
  try {
    const text = await fetchText(url, options);
    if (!text) return null;

    return parseJsonPayload(text);
  } catch (error) {
    return null;
  }
}

async function fetchJsonWithCorsFallback(url) {
  const direct = await fetchJson(url);
  if (direct) return direct;

  const jina = await fetchJson(`https://r.jina.ai/http://${url}`, { timeoutMs: 15000 });
  if (jina) return jina;

  return fetchJson(`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`, { timeoutMs: 8000 });
}

function parseKickPayload(payload) {
  const livestream = payload?.livestream || payload?.live_stream || null;
  const isLive = Boolean(payload?.is_live || livestream?.is_live || livestream?.session_title || livestream?.slug);

  return {
    isLive,
    title: livestream?.session_title || payload?.session_title || payload?.recent_categories?.[0]?.name || "",
    viewerCount: Number(livestream?.viewer_count || payload?.viewer_count || 0) || 0
  };
}

async function fetchKickStatus(player) {
  const channel = encodeURIComponent(player.streamName);

  try {
    const response = await fetch(`/api/kick-live?channel=${channel}`);
    if (!response.ok) throw new Error("Local Kick API unavailable");

    const payload = await response.json();
    if (!payload.ok) throw new Error("Local Kick API returned an invalid payload");

    return {
      isLive: Boolean(payload.is_live),
      title: payload.title || "",
      viewerCount: payload.viewer_count || 0
    };
  } catch (error) {
    const endpoints = [
      `https://kick.com/api/v2/channels/${channel}`,
      `https://kick.com/api/v1/channels/${channel}`
    ];

    for (const endpoint of endpoints) {
      const payload = await fetchJsonWithCorsFallback(endpoint);
      if (payload) return parseKickPayload(payload);
    }

    return null;
  }
}

async function fetchTwitchStatus(player) {
  const channel = encodeURIComponent(player.streamName);

  try {
    const cacheBust = `t=${Date.now()}`;
    const [uptime, viewersText] = await Promise.all([
      fetchText(`https://decapi.me/twitch/uptime/${channel}?${cacheBust}`),
      fetchText(`https://decapi.me/twitch/viewercount/${channel}?${cacheBust}`)
    ]);

    if (!uptime) {
      const graphqlStatus = await fetchTwitchGraphqlStatus(player);
      return graphqlStatus || fetchTwitchIvrStatus(player);
    }

    const isLive = uptime.length > 0 && !/not live|no está en vivo|offline/i.test(uptime);
    if (!uptime) return null;

    const cleanUptime = uptime.trim();
    const viewerCount = Number.parseInt((viewersText || "").replace(/[^\d]/g, ""), 10) || 0;

    return {
      isLive,
      title: isLive ? uptime : "",
      viewerCount: isLive ? viewerCount : 0
    };
  } catch (error) {
    const graphqlStatus = await fetchTwitchGraphqlStatus(player);
    return graphqlStatus || fetchTwitchIvrStatus(player);
  }
}

async function fetchTwitchGraphqlStatus(player) {
  const payload = await fetchJson("https://gql.twitch.tv/gql", {
    method: "POST",
    timeoutMs: 10000,
    headers: {
      "Client-ID": "kimne78kx3ncx6brgo4mv6wki5h1ko",
      "Content-Type": "application/json"
    },
    body: JSON.stringify([{
      operationName: "StreamMetadata",
      query: "query StreamMetadata($channelLogin: String!) { user(login: $channelLogin) { lastBroadcast { title } stream { id title viewersCount createdAt } } }",
      variables: { channelLogin: player.streamName }
    }])
  });

  const user = payload?.[0]?.data?.user;
  if (!user) return null;

  const stream = user.stream || null;

  return {
    isLive: Boolean(stream),
    title: stream?.title || user.lastBroadcast?.title || "",
    viewerCount: Number(stream?.viewersCount || 0) || 0
  };
}

async function fetchTwitchIvrStatus(player) {
  const channel = encodeURIComponent(player.streamName);
  const payload = await fetchJson(`https://api.ivr.fi/v2/twitch/user?login=${channel}`);
  const user = Array.isArray(payload) ? payload[0] : payload;
  if (!user) return null;

  const stream = user.stream || null;

  return {
    isLive: Boolean(stream),
    title: stream?.title || user.lastBroadcast?.title || "",
    viewerCount: Number(stream?.viewers || stream?.viewerCount || stream?.viewer_count || 0) || 0
  };
}

async function fetchStreamStatus(player) {
   if (matchesStaticPlayer(player, window.PAELLA_FORCE_LIVE_PLAYERS)) {
     return { isLive: true, title: "Marcado en vivo", viewerCount: 0 };
   }

  if (player.streamPlatform === "kick") return fetchKickStatus(player);
  if (player.streamPlatform === "tiktok") return { isLive: false, title: "", viewerCount: 0 };
  return fetchTwitchStatus(player);
}

// ===================== Paella Nation In Time: núcleo =====================

const config = {
  endpoint: "/api/time",
  pollMs: 5000,
  dangerSeconds: 3600,
  tickOffline: false,
  ...(window.PAELLA_TIME_CONFIG || {})
};
const urlParams = new URLSearchParams(window.location.search);
const isDemo = urlParams.has("demo");
// Evento aplazado: la página lo avisa y no muestra tiempos. En ?demo se ignora para poder probar el diseño.
const isPostponed = Boolean(config.postponed) && !isDemo;
const streamCheckInterval = 5 * 60 * 1000;

const players = creators.map((creator) => ({
  ...creator,
  name: String(creator.name).trim(),
  minecraftName: creator.minecraftName || String(creator.name).replace(/[^A-Za-z0-9_]/g, ""),
  aliases: creator.aliases || [],
  streamPlatform: creator.streamPlatform || "twitch",
  streamName: String(creator.streamName || "").trim(),
  palette: makePalette(creator.name, creator.id),
  // Estado de tiempo (lo rellena el mod)
  baseSeconds: null,   // segundos que dijo el mod en la última lectura
  syncedAt: 0,         // performance.now() de esa lectura
  online: null,        // true/false si el mod lo informa
  forcedDead: false,   // el mod lo marca eliminado aunque tenga tiempo
  drainRate: 1,        // velocidad a la que baja su reloj (el mod puede acelerarla)
  zone: creator.zone || null
}));
const streamStates = new Map(players.map((player) => [player.id, { status: "checking", label: "…" }]));

const grid = document.querySelector("#players");
const template = document.querySelector("#player-card-template");
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");
const filterButtons = [...document.querySelectorAll(".filter")];
const el = (id) => document.getElementById(id);

let activeFilter = "all";
let activeZone = "all";
let clockPaused = false;
let modDay = null; // día activo que informa el mod
let lastSuccessAt = 0;
let lastError = "";
const cardRefs = new Map(); // id -> { node, time, pill, delta }

// ---------- Tiempo ----------

function currentSeconds(player) {
  if (player.baseSeconds === null) return null;
  const ticking = !clockPaused && !isPostponed && !player.forcedDead && (player.online !== false || config.tickOffline);
  if (!ticking) return Math.max(0, player.baseSeconds);
  const elapsed = ((performance.now() - player.syncedAt) / 1000) * player.drainRate;
  return Math.max(0, player.baseSeconds - elapsed);
}

function playerState(player) {
  const seconds = currentSeconds(player);
  if (seconds === null) return "unknown";
  if (player.forcedDead || seconds <= 0) return "dead";
  if (seconds < config.dangerSeconds) return "danger";
  return "alive";
}

function formatTime(seconds) {
  if (seconds === null) return "--:--:--:--";
  const total = Math.floor(seconds);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  return [days, hours, minutes, secs].map((part) => String(part).padStart(2, "0")).join(":");
}

// Pinta un reloj y deja detrás los "8" apagados, como un display de segmentos.
function setClock(element, seconds) {
  if (!element || element.isRolling) return;
  const text = formatTime(seconds);
  if (element.textContent !== text) {
    element.textContent = text;
    element.dataset.ghost = text.replace(/[0-9-]/g, "8");
  }
}

// Cuando alguien gana o pierde tiempo, las cifras que cambian ruedan hasta el nuevo valor:
// hacia arriba si gana, hacia abajo si pierde.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function rollClock(element, player, change) {
  if (!element || element.isRolling || reducedMotion.matches || typeof element.animate !== "function") return;
  const from = element.textContent;
  const to = formatTime(currentSeconds(player));
  if (from === to || from.length !== to.length || !/^[\d:]+$/.test(from)) return;

  const step = change >= 0 ? 1 : -1;
  const columns = [];
  const parts = [...to].map((target, index) => {
    if (target === from[index]) return document.createTextNode(target);
    const cell = document.createElement("span");
    cell.className = "roll-cell";
    const column = document.createElement("span");
    column.className = "roll-column";
    let digit = Number(from[index]);
    const digits = [digit];
    while (digit !== Number(target)) {
      digit = (digit + step + 10) % 10;
      digits.push(digit);
    }
    // Al perder tiempo la columna se apila al revés para que baje.
    if (step < 0) digits.reverse();
    column.append(...digits.map((value) => {
      const line = document.createElement("span");
      line.textContent = value;
      return line;
    }));
    cell.append(column);
    columns.push({ column, count: digits.length });
    return cell;
  });

  element.isRolling = true;
  element.dataset.ghost = to.replace(/[0-9]/g, "8");
  element.replaceChildren(...parts);
  const duration = 600;
  const stagger = 30;
  columns.forEach(({ column, count }, index) => {
    const end = `translateY(${-((count - 1) / count) * 100}%)`;
    column.animate(
      { transform: step > 0 ? ["translateY(0)", end] : [end, "translateY(0)"] },
      { duration, delay: (columns.length - 1 - index) * stagger, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
    );
  });
  setTimeout(() => {
    element.isRolling = false;
    element.textContent = "";
    setClock(element, currentSeconds(player));
  }, duration + columns.length * stagger);
}

function formatDelta(seconds) {
  const abs = Math.abs(Math.round(seconds));
  const h = Math.floor(abs / 3600);
  const m = Math.floor((abs % 3600) / 60);
  const s = abs % 60;
  const body = h ? `${h}h ${String(m).padStart(2, "0")}m` : m ? `${m}m ${String(s).padStart(2, "0")}s` : `${s}s`;
  return `${seconds >= 0 ? "+" : "−"}${body}`;
}

// ---------- Lectura de datos del mod ----------
// Acepta varios formatos para adaptarse a lo que devuelva el mod:
//   [ { name, uuid, seconds, online } ]
//   { players: [...] }  /  { data: [...] }
//   { "NombreMC": 3600, ... }  /  { "NombreMC": { seconds: 3600, online: true } }
// Campos de tiempo reconocidos: seconds, secondsLeft, timeLeft, time, tiempo, remaining
//   (en segundos), ms / millis / timeMs / remainingMs (milisegundos), ticks (1/20 s)
//   o un texto "DD:HH:MM:SS" / "HH:MM:SS".

function extractEntries(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];
  for (const key of ["players", "data", "jugadores", "entries", "results"]) {
    if (Array.isArray(payload[key])) return payload[key];
    if (payload[key] && typeof payload[key] === "object") return extractEntries(payload[key]);
  }
  return Object.entries(payload).map(([name, value]) => (
    value && typeof value === "object" ? { name, ...value } : { name, seconds: value }
  ));
}

function parseClockText(text) {
  const parts = String(text).trim().split(":").map(Number);
  if (!parts.length || parts.some(Number.isNaN)) return null;
  return parts.reduce((total, part, index) => {
    const fromEnd = parts.length - 1 - index;
    const factor = [1, 60, 3600, 86400][fromEnd] || 0;
    return total + part * factor;
  }, 0);
}

function readSeconds(entry) {
  const pick = (...keys) => keys.map((key) => entry[key]).find((value) => value !== undefined && value !== null);
  const secondsValue = pick("seconds", "secondsLeft", "seconds_left", "timeLeft", "time_left", "time", "tiempo", "remaining", "balance");
  if (typeof secondsValue === "number") return secondsValue;
  if (typeof secondsValue === "string") return /:/.test(secondsValue) ? parseClockText(secondsValue) : Number(secondsValue);
  const msValue = pick("ms", "millis", "timeMs", "time_ms", "remainingMs", "remaining_ms");
  if (msValue !== undefined) return Number(msValue) / 1000;
  const ticks = pick("ticks", "timeTicks");
  if (ticks !== undefined) return Number(ticks) / 20;
  return null;
}

const normalizeKey = (value) => String(value ?? "").trim().toLowerCase().replace(/-/g, "");

function findPlayer(entry) {
  const uuid = normalizeKey(entry.uuid || entry.id_mc || entry.minecraftUuid);
  const names = [entry.name, entry.username, entry.player, entry.minecraftName, entry.nick, entry.playerName]
    .filter(Boolean).map(normalizeKey);

  return players.find((player) => (uuid && normalizeKey(player.minecraftUuid) === uuid)
    || names.some((name) => [player.minecraftName, player.name, player.streamName, ...(player.aliases || [])]
      .map(normalizeKey).includes(name)));
}

function applyModPayload(payload, ageMs = 0) {
  const now = performance.now();
  let rosterChanged = false;

  const wasPaused = clockPaused;
  // Antes de cambiar la pausa, se fija lo que ya bajó cada reloj.
  const nextPaused = Boolean(payload && !Array.isArray(payload) && payload.paused);
  if (nextPaused !== clockPaused) {
    players.forEach((player) => {
      const shown = currentSeconds(player);
      if (shown !== null) { player.baseSeconds = shown; player.syncedAt = now; }
    });
    clockPaused = nextPaused;
  }

  const reportedDay = Number(payload && !Array.isArray(payload) ? payload.day : NaN);
  if (Number.isInteger(reportedDay) && reportedDay > 0) modDay = reportedDay;

  extractEntries(payload).forEach((entry) => {
    if (entry.unlimited) return; // staff / operadores
    const seconds = readSeconds(entry);
    if (seconds === null || Number.isNaN(seconds)) return;

    // Solo se muestran los jugadores de la lista "creators". Staff, pruebas y cualquier
    // otra cuenta que mande el servidor se ignoran (no salen ni en el podio ni en los totales).
    const player = findPlayer(entry);
    if (!player) return;

    const shown = currentSeconds(player);
    const wasState = playerState(player);
    player.baseSeconds = Math.max(0, seconds);
    player.syncedAt = now - Math.min(ageMs, 60000);
    const online = entry.online ?? entry.connected ?? entry.isOnline ?? entry.conectado;
    player.online = online === undefined ? null : Boolean(online);
    player.forcedDead = Boolean(entry.dead ?? entry.eliminated ?? entry.muerto ?? false);
    const rate = Number(entry.drain_rate ?? entry.drainRate ?? 1);
    player.drainRate = Number.isFinite(rate) && rate > 0 ? rate : 1;
    const zone = zoneFromClass(entry.class ?? entry.socialClass ?? entry.zone);
    if (zone && zone !== player.zone) { player.zone = zone; rosterChanged = true; }

    // Saltos de tiempo (pagos, robos, premios): se muestra el cambio en la tarjeta.
    const updated = currentSeconds(player);
    if (shown !== null && updated !== null && Math.abs(updated - shown) >= 3) {
      flashDelta(player, updated - shown);
    }
    if (wasState !== playerState(player)) rosterChanged = true;
  });

  return rosterChanged || wasPaused !== clockPaused;
}

// Clases del mod (config/pit/social_classes.json) -> zonas de la web.
const zoneByClass = { alta: 1, rico: 1, rica: 1, ricos: 1, "1": 1, media: 2, "2": 2, baja: 3, pobre: 3, pobres: 3, "3": 3 };
function zoneFromClass(value) {
  if (value === undefined || value === null) return null;
  return zoneByClass[String(value).trim().toLowerCase()] || null;
}

const zones = {
  1: { label: "Zona 1 · Ricos", short: "Ricos" },
  2: { label: "Zona 2 · Media", short: "Media" },
  3: { label: "Zona 3 · Pobre", short: "Pobre" }
};

async function fetchModData() {
  if (isDemo) return { payload: demoPayload(), ageMs: 0 };
  const separator = config.endpoint.includes("?") ? "&" : "?";
  const response = await fetch(`${config.endpoint}${separator}t=${Date.now()}`, {
    cache: "no-store",
    headers: { Accept: "application/json" }
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const ageMs = Number(response.headers.get("X-Mod-Age-Ms"));
  return { payload: await response.json(), ageMs: Number.isFinite(ageMs) ? ageMs : 0 };
}

async function pollMod() {
  // Evento aplazado: no se piden datos, así todos los relojes quedan sin definir.
  if (isPostponed) { updateFeedStatus(); return; }
  try {
    const { payload, ageMs } = await fetchModData();
    // lastSuccessAt = momento en que el mod generó los datos (no cuando la web los pidió).
    lastSuccessAt = Date.now() - ageMs;
    lastError = "";
    const changed = applyModPayload(payload, ageMs);
    if (changed || !cardRefs.size) render(); else renderOrderIfSorted();
  } catch (error) {
    lastError = error.message || "error";
  }
  updateFeedStatus();
}

// ---------- Modo demo (?demo): simula el mod ----------

let demoState = null;
function demoPayload() {
  if (!demoState) {
    demoState = players.map((player, index) => {
      const roll = (player.id * 7919) % 100;
      const seconds = roll < 15 ? 0 : roll < 30 ? 600 + roll * 90 : 3600 * (2 + (roll % 70));
      return { name: player.minecraftName, seconds, online: index % 3 !== 0, dead: false, class: ["alta", "media", "baja"][(player.zone || 1) - 1] };
    });
  }
  // El reloj de los conectados baja; de vez en cuando alguien paga o cobra tiempo.
  demoState.forEach((entry) => {
    if (entry.seconds > 0 && entry.online) entry.seconds = Math.max(0, entry.seconds - config.pollMs / 1000);
  });
  const alive = demoState.filter((entry) => entry.seconds > 0);
  if (alive.length > 1 && Math.random() < 0.7) {
    const from = alive[Math.floor(Math.random() * alive.length)];
    const to = alive[Math.floor(Math.random() * alive.length)];
    const amount = Math.min(from.seconds, [300, 900, 1800, 3600][Math.floor(Math.random() * 4)]);
    if (from !== to) { from.seconds -= amount; to.seconds += amount; }
  }
  if (Math.random() < 0.2) {
    const entry = demoState[Math.floor(Math.random() * demoState.length)];
    entry.online = !entry.online;
  }
  return { paused: urlParams.has("pausa"), day: 1, players: demoState.map((entry) => ({ ...entry })) };
}

// ---------- UI ----------

function updateFeedStatus() {
  const box = el("feed-status");
  const text = el("feed-text");
  if (isPostponed) {
    box.dataset.state = "demo";
    text.textContent = "Relojes detenidos";
    return;
  }
  if (isDemo) {
    box.dataset.state = "demo";
    text.textContent = "Modo demo · datos simulados";
    return;
  }
  if (!lastSuccessAt) {
    // 503 = la web funciona pero el servidor de Minecraft aún no ha enviado datos.
    const waitingForMod = lastError === "HTTP 503";
    box.dataset.state = lastError && !waitingForMod ? "error" : "connecting";
    text.textContent = waitingForMod
      ? "Esperando al servidor de Minecraft…"
      : lastError
      ? `Sin conexión con el servidor (${lastError}). Reintentando…`
      : "Conectando con el servidor…";
    return;
  }
  const ago = Math.round((Date.now() - lastSuccessAt) / 1000);
  const stale = ago * 1000 > Math.max(config.pollMs * 3, 20000);
  box.dataset.state = stale ? "error" : clockPaused ? "demo" : "ok";
  text.textContent = clockPaused && !stale
    ? `Tiempo pausado por la organización · actualizado hace ${ago}s`
    : stale
    ? `Datos sin actualizar hace ${ago}s · los relojes pueden no ser exactos`
    : `En directo desde el servidor · hace ${ago}s`;
}

function flashDelta(player, change) {
  pushTicker(player, change);
  rollClock(podiumRefs.get(player.id), player, change);
  if (sheetPlayer === player) rollClock(el("sheet-time"), player, change);
  const refs = cardRefs.get(player.id);
  if (!refs) return;
  rollClock(refs.time, player, change);
  refs.delta.textContent = formatDelta(change);
  refs.delta.className = `delta show ${change >= 0 ? "up" : "down"}`;
  clearTimeout(refs.deltaTimer);
  refs.deltaTimer = setTimeout(() => refs.delta.classList.remove("show"), 4000);
  refs.node.classList.remove("flash-up", "flash-down");
  void refs.node.offsetWidth;
  refs.node.classList.add(change >= 0 ? "flash-up" : "flash-down");
}

function sortPlayers(list) {
  const mode = sortSelect.value;
  if (mode === "id") return list.sort((a, b) => a.id - b.id);
  const value = (player) => currentSeconds(player) ?? -1;
  return list.sort((a, b) => (mode === "time-asc" ? value(a) - value(b) : value(b) - value(a)) || a.id - b.id);
}

function visiblePlayers() {
  const query = searchInput.value.trim().toLowerCase();
  return sortPlayers(players.filter((player) => {
    const matchesQuery = !query
      || player.name.toLowerCase().includes(query)
      || String(player.minecraftName).toLowerCase().includes(query)
      || player.streamName.toLowerCase().includes(query)
      || String(player.id) === query.replace("#", "");
    const state = playerState(player);
    const matchesFilter = activeFilter === "all"
      || (activeFilter === "alive" && (state === "alive" || state === "danger"))
      || activeFilter === state;
    const matchesZone = activeZone === "all" || String(player.zone) === activeZone;
    return matchesQuery && matchesFilter && matchesZone;
  }));
}

function buildCard(player) {
  const node = template.content.firstElementChild.cloneNode(true);
  const stream = node.querySelector(".stream-status");
  node.querySelector(".player-number").textContent = `#${String(player.id).padStart(3, "0")}`;
  const zoneTag = node.querySelector(".zone-tag");
  if (player.zone && zones[player.zone]) {
    zoneTag.textContent = zones[player.zone].short;
    zoneTag.dataset.zone = player.zone;
  } else {
    zoneTag.remove();
  }
  node.querySelector(".card-open").textContent = player.name;
  node.dataset.id = player.id;
  node.dataset.zone = player.zone || "";
  node.querySelector(".mc-name").textContent = player.minecraftName;

  if (player.streamName) {
    stream.href = streamUrl(player);
  } else {
    stream.remove();
  }
  queueHead(node.querySelector(".avatar"), player);

  const refs = {
    node,
    stream: player.streamName ? stream : null,
    time: node.querySelector(".player-time"),
    pill: node.querySelector(".state-pill"),
    delta: node.querySelector(".delta")
  };
  cardRefs.set(player.id, refs);
  updateCard(player);
  updateStreamBadge(player);
  return node;
}

const stateLabels = { alive: "Con tiempo", danger: "En peligro", dead: "Sin tiempo", unknown: "Sin datos" };

function updateCard(player) {
  const refs = cardRefs.get(player.id);
  if (!refs) return;
  const state = playerState(player);
  setClock(refs.time, currentSeconds(player));
  refs.node.classList.toggle("is-dead", state === "dead");
  refs.node.classList.toggle("is-danger", state === "danger");
  refs.node.classList.toggle("is-unknown", state === "unknown");
  const label = state === "dead" || state === "unknown" || player.online === null
    ? stateLabels[state]
    : `${stateLabels[state]} · ${player.online ? "online" : "offline"}`;
  if (refs.pill.textContent !== label) refs.pill.textContent = label;
  refs.pill.dataset.online = String(player.online !== false);
}

function updateStreamBadge(player) {
  const refs = cardRefs.get(player.id);
  if (!refs?.stream) return;
  const state = streamStates.get(player.id) || { status: "checking", label: "…" };
  refs.stream.dataset.stream = state.status;
  refs.stream.textContent = state.status === "live" ? "En vivo" : streamPlatformLabel(player);
  refs.stream.title = state.status === "live" && state.title
    ? `${state.title}${state.viewerCount ? ` · ${state.viewerCount} viewers` : ""}`
    : `Abrir canal en ${streamPlatformLabel(player)}: ${player.streamName}`;
}

// Las caras de las tarjetas se cargan cuando la tarjeta se acerca a la pantalla.
const pendingHeads = new WeakMap();
const headObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      headObserver.unobserve(entry.target);
      const player = pendingHeads.get(entry.target);
      pendingHeads.delete(entry.target);
      if (player) renderMinecraftHead(entry.target, player);
    });
  }, { rootMargin: "400px 0px" })
  : null;

function queueHead(avatar, player) {
  if (!headObserver) { renderMinecraftHead(avatar, player); return; }
  pendingHeads.set(avatar, player);
  headObserver.observe(avatar);
}

let gridKey = "";
function render() {
  const list = visiblePlayers();
  // Mismo orden: solo se actualizan los datos, sin mover tarjetas.
  const key = list.map((player) => player.id).join(",");
  if (key && key === gridKey) {
    list.forEach(updateCard);
    updateStats();
    return;
  }
  gridKey = key;
  const focused = grid.contains(document.activeElement) ? document.activeElement : null;
  const existing = new Map(cardRefs);
  cardRefs.clear();
  grid.replaceChildren();

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const message = document.createElement("p");
    message.textContent = "Ningún jugador coincide con la búsqueda";
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "empty-action";
    reset.textContent = "Quitar filtros";
    reset.addEventListener("click", clearFilters);
    empty.append(message, reset);
    grid.append(empty);
  }

  list.forEach((player) => {
    const old = existing.get(player.id);
    if (old) {
      cardRefs.set(player.id, old);
      updateCard(player);
      grid.append(old.node);
    } else {
      grid.append(buildCard(player));
    }
  });
  if (focused?.isConnected) focused.focus({ preventScroll: true });
  updateStats();
}

// Reordena en cada lectura del mod (no cada segundo, para que las tarjetas no salten).
function renderOrderIfSorted() {
  if (sortSelect.value === "id") { updateStats(); return; }
  render();
}

function updateStats() {
  const states = players.map((player) => playerState(player));
  const alive = states.filter((state) => state === "alive" || state === "danger").length;
  el("alive-count").textContent = alive;
  el("dead-count").textContent = states.filter((state) => state === "dead").length;
  el("danger-count").textContent = states.filter((state) => state === "danger").length;
  el("online-count").textContent = players.filter((player) => player.online === true).length;
  el("live-count").textContent = [...streamStates.values()].filter((state) => state.status === "live").length;

  const withTime = players.filter((player) => currentSeconds(player) !== null);
  const total = withTime.reduce((sum, player) => sum + currentSeconds(player), 0);
  setClock(el("total-time"), withTime.length ? total : null);

  Object.keys(zones).forEach((zone) => {
    const members = players.filter((player) => String(player.zone) === zone);
    const zoneTime = members.reduce((sum, player) => sum + (currentSeconds(player) || 0), 0);
    const inGame = members.filter((player) => ["alive", "danger"].includes(playerState(player))).length;
    const timeBox = el(`zone-${zone}-time`);
    const countBox = el(`zone-${zone}-count`);
    setClock(timeBox, members.some((player) => currentSeconds(player) !== null) ? zoneTime : null);
    if (countBox) countBox.textContent = isPostponed
      ? `${members.length} jugadores`
      : `${inGame} de ${members.length} siguen en juego`;
    const bar = el(`zone-${zone}-bar`);
    if (bar) bar.style.transform = `scaleX(${members.length ? inGame / members.length : 0})`;
  });

  updatePodium(withTime);
}

// ---------- Día del evento / cuenta atrás ----------

const eventStartMs = config.eventStart ? Date.parse(config.eventStart) : NaN;

function updateEventPhase() {
  const box = el("event-phase");
  if (!box) return;
  const note = el("postponed-note");
  if (note) note.hidden = !config.postponed;
  // Aplazado: el aviso ya está en el inicio, así que la etiqueta de fase se oculta.
  if (config.postponed) {
    box.hidden = true;
    return;
  }
  const now = Date.now();
  if (Number.isFinite(eventStartMs) && now < eventStartMs) {
    box.hidden = false;
    box.dataset.phase = "countdown";
    box.textContent = `Empieza en ${formatTime((eventStartMs - now) / 1000)}`;
    return;
  }
  const day = modDay ?? (Number.isFinite(eventStartMs) ? Math.floor((now - eventStartMs) / 86400000) + 1 : null);
  box.hidden = day === null;
  box.dataset.phase = "day";
  if (day !== null) box.textContent = `Día ${day}`;
}

// ---------- Podio de los más ricos ----------

let podiumKey = "";
const podiumRefs = new Map();

function updatePodium(withTime) {
  const top = withTime
    .filter((player) => ["alive", "danger"].includes(playerState(player)))
    .sort((a, b) => currentSeconds(b) - currentSeconds(a))
    .slice(0, 3);
  const box = el("podium");
  if (!box) return;
  const key = top.map((player) => player.id).join(",");
  if (key !== podiumKey || !box.childElementCount) {
    podiumKey = key;
    podiumRefs.clear();
    box.replaceChildren();
    if (!top.length) {
      const empty = document.createElement("p");
      empty.className = "podium-empty";
      empty.textContent = "El podio aparece cuando el servidor envíe el tiempo de los jugadores";
      box.append(empty);
    }
    // Orden visual: 2.º, 1.º, 3.º
    [top[1], top[0], top[2]].forEach((player) => {
      if (!player) return;
      const place = top.indexOf(player) + 1;
      const item = document.createElement("article");
      item.className = `podium-item place-${place}`;
      item.dataset.zone = player.zone || "";
      const ring = document.createElement("div");
      ring.className = "avatar-ring";
      const avatar = document.createElement("div");
      avatar.className = "avatar";
      ring.append(avatar);
      renderHead3D(avatar, player);
      item.dataset.id = player.id;
      const name = document.createElement("h3");
      const open = document.createElement("button");
      open.type = "button";
      open.className = "card-open";
      open.setAttribute("aria-haspopup", "dialog");
      open.textContent = player.name;
      name.append(open);
      const zone = document.createElement("span");
      zone.className = "zone-tag";
      if (player.zone && zones[player.zone]) { zone.textContent = zones[player.zone].short; zone.dataset.zone = player.zone; }
      const time = document.createElement("strong");
      time.className = "digits";
      const step = document.createElement("span");
      step.className = "podium-step";
      step.textContent = place;
      item.append(ring, name, zone, time, step);
      box.append(item);
      podiumRefs.set(player.id, time);
    });
  }
  top.forEach((player) => setClock(podiumRefs.get(player.id), currentSeconds(player)));
}

// ---------- Cinta de movimientos de tiempo ----------

const tickerItems = [];
function pushTicker(player, change) {
  tickerItems.unshift({ name: player.name, change });
  tickerItems.length = Math.min(tickerItems.length, 14);
  const track = el("ticker");
  if (!track) return;
  const build = () => tickerItems.map((item) => {
    const span = document.createElement("span");
    span.className = `ticker-item ${item.change >= 0 ? "up" : "down"}`;
    const who = document.createElement("b");
    who.textContent = item.name;
    span.append(who, ` ${formatDelta(item.change)}`);
    return span;
  });
  // Se duplica la lista para que el desplazamiento sea continuo.
  track.replaceChildren(...build(), ...build());
  track.classList.add("is-moving");
}

// ---------- Lluvia digital de fondo ----------

function startTimeRain() {
  const canvas = el("time-rain");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const context = canvas.getContext("2d");
  const glyphs = "0123456789:";
  let columns = [];
  let fontSize = 16;
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    fontSize = 16 * ratio;
    columns = Array.from({ length: Math.ceil(canvas.width / fontSize) }, () => Math.random() * -60);
  };
  resize();
  window.addEventListener("resize", resize);
  let last = 0;
  const draw = (now) => {
    requestAnimationFrame(draw);
    if (now - last < 70 || document.hidden) return;
    last = now;
    context.fillStyle = "rgba(3, 7, 5, 0.18)";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
    columns.forEach((y, index) => {
      const char = glyphs[Math.floor(Math.random() * glyphs.length)];
      context.fillStyle = Math.random() < 0.04 ? "rgba(200, 255, 220, 0.9)" : "rgba(57, 255, 136, 0.55)";
      context.fillText(char, index * fontSize, y * fontSize);
      columns[index] = y * fontSize > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  };
  requestAnimationFrame(draw);
}

function tick() {
  updateEventPhase();
  cardRefs.forEach((_, id) => {
    const player = players.find((item) => item.id === id);
    if (player) updateCard(player);
  });
  updateStats();
  updateSheet();
  updateFeedStatus();
}

// ---------- Streams ----------

async function refreshStreamStatuses() {
  await Promise.all(players.filter((player) => player.streamName).map(async (player) => {
    let result = null;
    try { result = await fetchStreamStatus(player); } catch (error) { result = null; }
    const previous = streamStates.get(player.id);
    if (!result) {
      streamStates.set(player.id, previous?.status === "live" ? previous : { status: "offline", label: "Offline" });
    } else {
      streamStates.set(player.id, result.isLive
        ? { status: "live", label: "En vivo", title: result.title, viewerCount: result.viewerCount }
        : { status: "offline", label: "Offline" });
    }
    updateStreamBadge(player);
  }));
  updateStats();
  renderLiveStrip();
  updateSheet();
}

// ---------- Ficha de jugador ----------

const sheet = el("player-sheet");
let sheetPlayer = null;

function updateSheet() {
  if (!sheetPlayer) return;
  const player = sheetPlayer;
  const state = playerState(player);
  setClock(el("sheet-time"), currentSeconds(player));
  sheet.dataset.state = state;
  el("sheet-state").textContent = state === "dead" || state === "unknown" || player.online === null
    ? stateLabels[state]
    : `${stateLabels[state]} · ${player.online ? "online" : "offline"}`;

  const stream = streamStates.get(player.id);
  const isLive = Boolean(player.streamName) && stream?.status === "live";
  const viewers = Number(stream?.viewerCount);
  el("sheet-live").hidden = !isLive;
  el("sheet-live").textContent = isLive && viewers > 0
    ? `En directo · ${viewers.toLocaleString("es-MX")} espectadores`
    : "En directo";
  const channel = el("sheet-channel");
  channel.hidden = !player.streamName;
  el("sheet-no-channel").hidden = Boolean(player.streamName);
  if (player.streamName) {
    channel.href = streamUrl(player);
    channel.textContent = `${isLive ? "Ver en directo en" : "Ver canal en"} ${streamPlatformLabel(player)}`;
  }
}

function openSheet(player) {
  sheetPlayer = player;
  el("sheet-number").textContent = `#${String(player.id).padStart(3, "0")}`;
  const zone = el("sheet-zone");
  zone.hidden = !zones[player.zone];
  zone.textContent = zones[player.zone]?.label || "";
  zone.dataset.zone = player.zone || "";
  el("sheet-name").textContent = player.name;
  el("sheet-mc").textContent = player.minecraftName;
  // Una cara nueva cada vez: así una skin que tarde no pisa la del siguiente jugador.
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  el("sheet-head").replaceChildren(avatar);
  updateSheet();
  sheet.showModal();
  renderHead3D(avatar, player);
}

function openSheetFrom(event) {
  if (event.target.closest("a")) return;
  const card = event.target.closest("[data-id]");
  const player = card && players.find((item) => String(item.id) === card.dataset.id);
  if (!player || typeof sheet.showModal !== "function") return;
  // El foco vuelve al nombre del jugador al cerrar.
  card.querySelector(".card-open")?.focus({ preventScroll: true });
  openSheet(player);
}

grid.addEventListener("click", openSheetFrom);
el("podium").addEventListener("click", openSheetFrom);
el("sheet-close").addEventListener("click", () => sheet.close());
sheet.addEventListener("click", (event) => { if (event.target === sheet) sheet.close(); });
sheet.addEventListener("close", () => { sheetPlayer = null; });

// ---------- Franja "En directo ahora" ----------

let liveStripKey = "";
function renderLiveStrip() {
  const strip = el("live-strip");
  const items = el("live-strip-items");
  if (!strip || !items) return;
  const live = players.filter((player) => streamStates.get(player.id)?.status === "live");
  strip.hidden = !live.length;
  const key = live.map((player) => player.id).join(",");
  if (key !== liveStripKey) {
    liveStripKey = key;
    items.replaceChildren(...live.map((player) => {
      const link = document.createElement("a");
      link.className = "live-chip";
      link.href = streamUrl(player);
      link.target = "_blank";
      link.rel = "noopener";
      link.dataset.id = player.id;
      const avatar = document.createElement("div");
      avatar.className = "avatar live-chip-face";
      avatar.setAttribute("aria-hidden", "true");
      renderMinecraftHead(avatar, player);
      const text = document.createElement("span");
      text.className = "live-chip-text";
      const name = document.createElement("b");
      name.textContent = player.name;
      const meta = document.createElement("small");
      text.append(name, meta);
      link.append(avatar, text);
      return link;
    }));
  }
  items.querySelectorAll(".live-chip").forEach((link) => {
    const player = players.find((item) => String(item.id) === link.dataset.id);
    const state = streamStates.get(player?.id);
    if (!player || !state) return;
    const viewers = Number(state.viewerCount);
    link.querySelector("small").textContent = Number.isFinite(viewers) && viewers > 0
      ? `${streamPlatformLabel(player)} · ${viewers.toLocaleString("es-MX")} espectadores`
      : streamPlatformLabel(player);
    link.title = state.title ? `${player.name}: ${state.title}` : `Abrir ${player.name} en ${streamPlatformLabel(player)}`;
  });
}

// ---------- Arranque ----------

// El fondo del filtro activo se desliza de una opción a otra (clip-path, sin mover el diseño).
const segments = [...document.querySelectorAll(".segmented")].map((group) => {
  const indicator = document.createElement("span");
  indicator.className = "segment-indicator";
  indicator.setAttribute("aria-hidden", "true");
  group.prepend(indicator);
  group.classList.add("has-indicator");
  return { group, indicator };
});

function moveIndicators(animate = true) {
  segments.forEach(({ group, indicator }) => {
    const active = group.querySelector("button.active");
    if (!active || !group.offsetWidth) return;
    const left = active.offsetLeft - indicator.offsetLeft;
    const right = indicator.offsetWidth - left - active.offsetWidth;
    if (!animate) indicator.style.transition = "none";
    indicator.style.clipPath = `inset(0 ${right}px 0 ${left}px round 6px)`;
    if (!animate) { void indicator.offsetWidth; indicator.style.transition = ""; }
  });
}

if ("ResizeObserver" in window) {
  const resized = new ResizeObserver(() => moveIndicators(false));
  segments.forEach(({ group }) => resized.observe(group));
}

function setActiveFilter(value) {
  activeFilter = value;
  filterButtons.forEach((item) => {
    const on = item.dataset.filter === activeFilter;
    item.classList.toggle("active", on);
    item.setAttribute("aria-pressed", String(on));
  });
  moveIndicators();
}

function setActiveZone(value) {
  activeZone = value;
  document.querySelectorAll(".zone-filter").forEach((item) => {
    const on = item.dataset.zone === activeZone;
    item.classList.toggle("active", on);
    item.setAttribute("aria-pressed", String(on));
  });
  moveIndicators();
}

function clearFilters() {
  searchInput.value = "";
  setActiveFilter("all");
  setActiveZone("all");
  render();
  searchInput.focus();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveFilter(button.dataset.filter);
    render();
  });
});
document.querySelectorAll(".zone-filter").forEach((button) => {
  button.addEventListener("click", () => {
    const isCard = button.classList.contains("zone-card");
    setActiveZone(isCard && activeZone === button.dataset.zone ? "all" : button.dataset.zone);
    render();
    if (isCard) grid.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Las animaciones en bucle se pausan cuando su bloque no está en pantalla.
if ("IntersectionObserver" in window) {
  const offscreen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-offscreen", !entry.isIntersecting));
  });
  [".ticker", "#podium", "#live-strip"].forEach((selector) => {
    const node = document.querySelector(selector);
    if (node) offscreen.observe(node);
  });
}
searchInput.addEventListener("input", render);
sortSelect.addEventListener("change", render);

document.body.classList.toggle("is-postponed", isPostponed);
moveIndicators(false);
render();
startTimeRain();
updateEventPhase();
pollMod();
setInterval(pollMod, config.pollMs);
setInterval(tick, 1000);
refreshStreamStatuses();
setInterval(refreshStreamStatuses, streamCheckInterval);
