(async()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=s=>{const[a,b,c]=s.slice(0,10).split('-');return new Date(a,b-1,c)};
const now=new Date(),TD=new Date(now.getFullYear(),now.getMonth(),now.getDate());
const diff=(a,b)=>Math.round((a-b)/864e5),left=s=>diff(day(s),TD);
const F=(d,o={day:'numeric',month:'short'})=>(typeof d=='string'?day(d):d).toLocaleDateString('en-GB',o);
const CN={ADE:'Algorithms',MMDS:'Maths',SEM:'Seminar',ADMIN:'Admin'},CF={ADE:'Algorithms and data engineering',MMDS:'Mathematical methods A',SEM:'Generative AI seminar'};
const LV=['Not started','Learning','Works with notes','Passed closed-book','Exam ready'],W=[0,.25,.5,.8,1];
const KD={watch:'Watch',read:'Read',practise:'Practise'};
const PS={todo:'To read',reading:'Reading',read:'Read',use:'Use in review',skip:'Excluded'};
const CT={yes:'Peer-reviewed',check:'Ask if it counts',background:'Background only'};
const FL=[['type','Annotation type'],['agent','How autonomous is it?'],['model','Models and tools'],['data','Data and vocabulary size'],['result','Metrics and main result'],['weak','Main weakness'],['mine','My own opinion'],['why','Reason to include or exclude']];
const IC={today:'M4 5h16v15H4zM4 10h16M9 3v4M15 3v4',courses:'M4 6h16M4 12h16M4 18h10',papers:'M7 3h8l4 4v14H7zM10 12h6M10 16h6',library:'M5 4h4v16H5zM11 4h4v16h-4zM17 5l3 15',exams:'M4 13l5 5L20 6'};
const NV=[['today','Today'],['courses','Courses'],['papers','Papers'],['library','Library'],['exams','Exams']];
let S={r:{},p:{},t:{}};try{S=Object.assign(S,JSON.parse(localStorage.getItem('semester.v1')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('semester.v1',JSON.stringify(S))}catch(e){toast('This browser blocks saving. Your ticks will be lost on reload.')}};
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
const copy=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m)}catch(e){show('Copy this text',`<textarea style="min-height:220px">${E(t)}</textarea>`)}};
const show=(h,b)=>{const d=document.createElement('dialog');d.innerHTML=`<h2>${E(h)}</h2><div style="margin:14px 0 18px">${b}</div><button class="btn" data-close>Close</button>`;document.body.append(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target==d)d.close()});d.showModal();return d};
let D,RS,PP;
try{const g=u=>fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()});[D,RS,PP]=await Promise.all([g('data/progress.json'),g('data/resources.json'),g('data/papers.json')])}
catch(e){$('#main').innerHTML='<h1>The data did not load</h1><p style="margin-top:12px">Check your connection, then reload the page.</p>';return}
const T=D.tasks,RI=RS.items,PI=PP.items.sort((a,b)=>a.order-b.order);
const c=x=>x.toLowerCase(),lvl=t=>t.level|0,by=id=>T.find(t=>t.id==id),ps=id=>(S.p[id]||{}).s||'todo';
const yt=u=>(u.match(/youtube\.com\/watch\?v=([\w-]{11})/)||[])[1];
$('#nav').innerHTML='<div class="name">Semester monitor</div>'+NV.map(([k,n])=>`<a href="#${k}" data-n="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]}"/></svg><span>${n}</span></a>`).join('')+`<div class="foot">Progress updated ${F(D.updated.slice(0,10))}</div>`;

const D0=day('2026-12-21'),D1=day('2027-03-01'),N=diff(D1,D0);
const lanes=['ADE','MMDS','SEM'].map(k=>{let p=0;const L=T.filter(t=>t.course==k&&t.group!='M').sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:0);return{k,s:L.map(t=>{const e=Math.max(p+.5,diff(day(t.due),D0)+1),r={t,a:p,b:e};p=e;return r})}});
const at=(l,n)=>l.s.find(x=>n+.5>=x.a&&n+.5<x.b);
const href=t=>t.course=='ADMIN'?'#today':'#topic-'+t.id;

