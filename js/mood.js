/* Version 33: "What are you in the mood for?" Pick a mood and the dragon pulls three books from the To read pile, or
   let it surprise you. Moods come from the genre and the words in the long book titles ("spicy small town cowboy
   romance"), so nothing has to be tagged. Loaded after series.js in florentine.html and leonore.html. */
const MOODS=[['cosy','Cosy',/cosy|cozy|small.?town|village|cottage|bakery|flower|pumpkin|harbou?r|christmas|holiday/],
 ['fun','Light and funny',/hilarious|funny|laugh|witty|rom-?com|short story|charming|playful/],
 ['magic','Magic',/fantasy|paranormal|magic|dragon|witch|fae\b|throne|vampire|academia/],
 ['dark','Dark',/dark|mafia|villain|twisted|obsess|prey|stalker|black flame/],
 ['spicy','Spicy',/spicy|sizzling|steamy|\bhot\b|seductive|erotic/],
 ['foe','Enemies to lovers',/enem(y|ies)|rivals|hate/],
 ['cry','Break my heart',/heartbreak|emotional|devastat|tearjerk|heart-?wrench|\bgrief|unfinished/],
 ['west','Cowboys',/cowboy|ranch|rodeo/],
 ['thrill','Suspense',/thriller|crime|suspense|mystery|murder|gripping|network/],
 ['serie','Carry on a series',null],['any','Surprise me',null]];
let mdMood='',mdSeen=new Set();
const mdText=b=>[b.f||b.t,b.v,b.s,b.nt].filter(Boolean).join(' ').toLowerCase();
/* the book before this one in its series: read, still unread on the shelf, or not known */
function mdBefore(b){const n=parseFloat(b.n);if(!b.s||!(n>1))return null;const k=srKey(b);return state.books.find(x=>x!==b&&x.s&&srKey(x)===k&&parseFloat(x.n)===n-1)||null}
function mdPool(){return state.books.filter(isUnread).filter(b=>{const p=mdBefore(b);return !p||p.st==='read'})}
const mdFits=(b,m)=>m==='any'?true:m==='serie'?(()=>{const p=mdBefore(b);return !!p&&p.st==='read'})():MOODS.find(x=>x[0]===m)[2].test(mdText(b));
function mdWhy(b,m){const p=mdBefore(b);if(p&&p.st==='read')return `You\u2019ve read \u201c${p.t}\u201d, this one comes next`;if(b.s&&parseFloat(b.n)===1)return `The start of ${/^the /i.test(b.s)?b.s:'the '+b.s}${/series|trilogy|duet/i.test(b.s)?'':' series'}`;
 const t=mdText(b),also=MOODS.filter(x=>x[2]&&x[0]!==m&&x[2].test(t)).map(x=>x[1].toLowerCase());return also.length?'Also: '+also.slice(0,2).join(', '):b.v}
