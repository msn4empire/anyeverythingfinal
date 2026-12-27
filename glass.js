// The rim light follows the pointer or the scroll; Chromium on a computer also bends the page at the glass edge.
{
const root=document.documentElement;let q=0;const rim=a=>{if(q)return;q=requestAnimationFrame(()=>{q=0;root.style.setProperty('--lgt',a.toFixed(1)+'deg')})};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){addEventListener('scroll',()=>rim(scrollY*.12),{passive:true});if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>rim(Math.atan2(e.clientY-innerHeight/2,e.clientX-innerWidth/2)*57.3),{passive:true})}
const bends=!!(navigator.userAgentData&&navigator.userAgentData.brands.some(b=>b.brand==='Chromium'))&&matchMedia('(hover:hover)').matches;
if(bends){
const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width',0);svg.setAttribute('height',0);svg.style.position='absolute';svg.setAttribute('aria-hidden','true');document.body.append(svg);let id=0;
const make=el=>{const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h||w*h>1.2e6)return;const key=w+'x'+h;if(el._lg===key)return;el._lg=key;
const s=w>500?.5:1,W=Math.round(w*s),H=Math.round(h*s),r=Math.min(parseFloat(getComputedStyle(el).borderRadius)||0,w/2,h/2)*s,B=Math.min(26*s,W/2,H/2),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),d=g.createImageData(W,H),p=d.data;
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const px=x+.5-W/2,py=y+.5-H/2,ax=Math.abs(px)-W/2+r,ay=Math.abs(py)-H/2+r,ox=Math.max(ax,0),oy=Math.max(ay,0),l=Math.hypot(ox,oy),dist=r-l-Math.min(Math.max(ax,ay),0);let nx=0,ny=0;if(l>0){nx=ox/l;ny=oy/l}else if(ax>ay)nx=1;else ny=1;const m=Math.pow(1-Math.min(1,Math.max(0,dist)/B),2),i=(y*W+x)*4;p[i]=128-Math.sign(px)*nx*m*127;p[i+1]=128-Math.sign(py)*ny*m*127;p[i+2]=128;p[i+3]=255}
g.putImageData(d,0,0);let f=el._f;if(!f){f=document.createElementNS(NS,'filter');f.id='lg'+ ++id;f.setAttribute('color-interpolation-filters','sRGB');el._f=f;svg.append(f)}
for(const[k,v]of[['x',0],['y',0],['width',w],['height',h],['filterUnits','userSpaceOnUse'],['primitiveUnits','userSpaceOnUse']])f.setAttribute(k,v);
f.innerHTML=`<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="64" xChannelSelector="R" yChannelSelector="G"/>`;
el.style.setProperty('--bend',`url(#${f.id})`);el.style.setProperty('--soft',w*h>60000?'9px':'4px')};
const ro=new ResizeObserver(es=>es.forEach(e=>make(e.target))),seen=new WeakSet(),scan=()=>document.querySelectorAll('.lg').forEach(e=>{if(!seen.has(e)){seen.add(e);ro.observe(e)}});scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})}
}
