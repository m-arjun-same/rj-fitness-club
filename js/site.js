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
/* hero entrance: headline lines rise, athlete charges in, cards stagger up */
if(reduced){
  gsap.set(".hero-title .line-in",{yPercent:0});
  gsap.set("#progBar",{scaleX:1});
  document.getElementById("progPct").textContent = "100%";
}else{
  gsap.set(".hero-title .line-in",{yPercent:112});
  var tl = gsap.timeline({delay:.1});
  tl.from(".hero-kicker",{y:24,opacity:0,duration:.6,ease:"power2.out"})
    .to(".hero-title .line-in",{yPercent:0,duration:1.05,stagger:.09,ease:"power4.out"},"-=.25")
    .from("#athlete",{y:150,scale:1.14,opacity:0,duration:1.15,ease:"power3.out"},"-=.75")
    .from(".hero-side",{y:36,opacity:0,duration:.7,stagger:.12,ease:"power2.out"},"-=.6")
    .from(".hero-cards .hcard",{y:64,opacity:0,duration:.8,stagger:.1,ease:"power3.out"},"-=.45")
    .to("#progBar",{scaleX:1,duration:1.3,ease:"power2.inOut",
        onUpdate:function(){ document.getElementById("progPct").textContent = Math.round(this.progress()*100)+"%"; }},"-=.7");
  document.querySelectorAll("[data-count]").forEach(function(el){
    var target = +el.getAttribute("data-count"), obj = {v:0};
    gsap.to(obj,{v:target,duration:1.3,delay:.9,ease:"power2.out",onUpdate:function(){ el.textContent = Math.round(obj.v); }});
  });
  /* hero scroll-out: athlete drifts down + shrinks, headline lifts and fades */
  gsap.to("#athlete",{yPercent:14,scale:.95,ease:"none",
    scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  gsap.to(".hero-title",{yPercent:-34,opacity:.15,ease:"none",
    scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
  gsap.to(".hero-glow",{scale:1.35,opacity:.5,ease:"none",
    scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
}
/* generic reveals */
document.querySelectorAll(".rv").forEach(function(el){
  gsap.from(el,{y:46,opacity:0,duration:.85,ease:"power3.out",
    scrollTrigger:{trigger:el,start:"top 90%"}});
});
/* ink draw */
gsap.to(".ink path",{strokeDashoffset:0,ease:"none",
  scrollTrigger:{trigger:".big-statement",start:"top 78%",end:"top 35%",scrub:true}});
gsap.from(".big-statement .st-line",{y:54,opacity:0,duration:.9,stagger:.09,ease:"power3.out",
  scrollTrigger:{trigger:".big-statement",start:"top 84%"}});
/* zones slide in from alternating sides */
gsap.utils.toArray(".rv-zone").forEach(function(zone,i){
  gsap.from(zone,{x:(i%2? 90 : -90),opacity:0,duration:1,ease:"power3.out",
    scrollTrigger:{trigger:zone,start:"top 88%"}});
});
/* steps stagger + panel grow */
gsap.from(".rv-step",{y:60,opacity:0,duration:.8,stagger:.12,ease:"power3.out",
  scrollTrigger:{trigger:".steps",start:"top 86%"}});
gsap.from(".rv-panel",{scale:.94,y:50,opacity:0,duration:1,ease:"power3.out",
  scrollTrigger:{trigger:".rv-panel",start:"top 88%"}});
/* image parallax in every section */
document.querySelectorAll("[data-parallax]").forEach(function(img){
  gsap.fromTo(img,{yPercent:-7},{yPercent:7,ease:"none",
    scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
});
/* footer parallax + big lines */
gsap.fromTo("[data-footer-in]",{y:-60},{y:0,ease:"none",
  scrollTrigger:{trigger:".footer-wrap",start:"top bottom",end:"top 30%",scrub:true}});
gsap.from(".footer-big .f-line",{yPercent:112,duration:.9,stagger:.08,ease:"power4.out",
  scrollTrigger:{trigger:".footer-big",start:"top 90%"}});
document.getElementById("toTop").addEventListener("click",function(){
  if(lenis) lenis.scrollTo(0,{duration:1.25}); else window.scrollTo({top:0,behavior:"smooth"});
});
/* nav anchor smooth scroll via lenis */
document.querySelectorAll(".nav-links a, .play-btn").forEach(function(a){
  a.addEventListener("click",function(e){
    var id = a.getAttribute("href"); if(!id || id.charAt(0) !== "#") return;
    var el = document.querySelector(id); if(!el) return;
    e.preventDefault(); if(lenis) lenis.scrollTo(el,{duration:1.15}); else el.scrollIntoView({behavior:"smooth"});
  });
});
/* menu overlay */
var menuOpen = false;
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
    var id = a.getAttribute("href"); e.preventDefault(); setMenu(false);
    setTimeout(function(){ var el=document.querySelector(id); if(el){ if(lenis) lenis.scrollTo(el,{duration:1.1}); else el.scrollIntoView({behavior:"smooth"}); } },350);
  });
});
window.addEventListener("load",function(){ ScrollTrigger.refresh(); });
})();
