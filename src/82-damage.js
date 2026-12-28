/* ================= Damage ================= */
/* A hit has a place, a direction and a strength. Metal between the point struck and the cabin folds up; the bonnet buckles; the cabin itself holds.
   What sits in the folded part breaks: lamps, glass, bumpers, wing, mirrors, and the wheels are pushed out of line. dm is the damage so far in metres of crush: f front, r rear, s right and left side. */
const newDm=()=>({f:0,r:0,s:[0,0],hang:0,hangT:0,sm:0,sent:''});
/* where a point of the car has been moved to: used for wheels, frozen snow and lamps */
function bentAt(m,x,y,z){const a=m.u.uLat.value.image.data,b=m.u.uBx.value,g=(v,n)=>{v=clamp(v,0,n-1);const i=Math.min(n-2,Math.floor(v));return[i,v-i]},[i,fx0]=g((x/b.x*.5+.5)*(LX-1),LX),[j,fy]=g((y-.12)/b.y*(LY-1),LY),[k,fz]=g((z/b.z*.5+.5)*(LZ-1),LZ),o=[0,0,0,0];
 for(let q=0;q<8;q++){const w=(q&1?fx0:1-fx0)*(q&2?fy:1-fy)*(q&4?fz:1-fz),e=(((k+(q>>2))*LY+j+(q>>1&1))*LX+i+(q&1))*4;for(let t=0;t<4;t++)o[t]+=a[e+t]*w}return o}
/* push the cage in: l = where (car space), d = which way, e = how deep in metres */
function bend(m,lx,ly,lz,dx,dz,e,wide){const t=m.u.uLat.value,a=t.image.data,{x:hw,y:h,z:hl}=m.u.uBx.value,ax=Math.abs(dz),C=lerp(.62,1.32,ax),r=(wide?.95:.50)+e*.8,cab=hl*.36;
 for(let k=0;k<LZ;k++)for(let j=0;j<LY;j++)for(let i=0;i<LX;i++){const o=((k*LY+j)*LX+i)*4,X=(i/(LX-1)*2-1)*hw,Y=.12+j/(LY-1)*h,Z=(k/(LZ-1)*2-1)*hl,s=(X-lx)*dx+(Z-lz)*dz,qx=X-lx-s*dx,qz=Z-lz-s*dz,qy=(Y-ly)*.75,g=Math.exp(-(qx*qx+qz*qz+qy*qy)/(r*r));if(g<.03)continue;
  const u=clamp(s/C,0,1),hv=[.85,1,.80,.30][j],f=e*Math.pow(1-u,1.2)*g*hv*(.82+Math.random()*.36),hump=4*u*(1-u)*g;
  a[o]+=dx*f;a[o+2]+=dz*f;
  if(ax>.55){a[o+1]+=e*hump*(j===2?.52:j===1?.16:j===0?-.10:0);a[o]+=Math.sign(X)*(Math.abs(X)>hw*.4?1:.3)*e*hump*.24}else a[o+1]+=e*hump*(j===3?.10:-.04)*Math.random();
  /* limits: ends can fold deep, the cabin only a little, and nothing may turn inside out */
  const end=Math.abs(Z)>cab,mz=end?lerp(.10,.74,(Math.abs(Z)-cab)/(hl-cab)):.07,mx=(end?.34:.29)*(j===3?.4:1);a[o]=clamp(a[o],-mx,mx);a[o+1]=clamp(a[o+1],-.16,.27);a[o+2]=clamp(a[o+2],-mz,mz);a[o+3]=Math.min(1.35,a[o+3]+f*4+e*hump*.9)}
 t.needsUpdate=true;
 const sp=m.sp;for(let i=0;i<4;i++){const d=bentAt(m,(i%2?-1:1)*sp.hw,sp.wr,i<2?sp.Zf:sp.Zr),b=m.bent[i];b[0]=clamp(d[0]*.55,-.07,.07);b[1]=clamp(d[2]*.55,-.09,.09);b[2]=clamp((i%2?1:-1)*d[2]*1.1+d[0]*.7,-.20,.20);b[3]=clamp(d[0]*1.3+(i%2?1:-1)*Math.abs(d[2])*.5,-.24,.24)}
 m.u.uHr.value=1;m.fresh=true;if(m.glow)glowAt(m)}
