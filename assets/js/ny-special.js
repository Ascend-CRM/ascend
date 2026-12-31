/* New Year special: the page tour, the window that leans toward the pointer, and the cover's shy window. */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches, $=function(q,r){return [].slice.call((r||document).querySelectorAll(q));};
  /* five pages */
  var T=document.getElementById("nxTour");
  if(T){
    var tabs=$('[role=tab]',T),figs=$("figure",T),chips=$(".nx-chips button",T),now=T.querySelector(".nx-now"),flip=T.querySelector(".nx-flip"),pic=flip.querySelector("img"),src=pic.getAttribute("src"),cur=0,timer=0,touched=false,seen=false;
    var go=function(n,focus){cur=(n+tabs.length)%tabs.length;
      tabs.forEach(function(t,i){t.setAttribute("aria-selected",i===cur);t.tabIndex=i===cur?0:-1;});
      figs.forEach(function(f,i){f.dataset.o=(i-cur+figs.length)%figs.length;});
      chips.forEach(function(c){c.setAttribute("aria-pressed",cur===4&&c.dataset.p===flip.dataset.p);});
      now.textContent=tabs[cur].querySelector("span").textContent; if(focus) tabs[cur].focus(); };
    var stop=function(){touched=true;clearInterval(timer);};
    flip.dataset.p="gallery";
    tabs.forEach(function(t,i){t.addEventListener("click",function(){stop();go(i);});t.addEventListener("keydown",function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();stop();go(cur+d,true);}});});
    figs.forEach(function(f,i){f.addEventListener("click",function(){stop();if(i!==cur) go(i);else if(i===4) turn(chips[(chips.map(function(c){return c.dataset.p;}).indexOf(flip.dataset.p)+1)%chips.length]);});});
    var turn=function(c){if(flip.dataset.p===c.dataset.p){go(4);return;} flip.dataset.p=c.dataset.p;go(4);
      var set=function(){pic.src=src.replace("gallery",c.dataset.p);pic.alt=c.dataset.a;};
      if(reduce){set();return;} flip.classList.add("turn");setTimeout(function(){set();var done=function(){flip.classList.remove("turn");};if(pic.decode) pic.decode().then(done,done);else done();},270);};
    chips.forEach(function(c){c.addEventListener("click",function(){stop();turn(c);});});
    go(0);
    if(!reduce&&"IntersectionObserver" in window) new IntersectionObserver(function(es){es.forEach(function(e){clearInterval(timer);if(e.isIntersecting&&!touched){if(!seen){seen=true;chips.forEach(function(c){new Image().src=src.replace("gallery",c.dataset.p);});}timer=setInterval(function(){if(!document.hidden) go(cur+1);},3800);}});},{threshold:.45}).observe(T.querySelector(".nx-deck"));
    T.addEventListener("focusin",function(e){if(e.target.matches(":focus-visible")) stop();});
  }
  /* cover */
  var P=document.getElementById("nxPeek"),say=document.getElementById("nxSay");
  if(P){var D=P.dataset.day||"Tuesday",L=["Nice try. "+D+".","Still "+D+"."],n=0;
    P.addEventListener("click",function(){P.classList.add("duck");say.textContent=L[n++%L.length];setTimeout(function(){P.classList.remove("duck");},900);});}
})();
