/* ================= Classes, race state, input ================= */
/* metres and seconds: top speeds, the sideways grip and braking that the ideal line counts on, pull of the engine, the turbo and the brakes, gravity */
const VMAX=50,VTURBO=58,LATG=18,STOP=9.5,PULL=9.4,BLOW=5.5,BRAKE=16,FALL=24;
/* p rival pace (share of the ideal line), up/down rubber band when behind/ahead, n rivals, grip, tb how often rivals use turbo, err how often they slip up */
const CLASS={easy:{mn:'Хялбар',en:'Easy',dmn:'4 удаан өрсөлдөгч, наалдац сайтай цас',den:'4 slow rivals, grippy snow',n:4,p:[.56,.72],up:.03,down:.24,grip:1.12,tb:0,err:.30},
 medium:{mn:'Дунд',en:'Medium',dmn:'5 өрсөлдөгч, энгийн цас',den:'5 rivals, ordinary snow',n:5,p:[.67,.82],up:.05,down:.16,grip:1,tb:.15,err:.16},
 hard:{mn:'Хэцүү',en:'Hard',dmn:'6 хурдан өрсөлдөгч, турбо хэрэглэнэ',den:'6 fast rivals who use turbo',n:6,p:[.79,.925],up:.07,down:.09,grip:.96,tb:.55,err:.06},
 extreme:{mn:'Экстрим',en:'Extreme',dmn:'7 аварга жолооч, халтиргаа, өршөөл үгүй',den:'7 champions, sheer ice, no mercy',n:7,p:[.87,.98],up:.10,down:.03,grip:.84,tb:1,err:0}};
let CLS=CLASS[SET.cls]||CLASS.medium,LAPS=2;const GRIP=()=>(LAND.grip||1)*CLS.grip;
const NAMES=['Бат','Сараа','Тэмүүлэн','Номин','Ганбаа','Оюу','Эрдэнэ','Болд'],NUMS=[17,8,31,72,4,63,29,11];
/* computer cars never share a number with a person */
const botNums=people=>{const u=new Set(people.map(Number));return[...NUMS,56,21,38,45,90,12,77,60].filter(n=>!u.has(n))};
let mode='menu',overT=0,clock=0,cd=0,lapT=0,bestLap=0,top=0,shake=0,menuT=0,wrong=0,auto=false,paused=false,netRace=false,hitT=0,combo=0;
const key={l:0,r:0,u:0,d:0,h:0,t:0,b:0},pad={st:0,on:0,gas:0,brk:0,hb:0,tb:0,back:0,set:0},I={st:0,gas:0,brk:0,hb:0,tb:0,back:0,ana:0};
function readInput(v){const d=key.r-key.l;I.ana=!d&&pad.on;I.st=d||clamp(pad.st,-1,1);I.hb=key.h||pad.hb;I.back=key.b||pad.back;I.tb=key.t||pad.tb;
 if(SET.gas==='lever'){pad.set=clamp(pad.set+(key.u-key.d)*.55/60,0,1);const s=pad.set*VMAX;I.gas=clamp((s-v)*.45,0,1);I.brk=Math.max(pad.brk,v>s+2?clamp((v-s-2)*.12,0,1):0);if(I.brk)I.gas=0}
 else{I.brk=Math.max(key.d,pad.brk);I.gas=SET.gas==='auto'?(I.brk?0:1):Math.max(key.u,pad.gas)}
 if(I.tb&&!I.brk)I.gas=1}

/* ================= Cars ================= */
let cars=[],me=null;const pool=[];
const camP=new T.Vector3(),camL=new T.Vector3();let camA=0,backA=0,garK=0,garA=0,garD=0,freeze=0;
/* list: {kind:'me'|'bot'|'net',ci,num,name,...}; meshes are reused between races */
function setCars(list){while(pool.length<list.length){const m=makeCar(0,56);S.add(m);pool.push(m)}pool.forEach((m,i)=>m.visible=i<list.length);
 cars=list.map((c,i)=>{const m=pool[i];const sp=c.sp||(c.sp=MODELS[0]);paintCar(m,c.ci,c.num,sp);order1(sp,1);if(c.kind==='me')order1(sp,0);return Object.assign(c,{m,id:i,k:PAINT[c.ci][0],hz:sp.len/2,w:1/sp.h.m})});me=cars.find(c=>c.kind==='me')}
const gridS=i=>-9-i*6.2,gridL=i=>i%2?RW*.42:-RW*.42;
function toGrid(){for(const c of cars){const s=gridS(c.slot),l=gridL(c.slot);Object.assign(c,{s,l,lane:l,v:0,vx:0,vz:0,yr:0,slip:0,steer:0,spin:0,rspin:0,roll:0,pit:0,pv:0,acc:0,idx:((Math.round(s/DS)%N)+N)%N,air:false,vy:0,nos:c.kind==='me'?.5:rnd()*.6,boost:0,bT:0,brk:0,fin:0,laps:1,tilt:0,lean:0,snow:c.kind==='me'?.06:.10+c.id*.05,shown:-1,rut:[null,null],rd:0,cd:0,hb:0,eT:0,rv:0,daze:0,free:false,lo:0,yo:0,gv:0,gp:0,hy:0,hw:0,lt:0});undent(c.m);
  c.x=at(PX,s)-at(TZ,s)*l;c.z=at(PZ,s)+at(TX,s)*l;c.yaw=yawAt(s);c.y=c.gy=at(PY,s)+.02;c.m.wy.fill(c.sp.wr)}
 clearRuts();healBanks();sweepLoose();bitN.fill(0);pp.forEach(p=>p.t=99);knocks.forEach(k=>{if(k.down){k.down=false;k.m.setMatrixAt(k.i,k.o);k.m.instanceMatrix.needsUpdate=true}});clock=lapT=bestLap=top=wrong=shake=0;if(me)camA=me.yaw}
const ahead=(a,b)=>a.fin?(b.fin?a.fin<b.fin:true):(b.fin?false:a.s>b.s);
const rank=c=>1+cars.filter(o=>o!==c&&!o.gone&&ahead(o,c)).length;
const order=()=>cars.filter(c=>!c.gone).sort((a,b)=>ahead(a,b)?-1:1);
function respawn(){if(mode!=='race'||!me)return;const q=me.idx;me.x=PX[q];me.z=PZ[q];me.yaw=yawAt(q*DS);me.vx=-Math.sin(me.yaw)*8;me.vz=-Math.cos(me.yaw)*8;me.yr=me.rv=me.daze=0;me.y=me.gy=PY[q]+.02;me.vy=0;camA=me.yaw}