function res(r){const y=yt(r.url),on=S.r[r.id];return`<div class="res ${y?'':'nt'} ${on?'done':''}" data-r="${r.id}">${y?`<button class="th" data-play="${y}" style="background-image:url(https://i.ytimg.com/vi/${y}/mqdefault.jpg)" aria-label="Play ${E(r.title)} here"></button>`:''}<div><a href="${E(r.url)}" target="_blank" rel="noopener">${E(r.title)}</a><div class="mut sm">${E(r.by)}</div></div><input type="checkbox" class="chk" data-tick="${r.id}" aria-label="Finished: ${E(r.title)}" ${on?'checked':''}></div>`}
const item=(t,x='')=>{const n=left(t.due),l=lvl(t)>2;return`<li><a class="item ${c(t.course)}" href="${href(t)}" ${x}><i class="dot"></i><span><strong>${E(t.title)}</strong><span class="mut sm">${CN[t.course]}, ${LV[lvl(t)].toLowerCase()}</span></span><span class="sm ${!l&&n<0?'late':'mut'}">${l?'Passed':n<0?-n+(n==-1?' day late':' days late'):n==0?'Today':F(t.due)}</span></a></li>`};

const V={
today(){
 const open=T.filter(t=>lvl(t)<3).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:0),n=Math.max(0,Math.min(N-1,diff(TD,D0)));
 const gate=D.gates.find(g=>g.state=='open'&&left(g.date)>=0);
 const h=T.filter(t=>t.course!='ADMIN'),k=h.reduce((s,t)=>s+t.hours*W[lvl(t)],0),p=h.filter(t=>left(t.due)<0).reduce((s,t)=>s+t.hours,0),g=Math.round(p-k);
 return`<div class="head"><h1>${F(TD,{weekday:'long',day:'numeric',month:'long'})}</h1><div class="row"><button class="btn pri" data-act="checkin">Send a check-in</button></div></div>
 <section class="deck" aria-label="Semester timeline"><div class="caps"><div class="day" id="cd"></div><div class="say" id="cs"></div></div>
 <div class="lanes">${lanes.map(l=>`<b>${CN[l.k]}</b><div class="lane ${c(l.k)}">${l.s.map(x=>`<a class="seg l${lvl(x.t)}" data-s="${x.t.id}" href="${href(x.t)}" title="${E(x.t.title)}, due ${F(x.t.due)}" aria-label="${E(x.t.title)}, due ${F(x.t.due)}" style="left:${100*x.a/N}%;width:${100*(x.b-x.a)/N}%"></a>`).join('')}${D.exams.filter(e=>e.course==l.k).map(e=>`<i class="flag" title="${E(e.name)}" style="left:calc(${Math.min(99.4,100*(diff(day(e.date),D0)+.5)/N)}% - 2px)"></i>`).join('')}<i class="head2"></i></div>`).join('')}
 <input class="scr" type="range" min="0" max="${N-1}" value="${n}" id="scr" aria-label="Move through the semester">
 <div class="ticks"><span>22 Dec</span><span>13 Jan</span><span>5 Feb</span><span>1 Mar</span></div></div>
 <div class="dlegend"><span>Drag to see any day's plan.</span><span>Bright blocks have passed a closed-book test.</span><span>White bars are exam dates.</span></div></section>
 <div class="count">${D.exams.map(e=>{const d=left(e.date);return`<div class="${c(e.course)}"><i></i><div class="big">${d<0?'Done':d==0?'Today':d+(d==1?' day':' days')}</div><div>${E(e.name)}</div><div class="mut sm">${F(e.date)}${e.note?', '+E(e.note):''}</div></div>`}).join('')}</div>
 <div class="two"><section><h2>Do next</h2><p class="mut">${g>0?`You are about ${g} study hours behind the plan.`:g<0?`You are about ${-g} study hours ahead of the plan.`:'You are on plan.'}</p><ul class="list">${open.slice(0,7).map(t=>item(t)).join('')}</ul></section>
 <section>${gate?`<h2>Next checkpoint</h2><div class="ask"><h3>${E(gate.title)}, ${F(gate.date)}</h3><p style="margin-top:6px">${E(gate.test)}</p></div>`:''}
 <h2 style="margin-top:30px">Next papers</h2><ul class="list">${PI.filter(p=>['todo','reading'].includes(ps(p.id))).slice(0,3).map(pItem).join('')}</ul></section></div>`},
courses(k,id){
 k=k||'ADE';const L=T.filter(t=>t.course==k&&t.group!='M'),t=id?by(id):null,cur=t||(innerWidth>760?L.find(x=>lvl(x)<3)||L[0]:null);
 return`<div class="head"><h1>Courses</h1></div><div class="seg3">${['ADE','MMDS','SEM'].map(x=>`<a href="#courses-${c(x)}" ${x==k?'aria-current="true"':''}>${CN[x]}</a>`).join('')}</div>
 <div class="md ${t?'open':''}"><div class="side"><p class="mut">${CF[k]}. ${L.filter(x=>lvl(x)>2).length} of ${L.length} passed.</p><ul class="list">${L.map(x=>item(x,cur&&x.id==cur.id?'aria-current="true"':'')).join('')}</ul></div><div class="det">${cur?topic(cur):''}</div></div>`},
