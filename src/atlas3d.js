import * as THREE from "three";

const root=document.querySelector("#world"),loading=document.querySelector("#loading"),status=document.querySelector("#status");
const scene=new THREE.Scene();scene.background=new THREE.Color(0xb8c7c8);scene.fog=new THREE.Fog(0xb8c7c8,75,230);
const camera=new THREE.PerspectiveCamera(66,innerWidth/innerHeight,.1,450);
let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});}catch(error){loading.textContent="Seu navegador não disponibilizou WebGL para esta experiência. Abra o ATLAS 2D e tente em um navegador atualizado.";throw error;}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;root.append(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe9f1f4,0x77705f,2.0));
const sun=new THREE.DirectionalLight(0xffe2bd,2.6);sun.position.set(-65,95,40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-100;sun.shadow.camera.right=100;sun.shadow.camera.top=100;sun.shadow.camera.bottom=-100;scene.add(sun);
const mats={stone:new THREE.MeshStandardMaterial({color:0xc9c1b3,roughness:.92}),roof:new THREE.MeshStandardMaterial({color:0x555b59,roughness:.88}),road:new THREE.MeshStandardMaterial({color:0x4a4b49,roughness:1}),sidewalk:new THREE.MeshStandardMaterial({color:0xaaa397,roughness:1}),grass:new THREE.MeshStandardMaterial({color:0x65775e,roughness:1}),water:new THREE.MeshStandardMaterial({color:0x668d9a,roughness:.3,metalness:.08}),window:new THREE.MeshStandardMaterial({color:0x526b72,roughness:.25,metalness:.2}),trim:new THREE.MeshStandardMaterial({color:0xe0d7c8,roughness:.8}),dark:new THREE.MeshStandardMaterial({color:0x383c39,roughness:.8})};
const boxGeo=new THREE.BoxGeometry(1,1,1);
function box(parent,x,y,z,w,h,d,mat,opts={}){const m=new THREE.Mesh(boxGeo,mat);m.position.set(x,y+h/2,z);m.scale.set(w,h,d);m.castShadow=opts.cast!==false;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(parent,x,y,z,r1,r2,h,mat,segments=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),mat);m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
const ground=box(scene,0,-.7,0,260,1.2,260,new THREE.MeshStandardMaterial({color:0x8f9488,roughness:1}),{cast:false});
const colliders=[];
function collider(x,z,w,d){colliders.push({x,z,w,d});}
function road(x,z,w,d){box(scene,x,-.06,z,w,.12,d,mats.road,{cast:false});}
function sidewalk(x,z,w,d){box(scene,x,.015,z,w,.18,d,mats.sidewalk,{cast:false});}
function tree(x,z,s=1){const group=new THREE.Group();group.position.set(x,0,z);scene.add(group);cylinder(group,0,0,0,.16*s,.21*s,2.1*s,new THREE.MeshStandardMaterial({color:0x665044}),8);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.35*s,1),new THREE.MeshStandardMaterial({color:0x667b61,roughness:1}));crown.position.y=2.6*s;crown.castShadow=true;group.add(crown);}
function streetLamp(x,z){cylinder(scene,x,0,z,.055,.07,3.4,mats.dark,8);box(scene,x,3.4,z,.65,.08,.1,mats.dark);const glow=new THREE.Mesh(new THREE.SphereGeometry(.13,8,8),new THREE.MeshBasicMaterial({color:0xffe4b2}));glow.position.set(x,3.27,z);scene.add(glow);}
function makeParisBuilding(x,z,w,d,seed=0){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const height=13+(seed%4)*2.2,wall=new THREE.MeshStandardMaterial({color:[0xc9bca8,0xd2c8b8,0xbdb4a5,0xd9cebd][seed%4],roughness:.92});box(g,0,0,0,w,height,d,wall);box(g,0,height+.35,0,w+.35,.65,d+.35,mats.trim);box(g,0,height+1.15,0,w+.2,1.1,d+.2,mats.roof);box(g,0,height+1.75,0,w*.92,.2,d*.92,mats.dark);
 // Instanced windows keep the facades detailed without creating thousands of draw calls.
 const floors=Math.floor(height/3.2),cols=Math.max(3,Math.min(6,Math.floor(w/3.3))),count=floors*cols*2,windows=new THREE.InstancedMesh(boxGeo,mats.window,count),sills=new THREE.InstancedMesh(boxGeo,mats.trim,count),dummy=new THREE.Object3D();let index=0;
 for(let f=0;f<floors;f++){const yy=2.0+f*3.0;for(let col=0;col<cols;col++){const xx=-w/2+1.25+col*(w-2.5)/Math.max(1,cols-1);for(const side of [-1,1]){const faceZ=side*(d/2+.07);dummy.position.set(xx,yy+.72,faceZ);dummy.scale.set(.72,1.45,.12);dummy.updateMatrix();windows.setMatrixAt(index,dummy.matrix);dummy.position.set(xx,yy-.76,side*(d/2+.1));dummy.scale.set(.92,.12,.18);dummy.updateMatrix();sills.setMatrixAt(index,dummy.matrix);index++;}}}
 windows.castShadow=false;windows.receiveShadow=true;sills.castShadow=false;sills.receiveShadow=true;g.add(windows,sills);
 // Continuous balcony ledges and a small number of instanced balusters.
 const railCount=Math.max(1,floors-1)*Math.floor(w/1.4),rails=new THREE.InstancedMesh(boxGeo,mats.dark,railCount);index=0;
 for(let f=1;f<floors;f++){const yy=2.9+f*3;box(g,0,yy,-d/2-.32,w*.88,.09,.65,mats.trim,{cast:false});for(let q=0;q<Math.floor(w/1.4);q++){dummy.position.set(-w*.4+q*1.35,yy+.42,-d/2-.55);dummy.scale.set(.045,.75,.045);dummy.updateMatrix();rails.setMatrixAt(index++,dummy.matrix);}}
 rails.castShadow=false;g.add(rails);
 // Three dormers and a restrained roofline.
 for(let q=-1;q<=1;q++){box(g,q*w*.27,height+1.45,-d*.18,1.0,1.0,.75,mats.trim);box(g,q*w*.27,height+1.5,-d*.58,.55,.62,.08,mats.window,{cast:false});}
 collider(x,z,w*.91,d*.91);return g;}
