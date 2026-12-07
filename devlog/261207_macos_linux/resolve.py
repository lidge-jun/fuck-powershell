#!/usr/bin/env python3
# resolve.py <corpus-root> : final disposition for every analyst row that was NEW or REF.
# Output overrides.tsv: <label>\t<row-key>\t<disposition>\t<case/note>
# A row is NEW/REF only if the final case file cites it (commit sha prefix or PR/issue number in refs).
import re,glob,os,sys
W=os.environ.get('FPM_WORK',os.path.expanduser('~/.cache/fpm/work')); ROOT=sys.argv[1]
cases={}
for f in glob.glob(ROOT+'/cases/**/*.md',recursive=True):
    t=open(f).read(); fm=t.split('\n---',1)[0]
    refs=re.findall(r'https://\S+', fm.split('refs:',1)[1].split('ontology:')[0]) if 'refs:' in fm else []
    cases[os.path.basename(f)[:-3]]=refs
MAP={'bun-async-stream-abort-darwin-crash':('CASE','bun-async-pull-cancel-segfault'),
 'macos-disclaim-spawn-dyld-hang':('CASE','macos-disclaimed-executable-external-volume-hang'),
 'macos-tcc-disclaimed-external-volume-hang':('CASE','macos-disclaimed-executable-external-volume-hang'),
 'macos-lsof-process-argv-spaces':('CASE','macos-process-argv-spaces'),
 'macos-tcc-filesystem-probe-blocks':('REF','tcc-grant-follows-binary-path'),
 'headless-chromium-macos-keychain-prompt':('COVERED','keychain-locked-headless'),
 'macos-keychain-prompt-blocks-electron-main':('COVERED','keychain-locked-headless'),
 'bun-isolated-worker-teardown-crash':('REJECT','REJECT:insufficient-evidence (verifier: no recorded crash, test comments only)'),
 'bun-compiled-native-addon-missing':('REJECT','REJECT:insufficient-evidence (missing module observed; packaging cause and fix unproven)'),
 'npm-global-allow-scripts-sudo-prefix':('REJECT','REJECT:insufficient-evidence (privilege/prefix failure not observed)'),
 'launchd-bootout-shutdown-timeout':('REJECT','REJECT:insufficient-evidence (delayed timeout only simulated)'),
 'macos-unix-socket-receive-timeout-einval':('REJECT','REJECT:insufficient-evidence (condition asserted, no failure recorded)'),
 'macos-ax-focused-element-may-be-absent':('REJECT','REJECT:product-specific'),
 'service-stop-self-terminates-cleanup':('REJECT','REJECT:repo-specific (dashboard teardown logic)')}
REPO={'goat-si_goat':'goat-si/goat','lidge-jun_opencodex':'lidge-jun/opencodex','lidge-ai_ima2-gen':'lidge-ai/ima2-gen','LilMGenius_show-me-the-env':'LilMGenius/show-me-the-env','LilMGenius_paperthin':'LilMGenius/paperthin'}
def label_of(lane):
    for l in REPO:
        if lane.startswith(l) or lane.startswith('gh_'+l): return l
def cited(case,label,key):
    refs=cases.get(case,[]); repo=REPO[label]
    alt={'lidge-jun/opencodex':['LilMGenius/opencodex'],'lidge-ai/ima2-gen':['LilMGenius/ima2-gen']}.get(repo,[])
    m=re.search(r'(pr|issue)\s*#\s*(\d+)',key)
    for r in refs:
        if not any('github.com/'+x+'/' in r for x in [repo]+alt): continue
        if m:
            if re.search(r'/(pull|issues)/'+m.group(2)+r'(\D|$)',r): return True
        elif re.search(r'/(commit|blob)/'+key[:10],r): return True
    return False
clusters={}; rowmap={}
for f in [W+'/clusters.md']+glob.glob(W+'/cl2/clusters_*.md'):
    part=0
    for line in open(f):
        c=[x.strip().strip('`') for x in line.strip().strip('|').split('|')]
        if re.match(r'^\|\s*-',line): continue
        if len(c)>=2 and c[1] and (c[1] in ('CASE',) or c[1].startswith('REF') or c[1].startswith('DROP')) and re.match(r'^[a-z0-9-]+$',c[0]):
            clusters[c[0]]=c[1]
        elif len(c)==3 and c[0] not in ('lane',) and re.match(r'^[a-z0-9-]+$',c[2] or '') and (re.match(r'^[0-9a-f]{7,}$',c[1]) or '#' in c[1]):
            key=c[1] if '#' in c[1] else c[1][:10]
            rowmap[(c[0],key)]=c[2]
out=[];miss=[]
def emit(label,key,disp,note=''):
    out.append('\t'.join([label,key,disp,note]))
# NEW rows from analysts and gh lanes
for f in sorted(glob.glob(W+'/results/*.md')):
    lane=os.path.basename(f)[:-3]; label=label_of(lane)
    for line in open(f):
        c=[x.strip().strip('`') for x in line.strip().strip('|').split('|')]
        if len(c)<3: continue
        isgh=re.match(r'^[A-Za-z0-9_-]+\s+(pr|issue)\s*#\s*\d+$',c[0]); issha=re.match(r'^[0-9a-f]{7,40}$',c[0])
        if not (isgh or issha): continue
        key=c[0][:10] if issha else re.sub(r'^\S+\s+','',c[0]).replace(' #','#').replace('# ','#')
        rk=c[0][:10] if issha else c[0]
        d=c[1]
        if not d.startswith('NEW'): continue
        cl=rowmap.get((lane,rk)) or rowmap.get((lane,c[0])) or rowmap.get((lane,key.replace(' ','')))
        if not cl: miss.append(lane+' '+c[0]); continue
        dec=clusters.get(cl,'')
        kind,tgt=MAP.get(cl,(None,None))
        if kind=='REJECT': emit(label,key,tgt,cl); continue
        if kind=='COVERED': emit(label,key,'COVERED '+tgt,'cluster '+cl+' merged as duplicate'); continue
        if kind in ('CASE','REF'): case=tgt
        elif dec=='CASE': case=cl
        elif dec.startswith('REF'): case=dec.split(':',1)[1].strip()
        elif dec.startswith('DROP'): emit(label,key,'REJECT:'+dec.split(':',1)[1].strip() if ':' in dec else 'REJECT:dropped',cl); continue
        else: miss.append(lane+' '+c[0]+' cluster='+cl+' dec='+dec); continue
        if case not in cases: miss.append(lane+' '+c[0]+' case-missing '+case); continue
        if cited(case,label,key): emit(label,key,('NEW ' if (dec=='CASE' and kind!='REF') else 'REF ')+case,'')
        else: emit(label,key,('COVERED ' if (dec=='CASE' and kind!='REF') else 'COVERED-NOT-CITED ')+case,'cluster member, not cited')
open(W+'/ledger/overrides_new.tsv','w').write('\n'.join(out)+'\n')
print('rows',len(out),'unresolved',len(miss))
for m in miss[:40]: print('  ',m)

