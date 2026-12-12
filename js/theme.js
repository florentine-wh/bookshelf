/* shelf themes. "Moody library": dark wall, flat planks, ink-outlined spines whose font shows the main
   romance sub-genre and whose top/bottom ornaments show the second one, silver letter plates. Loaded last. */
const THEMES={moody:'Moody library',classic:'Classic'};
const lookNow=()=>state.theme||(window.SHELF&&SHELF.cabinet?'moody':'classic');
/* Classic is drawn with the Moody library's flat, illustrated shelves in a lighter version (Florentine's version for now) */
const themeNow=()=>{const t=lookNow();return t==='classic'&&!window._noRich&&window.SHELF&&SHELF.cabinet?'moody':t};
/* ---- sub-genres ---- */
const SUBG={fan:'Romantasy',dark:'Dark / mafia',cosy:'Small-town',com:'Rom-com',sport:'Sports',hist:'Historical',west:'Western',cls:'Other'};
const GKW={
 fan:/\b(fae|faerie|fantasy|romantasy|dragons?|witch(es|y)?|vampires?|shifters?|wolf shifter|magic(al)?|kingdom|throne|court of|demons?|gods?|goddess|sorcer\w*|mage|realm|monsters?|orcs?|paranormal|cursed?|elves|siren|mermaids?|immortals?|lycans?|alien|reverse harem)\b/g,
 dark:/\b(dark|mafia|bratva|cartel|mob|capo|villains?|captive|kidnap\w*|obsess\w*|stalker|ruthless|savage|psycho|killer|deadly|cruel|wicked|bully|bullies|taboo|possessive|motorcycle club|mc romance|arranged marriage|morally grey|why choose)\b/g,
 cosy:/\b(small[- ]town|hometown|cozy|cosy|christmas|holiday|inn|bakery|caf[eé]|bookshop|bookstore|village|second chance|single (dad|mom|mum)|found[- ]family|snowed[- ]in)\b/g,
 com:/\b(rom[- ]?com|romantic comedy|fake (dating|relationship|marriage|engagement|fianc[eé]e?)|billionaire|ceo|boss|office|workplace|marriage of convenience|contemporary|roommates?|best friend'?s|grumpy|sunshine|nanny|vegas)\b/g,
 sport:/\b(hockey|football|soccer|baseball|basketball|rugby|quarterback|puck|goalie|sports?|athlete|f1|formula 1|racing|boxing|fighter|mma|figure skat\w*)\b/g,
 hist:/\b(regency|victorian|historical|highlanders?|earl|marquess|viscount|governess|duchess|scottish|18\d\d)\b/g,
 west:/\b(cowboys?|ranch(er|ers)?|rodeo|western|wyoming|montana|texas|bull rider|sheriff|wild west)\b/g};
const VB={'Romance':'com','Hockey & sports':'sport','Small town & cosy':'cosy','Fantasy & paranormal':'fan','Dark & mafia':'dark','Billionaires & bosses':'com','Cowboys & ranch':'west','Other':'cls'};
const gMemo=new Map();
function subgenres(b){if(b.gm&&b.g1)return [b.g1,b.g2||null];const key=b.id+'|'+b.v+'|'+(b.f||b.t)+'|'+(b.s||'');if(gMemo.has(key))return gMemo.get(key);
 const txt=((b.f||b.t)+' '+(b.s||'')).toLowerCase();const sc={};for(const k in GKW){const m=txt.match(GKW[k]);if(m)sc[k]=m.length}
 const v=VB[b.v];if(v&&v!=='cls')sc[v]=(sc[v]||0)+2.5;const r=Object.entries(sc).sort((a,c)=>c[1]-a[1]);
 const res=[r[0]?r[0][0]:'cls',r[1]?r[1][0]:null];gMemo.set(key,res);return res}
/* ---- ornaments, drawn in a 26 x 26 box with the spine edge at the top; wide lines get clipped to the spine ---- */
const ostar=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,R=i%2?r*.45:r;d+=(i?'L':'M')+(x+R*Math.cos(a)).toFixed(1)+' '+(y+R*Math.sin(a)).toFixed(1)}return`<path d="${d}z" fill="currentColor"/>`};
const ORN={
 fan:`<path d="M-40 4H66M-40 7H66" stroke="currentColor" stroke-width=".8"/><path d="M16 12a5 5 0 1 1 -4 -6a4 4 0 1 0 4 6z" fill="currentColor"/>${ostar(6.5,20,1.6)}${ostar(20,8,1.3)}`,
 dark:(()=>{let t='';for(let x=-40;x<66;x+=5)t+=`<path d="M${x} 14l1.5-3l1.5 3" fill="currentColor"/>`;return`<path d="M-40 4H66" stroke="currentColor" stroke-width="1.6"/><path d="M-40 14H66" stroke="currentColor" stroke-width=".8"/>${t}<path d="M13 16v9M10 19h6" stroke="currentColor" stroke-width="1"/>`})(),
 cosy:`<path d="M-40 4H66M-40 6.5H66" stroke="currentColor" stroke-width=".7"/><path d="M13 21c-6-4-6-9-2.5-9c1.4 0 2.5 1.2 2.5 2c0-.8 1.1-2 2.5-2c3.5 0 3.5 5-2.5 9z" fill="currentColor"/>`,
 com:(()=>{let d='';for(let x=-38;x<66;x+=4.5)d+=`<circle cx="${x}" cy="13" r="1.1"/>`;return`<path d="M-40 5H66" stroke="currentColor" stroke-width=".8"/><g fill="currentColor">${d}</g>`})(),
 sport:`<rect x="-40" y="5" width="106" height="4" fill="currentColor"/><rect x="-40" y="12" width="106" height="2" fill="currentColor"/>`,
 hist:`<path d="M-40 4H66M-40 6.5H66" stroke="currentColor" stroke-width=".7"/><path d="M13 9l3 5l-3 5l-3-5z" fill="none" stroke="currentColor" stroke-width=".8"/><path d="M6 14c2-3 4-3 4 0M20 14c-2-3-4-3-4 0" stroke="currentColor" fill="none" stroke-width=".7"/>`,
 west:(()=>{let d='M-40 5';for(let x=-40;x<66;x+=3)d+='q1.5-2.4 3 0';return`<path d="${d}" stroke="currentColor" fill="none" stroke-width="1"/><path d="${d.replace('M-40 5','M-40 7.5')}" stroke="currentColor" fill="none" stroke-width=".6" opacity=".7"/>${ostar(13,17,4.5)}`})(),
 cls:`<path d="M-40 4H66M-40 7H66M-40 22H66" stroke="currentColor" stroke-width=".8"/>`};
