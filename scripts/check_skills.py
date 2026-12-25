#!/usr/bin/env python3
"""Validate skill metadata and local Markdown destinations without network access."""
from pathlib import Path
from urllib.parse import unquote, urlsplit

from markdown_it import MarkdownIt
import yaml

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
MARKDOWN = MarkdownIt("commonmark").enable("table")


def metadata(file):
    lines = file.read_text().splitlines()
    if lines[:1] != ["---"] or "---" not in lines[1:]:
        raise ValueError("missing YAML frontmatter")
    data = yaml.safe_load("\n".join(lines[1:lines.index("---", 1)]))
    if not isinstance(data, dict) or data.get("name") != file.parent.name:
        raise ValueError("name must match the skill directory")
    description = data.get("description")
    if not isinstance(description, str) or not description.strip():
        raise ValueError("description must be a non-empty string")


def local_links(file):
    # Parsing Markdown handles reference links, nested image links and code spans.
    for token in MARKDOWN.parse(file.read_text()):
        for child in token.children or ():
            if child.type not in ("link_open", "image"):
                continue
            href = child.attrGet("href" if child.type == "link_open" else "src")
            url = urlsplit(href)
            if url.scheme or url.netloc or not url.path:
                continue
            target = (file.parent / unquote(url.path)).resolve()
            yield href, target.is_relative_to(ROOT) and target.is_file()


def main():
    errors = []
    folders = sorted(p for p in SKILLS.iterdir() if p.is_dir())
    if not folders:
        raise SystemExit("No skills found")
    for folder in folders:
        file = folder / "SKILL.md"
        try:
            metadata(file)
        except (OSError, ValueError, yaml.YAMLError) as error:
            errors.append(f"{file.relative_to(ROOT)}: {error}")
    files = [ROOT / "README.md", *sorted(SKILLS.rglob("*.md"))]
    links = 0
    for file in files:
        for href, valid in local_links(file):
            links += 1
            if not valid:
                errors.append(f"{file.relative_to(ROOT)}: unresolved link {href}")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Skill checks passed: {len(folders)} skills, {len(files)} Markdown files, {links} local links")


if __name__ == "__main__":
    main()
