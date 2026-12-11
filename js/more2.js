/* loaded last: detailed book spines and swiping between books */
/* ---- deeper, more detailed books: rounded-spine shading plus vintage gilt bands or raised ribs ---- */
{const s0=spine;const DEC_SP=['g2','g1','rib','plain','g2','frame','plain','rib'];
 spine=function(b){const h=hash('sp'+b.id+b.t);const v=DEC_SP[h%DEC_SP.length];return s0(b).replace('</button>',`<i class="sh ${v}" aria-hidden="true"></i></button>`)}}
{const f0=flat;flat=function(b){return f0(b).replace('</button>','<i class="sh" aria-hidden="true"></i></button>')}}
/* ---- swipe left and right between books in the book card ---- */
{const nav=dir=>{const p=$('#panel');if(!p||!p.querySelector('.dcbox'))return;const id=p.dataset.id;const L=list();let i=L.findIndex(x=>x.id===id);if(i<0||L.length<2)return;const n=L[(i+dir+L.length)%L.length];
  p.animate([{transform:'none',opacity:1},{transform:`translateX(${-dir*36}px)`,opacity:0}],{duration:110,easing:'ease-in'}).onfinish=()=>{detail(n);p.scrollTop=0;p.animate([{transform:`translateX(${dir*36}px)`,opacity:0},{transform:'none',opacity:1}],{duration:170,easing:'ease-out'})}};
 const d0=detail;detail=function(b,c){d0(b,c);const p=$('#panel');if(!b||!p||!p.querySelector('.dcbox'))return;const L=list();const i=L.findIndex(x=>x.id===b.id);
  if(i>=0&&L.length>1)p.insertAdjacentHTML('beforeend',`<div class="dnav"><button type="button" class="btn" data-dn="-1" aria-label="Previous book">‹</button><span>${i+1} of ${L.length}</span><button type="button" class="btn" data-dn="1" aria-label="Next book">›</button></div>`)};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-dn]');if(b)nav(+b.dataset.dn)});
 document.addEventListener('keydown',e=>{if($('#sheet').hidden||!$('#panel .dcbox')||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;if(e.key==='ArrowRight')nav(1);if(e.key==='ArrowLeft')nav(-1)});
 let sx=0,sy=0,ok=false;const sheet=$('#sheet');
 sheet.addEventListener('touchstart',e=>{ok=e.touches.length===1&&!!$('#panel .dcbox')&&!e.target.closest('input,textarea,select,.seg');if(ok){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
 sheet.addEventListener('touchend',e=>{if(!ok)return;ok=false;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)nav(dx<0?1:-1)},{passive:true})}
render();
