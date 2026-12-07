#!/usr/bin/env python3
# build_ledgers.py <repo-root> <out-dir>
# Coverage ledger for the 261207 macOS/Linux mining round. One row per inventory commit and per listed
# PR/issue. Disposition precedence: coordinator override (resolve.py: every NEW row resolved against the
# final case files; REF-lane rows) > DUP (patch-id) > EMPTY > analyst lane. Exits 1 on any undecided row.
import re,glob,os,sys,subprocess
W=os.environ.get('FPM_WORK',os.path.expanduser('~/.cache/fpm/work')); ROOT,OUT=sys.argv[1],sys.argv[2]
LABELS=[('goat-si_goat','goat-si/goat','110_goat.md'),('lidge-jun_opencodex','lidge-jun/opencodex','120_opencodex.md'),
        ('lidge-ai_ima2-gen','lidge-ai/ima2-gen','130_ima2-gen.md'),('LilMGenius_show-me-the-env','LilMGenius/show-me-the-env','140_show-me-the-env.md'),
        ('LilMGenius_paperthin','LilMGenius/paperthin','150_paperthin.md')]
git=lambda *a: subprocess.run(['git','-C',ROOT,*a],capture_output=True,text=True).stdout
# case -> PR that added it; (case, needle) -> PR that first cited it
added={}
for line in git('log','--reverse','--diff-filter=A','--name-only','--format=@@%s','origin/main','--','cases').split('\n'):
    if line.startswith('@@'): m=re.search(r'\(#(\d+)\)\s*$',line); pr=m.group(1) if m else None
    elif line.startswith('cases/') and pr: added.setdefault(os.path.basename(line)[:-3],pr)
casefile={os.path.basename(f)[:-3]:f for f in glob.glob(ROOT+'/cases/**/*.md',recursive=True)}
def cite_pr(case,needle):
    f=casefile.get(case)
    if not f: return None
    out=git('log','--follow','--format=%s','-S',needle,'origin/main','--',os.path.relpath(f,ROOT)).strip().split('\n')[::-1]  # --follow ignores --reverse
    for s in out:
        m=re.search(r'\(#(\d+)\)\s*$',s)
        if m: return m.group(1)
def withpr(disp,label,key):
    m=re.match(r'^(NEW|REF) (\S+)$',disp)
    if not m: return disp
    kind,case=m.groups()
    if kind=='NEW' and case in added: return disp+' #'+added[case]
    needle=('/'+re.sub(r'\D','',key)) if '#' in key else key[:10]
    if '#' in key: needle=('/pull/' if key.startswith('pr') else '/issues/')+re.sub(r'\D','',key)
    pr=cite_pr(case,needle)
    return disp+(' #'+pr if pr else '')
ov={}
for line in open(W+'/ledger/overrides_new.tsv'):
    p=line.rstrip('\n').split('\t')
    if len(p)>=3: ov[(p[0],p[1].replace(' ',''))]=(p[2],p[3] if len(p)>3 else '')
for f in glob.glob(W+'/drafts/R2*/rows.tsv'):
    for line in open(f):
        k,d=line.rstrip('\n').split('\t',1)
        lane,key=[x.strip() for x in k.split('|',1)]
        label=next(l for l,_,_ in LABELS if lane.startswith(l) or lane.startswith('gh_'+l))
        key=re.sub(r'^\S+\s+','',key) if '#' in key else key[:10]
        disp=d if d.startswith('REF') else 'COVERED-NOT-CITED'
        ov[(label,key.replace(' ',''))]=(disp, '' if d.startswith('REF') else d.split(' ',1)[1])
lanes={}
for f in glob.glob(W+'/results/*.md'):
    lane=os.path.basename(f)[:-3]
    for line in open(f):
        c=[x.strip().strip('\x60') for x in line.strip().strip('|').split('|')]
        if len(c)<3: continue
        if re.match(r'^[0-9a-f]{7,40}$',c[0]): lanes.setdefault((lane.rsplit('_',1)[0],c[0][:10]),(c[1],c[2],c[3] if len(c)>3 else '',lane))
        m=re.match(r'^([A-Za-z0-9_-]+)\s+(pr|issue)\s*#\s*(\d+)$',c[0])
        if m: lanes.setdefault((m.group(1),m.group(2)+'#'+m.group(3)),(c[1],c[2],c[3] if len(c)>3 else '',lane))
