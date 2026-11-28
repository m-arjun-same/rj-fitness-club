(function(){
"use strict";
gsap.registerPlugin(ScrollTrigger);
gsap.registerEase("osmo", function(p){return 1-Math.pow(1-p,4);});
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Lenis — reference values: lerp .165, wheelMultiplier 1.25 */
var lenis = null;
if(!reduced && typeof Lenis !== "undefined"){
  lenis = new Lenis({lerp:.165, wheelMultiplier:1.25});
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(function(t){ lenis.raf(t*1000); });
  gsap.ticker.lagSmoothing(0);
}
function scrollToTarget(sel){
  var el = document.querySelector(sel); if(!el) return;
  if(lenis) lenis.scrollTo(el, {offset:0, duration:1.1}); else el.scrollIntoView({behavior:"smooth"});
}

/* clock (IST) */
function tick(){
  try{
    var s = new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"});
    document.getElementById("clock").textContent = s + " IST";
  }catch(e){}
}
tick(); setInterval(tick, 20000);

/* intro: columns sweep + ball drop, then hero lines rise */
var introTl = gsap.timeline();
if(reduced){ gsap.set("#intro",{display:"none"}); gsap.set(".hero-title .line-in",{y:0}); }
else{
  gsap.set(".hero-title .line-in",{yPercent:110});
  introTl
    .from(".intro-grid span",{scaleY:0,duration:.6,stagger:.035,ease:"power2.inOut"})
    .to(".intro-ball",{y:"38vh",duration:.55,ease:"power2.in"},"-=.2")
    .to(".intro-ball",{scale:0,duration:.3,ease:"power1.out"})
    .to(".intro-grid span",{scaleY:0,transformOrigin:"bottom",duration:.62,stagger:.035,ease:"power2.inOut"},"-=.1")
    .to("#intro",{yPercent:-100,duration:.7,ease:"osmo",onComplete:function(){document.getElementById("intro").style.display="none";}}, "-=.25")
    .to(".hero-title .line-in",{yPercent:0,duration:1.1,stagger:.06,ease:"osmo"},"-=.45")
    .from(".hero-lead,.hero-cue,.hero-side",{y:26,opacity:0,duration:.7,stagger:.06,ease:"power1.out"},"-=.7")
    .from(".hero-img",{clipPath:"inset(100% 0 0 0)",duration:.9,ease:"osmo"},"-=.6");
}
/* loader failsafe */
setTimeout(function(){ var i=document.getElementById("intro"); if(i) i.style.display="none"; gsap.set(".hero-title .line-in",{yPercent:0}); }, 4000);

/* menu overlay — column wipe */
var menuOpen=false;
var menuTl = gsap.timeline({paused:true})
  .set("#menu",{visibility:"visible"})
  .to(".menu-cols span",{scaleY:1,duration:.55,stagger:.05,ease:"power2.inOut"})
  .from(".menu-links a",{y:60,opacity:0,duration:.6,stagger:.06,ease:"osmo"},"-=.2")
  .from(".menu-foot",{opacity:0,duration:.4},"-=.3");
function setMenu(open){
  menuOpen=open;
  document.getElementById("menu").setAttribute("aria-hidden", String(!open));
  if(open){ menuTl.timeScale(1).play(); if(lenis) lenis.stop(); }
  else{ menuTl.timeScale(1.4).reverse(); if(lenis) lenis.start(); }
}
document.getElementById("menuBtn").addEventListener("click",function(){ setMenu(true); });
document.getElementById("menuClose").addEventListener("click",function(){ setMenu(false); });
document.querySelectorAll("[data-scroll]").forEach(function(a){
  a.addEventListener("click",function(e){
    var href=a.getAttribute("href"); if(!href || href.charAt(0)!=="#") return;
    e.preventDefault(); if(menuOpen) setMenu(false);
    setTimeout(function(){ scrollToTarget(href); }, menuOpen?300:0);
  });
});

/* section reveals — each section its own arrival */
document.querySelectorAll(".sec-head").forEach(function(el){
  gsap.from(el,{y:30,opacity:0,duration:.7,ease:"power1.out",scrollTrigger:{trigger:el,start:"top 88%"}});
});
document.querySelectorAll(".sec-title").forEach(function(el){
  gsap.from(el,{y:70,opacity:0,duration:.9,ease:"osmo",scrollTrigger:{trigger:el,start:"top 88%"}});
});
/* hello statement lines + ink draw scrub */
gsap.from(".big-statement .st-line",{y:56,opacity:0,duration:.9,stagger:.08,ease:"osmo",
  scrollTrigger:{trigger:".big-statement",start:"top 82%"}});
gsap.to(".ink path",{strokeDashoffset:0,ease:"none",
  scrollTrigger:{trigger:".big-statement",start:"top 75%",end:"top 30%",scrub:true}});
gsap.from(".touch-row",{x:-46,opacity:0,duration:.7,stagger:.06,ease:"power1.out",
  scrollTrigger:{trigger:".touch-list",start:"top 85%"}});
gsap.from(".hello-bio p",{y:40,opacity:0,duration:.8,stagger:.08,ease:"osmo",
  scrollTrigger:{trigger:".hello-bio",start:"top 85%"}});
/* work cards */
document.querySelectorAll("[data-card]").forEach(function(card,i){
  gsap.from(card,{y:90,opacity:0,duration:.95,ease:"osmo",delay:(i%2)*.08,
    scrollTrigger:{trigger:card,start:"top 90%"}});
});
/* image parallax everywhere */
document.querySelectorAll("[data-parallax]").forEach(function(img){
  gsap.fromTo(img,{yPercent:-8},{yPercent:8,ease:"none",
    scrollTrigger:{trigger:img.parentElement,start:"top bottom",end:"bottom top",scrub:true}});
});
/* spec rows */
gsap.from(".spec-row",{y:36,opacity:0,duration:.7,stagger:.06,ease:"power1.out",
  scrollTrigger:{trigger:".spec-rows",start:"top 85%"}});
/* footer parallax + talk lines */
gsap.fromTo("[data-footer-in]",{y:-70},{y:0,ease:"none",
  scrollTrigger:{trigger:".footer-wrap",start:"top bottom",end:"top 30%",scrub:true}});
gsap.from(".footer-big .f-line",{yPercent:110,duration:.9,stagger:.07,ease:"osmo",
  scrollTrigger:{trigger:".footer-big",start:"top 88%"}});
document.getElementById("toTop").addEventListener("click",function(){
  if(lenis) lenis.scrollTo(0,{duration:1.2}); else window.scrollTo({top:0,behavior:"smooth"});
});

/* kern game — drag the N */
var drag = document.getElementById("kernDrag"),
    stage = document.getElementById("kernStage"),
    msg = document.getElementById("kernMsg"),
    guides = document.getElementById("kernGuides"),
    homeX = 0, curX = 0, dragging=false, startX=0;
function say(t){ msg.textContent=t; }
function setX(x){ curX=x; gsap.to(drag,{x:x,duration:.35,ease:"power1.out"}); }
drag.addEventListener("pointerdown",function(e){ dragging=true; startX=e.clientX-curX; drag.setPointerCapture(e.pointerId); });
drag.addEventListener("pointermove",function(e){ if(!dragging) return; curX=e.clientX-startX; gsap.set(drag,{x:curX}); say(Math.abs(curX)<6 ? "That N sits exactly where it should." : (curX>0 ? "Too loose. The word is falling apart." : "Too tight. Give it room to breathe.")); });
drag.addEventListener("pointerup",function(){ dragging=false; });
document.getElementById("kernMess").addEventListener("click",function(){ setX(90); say("See? One letter out, the whole word limps."); });
document.getElementById("kernBack").addEventListener("click",function(){ setX(homeX); say("That N sits exactly where it should."); });
document.getElementById("kernShow").addEventListener("click",function(){ guides.classList.toggle("on"); say(guides.classList.contains("on") ? "Baselines, cap height, x-height. That's the workings." : "Workings hidden. Still working."); });

window.addEventListener("load",function(){ ScrollTrigger.refresh(); });
})();
