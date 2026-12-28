/* ================= World building ================= */
const casters=[],rocks=[],wires=[],bins=[],M4=new T.Matrix4(),QQ=new T.Quaternion(),V=new T.Vector3(),W=new T.Vector3(),EU=new T.Euler(),tc=new T.Color(),WG=new T.Group();S.add(WG);
function cvs(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
/* small mesh writer: flat faces with a colour each */
const col=new T.Color();
class Mesher{
 constructor(){this.p=[];this.c=[]}
 tri(a,b,c,k){this.p.push(...a,...b,...c);col.set(k);for(let i=0;i<3;i++)this.c.push(col.r,col.g,col.b)}
 quad(a,b,c,d,k){this.tri(a,b,c,k);this.tri(a,c,d,k)}
 /* frustum between two rectangles: [half width, front z, rear z] */
 fr(y0,y1,[x0,f0,r0],[x1,f1,r1],k,ox=0){
  const A=[ox-x0,y0,r0],B=[ox+x0,y0,r0],C=[ox+x0,y0,f0],D=[ox-x0,y0,f0],E=[ox-x1,y1,r1],F=[ox+x1,y1,r1],G=[ox+x1,y1,f1],H=[ox-x1,y1,f1];
  this.quad(A,B,F,E,k);this.quad(B,C,G,F,k);this.quad(C,D,H,G,k);this.quad(D,A,E,H,k);this.quad(E,F,G,H,k);this.quad(D,C,B,A,k)}
 box(x,y,z,w,h,l,k){this.fr(y-h/2,y+h/2,[w/2,z-l/2,z+l/2],[w/2,z-l/2,z+l/2],k,x)}
 geo(g,k){g=g.index?g.toNonIndexed():g;const p=g.attributes.position.array;for(let i=0;i<p.length;i++)this.p.push(p[i]);col.set(k);for(let i=0;i<p.length/3;i++)this.c.push(col.r,col.g,col.b)}
 build(crease=35){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('normal',new T.Float32BufferAttribute(creased(this.p,crease),3));return g}
}
/* smooth across shallow angles, sharp across real edges */
function creased(p,deg){const n=p.length/9,fn=new Float32Array(n*3),out=new Float32Array(p.length),cs=Math.cos(deg*Math.PI/180),map=new Map();
 for(let i=0;i<n;i++){const o=i*9,ax=p[o+3]-p[o],ay=p[o+4]-p[o+1],az=p[o+5]-p[o+2],bx=p[o+6]-p[o],by=p[o+7]-p[o+1],bz=p[o+8]-p[o+2];fn[i*3]=ay*bz-az*by;fn[i*3+1]=az*bx-ax*bz;fn[i*3+2]=ax*by-ay*bx}
 for(let v=0;v<n*3;v++){const o=v*3,k=Math.round(p[o]*2000)+'_'+Math.round(p[o+1]*2000)+'_'+Math.round(p[o+2]*2000);let a=map.get(k);if(!a)map.set(k,a=[]);a.push(v/3|0)}
 for(let v=0;v<n*3;v++){const o=v*3,f=(v/3|0)*3,k=Math.round(p[o]*2000)+'_'+Math.round(p[o+1]*2000)+'_'+Math.round(p[o+2]*2000),l=Math.hypot(fn[f],fn[f+1],fn[f+2])||1;let x=0,y=0,z=0;
  for(const t of map.get(k)){const q=t*3,m=Math.hypot(fn[q],fn[q+1],fn[q+2])||1;if((fn[q]*fn[f]+fn[q+1]*fn[f+1]+fn[q+2]*fn[f+2])/(l*m)>=cs){x+=fn[q];y+=fn[q+1];z+=fn[q+2]}}
  const m=Math.hypot(x,y,z)||1;out[o]=x/m;out[o+1]=y/m;out[o+2]=z/m}
 return out}

/* ---- terrain chunks, the paper wire grid, and far ranges on the horizon ---- */
function genTerrain(){const mat=once('land',()=>fx(new T.MeshLambertMaterial({color:'#eef1f6'}),'land'));
 const wm=once('wire',()=>new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:GL+'varying float a;void main(){vec3 p=position;float m=mm(p.xz);p.y=mix(paper(p.xz),p.y,m)+.12;vec4 v=modelViewMatrix*vec4(p,1.);a=(1.-m)*.62*exp(-pow(length(v.xyz)*.0034,2.));gl_Position=projectionMatrix*v;}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.07,.16,.27,a);}'}));
 const Q=32,nx=new Float32Array(G*G),nz=new Float32Array(G*G),low=RW+9.7;
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){const k=j*G+i;nx[k]=(H[j*G+Math.max(0,i-1)]-H[j*G+Math.min(G-1,i+1)])/(2*CELL);nz[k]=(H[Math.max(0,j-1)*G+i]-H[Math.min(G-1,j+1)*G+i])/(2*CELL)}
 for(let cz=0;cz<G-1;cz+=Q)for(let cx=0;cx<G-1;cx+=Q){const p=[],n=[],ix=[],li=[],w=Math.min(Q,G-1-cx),h=Math.min(Q,G-1-cz);
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const q=(cz+j)*G+cx+i,l=Math.hypot(nx[q],1,nz[q]);
   p.push((cx+i)*CELL-HALF,H[q]-(D[q]<low?1.7:0),(cz+j)*CELL-HALF);n.push(nx[q]/l,1/l,nz[q]/l);
   if(i<w&&j<h){const o=j*(w+1)+i;(i+j)%2?ix.push(o,o+w+1,o+1,o+1,o+w+1,o+w+2):ix.push(o,o+w+1,o+w+2,o,o+w+2,o+1);li.push(o,o+1,o,o+w+1)}}
  const g=new T.BufferGeometry(),pa=new T.Float32BufferAttribute(p,3);g.setAttribute('position',pa);g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);
  const m=new T.Mesh(g,mat);m.receiveShadow=true;WG.add(m);
  const lg=new T.BufferGeometry();lg.setAttribute('position',pa);lg.setIndex(li);const ln=new T.LineSegments(lg,wm);WG.add(ln);wires.push(ln)}
 /* horizon ring */
 const p=[],c=[],ix=[],A=150,B=9,pk=LAND.peaks,snow=new T.Color('#e8edf4'),rock=new T.Color('#5d646e');
 for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const a=i/A*Math.PI*2,r=lerp(690,1420,j/B),x=Math.cos(a)*r,z=Math.sin(a)*r,b=Math.sin(j/B*Math.PI*.62),y=10+b*(60+250*Math.min(1.1,pk+.2)*Math.pow(ridged(x/560+7,z/560+2,4,.40),1.25));p.push(x,j?y:-30,z);
  tc.copy(snow).lerp(rock,clamp(sm(.25,.62,.5+noise(x/60,z/60)*.6+noise(x/21,y/16)*.35-.12)*sm(20,60,y),0,.85));c.push(tc.r,tc.g,tc.b);if(i<A&&j<B){const o=j*(A+1)+i;ix.push(o,o+1,o+A+1,o+1,o+A+2,o+A+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,once('ring',()=>fx(new T.MeshLambertMaterial({vertexColors:true}),'plain',{vert:'far'})));m.frustumCulled=false;WG.add(m)}
