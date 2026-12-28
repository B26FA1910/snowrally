/* ================= Tracks: a route, a landscape and a light for each ================= */
/* light: sv sun or moon direction, sun [colour,power], hemi [sky,ground,power], sky [horizon,middle,zenith,glow], gk [wide glow,tight glow] */
const LIGHT={
 gold:{sv:[.66,.30,-.60],sun:['#ffc39c',5.2],hemi:['#a6b6d4','#a5a3a8',1.5],sky:[[.84,.81,.78],[.66,.715,.79],[.33,.46,.64],[1,.86,.70]],gk:[.6,.6],fog:.0027,mist:[8,.05,.0],cloud:.5,exp:1.36,flakes:.35,wind:3,sat:.9,ts:[.95,.985,1.05],th:[1.025,1,.965]},
 noon:{sv:[.42,.50,-.72],sun:['#fff0d8',4.9],hemi:['#93bdf0','#b7c6da',1.45],sky:[[.80,.88,.94],[.52,.73,.92],[.13,.36,.70],[1,.97,.90]],gk:[.5,.7],fog:.00115,mist:[2,.2,.0],cloud:.32,exp:1.08,flakes:.12,wind:5,sat:1.04,ts:[.95,.99,1.05],th:[1.01,1,.985]},
 peak:{sv:[-.58,.42,-.66],sun:['#ffe9cc',5.3],hemi:['#9fb8dc','#b3bac8',1.4],sky:[[.72,.82,.92],[.40,.62,.87],[.08,.24,.55],[1,.95,.85]],gk:[.5,.7],fog:.0017,mist:[20,.06,.35],cloud:.4,exp:1.2,flakes:.2,wind:7,sat:.88,ts:[.95,.985,1.05],th:[1.02,1,.97]},
 night:{sv:[-.38,.46,-.76],sun:['#a9c2f2',1.15],hemi:['#5673ab','#34436a',1.3],sky:[[.105,.15,.255],[.055,.09,.19],[.012,.022,.075],[.42,.52,.72]],gk:[.35,.4],fog:.0036,mist:[8,.05,.25],cloud:.3,exp:1.42,flakes:.5,wind:2,sat:1.02,ts:[.92,.98,1.08],th:[1.03,1,.95],night:1,aurora:1},
 storm:{sv:[.5,.42,-.72],sun:['#fff2e2',1.5],hemi:['#c9d0da','#a9a6a4',2.15],sky:[[.80,.795,.79],[.77,.775,.785],[.66,.68,.71],[.90,.87,.82]],gk:[.4,.2],fog:.0092,mist:[0,.02,1.3],cloud:.9,exp:1.02,flakes:2.8,wind:21,dim:.7,k:.95,sat:.78,ts:[.98,.99,1.02],th:[1.01,1,.98]},
 dawn:{sv:[.80,.21,-.46],sun:['#ff9c72',6.2],hemi:['#a3a8d0','#b09ca6',1.42],sky:[[.95,.74,.69],[.74,.64,.76],[.29,.35,.60],[1,.70,.48]],gk:[.75,.8],fog:.0021,mist:[10,.045,1.1],cloud:.6,exp:1.26,flakes:.2,wind:3,sat:.86,ts:[.96,.97,1.06],th:[1.04,1,.96]},
 dusk:{sv:[.74,.18,-.62],sun:['#ff8440',6.4],hemi:['#969fc6','#a08c92',1.36],sky:[[.98,.65,.40],[.70,.53,.55],[.22,.27,.46],[1,.60,.26]],gk:[.85,.9],fog:.0029,mist:[8,.05,.45],cloud:.62,exp:1.32,flakes:.3,wind:2,sat:.86,ts:[.96,.975,1.06],th:[1.05,1,.93]}};
