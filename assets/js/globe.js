
{
const box=document.getElementById('gbox'),el=document.getElementById('gcv'),cap=document.getElementById('gcap'),lab=document.getElementById('glab'),pl=document.getElementById('plist'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PL={cairo:['Cairo, Egypt',30.04,31.24,'in'],sokhna:['Ain Sokhna, Egypt',29.6,32.35,'in'],geneva:['Geneva, Switzerland',46.2,6.14,'in'],uae:['Abu Dhabi, UAE',24.45,54.37,'remote'],dc:['Washington, DC',38.9,-77.04,'remote'],berlin:['Berlin, Germany',52.52,13.4,'hybrid']},
E=[['Groupe Atlantic, CoTherm plant','Graduation project intern, Lean and Quality','Sep 2025 to May 2026','cairo','in','Work'],
['CAIDP, Center for AI and Digital Policy','AI policy researcher: Luxembourg report for the 2026 AI and Democratic Values Index','Jan to Mar 2026','dc','remote','Programme'],
['ITU Generation Connect Young Leadership Programme','Fellow','2024 to 2025','geneva','in','Programme'],
['TU Berlin Winter School','Innovation Management and Entrepreneurship','Feb to Apr 2025','berlin','hybrid','Training'],
['Co-Develop','Project assistant and quality control, Digital Public Infrastructure Summit 2025','Aug to Oct 2024','cairo','','Work'],
['SLB','Well construction intern','Aug to Sep 2024','cairo','in','Work'],
['IRENA GROWTH','Energy Access Team Lead, policy brief','Apr to Jul 2024','uae','remote','Programme'],
['MCV, bus manufacturing','Mechanical design intern','Jul 2024, one month','cairo','in','Work'],
['Siemens Energy','Hydraulics and pneumatics training','Nov 2022','sokhna','in','Training'],
['Egyptian Space Agency','Intern','Sep to Oct 2022','cairo','','Training'],
['Ain Shams University research cluster','Research intern, composite wind-turbine blades','Jul to Sep 2022','cairo','','Work'],
['Public Transport Authority','Maintenance engineer intern','Aug 2022','cairo','','Work']];
const MN={in:'In person',remote:'Remote',hybrid:'Hybrid'};
const nIn=new Set(E.filter(e=>e[4]==='in'||e[4]==='hybrid').map(e=>PL[e[3]][0].split(', ').pop())).size;
document.getElementById('pst').innerHTML=[[E.length,'roles, internships and programmes'],[nIn,'countries where I worked or trained in person'],[E.filter(e=>e[4]==='remote').length,'remote roles with teams abroad']].map(s=>'<div><dt>'+s[0]+'</dt><dd>'+s[1]+'</dd></div>').join('');
pl.innerHTML=E.map((e,i)=>'<li data-i="'+i+'"><span class="k"><span>'+e[5]+'</span>'+(e[4]?'<span class="md '+e[4]+'">'+MN[e[4]]+'</span>':'')+'</span><h3>'+e[0]+'</h3><p class="rl">'+e[1]+'</p><p>'+e[2]+' · '+PL[e[3]][0]+'</p></li>').join('');
const lis=[...pl.children];let R,pins={},act=null,run=false,vis=false,G,S,C,cl,arcs=[],tgt={x:.3,y:0},cur={x:.3,y:0},drag=null,idle=0,wv=window.THREE?new THREE.Vector3():null;
try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:el,antialias:true,alpha:true})}catch(x){box.classList.add('nogl')}
const V=(la,lo,r)=>{const p=(90-la)*Math.PI/180,t=(lo+180)*Math.PI/180;return new THREE.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t))};
if(R){S=new THREE.Scene();C=new THREE.PerspectiveCamera(32,1,.1,100);C.position.z=6.2;G=new THREE.Group();S.add(G);
const L=u=>{const t=new THREE.TextureLoader().load(u,()=>R.render(S,C));t.anisotropy=8;return t},sun=new THREE.Vector3(-.9,.35,.75).normalize();
G.add(new THREE.Mesh(new THREE.SphereGeometry(1.5,128,128),new THREE.ShaderMaterial({uniforms:{d:{value:L('assets/textures/day.jpg')},n:{value:L('assets/textures/night.jpg')},s:{value:sun}},
vertexShader:'varying vec2 u;varying vec3 N;varying vec3 W;void main(){u=uv;N=normalize(mat3(modelMatrix)*normal);W=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform sampler2D d,n;uniform vec3 s;varying vec2 u;varying vec3 N;varying vec3 W;void main(){vec3 n2=normalize(N);vec3 v=normalize(cameraPosition-W);float k=dot(n2,s);float m=smoothstep(-.15,.25,k);vec3 dc=texture2D(d,u).rgb;'+
'float sea=smoothstep(.02,.12,dc.b-max(dc.r,dc.g)*.9);vec3 day=dc*(.22+1.05*max(k,0.));float sp=pow(max(dot(reflect(-s,n2),v),0.),38.)*sea*.75;day+=vec3(1.,.92,.8)*sp;'+
'vec3 nc=texture2D(n,u).rgb;vec3 night=nc*vec3(1.25,1.05,.8)*1.5+vec3(.01,.02,.04);vec3 c=mix(night,day,m);float f=pow(1.-max(dot(n2,v),0.),3.);c+=vec3(.25,.55,1.)*f*(.25+.75*m)*.9;gl_FragColor=vec4(c,1.);}'})));
cl=new THREE.Mesh(new THREE.SphereGeometry(1.512,96,96),new THREE.MeshLambertMaterial({color:0xffffff,alphaMap:L('assets/textures/clouds.jpg'),transparent:true,opacity:.42,depthWrite:false}));G.add(cl);
const dl=new THREE.DirectionalLight(0xffffff,1.05);dl.position.copy(sun);S.add(dl,new THREE.AmbientLight(0xffffff,.04));
S.add(new THREE.Mesh(new THREE.SphereGeometry(1.66,96,96),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{s:{value:sun}},
vertexShader:'varying vec3 N;varying vec3 Wn;void main(){N=normalize(normalMatrix*normal);Wn=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform vec3 s;varying vec3 N;varying vec3 Wn;void main(){float i=pow(max(0.,.74-dot(N,vec3(0.,0.,1.))),4.5);float lit=.35+.65*smoothstep(-.4,.5,dot(-Wn,s)*-1.);gl_FragColor=vec4(.32,.62,1.,1.)*i*1.5*lit;}'})));
const sp=new Float32Array(3000);for(let i=0;i<3000;i+=3){const u=Math.random()*2-1,t=Math.random()*6.283,r=Math.sqrt(1-u*u);sp.set([r*Math.cos(t)*40,u*40,r*Math.sin(t)*40],i)}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));S.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xdfe8ff,size:.07,transparent:true,opacity:.7})));
const M=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
const beamG=new THREE.CylinderGeometry(.006,.006,1,8,1,true);beamG.translate(0,.5,0);
Object.keys(PL).forEach(k=>{const [n,la,lo,m]=PL[k],p=V(la,lo,1.5),o={p,dir:p.clone().normalize(),ring:null,beam:null,dot:null};
if(m!=='remote'){o.dot=new THREE.Mesh(new THREE.SphereGeometry(.022,16,16),new THREE.MeshBasicMaterial({color:0xF2A33A}));o.dot.position.copy(p);G.add(o.dot);
o.beam=new THREE.Mesh(beamG,M(0xF2A33A,.55));o.beam.position.copy(p);o.beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),o.dir);o.beam.scale.y=.12;G.add(o.beam)}
if(m!=='in'){const r=new THREE.Mesh(new THREE.RingGeometry(.045,.056,48),M(0x5BC0D9,.9));r.position.copy(V(la,lo,1.504));r.lookAt(V(la,lo,3));G.add(r);o.ring=r}pins[k]=o});
/* arcs from Cairo, the home base, with a travelling pulse */
const home=V(PL.cairo[1],PL.cairo[2],1.5);
['geneva','berlin','uae','dc'].forEach(k=>{const b=pins[k].p,mid=home.clone().add(b).multiplyScalar(.5),dist=home.distanceTo(b);mid.normalize().multiplyScalar(1.5+dist*.32);
const cv=new THREE.QuadraticBezierCurve3(home,mid,b),geo=new THREE.TubeGeometry(cv,64,.0045,6,false),col=PL[k][3]==='remote'?new THREE.Color(0x5BC0D9):new THREE.Color(0xF2A33A);
const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},a:{value:0},c:{value:col}},
vertexShader:'varying float s;void main(){s=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform float t,a;uniform vec3 c;varying float s;void main(){float h=fract(t);float p=smoothstep(.18,0.,abs(s-h));float base=.18+.5*a;gl_FragColor=vec4(c,(base+p*(.6+a))*smoothstep(0.,.04,s));}'});
const mesh=new THREE.Mesh(geo,mat);G.add(mesh);arcs.push({k,mat,o:Math.random()})});
function size(){const w=box.clientWidth,h=box.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(w,h,false);C.aspect=w/h;C.position.z=w/h<.9?8:6.9;C.updateProjectionMatrix();R.render(S,C)}
addEventListener('resize',size);size();
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
function step(now){const t=now/1000;if(!drag&&now-idle>6000&&!act)tgt.y+=.0012;
cur.x+=(tgt.x-cur.x)*(rm?1:.06);cur.y+=wrap(tgt.y-cur.y)*(rm?1:.06);G.rotation.set(cur.x,cur.y,0);cl.rotation.y=t*.006;
Object.keys(pins).forEach(k=>{const o=pins[k],a=k===act;if(o.ring){const f=(t*.7)%1;o.ring.scale.setScalar(1+(a?1.6:.8)*f);o.ring.material.opacity=.9*(1-f)}if(o.beam){o.beam.scale.y=o.beam.scale.y+((a?.34:.1)-o.beam.scale.y)*.08;o.beam.material.opacity=a?.85:.4}});
arcs.forEach(r=>{r.mat.uniforms.t.value=t*.35+r.o;r.mat.uniforms.a.value+=((act===r.k?1:0)-r.mat.uniforms.a.value)*.08});
if(act){wv.copy(pins[act].p).multiplyScalar(1.03);G.localToWorld(wv);const facing=wv.clone().normalize().dot(C.position.clone().normalize());wv.project(C);
lab.style.left=((wv.x+1)/2*box.clientWidth)+'px';lab.style.top=((1-wv.y)/2*box.clientHeight)+'px';lab.classList.toggle('on',facing>.25)}
R.render(S,C)}
function loop(now){if(!vis){run=false;return}step(now);requestAnimationFrame(loop)}
if(window.IntersectionObserver)new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!run){run=true;requestAnimationFrame(loop)}}).observe(box);
box.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a:tgt.x,b:tgt.y};box.setPointerCapture(e.pointerId)});
box.addEventListener('pointermove',e=>{if(!drag)return;tgt.y=drag.b+(e.clientX-drag.x)*.006;tgt.x=Math.max(-1.1,Math.min(1.1,drag.a+(e.clientY-drag.y)*.004));idle=performance.now()});
['pointerup','pointercancel'].forEach(n=>box.addEventListener(n,()=>{drag=null;idle=performance.now()}))}
function go(i){const e=E[i],k=e[3],[n,la,lo]=PL[k];act=k;lis.forEach((l,j)=>l.classList.toggle('on',j===i));cap.textContent=n+(e[4]?', '+MN[e[4]]:'');
lab.innerHTML='<b>'+n+'<span>'+e[0]+'</span></b>';
if(R){tgt.y=-(lo+90)*Math.PI/180;tgt.x=(la-14)*Math.PI/180;if(rm||!vis){step(performance.now())}}}
if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)go(+x.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});lis.forEach(l=>io.observe(l))}
lis.forEach((l,i)=>l.addEventListener('click',()=>go(i)));go(0);
}
