#!/usr/bin/env python3
"""Allège Newsreader, la police des titres : seules les graisses 300 à 400 et les tailles optiques 18 à 72 sont gardées.

Le fichier d'origine porte les graisses 200 à 800 ; le site n'affiche que 300 et 350. 279 Ko deviennent 140 Ko.
À relancer après une mise à jour de @fontsource-variable/newsreader, ou en élargissant GRAISSES si une autre sert.

    pip install fonttools brotli && python3 scripts/allege-polices.py
"""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

RACINE = Path(__file__).resolve().parent.parent
SOURCE = RACINE / "node_modules/@fontsource-variable/newsreader/files"
SORTIE = RACINE / "src/assets/fonts"
GRAISSES = (300, 400)
TAILLES_OPTIQUES = (18, 72)

for style in ("normal", "italic"):
    police = TTFont(SOURCE / f"newsreader-latin-standard-{style}.woff2")
    police = instancer.instantiateVariableFont(police, {"wght": GRAISSES, "opsz": TAILLES_OPTIQUES})
    police.flavor = "woff2"
    fichier = SORTIE / f"newsreader-latin-{style}.woff2"
    police.save(fichier)
    print(f"{fichier.relative_to(RACINE)} : {fichier.stat().st_size // 1024} Ko")
