/* Version 29: "Coming soon". Books that aren't out yet (the next book in a series, an author's new one) go on a
   Coming soon list with their release date. On the day they come out they move to To read by themselves, and the
   app says so the next time it's opened. They are wishlist books with an extra date (b.out), so everything the
   wishlist already does still works for them. Loaded in florentine.html and leonore.html, before theme4.js. */
const isSoon=b=>b.st==='want'&&!!b.out&&b.out>today();
const outDays=iso=>Math.round((new Date(iso+'T12:00')-new Date(today()+'T12:00'))/864e5);
const outNice=iso=>{try{return new Date(iso+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(e){return iso}};
const outShort=iso=>{try{return new Date(iso+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})}catch(e){return iso}};

/* ---- a Coming soon tab beside Wishlist; the Wishlist tab no longer shows books that aren't out yet ---- */
{const w=$('#stat [data-s="want"]');if(w&&!$('#stat [data-s="soon"]'))w.insertAdjacentHTML('afterend','<button data-s="soon" aria-pressed="false" aria-label="Coming soon">Soon</button>')}
{const l0=list;list=function(){if(ui.s==='soon'){ui.s='want';try{return l0.apply(this,arguments).filter(isSoon).sort((a,b)=>a.out<b.out?-1:a.out>b.out?1:0)}finally{ui.s='soon'}}
 const L=l0.apply(this,arguments);return ui.s==='want'?L.filter(b=>!isSoon(b)):L}}

/* ---- release day: out books move to To read, and are flagged for the "Out now" note ---- */
function soonRelease(){const t=today();let n=0;for(const b of state.books){if(b.st!=='want'||!b.out||b.out>t)continue;
  b.st='toread';b.src=b.wf==='ku'?'ku':(b.src&&b.src!=='ku'?b.src:'buy');delete b.wf;b.d=b.out;b.isOut=1;n++}
 if(n)persist();return n}
function soonNote(){const old=$('#outnote');if(old)old.parentElement.remove();const L=state.books.filter(b=>b.isOut);if(!L.length)return;const h=$('header.band');if(!h)return;
 const names=L.slice(0,3).map(b=>`\u201c${esc(b.t)}\u201d`);const list=names.length>1?names.slice(0,-1).join(', ')+' and '+names[names.length-1]:names[0];
 const txt=L.length===1?`${list} is out now and on your To read shelf.`:`${L.length} books from your Coming soon list are out now${L.length>3?', including ':': '}${list}. They're on your To read shelf.`;
 h.insertAdjacentHTML('afterend',`<div class="band"><div class="outnote" id="outnote" role="status"><b>Out now</b><span>${txt}</span><button class="btn" type="button" id="out-see">${L.length===1?'Open it':'Show me'}</button><button class="lnk" type="button" id="out-ok">OK</button></div></div>`);
 const clear=()=>{for(const b of state.books)delete b.isOut;persist()};
 $('#out-ok').onclick=()=>{clear();render()};
 $('#out-see').onclick=()=>{const one=L.length===1?L[0]:null;clear();if(one){render();detail(one)}else{ui.s='unread';$('#stat').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s==='unread'));render();const c=$('.case');if(c)c.scrollIntoView({behavior:'smooth'})}}}

/* ---- spines: a little date band instead of the wishlist icon ---- */
function soonSpines(){const by={};for(const b of state.books)if(isSoon(b))by[b.id]=b;
 document.querySelectorAll('#shelves .bk[data-id]').forEach(el=>{const b=by[el.dataset.id];if(!b)return;el.classList.add('soon');el.dataset.out=outShort(b.out);
  /* a little calendar page on the spine: the month on a red strip, the day underneath */
  if(!el.querySelector('.outtag')){const d=new Date(b.out+'T12:00');const mo=d.toLocaleDateString('en-GB',{month:'short'}).slice(0,3);const yr=d.getFullYear()!==new Date().getFullYear()?`<u>${d.getFullYear()}</u>`:'';
   el.insertAdjacentHTML('beforeend',`<span class="outtag" aria-hidden="true"><i>${esc(mo)}</i><b>${d.getDate()}</b>${yr}</span>`)}
  const t=el.getAttribute('title');if(t&&!t.includes('· out '))el.setAttribute('title',t+' · out '+outNice(b.out))})}
