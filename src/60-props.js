/* ================= Roadside: gers, ovoo, poles, corner signs, wires, spectators, start arch ================= */
const propM=()=>once('prop',()=>fx(new T.MeshLambertMaterial({vertexColors:true}),'thing'));
VERT.flag='vec3 transformed=position;{float a=uv.x;vec3 o=instanceMatrix[3].xyz;transformed.z+=sin(uT*5.5-position.x*4.+position.y*1.7+o.x)*.16*a*(1.+uWind.z*.03);transformed.y-=a*a*.12;}';
const bannerText=k=>k==='mn'?'ГАРАА  /  БАРИА':'START  /  FINISH';
/* ger: felt wall with an ornament band, painted door, crown ring and chimney */
const GERW=cvs(1024,256,(c,w,h)=>{c.fillStyle='#e9e4da';c.fillRect(0,0,w,h);const r=rng(6);for(let i=0;i<900;i++){c.fillStyle=`rgba(${120+r()*60|0},${104+r()*50|0},${86+r()*40|0},${r()*.10})`;c.fillRect(r()*w,r()*h,2+r()*40,1+r()*6)}
 for(let i=0;i<8;i++){c.fillStyle='rgba(90,76,62,.35)';c.fillRect(i*128,0,2,h)}for(const y of[96,176]){c.fillStyle='#8d7458';c.fillRect(0,y,w,5);c.fillStyle='rgba(60,46,34,.4)';c.fillRect(0,y+5,w,2)}
 c.fillStyle='#1f4f9a';c.fillRect(0,14,w,54);c.fillStyle='#d9a441';c.fillRect(0,10,w,5);c.fillRect(0,67,w,5);c.strokeStyle='#f0d9a0';c.lineWidth=5;c.lineJoin='miter';
 for(let i=0;i<16;i++){const x=i*64+6;c.beginPath();for(const[a,b]of[[0,60],[0,24],[44,24],[44,50],[18,50],[18,36],[30,36]])c.lineTo(x+a,b);c.stroke()}
 const g=c.createLinearGradient(0,190,0,h);g.addColorStop(0,'rgba(236,241,248,0)');g.addColorStop(1,'rgba(236,241,248,1)');c.fillStyle=g;c.fillRect(0,190,w,66)});GERW.keep=1;
const GERG=[new T.CylinderGeometry(2.72,2.78,1.55,28,1,true).translate(0,.72,0),(()=>{const m=new Mesher();m.geo(new T.CylinderGeometry(.62,3.02,1.12,28,1,true).translate(0,2.03,0),'#e6e3dc');m.geo(new T.CylinderGeometry(3.02,2.74,.10,28,1,true).translate(0,1.43,0),'#cfc7b8');
 for(let i=0;i<8;i++){const g=new T.BoxGeometry(.05,.03,2.7);g.translate(0,0,1.75);g.rotateX(.436);g.translate(0,2.68,0);g.rotateY(i/8*Math.PI*2+.2);m.geo(g,'#9a8263')}
 m.geo(new T.TorusGeometry(.6,.07,6,20).rotateX(Math.PI/2).translate(0,2.6,0),'#c4552b');m.geo(new T.CylinderGeometry(.56,.6,.06,20).translate(0,2.6,0),'#3a3029');m.geo(new T.CylinderGeometry(.075,.075,1.5,10).translate(.22,3.1,.1),'#54585d');m.geo(new T.CylinderGeometry(.12,.09,.12,10).translate(.22,3.9,.1),'#3b3e42');
 m.box(0,.72,2.74,1.22,1.5,.16,'#9b3a1c');m.box(0,.7,2.83,.96,1.3,.05,'#d2672a');for(const y of[.42,.98]){m.box(0,y,2.87,.7,.4,.03,'#1f5fae');m.box(0,y,2.89,.3,.18,.02,'#e8b64a')}m.box(.36,.72,2.9,.05,.16,.05,'#e8d9a8');
 m.geo(new T.CylinderGeometry(3.3,3.7,.16,28,1,false).translate(0,.02,0),'#e8edf4');return m.build()})()];