VERT.far='vec3 transformed=position;transformed.y*=smoothstep(1.4,3.2,uM);';

/* turn the sun until a good part of the road is lit: low light needs both sunny and shaded stretches */
function pickSun(l){const el=l.sv[1]/Math.hypot(...l.sv),c=Math.sqrt(1-el*el),a0=Math.atan2(l.sv[2],l.sv[0]),want=l.lit||.62;let best=null;
 for(let k=0;k<16;k++){const a=a0+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/8,dx=Math.cos(a)*c,dz=Math.sin(a)*c;let n=0,m=0;for(let i=0;i<N;i+=7){m++;let ok=1;for(let d=14;d<430&&ok;d*=1.17)if(terr(PX[i]+dx*d,PZ[i]+dz*d)>PY[i]+el*d)ok=0;n+=ok}
  const s=Math.abs(n/m-want)+k*.006;if(!best||s<best.s)best={s,v:[dx,el,dz],f:n/m}}
 l.lf=best.f;SUN.set(...best.v).normalize();sx.crossVectors(new T.Vector3(0,1,0),SUN).normalize();sy.crossVectors(SUN,sx);U.uSD.value.copy(SUN)}
/* ---- baked light: where hills shade the ground, and how open the sky is ---- */
const LMA=new Uint16Array(G*G*2),LMT=new T.DataTexture(LMA,G,G,T.RGFormat,T.HalfFloatType);LMT.magFilter=LMT.minFilter=T.LinearFilter;U.uLM.value=LMT;
function genLight(){const X=SUN.x,Z=SUN.z,xm=Math.abs(X)>=Math.abs(Z),d=Math.sign(xm?X:Z)||1,ra=xm?Z/Math.abs(X):X/Math.abs(Z),drop=CELL*Math.hypot(1,ra)*SUN.y/Math.hypot(X,Z),hs=new Float32Array(G*G).fill(-400);
 for(let n=1;n<G;n++){const i=d>0?G-1-n:n,pi=i+d;for(let j=0;j<G;j++){const q=clamp(j+ra,0,G-1.001),a=Math.floor(q),f=q-a,A=xm?a*G+pi:pi*G+a,B=xm?A+G:A+1,h=H[A]+(H[B]-H[A])*f,s=hs[A]+(hs[B]-hs[A])*f;hs[xm?j*G+i:i*G+j]=Math.max(h,s)-drop}}
 const b=new Float32Array(G*G),t=new Float32Array(G*G),r=8;
 for(let j=0;j<G;j++){let s=0;for(let i=-r;i<=r;i++)s+=H[j*G+clamp(i,0,G-1)];for(let i=0;i<G;i++){t[j*G+i]=s/(2*r+1);s+=H[j*G+Math.min(G-1,i+r+1)]-H[j*G+Math.max(0,i-r)]}}
 for(let i=0;i<G;i++){let s=0;for(let j=-r;j<=r;j++)s+=t[clamp(j,0,G-1)*G+i];for(let j=0;j<G;j++){b[j*G+i]=s/(2*r+1);s+=t[Math.min(G-1,j+r+1)*G+i]-t[Math.max(0,j-r)*G+i]}}
 for(let k=0;k<G*G;k++){LMA[k*2]=T.DataUtils.toHalfFloat(hs[k]);LMA[k*2+1]=T.DataUtils.toHalfFloat(clamp(1.04-(b[k]-H[k])*.022,.55,1.1))}LMT.needsUpdate=true}
