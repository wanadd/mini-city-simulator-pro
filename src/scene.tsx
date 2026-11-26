import {useEffect,useRef} from 'react';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {SIZE,xy,neighbors,type Tile,type City,type Metrics} from './engine';
type Props={city:City;metrics:Metrics;night:boolean;mode:'normal'|'power'|'road';selected:number;built:number;onPick:(i:number)=>void;onHover:(i:number)=>void;cameraAction:{id:number;action:'reset'|'in'|'out'|'rotate'};paused:boolean};
const rand=(i:number)=>((Math.sin(i*127.1+43.1)*43758.5453)%1+1)%1;
const pos=(i:number)=>{const [x,z]=xy(i);return [x-9.5,z-9.5] as const};
const color=(s:string)=>new T.Color(s);
const geometries={box:new T.BoxGeometry(1,1,1),cyl:new T.CylinderGeometry(1,1,1,10),tree:new T.IcosahedronGeometry(1,1),cone:new T.ConeGeometry(1,1,5),roof:new T.BufferGeometry()};
const shape=new T.Shape();shape.moveTo(-.5,0);shape.lineTo(.5,0);shape.lineTo(0,.6);shape.closePath();const roof=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false});roof.translate(0,0,-.5);geometries.roof=roof;
type Kind=keyof typeof geometries;
type Item={m:T.Matrix4;c:T.Color;tile:number};
class Batch{
 data=new Map<string,Item[]>();
 add(kind:Kind,x:number,y:number,z:number,sx:number,sy:number,sz:number,col:string,rotation=0,tile=-1,lit=false){
  const key=kind+(lit?':light':'');const obj=new T.Object3D();obj.position.set(x,y,z);obj.scale.set(sx,sy,sz);obj.rotation.y=rotation;obj.updateMatrix();const a=this.data.get(key)||[];a.push({m:obj.matrix.clone(),c:color(col),tile});this.data.set(key,a);
 }
 box(x:number,y:number,z:number,sx:number,sy:number,sz:number,c:string,r=0,tile=-1,lit=false){this.add('box',x,y,z,sx,sy,sz,c,r,tile,lit)}
 finish(){const group=new T.Group();for(const [key,items] of this.data){
  const [kind,light]=key.split(':');const mat=new T.MeshStandardMaterial({color:'#ffffff',roughness:.86,metalness:0,emissive:light?'#f5bf62':'#000000',emissiveIntensity:0});
  const m=new T.InstancedMesh(geometries[kind as Kind],mat,items.length);items.forEach((it,i)=>{m.setMatrixAt(i,it.m);m.setColorAt(i,it.c)});m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=!light;m.receiveShadow=true;m.userData={items,light:!!light};m.computeBoundingSphere();group.add(m);
 }return group}
}
function tree(b:Batch,x:number,z:number,seed:number,s=.8,tile=-1){
 const h=.35+rand(seed)*.14;b.add('cyl',x,.12+h/2,z,.044*s,h,.044*s,'#8a6b47',0,tile);
 b.add('tree',x,.12+h+.12*s,z,.17*s,.26*s,.17*s,['#497a58','#638d5d','#86a968'][seed%3],0,tile);b.add('tree',x+.055*s,.12+h+.26*s,z-.035*s,.12*s,.16*s,.12*s,'#7da16a',0,tile);
}
const GRASS=['#a5bc82','#aabf86','#a3b87d','#adc18a','#9fb67c'];
function windows(b:Batch,x:number,z:number,h:number,w:number,d:number,n:number,i:number,power:boolean,col='#4c7278'){
 for(let row=0;row<n;row++)for(let k=-1;k<=1;k++){
  const y=.29+row*(h-.16)/n,ww=w*.15,lit=power&&(i+k+row*3)%4!==0;
  b.box(x+k*w*.27,y,z+d/2+.008,ww,.087,.014,lit?'#f2d89e':col,0,i,lit);
  b.box(x+k*w*.27,y,z-d/2-.008,ww,.087,.014,lit?'#f2d89e':col,0,i,lit);
  b.box(x+w/2+.008,y,z+k*d*.27,.014,.087,d*.15,lit?'#f2d89e':col,0,i,lit);
  b.box(x-w/2-.008,y,z+k*d*.27,.014,.087,d*.15,lit?'#f2d89e':col,0,i,lit);
 }
}
function model(b:Batch,t:Tile,i:number,tiles:Tile[],powered:boolean){
 const [x,z]=pos(i),r=rand(i),n=neighbors(i);const base=GRASS[i%5];
 b.box(x,.035,z,.996,.07,.996,base,0,i);
 if(t===0){if(r>.69&&(i%20===0||i%20===19||i<20||i>=380||r>.95)){tree(b,x+.18,z-.18,i,.85,i);if(r>.89)tree(b,x-.24,z+.2,i+7,.65,i);}return;}
 if(t===1){
  b.box(x,.092,z,1,.055,1,'#d7d4b9',0,i);b.box(x,.124,z,.88,.02,.88,'#53656c',0,i);
  const [ix,iz]=xy(i);const horiz=(ix>0&&tiles[i-1]===1)||(ix<19&&tiles[i+1]===1),vert=(iz>0&&tiles[i-20]===1)||(iz<19&&tiles[i+20]===1);
  if(horiz){b.box(x,.124,z,1,.022,.88,'#53656c',0,i);if(!vert)for(const k of [-.31,0,.31])b.box(x+k,.138,z,.14,.007,.018,'#e1d9bd',0,i);}
  if(vert){b.box(x,.124,z,.88,.022,1,'#53656c',0,i);if(!horiz)for(const k of [-.31,0,.31])b.box(x,.138,z+k,.018,.007,.14,'#e1d9bd',0,i);}
  if(horiz&&vert){for(const k of [-.3,-.15,0,.15,.3]){b.box(x+k,.138,z+.39,.085,.008,.12,'#d5d8ce',0,i);b.box(x-.39,.138,z+k,.12,.008,.085,'#d5d8ce',0,i);}}
  if(i%7===0){b.add('cyl',x+.45,.31,z-.36,.018,.35,.018,'#475456',0,i);b.box(x+.45,.49,z-.36,.078,.04,.07,'#f1da9e',0,i,true);}return;
 }
 b.box(x,.095,z,.91,.11,.91,'#d7cfb3',0,i);
 if(t===2){
  const h=.37+r*.4,w=.59,d=.58,wall=['#f4e2c3','#e9d2a8','#f2edda','#d5e0cf','#e8c6a9'][i%5],top=['#bc6349','#cf8152','#557e81','#c9a36d'][i%4];
  b.box(x,.15+h/2,z,w,h,d,wall,0,i);
  b.add('roof',x,.15+h,z,w+.1,.31,d+.13,top,i%2?Math.PI/2:0,i);
  b.box(x+.15,.15+h+.12,z-.18,.075,.25,.075,'#8d8171',0,i);
  windows(b,x,z,h,w,d,h>.55?2:1,i,powered);
  b.box(x,.25,z+d/2+.015,.12,.21,.025,'#76594c',0,i);b.box(x,.15,z+.39,.2,.022,.19,'#bba487',0,i);tree(b,x-.34,z-.32,i,.63,i);
 }else if(t===3){
  const h=.92+r*1.15,w=.68,d=.64,wall=['#f3e8cd','#d1e2dc','#aac7c6','#e3d9c2'][i%4];
  b.box(x,.15+h/2,z,w,h,d,wall,0,i);b.box(x,.15+h,z,w+.09,.075,d+.08,'#55777b',0,i);b.box(x-.14,.22+h,z-.13,.23,.11,.22,'#a3b6af',0,i);
  windows(b,x,z,h,w,d,Math.floor(h/.18),i,powered,'#376572');
  b.box(x,.29,z+d/2+.034,.48,.24,.045,'#477781',0,i);b.box(x,.435,z+d/2+.07,.66,.055,.16,['#c06e4c','#dca656','#417e7d'][i%3],0,i);b.box(x,.49,z+d/2+.12,.36,.055,.016,'#e6d2a2',0,i,powered);
 }else if(t===4){
  b.box(x,.41,z,.74,.52,.66,'#c9be9f',0,i);for(let k=0;k<3;k++)b.add('roof',x-.245+k*.245,.67,z,.245,.25,.72,'#8c9690',0,i);
  b.add('cyl',x+.28,.75,z-.24,.085,.91,.085,'#b66c52',0,i);b.add('cyl',x+.28,1.17,z-.24,.093,.07,.093,'#e8ddc4',0,i);b.box(x-.09,.3,z+.35,.32,.23,.035,'#788783',0,i);b.box(x+.24,.43,z+.35,.1,.09,.02,'#e7c78e',0,i,powered);
 }else if(t===5){
  b.box(x,.149,z,.88,.016,.88,'#83ad76',0,i);b.box(x,.164,z,.12,.02,.82,'#e8d4ad',0,i);b.box(x,.165,z,.82,.022,.12,'#e8d4ad',0,i);
  for(const [k,[dx,dz]] of ([[-.27,-.27],[.27,-.27],[-.27,.27],[.27,.27]] as const).entries())tree(b,x+dx,z+dz,i+k,.8,i);
  b.add('cyl',x,.19,z,.16,.07,.16,'#ded7b9',0,i);b.add('cyl',x,.234,z,.123,.024,.123,'#79b9bf',0,i);
 }else if(t===6){
  b.box(x,.36,z,.67,.42,.62,'#dfd7b4',0,i);b.box(x,.59,z,.74,.07,.68,'#537b7e',0,i);
  for(let k=0;k<3;k++){b.box(x-.23+k*.23,.64,z,.21,.015,.47,'#527e92',0,i);b.box(x-.23+k*.23,.65,z,.012,.008,.47,'#c4d9d7',0,i);}
  b.add('cyl',x+.32,.63,z-.29,.1,.91,.1,'#dbb568',0,i);b.add('cyl',x+.32,1.07,z-.29,.115,.05,.115,'#f0e4b8',0,i);b.box(x,.3,z+.322,.18,.2,.02,'#d1a65a',0,i,powered);
 }
}
function dispose(group:T.Group){group.traverse(o=>{if(o instanceof T.Mesh){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();if(o instanceof T.InstancedMesh)o.dispose();}})}
const MAT=(c:string)=>new T.MeshStandardMaterial({color:c,roughness:.95});
export function Scene(p:Props){
 const host=useRef<HTMLDivElement>(null),latest=useRef(p);latest.current=p;
 useEffect(()=>{
  const el=host.current!;let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});}catch{el.dataset.error='webgl';return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;el.append(renderer.domElement);renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','3D-карта города. Стрелки и Enter для выбора клетки');
  const scene=new T.Scene();scene.background=color('#a1c9cb');scene.fog=new T.FogExp2('#a1c9cb',.008);
  const camera=new T.PerspectiveCamera(40,1,.1,180);
  const homeCamera=()=>el.clientWidth>850?new T.Vector3(19.8,20.6,23.1):new T.Vector3(24,25,28);camera.position.copy(homeCamera());
  const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,0,0);controls.enableDamping=true;controls.dampingFactor=.09;controls.maxPolarAngle=Math.PI*.46;controls.minPolarAngle=.25;controls.minDistance=11;controls.maxDistance=75;controls.enablePan=true;controls.update();
  const hemi=new T.HemisphereLight('#fcf5dc','#678f80',2.0);scene.add(hemi);
  const sun=new T.DirectionalLight('#fff0d2',2.65);sun.position.set(-13,24,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-17;sun.shadow.camera.right=17;sun.shadow.camera.top=17;sun.shadow.camera.bottom=-17;sun.shadow.camera.near=.5;sun.shadow.camera.far=65;sun.shadow.normalBias=.035;sun.shadow.bias=-.00015;scene.add(sun);
  const water=new T.Mesh(new T.PlaneGeometry(160,160),MAT('#77afbd'));water.rotation.x=-Math.PI/2;water.position.y=-.84;water.receiveShadow=true;scene.add(water);
  const base=new T.Mesh(new T.BoxGeometry(20.85,.66,20.85),MAT('#839477'));base.position.y=-.39;base.castShadow=true;base.receiveShadow=true;scene.add(base);
  const sand=new T.Mesh(new T.BoxGeometry(20.45,.12,20.45),MAT('#d5c398'));sand.position.y=-.055;sand.receiveShadow=true;scene.add(sand);
  // Sparse procedural water strokes outside the buildable grid.
  const waveMat=new T.MeshBasicMaterial({color:'#d1e6df',transparent:true,opacity:.5});const wg=new T.BoxGeometry(1,.007,.024);
  const waves=new T.InstancedMesh(wg,waveMat,54),waveDummy=new T.Object3D();
  for(let i=0;i<54;i++){const a=rand(i+200)*Math.PI*2;const r=15+rand(i+600)*12;waveDummy.position.set(Math.cos(a)*r,-.827,Math.sin(a)*r);waveDummy.scale.set(.3+rand(i+80)*1.5,1,1);waveDummy.updateMatrix();waves.setMatrixAt(i,waveDummy.matrix);}waves.computeBoundingSphere();scene.add(waves);
  const pickPlane=new T.Plane(new T.Vector3(0,1,0),-.07),ray=new T.Raycaster(),point=new T.Vector3(),pointer=new T.Vector2();
  const hi=new T.Mesh(new T.BoxGeometry(.95,.023,.95),new T.MeshBasicMaterial({color:'#fff0a0',transparent:true,opacity:.65,depthTest:false}));hi.visible=false;hi.renderOrder=10;scene.add(hi);
  const outline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.97,.025,.97)),new T.LineBasicMaterial({color:'#fff3ae',depthTest:false}));outline.visible=false;outline.renderOrder=11;scene.add(outline);
  let group:T.Group|undefined,overlay:T.Group|undefined,tiles:Tile[]|undefined,lastMode='',lastNight:boolean|undefined,lastBuilt=-2,lastAction=-1,lastSelected=-2,buildTime=0;
  let cars:T.InstancedMesh|undefined,carsDirty=true;let paths:{from:number;to:number;phase:number;speed:number}[]=[];const carGeo=new T.BoxGeometry(.17,.10,.29),carMat=new T.MeshStandardMaterial({roughness:.5});
  const dummy=new T.Object3D();
  function rebuild(){
   renderer.shadowMap.needsUpdate=true;carsDirty=true;if(group){scene.remove(group);dispose(group)}const b=new Batch();const q=latest.current;for(let i=0;i<400;i++)model(b,q.city.tiles[i],i,q.city.tiles,q.metrics.powered[i]);group=b.finish();scene.add(group);
   if(cars){scene.remove(cars);cars.dispose();}paths=[];const t=q.city.tiles;
   for(let i=0;i<t.length;i++)if(t[i]===1&&i%3===0){const next=neighbors(i).filter(n=>t[n]===1);if(next.length)paths.push({from:i,to:next[Math.floor(rand(i)*next.length)],phase:rand(i+77),speed:.16+rand(i+4)*.16});}
   paths=paths.slice(0,44);cars=new T.InstancedMesh(carGeo,carMat,paths.length);paths.forEach((_,i)=>cars!.setColorAt(i,color(['#f0d083','#e6e0cf','#b96247','#74aab2','#ede7d3'][i%5])));cars.castShadow=true;cars.receiveShadow=true;scene.add(cars);lastMode='';lastNight=undefined;
  }
  function clearOverlay(){
   if(!overlay)return;scene.remove(overlay);const gs=new Set<T.BufferGeometry>(),ms=new Set<T.Material>();overlay.traverse(o=>{if(o instanceof T.InstancedMesh){gs.add(o.geometry);ms.add(o.material as T.Material);o.dispose();}});gs.forEach(g=>g.dispose());ms.forEach(m=>m.dispose());overlay=undefined;
  }
  function layers(){
   clearOverlay();overlay=new T.Group();
   const q=latest.current;if(q.mode!=='normal'){
    const cells=[[] as number[],[] as number[]];for(let i=0;i<400;i++){const t=q.city.tiles[i];if(t<2)continue;const ok=q.mode==='power'?(t===5||q.metrics.powered[i]):q.metrics.road[i];cells[ok?0:1].push(i);}
    cells.forEach((ids,k)=>{if(!ids.length)return;const geom=new T.BoxGeometry(.92,.032,.92),mat=new T.MeshBasicMaterial({color:k===0?'#54d69c':'#df7957',opacity:k===0?.53:.62,transparent:true,depthTest:false});const mesh=new T.InstancedMesh(geom,mat,ids.length);ids.forEach((i,j)=>{const [x,z]=pos(i);dummy.position.set(x,.17,z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();mesh.setMatrixAt(j,dummy.matrix);});mesh.renderOrder=8;mesh.computeBoundingSphere();overlay!.add(mesh);});
   }scene.add(overlay);
  }
  function pick(ev:PointerEvent){
   const r=renderer.domElement.getBoundingClientRect();pointer.set((ev.clientX-r.left)/r.width*2-1,-(ev.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);
   // Resolve the visible model before falling back to the ground: roofs can project over other plots.
   if(group){for(const hit of ray.intersectObjects(group.children,false)){if(hit.instanceId===undefined)continue;const items=hit.object.userData.items as Item[]|undefined;const tile=items?.[hit.instanceId]?.tile;if(tile!==undefined&&tile>=0)return tile;}}
   if(!ray.ray.intersectPlane(pickPlane,point))return -1;const x=Math.floor(point.x+10),z=Math.floor(point.z+10);return x>=0&&x<SIZE&&z>=0&&z<SIZE?z*SIZE+x:-1;
  }
  const pointers=new Set<number>();let startX=0,startY=0,drag=false,keyCell=210,lastHover=0,hovered=-1;
  function hover(i:number){if(hovered===i)return;hovered=i;hi.visible=i>=0;if(i>=0){const [x,z]=pos(i);hi.position.set(x,.163,z)}latest.current.onHover(i);}
  const down=(e:PointerEvent)=>{if(pointers.size===0){drag=false;startX=e.clientX;startY=e.clientY}else drag=true;pointers.add(e.pointerId);};
  const move=(e:PointerEvent)=>{if(pointers.size&&Math.hypot(e.clientX-startX,e.clientY-startY)>7)drag=true;if(e.pointerType!=='touch'&&!pointers.size&&performance.now()-lastHover>60){lastHover=performance.now();hover(pick(e));}};
  const up=(e:PointerEvent)=>{if(pointers.has(e.pointerId)&&pointers.size===1&&!drag&&e.button===0){const i=pick(e);if(i>=0){keyCell=i;latest.current.onPick(i);}}pointers.delete(e.pointerId);};
  const cancel=(e:PointerEvent)=>{pointers.delete(e.pointerId);drag=true};const leave=()=>hover(-1);const key=(e:KeyboardEvent)=>{const delta:Record<string,[number,number]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(e.key in delta){e.preventDefault();const [x,z]=xy(keyCell),[a,b]=delta[e.key];keyCell=Math.max(0,Math.min(19,z+b))*20+Math.max(0,Math.min(19,x+a));hover(keyCell);}else if(e.key==='Enter'){e.preventDefault();latest.current.onPick(keyCell)}};
  const canvas=renderer.domElement;const restore=()=>{renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;carsDirty=true;};canvas.addEventListener('webglcontextrestored',restore);canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('keydown',key);
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(w&&h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=Math.max(40,Math.min(77,42/Math.max(.5,camera.aspect)));camera.updateProjectionMatrix();}};const ro=new ResizeObserver(resize);ro.observe(el);resize();
  let raf=0,frames=0,last=performance.now(),previous=last,carTime=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate=(now:number)=>{
   const q=latest.current,dt=Math.min(.1,(now-previous)/1000);previous=now;
   if(q.city.tiles!==tiles){tiles=q.city.tiles;rebuild();}if(q.mode!==lastMode){layers();lastMode=q.mode}
   if(q.night!==lastNight){const n=q.night;scene.background=color(n?'#193746':'#a1c9cb');scene.fog=new T.FogExp2(n?'#193746':'#a1c9cb',.008);hemi.intensity=n?.78:2;sun.intensity=n?.7:2.65;sun.color.set(n?'#93b6e9':'#fff0d2');(water.material as T.MeshStandardMaterial).color.set(n?'#30576c':'#77afbd');group?.traverse(o=>{if(o instanceof T.InstancedMesh&&o.userData.light)(o.material as T.MeshStandardMaterial).emissiveIntensity=n?3.2:0});lastNight=n;}
   if(q.cameraAction.id!==lastAction){lastAction=q.cameraAction.id;const a=q.cameraAction.action;if(a==='reset'){camera.position.copy(homeCamera());controls.target.set(0,0,0)}else if(a==='rotate'){const v=camera.position.clone().sub(controls.target);v.applyAxisAngle(new T.Vector3(0,1,0),Math.PI/4);camera.position.copy(controls.target).add(v)}else{const v=camera.position.clone().sub(controls.target).multiplyScalar(a==='in'?.8:1.22);v.clampLength(11,75);camera.position.copy(controls.target).add(v)}}
   if(q.selected!==lastSelected){outline.visible=q.selected>=0;if(q.selected>=0){const [x,z]=pos(q.selected);outline.position.set(x,.177,z)}lastSelected=q.selected;}
   if(q.built!==lastBuilt){renderer.shadowMap.needsUpdate=true;
    if(group&&lastBuilt>=0)group.traverse(o=>{if(!(o instanceof T.InstancedMesh))return;const items=o.userData.items as Item[];let changed=false;for(let i=0;i<items.length;i++)if(items[i].tile===lastBuilt){o.setMatrixAt(i,items[i].m);changed=true;}if(changed)o.instanceMatrix.needsUpdate=true;});
    lastBuilt=q.built;buildTime=now;
   }
   if(group&&q.built>=0&&!reduced&&now-buildTime<440){renderer.shadowMap.needsUpdate=true;const f=Math.min(1,(now-buildTime)/340),ease=1-Math.pow(1-f,3);group.traverse(o=>{if(!(o instanceof T.InstancedMesh))return;let changed=false;const items=o.userData.items as Item[];for(let i=0;i<items.length;i++)if(items[i].tile===q.built){const m=items[i].m.clone();m.elements[13]*=.25+.75*ease;m.elements[5]*=.25+.75*ease;o.setMatrixAt(i,m);changed=true;}if(changed)o.instanceMatrix.needsUpdate=true;});}
   if(!q.paused&&!reduced)carTime+=dt;
   if(cars&&(carsDirty||(!q.paused&&!reduced))){carsDirty=false;renderer.shadowMap.needsUpdate=true;for(let i=0;i<paths.length;i++){const a=paths[i],f=(a.phase+carTime*a.speed)%1,[x,z]=pos(a.from),[x2,z2]=pos(a.to);dummy.position.set(x+(x2-x)*f+(z2-z)*.16,.2,z+(z2-z)*f-(x2-x)*.16);dummy.rotation.y=Math.atan2(x2-x,z2-z);dummy.updateMatrix();cars.setMatrixAt(i,dummy.matrix)}cars.instanceMatrix.needsUpdate=true;}
   controls.update();renderer.render(scene,camera);frames++;if(now-last>1000){el.dataset.fps=String(Math.round(frames*1000/(now-last)));el.dataset.drawcalls=String(renderer.info.render.calls);frames=0;last=now;}raf=requestAnimationFrame(animate);
  };raf=requestAnimationFrame(animate);
  return()=>{cancelAnimationFrame(raf);canvas.removeEventListener('webglcontextrestored',restore);ro.disconnect();controls.dispose();clearOverlay();if(group){scene.remove(group);dispose(group);}if(cars){scene.remove(cars);cars.dispose();}scene.remove(waves);waves.dispose();wg.dispose();waveMat.dispose();carGeo.dispose();carMat.dispose();scene.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments){o.geometry.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}});sun.shadow.dispose();Object.values(geometries).forEach(g=>g.dispose());renderer.dispose();renderer.domElement.remove();};
 },[]);
 return <div className="scene" data-testid="scene" ref={host}/>;
}