/* land: peaks height, rough, open = how far the valley floor reaches, rw road half width, bank and lump = snowbank height, trees density, kinds spruce/larch/birch, bare = dry ground showing, grip */
const TRACKS=[
 {id:'terelj',mn:'Тэрэлж',en:'Terelj',tmn:'Ойн зам, үдшийн нар',ten:'Forest road in late sun',light:'gold',laps:2,rate:2,polar:[352,300,372,278,350,392,300,238,330,386,292,376,262,330,398,322,262,322],seed:56,
  land:{trees:1,mix:[.72,.2,.08],props:{ger:3,ovoo:1}}},
 {id:'khuvsgul',mn:'Хөвсгөл',en:'Khuvsgul',tmn:'Тунгалаг мөсөн нуур, өргөн зам, маш гулгамтгай',ten:'Clear lake ice, wide and very slippery',light:'noon',laps:2,rate:3,seed:204,
  pts:[[-450,40],[-470,-170],[-350,-350],[-130,-410],[60,-330],[170,-190],[330,-170],[470,-60],[480,130],[350,260],[190,230],[60,130],[-70,190],[-90,340],[-230,430],[-390,330]],
  el:[0,0,0,0,0,0,0,0],land:{peaks:.75,rough:.5,open:90,rw:7.6,grip:.66,roll:0,trees:.8,mix:[.55,.4,.05],lake:{y:6,e:[0,0,600,560],isles:[[250,-190,120],[-60,120,95]]},props:{ger:2,ovoo:1}}},
 {id:'altai',mn:'Алтай',en:'Altai',tmn:'Өндөр даваа, нугачаа ар араасаа',ten:'High pass, hairpin after hairpin',light:'peak',laps:1,rate:4,seed:77,
  pts:[[-470,300],[-330,395],[-110,405],[130,385],[340,410],[452,340],[420,238],[250,222],[40,262],[-130,250],[-176,168],[-90,104],[110,120],[300,96],[384,20],[320,-62],[130,-46],[-60,-66],[-128,-150],[-50,-226],[130,-214],[300,-250],[352,-346],[240,-432],[40,-412],[-170,-440],[-350,-392],[-440,-260],[-392,-90],[-440,90]],
  el:[8,9,12,20,32,44,56,68,80,90,98,100,92,74,50,24],land:{peaks:1.35,rough:.6,open:78,rw:4.9,trees:.34,mix:[.3,.7,0],lump:.85,props:{ger:1,ovoo:2}}},
 {id:'khangai',mn:'Хангай',en:'Khangai',tmn:'Шөнийн ой, туйлын туяа, машины гэрэл',ten:'Night forest, northern lights, headlights',light:'night',laps:2,rate:3,seed:31,
  pts:[[-300,60],[-330,-110],[-230,-250],[-80,-200],[10,-300],[170,-330],[270,-230],[210,-100],[310,0],[290,150],[150,190],[90,90],[-30,70],[-60,200],[-170,270],[-300,210]],
  land:{peaks:.9,trees:1.25,mix:[.8,.16,.04],props:{ger:3,ovoo:0}}},
 {id:'gobi',mn:'Говь',en:'Gobi',tmn:'Цасан шуурга, урт шулуун, намхан давирхай',ten:'Blizzard, long straights and low rises',light:'storm',laps:1,rate:3,seed:911,
  pts:[[-520,120],[-500,-60],[-360,-180],[-80,-240],[200,-330],[420,-390],[520,-300],[480,-160],[300,-100],[230,10],[330,110],[500,160],[510,300],[380,380],[150,330],[-60,220],[-200,250],[-300,370],[-440,330]],
  el:[6,10,17,12,20,14,9,15,22,16,10,8],crest:[[.16,2.3],[.27,2.6],[.62,2.2],[.80,2.4]],land:{peaks:.42,rough:.38,open:118,rw:6.2,trees:.035,mix:[0,1,0],bank:.5,lump:.42,bare:.62,shrubs:1,grip:.94,props:{ger:4,ovoo:1}}},
 {id:'otgon',mn:'Отгонтэнгэр',en:'Otgontenger',tmn:'Үүрийн туяа, манантай хөндий, огцом уруу',ten:'Dawn light, misty valley, steep descents',light:'dawn',laps:1,rate:4,seed:420,
  pts:[[-380,-330],[-180,-400],[-10,-330],[40,-190],[190,-160],[290,-280],[440,-270],[490,-120],[390,10],[220,20],[150,140],[270,250],[240,390],[60,410],[-60,300],[-40,150],[-160,60],[-300,140],[-430,80],[-460,-90],[-370,-190]],
  el:[52,60,48,34,42,56,62,46,28,16,10,8,12,20,30,42],land:{peaks:1.5,rough:.56,open:88,rw:5.1,trees:.62,mix:[.5,.45,.05],props:{ger:2,ovoo:1}}},
 {id:'bogd',mn:'Богд хан',en:'Bogd Khan',tmn:'Богино, нягт тойрог, нар жаргах үе',ten:'Short, tight loop at sunset',light:'dusk',laps:3,rate:2,seed:12,
  pts:[[-190,20],[-215,-105],[-120,-185],[-10,-140],[70,-215],[190,-190],[225,-75],[150,10],[215,110],[150,215],[20,190],[-30,95],[-125,140],[-215,120]],
  el:[14,18,24,20,12,9,14,10],land:{peaks:.95,trees:1.15,mix:[.5,.34,.16],props:{ger:2,ovoo:1}}},
 {id:'world',mn:'Шинэ ертөнц',en:'New world',tmn:'Дугаар бүр өөр уул, өөр зам',ten:'Every number grows new peaks and a new road',light:'',laps:2,rate:0,polar:1,land:{trees:1,mix:[.6,.28,.12],props:{ger:2,ovoo:1}}}];