/* ================= Player: velocity is a free 2D vector; grip bleeds off sideways speed, low grip is a powerslide ================= */
function drive(c,dt){
 const fx0=-Math.sin(c.yaw),fz=-Math.cos(c.yaw),rx=-fz,rz=fx0;let vf=c.vx*fx0+c.vz*fz,vl=c.vx*rx+c.vz*rz;const v0=vf,H=c.sp.h,W1=hurt(c),G0=GRIP()*H.g*(W1?W1.grip:1);readInput(vf);
 let{st,gas,brk,hb,tb}=I;
 if(auto){const a=yawAt(c.s+9+c.v*.42);st=clamp(-wrapA(a-c.yaw)*3-(c.l-dbg.lane)*.09,-1,1);const vt=at(VT,c.s+c.v*.5)*(auto===true?.985:auto);gas=c.v<vt?1:0;brk=c.v>vt+4?.7:0;hb=0;tb=auto===true&&at(VT,c.s+75)>VMAX*.95&&at(VT,c.s+40)>VMAX*.95?1:0}
 if(mode==='over'){gas=0;brk=vf>1?.5:0;hb=tb=0;st=clamp(wrapA(yawAt(c.s+8)-c.yaw)*-2-c.l*.1,-1,1)}
 c.steer+=(st-c.steer)*Math.min(1,dt*(I.ana?13:st?6.4*SET.sens:8.5));
 /* turbo: filled by drifting, slipstream, landings and clean overtakes */
 let draft=0;for(const o of cars)if(o!==c){const d=o.s-c.s;if(d>3&&d<24&&Math.abs(o.l-c.l)<1.7&&vf>20)draft=1}c.draft=draft;
 if(tb&&c.nos>.005&&!brk){if(!c.boost){c.boost=1;whoosh()}c.nos=Math.max(0,c.nos-dt*.34)}else{if(c.boost)psst();c.boost=0;c.nos=Math.min(1,c.nos+dt*(.022+draft*.10+(Math.abs(c.slip)>.12&&vf>13&&!c.air?.10+Math.min(.22,Math.abs(c.slip)*.4):0)))}
 const off=Math.abs(c.l)>RW+.9,soft=clamp((Math.abs(c.l)-RW)/1.3,0,1)*at(BK,c.s),deep=soft>.6,g=c.air?.15:1,vt0=VTURBO*H.v,vm=(c.boost?vt0:VMAX*H.v+draft*2.5)*(W1?W1.top:1),
  tail=H.r*gas*clamp(Math.abs(c.steer)*1.25,0,1)*clamp((vf-4)/8,0,1); /* rear-wheel drive: gas in a bend pushes the tail out */
 if(gas)vf+=(W1?W1.pow:1)*(PULL*H.a*(1-H.r*.30*clamp(1-vf/13,0,1))*(.7+.3*G0)*gas*Math.max(0,1-(vf/vm)**2)+c.boost*BLOW*Math.max(0,1-vf/vt0))*g*dt;if(vf>vm)vf-=(vf-vm)*.7*dt;
 if(brk)vf>.5?vf=Math.max(0,vf-BRAKE/Math.pow(H.m,.4)*brk*(.35+.65*G0)*g*dt):mode==='race'&&(vf=Math.max(-9,vf-9*dt));
 if(gas<.05&&!brk)vf-=vf*.32*dt;if(hb)vf-=vf*.42*dt;if(soft&&Math.abs(vf)>3&&!c.air)vf-=Math.sign(vf)*soft*H.s*Math.min(16,2+.015*vf*vf)*dt; /* snow piles up in front of the bumper */
 /* steering: strong at low speed, the handbrake throws the tail out */
 let want=-c.steer*2.05*H.t*(1+tail*.20)*(.82+.18*G0)*lerp(1,SET.sens,I.ana?.5:0)/(1+Math.abs(vf)/29)*clamp(vf/7,-1,1)*(hb?1.55:1);
 if(SET.assist&&!auto&&mode==='race'){const e=clamp(wrapA(yawAt(c.s+vf*.35)+(off?clamp(c.l*.03,-.4,.4):0)-c.yaw),-.5,.5);want+=e*1.1*(1-Math.min(1,Math.abs(st)*2.5))}
 want-=clamp(Math.atan2(vl,Math.abs(vf)+2),-.7,.7)*.55;if(W1)want+=W1.pull*clamp(vf/14,0,1);
 c.daze=Math.max(0,c.daze-dt*1.5);c.yr+=(want-c.yr)*Math.min(1,dt*lerp(4.6,1.3,Math.min(1,c.daze*1.6))/Math.sqrt(H.m)*g);c.yaw+=c.yr*dt; /* a hard knock takes the steering away for a moment */
 /* sideways friction falls away in sharp turns, with slip and on the handbrake */
 const sharp=clamp(Math.abs(c.steer)*Math.abs(vf)/42,0,1),grip=(hb?.9:lerp(4.3,2.1,sharp)*(1-tail*.62))*G0*(deep?lerp(.86,.72,H.s):1)*g*(1-.6*Math.min(1,c.daze*1.4));
 const n=vl*Math.exp(-grip*dt),lost=Math.abs(vl)-Math.abs(n);vl=n;if(vf>4&&vf<vm*.97)vf+=lost*(.42+H.r*.10);
 c.vx=fx0*vf+rx*vl;c.vz=fz*vf+rz*vl;c.x+=c.vx*dt;c.z+=c.vz*dt;c.v=vf;c.slip=Math.atan2(vl,Math.max(4,Math.abs(vf)));c.hb=hb;c.brk=brk;c.gas=gas;
 c.acc+=((vf-v0)/dt-c.acc)*Math.min(1,dt*8);
 let q=locate(c.x,c.z,c.idx);
 /* no wall beside the road: the snow gets deeper until it holds the car and lets it slide back */
 {const e=(Math.abs(q.l)-WALL+2.8)/2.8;if(e>0){const d=Math.sign(q.l),nx=-TZ[q.i]*d,nz=TX[q.i]*d,k=Math.min(1,e),vn=c.vx*nx+c.vz*nz,p=k*k*24*dt+(vn>0?vn*Math.min(1,k*7*dt):0);c.vx-=nx*p;c.vz-=nz*p;
  if(e>1){const o=Math.abs(q.l)-WALL;c.x-=nx*o;c.z-=nz*o;const v=c.vx*nx+c.vz*nz;if(v>0){c.vx-=nx*v;c.vz-=nz*v;if(v>4){hit(Math.min(.35,v*.03));plume(c,v)}}q=locate(c.x,c.z,q.i)}
  const w=wrapA(yawAt(q.s)-c.yaw);if(vn>0&&Math.abs(w)<2.2)c.yaw+=w*Math.min(1,dt*2.2*k)}}
 const lapN=Math.floor(c.s/L),base=Math.round((c.s-q.s)/L)*L;c.idx=q.i;c.s=q.s+base;c.l=q.l;
 if(mode==='race'){if(Math.floor(c.s/L)>lapN&&c.s>=L*c.laps){c.laps++;if(!bestLap||lapT<bestLap)bestLap=lapT;lapT=0;if(c.s<L*LAPS-5)say(c.laps===LAPS?tx('final'):tx('lap')+' '+c.laps,1.6)}
  c.stk=Math.abs(vf)<1.6&&(gas>.2||brk>.2)&&clock>4&&Math.abs(c.l)>RW-1?(c.stk||0)+dt:0;if(c.stk>2.6){c.stk=0;respawn()} /* wedged in the snow with the pedal down: back on the road */
  wrong=vf>5&&Math.cos(c.yaw-yawAt(c.s))<-.3?wrong+dt:0;if(wrong>1)say(tx('wrong'),.3)}
 for(const r of rocks){const dx=c.x-r[0],dz=c.z-r[1];if(dx>4||dx<-4||dz>4||dz<-4)continue;const d=Math.hypot(dx,dz),m=1.1+r[2];if(d<m&&d>.01){const nx=dx/d,nz=dz/d,vn=c.vx*nx+c.vz*nz,e=Math.sign(c.l)*5*dt;c.x+=nx*(m-d)+TZ[c.idx]*e;c.z+=nz*(m-d)-TX[c.idx]*e;c.yaw+=clamp(wrapA(yawAt(c.s)-c.yaw),-1,1)*2*dt; /* slide off toward the road, never wedge */
   if(vn<0){c.vx-=nx*vn*1.12;c.vz-=nz*vn*1.12;c.vx*=.8;c.vz*=.8;if(vn<-3){crunch(c,c.x-nx*1.2,c.z-nz*1.2,nx,nz,-vn);for(let i=0;i<10;i++)puff(c.x-nx,c.y+.6,c.z-nz,(Math.random()-.5)*8,2+Math.random()*4,(Math.random()-.5)*8,.2+Math.random()*.3)}}}}
 fall(c,under(c.x,c.z,c),dt)}
/* vertical: the wheels follow the ground and the springs take up the bumps. A car leaves the ground only where the road really falls away under it; a sudden step in the ground lifts it no faster than springs would. */
function fall(c,gy,dt){const soft=clamp((Math.abs(c.l)-RW+.4)/1.2,0,1)*at(BK,c.s);if(Math.abs(gy-c.gy)>2.5){c.gy=c.y=gy;c.vy=c.gv=0;c.air=false;return}
 const g0=(gy-c.gy)/dt,gv=c.gv=clamp(g0,c.gv-60*dt,c.gv+60*dt);c.gy=gy;c.vy-=FALL*dt;c.y+=c.vy*dt;const up=clamp(gv,-14,c.air?0:lerp(5,.8,soft));
 if(c.y<=gy+.03+(c.air?0:soft*.45)){const im=gv-c.vy;if(c.air&&im>3){c.pv-=im*.05;c.hw-=im*.10;shed(c,.22);if(c===me){shake=Math.max(shake,.12);bump()}for(let i=0;i<12;i++)puff(c.x+(Math.random()-.5)*2,gy+.2,c.z+(Math.random()-.5)*2,(Math.random()-.5)*7+c.vx*.4,1+Math.random()*3,(Math.random()-.5)*7+c.vz*.4,.15+Math.random()*.3)}c.y=gy;c.vy=up;c.air=false}else if(c.y>gy+.12)c.air=true}

