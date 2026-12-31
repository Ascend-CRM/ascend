/* New Year special: the Night map hills, live. Real contour lines on a slowly breathing landscape (WebGL, no library).
   <canvas data-hills="hero|night|dawn" data-part="back|front">  Falls back to a still picture set in CSS. */
(function(root){
  var VS="precision highp float;attribute vec2 a;uniform vec2 u_r,u_sun;uniform float u_s,u_h,u_t,u_cx,u_zc,u_px,u_lift,u_gold;uniform vec4 u_p[8];varying float e,z,sy,sx,sh,rs;varying vec2 n,sg;"+
  "float H(vec2 p){float x=p.x,q=p.y,t=u_t;"+
  "float v=46.*sin(x*.0071+q*.0049+1.3+.55*sin(t*.31))*sin(x*.0033-q*.0083+t*.17)"+
  "+22.*sin(x*.0152-q*.0117+2.1+t*.21)*sin(q*.0191+x*.0061+.7-t*.13)"+
  "+7.*sin(x*.031+q*.022+t*.19)*sin(q*.037-x*.013+1.9);"+
  "for(int i=0;i<8;i++){vec4 k=u_p[i];if(k.w>0.){vec2 r=vec2((x-k.x)/k.w,(q-k.y)/(k.w*1.15));float l=sqrt(dot(r,r)+.02)-.1;v+=k.z*exp(-pow(max(l,.0),1.35)*1.1);}}"+
  "float d=smoothstep(0.,170.,q);return (v+20.*q/1500.)*d-60.*(1.-d);}"+
  "void main(){vec2 p=vec2(u_cx+(a.x-.5)*u_r.x/u_s,a.y*u_zc);e=H(p);n=vec2(H(p+vec2(4.,0.))-e,H(p+vec2(0.,4.))-e)/4.;z=p.y/1500.;"+
  "float y=mix(u_r.y+230.*u_s,u_h,pow(z,.86))-e*u_s-u_lift*z;float x=a.x*u_r.x+u_px*(1.-z);sy=y/u_r.y;sx=x/u_r.x;"+
  "float bs=(u_r.y+230.*u_s-u_h)*.86*pow(max(z,.02),-.14)/1500./u_s;sg=n;rs=1.;sh=0.;"+
  "if(u_gold>.5){sg=vec2(H(p+vec2(44.,0.))-e,H(p+vec2(0.,30.))-e)/vec2(44.,30.);rs=1.-sg.y/bs;vec2 to=vec2(u_cx+(u_sun.x-.5)*u_r.x/u_s,2100.)-p;to/=length(to);float d=34.;for(int i=0;i<5;i++){vec2 q=p+to*d;if(q.y<1500.)sh=max(sh,smoothstep(-6.,46.,H(q)-e-d*.16));d*=1.75;}}"+
  "gl_Position=vec4(sx*2.-1.,1.-sy*2.,z*1.8-.9,1.);}";
  var FS="#extension GL_OES_standard_derivatives:enable\nprecision highp float;uniform float u_lw,u_warm,u_gold,u_fall;uniform vec2 u_sun,u_r;uniform vec3 u_ink,u_fog;varying float e,z,sy,sx,sh,rs;varying vec2 n,sg;"+
  "vec3 c(float r,float g,float b){return vec3(r,g,b)/255.;}"+
  "void main(){float t=clamp((e+40.)/330.,0.,1.);"+
  "vec3 b=t<.35?mix(c(10.,16.,82.),c(15.,30.,134.),t/.35):t<.7?mix(c(15.,30.,134.),c(21.,70.,200.),(t-.35)/.35):mix(c(21.,70.,200.),c(28.,127.,230.),(t-.7)/.3);"+
  "float lit=clamp(.86+n.x*.55-n.y*.35,.42,1.5);b*=lit;"+
  "float f=e/27.,w=max(fwidth(f),1e-4),m=floor(f+.5),big=step(mod(abs(m)+.01,5.),.5);"+
  "float ln=clamp(u_lw*mix(1.,1.75,big)*.5-abs(f-m)/w+.5,0.,1.);ln*=1.-smoothstep(.55,1.1,w)*.55;"+
  "vec3 lc=t<.3?mix(c(47.,107.,234.),c(53.,160.,240.),t/.3):t<.6?mix(c(53.,160.,240.),c(16.,217.,207.),(t-.3)/.3):mix(c(16.,217.,207.),c(184.,255.,249.),(t-.6)/.4);"+
  "vec2 dv=(vec2(sx,sy)-u_sun)*vec2(u_r.x/u_r.y,1.);float ds=length(dv);float g=exp(-ds*ds*u_fall)*u_warm;"+
  /* golden hour: the sun is low behind the hills, so ridges get a rim, slopes that face it warm up, and shade falls toward the viewer */
  "float side=clamp(-sg.x*clamp((u_sun.x-sx)*7.,-1.,1.)*1.35+.08,0.,1.);float rim=smoothstep(.42,.0,rs)*smoothstep(-.5,.05,rs)*smoothstep(.12,.35,z);"+
  "float lt=(1.-sh)*u_gold;vec3 warm=mix(c(236.,120.,66.),c(255.,196.,92.),clamp(g*1.25,0.,1.));"+
  "b=mix(b,b*c(150.,120.,190.)+c(26.,8.,40.),g*u_gold*.75);b=mix(b,warm,clamp(side*lt*g*1.05,0.,.9));b=mix(b,c(255.,222.,140.),rim*clamp(g*1.5,0.,1.)*u_gold*.95);b*=1.-sh*.34*u_gold;"+
  "lc=mix(lc,mix(c(255.,180.,72.),c(255.,240.,190.),clamp(g*.9+rim*.4,0.,1.)),clamp(g*1.7,0.,1.)*u_gold);lc*=1.-sh*.28*u_gold;"+
  "vec3 o=mix(b,lc,ln)+c(16.,217.,207.)*ln*t*.1*(1.-g);"+
  "float fg=pow(clamp((z-.46)/.54,0.,1.),1.4)*.72;o=mix(o,mix(u_fog,c(255.,188.,108.),clamp(g*1.35,0.,1.)*u_gold),fg);"+
  "float k=smoothstep(.74,.97,sy);float al=1.-smoothstep(.68,.95,z);gl_FragColor=vec4(mix(o,u_ink,k)*al,al);}";
  /* x,z,height,width around a 1500 wide map; cx is the middle of the view */
  var S={
    hero:{hor:.72,warm:1.1,gold:1,fall:2.1,sun:[.945,.60],fog:[86,96,190],zf:470,p:[[210,560,120,190],[-150,980,170,240],[520,1010,110,170],[1470,450,150,170],[1010,330,70,120],[860,1130,110,200],[1130,860,90,150],[0,0,0,0]]},
    night:{hor:.60,warm:.25,sun:[.5,.6],fog:[30,52,140],zf:840,p:[[300,520,170,190],[1230,470,200,190],[620,400,120,120],[930,380,130,120],[-60,960,210,240],[1530,1000,230,240],[770,650,185,230],[1080,1150,130,210]]},
    dawn:{hor:.68,warm:1.1,gold:1,fall:2.4,sun:[.5,.62],fog:[86,96,190],zf:520,p:[[180,560,170,200],[1330,520,190,210],[480,900,110,170],[1040,900,120,170],[-140,1000,200,240],[1620,980,220,240],[760,430,60,150],[0,0,0,0]]},
    gold:{hor:.63,warm:1.15,gold:1,fall:2.1,sun:[.735,.55],fog:[86,96,190],zf:560,p:[[180,560,180,200],[1370,520,190,190],[470,900,130,180],[330,1080,150,200],[-140,1000,220,240],[1640,900,220,220],[735,370,100,320],[900,1000,90,130]]}
  };
  function build(gl,name,part){
    var c=S[name], sh=function(ty,src){var s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));return s;};
    if(!gl.getExtension("OES_standard_derivatives")) throw new Error("derivatives");
    var P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
    if(!gl.getProgramParameter(P,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P));
    gl.useProgram(P);
    var nx=260,nz=part==="front"?130:240,v=new Float32Array((nx+1)*(nz+1)*2),ix=new Uint16Array(nx*nz*6),k=0,i,j;
    for(j=0;j<=nz;j++)for(i=0;i<=nx;i++){v[k++]=i/nx*1.04-.02;v[k++]=j/nz;}
    for(j=0,k=0;j<nz;j++)for(i=0;i<nx;i++){var q=j*(nx+1)+i;ix[k++]=q;ix[k++]=q+1;ix[k++]=q+nx+1;ix[k++]=q+1;ix[k++]=q+nx+2;ix[k++]=q+nx+1;}
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
    var a=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    var U={},u=function(n){return U[n]||(U[n]=gl.getUniformLocation(P,n));}, pk=new Float32Array(32);
    c.p.forEach(function(p,n){pk.set([p[0],p[1],p[2],p[3]],n*4);});
    gl.uniform4fv(u("u_p[0]"),pk);gl.uniform1f(u("u_zc"),part==="front"?c.zf:1500);
    gl.uniform3f(u("u_ink"),7/255,9/255,46/255);gl.uniform3f(u("u_fog"),c.fog[0]/255,c.fog[1]/255,c.fog[2]/255);
    gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
    return function(W,H,dpr,o){ /* W,H in css px */
      var s=Math.max(.6,Math.min(1.25,W/1440))*(W<700?1.02:1);
      gl.viewport(0,0,Math.round(W*dpr),Math.round(H*dpr));gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(u("u_r"),W,H);gl.uniform1f(u("u_s"),s);gl.uniform1f(u("u_h"),(o.hor||c.hor)*H);gl.uniform1f(u("u_t"),o.t);gl.uniform1f(u("u_cx"),o.cx==null?750:o.cx);
      gl.uniform1f(u("u_px"),o.px||0);gl.uniform1f(u("u_lift"),o.lift||0);gl.uniform1f(u("u_lw"),(W<700?1.35:1.6)*dpr);gl.uniform1f(u("u_warm"),c.warm*(o.warm==null?1:o.warm));gl.uniform1f(u("u_gold"),c.gold?1:0);gl.uniform1f(u("u_fall"),c.fall||7);var sn=o.sun||c.sun;gl.uniform2f(u("u_sun"),sn[0],sn[1]);
      gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);
    };
  }
  if(typeof module!=="undefined"&&module.exports){module.exports={build:build,scenes:S};return;}
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches, list=[], mx=0, tx=0;
  [].slice.call(document.querySelectorAll("canvas[data-hills]")).forEach(function(cv){
    var draw,gl;try{gl=cv.getContext("webgl",{alpha:true,antialias:true,powerPreference:"low-power"});if(!gl) throw 0;draw=build(gl,cv.dataset.hills,cv.dataset.part||"back");}catch(e){cv.parentNode.classList.add("no-gl");cv.style.display="none";return;}
    var it={cv:cv,draw:draw,on:false,w:0,h:0,d:1,t0:0},host=cv.closest("section"),disc=host&&host.querySelector(".nx-disc");if(disc) disc.classList.add("wait");
    var size=function(){it.d=Math.min(window.devicePixelRatio||1,1.75);it.w=cv.clientWidth;it.h=cv.clientHeight;if(disc&&it.w){var A=cv.getBoundingClientRect(),B=disc.getBoundingClientRect();if(B.width) it.sun=[(B.left+B.width/2-A.left)/A.width,(disc.offsetTop+disc.offsetHeight/2-(cv.parentNode.offsetParent===disc.offsetParent?cv.parentNode.offsetTop:0))/it.h];}cv.width=Math.round(it.w*it.d);cv.height=Math.round(it.h*it.d);paint(it);};
    cv.addEventListener("webglcontextlost",function(e){e.preventDefault();it.dead=true;cv.parentNode.classList.add("no-gl");cv.style.display="none";});
    if("ResizeObserver" in window) new ResizeObserver(size).observe(cv); else window.addEventListener("resize",size);
    if("IntersectionObserver" in window) new IntersectionObserver(function(es){es.forEach(function(x){it.on=x.isIntersecting;if(it.on&&!it.t0){it.t0=performance.now();if(disc){disc.classList.remove("wait");disc.classList.add("dawn");}}});wake();},{rootMargin:"60px"}).observe(cv); else it.on=true;
    list.push(it);size();
  });
  function paint(it){ if(it.dead||!it.w) return; var t=reduce?4:performance.now()/1000+4, small=it.w<700;
    it.draw(it.w,it.h,it.d,{t:t,sun:it.sun,warm:reduce?1:.62+.38*(1-Math.pow(1-Math.min(1,it.t0?(performance.now()-it.t0)/9000:0),3)),px:mx*(small?0:26),cx:+(small?it.cv.dataset.cxs:it.cv.dataset.cx)||750,hor:+(small?it.cv.dataset.hors:it.cv.dataset.hor)||0}); }
  var run=false;
  function wake(){ if(!run&&!reduce&&list.some(function(i){return i.on&&!i.dead;})){run=true;requestAnimationFrame(tick);} }
  function tick(){ mx+=(tx-mx)*.04; var any=false; list.forEach(function(i){if(i.on&&!i.dead){any=true;paint(i);}}); if(any&&!document.hidden) requestAnimationFrame(tick); else run=false; }
  document.addEventListener("visibilitychange",wake);
  if(!reduce&&window.matchMedia&&matchMedia("(hover:hover)").matches) window.addEventListener("pointermove",function(e){tx=e.clientX/window.innerWidth*2-1;},{passive:true});
  wake();
  /* phones have no hover: the light passes over a gold button once, when it first comes into view */
  if(!reduce&&"IntersectionObserver" in window&&window.matchMedia&&matchMedia("(hover:none)").matches){
    var go=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){go.unobserve(x.target);x.target.classList.add("glint");}});},{threshold:1});
    [].slice.call(document.querySelectorAll(".nx-go")).forEach(function(b){go.observe(b);});
  }
})(this);