function mdSheet(m){const P=mdPool();if(m!==undefined){if(m!==mdMood)mdSeen=new Set();mdMood=m}
 const chips=MOODS.map(([k,l])=>[k,l,P.filter(b=>mdFits(b,k)).length]).filter(x=>x[2]>0);
 let body='';if(mdMood){const F=P.filter(b=>mdFits(b,mdMood));let L=F.filter(b=>!mdSeen.has(b.id));if(L.length<Math.min(3,F.length)){mdSeen=new Set();L=F}
  L=L.map(b=>[Math.random(),b]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]);L.forEach(b=>mdSeen.add(b.id));
  body=`<p class="mdsay">${mdMood==='any'?'Eyes closed, claws out. I pulled these:':L.length===1?'Only one in the hoard fits, so it must be fate:':'From my hoard, I\u2019d give you these:'}</p><ul class="mdlist">${L.map(b=>`<li>${face(b)}<div><h3>${esc(b.t)}</h3><p>${esc(b.a2||b.a)}</p><p class="mdwhy">${esc(mdWhy(b,mdMood))}</p><div class="mdb"><button type="button" class="btn pri" data-mdstart="${esc(b.id)}">Start it</button><button type="button" class="btn" data-mdopen="${esc(b.id)}">Have a look</button></div></div></li>`).join('')}</ul>${F.length>3?`<button type="button" class="btn mdagain" data-mood="${mdMood}">Three others</button>`:''}`}
 const dr=$('#dragon svg');const html=`<button class="close" data-act="close" aria-label="Close">×</button><div class="mdhead"><span class="mddr" aria-hidden="true">${dr?dr.outerHTML:''}</span><h2>What are you in the mood for?</h2></div>
 ${chips.length?`<div class="mdchips" role="group" aria-label="Mood">${chips.map(([k,l,n])=>`<button type="button" class="chip" data-mood="${k}" aria-pressed="${k===mdMood}">${l}${k==='any'?'':` <small>${n}</small>`}</button>`).join('')}</div>${body}`:'<p class="fmsg">Your To read pile is empty, so there\u2019s nothing to guard. Log a book first.</p>'}`;
 if($('.mdhead')&&!$('#sheet').hidden)$('#panel').innerHTML=html;else open(html)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-mood]:not(#dragon),[data-mdstart],[data-mdopen],[data-mdgo]');if(!t)return;const D=t.dataset;
 if(D.mdgo!==undefined){try{sleepDragon()}catch(x){}mdMood='';mdSeen=new Set();mdSheet();$('#panel').scrollTop=0;return}
 if(D.mood){mdSheet(D.mood);const s=$('.mdsay');if(s)s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});return}
 const b=find(D.mdstart||D.mdopen);if(!b)return;if(D.mdstart){setStatus(b,'reading');persist();shut();render();const n=$('#now');if(n)n.scrollIntoView({behavior:'smooth',block:'center'})}else detail(b)});
function mdTile(){const side=$('.wside');if(!side)return;let t=$('#mdtile');const n=state.books.filter(isUnread).length;if(!n){if(t)t.remove();return}
 if(!t){t=document.createElement('button');t.type='button';t.id='mdtile';t.className='tile srtile';t.dataset.mdgo='';side.appendChild(t)}
 t.innerHTML=`<span class="tl">What next?</span><span class="ts">Pick a mood and the dragon chooses from the ${n} book${n===1?'':'s'} waiting</span>`}
{const r=render;render=function(){r.apply(this,arguments);mdTile()}}
{const w=wakeDragon;wakeDragon=function(){w.apply(this,arguments);const r=$('#dbub .row');if(r&&state.books.some(isUnread))r.insertAdjacentHTML('beforeend','<button type="button" class="btn" data-mdgo>Pick me a book</button>')}}
{const st=document.createElement('style');st.textContent=`
.mdhead{display:flex;align-items:center;gap:12px;padding-right:44px}.mdhead h2{margin:0;font-size:25px;line-height:1.15}.mddr{flex:none;width:104px}.mddr svg{display:block;width:100%;height:auto;overflow:visible}
.mdchips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 6px}.mdchips .chip{min-height:42px}.mdchips small{opacity:.65}
.mdsay{margin:12px 0 4px;scroll-margin-top:14px;font:italic 400 17px/1.4 Lora,Georgia,serif}.mdlist{list-style:none;margin:0;padding:0}.mdlist li{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid #8883}.mdlist li>div{flex:1;min-width:0}
.mdlist .face,.mdlist .mface{position:relative;flex:none;width:76px;inset:auto;transform:none;align-self:flex-start}.mdlist h3{margin:0;font-size:18px;line-height:1.25}.mdlist p{margin:2px 0;font-size:14px;opacity:.85}.mdwhy{font-style:italic}
.mdb{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}.mdagain{display:block;margin:14px auto 2px}
@keyframes mdin{from{opacity:0;transform:translateY(12px)}}.mdlist li{animation:mdin .35s backwards}.mdlist li:nth-child(2){animation-delay:.1s}.mdlist li:nth-child(3){animation-delay:.2s}@media (prefers-reduced-motion:reduce){.mdlist li{animation:none}}`;document.head.appendChild(st)}
