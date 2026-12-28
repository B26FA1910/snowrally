/* ================= Painted plant atlas: every needle and twig is a stroke ================= */
const TREE=cvs(2048,1024,c=>{const r=rng(77),line=(x,y,a,l)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()};
 const need=(x,y,a,l,k)=>{const v=clamp(k,0,1.15)*(.8+r()*.4);c.strokeStyle=`rgb(${18+v*62|0},${30+v*66|0},${27+v*42|0})`;line(x,y,a,l)};
 const snow=(x,y,rx,ry,a,o)=>{const b=r();c.fillStyle=`rgba(${184+b*50|0},${194+b*46|0},${212+b*36|0},${o})`;c.beginPath();c.ellipse(x,y,rx,ry,a,0,7);c.fill()};
 const cell=(x,y,w,h,f)=>{c.save();c.beginPath();c.rect(x+2,y+1,w-4,h-2);c.clip();c.translate(x,y);f(w,h);c.restore()};
 /* two spruces: boughs fan around the trunk, back ones first and darker, fingers of needles hanging from each */
 for(const[x0,wd,lv,load]of[[0,.47,44,.75],[384,.385,52,.55]])cell(x0,0,384,1024,(w)=>{const cx=w/2;c.fillStyle='#33291f';c.beginPath();c.moveTo(cx-9,1024);c.lineTo(cx-1,16);c.lineTo(cx+1,16);c.lineTo(cx+9,1024);c.fill();
  for(let q=0;q<lv;q++){const f=q/(lv-1),y0=lerp(948,24,Math.pow(f,.94)),R=(Math.pow(1-f,.82)*w*wd+6)*(.78+r()*.36),n=7+Math.round((1-f)*5),bs=[];
   for(let b=0;b<n;b++){const az=(b+r()*.8)/n*Math.PI*2;bs.push([Math.cos(az),Math.sin(az)])}bs.sort((a,b)=>a[1]-b[1]);
   for(const[ux,dz]of bs){const ex=ux*R*(.8+r()*.35),dr=R*(.16+.16*r())+Math.max(0,dz)*R*.2,lift=R*.10*(.5+r()),y1=y0+(r()-.5)*12+dz*5,m=5+Math.hypot(ex,dr)/5.2|0,sh=.34+.26*dz,sg=Math.sign(ex)||1;
    const pt=t=>[cx+ex*t,y1-lift*Math.sin(Math.min(1,t*1.4)*Math.PI*.8)+dr*Math.pow(t,1.7)];
    c.strokeStyle='#2b221b';c.lineWidth=1.6;c.beginPath();for(let i=0;i<=m;i++)c.lineTo(...pt(i/m));c.stroke();
    for(let i=0;i<=m;i++){const t=i/m,[x,y]=pt(t),fl=(5+15*Math.sin(Math.min(1,t*1.25+.12)*Math.PI*.9))*(1.12-f*.55);c.lineWidth=1.45;
     for(let j=0;j<5;j++){const a=Math.PI/2+(r()-.5)*1.7-sg*(.25+.35*t),l=fl*(.5+r()*.75);need(x+(r()-.5)*5,y+(r()-.3)*3,a,l,sh+t*.42);if(j<2)need(x+(r()-.5)*4+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5,a+(r()-.5)*1.5,l*.5,sh+t*.55)}
     for(let j=0;j<2;j++)need(x,y,sg>0?-.2+r()*.7:Math.PI+.2-r()*.7,6+r()*6,sh+.3+t*.4)}
    if(r()<load+dz*.2)for(let i=1;i<=m;i++){const t=i/m;if(r()<.62){const[x,y]=pt(t),[x2,y2]=pt(Math.max(0,t-.1));snow(x,y-2.5,3+r()*5.5*(1.1-f*.5),1.3+r()*2.3,Math.atan2(y-y2,x-x2),.5+r()*.5)}}}}});
 /* needle boughs seen flat */
 for(const y0 of[0,480])cell(768,y0,256,480,(w,h)=>{c.strokeStyle='#3b2f26';c.lineWidth=5;c.beginPath();c.moveTo(128,h);c.lineTo(128,14);c.stroke();
  for(let q=0;q<60;q++){const f=q/59,y=h-8-f*(h-26),l=(Math.sin(Math.min(1,f*2.4+.25)*1.57)*(1-f*.86)*112+8)*(.7+r()*.4),sd=q%2?1:-1,a=-Math.PI/2+sd*(1.05-f*.35);
   for(let i=0;i<l;i+=2.8){const x=128+Math.cos(a)*i,yy=y+Math.sin(a)*i;c.lineWidth=1.6;for(const e of[1,-1])need(x,yy,a+e*(.7+r()*.45),7+r()*8,.2+i/l*.7)}
   if(r()<.62)for(let i=6;i<l;i+=5)if(r()<.62)snow(128+Math.cos(a)*i,y+Math.sin(a)*i,3+r()*5,2+r()*3,a,.5+r()*.45)}});
 cell(768,960,256,64,()=>{for(let i=0;i<700;i++){c.fillStyle=['#43372e','#2f2721','#5a4b40','#3b322b'][i%4];c.fillRect(r()*256,r()*64,2+r()*4,8+r()*30)}});
 /* larch and birch, bare in winter */
 const twig=(x,y,a,l,w,d,k)=>{let X=x,Y=y,A=a;const n=Math.max(3,l/9|0);for(let i=0;i<n;i++){const t=i/n;c.strokeStyle=k(t,d);c.lineWidth=Math.max(1.15,w*(1-t*.75));const q=l/n;c.beginPath();c.moveTo(X,Y);X+=Math.cos(A)*q;Y+=Math.sin(A)*q;c.lineTo(X,Y);c.stroke();if(r()<.2&&w>1.2){snow(X,Y-w*.6-.4,q*.5,.7+w*.28,A,.6)}A+=(r()-.5)*.28;
   if(d&&t>.12&&r()<.86)twig(X,Y,A+(r()<.5?1:-1)*(.45+r()*.5),l*(1-t)*(.38+r()*.3)+6,w*.55,d-1,k)}};
 cell(1024,0,384,1024,w=>{const cx=w/2,k=(t,d)=>`rgb(${[126,108,84][2-d]+r()*30|0},${[104,86,66][2-d]+r()*24|0},${[78,64,52][2-d]+r()*18|0})`;for(let i=0;i<200;i++){const y=1024-i*5,q=1-i/205;c.fillStyle=`rgb(${66+r()*26|0},${50+r()*18|0},${40+r()*12|0})`;c.fillRect(cx-9*q,y-6,18*q+1,7)}
  for(let i=0;i<56;i++){const f=i/55,y=lerp(880,30,f),L0=(Math.pow(1-f,.8)*165+12)*(.7+r()*.45),s=i%2?1:-1;twig(cx,y,s>0?-.18-r()*.35+.25*(1-f):Math.PI+.18+r()*.35-.25*(1-f),L0,3.4*(1-f)+1.2,2,k)}});
 cell(1408,0,384,1024,w=>{const cx=w/2,k=(t,d)=>d>1?`rgb(${150+r()*50|0},${146+r()*46|0},${142+r()*40|0})`:`rgb(${84+r()*34|0},${54+r()*20|0},${50+r()*16|0})`;
  for(let i=0;i<34;i++){const f=i/33,y=lerp(800,70,f),s=i%2?1:-1;twig(cx+Math.sin(y/170)*9,y,-Math.PI/2+s*(.95-f*.55+r()*.25),(1-f)*250+50,4.6*(1-f)+1.6,2,k)}
  for(let i=0;i<256;i++){const y=1024-i*4,q=1-i/270,x=cx+Math.sin(y/170)*9*Math.min(1,(1024-y)/200);c.fillStyle=`rgb(${198+r()*36|0},${196+r()*34|0},${192+r()*32|0})`;c.fillRect(x-9*q,y-4,18*q,5);if(r()<.22){c.fillStyle='#2c2826';c.fillRect(x-9*q+r()*8*q,y-2,(4+r()*9)*q,2.4)}}});
 /* dry grass and steppe shrub */
 cell(1792,0,256,512,(w,h)=>{for(let i=0;i<150;i++){const x=w/2+(r()-.5)*70,l=170+r()*270,b=(r()-.5)*1.1,v=r();c.strokeStyle=`rgb(${128+v*74|0},${100+v*60|0},${58+v*40|0})`;c.lineWidth=2+r()*2.2;c.beginPath();c.moveTo(x,h);c.quadraticCurveTo(x+b*40,h-l*.6,x+b*150,h-l*(.8+r()*.2));c.stroke();if(v>.7)for(let j=0;j<7;j++)line(x+b*(150-j*9),h-l*.95+j*9,-1.2+r()*2,8)}});
 cell(1792,512,256,512,(w,h)=>{const k=(t,d)=>`rgb(${96+d*14+r()*34|0},${78+d*10+r()*26|0},${60+d*6+r()*18|0})`;for(let i=0;i<26;i++)twig(w/2+(r()-.5)*36,h,-Math.PI/2+(r()-.5)*1.9,190+r()*200,5.5,2,k)})});TREE.anisotropy=8;TREE.keep=1;
