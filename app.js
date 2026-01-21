const pages={
fossils:{title:"Fossils",src:"slides/fossils.png"},
sharkTeeth:{title:"Shark Teeth",src:"slides/shark-teeth.png"},
arrowheads:{title:"Arrowheads",src:"slides/arrowheads.png"},
obsidian:{title:"Obsidian",src:"slides/obsidian.png"},
oldArtifacts:{title:"Old Artifacts",src:"slides/old-artifacts.png"},
preciousStones:{title:"Precious Stones",src:"slides/precious-stones.png"}
};

const home=document.getElementById("home");
const viewer=document.getElementById("viewer");
const img=document.getElementById("img");
const title=document.getElementById("title");

document.querySelectorAll("button[data-key]").forEach(b=>{
  b.onclick=()=>{
    const p=pages[b.dataset.key];
    img.src=p.src;
    title.textContent=p.title;
    home.style.display="none";
    viewer.style.display="block";
  }
});

document.getElementById("back").onclick=()=>{
  viewer.style.display="none";
  home.style.display="block";
};

if("serviceWorker"in navigator){
  navigator.serviceWorker.register("sw.js");
}
