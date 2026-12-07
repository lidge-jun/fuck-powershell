#!/usr/bin/env python3
# gen_round.py <repo-root> <first-pr> <last-pr> : batch table for the round doc from merged FPM PRs on origin/main.
import subprocess,sys,re,os
ROOT,A,B=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
git=lambda *a: subprocess.run(['git','-C',ROOT,*a],capture_output=True,text=True).stdout
log=git('log','--format=%H%x09%s','origin/main').strip().split('\n')
cur={os.path.basename(f)[:-3]:f.split('/')[1] for f in git('ls-tree','-r','--name-only','origin/main','cases').split()}
SKIP={'84'}  # lane FPS site redesign, not part of this round
out=[]
for line in reversed(log):
    sha,subj=line.split('\t',1); m=re.search(r'\(#(\d+)\)\s*$',subj)
    if not m or not (A<=int(m.group(1))<=B): continue
    pr=m.group(1)
    if pr in SKIP: continue
    st=git('show','--format=','--name-status','-M',sha,'--','cases').strip().split('\n')
    added=[];refd=[]
    for s in st:
        p=s.split('\t')
        if not p or not p[0]: continue
        if p[0]=='A':
            f=p[-1]; cid=os.path.basename(f)[:-3]; added.append(cid+' ('+cur.get(cid,f.split('/')[1])+')')
        elif p[0]=='M': refd.append(os.path.basename(p[-1])[:-3])
    title=re.sub(r'\s*\(#\d+\)\s*$','',subj)
    cell='; '.join(added) if added else '-'
    if refd and not added: cell='citations on '+str(len(refd))+' cases'
    out.append('| #'+pr+' | '+sha[:10]+' | '+title.replace('|','/')+' | '+cell+' |')
print('| PR | squash | title | cases added (folder) |\n|---|---|---|---|\n'+'\n'.join(out))
