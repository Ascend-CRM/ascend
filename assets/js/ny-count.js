/* Teaser countdown. <div class="nx-count" data-open="ISO time">. Seconds stay off when the visitor asks for less motion. */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  [].slice.call(document.querySelectorAll(".nx-count")).forEach(function(c){
    var end=Date.parse(c.dataset.open),U=[["day",86400],["hour",3600],["minute",60],["second",1]],B=[]; if(isNaN(end)) return;
    if(reduce) U.pop();
    c.innerHTML=""; U.forEach(function(u){var s=document.createElement("span"),b=document.createElement("b"),l=document.createElement("i");s.setAttribute("aria-hidden","true");s.appendChild(b);s.appendChild(l);c.appendChild(s);B.push([b,l]);});
    var id,tick=function(){
      var left=Math.floor((end-Date.now())/1000);
      if(left<=0){clearInterval(id);c.innerHTML="<p>Any minute now.</p>";c.removeAttribute("aria-label");return;}
      U.forEach(function(u,i){var n=Math.floor(left/u[1]);left-=n*u[1];if(!i) {c.firstChild.style.display=n?"":"none";c.children[1].style.border=n?"":"0";} /* last day: hours lead */
      var t=i&&n<10?"0"+n:""+n;if(B[i][0].textContent!==t){B[i][0].textContent=t;B[i][1].textContent=n===1?u[0]:u[0]+"s";}});
    };
    tick(); id=setInterval(tick,1000);
  });
})();