/* ================= Rivals: braking profile, racing line, overtaking, turbo and the odd mistake ================= */
function rival(c,dt){if(c.free){loose(c,dt);return}const human=cars.filter(o=>o.kind!=='bot'&&!o.gone),ref=human.length?Math.max(...human.map(o=>o.s)):c.s,gap=c.s-ref,goal=L*LAPS;let vt=at(VT,c.s+4)*c.p;
 if(mode==='race'||mode==='over')vt*=1+(gap>0?-Math.min(CLS.down,gap/300*CLS.down*1.6):Math.min(CLS.up,-gap/260*CLS.up*1.6));
 if(mode!=='count'&&!c.fin){if(c.eT>0){c.eT-=dt;vt*=.72}else if(Math.random()<CLS.err*dt*.35)c.eT=.7+Math.random()*1.1;
  if(c.bT>0){c.bT-=dt;c.boost=1;vt*=1.17}else{c.boost=0;c.nos=Math.min(1,c.nos+dt*.07);if(c.nos>.6&&CLS.tb&&gap<50&&at(VT,c.s+30)>VMAX*.93&&at(VT,c.s+80)>VMAX*.9&&Math.random()<CLS.tb*dt*.8){c.bT=1.4+Math.random()*1.3;c.nos=0}}}
 if(c.s>goal+30+c.id*9)vt=0;else if(c.s>goal)vt=Math.min(vt,24);
 const curv=at(KA,c.s+22),wide=RW-1.1;c.lane=clamp(curv*170*(RW/5.3),-wide*.62,wide*.62)-clamp(at(KA,c.s+70)*90,-wide*.4,wide*.4)*(Math.abs(curv)<.004?1:0)+Math.sin(c.s/90+c.id*2.1)*1.2;
 /* mind the others: hold your side beside a car, pick the roomier side to pass, wait behind while there is no gap */
 for(const o of cars)if(o!==c&&!o.gone){const d=o.s-c.s,cl=c.v-o.v;if(d<-5.6||d>16+Math.max(0,cl)*1.4)continue;const side=c.l-o.l;
  if(d>5.4){if(Math.abs(o.l-c.lane)<2.4&&cl>-1.5){let k=side>=0?1:-1;if(Math.abs(o.l+k*2.5)>wide+.25)k=-k;c.lane=o.l+k*2.8}if(Math.abs(side)<2.2)vt=Math.min(vt,o.v+Math.max(-1,(d-7)*.85))}
  else{c.lane=side>=0?Math.max(c.lane,o.l+2.35):Math.min(c.lane,o.l-2.35);if(d>0&&Math.abs(side)<2.05)vt=Math.min(vt,Math.max(0,o.v-1.5))}}
 c.lane=clamp(c.lane,-RW+.95,RW-.95);
 c.yo*=Math.exp(-dt*3.2);c.daze=Math.max(0,c.daze-dt*1.5);const v0=c.v,a=clamp((vt-c.v)*3,-BRAKE*.9,c.boost?PULL+3:PULL*(1.04-(c.v/56)**2));c.v=Math.max(0,c.v+a*dt);c.acc+=(a-c.acc)*Math.min(1,dt*6);c.brk=a<-6?1:0;
 const ol=c.l;c.yr=0;c.l+=clamp(c.lane-c.l,-1,1)*Math.min(4.2,c.v*.12)*dt;c.s+=c.v*dt/(1+clamp(at(KA,c.s)*c.l,-.4,.4));follow(c,dt,ol)}
/* put a car that runs on the spline into the world */
function follow(c,dt,ol){const s=c.s;c.x=at(PX,s)-at(TZ,s)*c.l;c.z=at(PZ,s)+at(TX,s)*c.l;const k=at(KA,s+6),dr=clamp(k*c.v*.42/Math.max(.6,GRIP()),-.5,.5);
 c.steer+=(-clamp(k*22,-1,1)*.4-c.steer)*Math.min(1,dt*5);c.slip+=(-dr-c.slip)*Math.min(1,dt*4);
 const b=yawAt(s)-(c.v>1?clamp((c.l-ol)/dt/Math.max(c.v,4),-.3,.3):0);c.yaw=b+c.slip+c.yo;{const i=((Math.round(s/DS)%N)+N)%N;if(railAt(i,c.l)){const w=c.yaw-yawAt(s),q=RAIL-.10-Math.abs(Math.sin(w))*c.hz-Math.abs(Math.cos(w))*HX;if(Math.abs(c.l)>q){c.l=Math.sign(c.l)*q;c.x=at(PX,s)-at(TZ,s)*c.l;c.z=at(PZ,s)+at(TX,s)*c.l}}}c.vx=-Math.sin(b)*c.v;c.vz=-Math.cos(b)*c.v;c.yr=-k*c.v;c.idx=((Math.round(s/DS)%N)+N)%N;fall(c,ride(c.x,c.z,c.l,at(PY,s),at(BK,s)),dt)}
/* a rival that has been hit: slides, spins, catches the car and joins the line again */
function loose(c,dt){c.lo-=dt;c.lt+=dt;const help=c.lt>7;c.daze=Math.max(0,c.daze-dt*1.3);c.boost=c.bT=0;const fx0=-Math.sin(c.yaw),fz=-Math.cos(c.yaw),rx=-fz,rz=fx0,k=1-Math.min(1,c.daze*1.3),G0=GRIP(),soft=clamp((Math.abs(c.l)-RW)/1.3,0,1)*at(BK,c.s);let vf=c.vx*fx0+c.vz*fz,vl=c.vx*rx+c.vz*rz;const v0=vf;
 let step1=0;for(const o of cars)if(o!==c&&!o.gone){const d=o.s-c.s;if(d<-1.5&&d>-5.8&&Math.abs(o.l-c.l)<1.9&&o.v>c.v-1.5&&vf>6){step1=c.l>=o.l?1:-1;if(Math.abs(c.l+step1*2)>RW)step1=-step1}} /* being pushed: move over instead of staying on the other bumper */
 const e=wrapA(yawAt(c.s+7+Math.abs(vf)*.4)+clamp(c.l*.05,-.55,.55)-step1*.16-c.yaw),late=c.lo<-2.2||help;
 const want=clamp(e*2.6,-1.9,1.9)*clamp(Math.abs(vf)/6,late?.8:.2,1);if(!c.air){c.yr+=(want-c.yr)*Math.min(1,dt*lerp(.9,6,k));vl*=Math.exp(-lerp(1.1,4.4,k)*G0*dt);
  let vt=mode==='race'||mode==='over'&&!c.fin?at(VT,c.s+4)*c.p:0;for(const o of cars)if(o!==c&&!o.gone){const d=o.s-c.s;if(d>1.5&&d<8&&Math.abs(o.l-c.l)<1.8)vt=Math.min(vt,Math.max(0,o.v-(d<5.4?3:1)))} /* lift off instead of leaning on the car in front */
  if(Math.abs(e)<1.1)vf+=clamp((vt-vf)*3,-BRAKE*.9,PULL*.85*k)*dt;else vf-=vf*Math.min(1,1.1*dt);if(soft&&Math.abs(vf)>3)vf-=Math.sign(vf)*soft*Math.min(16,2+.015*vf*vf)*dt}
 if(late&&!c.air){c.yaw+=clamp(e,-1,1)*dt*1.8;if(Math.abs(e)<1&&mode==='race')vf=Math.max(vf,5);const o=Math.sign(c.l)*(Math.abs(c.l)>RW-1.3?(help?5:2.4)*dt:0);c.x+=TZ[c.idx]*o;c.z-=TX[c.idx]*o} /* marshals lend a hand */
 c.yaw+=c.yr*dt;c.steer+=(clamp(-e*1.4,-1,1)-c.steer)*Math.min(1,dt*7);c.vx=fx0*vf+rx*vl;c.vz=fz*vf+rz*vl;c.x+=c.vx*dt;c.z+=c.vz*dt;c.v=vf;c.slip=Math.atan2(vl,Math.max(4,Math.abs(vf)));c.brk=Math.abs(e)>1.1?1:0;c.acc+=((vf-v0)/dt-c.acc)*Math.min(1,dt*8);
 let q=locate(c.x,c.z,c.idx);const o=Math.abs(q.l)-WALL+1;if(o>0){const d=Math.sign(q.l),nx=-TZ[q.i]*d,nz=TX[q.i]*d,vn=c.vx*nx+c.vz*nz;c.x-=nx*o;c.z-=nz*o;if(vn>0){c.vx-=nx*vn;c.vz-=nz*vn;if(vn>4)plume(c,vn)}q=locate(c.x,c.z,q.i)}
 const base=Math.round((c.s-q.s)/L)*L;c.idx=q.i;c.s=q.s+base;c.l=q.l;fall(c,under(c.x,c.z,c),dt);
 const y=wrapA(c.yaw-yawAt(c.s));if((c.lo<=0||help)&&!c.air&&Math.abs(c.l)<RW-.6&&(Math.abs(y)<.4&&Math.abs(vl)<2.2&&vf>2||(c.lo<-5||help)&&Math.abs(y)<1.2)){c.free=false;c.yo=y;c.slip=0;c.v=Math.max(0,vf);c.lane=c.l}}