/* rubbing along a wall or a car takes the paint off without bending anything */
function scuff(m,lx,lz){const t=m.u.uLat.value,a=t.image.data,{x:hw,z:hl}=m.u.uBx.value;let hit1=false;for(let k=0;k<LZ;k++)for(let i=0;i<LX;i+=1){const X=(i/(LX-1)*2-1)*hw,Z=(k/(LZ-1)*2-1)*hl,g=Math.exp(-((X-lx)**2*5+(Z-lz)**2*1.1));if(g<.15)continue;for(let j=0;j<3;j++){const o=((k*LY+j)*LX+i)*4+3;if(a[o]<.34){a[o]=Math.min(.34,a[o]+.018*g);hit1=true}}}if(hit1){t.needsUpdate=true;m.u.uHr.value=1}}
const undent=m=>{m.u.uLat.value.image.data.fill(0);m.u.uLat.value.needsUpdate=true;m.u.uQ.value.fill(0);m.u.uLb.value.set(0,0,0,0);m.u.uJg.value=m.u.uHr.value=0;for(const b of m.bent)b.fill(0);m.dm=newDm();m.fresh=true;if(m.glow)glowAt(m)};

/* ---- parts that come off ---- */
const loose1=[],partOf=(sp,q)=>mould('q'+sp.id+q,()=>{const g=bodyOf(sp,1),P=g.attributes.position,A=g.attributes.aP,I=g.index.array,o=new T.BufferGeometry(),ix=[];const c=new T.Vector3(),b=new T.Box3();for(let i=0;i<I.length;i+=3)if(Math.floor(A.array[I[i]]/16+.01)===q)ix.push(I[i],I[i+1],I[i+2]);
 const map=new Map(),pick={};for(const v of ix)if(!map.has(v))map.set(v,map.size);for(const[k,n]of[['position',3],['normal',3],['color',3],['aP',1]]){const s=g.attributes[k].array,t=new Float32Array(map.size*n);for(const[v,w]of map)for(let e=0;e<n;e++)t[w*n+e]=s[v*n+e];pick[k]=t}
 for(let i=0;i<pick.aP.length;i++)pick.aP[i]-=16*q;for(const k in pick)o.setAttribute(k,new T.Float32BufferAttribute(pick[k],k==='aP'?1:3));o.setIndex(ix.map(v=>map.get(v)));o.computeBoundingBox();b.copy(o.boundingBox);b.getCenter(c);o.userData.c=c;o.userData.s=b.getSize(new T.Vector3());return o});
function drop1(p){p.g.parent?.remove(p.g);p.mesh.material.dispose();p.lat.dispose()}
const sweepLoose=()=>{for(const p of loose1)drop1(p);loose1.length=0};
/* tear part q off car c; it keeps the shape it was bent into and tumbles away */
function tear(c,q,push=0){const m=c.m,Q=m.u.uQ.value;if(Q[q]>1.5)return;Q[q]=2;m.u.uHr.value=1;if(!m.visible||Math.hypot(c.x-cam.position.x,c.z-cam.position.z)>150)return;const geo=partOf(c.sp,q);if(!geo.index.count)return;
 const lat=m.u.uLat.value.clone();lat.image={data:m.u.uLat.value.image.data.slice(),width:LX*LY,height:LZ};lat.needsUpdate=true;const u={...m.u,uLat:{value:lat},uQ:{value:new Float32Array(10)},uJg:{value:0},uHr:{value:1},uBrk:{value:0},uHd:{value:0},uLb:{value:new T.Vector4(1,1,1,1)}},mesh=new T.Mesh(geo,carMat(u)),g=new T.Group(),ce=geo.userData.c;
 mesh.position.copy(ce).multiplyScalar(-1);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;g.add(mesh);S.add(g);const sn=Math.sin(c.yaw),cs=Math.cos(c.yaw);g.position.set(c.x+cs*ce.x+sn*ce.z,c.y+ce.y,c.z-sn*ce.x+cs*ce.z);g.rotation.set(0,c.yaw,0);
 const w=q===4||q===5?1:0;loose1.push({g,mesh,lat,q,t:0,idx:c.idx,vx:c.vx*.82+(Math.random()-.5)*4+push*cs,vy:1.2+Math.random()*2.4+w,vz:c.vz*.82+(Math.random()-.5)*4-push*sn,w:new T.Vector3((Math.random()-.5)*9,(Math.random()-.5)*6,(Math.random()-.5)*(4+w*8)),h:Math.max(.05,Math.min(geo.userData.s.y,geo.userData.s.z)*.42),still:0,rest:new T.Quaternion().setFromEuler(new T.Euler((q===3?0:q===1?1.35:-1.35)+(Math.random()-.5)*.3,Math.random()*6,0,'YXZ'))});if(loose1.length>14)drop1(loose1.shift())}
