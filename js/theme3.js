/* Version 17: Moody library reading sessions. Painted, animated scenes chosen by the book's sub-genre, a tall
   phone layout and a wide TV layout (for screen mirroring), a Spotify button, and richer sound. Loaded last. */
const MSOUND={
 fire:{...MOOD.Romance,label:'Fireside · crackle and music box'},
 rain:{...MOOD['Dark & mafia'],x:['thunder'],label:'Rain at the window · distant thunder'},
 tower:{...MOOD['Fantasy & paranormal'],label:'Tower window · wind and chimes'},
 snow:{...MOOD['Hockey & sports'],sounds:['keys','breeze'],label:'Snowy street · soft piano'},
 ranch:{...MOOD['Cowboys & ranch'],label:'Porch at dusk · crickets and guitar'},
 rink:{...MOOD['Hockey & sports'],sounds:['vinyl','keys','wind'],label:'Rink lights · lo-fi piano'},
 study:{...MOOD.Romance,sounds:['fire','box'],x:['clock','pages'],label:'Candlelit study · clock and quill'},
 loft:{...MOOD['Billionaires & bosses'],label:'City loft · late-night jazz'}};
/* extra sound layers and a soft room echo, added on top of the built-in soundscape */
function mExtraSound(keys){const ctx=AMB.ctx,out=AMB.out;if(!ctx||!out)return;
 try{const len=ctx.sampleRate*2.6,ir=ctx.createBuffer(2,len,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
  const cv=ctx.createConvolver();cv.buffer=ir;const wet=ctx.createGain();wet.gain.value=.28;out.connect(cv);cv.connect(wet);wet.connect(ctx.destination);AMB.stops.push(()=>{setTimeout(()=>{try{wet.disconnect()}catch(e){}},900)})}catch(e){}
 const nb=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const every=(fn,min,max)=>{let on=true;const loop=()=>{if(!on)return;fn();setTimeout(loop,min+Math.random()*(max-min))};setTimeout(loop,min*.5);AMB.stops.push(()=>{on=false})};
 const burst=(type,f,g,att,dec)=>{const s=ctx.createBufferSource();s.buffer=nb;const fl=ctx.createBiquadFilter();fl.type=type;fl.frequency.value=f;const e=ctx.createGain();const t=ctx.currentTime;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+att);e.gain.exponentialRampToValueAtTime(.0001,t+att+dec);s.connect(fl);fl.connect(e);e.connect(out);s.start(t);s.stop(t+att+dec+.1)};
 (keys||[]).forEach(k=>{
  if(k==='thunder')every(()=>{const sc=$('#mscene');if(sc){sc.classList.add('flash');setTimeout(()=>sc.classList.remove('flash'),700)}setTimeout(()=>{burst('lowpass',110,.55,.25,4.5);burst('lowpass',60,.4,.6,5)},900+Math.random()*1500)},22000,55000);
  if(k==='clock'){let tk=0;every(()=>{burst('highpass',tk++%2?2600:2100,.05,.001,.04)},1000,1000)}
  if(k==='pages')every(()=>{burst('bandpass',2200,.05,.08,.35);setTimeout(()=>burst('bandpass',1600,.04,.05,.3),250)},40000,90000)})}
