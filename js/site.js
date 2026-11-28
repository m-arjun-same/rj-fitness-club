(function(){
"use strict";
gsap.registerPlugin(ScrollTrigger);
gsap.registerEase("osmo", function(p){return 1-Math.pow(1-p,4);});
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var lenis = null;
if(!reduced && typeof Lenis !== "undefined"){
  lenis = new Lenis({lerp:.165, wheelMultiplier:1.25});
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function(t){ lenis.raf(t*1000); });
  gsap.ticker.lagSmoothing(0);
}
function scrollToTarget(sel){
  var el=document.querySelector(sel); if(!el) return;
  if(lenis) lenis.scrollTo(el,{duration:1.1}); else el.scrollIntoView({behavior:"smooth"});
}
function tick(){
  try{ document.getElementById("clock").textContent =
    new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"}) + " IST";
  }catch(e){}
}
tick(); setInterval(tick,20000);

/* intro + hero */
if(reduced){
  gsap.set("#intro",{display:"none"});
}else{
  gsap.set(".hero-title .line-in",{yPercent:110});
  gsap.timeline()
    .from(".intro-grid span",{scaleY:0,duration:.6,stagger:.035,ease:"power2.inOut"})
    .to(".intro-ball",{y:"38vh",duration:.55,ease:"power2.in"},"-=.2")
    .to(".intro-ball",{scale:0,duration:.3,ease:"power1.out"})
    .to(".intro-grid span",{scaleY:0,transformOrigin:"bottom",duration:.62,stagger:.035,ease:"power2.inOut"},"-=.1")
    .to("#intro",{yPercent:-100,duration:.7,ease:"osmo",onComplete:function(){document.getElementById("intro").style.display="none";}}, "-=.25")
    .to(".hero-title .line-in",{yPercent:0,duration:1.1,stagger:.06,ease:"osmo"},"-=.45")
    .from(".hero-kicker,.hero-lead,.cta-pill",{y:26,opacity:0,duration:.7,stagger:.07,ease:"power1.out"},"-=.7");
}
setTimeout(function(){ var i=document.getElementById("intro"); if(i) i.style.display="none"; gsap.set(".hero-title .line-in",{yPercent:0}); },4000);

/* hero photo slow parallax */
gsap.to("[data-hero-parallax]",{yPercent:10,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
gsap.to(".hero-content",{yPercent:-6,opacity:.25,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});

/* menu */
var menuOpen=false;
var menuTl = gsap.timeline({paused:true})
  .set("#menu",{visibility:"visible"})
  .to(".menu-cols span",{scaleY:1,duration:.55,stagger:.05,ease:"power2.inOut"})
  .from(".menu-links a",{y:60,opacity:0,duration:.6,stagger:.06,ease:"osmo"},"-=.2")
  .from(".menu-foot",{opacity:0,duration:.4},"-=.3");
function setMenu(open){
  menuOpen=open;
  document.getElementById("menu").setAttribute("aria-hidden",String(!open));
  if(open){ menuTl.timeScale(1).play(); if(lenis) lenis.stop(); }
  else{ menuTl.timeScale(1.4).reverse(); if(lenis) lenis.start(); }
}
document.getElementById("menuBtn").addEventListener("click",function(){ setMenu(true); });
document.getElementById("menuClose").addEventListener("click",function(){ setMenu(false); });
document.querySelectorAll("[data-scroll]").forEach(function(a){
  a.addEventListener("click",function(e){
    var href=a.getAttribute("href"); if(!href||href.charAt(0)!=="#") return;
    e.preventDefault(); var was=menuOpen; if(was) setMenu(false);
    setTimeout(function(){ scrollToTarget(href); }, was?300:0);
  });
});

/* reveals — different arrival per section */
document.querySelectorAll(".sec-head").forEach(function(el){
  gsap.from(el,{y:30,opacity:0,duration:.7,ease:"power1.out",scrollTrigger:{trigger:el,start:"top 88%"}});
});
document.querySelectorAll(".sec-title").forEach(function(el){
  gsap.from(el,{y:70,opacity:0,duration:.9,ease:"osmo",scrollTrigger:{trigger:el,start:"top 88%"}});
});
gsap.from(".fact",{y:44,opacity:0,duration:.7,stagger:.07,ease:"power1.out",scrollTrigger:{trigger:".facts",start:"top 92%"}});
gsap.from(".big-statement .st-line",{y:56,opacity:0,duration:.9,stagger:.08,ease:"osmo",scrollTrigger:{trigger:".big-statement",start:"top 82%"}});
gsap.to(".ink path",{strokeDashoffset:0,ease:"none",scrollTrigger:{trigger:".big-statement",start:"top 75%",end:"top 30%",scrub:true}});
gsap.from(".club-text p",{y:40,opacity:0,duration:.8,stagger:.09,ease:"osmo",scrollTrigger:{trigger:".club-text",start:"top 85%"}});
document.querySelectorAll(".zone").forEach(function(z,i){
  gsap.from(z.querySelector(".zone-img"),{clipPath:"inset(0 0 100% 0)",duration:1,ease:"osmo",scrollTrigger:{trigger:z,start:"top 82%"}});
  gsap.from(z.querySelector(".zone-text"),{x:(i%2? 50:-50),opacity:0,duration:.9,ease:"osmo",scrollTrigger:{trigger:z,start:"top 82%"}});
});
gsap.from(".g-item",{y:70,opacity:0,duration:.85,stagger:.07,ease:"osmo",scrollTrigger:{trigger:".gallery",start:"top 85%"}});
gsap.from(".step",{y:50,opacity:0,duration:.8,stagger:.09,ease:"osmo",scrollTrigger:{trigger:".steps",start:"top 85%"}});
gsap.from(".join-panel",{y:80,opacity:0,duration:.95,ease:"osmo",scrollTrigger:{trigger:".join-panel",start:"top 88%"}});
/* parallax on all content images */
document.querySelectorAll("[data-parallax]").forEach(function(img){
  gsap.fromTo(img,{yPercent:-7},{yPercent:7,ease:"none",scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
});
/* footer */
gsap.fromTo("[data-footer-in]",{y:-70},{y:0,ease:"none",scrollTrigger:{trigger:".footer-wrap",start:"top bottom",end:"top 30%",scrub:true}});
gsap.from(".footer-big .f-line",{yPercent:110,duration:.9,stagger:.07,ease:"osmo",scrollTrigger:{trigger:".footer-big",start:"top 88%"}});
document.getElementById("toTop").addEventListener("click",function(){
  if(lenis) lenis.scrollTo(0,{duration:1.2}); else window.scrollTo({top:0,behavior:"smooth"});
});
window.addEventListener("load",function(){ ScrollTrigger.refresh(); });
})();