const POLEG=(()=>{const m=new Mesher();for(const[y,h,k]of[[.34,1.0,'#e8641a'],[.95,.22,'#101419'],[1.17,.22,'#f5f7f9'],[1.39,.22,'#e8641a']])m.box(0,y,0,.055,h,.055,k);return m.build()})();
const SIGNT=cvs(256,128,c=>{c.fillStyle='#d5232a';c.fillRect(0,0,256,128);c.strokeStyle='#fff';c.lineWidth=20;c.lineJoin='miter';for(let i=0;i<3;i++){c.beginPath();c.moveTo(34+i*74,22);c.lineTo(76+i*74,64);c.lineTo(34+i*74,106);c.stroke()}c.lineWidth=8;c.strokeRect(4,4,248,120)});SIGNT.keep=1;
const SIGNG=[new T.PlaneGeometry(2.3,1.15).translate(0,1.5,0),(()=>{const m=new Mesher();for(const x of[-.85,.85])m.box(x,.8,-.05,.07,1.9,.07,'#6d5338');return m.build()})()];
const MANG=(()=>{const m=new Mesher();for(const s of[1,-1])m.box(s*.10,.4,0,.15,.82,.18,'#20252d');m.fr(.78,1.38,[.2,-.13,.13],[.25,-.14,.14],'#ffffff');m.fr(1.38,1.46,[.25,-.14,.14],[.1,-.08,.08],'#ffffff');
 for(const s of[1,-1]){const g=new T.BoxGeometry(.12,.58,.14);g.translate(0,.25,0);g.rotateZ(s>0?-.5:2.75);g.translate(s*.27,1.3,0);m.geo(g,'#ffffff')}m.geo(new T.IcosahedronGeometry(.125,1).translate(0,1.6,0),'#c98f6c');m.geo(new T.IcosahedronGeometry(.14,1).scale(1,.75,1).translate(0,1.69,0),'#2b2f38');return m.build()})();
