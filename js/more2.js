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
/* ---- the new dragon: a plum-and-bronze watcher perched on the corner, with candle, book stack and hoard ---- */
const DRG={moodT:0,fed:''};
function dragonMood(){const D=(state.days||[]).slice().sort();const last=D[D.length-1];if(!last)return 'sleepy';const t=today();if(last===t)return 'happy';const d=(Date.parse(t)-Date.parse(last))/864e5;return d>=3?'sleepy':'calm'}
function renderDragon(){const el=$('#dragon');if(!el)return;const yr=new Date().getFullYear();const fin=state.books.filter(b=>b.st==='read'&&(b.fd||'').startsWith(String(yr))).length;const yc=yearCount(yr);
 const n=Math.max(5,Math.min(46,4+Math.round(Math.sqrt(yc.total)*2.6)));const mood=dragonMood();el.dataset.mood=mood;
 let hoard='';for(let i=0;i<n;i++){const s=hash('h'+i);const x=58+(s%104),y=149-((s>>8)%3)*1.6-(Math.abs(x-112)<34?((s>>4)%3)*1.4:0);const gem=s%9===0;hoard+=gem?`<path d="M${x} ${(y-2.4).toFixed(1)}l2.4 2.4-2.4 2.4-2.4-2.4z" fill="${['#c4556a','#5aa0a0','#9a7ac4'][s%3]}" stroke="#2a1f15" stroke-width=".4"/>`:`<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="3.6" ry="1.5" fill="${s%3?'#d8a93e':'#ecc764'}" stroke="#8a6420" stroke-width=".5"/>`}
 const fedToday=(state.fed||'')===today();
 el.innerHTML=`<svg viewBox="0 0 170 196" width="170" height="196" aria-hidden="true">
 <defs>
  <linearGradient id="dgB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a88ac"/><stop offset=".45" stop-color="#5a4b6e"/><stop offset="1" stop-color="#271f33"/></linearGradient>
  <linearGradient id="dgN" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f7da2"/><stop offset=".6" stop-color="#55466a"/><stop offset="1" stop-color="#30263f"/></linearGradient>
  <linearGradient id="dgW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e5a86" stop-opacity=".96"/><stop offset="1" stop-color="#2f2540" stop-opacity=".96"/></linearGradient>
  <linearGradient id="dgBe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b07a4a"/><stop offset=".5" stop-color="#f2cf9c"/><stop offset="1" stop-color="#b07a4a"/></linearGradient>
  <radialGradient id="dgE"><stop offset="0" stop-color="#fff3c0"/><stop offset=".55" stop-color="#ffc24a"/><stop offset="1" stop-color="#b8640e"/></radialGradient>
  <radialGradient id="dgG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf80" stop-opacity=".5"/><stop offset=".55" stop-color="#ff9a40" stop-opacity=".12"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
  <pattern id="dgS" width="5" height="3.6" patternUnits="userSpaceOnUse"><path d="M0 3.6a2.5 2.5 0 0 1 5 0M-2.5 1.8a2.5 2.5 0 0 1 5 0M2.5 1.8a2.5 2.5 0 0 1 5 0" fill="none" stroke="#150f1c" stroke-width=".5" opacity=".45"/></pattern>
 </defs>
 <circle class="glow" cx="32" cy="104" r="46" fill="url(#dgG)"/>
 <!-- far wing, half open -->
 <g class="wg"><path d="M128 92c4-30 20-60 36-78-2 12-2 22 2 30 2-4 4-6 6-6-4 10-4 20-2 30 2-2 4-2 6-2-6 12-20 22-48 26z" fill="url(#dgW)" stroke="#1a1422" stroke-width="1"/>
 <g stroke="#1a1422" stroke-width=".9" fill="none" opacity=".75"><path d="M128 92c10-26 22-52 36-78"/><path d="M132 96c10-18 22-34 34-48"/><path d="M136 100c12-10 24-18 34-24"/></g>
 <path d="M164 14l3-6 1 7z" fill="#e2c48a"/></g>
 <!-- tail: wraps forward and hangs over the shelf edge -->
 <path class="tl" d="M146 146c12 2 18 6 18 14 0 10-6 16-6 26" stroke="url(#dgN)" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path class="tl" d="M158 184l-6 8 9-2 3-8z" fill="#e2c48a" stroke="#6e4a2a" stroke-width=".6"/>
 <!-- book stack + candle -->
 <path d="M6 150v-8h48v8z" fill="#5a3a24"/><path d="M6 142h48" stroke="#e2c48a" stroke-width=".8"/><path d="M50 143h3v6h-3z" fill="#efe6cf"/>
 <path d="M10 142v-7h40v7z" fill="#2f4a5a"/><path d="M45 136h3v5h-3z" fill="#efe6cf"/>
 <path d="M8 135v-6h44v6z" fill="#7a2e2e"/><path d="M12 132h8M38 132h10" stroke="#d9b45c" stroke-width="1"/>
 <path d="M27 129v-22h10v22z" fill="#efe6cf"/><path d="M27 107c3 2 7 2 10 0" stroke="#d8cfb8" stroke-width="1.6" fill="none"/><path d="M32 107v-4" stroke="#3a2b1e" stroke-width="1.1"/>
 <g class="fl"><path d="M32 103c-4-5-1-10 0-14 2 4 5 8 0 14z" fill="#ffb040"/><path d="M32 102c-1.4-2.4 0-5 0-7 1 2 2 4 0 7z" fill="#fff2c0"/></g>
 <path d="M26 129h12l-2 2h-8z" fill="#c9a46a"/>
 <!-- hoard -->
 <ellipse cx="112" cy="150" rx="56" ry="3" fill="#8a6420" opacity=".7"/>${hoard}
 ${fedToday?'<g class="fed"><circle cx="70" cy="146" r="2.6" fill="#f3ecdc"/><circle cx="70" cy="146" r="1" fill="#e4b64a"/><path d="M70 146c-1 3-2 4-1 5" stroke="#6f8a4c" stroke-width=".8" fill="none"/></g>':''}
 <g class="bd">
  <!-- hind leg / haunch -->
  <path d="M122 150c-4-18 6-34 22-34 10 0 14 10 10 22-2 6-6 10-10 12z" fill="url(#dgB)"/><path d="M122 150c-4-18 6-34 22-34 10 0 14 10 10 22-2 6-6 10-10 12z" fill="url(#dgS)"/>
  <path d="M128 150c2-4 8-6 14-4" stroke="#1a1422" stroke-width="1" fill="none"/><g fill="#efe6cf"><path d="M130 150l-2 2h3zM135 150l-1 2h3zM140 150l-1 2h3z"/></g>
  <!-- torso -->
  <path d="M96 150c-8-26-4-56 16-70 14-10 30-4 34 12 4 16-2 38-12 58z" fill="url(#dgB)"/><path d="M96 150c-8-26-4-56 16-70 14-10 30-4 34 12 4 16-2 38-12 58z" fill="url(#dgS)"/>
  <path d="M104 148c-6-22-4-44 8-60" stroke="url(#dgBe)" stroke-width="11" fill="none" stroke-linecap="round"/>
  <g stroke="#8a5a2a" stroke-width=".7" opacity=".65"><path d="M98 140h11M97 132h11M97 124h11M98 116h11M100 108h10M103 100h9"/></g>
  <!-- spines down the back -->
  <g fill="#e2c48a" stroke="#6e4a2a" stroke-width=".5"><path d="M130 84l6-6 0 8z"/><path d="M138 96l7-4-2 8z"/><path d="M142 110l7-2-3 7z"/><path d="M143 124l7 0-4 6z"/></g>
  <!-- front legs -->
  <path d="M100 150v-20c0-5 8-5 8 0v20z" fill="#4a3d5c"/><path d="M110 150v-18c0-5 8-5 8 0v18z" fill="#3e3350"/>
  <g fill="#efe6cf"><path d="M99 150l-2 2.4h3zM103.5 150l-1 2.4h3zM109 150l-2 2.4h3zM113.5 150l-1 2.4h3z"/></g>
  <!-- near wing, folded -->
  <path d="M124 90c-10 16-10 36 0 54 10-12 20-28 24-46-8-6-16-10-24-8z" fill="#4e3f63" stroke="#1a1422" stroke-width=".9"/><path d="M124 92c2 18 2 34 0 50M130 96c4 12 4 26 2 38" stroke="#1a1422" stroke-width=".7" fill="none" opacity=".6"/>
 </g>
 <!-- neck and head -->
 <g class="hd">
  <path d="M120 84c-6-16-18-26-32-28-8 0-12 6-8 12 8 4 16 12 20 24z" fill="url(#dgN)"/><path d="M120 84c-6-16-18-26-32-28-8 0-12 6-8 12 8 4 16 12 20 24z" fill="url(#dgS)"/>
  <path d="M100 72c-6-6-10-10-14-12" stroke="url(#dgBe)" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/>
  <g fill="#e2c48a"><path d="M110 64l5-6 1 7z"/><path d="M118 72l6-4-1 7z"/></g>
  <path d="M96 52c-12-6-30-4-38 4-6 6-3 13 5 15 12 3 26 1 34-4 8-5 8-12-1-15z" fill="url(#dgN)"/>
  <path d="M58 58c-4 2-5 6-3 8 2 2 7 2 11 1" fill="#3e3350"/><path d="M59 66c10 2 24 1 33-3" stroke="#1a1422" stroke-width="1.1" fill="none"/>
  <circle cx="61" cy="60" r="1" fill="#1a1422"/><g stroke="#efe6cf" stroke-width=".8"><path d="M64 66l.6 2M68 66.5l.5 2M72 66.5l.5 2"/></g>
  <!-- eye -->
  <g class="eye"><ellipse cx="80" cy="56" rx="4.4" ry="3.3" fill="url(#dgE)"/><g class="pu"><ellipse cx="80" cy="56" rx="1.1" ry="2.8" fill="#1a1208"/><circle cx="81.4" cy="54.8" r=".8" fill="#fff"/></g>
  <path class="lid" d="M75.4 56c1-3.6 8.2-3.6 9.2 0z" fill="#4a3d5c"/></g>
  <path d="M74 52c4-2.6 9-2.6 13 0" stroke="#1a1422" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <!-- horns + frill -->
  <path d="M92 50c6-12 18-20 30-22-8 6-16 14-20 24z" fill="#ece2c8" stroke="#8a7a5a" stroke-width=".7"/>
  <path d="M96 56c8-6 18-8 26-6-8 2-16 6-20 10z" fill="#ddd0b2" stroke="#8a7a5a" stroke-width=".7"/>
  <path d="M100 60l6 4-6 2zM98 64l5 5-6 0z" fill="#6e5a86"/>
  <g class="fire"><path d="M56 62c-8-2-14 0-20 4 4 0 8 2 10 4-6 0-10 2-12 6 8-2 16-4 22-10z" fill="#ffb040"/><path d="M56 62c-6 0-10 2-14 4 4 0 6 1 8 3 4-2 6-4 6-7z" fill="#fff2c0"/></g>
  <g class="puff"><path d="M56 60c-6-4-2-10-8-14M54 64c-8 0-10-6-14-6" stroke="#d9d2c2" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"/></g>
 </g>
 <g class="dust"><path d="M120 40c4-4 10-4 14 0M150 70c3-3 8-3 11 0" stroke="#d8cfb8" stroke-width=".6" fill="none" opacity=".5"/><circle cx="110" cy="96" r="1" fill="#d8cfb8" opacity=".5"/><circle cx="134" cy="112" r=".8" fill="#d8cfb8" opacity=".5"/><circle cx="118" cy="128" r="1.1" fill="#d8cfb8" opacity=".5"/></g>
 <g class="zz" fill="#d8cfb8" font-family="Georgia,serif" font-style="italic"><text x="56" y="38" font-size="9">z</text><text x="48" y="28" font-size="7">z</text></g>
 <g class="hearts" fill="#d9707e"><path d="M70 40c-2-3-6-1-4 2l4 4 4-4c2-3-2-5-4-2z"/><path d="M84 30c-1.4-2-4-.6-3 1.4l3 2.8 3-2.8c1-2-1.6-3.4-3-1.4z"/></g>
 <g class="spark" fill="#ffd98a"><path d="M60 22l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g>
 </svg>`;
 dragonEyesLoop()}
