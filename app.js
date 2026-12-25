{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let S={};try{S=JSON.parse(localStorage.getItem('sed522'))||{}}catch{}
for(const k of['done','best','skill','ref','match'])S[k]=S[k]||{};
const save=()=>{try{localStorage.setItem('sed522',JSON.stringify(S))}catch{}};
const sp=id=>SPORTS.find(s=>s.id===id),five=SPORTS.slice(1);

/* ---------- drawings: playing areas from above ---------- */
const ball=(x,y,r,a,b)=>`<ellipse cx="${x+r*.35}" cy="${y+r*.45}" rx="${r}" ry="${r*.92}" fill="#000" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><path d="M${x-r} ${y}a${r} ${r} 0 0 0 ${2*r} 0a${r} ${r*.62} 0 0 1 ${-2*r} 0z" fill="${b}"/><circle cx="${x-r*.35}" cy="${y-r*.4}" r="${r*.2}" fill="#fff" opacity=".75"/>`;
const rings=(x,y,k)=>[['#fff',10],['#fff',9],['#1b1d22',8],['#1b1d22',7],['#2c9be0',6],['#2c9be0',5],['#e23239',4],['#e23239',3],['#ffd21f',2],['#ffd21f',1]].map(([c,n])=>`<circle cx="${x}" cy="${y}" r="${n*k}" fill="${c}" stroke="${n==8||n==7?'#fff':'#1b1d22'}" stroke-width="${k*.05}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${k*.45}" fill="none" stroke="#1b1d22" stroke-width="${k*.05}"/>`;
const ART={
intro:()=>`<rect width="400" height="340" fill="#c8452f"/>${[0,1,2,3,4,5].map(i=>`<path d="M-20 ${380-i*46}C120 ${350-i*46} 260 ${240-i*46} 420 ${30-i*46}" fill="none" stroke="#fff" stroke-width="4"/>`).join('')}<path d="M-20 60V-20H160C110 20 40 50 -20 60z" fill="#4f9b45"/>`,
bowls:()=>`${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${i*40}" width="40" height="340" fill="${i%2?'#4d9a43':'#5aa84e'}"/>`).join('')}<rect width="400" height="22" fill="#3b2f25"/><rect y="22" width="400" height="5" fill="#2c5f28"/><path d="M200 27V340" stroke="#fff" stroke-width="1.5" stroke-dasharray="6 8" opacity=".7"/><rect x="180" y="268" width="40" height="24" rx="2" fill="#20242c"/><path d="M203 264C262 200 262 130 212 96" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>${ball(200,80,8,'#fff','#d9dde3')}${ball(217,99,14,'#1d57b8','#123a80')}${ball(172,102,14,'#b8232d','#7f141c')}${ball(236,64,14,'#b8232d','#7f141c')}${ball(180,52,14,'#1d57b8','#123a80')}`,
archery:()=>`<rect width="400" height="340" fill="#6db35a"/><path d="M0 0h400v60H0z" fill="#58a04a"/><path d="M0 292h400" stroke="#fff" stroke-width="5"/><path d="M100 60V340M300 60V340" stroke="#fff" stroke-width="2" opacity=".5"/><ellipse cx="208" cy="146" rx="96" ry="92" fill="#000" opacity=".22"/>${rings(200,136,9.4)}${[[206,128,60,40],[188,146,42,64],[222,150,70,58]].map(([x,y,a,b])=>`<path d="M${x} ${y}l${a} ${b}" stroke="#10192b" stroke-width="3.4"/><path d="M${x+a} ${y+b}l-4 -13 14 9 -2 10-13-2z" fill="#ffcf1a"/><circle cx="${x}" cy="${y}" r="3" fill="#10192b"/>`).join('')}`,
petanque:()=>`<rect width="400" height="340" fill="#cdb792"/>${Array.from({length:150},(_,i)=>`<circle cx="${i*97%400}" cy="${i*61%340}" r="${1+i%4*.7}" fill="${i%3?'#b59c74':'#e6d6b8'}"/>`).join('')}<circle cx="200" cy="282" r="36" fill="none" stroke="#d3202c" stroke-width="7"/><path d="M200 246Q150 160 186 122" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>${ball(204,92,8,'#e02a35','#a5141d')}${[[182,108],[228,84],[214,126],[168,64]].map(([x,y])=>ball(x,y,15,'#b9c2cc','#76818d')).join('')}`,
golf:()=>`<rect width="400" height="340" fill="#2f7a3b"/>${Array.from({length:46},(_,i)=>{const x=i*83%400,y=i*47%340;return Math.abs(x-190)>105?`<circle cx="${x+4}" cy="${y+5}" r="17" fill="#1c5528"/><circle cx="${x}" cy="${y}" r="17" fill="${i%2?'#2a6d35':'#3b8a45'}"/>`:''}).join('')}<path d="M150 350C130 270 236 230 214 160C200 116 164 110 168 60C174 20 250 24 256 70C262 116 280 170 262 220C246 266 262 300 258 350z" fill="#7cc35c"/><ellipse cx="212" cy="72" rx="40" ry="34" fill="#a7dd7c"/><path d="M150 96c20-10 30 4 26 18s-28 20-36 8 0-22 10-26z" fill="#f0dca6"/><path d="M262 58c14-4 26 6 24 20s-22 14-28 4-6-22 4-24z" fill="#f0dca6"/><path d="M118 210c22-24 50-8 48 18s-34 34-52 18-10-24 4-36z" fill="#4aa8d8"/><circle cx="216" cy="78" r="4" fill="#173d1c"/><path d="M216 78V26" stroke="#fff" stroke-width="3"/><path d="M216 26l30 10-30 11z" fill="#e02a35"/><rect x="180" y="292" width="54" height="26" rx="4" fill="#a7dd7c"/>${ball(206,304,5,'#fff','#d5dbe2')}`,
tennis:()=>`<rect width="400" height="340" fill="#2f8f6b"/><path d="M86 -10H314V270H86z" fill="#1f5fc0"/><path d="M86 -10V270H314V-10M114 -10V270M286 -10V270M114 120H286M200 120V-10M200 270v-10" fill="none" stroke="#fff" stroke-width="4"/><path d="M60 14H340" stroke="#10192b" stroke-width="9"/><path d="M60 11H340" stroke="#fff" stroke-width="4"/><path d="M150 284Q140 130 236 78" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>${ball(236,78,12,'#d9ee3c','#a9bd1f')}<g transform="translate(150 262) rotate(28)"><ellipse rx="25" ry="32" fill="#fff" fill-opacity=".2" stroke="#ffcf1a" stroke-width="5"/><path d="M-12 -26V26M0 -31V31M12 -26V26M-23 -12H23M-25 0H25M-23 12H23" stroke="#fff" stroke-width="1"/><path d="M0 33V76" stroke="#10192b" stroke-width="8" stroke-linecap="round"/></g>`};
const art=(id,vb)=>`<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[id]()}</svg>`;

/* ---------- home ---------- */
function home(){
 $('lanes').innerHTML=five.map(s=>`<a class="lane" href="#${s.id}">${art(s.id,'100 0 200 340')}<b>${s.name}<small>${S.done[s.id]?'Lesson done':s.sec.length+' short sections'}</small></b></a>`).join('');
 const n=Object.keys(S.best).filter(k=>k!=='streak').length;$('homeQuiz').textContent=n?`You have a best score in ${n} quiz ${n>1?'sets':'set'}. Beat it.`:'Instant feedback, one sport at a time or mixed.';
}

/* ---------- lessons ---------- */
const allSlides=Object.values(DECKS).flat(),dim=id=>allSlides.find(x=>x[0]===id);
const thumb=id=>{const d=dim(id);return d?`<button data-s="${id}" aria-label="Open slide ${+id.slice(4,6)} from ${DECKNAMES[id.slice(0,3)]}"><img loading="lazy" src="slides/${id}.webp" width="${d[1]}" height="${d[2]}" alt=""></button>`:''};
const table=t=>{const[h,...r]=t;return `<table><thead><tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`};
function lesson(id){
 const s=sp(id),i=SPORTS.indexOf(s),nx=SPORTS[i+1];
 $('v-sport').innerHTML=`<div class="sband"><div class="w"><div class="tx"><h2>${s.name}</h2><p>${s.lead}</p><div class="facts">${s.facts.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div><div class="art">${art(id,'0 0 400 340')}</div></div></div>
 <div class="w"><div class="jump">${s.sec.map((x,k)=>`<button data-j="${k}">${x.h}</button>`).join('')}</div>
 <div class="secs">${s.sec.map((x,k)=>`<div class="sec" id="sec${k}"><h3>${x.h}</h3>${x.t?table(x.t):''}${x.ol?`<ol>${x.ol.map(l=>`<li>${l}</li>`).join('')}</ol>`:''}${x.ul?`<ul>${x.ul.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}${x.p?`<p>${x.p}</p>`:''}${x.s?`<div class="th">${x.s.map(thumb).join('')}</div>`:''}</div>`).join('')}</div></div>
 <div class="coach"><div class="w"><h2>Coach it</h2>${table([['Say this','When you see this','Try this'],...s.coach])}</div></div>
 <div class="w">${(s.deck||[]).map(d=>`<div class="deck"><h3>${DECKNAMES[d]} <span class="mute sm">${DECKS[d].length} slides</span></h3><div class="th">${DECKS[d].map(x=>thumb(x[0])).join('')}</div></div>`).join('')}
 <div class="row" style="margin-top:32px"><button class="pri" id="lDone">${S.done[id]?'Lesson done. Mark as not done':'Mark lesson as done'}</button><button id="lQuiz">Take the ${s.name.toLowerCase()} quiz</button>${nx?`<button id="lNext">Next: ${nx.name}</button>`:''}</div></div>`;
 $('lDone').onclick=()=>{S.done[id]?delete S.done[id]:S.done[id]=1;save();$('lDone').textContent=S.done[id]?'Lesson done. Mark as not done':'Mark lesson as done'};
 $('lQuiz').onclick=()=>{startQuiz(id);location.hash='quiz'};if(nx)$('lNext').onclick=()=>location.hash=nx.id;
}
$('v-sport').onclick=e=>{const b=e.target.closest('[data-s]'),j=e.target.closest('[data-j]');if(b)openSlide(b.dataset.s);if(j)$('sec'+j.dataset.j).scrollIntoView({behavior:'smooth'})};
let lb=['',0];
function openSlide(id){const d=DECKS[id.slice(0,3)];lb=[id.slice(0,3),d.findIndex(x=>x[0]===id)];drawSlide();if(!$('lb').open)$('lb').showModal()}
function drawSlide(){const d=DECKS[lb[0]],x=d[lb[1]];$('lbI').classList.remove('z');$('lbImg').src=`slides/${x[0]}.webp`;$('lbImg').alt=`${DECKNAMES[lb[0]]}, slide ${lb[1]+1}`;$('lbT').textContent=`${DECKNAMES[lb[0]]}, ${lb[1]+1} of ${d.length}. Tap the slide to zoom.`;$('lbNote').textContent=NOTES[x[0]]||'';$('lbNote').hidden=!NOTES[x[0]];$('lbP').disabled=!lb[1];$('lbN').disabled=lb[1]===d.length-1}
const stepS=k=>{const n=lb[1]+k;if(n>=0&&n<DECKS[lb[0]].length){lb[1]=n;drawSlide()}};
$('lbP').onclick=()=>stepS(-1);$('lbN').onclick=()=>stepS(1);$('lbX').onclick=()=>$('lb').close();$('lbImg').onclick=()=>$('lbI').classList.toggle('z');
$('lb').onkeydown=e=>{if(e.key==='ArrowLeft')stepS(-1);if(e.key==='ArrowRight')stepS(1)};$('lb').onclick=e=>{if(e.target===$('lb'))$('lb').close()};

/* ---------- practice ---------- */
const near=(a,lo,hi)=>{const o=new Set([a]);let g=0;while(o.size<4&&g++<200){const v=a+rnd(9)-4;if(v>=lo&&v<=hi)o.add(v)}return mix([...o].map(String))};
const TERM={'-3':'Albatross','-2':'Eagle','-1':'Birdie','0':'Par','1':'Bogey','2':'Double bogey','3':'Triple bogey'};
const GAMES={
target:{n:'Archery target',f(){
 const ar=[];let tot=0;const w=[];
 for(let i=0;i<3;i++){let sc,x,y,cut,g=0;do{sc=pick([10,10,9,9,9,8,8,7,7,6,5,4,3,2,0]);cut=sc>1&&sc<10&&Math.random()<.22;const r=sc===0?109:cut?(11-sc)*10:(10-sc)*10+3.5+Math.random()*3,a=Math.random()*6.283;x=120+r*Math.cos(a);y=120+r*Math.sin(a)}while(ar.some(q=>Math.hypot(q[0]-x,q[1]-y)<13)&&g++<60);
  ar.push([x,y]);tot+=sc;w.push((sc||'M')+(cut?' (touches the line, higher value)':''))}
 return{pic:`<svg viewBox="0 0 240 240"><rect width="240" height="240" fill="#6db35a"/>${rings(120,120,10)}${ar.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#0b8f4d" stroke="#fff" stroke-width="1.6"/>`).join('')}</svg>`,q:'Three arrows are shown in green. What is the total for this end?',o:near(tot,0,30),a:String(tot),y:w.join(' + ')+' = '+tot+'.'}}},
head:{n:'Petanque and bowls head',f(){
 const bow=rnd(2),nm=['Blue',bow?'Red':'Silver'],n=3+rnd(2),b=[];let g=0;
 while(b.length<n*2&&g++<3000){const r=20+Math.random()*82,a=Math.random()*6.283,x=120+r*Math.cos(a),y=120+r*Math.sin(a);if(b.every(q=>Math.hypot(q.x-x,q.y-y)>21&&Math.abs(q.r-r)>4.5))b.push({x,y,r,t:b.length%2})}
 const m=[0,1].map(t=>Math.min(...b.filter(q=>q.t===t).map(q=>q.r))),wn=m[0]<m[1]?0:1,lim=m[1-wn],k=b.filter(q=>q.t===wn&&q.r<lim).length,u=bow?'shot':'point';
 const o=new Set([`${nm[wn]} ${k}`,`${nm[1-wn]} ${k}`]);for(let i=1;o.size<4;i++)if(i!==k)o.add(`${nm[wn]} ${i}`);
 const c=t=>bow?(t?['#c62831','#84151c']:['#1d57b8','#123a80']):(t?['#d3dae1','#8b96a2']:['#2c6fd6','#174389']);
 const P=ring=>`<svg viewBox="0 0 240 240"><rect width="240" height="240" fill="${bow?'#55a34a':'#cdb792'}"/>${ring?`<circle cx="120" cy="120" r="${lim}" fill="#fff" fill-opacity=".22" stroke="#10192b" stroke-width="1.6" stroke-dasharray="5 4"/>`:''}${b.map(q=>ball(q.x,q.y,9.5,...c(q.t))).join('')}${ball(120,120,5,bow?'#fff':'#e02a35',bow?'#d9dde3':'#a5141d')}</svg>`;
 return{pic:P(0),pic2:P(1),q:`${bow?'Lawn bowls':'Petanque'}: all ${bow?'bowls':'boules'} are played. Who scores, and how many ${u}s?`,o:mix([...o]),a:`${nm[wn]} ${k}`,y:`The dashed circle runs through ${nm[1-wn]}'s nearest. ${nm[wn]} has ${k} inside it, so ${nm[wn]} scores ${k} ${u}${k>1?'s':''}.`}}},
golf:{n:'Golf card',f(){
 const p=pick([3,4,4,5]),d=pick([-2,-1,-1,0,1,1,2,3].filter(x=>p+x>=1&&!(p===3&&x===-2))),s=p+d,m=rnd(2);
 const pic=`<div class="say"><span>Par ${p}</span><strong>${s}</strong><span>strokes, penalties included</span></div>`;
 if(m){const v=Math.max(0,2-d);return{pic,q:'How many Stableford points is this worth?',o:['0','1','2','3','4'],a:String(v),y:`${TERM[d]} is ${d>0?'+':''}${d} against par, worth ${v} point${v===1?'':'s'}.`}}
 const o=new Set([TERM[d]]);while(o.size<4)o.add(pick(Object.values(TERM)));
 return{pic,q:'What is this score called?',o:mix([...o]),a:TERM[d],y:`${s} strokes on a par ${p} is ${d===0?'level with par':Math.abs(d)+(d>0?' over':' under')+' par'}.`}}},
tennis:{n:'Tennis score',f(){
 if(Math.random()<.3){const n=1+rnd(11),x=Math.min(6,rnd(n+1)),y2=n-x;if(y2<=6&&!(Math.max(x,y2)>=7)){const a=Math.floor((n+1)/2)%2?'Player B':'Player A';return{pic:`<div class="say"><span>Tiebreak, A served the first point</span><strong>${x}–${y2}</strong><span>A – B</span></div>`,q:'Who serves the next point?',o:['Player A','Player B'],a,y:'One serve for A, then two for B, two for A, and so on. '+n+(n===1?' point has':' points have')+' been played.'}}}
 let a,b,q;do{a=b=0;q=[];const n=2+rnd(7);for(let i=0;i<n;i++){const w=rnd(2);q.push(w);w?b++:a++;if((a>=4||b>=4)&&Math.abs(a-b)>=2)break}}while((a>=4||b>=4)&&Math.abs(a-b)>=2);
 const L=['Love','15','30','40'],call=(a,b)=>a>=3&&b>=3?(a===b?'Deuce':'Advantage '+(a>b?'A':'B')):a===b?L[a]+' all':L[a]+'–'+(b?L[b]:'love');
 const c=call(a,b),o=new Set([c]);while(o.size<4){const x=rnd(4),y=rnd(4);if(x+y)o.add(call(x,y));if(Math.random()<.2)o.add(pick(['Advantage A','Advantage B','Deuce']))}
 return{pic:`<div class="say"><span>Player A serves. Points won, in order</span><div class="pts">${q.map(w=>`<i class="${w?'':'a'}">${w?'B':'A'}</i>`).join('')}</div></div>`,q:'What score does the umpire call?',o:mix([...o]),a:c,y:`A has won ${a} and B has won ${b}. The server's score is called first.`}}},
calls:{n:'Umpire calls',f(){const c=pick(CALLS.filter(c=>c!==lastCall));lastCall=c;return{pic:`<div style="position:relative;width:100%;height:100%;min-height:240px"><style>.pic div>svg{position:absolute;inset:0;height:100%;max-height:none}</style>${art(c[0],'0 0 400 340')}</div>`,q:c[1],o:mix([c[2],c[3],c[4]]),a:c[2],y:c[5]}}}};
let lastCall=null,pg='target',streak=0,cur;
function prac(){
 $('pTabs').innerHTML=Object.entries(GAMES).map(([k,g])=>`<button data-g="${k}" aria-pressed="${k===pg}">${g.n}</button>`).join('');
 cur=GAMES[pg].f();$('pPic').innerHTML=cur.pic;$('pPic').style.background=pg==='target'?'#6db35a':pg==='head'?(cur.q[0]==='L'?'#55a34a':'#cdb792'):'';
 $('pAsk').innerHTML=`<span class="mute sm">Streak ${streak}${S.best.streak?', best '+S.best.streak:''}</span><h3>${cur.q}</h3><div class="opts">${cur.o.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div><div class="why" aria-live="polite"></div>`;
}
$('pTabs').onclick=e=>{const b=e.target.closest('[data-g]');if(b){pg=b.dataset.g;prac()}};
$('pAsk').onclick=e=>{const b=e.target.closest('[data-o]');if(e.target.id==='pNext')return prac();if(!b||b.disabled)return;
 const ok=b.dataset.o===cur.a;streak=ok?streak+1:0;if(streak>(S.best.streak||0)){S.best.streak=streak;save()}
 for(const x of $('pAsk').querySelectorAll('[data-o]')){x.disabled=true;if(x.dataset.o===cur.a)x.className='y';else if(x===b)x.className='n'}
 if(cur.pic2)$('pPic').innerHTML=cur.pic2;
 $('pAsk').querySelector('.why').innerHTML=`<p><b>${ok?'Correct.':'Not this time.'}</b> ${cur.y}</p><button class="pri" id="pNext">Next one</button>`;$('pNext').focus({preventScroll:true})};

/* ---------- match scorer ---------- */
const MT={tennis:'Tennis',archery:'Archery set match',petanque:'Petanque',bowls:'Lawn bowls',golf:'Golf card'};let mt=S.match.tab||'tennis';
const M=()=>S.match[mt]=S.match[mt]||{n:['Player A','Player B'],log:[],holes:Array.from({length:9},()=>({p:4,s:''})),to:mt==='petanque'?13:21};
function tn(log){let p=[0,0],g=[0,0],sets=[],won=[0,0],tb=false,srv=0,tbs=0,msg='',over=false;
 for(const w of log){if(over)break;p[w]++;msg='';
  if(tb){const n=p[0]+p[1];if(p[w]>=7&&p[w]-p[1-w]>=2){g[w]++;sets.push([...g]);won[w]++;g=[0,0];p=[0,0];tb=false;srv=1-tbs;msg='Set. Change ends.'}else{srv=Math.floor((n+1)/2)%2?1-tbs:tbs;if(n%6===0)msg='Change ends'}}
  else if(p[w]>=4&&p[w]-p[1-w]>=2){g[w]++;p=[0,0];srv=1-srv;const t=g[0]+g[1];if(t%2)msg='Change ends';if(g[w]>=6&&g[w]-g[1-w]>=2){sets.push([...g]);won[w]++;msg=t%2?'Set. Change ends.':'Set. Stay, then change ends after the next game.';g=[0,0]}else if(g[0]===6&&g[1]===6){tb=true;tbs=srv;msg='Tiebreak: first to 7, by 2 clear'}}
  if(won[w]===2){over=true;msg='Game, set and match'}}
 const L=['0','15','30','40'],d=i=>tb?p[i]:p[0]>=3&&p[1]>=3?(p[i]>p[1-i]?'AD':'40'):L[p[i]];
 if(!msg&&!tb&&p[0]>=3&&p[0]===p[1])msg='Deuce';return{d:[d(0),d(1)],g,sets,won,srv,msg,over}}
function scorer(){
 $('sTabs').innerHTML=Object.entries(MT).map(([k,v])=>`<button data-m="${k}" aria-pressed="${k===mt}">${v}</button>`).join('');
 const m=M(),nm=i=>`<input id="n${mt}${i}" data-n="${i}" value="${esc(m.n[i])}" maxlength="24" aria-label="Name ${i+1}">`;
 const tools=`<div class="row" style="margin-top:16px"><button data-a="undo" ${m.log.length?'':'disabled'}>Undo</button><button data-a="new">New match</button></div>`;
 const bd=(a,b,s,msg,btn)=>`<div class="board">${[a,b].map((v,i)=>`<div class="side">${nm(i)}<strong>${v}</strong><div class="sub">${s[i]}</div>${btn?`<button class="big" data-w="${i}">${btn}</button>`:''}</div>`).join('')}<div class="msg" role="status">${msg}</div></div>`;
 let h='';
 if(mt==='tennis'){const t=tn(m.log),sub=i=>`Games ${t.g[i]}, sets ${t.won[i]}${!t.over&&t.srv===i?', serving':''}`;h=bd(...t.d,[sub(0),sub(1)],t.over?`${esc(m.n[t.won[0]===2?0:1])} wins. ${t.sets.map(x=>x.join('–')).join(', ')}`:t.msg,t.over?'':'Point')+tools+(t.sets.length&&!t.over?`<p class="ends">Sets so far: ${t.sets.map(x=>x.join('–')).join(', ')}</p>`:'')+'<p class="mute sm ends">Best of 3 sets with a tiebreak at 6–6. Player on the left serves first.</p>'}
 if(mt==='archery'){let a=0,b=0;const r=m.log.filter(x=>!x.so).map(([x,y])=>{const q=x>y?[2,0]:x<y?[0,2]:[1,1];a+=q[0];b+=q[1];return[x,y,q.join('–'),a+'–'+b]}),so=m.log.find(x=>x.so),tie=a===5&&b===5;if(so)so.so===1?a++:b++;const over=a>=6||b>=6,opt=Array.from({length:31},(_,i)=>`<option>${30-i}</option>`).join('');
  h=bd(a,b,['',''],over?`${esc(m.n[a>b?0:1])} wins ${Math.max(a,b)}–${Math.min(a,b)}`:tie?'5–5. Shoot-off: one arrow each, closest to the centre breaks a tie.':`Set ${m.log.length+1}, 3 arrows each`,tie&&!so?'Won shoot-off':'')+(over||tie?'':`<div class="add"><label>Set total, left<select id="aL">${opt}</select></label><label>Set total, right<select id="aR">${opt}</select></label><button class="pri" data-a="set">Add set</button></div>`)+tools+(r.length?'<div class="ends">'+table([['Set','Totals','Set points','Match'],...r.map((x,i)=>[i+1,x[0]+' : '+x[1],x[2],x[3]])])+'</div>':'')}
 if(mt==='petanque'||mt==='bowls'){const t=[0,0],u=mt==='bowls'?'shots':'points';const r=m.log.map(([w,k],i)=>{t[w]+=k;return[i+1,k?esc(m.n[w])+' +'+k:'Tied, 0–0',t.join('–')]}),over=Math.max(...t)>=m.to;
  h=bd(...t,['',''],over?`${esc(m.n[t[0]>t[1]?0:1])} wins`:`End ${m.log.length+1}. First to ${m.to} ${u}`,'')+(over?'':`<div class="add"><label>${mt==='bowls'?'Shots':'Points'} this end<select id="eK">${[1,2,3,4,5,6,7,8].slice(0,mt==='bowls'?8:6).map(k=>`<option>${k}</option>`).join('')}</select></label><button class="pri" data-e="0">To ${esc(m.n[0])}</button><button class="pri" data-e="1">To ${esc(m.n[1])}</button><button data-e="t">No score</button></div>`)+tools+(r.length?'<div class="ends">'+table([['End','Scored','Total'],...r])+'</div>':'')}
 if(mt==='golf'){h=`<div class="row"><button data-a="h9" aria-pressed="${m.holes.length===9}">9 holes</button><button data-a="h18">18 holes</button><button data-a="new">Clear card</button></div><div class="gc ends"><table><thead><tr><th>Hole</th><th>Par</th><th>Strokes</th><th>Result</th><th>Pts</th></tr></thead><tbody>${m.holes.map((o,i)=>`<tr><td>${i+1}</td><td><select id="gp${i}" data-gp="${i}" aria-label="Par for hole ${i+1}">${[3,4,5].map(p=>`<option ${p===o.p?'selected':''}>${p}</option>`).join('')}</select></td><td><input id="gs${i}" data-gs="${i}" type="number" inputmode="numeric" min="1" max="20" value="${o.s}" aria-label="Strokes on hole ${i+1}"></td><td id="gr${i}"></td><td id="gt${i}"></td></tr>`).join('')}</tbody></table></div><p id="gSum" class="ends" style="font-size:20px;font-weight:700" role="status"></p><p class="mute sm">Points are Stableford, without handicap.</p>`}
 $('sBox').innerHTML=h;if(mt==='golf')golfSum();save();
}
function golfSum(){let s=0,p=0,t=0,n=0;M().holes.forEach((o,i)=>{const d=o.s-o.p,ok=o.s>0;$('gr'+i).textContent=ok?(o.s===1?'Hole-in-one':d<=-4?'Condor':d>3?'+'+d:TERM[d]):'';const q=Math.max(0,2-d);$('gt'+i).textContent=ok?q:'';if(ok){s+=o.s;p+=o.p;t+=q;n++}});const d=s-p;$('gSum').textContent=n?`${s} strokes after ${n} hole${n>1?'s':''}, ${d?(d>0?'+':'−')+Math.abs(d):'level'} against par, ${t} Stableford points`:'Enter your strokes, penalties included.'}
$('sTabs').onclick=e=>{const b=e.target.closest('[data-m]');if(b){mt=S.match.tab=b.dataset.m;scorer()}};
$('sBox').onclick=e=>{const b=e.target.closest('button');if(!b)return;const m=M(),d=b.dataset;
 if(d.w)m.log.push(mt==='archery'?{so:+d.w+1}:+d.w);else if(d.a==='undo')m.log.pop();else if(d.a==='new'){m.log=[];m.holes=m.holes.map(o=>({p:o.p,s:''}))}
 else if(d.a==='set')m.log.push([+$('aL').value,+$('aR').value]);else if(d.e)m.log.push(d.e==='t'?[0,0]:[+d.e,+$('eK').value]);
 else if(d.a==='h9')m.holes=m.holes.slice(0,9);else if(d.a==='h18')while(m.holes.length<18)m.holes.push({p:4,s:''});scorer()};
$('sBox').oninput=e=>{const d=e.target.dataset,m=M();if(d.n)m.n[d.n]=e.target.value;if(d.gp)m.holes[d.gp].p=+e.target.value;if(d.gs)m.holes[d.gs].s=Math.max(0,Math.min(20,Math.floor(+e.target.value)))||'';if(d.gp||d.gs)golfSum();save()};
$('sBox').onchange=e=>{if(e.target.dataset.n)scorer()};

/* ---------- quiz ---------- */
let Q={};const setN=k=>k==='mixed'?'All sports, 10 questions':k==='test'?'Test practice, 20 questions':sp(k).name;
$('qSet').innerHTML=['mixed','test',...SPORTS.map(s=>s.id)].map(k=>`<option value="${k}">${setN(k)}</option>`).join('');
function startQuiz(k){$('qSet').value=k;const all=Object.entries(QUIZ).flatMap(([s,a])=>a.map(q=>[s,...q]));Q={k,i:0,ok:0,miss:[],l:mix(QUIZ[k]?all.filter(q=>q[0]===k):all).slice(0,k==='mixed'?10:k==='test'?20:99)};drawQ()}
function drawQ(){
 const b=S.best[Q.k];$('qBest').textContent=b!=null?`Best: ${b}%`:'';
 if(Q.i>=Q.l.length){const pc=Math.round(Q.ok/Q.l.length*100);if(!(b>=pc)){S.best[Q.k]=pc;save()}$('qBest').textContent=`Best: ${S.best[Q.k]}%`;
  $('qBox').innerHTML=`<div class="bigs">${Q.ok} / ${Q.l.length}</div><p style="font-size:18px;margin-top:10px">${pc>=80?'Strong result. Try explaining the answers to a classmate.':pc>=50?'Good base. Go over the ones below and try again.':'Read the lessons for the ones below, then try again.'}</p>${Q.miss.length?`<ul>${Q.miss.map(m=>`<li style="margin-bottom:8px"><b>${m[1]}</b><br>${m[2]}</li>`).join('')}</ul>`:''}<button class="pri" data-r="1">Try again</button>`;return}
 const q=Q.l[Q.i];$('qBox').innerHTML=`<div class="row" style="justify-content:space-between"><span class="mute sm">${sp(q[0]).name}</span><span class="mute sm">${Q.i+1} of ${Q.l.length}</span></div><div class="track"><i style="width:${Q.i/Q.l.length*100}%"></i></div><h3 style="margin-top:20px">${q[1]}</h3><div class="opts">${mix([2,3,4,5]).map(i=>`<button data-i="${i}">${q[i]}</button>`).join('')}</div><div class="why" aria-live="polite"></div>`}
$('qSet').onchange=e=>startQuiz(e.target.value);
$('qBox').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.r)return startQuiz(Q.k);if(b.dataset.nx){Q.i++;return drawQ()}
 const q=Q.l[Q.i],ok=b.dataset.i==='2';ok?Q.ok++:Q.miss.push(q);for(const x of $('qBox').querySelectorAll('[data-i]')){x.disabled=true;if(x.dataset.i==='2')x.className='y';else if(x===b)x.className='n'}
 $('qBox').querySelector('.why').innerHTML=`<p><b>${ok?'Correct.':'Not quite.'}</b> ${q[6]}</p><button class="pri" data-nx="1">${Q.i+1<Q.l.length?'Next question':'See result'}</button>`;$('qBox').querySelector('[data-nx]').focus({preventScroll:true})};

/* ---------- flashcards ---------- */
let C={l:[],i:0,b:false};const allC=Object.entries(CARDS).flatMap(([s,a])=>a.map(c=>[...c,s]));
$('cSet').innerHTML='<option value="">All sports</option>'+SPORTS.map(s=>`<option value="${s.id}">${s.name}</option>`).join('');
const deckC=sh=>{const v=$('cSet').value;C={l:allC.filter(c=>!v||c[2]===v),i:0,b:false};if(sh)C.l=mix(C.l);drawC();terms()};
const drawC=()=>{const c=C.l[C.i];$('card').className='fl'+(C.b?' bk':'');$('card').innerHTML=`<span><b>${C.b?c[1]:c[0]}</b><small>${C.b?c[0]:sp(c[2]).name+'. Tap to see the meaning'}</small></span>`;$('cPos').textContent=`${C.i+1} of ${C.l.length}`};
const terms=()=>{const f=$('cFind').value.trim().toLowerCase(),v=$('cSet').value,l=allC.filter(c=>(!v||c[2]===v)&&(c[0]+' '+c[1]).toLowerCase().includes(f)).sort((a,b)=>a[0].localeCompare(b[0]));$('terms').innerHTML=l.length?l.map(c=>`<div><dt>${c[0]}</dt><dd>${c[1]} <span class="mute sm">${sp(c[2]).name}</span></dd></div>`).join(''):'<div>No term matches. Try a shorter word.</div>'};
const stepC=k=>{C.i=(C.i+k+C.l.length)%C.l.length;C.b=false;drawC()};
$('card').onclick=()=>{C.b=!C.b;drawC()};$('cPrev').onclick=()=>stepC(-1);$('cNext').onclick=()=>stepC(1);$('cShuf').onclick=()=>deckC(1);$('cSet').onchange=()=>deckC();$('cFind').oninput=terms;
$('card').onkeydown=e=>{if(e.key==='ArrowLeft')stepC(-1);if(e.key==='ArrowRight')stepC(1)};

/* ---------- skills and reflections ---------- */
const LV=['Not yet','With help','On my own','Can teach it'],RF=[['str','My strengths','What went well, with one piece of evidence'],['cue','Coaching cues','What I would say to a learner'],['mis','Common mistakes','What goes wrong, and how I would fix it'],['tac','Strategies to succeed','What wins points or saves strokes']];let ks='bowls';
function skills(){
 $('kTabs').innerHTML=five.map(s=>`<button data-k="${s.id}" aria-pressed="${s.id===ks}">${s.name}</button>`).join('');const s=sp(ks);
 $('kSkills').innerHTML=`<h3 style="margin-bottom:12px">Practical skills</h3>`+s.skills.map((x,i)=>`<div class="skr"><b>${x}</b><div class="lv" role="group" aria-label="${x}">${LV.map((l,j)=>`<button data-l="${i},${j}" aria-pressed="${S.skill[ks+i]===j}">${l}</button>`).join('')}</div></div>`).join('');
 $('kRef').innerHTML=`<h3 style="margin-bottom:12px">My reflection: ${s.name.toLowerCase()}</h3>`+RF.map(([k,l,h])=>`<label>${l}<span>${h}</span><textarea id="r-${ks}-${k}">${esc(S.ref[ks+k]||'')}</textarea></label>`).join('')}
$('kTabs').onclick=e=>{const b=e.target.closest('[data-k]');if(b){ks=b.dataset.k;skills()}};
$('kSkills').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const[i,j]=b.dataset.l.split(',').map(Number);S.skill[ks+i]===j?delete S.skill[ks+i]:S.skill[ks+i]=j;save();for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b&&S.skill[ks+i]===j)};
$('kRef').oninput=e=>{const[,s,k]=e.target.id.split('-');S.ref[s+k]=e.target.value;save()};
$('kCopy').onclick=async()=>{const t='SED522 skills and reflections\n\n'+five.map(s=>s.name.toUpperCase()+'\n'+s.skills.map((x,i)=>`- ${x}: ${LV[S.skill[s.id+i]]||'not rated'}`).join('\n')+'\n'+RF.map(([k,l])=>`${l}: ${S.ref[s.id+k]||'-'}`).join('\n')).join('\n\n');
 try{await navigator.clipboard.writeText(t);$('kMsg').textContent='Copied. Paste it into a document or message.'}catch{$('kOut').hidden=false;$('kOut').value=t;$('kOut').select();$('kMsg').textContent='Select the text below and copy it.'}};

/* ---------- routing ---------- */
function route(){
 let h=location.hash.slice(1);const s=sp(h);if(!s&&!$('v-'+h))h='home';if(h==='sport')h='home';
 for(const v of document.querySelectorAll('.view'))v.classList.toggle('on',v.id==='v-'+(s?'sport':h));
 for(const a of $('nav').children){const on=a.hash==='#'+(s?'home':h);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on)a.parentNode.scrollLeft=a.offsetLeft-a.parentNode.offsetLeft-40}
 if(s)lesson(h);if(h==='home')home();if(h==='practice')prac();if(h==='score')scorer();if(h==='skills')skills();if(h==='quiz')Q.l?drawQ():startQuiz('mixed');if(h==='cards'&&!C.l.length)deckC();
 scrollTo(0,0);
}
addEventListener('hashchange',route);route();
}
