// با هر بار انتشار نسخهٔ جدید، شمارهٔ V را بالا ببرید
const V='board-v15';
const SHELL=['./','f03.woff2','index.html','manifest.webmanifest'];
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
const CDN=['cdnjs.cloudflare.com','cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('board-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
  caches.open(V).then(c=>Promise.allSettled([...LIBS,'icon-192.png','icon-512.png','maskable-512.png'].map(u=>c.add(u))))});
// نمایش فوری از حافظه و به‌روزرسانی در پس‌زمینه
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const cdn=CDN.includes(u.hostname);if(!cdn&&u.origin!==location.origin)return;
  const key=r.mode==='navigate'?'index.html':r.url;
  const net=()=>fetch(cdn?new Request(r.url,{mode:'cors'}):r).then(res=>{if(res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(key,copy))}return res});
  e.respondWith(caches.match(key).then(h=>{if(h){if(r.mode==='navigate')e.waitUntil(net().catch(()=>{}));return h}return net()}))});
