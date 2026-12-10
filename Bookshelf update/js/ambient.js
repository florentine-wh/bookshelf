/* ---- ambient reading screensaver: generated scene + generated soundscape ---- */
const AMB={ctx:null,out:null,stops:[],raf:0,scene:null,parts:[],t0:0,bg:null,on:true,vol:.6};
try{const p=JSON.parse(localStorage.getItem('ambpref')||'null');if(p){AMB.on=p.on!==false;AMB.vol=p.vol??.6}}catch(e){}
const saveAmb=()=>{try{localStorage.setItem('ambpref',JSON.stringify({on:AMB.on,vol:AMB.vol}))}catch(e){}};
const MOOD={
 'Fantasy & paranormal':{scene:'mystic',sounds:['pad','box','wind'],chords:[[50,57,62,65],[46,53,58,62],[41,48,53,57],[48,55,60,64]],scale:[62,64,65,69,72,74,76],label:'Misty mountains · chimes and wind'},
 'Dark & mafia':{scene:'rainwin',sounds:['rain','pad'],chords:[[45,52,57,60],[41,48,53,57]],scale:[],label:'Night rain on the window'},
 'Cowboys & ranch':{scene:'prairie',sounds:['crickets','pluck','breeze'],chords:[],scale:[55,57,59,62,64,67,69],label:'Prairie dusk · crickets and guitar'},
 'Hockey & sports':{scene:'snowtown',sounds:['vinyl','keys'],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],scale:[],label:'Snowy town · lo-fi piano'},
 'Billionaires & bosses':{scene:'skyline',sounds:['vinyl','keys','rainsoft'],chords:[[50,53,57,60],[55,59,62,65],[48,52,55,59],[45,48,52,55]],scale:[],label:'City lights · late-night jazz'},
 'Romance':{scene:'hearth',sounds:['fire','box'],chords:[],scale:[60,62,64,67,69,72,74,76],label:'Fireside · music box'}};