const uvR={A:[.002,.1855,0,1],B:[.1895,.373,0,1],t1:[.377,.499,.533,.998],t2:[.377,.499,.064,.529],bark:[.385,.49,.004,.055],larch:[.502,.6855,0,1],birch:[.6895,.873,0,1],grass:[.877,.998,.502,1],shrub:[.877,.998,0,.498]};
class Leafer{constructor(){this.p=[];this.n=[];this.u=[];this.i=[]}
 v(x,y,z,a,b,c,U0,V0){const l=Math.hypot(a,b,c)||1;this.p.push(x,y,z);this.n.push(a/l,b/l,c/l);this.u.push(U0,V0);return this.p.length/3-1}
 /* crossed full-height pictures */
 planes(R,w,h,n,sink=.03,a0=.3){for(let i=0;i<n;i++){const a=i/n*Math.PI+a0,cx=Math.cos(a),cz=Math.sin(a),q=[];for(const[sx,y]of[[-1,0],[1,0],[1,1],[-1,1]])q.push(this.v(cx*sx*w/2,y*h-h*sink,cz*sx*w/2,cx*sx*.9-cz*.25,.55,cz*sx*.9+cx*.25,sx<0?R[0]:R[1],lerp(R[2],R[3],y)));this.i.push(q[0],q[1],q[2],q[0],q[2],q[3])}}
 trunk(r0,r1,h){const B=uvR.bark;for(let i=0;i<=7;i++){const a=i/7*Math.PI*2,c=Math.cos(a),s=Math.sin(a);this.v(c*r0,-.4,s*r0,c,.1,s,lerp(B[0],B[1],i/7),B[2]);this.v(c*r1,h,s*r1,c,.1,s,lerp(B[0],B[1],i/7),B[3]);if(i){const k=this.p.length/3;this.i.push(k-4,k-3,k-2,k-3,k-1,k-2)}}}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setIndex(this.i);return g}}