esc=lambda s:str(s or '').replace('|','/').replace('\n',' ')[:110]
os.makedirs(OUT,exist_ok=True); bad=[]; summary=[]
for label,repo,doc in LABELS:
    rows=[];count={};commit_disp={}
    for line in open(W+'/inv/'+label+'.tsv'):
        sha,date,cls,dup,nf,subj=(line.rstrip('\n').split('\t')+['']*6)[:6]
        k=sha[:10]; d=c=by=''
        if (label,k) in ov: d,c=ov[(label,k)]; by='coordinator'
        elif cls=='DUP': d,c,by='DUP',dup[:10],'patch-id'
        elif cls=='EMPTY': d,c,by='REJECT:no-platform-mechanism','empty diff','auto'
        elif (label,k) in lanes:
            dd,cc,note,lane=lanes[(label,k)]; d=dd if dd.startswith(('REJECT','COVERED')) else dd+' '+cc if cc not in ('-','') else dd; c=note if dd.startswith('REJECT') else ''; by=lane
        if not d or re.match(r'^(NEW|REF)$',d) or (d.startswith(('NEW','REF')) and by!='coordinator'): bad.append(label+' '+k+' '+(d or 'missing'))
        d=withpr(d,label,k); commit_disp[k]=d
        count[d.split(' ')[0].split(':')[0]]=count.get(d.split(' ')[0].split(':')[0],0)+1
        rows.append('| '+' | '.join([k,date,cls,esc(d),esc(c),by,esc(subj)])+' |')
    merge=dict(l.rstrip('\n').split('\t') for l in open(W+'/inv/prmerge_'+label+'.tsv')) if os.path.exists(W+'/inv/prmerge_'+label+'.tsv') else {}
    grows=[];gcount={}
    for line in open(W+'/inv/gh_'+label+'.tsv'):
        kind,num,state,title,url=(line.rstrip('\n').split('\t')+['']*5)[:5]
        key=kind+'#'+num; m=merge.get(num,'') if kind=='pr' else ''
        if (label,key) in ov: d,c=ov[(label,key)]; by='coordinator'; d=withpr(d,label,key)
        elif m and m[:10] in commit_disp: d,c,by='SEE '+m[:10],commit_disp[m[:10]],'merge commit'
        elif (label,key) in lanes:
            dd,cc,note,lane=lanes[(label,key)]; d=dd if dd.startswith(('REJECT','COVERED')) else dd+(' '+cc if cc not in ('-','') else ''); c=note if dd.startswith('REJECT') else ''; by=lane
            if d.startswith(('NEW','REF')): bad.append(label+' '+key+' '+d)
        else: d=c=by=''; bad.append(label+' '+key+' missing')
        gcount[d.split(' ')[0].split(':')[0]]=gcount.get(d.split(' ')[0].split(':')[0],0)+1
        grows.append('| '+' | '.join([kind+' #'+num,state,esc(d),esc(c),by,esc(title)])+' |')
    tot=lambda cnt:', '.join(k+' '+str(v) for k,v in sorted(cnt.items(),key=lambda x:-x[1]))
    head=('# '+repo+' coverage (261207 macOS/Linux mining)\n\nOne row per candidate commit, then one row per macOS/Linux-titled pull request or issue.\n'
      'Dispositions: NEW <case> #PR (case added this round), REF <case> #PR (commit or PR/issue cited on that case),\n'
      'COVERED <case> (mechanism owned by that case; this row not cited), COVERED-NOT-CITED <case> (proposed as a citation,\n'
      'dropped because it does not show the mechanism), REJECT:<reason>, DUP <sha> (same patch-id), SEE <sha> (a PR whose merge\n'
      'commit carries the decision). decided-by: analyst lane, patch-id, auto, merge commit, or coordinator (every NEW/REF row\n'
      'was resolved by the coordinator against the final case files).\n\n'
      'Commit totals: '+str(len(rows))+' rows; '+tot(count)+'.\n\n| sha | date | class | disposition | case / note | decided-by | subject |\n|---|---|---|---|---|---|---|\n'
      +'\n'.join(rows)+'\n\n## Pull requests and issues\n\nTotals: '+str(len(grows))+' rows; '+tot(gcount)+'.\n\n| item | state | disposition | case / note | decided-by | title |\n|---|---|---|---|---|---|\n'+'\n'.join(grows)+'\n')
    open(os.path.join(OUT,doc),'w').write(head)
    os.makedirs(os.path.join(OUT,'inv'),exist_ok=True)
    open(os.path.join(OUT,'inv','ml_'+repo.split('/')[1]+'.txt'),'w').write(''.join(l.split('\t')[0]+'\t'+l.split('\t')[1]+'\t'+l.rstrip('\n').split('\t')[5]+'\n' for l in open(W+'/inv/'+label+'.tsv')))
    summary.append((repo,doc,len(rows),count,len(grows),gcount))
for s in summary: print(s[0],'commits',s[2],dict(s[3]),'| prs/issues',s[4],dict(s[5]))
if bad:
    print('UNDECIDED',len(bad)); [print('  ',b) for b in bad[:40]]; sys.exit(1)
print('0 undecided')

