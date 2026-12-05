"""Subset the verified upstream fonts into per-script WOFF2 files.

Usage (run from anywhere; -I keeps the current directory off sys.path):

    python -I packages/fonts/scripts/subset.py fonts
        Reads sources.json and .cache/upstream/ (filled by scripts/fetch.mjs),
        re-verifies every SHA-256, pins the axes listed under "pin" (for
        example wdth=100), subsets each font to the unicode ranges of its
        subsets with every OpenType layout feature kept (Indic shaping needs
        them), writes files/<id>-<subset>.woff2, copies each OFL.txt to
        licenses/<id>/OFL.txt and writes manifest.json.

    python -I packages/fonts/scripts/subset.py fallbacks <font-dir>
        Measures the local system fonts used as metric-matched fallbacks
        (Arial, Nirmala UI, Courier New) and writes scripts/fallback-metrics.json.
        Those files are not redistributed; only four numbers per font are kept.

Requires fontTools with WOFF2 support, pinned in scripts/requirements.txt.
Font files are data: nothing in them is executed.
"""

from __future__ import annotations

import hashlib
import io
import json
import platform
import shutil
import sys
from pathlib import Path

import fontTools
from fontTools import subset
from fontTools.ttLib import TTCollection, TTFont
from fontTools.varLib import instancer

PKG = Path(__file__).resolve().parent.parent
SOURCES = PKG / "sources.json"
CACHE = PKG / ".cache" / "upstream"
FILES = PKG / "files"
LICENSES = PKG / "licenses"
MANIFEST = PKG / "manifest.json"
FALLBACK_METRICS = PKG / "scripts" / "fallback-metrics.json"

# Approximate English letter frequencies (percent) plus word spaces, used to
# weight average character width the way Capsize and fontaine do.
LATIN_WEIGHTS = {
    " ": 18.0, "a": 8.2, "b": 1.5, "c": 2.8, "d": 4.3, "e": 12.7, "f": 2.2,
    "g": 2.0, "h": 6.1, "i": 7.0, "j": 0.15, "k": 0.77, "l": 4.0, "m": 2.4,
    "n": 6.7, "o": 7.5, "p": 1.9, "q": 0.095, "r": 6.0, "s": 6.3, "t": 9.1,
    "u": 2.8, "v": 0.98, "w": 2.4, "x": 0.15, "y": 2.0, "z": 0.074,
}
# A common-word Hindi sample; each code point weighs the same. Unshaped
# advances are an approximation: tune the result visually.
DEVANAGARI_SAMPLE = "नमस्ते दुनिया यह एक परीक्षण वाक्य है जिसमें हिंदी के सामान्य अक्षर शामिल हैं"

FALLBACK_FILES = {
    "arial": ("arial.ttf", None),
    "nirmala-ui": ("Nirmala.ttc", 0),
    "courier-new": ("cour.ttf", None),
}


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def parse_ranges(spec: str) -> list[int]:
    points: list[int] = []
    for part in spec.split(","):
        part = part.strip().upper().removeprefix("U+")
        if "-" in part:
            lo, hi = part.split("-")
            points.extend(range(int(lo, 16), int(hi, 16) + 1))
        else:
            points.append(int(part, 16))
    return points


def average_width(font: TTFont, sample: str) -> float:
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    if sample == "latin":
        weights = LATIN_WEIGHTS
    else:
        weights: dict[str, float] = {}
        for ch in DEVANAGARI_SAMPLE:
            weights[ch] = weights.get(ch, 0) + 1
    total = width = 0.0
    for ch, weight in weights.items():
        glyph = cmap.get(ord(ch))
        if glyph is None:
            continue
        width += hmtx[glyph][0] * weight
        total += weight
    if total == 0:
        raise ValueError(f"no glyphs for the {sample} sample")
    return width / total


def metrics(font: TTFont, sample: str) -> dict:
    hhea = font["hhea"]
    return {
        "unitsPerEm": font["head"].unitsPerEm,
        "ascent": hhea.ascent,
        "descent": hhea.descent,
        "lineGap": hhea.lineGap,
        "xAvgWidth": round(average_width(font, sample), 2),
        "sample": sample,
    }


def axes(font: TTFont) -> dict:
    if "fvar" not in font:
        return {}
    return {
        a.axisTag: [round(a.minValue, 2), round(a.maxValue, 2), round(a.defaultValue, 2)]
        for a in font["fvar"].axes
    }


def subset_bytes(base: bytes, unicodes: list[int]) -> bytes:
    options = subset.Options()
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.name_languages = ["*"]
    options.name_legacy = True
    options.notdef_outline = True
    options.glyph_names = False
    options.hinting = False
    options.drop_tables += ["DSIG"]
    options.flavor = "woff2"
    font = TTFont(io.BytesIO(base), recalcTimestamp=False)
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)
    out = io.BytesIO()
    font.flavor = "woff2"
    font.save(out)
    return out.getvalue()


