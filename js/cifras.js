/* =========================================================
   EITO · CIFRAS EN VIVO (TikTok, YouTube, Instagram, Twitch, GitHub)
   GitHub Actions las consulta cada 15 minutos con tus claves (guardadas en Secrets)
   y publica stats.json en la rama "estadisticas". Aquí solo se LEE ese archivo:
   la página nunca ve ni usa claves.
   - Sin archivo, sin conexión o con cifras muy viejas: se quedan las escritas a mano.
   - Solo se aceptan números enteros válidos; nunca se inventa nada.
   ========================================================= */
(() => {
  'use strict';
  const E = window.EITO = window.EITO || {};
  const { CFG } = E;
  const LC = Object.assign({ url: '', refreshMinutes: 5, maxAgeHours: 72 }, CFG && CFG.liveStats);

  /* Convierte stats.json en { plataforma: { stats: { dato: número }, at: ms } }. */
  function clean(json) {
    const out = {};
    const plats = json && typeof json === 'object' ? json.platforms : null;
    if (!plats || typeof plats !== 'object') return out;
    const maxAge = Math.max(1, Number(LC.maxAgeHours) || 72) * 3600e3;
    Object.keys(plats).forEach(id => {
      const p = plats[id];
      const at = Date.parse(p && p.updatedAt);
      if (!p || !p.stats || !Number.isFinite(at) || Date.now() - at > maxAge) return;
      const stats = {};
      Object.keys(p.stats).forEach(k => {
        const v = p.stats[k];
        if (typeof v === 'number' && Number.isInteger(v) && v >= 0) stats[k] = v;
      });
      if (Object.keys(stats).length) out[id] = { stats, at };
    });
    return out;
  }

  let loading = false;
  async function load() {
    if (!LC.url || loading) return;
    loading = true;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch(LC.url, { cache: 'no-cache', credentials: 'omit', signal: ctrl.signal });
      if (!res.ok) return;                        // todavía no existe la rama: se quedan las cifras a mano
      const data = clean(await res.json());
      if (!Object.keys(data).length) return;
      E.liveData = data;
      if (E.applyLiveStats) E.applyLiveStats(data);
      if (E.discordFromFile) E.discordFromFile(data);   // respaldo de Discord si su API no respondió
    } catch (_) {
      /* sin conexión o archivo dañado: no pasa nada, se quedan las cifras anteriores */
    } finally {
      clearTimeout(t);
      loading = false;
    }
  }

  function startLiveStats() {
    E.liveStatsFirst = load();   // js/discord.js la espera si la API de Discord falla al cargar
    const every = Math.max(2, Number(LC.refreshMinutes) || 5) * 60e3;
    let last = Date.now();
    setInterval(() => { if (document.visibilityState === 'visible') { last = Date.now(); load(); } }, every);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && Date.now() - last > every) { last = Date.now(); load(); }
    });
  }

  Object.assign(E, { startLiveStats });
})();
