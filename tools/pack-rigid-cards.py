"""Build the independent chapter 3 deck with Python 3.10+ and genanki==0.13.1.

Edit books/modern-robotics/rigid-cards.tsv by hand. For an updated release,
advance REVISION_UTC without changing the section IDs or their GUID namespace.
Run python tools/pack-rigid-cards.py from the repository root.
"""
from contextlib import closing
from datetime import datetime, timezone
import io
import json
from pathlib import Path
import re
import sqlite3
import tempfile
import zipfile

import genanki


BOOK = Path(__file__).resolve().parents[1] / "books" / "modern-robotics"
OUTPUT = BOOK / "rigid-cards.apkg"
REVISION_UTC = datetime(2026, 12, 26, 10, 0, tzinfo=timezone.utc)
MODEL_ID, DECK_ID = 1926103427, 1926103428
DECK_NAME = "工程书架::现代机器人学 · 刚体运动精读"
TAG_ROOT = "modern-robotics::rigid::"
URL = "https://books.jcsun.cc/books/modern-robotics/#"


def rows():
    data = json.loads((BOOK / "data.js").read_text("utf8").split("=", 1)[1].strip().rstrip(";"))
    sections = list(data["ch"]["3"]["toc"])
    lines = (BOOK / "rigid-cards.tsv").read_text("utf8").splitlines()
    assert lines[:3] == ["#separator:tab", "#html:true", "#tags column:3"]
    assert len(sections) == len(lines) - 3 == 26
    for sid, line in zip(sections, lines[3:]):
        front, back, tag = line.split("\t")
        assert re.fullmatch(r"3(?:\.[1-9]){0,3}", sid)
        assert tag == TAG_ROOT + sid, sid
        assert (BOOK / "readings" / (sid + ".md")).is_file()
        link = f'<br><br><a href="{URL}{sid}">回到 §{sid} 精读</a>'
        assert back.endswith(link), sid
        plain = back.removesuffix(link)
        assert front.strip() and plain.strip()
        assert not re.search(r'[<>&\x00-\x1f"]', front + plain), sid
        # Use a separate namespace from the original 27 notes. Retain identifiers
        # across wording edits and reorderings. Each section owns two integers.
        guid = genanki.guid_for("book-lab-mr-rigid-v1", sid)
        slot = int(sid.replace(".", "").ljust(4, "0"))
        nid = 1798250000000 + slot * 2
        yield front, back, tag, guid, nid, nid + 1


def make_db(db, cards):
    model = genanki.Model(
        MODEL_ID, "Book Lab Rigid Motions v1",
        fields=[{"name": "Front"}, {"name": "Back"}],
        templates=[{"name": "回忆与复算", "qfmt": "{{Front}}",
                    "afmt": '{{Front}}<hr id="answer">{{Back}}'}],
        css=".card {font-family:sans-serif;font-size:19px;line-height:1.7;text-align:left;}",
    )
    deck = genanki.Deck(DECK_ID, DECK_NAME)
    for order, (front, back, tag, guid, _, _) in enumerate(cards, start=1):
        deck.add_note(genanki.Note(model=model, fields=[front, back], guid=guid,
                                   tags=[tag], due=order))
    ids = (i for row in cards for i in row[-2:])
    with closing(sqlite3.connect(db)) as con:
        genanki.Package(deck).write_to_db(con.cursor(), REVISION_UTC.timestamp(), ids)
        con.commit()
    assert next(ids, None) is None


def package(db):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as out:
        for name, data in (("collection.anki2", db.read_bytes()), ("media", b"{}")):
            out.writestr(zipfile.ZipInfo(name), data, compress_type=zipfile.ZIP_DEFLATED)
    return buf.getvalue()


def snapshot(raw, path):
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        assert z.namelist() == ["collection.anki2", "media"]
        assert z.testzip() is None and json.loads(z.read("media")) == {}
        path.write_bytes(z.read("collection.anki2"))
    with closing(sqlite3.connect(path.as_uri() + "?mode=ro", uri=True)) as con:
        assert con.execute("PRAGMA integrity_check").fetchone() == ("ok",)
        info = con.execute("SELECT decks, models FROM col").fetchone()
        records = con.execute("""
            SELECT n.flds,n.tags,n.guid,n.id,c.id,n.mid,c.did,c.due
            FROM notes n JOIN cards c ON c.nid=n.id ORDER BY c.due
        """).fetchall()
        assert len(records) == con.execute("SELECT COUNT(*) FROM notes").fetchone()[0]
        assert len(records) == con.execute("SELECT COUNT(*) FROM cards").fetchone()[0]
        return json.loads(info[0]), json.loads(info[1]), records


def main():
    cards = list(rows())
    assert len(set(row[3] for row in cards)) == len(set(row[0] for row in cards)) == len(cards)
    with tempfile.TemporaryDirectory() as tmp:
        base = Path(tmp).resolve()
        db = base / "deck.db"
        make_db(db, cards)
        raw = package(db)
        decks, models, records = snapshot(raw, base / "verified.db")
        assert decks[str(DECK_ID)]["name"] == DECK_NAME and str(MODEL_ID) in models
        assert records == [
            (front + "\x1f" + back, f" {tag} ", guid, nid, cid, MODEL_ID, DECK_ID, order)
            for order, (front, back, tag, guid, nid, cid) in enumerate(cards, start=1)
        ]
        old_decks, old_models, old = snapshot((BOOK / "cards.apkg").read_bytes(), base / "original.db")
        assert str(DECK_ID) not in old_decks and str(MODEL_ID) not in old_models
        assert not ({r[2] for r in old} & {r[2] for r in records})
        assert not ({i for r in old for i in r[3:5]} & {i for r in records for i in r[3:5]})
    if not OUTPUT.exists() or OUTPUT.read_bytes() != raw:
        OUTPUT.write_bytes(raw)
    assert OUTPUT.read_bytes() == raw
    print(f"{OUTPUT.name}: {len(records)} cards verified, IDs independent of {len(old)} originals")


if __name__ == "__main__":
    main()
