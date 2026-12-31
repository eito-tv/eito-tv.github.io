/* Página de EITOX: la puerta, los fondos, la descarga y las cinco pruebas (mods, sprays, linterna, mira y autoexec, y reparar).
   Cada parte es independiente: si una falla, las demás siguen. Sin JavaScript la página se lee y se descarga igual. */
(() => {
  'use strict';
  const $ = (s, en = document) => en.querySelector(s);
  const $$ = (s, en = document) => [...en.querySelectorAll(s)];
  const raiz = document.documentElement, cuerpo = document.body;
  const quieto = () => raiz.classList.contains('quieto');
  const guarda = (donde, k, v) => { try { donde.setItem(k, v); } catch (_) { /* navegación privada */ } };
  const lee = (donde, k) => { try { return donde.getItem(k); } catch (_) { return null; } };
  const REPO = 'https://github.com/eito-tv/EITOX/releases/latest';
  const PAGINA = 'https://eito-tv.github.io/eitox/';
  const esCelular = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 2 && /Macintosh/.test(navigator.userAgent));

  const intenta = (nombre, hacer) => { try { hacer(); } catch (e) { console.error('EITOX ·', nombre, e); } };

  function aviso(texto) {
    const p = document.createElement('p');
    p.textContent = texto;
    $('#avisos').replaceChildren(p);
    setTimeout(() => p.remove(), 5200);
  }

  /* ---------- La puerta del refugio ---------- */
  function puerta() {
    const caja = $('#puerta'), video = $('video', caja);
    if (!raiz.classList.contains('con-puerta')) { caja.remove(); return; }
    let lista = false;
    const abre = () => {
      if (lista) return;
      lista = true;
      guarda(sessionStorage, 'eitox-puerta', '1');
      caja.classList.add('abierta');
      cuerpo.style.overflow = 'auto';
      setTimeout(() => { raiz.classList.remove('con-puerta'); cuerpo.style.overflow = ''; caja.remove(); }, 480);
      ['keydown', 'wheel', 'touchmove'].forEach(e => removeEventListener(e, abre));
    };
    video.src = 'video/puerta.mp4';
    video.addEventListener('ended', abre);
    video.addEventListener('error', abre);
    video.play().catch(abre);
    caja.addEventListener('click', abre);
    ['keydown', 'wheel', 'touchmove'].forEach(e => addEventListener(e, abre, { passive: true }));
    setTimeout(() => { if (video.currentTime < 0.05) abre(); }, 1600);   // no llegó a tiempo: nadie espera
    setTimeout(abre, 5000);
  }

  /* ---------- Los fondos vivos ---------- */
  const LUGARES = [['no_mercy', 'No Mercy'], ['the_parish', 'The Parish'], ['dark_carnival', 'Dark Carnival'], ['dead_center', 'Dead Center'], ['swamp_fever', 'Swamp Fever'],
    ['blood_harvest', 'Blood Harvest'], ['hard_rain', 'Hard Rain'], ['last_stand', 'The Last Stand'], ['el_metro', 'El metro de No Mercy'], ['dead_air', 'Dead Air']];
  const fondos = { ahora: 0, reloj: 0, aLaVista: true, elegido: false };
  const ahorro = !!(navigator.connection && navigator.connection.saveData);

  function ponerFondo(n) {
    fondos.ahora = (n + LUGARES.length) % LUGARES.length;
    const [id, nombre] = LUGARES[fondos.ahora], video = $('#vivo');
    video.classList.remove('va');
    video.pause();
    $('#fijo').src = `img/fondos/${id}.webp`;
    cuerpo.dataset.lugar = id;
    $('#lugar').textContent = nombre;
    if (quieto() || ahorro) { video.removeAttribute('src'); return; }
    video.src = `video/${id}.mp4`;
    mueve();
  }
  function mueve() {
    const video = $('#vivo');
    if (quieto() || ahorro || !fondos.aLaVista || document.hidden) { video.pause(); return; }
    if (video.getAttribute('src')) video.play().catch(() => { /* ahorro de batería: se queda la imagen */ });
  }
  function relevo() {
    clearInterval(fondos.reloj);
    const solo = !quieto() && !ahorro && !fondos.elegido && !esCelular;
    $('#ritmo').textContent = solo ? 'Cambia cada 30 s' : 'Diez campañas';
    if (solo) fondos.reloj = setInterval(() => { if (fondos.aLaVista && !document.hidden) ponerFondo(fondos.ahora + 1); }, 30000);
  }
  function losFondos() {
    $('#vivo').addEventListener('playing', e => e.target.classList.add('va'));
    const elige = paso => () => { fondos.elegido = true; ponerFondo(fondos.ahora + paso); relevo(); };
    $('#antes').addEventListener('click', elige(-1));
    $('#despues').addEventListener('click', elige(1));
    new IntersectionObserver(([v]) => { fondos.aLaVista = v.isIntersecting; mueve(); }).observe($('#inicio'));
    document.addEventListener('visibilitychange', mueve);
    ponerFondo(0);
    relevo();
  }

  /* ---------- Menú, secciones y animaciones ---------- */
  function elMenu() {
    const abre = $('#abreMenu'), menu = $('#menu');
    const pon = si => {
      raiz.classList.toggle('con-menu', si);
      abre.setAttribute('aria-expanded', String(si));
      if (si) $('nav a', menu).focus(); else if (menu.contains(document.activeElement)) abre.focus();
    };
    abre.addEventListener('click', () => pon(!raiz.classList.contains('con-menu')));
    $('#velo').addEventListener('click', () => pon(false));
    addEventListener('keydown', e => { if (e.key === 'Escape' && raiz.classList.contains('con-menu')) pon(false); });
    menu.addEventListener('click', e => { if (e.target.closest('a') && raiz.classList.contains('con-menu')) { raiz.classList.remove('con-menu'); abre.setAttribute('aria-expanded', 'false'); } });

    const enlaces = new Map($$('nav a', menu).map(a => [a.hash.slice(1), a]));
    const marca = id => enlaces.forEach((a, k) => { if (k === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    const ojo = new IntersectionObserver(vistas => vistas.forEach(v => { if (v.isIntersecting) marca(v.target.id); }), { rootMargin: '-35% 0px -60%' });
    enlaces.forEach((_, id) => ojo.observe(document.getElementById(id)));
    new IntersectionObserver(([v]) => $('#fija').classList.toggle('va', !v.isIntersecting)).observe($('.cartel .botones'));

    const palanca = $('#animar');
    const di = () => palanca.setAttribute('aria-checked', String(!quieto()));
    palanca.addEventListener('click', () => {
      raiz.classList.toggle('quieto');
      guarda(localStorage, 'eitox-animar', quieto() ? 'no' : 'si');
      di(); ponerFondo(fondos.ahora); relevo(); contornos.pinta();
    });
    di();
  }

  /* ---------- Descarga: siempre la última versión publicada ---------- */
  async function laDescarga() {
    if (esCelular) {
      $$('.descarga').forEach(a => {
        $('em', a).textContent = 'Enviar a mi PC';
        $('use', a).setAttribute('href', '#i-envia');
        a.addEventListener('click', e => { e.preventDefault(); enviar(); });
      });
      $('[data-nota]').textContent = 'EITOX se instala en una PC con Windows. Mándate el enlace y ábrelo ahí.';
    }
    let v = null;
    try { v = JSON.parse(lee(sessionStorage, 'eitox-version')); } catch (_) { /* nada guardado */ }
    if (!v || Date.now() - v.cuando > 6e5) {
      const r = await fetch('https://api.github.com/repos/eito-tv/EITOX/releases/latest', { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) return;                                             // los botones llevan a la página de la versión
      const d = await r.json(), f = (d.assets || []).find(x => /^EITOX-Setup-[\w.-]+\.exe$/.test(x.name));
      if (!f || !f.browser_download_url.startsWith('https://github.com/eito-tv/EITOX/')) return;
      v = { cuando: Date.now(), tag: String(d.tag_name).replace(/^v/, ''), mb: Math.round(f.size / 1048576), url: f.browser_download_url, huella: String(f.digest || '').replace(/^sha256:/, '') };
      guarda(sessionStorage, 'eitox-version', JSON.stringify(v));
    }
    if (!esCelular) $$('.descarga').forEach(a => { a.href = v.url; });
    // Lo marcado «Llega con la 0.7.0» se quita solo cuando esa versión (o una posterior) ya se puede descargar.
    const [mayor, menor] = v.tag.split('.').map(Number);
    if (mayor > 0 || menor >= 7) $$('[data-pronto]').forEach(x => x.remove());
    $$('[data-ficha]').forEach(p => { p.textContent = `Versión ${v.tag} • ${v.mb} MB • Gratis`; });
    if (/^[0-9a-f]{64}$/.test(v.huella)) {
      const c = document.createElement('code');
      c.textContent = v.huella;
      $('#huella').replaceChildren(`EITOX ${v.tag}, SHA-256: `, c);
    }
  }
  async function enviar() {
    const que = { title: 'EITOX para Left 4 Dead 2', text: 'Ábrelo en tu PC con Windows:', url: PAGINA };
    if (navigator.share) {
      try { await navigator.share(que); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(PAGINA); aviso('Enlace copiado. Pégalo en un chat contigo y ábrelo en tu PC.'); }
    catch (_) { aviso('En tu PC, entra a eito-tv.github.io/eitox'); }
  }

  /* ---------- Prueba 1: Mis mods ---------- */
  function losMods() {
    const lista = $('#mods-lista'), cuenta = $('#mods-cuenta'), poner = $('#mods-poner'), tramos = $('#mods-tramos');
    tramos.append(...Array.from({ length: 16 }, () => document.createElement('i')));
    let puestos = '', reloj = 0;
    const marcados = () => $$('.mod[aria-pressed=true]', lista);
    const di = (fuerte, suave, mal) => {
      const b = document.createElement('b'), s = document.createElement('small');
      b.textContent = fuerte; s.textContent = suave; s.classList.toggle('mal', !!mal);
      cuenta.replaceChildren(b, s);
    };
    const nombres = l => l.map(m => $('b', m).textContent);
    const mira = () => {
      const l = marcados(), mb = l.reduce((n, m) => n + Number(m.dataset.mb), 0), choca = l.filter(m => m.dataset.choca);
      if (!l.length) di('Ninguno marcado', puestos ? 'Al guardar, tu juego queda sin mods.' : 'Toca los que quieras llevar.');
      else if (choca.length > 1) di(`${l.length} marcados (${mb} MB)`, `Dos cambian la escopeta. Se ve la de arriba: ${$('b', choca[0]).textContent}.`, true);
      else di(`${l.length} ${l.length === 1 ? 'marcado' : 'marcados'} (${mb} MB)`, nombres(l).join() === puestos ? 'Ya están en el juego.' : 'Sirven en Versus.');
      poner.disabled = nombres(l).join() === puestos;
      poner.textContent = puestos ? 'Guardar cambios' : 'Poner en el juego';
      tramos.classList.remove('va');
    };
    lista.addEventListener('click', e => {
      const m = e.target.closest('.mod');
      if (!m || m.disabled || reloj) return;
      const si = m.getAttribute('aria-pressed') !== 'true';
      m.setAttribute('aria-pressed', String(si));
      $('em', m).textContent = si ? 'Marcado' : 'Marcar';
      mira();
    });
    poner.addEventListener('click', () => {
      const l = nombres(marcados()), t = $$('i', tramos);
      t.forEach(i => i.classList.remove('ya'));
      tramos.classList.add('va');
      poner.disabled = true;
      let n = 0;
      const fin = () => {
        clearInterval(reloj); reloj = 0;
        t.forEach(i => i.classList.add('ya'));
        puestos = l.join();
        di(l.length ? `Listo: ${l.length} ${l.length === 1 ? 'mod puesto' : 'mods puestos'}` : 'Tu juego, sin mods', 'En EITOX, ahora solo faltaría pulsar «Jugar».');
        poner.textContent = 'Guardar cambios';
      };
      if (quieto()) { fin(); return; }
      reloj = setInterval(() => { if (n < t.length) t[n++].classList.add('ya'); else fin(); }, 70);
    });
  }

  /* ---------- Lo que comparten los sprays y la linterna: la pared y tu imagen ---------- */
  const carga = src => new Promise((bien, mal) => { const i = new Image(); i.onload = () => bien(i); i.onerror = mal; i.src = src; });
  const nuevoLienzo = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  /* La pared se dibuja a 320x180 y se agranda sin suavizar. Con lámpara, la del refugio en tramas de puntos; sin ella, alumbrada por igual. */
  const TRAMA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function ladrillos(conLampara) {
    const base = nuevoLienzo(960, 540);
    const chica = nuevoLienzo(320, 180);
    const x = chica.getContext('2d'), d = x.createImageData(320, 180), B = [[74, 81, 96], [80, 88, 104], [68, 75, 90], [84, 92, 108], [71, 79, 94]];
    for (let py = 0; py < 180; py++) for (let px = 0; px < 320; px++) {
      const f = Math.floor(py / 10), dx = (px + (f % 2 ? 15 : 0)) % 30, dy = py % 10, c = Math.floor((px + (f % 2 ? 15 : 0)) / 30);
      const junta = dx < 1 || dy < 1, tono = B[(f * 7 + c * 3 + f * c) % 5];
      const lejos = Math.hypot((px - 160) / 1.7, py - 62) / 118;     // 0 bajo la lámpara, 1 en las esquinas
      const nivel = Math.max(0, Math.min(6, Math.floor((1.12 - lejos) * 6 + TRAMA[((py & 3) << 2) | (px & 3)] / 16)));
      const luz = conLampara ? .34 + nivel * .15 : 1.45, calor = conLampara ? nivel * 4 : 8, k = (py * 320 + px) * 4;
      const v = junta ? [34, 38, 47] : dy === 1 ? tono.map(n => n + 14) : dy === 9 ? tono.map(n => n - 14) : tono;
      d.data[k] = v[0] * luz + calor * 1.5; d.data[k + 1] = v[1] * luz + calor; d.data[k + 2] = v[2] * luz + calor * .3; d.data[k + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    const b = base.getContext('2d'); b.imageSmoothingEnabled = false; b.drawImage(chica, 0, 0, 960, 540);
    return base;
  }
  /* Como en el juego: la imagen se guarda a 256 px. */
  const prepara = (img, cuadros = 1, nitida = false) => {
    const w = (img.width || img.naturalWidth) / cuadros, h = img.height || img.naturalHeight, e = Math.min(256 / w, 256 / h);
    const c = nuevoLienzo(256);
    const x = c.getContext('2d'); x.imageSmoothingEnabled = !nitida; x.imageSmoothingQuality = 'high';
    const aw = Math.round(w * e), ah = Math.round(h * e);
    x.drawImage(img, 0, 0, w, h, (256 - aw) >> 1, (256 - ah) >> 1, aw, ah);
    return c;
  };
  /* Tu imagen, elegida o arrastrada: se abre aquí y no se envía a ningún sitio. */
  function recibe(entrada, zona, usa) {
    const abre = async archivo => {
      if (!archivo) return;
      if (!archivo.type.startsWith('image/')) { aviso('Eso no es una imagen.'); return; }
      try { usa(prepara(await createImageBitmap(archivo))); }
      catch (_) { aviso('Tu navegador no pudo abrir esa imagen. Prueba con un PNG o un JPG.'); }
    };
    entrada.addEventListener('change', e => { abre(e.target.files[0]); e.target.value = ''; });
    ['dragover', 'dragenter'].forEach(t => zona.addEventListener(t, e => { e.preventDefault(); zona.classList.add('encima'); }));
    ['dragleave', 'drop'].forEach(t => zona.addEventListener(t, () => zona.classList.remove('encima')));
    zona.addEventListener('drop', e => { e.preventDefault(); abre(e.dataTransfer.files[0]); });
  }

  /* ---------- Prueba 2: Sprays ---------- */
  function losSprays() {
    const g = $('#pared').getContext('2d'), muro = $('#muro'), base = ladrillos(true);
    const PINTA = 330;                                                // lo que ocupa el spray en la pared, pegado a los ladrillos
    let turno = 0;
    const pinta = spray => {
      const yo = ++turno;
      g.drawImage(base, 0, 0);
      const x0 = 480 - PINTA / 2, y0 = 270 - PINTA / 2, n = 22, paso = 256 / n, lado = PINTA / n;
      const cuadros = Array.from({ length: n * n }, (_, k) => k).sort((a, b) => ((a * 7919) % 484 + Math.floor(a / n) * 14) - ((b * 7919) % 484 + Math.floor(b / n) * 14));
      const pon = k => { const cx = k % n, cy = Math.floor(k / n); g.drawImage(spray, cx * paso, cy * paso, paso, paso, x0 + cx * lado, y0 + cy * lado, lado + .5, lado + .5); };
      const remata = () => {
        const poros = document.createElement('canvas'); poros.width = poros.height = PINTA;      // los ladrillos, solo donde hay pintura
        const p = poros.getContext('2d'); p.drawImage(base, x0, y0, PINTA, PINTA, 0, 0, PINTA, PINTA); p.globalCompositeOperation = 'destination-in'; p.drawImage(spray, 0, 0, PINTA, PINTA);
        g.drawImage(base, 0, 0);
        g.drawImage(spray, x0, y0, PINTA, PINTA);
        g.save(); g.globalAlpha = .34; g.globalCompositeOperation = 'overlay'; g.drawImage(poros, x0, y0); g.restore();
        muro.classList.remove('pinta');
      };
      if (quieto()) { remata(); return; }
      muro.classList.add('pinta');
      let k = 0;
      const sigue = () => {
        if (yo !== turno) return;
        for (let j = 0; j < 14 && k < cuadros.length; j++) pon(cuadros[k++]);
        if (k < cuadros.length) requestAnimationFrame(sigue); else remata();
      };
      requestAnimationFrame(sigue);
    };
    const EJEMPLOS = { eito: ['img/eito.webp', 1], botiquin: ['img/objetos/botiquin.webp', 22, true], molotov: ['img/objetos/molotov.webp', 3, true] };
    const botones = $$('[data-spray]');
    const elige = async id => { const [src, n, nitida] = EJEMPLOS[id]; botones.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.spray === id))); pinta(prepara(await carga(src), n, nitida)); };
    botones.forEach(b => b.addEventListener('click', () => elige(b.dataset.spray)));
    recibe($('#mi-imagen'), muro, i => { botones.forEach(b => b.setAttribute('aria-pressed', 'false')); pinta(i); });
    g.drawImage(base, 0, 0);
    alVer(muro, () => elige('eito'));
  }

  /* ---------- Prueba 3: Linterna ---------- */
  function laLinterna() {
    const lienzo = $('#haz'), g = lienzo.getContext('2d'), zona = $('#oscuro'), tamano = $('#luz-tamano'), botones = $$('[data-luz]');
    const clara = ladrillos(false), R = 230, tela = nuevoLienzo(R * 2), haz = nuevoLienzo(R * 2), t = tela.getContext('2d'), h = haz.getContext('2d');
    const foco = { x: 520, y: 260 };
    let dibujo = null, aLaVista = false, suya = false, cuadro = 0, antes = 0;
    /* La luz: un foco gris con tu imagen dentro y la orilla suave. Lo negro no alumbra. */
    const arma = () => {
      const orilla = t.createRadialGradient(R, R, R * .8, R, R, R);
      orilla.addColorStop(0, 'rgba(0,0,0,0)'); orilla.addColorStop(1, '#000');
      t.fillStyle = '#8c826e'; t.fillRect(0, 0, R * 2, R * 2);
      if (dibujo) { const l = R * 1.7 * tamano.value / 100; t.imageSmoothingEnabled = dibujo.suave !== false; t.drawImage(dibujo.img, R - l / 2, R - l / 2, l, l); }
      t.fillStyle = orilla; t.fillRect(0, 0, R * 2, R * 2);
    };
    const pinta = () => {
      const x = Math.round(foco.x - R), y = Math.round(foco.y - R);
      g.globalCompositeOperation = 'source-over';
      g.drawImage(clara, 0, 0); g.fillStyle = 'rgba(4,6,12,.93)'; g.fillRect(0, 0, 960, 540);
      h.globalCompositeOperation = 'source-over'; h.fillStyle = '#000'; h.fillRect(0, 0, R * 2, R * 2); h.drawImage(clara, -x, -y);
      h.globalCompositeOperation = 'multiply'; h.drawImage(tela, 0, 0);
      g.globalCompositeOperation = 'lighter'; g.drawImage(haz, x, y); g.drawImage(haz, x, y);
    };
    /* Mientras nadie apunta, la luz se pasea despacio; solo si se ve. */
    const pasea = ahora => {
      cuadro = 0;
      if (!aLaVista || suya || quieto() || document.hidden) return;
      if (ahora - antes > 45) { antes = ahora; foco.x = 520 + Math.sin(ahora / 1900) * 170; foco.y = 260 + Math.sin(ahora / 1300) * 34; pinta(); }
      cuadro = requestAnimationFrame(pasea);
    };
    const anda = () => { if (!cuadro) cuadro = requestAnimationFrame(pasea); };
    const apunta = e => { const r = lienzo.getBoundingClientRect(), k = Math.max(r.width / 960, r.height / 540); suya = true; foco.x = 480 + (e.clientX - r.left - r.width / 2) / k; foco.y = 270 + (e.clientY - r.top - r.height / 2) / k; pinta(); };
    lienzo.addEventListener('pointermove', apunta);
    lienzo.addEventListener('pointerdown', apunta);
    lienzo.addEventListener('pointerleave', () => { suya = false; anda(); });
    const usa = (img, suave) => { dibujo = { img, suave }; arma(); pinta(); };
    const elige = async id => {
      botones.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.luz === id)));
      if (id === 'texto') {
        const c = nuevoLienzo(256), x = c.getContext('2d');
        await document.fonts.load('96px Silkscreen');
        x.font = '96px Silkscreen, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#00e5ff';
        x.fillText('HOLA', 128, 128, 250);
        usa(c);
      } else usa(prepara(await carga(id === 'eito' ? 'img/eito.webp' : 'img/objetos/corazon.webp'), 1, id !== 'eito'), id === 'eito');
    };
    botones.forEach(b => b.addEventListener('click', () => elige(b.dataset.luz)));
    tamano.addEventListener('input', () => { arma(); pinta(); });
    recibe($('#mi-luz'), zona, i => { botones.forEach(b => b.setAttribute('aria-pressed', 'false')); usa(i); });
    arma(); pinta();
    alVer(zona, () => elige('corazon'));
    new IntersectionObserver(([v]) => { aLaVista = v.isIntersecting; anda(); }).observe(zona);
    document.addEventListener('visibilitychange', anda);
    $('#animar').addEventListener('click', anda);
  }
  const alVer = (el, hacer) => new IntersectionObserver(([v], o) => { if (v.isIntersecting) { o.disconnect(); hacer(); } }, { threshold: .3 }).observe(el);

  /* ---------- Prueba 4: Mira y autoexec ---------- */
  const una = (grupo, boton) => $$('button', grupo).forEach(b => b.setAttribute('aria-pressed', String(b === boton)));
  function losTemas() {
    const vista = $('#vista'), tabs = $$('.temas [role=tab]');
    const abre = (tab, foco) => {
      tabs.forEach(t => { const si = t === tab; t.setAttribute('aria-selected', String(si)); t.tabIndex = si ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !si; });
      vista.dataset.tema = tab.id.slice(4);
      if (foco) tab.focus();
      contornos.pinta();
      if (vista.dataset.tema === 'frases' && !$('#chat').textContent) $('#frases button').click();
    };
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => abre(t));
      t.addEventListener('keydown', e => { const p = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (p) { e.preventDefault(); abre(tabs[(k + p + tabs.length) % tabs.length], true); } });
    });
    $$('.objetos a[href="#personalizar"]').forEach(a => a.addEventListener('click', () => abre(tabs[0])));
  }
  function laMira() {
    const vista = $('#vista'), COLORES = [['Rojo', '#ff0000'], ['Naranja', '#ff7a00'], ['Amarillo', '#ffe600'], ['Verde', '#00ff3c'], ['Cian', '#00e5ff'], ['Azul', '#0a5bff'], ['Violeta', '#8a2bff'],
      ['Rosa', '#ff00e5'], ['Fucsia', '#ff0a7b'], ['Salmón', '#ff9a8b'], ['Lima', '#c8ff4d'], ['Menta', '#8dffd0'], ['Blanco', '#ffffff'], ['Negro', '#000000']];
    const caja = $('#mira-color');
    caja.append(...COLORES.map(([nombre, c]) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', nombre); b.setAttribute('aria-pressed', String(nombre === 'Cian')); b.style.setProperty('--c', c); b.dataset.c = c; return b; }));
    caja.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { una(caja, b); vista.style.setProperty('--mira', b.dataset.c); } });
    const grosor = $('#mira-grosor');
    grosor.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { una(grosor, b); vista.style.setProperty('--g', b.dataset.v * 2 + 'px'); } });
    $('#mira-tamano').addEventListener('input', e => vista.style.setProperty('--t', e.target.value * 2 + 'px'));
    let tiro = 0;
    const dispara = () => { if (vista.dataset.tema !== 'mira') return; clearTimeout(tiro); vista.classList.add('tira'); tiro = setTimeout(() => vista.classList.remove('tira'), 110); };
    $('#disparo').addEventListener('click', () => { dispara(); if (!quieto()) { setTimeout(dispara, 190); setTimeout(dispara, 380); } });
    vista.addEventListener('pointerdown', dispara);
  }
  const contornos = {
    estilo: 'arcoiris', reloj: 0, n: 0,
    ESTILOS: { viene: ['#4c66ff', '#4c66ff', '#ff6a00', '#ff2020', '#b3b3ff'], neon: ['#39ff14', '#39ff14', '#ff00e5', '#ff00e5', '#00e5ff'], contraste: ['#ffff00', '#ffff00', '#ff0000', '#ffffff', '#00ffff'] },
    ARCO: ['#ff4d5e', '#ff8a3d', '#ffc83d', '#3ddc84', '#00e5ff', '#60a5fa', '#8b7bff', '#ff5cc8'],
    pinta() {
      const f = $$('#figuras .fg'), arco = this.estilo === 'arcoiris';
      clearInterval(this.reloj);
      const da = () => f.forEach((x, k) => x.style.setProperty('--c', arco ? this.ARCO[(this.n + k * 2) % 8] : this.ESTILOS[this.estilo][k]));
      da();
      if (arco && !quieto() && $('#vista').dataset.tema === 'contornos') this.reloj = setInterval(() => { this.n++; da(); }, 220);
    }
  };
  function losContornos() {
    const caja = $('#contorno-estilo');
    caja.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { una(caja, b); contornos.estilo = b.dataset.v; contornos.pinta(); } });
    contornos.pinta();
  }
  function lasFrases() {
    const caja = $('#frases'), TECLAS = ['F5', 'F6', 'F7', 'F8', 'F9'];
    caja.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      una(caja, b);
      const s = document.createElement('small');
      s.textContent = `Con la tecla ${TECLAS[$$('button', caja).indexOf(b)]}, por ejemplo`;
      $('#chat').replaceChildren(`Tú: ${b.textContent}`, s);
    });
  }

  /* ---------- Prueba 5: Reparar, y el aviso azul ---------- */
  function elTiempo() {
    $('#tiempo').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const li = b.closest('li');
      $$('#tiempo li').forEach(x => x.classList.toggle('hoy', x === li));
      $('#hecho').textContent = `Listo: tu juego y tus mods están como «${$('b', li).textContent}».`;
    });
  }
  function elAzul() {
    const mas = $('#azul-mas'), si = $('#azul-si'), dice = $('#azul-dice');
    mas.addEventListener('click', () => { mas.hidden = true; $('#azul-app').hidden = si.hidden = false; si.focus(); dice.textContent = ''; });
    si.addEventListener('click', () => { dice.textContent = 'Eso es todo. Ahora se abriría el instalador.'; });
    $('#azul-no').addEventListener('click', () => { dice.textContent = 'Con ese no se instala. Vuelve a abrir el archivo y pulsa «Más información».'; });
  }

  /* ---------- Capturas reales ---------- */
  function lasCapturas() {
    const d = $('#captura'), img = $('#captura-img');
    $$('[data-captura]').forEach(b => b.addEventListener('click', () => {
      img.src = `img/capturas/${b.dataset.captura}.webp`;
      img.alt = $('#captura-pie').textContent = b.dataset.pie;
      d.showModal();
    }));
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  }

  intenta('puerta', puerta);
  intenta('menú', elMenu);
  intenta('fondos', losFondos);
  intenta('mods', losMods);
  intenta('sprays', losSprays);
  intenta('linterna', laLinterna);
  intenta('temas', losTemas);
  intenta('mira', laMira);
  intenta('contornos', losContornos);
  intenta('frases', lasFrases);
  intenta('tiempo', elTiempo);
  intenta('aviso', elAzul);
  intenta('capturas', lasCapturas);
  laDescarga().catch(() => { /* sin conexión con GitHub, los botones llevan a la página de la versión */ });
})();
