<div align="center">

<a href="https://eito-tv.github.io/"><img src=".github/readme/banner.svg" width="100%" alt="EITO · Gaming y comunidad"></a>

<br>

[![Página](https://img.shields.io/website?url=https%3A%2F%2Feito-tv.github.io%2F&style=flat-square&label=página&up_message=en%20línea&down_message=caída&labelColor=05070d)](https://eito-tv.github.io/)
[![Discord](https://img.shields.io/badge/Discord-únete-5865F2?style=flat-square&logo=discord&logoColor=white&labelColor=05070d)](https://discord.gg/ReUtMYvgrx)
[![Hecha con](https://img.shields.io/badge/HTML_·_CSS_·_JS-sin_frameworks-f5c84b?style=flat-square&labelColor=05070d)](#-cómo-está-hecha)
[![Privacidad](https://img.shields.io/badge/rastreadores-ninguno-39ff14?style=flat-square&labelColor=05070d)](#-seguridad-y-privacidad)

**Gaming, configs y comunidad en español: mis redes, mi servidor de Discord, mi autoexec de Left 4 Dead 2 y mis juegos.**

### [➜ Visitar eito-tv.github.io](https://eito-tv.github.io/)

</div>

<br>

<table>
<tr>
<td width="68%"><img src=".github/readme/captura-pc.webp" alt="La página en computadora" width="100%"></td>
<td width="32%"><img src=".github/readme/captura-movil.webp" alt="La página en el celular" width="100%"></td>
</tr>
<tr>
<td align="center"><sub>Computadora</sub></td>
<td align="center"><sub>Celular</sub></td>
</tr>
</table>

## ✦ Qué hay en la página

| Sección | Qué tiene |
|---|---|
| 🌈 **Perfil** | Logo con aro RGB que reacciona a la música y fondos de Minecraft, L4D2 y Warzone que van cambiando. |
| 🎵 **Reproductor propio** | Música con espectro en vivo. Nunca suena sola al abrir la página. |
| 💬 **Discord en vivo** | Miembros y gente en línea del servidor, leídos de la API pública de Discord. |
| 📱 **Redes** | TikTok, Instagram, GitHub, Steam, Twitch, YouTube, Xbox y más, con QR y botón para abrir en la app. |
| 📈 **Cifras en vivo** | Seguidores y likes reales de TikTok, YouTube, Instagram, Twitch y GitHub, actualizados cada 15 minutos. |
| 🧟 **Recursos de L4D2** | [EITOX](https://eito-tv.github.io/eitox/), mi launcher de mods con su propia página, y mi [Autoexec sencillo](https://github.com/eito-tv/Autoexec-sencillon). |
| 🎮 **Mis juegos** | Fichas de cada juego con mi perfil o mi nombre para copiar. |

## ✦ Cómo está hecha

- **HTML, CSS y JavaScript puro.** No hay que compilar nada: GitHub Pages publica la rama `main` tal cual.
- **Todo se edita en un archivo:** [`js/config.js`](js/config.js) tiene los enlaces, fondos, música, juegos y perfiles.
- **Sin servicios externos:** los QR se generan en el navegador y las fuentes, imágenes y audio vienen de este mismo repo.
- **Cifras en vivo sin exponer claves:** GitHub Actions consulta las APIs oficiales cada 15 minutos y publica `stats.json` en la rama `estadisticas`; la página solo lee ese archivo.

```
index.html          estructura de la página
css/                estilos, animaciones y versión para celular
js/config.js        ⭐ lo que cambias normalmente
js/*.js             funcionamiento (no hace falta tocarlo)
assets/             imágenes, logos, fondos, audio y fuentes
scripts/            actualizador de cifras de redes
.github/workflows/  GitHub Actions: cifras en vivo cada 15 minutos
404.html            página para enlaces rotos
robots.txt, sitemap.xml   para buscadores
```

<sub>La guía completa de cambios está en [`LEEME.txt`](LEEME.txt).</sub>

## ✦ Seguridad y privacidad

- **Sin rastreadores, anuncios ni cookies.**
- **Política de seguridad (CSP):** la página solo puede cargar sus propios archivos y conectarse a la API pública de Discord y al archivo de cifras de este mismo repo. Si alguien intentara inyectar un script externo, el navegador lo bloquea.
- **Las claves nunca van en el código.** Las de TikTok, YouTube, Instagram, Twitch y demás se guardan en *Settings → Secrets* del repo y solo las usa GitHub Actions.

<br>

<div align="center">

Hecha por **EITO** · [Discord](https://discord.gg/ReUtMYvgrx) · [TikTok](https://www.tiktok.com/@eito_mvp) · [Instagram](https://www.instagram.com/edwin_eito/) · [YouTube](https://www.youtube.com/@eito_ttv) · [Twitch](https://www.twitch.tv/eito_ttv)

<sub>Los logotipos de juegos y plataformas pertenecen a sus respectivos dueños.</sub>

</div>
