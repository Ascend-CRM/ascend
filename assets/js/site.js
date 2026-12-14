/* Ascend CRM site script. Generated from the approved concept (v89, Nov 17 2026). */
(function(){
  var root=document.querySelector(".asc"); root.classList.add("js");
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav=document.getElementById("ascNav"), menu=document.getElementById("ascMenu");
  /* each page sets <body data-page="..."> (home, crm, meta, websites, about, schedule) */
  var current=document.body.getAttribute("data-page")||"home";
  /* in-page anchors (#how, #pains, #crm-features) scroll smoothly */
  document.addEventListener("click",function(e){
    var a=e.target.closest("a[href]"); if(!a) return;
    var h=a.getAttribute("href");
    if(h.charAt(0)==="#" && h.length>1){
      var t=document.getElementById(h.slice(1));
      if(t){e.preventDefault(); nav.classList.remove("open"); menu.setAttribute("aria-expanded","false"); t.scrollIntoView({behavior:reduce?"auto":"smooth"});}
    }
  });
  menu.addEventListener("click",function(){var o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o?"true":"false");});

  /* Meta chain: light the steps one by one, then land on Customer converts */
  if("IntersectionObserver" in window && !reduce){
    [].slice.call(document.querySelectorAll(".cvc")).forEach(function(c){
      c.classList.add("arm");
      var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("go");o.unobserve(e.target);}});},{threshold:.6});
      o.observe(c);
    });
  }
  /* scroll reveal (transform only, content always visible) */
  var rv=[].slice.call(document.querySelectorAll(".asc .rv"));
  if("IntersectionObserver" in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{rootMargin:"0px 0px -6% 0px",threshold:.06});
    rv.forEach(function(el){io.observe(el);});
  } else rv.forEach(function(el){el.classList.add("in");});

  /* per-page mountain scenes, drawn once on load */
  (function(){
    var NS="http://www.w3.org/2000/svg", W=1440, H=600;
    function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
    function ridge(R,base,peaks,rough,step){
      var n=Math.ceil((W+160)/step)+1, pts=[], nz=[0], i, k;
      // midpoint-ish noise via summed sines with random phases
      var ph=[R()*6.3,R()*6.3,R()*6.3,R()*6.3];
      for(i=0;i<n;i++){
        var x=-80+i*step, y=base;
        peaks.forEach(function(p){var d=Math.abs(x-p[0])/p[2]; if(d<1) y-=p[1]*Math.pow(1-d,1.7);});
        y-=rough*(Math.sin(x/61+ph[0])*.55+Math.sin(x/29+ph[1])*.3+Math.sin(x/13+ph[2])*.12)+(R()-.5)*rough*.28;
        pts.push([x,H-(H-y)*.66]);
      }
      return pts;
    }
    function top(pts){var m=pts[0];pts.forEach(function(p){if(p[1]<m[1])m=p;});return m;}
    function d(pts,close){var s="M"+pts.map(function(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}).join(" L"); return close?s+" L"+(W+80)+" 900 L-80 900Z":s;}
    function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
    function grad(defs,id,c1,c2,o1,o2){var g=el("linearGradient",{id:id,x1:0,y1:0,x2:0,y2:1},defs);el("stop",{offset:"0","stop-color":c1,"stop-opacity":o1==null?1:o1},g);el("stop",{offset:"1","stop-color":c2,"stop-opacity":o2==null?1:o2},g);}
    var cfg={
      home:{seed:11,sky:[930,250,"#10D9CF"],layers:[[300,[[260,120,300],[760,190,330],[1180,140,300]],18],[360,[[120,90,260],[600,150,300],[1000,120,280],[1380,110,260]],16],[430,[[340,110,320],[880,100,300],[1260,90,260]],12],[500,[[160,70,260],[700,60,300],[1200,80,280]],10],[560,[[480,40,300],[1060,46,300]],6]],lit:1,climb:true,climbTo:0,flag:true,stars:70},
      crm:{seed:27,sky:[296,172,"#448DE5"],moon:[300,170],layers:[[310,[[420,150,300],[980,170,330]],16],[380,[[200,110,280],[700,140,280],[1240,120,300]],14],[450,[[520,90,300],[1040,100,260]],11],[510,[[260,60,260],[860,70,300],[1360,60,240]],8],[565,[[640,34,320],[1200,40,300]],6]],lit:2,nodes:true,ph:"xMin"},
      meta:{seed:5,stars:110,aurora:true,layers:[[300,[[230,150,220],[640,210,240],[900,170,200],[1250,190,230]],20],[380,[[80,120,200],[460,150,230],[820,130,210],[1160,150,220],[1440,110,200]],17],[450,[[300,100,240],[720,90,220],[1080,110,240]],13],[515,[[140,60,220],[600,70,260],[1300,70,220]],9],[568,[[860,36,300]],6]],lit:0},
      websites:{seed:43,sky:[720,230,"#10D9CF"],lake:468,layers:[[330,[[300,130,320],[720,190,300],[1150,150,320]],16],[400,[[120,90,260],[520,120,280],[960,110,280],[1360,100,260]],13],[455,[[300,50,300],[860,46,320],[1300,40,260]],8]],lit:1},
      about:{seed:71,moon:[1120,150],sky:[1116,152,"#448DE5"],layers:[[320,[[200,90,260],[1260,110,280]],14],[400,[[730,300,430],[150,90,240],[1350,100,240]],12],[470,[[360,80,300],[1100,90,300]],10],[530,[[180,50,260],[760,40,300],[1280,60,260]],8],[575,[[560,30,300],[1000,26,300]],5]],lit:1,flag:true,trail:true}
    };
    var cols=[["#1E2B86","#0D1352",.55],["#18227A","#0B1049",.8],["#111A63","#080C3B",.95],["#0A0F4A","#05082C",1],["#05071C","#020312",1]];
    var fits=[];
    document.querySelectorAll(".mtn[data-scene]").forEach(function(box){
      var lgs=[];
      var name=box.dataset.scene, c=cfg[name]; if(!c) return;
      var R=rng(c.seed), id="m"+name, svg=el("svg",{viewBox:"0 0 "+W+" "+H,preserveAspectRatio:"xMidYMax slice"}), defs=el("defs",{},svg);
      var L=c.layers.length, ci=function(i){return cols[Math.min(cols.length-1,Math.round(i*(cols.length-1)/(L-1)))];};
      el("filter",{id:id+"b",x:"-20%",y:"-50%",width:"140%",height:"200%"},defs).appendChild(el("feGaussianBlur",{stdDeviation:"18"}));
      el("filter",{id:id+"s",x:"-50%",y:"-50%",width:"200%",height:"200%"},defs).appendChild(el("feGaussianBlur",{stdDeviation:"3"}));
      var mg=el("linearGradient",{id:id+"mist",x1:0,y1:0,x2:0,y2:1},defs);[["0",0],[".55",.13],["1",0]].forEach(function(q){el("stop",{offset:q[0],"stop-color":"#9FB6FF","stop-opacity":q[1]},mg);});
      // sky glow
      if(c.sky){var rg=el("radialGradient",{id:id+"sun"},defs);el("stop",{offset:"0","stop-color":c.sky[2],"stop-opacity":".55"},rg);el("stop",{offset:".35","stop-color":c.sky[2],"stop-opacity":".18"},rg);el("stop",{offset:"1","stop-color":c.sky[2],"stop-opacity":"0"},rg);
        el("circle",{cx:c.sky[0],cy:c.sky[1],r:"360",fill:"url(#"+id+"sun)",class:"glow"},svg);}
      if(c.moon){(function(){var mx=c.moon[0],my=c.moon[1],mr=22;var hg=el("radialGradient",{id:id+"mh"},defs);el("stop",{offset:"0","stop-color":"#EAF2FF","stop-opacity":".22"},hg);el("stop",{offset:".45","stop-color":"#EAF2FF","stop-opacity":".07"},hg);el("stop",{offset:"1","stop-color":"#EAF2FF","stop-opacity":"0"},hg);var mo=el("g",{"class":"moon"},svg);el("circle",{cx:mx,cy:my,r:"90",fill:"url(#"+id+"mh)"},mo);var dx=11,dy=-7,dd=Math.sqrt(dx*dx+dy*dy),ux=dx/dd,uy=dy/dd,a=dd/2,h=Math.sqrt(mr*mr-a*a),p1x=mx+ux*a-uy*h,p1y=my+uy*a+ux*h,p2x=mx+ux*a+uy*h,p2y=my+uy*a-ux*h;el("path",{d:"M"+p1x.toFixed(2)+" "+p1y.toFixed(2)+"A"+mr+" "+mr+" 0 1 1 "+p2x.toFixed(2)+" "+p2y.toFixed(2)+"A"+mr+" "+mr+" 0 0 0 "+p1x.toFixed(2)+" "+p1y.toFixed(2)+"Z",fill:"#EEF4FF",opacity:".93"},mo);})();}
      if(c.stars){var sg=el("g",{class:"stars"},svg);for(var s=0;s<c.stars;s++){el("circle",{cx:(R()*W).toFixed(0),cy:(R()*330).toFixed(0),r:(R()*1.3+.3).toFixed(2),fill:"#fff",style:"animation-delay:"+(R()*5).toFixed(2)+"s;opacity:"+(R()*.6+.2).toFixed(2)},sg);}}
      if(c.aurora){var ag=el("linearGradient",{id:id+"au",x1:0,y1:0,x2:1,y2:0},defs);[["0","#10D9CF",0],[".3","#10D9CF",.5],[".6","#448DE5",.45],["1","#155EEF",0]].forEach(function(q){el("stop",{offset:q[0],"stop-color":q[1],"stop-opacity":q[2]},ag);});
        var au=el("g",{class:"aurora",filter:"url(#"+id+"b)"},svg);
        el("path",{d:"M-60 210 C 220 120, 420 260, 700 170 S 1180 90, 1500 190 L1500 240 C 1180 150, 980 290, 700 230 S 260 190, -60 270Z",fill:"url(#"+id+"au)"},au);
        el("path",{d:"M-60 150 C 300 90, 520 200, 820 120 S 1260 60, 1500 130 L1500 160 C 1260 100, 1020 200, 820 160 S 300 140, -60 190Z",fill:"url(#"+id+"au)",opacity:".6"},au);}
      var hi=null, layerPts=[];
      c.layers.forEach(function(ly,i){
        var pts=ridge(R,ly[0]-64*Math.pow(i/(L-1),1.4),ly[1],ly[2],i<2?10:14); layerPts.push(pts);
        var col=ci(i), g=el("g",{"data-par":(.07-i*.016).toFixed(3),class:"ly"},svg); lgs.push(g);
        grad(defs,id+"l"+i,col[0],col[1]);
        if(c.lake&&i===L-1){} 
        el("path",{d:d(pts,true),fill:"url(#"+id+"l"+i+")",opacity:col[2]},g);
        el("path",{d:d(pts),fill:"none",stroke:i===c.lit?"#10D9CF":"#8FB0FF","stroke-opacity":i===c.lit?".5":(.16-i*.03).toFixed(2),"stroke-width":i===c.lit?"1.4":"1",class:i===c.lit?"rim":""},g);
        if(i<L-1){var my=ly[0]+30; el("rect",{x:"-80",y:(my-70),width:W+160,height:"120",fill:"url(#"+id+"mist)",class:"mist",style:"animation-delay:-"+(i*7)+"s"},g);}
        if(i===(c.climbTo!=null?c.climbTo:1)&&(c.climb||c.nodes||c.flag)) hi=top(pts);
      });
      // lake reflection
      if(c.lake){
        var y0=c.lake, lg=el("g",{"data-par":"0",class:"ly"},svg);
        grad(defs,id+"w","#0B1150","#02030F");grad(defs,id+"wf","#02030F","#02030F",0,.9);
        el("rect",{x:"-80",y:y0,width:W+160,height:H-y0+300,fill:"url(#"+id+"w)"},lg);
        var cp=el("clipPath",{id:id+"cl"},defs); el("rect",{x:"-80",y:y0,width:W+160,height:"400"},cp);
        var rf=el("g",{transform:"translate(0,"+(2*y0)+") scale(1,-1)"},el("g",{"clip-path":"url(#"+id+"cl)",opacity:".6"},lg));
        layerPts.forEach(function(pts,i){el("path",{d:d(pts,true),fill:"url(#"+id+"l"+i+")"},rf);});
        el("rect",{x:"-80",y:y0,width:W+160,height:H-y0+40,fill:"url(#"+id+"wf)"},lg);el("rect",{x:"-80",y:y0,width:W+160,height:"2",fill:"#10D9CF",opacity:".22",filter:"url(#"+id+"s)"},lg);
        var sh=el("g",{class:"shimmer"},lg); for(var w=0;w<22;w++){var wy=y0+10+Math.pow(R(),1.6)*(H-y0-20), ww=24+R()*90; el("rect",{x:(R()*W).toFixed(0),y:wy.toFixed(0),width:ww.toFixed(0),height:"1.4",rx:".7",fill:w%3?"#8FB0FF":"#10D9CF",style:"animation-delay:"+(R()*4).toFixed(2)+"s"},sh);}
      }
      // climb line, trail, nodes, flag
      if(hi&&(c.climb||c.nodes||c.trail)){
        if(c.climb) hi=[hi[0],hi[1]+11];
        var sx=c.trail?520:60, sy=H+10, path;
        if(c.trail){var px=hi[0],py=hi[1];path="M"+sx+" "+sy+" L"+(px-150)+" "+(py+210)+" L"+(px+60)+" "+(py+150)+" L"+(px-70)+" "+(py+95)+" L"+(px+30)+" "+(py+45)+" L"+px+" "+(py+4);}
        else{var B=[[sx,sy],[sx+320,sy-50],[hi[0]-240,hi[1]+110],[hi[0],hi[1]+2]];path="M"+B[0]+" C "+B[1]+" "+B[2]+" "+B[3];}
        function bz(t){var u=1-t;return [0,1].map(function(k){return u*u*u*B[0][k]+3*u*u*t*B[1][k]+3*u*t*t*B[2][k]+t*t*t*B[3][k];});}
        var cg=el("g",{"data-par":(.07-(c.climbTo!=null?c.climbTo:1)*.016).toFixed(3),class:"ly"},svg); cg._parRef=lgs[c.climbTo!=null?c.climbTo:1];
        el("path",{d:path,fill:"none",stroke:"url(#ascG)","stroke-width":c.trail?"2":"2.6","stroke-dasharray":c.trail?"2 9":"none","stroke-linecap":"round",filter:"url(#ascGlow)",class:"climb"+(c.trail?" dots":"")},cg);
        if(c.nodes){[.22,.42,.6,.78].forEach(function(t,k){var q=bz(t), nx=q[0], ny=q[1]; el("circle",{cx:nx.toFixed(0),cy:ny.toFixed(0),r:"5",fill:"#07092E",stroke:"#10D9CF","stroke-width":"2",class:"node",style:"animation-delay:"+(k*.4)+"s"},cg);});}
        el("circle",{cx:hi[0],cy:hi[1],r:"5",fill:"#fff",class:"beacon"},cg);
        el("circle",{cx:hi[0],cy:hi[1],r:"5",fill:"none",stroke:"#10D9CF","stroke-width":"2",class:"pulse"},cg);
        if(c.flag&&c.climb){var sgl=el("radialGradient",{id:id+"sg"},defs);el("stop",{offset:"0","stop-color":"#10D9CF","stop-opacity":".55"},sgl);el("stop",{offset:"1","stop-color":"#10D9CF","stop-opacity":"0"},sgl);el("circle",{cx:hi[0],cy:hi[1],r:"70",fill:"url(#"+id+"sg)",class:"beacon summit"},cg);}
        if(c.flag){var fg=el("g",{transform:"translate("+hi[0]+" "+hi[1]+")","class":"beacon"},cg);el("line",{x1:0,y1:0,x2:0,y2:-46,stroke:"#EAF2FF","stroke-width":"2"},fg);el("path",{d:"M1 -46 L34 -38 L1 -29Z",fill:"#10D9CF",class:"flag"},fg);}
      }
      box.appendChild(svg);
      if(hi&&(c.flag||c.climb||c.nodes||c.trail)) fits.push({box:box,y:c.flag?hi[1]-50:hi[1]-10});
      if(c.ph){var fit=function(){svg.setAttribute("preserveAspectRatio",(window.innerWidth<700?c.ph:"xMid")+"YMax slice");};fit();window.addEventListener("resize",fit);}
    });
    /* keep every summit flag or beacon below the CTA button, with room around it, at any width */
    function fitMtn(){fits.forEach(function(f){
      var sec=f.box.parentNode, act=sec&&sec.querySelector(".cta-in"); if(!act||act.parentNode!==sec) return;
      sec.style.removeProperty("padding-bottom");
      for(var k=0;k<6;k++){
        var bw=f.box.clientWidth, bh=f.box.clientHeight; if(!bw||!bh) return;
        var s=Math.max(bw/W,bh/H), need=(H-f.y)*s+56, have=sec.clientHeight-(act.offsetTop+act.offsetHeight);
        if(have>=need-1) return;
        var pb=parseFloat(getComputedStyle(sec).paddingBottom)||0;
        sec.style.setProperty("padding-bottom",Math.ceil(pb+need-have)+"px","important");
      }
    });}
    window.ascFitMtn=fitMtn; fitMtn();
    window.addEventListener("resize",fitMtn); window.addEventListener("load",fitMtn);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fitMtn);
    if("IntersectionObserver" in window){
      var mio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle("go",e.isIntersecting);});},{threshold:.15});
      document.querySelectorAll(".mtn").forEach(function(m){mio.observe(m);});
    } else document.querySelectorAll(".mtn").forEach(function(m){m.classList.add("go");});
  })();

  /* parallax + scroll story */
  var par=[].slice.call(document.querySelectorAll("[data-par]"));
  var sSteps=[].slice.call(document.querySelectorAll("#ascStory .sstep")), screens=[].slice.call(document.querySelectorAll(".story-phone .screen")), sOn=0;
  try{ sSteps.forEach(function(st,k){ if(!screens[k]) return; var m=document.createElement("div"); m.className="mini"; m.setAttribute("aria-hidden","true"); m.innerHTML='<div class="notch"></div>'; var c=screens[k].cloneNode(true); c.classList.remove("past"); c.classList.add("on"); m.appendChild(c); st.appendChild(m); }); }catch(e){}
  function setScreen(n){
    if(n===sOn) return; sOn=n;
    try{
      sSteps.forEach(function(s,k){s.classList.toggle("on",k===n);});
      screens.forEach(function(s,k){s.classList.toggle("on",k===n);s.classList.toggle("past",k<n);});
    }catch(e){}
  }
  var ticking=false;
  function onScroll(){
    ticking=false;
    var vh=window.innerHeight;
    if(!reduce){
      par.forEach(function(el){
        if(el._parRef) return;
        if(el.offsetParent===null&&!(el instanceof SVGElement)) return;
        var r=el.getBoundingClientRect(); if(!r.height||r.bottom<-300||r.top>vh+300) return;
        var c=(r.top+r.height/2-vh/2)*parseFloat(el.dataset.par); el._c=c;
        el.style.transform="translate3d(0,"+c.toFixed(1)+"px,0)";
      });
      /* a summit flag or beacon moves exactly with the ridge it stands on */
      par.forEach(function(el){if(el._parRef&&el._parRef._c!=null) el.style.transform="translate3d(0,"+el._parRef._c.toFixed(1)+"px,0)";});
    }
    if(current==="home"&&sSteps.length){
      var line=vh*(window.innerWidth<900?.74:.55), n=0;
      sSteps.forEach(function(s,k){if(s.getBoundingClientRect().top<line) n=k;});
      setScreen(n);
    }
  }
  window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
  window.addEventListener("resize",onScroll);

  /* hero lead path */
  var steps=[].slice.call(document.querySelectorAll("#ascSteps .step")), fill=document.getElementById("ascFill"), clock=document.getElementById("ascClock");
  var times=[0,0,5,30,47], i=0;
  function paint(){
    if(!steps.length||!fill) return;
    steps.forEach(function(s,k){s.classList.toggle("on",k<=i);});
    var a=steps[0], b=steps[i];
    fill.style.height=Math.max(0,(b.offsetTop+b.offsetHeight/2-(a.offsetTop+a.offsetHeight/2)))+"px";
    var t=times[i]; clock.textContent="00:"+(t<10?"0":"")+t;
  }
  var seq=[0,1,2,3,4,4,4], k=0;
  if(reduce){i=steps.length-1;paint();}
  else{paint(); setInterval(function(){k=(k+1)%seq.length; i=seq[k]; paint();},1300);}
  window.addEventListener("resize",paint);

  /* before / after toggle */
  var ba={before:["Missed calls go to voicemail, then to the next company on Google.","Old leads sit cold in a spreadsheet.","Reviews and referrals stay flat."],after:["Every call and message gets answered, day or night.","Old leads get reactivated automatically.","Reviews and referrals come in after every finished job."]};
  var baEl=document.getElementById("ascBA");
  function setBA(m){
    if(!baEl) return;
    baEl.className="ba-list "+m;
    baEl.innerHTML=ba[m].map(function(t){return '<li><span class="mk" aria-hidden="true">'+(m==="after"?"✓":"✕")+'</span><span>'+t+'</span></li>';}).join("");
    document.querySelectorAll("[data-ba]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.ba===m));});
  }
  document.querySelectorAll("[data-ba]").forEach(function(b){b.addEventListener("click",function(){setBA(b.dataset.ba);});});
  setBA("after");

  /* trades rail arrows */
  var rail=document.getElementById("ascRail");
  if(rail)
  document.querySelectorAll("[data-rail]").forEach(function(b){b.addEventListener("click",function(){rail.scrollBy({left:(+b.dataset.rail)*Math.min(640,rail.clientWidth*.8),behavior:reduce?"auto":"smooth"});});});

  /* testimonial carousel */
  if(document.getElementById("ascQ")){
  var qt=document.getElementById("ascQ"), qd=document.getElementById("ascQDots"), qn=qt.children.length, qi=0;
  qd.innerHTML=Array.prototype.map.call(qt.children,function(_,n){return '<button type="button" aria-label="Review '+(n+1)+'" data-qd="'+n+'"></button>';}).join("");
  function setQ(n){qi=(n+qn)%qn; qt.style.transform="translateX(-"+(qi*100)+"%)"; qd.querySelectorAll("button").forEach(function(b,m){b.setAttribute("aria-current",String(m===qi));});}
  document.querySelectorAll("[data-q]").forEach(function(b){b.addEventListener("click",function(){setQ(qi+(+b.dataset.q));});});
  qd.addEventListener("click",function(e){var b=e.target.closest("button");if(b)setQ(+b.dataset.qd);});
  setQ(0);
  }

  /* flywheel: a dot travels the ring, lighting each stage as it passes */
  (function(){
    var fw=document.querySelector(".flywheel"); if(!fw) return;
    var nodes=[].slice.call(fw.querySelectorAll(".fnode")), fl=[].slice.call(document.querySelectorAll("#ascFlyList li"));
    var trails=[].slice.call(fw.querySelectorAll(".trail")), dot=fw.querySelector(".fdot"), hin=fw.querySelector(".hin");
    var hk=hin.querySelector(".hk"), hv=hin.querySelector(".hv"), hc=hin.querySelector(".hc");
    var C=2*Math.PI*170, LOOP=14000, ang=0, last=-1, holdUntil=0, prev=0, cnt=0;
    var data=[["Capture","24/7","every lead answered",null],["Reactivate","Revive","old leads back in conversation",null],["Build trust","Reviews","asked for after every job",null],["Multiply","Referrals","happy customers send the next ones",null]];
    trails.forEach(function(t){var len=(+t.dataset.t)/360*C; t.setAttribute("stroke-dasharray",len.toFixed(1)+" "+C.toFixed(1));});
    function count(d){
      if(d[3]===null){hv.textContent=d[1];return;}
      var to=parseFloat(d[1]), t0=performance.now(), my=++cnt;
      if(reduce){hv.textContent=d[1];return;}
      (function step(t){if(my!==cnt) return; var k=Math.min(1,(t-t0)/900), e=1-Math.pow(1-k,3); hv.textContent=(to*e).toFixed(d[3]); if(k<1) requestAnimationFrame(step);})(t0);
    }
    function stage(n){
      if(n===last) return; last=n;
      nodes.forEach(function(x,m){x.classList.toggle("on",m===n);});
      fl.forEach(function(x,m){x.classList.toggle("on",m===n);});
      hin.classList.add("swap");
      setTimeout(function(){var d=data[n]; hk.textContent=d[0]; hc.textContent=d[2]; count(d); hin.classList.remove("swap");},reduce?0:220);
    }
    function draw(){
      var r=ang*Math.PI/180;
      dot.setAttribute("cx",(220+170*Math.sin(r)).toFixed(1)); dot.setAttribute("cy",(220-170*Math.cos(r)).toFixed(1));
      trails.forEach(function(t){t.setAttribute("transform","rotate("+(ang-(+t.dataset.t)-90).toFixed(2)+" 220 220)");});
      stage(Math.floor((((ang%360)+360)%360+2)/90)%4);
    }
    function jump(m){ang=90*m+0.5; holdUntil=performance.now()+4000; draw();}
    fl.forEach(function(x,m){x.addEventListener("mouseenter",function(){jump(m);}); x.addEventListener("click",function(){jump(m);});});
    draw();
    if(reduce) return;
    (function tick(t){
      var dt=prev?Math.min(64,t-prev):0; prev=t;
      if(current==="crm" && t>holdUntil){ang=(ang+dt/LOOP*360)%360; draw();}
      requestAnimationFrame(tick);
    })(performance.now());
  })();

  /* meta: live ping over the ads */
  var ping=document.getElementById("ascPing"), pingMsgs=[["New lead from Instagram","Furnace repair &middot; texted back"],["Booked from Facebook","Spring cleanup &middot; Sat 9 AM"],["New lead from Instagram","Roof inspection &middot; texted back"],["Review left","&#9733;&#9733;&#9733;&#9733;&#9733; &middot; after Tuesday’s job"]], pk=0;
  if(ping&&!reduce) setInterval(function(){
    if(current!=="meta") return;
    ping.classList.add("out");
    setTimeout(function(){pk=(pk+1)%pingMsgs.length; ping.querySelector("b").textContent=pingMsgs[pk][0].replace(/&middot;/g,"·"); ping.querySelector("span:not(.c)").innerHTML=pingMsgs[pk][1]; ping.classList.remove("out");},480);
  },3600);

  /* meta: pick your pain */
  var pBox=document.getElementById("ascPains");
  if(pBox){
    var pT=[].slice.call(pBox.querySelectorAll('[role="tab"]')), pP=[].slice.call(pBox.querySelectorAll('[role="tabpanel"]')), pBar=pBox.querySelector(".pprog"), pOn=0, pAuto=!reduce, pTimer=null;
    function setPain(n,focus){
      pOn=(n+pT.length)%pT.length;
      pT.forEach(function(b,k){b.setAttribute("aria-selected",k===pOn?"true":"false"); b.tabIndex=k===pOn?0:-1;});
      pP.forEach(function(x,k){x.hidden=k!==pOn;});
      if(focus) pT[pOn].focus();
      if(pBar){pBar.classList.remove("run"); void pBar.offsetWidth; if(pAuto) pBar.classList.add("run");}
      if(window.innerWidth<=900){var t=pT[pOn], wrap=t.parentNode; wrap.scrollTo({left:t.offsetLeft-20,behavior:reduce?"auto":"smooth"});}
    }
    function stopAuto(){pAuto=false; clearInterval(pTimer); if(pBar) pBar.classList.remove("run");}
    pT.forEach(function(b,k){
      b.addEventListener("click",function(){stopAuto(); setPain(k);});
      b.addEventListener("keydown",function(e){
        if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault(); stopAuto(); setPain(pOn+1,true);}
        if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault(); stopAuto(); setPain(pOn-1,true);}
      });
    });
    setPain(0);
    if(pAuto) pTimer=setInterval(function(){
      if(current!=="meta"||!pAuto) return;
      var r=pBox.getBoundingClientRect(); if(r.bottom<0||r.top>window.innerHeight) return;
      setPain(pOn+1);
    },7000);
  }

  /* meta: lead journey */
  var jBox=document.getElementById("ascJourney");
  if(jBox){
    var jN=[].slice.call(jBox.querySelectorAll(".jn")), jI=reduce?jN.length-1:0, jRun=false;
    function setJ(n){jI=n; jN.forEach(function(x,k){x.classList.toggle("on",k<=n);}); jBox.style.setProperty("--jp",(n/(jN.length-1)*100)+"%");}
    setJ(jI);
    if(!reduce){
      setInterval(function(){
        if(current!=="meta") return;
        var r=jBox.getBoundingClientRect(); if(r.bottom<0||r.top>window.innerHeight) return;
        setJ(jI>=jN.length-1?0:jI+1);
      },1700);
    }
  }

  /* websites compare slider: drag anywhere on it, keyboard via the hidden range */
  if(document.getElementById("ascCmp")){
  var cmp=document.getElementById("ascCmp"), cr=cmp.querySelector("input"), dragging=false;
  function setX(p){p=Math.max(0,Math.min(100,p)); cmp.style.setProperty("--x",p+"%"); cr.value=Math.round(p);}
  function fromEvt(e){var r=cmp.getBoundingClientRect(); setX((e.clientX-r.left)/r.width*100);}
  cmp.addEventListener("pointerdown",function(e){dragging=true; try{cmp.setPointerCapture(e.pointerId);}catch(_){} fromEvt(e);});
  cmp.addEventListener("pointermove",function(e){if(dragging) fromEvt(e);});
  ["pointerup","pointercancel","lostpointercapture"].forEach(function(t){cmp.addEventListener(t,function(){dragging=false;});});
  cr.addEventListener("input",function(){setX(+cr.value);});
  }

  /* before and after sliders */
  document.querySelectorAll("[data-bax]").forEach(function(f){
    var k=f.querySelector(".knob"), drag=false, p=50;
    function set(v){p=Math.max(2,Math.min(98,v)); f.style.setProperty("--p",p+"%"); k.setAttribute("aria-valuenow",Math.round(p));}
    function ev(e){var r=f.getBoundingClientRect(); set((e.clientX-r.left)/r.width*100);}
    f.addEventListener("pointerdown",function(e){drag=true; try{f.setPointerCapture(e.pointerId);}catch(_){} ev(e);});
    f.addEventListener("pointermove",function(e){if(drag) ev(e);});
    ["pointerup","pointercancel","lostpointercapture"].forEach(function(t){f.addEventListener(t,function(){drag=false;});});
    k.addEventListener("keydown",function(e){if(e.key==="ArrowLeft"||e.key==="ArrowDown"){set(p-5);e.preventDefault();} if(e.key==="ArrowRight"||e.key==="ArrowUp"){set(p+5);e.preventDefault();}});
    if(!reduce && "IntersectionObserver" in window){
      var seen=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting) return; seen.disconnect();
        var t0=null; function step(ts){if(drag) return; if(!t0) t0=ts; var t=(ts-t0)/1800; if(t>=1){set(50);return;} set(50+28*Math.sin(t*Math.PI*2)*(1-t)); requestAnimationFrame(step);}
        setTimeout(function(){requestAnimationFrame(step);},350);});},{threshold:.6});
      seen.observe(f);
    }
  });

  /* break-even calculator */
  if(document.getElementById("ascSpend")){
  var sp=document.getElementById("ascSpend"), jv=document.getElementById("ascJob"), out=document.getElementById("ascJobs"), note=document.getElementById("ascNote");
  function calc(){
    var s=parseFloat(sp.value)||0, j=parseFloat(jv.value)||0;
    if(j<=0){out.textContent="–";note.textContent="Enter an average job value.";return;}
    var n=Math.ceil(s/j); out.textContent=n;
    note.textContent=n<=1?"One closed job covers the month. Everything after is return.":"Every job after that is return on your investment.";
  }
  sp.addEventListener("input",calc); jv.addEventListener("input",calc); calc();
  }

  /* booking preview */
  var dEl=document.getElementById("ascDays"), sEl=document.getElementById("ascSlots"), cf=document.getElementById("ascConfirm");
  if(dEl&&sEl&&cf){
  var names=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], d=new Date(), days=[];
  while(days.length<5){d.setDate(d.getDate()+1); if(d.getDay()!==0&&d.getDay()!==6) days.push(new Date(d));}
  var slots=["9:00 AM","10:30 AM","12:00 PM","1:30 PM","3:00 PM","4:30 PM"], pick={d:0,s:null};
  function render(){
    dEl.innerHTML=days.map(function(x,k){return '<button type="button" aria-pressed="'+(k===pick.d)+'" data-d="'+k+'">'+names[x.getDay()]+'<b>'+x.getDate()+'</b></button>';}).join("");
    sEl.innerHTML=slots.map(function(x,k){return '<button type="button" aria-pressed="'+(k===pick.s)+'" data-s="'+k+'">'+x+'</button>';}).join("");
  }
  dEl.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;pick.d=+b.dataset.d;pick.s=null;cf.classList.remove("show");render();});
  sEl.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;pick.s=+b.dataset.s;render();var x=days[pick.d];cf.textContent="Preview only: "+names[x.getDay()]+" "+x.toLocaleDateString(undefined,{month:"short",day:"numeric"})+" at "+slots[pick.s]+". On the live site this books into Ascend’s calendar.";cf.classList.add("show");});
  render();

  }

  /* how it flows: the dot eases into each checkpoint, glows, then moves on */
  (function(){
    var fl=document.querySelector(".asc .flow"); if(!fl) return;
    var dot=fl.querySelector(".pulse"), items=[].slice.call(fl.querySelectorAll("li")); if(!dot||!items.length) return;
    fl.classList.add("js");
    var k=0, MOVE=1250, HOLD=950;
    function pt(li){
      var b=getComputedStyle(li,"::before"), fr=fl.getBoundingClientRect(), r=li.getBoundingClientRect();
      var w=parseFloat(b.width)||18, l=parseFloat(b.left), t=parseFloat(b.top)||14;
      var vertical=getComputedStyle(fl).gridTemplateColumns.split(" ").length<2;
      var cx=vertical?(r.left-fr.left+l+w/2):(r.left-fr.left+r.width/2), cy=r.top-fr.top+t+w/2;
      return [cx-7,cy-7];
    }
    function place(n){var p=pt(items[n]); dot.style.setProperty("--fx",p[0]+"px"); dot.style.setProperty("--fy",p[1]+"px");}
    function visible(){if(fl.offsetParent===null) return false; var r=fl.getBoundingClientRect(); return r.bottom>0&&r.top<window.innerHeight;}
    function arrive(){
      items.forEach(function(x,m){x.classList.toggle("hit",m===k);}); dot.classList.add("hit");
      setTimeout(function(){
        dot.classList.remove("hit"); items[k].classList.remove("hit");
        if(k===items.length-1){ dot.classList.add("jump"); setTimeout(function(){ k=0; snap(0); dot.classList.remove("jump"); setTimeout(arrive,350); },400); }
        else { k++; step(); }
      },HOLD);
    }
    var hidden=true;
    function snap(n){dot.style.transition="none"; place(n); dot.offsetWidth; dot.style.transition="";}
    function step(){
      if(!visible()){ hidden=true; dot.style.opacity="0"; setTimeout(step,300); return; }
      if(hidden){ hidden=false; snap(Math.max(0,k-1)); dot.style.opacity=""; requestAnimationFrame(function(){requestAnimationFrame(function(){place(k);});}); }
      else place(k);
      setTimeout(arrive,MOVE);
    }
    snap(0);
    if(reduce) return;
    dot.style.opacity="0";
    k=0; step();
    window.addEventListener("resize",function(){snap(k);});
  })();

  /* booking calendar: on the live site (top-level page) load Ascend's embed script; inside a preview frame show the card */
  (function(){
    var framed; try{framed=window.self!==window.top;}catch(e){framed=true;}
    var f=document.getElementById("calFrame"), pv=document.getElementById("calPreview");
    if(!f) return;
    if(framed){ f.parentNode.removeChild(f); pv.hidden=false; var alt=document.querySelector(".calembed-alt"); if(alt) alt.hidden=true; return; }
    var sc=document.createElement("script"); sc.src="https://links.ascendcrm.io/js/form_embed.js"; sc.async=true; document.body.appendChild(sc);
  })();

  /* Ascend's AI chat (Ascend CRM widget "Ascend Website"). It is part of the service, so it loads for everyone;
     the widget itself waits for a scroll, tap or keypress before it fetches anything. Not inside the booking iframe. */
  (function(){
    var framed; try{framed=window.self!==window.top;}catch(e){framed=true;}
    if(framed||document.querySelector('script[data-widget-id="69e004390c3ae5a2a8b0c617"]')) return;
    /* Fresh start: a refresh, an ended chat, or 30 quiet minutes opens a brand new chat, so the AI starts
       over too. Moving between pages keeps the chat going. The team still sees every past chat in the CRM. */
    (function(){
      var K="zlTrQLccZQCG6gwymwbo_69e004390c3ae5a2a8b0c617_lead-connecter-live-widget-message-data", L="asc-chat-last", now=Date.now();
      try{
        var raw=localStorage.getItem(K), o=raw&&JSON.parse(raw);
        if(o&&o.conversationId){
          var nav=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];
          var reload=nav?nav.type==="reload":(performance.navigation&&performance.navigation.type===1);
          var last=+localStorage.getItem(L)||0;
          if(reload||o.chatEndedDueToInactivity||now-last>18e5){ localStorage.removeItem(K); try{sessionStorage.removeItem("zlTrQLccZQCG6gwymwbo_69e004390c3ae5a2a8b0c617_request_token");}catch(e){} }
        }
        localStorage.setItem(L,String(now));
        var mark=function(){ try{localStorage.setItem(L,String(Date.now()));}catch(e){} };
        document.addEventListener("visibilitychange",mark); window.addEventListener("pagehide",mark);
        setInterval(function(){ if(!document.hidden) mark(); },60000);
      }catch(e){}
    })();
    var w=document.createElement("script");
    w.src="https://widgets.leadconnectorhq.com/loader.js";
    w.setAttribute("data-resources-url","https://widgets.leadconnectorhq.com/chat-widget/loader.js");
    w.setAttribute("data-widget-id","69e004390c3ae5a2a8b0c617");
    w.async=true; document.body.appendChild(w);
    /* The widget lives in shadow DOM, so site CSS can't reach it. Give the typing box dark text
       (it inherits the theme's white text on a white field) and soften the "Powered by" strip. */
    var CW_CSS={
      "CHAT-WIDGET":".lc_text-widget--agency-branding{background:transparent!important}.lc_text-widget--agency-branding,.lc_text-widget--agency-branding-inner{color:#A3ACD6!important}.lc_text-widget--agency-branding a{color:#10D9CF!important}",
      "CHAT-INPUT":"ion-textarea{--color:#07092E!important;--placeholder-color:#5D6594!important;--placeholder-opacity:1!important}.native-textarea,textarea{color:#07092E!important;-webkit-text-fill-color:#07092E!important;opacity:1!important;caret-color:#155EEF}.native-textarea::placeholder,textarea::placeholder{color:#5D6594!important;-webkit-text-fill-color:#5D6594!important;opacity:1!important}"
    };
    /* Side-tab dock: the corner bubble becomes a slim "Talk to Ascend" tab and the chat opens as a
       full-height panel on the right (a sheet from the bottom on phones). */
    var topo=location.origin+"/assets/img/topo/"+(reduce?"side.svg":"side-rip.svg");
    var ease="cubic-bezier(.2,.7,.2,1)";
    CW_CSS["CHAT-WIDGET"]+=
      "#lc_text-widget--btn,#lc_text-widget>chat-message,.lc_text-widget_prompt,.lc_text-widget--prompt{display:none!important}"+
      "#lc_text-widget{top:0!important;right:0!important;bottom:0!important;left:auto!important;width:min(420px,100vw)!important;height:100%!important;max-height:none!important;padding:0!important;margin:0!important;transform:translateX(104%);transition:transform .5s "+ease+";pointer-events:none}"+
      "#lc_text-widget.lc_text-widget--active{transform:none;pointer-events:auto}"+
      "#lc_text-widget--box{display:flex!important;flex-direction:column!important;width:100%!important;height:100%!important;max-height:none!important;margin:0!important;border-radius:0!important;border-left:1px solid rgba(150,175,255,.18)!important;box-shadow:-30px 0 70px rgba(3,5,30,.6)!important;"+
        "background:radial-gradient(120% 60% at 100% 0%,rgba(16,217,207,.10),transparent 60%),linear-gradient(180deg,#0B0F45 0%,#07092E 100%)!important;position:relative!important;overflow:hidden!important}"+
      "#lc_text-widget--box::before{content:'';position:absolute;inset:-6% -40% -6% auto;width:150%;background:url("+topo+") center/cover no-repeat;opacity:.22;pointer-events:none;transform:rotate(-7deg);-webkit-mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.65) 55%,transparent 100%);mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.65) 55%,transparent 100%)}"+
      "#lc_text-widget--box>*{position:relative;z-index:1}"+
      "chat-pane{flex:1 1 auto!important;height:auto!important;min-height:0!important;background:transparent!important}"+
      ".lc_text-widget--header-wrapper,.lc_text-widget_heading--root{background:transparent!important}"+
      ".lc_text-widget--header-wrapper{border-bottom:1px solid rgba(150,175,255,.14)}"+
      "@media (max-width:700px){#lc_text-widget{width:100vw!important;transform:translateY(104%)}#lc_text-widget.lc_text-widget--active{transform:none}#lc_text-widget--box{border-left:0!important}}"+
      "@media (prefers-reduced-motion:reduce){#lc_text-widget{transition:none!important}}";
    CW_CSS["CHAT-PANE"]="chat-conversation,chat-input{background:transparent!important}";
    CW_CSS["CHAT-CONVERSATION"]="ion-content{--background:transparent!important;background:transparent!important}ion-list{background:transparent!important}";
    CW_CSS["CHAT-INPUT"]+=".input-container{background:transparent!important}";

    var tab=document.createElement("button");
    tab.type="button"; tab.className="asc-dock-tab"; tab.setAttribute("aria-expanded","false");
    tab.setAttribute("aria-label","Talk to Ascend: open the chat");
    tab.innerHTML='<span class="asc-dock-dot" aria-hidden="true"></span><span class="asc-dock-label">Talk to Ascend</span>';
    var scrim=document.createElement("div"); scrim.className="asc-dock-scrim"; scrim.setAttribute("aria-hidden","true");
    document.body.appendChild(scrim); document.body.appendChild(tab);
    function api(){ return window.leadConnector&&window.leadConnector.chatWidget; }
    function setOpen(on){
      document.documentElement.classList.toggle("asc-dock-open",on);
      tab.setAttribute("aria-expanded",on?"true":"false");
      if(!on&&wasOpen) tab.focus({preventScroll:true});
      wasOpen=on;
    }
    var wasOpen=false;
    tab.addEventListener("click",function(){
      var tries=0;
      (function go(){
        var a=api();
        if(a&&typeof a.openWidget=="function"&&(typeof a.isLoaded=="function"?a.isLoaded():a.isLoaded!==false)){ sweep(); a.openWidget(); setOpen(true); setTimeout(sweep,300); return; }
        if(++tries<60) setTimeout(go,150);
      })();
    });
    function shut(){ var a=api(); if(a) a.closeWidget(); setOpen(false); }
    scrim.addEventListener("click",shut);
    document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&wasOpen) shut(); });
    (function watch(){
      var cw=document.querySelector("chat-widget");
      if(!cw){ setTimeout(watch,400); return; }
      new MutationObserver(function(){ var on=cw.getAttribute("data-active")==="true"; if(on!==wasOpen) setOpen(on); }).observe(cw,{attributes:true,attributeFilter:["data-active"]});
    })();

    var sheets={};
    function add(root,tag){
      if(!root) return;
      try{
        var sh=sheets[tag]; if(!sh){ sh=new CSSStyleSheet(); sh.replaceSync(CW_CSS[tag]); sheets[tag]=sh; }
        if(root.adoptedStyleSheets.indexOf(sh)<0) root.adoptedStyleSheets=root.adoptedStyleSheets.concat([sh]);
      }catch(e){
        if(root.querySelector("style[data-asc]")) return;
        var st=document.createElement("style"); st.setAttribute("data-asc",""); st.textContent=CW_CSS[tag]; root.appendChild(st);
      }
    }
    function dress(root){
      if(!root) return;
      root.querySelectorAll("*").forEach(function(el){
        if(!el.shadowRoot) return;
        if(CW_CSS[el.tagName]) add(el.shadowRoot,el.tagName);
        dress(el.shadowRoot);
      });
    }
    function sweep(){ var cw=document.querySelector("chat-widget"); if(cw&&cw.shadowRoot){ add(cw.shadowRoot,"CHAT-WIDGET"); dress(cw.shadowRoot);} }
    var n=0, t=setInterval(function(){ sweep(); if(++n>120) clearInterval(t); },500);
    var last=0; function soon(){ var now=Date.now(); if(now-last<800) return; last=now; setTimeout(sweep,400); setTimeout(sweep,1500); }
    ["click","keydown","touchstart","scroll","focusin","input"].forEach(function(ev){ document.addEventListener(ev,soon,{passive:true}); });
    /* The widget can rebuild its parts (on a phone, or for a new chat), so keep dressing them while the chat is open. */
    setInterval(function(){ if(wasOpen) sweep(); },1500);
  })();

  document.querySelectorAll(".asc-nav nav a").forEach(function(a){if(a.dataset.v===current){a.classList.add("on");a.setAttribute("aria-current","page");}});
  requestAnimationFrame(function(){paint();onScroll();});
})();