function spruce(v,H0,near,sd){const r=rng(sd),m=new Leafer(),wd=H0*.375*(v==='A'?1.05:.98);m.planes(uvR[v],wd,H0,near?3:2);
 if(near){m.trunk(.24,.05,H0*.8);const lv=13;for(let q=0;q<lv;q++){const f=q/(lv-1),y=lerp(H0*.09,H0*.9,f),len=(Math.pow(1-f,.82)*H0*(v==='A'?.205:.165)+.3),k=f>.85?3:5,o=r()*6;
   for(let b=0;b<k;b++){const a=o+b/k*Math.PI*2+(r()-.5)*.5,cx=Math.cos(a),cz=Math.sin(a),l=len*(.85+r()*.35),w=l*.36+.16,ro=(r()<.5?-1:1)*(.35+r()*.75),X=-cz*Math.cos(ro),Y=Math.sin(ro),Z=cx*Math.cos(ro),dr=l*(.28+r()*.2),y0=y+(r()-.5)*.35,T1=uvR[r()<.5?'t1':'t2'],id=[];
    for(let j=0;j<3;j++){const t=j/2;for(const e of[-1,1])id.push(m.v(cx*l*t+X*w*e,y0+l*.1*t-dr*t*t+Y*w*e,cz*l*t+Z*w*e,cx*.8,.65,cz*.8,e<0?T1[0]:T1[1],lerp(T1[2],T1[3],t)))}
    for(let j=0;j<2;j++){const z=id[j*2],y2=id[j*2+1],x2=id[j*2+2],w2=id[j*2+3];m.i.push(z,y2,x2,y2,w2,x2)}}}}
 return m.geo()}
