/* Version 31: (1) the reading card: a library date card beside the nightstand with a rubber stamp for every day read,
   the days and weeks in a row, and a month calendar where forgotten days can be stamped. It uses the same reading
   days as "I read today" and the ivy (state.days). (2) the search box empties itself once a book found with it has
   been opened and closed. Loaded in florentine.html and leonore.html, before theme4.js. */
const stIso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const stAdd=(iso,n)=>{const d=new Date(iso+'T12:00');d.setDate(d.getDate()+n);return stIso(d)};
const stMon=iso=>stAdd(iso,-((new Date(iso+'T12:00').getDay()+6)%7));
const stPl=(n,w)=>n+' '+w+(n===1?'':'s');
/* today without a stamp is still open: it doesn't end the run. The same goes for this week */
/* weeks in a row brought over from Kindle: state.wk={n,m} is n weeks, up to and with the week that starts on Monday m.
   Weeks after that need a reading day here */
if(window.SHELF&&SHELF.skey==='shelf-f'&&state.wk===undefined)state.wk={n:192,m:'2026-12-28'};
function streakOf(){const D=new Set(state.days||[]),t=today();let days=0,d=D.has(t)?t:stAdd(t,-1);const end=d;while(D.has(d)){days++;d=stAdd(d,-1)}
 const start=stAdd(d,1),W=new Set([...D].map(stMon));const K=state.wk&&state.wk.n>0?state.wk:null;let weeks=0,w=stMon(t);if(!W.has(w)&&!(K&&w===K.m))w=stAdd(w,-7);while(W.has(w)&&!(K&&w<=K.m)){weeks++;w=stAdd(w,-7)}if(K&&w===K.m)weeks+=K.n;
 let best=0,run=0,last='';for(const x of [...D].sort()){run=last&&stAdd(last,1)===x?run+1:1;last=x;best=Math.max(best,run)}
 return {D,t,days,weeks,best,total:D.size,inRun:x=>days>0&&x>=start&&x<=end}}
function stDay(x,S,dim){const d=new Date(x+'T12:00'),n=d.getDate(),read=S.D.has(x),h=hash('st'+x),fut=x>S.t;
 const nm=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+(read?', read':fut?'':', not read');
 return `<button type="button" class="sday${S.inRun(x)?' run':''}${x===S.t?' tday':''}${dim?' dim':''}" data-stday="${x}" aria-pressed="${read}" aria-label="${esc(nm)}"${fut?' disabled':''}>`+
  (read?`<i class="stp k${h%4}" style="--r:${(h>>>4)%13-6}deg"><b>${n}</b><u>${d.toLocaleDateString('en-GB',{month:'short'}).slice(0,3)}</u></i>`:x===S.t?`<i class="stw"><b>${n}</b><u>+</u></i>`:`<span>${n}</span>`)+'</button>'}
const ST_HEAD='<div class="shead" aria-hidden="true">'+['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')+'</div>';
function streakTile(){const side=$('.wside');if(!side)return;let el=$('#streak');if(!el){el=document.createElement('div');el.id='streak';el.className='scard';side.prepend(el)}
 const S=streakOf(),m=stMon(S.t);
 el.innerHTML=`<button type="button" class="stop" data-stopen aria-label="Open the reading calendar"><strong>${S.days}</strong><span><b>${S.days===1?'day':'days'} in a row</b><em>${stPl(S.weeks,'week')} in a row</em></span></button>
 ${ST_HEAD}<div class="sweek">${[0,1,2,3,4,5,6].map(i=>stDay(stAdd(m,i),S)).join('')}</div>`}
let stMonth='';
function streakSheet(){const S=streakOf();stMonth=stMonth||S.t.slice(0,7);const first=stMonth+'-01',d=new Date(first+'T12:00');const next=new Date(d);next.setMonth(next.getMonth()+1);const lastDay=stAdd(stIso(next),-1);
 let g='',x=stMon(first),n=0;while(x<=lastDay){g+='<div class="sweek">';for(let i=0;i<7;i++){const dim=x.slice(0,7)!==stMonth;if(!dim&&S.D.has(x))n++;g+=stDay(x,S,dim);x=stAdd(x,1)}g+='</div>'}
 const html=`<button class="close" data-act="close" aria-label="Close">×</button><h2>Reading days</h2><div class="scard big" id="stcal">
 <div class="stop"><strong>${S.days}</strong><span><b>${S.days===1?'day':'days'} in a row</b><em>${stPl(S.weeks,'week')} in a row</em></span></div>
 <div class="smon"><button type="button" data-stmove="-1" aria-label="Month before">‹</button><b>${d.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</b><button type="button" data-stmove="1" aria-label="Month after"${stMonth>=S.t.slice(0,7)?' disabled':''}>›</button></div>
 ${ST_HEAD}${g}<div class="spock"><b>Best run: ${stPl(S.best,'day')}</b><span>${stPl(n,'day')} this month · ${S.total} in all</span></div></div>
 <p class="fmsg">Forgot to log a day? Tap it to stamp it. Tap a stamp to take it away.</p>
 <form class="form" id="stkf"><label>Weeks in a row, if Kindle has counted more<span class="stkr"><input id="stk" type="number" inputmode="numeric" min="0" max="5000" value="${S.weeks||''}"><button class="btn pri" type="submit">Save</button></span></label></form>`;
 if($('#stcal')&&!$('#sheet').hidden)$('#panel').innerHTML=html;else open(html)}
