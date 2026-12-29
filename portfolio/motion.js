// Scroll-driven motion for the portfolio. Without this file, or with reduced motion on, the page is a plain gallery.
{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};

// Photo viewer
const dlg=$('dialog'),open=i=>{$('img',dlg).src=i.src;$('img',dlg).alt=i.alt;dlg.showModal()};
$$('.ph img').forEach(i=>{i.tabIndex=0;i.setAttribute('role','button')});
document.addEventListener('click',e=>{if(e.target.matches('.ph img,.row img'))open(e.target);else if(e.target===dlg||e.target.closest('dialog button'))dlg.close()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.ph img'))open(e.target)});

const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Logo intros play each time they come into view
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('run',e.isIntersecting)),{threshold:.35});
$$('.stage').forEach(s=>io.observe(s));
// Site tour videos play only while visible
const vo=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.1});
if(still)$$('#web video').forEach(v=>v.controls=true);else{
$$('#web video').forEach(v=>vo.observe(v));
document.documentElement.classList.add('m');

// Name, letter by letter
let n=0;$$('h1 span').forEach(s=>s.innerHTML=[...s.textContent].map(c=>`<b style="--i:${n++}">${c}</b>`).join(''));

// Product drum: photos stand around a cylinder that turns with the scroll
const drumBox=$('#ring .ph'),drum=document.createElement('div'),items=$$('img',drumBox);drum.className='drum';drumBox.append(drum);drum.append(...items);
let radius=0,stops=[];
const layDrum=()=>{const slim=innerWidth<700,h=slim?Math.min(innerHeight*.5,innerWidth*.72):Math.min(innerHeight*.52,innerWidth*.46,520),gap=h*.16,ws=items.map(i=>h*Math.min(i.width_,slim?1.15:9)),tot=ws.reduce((a,b)=>a+b+gap,0);radius=tot/(2*Math.PI)*1.06;let a=0;stops=[];
items.forEach((im,i)=>{const mid=(a+(ws[i]+gap)/2)/tot*360;a+=ws[i]+gap;stops.push(mid);Object.assign(im.style,{width:ws[i]+'px',height:h+'px',left:-ws[i]/2+'px',top:-h/2+'px',transform:`rotateY(${mid}deg) translateZ(${radius}px)`})})};
items.forEach(i=>i.width_=parseFloat(i.style.getPropertyValue('--r')));

// Food: two tilted rows sliding opposite ways
const foodBox=$('#food .ph'),rows=document.createElement('div');rows.className='rows';
const food=$$('img',foodBox),mk=(l,hide)=>l.map(i=>{const c=i.cloneNode();c.removeAttribute('style');c.loading='eager';if(hide){c.alt='';c.removeAttribute('tabindex');c.removeAttribute('role')}return c});
[food,[...food].reverse()].forEach((l,k)=>{const r=document.createElement('div');r.className='row ph_';r.append(...mk(l,k),...mk(l,1),...mk(l,1));rows.append(r)});
foodBox.replaceWith(rows);$$('.row img[tabindex]').forEach(i=>i.addEventListener('keydown',e=>e.key==='Enter'&&open(i)));

// Live shows: strips of three-sided prisms, like a rotating billboard
const tri=$('.tri'),shows=$$('#live .ph img');let prisms=[];
const layTri=()=>{const W=innerWidth,H=tri.clientHeight,c=W<700?7:14,w=W/c,ap=w/(2*Math.sqrt(3)),ar=1500/840,bw=Math.max(W,H*ar),bh=bw/ar;
tri.innerHTML=Array.from({length:c},(_,i)=>`<div style="left:${i*w}px;width:${w+1}px;height:${H}px">${shows.map((s,k)=>`<i style="background-image:url(${s.getAttribute('src')});background-size:${bw}px ${bh}px;background-position:${-(i*w)-(bw-W)/2}px ${-(bh-H)/2}px;transform:rotateY(${k*120}deg) translateZ(${ap}px)"></i>`).join('')}</div>`).join('');
prisms=[...tri.children].map(d=>[d,ap])};

// Brands: a counter you fly through, a rolling cylinder of names, then the full list
const bs=$('#brands'),bpin=$('.pin',bs),num=$('.num',bs),lbl=$('.lbl',bs),cap=$('.cap',bs),bl=$$('li',bs).map(el=>({el,b:$('b',el),t:$('span',el),c:el.dataset.c.match(/\w\w/g).map(h=>parseInt(h,16))})),N=bl.length;
num.setAttribute('role','img');num.setAttribute('aria-label',N);num.innerHTML=Array.from({length:N+1},(_,i)=>`<i aria-hidden="true">${String(i).replace(/(.)$/,'<u style="text-decoration:none">$1</u>')}</i>`).join('');
let bS=60,bW=300,bH=700;
const layBrands=()=>{const ul=$('ul',bs);bW=ul.clientWidth;bH=$('h2',bs).offsetHeight;bs.style.setProperty('--s','100px');
for(const o of bl)o.w=[50,100,150].map(s=>{o.b.style.fontStretch=s+'%';return o.b.offsetWidth/100});
bS=Math.min(bW/Math.max(...bl.map(o=>o.w[0]))*.98,bH*.24);bs.style.setProperty('--s',bS+'px');
for(const o of bl){const f=bW/bS*.98,[a,b,c]=o.w;o.max=f<=a?50:f<b?50+(f-a)/(b-a)*50:f<c?100+(f-b)/(c-b)*50:150;o.up=o.max<150?1:Math.min(1.7,f/c);o.st=0}
num.style.transform='none';const n=num.getBoundingClientRect(),z=num.lastChild.lastChild.getBoundingClientRect();num.style.transformOrigin=`${z.left+z.width/2-n.left}px 50%`};

// Headings stretch from condensed to wide while fitting the line exactly
const heads=$$('.k').map(el=>({el}));
const fit=()=>heads.forEach(h=>{const e=h.el;e.style.fontStretch='150%';e.style.fontSize='100px';e.style.width='max-content';e.style.maxWidth='none';const w=e.offsetWidth;e.style.width=e.style.maxWidth='';h.low=!!e.closest('#places,#live');h.w=Math.min(e.parentElement.clientWidth-2*Math.max(16,innerWidth*.04),1320)-(h.low?80:0);e.style.fontSize=Math.min(h.w/w*98,innerHeight*.24,210)+'px'});

const scenes=['hero','brands','web','places','ring','live'].map(id=>({el:document.getElementById(id),p:0,id}));
const lay=()=>{layDrum();layTri();layBrands();fit()};lay();document.fonts?.load('800 100px Anybody').then(()=>{fit();layBrands()}).catch(()=>{});
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth!==lw||Math.abs(innerHeight-lh)>140){lw=innerWidth;lh=innerHeight;lay();gl&&gl.size()}});