papers(id){
 const q=(V.q||'').toLowerCase(),th=[...new Set(PI.map(p=>p.theme))];
 const L=PI.filter(p=>(!V.th||p.theme==V.th)&&(!V.st||ps(p.id)==V.st)&&(!q||(p.title+p.authors+p.what+p.venue).toLowerCase().includes(q)));
 const p=id?PI.find(x=>x.id==id):null,cur=p||(innerWidth>760?L[0]:null),n=s=>PI.filter(x=>s.includes(ps(x.id))).length,u=PI.filter(x=>ps(x.id)=='use'&&x.counts=='yes').length;
 return`<div class="head"><div><h1>Seminar papers</h1><p class="mut" style="margin-top:8px">Agentic AI, multimodal LLMs and LLMs for sign language annotation</p></div><div class="row"><button class="btn" data-act="table">Compare my notes</button><button class="btn" data-act="csv">Export spreadsheet</button></div></div>
 <div class="pbar"><div><div class="big">${PI.length}</div>candidates</div><div><div class="big">${n(['read','use'])}</div>read</div><div><div class="big">${u} of 25</div>chosen and peer-reviewed</div><div><div class="big">${n(['skip'])}</div>excluded</div></div>
 <div class="md ${p?'open':''}"><div class="side"><div class="tools"><input type="search" id="pq" placeholder="Search papers" aria-label="Search papers" value="${E(V.q||'')}"><select id="pth" aria-label="Theme"><option value="">All themes</option>${th.map(x=>`<option ${x==V.th?'selected':''}>${E(x)}</option>`).join('')}</select><select id="pst" aria-label="Status"><option value="">Any status</option>${Object.entries(PS).map(([a,b])=>`<option value="${a}" ${a==V.st?'selected':''}>${b}</option>`).join('')}</select></div>
 <ul class="list" id="pl">${L.map(x=>pItem(x,cur&&x.id==cur.id)).join('')||'<li style="padding:16px 0">No paper matches. Clear the search or choose another theme.</li>'}</ul></div><div class="det">${cur?paper(cur):''}</div></div>`},
library(){
 const q=(V.lq||'').toLowerCase(),L=RI.filter(r=>(!V.lc||r.course==V.lc)&&(!V.lk||r.kind==V.lk)&&(!q||(r.title+r.by+((by(r.topic)||{}).title||'')).toLowerCase().includes(q)));
 const G={};L.forEach(r=>(G[r.topic||r.course]=G[r.topic||r.course]||[]).push(r));
 return`<div class="head"><div><h1>Library</h1><p class="mut" style="margin-top:8px">${RI.length} free lectures, chapters and exercises. ${RI.filter(r=>S.r[r.id]).length} finished.</p></div></div>
 <div class="tools"><input type="search" id="lq" placeholder="Search by topic, title or author" aria-label="Search the library" value="${E(V.lq||'')}"><select id="lc" aria-label="Course"><option value="">All courses</option>${['ADE','MMDS','SEM'].map(x=>`<option value="${x}" ${x==V.lc?'selected':''}>${CN[x]}</option>`).join('')}</select><select id="lk" aria-label="Kind"><option value="">Every kind</option>${Object.entries(KD).map(([a,b])=>`<option value="${a}" ${a==V.lk?'selected':''}>${b}</option>`).join('')}</select></div>
 <div id="ll">${Object.entries(G).map(([k,l])=>{const t=by(k);return`<section class="sec"><h3>${t?`<a href="#topic-${k}">${E(t.title)}</a>`:CF[k]+', general'}</h3>${l.map(res).join('')}</section>`}).join('')||'<p>Nothing matches. Try a shorter word.</p>'}</div>`},
