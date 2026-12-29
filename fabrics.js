/* Real-fabric additions for jagannathfabrics.com */
{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];const DATA=window.JFDATA;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,big=r=>`${JFBASE}img/${r.toLowerCase()}.webp`,sm=r=>`${JFBASE}img/${r.toLowerCase()}-s.webp`,by=Object.fromEntries(DATA.map(d=>[d.r,d]));
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const load=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
function gl2(cv,vs,fs){const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true});if(!g)return null;const p=g.createProgram();
 for(const[t,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const h=g.createShader(t);g.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.warn(g.getShaderInfoLog(h));return null}g.attachShader(p,h)}
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return null;g.useProgram(p);const c={};
 return{g,p,u:n=>c[n]??(c[n]=g.getUniformLocation(p,n)),tex(im){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE);const a=g.getExtension('EXT_texture_filter_anisotropic');if(a)g.texParameterf(g.TEXTURE_2D,a.TEXTURE_MAX_ANISOTROPY_EXT,8);return t},
 size(max=2){const d=Math.min(devicePixelRatio||1,max),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}g.viewport(0,0,w,h)}}}

const part=fn=>root=>{const ac=new AbortController,off=[()=>ac.abort()];fn(root,ac.signal,off,()=>ac.signal.aborted);return()=>off.forEach(f=>f())};
const onScroll=(run,signal)=>{let q=false;const ask=()=>{if(!q){q=true;requestAnimationFrame(()=>{q=false;if(!signal.aborted)run()})}};addEventListener('scroll',ask,{passive:true,signal});addEventListener('resize',ask,{signal});run()};
window.JF={
cloth:part((root,signal,off,dead)=>{const HERO=['JF-02','JF-01','JF-03','JF-04','JF-05','JF-06'],box=$('.jx-cloth',root),cv=$('canvas',box),pk=$('.jx-pick',root);
pk.innerHTML=HERO.map(r=>`<button data-r="${r}" aria-label="${by[r].n}" aria-pressed="false" style="background-image:url(${sm(r)})"></button>`).join('');
const vs=`in vec2 a;uniform float t,wind,sh;uniform vec2 asp,m;uniform float push,rt;uniform vec2 rp;out vec2 uv;out vec3 n;out float vz;
float H(vec2 p){float d=smoothstep(0.,1.,p.y);float z=sin(p.x*17.+sin(p.y*2.4+t*.5)*.9+t*.35)*(.016+.03*d)+sin(p.x*7.-t*.8+p.y*3.)*.034*d+sin(p.y*5.-t*1.3+p.x*2.)*.02*d*wind;
 vec2 q=(p-m)*vec2(1.,1.25);z+=push*.12*exp(-dot(q,q)*20.);float r=length((p-rp)*vec2(1.,1.25));z+=.035*sin(r*34.-rt*9.)*exp(-r*3.2-rt*1.5)*step(.001,rt)*smoothstep(0.,.1,p.y);return z;}
void main(){uv=a;float e=.006;float z=H(a);n=normalize(vec3(-(H(a+vec2(e,0.))-z)/e,(H(a+vec2(0.,e))-z)/e/1.25,1.));vz=z;
 vec2 p=vec2(a.x-.5,.5-a.y)*vec2(1.,1.25);p.x+=z*.35*a.y+sin(t*.6)*.012*a.y;p.y+=z*.12;p*=1.+z*.55;if(sh>.5)p+=vec2(.035,-.04)*(.4+a.y);gl_Position=vec4(p*asp,sh>.5?.5:-z,1.);}`;
const fs=`in vec2 uv;in vec3 n;in float vz;uniform sampler2D A,B;uniform float pr,sh,first;out vec4 o;
float tri(float x){return abs(fract(x)-.5)*2.;}
void main(){vec2 q=uv;if(q.y>1.-tri(q.x*42.)*.014||q.x<tri(q.y*52.)*.011||q.x>1.-tri(q.y*52.)*.011)discard;
 float N=170.,row=floor(q.y*N),loc=(pr*(N+7.)-row)/7.,x=mod(row,2.)<1.?q.x:1.-q.x;bool wv=x<loc;float lead=wv?smoothstep(.16,.0,loc-x)*step(loc,1.05):0.;float dist=q.y*N-pr*(N+7.);
 float warp=smoothstep(.34,.50,tri(q.x*110.));float bare=first>.5?1.:smoothstep(30.,6.,dist)*step(pr,.999);
 if(sh>.5){float k=wv?.30:mix(.30,.12*(1.-warp),bare);o=vec4(0.,0.,0.,k);return;}
 vec3 c;float al=1.;if(wv)c=texture(B,q).rgb;else{float th=1.-tri(q.x*110.);vec3 yarn=vec3(.97,.94,.87)*(.62+.45*th);vec3 oldc=first>.5?yarn:texture(A,q).rgb;float hole=bare*warp;al=1.-hole;c=mix(oldc,yarn,bare);}
 if(wv&&pr<.999){float fresh=smoothstep(26.,0.,-dist);float wy=1.-abs(fract(q.y*N)-.5)*2.;float ov=step(.5,fract((floor(q.x*110.)+row)*.5));vec3 thr=c*(.55+.75*mix(wy,1.-tri(q.x*110.),ov*.6));c=mix(c,thr*1.12,fresh);}
 vec3 L=normalize(vec3(-.55,.5,.75)),nn=normalize(n);float d=max(dot(nn,L),0.);float s=pow(max(dot(nn,normalize(L+vec3(0.,0.,1.))),0.),22.);
 c=pow(c,vec3(1.06))*(.36+.92*d)+s*.13*(.35+c);c=mix(c,vec3(1.,.93,.74)*1.15,lead*.85);if(al<.05)discard;o=vec4(c*al,al);}`;
const G=calm?null:gl2(cv,vs,fs);let cur=0,A=null,B=null,start=0,first=1,auto=true,next=0,busy=false;const T={};
const hero=root.closest('section'),hd=document.querySelector('header'),AC={'JF-01':'#ffc4ad','JF-02':'#9be6d8','JF-03':'#ecd06a','JF-04':'#cfe3b4','JF-05':'#ffb9d3','JF-06':'#f1e08a'},bgs=document.createElement('div');bgs.className='jx-bg';hero.prepend(bgs);hero.classList.add('jx-hero');
const tint=(d,quick)=>{const l=document.createElement('i');l.style.setProperty('--f',d.f);bgs.append(l);hero.style.setProperty('--accent',AC[d.r]);hd.style.setProperty('--hacc',AC[d.r]);const c=cv.getBoundingClientRect(),h=hero.getBoundingClientRect(),at=`${c.left+c.width/2-h.left}px ${c.top+c.height*.4-h.top}px`;
 const done=()=>{while(bgs.firstChild!==l&&bgs.contains(l))bgs.firstChild.remove()};if(quick||calm)return done();l.animate([{clipPath:`circle(0px at ${at})`},{clipPath:`circle(${Math.hypot(h.width,h.height)}px at ${at})`}],{duration:2100,easing:'cubic-bezier(.45,.05,.25,1)'}).onfinish=done};
const top=()=>hd.classList.toggle('jx-top',scrollY<=8);top();addEventListener('scroll',top,{passive:true,signal});off.push(()=>{hd.classList.remove('jx-top');hd.style.removeProperty('--hacc')});let one=true;
const mark=i=>{const d=by[HERO[i]];cur=i;tint(d,one);one=false;$$('button',pk).forEach((b,k)=>b.setAttribute('aria-pressed',k==i));const p=$('.jx-pn',root);p.innerHTML='<b></b> ';$('b',p).textContent=d.n;p.append(d.r)};
mark(0);
if(!G){pk.onclick=e=>{const b=e.target.closest('button');if(b){const i=HERO.indexOf(b.dataset.r);mark(i);const im=$('img',box);im.src=big(HERO[i]);im.alt=by[HERO[i]].n+' jacquard fabric'}}}
else{const{g,u}=G,X=70,Y=88,v=[],ix=[];for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++)v.push(i/X,j/Y);for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const a=j*(X+1)+i;ix.push(a,a+1,a+X+1,a+1,a+X+2,a+X+1)}
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);g.enableVertexAttribArray(0);const loc=g.getAttribLocation(G.p,'a');g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0);
 g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),g.STATIC_DRAW);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform1i(u('A'),0);g.uniform1i(u('B'),1);
 const M={x:.5,y:.6,tx:.5,ty:.6,p:0,tp:0},R={x:.5,y:.5,t:-9};let sc=1,ax=1,ay=1;
 const at=e=>{const r=cv.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width*2-1,ny=1-(e.clientY-r.top)/r.height*2;return[nx/ax+.5,.5-ny/ay/1.25]};
 cv.addEventListener('pointermove',e=>{const[a,b]=at(e);M.tx=a;M.ty=b;M.tp=a>-.05&&a<1.05&&b>0&&b<1.05?1:0});cv.addEventListener('pointerleave',()=>M.tp=0);
 cv.addEventListener('pointerdown',e=>{const[a,b]=at(e);R.x=a;R.y=b;R.t=performance.now()/1e3});
 const get=async i=>T[i]??=G.tex(await load(big(HERO[i])));
 const go=async i=>{if(busy||(i==cur&&!first))return;busy=true;try{const t=await get(i);A=B||t;B=t;mark(i);start=performance.now()}catch{}busy=false;next=performance.now()+10500;get((i+1)%HERO.length)};
 pk.onclick=e=>{const b=e.target.closest('button');if(b){auto=false;first=0;go(HERO.indexOf(b.dataset.r))}};
 let raf=0;const frame=now=>{if(dead())return;raf=requestAnimationFrame(frame);if(!B)return;G.size(1.75);const w=cv.width,h=cv.height,t=now/1e3;
  ay=1.74/1.25;ax=ay*h/w;if(ax>1.72){ay*=1.72/ax;ax=1.72}
  M.x+=(M.tx-M.x)*.09;M.y+=(M.ty-M.y)*.09;M.p+=(M.tp-M.p)*.06;const pr=clamp((now-start)/5200);if(pr>=1){if(first)first=0;if(auto&&now>next)go((cur+1)%HERO.length)}
  g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(u('t'),t);g.uniform1f(u('wind'),1);g.uniform2f(u('asp'),ax,ay);g.uniform2f(u('m'),M.x,M.y);g.uniform1f(u('push'),M.p);g.uniform2f(u('rp'),R.x,R.y);g.uniform1f(u('rt'),R.t<0?0:t-R.t);g.uniform1f(u('pr'),pr*(2-pr)*.5+pr*.5);g.uniform1f(u('first'),first);
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,A);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B);
  for(const s of[1,0]){g.uniform1f(u('sh'),s);g.drawElements(g.TRIANGLES,ix.length,g.UNSIGNED_SHORT,0)}};
 cv.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(raf);box.classList.remove('gl')});
 get(0).then(t=>{A=B=t;box.classList.add('gl');start=performance.now()+250;next=start+9000;get(1);const io=new IntersectionObserver(e=>{cancelAnimationFrame(raf);if(e[0].isIntersecting)raf=requestAnimationFrame(frame)});io.observe(box);off.push(()=>{io.disconnect();cancelAnimationFrame(raf);g.getExtension('WEBGL_lose_context')?.loseContext()})}).catch(()=>{});
}}),
shades:part((root,signal)=>{const SH=['#e3e0d3', '#c9c1a2', '#d3ce98', '#97803f', '#866e41', '#b89375', '#dbb9a5', '#a07976', '#8b6b6c', '#ac7c86', '#b7a1a8', '#a28f8c', '#85796f', '#9fa58f', '#a4b491', '#8bb3a4', '#8ca8a1', '#a3b4ab', '#708e88', '#738590', '#676f77', '#7c7f7c', '#525459'],fan=$('.jx-fan',root),bl=$$('button',fan),o=$('output',fan);
 const open=k=>bl.forEach((b,i)=>b.style.setProperty('--a',(-90-(90-90/bl.length*.6)*k+(180-108/bl.length)*k*i/(bl.length-1))+'deg'));
 onScroll(()=>{const f=fan.getBoundingClientRect(),H=innerHeight;open(calm?1:(k=>k*k*(3-2*k))(clamp((H*1.02-f.top)/(H*.62))))},signal);
 bl.forEach((b,i)=>{const f=()=>{bl.forEach(x=>x.classList.toggle('on',x==b));root.firstElementChild.style.setProperty('--tint',SH[i]);o.innerHTML=`${i+1}<small>shade on the card</small>`};b.onpointerenter=f;b.onfocus=f;b.onclick=f})}),