const SEAS_AMB={christmas:{p:'snow',s:'bells'},winter:{p:'snow',s:''},spring:{p:'petals',s:'birds'},summer:{p:'flies',s:'crickets'},autumn:{p:'leaves',s:'wind'}};
const mood=v=>MOOD[v]||MOOD.Romance;
const mtof=m=>440*Math.pow(2,(m-69)/12);
function audioStart(m,season){if(!AMB.on)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!AMB.ctx)AMB.ctx=new C();const ctx=AMB.ctx;ctx.resume&&ctx.resume();
 audioStop();const out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);out.gain.linearRampToValueAtTime(AMB.vol*.9,ctx.currentTime+3);AMB.out=out;
 const nb=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const noise=(type,f,q,g)=>{const s=ctx.createBufferSource();s.buffer=nb;s.loop=true;const fl=ctx.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||.7;const gn=ctx.createGain();gn.gain.value=g;s.connect(fl);fl.connect(gn);gn.connect(out);s.start();AMB.stops.push(()=>s.stop());return {fl,gn}};
 const every=(fn,min,max)=>{let on=true;const loop=()=>{if(!on)return;fn();setTimeout(loop,min+Math.random()*(max-min))};setTimeout(loop,400+Math.random()*900);AMB.stops.push(()=>{on=false})};
 const tone=(f,type,g,att,dec,dest)=>{const o=ctx.createOscillator();o.type=type;o.frequency.value=f;const e=ctx.createGain();const t=ctx.currentTime;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+att);e.gain.exponentialRampToValueAtTime(.0001,t+att+dec);o.connect(e);e.connect(dest||out);o.start(t);o.stop(t+att+dec+.1)};
 const lfo=(param,rate,depth)=>{const o=ctx.createOscillator();o.frequency.value=rate;const g=ctx.createGain();g.gain.value=depth;o.connect(g);g.connect(param);o.start();AMB.stops.push(()=>o.stop())};
 const L={
  fire(){noise('lowpass',180,.7,.22);const c=noise('bandpass',900,.6,.035);lfo(c.gn.gain,.3,.015);every(()=>{const s=ctx.createBufferSource();s.buffer=nb;const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=1800+Math.random()*2500;const g=ctx.createGain();const t=ctx.currentTime;g.gain.setValueAtTime(.12+Math.random()*.18,t);g.gain.exponentialRampToValueAtTime(.0001,t+.02+Math.random()*.05);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random());s.stop(t+.1)},40,260)},
  rain(){noise('highpass',500,.5,.09);noise('lowpass',3200,.5,.08);every(()=>tone(2200+Math.random()*2400,'sine',.01,.002,.05),30,140)},
  rainsoft(){noise('bandpass',2500,.4,.03)},
  wind(){const w=noise('bandpass',500,1.2,.05);lfo(w.fl.frequency,.06,250);lfo(w.gn.gain,.045,.035)},
  breeze(){const w=noise('bandpass',350,1,.025);lfo(w.gn.gain,.05,.02)},
  crickets(){every(()=>{const f=4200+Math.random()*600;for(let i=0;i<3;i++)setTimeout(()=>tone(f,'sine',.012,.005,.04),i*70)},500,1400)},
  birds(){every(()=>{const n=2+Math.floor(Math.random()*3),b=2400+Math.random()*1500;for(let i=0;i<n;i++)setTimeout(()=>{const o=ctx.createOscillator();o.type='sine';const g=ctx.createGain();const t=ctx.currentTime;o.frequency.setValueAtTime(b,t);o.frequency.exponentialRampToValueAtTime(b*1.5,t+.09);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.025,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.connect(g);g.connect(out);o.start(t);o.stop(t+.15)},i*140)},2500,7000)},
  bells(){every(()=>{const f=mtof([76,79,81,84,88][Math.floor(Math.random()*5)]);tone(f,'sine',.02,.005,2.2);tone(f*2.76,'sine',.006,.005,1)},5000,11000)},
  vinyl(){noise('bandpass',3000,.3,.012);every(()=>tone(5000+Math.random()*3000,'square',.015,.001,.01),300,1600)},
  pad(){const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.connect(out);let i=0;const play=()=>{const ch=m.chords[i++%m.chords.length];ch.forEach(n=>{[0,4].forEach(dt=>{const o=ctx.createOscillator();o.type='triangle';o.frequency.value=mtof(n);o.detune.value=dt;const g=ctx.createGain();const t=ctx.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022,t+4);g.gain.linearRampToValueAtTime(.018,t+10);g.gain.linearRampToValueAtTime(0,t+15);o.connect(g);g.connect(lp);o.start(t);o.stop(t+15.2)})})};play();const id=setInterval(play,12000);AMB.stops.push(()=>clearInterval(id))},
  box(){every(()=>{const n=m.scale[Math.floor(Math.random()*m.scale.length)];const f=mtof(n+(m.scene==='hearth'?12:0));tone(f,'sine',.045,.004,1.8);tone(f*2,'sine',.01,.004,.6)},700,2400)},
  pluck(){every(()=>{const n=m.scale[Math.floor(Math.random()*m.scale.length)];const f=mtof(n);const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;lp.connect(out);tone(f,'triangle',.06,.003,1.6,lp);tone(f*2,'sine',.012,.003,.5,lp)},900,2600)},
  keys(){const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800;lp.connect(out);let i=0;const play=()=>{const ch=m.chords[i++%m.chords.length];ch.forEach((n,j)=>setTimeout(()=>{tone(mtof(n),'triangle',.035,.01,3.4,lp);tone(mtof(n),'sine',.02,.01,3.4,lp)},j*60+Math.random()*40));if(Math.random()<.6)setTimeout(()=>tone(mtof(ch[3]+12+[0,2,-1][Math.floor(Math.random()*3)]),'sine',.03,.01,1.6,lp),2000)};play();const id=setInterval(play,4200);AMB.stops.push(()=>clearInterval(id))}};
 const list=[...m.sounds];const sa=SEAS_AMB[season];if(sa&&sa.s&&!list.includes(sa.s))list.push(sa.s);list.forEach(k=>L[k]&&L[k]())}catch(e){}}
