"""Trae a /eitox/ los dibujos, las letras y las capturas de EITOX, en formatos ligeros.

Uso (desde la carpeta de la página):
    dotnet run scripts/eitox/fondos.cs -- <carpeta>          graba los fondos vivos y la puerta (necesita ffmpeg)
    python scripts/eitox/arte.py <repo de EITOX> <carpeta>   deja todo en eitox/img, eitox/video y eitox/fuentes

Todo es dibujo propio de EITOX: aquí no entra ningún archivo del juego. Necesita Pillow, fonttools y brotli.
"""
import pathlib
import shutil
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

RAIZ = pathlib.Path(__file__).resolve().parents[2] / 'eitox'
EITOX, FONDOS = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
ARTE = EITOX / 'src/ModLoader.App/Assets'
IMG = RAIZ / 'img'
LATIN = 'U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018-201D,U+2022,U+2026,U+20AC,U+2190-2193,U+2713'


def webp(origen, destino, **como):
    destino.parent.mkdir(parents=True, exist_ok=True)
    im = origen if isinstance(origen, Image.Image) else Image.open(origen)
    im = im.convert('RGBA' if 'A' in im.getbands() or 'transparency' in im.info else 'RGB')
    im.save(destino, 'WEBP', **(como or dict(lossless=True, quality=100, method=6)))


for f in ('municion', 'municion-accion', 'spray', 'spray-accion', 'diana', 'diana-accion', 'libreta', 'libreta-accion', 'tele', 'tele-accion',
          'linterna', 'caja', 'botiquin', 'pastillas', 'molotov', 'bomba', 'arma', 'arma-disparo'):
    webp(ARTE / f'Pixel/objetos/{f}.png', IMG / f'objetos/{f}.webp')
for f in ('inicio', 'mods', 'sprays', 'personalizar', 'fondos', 'reparar', 'carpetas', 'abrir', 'opinar', 'estrella', 'paquetes', 'ajustes', 'linterna', 'steam'):
    webp(ARTE / f'Pixel/menu/{f}.png', IMG / f'menu/{f}.webp')
for f in ('mira', 'contornos', 'frases', 'raton', 'sonido', 'fluidez'):
    webp(ARTE / f'Pixel/temas/{f}.png', IMG / f'temas/{f}.webp')
webp(ARTE / 'Pixel/editor/corazon.png', IMG / 'objetos/corazon.webp')
for f in (ARTE / 'Pixel/escenas').glob('*.png'):
    webp(f, IMG / f'franjas/{f.stem}.webp')
for f in ('survivor', 'health_med', 'corredor', 'hurt', 'infected', 'witch_idle', 'ghost', 'item'):
    webp(ARTE / f'Contornos/{f}.png', IMG / f'figuras/{f}.webp')
webp(ARTE / 'Pixel/ladrillo.png', IMG / 'ladrillo.webp')
webp(Image.open(ARTE / 'eito-rgb.png').convert('RGBA').resize((160, 160), Image.LANCZOS), IMG / 'eito.webp', quality=88, method=6)

# La pared del menú de cada campaña, ya cortada: la de arriba, la que se repite, la de abajo y el poste del borde.
for pared in (ARTE / 'Escenas').glob('*/pared.png'):
    im, lugar = Image.open(pared).convert('RGBA'), pared.parent.name
    for parte, caja in dict(arriba=(0, 0, 160, 40), medio=(0, 40, 160, 168), abajo=(0, 168, 160, 208), poste=(160, 40, 164, 168)).items():
        webp(im.crop(caja), IMG / f'paredes/{lugar}-{parte}.webp')
    webp(pared.with_name('pared-luz.png'), IMG / f'paredes/{lugar}-luz.webp')

(RAIZ / 'video').mkdir(exist_ok=True)
for f in FONDOS.glob('*.mp4'):
    shutil.copyfile(f, RAIZ / 'video' / f.name)
    webp(f.with_suffix('.png'), IMG / f'fondos/{f.stem}.webp')
    mini = Image.open(f.with_suffix('.png')).convert('RGB').resize((120, 68), Image.BOX)
    if f.stem != 'puerta':
        webp(mini, IMG / f'fondos/{f.stem}-mini.webp', quality=80, method=6)

