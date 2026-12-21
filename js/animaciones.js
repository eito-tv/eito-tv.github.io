/* =========================================================
   EITO · MICRO-ANIMACIONES
   Detalles que hacen la página más agradable al tocarla. Todo es opcional: si este
   archivo falla, la página funciona igual. Los estilos están en css/animaciones.css (7 y 8).
   - Onda al pulsar botones y tarjetas.
   - Rebote del botón de reproducir, anillo azul, vuelta de ↺ y "latido" del volumen.
   - Salto del logotipo al elegir un juego.
   - Rangos que siguen un poco al ratón (computadora).
   - Tarjetas que aparecen en cascada al desplazarse.
   Con "reducir animaciones" activado en el sistema, solo queda lo mínimo.
   ========================================================= */
(() => {
  'use strict';
  const E = window.EITO = window.EITO || {};
  const { $, $$, REDUCED, safe } = E;
  if (!$ || !safe) return;

  /** Pone una clase, la quita al terminar su animación y permite repetirla. */
  function replay(el, cls) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el['_t_' + cls]);
    el['_t_' + cls] = setTimeout(() => el.classList.remove(cls), 900);
  }

  /* ---------- Onda al pulsar ---------- */
  const RIPPLE = '.game-chip, .game-tile, .play-btn, .ctl-btn, .join-btn, .sc-head, .act';
  function setupRipple() {
    document.addEventListener('pointerdown', e => {
      if (REDUCED.matches || e.button > 0) return;
      const host = e.target.closest(RIPPLE);
      if (!host || host.disabled) return;
      const r = host.getBoundingClientRect();
      const span = document.createElement('span');
      span.className = 'ripple';
      span.setAttribute('aria-hidden', 'true');
      span.style.setProperty('--rx', `${e.clientX - r.left}px`);
      span.style.setProperty('--ry', `${e.clientY - r.top}px`);
      span.style.setProperty('--rs', `${Math.max(r.width, r.height) * 2.2}px`);
      host.appendChild(span);
      span.addEventListener('animationend', () => span.parentNode && span.parentNode.removeChild(span), { once: true });
      setTimeout(() => span.parentNode && span.parentNode.removeChild(span), 1200);   // por si no termina
    }, { passive: true });
  }

  /* ---------- Reproductor y juegos ---------- */
  function setupButtons() {
    document.addEventListener('click', e => {
      const play = e.target.closest('#playBtn');
      if (play && !play.disabled) { replay(play, 'boing'); replay(play.closest('.play-wrap'), 'pulse'); return; }
      const restart = e.target.closest('#restartBtn');
      if (restart && !restart.disabled) { replay(restart, 'spin-once'); return; }
      const game = e.target.closest('.game-chip, .game-tile');
      if (game) replay(game, 'hop');
    });
    const vol = $('#vol'), row = $('#volWrap');
    let last = 0;
    if (vol && row) vol.addEventListener('input', () => {
      const now = performance.now();
      if (now - last > 380) { last = now; replay(row, 'bump'); }
    });
  }

  /* ---------- Rangos que siguen al ratón (solo computadora) ---------- */
  function setupRankParallax() {
    const ranks = $$('.rank');
    if (!ranks.length || REDUCED.matches || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const depth = [18, 12, 24, 15];
    let raf = 0, mx = 0, my = 0;
    window.addEventListener('pointermove', e => {
      if (window.scrollY > 700) return;          // ya no se ven
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        ranks.forEach((el, i) => {
          const d = depth[i % depth.length];
          el.style.setProperty('--px', `${(-mx * d).toFixed(1)}px`);
          el.style.setProperty('--py', `${(-my * d).toFixed(1)}px`);
        });
      });
    }, { passive: true });
  }

  /* ---------- Tarjetas que aparecen al desplazarse ----------
     Solo las que están fuera de la pantalla al cargar (lo que ya se ve no se toca).
     Usa E.whenSeen (js/nucleo.js): aunque la persona baje de golpe y el navegador no alcance a
     "ver" una tarjeta, al quedar atrás aparece igual (antes podía quedarse invisible). */
  function setupCardReveal() {
    if (REDUCED.matches || !E.whenSeen) return;
    const below = el => el.getBoundingClientRect().top > window.innerHeight;
    const cards = $$('.social-card, .side-card, .clip-card, .project-card').filter(below);
    // La galería de juegos en celular es una tira que se desliza de lado: las miniaturas de la
    // derecha nunca "entran" en vertical. Por eso se vigila la tira y aparecen todas juntas.
    const strip = $('.game-strip');
    const tiles = strip && below(strip) ? $$('.game-tile', strip) : [];
    if (!cards.length && !tiles.length) return;
    const done = el => { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rvd'); };
    const show = (el, delay, passed) => {
      if (passed) { done(el); return; }                  // ya quedó atrás: aparece sin animación
      el.style.setProperty('--rvd', `${delay}ms`);
      el.classList.add('rv-in');
      setTimeout(() => done(el), 1400 + delay);
    };
    let batch = 0, batchTimer = 0;
    const cascade = () => { const d = Math.min(batch++, 6) * 70; clearTimeout(batchTimer); batchTimer = setTimeout(() => { batch = 0; }, 120); return d; };
    // Cascada: las que llegan juntas se escalonan 70 ms entre sí.
    cards.forEach(el => { el.classList.add('rv'); E.whenSeen(el, passed => show(el, passed ? 0 : cascade(), passed), 0.92); });
    if (tiles.length) {
      tiles.forEach(t => t.classList.add('rv'));
      E.whenSeen(strip, passed => tiles.forEach((t, i) => show(t, Math.min(i, 7) * 60, passed)), 0.92);
    }
  }

  function startMicroAnimations() {
    safe('onda al pulsar', setupRipple);
    safe('botones', setupButtons);
    safe('rangos', setupRankParallax);
    safe('aparición de tarjetas', setupCardReveal);
  }

  Object.assign(E, { startMicroAnimations });
})();
