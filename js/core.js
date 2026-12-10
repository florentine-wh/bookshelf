const SKEY=window.SHELF.skey,CABINET=window.SHELF.cabinet;
const KEEP=[...document.querySelectorAll('[data-k]')].map(e=>({lib:e.id==='lib',h:e.outerHTML}));
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
let state=JSON.parse($('#lib').textContent);
try{const ls=JSON.parse(localStorage.getItem(SKEY)||'null');if(ls&&ls.rev>state.rev)state=ls}catch(e){}
const VIBES=['Romance','Hockey & sports','Small town & cosy','Fantasy & paranormal','Dark & mafia','Billionaires & bosses','Cowboys & ranch','Other'];
const SRC={ku:'Kindle Unlimited',buy:'Bought',other:'Gift, library or other'};
const ST={read:'Read',loan:'To read',toread:'To read',reading:'Reading now',want:'Wishlist'};
const ui={s:'all',sort:'author',q:'',v:'',src:'',fm:''};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const isUnread=b=>b.st==='loan'||b.st==='toread';
const sur=a=>{const w=a.trim().split(/\s+/);return (w[w.length-1]||'').replace(/[^\w]/g,'')};
const lum=hex=>{const n=parseInt(hex.slice(1),16);return((n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114)};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const nice=iso=>{if(!iso)return'';const [y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