loom:part((root,signal,off,dead)=>{const lk=$('.jx-stick',root),sts=$$('.jx-st',root);let loomS=0,loomDraw=()=>{};
 onScroll(()=>{const H=innerHeight;let s=0,best=0;sts.forEach((e,i)=>{const r=e.getBoundingClientRect(),mid=innerWidth<981?H*.78:H*.5;if(r.top<mid){best=i;s=i+clamp((mid-r.top)/r.height)*.999}});sts.forEach((e,i)=>e.classList.toggle('on',i==best));loomS=s;loomDraw()},signal);
 {const cv=$('canvas',lk),fs=`in vec2 uv;uniform sampler2D I;uniform float s;uniform vec2 px;out vec4 o;
const vec3 RED=vec3(.74,.13,.10),IV=vec3(.93,.91,.87),DK=vec3(.115,.10,.14);const vec2 C=vec2(104.,130.),K=vec2(128.,160.);
float mk(vec2 p,float l){vec3 c=textureLod(I,p,l).rgb;return smoothstep(.13,.27,c.r-(c.g+c.b)*.5);}
float tri(float x){return abs(fract(x)-.5)*2.;}
vec3 art(vec2 p){float m=mk(p,1.6);return mix(vec3(.98),RED,m);}
vec3 chart(vec2 p){vec2 g=p*K,c=(floor(g)+.5)/K;float m=step(.5,mk(c,2.7));vec3 k=mix(vec3(.98),RED,m);vec2 e=fwidth(g);vec2 f=min(fract(g),1.-fract(g));float l=1.-smoothstep(0.,1.,min(f.x/e.x,f.y/e.y));vec2 G=g/8.,F=min(fract(G),1.-fract(G)),E=fwidth(G);float L=1.-smoothstep(.6,1.8,min(F.x/E.x,F.y/E.y));return mix(mix(k,vec3(.55,.62,.72),l*.55),vec3(.2,.3,.45),L*.7);}
vec3 warp(vec2 p,float k){float x=p.x*C.x*2.,a=tri(x),i=floor(x),d=fract(sin(i*12.9)*43758.);float on=step(p.y,k*1.5-d*.5);float sh=1.-a*a;return mix(DK,IV*(.45+.6*sh),on*smoothstep(.72,.55,a));}
vec3 weave(vec2 p){vec2 g=p*C*vec2(1.,2.),c=(floor(g)+.5)/(C*vec2(1.,2.));float m=step(.5,mk(c,2.2));float y=tri(g.y),x=tri(p.x*C.x*2.);bool ov=m>.5||mod(floor(g.x)+floor(g.y)*3.,8.)<1.;vec3 wf=RED*(.55+.62*(1.-y*y)),wp=IV*(.55+.5*(1.-x*x))*(.92+.08*(1.-y));return m>.5?wf:(ov?mix(wp,IV*.86,.5):wp);}
void main(){vec2 p=uv;float st=floor(s),k=fract(s);k=clamp((k-.08)/.72,0.,1.);vec3 c;
 if(st<1.)c=mix(vec3(.98),art(p),smoothstep(-.02,.0,k*1.5+.25-(p.x+p.y)*.5-.0));
 else if(st<2.){float w=k*1.1-(p.y);c=w>0.?chart(p):art(p);if(abs(w)<.004)c=RED;}
 else if(st<3.){c=k*1.25>p.y+.02?warp(p,k*1.3):chart(p);}
 else if(st<4.){float N=C.y*2.,r=floor(p.y*N),l=(k*(N+5.)-r)/5.,x=mod(r,2.)<1.?p.x:1.-p.x;c=x<l?weave(p):warp(p,3.);if(x<l&&x>l-.12&&l<1.1)c+=.45;}
 else{float w=k*1.35-(p.x*.35+p.y);c=w>0.?texture(I,p).rgb:weave(p);c+=smoothstep(.09,0.,abs(w-.05))*.35;}
 o=vec4(c,1.);}`;
const G=gl2(cv,'in vec2 a;out vec2 uv;void main(){uv=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',fs);
if(G&&!calm){const io=new IntersectionObserver(async e=>{if(!e[0].isIntersecting)return;io.disconnect();const{g,u}=G;const t=G.tex(await load(big('JF-01')));lk.classList.add('gl');g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(G.p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 let sh=loomS,on=false;const f=()=>{sh+=(loomS-sh)*.16;const more=Math.abs(loomS-sh)>.001;G.size(2);g.bindTexture(g.TEXTURE_2D,t);g.uniform1f(u('s'),sh);g.drawArrays(g.TRIANGLES,0,3);on=more;if(more)requestAnimationFrame(f)};loomDraw=()=>{if(!on){on=true;requestAnimationFrame(f)}};loomDraw();addEventListener('resize',loomDraw,{signal});off.push(()=>g.getExtension('WEBGL_lose_context')?.loseContext())},{rootMargin:'600px'});io.observe(lk)}}}),
gallery:()=>()=>{},map:()=>()=>{},drape:()=>()=>{},
words:part((root,signal)=>{const d=$('div div',root);onScroll(()=>{const r=d.getBoundingClientRect(),k=calm?0:clamp(r.top/innerHeight,-.6,1.2);d.style.setProperty('--w',k*150);d.style.setProperty('--y',-k*420+'px')},signal)}),
rolls:part((root,signal)=>{const rs=$$('.roll',root),op=r=>rs.forEach(x=>x.classList.toggle('on',x==r));rs.forEach(r=>{r.addEventListener('pointerenter',e=>e.pointerType=='mouse'&&op(r));r.addEventListener('click',()=>{op(r);if(innerWidth<801)setTimeout(()=>r.scrollIntoView({behavior:calm?'auto':'smooth',block:'nearest',inline:'center'}),420)});r.addEventListener('focus',()=>op(r));r.addEventListener('keydown',e=>{if(e.target==r&&(e.key=='Enter'||e.key==' ')){e.preventDefault();op(r)}})});
 const lab=()=>$$('[data-add]',root).forEach(b=>{const on=window.JFpick.has(b.dataset.add);b.setAttribute('aria-pressed',on);b.textContent=on?'Added':'Add swatch'});$$('[data-add]',root).forEach(b=>b.addEventListener('click',()=>window.JFpick.toggle(b.dataset.add)));addEventListener('jfpick',lab,{signal});lab()}),
ribbon:part((root,signal)=>{const[a,b]=$$('.jx-rib div',root);onScroll(()=>{const r=root.getBoundingClientRect(),x=calm?0:(innerHeight-r.top)*.3;a.style.transform=`translate3d(${-x-40}px,0,0)`;b.style.transform=`translate3d(${x-b.scrollWidth*.35}px,0,0)`},signal)}),
room:part(root=>{const S={curtain:['Curtains','JF-04','0 20 640 600'],chair:['Armchair','JF-02','600 160 420 440'],cushion:['Cushion','JF-06','600 160 420 440'],dress:['Dress','JF-01','930 130 310 460']},F=['JF-02','JF-01','JF-03','JF-04','JF-06','JF-08','JF-11','JF-14','JF-16','JF-20'];let it='chair';const sc=$('#scene',root),ri=$('.jx-ri',root),rs=$('.jx-rs',root),nar=matchMedia('(max-width:700px)');
ri.innerHTML=Object.entries(S).map(([k,v])=>`<button class="chip" data-i="${k}">${v[0]}</button>`).join('');rs.innerHTML=F.map(r=>`<button class="sw" data-r="${r}" aria-label="${by[r].n}" title="${by[r].n}" style="background-image:url(${sm(r)})"></button>`).join('');
const set=(k,r)=>{S[k][1]=r;$$(`#p-${k} image`).forEach(i=>i.setAttribute('href',(k=='curtain'||k=='dress')?big(r):sm(r)))};const ui=()=>{$$('button',ri).forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==it));$$('button',rs).forEach(b=>b.setAttribute('aria-pressed',b.dataset.r==S[it][1]));sc.setAttribute('viewBox',nar.matches?S[it][2]:'0 0 1240 620');root.firstElementChild.style.setProperty('--tint',by[S[it][1]].f)};
ri.onclick=e=>{const b=e.target.closest('button');if(b){it=b.dataset.i;ui()}};rs.onclick=e=>{const b=e.target.closest('button');if(b){set(it,b.dataset.r);ui();if(!calm)$(`g[data-i=${it}]`,sc).animate([{opacity:.25},{opacity:1}],450)}};sc.onclick=e=>{const g=e.target.closest('g[data-i]');if(g){it=g.dataset.i;ui()}};nar.onchange=ui;ui();
const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();for(const k in S)set(k,S[k][1])}},{rootMargin:'500px'});io.observe(root)})
};
/* links from the added sections, and the swatch request tray */
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-go]');if(b)window.JFgo?.(b.dataset.go)});
{let p=[];try{p=JSON.parse(sessionStorage.jfPick||'[]').filter(r=>by[r])}catch{}
const t=document.createElement('div');t.id='jx-tray';t.innerHTML='<div></div><span role="status"></span><button class="btn btn-accent" data-go="contact">Request swatches</button>';document.body.append(t);
const sync=()=>{try{sessionStorage.jfPick=JSON.stringify(p)}catch{}$('div',t).innerHTML=p.slice(-4).map(r=>`<img src="${sm(r)}" alt="">`).join('');$('span',t).textContent=p.length+(p.length==1?' swatch':' swatches');t.classList.toggle('on',p.length>0&&window.JFroute!='contact');document.body.classList.toggle('jx-tr',t.classList.contains('on'));dispatchEvent(new Event('jfpick'))};
window.JFpick={has:r=>p.includes(r),toggle:r=>{p=p.includes(r)?p.filter(x=>x!=r):[...p,r];sync()},text:()=>p.length?'Please send swatches of: '+p.map(r=>`${by[r].n} (${r})`).join(', ')+'. ':'' ,sync,clear:()=>{p=[];sync()}};sync()}
/* sections rise gently as they come into view; nothing is hidden if this never runs */
{let io;window.JFreveal=()=>{io?.disconnect();if(calm||!('IntersectionObserver'in window))return;requestAnimationFrame(()=>{io=new IntersectionObserver(es=>{let n=0;for(const e of es)if(e.isIntersecting){io.unobserve(e.target);if(e.boundingClientRect.top>innerHeight*.55)e.target.animate([{opacity:0,transform:'translateY(46px)'},{opacity:1,transform:'none'}],{duration:850,delay:Math.min(n++,6)*80,fill:'backwards',easing:'cubic-bezier(.2,.7,.2,1)'})}},{rootMargin:'0px 0px -4% 0px'});
 $$('main h2,.jx-step,main .section-head p,.cat-grid>*,.export-grid>*,.export-steps>*,.val-grid>*,.ab-makes>*,.coll-grid>*,.jx-grid>*,.stats-grid>*,.manifesto-points>*,.serve-grid>*,.cta-grid>*,.jx-shelf').forEach(e=>io.observe(e))})}}
{const w=document.createElement('a');w.id='jx-wa';w.href='https://wa.me/919978633155?text='+encodeURIComponent("Hello Jagannath Fabrics, I'd like to know more about your fabrics.");w.target='_blank';w.rel='noopener';w.setAttribute('aria-label','Chat on WhatsApp');w.innerHTML=`<svg viewBox="0 0 24 24" fill="currentColor"><path d="${window.JFWA}"/></svg>`;document.body.append(w)}
/* pick glass over any real fabric photo */
if(matchMedia('(hover:hover)').matches){const gl=document.createElement('div');gl.id='jx-glass';document.body.append(gl);const hide=()=>gl.style.opacity=0;
 document.addEventListener('pointermove',e=>{const k=e.target.closest?.('[data-real]');if(!k)return hide();const r=k.getBoundingClientRect(),z=Math.max(1500/r.width,2),W=Math.max(r.width,r.height*.8)*z,h=W*1.25,ox=(W-r.width*z)/2,oy=(h-r.height*z)/2,x=(e.clientX-r.left)*z+ox,y=(e.clientY-r.top)*z+oy,u=big(k.dataset.real);if(gl.dataset.u!=u){gl.dataset.u=u;gl.style.backgroundImage=`url(${u}),url(${sm(k.dataset.real)})`}gl.style.backgroundSize=`${W}px ${h}px`;gl.style.backgroundPosition=`${80-x}px ${80-y}px`;gl.style.transform=`translate(${e.clientX-86}px,${e.clientY-86}px)`;gl.style.opacity=1});
 addEventListener('scroll',hide,{passive:true});document.addEventListener('click',hide)}
}
