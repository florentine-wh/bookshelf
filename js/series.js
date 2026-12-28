/* Version 33: the series tracker. Every series on the shelf as a row of little spines: read, waiting, coming soon, and
   an empty place for a book that is missing. Tap a spine for its card, an empty place to add that book.
   Loaded after soon.js in florentine.html and leonore.html, before theme4.js. */
const srKey=b=>(b.s||'').trim().toLowerCase()+'|'+(b.a||'').trim().toLowerCase();
const srNum=n=>{const x=parseFloat(n);return x>=0&&x<100?x:null};
let srTab='go',srQ='',srMax=30;
function srAll(){const M=new Map();for(const b of state.books){if(!b.s)continue;const k=srKey(b);if(!M.has(k))M.set(k,{k,s:b.s,a:b.a,B:[]});M.get(k).B.push(b)}
 const done=state.sf||{};return [...M.values()].map(S=>{const N=new Map(),loose=[];for(const b of S.B){const n=srNum(b.n);if(n===null||N.has(n))loose.push(b);else N.set(n,b)}
  const ints=[...N.keys()].filter(Number.isInteger),max=ints.length?Math.max(...ints):0;let miss=[];for(let i=1;i<max;i++)if(!N.has(i))miss.push(i);
  /* one book without a number and one empty place: that's the one (often book 1) */
  if(miss.length===1&&loose.length===1){N.set(miss[0],loose.pop());miss=[]}
  const slots=[...N].map(([n,b])=>({n,b})).concat(miss.map(n=>({n}))).sort((x,y)=>x.n-y.n);
  const wait=S.B.filter(b=>b.st!=='read'),read=S.B.length-wait.length,soon=wait.filter(isSoon).sort((x,y)=>x.out<y.out?-1:1);
  const fin=!!done[S.k];return {...S,slots,loose,miss:fin?[]:miss,wait,read,soon,fin,next:max?max+1:0,last:Math.max(...S.B.map(b=>b.o||0))}})}
const SR_T={go:['To carry on',S=>S.read>0&&S.wait.length>0],miss:['Missing books',S=>S.miss.length>0],all:['All',()=>true]};
function srSpine(b,n){const [col,ink]=mcol(b),st=b.st==='read'?'':isSoon(b)?' sn':' wt',lab=isSoon(b)?outShort(b.out):b.st==='want'?'wish':b.st==='reading'?'now':b.st==='read'?'':'to read';
 return `<button type="button" class="srb${st}" data-sro="${esc(b.id)}" style="--c:${col};--i:${ink}" aria-label="${esc((n!=null?'Book '+n+': ':'')+b.t+(lab?', '+lab:', read'))}"><b>${n!=null?esc(n):'·'}</b>${lab?`<u>${esc(lab)}</u>`:''}</button>`}
function srRow(S){const sub=[`${S.read} read`];if(S.miss.length)sub.push('missing '+S.miss.map(n=>'#'+n).join(', '));if(S.soon[0])sub.push('next out '+outNice(S.soon[0].out));else if(S.wait.length)sub.push(`${S.wait.length} waiting`);if(S.fin)sub.push('finished ✓');
 return `<li><h3>${esc(S.s)}</h3><p>${esc(S.a)} · ${esc(sub.join(' · '))}</p><div class="srs">${S.slots.map(x=>x.b?srSpine(x.b,x.n):S.fin?'':`<button type="button" class="srb gap" data-sra="${esc(S.k)}" data-n="${x.n}" aria-label="Add book ${x.n} of ${esc(S.s)}"><b>${x.n}</b><u>add</u></button>`).join('')}${S.loose.map(b=>srSpine(b,null)).join('')}${S.fin?'':`<button type="button" class="srb gap nx" data-sra="${esc(S.k)}" data-n="${S.next||''}" aria-label="Add the next book of ${esc(S.s)}"><b>+</b><u>next</u></button>`}</div>
 <button type="button" class="lnk" data-srf="${esc(S.k)}">${S.fin?'Not finished after all':'I\u2019ve finished this series'}</button></li>`}
function srSheet(tab){if(tab){srTab=tab;srMax=30}const A=srAll(),cnt=k=>A.filter(SR_T[k][1]).length;const html=`<button class="close" data-act="close" aria-label="Close">×</button><h2>My series</h2>
 <div class="srtabs" role="group" aria-label="Show">${Object.entries(SR_T).map(([k,v])=>`<button type="button" class="chip" data-srt="${k}" aria-pressed="${srTab===k}">${v[0]} ${cnt(k)}</button>`).join('')}</div>
 <input type="search" id="srq" placeholder="Find a series or author" aria-label="Find a series or author" value="${esc(srQ)}"><div id="srl"></div>`;
 if($('#srl')&&!$('#sheet').hidden)$('#panel').innerHTML=html;else open(html);srList(A);$('#srq').oninput=e=>{srQ=e.target.value;srMax=30;srList()}}
