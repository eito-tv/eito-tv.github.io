"""Revisión automática de la página EITO (antes de publicar un cambio).

Abre la página en varios navegadores y tamaños y avisa de:
  · errores de JavaScript o de consola, y peticiones que fallan
  · violaciones de la política de seguridad (CSP)
  · contenido que se sale por los lados (desborde horizontal)
  · tarjetas o títulos que se quedan invisibles tras recorrer la página
  · imágenes rotas, textos de menos de 12 px y saltos de diseño (CLS)

Uso (desde la carpeta de la página):
    python scripts/revisar_pagina.py                       revisa tu copia local (la página y /eitox/)
    python scripts/revisar_pagina.py https://eito-tv.github.io/   revisa la publicada

Necesita Playwright (solo la primera vez):
    pip install playwright
    python -m playwright install chromium webkit
WebKit es el motor de Safari y de los navegadores de Instagram/TikTok en iPhone; si no está
instalado, esos perfiles se saltan. Termina con código 1 si encontró errores.
"""
import concurrent.futures
import functools
import http.server
import pathlib
import socketserver
import sys
import threading

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit('Falta Playwright: pip install playwright  y luego  python -m playwright install chromium webkit')

RAIZ = pathlib.Path(__file__).resolve().parent.parent
UA = {
    'android': 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
    'tiktok': 'Mozilla/5.0 (Linux; Android 14; SM-S918B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36 musical_ly BytedanceWebview/d8a21c6',
    'iphone': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1',
    'instagram': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/22B83 Instagram 357.0.0.25.101',
}
CEL = lambda w, h, ua: dict(viewport={'width': w, 'height': h}, device_scale_factor=3, is_mobile=True, has_touch=True, user_agent=UA[ua])
PERFILES = [
    ('chromium', 'PC 1440', dict(viewport={'width': 1440, 'height': 900})),
    ('chromium', 'Tableta 768', dict(viewport={'width': 768, 'height': 1024}, has_touch=True)),
    ('chromium', 'Android 412', CEL(412, 915, 'android')),
    ('chromium', 'Android lento (CPU x4, 4G lenta)', CEL(412, 915, 'android')),
    ('chromium', 'TikTok Android', CEL(393, 852, 'tiktok')),
    ('chromium', 'Celular 320', CEL(320, 640, 'android')),
    ('webkit', 'iPhone Safari', CEL(390, 844, 'iphone')),
    ('webkit', 'Instagram iPhone', CEL(390, 844, 'instagram')),
]
INIT = """window.__csp=[];window.__cls=0;
document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.violatedDirective+' '+(e.blockedURI||'')));
try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch(_){}"""
REVISAR = r"""() => {
  const vis = el => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const nombre = el => el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.classList[0] ? '.' + el.classList[0] : '');
  const chicos = new Set();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) { const el = n.parentElement;
    if (!n.nodeValue.trim() || !el || !vis(el) || el.closest('.sr-only,[aria-hidden="true"]')) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 12) chicos.add(nombre(el) + ' ' + fs + 'px'); }
  return {
    desborde: document.documentElement.scrollWidth > innerWidth + 1 ? document.documentElement.scrollWidth - innerWidth + ' px de más' : '',
    ocultos: [...document.querySelectorAll('.social-card,.side-card,.game-tile,.project-card,.section-title')].filter(e => e.offsetParent && getComputedStyle(e).opacity < 0.99).map(nombre),
    rotas: [...document.querySelectorAll('img[src]')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src')),
    chicos: [...chicos], csp: window.__csp, cls: Math.round(window.__cls * 1000) / 1000,
  };
}"""


class _Silencioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class _Servidor(socketserver.ThreadingTCPServer):
    daemon_threads = True
    request_queue_size = 128      # varios navegadores a la vez: con la cola normal (5) rechaza conexiones