const bare=(R,H0,near)=>{const m=new Leafer();m.planes(R,H0*.375*1.12,H0,near?4:2,.02);if(near)m.trunk(.17,.04,H0*.7);return m.geo()};
const tuft=(R,w,h)=>{const m=new Leafer();m.planes(R,w,h,3,.06);return m.geo()};
const PLANTS=[[spruce('A',12,1,3),spruce('A',12,0,3),12,2.1],[spruce('B',15,1,8),spruce('B',15,0,8),15,2.1],[spruce('A',9.5,1,5),spruce('A',9.5,0,5),9.5,1.8],[bare(uvR.larch,14,1),bare(uvR.larch,14,0),14,1.5],[bare(uvR.birch,10.5,1),bare(uvR.birch,10.5,0),10.5,1.5]];
const GRASS=tuft(uvR.grass,.9,1),SHRUB=tuft(uvR.shrub,1.5,1.3);
const lumpy=(d,a,b,k=1,cr=70)=>{const g=new T.IcosahedronGeometry(1,d),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),e=1+a*noise(x*1.3+y*1.7+5*k,z*1.4-y*1.1)+b*noise(x*3.7+y*3,z*3.9+y*k);p.setXYZ(i,x*e,y*e,z*e)}g.setAttribute('normal',new T.Float32BufferAttribute(creased(p.array,cr),3));return g};
const ROCKG=lumpy(2,.34,.1),CLODG=lumpy(1,.4,.25,3);