/* v76: Meta Ads acquisition strip, a light travels card to card and each icon switches on like a bulb; sample campaign dashboard counts up */
(function(){
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var acq=document.getElementById("ascAcq");
  if(acq){
    var li=acq.querySelectorAll("li"),wrap=acq.parentNode,sp=wrap.querySelector(".acq-spark"),tr=wrap.querySelector(".acq-trail"),run=false,raf=0,tm=[];
    function all(){for(var x=0;x<li.length;x++)li[x].classList.add("on");}
    function later(f,ms){tm.push(setTimeout(f,ms));}
    function stop(){run=false;cancelAnimationFrame(raf);tm.forEach(clearTimeout);tm=[];sp.style.opacity=0;tr.style.opacity=0;}
    function pos(i){var r=wrap.getBoundingClientRect(),c=li[i].querySelector(".ic").getBoundingClientRect();return[c.left-r.left+c.width/2,c.top-r.top+c.height/2];}
    function ease(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;}
    function light(i){var l=li[i];l.classList.add("on");l.classList.remove("ignite");void l.offsetWidth;l.classList.add("ignite");}
    function cycle(){for(var x=0;x<li.length;x++)li[x].classList.remove("on","ignite");later(function(){hop(0);},500);}
    function hop(i){
      if(!run)return;
      if(i>=li.length){later(function(){for(var x=0;x<li.length;x++)li[x].classList.remove("on");later(cycle,900);},2600);return;}
      var b=pos(i),a=i?pos(i-1):[b[0]-70,b[1]],same=Math.abs(a[1]-b[1])<4,d=i?760:560,t0=null;
      sp.style.transition="none";tr.style.transition="none";tr.style.left=a[0]+"px";tr.style.top=a[1]+"px";tr.style.width="0px";
      function f(ts){
        if(!run)return;if(!t0)t0=ts;
        var p=Math.min(1,(ts-t0)/d),q=ease(p),x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q;
        sp.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";
        sp.style.opacity=same?(i?Math.min(1,p*6):Math.min(1,p*2)):Math.abs(1-2*p);
        if(same){tr.style.width=Math.max(0,x-a[0]).toFixed(1)+"px";tr.style.opacity=i?.9:0;}else{tr.style.opacity=0;}
        if(p<1){raf=requestAnimationFrame(f);}
        else{light(i);sp.style.transition="opacity .3s ease";tr.style.transition="opacity .45s ease";sp.style.opacity=0;tr.style.opacity=0;later(function(){hop(i+1);},i==li.length-1?0:340);}
      }
      raf=requestAnimationFrame(f);
    }
    if(reduce||!("IntersectionObserver" in window)||!sp||!tr){all();}
    else{new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!run){run=true;cycle();}else if(!e.isIntersecting&&run){stop();}});},{threshold:.3}).observe(acq);}
  }
  var md=document.getElementById("ascMdash");
  if(md){
    var DATA=[
      {v:[247,38,94,31,286,4.2],sp:[[8,10,9,13,12,15,17,16,19,21,20,24],[46,44,45,42,41,42,40,39,39,38,37,38],[3,4,4,5,6,6,7,7,8,9,9,10],[1,1,2,2,2,3,3,3,4,4,4,5],[12,15,14,19,22,21,26,28,27,31,33,36],[2.9,3.1,3.0,3.3,3.5,3.4,3.7,3.8,3.9,4.0,4.1,4.2]]},
      {v:[712,34,281,96,842,4.6],sp:[[40,44,47,46,52,55,58,57,63,66,69,74],[47,45,44,42,41,39,38,37,36,35,35,34],[15,16,18,19,21,22,23,25,26,27,29,30],[5,5,6,6,7,7,8,8,9,9,10,11],[48,52,55,61,63,68,72,76,79,85,88,94],[3.2,3.4,3.5,3.7,3.8,3.9,4.1,4.2,4.3,4.4,4.5,4.6]]}
    ];
    var FMT=[function(n){return Math.round(n)+"";},function(n){return "$"+Math.round(n);},function(n){return Math.round(n)+"";},function(n){return Math.round(n)+"";},function(n){return "$"+Math.round(n)+"K";},function(n){return n.toFixed(1)+"x";}];
    var tiles=[].slice.call(md.querySelectorAll(".t")),bs=tiles.map(function(t){return t.querySelector("b");}),cur=[0,0,0,0,0,0],range=0,seen=false,anim=0;
    var chain=document.getElementById("ascChain"),steps=chain?[].slice.call(chain.querySelectorAll("span")):[],pin=null;
    var SVGNS="http://www.w3.org/2000/svg";
    function spark(t,arr,draw){var svg=t.querySelector(".spark");if(!svg)return;var mn=Math.min.apply(null,arr),mx=Math.max.apply(null,arr),rg=(mx-mn)||1,pts=arr.map(function(v,i){return[(i/(arr.length-1)*100),(24-((v-mn)/rg)*20)];});
      var d=pts.map(function(p,i){return(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1);}).join("");
      while(svg.firstChild)svg.removeChild(svg.firstChild);
      var ar=document.createElementNS(SVGNS,"path");ar.setAttribute("class","ar");ar.setAttribute("d",d+"L100 28L0 28Z");svg.appendChild(ar);
      var ln=document.createElementNS(SVGNS,"path");ln.setAttribute("class","ln");ln.setAttribute("d",d);svg.appendChild(ln);
      if(draw&&!reduce){ln.style.strokeDasharray="160";ln.style.setProperty("--len","160");ln.setAttribute("pathLength","160");ln.classList.add("draw");}}
    function show(r,animate){range=r;var D=DATA[r],from=cur.slice();tiles.forEach(function(t,i){spark(t,D.sp[i],animate);});
      cancelAnimationFrame(anim);
      if(reduce||!animate){D.v.forEach(function(v,i){cur[i]=v;bs[i].textContent=FMT[i](v);});return;}
      var t0=null;function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1200),q=1-Math.pow(1-p,3);D.v.forEach(function(v,i){var n=from[i]+(v-from[i])*q;cur[i]=n;bs[i].textContent=FMT[i](n);});if(p<1)anim=requestAnimationFrame(f);}
      anim=requestAnimationFrame(f);}
    md.querySelectorAll(".seg button").forEach(function(b){b.addEventListener("click",function(){var r=+b.getAttribute("data-r");if(r===range)return;md.querySelectorAll(".seg button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});show(r,seen);});});
    function hot(ks){var on=ks?ks.split(" "):[];tiles.forEach(function(t){var c=t.getAttribute("data-c").split(" ");t.classList.toggle("hot",!!ks&&c.some(function(k){return on.indexOf(k)>-1;}));});steps.forEach(function(s){s.classList.toggle("hot",on.indexOf(s.getAttribute("data-k"))>-1);});}
    function bind(el,key){
      el.addEventListener("mouseenter",function(){if(!pin)hot(key);});
      el.addEventListener("mouseleave",function(){if(!pin)hot(null);});
      el.addEventListener("focus",function(){hot(key);});
      el.addEventListener("blur",function(){if(!pin)hot(null);});
      el.addEventListener("click",function(){pin=(pin===el)?null:el;hot(pin?key:null);});
      el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();el.click();}});
    }
    tiles.forEach(function(t){bind(t,t.getAttribute("data-c"));});
    steps.forEach(function(s){bind(s,s.getAttribute("data-k"));});
    document.addEventListener("click",function(e){if(pin&&!md.contains(e.target)&&!(chain&&chain.contains(e.target))){pin=null;hot(null);}});
    if(reduce||!("IntersectionObserver" in window)){seen=true;show(0,false);}
    else{tiles.forEach(function(t,i){bs[i].textContent=FMT[i](0);});
      new IntersectionObserver(function(es,o){es.forEach(function(e){if(!e.isIntersecting||seen)return;seen=true;o.disconnect();show(range,true);});},{threshold:.35}).observe(md);}
  }
  var mk=document.getElementById("ascMap");
  if(mk){
    var mkb=[].slice.call(document.querySelectorAll(".mk-list button")),mkd=document.querySelector(".mk-desc"),mkAuto=null,mkTouched=false,mkOrder=["zip","city","radius","priority","cluster","best"];
    var MKD={zip:"Pick the exact ZIP codes you want to work in.",city:"Run ads across whole towns or cities.",radius:"Draw a circle around your shop or a job site.",priority:"Put more budget on the areas that pay best.",cluster:"Focus on the neighborhoods where jobs bunch up.",best:"Reach homeowners near your best past customers."};
    function mkSet(m){mk.setAttribute("data-m",m);mkb.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")===m?"true":"false");});if(mkd)mkd.textContent=MKD[m];}
    function mkStop(){mkTouched=true;if(mkAuto){clearInterval(mkAuto);mkAuto=null;}}
    mkb.forEach(function(b){b.addEventListener("click",function(){mkStop();mkSet(b.getAttribute("data-m"));});b.addEventListener("mouseenter",function(){if(mkTouched)mkSet(b.getAttribute("data-m"));});});
    if(!reduce&&"IntersectionObserver" in window){
      mk.classList.add("pre");
      new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){mk.classList.remove("pre");if(!mkTouched&&!mkAuto)mkAuto=setInterval(function(){var i=mkOrder.indexOf(mk.getAttribute("data-m"));mkSet(mkOrder[(i+1)%mkOrder.length]);},3400);}else if(mkAuto){clearInterval(mkAuto);mkAuto=null;}});},{threshold:.3}).observe(mk);
    }
  }
  var lpw=document.getElementById("ascProc");
  if(lpw){
    var lps=[].slice.call(lpw.querySelectorAll(".proc li"));
    lps.forEach(function(l){l.addEventListener("click",function(){var on=!l.classList.contains("tap");lps.forEach(function(x){x.classList.remove("tap");});if(on)l.classList.add("tap");});});
    function lpAll(){lps.forEach(function(l){l.classList.add("lit");});lps[lps.length-1].classList.add("live");}
    if(reduce||!("IntersectionObserver" in window)){lpAll();}
    else{lpw.classList.add("anim");
      new IntersectionObserver(function(es,o){es.forEach(function(e){if(!e.isIntersecting)return;o.disconnect();lps.forEach(function(l,i){setTimeout(function(){l.classList.add("lit");},200+i*640);});setTimeout(function(){lps[lps.length-1].classList.add("live");},200+lps.length*640+250);});},{threshold:.3}).observe(lpw);}
  }
})();