const track=id=>TRACKS.find(t=>t.id===id)||TRACKS[0];
const lightOf=(t,seed)=>LIGHT[t.light||['gold','peak','dusk','dawn','noon','night'][seed===56?0:seed%6]];
/* Time of day and weather can be chosen; 'auto' is the track's own. Weather greys the sky of any hour, hides the sun and thickens the air.
   k how overcast, sun and hem light left, cloud, flakes, fog (times) or haze (at least), wind, dim = headlights on */
const TODS=['auto','dawn','day','dusk','night'],WXS=['auto','clear','cloudy','snow','fog','storm'],HOUR={dawn:'dawn',day:'noon',dusk:'dusk',night:'night'};
const WX={clear:{k:0,sun:1.04,hem:1,cloud:.14,flakes:.05,fog:.8,haze:0,mist:.35,wind:4,dim:0},
 cloudy:{k:.74,sun:.20,hem:1.42,cloud:1,flakes:.12,fog:1.2,haze:.0022,mist:.7,wind:6,dim:0},
 snow:{k:.84,sun:.17,hem:1.44,cloud:1,flakes:2.4,fog:1.4,haze:.0074,mist:.9,wind:4,dim:.7},
 fog:{k:.9,sun:.13,hem:1.40,cloud:.95,flakes:.08,fog:1.6,haze:.0205,mist:1.3,wind:1,dim:.8},
 storm:{k:.95,sun:.13,hem:1.44,cloud:1,flakes:2.9,fog:1.7,haze:.0118,mist:1.4,wind:24,dim:.8}};
const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11,greyed=(c,v,k)=>[lerp(c[0],v*.985,k),lerp(c[1],v,k),lerp(c[2],v*1.035,k)],lights=new Map();
function lightFor(t,seed,td='auto',wx='auto'){const own=lightOf(t,seed),hour=HOUR[td];if(!hour&&!WX[wx])return own;
 if(!WX[wx]&&own===LIGHT.storm)wx='storm';const base=hour?LIGHT[hour]:own===LIGHT.storm?LIGHT.noon:own;if(!WX[wx])return base;
 if(wx==='storm'&&(base===LIGHT.noon))return LIGHT.storm;
 const id=Object.keys(LIGHT).find(k=>LIGHT[k]===base)+wx;if(lights.has(id))return lights.get(id);const w=WX[wx],k=w.k,[a,b,c,g]=base.sky,A=lum(a),B=lum(b),C=lum(c),nt=!!base.night,q=nt?.72:1;
 const hx=(h,v)=>'#'+new T.Color(h).lerp(new T.Color(v,v,v*1.03),k*.62).getHexString(),l={...base,sun:[hx(base.sun[0],.86),base.sun[1]*w.sun],hemi:[hx(base.hemi[0],nt?.17:.62),hx(base.hemi[1],nt?.09:.5),base.hemi[2]*(nt?lerp(1,w.hem,.45):w.hem)],
  sky:[greyed(a,A*q,k),greyed(b,lerp(B,A,.45)*q,k),greyed(c,lerp(C,B,.8)*q,k),greyed(g,A*q*1.06,k)],gk:base.gk.map(v=>v*(1-.8*k)),fog:Math.max(base.fog*w.fog,w.haze),mist:[base.mist[0],base.mist[1],Math.max(base.mist[2],.12)*w.mist],
  cloud:w.cloud,flakes:w.flakes,wind:w.wind,sat:base.sat*(1-.14*k),aurora:k<.3?base.aurora:0,dim:w.dim,k};lights.set(id,l);return l}

