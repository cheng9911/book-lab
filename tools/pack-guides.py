"""Update guide supplements and page tables, preserving other Markdown."""
import json
from pathlib import Path
import re
import subprocess
import zipfile

root = Path(__file__).resolve().parents[1]
checks = root / "checks"


def read(path):
    return path.read_text(encoding="utf8")


# The reviewed JS literal is shared with the static site.
code = read(checks / "data.js") + "\nconsole.log(JSON.stringify(bookChecks))"
books = json.loads(subprocess.check_output(["node", "-e", code]).decode("utf8"))
start, end = "<!-- review:start -->", "<!-- review:end -->"


def update(path, chapter, items):
    text = read(path)
    if start in text:
        assert text.count(start) == text.count(end) == 1
        text = text.split(start)[0] + text.split(end)[1].lstrip("\n")
    assert text.count("## 定位表\n") == 1, path
    intro, table = text.split("## 定位表\n")
    lines = []
    for sid, (question, answer) in chapter.get("supplements", {}).items():
        title, page, pdf = chapter["toc"][sid]
        lines.append(f"### §{sid} {question}\n\n{answer}\n\n{title} · 起页 {page} / PDF {pdf}")
    for key, _, question, ref, hint in items:
        lines.append(f"### [{question}](https://books.jcsun.cc/checks/{key}.html)\n\n{hint}\n\n{ref}")
    if lines:
        intro += start + "\n## 本站补讲与交互复算\n\n" + "\n\n".join(lines) + "\n" + end + "\n\n"
    rows = "\n".join(f"| {sid} | {title} | {page} | {pdf} |"
                     for sid, (title, page, pdf) in chapter["toc"].items())
    old = re.search(r"(?m)^\|---\|---\|---\|---\|\n((?:\| .+ \|\n)+)", table)
    assert old, path
    assert set(old[1].splitlines()) <= set(rows.splitlines()), path
    result = intro + "## 定位表\n" + table[:old.start(1)] + rows + "\n" + table[old.end(1):]
    if read(path) != result:
        path.write_text(result, encoding="utf8", newline="\n")


def pack(folder, output):
    files = {}
    for path in sorted(folder.rglob("*")):
        if not path.is_file():
            continue
        assert path.suffix in {".md", ".yaml"}, path
        text = read(path)
        assert not re.search(r"(?i)file://|[a-z]:[/\\]users|feishu\.cn|github_pat_", text)
        files[path.relative_to(folder.parent).as_posix()] = text.encode("utf8")
    with zipfile.ZipFile(output, "w") as archive:
        for key, raw in files.items():
            archive.writestr(zipfile.ZipInfo(key), raw, compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(output) as archive:
        assert {k: archive.read(k) for k in archive.namelist()} == files


seen = set()
for slug, info in books.items():
    for key, *_ in info["items"]:
        assert key not in seen and re.fullmatch("[a-z-]+", key)
        assert (checks / (key + ".html")).is_file()
        seen.add(key)
    if slug == "trajectory-planning":
        continue  # Uses pack-course.py and the lesson source.
    book = root / "books" / slug
    data = json.loads(read(book / "data.js").split("=", 1)[1].strip().rstrip(";"))
    notes = root / "notes" / slug
    skill = root / "skills" / data["meta"]["skill"]
    assert sum(len(c["toc"]) for c in data["ch"].values()) == info["total"]
    assert all(item[1] in data["ch"] for item in info["items"])
    for k, chapter in data["ch"].items():
        items = [item for item in info["items"] if item[1] == k]
        if not items and not chapter.get("supplements"):
            continue
        note, = (notes / "01 章节精粹").glob(f"第{k}节 *.md")
        update(note, chapter, items)
        update(skill / "references" / f"chapter-{k}.md", chapter, items)
    pack(notes, book / "notes.zip")
    pack(skill, book / "skill.zip")
    print(slug, len(info["items"]), "checks, notes and skill verified")