/* ---- Hero: every photo is a sheet of light points that bursts and forms the next one ---- */
const makeGL=()=>{
const cv=$('#gl'),g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g||!g.getParameter(g.MAX_VERTEX_TEXTURE_IMAGE_UNITS))return null;
const VS=`attribute vec2 a;uniform sampler2D A,B;uniform vec2 sa,sb,m;uniform float t,T,asp,ps,intro;varying vec3 c;varying float b;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){float r=h(a),r2=h(a+3.7);float d=r*.35+(1.-a.x)*.65;float l=clamp(t*1.7-d*.7,0.,1.);float e=l*l*(3.-2.*l);
vec3 ca=texture2D(A,a).rgb,cb=texture2D(B,a).rgb;c=mix(ca,cb,smoothstep(.35,.65,l));float lum=dot(c,vec3(.3,.6,.1));
vec2 q=(a-.5)*vec2(2.,-2.);vec2 p=mix(q*sa,q*sb,e);
b=max(sin(3.14159*l),intro);float th=r*6.283;
vec3 o=vec3(sin(p.y*3.1+T*.7+th),cos(p.x*2.7-T*.6+th),sin((p.x-p.y)*2.3+T*.5+r2*6.283))*b*(.12+r2*.75);
float s=b*(1.5-.45*length(p))*1.1;p=mat2(cos(s),sin(s),-sin(s),cos(s))*p;
vec3 w=vec3(p,0.)+o;w.z+=b*(lum-.35)*1.3+intro*r2*1.2;float f=2.6/(2.6-min(w.z,2.));
vec2 n=vec2(w.x/asp,w.y)*f;vec2 k=(n-m)*vec2(asp,1.);float kd=length(k);float push=exp(-kd*kd*22.)*.16;n+=normalize(k+.0001)*push*(.4+r)/vec2(asp,1.);
c*=1.+b*.55;gl_Position=vec4(n,0.,1.);gl_PointSize=ps*f*mix(1.12,.3+r*.75,min(1.,b*1.6+push*4.));}`;
const FS=`precision mediump float;varying vec3 c;varying float b;void main(){if(b>.03&&length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(c,1.);}`;
const QV=`attribute vec2 a;uniform vec2 s;uniform float asp;varying vec2 u,n;void main(){u=a;n=(a-.5)*vec2(2.,-2.)*s;gl_Position=vec4(n.x/asp,n.y,0.,1.);}`;
const QF=`precision mediump float;uniform sampler2D A;uniform float k;uniform vec2 m;varying vec2 u,n;void main(){gl_FragColor=vec4(texture2D(A,u).rgb,k*smoothstep(.2,.5,length(n-m)));}`;
const prog=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error('link '+g.getProgramInfoLog(p));const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return[p,u]};
const[pp,pu]=prog(VS,FS),[qp,qu]=prog(QV,QF);
const small=innerWidth<800,nx=small?300:520,ny=small?200:300,pts=new Float32Array(nx*ny*2);for(let y=0,i=0;y<ny;y++)for(let x=0;x<nx;x++){pts[i++]=(x+.5)/nx;pts[i++]=(y+.5)/ny}
const pb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,pb);g.bufferData(g.ARRAY_BUFFER,pts,g.STATIC_DRAW);const qb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,qb);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);
const names=['peak','necklace','chicken','smoke'],tex=names.map(()=>null);
names.forEach((n,i)=>{const im=new Image();im.onload=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);tex[i]={t,ar:im.width/im.height}};im.src=`photos/${n}.jpg`});
let asp=1,dpr=1,start=0,m=[9,9],mt=[9,9];const size=()=>{dpr=Math.min(devicePixelRatio||1,small?2:1.5);cv.width=cv.clientWidth*dpr;cv.height=cv.clientHeight*dpr;asp=cv.width/cv.height;g.viewport(0,0,cv.width,cv.height)};size();
const at=e=>mt=[e.clientX/innerWidth*2-1,1-e.clientY/cv.clientHeight*2];addEventListener('pointermove',at,{passive:true});addEventListener('pointerdown',at,{passive:true});document.addEventListener('pointerleave',()=>mt=[9,9]);addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')mt=[9,9]});addEventListener('pointercancel',()=>mt=[9,9]);
// half-size of a photo: fill the screen, but never crop away more than about half of it
const sz=ar=>{const cover=Math.max(1,asp/ar),contain=Math.min(1,asp/ar),k=Math.min(cover,contain*(small?4:1.9));return[ar*k,k]};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;$('#hero').classList.remove('gl')});
return{size,draw(p,now){if(!tex[0])return;start=start||now;const intro=1-ease(200,2800,now-start),x=clamp(p*1.06)*(names.length-1),i=Math.min(names.length-2,Math.floor(x)),t=ease(.3,.95,x-i),A=tex[i]||tex[0],B=tex[i+1]||A,sa=sz(A.ar),sb=sz(B.ar);
for(let k=0;k<2;k++)m[k]=mt[0]===9||m[0]===9?mt[k]:lerp(m[k],mt[k],.12);
g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);const settle=Math.min(1-intro*12,t<.5?1-t*14:1-(1-t)*14);
g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,A.t);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,B.t);
g.disable(g.BLEND);g.useProgram(pp);g.uniform1i(pu.A,0);g.uniform1i(pu.B,1);g.uniform2fv(pu.sa,sa);g.uniform2fv(pu.sb,sb);g.uniform2fv(pu.m,m);g.uniform1f(pu.t,t);g.uniform1f(pu.T,now/1000);g.uniform1f(pu.asp,asp);g.uniform1f(pu.intro,intro);
const s=t<.5?sa:sb;g.uniform1f(pu.ps,Math.max(s[0]/nx,s[1]/ny)*cv.height);g.bindBuffer(g.ARRAY_BUFFER,pb);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.drawArrays(g.POINTS,0,nx*ny);
if(settle>0){g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.useProgram(qp);g.uniform1i(qu.A,t<.5?0:1);g.uniform2fv(qu.s,s);g.uniform1f(qu.asp,asp);g.uniform1f(qu.k,settle);g.uniform2f(qu.m,m[0]*asp,m[1]);g.bindBuffer(g.ARRAY_BUFFER,qb);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLE_STRIP,0,4)}}}};
let gl=null;try{gl=makeGL()}catch(e){console.warn('Hero animation off:',e.message)}
if(gl)$('#hero').classList.add('gl');

