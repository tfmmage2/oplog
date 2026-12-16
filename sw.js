// OpLog offline support: keeps the app and its libraries on the device.
const C='oplog-v1';
const CORE=['./','./index.html','./privacy.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js',
'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
const mine=u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname),lib=CORE.includes(r.url);
if(!mine&&!lib)return;
if(r.mode==='navigate'||u.pathname.endsWith('.html')){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||net}))});
