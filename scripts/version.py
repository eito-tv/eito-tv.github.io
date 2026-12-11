"""Cambia el número de versión (?v=) de TODAS las líneas de index.html de una vez.

Sirve para que los navegadores descarguen el CSS y el JS nuevos en lugar de usar los guardados.
También pone ese número en el título de LEEME.txt, así los dos dicen siempre lo mismo.

Uso (desde la carpeta de la página):
    python scripts/version.py        sube la versión en 1 (16 -> 17)
    python scripts/version.py 20     pone la versión 20
    python scripts/version.py --ver  solo muestra la versión actual

No necesita instalar nada. Respeta los acentos (UTF-8) y los saltos de línea de cada archivo.
"""
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
INDEX = RAIZ / "index.html"
LEEME = RAIZ / "LEEME.txt"
PATRON_V = re.compile(r"\?v=(\d+)")
PATRON_LEEME = re.compile(r"\(versión \d+\)")


def leer(ruta: pathlib.Path) -> str:
    return ruta.read_bytes().decode("utf-8")


def escribir(ruta: pathlib.Path, texto: str) -> None:
    ruta.write_bytes(texto.encode("utf-8"))


def main() -> int:
    html = leer(INDEX)
    versiones = sorted({int(v) for v in PATRON_V.findall(html)})
    if not versiones:
        print("index.html no tiene ningún ?v=. No se cambió nada.")
        return 1
    actual = versiones[-1]
    if len(versiones) > 1:
        print(f"Aviso: index.html tenía versiones distintas {versiones}; quedarán todas iguales.")

    args = sys.argv[1:]
    if args and args[0] == "--ver":
        print(f"Versión actual: {actual}")
        return 0
    if args and not args[0].isdigit():
        print(__doc__)
        return 1
    nueva = int(args[0]) if args else actual + 1

    html, cambios = PATRON_V.subn(f"?v={nueva}", html)
    escribir(INDEX, html)
    print(f"index.html: {cambios} líneas con ?v={nueva} (antes {actual}).")

    if LEEME.exists():
        leeme, n = PATRON_LEEME.subn(f"(versión {nueva})", leer(LEEME), count=1)
        if n:
            escribir(LEEME, leeme)
            print(f"LEEME.txt: título con (versión {nueva}).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
