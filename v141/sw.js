const name='ege162-1',root=self.registration.scope
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(name)
 await c.addAll(['index.html','app.webmanifest','192.png','512.png','a16.webp','e16.webp','i16.webp','early.webp','modern.webp','late.webp','help-login.webp','help-setup.webp','help-card.webp','help-map.webp','help-sync.webp','read162/guide.bin'].map(x=>new Request(root+x,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(!u.href.startsWith(root)||e.request.method!=='GET')return
 const file=u.pathname.slice(new URL(root).pathname.length)||'index.html'
 if(!['index.html','app.webmanifest','192.png','512.png','a16.webp','e16.webp','i16.webp','early.webp','modern.webp','late.webp','help-login.webp','help-setup.webp','help-card.webp','help-map.webp','help-sync.webp','read162/guide.bin'].includes(file))return
 e.respondWith((async()=>{
 const c=await caches.open(name)
 try{
 const r=await fetch(e.request,{cache:'no-store',signal:AbortSignal.timeout(4500)})
 if(r.ok)return r
 }catch{}
 return await c.match(root+file)||Response.error()
 })())
}
