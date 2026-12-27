/* דף השער נשמר בטלפון ונפתח גם בלי קליטה. בכל פתיחה נבדק ברקע אם יש דף חדש */
var C='gate-1',FILES=['./','manifest.webmanifest','favicon.png','apple-touch-icon.png','icon-192.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(FILES.map(function(x){return fetch(x,{cache:'no-store'}).then(function(r){if(r.ok)return c.put(x,r);}).catch(function(){});}));}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 var u=new URL(e.request.url),root=new URL('./',self.location).pathname;if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.indexOf(root)!==0)return;
 var nav=u.pathname===root||u.pathname===root+'index.html',key=nav?'./':e.request;if(!nav&&FILES.indexOf(u.pathname.slice(root.length))<0)return;
 var net=fetch(e.request.url.split('?')[0],{cache:'no-cache'}).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(key,k);});}return r;});
 e.waitUntil(net.catch(function(){}));
 e.respondWith(caches.open(C).then(function(c){return c.match(key);}).then(function(m){return m||net;}));});