/* tree shadows from above: red = shade along the sun, green = darkness at the foot */
const TMC=document.createElement('canvas');TMC.width=TMC.height=1024;const TMT=new T.CanvasTexture(TMC);TMT.flipY=false;TMT.anisotropy=4;U.uTM.value=TMT;const shades=[];
const spr=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const SPR=[spr(32,64,c=>{for(let i=0;i<14;i++){c.globalAlpha=.10;c.fillStyle='rgb(60,255,255)';c.beginPath();const w=15-i;c.moveTo(16-w,0);c.lineTo(16+w,0);c.lineTo(16+w*.15,63-i*1.5);c.lineTo(16-w*.15,63-i*1.5);c.fill()}}),
 spr(32,32,c=>{const g=c.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,110,255,.75)');g.addColorStop(.45,'rgba(255,130,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,32,32)})];
function genTreeMap(){const c=TMC.getContext('2d'),k=1024/1280,a=Math.atan2(SUN.x,-SUN.z),tan=SUN.y/Math.hypot(SUN.x,SUN.z);c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.fillStyle='#fff';c.fillRect(0,0,1024,1024);c.globalCompositeOperation='multiply';
 for(const[x,z,h,w,e]of shades){const l=Math.min(h/tan,58)*k,u=(x+640)*k,v=(z+640)*k;c.setTransform(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),u,v);c.globalAlpha=e;c.drawImage(SPR[0],-w*k,0,w*2*k,l);c.setTransform(1,0,0,1,u,v);c.drawImage(SPR[1],-w*1.35*k,-w*1.35*k,w*2.7*k,w*2.7*k)}
 c.globalAlpha=1;TMT.needsUpdate=true}