/* ===== Cookie choice, UTM hand-off and optional tracking (Dec 2026) =====
   Nothing optional loads until the visitor presses Accept.
   To add a tracking script later, push its loader into OPTIONAL below. */
(function(){
  var KEY="asc-consent", UKEY="asc-utm";
  var OPTIONAL=[
    /* Microsoft Clarity, project "Ascend CRM website" on support@ascendcrm.io */
    function(){
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window,document,"clarity","script","zr67zf34fj");
    }
    ,
    /* Google Analytics 4, Google tag GTM-MRXQPDSG, property "Ascend CRM website" on support@ascendcrm.io */
    function(){
      window.dataLayer=window.dataLayer||[];
      window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
      window.gtag("js",new Date());
      var t=document.createElement("script");t.async=true;
      t.src="https://www.googletagmanager.com/gtm.js?id=GTM-MRXQPDSG";
      document.head.appendChild(t);
    }
    ,
    /* Meta Pixel 2479741895804719, from Josh's Meta setup email (Dec 14). No noscript image, since that would fire without consent. */
    function(){
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window,document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init','2479741895804719');
      fbq('track','PageView');
    }
    /* ...Ascend External Tracking snippet can go here... */
  ];
  function get(k,store){try{return (store||localStorage).getItem(k);}catch(e){return null;}}
  function set(k,v,store){try{(store||localStorage).setItem(k,v);}catch(e){}}
  function del(k,store){try{(store||localStorage).removeItem(k);}catch(e){}}
  var TAGS=["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid"];
  function urlTags(){
    var q=new URLSearchParams(location.search), o={};
    TAGS.forEach(function(t){var v=q.get(t); if(v) o[t]=v;});
    return o;
  }
  var loaded=false;
  function grant(){
    var now=urlTags();
    if(Object.keys(now).length) set(UKEY,JSON.stringify(now),sessionStorage);
    if(!loaded){loaded=true; OPTIONAL.forEach(function(f){try{f();}catch(e){}});}
  }
  /* pass campaign tags to the booking calendar so a booked call keeps its source */
  function tagBooking(){
    var f=document.getElementById("VGJzlLm3xgHXMFZXvs69_booking"); if(!f) return;
    var tags=urlTags();
    if(get(KEY)==="granted"){var s=get(UKEY,sessionStorage); if(s){try{var o=JSON.parse(s); for(var k in o) if(!tags[k]) tags[k]=o[k];}catch(e){}}}
    if(!Object.keys(tags).length) return;
    var u=new URL(f.getAttribute("src"));
    for(var t in tags) u.searchParams.set(t,tags[t]);
    f.setAttribute("src",u.toString());
  }
  var bar=document.createElement("div");
  bar.className="ck"; bar.setAttribute("role","dialog"); bar.setAttribute("aria-label","Cookie choice"); bar.hidden=true;
  bar.innerHTML='<p>We use cookies to see which pages and ads bring people to us. The site works the same either way. <a href="/privacy">Privacy Policy</a></p><div class="ck-b"><button type="button" class="ck-no">Decline</button><button type="button" class="ck-yes">Accept</button></div>';
  document.body.appendChild(bar);
  bar.querySelector(".ck-yes").addEventListener("click",function(){set(KEY,"granted"); bar.hidden=true; grant();});
  bar.querySelector(".ck-no").addEventListener("click",function(){set(KEY,"denied"); del(UKEY,sessionStorage); bar.hidden=true;});
  [].slice.call(document.querySelectorAll(".cookie-open")).forEach(function(b){b.addEventListener("click",function(){bar.hidden=false; bar.querySelector(".ck-yes").focus();});});
  var choice=get(KEY);
  if(choice==="granted") grant(); else if(choice!=="denied") bar.hidden=false;
  tagBooking();
})();
