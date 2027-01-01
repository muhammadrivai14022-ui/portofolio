var C='pf-v10';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(['/','/vendor.js?v=5','/app.js?v=8','/sertifikat.js?v=3'])}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(function(s){if(s.status===200){var x=s.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(r,x)}))}return s}).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}))});