const WIREP=(()=>{const m=new Mesher();m.geo(new T.CylinderGeometry(.09,.14,8.4,7).translate(0,3.7,0),'#54432f');m.box(0,7.3,0,1.9,.12,.12,'#4a3a29');for(const x of[-.85,.85,-.35,.35])m.box(x,7.45,0,.07,.2,.07,'#d8dde2');return m.build()})();
const FLAGG=new T.PlaneGeometry(.75,3.1,6,8).translate(.42,2.55,0),FLAGP=new T.CylinderGeometry(.022,.03,4.2,6).translate(0,2.05,0);
const jacket=['#d5232a','#1f62c4','#f3b51c','#1b7a55','#f2f4f6','#7a3fb5','#ea6410','#2b2f38'];
function inst(geo,mat,list,tint){const m=new T.InstancedMesh(geo,mat,list.length);list.forEach(([x,y,z,yaw,s=1,sx1=1],i)=>{M4.compose(V.set(x,y,z),QQ.setFromEuler(EU.set(0,yaw,0)),W.set(s*sx1,s,s));m.setMatrixAt(i,M4);if(tint)m.setColorAt(i,tc.set(tint[i%tint.length]))});m.castShadow=m.receiveShadow=true;WG.add(m);casters.push(m);return m}
let glowT=null;const halo=()=>glowT||(glowT=cvs(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.14,'rgba(255,255,255,.55)');g.addColorStop(.4,'rgba(255,255,255,.13)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}),glowT.keep=1,glowT);
const glowSprite=(k,s,o=1)=>{const m=fx(new T.SpriteMaterial({map:halo(),color:k,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:o}),'plain',{key:'g'});const g=new T.Sprite(m);g.scale.setScalar(s);g.renderOrder=6;return g};
const glows=[];/* what only shines after dark */
const nightly=()=>{for(const g of glows)g.visible=!!LT.night;gate.traverse(o=>{if(o.userData.banner)o.material.color.set(LT.night?'#c8ccd4':'#e4e7ec')})};
function genCamps(spot,surfY){camps=[];glows.length=0;const P=LAND.props||{},gers=[],posts=[],ov=[];
 const clear=(p,r)=>{for(let a=0;a<6.3;a+=.8){const x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r,k=Math.round((z+HALF)/CELL)*G+Math.round((x+HALF)/CELL);if(!(D[k]>RW+9.5)||Math.abs(terr(x,z)-terr(p.x,p.z))>r*.24||lakeAt(x,z)>.1)return false}return true};
 let want=P.ger||0;for(let q=0;q<700&&want;q++){const i=rnd()*N|0,l=(rnd()<.5?-1:1)*(RW+18+rnd()*18),p=spot(i,l);if(!p||p.sl>.22||p.lake>.05||i<20||!clear(p,8)||camps.some(c=>Math.hypot(c.x-p.x,c.z-p.z)<200))continue;want--;camps.push({x:p.x,z:p.z,r:15});
  const n=2+(rnd()*2|0),to=Math.atan2(PX[i]-p.x,PZ[i]-p.z);for(let g=0;g<n;g++){const a=to+Math.PI/2+(g-(n-1)/2)*0,o=(g-(n-1)/2)*7.6,x=p.x+Math.sin(a)*o+Math.sin(to)*(g%2)*2.4,z=p.z+Math.cos(a)*o+Math.cos(to)*(g%2)*2.4,y=terr(x,z)-.12;gers.push([x,y,z,to+(rnd()-.5)*.5,1]);smokes.push([x+.2,y+4.1,z+.1]);shades.push([x,z,3,3.1,.8]);
    {const s=glowSprite('#ffb45e',5,.5);s.position.set(x+Math.sin(to)*3.4,y+1.3,z+Math.cos(to)*3.4);WG.add(s);const t=glowSprite('#ff9c48',3.2,.4);t.position.set(x,y+2.9,z);WG.add(t);glows.push(s,t)}}
  for(let k=-7;k<=7;k++){const a=to+Math.PI,x=p.x+Math.sin(a)*8+Math.sin(a+Math.PI/2)*k*1.7,z=p.z+Math.cos(a)*8+Math.cos(a+Math.PI/2)*k*1.7;posts.push([x,terr(x,z)-.2,z,a,1])}}
 want=P.ovoo||0;const hi=[...PY.keys()].sort((a,b)=>PY[b]-PY[a]);for(let q=0;q<N&&want;q+=9){const i=LAND.lake?rnd()*N|0:hi[q],l=(rnd()<.5?-1:1)*(RW+10.5),p=spot(i,l);if(!p||p.sl>.6||p.lake>.1||p.d<RW+9||camps.some(c=>Math.hypot(c.x-p.x,c.z-p.z)<90))continue;want--;camps.push({x:p.x,z:p.z,r:7});ov.push([p.x,surfY(p.x,p.z,i,l)-.1,p.z])}
 if(gers.length){inst(GERG[0],once('ger',()=>fx(new T.MeshLambertMaterial({map:GERW}),'thing')),gers);inst(GERG[1],propM(),gers);const m=new Mesher();m.box(0,.6,0,.1,1.3,.1,'#5d4934');m.box(.85,.95,0,1.75,.09,.05,'#6b553d');m.box(.85,.5,0,1.75,.09,.05,'#6b553d');inst(m.build(),propM(),posts)}
 for(const[x,y,z]of ov){const st=[],r=rng(x*7|0);for(let i=0;i<70;i++){const h=Math.pow(r(),1.5)*1.9,a=r()*6.3,q=(2.3-h*1.05)*Math.sqrt(r());st.push([x+Math.cos(a)*q,y+h,z+Math.sin(a)*q,r()*6,.26+r()*.3])}inst(ROCKG,once('cairn',()=>fx(new T.MeshLambertMaterial({color:'#cfd3da'}),'rock')),st);
  const m=new Mesher();for(let i=0;i<7;i++){const g=new T.CylinderGeometry(.03,.05,3.2,5);g.translate(0,1.6,0);g.rotateX((r()-.5)*.7);g.rotateZ((r()-.5)*.7);m.geo(g.translate(0,1.3,0),'#5a452f')}const pm=new T.Mesh(m.build(),propM());pm.position.set(x,y,z);pm.castShadow=true;WG.add(pm);
  const fl=[],kh=['#2a6fd6','#2a6fd6','#1f5fc4','#3b86e6','#e9b93a','#2a6fd6','#f2f4f6','#2f9a5b'];for(let i=0;i<16;i++)fl.push([x+(r()-.5)*1.3,y+1.2+r()*.9,z+(r()-.5)*1.3,r()*6,.34+r()*.2,1.6]);inst(FLAGG,once('flag',()=>fx(new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide}),'thing',{vert:'flag',key:'f'})),fl,kh)}}
