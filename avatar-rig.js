import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const DEFAULTS = {
  skinColor:'#f2c6a0', shirtColor:'#335fff', pantsColor:'#26364f',
  hairColor:'#38251f', hairStyle:'short', clothingStyle:'classic',
  pantsStyle:'classic', accessory:'none', bodyDetail:'classic'
};
const validColor = (v, d) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : d;
export function normalizeAvatar(input={}) {
  let raw=input;
  if(typeof raw==='string'){try{raw=JSON.parse(raw)}catch{raw={}}}
  if(!raw || typeof raw!=='object' || Array.isArray(raw)) raw={};
  const c={...DEFAULTS,...raw};
  for(const k of ['skinColor','shirtColor','pantsColor','hairColor']) c[k]=validColor(c[k],DEFAULTS[k]);
  const allowed={
    hairStyle:['none','short','long','layered','bob','curly','braids','ponytail','buns','spiky','catgirl-long'],
    clothingStyle:['classic','hoodie','jacket','suit','striped','graphic'],
    pantsStyle:['classic','jeans','cargo','shorts','tights'],
    accessory:['none','cap','crown','headphones'], bodyDetail:['classic','detailed']
  };
  for(const [k,values] of Object.entries(allowed)) if(!values.includes(c[k])) c[k]=DEFAULTS[k];
  return c;
}
export function createAvatar(input={}) {
  const c=normalizeAvatar(input), root=new THREE.Group();
  const material=(color,roughness=.86)=>new THREE.MeshStandardMaterial({color,roughness});
  const skin=material(c.skinColor), shirt=material(c.shirtColor), pants=material(c.pantsColor), hair=material(c.hairColor), dark=material('#202b3a'), shoe=material('#263142');
  const box=(parent,w,h,d,x,y,z,m,round=0)=>{
    const geo=round ? new THREE.BoxGeometry(w,h,d) : new THREE.BoxGeometry(w,h,d);
    const mesh=new THREE.Mesh(geo,m); mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
  };
  // R15-inspired segmented rig: upper/lower torso, upper/lower arms,
  // hands, upper/lower legs and feet are independent articulated parts.
  const female=c.bodyStyle==='woman';
  const torso=new THREE.Group(); torso.position.y=1.95; root.add(torso);
  const upperTorso=new THREE.Group(); upperTorso.position.y=-.12; torso.add(upperTorso);
  const lowerTorso=new THREE.Group(); lowerTorso.position.y=-.66; torso.add(lowerTorso);
  box(upperTorso,female?.84:.92,.62,.46,0,-.18,0,shirt);
  box(lowerTorso,.78,.42,.43,0,-.70,0,shirt);
  const head=new THREE.Group(); head.position.set(0,.22,0); torso.add(head);
  box(head,.82,.82,.72,0,.60,0,skin);
  box(head,.105,.12,.025,-.19,.64,.374,dark);
  box(head,.105,.12,.025,.19,.64,.374,dark);
  box(head,.25,.035,.025,0,.40,.374,material('#985c55'));
  const arms=[], legs=[];
  for(const side of [-1,1]){
    const shoulder=new THREE.Group(); shoulder.position.set(side*(female?.56:.62),-.12,0); torso.add(shoulder); arms.push(shoulder);
    box(shoulder,.28,.48,.34,0,-.22,0,shirt);
    const elbow=new THREE.Group(); elbow.position.set(0,-.46,0); shoulder.add(elbow);
    box(elbow,.27,.43,.33,0,-.20,0,shirt);
    const hand=new THREE.Group(); hand.position.set(0,-.44,0); elbow.add(hand);
    box(hand,.25,.22,.29,0,-.10,.01,skin);
    shoulder.userData.elbow=elbow;
    const hip=new THREE.Group(); hip.position.set(side*.22,-.90,0); root.add(hip); legs.push(hip);
    box(hip,.35,.48,.37,0,-.22,0,pants);
    const knee=new THREE.Group(); knee.position.set(0,-.47,0); hip.add(knee);
    box(knee,.34,.43,.37,0,-.20,0,pants);
    const foot=new THREE.Group(); foot.position.set(0,-.43,.06); knee.add(foot);
    box(foot,.38,.18,.50,0,-.09,.05,shoe);
    hip.userData.knee=knee;
  }
  // Layered clothing is kept within the block silhouette.
  if(c.clothingStyle!=='classic'){
    box(torso,.94,.98,.48,0,-.43,0,shirt);
    for(const arm of arms) box(arm,.30,.94,.36,0,-.43,0,shirt);
  }
  if(c.clothingStyle==='hoodie'){
    box(torso,.48,.36,.04,0,-.10,.245,shirt);
    box(torso,.42,.045,.025,0,-.82,.25,dark);
  } else if(c.clothingStyle==='jacket' || c.clothingStyle==='suit'){
    box(torso,.035,.82,.035,0,-.43,.25,dark);
    for(const x of [-.23,.23]) box(torso,.22,.82,.025,x,-.43,.25,material('#e1e8f2'));
    if(c.clothingStyle==='suit') box(torso,.10,.54,.035,0,-.43,.28,material('#d84c59'));
  } else if(c.clothingStyle==='striped'){
    for(const y of [-.12,-.34,-.56,-.78]) box(torso,.94,.045,.025,0,y,.245,material('#f0f3fa'));
  } else if(c.clothingStyle==='graphic'){
    box(torso,.26,.24,.025,0,-.40,.25,material('#f4f5ff'));
  }
  if(c.pantsStyle==='jeans'){
    for(const leg of legs) box(leg,.37,.94,.395,0,-.46,.005,material('#7795bd'));
  } else if(c.pantsStyle==='cargo'){
    for(const leg of legs) box(leg,.37,.94,.395,0,-.46,.005,material('#66764c'));
  } else if(c.pantsStyle==='shorts'){
    for(const leg of legs) box(leg,.37,.48,.395,0,-.20,.005,pants);
  } else if(c.pantsStyle==='tights'){
    for(const leg of legs) box(leg,.37,.94,.395,0,-.46,.005,pants);
  }
  // Hair styles use block-compatible pieces and sit on the head, not the shoulders.
  const hb=(w,h,d,x,y,z)=>box(head,w,h,d,x,y,z,hair);
  if(c.hairStyle!=='none'){
    hb(.88,.20,.78,0,1.04,0);
    if(c.hairStyle==='long'||c.hairStyle==='layered'||c.hairStyle==='catgirl-long'){
      hb(.78,1.18,.22,0,.42,-.34);
      for(const x of [-.34,.34]) hb(.17,1.38,.24,x,.25,-.18);
      hb(.78,.22,.24,0,.88,.34);
      if(c.hairStyle==='catgirl-long') for(const x of [-.29,.29]){
        const ear=new THREE.Mesh(new THREE.ConeGeometry(.15,.48,4),hair);
        ear.position.set(x,1.32,0); ear.rotation.z=x<0?.2:-.2; head.add(ear);
      }
    } else if(c.hairStyle==='bob'){
      hb(.80,.62,.24,0,.70,-.28);
      for(const x of [-.37,.37]) hb(.18,.66,.25,x,.45,-.05);
    } else if(c.hairStyle==='curly'){
      for(let i=0;i<7;i++) for(let j=0;j<3;j++){
        const curl=new THREE.Mesh(new THREE.SphereGeometry(.115,10,8),hair);
        curl.position.set(-.38+i*.125,1.04+j*.10,j===0?.30:-.12); head.add(curl);
      }
    } else if(c.hairStyle==='ponytail'||c.hairStyle==='braids'){
      for(const x of [-.39,.39]) for(let i=0;i<5;i++){
        const piece=new THREE.Mesh(new THREE.SphereGeometry(.105,10,8),hair);
        piece.position.set(x,.55-i*.20,-.20); head.add(piece);
      }
    } else {
      hb(.78,.18,.25,0,.88,.30);
      hb(.16,.30,.25,-.34,.72,.23);
    }
  }
  if(c.accessory==='cap'){
    box(head,.88,.14,.80,0,1.17,-.02,material('#d94b4b'));
    box(head,.72,.06,.40,0,1.10,.34,material('#d94b4b'));
  } else if(c.accessory==='crown'){
    const gold=material('#f5c542');
    box(head,.76,.12,.64,0,1.16,0,gold);
    for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.ConeGeometry(.08,.22,4),gold);p.position.set(-.30+i*.15,1.32,0);head.add(p)}
  } else if(c.accessory==='headphones'){
    const band=new THREE.Mesh(new THREE.TorusGeometry(.43,.05,8,24,Math.PI),dark);
    band.position.set(0,.84,0);band.rotation.z=Math.PI;head.add(band);
    for(const x of [-.43,.43]) box(head,.15,.32,.15,x,.62,0,dark);
  }
  if(c.catTail){
    const tailMaterial=material('#171717');
    const tailCurve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(0,1.00,-.22),
      new THREE.Vector3(0,1.05,-.62),
      new THREE.Vector3(.12,1.35,-.90),
      new THREE.Vector3(.34,1.62,-.78),
      new THREE.Vector3(.40,1.72,-.52)
    ]);
    const tail=new THREE.Mesh(new THREE.TubeGeometry(tailCurve,24,.075,8,false),tailMaterial);
    tail.name='MarrlowCatTail'; tail.castShadow=true; root.add(tail);
  }
  if(c.collar){
    const collar=new THREE.Mesh(
      new THREE.TorusGeometry(.25,.045,8,24),
      material('#171717')
    );
    collar.name='MarrlowBlackCollar';
    collar.position.set(0,.02,.02);
    collar.rotation.x=Math.PI/2;
    head.add(collar);
  }
  root.userData.rig={torso,arms,legs,head};
  return root;
}
export function animateAvatar(root,time=0,moving=false){
  const rig=root?.userData?.rig; if(!rig)return;
  const swing=moving?Math.sin(time*9)*.62:Math.sin(time*1.8)*.025;
  rig.arms[0].rotation.x=swing; rig.arms[1].rotation.x=-swing;
  rig.legs[0].rotation.x=-swing*.82; rig.legs[1].rotation.x=swing*.82;
  rig.torso.position.y=1.95+(moving?Math.abs(Math.sin(time*9))*.035:0);
}
