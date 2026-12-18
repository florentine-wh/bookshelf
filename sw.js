const C='bookshelf-v27';
const CORE=['./','./index.html','./florentine.html','./manifest.webmanifest','./florentine.webmanifest','./leonore.html','./leonore.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./css/style.css','./css/wish.css','./css/wish2.css','./css/moody.css','./js/core.js','./js/decor.js','./js/shelf-look.js','./js/decor-more.js','./js/dragon.js','./js/seasons.js','./js/whisky.js','./js/cow.js','./js/ambient.js','./js/extras.js','./js/frames.js','./js/app.js','./js/more.js','./js/more2.js','./js/theme.js','./js/decor-moody.js','./js/theme2.js','./js/scenes-moody.js','./js/theme3.js','./js/leonore.js','./js/theme4.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.hostname.endsWith('openlibrary.org'))return;
 if(u.hostname.includes('fonts.g')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));return res})));return}
 if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(e.request,c));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))}});
