// Scroll-driven opening. Each page sets window.scene(p, w, h) and p runs from 0 to 1.
(()=>{const trip=document.querySelector('.trip'),st=document.querySelector('.stage');
if(!trip||matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('still');return}
const go=t=>window.scene(t,st.clientWidth,st.clientHeight);let cur=-1,busy=0;
const goal=()=>Math.min(1,Math.max(0,-trip.getBoundingClientRect().top/(trip.offsetHeight-st.clientHeight)));
const step=()=>{const g=goal();cur=cur<0?g:cur+(g-cur)*.16;if(Math.abs(g-cur)<.0004)cur=g;go(cur);busy=cur===g?0:requestAnimationFrame(step)};
const wake=()=>{busy||=requestAnimationFrame(step)};addEventListener('scroll',wake,{passive:true});addEventListener('resize',()=>{cur=goal();go(cur)});step()})();
