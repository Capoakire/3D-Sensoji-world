
import * as THREE from 'three';
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9bc9df);scene.fog=new THREE.Fog(0x9bc9df,45,110);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,180);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.querySelector('#game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xfff1d6,0x657c8b,2));const sun=new THREE.DirectionalLight(0xffdfad,2.2);sun.position.set(-18,30,-12);sun.castShadow=true;scene.add(sun);
const material=c=>new THREE.MeshStandardMaterial({color:c,roughness:.86});
function box(x,y,z,w,h,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
function cylinder(x,y,z,r,h,c){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),material(c));m.position.set(x,y,z);scene.add(m);return m}
function sign(text,x,y,z,s=.55){const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d');q.fillStyle='#39251e';q.fillRect(0,0,512,128);q.fillStyle='#fff4dc';q.font='bold 48px sans-serif';q.textAlign='center';q.fillText(text,256,82);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));sp.position.set(x,y,z);sp.scale.set(s*3.4,s*.85,1);scene.add(sp)}
box(0,-.5,17,58,1,78,.0d9c8a9); // ground
box(0,.02,13,8,.08,43,0xb99c79);
for(let z=-6;z<35;z+=3)box(0,.08,z,7.8,.035,.05,0xe9d8bd);
for(const side of [-1,1]){box(side*7,.02,13,5,.12,45,0xc8b18e);for(let z=0;z<38;z+=12){cylinder(side*10,.9,z,.23,1.8,0x76513a);const t=new THREE.Mesh(new THREE.SphereGeometry(1.4,12,10),material(0x4d8964));t.position.set(side*10,2.5,z);scene.add(t)}}
// Kaminarimon
box(-3.1,2,-5,.65,4,.85,0xb92f28);box(3.1,2,-5,.65,4,.85,0xb92f28);box(0,4,-5,7,.7,1.1,0xb92f28);box(0,4.5,-5,8,.22,2,0x39251e);
const lantern=cylinder(0,2.3,-5.6,.68,1.55,0xd94a32);lantern.rotation.x=Math.PI/2;sign('雷門',0,4,-5.6,.8);
// Nakamise shops
const colors=[0xd77c55,0x547e9a,0xd3a64f,0x9c6c8b,0x6f9275];
for(let i=0;i<6;i++)for(const side of [-1,1]){let z=i*5-1,x=side*8.2;box(x,1.35,z,4,2.7,4,colors[(i+(side>0?1:0))%5]);box(x,2.82,z,4.35,.3,4.35,0x39251e);box(x,2.2,z-2.08,4.05,.38,.45,0xb8322b);box(x,1.2,z-2.04,2.2,1.25,.08,0x9fc5c9);sign(i%2?'SNACKS':'SOUVENIRS',x,3.4,z-2,.42)}
sign('NAKAMISE STREET',0,5,12,.85);
// Temple and pagoda
box(0,2.1,38,13,4.2,8,0x8b4932);box(0,4.45,38,15,.4,9.4,0x34383b);box(0,4.85,38,11,.3,7.5,0x292f33);sign('SENSO-JI TEMPLE',0,6,34,.8);
for(let i=0;i<4;i++){let y=1+i*1.65,s=3.6-i*.55;box(10,y,36,s,1.1,s,0xb63c2d);box(10,y+.62,36,s+1,.16,s+1,0x303236)}
// Food stalls
[['NINGYO-YAKI',-9,0xd87942],['MELON PAN',0,0xc99b45],['TAIYAKI',9,0x9b5e3b]].forEach(([n,x,c])=>{box(x,1.15,47,4,2.3,3,c);box(x,2.42,47,4.4,.25,3.4,0x3a2b25);sign(n,x,3.05,45.2,.45)});
// lanterns
for(let z=0;z<28;z+=5.2)for(const s of [-1,1]){cylinder(s*5.7,3,z,.35,.65,0xd74732);cylinder(s*5.7,3.4,z,.4,.12,0x39251e)}
// Player
const player=new THREE.Group();scene.add(player);player.position.set(0,0,-13);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.75,4,8),material(0x3f7191));body.position.y=1.05;player.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),material(0xf0c6a0));head.position.y=1.95;player.add(head);
const people=[];
function person(name,x,z,color,line,phrases,role){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const b=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.72,4,8),material(color));b.position.y=1;g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.32,16,12),material(0xf0c5a0));h.position.y=1.88;g.add(h);const m=new THREE.Mesh(new THREE.ConeGeometry(.18,.38,12),material(0xe7b64f));m.position.y=2.65;m.rotation.z=Math.PI;g.add(m);sign(name.toUpperCase(),x,3.2,z,.35);people.push({g,name,line,phrases,role})}
person('Guide',-2,3,0x467f9b,'Hello! Welcome to Asakusa!',[['Hello!','Great! A friendly greeting is a good way to start.'],['Where is Senso-ji?','Go straight along Nakamise Street. Senso-ji is at the end.'],['Thank you!','You are welcome! Enjoy exploring Asakusa.']],'LOCAL GUIDE');
person('Shopkeeper',2,15,0xb45a43,'Irasshaimase! Welcome to my shop.',[['How much is this?','It is 500 yen.'],['Can I have a melon pan, please?','Of course! Here you are.'],['Do you have a souvenir?','Yes! We have fans, keychains and snacks.']],'SHOPKEEPER');
person('Food seller',-3,44,0x568064,'Hello! Are you hungry?',[['What is this?','This is ningyo-yaki. It is a small sweet cake.'],['Can I try one?','Of course! Please enjoy your snack.'],['How much is it?','It is 300 yen.']],'FOOD SELLER');
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let yaw=0,pitch=.15,drag=false,lx=0,ly=0;renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY});addEventListener('pointerup',()=>drag=false);addEventListener('pointermove',e=>{if(drag){yaw-=(e.clientX-lx)*.005;pitch=Math.max(-.1,Math.min(.5,pitch+(e.clientY-ly)*.003));lx=e.clientX;ly=e.clientY}});
const dlg=document.querySelector('#dialogue'),hint=document.querySelector('#hint');let done=new Set();
function interact(){let p=people.map(p=>({...p,d:player.position.distanceTo(p.g.position)})).sort((a,b)=>a.d-b.d)[0];if(!p||p.d>4.5)return;document.querySelector('#speaker').textContent=p.name;document.querySelector('#role').textContent=p.role;document.querySelector('#line').textContent=p.line;document.querySelector('#reply').textContent='';let c=document.querySelector('#choices');c.innerHTML='';p.phrases.forEach(([say,reply])=>{let b=document.createElement('button');b.textContent=say;b.onclick=()=>{document.querySelector('#reply').textContent=reply;if(!done.has(p.name)){done.add(p.name);update()}};c.appendChild(b)});dlg.classList.remove('hidden')}
function update(){let n=done.size;document.querySelector('#progress').style.width=(n/3*100)+'%';document.querySelector('#count').textContent=n+' / 3 missions';let m=[['Welcome to Asakusa!','Find the guide and say hello.'],['Visit a shop','Ask the shopkeeper about an item.'],['Try local food','Ask the food seller about the food.'],['Great work!','You completed the Asakusa English tour!']][n];document.querySelector('#mission').textContent=m[0];document.querySelector('#task').textContent=m[1];if(n===3)document.querySelector('#souvenir').textContent='🎎 1 souvenir'}
document.querySelector('#close').onclick=()=>dlg.classList.add('hidden');document.querySelector('#help').onclick=()=>document.querySelector('#helpbox').classList.remove('hidden');document.querySelector('#closehelp').onclick=()=>document.querySelector('#helpbox').classList.add('hidden');
const clock=new THREE.Clock();function loop(){requestAnimationFrame(loop);let dt=Math.min(clock.getDelta(),.04),f=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)),r=new THREE.Vector3(f.z,0,-f.x),v=new THREE.Vector3();if(keys.w||keys.arrowup)v.add(f);if(keys.s||keys.arrowdown)v.sub(f);if(keys.d||keys.arrowright)v.add(r);if(keys.a||keys.arrowleft)v.sub(r);if(v.lengthSq()){v.normalize();player.position.addScaledVector(v,dt*6);player.rotation.y=Math.atan2(v.x,v.z)}player.position.x=THREE.MathUtils.clamp(player.position.x,-17,17);player.position.z=THREE.MathUtils.clamp(player.position.z,-17,52);let target=player.position.clone().add(new THREE.Vector3(0,2.6,0));camera.position.lerp(target.clone().add(new THREE.Vector3(Math.sin(yaw)*7,3.8+pitch*5,-Math.cos(yaw)*7)),.13);camera.lookAt(target);let d=Math.min(...people.map(p=>player.position.distanceTo(p.g.position)));hint.classList.toggle('show',d<4.5&&dlg.classList.contains('hidden'));let z=player.position.z;document.querySelector('#area').textContent=z<0?'Kaminarimon Gate':z<31?'Nakamise Street':z<43?'Senso-ji Temple':'Asakusa Food Stalls';renderer.render(scene,camera)}loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
