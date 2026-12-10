const COW=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><pattern id="tartan" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#5f7d7c"/><path d="M0 3h10M0 7h10" stroke="#4a2f3a" stroke-width="2"/><path d="M3 0v10M7 0v10" stroke="#4a2f3a" stroke-width="2" opacity=".7"/><path d="M0 5h10M5 0v10" stroke="#d8c9a0" stroke-width=".7"/></pattern></defs>
 <ellipse cx="50" cy="96" rx="36" ry="4" fill="#000" opacity=".25"/>
 <path d="M18 94c-4-18 0-34 12-40 12-6 28-6 40 0 12 6 16 22 12 40z" fill="#b8763a"/>
 <path d="M22 70l-4 6 6-2-2 6 6-3M78 70l4 6-6-2 2 6-6-3M30 88l-2 6 4-3M70 88l2 6-4-3M40 64l-2 8M60 64l2 8M50 70v8" stroke="#8f5527" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 <ellipse cx="34" cy="94" rx="9" ry="5" fill="#efe6cf"/><ellipse cx="66" cy="94" rx="9" ry="5" fill="#efe6cf"/><path d="M34 90v8M66 90v8" stroke="#d6ccb4" stroke-width="1.2"/>
 <g class="cowhead">
 <path d="M24 26C16 22 8 14 10 4c4 8 10 12 18 14z" fill="#efe6cf"/><path d="M10 4c0 4 1 7 3 9" stroke="#d99a8c" stroke-width="3" stroke-linecap="round"/>
 <path d="M76 26c8-4 16-12 14-22-4 8-10 12-18 14z" fill="#efe6cf"/><path d="M90 4c0 4-1 7-3 9" stroke="#d99a8c" stroke-width="3" stroke-linecap="round"/>
 <path d="M18 30c-6 0-10 4-8 8 4 2 10 0 12-4zM82 30c6 0 10 4 8 8-4 2-10 0-12-4z" fill="#c9884a"/>
 <path d="M20 40c-2-14 10-24 30-24s32 10 30 24c2 10-6 20-30 22-24-2-32-12-30-22z" fill="#c07d3e"/>
 <path d="M22 32l4-10 4 8 4-12 4 10 4-12 4 10 4-12 4 10 4-12 4 10 4-10 4 8 4-8 2 12c-6 6-50 6-56 0z" fill="#b06c30"/>
 <path d="M26 34l2-8M34 34l2-10M42 34l1-10M50 34v-10M58 34l-1-10M66 34l-2-10M74 34l-2-8" stroke="#8f5527" stroke-width="1.3" stroke-linecap="round"/>
 <g class="coweyes"><circle cx="37" cy="38" r="2.6" fill="#1b1611"/><circle cx="63" cy="38" r="2.6" fill="#1b1611"/><circle cx="38" cy="37" r=".8" fill="#fff"/><circle cx="64" cy="37" r=".8" fill="#fff"/></g>
 <path d="M30 34c4 2 8 2 12 0M58 34c4 2 8 2 12 0" stroke="#b06c30" stroke-width="3" stroke-linecap="round"/>
 <ellipse cx="50" cy="50" rx="13" ry="9" fill="#efe6cf"/><path d="M44 49c1 2 3 2 4 0M52 49c1 2 3 2 4 0" stroke="#8f5527" stroke-width="2" fill="none" stroke-linecap="round"/></g>
 <path d="M24 60c8 6 44 6 52 0l2 8c-10 6-46 6-56 0z" fill="url(#tartan)"/><path d="M60 64l8 22-8 2-6-20z" fill="url(#tartan)"/><path d="M60 86l2 4M64 86l1 4M67 85l2 3" stroke="#5f7d7c" stroke-width="1.4"/>
 <g class="cowsteam" opacity="0"><path d="M84 54c-3-4 3-6 0-10M90 56c-3-4 3-6 0-10" stroke="#efe6cf" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M80 58h14l-2 10H82z" fill="#a3ad86"/></g></svg>`;
