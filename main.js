console.log("HealthPro Loaded");

// simple scroll animation
window.addEventListener("scroll",()=>{
document.querySelectorAll(".wc-card").forEach(el=>{
if(el.getBoundingClientRect().top < window.innerHeight){
el.style.opacity="1";
el.style.transform="translateY(0)";
}
});
});