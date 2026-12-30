const jobs = [
  {id:1,title:"Police Constable",org:"State Police Recruitment",category:"Police",location:"Telangana",qualification:"Intermediate",type:"State Govt"},
  {id:2,title:"Sub-Inspector (SI)",org:"Police Recruitment Board",category:"Police",location:"Telangana",qualification:"Graduate",type:"State Govt"},
  {id:3,title:"Probationary Officer",org:"Public Sector Bank",category:"Banking",location:"Central",qualification:"Graduate",type:"Central Govt"},
  {id:4,title:"Railway NTPC",org:"Railway Recruitment Board",category:"Railway",location:"Central",qualification:"12th / Graduate",type:"Central Govt"},
  {id:5,title:"Assistant Teacher",org:"Government Education Department",category:"Teaching",location:"Andhra Pradesh",qualification:"B.Ed / D.Ed",type:"State Govt"},
  {id:6,title:"Combined Graduate Level",org:"Staff Selection Commission",category:"Other",location:"Central",qualification:"Graduate",type:"Central Govt"}
];
const grid = document.getElementById("jobGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const stateFilter = document.getElementById("stateFilter");
let activeCategory = "All";
let saved = JSON.parse(localStorage.getItem("govtjob-saved") || "[]");
function renderJobs(){
  const q = searchInput.value.trim().toLowerCase();
  const location = stateFilter.value;
  const filtered = jobs.filter(job => {
    const matchesText = [job.title,job.org,job.category,job.qualification,job.location].join(" ").toLowerCase().includes(q);
    const matchesCategory = activeCategory === "All" || job.category === activeCategory;
    const matchesLocation = location === "all" || job.location === location;
    return matchesText && matchesCategory && matchesLocation;
  });
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "opportunity" : "opportunities"}`;
  grid.innerHTML = filtered.map(job => `
    <article class="job-card">
      <div class="job-top"><span class="job-tag">${job.type.toUpperCase()}</span>
      <button class="save-btn ${saved.includes(job.id) ? "saved" : ""}" data-save="${job.id}" aria-label="${saved.includes(job.id) ? "Remove saved job" : "Save job"}">${saved.includes(job.id) ? "★" : "☆"}</button></div>
      <h3>${job.title}</h3><div class="job-org">${job.org}</div>
      <div class="job-meta"><span>⌖ ${job.location}</span><span>▣ ${job.qualification}</span></div>
      <div class="job-bottom"><small>Example listing · Verify dates</small><a href="${portalFor(job)}" target="_blank" rel="noopener noreferrer">Official portal ↗</a></div>
    </article>`).join("");
  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}
function portalFor(job){
  if(job.category === "Other") return "https://ssc.gov.in/";
  if(job.category === "Railway") return "https://indianrailways.gov.in/";
  if(job.location === "Telangana") return "https://www.tgpsc.gov.in/";
  if(job.location === "Andhra Pradesh") return "https://psc.ap.gov.in/";
  return "https://www.ibps.in/";
}
function showToast(message){
  const toast = document.getElementById("toast");
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer = setTimeout(()=>toast.classList.remove("show"),2400);
}
document.getElementById("searchButton").addEventListener("click",renderJobs);
searchInput.addEventListener("input",renderJobs);
stateFilter.addEventListener("change",renderJobs);
document.querySelectorAll(".popular-searches button").forEach(button=>button.addEventListener("click",()=>{
  searchInput.value=button.dataset.query; renderJobs();
}));
document.getElementById("categoryTabs").addEventListener("click",event=>{
  const button=event.target.closest("[data-category]"); if(!button)return;
  activeCategory=button.dataset.category;
  document.querySelectorAll(".tab").forEach(tab=>tab.classList.toggle("active",tab===button));
  renderJobs();
});
document.querySelectorAll(".category-card").forEach(button=>button.addEventListener("click",()=>{
  activeCategory=button.dataset.pick;
  document.querySelectorAll(".tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.category===activeCategory));
  renderJobs(); document.getElementById("latest").scrollIntoView({behavior:"smooth"});
}));
grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-save]"); if(!button)return;
  const id=Number(button.dataset.save);
  saved=saved.includes(id)?saved.filter(item=>item!==id):[...saved,id];
  localStorage.setItem("govtjob-saved",JSON.stringify(saved)); renderJobs();
  showToast(saved.includes(id)?"Job saved on this device":"Job removed from saved list");
});
document.getElementById("resetButton").addEventListener("click",()=>{
  searchInput.value="";stateFilter.value="all";activeCategory="All";
  document.querySelectorAll(".tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.category==="All"));renderJobs();
});
document.getElementById("menuToggle").addEventListener("click",()=>{
  const nav=document.getElementById("mainNav");const opened=nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded",String(opened));
});
document.querySelectorAll("#mainNav a").forEach(link=>link.addEventListener("click",()=>{
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent=new Date().getFullYear();
renderJobs();