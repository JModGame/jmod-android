const V='jmod-app-5d626ea16f',M='jmod-media-df4c9213';
const APP=['./','index.html','manifest.json'];
const MEDIA=['icon-192.png','icon-512.png','aud/menu.mp3','aud/mtn.mp3','aud/gy.mp3','aud/city.mp3','aud/afraid.mp3','aud/siren.mp3'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const a=await caches.open(V);await Promise.allSettled(APP.map(u=>a.add(new Request(u,{cache:'reload'}))));const m=await caches.open(M);await Promise.allSettled(MEDIA.map(async u=>{if(!(await m.match(u)))await m.add(new Request(u,{cache:'reload'}))}))})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==M).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function rangeResp(r){const m=await caches.match(r.url,{ignoreSearch:true});if(!m)return fetch(r);const b=await m.blob();const mm=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'');let s=mm&&mm[1]?+mm[1]:0,e=mm&&mm[2]?+mm[2]:b.size-1;e=Math.min(e,b.size-1);return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+s+'-'+e+'/'+b.size,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.headers.has('range')){e.respondWith(rangeResp(r));return}
 if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){e.respondWith(Promise.race([fetch(r.url,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(j,3500))]).then(res=>{const c=res.clone();caches.open(V).then(ca=>ca.put('index.html',c));return res}).catch(()=>caches.match('index.html').then(m=>m||caches.match('./'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(M).then(ca=>ca.put(r,c))}return res})))});