const dq=new T.Quaternion(),de=new T.Euler();
function looseStep(dt){for(const p of loose1){const o=p.g.position;for(const c of cars){if(c.gone||c.v<4&&c.v>-4)continue;const dx=o.x-c.x,dz=o.z-c.z,f=-dx*Math.sin(c.yaw)-dz*Math.cos(c.yaw),r=dx*Math.cos(c.yaw)-dz*Math.sin(c.yaw);
   if(p.t>.8&&Math.abs(r)<1.1&&f>-1&&f<c.hz+.35&&Math.abs(o.y-c.y)<.8){p.still=0;p.t=.3;p.vx=c.vx*(.55+Math.random()*.3)+(Math.random()-.5)*4;p.vz=c.vz*(.55+Math.random()*.3)+(Math.random()-.5)*4;p.vy=1.5+Math.random()*2.5;p.w.set((Math.random()-.5)*12,(Math.random()-.5)*9,(Math.random()-.5)*9);if(c===me){bump();shake=Math.max(shake,.06)}}} /* run over, it is thrown along */
  p.t+=dt;if(p.still>1)continue;p.vy-=14*dt;o.x+=p.vx*dt;o.y+=p.vy*dt;o.z+=p.vz*dt;const q=locate(o.x,o.z,p.idx,6);p.idx=q.i;const y=ground(o.x,o.z,q)+p.h;
  de.set(p.w.x*dt,p.w.y*dt,p.w.z*dt);p.g.quaternion.multiply(dq.setFromEuler(de));
  if(o.y<y){o.y=y;const v=Math.hypot(p.vx,p.vz);if(p.vy<-1.6){p.vy*=-.24;p.vx*=.78;p.vz*=.78;p.w.multiplyScalar(.6);for(let i=0;i<4;i++)puff(o.x,o.y,o.z,p.vx*.3+(Math.random()-.5)*2,.8+Math.random(),p.vz*.3+(Math.random()-.5)*2,.08+Math.random()*.10)}else{p.vy=0;const k=Math.exp(-dt*(Math.abs(q.l)>RW?4.5:1.15));p.vx*=k;p.vz*=k;p.w.multiplyScalar(Math.exp(-dt*5));p.g.quaternion.slerp(p.rest,Math.min(1,dt*5));if(v>5&&Math.random()<dt*26)Math.abs(q.l)>RW?puff(o.x,o.y,o.z,p.vx*.3,.8,p.vz*.3,.12):spark(o.x,o.y,o.z,p.vx*.8,p.vz*.8,1);if(v<.25)p.still+=dt*3}}}}
const crumbs=(c,x,y,z,n)=>{for(let q=0;q<n;q++){const i=bitI=(bitI+1)%BN;bitN[i]=5+Math.random()*3;bitP.set([x+(Math.random()-.5)*.5,y+(Math.random()-.5)*.3,z+(Math.random()-.5)*.5,c.vx*.75+(Math.random()-.5)*5,.6+Math.random()*2.4,c.vz*.75+(Math.random()-.5)*5,Math.random()*6,(Math.random()-.5)*20,.018+Math.random()*.035,c.gy],i*10);bits.setColorAt(i,tc.set('#cfe0ea'))}if(n)bits.instanceColor.needsUpdate=true};
/* one blow: l where, d which way (into the car), e how deep */
function ruin(c,lx,ly,lz,dx,dz,e,quiet){const m=c.m,D=m.dm||(m.dm=newDm()),Q=m.u.uQ.value,sp=c.sp,B=m.u.uLb.value,seen=!quiet&&m.visible,wide=Math.abs(lx)<.42&&Math.abs(dz)>.7,at1=(x,y,z)=>[c.x+Math.cos(c.yaw)*x+Math.sin(c.yaw)*z,c.y+y,c.z-Math.sin(c.yaw)*x+Math.cos(c.yaw)*z];
 bend(m,lx,ly,lz,dx,dz,Math.abs(dz)>.55?e:e*1.8,wide);/* doors are thin: they give way sooner than the nose */const side=lx>.25?1:lx<-.25?-1:Math.random()<.5?1:-1,glass=(q,v,x,y,z,n)=>{if(!sp.A||Q[q]>=v)return;const was=Q[q];Q[q]=v;if(seen&&v>=.95&&was<.95){crumbs(c,...at1(x,y,z),n);if(c===me)setTimeout(()=>burst('highpass',5200,7600,.3,.32),20)}};
 const hang=(q,s)=>{if(Q[q]===0){Q[q]=s*(.45+Math.random()*.5);D.hang|=1<<q;D.hangT=90+Math.random()*260}},off=q=>{if(Q[q]<1.5){D.hang&=~(1<<q);tear(c,q,side*1.5)}},lamp=(k,x,z,y)=>{if(B.getComponent(k)<.5&&bentAt(m,x,y,z)[3]>.42){B.setComponent(k,1);if(seen)crumbs(c,...at1(x,y,z),6)}};
 const ty=sp.Y(.82);if(Math.abs(dz)>.55){if(dz>0){D.f+=e;if(D.f>.30||Q[1]!==0&&e>.09)off(1);else if(D.f>.115)hang(1,side);glass(6,D.f>.62?.9:D.f>.24?.3+D.f*.7:0,0,1.1,-.5,0)}
  else{D.r+=e;if(D.r>.30||Q[2]!==0&&e>.09)off(2);else if(D.r>.115)hang(2,side);if(D.r>.24)glass(7,1,0,1.1,sp.Zt*.6,16);if(sp.wing!=='none'){if(D.r>.46)off(3);else if(D.r>.27)hang(3,side)}}}
 else{const i=lx>0?0:1;D.s[i]+=e;if(e>.035&&Math.abs(lz)<1.3)off(4+i);if(D.s[i]>.10&&Math.abs(lz)<1.5)glass(8+i,1,lx*.9,1.1,lz*.5,18);if(lz<-1.1&&D.s[i]>.13)hang(1,i?-1:1);if(lz>1.1&&D.s[i]>.13)hang(2,i?-1:1);if(D.s[i]>.42)glass(6,.55,0,0,0,0)}
 lamp(0,-.56,-sp.Zn+.05,ty);lamp(1,.56,-sp.Zn+.05,ty);lamp(2,-.56,sp.Zt-.05,ty);lamp(3,.56,sp.Zt-.05,ty)}