/* poles and signs ride on the finished snow surface */
function genRoadside(){const P=[],SR=[],SL=[],put=(a,s,l,yaw,k=1)=>{const x=at(PX,s)-at(TZ,s)*l,z=at(PZ,s)+at(TX,s)*l;a.push([x,surf(x,z,l,at(PY,s),at(BK,s))-.12,z,yaw,k])};
 for(let s=16;s<L-8;s+=22)for(const d of[1,-1]){const q=s+(d>0?0:4);if(!railAt(Math.round(q/DS),d)&&!railAt(Math.round(q/DS)+2,d)&&!railAt(Math.round(q/DS)-2,d))put(P,q,d*(RW+.85),yawAt(s))}
 for(let k=0;k<P.length;k+=26){const m=inst(POLEG,propM(),P.slice(k,k+26));for(let i=0;i<m.count;i++){const o=new T.Matrix4();m.getMatrixAt(i,o);knocks.push({m,i,o,x:P[k+i][0],y:P[k+i][1],z:P[k+i][2],down:false})}}
 /* arrow boards on the outside of every real corner */
 for(let s=20;s<L-20;){const c=at(KA,s);if(Math.abs(c)>.0145){const d=Math.sign(c);let e=s;while(e<L&&at(KA,e)*d>.010)e+=2;const n=clamp(Math.round((e-s)/17),1,5);for(let i=0;i<=n;i++){const q=s+(e-s)*(i+.3)/(n+.6);put(d>0?SR:SL,q,-d*(RW+2.7),yawAt(q)+d*-.55,.92)}s=e+16}else s+=3}
 for(const[a,f]of[[SR,1],[SL,-1]])if(a.length){inst(SIGNG[0],once('sign',()=>fx(new T.MeshLambertMaterial({map:SIGNT,side:T.DoubleSide}),'thing')),a.map(v=>[v[0],v[1],v[2],v[3],v[4],f]));inst(SIGNG[1],propM(),a)}
 /* a stretch of old power line */
 if(LAND.props&&!LAND.lake){const p=[],w=[],i0=L*.30,i1=i0+Math.min(900,L*.4),sd=TR.id.length%2?1:-1;let last=null;for(let s=i0;s<i1;s+=40){const l=sd*(RW+12.5),x=at(PX,s)-at(TZ,s)*l,z=at(PZ,s)+at(TX,s)*l;if(D[Math.round((z+HALF)/CELL)*G+Math.round((x+HALF)/CELL)]<RW+10){last=null;continue}const y=terr(x,z)-.4,yaw=yawAt(s);p.push([x,y,z,yaw]);
   const q=[-.85,.85].map(o=>[x+Math.cos(yaw)*o,y+7.55,z-Math.sin(yaw)*o]);if(last)for(let k=0;k<2;k++)for(let j=0;j<10;j++)for(const t of[j/10,(j+1)/10])w.push(lerp(last[k][0],q[k][0],t),lerp(last[k][1],q[k][1],t)-Math.sin(t*Math.PI)*1.05,lerp(last[k][2],q[k][2],t));last=q}
  if(p.length){inst(WIREP,propM(),p);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(w,3));WG.add(new T.LineSegments(g,once('cable',()=>fx(new T.LineBasicMaterial({color:'#1d2026'}),'plain'))))}}
 /* people behind the tape at the start, and feather flags */
 {const m=[],f=[],r=rng(4);for(let i=0;i<34;i++){const s=-34+r()*76,d=i%2?1:-1,l=d*(RW+8+r()*2.2);put(m,s,l,yawAt(s)+d*Math.PI/2+(r()-.5)*.6,.92+r()*.16)}for(let i=0;i<8;i++)for(const d of[1,-1])put(f,-26+i*8,d*(RW+3.4),yawAt(0)+(d>0?0:Math.PI),1);
  inst(MANG,once('man',()=>fx(new T.MeshLambertMaterial({vertexColors:true}),'thing',{key:'m',vedit:v=>v.replace('#include <color_vertex>','vColor=color.r>.99?instanceColor:color;')})),m,jacket);
  inst(FLAGG,once('flag',()=>fx(new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide}),'thing',{vert:'flag',key:'f'})),f,['#ea6410','#1f4f9a','#f2f4f6']);inst(FLAGP,once('pole',()=>fx(new T.MeshLambertMaterial({color:'#2b3038'}),'thing')),f)}}
