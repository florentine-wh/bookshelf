/* Version 28: crop your own picture before it goes on a book or into a frame. A screenshot of a cover usually has
   bits of the shop or the phone around it, so the app now opens the picture in a cropper first: drag the box to move
   it, drag its corners to resize it. Book covers can be cropped to any shape; frames keep the frame's shape.
   Loaded in florentine.html and leonore.html, after more.js and before theme4.js. */
{const st=document.createElement('style');st.textContent=`
.cropov{position:fixed;inset:0;z-index:70;background:#0b0907f2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:max(16px,env(safe-area-inset-top,0px)) 16px max(16px,env(safe-area-inset-bottom,0px));color:#f3ead8;touch-action:none;user-select:none;-webkit-user-select:none}
.cropov h2{margin:0;font:600 22px/1.2 Georgia,serif}.cropov p{margin:0;font-size:14px;opacity:.8;text-align:center}
.cropst{position:relative;touch-action:none}.cropst img{display:block;width:100%;height:100%;pointer-events:none;-webkit-user-drag:none}
.cropbox{position:absolute;box-shadow:0 0 0 9999px #000a;outline:1.5px solid #e9c77e;cursor:move;touch-action:none;
 background-image:linear-gradient(#ffffff40,#ffffff40),linear-gradient(#ffffff40,#ffffff40),linear-gradient(#ffffff40,#ffffff40),linear-gradient(#ffffff40,#ffffff40);
 background-size:1px 100%,1px 100%,100% 1px,100% 1px;background-position:33.33% 0,66.66% 0,0 33.33%,0 66.66%;background-repeat:no-repeat}
.cropst{overflow:hidden}
.croph{position:absolute;width:34px;height:34px;touch-action:none}.croph::after{content:'';position:absolute;width:16px;height:16px;border:3.5px solid #e9c77e}
.croph.tl{left:-9px;top:-9px;cursor:nwse-resize}.croph.tl::after{left:6px;top:6px;border-right:0;border-bottom:0}
.croph.tr{right:-9px;top:-9px;cursor:nesw-resize}.croph.tr::after{right:6px;top:6px;border-left:0;border-bottom:0}
.croph.bl{left:-9px;bottom:-9px;cursor:nesw-resize}.croph.bl::after{left:6px;bottom:6px;border-right:0;border-top:0}
.croph.br{right:-9px;bottom:-9px;cursor:nwse-resize}.croph.br::after{right:6px;bottom:6px;border-left:0;border-top:0}
.cropbar{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.cropbar button{font:inherit;font-size:16px;padding:11px 20px;border-radius:999px;border:1.5px solid #c99b49;background:transparent;color:#f3ead8;cursor:pointer;min-height:44px}
.cropbar .go{background:#e9c77e;color:#2a211b;border-color:#e9c77e;font-weight:600}`;document.head.appendChild(st)}

