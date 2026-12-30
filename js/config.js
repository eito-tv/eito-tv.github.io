/* =========================================================
   EITO · CONFIGURACIÓN
   Todo lo que probablemente cambiarás está aquí.
   No hace falta tocar index.html, css ni app.js.
   ========================================================= */
(() => {
  window.EITO_CONFIG = {

    /* ---------- Perfil ---------- */
    profile: {
      name: 'E I T O',
      subtitle: 'Gaming, configs y comunidad en español',
      tagline: 'GAMING · CONFIGURACIONES · COMUNIDAD',
      // Imagen superior dentro del aro RGB: el logo oficial de EITO (no se deforma).
      logo: 'assets/perfil/eito-logo.webp',
      // Opcional: una foto en lugar del logo. Vacío = se muestra el logo.
      photo: ''
    },

    /* ---------- Enlaces ---------- */
    links: {
      discordInvite: 'https://discord.gg/ReUtMYvgrx', // verificado: servidor "E I T O", invitación permanente
      youtube: 'https://www.youtube.com/@eito_ttv',
      tiktok: 'https://www.tiktok.com/@eito_mvp',
      instagram: 'https://www.instagram.com/edwin_eito/',
      twitch: 'https://www.twitch.tv/eito_ttv',
      steam: 'https://steamcommunity.com/profiles/76561199100788703/',
      xbox: 'https://www.xbox.com/es-MX/play/user/Eito%20TTV',
      // PlayStation: el enlace público profile.playstation.com/Eito-MVP mostraba "Algo ha salido mal"
      // al comprobarlo, así que la tarjeta solo copia el ID online. Si tienes un enlace que funcione, ponlo aquí.
      playstation: '',
      // GitHub: la cuenta de esta página (eito-tv.github.io). Si quieres que la tarjeta abra
      // directamente el repositorio del Autoexec, pon aquí su dirección completa en githubAutoexec.
      github: 'https://github.com/eito-tv',
      githubAutoexec: '',
      spotifyProfile: 'https://open.spotify.com/user/mwsxfj27v8s7nly1zycgg9m4a', // (dato anterior, sin uso)
      spotify: 'https://open.spotify.com/user/mwsxfj27v8s7nly1zycgg9m4a?si=f853d8a4ec444426',
      x: 'https://x.com/Lixy_TTV',
      // Discord personal (para que te manden solicitud de amistad). Vacío = la tarjeta solo
      // copia tu usuario. Cuando lo tengas, pega aquí tu enlace (por ejemplo https://discord.com/users/TU_ID).
      discordPersonal: ''
    },

    /* ---------- Discord (sección destacada) ---------- */
    discord: {
      serverName: 'E I T O',
      description: 'Comunidad gamer en español · L4D2 y mucho más',
      personalUser: 'eitotv' // tu usuario personal de Discord (se puede copiar)
    },

    /* ---------- Tarjetas de redes (en este orden) ----------
       app: true  → muestra "Abrir en la aplicación" en móvil.
       copy: lista de { label, value, msg } que se pueden copiar.
       stat: el dato que se ve a la derecha de la tarjeta:
             { value: '600 mil', label: 'likes' } → texto escrito a mano (respaldo).
             live: 'plataforma.dato' (p. ej. 'tiktok.likes') → si GitHub ya trajo esa cifra
             (ver liveStats más abajo), se muestra la real con un punto verde; si no, el texto a mano.
             Sin value ni cifra en vivo = solo el símbolo.
             also: { live: 'plataforma.dato', label } → segunda cifra en vivo debajo (TikTok: seguidores).
             icon: símbolo junto a la cifra (like, award, star, person, medal, trophy, members, playlist).
       theme: colores de otra red (la tarjeta de Discord personal usa los de Discord).
       direct: true → toda la tarjeta es un enlace que abre el perfil (sin panel desplegable). */
    socials: [
      { id: 'tiktok', name: 'TikTok', user: '@eito_mvp', icon: 'tiktok.svg', app: true,
        // Respaldo a mano (9-dic-2026): 739.1 mil likes y 5,912 seguidores. Con TikTok conectado se actualizan solos.
        stat: { value: 739100, label: 'likes', icon: 'like', live: 'tiktok.likes', also: { value: 5912, live: 'tiktok.followers', label: 'seguidores' } },
        copy: [{ label: 'Copiar usuario', value: '@eito_mvp', msg: 'Usuario de TikTok copiado' }] },
      { id: 'instagram', name: 'Instagram', user: '@edwin_eito', icon: 'instagram.svg', app: true,
        stat: { value: 2370, label: 'seguidores', icon: 'person', live: 'instagram.followers' },   // a mano (9-dic-2026)
        copy: [{ label: 'Copiar usuario', value: '@edwin_eito', msg: 'Usuario de Instagram copiado' }] },
      { id: 'github', name: 'GitHub', user: 'eito-tv', icon: 'github.svg', urlKey: 'github',
        stat: { value: 17, label: 'estrellas', icon: 'star', live: 'github.stars' },   // a mano = stats.json del 21-dic-2026
        copy: [{ label: 'Copiar usuario', value: 'eito-tv', msg: 'Usuario de GitHub copiado' }] },
      { id: 'steam', name: 'Steam', user: 'E I T O TT', icon: 'steam.svg', steamClient: true,
        stat: { value: '8', label: 'premios de la comunidad', icon: 'award' },
        copy: [{ label: 'Copiar URL', value: 'link', msg: 'URL de Steam copiada' },
               { label: 'Copiar código de amigo', value: '1140522975', msg: 'Código de amigo de Steam copiado' }] },
      { id: 'twitch', name: 'Twitch', user: 'eito_ttv', icon: 'twitch.svg', app: true,
        stat: { value: '50', label: 'seguidores', icon: 'person', live: 'twitch.followers' },
        copy: [{ label: 'Copiar canal', value: 'eito_ttv', msg: 'Canal de Twitch copiado' }] },
      { id: 'youtube', name: 'YouTube', user: '@eito_ttv', icon: 'youtube.svg', app: true,
        stat: { value: 3410, label: 'suscriptores', icon: 'person', live: 'youtube.subscribers' },   // a mano = stats.json del 21-dic-2026
        copy: [{ label: 'Copiar identificador', value: '@eito_ttv', msg: 'Identificador de YouTube copiado' }] },
      { id: 'xbox', name: 'Xbox', user: 'Eito TTV', icon: 'xbox.svg',
        stat: { value: '1,200', label: 'seguidores', icon: 'medal' },
        note: 'Xbox pide iniciar sesión para ver perfiles.',
        copy: [{ label: 'Copiar gamertag', value: 'Eito TTV', msg: 'Gamertag de Xbox copiado' }] },
      // Spotify y X: panel desplegable como GitHub (QR + abrir en la app + navegador + copiar enlace).
      // appUri: dirección que abre la app de escritorio si está instalada (en celular se usa el enlace web,
      // que Android/iPhone abren en la app). X no tiene una para computadora: ahí abre la web.
      { id: 'spotify', name: 'Spotify', user: 'Perfil personal de Spotify', icon: 'spotify.svg', urlKey: 'spotify',
        appLabel: 'Abrir en la aplicación', appUri: 'spotify:user:mwsxfj27v8s7nly1zycgg9m4a',
        stat: { value: '8', label: 'playlists', icon: 'playlist' },
        copy: [{ label: 'Copiar enlace', value: 'link', msg: 'Enlace de Spotify copiado' }] },
      { id: 'x', name: 'X', user: '@Lixy_TTV', icon: 'x.svg', urlKey: 'x',
        appLabel: 'Abrir en la aplicación',
        stat: { icon: 'person', title: 'Mi perfil de X' },
        copy: [{ label: 'Copiar enlace', value: 'link', msg: 'Enlace de X copiado' }] },
      { id: 'playstation', name: 'PlayStation', user: 'Eito-MVP', icon: 'playstation.svg',
        stat: { icon: 'trophy', title: 'Trofeos y comunidad de PlayStation' },
        copy: [{ label: 'Copiar ID online', value: 'Eito-MVP', msg: 'ID de PlayStation copiado' }] },
      // Discord personal: el servidor ya tiene su propio bloque arriba; esta tarjeta es para
      // mandarte solicitud de amistad. Con links.discordPersonal vacío solo copia tu usuario.
      { id: 'discord-amigo', theme: 'discord', name: 'Discord', user: 'eitotv', icon: 'discord.svg', app: true, urlKey: 'discordPersonal',
        stat: { icon: 'person', label: 'agrégame', title: 'Mándame solicitud de amistad en Discord' },
        note: 'Para agregarme: copia mi usuario y en Discord ve a Amigos › Añadir amigo.',
        copy: [{ label: 'Copiar mi usuario', value: 'eitotv', msg: 'Usuario de Discord copiado' }] }
    ],

    /* ---------- Perfiles de juegos ----------
       url: abre el perfil · copy: se copia al pulsar (ID, etiqueta o nombre).
       Sin url ni copy = "Perfil próximamente". */
    gameProfiles: [
      { name: 'Steam', detail: 'E I T O TT', url: 'https://steamcommunity.com/profiles/76561199100788703/', color: '#66c0f4', icon: 'steam.svg' },
      { name: 'Roblox', detail: 'えどうぃん愛', url: 'https://www.roblox.com/es/users/3318500847/profile', color: '#e8eaed', logo: 'assets/logos-juegos/roblox.svg', invert: true },
      { name: 'Epic Games', detail: 'E I T O 栄人', copy: 'E I T O 栄人', copyMsg: 'Nombre de Epic Games copiado', color: '#9d4dff', logo: 'assets/logos-juegos/fortnite.svg' },
      { name: 'Brawl Stars', detail: '#2RRROY98LY', copy: '#2RRROY98LY', copyMsg: 'Etiqueta de Brawl Stars copiada', color: '#ffc400', logo: 'assets/logos-juegos/brawlstars.webp' },
      { name: 'Xbox', detail: 'Eito TTV', url: 'https://www.xbox.com/es-MX/play/user/Eito%20TTV', color: '#2bd65a', icon: 'xbox.svg' },
      { name: 'PlayStation', detail: 'Eito-MVP', copy: 'Eito-MVP', copyMsg: 'ID online de PlayStation copiado', color: '#2f8cff', icon: 'playstation.svg' }
    ],

    /* ---------- Mis 7 juegos favoritos ----------
       logo: logotipo oficial (assets/logos-juegos/) · image: imagen oficial del juego.
       profile: mi perfil en ese juego (url para abrir, copy para copiar).
       Los botones bajo mi nombre (solo logotipo) y las tarjetas de la galería
       hacen LO MISMO: bajan despacio hasta la tarjeta del juego y abren su ficha.
       chipColor: color propio del botón bajo mi nombre (borde y luz suave). accent: galería y ficha. */
    games: [
      { id: 'l4d2', name: 'Left 4 Dead 2', short: 'L4D2', logo: 'assets/logos-juegos/l4d2.webp', image: 'assets/juegos/l4d2-pantano.webp', accent: '#d63a2f', chipColor: '#b3141c',
        profile: { label: 'Mi perfil de Steam', url: 'https://steamcommunity.com/profiles/76561199100788703/' }, resources: true },
      { id: 'minecraft', name: 'Minecraft', short: 'Minecraft', logo: 'assets/logos-juegos/minecraft.svg', image: 'assets/juegos/minecraft-bosque.webp', accent: '#5aa02c', chipColor: '#2e8b2e' },
      { id: 'warzone', name: 'Call of Duty: Warzone', short: 'Warzone', logo: 'assets/logos-juegos/warzone.webp', image: 'assets/juegos/warzone-ciudad.webp', accent: '#9bbf3b', chipColor: '#8f2d1c' },
      { id: 'fortnite', name: 'Fortnite', short: 'Fortnite', logo: 'assets/logos-juegos/fortnite.svg', image: 'assets/juegos/fortnite-cielo.webp', accent: '#9d4dff', chipColor: '#2f7dff',
        profile: { label: 'Nombre en Epic Games', copy: 'E I T O 栄人', msg: 'Nombre de Epic Games copiado' } },
      { id: 'overwatch', name: 'Overwatch 2', short: 'Overwatch 2', logo: 'assets/logos-juegos/overwatch.svg', image: 'assets/juegos/overwatch-base.webp', accent: '#f99e1a', chipColor: '#f28c12' },
      { id: 'roblox', name: 'Roblox', short: 'Roblox', logo: 'assets/logos-juegos/roblox.svg', logoInvert: true, image: 'assets/juegos/roblox-dragones.webp', accent: '#e8eaed', chipColor: '#c4c9d1',
        profile: { label: 'Mi perfil de Roblox', url: 'https://www.roblox.com/es/users/3318500847/profile' } },
      { id: 'brawlstars', name: 'Brawl Stars', short: 'Brawl Stars', logo: 'assets/logos-juegos/brawlstars.webp', image: 'assets/juegos/brawl-desierto.webp', accent: '#ffc400', chipColor: '#c99a06',
        profile: { label: 'Mi etiqueta', copy: '#2RRROY98LY', msg: 'Etiqueta de Brawl Stars copiada' } }
    ],

    /* ---------- Fondos del carrusel ----------
       PC (1280-1600 px) y móvil (576x1024) en assets/fondos/.
       Minecraft es el protagonista; Left 4 Dead 2 y Warzone aparecen de vez en cuando.
       Están ordenados por luz (día → atardecer → noche) para que el cambio sea suave.
       dim: oscurecimiento extra (0 a 0.4) para imágenes muy claras. */
    backgrounds: [
      { game: 'Minecraft', desktop: 'assets/fondos/mc-bosque-luz-pc.webp', mobile: 'assets/fondos/mc-bosque-luz-movil.webp', dim: 0.12 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-llanura-montanas-pc.webp', mobile: 'assets/fondos/mc-llanura-montanas-movil.webp', dim: 0.12 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-aldea-llanura-pc.webp', mobile: 'assets/fondos/mc-aldea-llanura-movil.webp', dim: 0.12 },
      { game: 'Minecraft', desktop: 'assets/fondos/minecraft-bosque-pc.webp', mobile: 'assets/fondos/minecraft-bosque-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-montanas-bosque-pc.webp', mobile: 'assets/fondos/mc-montanas-bosque-movil.webp', dim: 0.15 },
      { game: 'Call of Duty: Warzone', desktop: 'assets/fondos/warzone-ciudad-pc.webp', mobile: 'assets/fondos/warzone-ciudad-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-picos-nevados-pc.webp', mobile: 'assets/fondos/mc-picos-nevados-movil.webp', dim: 0.18 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-lago-helado-pc.webp', mobile: 'assets/fondos/mc-lago-helado-movil.webp', dim: 0.18 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-nieve-aldea-pc.webp', mobile: 'assets/fondos/mc-nieve-aldea-movil.webp', dim: 0.18 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-lago-montanas-pc.webp', mobile: 'assets/fondos/mc-lago-montanas-movil.webp', dim: 0.15 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-picos-rio-pc.webp', mobile: 'assets/fondos/mc-picos-rio-movil.webp', dim: 0.15 },
      { game: 'Call of Duty: Warzone', desktop: 'assets/fondos/warzone-nieve-pc.webp', mobile: 'assets/fondos/warzone-nieve-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-valle-frondoso-pc.webp', mobile: 'assets/fondos/mc-valle-frondoso-movil.webp', dim: 0.1 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-cueva-montana-pc.webp', mobile: 'assets/fondos/mc-cueva-montana-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-desierto-pc.webp', mobile: 'assets/fondos/mc-desierto-movil.webp', dim: 0.12 },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-canal-jungla-pc.webp', mobile: 'assets/fondos/mc-canal-jungla-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-tundra-atardecer-pc.webp', mobile: 'assets/fondos/mc-tundra-atardecer-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-jungla-atardecer-pc.webp', mobile: 'assets/fondos/mc-jungla-atardecer-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-mesa-lago-pc.webp', mobile: 'assets/fondos/mc-mesa-lago-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-badlands-rio-pc.webp', mobile: 'assets/fondos/mc-badlands-rio-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-manglar-atardecer-pc.webp', mobile: 'assets/fondos/mc-manglar-atardecer-movil.webp' },
      { game: 'Left 4 Dead 2', desktop: 'assets/fondos/l4d2-pantano-pc.webp', mobile: 'assets/fondos/l4d2-pantano-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-cueva-frondosa-pc.webp', mobile: 'assets/fondos/mc-cueva-frondosa-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-aldea-noche-pc.webp', mobile: 'assets/fondos/mc-aldea-noche-movil.webp' },
      { game: 'Left 4 Dead 2', desktop: 'assets/fondos/l4d2-niebla-pc.webp', mobile: 'assets/fondos/l4d2-niebla-movil.webp' },
      { game: 'Minecraft', desktop: 'assets/fondos/mc-noche-pc.webp', mobile: 'assets/fondos/mc-noche-movil.webp' },
      { game: 'Left 4 Dead 2', desktop: 'assets/fondos/l4d2-puente-pc.webp', mobile: 'assets/fondos/l4d2-puente-movil.webp' }
    ],
    backgroundSeconds: 8,   // cada cuánto cambia el fondo (en segundos)
    backgroundFade: 1.6,    // duración del fundido cruzado (en segundos)

    /* ---------- Música (reproductor propio con archivos locales) ----------
       Pon tus canciones en assets/audio/ y añádelas a "tracks".
       Si hay más de una, aparecen los botones de anterior y siguiente.
       · startSeconds: segundo desde el que empieza al pulsar Reproducir
         (y al que vuelve el botón ↺). 0 = desde el principio.
       · cover: portada que se ve en el reproductor (solo ahí).
       · tag: etiqueta pequeña junto al artista (por ejemplo "Fragmento").
       Usa solo audio que tengas permiso de usar. Nunca suena sola al abrir la página. */
    music: {
      volume: 0.5,               // volumen inicial (0.5 = 50 %)
      loop: true,                // true = la canción se repite sin fin hasta que se pause
      tracks: [
        {
          title: 'CALL ME',
          artist: '90sFlav',
          file: 'assets/audio/call-me.mp3',
          startSeconds: 0,       // ← segundo desde el que empieza al pulsar Reproducir
          // Portada actual: el logo de EITO. Para usar la imagen de referencia de la
          // canción, cambia a: 'assets/audio/referencia-portada-call-me.jpg'
          cover: 'assets/audio/portada-eito.jpg'
        }
      ]
    },

    /* ---------- Recursos de Left 4 Dead 2 ----------
       file: archivo dentro del proyecto (botón Descargar, solo si existe).
       url: enlace externo (botón con el texto de "action", o "Abrir"). Una carpeta de esta página
            ("eitox/") se abre en la misma pestaña.
       cover: imagen de portada, solo en las tarjetas anchas.
       Ambos vacíos = el recurso NO se muestra (así la página no se llena de "Próximamente").
       Con 1 o 2 recursos se ven como tarjetas anchas con su descripción; con 3 o más, en cuadrícula. */
    resources: [
      { id: 'eitox', title: 'EITOX: mi launcher', short: 'EITOX, mi launcher', desc: 'Pon mods, sprays, mira, contornos y menú propio sin tocar ni un archivo. Gratis y con el código a la vista.', file: '', url: 'eitox/', action: 'Ver launcher', tag: 'APP', icon: 'eitox', cover: 'eitox/img/fondos/no_mercy.webp' },
      { id: 'autoexec', title: 'Autoexec sencillo', short: 'Autoexec sencillo', desc: 'Mi autoexec de L4D2 listo para copiar: null movement, red y LERP, FOV, viewmodel y glows.', file: '', url: 'https://github.com/eito-tv/Autoexec-sencillon', action: 'Ver en GitHub', tag: 'CFG', icon: 'cfg' },
      { title: 'Configuraciones competitivas', short: 'Competitivo', desc: 'Ajustes para versus y partidas competitivas.', file: '', url: '', tag: 'VERSUS', icon: 'target' },
      { title: 'Packs de mods', short: 'Mods', desc: 'Mods que uso y recomiendo.', file: '', url: '', tag: 'MODS', icon: 'crate' },
      { title: 'HUDs', short: 'HUDs', desc: 'Interfaces limpias y fáciles de leer.', file: '', url: '', tag: 'HUD', icon: 'hud' },
      { title: 'Optimizaciones', short: 'Optimización', desc: 'Más FPS y menos tirones en PC.', file: '', url: '', tag: 'FPS', icon: 'bolt' },
      { title: 'Guías y tutoriales', short: 'Guías', desc: 'Paso a paso, explicado fácil.', file: '', url: '', tag: 'GUÍA', icon: 'book' }
    ],
    // Otras guías (PC en general). url vacía = no se muestra.
    guides: [
      { title: 'WINDOWS', sub: 'Optimización', url: '' },
      { title: 'NVIDIA', sub: 'Configuración', url: '' },
      { title: 'GAMING', sub: 'FPS y ajustes', url: '' }
    ],

    /* ---------- Discord en vivo ----------
       Los miembros y los miembros en línea se piden a la API pública de Discord
       con la invitación de links.discordInvite (no necesita claves ni tokens).
       Las cifras de las demás redes son textos fijos (socials › stat). */
    stats: {
      discordLive: true,
      discordSeconds: 60     // cada cuánto se vuelve a consultar Discord (solo con la página a la vista)
    },

    /* ---------- Cifras en vivo de las demás redes ----------
       GitHub Actions (.github/workflows/estadisticas.yml) consulta TikTok, YouTube, Instagram,
       Twitch y GitHub cada 15 minutos con tus claves guardadas en Secrets y publica stats.json
       en la rama "estadisticas". La página lo lee de aquí. Las claves NUNCA llegan a la página.
       Si una cifra no existe o es más vieja que maxAgeHours, se usa la escrita a mano. */
    liveStats: {
      url: 'https://raw.githubusercontent.com/eito-tv/eito-tv.github.io/estadisticas/stats.json',
      refreshMinutes: 5,     // cada cuánto la página vuelve a leer el archivo (solo a la vista)
      maxAgeHours: 72
    },

    /* ---------- Clips de mis partidas ----------
       Sección al final de la página. Vacía = la sección no se muestra.
       Cada clip: { title, game, thumb, video } o { title, game, thumb, url }
       · video: archivo propio (ej. 'assets/clips/clutch-l4d2.mp4') → se reproduce en la página.
       · url: enlace a YouTube/TikTok/Twitch → se abre en otra pestaña.
       · thumb: miniatura (ej. 'assets/clips/clutch-l4d2.webp'). Opcional.
       Ejemplo (bórrale las // para usarlo):
       // { title: 'Clutch en Versus', game: 'Left 4 Dead 2', thumb: 'assets/clips/clutch.webp', video: 'assets/clips/clutch.mp4' } */
    clips: [],

    /* ---------- Mis proyectos (GitHub y más) ----------
       Sección propia con tarjetas. Vacía = la sección y su botón en la barra no se muestran.
       Cada proyecto:
       · title / desc ... nombre y una frase corta.
       · url ............ enlace principal (por ejemplo el repositorio en GitHub). Obligatorio.
       · repo ........... 'usuario/repositorio' (opcional): muestra sus estrellas REALES de GitHub
                          (las trae el workflow a stats.json; tarda hasta su siguiente ejecución).
       · tags ........... etiquetas cortas, hasta 4 (p. ej. ['L4D2', 'CFG']).
       · image .......... captura 16:9 (640x360 webp) en assets/proyectos/ (opcional; sin
                          imagen se ve el símbolo de GitHub).
       · color .......... color del borde y brillo (opcional, p. ej. '#d63a2f').
       · action ......... texto del botón (por defecto "Ver en GitHub" o "Abrir").
       · links .......... botones extra: [{ label: 'Descargar', url: '...' }, { label: 'Video', url: '...' }]
       Ejemplo (bórrale las // para usarlo):
       // { title: 'Autoexec sencillo', desc: 'Mi autoexec de L4D2 listo para copiar.', url: 'https://github.com/eito-tv/Autoexec-sencillon',
       //   repo: 'eito-tv/Autoexec-sencillon', tags: ['L4D2', 'CFG'], color: '#d63a2f' } */
    projects: [
      { title: 'EITO RGB', desc: 'Mi programa gratis para el teclado Attack Shark R82 HE: luces, Rapid Trigger, teclas y macros, sin usar GearHub.', url: 'https://eito-tv.github.io/eito-rgb/', action: 'Ver programa',
        repo: 'eito-tv/eito-rgb', tags: ['TECLADO', 'WINDOWS', 'BETA'], image: 'assets/proyectos/eito-rgb.webp', color: '#ffcb47', links: [{ label: 'Ver el código', url: 'https://github.com/eito-tv/eito-rgb' }] }
    ],
    projectsInNav: true,   // con proyectos, aparece "Proyectos" en la barra (false = no)

    /* ---------- Animaciones ---------- */
    effects: {
      goldStars: true,       // estrellas doradas de cuatro puntas (entre el fondo y el contenido)
      maxStarsDesktop: 46,   // v13: con música se ven todas; en pausa, unas 3/4
      maxStarsMobile: 22,
      counterSeconds: 1.6,   // duración del conteo de Discord (de 0 a la cifra real, en cada carga)
      ringSeconds: 1.5,      // una vuelta del aro RGB del logo (celular y computadora)
      ringSecondsReduced: 3  // la misma vuelta si el sistema pide "reducir animaciones" (más calmado, pero gira)
    }
  };
})();