/* ---- crash barriers: a steel W-beam on posts against the snowbank, red and white plastic blocks on lake ice ---- */
const RPOST=(()=>{const m=new Mesher();m.box(.075,.20,0,.09,1.06,.13,'#7f878e');m.box(.02,.60,0,.05,.22,.10,'#8d959c');return m.build()})(),RREF=(()=>{const m=new Mesher();m.box(-.085,.60,0,.012,.06,.10,'#e8252b');m.box(.07,.755,0,.10,.05,.14,'#f4f7fb');return m.build()})(),
 BLOCK=(()=>{const m=new Mesher();m.fr(0,.16,[.29,-.93,.93],[.29,-.93,.93],'#ffffff');m.fr(.16,.40,[.29,-.93,.93],[.15,-.93,.93],'#ffffff');m.fr(.40,.84,[.15,-.93,.93],[.11,-.93,.93],'#ffffff');m.box(0,.20,-.94,.30,.36,.02,'#20262e');return m.build()})(),
 BEAM=[[.012,.445],[-.004,.455],[-.076,.497],[-.082,.535],[-.012,.580],[-.012,.606],[-.082,.651],[-.076,.689],[-.004,.731],[.012,.742]];
function genRails(){for(const[d,i0,c,ice]of runs){const pos=(j,l)=>{const s=(i0+j)*DS;return[at(PX,s)-at(TZ,s)*l,at(PZ,s)+at(TX,s)*l]},gy=j=>at(PY,(i0+j)*DS)+.02,yw=j=>yawAt((i0+j)*DS);
  if(ice){const a=[];for(let j=0;j<c;j++){const l=d*(RAIL+.29),[x,z]=pos(j,l);a.push([x,surf(x,z,l,gy(j)-.02,at(BK,(i0+j)*DS))-.03,z,yw(j)])}inst(BLOCK,propM(),a,['#d8262c','#f3f5f7']);continue}
  /* both ends bend back from the road and sink into the snow */
  const m=new Mesher(),end=j=>sm(-.2,3.2,Math.min(j,c-1-j)),P=(j,[o,y])=>{const e=end(j),l=d*(RAIL+o+(1-e)*(1-e)*.9),[x,z]=pos(j,l);return[x,gy(j)+y-(1-e)*.62,z]},n=c-1,k0=['#a4acb3','#b1b9bf','#9aa2a9'];
  for(let j=0;j<n;j++){for(let q=0;q<BEAM.length-1;q++){const a=P(j,BEAM[q]),b=P(j+1,BEAM[q]),e=P(j+1,BEAM[q+1]),f=P(j,BEAM[q+1]),t=k0[(j>>1)%3];d>0?m.quad(a,f,e,b,t):m.quad(a,b,e,f,t)}
   /* snow lying along the top */
   const h=i=>.030+.045*Math.abs(noise((i0+i)*.9+d*31,4.2)),T0=[[-.075,.690],[-.055,0],[.0,0],[.03,.742]],S=(i,q)=>q===1?P(i,[-.052,.728+h(i)*.7]):q===2?P(i,[.004,.746+h(i)]):P(i,T0[q]);
   for(let q=0;q<3;q++){const a=S(j,q),b=S(j+1,q),e=S(j+1,q+1),f=S(j,q+1);d>0?m.quad(a,f,e,b,'#eef2f8'):m.quad(a,b,e,f,'#eef2f8')}}
  const g=new T.Mesh(m.build(40),once('beam',()=>fx(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'thing',{key:'bm'})));g.castShadow=g.receiveShadow=true;WG.add(g);casters.push(g);
  const po=[],re=[];for(let j=2;j<c-2;j++){const l=d*RAIL,[x,z]=pos(j,l),y=gy(j),a=yw(j)+(d>0?Math.PI:0);po.push([x,y,z,a]);if(j%2===0)re.push([x,y,z,a])}if(po.length)inst(RPOST,propM(),po);if(re.length)inst(RREF,propM(),re)}}
