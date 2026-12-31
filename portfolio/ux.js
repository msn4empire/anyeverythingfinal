// App motion: a concept ordering app. Pick a moment and it plays; each one has a job to do.
{
const I={Cart:'<path d="M3 4h2.4l2.2 11h10.2l2-8H6.200"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="16.500" cy="19.500" r="1.500"/>',Chai:'<path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8 3v2.500M12.500 3v2.500"/>',Samosa:'<path d="M12 4.500c.7 0 1.300.4 1.700 1L21 17.500c.6 1-.1 2-1.200 2H4.200c-1.100 0-1.800-1-1.200-2L10.300 5.500c.4-.6 1-1 1.700-1zM8 15.500h8"/>',Juice:'<path d="M6 8h12l-1.300 12H7.300zM12 8V5l3.500-2M7 13.500h10"/>',Pickup:'<path d="M12 21s7-6 7-11.200A7 7 0 0 0 5 9.800C5 15 12 21 12 21z"/><circle cx="12" cy="10" r="2.500"/>',Reward:'<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z"/>',Time:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',Alert:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500v5.500M12 16.300v.2"/>'};
const svg=(d,w=1.75)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,tick=svg('<path d="m5 12.500 4.500 4.500L19 7.500"/>',2.6);
const it=(k,n,p,yes)=>`<div class="it"><span class="ic">${svg(I[k])}</span><div><b>${n}</b><small>₹${p}</small></div><span class="chip${yes?' yes a2':''}"><span>${yes?'1':'Add'}</span></span></div>`;
const S=[
{t:'Add to cart',h:'It heard you',w:'The tap worked, and here is where your item went.',m:'The button becomes a count, a dot travels to the cart, then the total slides up. Half a second for the travel, eased so it lands softly.',
 s:`<h4>Snacks</h4><span class="cart">${svg(I.Cart)}<b>1</b></span>${it('Chai','Masala chai',25,1)}${it('Samosa','Samosa',20)}${it('Juice','Orange juice',60)}<span class="fly"></span><div class="bar"><span>1 item</span><span>₹25</span></div>`},
{t:'Track an order',h:'Where is my order?',w:'What is done, what is next, and when to walk in.',m:'The line fills in the same direction you read, so progress needs no explaining. Only the last step pulses, because only that one needs you.',
 s:`<h4>Your order</h4><small>Ready in about 6 minutes</small><div class="steps"><i></i>${[['Order received','We have your payment'],['Being made','Fresh, not reheated'],['Ready to collect','Counter 2']].map(([a,b],n)=>`<div class="st" style="--n:${n}"><u>${tick}</u>${a}<small>${b}</small></div>`).join('')}</div>`},
{t:'Earn a reward',h:'A small win',w:'You earned something, and you can use it now.',m:'The last stamp drops with weight and the card gives a little. A short pause, then the reward arrives. The pause is what makes it feel earned.',
 s:`<h4>Rewards</h4><div class="card"><b>Chai card</b><small style="color:#3d3000">6 stamps for a free chai</small><div class="dots">${`<i>${svg(I.Chai)}</i>`.repeat(6)}</div></div><div class="won">Free chai unlocked<small>Use it on your next order</small></div>`},
{t:'Fix a failed payment',h:'Nothing is lost',w:'The payment failed, no money left, and here is another way.',m:'One small shake marks the problem. Then attention moves straight to the option that works, and the button confirms it.',
 s:`<h4>Payment</h4><div class="msg">${svg(I.Alert)}<div><b>Card did not go through</b><small>Nothing was charged. Try UPI.</small></div></div><div class="way">Card</div><div class="way pick_">UPI</div><div class="pay"><span class="p1 gone">Pay ₹105</span><span class="spin gone"></span><span class="p2">Paid ₹105</span></div>`}];
const r=document.getElementById('ux'),tabs=r.querySelector('.tabs'),app=r.querySelector('.fone'),say=r.querySelector('.say');
tabs.innerHTML=S.map((x,i)=>`<button type="button" aria-pressed="false" data-u="${i}">${x.t}</button>`).join('');
app.innerHTML=S.map(x=>`<div class="scr">${x.s}</div>`).join('');
r.querySelector('.icons').innerHTML=Object.entries(I).map(([n,d])=>`<li>${svg(d,1.5)}${n}</li>`).join('');
const us=[...app.children],bs=[...tabs.children];let cur=0;
const show=i=>{cur=i;us.forEach((u,k)=>{u.classList.remove('play');u.classList.toggle('on',k===i)});void app.offsetWidth;us[i].classList.add('play');bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));say.innerHTML=`<h3>${S[i].h}</h3><dl><div><dt>What it tells you</dt><dd>${S[i].w}</dd></div><div><dt>How it moves</dt><dd>${S[i].m}</dd></div></dl>`};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.u)});
show(0);new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&show(cur)),{threshold:.6}).observe(app);
}
