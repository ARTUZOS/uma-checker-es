#!/usr/bin/env python3
"""Genera el índice de imágenes usando exclusivamente IDs exactos de archivo.

Coloca los archivos en recursos/umas, recursos/skills o recursos/cartas.
El nombre sin extensión debe ser el ID exacto de la base de datos.
No se realizan coincidencias por nombre, posición ni aproximación.
"""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
TIPOS = ("umas", "skills", "cartas")
EXT = {".png", ".webp", ".jpg", ".jpeg"}

def main():
    indice = {}
    for tipo in TIPOS:
        carpeta = ROOT / tipo
        carpeta.mkdir(parents=True, exist_ok=True)
        indice[tipo] = {
            archivo.stem: archivo.name
            for archivo in sorted(carpeta.iterdir(), key=lambda p: p.name.lower())
            if archivo.is_file()
            and archivo.suffix.lower() in EXT
            and archivo.stem.isdigit()
        }
    destino = ROOT / "indice.js"
    destino.write_text(
        "const IMAGENES=" + json.dumps(indice, ensure_ascii=False, separators=(",", ":")) + ";\\n",
        encoding="utf-8",
    )
    print("Índice generado:", {k: len(v) for k, v in indice.items()})

if __name__ == "__main__":
    main()
