/* Робить сайт доступним без інтернету: при першому відкритті все зберігається в телефоні */
const V='v-bf50b1db2e';
const FILES=["./", "fonts/fonts.css", "fonts/manrope-cyrillic-400-normal.woff2", "fonts/manrope-cyrillic-600-normal.woff2", "fonts/manrope-cyrillic-700-normal.woff2", "fonts/manrope-latin-400-normal.woff2", "fonts/manrope-latin-600-normal.woff2", "fonts/manrope-latin-700-normal.woff2", "fonts/marck-script-cyrillic-400-normal.woff2", "fonts/marck-script-latin-400-normal.woff2", "fonts/unbounded-cyrillic-600-normal.woff2", "fonts/unbounded-cyrillic-800-normal.woff2", "fonts/unbounded-latin-600-normal.woff2", "fonts/unbounded-latin-800-normal.woff2", "golosy/golos1n.mp3", "golosy/golos2n.mp3", "golosy/golos3n.mp3", "golosy/golos4n.mp3", "golosy/golos5n.mp3", "img/e01.jpg", "img/e02.jpg", "img/e03.jpg", "img/e04.jpg", "img/e05.jpg", "img/e06.jpg", "img/e07.jpg", "img/e08.jpg", "img/e09.jpg", "img/e10.jpg", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/p01.jpg", "img/p02.jpg", "img/p03.jpg", "img/p04.jpg", "img/p05.jpg", "img/p06.jpg", "img/p07.jpg", "img/p08.jpg", "img/p09.jpg", "img/p10.jpg", "lib/gsap.min.js", "manifest.json", "muzyka/music.mp3", "muzyka/video.mp4", "serce/img/icon-180.png", "serce/img/icon-192.png", "serce/img/icon-512.png", "serce/img/s01.jpg", "serce/img/s02.jpg", "serce/img/s03.jpg", "serce/img/s04.jpg", "serce/img/s05.jpg", "serce/img/s06.jpg", "serce/img/s07.jpg", "serce/img/s08.jpg", "serce/img/s09.jpg", "serce/img/s10.jpg", "serce/img/s11.jpg", "serce/img/s12.jpg", "serce/img/s13.jpg", "serce/img/t01.jpg", "serce/img/t02.jpg", "serce/img/t03.jpg", "serce/img/t13.jpg", "golosy/", "muzyka/", "ochi/", "serce/"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  for(const u of FILES){try{await c.add(new Request(u,{cache:'reload'}))}catch(err){}}
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim();
  for(const cl of await self.clients.matchAll())cl.postMessage({ready:true})})())});
async function ranged(req,res){const r=req.headers.get('range');if(!r||!res)return res;
  const blob=await res.blob(),len=blob.size,m=/bytes=(\d*)-(\d*)/.exec(r);
  let s=m[1]?+m[1]:0,e=m[2]?+m[2]:len-1;if(!m[1]&&m[2]){s=len-+m[2];e=len-1}e=Math.min(e,len-1);
  return new Response(blob.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||blob.type||'application/octet-stream','Content-Range':`bytes ${s}-${e}/${len}`,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
  e.respondWith((async()=>{const c=await caches.open(V);const key=req.url.split('#')[0];
    let hit=await c.match(key,{ignoreSearch:true,ignoreVary:true});
    if(hit)return req.headers.get('range')?ranged(req,hit):hit;
    try{const net=await fetch(req);if(net.ok&&net.status===200&&new URL(req.url).origin===location.origin)c.put(key,net.clone());return net}
    catch(err){return (await c.match('./'))||Response.error()}})())});
self.addEventListener('message',async e=>{if(e.data==='status'){const c=await caches.open(V);const n=(await c.keys()).length;e.source.postMessage({cached:n,total:FILES.length})}});
