import * as THREE from 'three';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.161.0/examples/jsm/loaders/GLTFLoader.js';
const scene=new THREE.Scene();scene.background=new THREE.Color(0x82d5d0);scene.fog=new THREE.Fog(0x82d5d0,45,110);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,180);
const loader=new GLTFLoader();
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.querySelector('#game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe4fff8,0x667b78,2.1));const sun=new THREE.DirectionalLight(0xfff0cf,2.6);sun.position.set(-18,30,-12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
// Painted-looking cloud clusters in the turquoise sky.
for(let i=0;i<10;i++){const cloud=new THREE.Group();cloud.position.set(-34+i*8,17+(i%3)*2,-2-(i%4)*13);for(let j=0;j<4;j++){const puff=new THREE.Mesh(new THREE.SphereGeometry(2.2-(j%2)*.35,12,8),new THREE.MeshToonMaterial({color:j%2?0xb9eee2:0xc9f4e9}));puff.position.set((j-1.5)*1.8,(j%2)*.55,0);cloud.add(puff)}scene.add(cloud)}
// Illustrated cel-shaded materials and ink-like outlines.
const toonRamp=new Uint8Array([70,70,70,255,125,125,125,255,190,190,190,255,255,255,255,255]);
const toonGradient=new THREE.DataTexture(toonRamp,4,1,THREE.RGBAFormat);
toonGradient.magFilter=THREE.NearestFilter;toonGradient.minFilter=THREE.NearestFilter;toonGradient.generateMipmaps=false;toonGradient.needsUpdate=true;
const material=c=>new THREE.MeshToonMaterial({color:c,gradientMap:toonGradient});
function outline(mesh,scale=1.035){const ink=new THREE.Mesh(mesh.geometry,new THREE.MeshBasicMaterial({color:0x30383a,side:THREE.BackSide}));ink.position.copy(mesh.position);ink.rotation.copy(mesh.rotation);ink.scale.copy(mesh.scale).multiplyScalar(scale);ink.renderOrder=mesh.renderOrder-1;mesh.parent?.add(ink);return ink}
function box(x,y,z,w,h,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);outline(m,1.025);return m}
function cylinder(x,y,z,r,h,c){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),material(c));m.position.set(x,y,z);m.castShadow=true;scene.add(m);outline(m,1.045);return m}
function toonMesh(geometry,color,parent,x,y,z){const m=new THREE.Mesh(geometry,material(color));m.position.set(x,y,z);m.castShadow=true;parent.add(m);outline(m,1.045);return m}
function sign(text,x,y,z,s=.55){const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d');q.fillStyle='#39251e';q.fillRect(0,0,512,128);q.fillStyle='#fff4dc';q.font='bold 48px sans-serif';q.textAlign='center';q.fillText(text,256,82);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));sp.position.set(x,y,z);sp.scale.set(s*3.4,s*.85,1);scene.add(sp)}
// Illustrated architectural details: layered tiled roofs, wood trim and warm lantern glow.
function roof(x,y,z,w,d,color=0x34383b){
  // A continuous curved Japanese kawara roof silhouette, not a stack of blocks.
  const shape=new THREE.Shape();
  shape.moveTo(-w*.53,0);shape.quadraticCurveTo(-w*.48,.22,-w*.34,.31);
  shape.quadraticCurveTo(-w*.16,.48,0,.52);
  shape.quadraticCurveTo(w*.16,.48,w*.34,.31);
  shape.quadraticCurveTo(w*.48,.22,w*.53,0);
  shape.lineTo(w*.49,-.08);shape.quadraticCurveTo(w*.2,.35,0,.39);
  shape.quadraticCurveTo(-w*.2,.35,-w*.49,-.08);shape.closePath();
  const geo=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.055,bevelThickness:.045,curveSegments:10});
  const m=new THREE.Mesh(geo,material(color));m.position.set(x,y,z-d/2);m.castShadow=true;m.receiveShadow=true;scene.add(m);outline(m,1.018);
  // Raised ridge and ceramic end caps make the roof read as tiled architecture.
  const ridge=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,w*.96,10),material(0x697174));ridge.rotation.z=Math.PI/2;ridge.position.set(x,y+.48,z);scene.add(ridge);outline(ridge,1.08);
  for(const side of [-1,1])for(let i=0;i<5;i++){
    const xx=x+side*(w*.1+i*w*.075);const tile=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,d*.88,7),material(0x777b78));tile.rotation.x=Math.PI/2;tile.position.set(xx,y+.24+Math.sin((xx-x)/w*Math.PI)*.18,z);scene.add(tile);
  }
}
function lanternProp(x,y,z){
  const holder=new THREE.Group();holder.position.set(x,y,z);holder.rotation.x=-Math.PI/2;scene.add(holder);
  loader.load('./assets/models/asakusa_lantern.glb',g=>{styleImported(g.scene);g.scene.scale.setScalar(1.35);holder.add(g.scene);},undefined,e=>console.warn('Lantern asset failed',e));
  const glow=new THREE.PointLight(0xffb75e,.55,6);glow.position.set(x,y,z);scene.add(glow);
}

