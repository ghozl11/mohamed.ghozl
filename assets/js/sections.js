{
const nav=document.querySelector('.nav'),hero=document.getElementById('st');
const onS=()=>nav.classList.toggle('solid',scrollY>hero.offsetHeight-80);addEventListener('scroll',onS,{passive:true});onS();
/* video: plays inside the page on the real site, opens YouTube elsewhere */
document.querySelectorAll('.vplay').forEach(a=>a.addEventListener('click',e=>{
  if(!/github\.io$|ghozl/.test(location.hostname))return;
  e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0';
  f.title='Nature Eye Labs video';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;a.replaceWith(f)}));
/* WIC chapter: hero zoom and sticky photo steps */
const w=document.getElementById('wic'),wh=w.querySelector('.wh'),fr=[...w.querySelectorAll('.wfr img')],st=[...w.querySelectorAll('.wsteps>li')],rmw=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!rmw){const z=()=>{const r=wh.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)wh.style.setProperty('--wp',Math.min(1,Math.max(0,1-r.bottom/(innerHeight+r.height))*2).toFixed(3))};addEventListener('scroll',z,{passive:true});z()}
const set=k=>{fr.forEach(i=>i.classList.toggle('on',i.dataset.k===k));st.forEach(s=>s.classList.toggle('on',s.dataset.k===k))};
if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)set(x.target.dataset.k)}),{rootMargin:'-40% 0px -50% 0px'});st.forEach(s=>io.observe(s))}
/* click any section photo to see it large */
const lb=document.createElement('dialog');lb.className='lbx';document.body.appendChild(lb);
document.addEventListener('click',e=>{const i=e.target.closest('.nfig img,.ig img,.app img,.dimg img,.wfig img');if(!i)return;
  lb.innerHTML='<button class="x" aria-label="Close">×</button><img src="'+i.getAttribute('src')+'" alt="'+(i.alt||'').replace(/"/g,'&quot;')+'">'+(i.alt?'<p>'+i.alt.replace(/</g,'&lt;')+'</p>':'');lb.showModal()});
lb.addEventListener('click',()=>lb.close());
}
