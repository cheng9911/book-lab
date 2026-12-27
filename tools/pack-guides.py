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


def pack(folder, output, allowed=(".md", ".yaml")):
    files = {}
    for path in sorted(folder.rglob("*")):
        if not path.is_file():
            continue
        assert path.suffix in allowed, path
        text = read(path)
        assert not re.search(r"(?i)file://|[a-z]:[/\\]users|feishu\.cn|github_pat_", text)
        files[path.relative_to(folder.parent).as_posix()] = text.encode("utf8")
    with zipfile.ZipFile(output, "w") as archive:
        for key, raw in files.items():
            archive.writestr(zipfile.ZipInfo(key), raw, compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(output) as archive:
        assert {k: archive.read(k) for k in archive.namelist()} == files


def save(path, text):
    if not path.exists() or read(path) != text:
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_text(text, encoding="utf8", newline="\n")


def inject(path, body):
    """Keep human-edited matter outside the owned block."""
    text = read(path)
    begin, finish = "<!-- study:start -->", "<!-- study:end -->"
    if begin in text:
        assert text.count(begin) == text.count(finish) == 1, path
        text = text.split(begin)[0] + text.split(finish)[1].lstrip("\n")
    title, rest = text.split("\n\n", 1)
    assert title.startswith("# "), path
    save(path, f"{title}\n\n{begin}\n{body.strip()}\n{finish}\n\n{rest}")


def chapter_note(notes, k):
    prefix = f"第{k}节" if k.isdigit() else f"附录{k}"
    note, = (notes / "01 章节精粹").glob(f"{prefix} *.md")
    return note


def readings(book, data, notes, skill):
    folder = book / "readings"
    plan = json.loads(read(folder / "route.json"))
    refs = skill / "references"
    per_chapter, sources = {}, set()
    for unit in plan["steps"]:
        sid = unit["id"]
        assert re.fullmatch(r"(?:\d+|[A-D])(?:\.\d+)*", sid)
        k = sid.split(".")[0]
        title, body = read(folder / (sid + ".md")).strip().split("\n\n", 1)
        body = re.sub(r"<(?:/?details|/?summary|/?p)>", "", body)
        title = "§" + sid + " " + title.removeprefix("# ")
        name, page, pdf = data["ch"][k]["toc"][sid]
        href = f"https://books.jcsun.cc/books/{book.name}/#{sid}"
        source = f"[打开交互阅读]({href}) · {name} · 起页 {page} / PDF {pdf}"
        if unit.get("model"):
            xml = (book / unit["model"])
            assert xml.name == unit["model"] and read(xml).strip() in body
            source += f" · [下载 URDF](https://books.jcsun.cc/books/{book.name}/{xml.name})"
        if unit.get("files"):
            sources.update(unit["files"].values())
            source += f" · [代码示例，未运行]({href}/code)"
        text = f"{body}\n\n{source}"
        save(refs / "readings" / (sid + ".md"), f"# {title}\n\n{text}\n")
        rec = f"## {title}\n\n" + re.sub(r"(?m)^(##+ )", r"#\1", text)
        per_chapter.setdefault(k, []).append((sid, title, rec))
        if sid in data["c"]:
            card, = (notes / "02 核心概念卡片").glob(f"§{sid} *.md")
            inject(card, rec + "\n\n## 复习卡")
    maps, index = [], []
    for k, group in per_chapter.items():
        note = chapter_note(notes, k)
        inject(note, "\n\n".join(v[2] for v in group) + "\n\n## 导读与复习")
        names = "、".join(v[1] for v in group)
        maps.append(f"- [[{note.stem}]]　{names}")
        links = "\n".join(f"- [{t}](readings/{i}.md)" for i, t, _ in group)
        inject(refs / f"chapter-{k}.md", "## 按问题精读\n\n" + links)
        index.append(links)
    tracks = ([plan["track"]] if plan.get("track") else []) + plan.get("moreTracks", [])
    for track in reversed(tracks):
        lookup = {sid: (note, title) for note, group in per_chapter.items() for sid, title, _ in group}
        plan_md, plan_skill = [], []
        for idx, (sid, goal) in enumerate(zip(track["ids"], track["goals"], strict=True), 1):
            k, title = lookup[sid]
            target = chapter_note(notes, k)
            plan_md.append(f"{idx}. [[{target.stem}#{title}|{goal}]]")
            plan_skill.append(f"{idx}. [{goal}](readings/{sid}.md)")
        header = "### " + track["name"] + "\n\n"
        maps.insert(0, header + "\n".join(plan_md) + "\n")
        index.insert(0, header + "\n".join(plan_skill) + "\n")
    if tracks:
        maps.insert(len(tracks), "### 按章查阅\n")
        index.insert(len(tracks), "### 按节查阅\n")
    inject(notes / "全书总览地图.md", "## 本版精读\n\n" + "\n".join(maps) + "\n\n## 版本与导读")
    inject(refs / "index.md", "## 精读入口\n\n只读与当前问题相关的条目。先核对适用条件，再检查边界与反例。\n\n"
           + "\n".join(index) + "\n\n## 版本与导读")
    if sources:
        assert sources == {p.name for p in (book / "codes").iterdir()}
        pack(book / "codes", book / "codes.zip", {".py", ".cpp", ".m"})


seen = set()
for slug, info in books.items():
    for key, *_ in info["items"]:
        assert key not in seen and re.fullmatch("[a-z-]+", key)
        assert (checks / (key + ".html")).is_file()
        seen.add(key)

pilots = {p.parents[1].name for p in (root / "books").glob("*/readings/route.json")}
for slug in sorted((set(books) | pilots) - {"trajectory-planning"}):
    info = books.get(slug, {"items": []})
    book = root / "books" / slug
    data = json.loads(read(book / "data.js").split("=", 1)[1].strip().rstrip(";"))
    notes = root / "notes" / slug
    skill = root / "skills" / data["meta"]["skill"]
    if slug in books:
        assert sum(len(c["toc"]) for c in data["ch"].values()) == info["total"]
    assert all(item[1] in data["ch"] for item in info["items"])
    for k, chapter in data["ch"].items():
        items = [item for item in info["items"] if item[1] == k]
        if not items and not chapter.get("supplements"):
            continue
        note = chapter_note(notes, k)
        update(note, chapter, items)
        update(skill / "references" / f"chapter-{k}.md", chapter, items)
    if slug in pilots:
        readings(book, data, notes, skill)
    pack(notes, book / "notes.zip")
    pack(skill, book / "skill.zip")
    print(slug, len(info["items"]), "checks, notes and skill verified")
