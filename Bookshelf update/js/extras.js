/* extras: lets reading-session sound play with the iPhone silent switch on */
function silentWav(){const n=200,b=new ArrayBuffer(44+n),v=new DataView(b);const s=(o,x)=>{for(let i=0;i<x.length;i++)v.setUint8(o+i,x.charCodeAt(i))};s(0,'RIFF');v.setUint32(4,36+n,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);s(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
function audioUnmute(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}try{if(!AMB.tag){const a=document.createElement('audio');a.src=silentWav();a.loop=true;a.setAttribute('playsinline','');a.setAttribute('x-webkit-airplay','deny');a.preload='auto';a.volume=0.01;AMB.tag=a}const p=AMB.tag.play();p&&p.catch(()=>{})}catch(e){}}
function audioMuteTag(){try{AMB.tag&&AMB.tag.pause()}catch(e){}}
{const s0=audioStart,t0=audioStop;
audioStart=function(m,se){if(AMB.on){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}}s0(m,se);if(AMB.on)audioUnmute()};
audioStop=function(){audioMuteTag();t0()}}
/* dragon speech bubble: close button, tap outside or Escape to close */
{const w0=wakeDragon;wakeDragon=function(){w0();const b=$('#dbub');if(b&&!b.hidden&&!b.querySelector('.dclose'))b.insertAdjacentHTML('afterbegin','<button class="dclose" type="button" aria-label="Close">×</button>')};
document.addEventListener('click',e=>{const b=$('#dbub');if(!b||b.hidden)return;if(e.target.closest('.dclose')||(!e.target.closest('#dbub')&&!e.target.closest('#dragon')))sleepDragon()},true);
document.addEventListener('keydown',e=>{const b=$('#dbub');if(e.key==='Escape'&&b&&!b.hidden)sleepDragon()})}