/* the route of a track as a closed spline; random worlds re-roll until every corner is drivable */
const routes=new Map();
let WSEED=0;
function route(t,sd){const seed=t.id==='world'?sd||SET.world.seed:t.seed,key=t.id+seed;if(routes.has(key))return routes.get(key);
 const spline=p=>new T.CatmullRomCurve3(p.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal'),polar=rad=>spline(rad.map((r,i)=>{const a=i/rad.length*Math.PI*2;return[Math.cos(a)*r*1.18,Math.sin(a)*r]}));
 let c;if(t.pts)c=spline(t.pts);else if(t.polar.length||seed===56)c=polar(t.polar.length?t.polar:TRACKS[0].polar);
 else{const r=rng(seed);for(let i=0;i<255;i++)r();let best=null;
  for(let k=0;k<60;k++){const q=polar(Array.from({length:18},()=>322+(r()-.5)*165)),p=q.getSpacedPoints(400);let mr=1e9;
   for(let i=0;i<400;i++){const a=p[(i+398)%400],b=p[i],d=p[(i+2)%400],u=Math.atan2(b.z-a.z,b.x-a.x),v=Math.atan2(d.z-b.z,d.x-b.x);mr=Math.min(mr,b.distanceTo(d)/Math.max(1e-4,Math.abs(wrapA(v-u))))}
   if(!best||mr>best.mr)best={q,mr};if(mr>21)break}c=best.q}
 c.arcLengthDivisions=3000;c.updateArcLengths();const o={c,L:c.getLength(),mini:c.getSpacedPoints(110).map(p=>[p.x,p.z])};if(routes.size>40)routes.clear();routes.set(key,o);return o}

/* ================= The current track, sampled every ~2 m ================= */
let TR=TRACKS[0],LAND={},LT=LIGHT.gold,L=0,N=0,DS=2,RW=5.3,WALL=11.9,seed=56;
const PX=[],PZ=[],PY=[],TX=[],TZ=[],KA=[],VT=[],BK=[];
/* crash barriers: RS says on which side of each sample one stands (1 left, 2 right, seen as l>0 and l<0), runs is the list [side, first sample, how many, steel or plastic] */
let RS=new Uint8Array(1),RAIL=5.72;const runs=[];
const at=(A,s)=>{s=((s/DS)%N+N)%N;const i=s|0;return lerp(A[i],A[(i+1)%N],s-i)};
const yawAt=s=>Math.atan2(-at(TX,s),-at(TZ,s));
/* periodic Catmull-Rom through evenly spaced heights */
const loopAt=(a,f)=>{const n=a.length,x=((f%1)+1)%1*n,i=x|0,t=x-i,p=k=>a[(i+k+n)%n];return .5*(2*p(0)+(p(1)-p(-1))*t+(2*p(-1)-5*p(0)+4*p(1)-p(2))*t*t+(3*p(0)-p(-1)-3*p(1)+p(2))*t*t*t)};
/* 1 on the lake, 0 on land */
function lakeAt(x,z){const k=LAND.lake;if(!k)return 0;const e=k.e;let m=1-sm(.9,1.02,Math.hypot((x-e[0])/e[2],(z-e[1])/e[3])+.16*noise(x/120+3,z/120));for(const[a,b,r]of k.isles)m*=sm(r*.74,r*1.1,Math.hypot(x-a,z-b)+r*.3*noise(x/60,z/60+9));return m}
/* a barrier on the outside of every sharp corner, from a little before it to a little after */
function setRails(){const n=N,mod=i=>((i%n)+n)%n;RS=new Uint8Array(n);RAIL=RW+.42;runs.length=0;const on=[new Uint8Array(n),new Uint8Array(n)];
 for(let i=0;i<n;i++){const k=KA[i];if(Math.abs(k)<.0150)continue;const d=Math.sign(k),w=on[d>0?1:0];let a=i,b=i;while(KA[mod(a-1)]*d>.007&&i-a<40)a--;while(KA[mod(b+1)]*d>.007&&b-i<40)b++;for(let j=a-5;j<=b+5;j++)w[mod(j)]=1}
 for(const h of[0,1]){const w=on[h];let o=0;while(o<n&&w[o])o++;if(o===n)continue;for(let j=0;j<n;){const i=mod(o+j);if(!w[i]){j++;continue}let c=0;while(j+c<n&&w[mod(o+j+c)])c++;const ice=BK[mod(i+(c>>1))]<.5;
   /* small gaps are closed, so a barrier never ends in the middle of a bend */
   const p=runs.at(-1);if(p&&p[0]===(h?-1:1)&&p[3]===ice&&i-(p[1]+p[2])>=0&&i-(p[1]+p[2])<8)p[2]=i+c-p[1];else runs.push([h?-1:1,i,c,ice]);j+=c}}
 for(const[d,i,c]of runs)for(let j=1;j<c-1;j++)RS[mod(i+j)]|=d>0?1:2}
const railAt=(i,l)=>RS[((i%N)+N)%N]&(l>0?1:2);
/* No crest may be sharp enough to throw a car at full speed, and no dip sharp enough to slam it: wherever the road bends too quickly up or down, the height is spread over its neighbours.
   What is left at top speed is a light moment over a crest, never a flight. */
const CREST=.0044,DIP=.0065;
function evenOut(){const n=N,w=DS*DS;for(let q=0;q<3000;q++){let bad=0;for(let i=0;i<n;i++){const a=(i+n-1)%n,b=(i+1)%n,k=(PY[a]-2*PY[i]+PY[b])/w,e=k<-CREST?k+CREST:k>DIP?k-DIP:0;if(e){const d=e*w*.25;PY[i]+=d*1.0;PY[a]-=d*.5;PY[b]-=d*.5;if(Math.abs(e)>2e-4)bad++}}if(!bad)break}}
function genTrack(){
 const c=route(TR,WSEED).c;L=c.getLength();N=Math.round(L/2);DS=L/N;for(const a of[PX,PZ,PY,TX,TZ,KA,VT,BK])a.length=0;
 const pt=c.getSpacedPoints(N).slice(0,N),n=N,mod=i=>((i%n)+n)%n;
 /* start on the straightest stretch */
 const cur=pt.map((_,i)=>{const a=pt[mod(i-4)],b=pt[i],d=pt[mod(i+4)];return Math.abs(wrapA(Math.atan2(d.z-b.z,d.x-b.x)-Math.atan2(b.z-a.z,b.x-a.x)))});
 let o=0,bv=1e9;for(let i=0;i<n;i+=2){let v=0;for(let j=-30;j<=42;j++)v+=cur[mod(i+j)]*(j<0?1.3:1);if(v<bv){bv=v;o=i}}
 for(let i=0;i<n;i++){const p=pt[mod(i+o)];PX.push(p.x);PZ.push(p.z)}
 const w=26,raw=PX.map((x,i)=>{const f=(i+o)/n;let y=TR.el?loopAt(TR.el,f)+(LAND.lake?0:7*fbm(x/170+4,PZ[i]/170,2)):16+34*fbm(x/300+4,PZ[i]/300,2);if(LAND.lake)y=lerp(LAND.lake.y+2.6+3*fbm(x/90,PZ[i]/90,2),LAND.lake.y,lakeAt(x,PZ[i]));return y}),ww=LAND.lake?9:w;
 for(let i=0;i<n;i++){let s=0;for(let j=-ww;j<=ww;j++)s+=raw[mod(i+j)];let y=s/(2*ww+1)+LAND.roll*Math.sin(i/n*Math.PI*2*Math.round(L/117))*sm(20,60,Math.min(i,n-i));
  for(const[f,h]of TR.crest||[]){let d=(((f-(i+o)/n)%1)+1.5)%1-.5;d*=L;y+=h*(d>0?Math.exp(-((d/21)**2)):Math.exp(-((d/11)**2)))}
  if(LAND.lake)y=lerp(y,LAND.lake.y,sm(.55,.95,lakeAt(PX[i],PZ[i])));PY.push(y);BK.push(LAND.lake?1-sm(.55,.95,lakeAt(PX[i],PZ[i])):1);
  const a=mod(i+1),b=mod(i-1),tx=PX[a]-PX[b],tz=PZ[a]-PZ[b],l=Math.hypot(tx,tz);TX.push(tx/l);TZ.push(tz/l)}
 evenOut();
 for(let i=0;i<n;i++){const a=mod(i+3),b=mod(i-3);KA.push((TX[b]*TZ[a]-TZ[b]*TX[a])/(6*DS))} /* + is a right-hander */
 setRails();
 /* fastest speed the corner ahead allows, braking included */
 for(let i=0;i<n;i++)VT.push(Math.min(VMAX*.97,Math.sqrt(LATG*GRIP()/Math.max(.001,Math.abs(KA[i])))));
 for(let i=2*n-1;i>=0;i--){const v=VT[(i+1)%n];VT[i%n]=Math.min(VT[i%n],Math.sqrt(v*v+2*STOP*GRIP()*DS))}}

/* ================= Height field: ridged peaks with the road carved in ================= */
const HALF=640,CELL=5,G=HALF*2/CELL+1,H=new Float32Array(G*G),D=new Float32Array(G*G),RI=new Int32Array(G*G),RY=new Float32Array(G*G),RW2=new Float32Array(G*G);
function genHeight(){D.fill(999);RY.fill(0);RW2.fill(0);
 for(let i=0;i<N;i++){const gx=Math.round((PX[i]+HALF)/CELL),gz=Math.round((PZ[i]+HALF)/CELL),r=24;
  for(let z=Math.max(0,gz-r);z<=Math.min(G-1,gz+r);z++)for(let x=Math.max(0,gx-r);x<=Math.min(G-1,gx+r);x++){const a=x*CELL-HALF-PX[i],b=z*CELL-HALF-PZ[i],d2=a*a+b*b,k=z*G+x,d=Math.sqrt(d2),w=1/((d2+60)*(d2+60));RY[k]+=w*PY[i];RW2[k]+=w;if(d<D[k]){D[k]=d;RI[k]=i}}}
 const{peaks,rough,open,lake}=LAND,edge=TR.id==='gobi'?26:95;
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){const x=i*CELL-HALF,z=j*CELL-HALF,k=j*G+i,d=D[k];
  const wx=x+58*noise(x/150+20,z/150),wz=z+58*noise(x/150,z/150+20); /* domain warp: noise bends the noise */
  let peak=8+peaks*(118*Math.pow(ridged(wx/250+3,wz/250+8,5,rough),1.9)+(8+rough*18)*fbm(wx/70,wz/70))+edge*sm(430,640,Math.hypot(x/1.12,z));
  const m=lake?lakeAt(x,z):0;if(lake)peak=lerp(lake.y+.5+(peak-4)*sm(.0,.5,1-m),lake.y,sm(.35,.75,m));
  const bank=d>RW+3.7?1.15*Math.exp(-((d-RW-8.2)**2)/9)+Math.max(0,d-RW-8.7)*.11+noise(x/9,z/9)*.5*sm(RW+6.7,RW+14.7,d):0;
  peak=peak>95?95+(peak-95)*.62:peak;
  H[k]=d>900?peak:lerp(d<11?PY[RI[k]]+bank*(1-m):RY[k]/RW2[k]+bank*(1-m),peak,sm(17,open,d))}
 /* loose rock slides until no slope is steeper than a cliff should be */
 for(let q=0;q<7;q++)for(let j=1;j<G-1;j++)for(let i=1;i<G-1;i++){const k=j*G+i;if(D[k]<21)continue;for(const o of[1,G,-1,-G]){const e=H[k]-H[k+o];if(e>8.8&&D[k+o]>=21){const m=(e-8.8)*.26;H[k]-=m;H[k+o]+=m}}}
 /* crags and gullies on the high slopes */
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){const k=j*G+i,x=i*CELL-HALF,z=j*CELL-HALF,w=sm(34,100,D[k])*sm(24,70,H[k]);if(w>.01)H[k]+=w*peaks*((ridged(x/52+30,z/52,3,.55)-.52)*17+(ridged(x/19,z/19+30,2,.5)-.45)*4)}}
const terr=(x,z)=>{x=clamp((x+HALF)/CELL,0,G-1.01);z=clamp((z+HALF)/CELL,0,G-1.01);const i=x|0,j=z|0,k=j*G+i,u=x-i,a=H[k]+(H[k+1]-H[k])*u;return a+(H[k+G]+(H[k+G+1]-H[k+G])*u-a)*(z-j)};
/* locate a point on the track, searching near the last known sample (or everywhere) */
function locate(x,z,hint,R=14){let b=0,bd=1e9;if(hint<0){for(let i=0;i<N;i++){const d=(x-PX[i])**2+(z-PZ[i])**2;if(d<bd){bd=d;b=i}}}else for(let q=-R;q<=R;q++){const i=(hint+q+N)%N,d=(x-PX[i])**2+(z-PZ[i])**2;if(d<bd){bd=d;b=i}}
 const ax=x-PX[b],az=z-PZ[b];return{i:b,s:b*DS+ax*TX[b]+az*TZ[b],l:-ax*TZ[b]+az*TX[b]}}