exams(){
 const M=T.filter(t=>t.group=='M');
 return`<div class="head"><h1>Exams and progress</h1></div><div class="two"><section><h2>Mock exams</h2><p class="mut">The black line marks the ${D.target}% target.</p>${D.mocks.map(m=>`<div class="score ${c(m.course)}"><span>${CN[m.course]}<br><span class="mut sm">${F(m.date)}</span></span><i style="--w:${+m.score}%"></i><b>${+m.score}%</b></div>`).join('')||`<p style="margin-top:14px">No mocks yet. The first one is planned for ${F(M.map(t=>t.due).sort()[0])}.</p>`}
 <ul class="list">${M.sort((a,b)=>a.due<b.due?-1:1).map(t=>`<li><div class="item ${c(t.course)}" style="cursor:default"><i class="dot"></i><span><strong>${E(t.title)}</strong><span class="mut sm">${CN[t.course]}</span></span><span class="sm mut">${F(t.due)}</span></div></li>`).join('')}</ul></section>
 <section><h2>Checkpoints</h2><ul class="list">${D.gates.map(g=>`<li style="padding:14px 0"><strong>${F(g.date)}, ${E(g.title)}</strong><p>${E(g.test)}</p></li>`).join('')}</ul>
 <h2 style="margin-top:34px">Weak spots</h2>${D.weak.length?`<ul class="list">${D.weak.map(w=>`<li style="padding:12px 0"><strong>${E(w.topic)}</strong><p class="mut">${E(w.next||'')}</p></li>`).join('')}</ul>`:'<p class="mut" style="margin-top:8px">Your first marked test will fill this list.</p>'}
 <h2 style="margin-top:34px">Log</h2><ul class="list">${[...D.log].reverse().slice(0,10).map(l=>`<li style="padding:12px 0"><span class="mut sm">${F(l.date)}</span><br>${E(l.text)}</li>`).join('')}</ul>
 <h2 style="margin-top:34px">Move your notes</h2><p class="mut" style="margin:8px 0 12px">Ticks and notes stay in this browser. Save a backup to carry them to another device.</p><div class="row"><button class="btn" data-act="backup">Save backup</button><button class="btn" data-act="restore">Load backup</button></div></section></div>`}};
