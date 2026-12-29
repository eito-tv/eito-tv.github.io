/* Se ejecuta antes de pintar: decide si se abre la puerta y si hay animaciones, para que nada salte después. */
(() => {
  'use strict';
  const raiz = document.documentElement;
  const leer = (donde, k) => { try { return donde.getItem(k); } catch (_) { return null; } };
  const menos = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elegido = leer(localStorage, 'eitox-animar');            // 'si', 'no' o nada (lo que diga el sistema)
  const animar = elegido ? elegido === 'si' : !menos;
  const ahorro = !!(navigator.connection && navigator.connection.saveData);
  raiz.classList.add('js');
  raiz.classList.toggle('quieto', !animar);
  if (animar && !ahorro && !location.hash && !leer(sessionStorage, 'eitox-puerta')) raiz.classList.add('con-puerta');
})();