/* ================= Crashes: every car is a solid box with weight and spin ================= */
/* overlap of two boxes gives the direction, the corners inside give the point, and an impulse with friction there turns, throws and slows both cars */
const HX=.905,KI=1/1.75;let rubT=0;
const owned=c=>c===me||(c.kind==='bot'&&(!netRace||net.host||net.solo));
function collide(A,B){const dx=B.x-A.x,dz=B.z-A.z;if(dx*dx+dz*dz>21.5||Math.abs(A.y-B.y)>1.3)return;const oa=owned(A),ob=owned(B);if(!oa&&!ob)return;
 const a0=-Math.sin(A.yaw),a1=-Math.cos(A.yaw),b0=-Math.sin(B.yaw),b1=-Math.cos(B.yaw);let pen=1e9,nx=0,nz=0;
 for(const[x,z]of[[a0,a1],[-a1,a0],[b0,b1],[-b1,b0]]){const d=dx*x+dz*z,q=A.hz*Math.abs(x*a0+z*a1)+B.hz*Math.abs(x*b0+z*b1)+HX*(Math.abs(z*a0-x*a1)+Math.abs(z*b0-x*b1))-Math.abs(d);if(q<=0)return;if(q<pen){pen=q;const s=d<0?-1:1;nx=x*s;nz=z*s}}
 let px=0,pz=0,n=0;for(const[C,f0,f1,O,g0,g1]of[[A,a0,a1,B,b0,b1],[B,b0,b1,A,a0,a1]])for(const i of[1,-1])for(const k of[1,-1]){const x=C.x+f0*C.hz*i-f1*HX*k,z=C.z+f1*C.hz*i+f0*HX*k,ux=x-O.x,uz=z-O.z;if(Math.abs(ux*g0+uz*g1)<O.hz+.03&&Math.abs(uz*g0-ux*g1)<HX+.03){px+=x;pz+=z;n++}}
 if(n){px/=n;pz/=n}else{px=(A.x+B.x)/2;pz=(A.z+B.z)/2}
 const sep=pen*.85;if(oa){const k=ob?.5:.8;A.x-=nx*sep*k;A.z-=nz*sep*k}if(ob){const k=oa?.5:.8;B.x+=nx*sep*k;B.z+=nz*sep*k}
 const ax=px-A.x,az=pz-A.z,bx=px-B.x,bz=pz-B.z,vx=B.vx+B.yr*bz-A.vx-A.yr*az,vz=B.vz-B.yr*bx-A.vz+A.yr*ax,vn=vx*nx+vz*nz,tx0=-nz,tz=nx,vt=vx*tx0+vz*tz;for(const c of[A,B])if(c.kind==='bot'&&owned(c)&&!c.free){c.free=true;c.lo=.3;c.lt=0}
 if(vn>=0)return;const an=az*nx-ax*nz,bn=bz*nx-bx*nz,at0=az*tx0-ax*tz,bt=bz*tx0-bx*tz,both=A.kind==='bot'&&B.kind==='bot',e=clamp(.20+vn*.012,.04,.20),WA=A.w,WB=B.w,j=-(1+e)*vn/(WA*(1+KI*an*an)+WB*(1+KI*bn*bn)),jt=clamp(-vt/(WA*(1+KI*at0*at0)+WB*(1+KI*bt*bt)),-.38*j,.38*j),soften=both?.55:1;
 const push=(C,s0,r0,rt)=>{const s=s0*C.w;C.vx+=s*(nx*j+tx0*jt);C.vz+=s*(nz*j+tz*jt);C.yr=clamp(C.yr+s*KI*(r0*j+rt*jt)*soften,-3.4,3.4);C.daze=Math.min(1,C.daze+Math.max(0,j-.7)*.10*soften*C.w);if(C.kind==='bot')C.lo=Math.max(C.lo,Math.min(1.5,.25+j*.13));C.v=-C.vx*Math.sin(C.yaw)-C.vz*Math.cos(C.yaw)};
 if(oa)push(A,-1,an,at0);if(ob)push(B,1,bn,bt);
 const near=Math.hypot(px-cam.position.x,pz-cam.position.z)<110;crunch(A,px,pz,-nx,-nz,j,near);crunch(B,px,pz,nx,nz,j,near);if(near){const y=Math.max(A.y,B.y),sx1=(A.vx+B.vx)/2,sz=(A.vz+B.vz)/2,mine=A===me||B===me;
  if(j>1.2){wreck(px,y+.6,pz,sx1,sz,j,A,B);if(mine){hit(Math.min(.8,.08+j*.05));crash(j)}else crash(j*.35)}
  if(Math.abs(vt)>5&&(rubT-=1)<=0){rubT=4;for(const C of[A,B]){const f0=-Math.sin(C.yaw),f1=-Math.cos(C.yaw);scuff(C.m,-(px-C.x)*f1+(pz-C.z)*f0,-((px-C.x)*f0+(pz-C.z)*f1))}spark(px,y+.55,pz,sx1+tx0*vt*.3,sz+tz*vt*.3,3);if(mine)scrape(Math.abs(vt))}}}
/* steel barrier: the corner that touches it is stopped, the rest of the car swings round and slides along, losing speed to the metal */
let grateT=0;function barrier(c,dt){const i=c.idx,d=c.l>0?1:-1;if(!railAt(i,d)){c.out=0;return}
 if(c.l*d>RAIL+.25){if(c===me&&mode==='race'){c.out=(c.out||0)+dt;if(c.out>1)say(tx('behind'),.3);if(c.out>3.2){c.out=0;respawn()}}return}c.out=0;
 const nx=-TZ[i]*d,nz=TX[i]*d,f0=-Math.sin(c.yaw),f1=-Math.cos(c.yaw),ext=Math.abs(f0*nx+f1*nz)*c.hz+Math.abs(f0*nz-f1*nx)*HX,pen=c.l*d+ext-RAIL+.07;if(pen<=0)return;
 let rx=0,rz=0,n=0,mx=-9;const cs=[];for(const a of[1,-1])for(const b of[1,-1]){const x=f0*c.hz*a-f1*HX*b,z=f1*c.hz*a+f0*HX*b,h=x*nx+z*nz;cs.push([x,z,h]);mx=Math.max(mx,h)}for(const[x,z,h]of cs)if(h>mx-.10){rx+=x;rz+=z;n++}rx/=n;rz/=n;
 c.x-=nx*pen;c.z-=nz*pen;c.l-=d*pen;
 const vx=c.vx+c.yr*rz,vz=c.vz-c.yr*rx,vn=vx*nx+vz*nz,tx0=-nz,tz=nx,vt=vx*tx0+vz*tz,rn=rz*nx-rx*nz,rt=rz*tx0-rx*tz,px=c.x+rx,pz=c.z+rz;
 if(vn>0){const j=1.10*vn/(1+KI*rn*rn),jt=clamp(vt/(1+KI*rt*rt),-.24*j,.24*j);c.vx-=nx*j+tx0*jt;c.vz-=nz*j+tz*jt;c.yr=clamp(c.yr-KI*(rn*j+rt*jt)*.8,-3,3);c.daze=Math.min(1,c.daze+Math.max(0,j-2.5)*.07);c.v=c.vx*f0+c.vz*f1;if(c.kind==='bot')c.lo=Math.max(c.lo,.25);
  const near=Math.hypot(px-cam.position.x,pz-cam.position.z)<110;crunch(c,px,pz,-nx,-nz,j,near);
  if(near&&j>1.6){wreck(px,c.y+.5,pz,c.vx*.6,c.vz*.6,j*.7,c,c);for(let q=0;q<Math.min(10,2+j);q++)puff(px+(Math.random()-.5)*2.4,c.y+.75,pz+(Math.random()-.5)*2.4,c.vx*.35-nx*(1+Math.random()*2),.8+Math.random()*1.6,c.vz*.35-nz*(1+Math.random()*2),.08+Math.random()*.12);if(c===me){hit(Math.min(.7,.06+j*.05));crash(j*1.1);clang(j)}else crash(j*.3)}}
 const sp=Math.abs(vt);if(sp>4){const k=1-Math.min(.5,(.10+Math.max(0,vn)*.05)*dt);c.vx*=k;c.vz*=k;if((grateT-=dt)<0){grateT=.05;scuff(c.m,-(px-c.x)*f1+(pz-c.z)*f0,-((px-c.x)*f0+(pz-c.z)*f1));spark(px-nx*.05,c.y+.5,pz-nz*.05,c.vx*.9,c.vz*.9,sp>14?3:1);if(c===me){scrape(sp*.8);shake=Math.max(shake,.05)}}}
 /* the rail turns the nose along the road, so nobody stays pinned against it */
 const w=wrapA(yawAt(c.s)-c.yaw);if(Math.abs(w)<2.3&&(Math.abs(c.v)>1.5||c.gas>.2||c.kind==='bot'))c.yaw+=clamp(w,-.6,.6)*Math.min(1,dt*2.6)}
