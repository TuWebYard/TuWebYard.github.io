#!/usr/bin/env python3
"""Genera catalogo/demos/<tema>.html: el motor quizmaster.html con el TOPIC de catalogo/temas/<tema>.js.

Para una app nueva: copia un archivo de catalogo/temas/, cambia su TOPIC y ejecuta
    python3 catalogo/generar.py
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent
engine = (HERE.parent / "quizmaster.html").read_text(encoding="utf-8")
start, end = engine.index("const TOPIC = {"), engine.index("    // localStorage puede no existir")

out = HERE / "demos"
out.mkdir(exist_ok=True)
(out / "quimica.html").write_text(engine, encoding="utf-8")
print("quimica.html (motor sin cambios)")

for tema in sorted((HERE / "temas").glob("*.js")):
    topic = tema.read_text(encoding="utf-8").strip()
    (out / f"{tema.stem}.html").write_text(engine[:start] + topic + "\n\n" + engine[end:], encoding="utf-8")
    print(f"{tema.stem}.html")
