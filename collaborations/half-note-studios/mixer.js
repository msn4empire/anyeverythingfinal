// Four real stems of one song. Files carry a second of wrapped audio either side, so the loop has no gap.
{
const $=q=>document.querySelector(q),v=$('#watch video'),tall=matchMedia('(orientation:portrait)');
const pick=()=>{if(!v.paused||v.currentTime)return;const n=tall.matches?'tall':'wide';v.poster=`media/film-${n}.jpg`;v.src=`media/film-${n}.mp4`};pick();tall.addEventListener('change',pick);
const play=$('#play'),note=$('#note'),ch=[...document.querySelectorAll('.sl')].map(el=>({el,cv:el.querySelector('canvas'),r:el.querySelector('input'),m:0,buf:new Float32Array(1024)}));
let ac,on=false,mixed=true,src=[],dry,wet;
const vol=r=>Math.pow(r.value/80,2);
const build=async()=>{const A=window.AudioContext||window.webkitAudioContext;ac=new A();const bus=ac.createGain(),lim=ac.createDynamicsCompressor();lim.threshold.value=-3;lim.ratio.value=12;lim.attack.value=.002;lim.release.value=.12;lim.connect(ac.destination);
wet=ac.createGain();bus.connect(wet).connect(lim);dry=ac.createGain();dry.gain.value=0;
const hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),mono=ac.createGain();hp.type='highpass';hp.frequency.value=420;lp.type='lowpass';lp.frequency.value=2600;mono.channelCount=1;mono.channelCountMode='explicit';bus.connect(mono).connect(hp).connect(lp).connect(dry).connect(lim);
await Promise.all(ch.map(async c=>{const b=await(await fetch(`media/${c.r.dataset.k}.mp3`)).arrayBuffer();c.audio=await new Promise((a,z)=>ac.decodeAudioData(b,a,z));c.g=ac.createGain();c.g.gain.value=vol(c.r);c.an=ac.createAnalyser();c.an.fftSize=1024;c.g.connect(c.an);c.g.connect(bus)}));side()};
const side=()=>{if(ac){wet.gain.setTargetAtTime(mixed?1:0,ac.currentTime,.02);dry.gain.setTargetAtTime(mixed?0:1.1,ac.currentTime,.02)}$('#before').setAttribute('aria-pressed',!mixed);$('#after').setAttribute('aria-pressed',mixed)};
const stop=()=>{src.forEach(s=>s.stop());src=[];on=false;play.textContent='Play'};
play.onclick=async()=>{if(on)return stop();v.pause();try{if(!ac){play.disabled=true;play.textContent='Loading';await build()}await ac.resume();const t=ac.currentTime+.05;src=ch.map(c=>{const s=ac.createBufferSource();s.buffer=c.audio;s.loop=true;s.loopStart=1;s.loopEnd=17;s.connect(c.g);s.start(t,1);return s});on=true;play.textContent='Stop'}catch{ac=null;play.textContent='Play';note.textContent='The song did not load. Check your connection and press Play again.'}play.disabled=false};
v.addEventListener('play',()=>on&&stop());
$('#before').onclick=()=>{mixed=false;side()};$('#after').onclick=()=>{mixed=true;side()};
ch.forEach(c=>c.r.addEventListener('input',()=>ac&&c.g&&c.g.gain.setTargetAtTime(vol(c.r),ac.currentTime,.015)));
const paint=()=>{requestAnimationFrame(paint);const b=$('#mix').getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;for(const c of ch){let p=0;if(on&&c.an){c.an.getFloatTimeDomainData(c.buf);for(const x of c.buf)p=Math.max(p,Math.abs(x))}c.m=Math.max(p,c.m*.92);
const D=Math.min(devicePixelRatio||1,2),W=c.cv.clientWidth,H=c.cv.clientHeight;if(c.cv.width!==Math.round(W*D)){c.cv.width=Math.round(W*D);c.cv.height=Math.round(H*D)}const g=c.cv.getContext('2d');g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const w=W<110?5:9,s=w*1.7,n=Math.max(3,Math.floor(W/s)),x0=(W-n*s+s-w)/2;
for(let i=0;i<n;i++){const u=Math.abs((i+.5)/n-.5)*2,h=Math.min(1,c.m*1.5*(1-.55*u*u))*H;g.fillStyle='#2a160b';g.fillRect(x0+i*s,0,w,H);const l=g.createLinearGradient(0,H,0,0);l.addColorStop(0,'#c2540f');l.addColorStop(.6,'#ffae4a');l.addColorStop(1,'#fff3e2');g.fillStyle=mixed?l:'#8b95a5';g.fillRect(x0+i*s,H-h,w,h)}}};paint();
}
