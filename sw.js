/* 電波がなくても開けるように、アプリ本体を端末に置く。絵はアプリ側が端末に保存する */
const V='quiz-d4abe7474016',SHELL=['./','manifest.webmanifest','icon-180.png','icon-512.png','b/meta-ca395ba26861.bin'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('quiz-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(async c=>await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})||fetch(r)))});
