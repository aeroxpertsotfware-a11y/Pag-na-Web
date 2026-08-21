"""Extrae CSS y JavaScript incrustados del HTML heredado.

El script es idempotente: una vez extraídos los bloques, ejecuciones posteriores
no vuelven a crear archivos. Los datos SEO y reglas especiales del navegador se
mantienen incrustados porque no admiten una referencia externa equivalente.
"""

from __future__ import annotations

import re
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"
CSS_DIR = ROOT / "css" / "legacy"
JS_DIR = ROOT / "js" / "legacy"


def safe_name(value: str, fallback: str) -> str:
    value = re.sub(r"[^a-zA-Z0-9_-]+", "-", value.strip()).strip("-").lower()
    return value or fallback


def unique_path(directory: Path, stem: str, extension: str) -> Path:
    candidate = directory / f"{stem}.{extension}"
    suffix = 2
    while candidate.exists():
        candidate = directory / f"{stem}-{suffix}.{extension}"
        suffix += 1
    return candidate


def attribute_value(attributes: str, name: str) -> str:
    match = re.search(
        rf"\b{name}\s*=\s*(['\"])(.*?)\1", attributes, flags=re.IGNORECASE | re.DOTALL
    )
    return match.group(2) if match else ""


def extract_styles(html: str) -> tuple[str, list[Path]]:
    created: list[Path] = []
    counter = 0
    pattern = re.compile(r"<style\b([^>]*)>(.*?)</style\s*>", re.IGNORECASE | re.DOTALL)

    def replace(match: re.Match[str]) -> str:
        nonlocal counter
        attributes, content = match.groups()
        if not content.strip():
            return ""
        counter += 1
        identifier = attribute_value(attributes, "id") or attribute_value(attributes, "data-type")
        stem = safe_name(identifier, f"inline-{counter:02d}")
        destination = unique_path(CSS_DIR, stem, "css")
        destination.write_text(content.strip() + "\n", encoding="utf-8", newline="\n")
        created.append(destination)
        relative = destination.relative_to(ROOT).as_posix()
        return f'<link rel="stylesheet" href="{relative}" />'

    return pattern.sub(replace, html), created


def extract_scripts(html: str) -> tuple[str, list[Path]]:
    created: list[Path] = []
    counter = 0
    pattern = re.compile(r"<script\b([^>]*)>(.*?)</script\s*>", re.IGNORECASE | re.DOTALL)

    def replace(match: re.Match[str]) -> str:
        nonlocal counter
        attributes, content = match.groups()
        script_type = attribute_value(attributes, "type").lower()
        has_source = bool(re.search(r"\bsrc\s*=", attributes, flags=re.IGNORECASE))
        must_stay_inline = script_type in {"application/ld+json", "speculationrules"}
        if has_source or must_stay_inline:
            return match.group(0)
        if not content.strip():
            return ""

        counter += 1
        identifier = attribute_value(attributes, "id")
        stem = safe_name(identifier, f"inline-{counter:02d}")
        destination = unique_path(JS_DIR, stem, "js")
        destination.write_text(content.strip() + "\n", encoding="utf-8", newline="\n")
        created.append(destination)

        cleaned_attributes = re.sub(
            r"\s+type\s*=\s*(['\"])text/javascript\1",
            "",
            attributes,
            flags=re.IGNORECASE,
        ).strip()
        suffix = f" {cleaned_attributes}" if cleaned_attributes else ""
        relative = destination.relative_to(ROOT).as_posix()
        return f'<script src="{relative}"{suffix}></script>'

    return pattern.sub(replace, html), created


def main() -> None:
    CSS_DIR.mkdir(parents=True, exist_ok=True)
    JS_DIR.mkdir(parents=True, exist_ok=True)
    html = INDEX.read_text(encoding="utf-8")
    html, css_files = extract_styles(html)
    html, js_files = extract_scripts(html)
    INDEX.write_text(html, encoding="utf-8", newline="\n")
    print(f"CSS extraído: {len(css_files)}")
    print(f"JavaScript extraído: {len(js_files)}")


if __name__ == "__main__":
    main()