function pItem(p,cur){const s=ps(p.id);return`<li><a class="item sem" href="#paper-${p.id}" ${cur===true?'aria-current="true"':''}><i class="dot" style="opacity:${{todo:.3,reading:.6,read:.85,use:1,skip:.1}[s]}"></i><span><strong>${E(p.title)}</strong><span class="mut sm">${E(p.authors.split(';')[0].split(' ').pop())}${p.authors.includes(';')?' et al.':''}, ${p.year}, ${E(p.venue)}</span></span><span class="sm mut">${s=='todo'?'':PS[s]}</span></a></li>`}
function topic(t){
 const L=RI.filter(r=>r.topic==t.id),l=lvl(t);
 return`<article class="${c(t.course)}"><a class="btn back" href="#courses-${c(t.course)}">All topics</a><h2 style="font-size:32px">${E(t.title)}</h2><div class="meter" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=l?'f':''}"></i>`).join('')}</div><p class="mut">${LV[l]}. Due ${F(t.due)}, about ${t.hours} hours.</p>
 <div class="row" style="margin-top:16px"><button class="btn pri" data-act="study" data-id="${t.id}">Copy study prompt for Claude</button></div>
 ${t.course=='SEM'?`<div class="ask"><p>Papers, notes and the comparison table live in <a href="#papers">Papers</a>.</p></div>`:''}
 ${Object.keys(KD).map(k=>{const x=L.filter(r=>r.kind==k);return x.length?`<section class="sec"><h3>${KD[k]}</h3>${x.map(res).join('')}</section>`:''}).join('')}
 <label class="f sec"><span>My notes</span><textarea data-tn="${t.id}" placeholder="What confused you? What do you want to ask Claude?">${E(S.t[t.id]||'')}</textarea></label></article>`}
function paper(p){
 const n=S.p[p.id]||{},s=ps(p.id);
 return`<article class="sem"><a class="btn back" href="#papers">All papers</a><div class="row" style="margin-bottom:12px"><span class="tag ${p.counts}">${CT[p.counts]}</span><span class="tag">${E(p.theme)}</span></div><h2 style="font-size:29px">${E(p.title)}</h2><p class="mut" style="margin-top:10px">${E(p.authors.replace(/;/g,','))}</p>
 <div class="row" style="margin-top:16px"><a class="btn pri" href="${E(p.link)}" target="_blank" rel="noopener">Open paper</a>${p.doi?`<button class="btn" data-act="doi" data-id="${p.id}">Copy DOI for Zotero</button>`:''}<button class="btn" data-act="explain" data-id="${p.id}">Copy explain prompt</button></div>
 <p class="lead">${E(p.what)}</p><h3 style="margin-top:22px">Why it matters for your topic</h3><p style="margin-top:4px">${E(p.why)}</p><div class="ask"><h3>Read it with this question</h3><p style="margin-top:4px">${E(p.ask)}</p></div>
 <dl><dt>Published</dt><dd>${E(p.venue)}, ${p.year}</dd><dt>Cited</dt><dd>${p.cites} times when checked</dd>${p.doi?`<dt>DOI</dt><dd>${E(p.doi)}</dd>`:''}</dl>
 <h3 style="margin-top:26px">My reading</h3><div class="row" role="group" aria-label="Reading status" style="margin-top:10px">${Object.entries(PS).map(([a,b])=>`<button class="btn ${a==s?'on':''}" aria-pressed="${a==s}" data-ps="${a}" data-id="${p.id}">${b}</button>`).join('')}</div>
 ${FL.map(([k,l])=>`<label class="f"><span>${l}</span><input data-pn="${p.id}" data-k="${k}" value="${E(n[k]||'')}"></label>`).join('')}</article>`}

const SK={ADE:t=>/T1[4-9]$/.test(t.id)?'data-engineering-coach':'algorithms-coach',MMDS:()=>'maths-methods-coach',SEM:()=>'sign-language-review'};
const A={
study(id){const t=by(id),d=RI.filter(r=>r.topic==id&&S.r[r.id]).map(r=>r.title+' ('+r.by+')');copy(`Use the ${SK[t.course](t)} skill. Start a study session on "${t.title}" (${t.id}), current level ${lvl(t)} of 4.\nFinished so far: ${d.join('; ')||'nothing yet'}.\nMy notes: ${S.t[id]||'none'}.`,'Study prompt copied. Paste it to Claude.')},
explain(id){const p=PI.find(x=>x.id==id);copy(`Use the paper-explainer skill on this paper for my seminar topic: "${p.title}" (${p.year}), ${p.doi?'DOI '+p.doi:p.link}. PDF: ${p.link}\nMy notes so far: ${FL.map(([k,l])=>(S.p[id]||{})[k]?l+': '+S.p[id][k]:'').filter(Boolean).join('; ')||'none'}.`,'Explain prompt copied. Paste it to Claude.')},
doi(id){copy(PI.find(x=>x.id==id).doi,'DOI copied. In Zotero, choose Add by identifier.')},
checkin(){
 const r=RI.filter(x=>S.r[x.id]),P=PI.filter(p=>ps(p.id)!='todo'),txt=`Check-in ${F(TD)}\nFinished resources: ${r.map(x=>x.id).join(', ')||'none'}\nPapers: ${P.map(p=>p.id+' = '+PS[ps(p.id)]).join(', ')||'none'}`;
 const d=show('Send a check-in',`<p>Claude uses this to update your progress. It lists finished resources and paper status, without your notes.</p><textarea style="margin-top:14px;min-height:130px" readonly>${E(txt)}</textarea><div class="row" style="margin-top:14px"><button class="btn pri" id="cc">Copy for Claude</button><a class="btn" target="_blank" rel="noopener" href="https://github.com/Ebraheem-03/semester-monitor/issues/new?title=${encodeURIComponent('Check-in '+F(TD))}&body=${encodeURIComponent(txt)}">Post on GitHub</a></div><p class="mut sm" style="margin-top:10px">Posting on GitHub is public.</p>`);
 $('#cc',d).onclick=()=>{d.close();copy(txt+'\nPlease run monitor-update with this.','Check-in copied. Paste it to Claude.')}},
table(){const L=PI.filter(p=>['read','use'].includes(ps(p.id)));show('Compare my notes',L.length?`<div class="scroll"><table><tr><th>Paper</th>${FL.map(f=>`<th>${f[1]}</th>`).join('')}</tr>${L.map(p=>`<tr><td>${E(p.authors.split(';')[0].split(' ').pop())} ${p.year}</td>${FL.map(f=>`<td>${E((S.p[p.id]||{})[f[0]]||'')}</td>`).join('')}</tr>`).join('')}</table></div>`:'<p>Mark a paper as Read or Use in review, and fill in your notes. It then appears here next to the others.</p>')},
csv(){const q=s=>'"'+String(s??'').replace(/^([=+\-@])/,"'$1").replace(/"/g,'""')+'"',H=['Title','Authors','Year','Venue','DOI','Link','Peer-reviewed','Decision',...FL.map(f=>f[1])];file('screening-sheet.csv','\ufeff'+[H,...PI.map(p=>[p.title,p.authors,p.year,p.venue,p.doi,p.link,CT[p.counts],PS[ps(p.id)],...FL.map(f=>(S.p[p.id]||{})[f[0]]||'')])].map(r=>r.map(q).join(',')).join('\r\n'),'text/csv');toast('Spreadsheet saved')},
backup(){file('semester-notes-backup.json',JSON.stringify(S),'application/json');toast('Backup saved')},
restore(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const x=JSON.parse(await i.files[0].text());if(!x.r||!x.p||!x.t)throw 0;S=x;save();go();toast('Backup loaded')}catch(e){toast('That file is not a backup from this page')}};i.click()}};
function file(n,t,m){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m}));a.download=n;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function scrub(){const s=$('#scr');if(!s)return;const n=+s.value,d=new Date(D0);d.setDate(d.getDate()+n);$$('.head2').forEach(h=>h.style.left=100*(n+.5)/N+'%');$$('.seg.now').forEach(x=>x.classList.remove('now'));
 const ex=D.exams.filter(e=>diff(day(e.date),d)==0),H=lanes.map(l=>at(l,n)).filter(Boolean);H.forEach(x=>{const e=$(`[data-s="${x.t.id}"]`);e&&e.classList.add('now')});
 const f=F(d,{weekday:'long',day:'numeric',month:'long'});$('#cd').textContent=(diff(d,TD)==0?'Today, ':'')+f;s.setAttribute('aria-valuetext',f);
 $('#cs').innerHTML=ex.length?E(ex[0].name)+' today':H.length?H.map(x=>`<a href="${href(x.t)}">${E(x.t.title)}</a>`).join(', '):'Revision only. No new topics.'}
let last='';
function go(){
 const h=location.hash.slice(1)||'today';let v='today',a=[];
 if(h.startsWith('topic-')){const t=by(h.slice(6));if(t){v='courses';a=[t.course,t.id]}}else if(h.startsWith('courses')){v='courses';a=[({ade:'ADE',mmds:'MMDS',sem:'SEM'})[h.split('-')[1]]]}else if(h.startsWith('paper-')){v='papers';a=[h.slice(6)]}else if(V[h]&&typeof V[h]=='function')v=h;
 const sd=$('.side'),y=sd&&last==v?sd.scrollTop:0;$('#main').innerHTML=V[v](...a);$$('#nav a').forEach(x=>x.dataset.n==v?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
 if($('.side'))$('.side').scrollTop=y;if(last!=v||innerWidth<=760)scrollTo(0,0);else if(a[a.length-1]&&(v=='courses'||v=='papers'))scrollTo(0,Math.min(scrollY,$('.md').offsetTop-20));last=v;document.title=(NV.find(x=>x[0]==v)[1])+', Semester monitor';scrub()}
addEventListener('hashchange',go);
document.addEventListener('click',e=>{const b=e.target.closest('[data-act],[data-play],[data-ps]');if(!b)return;
 if(b.dataset.act)A[b.dataset.act](b.dataset.id);
 else if(b.dataset.play){const r=b.closest('.res'),o=$('.player',r);if(o)return o.remove();$$('.player').forEach(p=>p.remove());r.insertAdjacentHTML('beforeend',`<iframe class="player" src="https://www.youtube-nocookie.com/embed/${b.dataset.play}?autoplay=1" title="Video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`)}
 else{const i=b.dataset.id;S.p[i]=S.p[i]||{};S.p[i].s=b.dataset.ps;save();const y=scrollY;go();scrollTo(0,y);toast('Marked as '+PS[b.dataset.ps].toLowerCase())}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.tick){if(t.checked)S.r[t.dataset.tick]=1;else delete S.r[t.dataset.tick];t.closest('.res').classList.toggle('done',t.checked);save()}
 const m={pth:'th',pst:'st',lc:'lc',lk:'lk'}[t.id];if(m){V[m]=t.value;go()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='scr')scrub();else if(t.dataset.tn){S.t[t.dataset.tn]=t.value;save()}else if(t.dataset.pn){(S.p[t.dataset.pn]=S.p[t.dataset.pn]||{})[t.dataset.k]=t.value;save()}
 else if(t.id=='pq'||t.id=='lq'){V[t.id=='pq'?'q':'lq']=t.value;const p=t.selectionStart,i=t.id;go();const n=$('#'+i);n.focus();n.setSelectionRange(p,p)}});
let w=innerWidth>760;addEventListener('resize',()=>{const x=innerWidth>760;if(x!=w){w=x;go()}});
go();
})();
