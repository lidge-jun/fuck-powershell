import subprocess,re,os,sys
W=os.environ.get('FPM_WORK',os.path.expanduser('~/.cache/fpm/work')); R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..')); D=R+'/devlog/261207_macos_linux'
batches=subprocess.run(['python3',W+'/ledger/gen_round.py',R,'78','97'],capture_output=True,text=True).stdout.strip()
t=open(W+'/devlog-out/100_round.tmpl.md').read().replace('{{BATCHES}}',batches)
open(D+'/100_round.md','w').write(t)
reach={'goat-si_goat':26190,'lidge-jun_opencodex':15863,'lidge-ai_ima2-gen':3618,'LilMGenius_show-me-the-env':1066,'LilMGenius_paperthin':772}
src=[('goat-si_goat','goat-si/goat (all branches incl. GOAT 1 dev)','110_goat.md'),('lidge-jun_opencodex','lidge-jun/opencodex','120_opencodex.md'),('lidge-ai_ima2-gen','lidge-ai/ima2-gen','130_ima2-gen.md'),('LilMGenius_show-me-the-env','LilMGenius/show-me-the-env','140_show-me-the-env.md'),('LilMGenius_paperthin','LilMGenius/paperthin','150_paperthin.md')]
s=['| source | reachable commits | candidates | DUP | analyst packets | PRs/issues listed |','|---|---|---|---|---|---|']
l=['| source | ledger | commit dispositions | PR/issue dispositions |','|---|---|---|---|']
for lab,name,doc in src:
    rows=[x.split('\t') for x in open(W+'/inv/'+lab+'.tsv').read().splitlines()]
    dup=sum(1 for x in rows if x[2]=='DUP'); emp=sum(1 for x in rows if x[2]=='EMPTY')
    gh=len([x for x in open(W+'/inv/gh_'+lab+'.tsv').read().splitlines() if x.strip()])
    s.append(f'| {name} | {reach[lab]} | {len(rows)} | {dup} | {len(rows)-dup-emp} | {gh} |')
    txt=open(D+'/'+doc).read()
    ct=re.search(r'Commit totals: \d+ rows; (.*)\.',txt).group(1); pt=re.search(r'## Pull requests and issues\n\nTotals: \d+ rows; ?(.*)\.',txt).group(1) or '-'
    l.append(f'| {name.split(" (")[0]} | [{doc}]({doc}) | {ct} | {pt} |')
c=open(W+'/devlog-out/coverage.tmpl.md').read().replace('{{SOURCES}}','\n'.join(s)).replace('{{LEDGERS}}','\n'.join(l))
open(D+'/coverage.md','w').write(c)
print('\n'.join(s)); print('\n'.join(l))
