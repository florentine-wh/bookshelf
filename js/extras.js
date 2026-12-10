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
/* Amazon: the right country's site, plus direct links for syncing */
const AMZ={uk:['amazon.co.uk','UK & Ireland'],de:['amazon.de','Germany, Austria & Switzerland'],fr:['amazon.fr','France'],it:['amazon.it','Italy'],es:['amazon.es','Spain'],nl:['amazon.nl','Netherlands'],se:['amazon.se','Sweden'],pl:['amazon.pl','Poland'],us:['amazon.com','United States'],ca:['amazon.ca','Canada'],au:['amazon.com.au','Australia'],in:['amazon.in','India'],jp:['amazon.co.jp','Japan']};
function amzGuess(){const R={GB:'uk',IE:'uk',DE:'de',AT:'de',CH:'de',LI:'de',LU:'de',FR:'fr',BE:'fr',IT:'it',ES:'es',NL:'nl',SE:'se',PL:'pl',US:'us',CA:'ca',AU:'au',NZ:'au',IN:'in',JP:'jp'};
 for(const l of (navigator.languages||[navigator.language||''])){const m=/-([A-Za-z]{2})\b/.exec(l||'');if(m&&R[m[1].toUpperCase()])return R[m[1].toUpperCase()]}
 let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const T={'Europe/London':'uk','Europe/Dublin':'uk','Europe/Berlin':'de','Europe/Vienna':'de','Europe/Zurich':'de','Europe/Paris':'fr','Europe/Brussels':'fr','Europe/Rome':'it','Europe/Madrid':'es','Europe/Amsterdam':'nl','Europe/Stockholm':'se','Europe/Warsaw':'pl','Asia/Tokyo':'jp','Asia/Kolkata':'in'};
 if(T[tz])return T[tz];if(tz.startsWith('America/'))return /Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Montreal/.test(tz)?'ca':'us';if(tz.startsWith('Australia/'))return 'au';
 const l=(navigator.language||'').slice(0,2);return {de:'de',fr:'fr',it:'it',es:'es',nl:'nl',sv:'se',pl:'pl',ja:'jp'}[l]||'uk'}
const amzKey=()=>AMZ[state.amz]?state.amz:amzGuess();
const amzHost=()=>AMZ[amzKey()][0];
function amzLinks(mode){const h='https://www.'+amzHost();const a=(u,l)=>`<a class="btn" href="${h}${u}" target="_blank" rel="noopener">${l}</a>`;
 return (mode==='wish'?a('/hz/wishlist/ls','Open my wish lists'):a('/hz/mycd/digital-console/contentlist/booksAll/dateDsc/','Open Your books')+a('/kindle-dbs/ku/ku-central','Open Kindle Unlimited'))+
 `<label class="amzc">Your Amazon <select id="amzsel">${Object.entries(AMZ).map(([k,[d,n]])=>`<option value="${k}"${k===amzKey()?' selected':''}>${n} (${d})</option>`).join('')}</select></label>`}
document.addEventListener('change',e=>{if(e.target.id==='amzsel'){state.amz=e.target.value;try{localStorage.setItem(SKEY,JSON.stringify(state))}catch(err){}const m=document.querySelector('#kmode [aria-pressed=true]');$('#kgo').innerHTML=amzLinks(m?m.dataset.m:'lib')}});
/* letter bookends between authors */
function bookend(g){const v=hash('be'+g)%3;const L=esc(g);
 const art=[`<path d="M5 104V34a17 17 0 0 1 34 0v70z" fill="#5a3a24"/><path d="M9 104V35a13 13 0 0 1 26 0v69" fill="none" stroke="#7a5236" stroke-width="1.5"/><circle cx="22" cy="36" r="12.5" fill="#efe6cf" stroke="#c99b49" stroke-width="2.2"/><path d="M22 58v26M22 66c-5-2-8 0-8 3 4 1 7 0 8-3zM22 74c5-2 8 0 8 3-4 1-7 0-8-3z" stroke="#c99b49" stroke-width="1.4" fill="#c99b49"/><path d="M1 96h42v8H1z" fill="#3a2b1e"/><path d="M1 96h42" stroke="#c99b49" stroke-width="1"/>`,
 `<path d="M8 24h28v72H8z" fill="#e6e0d4"/><path d="M12 30c6 10 2 20 10 30s4 20 12 30M30 28c-4 8 0 14-4 22" stroke="#b9b0a0" stroke-width=".9" fill="none"/><path d="M4 16h36v9H4zM4 94h36v10H4z" fill="#d6cebe"/><path d="M4 25h36M4 94h36" stroke="#a89e8a" stroke-width="1"/><ellipse cx="22" cy="45" rx="11" ry="13" fill="#a3ad86" stroke="#6f7a4c" stroke-width="1.6"/><path d="M14 80c4-8 12-8 16 0" stroke="#6f7a4c" stroke-width="1.4" fill="none"/>`,
 `<path d="M4 104V36L22 16l18 20v68z" fill="#a3ad86"/><path d="M1 38L22 14l21 24" stroke="#4f6b45" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="22" cy="42" r="11" fill="#efe6cf" stroke="#4f6b45" stroke-width="1.8"/><path d="M16 84c0-8 12-8 12 0v20H16z" fill="#5f7a6a"/><circle cx="25" cy="94" r="1" fill="#c99b49"/><path d="M8 66h8v8H8zM28 66h8v8h-8z" fill="#ffd98a" opacity=".85"/><path d="M12 66v8M8 70h8M32 66v8M28 70h8" stroke="#a3ad86" stroke-width="1"/><g fill="#6f8a4c"><circle cx="6" cy="100" r="4"/><circle cx="38" cy="100" r="4"/></g><circle cx="7" cy="97" r="1.2" fill="#c98a7f"/>`][v];
 const cy=[36,45,42][v];
 return `<span class="tag bend" role="img" aria-label="${L}"><svg width="44" height="104" viewBox="0 0 44 104" aria-hidden="true">${art}<text x="22" y="${cy+7}" text-anchor="middle" font-family="Amatic SC,cursive" font-weight="700" font-size="21" fill="#3a2b1e">${L}</text></svg></span>`}