function roadNetwork(){// Recorte compacto e autoral inspirado na Île de la Cité.
 road(0,0,260,15);road(0,-44,260,11);road(0,44,260,11);road(-54,0,12,260);road(54,0,12,260);road(-104,0,10,260);road(104,0,10,260);
 for(const z of [-51,51])sidewalk(0,z,260,2.5);for(const x of [-60,60])sidewalk(x,0,2.5,260);
 // Seine, quays and bridges around the island.
 box(scene,0,-.05,-116,260,.15,42,mats.water,{cast:false});box(scene,0,-.05,116,260,.15,42,mats.water,{cast:false});
 for(const z of [-91,-72,72,91]){road(0,z,260,3);for(let x=-120;x<=120;x+=18)streetLamp(x,z+2);}
 for(const x of [-112,112]){road(x,0,9,150);for(const z of [-65,-45,-25,0,25,45,65])streetLamp(x+5,z);}
 // Parisian blocks and small planted courtyards.
 for(const x of [-82,-28,28,82])for(const z of [-82,-28,28,82]){if(Math.abs(x)<35&&Math.abs(z)<35)continue;makeParisBuilding(x,z,18+(Math.abs(x+z)%5),17+(Math.abs(x-z)%5),Math.abs(x*3+z*7));}
 for(const x of [-42,42])for(const z of [-26,26]){tree(x,z,1.1);tree(x+5,z+4,.8);streetLamp(x-5,z);}
 // A planted forecourt on the north side of the cathedral.
 box(scene,0,.05,31,32,.12,17,mats.sidewalk,{cast:false});for(const x of [-13,13]){tree(x,31,.8);streetLamp(x*1.3,38);}
}
roadNetwork();