let dgRaf=0,dgPt=null;
function dragonEyesLoop(){if(dgRaf)return;const loop=()=>{dgRaf=0;const el=$('#dragon');const pu=el&&el.querySelector('.pu');if(pu&&dgPt){const r=el.getBoundingClientRect();const sx=r.width/170,ex=r.left+80*sx,ey=r.top+56*sx;const dx=dgPt[0]-ex,dy=dgPt[1]-ey,d=Math.hypot(dx,dy)||1;const k=Math.min(1,d/160);pu.setAttribute('transform',`translate(${(dx/d*1.6*k).toFixed(2)} ${(dy/d*.9*k).toFixed(2)})`)}};dgRaf=requestAnimationFrame(loop)}
document.addEventListener('pointermove',e=>{dgPt=[e.clientX,e.clientY];dragonEyesLoop()},{passive:true});
document.addEventListener('pointerdown',e=>{dgPt=[e.clientX,e.clientY];dragonEyesLoop()},{passive:true});
/* blinking and little tail twitches at random */
setInterval(()=>{const el=$('#dragon');if(!el||document.hidden)return;el.classList.add('blink');setTimeout(()=>el.classList.remove('blink'),180)},4200+Math.random()*1800);
setInterval(()=>{const el=$('#dragon');if(!el||document.hidden||Math.random()<.5)return;el.classList.add('twitch');setTimeout(()=>el.classList.remove('twitch'),900)},7000);
/* a tap gets a different reaction depending on the time of day */
function dragonReact(){const el=$('#dragon');if(!el)return;const h=new Date().getHours();const act=h<11?'stretch':h>=17&&h<23?'flame':h>=23||h<5?'nod':'look';
 el.classList.remove('stretch','flame','nod','look');void el.offsetWidth;el.classList.add(act);setTimeout(()=>el.classList.remove(act),1800)}