function contact(){for(let i=0;i<cars.length;i++)for(let k=i+1;k<cars.length;k++)if(!cars[i].gone&&!cars[k].gone)collide(cars[i],cars[k])}
/* what a hit does to one car: the body rocks on its springs, snow falls off, metal gives way where it was struck. n points into the car. */
function crunch(c,px,pz,nx,nz,j,near=true){if(j<.9)return;const f0=-Math.sin(c.yaw),f1=-Math.cos(c.yaw),r0=-f1,r1=f0,dx=px-c.x,dz=pz-c.z,f=nx*f0+nz*f1,r=nx*r0+nz*r1;
 c.pv+=clamp(f*j*.10,-1.1,1.1);c.rv+=clamp(r*j*.24,-2.2,2.2);if(j>5)c.hw-=Math.min(.8,j*.05);
 if(near)shed(c,Math.min(.5,j*.06));if(j>1.6)ruin(c,dx*r0+dz*r1,.52,-(dx*f0+dz*f1),r/Math.hypot(r,f),-f/Math.hypot(r,f),Math.min(.62,(j-1.2)*.038));else scuff(c.m,dx*r0+dz*r1,-(dx*f0+dz*f1));if(c===me&&j>7)freeze=.05}
/* splinters of paint and plastic that bounce and stay on the snow, and sparks */
const BN=90,SKN=60,bitP=new Float32Array(BN*10),bitN=new Float32Array(BN),bits=(()=>{const g=new T.BoxGeometry(1,.18,.7),m=new T.InstancedMesh(g,fx(new T.MeshLambertMaterial({color:'#ffffff'}),'thing',{sharp:1,key:'bit'}),BN);m.frustumCulled=false;m.castShadow=true;for(let i=0;i<BN;i++){m.setMatrixAt(i,M4.makeScale(0,0,0));m.setColorAt(i,tc.set('#fff'))}S.add(m);return m})(),
 skP=new Float32Array(SKN*8),sparks=(()=>{const m=new T.InstancedMesh(new T.BoxGeometry(.018,.018,1),fx(new T.MeshBasicMaterial({color:new T.Color(3.2,1.9,.7)}),'plain',{sharp:1,key:'sk'}),SKN);m.frustumCulled=false;for(let i=0;i<SKN;i++)m.setMatrixAt(i,M4.makeScale(0,0,0));S.add(m);return m})();let bitI=0,skI=0;
function wreck(x,y,z,vx,vz,j,A,B){const n=Math.min(18,Math.round((j-1)*1.7));for(let q=0;q<n;q++){const i=bitI=(bitI+1)%BN,o=i*10,C=Math.random()<.5?A:B,h=Math.random();bitN[i]=7+Math.random()*3;bitP.set([x+(Math.random()-.5)*.8,y+(Math.random()-.4)*.5,z+(Math.random()-.5)*.8,vx*.7+(Math.random()-.5)*(3+j*.7),1.5+Math.random()*(1.5+j*.22),vz*.7+(Math.random()-.5)*(3+j*.7),Math.random()*6,(Math.random()-.5)*22,.05+Math.random()*Math.random()*.17,Math.min(A.gy,B.gy)],o);bits.setColorAt(i,tc.set(h<.45?PAINT[C.ci][0]:h<.8?'#15191e':h<.9?'#c22a22':'#dfe8f0'))}
 if(n)bits.instanceColor.needsUpdate=true;spark(x,y,z,vx,vz,Math.min(20,Math.round(j*2)));for(let q=0;q<Math.min(13,3+j);q++)puff(x+(Math.random()-.5),y-.2+Math.random()*.5,z+(Math.random()-.5),vx*.55+(Math.random()-.5)*(4+j*.6),.8+Math.random()*(2+j*.2),vz*.55+(Math.random()-.5)*(4+j*.6),.08+Math.random()*(.09+j*.008),{d:.35+Math.random()*.45})}
function spark(x,y,z,vx,vz,n){for(let q=0;q<n;q++){const i=skI=(skI+1)%SKN;skP.set([x,y+(Math.random()-.5)*.3,z,vx*.8+(Math.random()-.5)*11,1+Math.random()*4.5,vz*.8+(Math.random()-.5)*11,.18+Math.random()*.34,0],i*8)}}
function bitStep(dt){let a=false,b=false;for(let i=0;i<BN;i++){if(bitN[i]<=0)continue;a=true;bitN[i]-=dt;const o=i*10,p=bitP;p[o+4]-=13*dt;p[o]+=p[o+3]*dt;p[o+1]+=p[o+4]*dt;p[o+2]+=p[o+5]*dt;const g=p[o+9]+.03;if(p[o+1]<g){p[o+1]=g;if(p[o+4]<-1.2){p[o+4]*=-.28;p[o+3]*=.55;p[o+5]*=.55;p[o+7]*=.5}else{p[o+4]=0;p[o+3]*=1-Math.min(1,5*dt);p[o+5]*=1-Math.min(1,5*dt);p[o+7]=0}}
   p[o+6]+=p[o+7]*dt;const s=p[o+8]*Math.min(1,Math.max(0,bitN[i])*1.4);M4.compose(V.set(p[o],p[o+1],p[o+2]),QQ.setFromEuler(EU.set(p[o+7]?p[o+6]:.1,p[o+6]*.7+i,p[o+7]?p[o+6]*1.3:.12)),W.set(s,s,s));bits.setMatrixAt(i,M4)}if(a)bits.instanceMatrix.needsUpdate=true;
 for(let i=0;i<SKN;i++){const o=i*8,p=skP;if(p[o+7]>=p[o+6])continue;b=true;p[o+7]+=dt;p[o+4]-=11*dt;for(let k=0;k<3;k++)p[o+k]+=p[o+3+k]*dt;const v=Math.hypot(p[o+3],p[o+4],p[o+5]),u=1-p[o+7]/p[o+6];QQ.setFromUnitVectors(V.set(0,0,1),W.set(p[o+3]/v,p[o+4]/v,p[o+5]/v));M4.compose(V.set(p[o],p[o+1],p[o+2]),QQ,W.set(u>0?.6+u:0,u>0?.6+u:0,u>0?Math.min(.55,v*.035)*u:0));sparks.setMatrixAt(i,M4)}if(b)sparks.instanceMatrix.needsUpdate=true}
/* snow thrown up where a car digs into the bank */
function plume(c,k){for(let i=0;i<Math.min(22,6+k*1.5);i++)puff(c.x+(Math.random()-.5)*2.4,c.y+.3+Math.random()*.5,c.z+(Math.random()-.5)*2.4,c.vx*.4+(Math.random()-.5)*6,1.5+Math.random()*3.5,c.vz*.4+(Math.random()-.5)*6,.18+Math.random()*.3)}
function hit(k){shake=Math.max(shake,k);if(hitT<=0){hitT=.25;bump()}}
/* marker poles fall over when a car runs through them */
const knocks=[];
function topple(){for(const c of cars){if(c.v<5||c.air||Math.abs(c.l)<RW-.5)continue;for(const k of knocks){if(k.down)continue;const dx=k.x-c.x,dz=k.z-c.z;if(dx*dx+dz*dz<1.5){k.down=true;const a=Math.atan2(c.vx,c.vz);QQ.setFromAxisAngle(V.set(Math.cos(a),0,-Math.sin(a)),1.42);M4.compose(W.set(k.x+Math.sin(a)*.5,k.y+.14,k.z+Math.cos(a)*.5),QQ,V.set(1,1,1));k.m.setMatrixAt(k.i,M4);k.m.instanceMatrix.needsUpdate=true;if(c===me)tick();for(let i=0;i<4;i++)puff(k.x,k.y+.3,k.z,c.vx*.3+(Math.random()-.5)*3,1.5+Math.random()*2,c.vz*.3+(Math.random()-.5)*3,.12+Math.random()*.1)}}}}