box(0,-.5,17,58,1,78,0xd9c8a9); // ground
box(0,.02,13,8,.08,43,0xb99c79);
for(let z=-6;z<35;z+=3)box(0,.08,z,7.8,.035,.05,0xe9d8bd);
for(const side of [-1,1]){box(side*7,.02,13,5,.12,45,0xc8b18e);for(let z=0;z<38;z+=12){cylinder(side*10,.9,z,.23,1.8,0x76513a);const tree=new THREE.Group();tree.position.set(side*10,.0,z);tree.rotation.x=-Math.PI/2;scene.add(tree);loader.load('./assets/models/asakusa_tree.glb',g=>{styleImported(g.scene);g.scene.scale.setScalar(1.15);tree.add(g.scene)},undefined,()=>{});}}
// Kaminarimon: vermilion pillars, layered tiled roof and iconic lantern.
box(-3.1,2,-5,.72,4,.9,0xb92f28);box(3.1,2,-5,.72,4,.9,0xb92f28);
box(0,3.85,-5,7.4,.48,1.15,0xb92f28);
box(0,4.18,-5,8.1,.16,1.8,0x3b302c);
roof(0,4.55,-5,8.5,2.2,0x34383b);
box(-3.1,1.2,-5,.95,.22,1.25,0x292f33);box(3.1,1.2,-5,.95,.22,1.25,0x292f33);
for(const x of [-3.1,3.1]){box(x,3.3,-5,.92,.16,1.18,0xd6a34d);box(x,2.8,-5,.88,.12,1.1,0xd6a34d)}
const lantern=cylinder(0,2.45,-5.62,.72,1.7,0xd94a32);lantern.rotation.x=Math.PI/2;
box(0,2.45,-6.53,.12,1.3,.12,0x3b302c);sign('雷門',0,4.0,-5.65,.82);
for(const x of [-4.5,4.5])lanternProp(x,3.15,-5);
// Nakamise shops
const colors=[0xd77c55,0x547e9a,0xd3a64f,0x9c6c8b,0x6f9275];
for(let i=0;i<6;i++)for(const side of [-1,1]){
  let z=i*5-1,x=side*8.2,c=colors[(i+(side>0?1:0))%5];
  box(x,1.35,z,4,2.7,4,c);roof(x,2.82,z,4.45,4.35,0x373b3d);
  // Dark timber shop frame and sliding display panels.
  box(x,1.55,z-2.04,3.72,1.75,.14,0x563d30);
  box(x,1.55,z-2.14,3.42,1.45,.10,0xe6d6b9);
  for(let k=-2;k<=2;k++)box(x+k*.57,1.55,z-2.22,.075,1.5,.08,0x654735);
  box(x,2.35,z-2.25,4.05,.3,.42,0xb8322b);
  box(x,2.65,z-2.0,4.25,.13,.5,0x3d302b);
  // Fabric noren curtain and paper lanterns.
  for(let k=-1;k<=1;k++)box(x+k*.55,2.05,z-2.31,.48,.62,.08,i%2?0x426e83:0xeee0c4);
  sign(i%2?'SNACKS':'SOUVENIRS',x,3.15,z-2.35,.42);
  lanternProp(x-1.55,2.55,z-2.55);
}
sign('NAKAMISE STREET',0,5,12,.85);
// Temple and pagoda
box(0,2.1,38,13,4.2,8,0x8b4932);
roof(0,4.45,38,15,9.4,0x34383b);roof(0,4.88,38,11.5,7.4,0x292f33);
box(0,1.55,33.88,5.5,2.6,.18,0x4b3028);
for(let x=-5;x<=5;x+=2.5){cylinder(x,2.15,33.7,.16,3.3,0xd5a34e);box(x,3.85,33.7,.42,.18,.28,0x3b302c)}
box(0,1.15,33.65,2.2,2.2,.18,0x6d3027);box(0,1.15,33.52,.16,2.1,.08,0xd7a64d);
for(let s=0;s<2;s++)box(0,.35+s*.24,32.4-s*.4,8+s*2,.22,1.1,0xaaa092);
sign('SENSO-JI TEMPLE',0,6,33.5,.8);
for(let i=0;i<4;i++){let y=1+i*1.65,s=3.6-i*.55;box(10,y,36,s,.95,s,0xb63c2d);roof(10,y+.55,36,s+1,s+1,0x30363a);for(let k=-1;k<=1;k++)box(10+k*s*.22,y+.72,35.5,.08,.1,.08,0xd4a24e)} 
cylinder(10,5.25,36,.09,1.2,0xd5a34e);
// Food stalls
[['NINGYO-YAKI',-9,0xd87942],['MELON PAN',0,0xc99b45],['TAIYAKI',9,0x9b5e3b]].forEach(([n,x,c])=>{box(x,1.15,47,4,2.3,3,c);box(x,2.42,47,4.4,.25,3.4,0x3a2b25);sign(n,x,3.05,45.2,.45)});
// lanterns
for(let z=0;z<28;z+=5.2)for(const s of [-1,1]){cylinder(s*5.7,3,z,.35,.65,0xd74732);cylinder(s*5.7,3.4,z,.4,.12,0x39251e)}
// Real, separately authored GLB character assets. The lightweight fallback keeps the scene usable if a model fails to load.
function styleImported(root){root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const c=o.material?.color?.clone()||new THREE.Color(0xffffff);o.material=new THREE.MeshToonMaterial({color:c});}});}
function loadCharacter(path,parent,scale=1.15){loader.load(path,gltf=>{const model=gltf.scene;styleImported(model);model.scale.setScalar(scale);model.position.y=0;parent.add(model);},undefined,err=>console.warn('Could not load character asset',path,err));}
const player=new THREE.Group();scene.add(player);player.position.set(0,0,-13);loadCharacter('./assets/models/player_adventurer.glb',player,1.12);
const people=[];
function person(name,x,z,color,line,phrases,role,modelFile){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);loadCharacter('./assets/models/'+modelFile,g,1.12);
  sign(name.toUpperCase(),x,3.2,z,.35);people.push({g,name,line,phrases,role,idle:Math.random()*6.28});
}
person('Guide',-2,3,0x467f9b,'Hello! Welcome to Asakusa!',[['Hello!','Great! A friendly greeting is a good way to start.'],['Where is Senso-ji?','Go straight along Nakamise Street. Senso-ji is at the end.'],['Thank you!','You are welcome! Enjoy exploring Asakusa.']],'LOCAL GUIDE','npc_guide.glb');
person('Shopkeeper',2,15,0xb45a43,'Irasshaimase! Welcome to my shop.',[['How much is this?','It is 500 yen.'],['Can I have a melon pan, please?','Of course! Here you are.'],['Do you have a souvenir?','Yes! We have fans, keychains and snacks.']],'SHOPKEEPER','npc_shopkeeper.glb');
person('Food seller',-3,44,0x568064,'Hello! Are you hungry?',[['What is this?','This is ningyo-yaki. It is a small sweet cake.'],['Can I try one?','Of course! Please enjoy your snack.'],['How much is it?','It is 300 yen.']],'FOOD SELLER','npc_foodseller.glb');
const keys={};
const touchState={};
document.querySelectorAll('[data-key]').forEach(btn=>{
  const key=btn.dataset.key;
  const down=e=>{e.preventDefault();touchState[key]=true;};
  const up=e=>{e.preventDefault();touchState[key]=false;};
  btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);
  btn.addEventListener('pointerleave',up);btn.addEventListener('pointercancel',up);
});
document.querySelector('#touch-talk').addEventListener('click',interact);
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let yaw=0,pitch=.15,drag=false,lx=0,ly=0;renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY});addEventListener('pointerup',()=>drag=false);addEventListener('pointermove',e=>{if(drag){yaw-=(e.clientX-lx)*.005;pitch=Math.max(-.1,Math.min(.5,pitch+(e.clientY-ly)*.003));lx=e.clientX;ly=e.clientY}});
const dlg=document.querySelector('#dialogue'),hint=document.querySelector('#hint');let done=new Set();
function interact(){let p=people.map(p=>({...p,d:player.position.distanceTo(p.g.position)})).sort((a,b)=>a.d-b.d)[0];if(!p||p.d>4.5)return;document.querySelector('#speaker').textContent=p.name;document.querySelector('#role').textContent=p.role;document.querySelector('#line').textContent=p.line;document.querySelector('#reply').textContent='';let c=document.querySelector('#choices');c.innerHTML='';p.phrases.forEach(([say,reply])=>{let b=document.createElement('button');b.textContent=say;b.onclick=()=>{document.querySelector('#reply').textContent=reply;if(!done.has(p.name)){done.add(p.name);update()}};c.appendChild(b)});dlg.classList.remove('hidden')}
function update(){let n=done.size;document.querySelector('#progress').style.width=(n/3*100)+'%';document.querySelector('#count').textContent=n+' / 3 missions';let m=[['Welcome to Asakusa!','Find the guide and say hello.'],['Visit a shop','Ask the shopkeeper about an item.'],['Try local food','Ask the food seller about the food.'],['Great work!','You completed the Asakusa English tour!']][n];document.querySelector('#mission').textContent=m[0];document.querySelector('#task').textContent=m[1];if(n===3)document.querySelector('#souvenir').textContent='🎎 1 souvenir'}
document.querySelector('#close').onclick=()=>dlg.classList.add('hidden');document.querySelector('#help').onclick=()=>document.querySelector('#helpbox').classList.remove('hidden');document.querySelector('#closehelp').onclick=()=>document.querySelector('#helpbox').classList.add('hidden');
const clock=new THREE.Clock();function loop(){requestAnimationFrame(loop);let dt=Math.min(clock.getDelta(),.04);people.forEach(p=>{p.g.position.y=Math.sin(clock.elapsedTime*1.7+p.idle)*.035});let f=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)),r=new THREE.Vector3(f.z,0,-f.x),v=new THREE.Vector3();if(keys.w||keys.arrowup||touchState.w)v.add(f);if(keys.s||keys.arrowdown||touchState.s)v.sub(f);if(keys.d||keys.arrowright||touchState.d)v.add(r);if(keys.a||keys.arrowleft||touchState.a)v.sub(r);if(v.lengthSq()){v.normalize();player.position.addScaledVector(v,dt*6);player.rotation.y=Math.atan2(v.x,v.z)}player.position.x=THREE.MathUtils.clamp(player.position.x,-17,17);player.position.z=THREE.MathUtils.clamp(player.position.z,-17,52);let target=player.position.clone().add(new THREE.Vector3(0,2.6,0));camera.position.lerp(target.clone().add(new THREE.Vector3(Math.sin(yaw)*7,3.8+pitch*5,-Math.cos(yaw)*7)),.13);camera.lookAt(target);let d=Math.min(...people.map(p=>player.position.distanceTo(p.g.position)));hint.classList.toggle('show',d<4.5&&dlg.classList.contains('hidden'));let z=player.position.z;document.querySelector('#area').textContent=z<0?'Kaminarimon Gate':z<31?'Nakamise Street':z<43?'Senso-ji Temple':'Asakusa Food Stalls';renderer.render(scene,camera)}loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