/* ---- One loop drives every scene ---- */
const who=$('.who'),labs=$$('.lab'),lap=$('.lap'),mob=$('.mob'),pl=$$('#places img'),rw=$$('.row'),film=$('#films'),bars=$$('.r i');
const draw={
hero(p,now){who.style.opacity=1-ease(.05,.16,p);who.style.transform=`translateY(${-ease(0,.18,p)*90}px)`;who.style.visibility=p>.17?'hidden':'';
labs.forEach((l,i)=>{const c=(i+1)/3/1.06,o=ease(c-.13,c-.03,p)*(i<2?1-ease(c+.09,c+.17,p):1);l.style.opacity=o;l.style.fontStretch=lerp(50,innerWidth<700?100:130,ease(c-.13,c+.06,p))+'%'});gl&&gl.draw(p,now)},
brands(p){const roll=ease(0,.09,p)*N,zoom=clamp((p-.1)/.11),z3=zoom*zoom*zoom;for(const i of num.children)i.style.transform=`translateY(${-roll*100}%)`;
num.style.transform=`scale(${1+z3*26})`;num.style.opacity=1-ease(.8,1,zoom);num.style.visibility=zoom>=1?'hidden':'';lbl.style.opacity=1-ease(0,.25,zoom);
const show=ease(.45,.95,zoom),y=clamp((p-.21)/.62)*(N-1),i0=Math.min(N-2,Math.floor(y)),x=i0+ease(.22,.78,y-i0),flat=ease(.86,.95,p),slim=bW<700,top=slim?74:84,row=(bH-top-(slim?92:40))/N,ls=Math.min(row*(slim?.46:.62)/bS,1);
const A=bl[i0].c,B=bl[i0+1].c,f=x-i0,E=bl[N-1].c;bpin.style.background=`rgb(${A.map((v,k)=>Math.round(lerp(lerp(v,B[k],f),E[k],flat)))})`;
bl.forEach((o,i)=>{const d=i-x,a=clamp(d*24,-88,88)*Math.PI/180,R=bS*2.9,near=1-clamp(Math.abs(d)),v=near*near*(3-2*near),yl=top+row*(i+(slim?.32:.5))-bH/2,st=Math.round(lerp(lerp(50,o.max,v),100,ease(.5,1,flat))),sc=lerp(lerp(1,o.up,v),ls,ease(0,.65,flat));
if(st!==o.st){o.st=st;o.b.style.fontStretch=st+'%'}
o.b.style.transform=`translate3d(0,${lerp(R*Math.sin(a)+clamp(d)*(slim?40:60)+Math.sign(d)*Math.min(1,Math.abs(d))*(bl[Math.round(x)].up-1)*bS*.4*(1-Math.min(1,2*Math.abs(x-Math.round(x)))),yl,flat)}px,${lerp(R*(Math.cos(a)-1),0,flat)}px) rotateX(${lerp(-a*180/Math.PI,0,flat)}deg) scale(${sc})`;
o.b.style.opacity=show*lerp(lerp(.22*Math.cos(a),1,v),1,flat);
o.t.style.opacity=ease(.985,1,flat);o.t.style.transform=slim?`translate(0,${yl+row*.24}px)`:`translate(${bW-70}px,${yl}px) translate(-100%,-50%)`});
const c=bl[Math.round(x)].t.textContent;if(cap.textContent!==c)cap.textContent=c;cap.style.transform=`translateY(${bS*.58*bl[Math.round(x)].up+(slim?4:6)}px)`;cap.style.opacity=show*(1-ease(0,.01,flat))*(1-ease(.01,.1,Math.abs(x-Math.round(x))))},
web(p){const a=ease(0,.62,p);lap.style.transform=`rotateX(${lerp(62,0,a)}deg) rotateZ(${lerp(-9,0,a)}deg) scale(${lerp(.72,1,a)})`;const b=ease(.3,.85,p);mob.style.transform=`translate3d(${lerp(130,0,b)}%,${lerp(50,0,b)}%,60px) rotate(${lerp(38,0,b)}deg)`;mob.style.opacity=ease(.28,.45,p)},
places(p){const x=p*1.08*2;pl.forEach((im,i)=>{const inn=i?ease(0,1,x-i+1):1,out=clamp(x-i);im.style.clipPath=i?`circle(${inn*125}% at ${i%2?82:18}% 78%)`:'none';im.style.transform=`scale(${lerp(1.35,1,inn)+out*.25})`})},
ring(p){const n=items.length,x=clamp(p*1.1-.04)*(n-1),i=Math.min(n-2,Math.floor(x)),deg=lerp(stops[i],stops[i+1],ease(.12,.88,x-i));drum.style.transform=`translateZ(${-radius}px) rotateX(-4deg) rotateY(${-deg}deg)`;
items.forEach((im,k)=>{const c=Math.cos((stops[k]-deg)*Math.PI/180);im.style.filter=`brightness(${lerp(.25,1,clamp(c*1.6-.5))})`;im.style.pointerEvents=c>.6?'':'none'})},
live(p){const x=p*1.1*2;prisms.forEach(([d,ap],i)=>{const o=i/prisms.length*.45,v=[0,1].reduce((s,k)=>s+ease(.2+o,.55+o,x-k),0);d.style.transform=`translateZ(${-ap}px) rotateY(${-v*120}deg)`})}
};
const e0=el=>el.closest('section').getBoundingClientRect().top;
let last=0;
const tick=now=>{requestAnimationFrame(tick);const H=innerHeight,dt=Math.min(60,now-last);last=now;const k=1-Math.pow(.0018,dt/1000);
for(const s of scenes){const r=s.el.getBoundingClientRect();if(r.bottom<-50||r.top>H+50){s.p=r.top>0?0:1;continue}const pin=s.el.firstElementChild.offsetHeight,t=clamp(-r.top/Math.max(1,r.height-pin));s.p=Math.abs(t-s.p)<.0004?t:lerp(s.p,t,k);draw[s.id](s.p,now)}
for(const h of heads){const r=h.el.getBoundingClientRect();if(r.bottom<0||r.top>H)continue;const v=clamp((H-(h.low?e0(h.el):r.top))/(H*(h.low?1.1:.55))),st=Math.round(lerp(50,150,v*v*(3-2*v)));if(st!==h.st){h.st=st;h.el.style.fontStretch=st+'%'}}
const fr=rows.getBoundingClientRect();if(fr.bottom>0&&fr.top<H){const q=(H-fr.top)/(H+fr.height);rw.forEach((r,i)=>{const w=r.scrollWidth/3,x=q*w*.95+now*.018;r.style.transform=`translateX(${i?-w+x%w:-(x%w)}px)`})}
const f=film.getBoundingClientRect();if(f.bottom>0&&f.top<H){const q=(f.top+f.height/2-H/2)/H;const turn=innerWidth>760;[...film.children].forEach((c,i)=>c.style.transform=turn?`translateY(${clamp(q,0,1)*(20+i%4*36)}px) rotateY(${clamp((i%4-1.5)*-9*Math.min(1,Math.abs(q)),-16,16)}deg)`:`rotateX(${clamp(q*-14,-10,10)}deg)`)}
for(const b of bars){const r=b.getBoundingClientRect();if(r.bottom>0&&r.top<H*1.1)b.style.transform=`scaleX(${ease(1,.62,r.top/H)})`}
};
requestAnimationFrame(tick);
}
}