/* billowed noise: round pillows of snow split by soft creases */
const lumps=(x,z)=>{const u=x+noise(x/5,z/5+9)*1.6,v=z+noise(x/5+9,z/5)*1.6;return 1.3*Math.pow(Math.abs(noise(u/2.9,v/2.9)),.75)+.42*Math.pow(Math.abs(noise(u/1.25+5,v/1.25)),.8)};
/* height at offset l from a road of height ry; bk 1 = deep snowbanks, 0 = open lake ice with a low ploughed rim */
function surf(x,z,l,ry,bk){const a=Math.abs(l);if(a<RW)return ry+.02;let y=0,i=0;
 if(bk>.01)y=lerp(ry+.02+.85*LAND.bank*sm(RW,RW+2.3,a),Math.max(ry-.4,terr(x,z))+.12,sm(RW+3.2,RW+10.7,a))+LAND.lump*lumps(x,z)*sm(RW+.2,RW+3.1,a)*(1-.75*sm(RW+7.7,RW+14.7,a));
 if(bk<.99)i=ry+.02+.4*Math.exp(-(((a-RW-1.2)/.72)**2))*(.72+.7*Math.abs(noise(x/1.7,z/1.7)))+.34*Math.max(0,noise(x/13,z/19)-.12)*sm(RW+2,RW+6,a);
 return bk>.99?y:bk<.01?i:lerp(i,y,bk)}
const ground=(x,z,q)=>surf(x,z,q.l,at(PY,q.s),at(BK,q.s));
/* what the wheels stand on: a car ploughs through the loose pillows and rides on the even, packed layer under them */
function ride(x,z,l,ry,bk){const a=Math.abs(l);if(a<RW)return ry+.02;let y=0,i=0;
 if(bk>.01)y=lerp(ry+.02+.46*LAND.bank*sm(RW,RW+3.2,a),Math.max(ry-.4,terr(x,z))-.08,sm(RW+3.2,RW+10.7,a))+LAND.lump*.32*sm(RW+.5,RW+3.6,a)*(1-.75*sm(RW+7.7,RW+14.7,a));
 if(bk<.99)i=ry+.02+.13*Math.exp(-(((a-RW-1.2)/.95)**2))+.34*Math.max(0,noise(x/13,z/19)-.12)*sm(RW+2,RW+6,a);
 return bk>.99?y:bk<.01?i:lerp(i,y,bk)}
const under=(x,z,q)=>ride(x,z,q.l,at(PY,q.s),at(BK,q.s));
