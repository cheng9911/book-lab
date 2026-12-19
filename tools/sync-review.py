"""Update the five reviewed trajectory notes in place. Preserve Anki identities and schedules."""
import hashlib, html, json, re, sqlite3, tempfile, time, zipfile
from pathlib import Path

folder = Path(__file__).resolve().parents[1] / 'books/trajectory-planning'
read = lambda name: (folder / name).read_text(encoding='utf8')
cards = json.loads(read('data.js').split('=', 1)[1].strip().rstrip(';'))['c']
route = json.loads(read('knowledge-graph.json'))['pathway']['steps']
selected = {row['id'] for row in route}
package = folder / 'cards.apkg'
tsv = read('cards.tsv').splitlines()
def section(source):
    return re.search(r'§([\w.]+) ·', source)[1]
def fields(key):
    c = cards[key]
    source = f"{c['t']} · §{key} · 书页 {c['b']} · PDF {c['p']}"
    return [html.escape(s, quote=False) for s in (c['q'], c['a'], c['w'], source)]
def identity(conn):
    return (conn.execute('select id, guid, mid from notes order by id').fetchall(),
            conn.execute('select * from cards order by id').fetchall(),
            conn.execute('select models, decks from col').fetchone())

with tempfile.TemporaryDirectory() as temp:
    db = Path(temp) / 'collection.anki2'
    with zipfile.ZipFile(package) as z:
        assert z.testzip() is None
        db.write_bytes(z.read(db.name))
        rest = {n: z.read(n) for n in z.namelist() if n != db.name}
    conn = sqlite3.connect(db)
    before = identity(conn)
    seen, changed = set(), set()
    for note_id, text, last in conn.execute('SELECT id, flds, mod FROM notes').fetchall():
        key = section(text.split('\x1f')[-1])
        assert key not in seen
        seen.add(key)
        if key not in selected:
            continue
        parts = fields(key)
        desired = '\x1f'.join(parts)
        if desired == text:
            continue
        front = cards[key]['q']
        check = int(hashlib.sha1(front.encode()).hexdigest()[:8], 16)
        conn.execute('UPDATE notes SET flds=?,sfld=?,csum=?,mod=?,usn=-1 WHERE id=?',
                     (desired, front, check, max(last + 1, int(time.time())), note_id))
        changed.add(key)
    assert seen == set(cards) and selected <= seen
    conn.commit()
    assert identity(conn) == before
    assert conn.execute('pragma integrity_check').fetchone()[0] == 'ok'
    conn.close()
    tabkeys = set()
    for i, row in enumerate(tsv):
        if row.startswith('#'):
            continue
        front, back, tags = row.split('\t')
        key = section(back)
        assert key not in tabkeys
        tabkeys.add(key)
        if key in selected:
            q, *body = fields(key)
            tsv[i] = '\t'.join([q, '<br><br>'.join(body), tags])
    assert tabkeys == seen
    if changed:
        staged = folder / 'cards.apkg.tmp'
        with zipfile.ZipFile(staged, 'w', compression=zipfile.ZIP_DEFLATED) as z:
            z.write(db, db.name)
            for name, raw in rest.items():
                z.writestr(name, raw)
        with zipfile.ZipFile(staged) as z:
            assert z.testzip() is None and z.read(db.name) == db.read_bytes()
        staged.replace(package)
    out = '\n'.join(tsv) + '\n'
    if read('cards.tsv') != out:
        (folder / 'cards.tsv').write_text(out, encoding='utf8', newline='\n')
    print('review notes changed:', sorted(changed), 'identities preserved:', len(seen))