/* ---- the scene layer ---- */
function mSceneRender(){const el=$('#amb');if(!el||el.hidden||!el.classList.contains('mamb'))return;let host=$('#mscene');if(!host){host=document.createElement('div');host.id='mscene';el.insertBefore(host,el.firstChild)}
 const w=innerWidth,h=innerHeight,k=1000/Math.min(w,h),W=Math.round(w*k),H=Math.round(h*k);
 host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${MSC.draw(AMB.mkey,W,H,AMB.season)}${mFrames(W,H)}</svg><div class="mshade"></div>`}
/* your picture frames hang on the wall above the side bookshelves in the wide (TV) view */
function mFrames(W,H){try{if(W<H||!isMoody())return '';const sc=H/1000,tx=(W-1000*sc)/2;if(tx<=40)return '';const sw=Math.min(tx-30,380);const L=wallFrames().filter(f=>f.id!=='new');if(!L.length)return '';
 const n=Math.ceil(L.length/2);return frameWall(tx-sw-10,H*.07,sw,H*.14,L.slice(0,n),'')+frameWall(W-tx+20,H*.07,sw,H*.14,L.slice(n),'')}catch(e){return ''}}
let mResT=null;addEventListener('resize',()=>{clearTimeout(mResT);mResT=setTimeout(mSceneRender,200)});
function mControls(){const c=$('.ambctl');if(!c||$('#mtv'))return;
 c.insertAdjacentHTML('afterbegin',`<button class="btn mx" id="mscn" type="button">Scene ›</button><a class="btn mx" id="mspot" target="_blank" rel="noopener">♫ Spotify</a><button class="btn mx" id="mtv" type="button">Play on TV</button>`);
 $('#mscn').onclick=()=>{const L=MSC.keys;AMB.mkey=L[(L.indexOf(AMB.mkey)+1)%L.length];mApplyScene(true);ambPeek()};
 $('#mtv').onclick=()=>{const el=$('#amb');const on=!el.classList.contains('tvmode');el.classList.toggle('tvmode',on);$('#mtv').textContent=on?'Phone view':'Play on TV';if(on)mTvHelp();ambPeek()}}
function mTvHelp(){if($('#mtvhelp'))return;let seen=false;try{seen=localStorage.getItem('mtvhelp')==='1'}catch(e){}if(seen)return;
 $('#amb').insertAdjacentHTML('beforeend',`<div class="mtvhelp" id="mtvhelp"><h3>Show it on your TV</h3><ol><li>Turn your phone sideways.</li><li>Open Control Centre (swipe down from the top-right corner).</li><li>Tap Screen Mirroring and pick your Samsung TV.</li></ol><p>The sound plays through the TV too. Tap the screen any time to bring the buttons back.</p><button class="btn pri" id="mtvok" type="button">Got it</button></div>`);
 $('#mtvok').onclick=()=>{$('#mtvhelp').remove();try{localStorage.setItem('mtvhelp','1')}catch(e){}}}
function mApplyScene(restartSound){const I=MSC.INFO[AMB.mkey];const m=MSOUND[I.snd];
 $('#ambmood').textContent=I.label+(AMB.season==='christmas'?' · Christmas':'');const sp=$('#mspot');if(sp)sp.href='https://open.spotify.com/search/'+encodeURIComponent(I.spot);
 mSceneRender();if(restartSound&&AMB.on&&AMB.out){audioStart(m,AMB.season);mExtraSound(m.x)}}
{const ao0=ambOpen;ambOpen=function(withSound){const el=$('#amb');if(!isMoody()){el.classList.remove('mamb','tvmode');return ao0(withSound)}
  goFull();const t=cowT.get();if(!t)return;const b=t.b&&find(t.b);const g=b?subgenres(b)[0]:'cls';
  AMB.season=curSeason();AMB.mkey=AMB.season==='christmas'&&g==='cls'?'fireside':(MSC.BYG[g]||'fireside');
  el.classList.add('mamb');el.hidden=false;document.body.style.overflow='hidden';$('#ambbook').textContent=b?b.t:'Reading time';
  $('#ambsnd').setAttribute('aria-pressed',AMB.on);$('#ambsnd').textContent=AMB.on?'Sound on':'Sound off';$('#ambvol').value=AMB.vol;
  mControls();cancelAnimationFrame(AMB.raf);mApplyScene(false);
  if(withSound){const m=MSOUND[MSC.INFO[AMB.mkey].snd];audioStart(m,AMB.season);mExtraSound(m.x)}
  ambTick();ambPeek();try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>{wakeL=l}).catch(()=>{})}catch(e){}}}
/* sound on/off inside a moody session uses the scene's own soundscape */
document.addEventListener('click',e=>{if(e.target.id!=='ambsnd'||!$('#amb').classList.contains('mamb'))return;setTimeout(()=>{$('#ambsnd').textContent=AMB.on?'Sound on':'Sound off';if(AMB.on&&AMB.out){const m=MSOUND[MSC.INFO[AMB.mkey].snd];audioStart(m,AMB.season);mExtraSound(m.x)}},0)});
{const v=$('.appver');if(v)v.textContent='Version 19'}
/* let Spotify keep playing alongside the scene: our sounds mix instead of taking over (iPhone), and tapping Spotify turns the scene's own sound off */
try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
/* the Spotify button opens the Spotify app itself (the web player inside the app often won't play on a phone), and the scene's own
   sound engine is paused completely so it can't take over the speaker when you come back to the scene */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('#mspot');if(!a)return;
 if(AMB.on){AMB.on=false;try{audioStop()}catch(_){}const s=$('#ambsnd');if(s){s.textContent='Sound off';s.setAttribute('aria-pressed','false')}}
 try{AMB.ctx&&AMB.ctx.suspend&&AMB.ctx.suspend()}catch(_){}
 if(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)){e.preventDefault();const q=MSC.INFO[AMB.mkey].spot;const web=a.href;
  location.href='spotify:search:'+encodeURIComponent(q);setTimeout(()=>{if(!document.hidden)window.open(web,'_blank')},1600)}},true);