def servir():
    """Servidor local en un puerto libre (como GitHub Pages, sin compilar nada)."""
    handler = functools.partial(_Silencioso, directory=str(RAIZ))
    srv = _Servidor(('127.0.0.1', 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{srv.server_address[1]}/'


def main():
    for s in (sys.stdout, sys.stderr):
        if hasattr(s, 'reconfigure'):
            s.reconfigure(encoding='utf-8', errors='replace')
    if len(sys.argv) > 1:
        paginas = [sys.argv[1]]
    else:
        local = servir()
        paginas = [local, local + 'eitox/']
    problemas = 0
    with concurrent.futures.ThreadPoolExecutor(4) as equipo:      # cuatro navegadores a la vez
        tareas = {u: [equipo.submit(revisar, u, *perfil) for perfil in PERFILES] for u in paginas}
        for u, lista in tareas.items():
            print(f'\n{u}')
            for t in lista:
                n, sale = t.result()
                problemas += n
                print('\n'.join(sale), flush=True)
    print('\nSin errores.' if not problemas else f'\n{problemas} problema(s). Revísalos antes de publicar.')
    return 1 if problemas else 0


def revisar(url, motor, nombre, opts):
    with sync_playwright() as p:
        try:
            b = getattr(p, motor).launch()
        except Exception:
            return 0, [f'· {nombre}: se salta ({motor} no está instalado: python -m playwright install {motor})']
        ctx = b.new_context(locale='es-MX', **opts)
        pg = ctx.new_page()
        pg.add_init_script(INIT)
        if 'lento' in nombre:
            # Como un celular modesto o el navegador de una app: así se ven los saltos de diseño.
            cdp = ctx.new_cdp_session(pg)
            cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
            cdp.send('Network.enable')
            cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 150, 'downloadThroughput': 1.6e6 / 8, 'uploadThroughput': 750e3 / 8})
        if motor == 'webkit' and url.startswith('http://'):
            # Safari pasa http://127.0.0.1 a https por "upgrade-insecure-requests": solo en la prueba local se quita.
            inicio = url.rstrip('/')
            pg.route(lambda u: u.split('?')[0].rstrip('/') in (inicio, inicio + '/index.html'),
                     lambda r: r.fulfill(response=(f := r.fetch()), body=f.text().replace('; upgrade-insecure-requests', '')))
        errores = []
        pg.on('pageerror', lambda e: errores.append(f'JS: {e}'))
        # Fallos de Discord o de stats.json (servicios externos) no cuentan: la página ya tiene respaldo.
        externo = lambda u: not u.startswith(url.split('/', 3)[0] + '//' + url.split('/', 3)[2])
        pg.on('console', lambda m: errores.append(f'consola: {m.text[:160]}')
              if m.type == 'error' and not externo((m.location or {}).get('url') or url) else None)
        pg.on('response', lambda r: errores.append(f'HTTP {r.status}: {r.url[-60:]}') if r.status >= 400 and not externo(r.url) else None)
        pg.goto(url, wait_until='load', timeout=90000)
        pg.wait_for_timeout(6000 if 'lento' in nombre else 3000)
        # Como una persona: baja de golpe hasta el final y luego sube despacio. Al terminar, nada
        # debe quedarse invisible (tarjetas que aparecen al llegar, cifras que cuentan, etc.).
        alto = pg.evaluate('document.documentElement.scrollHeight')
        pg.evaluate('window.scrollTo(0, document.documentElement.scrollHeight)')
        pg.wait_for_timeout(600)
        paso = int(pg.evaluate('innerHeight') * 0.5)
        for y in range(alto, -paso, -paso):
            pg.evaluate(f'window.scrollTo(0,{max(0, y)})')
            pg.wait_for_timeout(120)
        pg.wait_for_timeout(1800)
        r = pg.evaluate(REVISAR)
        ctx.close()
        b.close()
        lista = errores + [f'CSP: {x}' for x in r['csp']]
        if r['desborde']: lista.append(f"se sale por los lados ({r['desborde']})")
        if r['ocultos']: lista.append(f"se quedan invisibles: {', '.join(r['ocultos'][:5])}")
        if r['rotas']: lista.append(f"imágenes rotas: {', '.join(r['rotas'][:5])}")
        avisos = []
        if r['chicos']: avisos.append(f"textos < 12 px: {', '.join(r['chicos'][:5])}")
        if r['cls'] >= 0.1: avisos.append(f"salto de diseño alto (CLS {r['cls']})")
        sale = []
        sale.append(f"{'✗' if lista else '✓'} {nombre}  (CLS {r['cls']})")
        sale += [f'    ✗ {x}' for x in lista] + [f'    · {x}' for x in avisos]
        return len(lista), sale


if __name__ == '__main__':
    sys.exit(main())
