
const st=document.getElementById('st'),cv=document.getElementById('cv'),g=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.ln').forEach(l=>{l.innerHTML=[...l.textContent].map(ch=>'<span class="c">'+ch+'</span>').join('')});
const cs=[...document.querySelectorAll('.c')];let W,H,L={x:0,y:0},ptr=null,pt=0,intro=true,t0=performance.now(),dots=[];
function rs(){const d=Math.min(devicePixelRatio,2);W=innerWidth;H=st.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
dots=Array.from({length:rm?0:55},()=>({x:Math.random()*W,y:Math.random()*H,v:.15+Math.random()*.35,a:.15+Math.random()*.5,c:Math.random()<.5?'242,163,58':'91,192,217'}))}
addEventListener('resize',()=>{rs();if(rm)frame(performance.now())});rs();
addEventListener('pointermove',e=>{ptr={x:e.clientX,y:e.clientY-st.getBoundingClientRect().top};pt=performance.now();if(intro&&performance.now()-t0>800)intro=false});
['click','keydown','touchstart'].forEach(t=>addEventListener(t,()=>{intro=false},{passive:true}));
const ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,mob=()=>W<760;
function frame(now){const t=(now-t0)/1000;let T;
if(rm)T={x:W*.7,y:H*.5};
else if(intro&&t<3.6){const k=ez(Math.min(1,t/3.4));T={x:W*(mob()?.3:.36)+(W*(mob()?.5:.38))*k,y:H*(mob()?.38:.5)+H*(mob()?.2:-.04)*k};}
else{intro=false;T=(ptr&&now-pt<4000)?ptr:{x:W*(.55+.2*Math.sin(t*.35)),y:H*(.5+.1*Math.sin(t*.5))}}
L.x+=(T.x-L.x)*(rm?1:.09);L.y+=(T.y-L.y)*(rm?1:.09);
st.style.setProperty('--lx',L.x+'px');st.style.setProperty('--ly',L.y+'px');st.style.setProperty('--r',Math.max(W,H)*.34+'px');
const R=Math.max(W,H)*.16,top=st.getBoundingClientRect().top,rects=cs.map(c=>c.getBoundingClientRect());
cs.forEach((c,i)=>{const r=rects[i],d=Math.hypot(r.left+r.width/2-L.x,r.top+r.height/2-top-L.y),k=Math.max(0,1-d/R),w=Math.round(300+(rm?300:520)*k*k);
c.style.fontVariationSettings='"wght" '+w+',"wdth" 125';c.style.color='rgba(237,230,214,'+(.6+.4*k).toFixed(2)+')';c.style.textShadow=k>.04?'0 0 '+(26*k).toFixed(0)+'px rgba(242,163,58,'+(.6*k).toFixed(2)+')':'none'});
g.clearRect(0,0,W,H);dots.forEach(p=>{p.y-=p.v;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}g.fillStyle='rgba('+p.c+','+p.a+')';g.fillRect(p.x,p.y,2,2)});
if(!rm)requestAnimationFrame(frame)}
requestAnimationFrame(frame);