/* ================= Powder, smoke, falling snow ================= */
const PN=340,powder=cvs(128,128,c=>{const r=rng(4);for(let i=0;i<46;i++){const a=r()*7,d=r()*34,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,q=12+r()*18,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,'rgba(255,255,255,.17)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)}
 for(let i=0;i<150;i++){const a=r()*7,d=Math.sqrt(r())*56;c.fillStyle=`rgba(255,255,255,${.2+r()*.75})`;c.beginPath();c.arc(64+Math.cos(a)*d,64+Math.sin(a)*d,.5+r()*1.5,0,7);c.fill()}}),
 pf=new T.InstancedBufferAttribute(new Float32Array(PN*3),3),puffs=(()=>{const g=new T.PlaneGeometry(2,2);g.setAttribute('aF',pf);const m=fx(new T.MeshBasicMaterial({map:powder,color:'#ffffff',transparent:true,depthWrite:false}),'plain',{key:'puff',
  vedit:v=>'attribute vec3 aF;varying vec3 vF;\n'+v.replace('#include <project_vertex>','vF=aF;vec4 mvPosition=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);float ca=cos(aF.y),sa=sin(aF.y);mvPosition.xy+=mat2(ca,sa,-sa,ca)*position.xy*length(instanceMatrix[0].xyz);vF.x*=.16+.84*smoothstep(2.5,8.,-mvPosition.z);gl_Position=projectionMatrix*mvPosition;'),
  edit:f=>'varying vec3 vF;uniform vec3 uAmb;\n'+f.replace('#include <alphatest_fragment>','diffuseColor.rgb*=uAmb*uAmb*mix(vec3(.92),vec3(.42,.41,.42),vF.z);diffuseColor.a*=vF.x;')});
  return new T.InstancedMesh(g,m,PN)})(),pp=Array.from({length:PN},()=>({t:99,d:1,x:0,y:0,z:0,a:0,b:0,c:0,r:0,g:4.5,k:0,gr:5.5}));puffs.renderOrder=5;puffs.frustumCulled=false;S.add(puffs);let pi=0;
function puff(x,y,z,a,b,c,r,o){Object.assign(pp[pi=(pi+1)%PN],{t:0,d:.5+Math.random()*.75,x,y,z,a,b,c,r,g:4.5,k:0,gr:5.5},o)}
function puffStep(dt){QQ.identity();for(let i=0;i<PN;i++){const p=pp[i];p.t+=dt;let k=0;if(p.t<p.d){p.b-=p.g*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;const f=1-1.4*dt;p.a*=f;p.c*=f;const u=p.t/p.d;k=p.r*(1.5+u*p.gr);pf.array[i*3]=Math.min(1,u*9)*(1-u)*(1-u)*(p.k?.42:.95);pf.array[i*3+1]=i*2.4+u*.7;pf.array[i*3+2]=p.k}M4.compose(V.set(p.x,p.y,p.z),QQ,W.set(k,k,k));puffs.setMatrixAt(i,M4)}puffs.instanceMatrix.needsUpdate=pf.needsUpdate=true}
/* chimney smoke from gers in sight */
let smT=0;function smokeStep(dt){smT-=dt;if(smT>0)return;smT=.16;for(const s of smokes){if(Math.hypot(s[0]-cam.position.x,s[2]-cam.position.z)<170&&Math.random()<.6)puff(s[0],s[1],s[2],.5+LT.wind*.16+Math.random()*.3,.9+Math.random()*.5,LT.wind*.12+Math.random()*.3,.16+Math.random()*.1,{d:3.2+Math.random()*1.6,g:-.05,k:1,gr:9})}}
/* snowfall lives entirely on the graphics chip: a box of flakes wrapped around the camera, streaked by the wind and by speed */
const FN=4400,flU={uCam:v3(),uOff:v3(),uStr:v3(),uFa:{value:1},uBig:{value:1},uK:{value:1},uAmb:U.uAmb},flakes=(()=>{const p=[],c=[],ix=[];for(let i=0;i<FN;i++){const b=[Math.random(),Math.random(),Math.random()],s=.6+Math.random()*.9;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(...b);c.push(u,v,s)}const o=i*4;ix.push(o,o+1,o+2,o,o+2,o+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aC',new T.Float32BufferAttribute(c,3));g.setIndex(ix);
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:flU,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`attribute vec3 aC;uniform vec3 uCam,uOff,uStr;uniform float uBig,uK;varying vec3 q;
 void main(){vec3 B=vec3(34.,22.,34.)*uK,w=mod(position*B*aC.z*1.7+uOff*(.7+aC.z*.4)-uCam+B*.5,B)-B*.5;vec4 a=viewMatrix*vec4(uCam+w,1.),b=viewMatrix*vec4(uCam+w+uStr*(.8+aC.z*.3),1.);vec2 d=b.xy-a.xy;float l=length(d);vec2 n=l>.0001?d/l:vec2(0.,1.),s=vec2(-n.y,n.x);float r=(.011+.013*aC.z)*uBig;
 vec4 v=a;v.xy+=s*aC.x*r+n*(aC.y*r+step(0.,aC.y)*l);v.z=mix(a.z,b.z,step(0.,aC.y));q=vec3(aC.xy,smoothstep(17.*uK,9.*uK,length(w))*smoothstep(.9,2.2,-a.z)*min(1.,.03*uBig/(r+l*.25)+.25+.12*(uBig-1.)));gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform float uFa;uniform vec3 uAmb;varying vec3 q;void main(){float a=(1.-q.x*q.x)*(1.-q.y*q.y*q.y*q.y);gl_FragColor=vec4(min(sqrt(uAmb)*1.06+.06,vec3(1.)),a*q.z*uFa*.9);}`}));m.frustumCulled=false;m.renderOrder=7;S.add(m);return m})();
function snowStep(dt){const w=LT.wind*(.6+.9*Math.max(0,noise(U.uT.value*.3,3)+.35)),a=U.uWind.value,vx=a.x*w,vz=a.y*w,vy=-1.6-w*.12;flU.uOff.value.x+=vx*dt;flU.uOff.value.y+=vy*dt;flU.uOff.value.z+=vz*dt;flU.uCam.value.copy(cam.position);const m=me||{vx:0,vz:0,vy:0},race=mode==='race'?1:0;flU.uStr.value.set((vx-m.vx*race)*.017,(vy-(m.vy||0)*race*.5)*.017,(vz-m.vz*race)*.017);
 flU.uBig.value=LT.flakes>1?1.6:1;flU.uK.value=LT.flakes>2.6?.62:LT.flakes>1?.72:1;flakes.geometry.setDrawRange(0,Math.min(FN,Math.round(1500*LT.flakes*QL.flakes))*6)}

/* ================= Wheel ruts: relief strips with tread prints, laid by every car ================= */
const PROF=[[-.29,0,0],[-.19,.085,1],[-.125,.01,1],[.125,.01,1],[.19,.085,1],[.29,0,0]],SEG=[1100,190,190,190,190,190,190,190],SUMS=SEG.map((n,i)=>SEG.slice(0,i).reduce((a,b)=>a+b,0)),RN=SEG.reduce((a,b)=>a+b),
 rp=new T.BufferAttribute(new Float32Array(RN*36),3),rn=new T.BufferAttribute(new Float32Array(RN*36),3),rc=new T.BufferAttribute(new Float32Array(RN*48),4),rt=new T.BufferAttribute(new Float32Array(RN*24),2),marks=(()=>{const g=new T.BufferGeometry(),ix=[];
 for(let i=0;i<RN;i++)for(let k=0;k<5;k++){const o=i*12+k;ix.push(o,o+1,o+6,o+1,o+7,o+6)}for(const a of[rp,rn,rc,rt])a.setUsage(T.DynamicDrawUsage);
 g.setAttribute('position',rp);g.setAttribute('normal',rn);g.setAttribute('color',rc);g.setAttribute('aD',rt);g.setIndex(ix);
 const m=new T.Mesh(g,fx(new T.MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),'thing',{key:'rut',vedit:v=>'attribute vec2 aD;varying vec2 vD;\n'+v.replace('#include <begin_vertex>','#include <begin_vertex>\nvD=aD;'),
  edit:f=>'varying vec2 vD;\n'+f.replace('#include <normal_fragment_begin>','{float a=abs(vD.x);if(a<1.4){float t=smoothstep(.42,.58,abs(fract(vD.y*6.2+a*.55)-.5)*2.)*smoothstep(1.4,1.1,a);diffuseColor.rgb*=1.+(t-.4)*.55*exp(-vFogDepth*.07);}}\n#include <normal_fragment_begin>')}));m.frustumCulled=false;m.receiveShadow=true;m.renderOrder=1;S.add(m);return m})();
const RI0=SEG.map(()=>0);
function clearRuts(){rp.array.fill(0);rc.array.fill(0);for(const a of[rp,rn,rc,rt]){a.clearUpdateRanges();a.needsUpdate=true}rutFull=true;RI0.fill(0);for(const c of cars){c.rut=[null,null];c.rd=0;c.rL=0}}
function section(c,x,z,dx,dz,q,wide,deep){const rx=-dz,rz=dx,w=.29*wide,h=e=>{const X=x+rx*w*e,Z=z+rz*w*e;return under(X,Z,locate(X,Z,q,5))},a=h(-1),b=h(1),ice=at(BK,c.s)<.4&&Math.abs(c.l)<RW+.4,o={p:[],n:[],c:[],d:[]};
 PROF.forEach(([u,h0,al],k)=>{const e=u*wide,H0=ice?0:h0*deep;o.p.push(x+rx*e,lerp(a,b,(u/.29+1)/2)+.03+H0,z+rz*e);const l=PROF[Math.max(0,k-1)],m=PROF[Math.min(5,k+1)],s=ice?0:-(m[1]-l[1])*deep/((m[0]-l[0])*wide),n=Math.hypot(s,1);o.n.push(rx*s/n,1/n,rz*s/n);
  const f=k===2||k===3,d=clamp((deep-1)*.5,0,.5);o.d.push(u/.125,c.rL||0);if(ice)o.c.push(.62,.72,.80,(f?.22+Math.min(.4,Math.abs(c.slip)*1.4):0)+al*.05);else o.c.push(...(f?[.13+d*.16,.145+d*.19,.18+d*.25]:[.66,.70,.78]),al*(f?.86:.8))});return o}