$('#dragon').addEventListener('click',dragonReact);
/* new things the dragon can say and do: feed it a flower from the ivy, mood, morning/evening greetings */
{const l0=dragonLines;dragonLines=function(){const L=l0();const mood=dragonMood();const yr=new Date().getFullYear();const fl=state.books.filter(b=>b.st==='read'&&(b.fd||'').startsWith(String(yr))).length;
 const h=new Date().getHours();const hi=h<11?'Good morning. *yawns* The candle stayed lit all night.':h>=17&&h<23?'Evening. Perfect reading light. Shall I warm the candle for you?':h>=23||h<5?'It is very late, little reader. One more chapter, then sleep.':'Afternoon. I have been counting coins.';
 const out=[{t:hi}];
 if(mood==='sleepy')out.push({t:'*dusty yawn* It has been a few days since we read. Even ten pages would wake me properly.',day:1});
 if(fl&&(state.fed||'')!==today())out.push({t:`The ivy has ${fl} flower${fl>1?'s':''} this year. Might I have one? Dragons like a little something sweet.`,feed:1});
 return out.concat(L)}}
{const w0=wakeDragon;wakeDragon=function(){w0();const bub=$('#dbub');if(!bub)return;const p=bub.querySelector('p');const L=dragonLines();const l=L[(dLine-1)%L.length];
 if(l&&l.feed&&!bub.querySelector('[data-dfeed]'))bub.querySelector('.row')?.insertAdjacentHTML('afterbegin','<button class="btn pri" data-dfeed="1">Give it a flower</button>')}}
document.addEventListener('click',e=>{if(!e.target.closest('[data-dfeed]'))return;state.fed=today();persist();renderDragon();const el=$('#dragon');el.classList.add('happy');setTimeout(()=>el.classList.remove('happy'),2600);const bub=$('#dbub');if(bub){bub.querySelector('p').textContent='*happy rumble* Thank you. I shall keep it with the hoard.';bub.querySelector('.row').innerHTML=''}});
renderDragon();
/* which version of the app is running, shown small in the footer */
{const v=document.createElement('span');v.className='appver';v.textContent='Version 14';const f=$('.bktools');if(f)f.appendChild(v)}
render();