document.addEventListener('click',e=>{const day=e.target.closest('[data-stday]');
 if(day){const x=day.dataset.stday;if(x>today())return;state.days=state.days||[];const i=state.days.indexOf(x);if(i>=0)state.days.splice(i,1);else state.days.push(x);persist();const cal=!!day.closest('#stcal');render();if(cal)streakSheet();
  const el=document.querySelector((cal?'#stcal':'#streak')+` [data-stday="${x}"]`);if(el){el.focus({preventScroll:true});if(i<0)el.classList.add('fresh')}return}
 if(e.target.closest('[data-stopen]')){stMonth='';streakSheet();return}
 const mv=e.target.closest('[data-stmove]');if(mv){const d=new Date(stMonth+'-01T12:00');d.setMonth(d.getMonth()+ +mv.dataset.stmove);stMonth=stIso(d).slice(0,7);streakSheet()}});
document.addEventListener('submit',e=>{if(e.target.id!=='stkf')return;e.preventDefault();e.stopPropagation();const n=parseInt($('#stk').value,10);state.wk=n>0?{n,m:stMon(today())}:null;persist();render();streakSheet()},true);
{const r=render;render=function(){r.apply(this,arguments);streakTile()}}
/* the app left open overnight: move on to the new day when it's brought back */
{let seen=today();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today()!==seen){seen=today();render()}})}

/* ---- the search empties itself after a book found with it (or the add form) has been opened and closed ---- */
{const s0=shut;shut=function(){const was=!$('#sheet').hidden;s0.apply(this,arguments);if(was&&ui.q){ui.q='';const q=$('#q');if(q){q.value='';q.blur()}render()}}}

{const st=document.createElement('style');st.textContent=`
.scard{--ink:#2a211b;--red:#a92a22;position:relative;border-radius:14px;overflow:hidden;color:var(--ink);padding:12px 12px 10px;grid-column:1/-1;box-shadow:0 1px 0 #fff8 inset,0 6px 16px -8px #000a;
 background:radial-gradient(circle at 100% 8%,#a8743633,#0000 34%),radial-gradient(circle at 0 78%,#a8743629,#0000 30%),linear-gradient(140deg,#faf3df,#efe3c6 55%,#e3d2ac)}
.scard .stop{display:flex;align-items:center;gap:12px;width:100%;padding:0 2px 8px;background:none;border:0;color:inherit;text-align:left;font-family:'American Typewriter','Courier Prime','Courier New',monospace}
.scard button.stop{cursor:pointer}.scard strong{font-size:46px;line-height:1;font-weight:700;text-shadow:1px 1px 0 #a92a2233}
.scard .stop span{display:grid;gap:2px;min-width:0}.scard .stop b{font-size:18px;line-height:1.15}.scard .stop em{font-style:normal;font-weight:700;font-size:14px;color:var(--red)}
.shead,.sweek{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}.shead{border-bottom:3px double #a92a22b0;font:800 12px/20px Nunito,system-ui,sans-serif;color:#6b4a34;text-align:center}
.sweek{border-bottom:1px solid #46709670}
.sday{position:relative;height:46px;min-width:0;padding:0;border:0;border-left:1px solid #6b4a3433;background:none;color:#66563f;font:600 14px Nunito,system-ui,sans-serif;display:grid;place-items:center;cursor:pointer}
.sday:first-child{border-left:0}.sday:disabled{cursor:default}.sday.dim{opacity:.38}.sday:focus-visible{outline:2px solid #2b3f86;outline-offset:-2px;border-radius:6px}
.sday.run::after{content:'';position:absolute;left:0;right:0;bottom:0;height:2.5px;background:var(--red);opacity:.85}
.stp,.stw{display:grid;align-content:center;justify-items:center;width:min(36px,92%);height:36px;border-radius:4px;font-style:normal;line-height:1}
.stp{--k:#46307f;color:var(--k);border:1.7px solid var(--k);transform:rotate(var(--r));background:radial-gradient(circle at 22% 30%,#efe3c6 .7px,#0000 1.1px) 0 0/9px 7px,color-mix(in srgb,var(--k) 14%,transparent)}
.stp.k1{--k:#2b3f86}.stp.k2{--k:#7a2348}.stp.k3{--k:#3a3478}
.stp b,.stw b{font-size:16px;font-weight:900}.stp u,.stw u{text-decoration:none;font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-top:1px}
.stw{color:var(--red);border:1.7px dashed var(--red);background:#fffcf0cc}.stw u{font-size:14px;line-height:.7;margin-top:2px}
.sday.fresh .stp{animation:stpress .32s cubic-bezier(.2,1.4,.4,1)}@keyframes stpress{0%{transform:rotate(var(--r)) scale(1.7);opacity:0}60%{transform:rotate(var(--r)) scale(.92);opacity:1}}
.scard.big{margin:10px 0;padding-bottom:0}.smon{display:flex;align-items:center;justify-content:space-between;font-family:'American Typewriter','Courier New',monospace;font-size:16px}
.smon button{width:44px;height:44px;border:0;background:none;color:var(--red);font-size:28px;line-height:1;cursor:pointer}.smon button:disabled{opacity:.25}
.spock{margin:8px -12px 0;padding:14px 12px;display:grid;gap:3px;text-align:center;color:#f6e3bc;background:linear-gradient(#80373a,#6e2a2b 25%,#551e20);box-shadow:0 -3px 7px #3c220e66;font-family:'American Typewriter','Courier New',monospace}.spock span{font-size:14px;color:#ebcfa6}
.stkr{display:flex;gap:8px;margin-top:6px}.stkr input{flex:1;min-width:0}
@media (prefers-reduced-motion:reduce){.sday.fresh .stp{animation:none}}`;document.head.appendChild(st)}
document.addEventListener('DOMContentLoaded',()=>{const v=$('.appver');if(v)v.textContent='Version 32'});