function cathedralExterior(){const g=new THREE.Group();g.position.set(0,0,0);scene.add(g);const limestone=new THREE.MeshStandardMaterial({color:0xc9c2b4,roughness:.9}),shadow=new THREE.MeshStandardMaterial({color:0x8f887c,roughness:1}),glass=new THREE.MeshStandardMaterial({color:0x536c83,roughness:.3,emissive:0x162d42,emissiveIntensity:.35});
 // Nave, transept and apse.
 box(g,0,0,0,32,16,13,limestone);box(g,0,0,0,13,16,33,limestone);cylinder(g,0,0,20,6,6,12,limestone,16);
 // Roof ridges and steep copper-toned roof.
 const roofMat=new THREE.MeshStandardMaterial({color:0x555d5a,roughness:.82});const roof= new THREE.Mesh(new THREE.ConeGeometry(11,7,4),roofMat);roof.rotation.y=Math.PI/4;roof.position.set(0,19,0);roof.scale.set(1,1,1.45);roof.castShadow=true;g.add(roof);
 // West facade, three portals, rose window and gallery.
 box(g,0,0,-7.2,32,14,1.5,limestone);for(const x of [-9,0,9]){box(g,x,3,-8.1,5.5,6.2,.7,shadow);const arch=new THREE.Mesh(new THREE.TorusGeometry(2.7,.32,8,24,Math.PI),limestone);arch.position.set(x,6.1,-8.1);arch.rotation.z=Math.PI;g.add(arch);box(g,x,2.8,-8.5,3.2,4.8,.12,mats.dark,{cast:false});}
 const rose=new THREE.Mesh(new THREE.CylinderGeometry(2.15,2.15,.28,32),glass);rose.rotation.x=Math.PI/2;rose.position.set(0,12.7,-8.05);g.add(rose);const ring=new THREE.Mesh(new THREE.TorusGeometry(2.25,.3,8,40),limestone);ring.position.set(0,12.7,-8.23);g.add(ring);
 for(const x of [-11,11]){box(g,x,14,-7.1,6,22,6,limestone);box(g,x,33,-7.1,6.5,1,6.5,shadow);for(let y=20;y<31;y+=2.8)box(g,x,y,-10.2,2.2,1.4,.12,glass,{cast:false});}
 for(let x=-14;x<=14;x+=2)box(g,x,19,-8.15,.13,1.1,.12,shadow,{cast:false});
 // Buttresses and flying buttress arches.
 for(const x of [-15,-10,10,15])for(const z of [-3,4,11]){box(g,x,0,z,1.2,14,1.2,shadow);const rib=box(g,x*1.08,11,z-1,1,1,3,limestone);rib.rotation.x=-.3;}
 // Towers, pinnacles and spire.
 const spire=new THREE.Mesh(new THREE.ConeGeometry(3.1,20,8),roofMat);spire.position.set(0,34,0);g.add(spire);
 box(g,0,3,18.7,7,6,.65,shadow);box(g,-2,2.8,19.05,2.1,4.8,.12,mats.dark,{cast:false});box(g,2,2.8,19.05,2.1,4.8,.12,mats.dark,{cast:false});collider(0,0,37,37);return g;}
cathedralExterior();