function rut(c,i,x,z,dx,dz){const off=Math.abs(c.l)>RW+.8,s=section(c,x,z,dx,dz,c.idx,1+Math.min(1.1,Math.abs(c.slip)*2.2)+(off?.25:0),off?2.1:1),l=c.rut[i];c.rut[i]=s;if(!l||Math.hypot(l.p[0]-s.p[0],l.p[2]-s.p[2])>4)return;
 const j=c===me?0:c.id===0?(me?me.id:0):c.id,k=SUMS[j]+RI0[j];RI0[j]=(RI0[j]+1)%SEG[j];for(const[a,q,n]of[[rp,'p',36],[rn,'n',36],[rc,'c',48],[rt,'d',24]]){a.array.set(l[q],k*n);a.array.set(s[q],k*n+n/2);if(!rutFull)a.addUpdateRange(k*n,n);a.needsUpdate=true}}

/* ================= Body motion, spray, frozen snow ================= */
/* snow sticks to the car: ploughing through deep snow builds it up, speed on the road shakes it off */
function shed(c,k){if(c.snow<.15)return;c.snow=Math.max(.06,c.snow-k);for(let i=0;i<16;i++)puff(c.x+(Math.random()-.5)*1.6,c.y+.7+Math.random(),c.z+(Math.random()-.5)*2.6,c.vx*.75+(Math.random()-.5)*4,1+Math.random()*3,c.vz*.75+(Math.random()-.5)*4,.07+Math.random()*.16)}
function cake(c,dt){const v=Math.min(1,Math.abs(c.v)/28),deep=Math.abs(c.l)>RW+1&&at(BK,c.s)>.4;if(dt&&mode!=='count'){let g=deep&&!c.air?.42*v:0;g+=Math.min(.03,Math.abs(c.slip)*.04)*v+Math.min(1,LT.flakes)*.006;
   for(const o of cars)if(o!==c){const d=o.s-c.s;if(d>2&&d<15&&Math.abs(o.l-c.l)<2.4)g+=.035*v}
   c.snow=clamp(c.snow+(g-(deep?0:.034*v))*dt,.05,1)}
 if(Math.abs(c.snow-c.shown)<.004&&!c.m.fresh)return;c.m.fresh=false;c.shown=c.snow;c.m.u.uS.value=c.snow;const k=c.m.clump;const hurt1=c.m.dm&&c.m.dm.f+c.m.dm.r+c.m.dm.s[0]+c.m.dm.s[1]>.02,Q=c.m.u.uQ.value;k.list.forEach((q,i)=>{const b=hurt1?bentAt(c.m,q[0],q[1],q[2]):null,gone=b&&(b[3]>.5||i<11&&Q[2]!==0||i>10&&i<19&&Q[1]!==0||i>18&&i<28&&Q[3]!==0),e=gone?0:sm(q[7],q[7]+.2,c.snow);M4.compose(b?V.set(q[0]+b[0],q[1]+b[1],q[2]+b[2]):V.set(q[0],q[1],q[2]),QQ.setFromEuler(EU.set(0,q[6],0)),W.set(q[3]*e,q[4]*e,q[5]*e));k.setMatrixAt(i,M4)});k.instanceMatrix.needsUpdate=true}
function place(dt){const cx=cam.position.x,cz=cam.position.z,lo=QL===QUAL.low?1:0;
 for(const c of cars){const m=c.m;if(c.gone){m.visible=false;continue}const sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),dist=Math.hypot(c.x-cx,c.z-cz),near=dist<130;carLod(m,Math.min(2,(c===me?0:dist<48?1:2)+lo));
  let pg,rg;{const h=(a,b)=>{const x=c.x-sn*a+cs*b,z=c.z-cs*a-sn*b;return dist<60?under(x,z,locate(x,z,c.idx,4)):0},f=h(1.3,0),b=h(-1.3,0),r=h(0,.8),l=h(0,-.8);pg=c.air?clamp(c.vy*.02,-.2,.2):Math.atan((f-b)/2.6);rg=c.air?0:Math.atan((r-l)/1.6)}
  /* spring-damped pitch and roll: only the body moves, the wheels stay on the snow */
  const tr=clamp(c.yr*c.v*.0050,-.10,.10),bp=c.v>3&&!c.air?(noise(c.s*.22,c.id*9)*.009*Math.min(1,c.v/20)):0,soft=Math.abs(c.l)>RW+1;
  {const dg=c.gv-c.gp;c.gp=c.gv;c.hw=clamp(c.hw-dg*.30,-1.4,1.4);c.hw-=(c.hy*68+c.hw*7.5)*dt;c.hy=clamp(c.hy+c.hw*dt,-.075,.05)}
  c.pv+=((clamp(c.acc,-15,11)*.0056-c.pit)*62-c.pv*8.6)*dt;c.pit+=c.pv*dt;c.rv+=((tr-c.roll)*60-c.rv*8.2)*dt;c.roll+=c.rv*dt;const e=Math.min(1,dt*14+(dt?0:1));c.tilt=lerp(c.tilt||0,pg,e);c.lean=lerp(c.lean||0,rg,e);
  m.position.set(c.x,c.y,c.z);m.rotation.set(c.tilt,c.yaw,c.lean);m.bd.rotation.set(clamp(c.pit,-.12,.12)+bp,0,-clamp(c.roll,-.2,.2));m.bd.position.y=.012+c.hy+bp+(c.air?.05:0);
  const wr=c.sp.wr,hw=c.sp.hw;c.spin-=c.v*dt/wr;c.rspin-=c.v*dt/wr*(c.hb?.08:1);const deep=soft?.05:.012;for(let i=0;i<4;i++){const jog=c.air?-.09:c.v>2?noise(c.s*.45+i*7.3,c.id*5+i)*(soft?.05:.012):0;m.wy[i]+=(wr-deep+jog-m.wy[i])*Math.min(1,dt*22+(dt?0:1))}setWheels(m,c.spin,c.rspin,-c.steer*.42);
  m.u.uBrk.value+=((c.brk>.05||(mode==='count'&&c!==me)?1:0)-m.u.uBrk.value)*Math.min(1,dt*18);m.u.uHd.value=LT.night?1:LT.dim||0;lamps(c);
  const fl=m.flame;fl.visible=!!c.boost;if(c.boost){fl.scale.set(1+Math.random()*.35,1+Math.random()*.35,.42+Math.random()*.34);if(near&&dt&&Math.random()<.5)puff(c.x+sn*2.6,c.y+.45,c.z+cs*2.6,c.vx*.6,.6,c.vz*.6,.05+Math.random()*.06,{d:.3,g:0})}
  if(dt&&near&&!c.air&&Math.abs(c.l)>RW-1){c.cd+=Math.hypot(c.vx,c.vz)*dt;if(c.cd>.45){c.cd=0;carve(c)}
   /* the bow wave of a car ploughing through deep snow */
   if(soft&&c.v>6&&at(BK,c.s)>.5)for(const s of[1,-1])if(Math.random()<c.v*1.3*dt*(c===me?1:.5))puff(c.x-sn*2+cs*s*.8,c.y+.35,c.z-cs*2-sn*s*.8,c.vx*.75+cs*s*(1.5+Math.random()*3),1.4+Math.random()*(1.5+c.v*.09),c.vz*.75-sn*s*(1.5+Math.random()*3),.14+Math.random()*(.14+c.v*.008))}
  if(dt&&near&&c.v>5&&!c.air){const ice=at(BK,c.s)<.4&&!soft,dr=Math.min(1,Math.abs(c.slip)*2.2),rate=(c.v/50*.55+dr*1.5+(soft&&!ice?.8:0))*(c===me?1:.42)*38*dt*(ice?.55:1);
   for(const s of[1,-1])if(Math.random()<rate){const x=c.x+sn*1.5+cs*s*.85,z=c.z+cs*1.5-sn*s*.85,side=-Math.sign(c.slip)*dr*-5;
    puff(x,c.y+.15,z,c.vx*.42+cs*(side+s*(.6+Math.random()*1.6)),1.2+Math.random()*(2+dr*2.6),c.vz*.42-sn*(side+s*(.6+Math.random()*1.6)),(.08+Math.random()*(.14+c.v/50*.12+dr*.26+(soft?.2:0)))*(ice?.7:1))}}
  if(c.air||c.v<.6||!near)c.rut=[null,null];else if(dt){c.rd+=Math.abs(c.v)*dt;if(c.rd>1.05){c.rL=(c.rL||0)+c.rd;c.rd=0;const v=Math.hypot(c.vx,c.vz)||1;[1,-1].forEach((s,i)=>rut(c,i,c.x+sn*1.2+cs*s*hw,c.z+cs*1.2-sn*s*hw,c.vx/v,c.vz/v))}}
  wear(c,dt,near);cake(c,dt)}
 puffStep(dt);if(dt){bitStep(dt);looseStep(dt)}topple()}