/* ---- inflatable start arch ---- */
const gate=new T.Group();S.add(gate);let gateFor='';
function genGate(){const key=RW+SET.lang;gate.position.set(PX[0],PY[0],PZ[0]);gate.rotation.y=yawAt(0);if(gateFor===key)return;gateFor=key;gate.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});gate.clear();
 const w=RW+2.3,path=new T.CatmullRomCurve3([[-w,-.3],[-w,2.2],[-w+.15,4.2],[-w+1.5,5.9],[-w*.45,6.65],[0,6.8],[w*.45,6.65],[w-1.5,5.9],[w-.15,4.2],[w,2.2],[w,-.3]].map(([x,y])=>new T.Vector3(x,y,0)));
 const tx=cvs(1024,64,(c,W0,H0)=>{c.fillStyle='#ea6410';c.fillRect(0,0,W0,H0);for(let i=0;i<4;i++)for(const x of[i*26+118,W0-118-(i+1)*26])for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?'#f5f7f9':'#12202f';c.fillRect(x,j*16,26,16)}for(let i=0;i<34;i++){c.fillStyle='rgba(60,20,0,.18)';c.fillRect(i*31,0,2,H0)}});
 const tube=new T.Mesh(new T.TubeGeometry(path,72,.66,16),fx(new T.MeshLambertMaterial({map:tx}),'thing'));tube.castShadow=tube.receiveShadow=true;gate.add(tube);
 const chk=(c,x,y,n,k,s)=>{for(let i=0;i<n;i++)for(let j=0;j<k;j++){c.fillStyle=(i+j)%2?'#fff':'#10202f';c.fillRect(x+i*s,y+j*s,s,s)}};
 const t=cvs(1024,128,(c,W0,H0)=>{c.fillStyle='#10202f';c.fillRect(0,0,W0,H0);chk(c,0,0,5,4,32);chk(c,W0-160,0,5,4,32);c.fillStyle='#fff';c.font='800 80px Inter,Helvetica,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(bannerText(SET.lang),W0/2,68,650)});
 for(const a of[0,Math.PI]){const p=new T.Mesh(new T.PlaneGeometry(w*1.45,w*1.45/8),fx(new T.MeshBasicMaterial({map:t,color:'#e4e7ec'}),'plain'));p.userData.banner=1;p.position.set(0,5.55,a?-.05:.05);p.rotation.y=a;gate.add(p)}
 const l=new T.Mesh(new T.PlaneGeometry(RW*2,1.7).rotateX(-Math.PI/2),fx(new T.MeshLambertMaterial({map:cvs(512,64,c=>chk(c,0,0,32,4,16)),polygonOffset:true,polygonOffsetFactor:-2}),'thing'));l.position.y=.05;l.receiveShadow=true;gate.add(l);nightly()}