function srList(A){A=A||srAll();const q=srQ.trim().toLowerCase();let L=A.filter(S=>q?(S.s+' '+S.a).toLowerCase().includes(q):SR_T[srTab][1](S));L.sort((x,y)=>srTab==='all'||q?x.s.localeCompare(y.s):(!!y.soon[0]-!!x.soon[0])||(x.soon[0]&&y.soon[0]?(x.soon[0].out<y.soon[0].out?-1:1):0)||y.read-x.read||y.last-x.last);
 $('#srl').innerHTML=L.length?`<ul class="srlist">${L.slice(0,srMax).map(srRow).join('')}</ul>${L.length>srMax?`<button type="button" class="btn" data-srmore>Show more (${L.length-srMax})</button>`:''}`:`<p class="fmsg">${q?'No series with that name on your shelf.':srTab==='miss'?'No gaps. Every series you started is complete up to where you are.':'Nothing waiting. Tap + on a series to add its next book.'}</p>`}
document.addEventListener('click',e=>{const t=e.target.closest('[data-sro],[data-sra],[data-srf],[data-srt],[data-srmore],[data-srs]');if(!t)return;const D=t.dataset;
 if(D.srs!==undefined){srQ=D.srs||'';srSheet(D.srs?'all':'go');return}
 if(D.srt){srQ='';srSheet(D.srt);return}if(D.srmore!==undefined){srMax+=40;srList();return}
 if(D.sro){const b=find(D.sro);if(b)detail(b);return}
 if(D.srf){state.sf=state.sf||{};if(state.sf[D.srf])delete state.sf[D.srf];else state.sf[D.srf]=1;persist();const y=$('#panel').scrollTop;srSheet();$('#panel').scrollTop=y;return}
 if(D.sra){const S=srAll().find(x=>x.k===D.sra);if(!S)return;addForm();pick({title:'',author:S.a,series:S.s,number:D.n,isbn:'',vibe:S.B[0].v});const q=$('#fq');if(q){q.value=`${S.s} ${S.a}`;lookup()}}});
/* picking a book for a known place keeps the series and number that were filled in */
{const p0=pick;pick=function(x){const s=$('#f-s'),n=$('#f-n'),ks=s&&s.value,kn=n&&n.value;p0.apply(this,arguments);if(ks&&!x.series&&$('#f-s')){$('#f-s').value=ks;if(!x.number&&kn)$('#f-n').value=kn}}}
/* the book card gets a way to its series */
{const d0=detail;detail=function(b,c){d0(b,c);if(!b||!b.s)return;const p=$('#panel');if(p.querySelector('[data-srs]'))return;const h=p.querySelector('h2');if(!h)return;const k=srKey(b),n=state.books.filter(x=>x.s&&srKey(x)===k).length;let a=h;while(a.nextElementSibling&&a.nextElementSibling.tagName==='P')a=a.nextElementSibling;a.insertAdjacentHTML('afterend',`<button type="button" class="lnk srsee" data-srs="${esc(b.s)}">See the whole series: ${esc(b.s)} (${n})</button>`)}}
function srTile(){const side=$('.wside');if(!side)return;const A=srAll();let t=$('#srtile');if(A.length<3){if(t)t.remove();return}
 if(!t){t=document.createElement('button');t.type='button';t.id='srtile';t.className='tile srtile';t.dataset.srs='';side.appendChild(t)}
 const go=A.filter(SR_T.go[1]).length,ms=A.filter(SR_T.miss[1]).length,nx=A.map(S=>S.soon[0]).filter(Boolean).sort((x,y)=>x.out<y.out?-1:1)[0];
 t.innerHTML=`<span class="tl">My series</span><span class="ts">${go} to carry on · ${ms} with a book missing${nx?` · next out: ${esc(nx.t)}, ${esc(outNice(nx.out))}`:''}</span>`}
{const r=render;render=function(){r.apply(this,arguments);srTile()}}
{const st=document.createElement('style');st.textContent=`
.tile.srtile{min-height:0;grid-column:1/-1}.srtabs{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#srq{width:100%;margin:2px 0 6px}.srsee{display:block;margin:2px 0 8px;text-align:left}
.srlist{list-style:none;margin:0;padding:0}.srlist li{padding:14px 0 10px;border-bottom:1px solid #8883}.srlist h3{margin:0;font-size:18px;line-height:1.25}.srlist p{margin:2px 0 8px;font-size:14px;opacity:.8}
.srs{display:flex;flex-wrap:wrap;gap:4px;align-items:flex-end;padding-bottom:7px;border-bottom:7px solid #5a3c26;border-radius:0 0 3px 3px}
.srb{position:relative;width:44px;height:74px;padding:0;border:1px solid #0009;border-radius:4px;background:linear-gradient(90deg,#0005,#ffffff26 25%,#0000 50%,#0006),var(--c);color:var(--i);cursor:pointer;display:grid;place-items:center;align-content:center;gap:2px;box-shadow:inset 0 6px 0 -4px currentColor,inset 0 -6px 0 -4px currentColor}
.srb b{font:700 20px/1 Georgia,serif}.srb u{text-decoration:none;font:800 9.5px/1.1 Nunito,system-ui,sans-serif;max-width:42px;overflow:hidden}
.srb.wt u,.srb.sn u{position:absolute;left:1px;right:1px;bottom:9px;background:#fbf6ea;color:#2b221b;padding:2px 0;border-radius:2px;max-width:none}.srb.sn u{background:#a8372c;color:#fff}.srb.wt b,.srb.sn b{margin-bottom:12px}
.srb.gap{background:none;border:1.6px dashed currentColor;color:inherit;opacity:.72;box-shadow:none}.srlist .lnk{margin-top:6px;font-size:13px;min-height:32px}
[data-srmore]{margin:14px auto;display:block}`;document.head.appendChild(st)}
