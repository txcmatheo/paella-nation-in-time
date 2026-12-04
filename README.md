# Paella Nation In Time · Reloj de jugadores

Página del evento **Paella Nation In Time**: un survival de Minecraft donde el tiempo es la moneda. Cada tarjeta muestra el reloj de vida del jugador, leído del mod del evento, y baja segundo a segundo en pantalla.

## Estados

| Estado | Cuándo |
| --- | --- |
| Con tiempo | Le queda más que `dangerSeconds` (1 h por defecto) |
| En peligro | Le queda menos de `dangerSeconds` (el reloj parpadea en naranja) |
| Sin tiempo | Llegó a 0 o el mod lo marca `dead: true` |
| Sin datos | El mod todavía no ha enviado nada de ese jugador |

Cuando el tiempo de alguien sube o baja de golpe (pago, robo, premio), la tarjeta muestra el cambio (`+15m 00s`, `−1h 00m`) durante unos segundos.

## Zonas

Los jugadores están repartidos en Zona 1 (ricos), Zona 2 (media) y Zona 3 (pobre). La zona sale de la clase que el mod tiene en `config/pit/social_classes.json` (`alta`/`media`/`baja`). Si el mod no la envía, se usa la que pone `zone` en la lista `creators` de `script.js`. Arriba de la página hay un resumen por zona y, si haces clic en una, se filtran sus jugadores.

## Conexión con el mod

El mod del evento ya trae la exportación: ver `WEB_EXPORT.md` en el código del mod. Con el modo A:

```
MOD_API_URL=http://IP-DEL-SERVER:8765/paella/time MOD_API_TOKEN=<token de web_export.json> npm start
```


La página pide los datos a `/api/time` cada 5 s (se cambia en `PAELLA_TIME_CONFIG`, dentro de `index.html`). `server.js` obtiene esos datos de una de estas dos formas:

**A. El servidor le pide los datos al mod (pull)**

```
MOD_API_URL=http://IP-DEL-SERVIDOR:PUERTO/ruta MOD_API_TOKEN=opcional npm start
```

**B. El mod envía los datos al servidor (push)**

```
MOD_PUSH_TOKEN=un-secreto npm start
```

El mod hace `POST /api/time` con `Authorization: Bearer un-secreto` y el JSON en el cuerpo.

### Formato que entiende la página

Lo más simple:

```json
[
  { "name": "Simonardila", "uuid": "…", "seconds": 7200, "online": true },
  { "name": "keri__tv", "seconds": 0, "dead": true }
]
```

También acepta `{ "players": [...] }`, un objeto `{ "NombreMC": segundos }`, el tiempo en `ms`, en `ticks` (1/20 s) o como texto `"DD:HH:MM:SS"`. Los jugadores se emparejan por UUID o nombre de Minecraft con la lista `creators` de `script.js`. Si el mod manda un jugador que no está en la lista, se añade solo (sin canal de stream).

## Publicar en Render (100 % online)

1. Sube esta carpeta a un repositorio de GitHub.
2. En render.com: **New → Blueprint**, elige el repositorio. Render lee `render.yaml` y crea el servicio.
3. En el servicio, pestaña **Environment**, copia el valor de `MOD_PUSH_TOKEN`.
4. En el servidor de Minecraft, en `config/pit/web_export.json`:
   ```json
   "push_url": "https://paella-in-time.onrender.com/api/time",
   "push_token": "<MOD_PUSH_TOKEN>"
   ```
   y reinicia el servidor. La web empieza a mostrar los relojes en cuanto llega el primer envío.

Si el servidor de Minecraft deja de enviar, la página lo avisa ("Datos sin actualizar hace X s").

## Probar sin el mod

Abre la página con `?demo` (por ejemplo `http://127.0.0.1:5500/?demo`): simula relojes, pagos entre jugadores y desconexiones.

## GitHub Pages

GitHub Pages no ejecuta `server.js`. Si publicas ahí, pon en `endpoint` la URL pública del mod; esa URL tiene que devolver la cabecera `Access-Control-Allow-Origin`, porque si no el navegador bloquea la petición.

Copyright (c) Paella Studio 2026.
