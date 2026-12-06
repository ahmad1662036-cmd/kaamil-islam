const DATA_URL = "data.json";
let allItems = [];
let currentFilter = "تمام";
const list = document.getElementById("audioList");
const empty = document.getElementById("emptyState");
const search = document.getElementById("searchInput");
const count = document.getElementById("resultCount");

function normalize(s){return (s||"").toString().toLocaleLowerCase("ur").replace(/[ًٌٍَُِّْـ]/g,"").trim();}
function render(){
  const q = normalize(search.value);
  const filtered = allItems.filter(item => {
    const categoryOk = currentFilter==="تمام" || item.category===currentFilter;
    const haystack = normalize([item.title,item.speaker,item.description,item.category].join(" "));
    return categoryOk && (!q || haystack.includes(q));
  });
  list.innerHTML = "";
  count.textContent = `${filtered.length} نتائج`;
  empty.style.display = filtered.length ? "none" : "block";
  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "audio-card";
    const icon = document.createElement("div"); icon.className="audio-icon"; icon.textContent="♫";
    const info = document.createElement("div"); info.className="audio-info";
    const title = document.createElement("h3"); title.textContent=item.title || "بلا عنوان";
    const meta = document.createElement("div"); meta.className="audio-meta";
    meta.textContent=[item.category,item.speaker,item.duration].filter(Boolean).join(" • ");
    info.append(title,meta);
    if(item.audio){
      const player=document.createElement("audio"); player.controls=true; player.preload="none"; player.src=item.audio; info.append(player);
      const actions=document.createElement("div"); actions.className="card-actions";
      const download=document.createElement("a"); download.href=item.audio; download.target="_blank"; download.rel="noopener"; download.textContent="آڈیو کھولیں / ڈاؤن لوڈ";
      actions.append(download); info.append(actions);
    } else {
      const note=document.createElement("div"); note.className="audio-meta"; note.textContent="آڈیو لنک شامل ہونا باقی ہے"; info.append(note);
    }
    if(item.description){const desc=document.createElement("div");desc.className="audio-meta";desc.textContent=item.description;info.append(desc);}
    card.append(icon,info); list.append(card);
  });
}
document.getElementById("filters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-filter]"); if(!btn)return;
  currentFilter=btn.dataset.filter;
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===btn));
  render();
});
search.addEventListener("input",render);
document.getElementById("searchButton").addEventListener("click",render);
document.querySelectorAll(".stat").forEach(a=>a.addEventListener("click",()=>{currentFilter=a.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===currentFilter));render();}));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.getElementById("year").textContent=new Date().getFullYear();
fetch(DATA_URL).then(r=>r.json()).then(data=>{allItems=data.items||[];render();}).catch(()=>{count.textContent="مواد لوڈ نہیں ہو سکا";});