/* while driving: loose bumpers drag and finally let go, a burst radiator steams */
function wear(c,dt,near){const m=c.m,D=m.dm;if(!D||!dt)return;const v=Math.abs(c.v);if(D.hang){m.u.uJg.value=v>1?Math.sin(clock*31+c.id)*Math.min(1,v/16)*(.6+.4*Math.sin(clock*13.7)):0;D.hangT-=v*dt;const sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),Q=m.u.uQ.value;
   for(const q of[1,2])if(D.hang&(1<<q)&&near&&v>7&&!c.air&&Math.random()<dt*(7+v*.5)){const x=-Math.sign(Q[q])*-.72,z=q===1?-c.sp.Zn-.1:c.sp.Zt+.1;spark(c.x+cs*x+sn*z,c.y+.08,c.z-sn*x+cs*z,c.vx*.75,c.vz*.75,1);if(c===me&&Math.random()<.35)scrape(4)}
   if(D.hangT<0){for(const q of[1,2,3])if(D.hang&(1<<q)){D.hang&=~(1<<q);tear(c,q);if(c===me)bump();break}D.hangT=120}}
 if(near&&D.f>.33&&mode!=='count'){D.sm-=dt;if(D.sm<0){const hot=D.f>.66;D.sm=hot?.045:.085;const f=c.sp.Zn-.45;puff(c.x-Math.sin(c.yaw)*f+(Math.random()-.5)*.7,c.y+.86,c.z-Math.cos(c.yaw)*f+(Math.random()-.5)*.7,c.vx*.62+(Math.random()-.5)*.8,.9+Math.random()*.9,c.vz*.62+(Math.random()-.5)*.8,.05+Math.random()*.06+(hot?.03:0),{d:.9+Math.random()*.7,g:-.7,gr:8,k:hot?.62:.08})}}}
/* what the damage does to the driving; can be switched off in the settings */
function hurt(c){const D=c.m.dm;if(!SET.dmg||!D)return null;const b=c.m.bent,all1=D.f+D.r*.5+(D.s[0]+D.s[1])*.6;return{pow:1-.26*clamp((D.f-.28)/.7,0,1),top:1-.10*clamp((all1-.35)/1.2,0,1),pull:clamp((b[0][2]+b[1][2])*.55,-.075,.075),grip:1-.10*clamp((Math.abs(b[0][3])+Math.abs(b[1][3])+Math.abs(b[2][3])+Math.abs(b[3][3]))/.6,0,1)}}
/* online: a car's own driver knows best how damaged it is, the others follow */
const dmgOut=m=>{const D=m.dm||newDm(),Q=m.u.uQ.value;let g=0;for(let i=1;i<10;i++)if(Q[i]>1.5||i>6&&Q[i]>=.95)g|=1<<i;return[D.f,D.r,D.s[0],D.s[1]].map(v=>Math.round(Math.min(9,v)*50)).concat(g)};
function dmgIn(c,a){if(!Array.isArray(a)||a.length!==5||!a.every(isNum))return;const m=c.m,D=m.dm||(m.dm=newDm()),z=c.hz,go=(v,h,...at2)=>{const e=Math.min(.5,clamp(v,0,450)/50-h);if(e>.045)ruin(c,...at2,e)};go(a[0],D.f,(Math.random()-.5)*.8,.5,-z,0,1);go(a[1],D.r,(Math.random()-.5)*.8,.5,z,0,-1);go(a[2],D.s[0],c.sp.wid/2,.5,0,-1,0);go(a[3],D.s[1],-c.sp.wid/2,.5,0,1,0);
 for(let i=1;i<10;i++)if(a[4]&(1<<i)){if(i<6)tear(c,i);else{m.u.uQ.value[i]=1;m.u.uHr.value=1}}}