/* ================= Scatter: forest, rocks, snow clods, grass, camps ================= */
let camps=[],smokes=[];
function genScatter(){bins.length=shades.length=smokes.length=0;
 const tm=once('tree',()=>fx(new T.MeshLambertMaterial({map:TREE,alphaTest:.42,side:T.DoubleSide}),'tree'));
 const rm=once('rock',()=>fx(new T.MeshLambertMaterial({color:'#e9edf3'}),'rock')),cm=once('clod',()=>fx(new T.MeshLambertMaterial({color:'#dfe5ee'}),'thing',{vert:'inst'}));
 const surfY=(x,z,i,l)=>Math.abs(l)<RW+14?surf(x,z,l,PY[i],BK[i]):terr(x,z);
 const B=new Map(),SZ=80,put=(t,x,z,v)=>{const k=t+'|'+Math.floor(x/SZ)+','+Math.floor(z/SZ);(B.get(k)||B.set(k,[]).get(k)).push(v)};
 const spot=(i,l)=>{const x=PX[i]-TZ[i]*l,z=PZ[i]+TX[i]*l,gx=Math.round((x+HALF)/CELL),gz=Math.round((z+HALF)/CELL);if(gx<1||gz<1||gx>G-2||gz>G-2)return null;const k=gz*G+gx;return{x,z,i,l,d:D[k],lake:lakeAt(x,z),sl:Math.hypot(H[k+1]-H[k-1],H[k+G]-H[k-G])/(2*CELL)}};
 const free=p=>{for(const c of camps)if((c.x-p.x)**2+(c.z-p.z)**2<c.r*c.r)return false;return p.lake<.2};
 const mix=LAND.mix,kind=()=>{const q=rnd();return q<mix[0]?[0,1,2][rnd()*3|0]:q<mix[0]+mix[1]?3:4};
 const tree=(p,k)=>{const t=kind(),y=surfY(p.x,p.z,p.i,p.l)-.25;put(t,p.x,p.z,[p.x,y,p.z,k]);shades.push([p.x,p.z,PLANTS[t][2]*k,PLANTS[t][3]*k,t>2?.42:.95])};
 const den=LAND.trees,n0=RW+7.9;
 genCamps(spot,surfY);
 /* a wall of forest lining both sides of the road */
 for(const sd of[1,-1])for(let s=0;s<L;s+=(2.6+rnd()*2.6)/Math.max(.05,den)){const p=spot(Math.floor(s/DS)%N,sd*(n0+rnd()*7));if(p&&p.d>n0-.6&&p.sl<1.2&&free(p))tree(p,.6+rnd()*.75)}
 /* knee-high saplings poking out of the snowbank */
 for(let q=0;q<260*Math.min(1,den);q++){const p=spot(rnd()*N|0,(rnd()<.5?-1:1)*(RW+5.2+rnd()*5));if(p&&p.d>RW+4.7&&free(p))tree(p,.14+rnd()*.18)}
 /* forest behind, thinned into clearings by noise */
 for(let q=0;q<7600*den;q++){const l=(rnd()<.5?-1:1)*(RW+11.7+Math.pow(rnd(),1.5)*88),p=spot(rnd()*N|0,l);if(!p||p.d<RW+10.7||p.sl>1||!free(p)||noise(p.x/55+7,p.z/55)<-.3+Math.abs(l)*.004)continue;const up=Math.max(0,surfY(p.x,p.z,p.i,p.l)-PY[p.i]);if(up>24+rnd()*34)continue;tree(p,(.75+rnd()*.7)*(1-.55*Math.min(1,up/55)))}
 for(let q=0;q<560;q++){const i=rnd()*N|0,l=(rnd()<.5?-1:1)*(RW+3.3+Math.pow(rnd(),1.8)*44),p=spot(i,l);if(!p||p.d<RW+2.7||i<30||i>N-30||!free(p))continue;const k=(Math.abs(l)>RW+8.7?.7+rnd()*2:.45+rnd()*.65);put('r',p.x,p.z,[p.x,surfY(p.x,p.z,i,l)+k*.3,p.z,k]);if(Math.abs(l)<RW+8.7)rocks.push([p.x,p.z,k])}
 /* clods thrown up by the plough, dry grass showing through */
 for(let q=0;q<L*1.5;q++){const i=rnd()*N|0,l=(rnd()<.5?-1:1)*(RW+.15+Math.pow(rnd(),1.6)*3.4),p=spot(i,l);if(!p)continue;const k=.07+Math.pow(rnd(),3)*.3;put('c',p.x,p.z,[p.x,surfY(p.x,p.z,i,l)+k*.25,p.z,k])}
 for(let q=0;q<(LAND.shrubs?3400:900);q++){const i=rnd()*N|0,l=(rnd()<.5?-1:1)*(RW+2.4+Math.pow(rnd(),1.5)*(LAND.shrubs?70:16)),p=spot(i,l);if(!p||p.d<RW+2||p.sl>.9||!free(p))continue;put(LAND.shrubs&&rnd()<.5?'s':'g',p.x,p.z,[p.x,surfY(p.x,p.z,i,l)-.08,p.z,.45+rnd()*.75])}
 for(const[k,a]of B){const t=k.split('|')[0],T0={r:ROCKG,c:CLODG,g:GRASS,s:SHRUB}[t],P0=T0?null:PLANTS[t],mat={r:rm,c:cm}[t]||tm,hi=new T.InstancedMesh(T0||P0[0],mat,a.length),lo=P0?new T.InstancedMesh(P0[1],tm,a.length):null,flat=t==='r'||t==='c';let X=0,Z=0;
  a.forEach(([x,y,z,s],i)=>{X+=x/a.length;Z+=z/a.length;QQ.setFromEuler(EU.set((rnd()-.5)*(flat?.5:.08),rnd()*6.3,(rnd()-.5)*(flat?.5:.08)));M4.compose(V.set(x,y,z),QQ,flat?W.set(s*(1+rnd()*.5),s*(.6+rnd()*.35),s):W.set(s,s*(.88+rnd()*.35),s));hi.setMatrixAt(i,M4);
   if(!flat){const q=.85+rnd()*.5;hi.setColorAt(i,tc.setRGB(q*(.95+rnd()*.12),q,q*(.94+rnd()*.1)))}});
  hi.receiveShadow=true;WG.add(hi);if(t!=='c')casters.push(hi);if(lo){lo.instanceMatrix=hi.instanceMatrix;lo.instanceColor=hi.instanceColor;WG.add(lo)}
  bins.push({hi,lo,X,Z,far:{r:240,c:-1,g:80,s:130}[t]||0})}}
/* detailed plants close by, simple ones far off, clods only underfoot */
function lod(){const x=cam.position.x,z=cam.position.z;for(const b of bins){const d=Math.hypot(b.X-x,b.Z-z);b.hi.visible=d<(b.far<0?QL.clods:b.far||NEAR);if(b.lo)b.lo.visible=d>=NEAR&&d<720}}