function makeInterior(){const g=new THREE.Group();scene.add(g);g.visible=false;const floor=new THREE.MeshStandardMaterial({color:0x8b8171,roughness:.85}),stone=new THREE.MeshStandardMaterial({color:0xc8bdab,roughness:.9}),rib=new THREE.MeshStandardMaterial({color:0x938777,roughness:.9}),glass=new THREE.MeshStandardMaterial({color:0x426a8b,emissive:0x163d68,emissiveIntensity:.8,roughness:.3});box(g,0,-.1,0,23,.3,74,floor,{cast:false});box(g,0,0,-37,23,36,1,stone);box(g,0,0,37,23,36,1,stone);box(g,-11,0,0,1,36,74,stone);box(g,11,0,0,1,36,74,stone);box(g,0,28,0,23,1,74,stone);
 for(const z of [-27,-15,-3,9,21,33])for(const x of [-7.5,7.5]){cylinder(g,x,0,z,.8,1.15,17,stone,12);const arch=new THREE.Mesh(new THREE.TorusGeometry(7.5,.32,8,28,Math.PI),rib);arch.position.set(0,17,z);arch.rotation.z=Math.PI;g.add(arch);}
 for(const z of [-31,-19,-7,5,17,29])for(const x of [-11.1,11.1]){const win=box(g,x,13,z, .2,7,3.6,glass,{cast:false});win.rotation.z=.05;box(g,x*.98,13,z, .35,8,.25,rib,{cast:false});}
 // Rose window at the sanctuary end.
 const rose=new THREE.Mesh(new THREE.CircleGeometry(4,32),glass);rose.position.set(0,19,-36.2);rose.rotation.y=Math.PI;g.add(rose);
 // Altar and candle stands.
 box(g,0,1.2,-29,5,1.8,3,stone);for(const x of [-3.5,3.5])cylinder(g,x,0,-28,.12,.12,2.3,rib,8);
 return g;}
const interior=makeInterior();