function audioStop(){AMB.stops.forEach(f=>{try{f()}catch(e){}});AMB.stops=[];if(AMB.out&&AMB.ctx){const o=AMB.out;try{o.gain.cancelScheduledValues(AMB.ctx.currentTime);o.gain.setValueAtTime(o.gain.value,AMB.ctx.currentTime);o.gain.linearRampToValueAtTime(0,AMB.ctx.currentTime+.6)}catch(e){}setTimeout(()=>{try{o.disconnect()}catch(e){}},800)}AMB.out=null}
function audioVol(v){AMB.vol=v;saveAmb();if(AMB.out&&AMB.ctx)AMB.out.gain.setTargetAtTime(v*.9,AMB.ctx.currentTime,.2)}
/* scenes */
const rnd=(a,b)=>a+Math.random()*(b-a);
function drawStatic(c,w,h,sc,season){const g=c.getContext('2d');const lin=(stops)=>{const gr=g.createLinearGradient(0,0,0,h);stops.forEach(([o,col])=>gr.addColorStop(o,col));g.fillStyle=gr;g.fillRect(0,0,w,h)};
 const hills=(base,amp,col,seed)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,base+Math.sin(x/w*6+seed)*amp+Math.sin(x/w*15+seed*2)*amp*.35);g.lineTo(w,h);g.fill()};
 const stars=(n,maxY)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(255,250,235,${rnd(.2,.8)})`;g.beginPath();g.arc(rnd(0,w),rnd(0,maxY),rnd(.4,1.3),0,7);g.fill()}};
 const snowy=season==='winter'||season==='christmas';
 if(sc==='hearth'){lin([[0,'#1a120c'],[1,'#2a1a10']]);g.fillStyle='#3a2516';g.fillRect(w*.18,h*.42,w*.64,h*.58);g.fillStyle='#120b07';g.beginPath();g.moveTo(w*.3,h);g.lineTo(w*.3,h*.62);g.quadraticCurveTo(w*.5,h*.48,w*.7,h*.62);g.lineTo(w*.7,h);g.fill();g.fillStyle='#4a3020';g.fillRect(w*.14,h*.4,w*.72,h*.035);
  g.fillStyle='#5a3a22';for(let i=0;i<3;i++){g.save();g.translate(w*(.42+i*.08),h*.93);g.rotate(rnd(-.2,.2));g.fillRect(-w*.06,-8,w*.12,14);g.restore()}
  g.fillStyle='#6f8a4c';for(let i=0;i<7;i++){g.beginPath();g.ellipse(w*(.2+i*.1),h*.395,10,4,rnd(-.6,.6),0,7);g.fill()}if(season==='christmas'){for(let i=0;i<5;i++){g.fillStyle='#e9963c';g.beginPath();g.arc(w*(.24+i*.13),h*.39,7,0,7);g.fill();g.strokeStyle='#f6d9a0';g.lineWidth=1;g.stroke()}}}
 if(sc==='mystic'){lin([[0,'#0d0f24'],[.6,'#2a2348'],[1,'#3a2f50']]);stars(220,h*.6);g.fillStyle='#efe6cf';g.beginPath();g.arc(w*.78,h*.38,Math.min(w,h)*.07,0,7);g.fill();g.fillStyle='#2a2348';g.beginPath();g.arc(w*.78+Math.min(w,h)*.03,h*.37,Math.min(w,h)*.065,0,7);g.fill();
  hills(h*.6,h*.08,'#2c2a4a',1);g.fillStyle='#1c1a33';const cx=w*.32,cy=h*.6;g.fillRect(cx-30,cy-60,60,60);g.fillRect(cx-46,cy-90,18,90);g.fillRect(cx+28,cy-100,18,100);g.beginPath();g.moveTo(cx-50,cy-90);g.lineTo(cx-37,cy-120);g.lineTo(cx-24,cy-90);g.moveTo(cx+24,cy-100);g.lineTo(cx+37,cy-134);g.lineTo(cx+50,cy-100);g.fill();g.fillStyle='#ffd98a';g.fillRect(cx-4,cy-40,8,12);g.fillRect(cx+33,cy-80,6,9);
  hills(h*.72,h*.06,'#211f3a',3);hills(h*.84,h*.05,'#16152a',5)}
 if(sc==='rainwin'){lin([[0,'#0b1018'],[1,'#151d2a']]);for(let i=0;i<70;i++){const col=['255,200,120','255,240,210','140,180,255','255,120,120'][i%4];const r=rnd(8,34);const x=rnd(0,w),y=rnd(h*.35,h);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},.35)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
  g.fillStyle='#1b1410';const fw=Math.max(14,w*.025);g.fillRect(0,0,w,fw);g.fillRect(0,h-fw*2,w,fw*2);g.fillRect(0,0,fw,h);g.fillRect(w-fw,0,fw,h);g.fillRect(w/2-fw/2,0,fw,h);g.fillRect(0,h*.48,w,fw*.7)}
 if(sc==='prairie'){lin([[0,'#1c2244'],[.45,'#6a4a6a'],[.7,'#d9824a'],[.78,'#f2b35a']]);stars(60,h*.3);g.fillStyle='#f6c46a';g.beginPath();g.arc(w*.62,h*.74,Math.min(w,h)*.09,0,7);g.fill();hills(h*.74,h*.03,'#3a2a2a',2);hills(h*.82,h*.04,'#2a1e1c',4);
  g.strokeStyle='#1a1210';g.lineWidth=3;for(let x=w*.05;x<w;x+=w*.11){g.beginPath();g.moveTo(x,h*.86);g.lineTo(x,h*.78);g.stroke()}g.lineWidth=2;g.beginPath();g.moveTo(0,h*.8);g.lineTo(w,h*.8);g.moveTo(0,h*.83);g.lineTo(w,h*.83);g.stroke()}
 if(sc==='snowtown'||sc==='skyline'){lin(sc==='skyline'?[[0,'#0a0d1c'],[1,'#1c2440']]:[[0,'#101a2c'],[1,'#2a3550']]);stars(sc==='skyline'?40:120,h*.4);g.fillStyle='#e9dfc6';g.beginPath();g.arc(w*.82,h*.36,Math.min(w,h)*.05,0,7);g.fill();
  if(sc==='skyline'){let x=0;while(x<w){const bw=rnd(30,80),bh=rnd(h*.25,h*.65);g.fillStyle=['#141a2c','#1a2136','#10162a'][Math.floor(rnd(0,3))];g.fillRect(x,h-bh,bw,bh);for(let yy=h-bh+10;yy<h-10;yy+=14)for(let xx=x+6;xx<x+bw-8;xx+=12)if(Math.random()<.35){g.fillStyle=`rgba(255,${Math.floor(rnd(190,230))},140,${rnd(.4,.9)})`;g.fillRect(xx,yy,5,7)}x+=bw+2}}
  else{hills(h*.7,h*.02,'#dfe6ee',1);for(let i=0;i<6;i++){const hx=w*(.08+i*.16),hw=w*.11,hh=h*.12;g.fillStyle='#2a2030';g.fillRect(hx,h*.7-hh,hw,hh);g.beginPath();g.moveTo(hx-6,h*.7-hh);g.lineTo(hx+hw/2,h*.7-hh*1.7);g.lineTo(hx+hw+6,h*.7-hh);g.fill();g.fillStyle='#f3f4f2';g.beginPath();g.moveTo(hx-6,h*.7-hh);g.lineTo(hx+hw/2,h*.7-hh*1.7);g.lineTo(hx+hw+6,h*.7-hh);g.lineTo(hx+hw/2,h*.7-hh*1.5);g.fill();g.fillStyle='#ffd98a';g.fillRect(hx+hw*.2,h*.7-hh*.6,hw*.22,hh*.3);g.fillRect(hx+hw*.58,h*.7-hh*.6,hw*.22,hh*.3)}g.fillStyle='#e8eef3';g.fillRect(0,h*.7,w,h*.3)}}
 if(snowy&&(sc==='mystic'||sc==='prairie')){g.fillStyle='rgba(240,244,248,.85)';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=10)g.lineTo(x,h*.9+Math.sin(x/40)*4);g.lineTo(w,h);g.fill()}}
function initParts(sc,season,w,h){const P=[];const sa=sc==='hearth'?null:SEAS_AMB[season]?.p;const add=(n,f)=>{for(let i=0;i<n;i++)P.push(f(i))};
 if(sc==='mystic')add(40,()=>({k:'mote',x:rnd(0,w),y:rnd(h*.3,h),v:rnd(.1,.4),r:rnd(1,2.6),ph:rnd(0,7)}));
 if(sc==='rainwin'||sc==='skyline'&&false)add(140,()=>({k:'rain',x:rnd(0,w),y:rnd(0,h),v:rnd(6,12),l:rnd(8,20)}));
 if(sc==='prairie'||sa==='flies')add(36,()=>({k:'fly',x:rnd(0,w),y:rnd(h*.5,h),ph:rnd(0,7),sp:rnd(.2,.6)}));
 if(sa==='snow')add(110,()=>({k:'snow',x:rnd(0,w),y:rnd(-h,h),v:rnd(.4,1.4),r:rnd(1,3),ph:rnd(0,7)}));
 if(sa==='petals')add(40,()=>({k:'petal',x:rnd(0,w),y:rnd(-h,h),v:rnd(.4,1),ph:rnd(0,7),c:Math.random()<.5?'#f3d6dc':'#fbf2ee'}));
 if(sa==='leaves')add(30,()=>({k:'leaf',x:rnd(0,w),y:rnd(-h,h),v:rnd(.6,1.4),ph:rnd(0,7),c:['#c4553c','#d9822b','#c99b49','#8a5a36'][Math.floor(rnd(0,4))]}));
 if(sc==='snowtown'&&sa!=='snow')add(60,()=>({k:'snow',x:rnd(0,w),y:rnd(-h,h),v:rnd(.3,.9),r:rnd(1,2.2),ph:rnd(0,7)}));
 return P}
function frame(t){const cv=$('#ambcv');if(!cv)return;const g=cv.getContext('2d');const w=cv.width/AMB.dpr,h=cv.height/AMB.dpr;g.setTransform(AMB.dpr,0,0,AMB.dpr,0,0);g.drawImage(AMB.bg,0,0,w,h);const s=(t-AMB.t0)/1000;const slow=matchMedia('(prefers-reduced-motion: reduce)').matches?.3:1;
 if(AMB.scene==='hearth'){const fx=w*.5,fy=h*.94;for(let i=0;i<9;i++){const k=i/8;const x=fx+(k-.5)*w*.2;const fh=h*(.12+.08*Math.sin(s*3*slow+i*1.7)+.04*Math.sin(s*7.3*slow+i));g.fillStyle=i%3?'rgba(233,150,60,.75)':'rgba(255,211,120,.8)';g.beginPath();g.moveTo(x-w*.05,fy);g.quadraticCurveTo(x-w*.035,fy-fh*.55,x+Math.sin(s*2+i)*5,fy-fh);g.quadraticCurveTo(x+w*.035,fy-fh*.55,x+w*.05,fy);g.fill()}
  const gl=g.createRadialGradient(fx,fy,0,fx,fy,w*.6);gl.addColorStop(0,`rgba(255,180,90,${.22+.05*Math.sin(s*5*slow)})`);gl.addColorStop(1,'rgba(255,180,90,0)');g.fillStyle=gl;g.fillRect(0,0,w,h)}
 if(AMB.scene==='mystic'||AMB.scene==='snowtown'||AMB.scene==='skyline')for(let i=0;i<4;i++){g.fillStyle=`rgba(200,200,230,${.03+.02*Math.sin(s*.2+i)})`;g.beginPath();g.ellipse((s*8*slow+i*w*.4)%(w*1.6)-w*.3,h*(.55+i*.08),w*.5,h*.04,0,0,7);g.fill()}
 for(const p of AMB.parts){if(p.k==='snow'){p.y+=p.v*slow;p.x+=Math.sin(s+p.ph)*.4*slow;if(p.y>h)p.y=-5;g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}
  else if(p.k==='rain'){p.y+=p.v*slow;if(p.y>h){p.y=-20;p.x=rnd(0,w)}g.strokeStyle='rgba(190,210,235,.35)';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-1,p.y+p.l);g.stroke()}
  else if(p.k==='mote'){p.y-=p.v*slow;if(p.y<0)p.y=h;const a=.4+.4*Math.sin(s*2+p.ph);g.fillStyle=`rgba(200,220,255,${a})`;g.beginPath();g.arc(p.x+Math.sin(s*.5+p.ph)*8,p.y,p.r,0,7);g.fill()}
  else if(p.k==='fly'){const x=p.x+Math.sin(s*p.sp+p.ph)*30,y=p.y+Math.cos(s*p.sp*1.3+p.ph)*20;const a=Math.max(0,Math.sin(s*1.5+p.ph));const gr=g.createRadialGradient(x,y,0,x,y,8);gr.addColorStop(0,`rgba(255,230,120,${a})`);gr.addColorStop(1,'rgba(255,230,120,0)');g.fillStyle=gr;g.fillRect(x-8,y-8,16,16)}
  else if(p.k==='petal'||p.k==='leaf'){p.y+=p.v*slow;p.x+=Math.sin(s*.8+p.ph)*.8*slow;if(p.y>h)p.y=-10;g.save();g.translate(p.x,p.y);g.rotate(s*(p.k==='leaf'?1.2:.6)+p.ph);g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,p.k==='leaf'?6:4,p.k==='leaf'?3.5:2.6,0,0,7);g.fill();g.restore()}}
 if(AMB.season==='christmas'){for(let x=12,i=0;x<w;x+=34,i++){const y=14+Math.sin(x/68)*6;const a=.5+.5*Math.sin(s*2+i);g.fillStyle=`rgba(255,217,138,${.25+a*.6})`;g.beginPath();g.arc(x,y,3,0,7);g.fill()}}
 AMB.raf=requestAnimationFrame(frame)}
function sizeAmb(){const cv=$('#ambcv');if(!cv)return;const dpr=Math.min(2,window.devicePixelRatio||1);AMB.dpr=dpr;const w=innerWidth,h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;const bg=document.createElement('canvas');bg.width=w;bg.height=h;drawStatic(bg,w,h,AMB.scene,AMB.season);AMB.bg=bg;AMB.parts=initParts(AMB.scene,AMB.season,w,h)}
let wakeL=null;
function ambOpen(withSound){goFull();const t=cowT.get();if(!t)return;const b=t.b&&find(t.b);const m=mood(b?b.v:'Romance');AMB.scene=m.scene;AMB.season=curSeason();
 const el=$('#amb');el.hidden=false;document.body.style.overflow='hidden';$('#ambbook').textContent=b?b.t:'Reading time';$('#ambmood').textContent=m.label+(SEAS_AMB[AMB.season]?.s?` · ${SEASONS[AMB.season].name.toLowerCase()} touches`:'');
 $('#ambsnd').setAttribute('aria-pressed',AMB.on);$('#ambsnd').textContent=AMB.on?'Music on':'Music off';$('#ambvol').value=AMB.vol;
 sizeAmb();cancelAnimationFrame(AMB.raf);AMB.t0=performance.now();AMB.raf=requestAnimationFrame(frame);if(withSound)audioStart(m,AMB.season);ambTick();ambPeek();
 try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>{wakeL=l}).catch(()=>{})}catch(e){}}
function goFull(){const el=document.documentElement;try{const f=el.requestFullscreen||el.webkitRequestFullscreen;if(f&&!document.fullscreenElement&&!document.webkitFullscreenElement){const r=f.call(el);r&&r.catch&&r.catch(()=>{})}}catch(e){}}
function exitFull(){try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(document.webkitFullscreenElement)document.webkitExitFullscreen()}catch(e){}}
function ambClose(stopSound){exitFull();$('#amb').hidden=true;document.body.style.overflow='';cancelAnimationFrame(AMB.raf);if(stopSound)audioStop();try{wakeL&&wakeL.release()}catch(e){}wakeL=null}
function ambTick(){const t=cowT.get();const el=$('#ambtime');if(!t||!el)return;el.textContent=t.m?fmtT((t.s+t.m*60000-Date.now())/1000):fmtT((Date.now()-t.s)/1000);$('#ambsub').textContent=t.m?'left of your session':'reading so far'}
let peekT=null;function ambPeek(){const c=$('#amb');c.classList.add('peek');clearTimeout(peekT);peekT=setTimeout(()=>c.classList.remove('peek'),4500)}

