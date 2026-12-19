"""Sync the trajectory book after build-lessons.cjs. Standard library only."""
from pathlib import Path
import json,re,zipfile,sys,hashlib
root=Path(__file__).resolve().parents[1]
slug='trajectory-planning'
book=root/'books'/slug
notes=root/'notes'/slug
skill=root/'skills/plan-robot-trajectories'
def read(p):return p.read_text(encoding='utf8')
def save(p,s):
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text('\n'.join(line.rstrip() for line in s.strip().splitlines())+'\n',encoding='utf8',newline='\n')
data=json.loads(read(book/'lessons.js').removeprefix('const course = ').strip().removesuffix(';'))
G=data['lessons']
C=data['chapters']
base='https://books.jcsun.cc/books/'+slug+'/'
def wikilinks(s):
    return re.sub(r'\[([^\]]+)\]\(#([\w.]+)\)',lambda m:'[['+G[m[2]]['title']+'|'+m[1]+']]',s)
def normal(s):
    return re.sub(r'\[([^\]]+)\]\(#([\w.]+)\)',lambda m:'['+m[1]+']('+m[2]+'.md)',s)
def fixed(v):return f'{v:.6g}'
def diagram(i,v):
    result=f'[在线调参并查看曲线]({base}#{i}/6)\n'
    if 'lab' not in v:
        return result+{'2.1.5':'\n比较两种多项式的端点加速度、中点峰速，以及时间减半后的变化。','3.4':'\n依次试 5、10、50、100 和 150 mm。观察加速度平顶及巡航从消失到出现的过程。','7.4.2':'\n保持设计频率不动，把实际频率改为标称值的 90%、100%、110%，比较每种整形器的残振。'}[i]
    d=v['lab'];n=len(d['samples'])-1
    result+='\n| '+d['x']+' | '+d['y']+' |\n|---:|---:|\n'
    for j in sorted(set([round(n*x/4) for x in range(5)]+[round((d['value']-d['min'])/d['step'])])):
        result+='| '+fixed(d['min']+d['step']*j)+' | '+fixed(d['samples'][j])+' |\n'
    return result
for i,v in G.items():
    src=read(book/v['file'])
    q,answer=v['exercise']
    code='\n\n'.join('### '+name+'\n\n```'+lang+'\n'+v['code'][lang].strip()+'\n```' for name,lang in [('Python','python'),('MATLAB','matlab'),('C++','cpp')])
    body=src.replace('{{lab}}',diagram(i,v)).replace('{{exercise}}',q+'\n\n**解答**　'+answer)
    body=body.replace('{{code}}',('以下示例复算图中的默认点，仅覆盖本节标量关系。\n\n' if 'lab' in v else '')+code)
    back=Path(C[v['chapter']]['note']).stem
    related=' · '.join('[['+G[r]['title']+']]' for r in v['related'])
    image='figures/'+i+'.svg'
    save(notes/image,read(book/image))
    illustrated=body.replace('## 07 图形可视化','## 07 图形可视化\n\n!['+v['title']+' · 参数图](../'+image+')')
    if 'guide' in v:
        name=v['guide'].get('graphic','area-'+i+'.svg')
        if (book/'figures'/name).exists():
            save(notes/'figures'/name,read(book/'figures'/name))
            illustrated=illustrated.replace('## 02 研究背景',f'![{v["guide"].get("caption","示意图")}](../figures/{name})\n\n## 02 研究背景')
        q,a=v['guide']['check']
        _,s,t=data['refs']['sections'][i]
        supplement=f'\n\n**小节起点**　书页 {s}，PDF {t}。\n\n'+ '\n'.join(f'- {label} · 书页 {x}，PDF {y}' for x,y,label in data['refs']['checkedClaims'][i])
        supplement+=f'\n\n### 自检\n\n{q}\n\n**解答**　{a}'
        illustrated+=supplement
        body+=supplement
    save(notes/'02 核心概念卡片'/v['note'],wikilinks(illustrated)+'\n\n## 关联阅读\n\n'+related+'\n\n[['+back+']] · [[全书总览地图]]')
    save(skill/'references'/'lessons'/(i+'.md'),normal(body)+'\n\n[返回章节](../ch'+v['chapter']+'.md)')
for k,ch in C.items():
    v=read(book/ch['file'])
    q,a,why=ch['test']
    ending='\n\n## 章节测试\n\n'+q+'\n\n**参考答案**　'+a+'。'+why
    guide=next((notes/'03 实操手册').glob(f'实践{json.loads(read(book/"data.js").split("=",1)[1].strip().rstrip(";"))["ch"][k]["g"]+1:02} *.md'))
    links='\n\n## 配套教程\n\n'+'\n'.join('- [['+G[i]['title']+']] · §'+i for i in ch['lessons'])
    save(notes/'01 章节精粹'/ch['note'],wikilinks(v)+ending+links+'\n\n[['+guide.stem+']] · [[全书总览地图]]')
    save(skill/'references'/('ch'+k+'.md'),normal(v).replace('](',' ](lessons/').replace(' ](','](')+ending+'\n\n[返回索引](index.md)')
for path in notes.rglob('*.md'):
    s=read(path)
    assert not re.search(r'\{\{(lab|exercise|code)\}\}',s),path
    for name in re.findall(r'\[\[([^\]|]+)(?:\|[^\]]*)?\]\]',s):
        assert sum(f.stem==name for f in notes.rglob('*.md'))==1,(path,name)
for path in skill.rglob('*.md'):
    for link in re.findall(r'\]\(([^)]+)\)',read(path)):
        if link.startswith(('https:','#')):continue
        assert (path.parent/link).is_file(),(path,link)
for folder,name in [(notes,'notes'),(skill,'skill'),(book/'codes','codes')]:
    src={}
    for f in sorted(folder.rglob('*')):
        if not f.is_file() or '__pycache__' in f.parts:continue
        assert f.suffix in {'.md','.yaml','.py','.m','.cpp','.svg'},f
        assert not re.search(r'(?i)file://|[a-z]:[/\\]users|feishu\.cn|github_pat_',read(f)),f
        src[f.relative_to(folder.parent).as_posix()]=read(f).encode()
    with zipfile.ZipFile(book/(name+'.zip'),'w') as z:
        for path,raw in src.items():z.writestr(zipfile.ZipInfo(path),raw,compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(book/(name+'.zip')) as z:assert {s:z.read(s) for s in z.namelist()}==src
    print(name,len(src),'verified')

# Use the same reviewed prompts on the graph and in both flashcard formats.
import runpy
runpy.run_path(str(Path(__file__).with_name('sync-review.py')))