const player=new THREE.Group();scene.add(player);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,1.0,4,8),new THREE.MeshStandardMaterial({color:0x344c48,roughness:.82}));body.position.y=1.18;body.castShadow=true;player.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),new THREE.MeshStandardMaterial({color:0xc69c7b,roughness:.9}));head.position.y=2.05;head.castShadow=true;player.add(head);const backpack=box(player,0,.95,.48,.72,.85,.32,new THREE.MeshStandardMaterial({color:0x805d43,roughness:1}));backpack.position.y=1.05;
let yaw=0,pitch=-.12,inside=false,velocity=new THREE.Vector3(),keys={},last=performance.now(),walkTime=0,joystick={x:0,y:0},lookPointer=null;
player.position.set(0,0,43);camera.position.set(0,5,51);
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function blocked(x,z){if(Math.abs(x)>119||Math.abs(z)>119)return true;for(const c of colliders){if(Math.abs(x-c.x)<c.w/2+.7&&Math.abs(z-c.z)<c.d/2+.7)return true;}return false;}
function movePlayer(dt){if(inside){const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joystick.y;const strafe=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joystick.x;const move=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(-forward).add(new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw)).multiplyScalar(strafe));if(move.lengthSq()>1)move.normalize();player.position.x=clamp(player.position.x+move.x*4.1*dt,-8.5,8.5);player.position.z=clamp(player.position.z+move.z*4.1*dt,-34,34);return;}const forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joystick.y;const strafe=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+joystick.x;const dir=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const move=dir.multiplyScalar(-forward).add(right.multiplyScalar(strafe));if(move.lengthSq()>1)move.normalize();const speed=(keys.ShiftLeft||keys.ShiftRight)?9:5.1;const dx=move.x*speed*dt,dz=move.z*speed*dt;if(!blocked(player.position.x+dx,player.position.z))player.position.x+=dx;if(!blocked(player.position.x,player.position.z+dz))player.position.z+=dz;if(move.lengthSq()>.01){walkTime+=dt*10;body.position.y=1.18+Math.abs(Math.sin(walkTime))*.09;body.rotation.z=Math.sin(walkTime)*.045;player.rotation.y=Math.atan2(move.x,move.z)+Math.PI;}else{body.position.y=1.18;body.rotation.z=0;}}
function updateCamera(dt){if(inside){camera.position.set(player.position.x,1.65,player.position.z);camera.rotation.order="YXZ";camera.rotation.set(pitch,yaw,0);return;}const target=new THREE.Vector3(player.position.x,2.2,player.position.z);const distance=7.5;const offset=new THREE.Vector3(Math.sin(yaw)*distance,3.1,Math.cos(yaw)*distance);const desired=target.clone().add(offset);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(target);}
function setStatus(text){status.innerHTML=text;}
function enter(){if(inside)return;inside=true;document.querySelector("#interact").textContent="SAIR";document.querySelector("#interact").hidden=false;interior.visible=true;scene.fog=new THREE.Fog(0x4e5c67,45,110);player.visible=false;player.position.set(0,0,31);yaw=0;pitch=-.08;setStatus("<strong>NOTRE-DAME · INTERIOR</strong> · Caminhe pela nave. Pressione E para voltar à rua.");document.querySelector("#interior").hidden=true;}
function leave(){inside=false;document.querySelector("#interact").hidden=true;document.querySelector("#interior").hidden=true;interior.visible=false;player.visible=true;player.position.set(0,0,43);yaw=0;scene.fog=new THREE.Fog(0xb8c7c8,75,230);setStatus("<strong>ÎLE DE LA CITÉ</strong> · Você voltou às ruas de Paris.");}
function nearDoor(){return Math.hypot(player.position.x,player.position.z-22.5)<8.5;}
addEventListener("keydown",e=>{keys[e.code]=true;if(e.code==="KeyE"){if(inside)leave();else if(nearDoor())enter();}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code))e.preventDefault();});
addEventListener("keyup",e=>keys[e.code]=false);
renderer.domElement.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"){lookPointer={id:e.pointerId,x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);}});
renderer.domElement.addEventListener("pointermove",e=>{if(!lookPointer||lookPointer.id!==e.pointerId)return;const dx=e.clientX-lookPointer.x,dy=e.clientY-lookPointer.y;lookPointer.x=e.clientX;lookPointer.y=e.clientY;yaw-=dx*.005;pitch=clamp(pitch-dy*.003,-.42,.35);});
renderer.domElement.addEventListener("pointerup",()=>lookPointer=null);renderer.domElement.addEventListener("pointercancel",()=>lookPointer=null);
let touchLook=null;renderer.domElement.addEventListener("touchstart",e=>{if(e.target.closest("#stick"))return;const t=e.changedTouches[0];touchLook={id:t.identifier,x:t.clientX,y:t.clientY};},{passive:true});renderer.domElement.addEventListener("touchmove",e=>{if(!touchLook)return;for(const t of e.changedTouches)if(t.identifier===touchLook.id){const dx=t.clientX-touchLook.x,dy=t.clientY-touchLook.y;touchLook.x=t.clientX;touchLook.y=t.clientY;yaw-=dx*.006;pitch=clamp(pitch-dy*.004,-.42,.35);}},{passive:true});renderer.domElement.addEventListener("touchend",()=>touchLook=null,{passive:true});
const stick=document.querySelector("#stick"),knob=document.querySelector("#knob");let stickId=null;stick.addEventListener("pointerdown",e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);updateStick(e);});stick.addEventListener("pointermove",e=>{if(e.pointerId===stickId)updateStick(e);});function updateStick(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let x=(e.clientX-cx)/50,y=(e.clientY-cy)/50;const n=Math.hypot(x,y);if(n>1){x/=n;y/=n;}joystick={x,y};knob.style.transform=`translate(${x*38}px,${y*38}px)`;}function resetStick(){stickId=null;joystick={x:0,y:0};knob.style.transform="translate(0,0)";}stick.addEventListener("pointerup",resetStick);stick.addEventListener("pointercancel",resetStick);
document.querySelector("#leaveInterior").addEventListener("click",leave);document.querySelector("#interact").addEventListener("click",()=>{if(inside)leave();else if(nearDoor())enter();});
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;movePlayer(dt);updateCamera(dt);if(!inside&&nearDoor()){setStatus("<strong>NOTRE-DAME</strong> · Pressione <strong>E</strong> ou toque em ENTRAR para visitar a catedral.");document.querySelector("#interact").hidden=false;}else if(!inside){document.querySelector("#interact").hidden=true;if(player.position.z>28)setStatus("<strong>ÎLE DE LA CITÉ</strong> · Caminhe até a praça e explore os arredores.");}renderer.render(scene,camera);}
addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);});
loading.hidden=true;requestAnimationFrame(animate);
