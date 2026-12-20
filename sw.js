const V='istiqamah-pwa-4.6',list=['./','./amiri-quran.woff2','./quran.js','./adhan.wav','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./manifest.webmanifest']
const base=self.registration.scope
self.addEventListener('install',e=>e.waitUntil((async()=>{
const assets=await Promise.all(list.map(async url=>{
const r=await fetch(new URL(url,base),{cache:'reload',credentials:'same-origin'})
if(!r.ok||r.redirected||(!url.endsWith('.html')&&url!=='./'&&r.headers.get('Content-Type')?.includes('text/html')))throw Error('Invalid asset '+url)
return r}))
const c=await caches.open(V)
try{await Promise.all(list.map((url,i)=>c.put(new URL(url,base),assets[i])))}catch(err){await caches.delete(V);throw err}
await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const key of await caches.keys())if(key.startsWith('istiqamah-pwa-')&&key!==V)await caches.delete(key)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url)
if(e.request.method!=='GET'||u.origin!==self.location.origin)return
let url=list.find(s=>new URL(s,base).pathname===u.pathname)
if(u.pathname===new URL(base).pathname||u.pathname===new URL('./index.html',base).pathname)url='./'
if(!url)return
e.respondWith((async()=>{
const c=await caches.open(V),r=await c.match(new URL(url,base))
if(!r)return fetch(e.request)
const range=e.request.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/)
if(range&&url.endsWith('.wav')){
const b=await r.blob(),start=Number(range[1]),end=range[2]?Math.min(Number(range[2]),b.size-1):b.size-1
if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}})
return new Response(b.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/wav','Content-Length':String(end-start+1),'Accept-Ranges':'bytes','Content-Range':'bytes '+start+'-'+end+'/'+b.size}})}
return r
})())
})
