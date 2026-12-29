/* Before and after: one video holds raw (left half, left sound) and finished (right half, right sound), so both sides never drift. */
(()=>{
const root=document.getElementById('ba');if(!root)return;
const items=[
{k:'agri',n:'Classic Land',d:'Agriculture land reel in Hindi',f:['Voice cleaned','Colour graded','Framed closer','Captions added','3D icons and titles added']},
{k:'preethi',n:'Preethi Wellbeing',d:'Relationship advice reel',f:['Voice cleaned','Colour graded','Captions added','Story scenes added']},
{k:'nextgen',n:'NextGen Scholars',d:'Education reel',f:['Voice cleaned','Colour graded','Captions added','Story scenes added']},
{k:'farm',n:'Classic Land',d:'Farmhouse reel in Hindi',f:['Voice cleaned','Colour graded','Framed closer','Captions and titles added']},
{k:'kalsa',n:'Kalsavogue',d:'3D product film, first version to final',a:'First version',b:'Final',f:['Embroidery redrawn','Colours refined','Fabric title rewritten']},
{k:'himachal',n:'Himachal snowfall',d:'Travel story in Hindi',f:['Voice cleaned','Framed lower','Snow scenes added','Hindi captions added']}];
const $=s=>root.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage=$('.cmp'),cv=$('canvas'),cx=cv.getContext('2d'),v=$('video'),pane=$('.pane'),knob=$('.knob'),pill=$('.pill'),list=$('.fix'),pick=$('.pick'),shots=$('.shots'),snd=$('.snd');
const W=540,H=960;let cur=-1,s=.5,seen=false,touched=false,hint=0,img=null,ready=false,ac=null,ga,gb,on=false,tab;
pick.innerHTML=items.map((t,i)=>`<button type="button" data-n="${i}" aria-pressed="false"><img src="ba/${t.k}-3.jpg" width="72" height="64" alt="" loading="lazy"><span>${t.n}<small>${t.d}</small></span></button>`).join('');
const paint=()=>{const src=ready?v:img;if(!src)return;const w=ready?v.videoWidth/2:img.naturalWidth/2,h=ready?v.videoHeight:img.naturalHeight,x=Math.round(W*(1-s));
if(x>0)cx.drawImage(src,0,0,w*x/W,h,0,0,x,H);if(x<W)cx.drawImage(src,w+w*x/W,0,w*(W-x)/W,h,x,0,W-x,H)};
const gains=()=>{if(!ac)return;const t=ac.currentTime;ga.gain.setTargetAtTime(on?Math.cos(s*Math.PI/2):0,t,.03);gb.gain.setTargetAtTime(on?Math.sin(s*Math.PI/2):0,t,.03)};
const set=x=>{s=Math.min(1,Math.max(0,x));stage.style.setProperty('--x',(1-s)*100+'%');const f=items[cur].f,n=f.length,lit=s<.1?0:Math.min(n,1+Math.floor((s-.1)/.75*n));
[...list.children].forEach((l,i)=>l.classList.toggle('on',i<lit));const t=lit?f[lit-1]:items[cur].a||'Raw footage';if(pill.textContent!==t){pill.textContent=t;if(!still&&pill.animate)pill.animate([{opacity:0,transform:'translate(-50%,10px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:260,easing:'ease-out'})}
stage.classList.toggle('noB',s>.82);stage.classList.toggle('noA',s<.18);const p=Math.round(s*100);knob.setAttribute('aria-valuenow',p);knob.setAttribute('aria-valuetext',`${p}% finished, ${t}`);gains();paint()};
const play=()=>{if(seen&&v.getAttribute('src'))v.play().catch(()=>{})};
const load=i=>{if(i===cur)return;cur=i;ready=false;const t=items[i];[...pick.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
$('.ttl').textContent=t.n;$('.dsc').textContent=t.d;const A=t.a||'Before',B=t.b||'After';$('.be').textContent=A;$('.af').textContent=B;list.innerHTML=t.f.map(x=>`<li>${x}</li>`).join('');
shots.innerHTML=[1,2,3].map(n=>`<figure><img src="ba/${t.k}-${n}.jpg" width="900" height="800" loading="lazy" alt="${t.n}, ${A.toLowerCase()} on the left and ${B.toLowerCase()} on the right"><figcaption><span>${A}</span><span>${B}</span></figcaption></figure>`).join('');
const m=new Image;m.onload=()=>{if(items[cur]!==t)return;img=m;if(!ready)paint()};m.src=`ba/${t.k}-3.jpg`;
v.pause();v.removeAttribute('src');if(seen){v.src=`ba/${t.k}.mp4`;if(!still||touched)play()}set(s)};
v.addEventListener('playing',()=>{ready=true});
const loop=now=>{if(!seen)return;requestAnimationFrame(loop);if(hint&&!touched){const q=(now-hint)/3200;if(q>=1){hint=0;set(.55)}else if(q>0)set(.5+.42*Math.sin(q*Math.PI*2)*(1-q*.35)+.05*q)}else if(ready&&!v.paused)paint()};
new IntersectionObserver(e=>{const was=seen;seen=e[e.length-1].isIntersecting;if(seen&&!was){if(!v.getAttribute('src'))v.src=`ba/${items[cur].k}.mp4`;if(!still||touched)play();if(!touched&&!still&&hint===0)hint=performance.now()+500;requestAnimationFrame(loop)}else if(!seen)v.pause()},{threshold:.35}).observe(stage);
const at=e=>{const r=stage.getBoundingClientRect();set(1-(e.clientX-r.left)/r.width)};let sx=0,sy=0,drag=false;
stage.addEventListener('pointerdown',e=>{if(e.button)return;sx=e.clientX;sy=e.clientY;drag=e.pointerType==='mouse'||!!e.target.closest('.knob');touched=true;if(drag){stage.setPointerCapture(e.pointerId);at(e)}});
stage.addEventListener('pointermove',e=>{if(!e.buttons)return;if(!drag&&Math.abs(e.clientX-sx)>6&&Math.abs(e.clientX-sx)>Math.abs(e.clientY-sy)){drag=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}}if(drag)at(e)});
stage.addEventListener('pointerup',e=>{if(!drag&&Math.hypot(e.clientX-sx,e.clientY-sy)<8)at(e);drag=false;play()});stage.addEventListener('pointercancel',()=>{drag=false});
knob.addEventListener('keydown',e=>{const d={ArrowLeft:.05,ArrowDown:-.05,ArrowRight:-.05,ArrowUp:.05}[e.key];if(d){e.preventDefault();touched=true;set(s+d);play()}else if(e.key==='Home'||e.key==='End'){e.preventDefault();touched=true;set(e.key==='End'?1:0)}});
pick.addEventListener('click',e=>{const b=e.target.closest('button');if(b)load(+b.dataset.n)});
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)snd.hidden=true;
const sound=x=>{on=x;snd.setAttribute('aria-pressed',on);snd.textContent=on?'Turn sound off':'Hear the difference';v.muted=!on;gains()};
snd.addEventListener('click',()=>{touched=true;if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='playback';ac=new AC;const m=ac.createMediaElementSource(v),sp=ac.createChannelSplitter(2);ga=ac.createGain();gb=ac.createGain();ga.gain.value=gb.gain.value=0;m.connect(sp);sp.connect(ga,0);sp.connect(gb,1);ga.connect(ac.destination);gb.connect(ac.destination)}catch(_){snd.hidden=true;return}}
ac.resume();if(!on)document.querySelectorAll('#films video').forEach(x=>x.pause());if(!on)document.dispatchEvent(new Event('quiet'));sound(!on);play()});
const films=document.getElementById('films');films&&films.addEventListener('play',()=>on&&sound(false),true);
document.addEventListener('hush',()=>on&&sound(false));
load(0);
})();
