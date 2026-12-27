// Logo intro: everything is a function of time, so the page and the exported video match exactly.
{
const $=q=>document.querySelector(q),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const io=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},back=x=>{x=clamp(x);return 1+2.1*Math.pow(x-1,3)+1.1*Math.pow(x-1,2)};
const cv=$('#hero canvas'),g=cv.getContext('2d'),range=$('.mark input'),h1=$('h1'),cap=$('#cap'),film=location.hash==='#film';
const letters=[...h1.textContent].map(c=>{const s=document.createElement('span');s.textContent=c===' '?'\u00a0':c;s.setAttribute('aria-hidden','true');return s});h1.replaceChildren(...letters);
if(film)document.documentElement.classList.add('film');
let W=1,H=1,D=1,wood,lit;
const size=()=>{D=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;
wood=g.createLinearGradient(0,0,0,H);[[0,'#a8622a'],[.1,'#7a4219'],[.34,'#40210d'],[.7,'#28140a'],[1,'#1b0e07']].forEach(s=>wood.addColorStop(...s));
lit=g.createLinearGradient(0,H*.6,0,H);[[0,'#ff8a2a'],[.5,'#ffd08a'],[1,'#ff8a2a']].forEach(s=>lit.addColorStop(...s))};
let level=.72;
const draw=t=>{
g.setTransform(D,0,0,D,0,0);g.fillStyle='#120904';g.fillRect(0,0,W,H);
const slim=W<700,gap=slim?17:26,w=gap*.66,n=Math.ceil(W/gap)+1,on=io(0,1,t),rise=io(1.7,2.5,t),axis=H*.79,max=H*(slim?.105:.13);
for(let i=0;i<n;i++){const x=i*gap-(n*gap-W)/2,u=(x+w/2)/W,open=io(0,.55,t-Math.abs(u-.5)*1.1);
g.globalAlpha=.25+.75*open*on;g.fillStyle=wood;g.fillRect(x,0,w,H);
const e=Math.sin(Math.PI*clamp(u)),a=(Math.abs(Math.sin(i*.55+t*2.6)*.5+Math.sin(i*.23-t*1.7)*.35+Math.sin(i*1.3+t*4.1)*.25))*(.35+.65*e)*level*rise,h=3+a*max;
g.globalAlpha=rise;g.fillStyle=lit;g.fillRect(x,axis-h,w,h*2)}
g.globalAlpha=1;
// the ceiling light, drawn from the middle outwards
const y=H*.018,half=W*.5*io(.1,1,t);g.shadowColor='#ff9a35';g.shadowBlur=34*D;g.fillStyle='#ffe0ae';g.fillRect(W/2-half,y,half*2,4);g.shadowBlur=0;
$('#head').style.strokeDashoffset=1.01*(1-io(.5,1.25,t));$('#head').style.opacity=t>.5?1:0;
$('#stem').style.strokeDashoffset=1.2*(1-io(1.05,1.6,t));$('#stem').style.opacity=t>1.05?1:0;
const up=back((t-1.55)/.75);cap.setAttribute('transform',`translate(0 ${lerp(120,14,level*up)})`);cap.style.opacity=io(1.5,1.65,t);
letters.forEach((s,i)=>{const q=io(0,.6,t-2-i*.035);s.style.opacity=q;s.style.fontStretch=Math.round(lerp(50,W<700?78:112,q))+'%'})};
size();addEventListener('resize',size);
range.addEventListener('input',()=>{level=range.value/100;$('.hint').style.opacity=0;if(still)draw(9)});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(film)window.frame=t=>draw(t);
else if(still)draw(9);
else{let t0,last=0;const heads=[...document.querySelectorAll('.k')];const tick=now=>{requestAnimationFrame(tick);t0??=now;if(scrollY<H)draw((now-t0)/1000);
for(const k of heads){const r=k.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const v=io(0,.6,1-r.top/innerHeight);k.style.setProperty('--st',Math.round(lerp(55,innerWidth<700?88:112,v))+'%')}}};requestAnimationFrame(tick)}
}