def cached(path: str, expected: str) -> bytes:
    data = (CACHE / Path(*path.split("/"))).read_bytes()
    if sha256(data) != expected:
        raise SystemExit(f"{path}: SHA-256 mismatch. Run node scripts/fetch.mjs first.")
    return data


def build_fonts() -> None:
    sources = json.loads(SOURCES.read_text(encoding="utf-8"))
    ranges = sources["ranges"]
    if FILES.exists():
        shutil.rmtree(FILES)
    FILES.mkdir()
    if LICENSES.exists():
        shutil.rmtree(LICENSES)
    families = []
    for fam in sources["families"]:
        src = cached(fam["source"]["path"], fam["source"]["sha256"])
        lic = cached(fam["license"]["path"], fam["license"]["sha256"])
        # Static weights of one family share a CSS file and a licence folder ("css").
        group = fam.get("css", fam["id"])
        (LICENSES / group).mkdir(parents=True, exist_ok=True)
        (LICENSES / group / "OFL.txt").write_bytes(lic)

        font = TTFont(io.BytesIO(src), recalcTimestamp=False)
        if fam["pin"]:
            limits = {
                tag: tuple(v) if isinstance(v, list) else v for tag, v in fam["pin"].items()
            }
            font = instancer.instantiateVariableFont(font, limits)
        pinned = io.BytesIO()
        font.save(pinned)
        base = pinned.getvalue()
        font = TTFont(io.BytesIO(base), recalcTimestamp=False)
        cmap = set(font.getBestCmap())
        sample = (fam.get("fallback") or {}).get("sample") or (
            "latin" if "latin" in fam["subsets"] else "devanagari"
        )

        files = []
        for name in fam["subsets"]:
            unicodes = parse_ranges(ranges[name])
            covered = len(cmap.intersection(unicodes))
            if covered == 0:
                print(f"skip {fam['id']}-{name}: no glyphs in range")
                continue
            data = subset_bytes(base, unicodes)
            out_name = f"{fam['id']}-{name}.woff2"
            (FILES / out_name).write_bytes(data)
            files.append({
                "file": f"files/{out_name}",
                "subset": name,
                "unicodeRange": ranges[name],
                "codepoints": covered,
                "bytes": len(data),
                "sha256": sha256(data),
            })
            print(f"{out_name:44} {len(data):>8} B  {covered:>5} code points")

        families.append({
            "id": fam["id"],
            "family": fam["family"],
            "role": fam["role"],
            "display": fam["display"],
            **({"css": fam["css"]} if "css" in fam else {}),
            **({"weight": fam["weight"]} if "weight" in fam else {}),
            "sizeAdjust": fam.get("sizeAdjust"),
            "axes": axes(font),
            "pinned": fam["pin"],
            "metrics": metrics(font, sample) if fam.get("fallback") else None,
            "fallback": fam.get("fallback"),
            "source": {
                "url": sources["upstream"]["rawBase"] + fam["source"]["path"],
                "sha256": fam["source"]["sha256"],
                "bytes": len(src),
            },
            "license": {
                "name": "SIL Open Font License 1.1",
                "url": sources["upstream"]["rawBase"] + fam["license"]["path"],
                "sha256": fam["license"]["sha256"],
                "file": f"licenses/{group}/OFL.txt",
            },
            "files": files,
        })

    manifest = {
        "$comment": "Generated by scripts/subset.py. Do not edit.",
        "generator": {
            "fonttools": fontTools.version,
            "python": platform.python_version(),
            "upstreamCommit": sources["upstream"]["commit"],
        },
        "families": families,
    }
    MANIFEST.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    total = sum(f["bytes"] for fam in families for f in fam["files"])
    print(f"total {total} B in {sum(len(f['files']) for f in families)} files")


def measure_fallbacks(font_dir: str) -> None:
    out = {
        "$comment": "Metrics of local system fonts used by the fallback @font-face rules. Generated by scripts/subset.py fallbacks.",
    }
    for key, (filename, index) in FALLBACK_FILES.items():
        path = Path(font_dir) / filename
        font = TTCollection(path).fonts[index] if index is not None else TTFont(path)
        family = font["name"].getDebugName(1)
        sample = "devanagari" if key == "nirmala-ui" else "latin"
        out[key] = {"family": family, **metrics(font, sample)}
        print(key, out[key])
    FALLBACK_METRICS.write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "fonts":
        build_fonts()
    elif len(sys.argv) == 3 and sys.argv[1] == "fallbacks":
        measure_fallbacks(sys.argv[2])
    else:
        raise SystemExit(__doc__)