/* ---- road surface as relief: r,g = slope across and along, b = how much snow, a = polish. Ruts, tread prints, scrape lines and crumbs are all height. ---- */
const ROADT={};
function roadTex(kind){if(ROADT[kind])return ROADT[kind];const w=512,h=1024,z=new Float32Array(w*h),o=new Uint8Array(w*h*4),r=rng(9),U1=w/12.4,ice=kind==='ice',ruts=ice?[]:[[-2.9,.026,.12],[-1.2,.026,.12],[.35,.046,.09],[2.05,.046,.09]];
 for(let y=0;y<h;y++){const wv=Math.sin(y/h*Math.PI*2),dv=ruts.map((q,i)=>.62+.9*smp(i*37+5,y*.03125*2+i*50)+.35*smp(i*11,y*.125));for(let x=0;x<w;x++){const l=(x+.5)/U1-6.2,f1=smp(x,y),f2=smp(x*.5+31,y*.5),f3=smp(x*.125,y*.125+50);let v=.0045*f1+.011*f2+.016*f3+.007*smp(x*1.25,y*.03125*(ice?1:2)+9);
   for(let q=0;q<ruts.length;q++){const c=ruts[q][0],d=ruts[q][1]*clamp(dv[q],.12,1.2),wb=ruts[q][2],e=Math.abs(l-c-wv*wb+.03*f2);if(e<.8){v-=d*Math.exp(-((e/.175)**4));v+=d*.62*Math.exp(-(((e-.31)/.085)**2))*(.5+1.7*Math.max(0,f2+.18));
     if(e<.17)v+=((y%14<8)!==((x>>3)%2>0)?.0045:-.002)*(1-e/.17)}}
   v+=.05*sm(4.9,6.1,Math.abs(l))*(1+f2);z[y*w+x]=v}}
 for(let i=0;i<(ice?500:2300);i++){const e=r(),q=ruts.length?ruts[r()*4|0]:[0],l=e<.62&&ruts.length?q[0]+(r()<.5?-1:1)*(.24+r()*.26):e<.8?(r()-.5)*11:(r()<.5?-1:1)*(4.6+r()*1.4),R=1+Math.pow(r(),2.2)*4.2,ht=R*(.0045+r()*.004),X=(l+6.2)*U1,Y=r()*h,b=z[((Y|0)%h)*w+clamp(X|0,0,w-1)];
  for(let j=-Math.ceil(R);j<=R;j++)for(let k=-Math.ceil(R);k<=R;k++){const d=(k*k+j*j*.7)/(R*R),x=(X|0)+k,y=((Y|0)+j+h)%h;if(d<1&&x>=0&&x<w){const p=y*w+x;z[p]=Math.max(z[p],b+ht*Math.sqrt(1-d))}}}
 const px=1/U1,py=24/h;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x,dx=(z[y*w+Math.min(w-1,x+1)]-z[y*w+Math.max(0,x-1)])/(2*px),dy=(z[((y+1)%h)*w+x]-z[((y-1+h)%h)*w+x])/(2*py),n=smp(x*.5+7,y*.5+90);let s=sm(-.034,.006,z[k]+n*.026+.012*smp(x*1.5+20,y*1.5));
  if(ice)s=clamp(.16+1.1*Math.max(0,smp(x*.75,y*.0625+20)-.10)+.5*Math.max(0,smp(x*.0625+3,y*.125)-.1)+.75*sm(4.7,5.9,Math.abs((x+.5)/U1-6.2)),0,1);
  o[k*4]=clamp(128+dx*127/1.6,0,255);o[k*4+1]=clamp(128+dy*127/1.6,0,255);o[k*4+2]=s*255;o[k*4+3]=clamp((1-s)*255*(.55+n),0,255)}
 const t=new T.DataTexture(o,w,h);t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;t.keep=1;return ROADT[kind]=t}
