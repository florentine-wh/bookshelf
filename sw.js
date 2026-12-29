const C='bookshelf-v40',F='bookshelf-fonts';
const CORE=['./','./index.html','./florentine.html','./manifest.webmanifest','./florentine.webmanifest','./leonore.html','./leonore.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./icon-maskable-192.png','./icon-maskable-512.png','./icon-mono-512.png','./css/style.css','./css/wish.css','./css/wish2.css','./css/moody.css','./css/skin.css','./js/core.js','./js/decor.js','./js/shelf-look.js','./js/decor-more.js','./js/dragon.js','./js/seasons.js','./js/whisky.js','./js/cow.js','./js/ambient.js','./js/extras.js','./js/frames.js','./js/app.js','./js/more.js','./js/more2.js','./js/theme.js','./js/decor-moody.js','./js/theme2.js','./js/scenes-moody.js','./js/theme3.js','./js/crop.js','./js/soon.js','./js/shot.js','./js/streak.js','./js/series.js','./js/mood.js','./js/recap.js','./js/leonore.js','./js/decor-new.js','./js/decor-life.js','./js/season-new.js','./js/looks.js','./js/session.js','./js/arrange.js','./js/theme4.js','./js/settings.js'];
/* the app opens from this saved copy straight away, also with no signal. A new version is fetched in full first and only then takes over.
   The ?bookshelf-vN after each name makes sure no old copy comes from a server in between. */

self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>fetch(u+'?'+C,{cache:'reload'}).then(r=>{if(!r.ok)throw r.status;return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==F).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.hostname.includes('fonts.g')){e.respondWith(caches.open(F).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==='opaque')c.put(e.request,res.clone());return res}))));return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('./index.html'):Response.error()))))});
