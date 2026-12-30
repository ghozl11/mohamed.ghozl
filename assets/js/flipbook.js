/* Page-turning report viewer. Markup: <div class="fb" data-src="dir/" data-n="31" data-w="1800" data-h="1391" data-title="..."> with page 1 as a plain <img> fallback. */
document.querySelectorAll('.fb').forEach(el=>{
  const src=el.dataset.src,N=+el.dataset.n,W=+el.dataset.w,H=+el.dataset.h,title=el.dataset.title,deep='hash' in el.dataset;
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  const url=(n,small)=>src+String(n).padStart(2,'0')+(small?'-s':'')+'.webp';
  const pic=(img,n)=>{if(img.dataset.n===String(n))return;img.dataset.n=n;img.sizes=sizes();img.srcset=url(n,1)+' 900w, '+url(n)+' 1800w';img.src=url(n);img.alt=title+', page '+n+' of '+N};
  const sizes=()=>Math.round(el.clientWidth||900)+'px';
  let cur=1,busy=false,raf=0,warm=false;
  el.style.setProperty('--ar',W+'/'+H);el.tabIndex=0;el.setAttribute('role','group');el.setAttribute('aria-label',title+', page viewer. Use the left and right arrow keys to turn pages.');
  el.innerHTML='<div class="fb-stage"><div class="fb-page fb-under"><img draggable="false"></div><div class="fb-page fb-leaf" hidden><div class="fb-face"><img draggable="false" alt=""></div><div class="fb-face fb-back"></div></div></div>'+
    '<div class="fb-bar"><button data-a="prev" aria-label="Previous page">←</button><button data-a="next" aria-label="Next page">→</button><input type="range" min="1" max="'+N+'" value="1" aria-label="Go to page"><span class="fb-num" role="status"></span><button data-a="zoom">Zoom</button><button data-a="full">Full screen</button></div>'+
    '<p class="fb-hint">Drag a page, click its edge, or use the arrow keys.</p>';
  const $=s=>el.querySelector(s),stage=$('.fb-stage'),under=$('.fb-under'),ui=$('.fb-under img'),leaf=$('.fb-leaf'),li=$('.fb-leaf img'),rng=$('input'),num=$('.fb-num'),B=a=>$('[data-a='+a+']');
  if(!el.requestFullscreen)B('full').remove();
  /* neighbours load only once the reader is near the viewer */
  const preload=()=>{if(warm)[cur+1,cur-1,cur+2].forEach(n=>{if(n>0&&n<=N){const i=new Image();i.sizes=sizes();i.srcset=url(n,1)+' 900w, '+url(n)+' 1800w'}})};
  const label=()=>{rng.value=cur;num.textContent=cur+' / '+N;B('prev').disabled=cur===1;B('next').disabled=cur===N};
  const rest=()=>{pic(ui,cur);leaf.hidden=true;under.style.setProperty('--sh',0);label();preload();if(deep)history.replaceState(null,'',cur>1?'#page='+cur:location.pathname+location.search)};
  /* t: 0 = leaf lying flat on the book, 1 = fully turned away */
  const pose=t=>{const s=Math.sin(t*Math.PI);leaf.style.setProperty('--ry',(-180*t)+'deg');leaf.style.setProperty('--sh',s);leaf.style.setProperty('--lo',t>.6?Math.max(0,1-(t-.6)/.4):1);under.style.setProperty('--sh',(1-t)*.7)};
  const lift=(to)=>{const fwd=to>cur;pic(li,fwd?cur:to);pic(ui,fwd?to:cur);pose(fwd?0:1);leaf.hidden=false};
  const run=(a,b,done)=>{const t0=performance.now(),d=Math.max(180,720*Math.abs(b-a));busy=true;const f=now=>{const k=Math.min(1,Math.max(0,(now-t0)/d)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pose(a+(b-a)*e);if(k<1)raf=requestAnimationFrame(f);else{busy=false;done()}};raf=requestAnimationFrame(f)};
  const go=to=>{to=Math.min(N,Math.max(1,to));if(busy||to===cur)return;if(still.matches){cur=to;rest();return}
    const fwd=to>cur;lift(to);run(fwd?0:1,fwd?1:0,()=>{cur=to;rest()})};
  /* drag to turn, or click the left or right side */
  let d=null;
  stage.addEventListener('pointerdown',e=>{if(busy||e.button)return;el.focus({preventScroll:true});d={x:e.clientX,y:e.clientY,to:0,t:0}});
  addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;
    if(!d.to){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-d.y))return;const to=cur+(dx<0?1:-1);if(to<1||to>N||still.matches)return;d.to=to;lift(to)}
    const fwd=d.to>cur,k=Math.min(1,Math.max(0,(fwd?-dx:dx)/(stage.clientWidth*.9)));d.t=k;pose(fwd?k:1-k)});
  const up=e=>{if(!d)return;const g=d;d=null;
    if(!g.to){if(e.type==='pointerup'){const dx=e.clientX-g.x;if(Math.abs(dx)>=30&&still.matches)go(cur+(dx<0?1:-1));else if(Math.hypot(dx,e.clientY-g.y)<8){const r=stage.getBoundingClientRect();go(cur+(e.clientX>r.left+r.width/2?1:-1))}}return}
    const fwd=g.to>cur,ok=g.t>.2&&e.type==='pointerup',a=fwd?g.t:1-g.t,b=ok===fwd?1:0;run(a,b,()=>{if(ok)cur=g.to;rest()})};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  el.addEventListener('keydown',e=>{if(e.target===rng)return;const k={ArrowRight:cur+1,PageDown:cur+1,ArrowLeft:cur-1,PageUp:cur-1,Home:1,End:N}[e.key];if(k===undefined)return;e.preventDefault();go(k)});
  rng.addEventListener('input',()=>{num.textContent=rng.value+' / '+N});rng.addEventListener('change',()=>{const v=+rng.value;if(busy)label();else go(v)});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='next')go(cur+1);if(a==='prev')go(cur-1);
    if(a==='full')document.fullscreenElement?document.exitFullscreen():el.requestFullscreen();
    if(a==='zoom'){const z=document.createElement('dialog');z.className='fb-zoom';z.setAttribute('aria-label',title+', page '+cur+' enlarged');z.innerHTML='<button class="x" aria-label="Close">×</button><div class="fb-pan" tabindex="0"><img src="'+url(cur)+'" alt="'+title+', page '+cur+'"></div>';el.appendChild(z);z.addEventListener('close',()=>{z.remove();b.focus()});z.querySelector('.x').onclick=()=>z.close();z.addEventListener('keydown',x=>x.stopPropagation());z.showModal()}});
  const fromHash=()=>{const m=/^#page=(\d+)$/.exec(location.hash);if(!m)return false;cur=Math.min(N,Math.max(1,+m[1]));rest();return true};
  if(deep)addEventListener('hashchange',()=>{if(!busy&&fromHash())el.scrollIntoView({block:'center'})});
  const near=()=>{warm=true;ui.loading='eager';preload()};ui.loading='lazy';
  if(!(deep&&fromHash())){pic(ui,1);leaf.hidden=true;label()}
  if(window.IntersectionObserver){const io=new IntersectionObserver(x=>{if(x.some(i=>i.isIntersecting)){io.disconnect();near()}},{rootMargin:'300px'});io.observe(el)}else near();
});
