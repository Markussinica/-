/* Робить сайт доступним без інтернету. Оновлення: завантажуються лише змінені файли. */
const V='v-010f166f4d',STORE='files-v2';
const FILES=[["fonts/fonts.css", "6162d314bb"], ["fonts/manrope-cyrillic-400-normal.woff2", "7d1637a696"], ["fonts/manrope-cyrillic-600-normal.woff2", "3470ad0638"], ["fonts/manrope-cyrillic-700-normal.woff2", "b3aed8e4cd"], ["fonts/manrope-latin-400-normal.woff2", "1589a53d0b"], ["fonts/manrope-latin-600-normal.woff2", "58d382c3e4"], ["fonts/manrope-latin-700-normal.woff2", "ed9e261b92"], ["fonts/marck-script-cyrillic-400-normal.woff2", "0300985b13"], ["fonts/marck-script-latin-400-normal.woff2", "dd45c74248"], ["fonts/unbounded-cyrillic-600-normal.woff2", "485db352d8"], ["fonts/unbounded-cyrillic-800-normal.woff2", "cd10036beb"], ["fonts/unbounded-latin-600-normal.woff2", "b7d1ea5123"], ["fonts/unbounded-latin-800-normal.woff2", "93124fd30a"], ["golosy/golos1g.mp3", "6958fc3e5b"], ["golosy/golos2g.mp3", "ca91e4a0f5"], ["golosy/golos3g.mp3", "2904487a06"], ["golosy/golos4g.mp3", "2748f5501f"], ["golosy/golos5g.mp3", "7f3ef7f6f3"], ["golosy/", "86bfe984c7"], ["img/e01.jpg", "6d942400a3"], ["img/e02.jpg", "796bb21196"], ["img/e03.jpg", "b86f2ab017"], ["img/e04.jpg", "918432e275"], ["img/e05.jpg", "ffe81c6c7f"], ["img/e06.jpg", "e27b542fde"], ["img/e07.jpg", "1adb04497d"], ["img/e08.jpg", "2685dfa46a"], ["img/e09.jpg", "10cb00046d"], ["img/e10.jpg", "ce2af77c1d"], ["img/icon-180.png", "0e62183771"], ["img/icon-192.png", "780dd65d53"], ["img/icon-512.png", "7b746eb559"], ["img/p01.jpg", "25d68b6b4b"], ["img/p02.jpg", "81c19c98c2"], ["img/p03.jpg", "6339cabb21"], ["img/p04.jpg", "9c7b795b79"], ["img/p05.jpg", "3f58b8531d"], ["img/p06.jpg", "c11b89eb49"], ["img/p07.jpg", "491d8128dd"], ["img/p08.jpg", "c312f0bd1c"], ["img/p09.jpg", "94d50c4cc0"], ["img/p10.jpg", "37929cbc22"], ["./", "a961af31e8"], ["lib/gsap.min.js", "47da594cbe"], ["manifest.json", "5e4206a84e"], ["muzyka/", "2424c91ff5"], ["muzyka/music.mp3", "45a72128fc"], ["muzyka/video.mp4", "8bcb2eaf10"], ["ochi/", "61c3ee5734"], ["serce/img/icon-180.png", "d19a88e3f3"], ["serce/img/icon-192.png", "3a672783f7"], ["serce/img/icon-512.png", "72ea9cd771"], ["serce/img/s01.jpg", "0656e7f8cd"], ["serce/img/s02.jpg", "2cc1054f21"], ["serce/img/s03.jpg", "a698fbaff8"], ["serce/img/s04.jpg", "0189539d5e"], ["serce/img/s05.jpg", "7eda540513"], ["serce/img/s06.jpg", "976dbdb506"], ["serce/img/s07.jpg", "7c0d9c30f9"], ["serce/img/s08.jpg", "87027727a7"], ["serce/img/s09.jpg", "b54897fa62"], ["serce/img/s10.jpg", "b506b1d91f"], ["serce/img/s11.jpg", "33258ed693"], ["serce/img/s12.jpg", "aa5ccbe7d9"], ["serce/img/s13.jpg", "678be8e79c"], ["serce/img/t01.jpg", "efd194fa54"], ["serce/img/t02.jpg", "42c4ef559e"], ["serce/img/t03.jpg", "29e5e96b54"], ["serce/img/t13.jpg", "e5458666c8"], ["serce/", "92eb24fee0"]];
const KEY={};for(const [u,h] of FILES)KEY[new URL(u,self.registration.scope).href]=h;
const keyOf=href=>{const h=KEY[href];return h?href+'?h='+h:null};
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(STORE);
  await Promise.all(FILES.map(async([u,h])=>{const href=new URL(u,self.registration.scope).href,k=href+'?h='+h;
    if(await c.match(k))return;
    try{const r=await fetch(new Request(href,{cache:'reload'}));if(r.ok)await c.put(k,r)}catch(err){}}));
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==STORE)await caches.delete(k);
  const c=await caches.open(STORE),keep=new Set(Object.keys(KEY).map(keyOf));
  for(const r of await c.keys())if(!keep.has(r.url))await c.delete(r);
  await self.clients.claim();for(const cl of await self.clients.matchAll())cl.postMessage({ready:true})})())});
async function ranged(req,res){const r=req.headers.get('range');if(!r||!res)return res;
  const blob=await res.blob(),len=blob.size,m=/bytes=(\d*)-(\d*)/.exec(r);
  let s=m[1]?+m[1]:0,e=m[2]?+m[2]:len-1;if(!m[1]&&m[2]){s=len-+m[2];e=len-1}e=Math.min(e,len-1);
  return new Response(blob.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||blob.type||'application/octet-stream','Content-Range':`bytes ${s}-${e}/${len}`,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
  const href=req.url.split('#')[0].split('?')[0];const k=keyOf(href);
  if(req.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(STORE);
    try{const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),3500);const net=await fetch(req,{cache:'no-store',signal:ctl.signal});clearTimeout(tm);if(net.ok){if(k)c.put(k,net.clone());return net}}catch(err){}
    return (k&&await c.match(k))||(await c.match(keyOf(new URL('./',self.registration.scope).href)))||Response.error()})());return}
  if(!k)return;
  e.respondWith((async()=>{const c=await caches.open(STORE);const hit=await c.match(k);
    if(hit)return req.headers.get('range')?ranged(req,hit):hit;
    try{const net=await fetch(req);if(net.ok&&net.status===200)c.put(k,net.clone());return net}catch(err){return Response.error()}})())});
self.addEventListener('message',async e=>{if(e.data==='status'){const c=await caches.open(STORE);let n=0;for(const u of Object.keys(KEY))if(await c.match(keyOf(u)))n++;e.source.postMessage({cached:n,total:FILES.length})}});