function soonEmpty(){if(ui.s!=='soon')return;const s=$('#shelves');if(!s||s.querySelector('.bk'))return;
 s.innerHTML='<p class="empty">Nothing coming soon yet. When you log a book that isn\u2019t out, choose \u201cComing soon\u201d and add its release date. It moves to To read by itself on the day it comes out.</p>'}

/* ---- the book card: release date for every wishlist book ---- */
{const d0=detail;detail=function(b,c){d0(b,c);if(!b||b.st!=='want')return;const p=$('#panel');if(!p||p.querySelector('#d-out'))return;
 const m=[...p.querySelectorAll('.fmsg')].find(x=>/wishlist/i.test(x.textContent));
 if(m&&isSoon(b)){const n=outDays(b.out);m.innerHTML=`<b>Coming soon.</b> Out on ${esc(outNice(b.out))}, ${n===1?'tomorrow':'in '+n+' days'}. It moves to To read by itself on the day.`}
 const row=`<div class="row note soonrow"><label>${b.out?'Comes out on':'Not out yet? Add its release date'}<input type="date" id="d-out" value="${esc(b.out||'')}" data-act="none"></label></div>`;
 const seg=p.querySelector('.seg[aria-label="How you\'ll get it"]');const after=seg?seg.nextElementSibling:m;if(after)after.insertAdjacentHTML('afterend',row)}}
$('#panel').addEventListener('change',e=>{if(e.target.id!=='d-out')return;const b=find($('#panel').dataset.id);if(!b)return;const v=e.target.value;if(v)b.out=v;else delete b.out;persist();render();if(b.st==='want')detail(b)});

/* ---- logging a book: a "Coming soon" choice with a release date, which Google Books can often fill in ---- */
async function soonLookup(){const t=($('#f-t')||{}).value?.trim(),a=($('#f-a')||{}).value?.trim(),o=$('#f-out'),m=$('#f-outmsg');if(!t||!o||o.value)return;
 if(m)m.textContent='Looking for the release date\u2026';
 try{const q='intitle:'+t+(a?'+inauthor:'+a:'');const r=await fetch('https://www.googleapis.com/books/v1/volumes?orderBy=newest&maxResults=20&q='+encodeURIComponent(q));const j=await r.json();
  const low=t.toLowerCase();const D=(j.items||[]).map(i=>i.volumeInfo||{}).filter(v=>/^\d{4}-\d{2}-\d{2}$/.test(v.publishedDate||'')&&v.publishedDate>today()&&(v.title||'').toLowerCase().includes(low.slice(0,Math.min(low.length,24)))).map(v=>v.publishedDate).sort();
  if(!$('#f-out'))return;if(D.length&&!o.value){o.value=D[0];if(m)m.textContent=`Google Books says ${outNice(D[0])}. Dates sometimes move, so check it if you can.`}else if(m)m.textContent=o.value?'':'No release date found. Add it yourself if you know it.'}
 catch(e){if(m)m.textContent='No release date found. Add it yourself if you know it.'}}
function soonForm(){const f=$('#af');if(!f||$('#f-st-want-soon'))return;const g=f.querySelector('.radio[aria-label="Status"]');if(!g)return;
 g.insertAdjacentHTML('beforeend','<input type="radio" name="f-st" id="f-st-want-soon" value="want-soon"><label for="f-st-want-soon">Coming soon</label>');
 g.insertAdjacentHTML('afterend','<div id="f-outbox" hidden><label>Comes out on<input type="date" id="f-out"></label><p class="fmsg" id="f-outmsg"></p></div>');
 const box=$('#f-outbox');const sh=()=>{const on=!!($('#f-st-want-soon')||{}).checked;box.hidden=!on;if(on)soonLookup()};
 f.addEventListener('change',e=>{if(e.target.name==='f-st')sh()});
 ['f-t','f-a'].forEach(id=>{const i=$('#'+id);if(i)i.addEventListener('change',()=>{if(($('#f-st-want-soon')||{}).checked)soonLookup()})})}