/* night: glowing lamps on every car and a pool of light on the road before the others */
const poolT=()=>cvs(64,128,c=>{const g=c.createRadialGradient(32,96,2,32,70,60);g.addColorStop(0,'rgba(255,226,170,.75)');g.addColorStop(.5,'rgba(255,214,150,.28)');g.addColorStop(1,'rgba(255,200,130,0)');c.fillStyle=g;c.fillRect(0,0,64,128)});let poolM=null;
const glowAt=m=>m.glow.children.forEach((g,i)=>{const s=i<2?1:-1,sp=m.sp,y=sp.Y(sp.id==='irves'?.95:sp.open?.77:.88);i%2?g.position.set(s*.45,y-.04,-sp.Zn-.34):g.position.set(s*.56,y,sp.Zt+.11)});
function lamps(c){const m=c.m,on=!!LT.night;if(!m.glow){if(!on)return;m.glow=new T.Group();for(let i=0;i<2;i++)m.glow.add(glowSprite('#ff2a1a',.8,.65),glowSprite('#ffe0a0',1.9,.8));glowAt(m);m.bd.add(m.glow);
  poolM=poolM||fx(new T.MeshBasicMaterial({map:poolT(),transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-7,polygonOffsetUnits:-7}),'plain');m.pool=new T.Mesh(new T.PlaneGeometry(5.5,15).rotateX(-Math.PI/2),poolM);m.pool.position.set(0,.09,-9);m.pool.renderOrder=3;m.add(m.pool)}
 m.glow.visible=on;m.pool.visible=on&&c!==me;const lb=m.u.uLb.value;m.glow.children.forEach((s,i)=>{s.visible=!(i<2?i%2?lb.y:lb.w:i%2?lb.x:lb.z);if(i%2===0)s.material.opacity=.45+m.u.uBrk.value*.5});if(on&&c===me&&beam)beam.intensity=125*(1-.40*(lb.x+lb.y))}

/* ================= Sun, glare, camera ================= */
function aimSun(x,y,z){const p=sun.target.position.set(x,y,z),t=SHR*2/QL.sh,a=p.dot(sx),b=p.dot(sy);p.addScaledVector(sx,Math.round(a/t)*t-a).addScaledVector(sy,Math.round(b/t)*t-b);sun.position.copy(p).addScaledVector(SUN,170);U.uSh.value.set(p.x,p.z,SHR)}
const glare=new T.Sprite(fx(new T.SpriteMaterial({map:cvs(256,256,(c)=>{const g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,248,230,1)');g.addColorStop(.12,'rgba(255,232,190,.5)');g.addColorStop(.4,'rgba(255,214,160,.14)');g.addColorStop(1,'rgba(255,200,140,0)');c.fillStyle=g;c.fillRect(0,0,256,256)}),blending:T.AdditiveBlending,depthTest:false,depthWrite:false,fog:false,transparent:true,opacity:0}),'plain'));glare.renderOrder=9;glare.scale.setScalar(80);S.add(glare);
function flare(dt){const c=cam.position;let open=U.uM.value>5?1:0;for(let d=12;open&&d<520;d*=1.22)if(terr(c.x+SUN.x*d,c.z+SUN.z*d)>c.y+SUN.y*d)open=0;
 glare.position.copy(c).addScaledVector(SUN,100);const o=glare.material,k=(LT.night?.16:.62)*(1-.85*(LT.k||0));o.opacity+=((open*k)-o.opacity)*Math.min(1,dt*7)}
function camera(dt,snap){lookStep(dt);const c=me,race=mode==='race'||mode==='count',sl=c.v>4?Math.atan2(-c.vx,-c.vz):c.yaw;camA+=wrapA(c.yaw+wrapA(sl-c.yaw)*.55-camA)*Math.min(1,dt*5.5);if(snap)camA=c.yaw;
 const bk=race&&(I.back)?1:0;if(bk!==backA){backA=bk;snap=true}
 let a=camA+(bk?Math.PI:0),d=(port?6.1:6.0)+c.v*.012+(c.boost?.5:0),h=port?2.55:2.3,ly=1.15;if(bk){a=c.yaw+Math.PI;d=port?6.6:6.2;h=port?2.35:2.1}
 if(mode==='menu'){const e=sm(2.4,7,menuT);garK+=(($('gar').hidden?0:1)-garK)*Math.min(1,dt*5);a=c.yaw+lerp(.95,.62,e)+Math.sin(menuT*.13)*.22;d=lerp(150,port?10.5:9,e);h=lerp(95,port?3.0:2.5,e);ly=lerp(8,port?-1.5:.9,e);if(garK>.001){const sm1=port&&VH<720;if(!$('gar').hidden&&!garD)garA+=dt*(calm?0:.34);a+=wrapA(garA)*garK;d=lerp(d,sm1?9.6:port?8.6:7.2,garK);h=lerp(h,port?2.7:2.1,garK);ly=lerp(ly,sm1?-2.35:port?-.9:VH<520?-.85:-.35,garK)}else garA=0}
 if(mode==='over'){a=c.yaw+Math.PI-.75+overT*.16;d=port?9:8;h=2.2;ly=port?-1.7:.3}
 const fk=look.k;if(fk){a+=look.a;const r=Math.max(3.2,Math.hypot(d,h-1)+look.z),t=clamp(Math.atan2(h-1,d)+look.p,-.12,1.4);d=r*Math.cos(t);h=1+r*Math.sin(t);ly=lerp(ly,1,fk)}
 V.set(c.x+Math.sin(a)*d,c.y+h,c.z+Math.cos(a)*d);const q=mode==='menu'?null:locate(V.x,V.z,c.idx),g=Math.max(terr(V.x,V.z),q?ground(V.x,V.z,q):0)+1;V.y=Math.max(V.y,U.uM.value>5?g:g*.6);
 if(snap||mode==='menu')camP.copy(V);else{camP.x=V.x;camP.z=V.z;camP.y+=(V.y-camP.y)*Math.min(1,dt*8)}
 const ah=race?7*(1-fk):0;W.set(c.x-Math.sin(a)*ah,c.y+ly+(ah&&!bk?(at(PY,c.s+9)-at(PY,c.s))*.6:0),c.z-Math.cos(a)*ah);if(snap||!race)camL.copy(W);else{camL.x=W.x;camL.z=W.z;camL.y+=(W.y-camL.y)*Math.min(1,dt*8)}
 cam.position.copy(camP);if(shake>0){shake-=dt;cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.5}cam.lookAt(camL);lod();if(mode!=='menu')for(const o of cars)if(!o.gone)o.m.visible=o===me||Math.hypot(o.x-cam.position.x,o.z-cam.position.z)>3.7;
 const f=(port?64:52)+(race?c.v*.17+(c.boost?7:0):0);if(Math.abs(cam.fov-f)>.05||snap){cam.fov=snap?f:cam.fov+(f-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix()}
 aimSun(c.x-Math.sin(a)*34,c.y,c.z-Math.cos(a)*34);flare(dt);S.sky.position.copy(cam.position);
 if(LT.night){const y=c.yaw;beam.position.set(c.x-Math.sin(y)*2,c.y+4.3,c.z-Math.cos(y)*2);beam.target.position.set(c.x-Math.sin(y)*36,c.y+.4+(at(PY,c.s+34)-at(PY,c.s))*.8,c.z-Math.cos(y)*36)}
 mirOn=!!SET.mirror&&race&&!bk&&QL!==QUAL.low;if(mirOn){camM.position.set(c.x+Math.sin(c.yaw)*.5,c.y+1.75,c.z+Math.cos(c.yaw)*.5);camM.lookAt(c.x+Math.sin(c.yaw)*20,c.y+1.0,c.z+Math.cos(c.yaw)*20)}
 GU.mr.value.set(...(mirOn?mirRect:[0,0,0,0]));GU.b.value+=((mode==='race'?clamp((c.v-9)/41,0,1.3)*.092+(c.boost?.055:0):0)*(1-look.k*.85)-GU.b.value)*Math.min(1,dt*8);GU.tb.value+=((c.boost?1:0)-GU.tb.value)*Math.min(1,dt*6);snowStep(dt);smokeStep(dt)}
let mirRect=[.27,.80,.46,.06];
