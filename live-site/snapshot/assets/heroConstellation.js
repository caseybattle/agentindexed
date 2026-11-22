// AgentIndexed hero: Agent Constellation (reference implementation, vanilla JS + three@0.128)
// Usage: import * as THREE from 'three'; mountConstellation({THREE, stage, agents, getQuery, colorA, colorB})
//  stage   = the empty right-hand hero column (position:relative; give it min-height ~460px desktop, ~340px mobile)
//  agents  = [[name, category], ...] from the site's real listings
//  getQuery= () => current text of the hero search input
//  colorA/colorB = the site's accent colors (CSS hex)
export function mountConstellation({THREE, stage, agents, getQuery, colorA, colorB}){
const AG = agents;
const SHORT = {"Coding Agents":"Coding","Frameworks & SDKs":"Frameworks","Infrastructure & Tooling":"Infra","Browser & Computer Use":"Browser","No-Code Builders":"No-code","Consumer Platforms":"Consumer","Creative Agents":"Creative","Customer Support & CRM":"Support","Industry Agents":"Industry","Research Agents":"Research","Safety & Observability":"Safety","Voice Agents":"Voice","Memory & Context":"Memory"};
const KW = {"Coding Agents":"code coding developer programming review pull request ide","Frameworks & SDKs":"framework sdk library build orchestration multi-agent","Infrastructure & Tooling":"infrastructure tooling hosting deploy api gateway","Browser & Computer Use":"browser computer web automation scraping","No-Code Builders":"no-code nocode builder workflow","Consumer Platforms":"consumer assistant chat app","Creative Agents":"creative image video design art music","Customer Support & CRM":"support customer crm helpdesk tickets sales","Industry Agents":"industry legal finance health medical","Research Agents":"research search papers analysis","Safety & Observability":"safety observability monitoring evals tracing guardrails","Voice Agents":"voice phone calls speech audio","Memory & Context":"memory context rag knowledge"};
const CATS = [...new Set(AG.map(a=>a[1]))];
const COUNT = Object.fromEntries(CATS.map(c=>[c,AG.filter(a=>a[1]===c).length]));
CATS.forEach(c=>{ if(!SHORT[c]) SHORT[c]=c.split(/[ &]/)[0]; });
const catText = c => (c+' '+(SHORT[c]||'')+' '+(KW[c]||'')).toLowerCase();
function words(q){return q.toLowerCase().split(/\s+/).filter(w=>w.length>=3);}
function catMatch(c,q){ if(!q) return false; return words(q).some(w=>catText(c).includes(w)); }
function agentMatch(a,q){ if(!q) return false; const ql=q.toLowerCase().trim(); return (ql.length>=2 && a[0].toLowerCase().includes(ql)) || catMatch(a[1],q) || (ql.length>=2 && (a[2]||'').toLowerCase().includes(ql)); }

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion = reduce ? 0 : 1;
const state = {q:'', ptr:{x:0,y:0,tx:0,ty:0,in:false}};
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
function fib(i,n){const y=1-(i+.5)/n*2, r=Math.sqrt(1-y*y), t=i*2.399963229728653;return new THREE.Vector3(Math.cos(t)*r,y,Math.sin(t)*r);}
function glowTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);}
function mkRenderer(canvas){const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setClearColor(0,0);return r;}
function labelPool(el,n){const out=[];for(let i=0;i<n;i++){const d=document.createElement('span');d.className='lbl';d.style.cssText='position:absolute;left:0;top:0;white-space:nowrap;font:500 12px ui-monospace,Consolas,monospace;color:#eef;padding:3px 8px;border-radius:999px;border:1px solid '+colorA+'73;background:rgba(10,13,26,.82);transition:opacity .25s;will-change:transform';d.style.opacity=0;el.appendChild(d);out.push({el:d,txt:'',cls:''});}return out;}
function setLabel(L,txt,cls,x,y,op){ if(L.txt!==txt){L.el.innerHTML=txt;L.txt=txt;} if(L.cls!==cls){L.el.className='lbl'+(cls?' '+cls:'');L.el.style.color=cls==='hub'?colorB:'#eef';L.el.style.fontSize=cls==='hub'?'12px':'12px';L.cls=cls;} L.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-160%)`; L.el.style.opacity=op; }
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const wrapPi=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a;};
const GLOW = ()=>glowTex();

function Constellation(canvas,lblEl){
  const renderer=mkRenderer(canvas), scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(36,1,.1,50); cam.position.set(0,0,6.2);
  const world=new THREE.Group(), globe=new THREE.Group(); world.add(globe); scene.add(world);
  const rng=mulberry32(11), R=1.6, NC=CATS.length;
  const hubs=CATS.map((c,i)=>fib(i,NC));
  const ci=AG.map(a=>CATS.indexOf(a[1]));
  const aPos=AG.map((a,i)=>{const j=new THREE.Vector3(rng()-.5,rng()-.5,rng()-.5).multiplyScalar(.62);return hubs[ci[i]].clone().add(j).normalize().multiplyScalar(R*(.97+rng()*.07));});
  const NA=AG.length, ND=1100, N=NA+ND;
  const P=new Float32Array(N*3),S=new Float32Array(N),M=new Float32Array(N),D=new Float32Array(N),H=new Float32Array(N),T=new Float32Array(NA);
  for(let i=0;i<NA;i++){aPos[i].toArray(P,i*3);S[i]=13+rng()*7;M[i]=ci[i]/(NC-1);}
  for(let k=0;k<ND;k++){const i=NA+k;fib(k,ND).multiplyScalar(R*.985).toArray(P,i*3);S[i]=3.4;M[i]=rng();D[i]=1;}
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(P,3));
  g.setAttribute('aSize',new THREE.BufferAttribute(S,1));
  g.setAttribute('aMix',new THREE.BufferAttribute(M,1));
  g.setAttribute('aDust',new THREE.BufferAttribute(D,1));
  const hiAttr=new THREE.BufferAttribute(H,1); hiAttr.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aHi',hiAttr);
  const pm=new THREE.ShaderMaterial({
    uniforms:{uTime:{value:0},uPR:{value:renderer.getPixelRatio()},uColA:{value:new THREE.Color()},uColB:{value:new THREE.Color()},uDim:{value:0}},
    vertexShader:`attribute float aSize;attribute float aMix;attribute float aDust;attribute float aHi;
      uniform float uTime;uniform float uPR;varying float vHi;varying float vMix;varying float vDust;varying float vBack;
      void main(){vec3 p=position*(1.0+aHi*0.1);vec4 mv=modelViewMatrix*vec4(p,1.0);
        float tw=0.8+0.2*sin(uTime*1.6+aMix*53.0+position.x*9.0);
        gl_PointSize=aSize*uPR*tw*(1.0+aHi*1.3)*(6.2/-mv.z);gl_Position=projectionMatrix*mv;
        vHi=aHi;vMix=aMix;vDust=aDust;vBack=clamp((-mv.z-4.6)/3.2,0.0,1.0);}`,
    fragmentShader:`uniform vec3 uColA;uniform vec3 uColB;uniform float uDim;varying float vHi;varying float vMix;varying float vDust;varying float vBack;
      void main(){vec2 c=gl_PointCoord-0.5;float d=length(c);if(d>0.5)discard;float core=smoothstep(0.5,0.0,d);float glow=pow(core,1.7);
        vec3 violet=vec3(0.545,0.361,0.965);vec3 col=vMix<0.5?mix(uColA,violet,vMix*2.0):mix(violet,uColB,(vMix-0.5)*2.0);col=mix(col,vec3(1.0),smoothstep(0.16,0.0,d)*(0.35+vHi*0.4));
        float a=glow*mix(1.0,0.42,vDust)*(1.0-0.6*vBack)*mix(1.0,0.4,uDim*(1.0-vHi));
        gl_FragColor=vec4(col*a,a);}`,
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  globe.add(new THREE.Points(g,pm));

  // links between neighbouring agents in the same category
  const seen=new Set(), segs=[];
  for(let i=0;i<NA;i++){const d=[];for(let j=0;j<NA;j++){if(i!==j&&ci[i]===ci[j])d.push([aPos[i].distanceToSquared(aPos[j]),j]);}
    d.sort((x,y)=>x[0]-y[0]);d.slice(0,2).forEach(([,j])=>{const k=Math.min(i,j)+'-'+Math.max(i,j);if(!seen.has(k)){seen.add(k);segs.push([i,j]);}});}
  const LP=new Float32Array(segs.length*6), LC=new Float32Array(segs.length*6);
  segs.forEach(([i,j],s)=>{aPos[i].toArray(LP,s*6);aPos[j].toArray(LP,s*6+3);});
  const lg=new THREE.BufferGeometry(); lg.setAttribute('position',new THREE.BufferAttribute(LP,3));
  const lcAttr=new THREE.BufferAttribute(LC,3); lcAttr.setUsage(THREE.DynamicDrawUsage); lg.setAttribute('color',lcAttr);
  globe.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})));

  // arcs between neighbouring category hubs, with data packets travelling along them
  const arcs=[], ap=new Set();
  hubs.forEach((h,i)=>{hubs.map((o,j)=>[h.distanceTo(o),j]).filter(x=>x[1]!==i).sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([,j])=>{
    const k=Math.min(i,j)+'-'+Math.max(i,j);if(ap.has(k))return;ap.add(k);
    const a=h.clone().multiplyScalar(R),b=hubs[j].clone().multiplyScalar(R),mid=a.clone().add(b).normalize().multiplyScalar(R*1.34);
    arcs.push(new THREE.QuadraticBezierCurve3(a,mid,b));});});
  const arcMat=new THREE.LineBasicMaterial({transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false});
  arcs.forEach(c=>globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(48)),arcMat)));
  const NP=22, PP=new Float32Array(NP*3), pk=[];
  for(let i=0;i<NP;i++)pk.push({c:Math.floor(rng()*arcs.length),t:rng(),s:.25+rng()*.35,dir:rng()<.5?1:-1});
  const pg=new THREE.BufferGeometry(); const ppAttr=new THREE.BufferAttribute(PP,3); ppAttr.setUsage(THREE.DynamicDrawUsage); pg.setAttribute('position',ppAttr);
  const pmat=new THREE.PointsMaterial({size:.11,map:GLOW(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
  const packets=new THREE.Points(pg,pmat); globe.add(packets); packets.visible=!!motion;

  // dashed orbit ring around the globe
  const ringG=new THREE.Group(); ringG.rotation.set(1.22,0,.32); world.add(ringG);
  const ringPts=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*2;ringPts.push(new THREE.Vector3(Math.cos(a)*2.15,Math.sin(a)*2.15,0));}
  const ring=new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts),new THREE.LineDashedMaterial({dashSize:.05,gapSize:.09,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false}));
  ring.computeLineDistances(); ringG.add(ring);
  const ring2Pts=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*2;ring2Pts.push(new THREE.Vector3(Math.cos(a)*2.35,Math.sin(a)*2.35,0));}
  const ring2=new THREE.Line(new THREE.BufferGeometry().setFromPoints(ring2Pts),new THREE.LineBasicMaterial({transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false}));
  ringG.add(ring2);

  const labels=labelPool(lblEl,9);
  const colA=new THREE.Color(),colB=new THREE.Color(),tmp=new THREE.Color(),v=new THREE.Vector3();
  let W=1,Hh=1,lastQ=null,focus=-1,any=0,idleCat=-1,lastSwitch=-9,dim=0;
  globe.rotation.y=.6; world.rotation.x=.15;

  function computeQuery(q){any=0;const cnt=new Array(NC).fill(0);for(let i=0;i<NA;i++){const m=agentMatch(AG[i],q);T[i]=m?1:0;if(m){cnt[ci[i]]++;any++;}}
    focus=any?cnt.indexOf(Math.max(...cnt)):-1;}
  function worldOf(p){return v.copy(p).applyMatrix4(globe.matrixWorld);}

  return {
    resize(w,h){W=w;Hh=h;renderer.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<1?7.6:6.2;cam.updateProjectionMatrix();},
    setPalette(a,b){colA.set(a);colB.set(b);pm.uniforms.uColA.value.set(a);pm.uniforms.uColB.value.set(b);arcMat.color.set(b);pmat.color.set(b);ring.material.color.set(a);ring2.material.color.set(b);},
    update(dt,t){
      pm.uniforms.uTime.value=t;
      const q=state.q.trim();
      if(q!==lastQ){lastQ=q;if(q)computeQuery(q);}
      world.updateMatrixWorld();
      if(!q||!any){
        if(t-lastSwitch>2.8){let best=-9;hubs.forEach((h,i)=>{const z=worldOf(h).z;if(z>best){best=z;idleCat=i;}});lastSwitch=t;}
        for(let i=0;i<NA;i++)T[i]=ci[i]===idleCat?.6:0;
      }
      const dimT=(q&&any)?1:0; dim+=(dimT-dim)*Math.min(1,dt*4); pm.uniforms.uDim.value=dim;
      for(let i=0;i<NA;i++)H[i]+=(T[i]-H[i])*Math.min(1,dt*5);
      hiAttr.needsUpdate=true;
      // rotation
      const p=state.ptr; p.x+=(p.tx-p.x)*Math.min(1,dt*3); p.y+=(p.ty-p.y)*Math.min(1,dt*3);
      let tiltX=.15;
      if(q&&any&&focus>=0){const h=hubs[focus];const th=-Math.atan2(h.x,h.z);globe.rotation.y+=wrapPi(th-globe.rotation.y)*Math.min(1,dt*2.2);tiltX=Math.atan2(h.y,Math.hypot(h.x,h.z));}
      else globe.rotation.y+=dt*.1*motion;
      world.rotation.x+=((tiltX-p.y*.25)-world.rotation.x)*Math.min(1,dt*2.5);
      world.rotation.y+=((p.x*.35)-world.rotation.y)*Math.min(1,dt*2.5);
      ring.rotation.z+=dt*.06*motion; ring2.rotation.z-=dt*.03*motion;
      // link colours
      const base=.4*(1-.55*dim);
      segs.forEach(([i,j],s)=>{const k=base+.95*Math.min(H[i],H[j]);tmp.copy(colA).lerp(colB,M[i]).multiplyScalar(k);tmp.toArray(LC,s*6);tmp.toArray(LC,s*6+3);});
      lcAttr.needsUpdate=true; arcMat.opacity=.24*(1-.7*dim);
      if(motion){pk.forEach((o,i)=>{o.t+=dt*o.s;if(o.t>1){o.t=0;o.c=Math.floor(Math.random()*arcs.length);o.dir=Math.random()<.5?1:-1;}arcs[o.c].getPoint(o.dir>0?o.t:1-o.t,v).toArray(PP,i*3);});ppAttr.needsUpdate=true;}
      // labels
      world.updateMatrixWorld();
      const items=[];
      if(q&&any){
        const list=[];for(let i=0;i<NA;i++)if(T[i]){const z=worldOf(aPos[i]).z;if(z>.35)list.push([z,i]);}
        list.sort((a,b)=>b[0]-a[0]);list.slice(0,8).forEach(([,i])=>items.push({p:aPos[i],txt:esc(AG[i][0]),cls:''}));
      } else if(idleCat>=0){
        items.push({p:hubs[idleCat].clone().multiplyScalar(R*1.16),txt:esc(SHORT[CATS[idleCat]])+' <span style="opacity:.65">'+COUNT[CATS[idleCat]]+' agents</span>',cls:'hub'});
        const list=[];for(let i=0;i<NA;i++)if(ci[i]===idleCat){const z=worldOf(aPos[i]).z;if(z>.5)list.push([z,i]);}
        list.sort((a,b)=>b[0]-a[0]);list.slice(0,4).forEach(([,i])=>items.push({p:aPos[i],txt:esc(AG[i][0]),cls:''}));
      }
      const placed=items.map(it=>{worldOf(it.p);const z=v.z;v.project(cam);return {it,z,x:(v.x*.5+.5)*W,y:(-v.y*.5+.5)*Hh};});
      const order=placed.map((o,k)=>k).sort((a,b)=>placed[a].y-placed[b].y);
      order.forEach((k,n)=>{for(let m=0;m<n;m++){const o=placed[order[m]],c=placed[k];if(Math.abs(o.x-c.x)<150&&Math.abs(o.y-c.y)<24)c.y=o.y+24;}});
      labels.forEach((L,k)=>{const o=placed[k];if(!o){L.el.style.opacity=0;return;}setLabel(L,o.it.txt,o.it.cls,o.x,o.y,o.z>-.2?1:0);});
    },
    render(){renderer.render(scene,cam);}
  };
}


const canvas=document.createElement('canvas'); canvas.setAttribute('aria-hidden','true');
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';
const lbl=document.createElement('div'); lbl.setAttribute('aria-hidden','true');
lbl.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden';
stage.append(canvas,lbl);
let scene; try{ scene=Constellation(canvas,lbl); }catch(e){ canvas.remove(); lbl.remove(); return ()=>{}; }
scene.setPalette(colorA,colorB);
const size=()=>{const r=stage.getBoundingClientRect(); scene.resize(Math.max(1,r.width),Math.max(1,r.height));};
const ro=new ResizeObserver(size); ro.observe(stage); size();
let onScreen=true; const io=new IntersectionObserver(es=>{onScreen=es[0].isIntersecting;}); io.observe(stage);
const host=stage.parentElement||stage;
const move=e=>{const r=stage.getBoundingClientRect();state.ptr.tx=Math.max(-1.4,Math.min(1.4,((e.clientX-r.left)/r.width)*2-1));state.ptr.ty=Math.max(-1.4,Math.min(1.4,-(((e.clientY-r.top)/r.height)*2-1)));};
const leave=()=>{state.ptr.tx=0;state.ptr.ty=0;};
host.addEventListener('pointermove',move); host.addEventListener('pointerleave',leave);
const clock=new THREE.Clock(); let raf=0, dead=false;
const loop=()=>{ if(dead) return; raf=requestAnimationFrame(loop); const dt=Math.min(clock.getDelta(),.05); if(!onScreen||document.hidden) return; state.q=getQuery()||''; scene.update(dt,clock.elapsedTime); scene.render(); };
loop();
return ()=>{ dead=true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove',move); host.removeEventListener('pointerleave',leave); canvas.remove(); lbl.remove(); };
}