for f in ('mis-mods', 'paquetes', 'sprays', 'mira', 'contornos', 'menu-del-juego', 'volver-atras', 'reparar', 'linterna', 'steam', 'frases', 'menu-editor'):
    if (EITOX / f'docs/screenshots/{f}.png').exists():   # «menu-editor» se hace aparte: EITOX.exe --screenshots, página Backgrounds
        webp(EITOX / f'docs/screenshots/{f}.png', IMG / f'capturas/{f}.webp')

webp(Image.open(EITOX / 'docs/portada/campanas.gif').convert('RGB'), IMG / 'capturas/inicio.webp')   # el primer cuadro: No Mercy

(RAIZ / 'fuentes').mkdir(exist_ok=True)
for origen, destino, licencia in (('Rubik.ttf', 'rubik.woff2', 'Rubik-OFL.txt'), ('Silkscreen-Regular.ttf', 'silkscreen.woff2', 'Silkscreen-OFL.txt')):
    subprocess.run([sys.executable, '-m', 'fontTools.subset', ARTE / 'Fonts' / origen, f'--unicodes={LATIN}', '--flavor=woff2', '--layout-features=*',
                    f'--output-file={RAIZ / "fuentes" / destino}'], check=True)
    shutil.copyfile(EITOX / 'licenses' / licencia, RAIZ / 'fuentes' / licencia)

# Lo que se ve al compartir el enlace (1200x630)
fondo = Image.open(FONDOS / 'no_mercy.png').convert('RGB').resize((1200, 675), Image.NEAREST).crop((0, 20, 1200, 650))
fondo = Image.blend(fondo, Image.new('RGB', fondo.size, (5, 7, 13)), .28)
d = ImageDraw.Draw(fondo)
pixel = lambda n: ImageFont.truetype(str(ARTE / 'Fonts/Silkscreen-Regular.ttf'), n)
texto = ImageFont.truetype(str(ARTE / 'Fonts/Rubik.ttf'), 34)
texto.set_variation_by_axes([500])
d.rectangle((60, 60, 984, 344), fill=(12, 17, 27), outline=(35, 45, 63), width=4)
X = [(0, 0, '#FB923C'), (1, 1, '#FFC83D'), (2, 2, '#3DDC84'), (1, 3, '#FFC83D'), (0, 4, '#FB923C'), (3, 1, '#00E5FF'), (4, 0, '#60A5FA'), (3, 3, '#00E5FF'), (4, 4, '#60A5FA')]
d.text((100, 78), 'EITO', font=pixel(112), fill='#F4F7FD')
x0 = 100 + d.textlength('EITO', font=pixel(112)) + 4
for x, y, c in X:
    d.rectangle((x0 + x * 14, 124 + y * 14, x0 + x * 14 + 13, 124 + y * 14 + 13), fill=c)
d.text((102, 206), 'MODS, SPRAYS Y MIRA PARA LEFT 4 DEAD 2', font=pixel(32), fill='#00E5FF')
d.text((102, 262), 'Sin tocar ni un archivo a mano. Gratis y en español.', font=texto, fill='#F4F7FD')
for k, (f, cuadros) in enumerate((('municion', 22), ('spray', 22), ('diana', 22), ('libreta', 22), ('tele', 22))):
    im = Image.open(ARTE / f'Pixel/objetos/{f}.png').convert('RGBA')
    im = im.crop((0, 0, im.width // cuadros, im.height))
    im = im.resize((im.width * 2, im.height * 2), Image.NEAREST)
    fondo.paste(im, (84 + k * 216 + (164 - im.width) // 2, 590 - im.height), im)
fondo.save(IMG / 'compartir.jpg', quality=88, optimize=True, progressive=True)

total = sum(f.stat().st_size for f in RAIZ.rglob('*') if f.is_file())
print(f'eitox/: {total / 1e6:.1f} MB')
