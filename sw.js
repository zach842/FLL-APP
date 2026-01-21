const CACHE="artifact-pwa-v1";
const ASSETS=[
"./","index.html","app.js","manifest.webmanifest",
"slides/fossils.png","slides/shark-teeth.png","slides/arrowheads.png",
"slides/obsidian.png","slides/old-artifacts.png","slides/precious-stones.png"
];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});
self.addEventListener("fetch",e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