const oTop=g=>`<svg viewBox="0 0 26 26" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${ORN[g]}</svg>`;
const oBot=g=>`<svg viewBox="0 0 26 26" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g transform="translate(0 26) scale(1 -1)">${ORN[g]}</g></svg>`;
const oL=g=>`<svg viewBox="0 0 26 26" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><g transform="translate(0 26) rotate(-90)">${ORN[g]}</g></svg>`;
const oR=g=>`<svg viewBox="0 0 26 26" preserveAspectRatio="xMaxYMid meet" aria-hidden="true"><g transform="translate(26 26) scale(-1 1) rotate(-90)">${ORN[g]}</g></svg>`;
/* ---- colours: deep cloth colours, with mixed metal, black or white lettering ---- */
const MPAL=['#d9cfbb','#1a1716','#c8b79a','#5a1f22','#6b2a24','#23382e','#2c4236','#1f2c40','#2a3550','#3c2440','#4a2c3a','#5c4a22','#6e5a2a','#24393b','#2e2622','#3b3a36','#4c1c2c','#33452c','#7a5c34'];
const MINK=['#c9a55e','#b8bcc2','#c27b55','#f0e8d8','#c9a55e','#b8bcc2','#f0e8d8'];
const rl=hx=>{const n=parseInt(hx.slice(1),16);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(n>>16)+.7152*f((n>>8)&255)+.0722*f(n&255)};
const cr=(a,b)=>{const x=rl(a),y=rl(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function mcol(b){const h=hash('m'+b.id+b.t);const c=MPAL[h%MPAL.length];const pref=MINK[(h>>>7)%MINK.length];
 const order=[pref,...['#f0e8d8','#c9a55e','#b8bcc2','#c27b55','#141110'].filter(x=>x!==pref)];let ink=order.find(x=>cr(x,c)>=3.8)||order.sort((x,y)=>cr(y,c)-cr(x,c))[0];return [c,ink,h]}
const GFS={fan:12,dark:11,cosy:13,com:12,sport:14,hist:16,west:12,cls:13};
const GCW={fan:.8,dark:.86,cosy:.5,com:.58,sport:.5,hist:.46,west:.74,cls:.5};
/* ---- moody spines ---- */
{const s0=spine,f0=flat;
 spine=function(b){if(themeNow()!=='moody')return s0(b);const [col,ink,h]=mcol(b);const [g1,g2]=subgenres(b);const T=b.t,len=T.length;const ht=142+(h>>>9)%24;
  const cw=GCW[g1],avail=ht-62;let cols=1,fs=Math.min(GFS[g1],avail/(len*cw));
  if(fs<10.5){cols=2;fs=Math.min(GFS[g1],2*avail/(len*cw)*.92)}if(fs<10){cols=3;fs=Math.max(10,Math.min(GFS[g1],3*avail/(len*cw)*.88))}
  fs=Math.round(fs*10)/10;const w=Math.max(22,Math.round(cols*fs*1.22+9))+(h>>>5)%3;
  const cls='bk m g-'+g1+(isUnread(b)?' unread':'')+(b.st==='reading'?' reading':((h>>>15)%41===0?' lean':''))+(b.src==='buy'?' bought':'')+(isPaper(b)?' paper':'')+(b.st==='want'?' want':'')+(b.fm==='audio'?' audio':'');
  const o=g2||g1;
  return `<div class="cell"><button class="${cls}" data-id="${esc(b.id)}"${b.st==='want'?` data-w="${b.wf==='ku'?'Kindle+':'To buy'}"`:''} style="width:${w}px;height:${ht}px;background-color:${col};color:${ink}" title="${esc(T+' · '+(b.a2||b.a))}">${b.fm==='audio'?'<i class="hp" aria-hidden="true"></i>':''}<i class="ot">${oTop(o)}</i><span class="tt" style="font-size:${fs}px">${esc(T)}</span><i class="ob">${oBot(o)}</i><i class="ini">${esc(ini(b.a))}</i></button></div>`};
 flat=function(b){if(themeNow()!=='moody')return f0(b);const [col,ink,h]=mcol(b);const [g1,g2]=subgenres(b);const o=g2||g1;const L=Math.min(270,Math.max(128,b.t.length*11*GCW[g1]*1.2+70))+(h>>>9)%10,T=20+(h>>>4)%7;
  return `<button class="bk flat m g-${g1}${isUnread(b)?' unread':''}${b.src==='buy'?' bought':''}${b.fm==='audio'?' audio':''}" data-id="${esc(b.id)}" style="width:${L}px;height:${T}px;margin-left:${(h>>>3)%9}px;background-color:${col};color:${ink}" title="${esc(b.t+' · '+(b.a2||b.a))}"><i class="ol">${oL(o)}</i><span class="tt">${esc(b.t)}</span><i class="or">${oR(o)}</i></button>`}}
/* ---- letter plates on the shelf edge instead of bookends ---- */
{const be0=bookend;bookend=function(g){if(themeNow()!=='moody')return be0(g);return `<span class="tag bend mplate" data-l="${esc(g)}"></span>`}}
const plateSVG=L=>`<svg viewBox="0 0 24 11" aria-hidden="true"><rect x=".6" y=".6" width="22.8" height="9.8" rx="1.6" fill="#8f9399" stroke="#0c0907" stroke-width="1"/><rect x="4" y="2" width="16" height="7" fill="#ece3cf" stroke="#0c0907" stroke-width=".7"/><circle cx="2.3" cy="5.5" r=".8" fill="#3a3c40"/><circle cx="21.7" cy="5.5" r=".8" fill="#3a3c40"/><text x="12" y="7.9" text-anchor="middle" font-family="Georgia,serif" font-size="6" fill="#141110">${L}</text></svg>`;
/* ---- applying the theme ---- */
function applyTheme(){const t=themeNow();document.documentElement.classList.toggle('t-moody',t==='moody');
 if(t==='moody'&&!document.getElementById('moodyfonts')){const l=document.createElement('link');l.id='moodyfonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cinzel:wght@500&family=Bodoni+Moda:wght@700&family=Lora:ital@1&family=Poppins:wght@300&family=Anton&family=Pinyon+Script&family=Bitter:wght@700&family=Crimson+Text&display=swap';document.head.appendChild(l)}}
{const r0=render;render=function(){applyTheme();r0();if(themeNow()!=='moody')return;
  document.querySelectorAll('#shelves .mplate').forEach(t=>{let n=t.nextElementSibling;while(n&&!(n.classList.contains('cell')&&n.querySelector('.bk')))n=n.nextElementSibling;if(n)n.insertAdjacentHTML('beforeend',`<b class="plate" aria-label="Letter ${esc(t.dataset.l)}">${plateSVG(esc(t.dataset.l))}</b>`);t.remove()})}}
/* ---- choosing the look, in the footer ---- */
{const sp=$('.seasonpick');if(sp)sp.insertAdjacentHTML('afterbegin',`<label for="shelflook">Shelf look</label> <select id="shelflook">${Object.entries(THEMES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select> `);
 const sel=$('#shelflook');if(sel){sel.value=themeNow();sel.addEventListener('change',()=>{state.theme=sel.value;persist();render()})}}
/* ---- sub-genre in the book card: automatic, but yours to change ---- */
{const d0=detail;detail=function(b,c){d0(b,c);const p=$('#panel');if(!b||!p||themeNow()!=='moody')return;const m=p.querySelector('dl.meta');if(!m)return;const [g1,g2]=subgenres(b);
  const opts=(v,none)=>(none?`<option value="">None</option>`:'')+Object.entries(SUBG).map(([k,n])=>`<option value="${k}"${k===v?' selected':''}>${n}</option>`).join('');
  m.insertAdjacentHTML('afterend',`<div class="two subg"><label>Sub-genre<select id="d-g1">${opts(g1)}</select></label><label>Also<select id="d-g2">${opts(g2||'',1)}</select></label></div><p class="fmsg subgmsg">${b.gm?'You chose these.':'Picked automatically from the vibe and title. Change them if they are wrong.'}</p>`)};
 document.addEventListener('change',e=>{if(e.target.id!=='d-g1'&&e.target.id!=='d-g2')return;const b=find($('#panel').dataset.id);if(!b)return;const [g1,g2]=subgenres(b);
  b.g1=$('#d-g1').value||g1;b.g2=$('#d-g2').value||'';if(b.g2===b.g1)b.g2='';if(!b.g2)delete b.g2;b.gm=1;persist();render();const msg=$('#panel .subgmsg');if(msg)msg.textContent='Saved. You chose these.'})}
/* ---- make sure every title fits its spine with the real fonts: shrink any that still spill over ---- */
function fitTitles(){if(themeNow()!=='moody')return;const over=t=>t.scrollHeight>t.clientHeight+1||t.scrollWidth>t.clientWidth+1;
 const L=[...document.querySelectorAll('#shelves .bk.m .tt')].filter(over);
 L.forEach(t=>{let fs=parseFloat(getComputedStyle(t).fontSize)||12,n=0;while(over(t)&&fs>7.5&&n++<14){fs-=.5;t.style.fontSize=fs+'px'}if(over(t))t.style.overflowWrap='anywhere'})}
{const r1=render;render=function(){r1();fitTitles()}}
try{document.fonts.ready.then(()=>setTimeout(fitTitles,50));document.fonts.addEventListener('loadingdone',()=>setTimeout(fitTitles,50))}catch(e){}
{const v=$('.appver');if(v)v.textContent='Version 15'}
render();