document.addEventListener('submit',e=>{if(e.target.id!=='af')return;const s=$('#f-st-want-soon');if(!s||!s.checked)return;
 const out=($('#f-out')||{}).value||'';const w=$('#f-st-want-buy');if(w)w.checked=true;const before=new Set(state.books.map(b=>b.id));
 setTimeout(()=>{const b=state.books.find(x=>!before.has(x.id));if(!b)return;if(out)b.out=out;persist();ui.s=out&&out>today()?'soon':'want';
  $('#stat').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===ui.s));render()},0)},true);
{const p=$('#panel');if(p){let busy=0;new MutationObserver(()=>{if(busy)return;busy=1;try{soonForm()}finally{busy=0}}).observe(p,{childList:true,subtree:true})}}

{const st=document.createElement('style');st.textContent=`
.bk.want.soon::after{display:none}
.bk.soon .outtag{position:absolute;left:50%;bottom:30px;transform:translateX(-50%) rotate(-2deg);width:min(30px,calc(100% - 8px));min-width:22px;z-index:3;writing-mode:horizontal-tb;text-orientation:mixed;
 background:#fbf6ea;border-radius:3px 3px 4px 4px;box-shadow:0 1px 0 #00000030,0 2px 5px #0006;overflow:hidden;text-align:center;font-family:Nunito,system-ui,sans-serif;pointer-events:none}
.bk.soon .outtag::before{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:repeating-linear-gradient(90deg,#e8dcc4 0 2px,#fbf6ea 2px 4px)}
.bk.soon .outtag i{display:block;font-style:normal;background:#a8372c;color:#fff;font-weight:800;font-size:7.5px;line-height:11px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;overflow:hidden}
.bk.soon .outtag u{display:block;text-decoration:none;color:#8a7a68;font-weight:800;font-size:6.5px;line-height:7px;margin:-2px 0 0;padding-bottom:3px;letter-spacing:.02em}.bk.soon .outtag b+u{}
.bk.soon .outtag b:has(+u){padding-bottom:1px}
.bk.soon .outtag b{display:block;color:#2b221b;font-weight:900;font-size:13px;line-height:15px;padding-bottom:3px}
.bk.soon:nth-child(odd) .outtag,.cell:nth-child(odd) .bk.soon .outtag{transform:translateX(-50%) rotate(1.5deg)}
.outnote{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 14px;border-radius:14px;border:1px solid #c9a55e88;background:#c9a55e1f;font-size:14px}
.outnote b{font:700 10px/1 Georgia,serif;letter-spacing:.08em;text-transform:uppercase;padding:4px 6px;border:1px solid currentColor;border-radius:3px}.outnote span{flex:1 1 220px}
#stat{overflow-x:auto;scrollbar-width:none;max-width:100%}#stat::-webkit-scrollbar{display:none}#stat button{white-space:nowrap}
@media(max-width:440px){#stat{gap:0}#stat button{padding-inline:8px;font-size:14px}}@media(max-width:360px){#stat button{padding-inline:6px;font-size:12.5px}}
#f-outbox{display:grid;gap:4px}#f-outbox .fmsg{margin:0}`;document.head.appendChild(st)}

{const r=render;render=function(){soonRelease();r.apply(this,arguments);soonSpines();soonEmpty();soonNote()}}
/* books that came out while the app was closed overnight: check again when it's brought back */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state.books.some(b=>b.st==='want'&&b.out&&b.out<=today()))render()});
document.addEventListener('DOMContentLoaded',()=>{const v=$('.appver');if(v)v.textContent='Version 29'});