/* opens the cropper; resolves with a new image file, or rejects with 'cancel' */
function cropPicture(file,aspect,title){return new Promise((res,rej)=>{const url=URL.createObjectURL(file);const im=new Image();
 im.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('bad'))};
 im.onload=()=>{const NW=im.naturalWidth,NH=im.naturalHeight;
  const ov=document.createElement('div');ov.className='cropov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',title);
  ov.innerHTML=`<h2>${esc(title)}</h2><p>Drag the box to move it, drag its corners to make it bigger or smaller.</p><div class="cropst"><img alt="" src="${url}"><div class="cropbox"><i class="croph tl"></i><i class="croph tr"></i><i class="croph bl"></i><i class="croph br"></i></div></div>
  <div class="cropbar"><button type="button" class="no">Cancel</button><button type="button" class="all">Whole picture</button><button type="button" class="go">Use this</button></div>`;
  document.body.appendChild(ov);const stg=ov.querySelector('.cropst'),bx=ov.querySelector('.cropbox');
  let W,H,b;const MIN=48;
  const size=()=>{const mw=innerWidth-32,mh=innerHeight-ov.querySelector('h2').offsetHeight-ov.querySelector('p').offsetHeight-ov.querySelector('.cropbar').offsetHeight-90;const s=Math.min(mw/NW,Math.max(120,mh)/NH);
   const oW=W;W=Math.round(NW*s);H=Math.round(NH*s);stg.style.width=W+'px';stg.style.height=H+'px';
   if(b&&oW){const k=W/oW;b={x:b.x*k,y:b.y*k,w:b.w*k,h:b.h*k}}else b=start()};
  const start=()=>{if(!aspect)return {x:W*.05,y:H*.05,w:W*.9,h:H*.9};let w=W*.9,h=w/aspect;if(h>H*.9){h=H*.9;w=h*aspect}return {x:(W-w)/2,y:(H-h)/2,w,h}};
  const whole=()=>{if(!aspect)return {x:0,y:0,w:W,h:H};let w=W,h=w/aspect;if(h>H){h=H;w=h*aspect}return {x:(W-w)/2,y:(H-h)/2,w,h}};
  const paint=()=>{bx.style.left=b.x+'px';bx.style.top=b.y+'px';bx.style.width=b.w+'px';bx.style.height=b.h+'px'};
  size();paint();const rs=()=>{size();paint()};addEventListener('resize',rs);
  let drag=null;
  bx.addEventListener('pointerdown',e=>{e.preventDefault();const h=e.target.closest('.croph');drag={id:e.pointerId,mode:h?h.classList[1]:'move',sx:e.clientX,sy:e.clientY,b0:{...b}};try{bx.setPointerCapture(e.pointerId)}catch(x){}});
  bx.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy,o=drag.b0;
   if(drag.mode==='move'){b={...o,x:Math.min(Math.max(0,o.x+dx),W-o.w),y:Math.min(Math.max(0,o.y+dy),H-o.h)};paint();return}
   const L=drag.mode[1]==='l',T=drag.mode[0]==='t';const ax=L?o.x+o.w:o.x,ay=T?o.y+o.h:o.y; /* the corner that stays put */
   let w=Math.max(MIN,L?o.w-dx:o.w+dx),h=Math.max(MIN,T?o.h-dy:o.h+dy);
   const mw=L?ax:W-ax,mh=T?ay:H-ay;w=Math.min(w,mw);h=Math.min(h,mh);
   if(aspect){if(w/h>aspect)w=h*aspect;else h=w/aspect;if(w>mw){w=mw;h=w/aspect}if(h>mh){h=mh;w=h*aspect}}
   b={x:L?ax-w:ax,y:T?ay-h:ay,w,h};paint()});
  const up=e=>{if(drag&&e.pointerId===drag.id)drag=null};bx.addEventListener('pointerup',up);bx.addEventListener('pointercancel',up);
  const done=()=>{removeEventListener('resize',rs);ov.remove();URL.revokeObjectURL(url)};
  ov.querySelector('.no').onclick=()=>{done();rej('cancel')};
  ov.querySelector('.all').onclick=()=>{b=whole();paint()};
  ov.querySelector('.go').onclick=()=>{const k=NW/W;const sx=b.x*k,sy=b.y*k,sw=b.w*k,sh=b.h*k;const f=Math.min(1,1400/Math.max(sw,sh));
   const c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*f));c.height=Math.max(1,Math.round(sh*f));c.getContext('2d').drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
   c.toBlob(bl=>{done();if(!bl){rej(new Error('bad'));return}res(new File([bl],'cropped.jpg',{type:'image/jpeg'}))},'image/jpeg',.92)};
  addEventListener('keydown',function k(e){if(!document.body.contains(ov)){removeEventListener('keydown',k);return}if(e.key==='Escape'){e.stopImmediatePropagation();removeEventListener('keydown',k);done();rej('cancel')}},true)};
 im.src=url})}

/* book covers: any shape. Cancelling puts the cover area back as it was */
{const c0=coverPhoto;coverPhoto=async function(file){let f;try{f=await cropPicture(file,0,'Crop the cover')}catch(e){
  if(e==='cancel')setTimeout(()=>{const b=find(($('#panel')||{}).dataset?.id);if(b&&$('#dcover'))showCover(b)},0);throw e}return c0(f)}}
/* picture frames: the frame's own shape */
{const s0=shrinkPhoto;shrinkPhoto=async function(file){let f;try{f=await cropPicture(file,416/328,'Crop your picture')}catch(e){
  if(e==='cancel')setTimeout(()=>{const m=$('#fmsg');if(m)m.textContent=''},0);throw e}return s0(f)}}
/* the same photo can be picked again after cancelling */
document.addEventListener('change',e=>{const i=e.target;if(i.matches&&i.matches('input[type=file][accept^="image"]'))setTimeout(()=>{try{i.value=''}catch(x){}},0)});
/* the version label (theme4.js sets Version 27 as it loads; this runs once every script has) */
document.addEventListener('DOMContentLoaded',()=>{const v=$('.appver');if(v)v.textContent='Version 28'});