/* ---- a car in the bank presses its own trench into the snow; the mesh keeps it until the next start ---- */
const banks=[];
function carve(c){const al=Math.abs(c.l);if(al<RW-1.05||at(BK,c.s)<.5)return;const b=banks[c.l>0?0:1];if(!b)return;const{p,n,M,w}=b,sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),i0=Math.round((((c.s%L)+L)%L)/L*M);let hit=false;
 for(let d=-4;d<=4;d++){const i=((i0+d)%M+M)%M,s=i/M*L,ry=at(PY,s),bk=at(BK,s),x0=at(PX,s),z0=at(PZ,s),tx=at(TX,s),tz=at(TZ,s);
  for(let k=1;k<w-1;k++){const o=(i*w+k)*3,x=p[o],z=p[o+2],dx=x-c.x,dz=z-c.z,e=Math.abs(dx*cs-dz*sn);if(e>2)continue;const f=Math.abs(dx*sn+dz*cs);if(f>2.6)continue;
   const y=ride(x,z,-(x-x0)*tz+(z-z0)*tx,ry,bk)-.04+Math.max(0,e-1.06)*.8+Math.max(0,f-2.05)*.6;if(p[o+1]>y){p[o+1]=y;hit=true;if(!i)p[(M*w+k)*3+1]=y}}}
 if(!hit)return;b.dirty=true;
 for(let d=-5;d<=5;d++){const i=((i0+d)%M+M)%M,u=((i-1+M)%M)*w,v=((i+1)%M)*w;for(let k=1;k<w-1;k++){const o=(i*w+k)*3,a=o-3,e=o+3,q=(u+k)*3,r=(v+k)*3,ax=p[e]-p[a],ay=p[e+1]-p[a+1],az=p[e+2]-p[a+2],bx=p[r]-p[q],by=p[r+1]-p[q+1],bz=p[r+2]-p[q+2];
   let X=ay*bz-az*by,Y=az*bx-ax*bz,Z=ax*by-ay*bx;const m=(Y<0?-1:1)/(Math.hypot(X,Y,Z)||1);n[o]=X*m;n[o+1]=Y*m;n[o+2]=Z*m;if(!i){const g=(M*w+k)*3;n[g]=n[o];n[g+1]=n[o+1];n[g+2]=n[o+2]}}}
 const lo=i0-5,hi=i0+5,all=lo<1||hi>=M;for(const t of[b.pa,b.na]){if(all)b.full=true;if(b.full)t.clearUpdateRanges();else t.addUpdateRange(lo*w*3,11*w*3);t.needsUpdate=true}}
