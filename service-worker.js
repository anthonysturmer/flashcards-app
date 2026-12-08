const version = 2;
const cachename = 'flashcards-cache-v' + version;


const arquivos = [
    "./",
    "./index.html",
    "./script.js",
    "./styles.css",
    "./flashcards.json",
    "./manifest.json",
    "./icone192.png",
    "./icone512.png",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js",
    "https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"
];

self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(cachename).then(function(cache) {
            return cache.addAll(arquivos);
        })
    );
});


self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(
                keys.filter(function(key) {
                    return key.startsWith('flashcards-cache-v') &&
                           key !== cachename;
                }).map(function(key) {
                    return caches.delete(key);
                })
            );
        })
    );
});

self.addEventListener('fetch', function(event) {

    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.match(event.request).then(function(response) {

            if (response !== undefined) {
                return response;
            }

            return fetch(event.request).then(function(response) {

                if (response.ok) {

                    let responseClone = response.clone();

                    return caches.open(cachename).then(function(cache) {
                        return cache.put(event.request, responseClone);
                    }).then(function() {
                        return response;
                    });
                }

                return response;

            }).catch(function() {

                if (event.request.mode === 'navigate') {
                    return caches.match('./index.html');
                }

                return Response.error();
            });
        })
    );
});