const TKEY='cowtimer';let cowMem=null,cowTick=null;
const cowT={get(){try{const v=JSON.parse(localStorage.getItem(TKEY)||'null');if(v)return v}catch(e){}return cowMem},set(v){cowMem=v;try{v?localStorage.setItem(TKEY,JSON.stringify(v)):localStorage.removeItem(TKEY)}catch(e){}}};
const fmtT=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`};
const yearMins=()=>{const y=String(new Date().getFullYear());return Object.entries(state.rt||{}).filter(([d])=>d.startsWith(y)).reduce((a,[,m])=>a+m,0)};
const hm=m=>m>=60?`${Math.floor(m/60)} h ${m%60} min`:`${m} min`;
function cowForm(){const t=cowT.get();const R=state.books.filter(b=>b.st==='reading');
 if(t){const left=(t.s+t.m*60000-Date.now())/1000;const b=t.b&&find(t.b);open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Cosy reading time</h2><p class="fmsg">${b?`Reading ${esc(b.t)}. `:''}${t.m?`${fmtT(left)} to go.`:`You've been reading for ${fmtT((Date.now()-t.s)/1000)}.`} She's keeping the tea warm.</p><div class="row"><button class="btn pri" data-cowdone="1">I'm done reading</button><button class="btn" data-cowcancel="1">Cancel session</button></div>`);return}
 open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Cosy reading time</h2><p class="fmsg">Pick how long you'd like to read, or choose No limit and tap Done when you stop. A cosy scene with music to match your book opens while you read. When you finish the day goes on the ivy and the minutes are added to your year.</p>
 <div class="radio" role="radiogroup" aria-label="Minutes">${[[30,'30 min'],[60,'1 h'],[90,'1½ h'],[120,'2 h'],[180,'3 h'],[240,'4 h'],[0,'No limit']].map(([m,l])=>`<input type="radio" name="cm" id="cm${m}" value="${m}"${m===120?' checked':''}><label for="cm${m}">${l}</label>`).join('')}</div>
 ${R.length?`<label class="cowbook">Which book?<select id="cbook">${R.map(b=>`<option value="${esc(b.id)}">${esc(b.t)}</option>`).join('')}<option value="">Something else</option></select></label>`:''}
 <div class="row"><button class="btn pri" data-cowstart="1">Start reading</button></div>${yearMins()?`<p class="fmsg">${hm(yearMins())} of reading time this year.</p>`:''}`)}
function cowStart(){const m=+(document.querySelector('input[name=cm]:checked')?.value??120);const b=$('#cbook')?.value||'';cowT.set({s:Date.now(),m,b});shut();cowRun();ambOpen(true)}
function cowRun(){clearInterval(cowTick);const bar=$('#cowbar');const t=cowT.get();document.body.classList.toggle('cowon',!!t);if(!t){bar.hidden=true;return}
 bar.hidden=false;const step=()=>{const t=cowT.get();if(!t){bar.hidden=true;clearInterval(cowTick);document.body.classList.remove('cowon');return}if(!t.m){$('#cowleft').textContent=fmtT((Date.now()-t.s)/1000);ambTick();return}const left=(t.s+t.m*60000-Date.now())/1000;
  if(left<=0){clearInterval(cowTick);cowFinish(t.m);return}$('#cowleft').textContent=fmtT(left);ambTick()};step();cowTick=setInterval(step,1000)}
function cowFinish(mins){ambClose(true);const t=cowT.get();cowT.set(null);clearInterval(cowTick);$('#cowbar').hidden=true;document.body.classList.remove('cowon');
 mins=Math.max(0,Math.round(mins));if(mins<1){shut();return}const d=today();state.rt=state.rt||{};state.rt[d]=(state.rt[d]||0)+mins;logDay();persist();
 const b=t&&t.b&&find(t.b);open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Lovely, ${mins} minutes</h2><p class="fmsg">Today's on the ivy. ${hm(yearMins())} of reading time this year.</p>
 ${b?`<label class="prog"><span>${esc(b.t)}: <b data-pcl="${esc(b.id)}">${b.pc||0}%</b></span><input type="range" min="0" max="100" step="1" value="${b.pc||0}" data-cowpc="${esc(b.id)}" aria-label="How far through ${esc(b.t)}"></label><div class="row"><button class="btn" data-done="${esc(b.id)}" data-cowfin="1">I finished the book</button><button class="btn pri" data-act="close">Done</button></div>`:`<div class="row"><button class="btn pri" data-act="close">Done</button></div>`}`)}

