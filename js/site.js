(function(){
"use strict";
gsap.registerPlugin(ScrollTrigger);
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var lenis = null;
if(!reduced && typeof Lenis !== "undefined"){
  lenis = new Lenis({lerp:.165, wheelMultiplier:1.25});
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function(t){ lenis.raf(t*1000); });
  gsap.ticker.lagSmoothing(0);
}
function tick(){ try{ document.getElementById("clock").textContent = new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"}) + " IST"; }catch(e){} }
tick(); setInterval(tick, 20000);

/* hero entrance */
if(reduced){ gsap.set(".hero-title .line-in",{yPercent:0}); }
else{
  gsap.set(".hero-title .line-in",{yPercent:110});
  gsap.timeline()
    .to(".hero-title .line-in",{yPercent:0,duration:1.05,stagger:.07,ease:"power4.out",delay:.15})
    .from(".hero-img",{clipPath:"inset(100% 0 0 0)",duration:.95,ease:"power3.inOut"},"-=.55");
}
/* reveals — varied per section */
document.querySelectorAll(".rv").forEach(function(el){
  gsap.from(el,{y:44,opacity:0,duration:.85,ease:"power3.out",
    scrollTrigger:{trigger:el,start:"top 90%"}});
});
gsap.utils.toArray(".svc").forEach(function(row,i){
  gsap.from(row,{x:-56,opacity:0,duration:.75,delay:i*.04,ease:"power3.out",
    scrollTrigger:{trigger:row,start:"top 92%"}});
});
gsap.utils.toArray(".equip li").forEach(function(li,i){
  gsap.from(li,{y:26,opacity:0,duration:.6,delay:i*.03,ease:"power2.out",
    scrollTrigger:{trigger:li,start:"top 94%"}});
});
document.querySelectorAll("[data-parallax]").forEach(function(img){
  gsap.fromTo(img,{yPercent:-7},{yPercent:7,ease:"none",
    scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
});
gsap.fromTo("[data-footer-in]",{y:-60},{y:0,ease:"none",
  scrollTrigger:{trigger:".footer-wrap",start:"top bottom",end:"top 30%",scrub:true}});
gsap.from(".footer-big .f-line",{yPercent:110,duration:.9,stagger:.07,ease:"power4.out",
  scrollTrigger:{trigger:".footer-big",start:"top 90%"}});
document.getElementById("toTop").addEventListener("click",function(){
  if(lenis) lenis.scrollTo(0,{duration:1.2}); else window.scrollTo({top:0,behavior:"smooth"});
});
/* menu */
var menuOpen=false;
var menuTl = gsap.timeline({paused:true})
  .set("#menu",{visibility:"visible"})
  .to(".menu-cols span",{scaleY:1,duration:.5,stagger:.045,ease:"power2.inOut"})
  .from(".menu-links a",{y:54,opacity:0,duration:.55,stagger:.055,ease:"power3.out"},"-=.18")
  .from(".menu-foot",{opacity:0,duration:.35},"-=.25");
function setMenu(o){ menuOpen=o; document.getElementById("menu").setAttribute("aria-hidden",String(!o));
  if(o){ menuTl.timeScale(1).play(); if(lenis) lenis.stop(); } else { menuTl.timeScale(1.5).reverse(); if(lenis) lenis.start(); } }
document.getElementById("menuBtn").addEventListener("click",function(){ setMenu(true); });
document.getElementById("menuClose").addEventListener("click",function(){ setMenu(false); });
document.querySelectorAll(".menu-links a").forEach(function(a){
  a.addEventListener("click",function(e){
    var id=a.getAttribute("href"); e.preventDefault(); setMenu(false);
    setTimeout(function(){ var el=document.querySelector(id); if(el){ if(lenis) lenis.scrollTo(el,{duration:1.1}); else el.scrollIntoView({behavior:"smooth"}); } },350);
  });
});
window.addEventListener("load",function(){ ScrollTrigger.refresh(); });
})();
