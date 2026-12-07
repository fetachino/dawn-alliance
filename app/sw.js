// The service worker. It is what turns this site into an app: an installable
// window with the emblem on the shelf, and pages the member already visited
// that still open on a dead connection, which is the one thing the card needs.
//
// Nothing is made up here. The card stays on the member's own device until they
// clear it, and is never sent anywhere.

var NAME = "dawn-alliance";
var VERSION = "v1";
var SHELL = NAME + "-" + VERSION;
// The roaming copy of the pages: this one is replaced by the next version.
var PAGES = NAME + "-pages";

// The worker sits in /app/, one level below the site root, so it has to climb
// out before it caches anything: every address below is joined to the root,
// never to the folder the worker happens to live in.
var ROOT = new URL("../", self.location.href).href;
var at = function (path) {
  return new URL(path, ROOT).href;
};

var ESSENTIAL = [
  "css/main.css",
  "js/main.js",
  "js/card.js",
  "assets/emblem.svg",
  "assets/icon-192.png",
  "assets/icon-maskable-512.png",
  "site.webmanifest",
].map(at);
// The one page that has to open: the app itself.
var ENTRY = ["app/", "app/index.html"].map(at);

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches
      .open(SHELL)
      .then(function (cache) {
        return cache.addAll(ESSENTIAL.concat(ENTRY));
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (key) {
              return key !== SHELL && key !== PAGES;
            })
            .map(function (key) {
              return caches.delete(key);
            })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Search and the sitemap are computed live on the network, never cached.
  if (url.pathname.indexOf("search.json") > -1 || url.pathname.indexOf("sitemap") > -1) return;

  // A page: serve the copy we have at once, and refresh it in the background.
  if (request.mode === "navigate") {
    event.respondWith(
      caches.open(PAGES).then(function (cache) {
        return cache.match(request).then(function (cached) {
          var network = fetch(request)
            .then(function (response) {
              if (response && response.ok) cache.put(request, response.clone());
              return response;
            })
            .catch(function () {
              // Nothing on the wire. Whatever we already hold is the page,
              // whether it came from this cache or from the install.
              return cached || caches.match(request);
            });
          return cached || caches.match(request).then(function (held) {
            return held || network;
          });
        });
      })
    );
    return;
  }

  // Everything else: the shell first, then the network, then the cache again.
  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request)
        .then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(SHELL).then(function (cache) {
              cache.put(request, copy);
            });
          }
          return response;
        })
        .catch(function () {
          return caches.match(request);
        });
    })
  );
});