/* fresh snow for the next race */
function healBanks(){for(const b of banks)if(b.dirty){b.p.set(b.p0);b.n.set(b.n0);b.dirty=false;b.full=true;for(const t of[b.pa,b.na]){t.clearUpdateRanges();t.needsUpdate=true}}}
function genRoad(){banks.length=0;const tex=roadTex(LAND.lake?'ice':LAND.bare>.3?'dry':'snow'),E=RW+.9;
 {const cs=[-E,-RW,-3.2,-2.9,-2.6,-1.5,-1.2,-.9,.05,.35,.65,1.75,2.05,2.35,RW,E],dip=l=>LAND.lake?0:[.35,2.05].some(k=>Math.abs(k-l)<.1)?-.035:0,p=[],u=[],dr=[],ix=[],w=cs.length,rep=Math.round(L/24);
 for(let i=0;i<=N;i++){const q=i%N;cs.forEach((l,k)=>{dr.push(TX[q],TZ[q]);p.push(PX[q]-TZ[q]*l,PY[q]+.02+dip(l)-(Math.abs(l)>RW+.5?.12:0),PZ[q]+TX[q]*l);u.push(Math.abs(l)<RW-1?(l+6.2)/12.4:l>0?1-(E-l)/12.4:(l+E)/12.4,i/N*rep);if(i<N&&k<w-1){const o=i*w+k;ix.push(o,o+1,o+w,o+1,o+w+1,o+w)}})}
 const per=60*(w-1)*6,full=new T.BufferGeometry(),pa=new T.Float32BufferAttribute(p,3),ua=new T.Float32BufferAttribute(u,2);full.setAttribute('position',pa);full.setIndex(ix);full.computeVertexNormals();const rmat=once('road',()=>fx(new T.MeshLambertMaterial({map:tex}),'road'));rmat.map=tex;chunked(ix,per,pa,full.attributes.normal,rmat,{uv:ua,aT:new T.Float32BufferAttribute(dr,2)})}
 /* fine-grained snowbanks, one strip per side */
 const cs=[-.1,.4,.9,1.45,2,2.6,3.2,3.85,4.5,5.2,6,6.9,8.1,9.7,11.7,14,15.7].map(v=>v+RW),w=cs.length,M=Math.round(L/.95),mat=once('bank',()=>fx(new T.MeshLambertMaterial({color:'#eef1f6'}),'bank'));
 for(const sd of[1,-1]){const p=new Float32Array((M+1)*w*3),ix=[];
  for(let i=0;i<=M;i++){const s=(i%M)/M*L,x0=at(PX,s),z0=at(PZ,s),y0=at(PY,s),b0=at(BK,s),tx=at(TX,s),tz=at(TZ,s),K=at(KA,s)*sd,lim=K>.001?.85/K:99;
   cs.forEach((l0,k)=>{const l=Math.min(l0,Math.max(RW+.7+k*.1,lim))*sd,x=x0-tz*l,z=z0+tx*l,o=(i*w+k)*3;p[o]=x;p[o+1]=surf(x,z,l,y0,b0)-(k===0?.12:k===w-1?1.3:0);p[o+2]=z;if(i<M&&k<w-1){const a=i*w+k;sd>0?ix.push(a,a+1,a+w,a+1,a+w+1,a+w):ix.push(a,a+w,a+1,a+1,a+w,a+w+1)}})}
  const full=new T.BufferGeometry(),pa=new T.BufferAttribute(p,3);full.setAttribute('position',pa);full.setIndex(ix);full.computeVertexNormals();const na=full.attributes.normal;
  for(let k=0;k<w;k++){const a=k,b=M*w+k;V.fromBufferAttribute(na,a).add(W.fromBufferAttribute(na,b)).normalize();na.setXYZ(a,V.x,V.y,V.z);na.setXYZ(b,V.x,V.y,V.z)}
  pa.setUsage(T.DynamicDrawUsage);na.setUsage(T.DynamicDrawUsage);banks.push({p,n:na.array,pa,na,M,w,p0:p.slice(),n0:na.array.slice(),dirty:false,full:false});
  chunked(ix,60*(w-1)*6,pa,na,mat,null,true)}}
/* one long strip as many small meshes, so what is behind the camera costs nothing */
function chunked(ix,per,pa,na,mat,ua,cast){for(let a=0;a<ix.length;a+=per){const g=new T.BufferGeometry(),sl=ix.slice(a,a+per),b=new T.Box3();g.setAttribute('position',pa);g.setAttribute('normal',na);for(const k in ua||{})g.setAttribute(k,ua[k]);g.setIndex(sl);for(let q=0;q<sl.length;q+=37)b.expandByPoint(V.fromBufferAttribute(pa,sl[q]));g.boundingSphere=b.getBoundingSphere(new T.Sphere());g.boundingSphere.radius+=3;
 const m=new T.Mesh(g,mat);m.receiveShadow=true;m.castShadow=!!cast;WG.add(m)}}
