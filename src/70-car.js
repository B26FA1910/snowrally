/* ================= Rally car, moulded from a distance field ================= */
/* The body is one smooth solid (rounded boxes, planes and arches blended together) turned into a mesh; glass, trim and lamps are then laid onto its real surface. Forward is -z. */
const ZF=-1.28,ZR=1.25,AX=.44,WR=.41,HW=.84; /* axles, arch centre, wheel radius, half track */
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const rbox=(x,y,z,hx,hy,hz,r)=>{const a=Math.abs(x)-hx+r,b=Math.abs(y)-hy+r,c=Math.abs(z)-hz+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))+Math.min(Math.max(a,b,c),0)-r};
const poly=(p,v)=>{if(v<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(v<p[i][0]){const a=p[i-1],b=p[i],t=(v-a[0])/(b[0]-a[0]);return lerp(a[1],b[1],t*t*(3-2*t)*.5+t*.5)}return p[p.length-1][1]};
const TOPL=[[-2.05,.78],[-1.96,.865],[-1.84,.93],[-1.5,.985],[-1.1,1.03],[-.75,1.07],[-.3,1.095],[1.6,1.105],[1.86,1.085],[1.97,1.03]],PLAN=[[-2.05,.60],[-1.97,.70],[-1.84,.765],[-1.55,.80],[-1.1,.818],[0,.826],[1.2,.818],[1.62,.80],[1.86,.768],[1.98,.70]];
const cabin=(x,y,z)=>{const a=Math.abs(x),h=y-1.07;const w=h*.722-(z+.74)*.692,r=h*.64+(z-1.71)*.768,s=(a-.765)*.961+h*.276+.02*(z-.5)*(z-.5)*.6,t=y-1.705+.045*(a/.6)**2+.018*((z-.5)/.6)**2;return Math.max(smax(smax(smax(w,r,.05),s,.11),t,.12),.9-y)};
const bodyF=(x,y,z)=>{const a=Math.abs(x),up=y-.74,sd=(a-poly(PLAN,z)+(up>0?.36:.22)*up*up-.012*sm(.865,.90,y))*.98,tp=(y-poly(TOPL,z)+.03*(a/.8)**2)*.96;
 let d=smax(sd,tp,.10);d=smax(d,.47-y,.06);d=smax(d,-(z+1.985)+.10*Math.max(0,y-.66)-.0,.09);d=smax(d,z-1.985+.05*Math.max(0,y-.8),.09);
 d=smin(d,cabin(x,y,z),.045);
 d=smin(d,rbox(x,y-poly(TOPL,z)-.012,z+1.16,.27,.05,.40,.045),.07);
 for(const w of[ZF,ZR]){const ry=y-AX,rz=z-w,o=Math.pow(Math.pow(Math.abs(ry),2.5)+Math.pow(Math.abs(rz),2.5),.4);let f=smax(o-.60,a-(.965-.085*sm(.18,.62,ry)),.05);f=smax(f,.62-a,.05);f=smax(f,.44-y,.03);d=smin(d,f,.10)}
 for(const w of[ZF,ZR]){const c=Math.hypot(y-AX,z-w)-.495;d=smax(d,-smax(c,.50-a,.03),.022)}
 return d};
const bumpF=(x,y,z)=>{const a=Math.abs(x),f=Math.max(Math.abs(y-.575)-.105,0),v=smax(Math.abs(y-.575)-.108,a-poly(PLAN,z)-.035,.05);
 const fr=smax(smax(v,-(z+2.125)+.085*(a/.8)**2,.06),z+1.80,.02),lip=smax(smax(Math.abs(y-.445)-.018,a-.74,.02),smax(-(z+2.10)+.09*(a/.8)**2,z+1.75,.02),.02),re=smax(smax(v,z-2.125+.07*(a/.8)**2,.06),1.80-z,.02);
 return Math.min(smin(fr,lip,.02),re)};
/* surface nets: one vertex per crossed cell, slid onto the true surface; normals come from the field itself */
function nets(F,b,h){const nx=Math.ceil((b[3]-b[0])/h)+1,ny=Math.ceil((b[4]-b[1])/h)+1,nz=Math.ceil((b[5]-b[2])/h)+1,v=new Float32Array(nx*ny*nz),K=4,X=i=>b[0]+i*h,Y=i=>b[1]+i*h,Z=i=>b[2]+i*h;
 for(let k=0;k<nz;k+=K)for(let j=0;j<ny;j+=K)for(let i=0;i<nx;i+=K){const c=F(X(i+1.5),Y(j+1.5),Z(k+1.5)),far=Math.abs(c)>h*3.6;for(let q=k;q<Math.min(nz,k+K);q++)for(let w=j;w<Math.min(ny,j+K);w++)for(let u=i;u<Math.min(nx,i+K);u++)v[(q*ny+w)*nx+u]=far?c:F(X(u),Y(w),Z(q))}
 const id=new Int32Array(nx*ny*nz).fill(-1),p=[],n=[],ix=[],at3=(i,j,k)=>(k*ny+j)*nx+i,E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],g=(x,y,z,e)=>[F(x+e,y,z)-F(x-e,y,z),F(x,y+e,z)-F(x,y-e,z),F(x,y,z+e)-F(x,y,z-e)];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const c=[];let m=0;for(let q=0;q<8;q++){const e=v[at3(i+(q&1),j+(q>>1&1),k+(q>>2))];c.push(e);if(e<0)m|=1<<q}if(m===0||m===255)continue;
  let x=0,y=0,z=0,s=0;for(const[a,d]of E)if((c[a]<0)!==(c[d]<0)){const t=c[a]/(c[a]-c[d]);x+=lerp(a&1,d&1,t);y+=lerp(a>>1&1,d>>1&1,t);z+=lerp(a>>2,d>>2,t);s++}
  x=X(i+x/s);y=Y(j+y/s);z=Z(k+z/s);for(let q=0;q<2;q++){const f=F(x,y,z),e=g(x,y,z,.004),l=(e[0]*e[0]+e[1]*e[1]+e[2]*e[2])/.000064;if(l<.05)break;const t=clamp(f/l,-h*.5,h*.5)/.008;x-=e[0]*t;y-=e[1]*t;z-=e[2]*t}
  const e=g(x,y,z,.006),l=Math.hypot(...e)||1;id[at3(i,j,k)]=p.length/3;p.push(x,y,z);n.push(e[0]/l,e[1]/l,e[2]/l)}
 const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=v[at3(i,j,k)]<0;
  if(o!==(v[at3(i+1,j,k)]<0))quad(id[at3(i,j-1,k-1)],id[at3(i,j,k-1)],id[at3(i,j,k)],id[at3(i,j-1,k)],o);
  if(o!==(v[at3(i,j+1,k)]<0))quad(id[at3(i-1,j,k-1)],id[at3(i-1,j,k)],id[at3(i,j,k)],id[at3(i,j,k-1)],o);
  if(o!==(v[at3(i,j,k+1)]<0))quad(id[at3(i-1,j-1,k)],id[at3(i,j-1,k)],id[at3(i,j,k)],id[at3(i-1,j,k)],o)}
 return{p,n,ix}}
/* part flags: 0 plain, 1 paint, 2 stripe, 3 glass, 4 tail lamp, 5 headlamp, 6 bright metal */
class Skin{constructor(){this.p=[];this.n=[];this.c=[];this.f=[];this.i=[]}
 add(m,k,f,pick){const o=this.p.length/3;for(const v of m.p)this.p.push(v);for(const v of m.n)this.n.push(v);for(let i=0;i<m.p.length/3;i++){let q=k,e=f;if(pick){const r=pick(m.p[i*3],m.p[i*3+1],m.p[i*3+2],m.n[i*3],m.n[i*3+1],m.n[i*3+2]);if(r){q=r[0];e=r[1]}}col.set(q);this.c.push(col.r,col.g,col.b);this.f.push(e)}for(const v of m.ix)this.i.push(v+o)}
 mesh(m,f=0){const p=m.p,n=creased(p,38),o=this.p.length/3;for(let i=0;i<p.length;i++){this.p.push(p[i]);this.n.push(n[i]);this.c.push(m.c[i])}for(let i=0;i<p.length/3;i++){this.f.push(f);this.i.push(o+i)}}
 /* lay a patch on the field F: q(u,v) gives a point outside, dir points inward */
 lay(F,nu,nv,q,dir,off,k,f){const o=this.p.length/3;col.set(k);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){let[x,y,z]=q(i/nu,j/nv);for(let s=0;s<26;s++){const d=F(x,y,z);if(Math.abs(d)<.0006)break;const t=clamp(d*.92,-.06,.12);x+=dir[0]*t;y+=dir[1]*t;z+=dir[2]*t}
   const e=.012,a=F(x+e,y,z)-F(x-e,y,z),b=F(x,y+e,z)-F(x,y-e,z),c=F(x,y,z+e)-F(x,y,z-e),l=Math.hypot(a,b,c)||1;this.p.push(x+a/l*off,y+b/l*off,z+c/l*off);this.n.push(a/l,b/l,c/l);this.c.push(col.r,col.g,col.b);this.f.push(f);
   if(i<nu&&j<nv){const w=nu+1,s=o+j*w+i;this.i.push(s,s+1,s+w+1,s,s+w+1,s+w)}}return this}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('aP',new T.Float32BufferAttribute(this.f,1));g.setIndex(this.i);return g}}
function carBody(h,fine){const S0=new Skin(),dk='#1a1f26',blk='#0c0f13',ln='#1b2027',seg=fine?1:.5,N1=n=>Math.max(1,Math.round(n*seg));
 S0.add(nets(bodyF,[-1.1,.36,-2.14,1.1,1.86,2.14],h),'#ffffff',1);
 S0.add(nets(bumpF,[-1.0,.36,-2.26,1.0,.76,2.26],h*.8),dk,0);
 const side=s=>[-s,0,0],flip=(s,q)=>s>0?q:(u,v)=>q(1-u,v);
 const strip=(s,y0,y1,z0,z1,k,f,n=14,off=.004)=>S0.lay(bodyF,N1(n),y1-y0>.2?N1(6):1,flip(s,(u,v)=>[s*1.05,lerp(y0,y1,v),lerp(z1,z0,u)]),side(s),off,k,f);
 for(const s of[1,-1]){strip(s,.565,.625,-.72,.70,'#ffffff',2);strip(s,.64,.657,-.72,.70,'#ffffff',2);strip(s,.47,.53,-.76,.74,dk,0);
  strip(s,.53,1.05,-.632,-.620,ln,0,1,.0045);strip(s,.53,1.05,.412,.424,ln,0,1,.0045);strip(s,.533,.543,-.63,.42,ln,0,10,.0045);
  if(fine){strip(s,.94,.972,.20,.36,blk,0,2,.012);strip(s,.965,1.05,1.40,1.53,ln,0,3,.004);strip(s,.975,1.04,1.41,1.52,'#ffffff',1,3,.007);strip(s,.80,.83,-1.93,-1.85,'#f28a1c',5,2,.006)}}
 /* glass: rubber seal first, tinted pane on top */
 const pane=(c,dir,n0,n1,f=3,k='#0b1118')=>{const P=(u,v)=>{const a=c[0],b=c[1],d=c[3],e=c[2];return[0,1,2].map(i=>lerp(lerp(a[i],b[i],u),lerp(d[i],e[i],u),v)-dir[i]*.12)},l=Math.hypot(...dir),D0=dir.map(v=>v/l);S0.lay(bodyF,N1(n0),N1(n1),P,D0,.004,blk,0);const m=.028;S0.lay(bodyF,N1(n0),N1(n1),(u,v)=>P(m+u*(1-2*m),m*1.5+v*(1-3*m)),D0,.009,k,f)};
 pane([[.70,1.105,-.70],[-.70,1.105,-.70],[-.555,1.655,-.14],[.555,1.655,-.14]],[0,-.72,.69],8,6);
 pane([[-.695,1.125,1.665],[.695,1.125,1.665],[.555,1.65,1.225],[-.555,1.65,1.225]],[0,-.64,-.768],8,6);
 for(const s of[1,-1]){const q=(a,b,c,d)=>{const p=[[s*.80,1.115,a],[s*.80,1.115,b],[s*.64,1.615,c],[s*.64,1.615,d]];return s>0?p:[p[1],p[0],p[3],p[2]]};pane(q(1.52,1.18,1.10,1.21),[-s,-.12,0],3,6);pane(q(1.12,.45,.43,1.03),[-s,-.12,0],4,6);pane(q(.385,-.56,-.10,.365),[-s,-.12,0],5,6)}
 /* white roof, seams, wipers */
 S0.lay(bodyF,N1(8),N1(8),(u,v)=>[lerp(-.50,.50,u),2,lerp(1.13,-.02,v)],[0,-1,0],.004,'#e9ecf0',0);
 for(const s of[1,-1]){S0.lay(bodyF,1,N1(10),(u,v)=>[s*.665+lerp(-.006,.006,u),1.5,lerp(-.80,-1.86,v)],[0,-1,0],.004,ln,0);}
 const m=new Mesher(),cyl=(r,l,x,y,z,c,ax='z',n=14,r2=r)=>{const q=new T.CylinderGeometry(r,r2,l,fine?n:6);if(ax==='z')q.rotateX(Math.PI/2);if(ax==='x')q.rotateZ(Math.PI/2);m.geo(q.translate(x,y,z),c)};
 const ext=(sh,d,b,x)=>{const e=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:10});e.translate(0,0,-d/2);e.rotateY(-Math.PI/2);e.translate(x,0,0);return e};
 /* louvres over the rear screen */
 for(const s of[1,-1])m.quad([s*.61-.016,1.15,1.69],[s*.61+.016,1.15,1.69],[s*.50+.016,1.63,1.29],[s*.50-.016,1.63,1.29],blk);
 for(let i=0;i<(fine?8:5);i++){const t=.10+i*(fine?.112:.19),y=lerp(1.10,1.66,t),z=1.715-(y-1.07)*.833,w=lerp(.70,.555,t)*.90;m.fr(y,y+.011,[w,z+.012,z+.070],[w,z+.012,z+.060],'#1b222a')}
 /* chassis: floor, axles, dampers, exhaust */
 m.box(0,.60,0,.98,.40,3.4,blk);m.box(0,.40,0,1.2,.05,2.0,'#23292f');
 for(const z of[ZF,ZR]){cyl(.035,1.5,0,.37,z,'#3a4149','x',8);m.box(0,.37,z,.26,.2,.28,'#2b3138');for(const s of[1,-1]){m.box(s*.46,.30,z,.5,.035,.16,'#444c55');cyl(.055,.42,s*.55,.62,z+.02,'#d8292f','y',8);if(fine)for(let i=0;i<5;i++)m.geo(new T.TorusGeometry(.075,.012,5,10).rotateX(Math.PI/2).translate(s*.55,.48+i*.055,z+.02),'#c8372c')}}
 cyl(.035,2.4,.25,.34,.7,'#6d757d','z',8);
 for(const s of[1,-1]){m.box(s*.88,.24,ZF+.62,.2,.28,.018,'#c9252b');m.box(s*.88,.24,ZR+.62,.2,.26,.018,'#16191e')}
 /* bonnet vents and pins */
 if(fine)for(const s of[1,-1]){for(let i=0;i<4;i++)m.box(s*.47,1.052+i*.007,-1.06+i*.075,.20,.012,.034,blk);cyl(.02,.02,s*.50,.985,-1.70,'#c9ced3','y',8)}
 /* face */
 m.box(0,.775,-2.0,.80,.15,.07,blk);if(fine)for(let i=0;i<4;i++)m.box(0,.72+i*.036,-2.038,.78,.009,.012,'#59626b');m.box(0,.775,-2.045,.11,.075,.016,'#d8292f');
 for(const s of[1,-1])m.box(s*.565,.775,-1.985,.31,.18,.08,blk);
 m.box(0,.575,-2.125,.86,.10,.03,blk);if(fine)for(let i=0;i<3;i++)m.box(0,.545+i*.03,-2.142,.84,.008,.008,'#39414a');
 m.box(0,.705,-2.13,1.06,.026,.05,blk);for(const x of[-.39,-.13,.13,.39]){cyl(.118,.12,x,.835,-2.12,blk,'z',18,.085);m.geo(new T.TorusGeometry(.106,.011,6,fine?20:8).translate(x,.835,-2.182),'#c9ced3')}
 m.geo(new T.TorusGeometry(.045,.015,6,12).translate(.56,.475,-2.14),'#e0252b');
 /* tail: garnish, plinth, diffuser, twin pipes */
 for(const s of[1,-1]){m.box(s*.60,.86,1.965,.33,.30,.07,blk)}m.box(0,1.012,1.972,.26,.03,.05,blk);
 if(fine){m.box(0,1.045,1.93,1.24,.010,.05,ln);for(const s of[1,-1])m.box(s*.425,.865,1.985,.010,.33,.02,ln);m.box(0,.705,1.99,.85,.010,.02,ln);m.box(0,.60,2.128,1.1,.05,.014,'#242b33')}
 m.fr(.37,.49,[.5,1.62,1.92],[.56,1.62,2.05],blk);for(let i=-3;i<4;i++)m.box(i*.15,.415,1.92,.014,.15,.34,'#343c45');
 for(const x of[.36,.49]){cyl(.05,.30,x,.43,2.07,'#cfd5da','z',16);cyl(.038,.01,x,.43,2.222,'#050607','z',16)}
 m.geo(new T.TorusGeometry(.045,.015,6,12).translate(-.48,.475,2.14),'#e0252b');
 if(fine){const q=new T.BoxGeometry(.42,.012,.014);q.rotateZ(.05);m.geo(q.translate(.18,1.135,1.735),blk);cyl(.022,.04,-.03,1.12,1.745,blk,'z',8);for(const s of[1,-1]){const w=new T.BoxGeometry(.5,.014,.018);w.rotateZ(.09);m.geo(w.translate(s*.28+.05,1.135,-.735),blk)}}
 /* roof scoop, aerial, wing */
 m.fr(1.725,1.835,[.19,.0,.42],[.14,.06,.38],'#eef1f3');m.box(0,1.775,.015,.26,.055,.02,blk);
 cyl(.02,.03,.36,1.735,.8,blk,'y',8);{const q=new T.CylinderGeometry(.004,.008,.85,5);q.rotateX(.18);m.geo(q.translate(.36,2.15,.88),blk)}
 {const w=new T.Shape();w.moveTo(1.32,1.93);w.quadraticCurveTo(1.35,1.967,1.5,1.955);w.lineTo(1.73,1.99);w.lineTo(1.73,1.968);w.quadraticCurveTo(1.5,1.912,1.32,1.93);m.geo(ext(w,1.44,.007,0),'#f1f3f5')}m.box(0,2.005,1.735,1.44,.05,.014,blk);
 for(const s of[1,-1])m.fr(1.62,1.93,[.014,1.18,1.40],[.014,1.44,1.62],blk,s*.36);
 S0.mesh(m);
 {const e=new Mesher();for(const s of[1,-1]){const q=new T.Shape();q.moveTo(1.23,1.86);q.lineTo(1.30,2.03);q.lineTo(1.79,2.075);q.lineTo(1.81,1.84);q.closePath();const g=new T.ExtrudeGeometry(q,{depth:.018,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2});g.translate(0,0,-.009);g.rotateY(-Math.PI/2);e.geo(g.translate(s*.735,0,0),'#ffffff')}S0.mesh(e,1)}
 /* mirrors */
 for(const s of[1,-1]){S0.add(nets((x,y,z)=>smin(rbox(x-s*.945,y-1.185,z+.47,.10,.075,.065,.04),rbox(x-s*.82,y-1.13,z+.47,.09,.018,.03,.014),.03),[Math.min(s*.72,s*1.07),1.08,-.57,Math.max(s*.72,s*1.07),1.29,-.37],fine?.026:.05),'#ffffff',1);const q=new Mesher();q.box(s*.945,1.185,-.402,.15,.10,.006,'#8fa6bd');S0.mesh(q,3)}
 /* lamps */
 const red=new Mesher(),lit=new Mesher(),amb=new Mesher();for(const s of[1,-1]){for(let i=0;i<(fine?3:1);i++)for(let j=0;j<(fine?2:1);j++)red.box(s*(fine?.505+i*.096:.60),fine?.945-j*.066:.912,2.004,fine?.088:.28,fine?.058:.12,.016,i===0&&fine?'#ff5a44':'#d81a1a');amb.box(s*.665,.785,2.004,.13,.105,.016,'#8a4a1c');amb.box(s*.525,.785,2.004,.13,.105,.016,'#8d97a3');lit.box(s*.635,.775,-2.028,.13,.145,.014,'#cfcab4');lit.box(s*.495,.775,-2.028,.13,.145,.014,'#d6d6cc')}
 for(const x of[-.39,-.13,.13,.39])lit.geo(new T.CylinderGeometry(.095,.095,.012,fine?18:8).rotateX(Math.PI/2).translate(x,.835,-2.184),'#d2ccb0');S0.mesh(red,4);S0.mesh(lit,5);S0.mesh(amb,0);
 return S0.geo()}
/* wheel: rounded studded tyre, deep rim, eight spokes, brake disc */
function wheel(fine){const m=new Mesher(),n=fine?26:12,pr=[[.25,-.13],[.34,-.147],[.385,-.134],[.405,-.09],[.405,.09],[.385,.134],[.34,.147],[.25,.13]].map(([a,b])=>new T.Vector2(a,b));
 m.geo(new T.LatheGeometry(pr,n).rotateZ(Math.PI/2),'#15181c');
 if(fine)for(let i=0;i<26;i++)for(const s of[1,-1]){const g=new T.BoxGeometry(.105,.028,.05);g.rotateY(s*.35);g.translate(s*.068,WR-.004,0);g.rotateX((i+(s>0?.5:0))/26*Math.PI*2);m.geo(g,'#23272d')}
 m.geo(new T.CylinderGeometry(.255,.255,.16,fine?22:10,1,true).rotateZ(Math.PI/2),'#8d959d');m.geo(new T.CylinderGeometry(.19,.19,.05,fine?18:8).rotateZ(Math.PI/2),'#5a6168');
 for(const s of[1,-1]){m.geo(new T.TorusGeometry(.248,.014,fine?6:3,fine?26:10).rotateY(Math.PI/2).translate(s*.128,0,0),'#f4f6f8');
  for(let i=0;i<(fine?8:5);i++){const g=new T.BoxGeometry(.035,.2,.046);g.translate(s*.1,.15,0);g.rotateX(i/(fine?8:5)*Math.PI*2);m.geo(g,'#eceff2')}
  m.geo(new T.CylinderGeometry(.065,.08,.06,fine?12:6).rotateZ(Math.PI/2).translate(s*.105,0,0),'#d3d8dd');
  if(fine)for(let i=0;i<4;i++){const g=new T.CylinderGeometry(.011,.011,.03,6).rotateZ(Math.PI/2);g.translate(s*.14,.042,0);g.rotateX(i/4*Math.PI*2+.4);m.geo(g,'#4a5057')}}
 const g=m.build(38);g.setAttribute('aP',new T.Float32BufferAttribute(new Float32Array(m.p.length/3),1));return g}
/* paint: sun highlight, sky and passing tree line mirrored in it; noise decides where snow freezes on, low rear surfaces first */
const H3=`float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3d(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
/* up to five dents per car: where (car space), how deep, and which way the panel was pushed */
const DN=5,DENT=`uniform vec4 uD[${DN}];uniform vec2 uE[${DN}];varying float vDn;
void dentIt(inout vec3 p){vDn=0.;for(int i=0;i<${DN};i++){if(uD[i].w<=0.)continue;vec3 q=p-uD[i].xyz;q.y*=.8;float w=smoothstep(1.05,.05,length(q));if(w<=0.)continue;float h=fract(sin(dot(floor(p*7.),vec3(12.99,78.23,37.7)))*43758.5);p.xz+=uE[i]*uD[i].w*w*(.62+.7*h);p.y-=uD[i].w*w*.22*h;vDn+=uD[i].w*w*4.;}}
`;
const dents=()=>({uD:{value:Array.from({length:DN},()=>new T.Vector4())},uE:{value:Array.from({length:DN},()=>new T.Vector2())}});
function dent(m,x,y,z,ex,ez,k){const D=m.u.uD.value,E=m.u.uE.value;let b=0;for(let i=0;i<DN;i++){if(D[i].w>0&&Math.hypot(D[i].x-x,D[i].z-z)<.75){D[i].w=Math.min(.34,D[i].w+k*.6);return}if(D[i].w<D[b].w)b=i}D[b].set(x,y,z,k);E[b].set(ex,ez)}
const undent=m=>m.u.uD.value.forEach(d=>d.w=0);
KIND.car={decl:'varying float vDn;uniform float uS,uBrk,uHd;uniform vec3 uPnt,uStr;varying vec3 vO,vN;varying float vP;\n'+H3,
 color:`shade(cameraPosition+vFogD,.8);float is1=step(.5,vP)*step(vP,1.5),is2=step(1.5,vP)*step(vP,2.5),is3=step(2.5,vP)*step(vP,3.5),is4=step(3.5,vP)*step(vP,4.5),is5=step(4.5,vP)*step(vP,5.5);
 diffuseColor.rgb*=mix(vec3(1.),uPnt,is1)*mix(vec3(1.),uStr,is2);
 /* wheel wells, their rubber lip and the belly are black, cut per pixel */
 #ifndef WHEEL
 {float w=min(length(vO.yz-vec2(.44,-1.28)),length(vO.yz-vec2(.44,1.25))),b=max(1.-smoothstep(.514,.519,w),smoothstep(-.62,-.72,vN.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.006,.007,.009),b*is1);is1*=1.-b;}
 #endif
 #ifndef WHEEL
 if(is5>.5&&vO.z<-2.1){float r=length(vec2(abs(abs(vO.x)-.26)-.13,vO.y-.835))/.095;diffuseColor.rgb*=mix(.95,.22,smoothstep(.1,.75,r))+smoothstep(.72,.95,r)*.5+sin(vO.x*330.)*.07;}else if(is5>.5)diffuseColor.rgb*=.55+.35*step(.5,fract(vO.x*38.));
 #endif
 float frost;{float k=n3d(vO*5.)*.5+n3d(vO*13.)*.32+n3d(vO*34.)*.18;
 #ifdef WHEEL
 k+=.12;
 #else
 k+=max(vN.y,0.)*.1+smoothstep(1.12,.55,vO.y)*(.34+.2*max(vN.z,0.))-is3*.10-(is4+is5)*.18-.34*step(vO.y,.40)*step(.76,abs(vO.x))-.45*step(vO.y,.495)*step(1.6,vO.z)*(1.-is1);
 #endif
 float t=1.02-uS*.42;frost=smoothstep(t-.06,t+.05,k)*.96;
 #ifndef WHEEL
 frost*=1.-.7*min(1.,vDn);{float sc=smoothstep(.52,.66,n3d(vec3(vO.x*4.,vO.y*26.,vO.z*4.))*.7+vDn*.22)*min(1.,vDn*1.5)*(is1+is2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.105,.11),sc*.8);} /* scraped to bare metal */
 #endif
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.845,.91),frost);}
 specularStrengthK=(is1*.9+is2*.6+is3*1.3+.12)*(1.-frost);`,
 normal:'{float a=n3d(vO*70.)-.5;normal=normalize(normal+frost*.35*vec3(a,n3d(vO*70.+9.)-.5,a*.5));\n#ifndef WHEEL\nif(vDn>.02){vec3 c=vec3(n3d(vO*5.+3.),n3d(vO*5.+21.),n3d(vO*5.+47.))-.5;normal=normalize(normal+c*min(vDn,1.2)*1.9);}\n#endif\n}',
 out:`{vec3 V=normalize(vViewPosition),Rv=reflect(-V,normal),Rw=normalize((vec4(Rv,0.)*viewMatrix).xyz);vec3 wp=cameraPosition+vFogD;float fr=pow(1.-max(dot(V,normal),0.),4.);
 float tl=.07+.15*texture2D(uN,vec2(atan(Rw.z,Rw.x)*.55+dot(wp.xz,vec2(.006,.004)),.3)).b;vec3 en=envL(vec3(Rw.x,max(Rw.y,.02),Rw.z));en=mix(uS1*uS1*.10*vec3(.8,1.,.9),en,smoothstep(tl-.03,tl+.03,Rw.y));en=mix(uS1*uS1*.42+gLit*.03,en,smoothstep(-.05,.02,Rw.y));
 float rf=(is1*(.055+.55*fr)+is2*(.04+.4*fr)+(is3+is5*.8)*(.13+.72*fr)+(1.-is1-is2-is3)*.22*fr)*(1.-frost);outgoingLight=mix(outgoingLight,en*mix(.35,1.,gAO),rf);
 float lit=1.;
 #ifndef WHEEL
 lit=1.-smoothstep(.45,.8,vDn);
 #endif
 outgoingLight+=diffuseColor.rgb*(is4*(.28+uBrk*3.4)+is5*(.06+uHd*2.9))*(1.-frost*.6)*lit;}`};
const carMat=(u,wheelOnly)=>fx(new T.MeshPhongMaterial({vertexColors:true,specular:'#ffffff',shininess:90}),'car',{u,sharp:1,key:wheelOnly?'w':'b',vedit:v=>'attribute float aP;varying float vP;varying vec3 vO,vN;\n'+(wheelOnly?'varying float vDn;\n':DENT)+v.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vN=normal;vP=aP;'+(wheelOnly?'vDn=0.;':'dentIt(transformed);')),
 edit:f=>(wheelOnly?'#define WHEEL\n':'')+f.replace('void main() {','float specularStrengthK=1.;\nvoid main() {').replace('#include <specularmap_fragment>','float specularStrength=specularStrengthK;')});
const LODS=[{b:carBody(.056,true),w:wheel(true)},{b:carBody(.09,false),w:wheel(false)},{b:carBody(.16,false),w:wheel(false)}];
const clumpG=lumpy(2,.5,.17,2,180),clumpM=fx(new T.MeshLambertMaterial({color:'#d9dee7'}),'thing',{sharp:1});
const aoTex=cvs(128,256,c=>{for(let i=0;i<22;i++){c.fillStyle='rgba(13,28,48,.075)';const k=i*1.25;c.beginPath();c.roundRect(12+k,14+k,104-2*k,228-2*k,26);c.fill()}});
const aoG=new T.PlaneGeometry(2.7,5.0).rotateX(-Math.PI/2),aoM=fx(new T.MeshBasicMaterial({map:aoTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),'plain');
const plates=new Map();
function plateMat(num){if(!plates.has(num)){const t=cvs(128,128,c=>{c.fillStyle='#f6f8f9';c.fillRect(0,0,128,128);c.strokeStyle='#10161d';c.lineWidth=5;c.strokeRect(5,5,118,118);c.fillStyle='#10161d';c.textAlign='center';c.textBaseline='middle';c.font=`800 ${num.length>2?66:82}px Inter,Helvetica,Arial`;c.fillText(num,64,70,108);const r=rng(parseInt(num,10)+3||9);for(let i=0;i<70;i++){c.fillStyle=`rgba(214,221,232,${.3+r()*.6})`;c.beginPath();c.ellipse(r()*128,128-r()*r()*60,2+r()*8,1+r()*5,r()*3,0,7);c.fill()}});const u=dents(),m=fx(new T.MeshLambertMaterial({map:t,polygonOffset:true,polygonOffsetFactor:-1}),'thing',{sharp:1,u,key:'pl',vedit:v=>DENT+v.replace('#include <begin_vertex>','#include <begin_vertex>\ndentIt(transformed);')});m.du=u;plates.set(num,m)}return plates.get(num)}
/* a number plate bends with the panel it is stuck to */
const plateFor=(u,num)=>{const m=plateMat(String(num));m.du.uD.value=u.uD.value;m.du.uE.value=u.uE.value;return m};
const plateG=(()=>{const p=[],n=[],u=[],ix=[],S1=new Skin();const put=(nu,nv,q,dir,off)=>{const o=S1.p.length/3;S1.lay(bodyF,nu,nv,q,dir,off,'#fff',0);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)u.push(i/nu,j/nv);return o};
 for(const s of[1,-1])put(4,4,(a,v)=>[s*1.05,lerp(.69,1.03,v),-.11+s*lerp(.17,-.17,a)],[-s,0,0],.007);
 put(4,4,(a,v)=>[lerp(-.21,.21,a),2.1,lerp(.98,.52,v)],[0,-1,0],.007);
 const flat=(a,b,c,d,nn)=>{const o=S1.p.length/3;for(const[q,U0,V0]of[[a,0,0],[b,1,0],[c,1,1],[d,0,1]]){S1.p.push(...q);S1.n.push(...nn);u.push(U0,V0)}S1.i.push(o,o+1,o+2,o,o+2,o+3)};
 flat([-.21,.735,2.002],[.21,.735,2.002],[.21,.975,2.0],[-.21,.975,2.0],[0,.05,1]);flat([-.30,2.003,1.70],[.30,2.003,1.70],[.30,1.976,1.37],[-.30,1.976,1.37],[0,1,.1]);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(S1.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(S1.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(S1.i);return g})();
const flameT=cvs(64,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(110,160,255,.9)');g.addColorStop(.16,'rgba(255,226,170,1)');g.addColorStop(.42,'rgba(255,150,40,.9)');g.addColorStop(.75,'rgba(255,80,14,.45)');g.addColorStop(1,'rgba(200,40,6,0)');c.fillStyle=g;c.beginPath();c.moveTo(22,0);c.quadraticCurveTo(4,46,32,128);c.quadraticCurveTo(60,46,42,0);c.fill()});
const flameG=(()=>{const g=new T.BufferGeometry(),p=[],u=[],ix=[];for(const x of[.36,.49])for(const a of[0,Math.PI/3,Math.PI*2/3]){const o=p.length/3,c=Math.cos(a)*.13,s=Math.sin(a)*.13;for(const[e,t]of[[-1,0],[1,0],[1,1],[-1,1]]){p.push(x+c*e,.43+s*e,t);u.push(e*.5+.5,1-t)}ix.push(o,o+1,o+2,o,o+2,o+3)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g})();
const PAINT=[['#dd5a14','#f4f6f8'],['#c81e25','#f4f6f8'],['#1f5fc4','#f6c21c'],['#eef1f3','#1f62c4'],['#1b7a55','#f4f6f8'],['#f0b418','#1a1f26'],['#343c47','#e0252b'],['#6b3aa8','#f4f6f8']];
/* one car: sprung body over four free wheels, plates, frozen clumps, contact shadow, lamps and exhaust flame */
function makeCar(ci,num){const g=new T.Group(),bd=new T.Group(),u={uS:{value:.1},uBrk:{value:0},uHd:{value:0},uPnt:{value:new T.Color(PAINT[ci][0])},uStr:{value:new T.Color(PAINT[ci][1])},...dents()};
 const body=new T.Mesh(LODS[0].b,carMat(u)),wh=new T.InstancedMesh(LODS[0].w,carMat(u,1),4);for(const m of[body,wh]){m.castShadow=m.receiveShadow=true;m.frustumCulled=false}bd.add(body);
 const pl=new T.Mesh(plateG,plateFor(u,num));pl.receiveShadow=true;bd.add(pl);
 const q=rng(parseInt(num,10)+90||7),list=[],A=(x,y,z)=>{const e=.045+q()*.065;list.push([x,y-.012,z,e*(1.2+q()*1.1),e*(.42+q()*.3),e*(.9+q()*.8),q()*6,.10+q()*.66])};
 for(let i=0;i<11;i++)A((q()-.5)*1.5,.69,2.03+q()*.06);for(let i=0;i<8;i++)A((q()-.5)*1.4,.69,-2.05);for(let i=0;i<9;i++)A((q()-.5)*1.3,2.0,1.4+q()*.26);for(let i=0;i<8;i++)A((q()-.5)*1.2,1.13,1.76+q()*.1);
 for(let i=0;i<10;i++)A((q()-.5)*.9,1.72,q()*1.05);for(let i=0;i<10;i++)A((q()-.5)*1.3,1.075-q()*.02,-.82-q()*.4);for(const s of[1,-1])for(const z of[ZF,ZR])for(let i=0;i<6;i++){const a=q()*Math.PI;A(s*(.90+q()*.05),AX+Math.sin(a)*.59,z+Math.cos(a)*.59)}for(const s of[1,-1])for(let i=0;i<6;i++)A(s*.83,.51+q()*.04,-.6+q()*1.2);
 const cl=new T.InstancedMesh(clumpG,clumpM,list.length);cl.list=list;cl.frustumCulled=false;cl.castShadow=true;bd.add(cl);
 const fl=new T.Mesh(flameG,fx(new T.MeshBasicMaterial({map:flameT,transparent:true,depthWrite:false,side:T.DoubleSide,color:new T.Color(2.6,2.1,1.7)}),'plain'));fl.position.z=2.2;fl.visible=false;fl.renderOrder=6;fl.frustumCulled=false;bd.add(fl);
 bd.position.y=.04;g.add(bd);g.add(wh);const ao=new T.Mesh(aoG,aoM);ao.position.y=.05;ao.renderOrder=2;g.add(ao);g.rotation.order='YXZ';
 Object.assign(g,{bd,wh,body,clump:cl,plate:pl,flame:fl,ao,u,lodN:0,wy:[WR,WR,WR,WR]});return g}
const paintCar=(g,ci,num)=>{g.u.uPnt.value.set(PAINT[ci][0]);g.u.uStr.value.set(PAINT[ci][1]);if(num!==undefined)g.plate.material=plateFor(g.u,num)};
const trimPlates=()=>{if(plates.size<20)return;const on=new Set(pool.map(m=>m.plate.material));for(const[k,m]of plates)if(!on.has(m)){m.map.dispose();m.dispose();plates.delete(k)}};
const carLod=(g,n)=>{if(g.lodN===n)return;g.lodN=n;g.body.geometry=LODS[n].b;g.wh.geometry=LODS[n].w;g.clump.visible=n<2;g.plate.visible=n<2};
const WPOS=[[HW,ZF],[-HW,ZF],[HW,ZR],[-HW,ZR]];
function setWheels(g,spinF,spinR,steer){for(let i=0;i<4;i++){M4.compose(V.set(WPOS[i][0],g.wy[i],WPOS[i][1]),QQ.setFromEuler(EU.set(i<2?spinF:spinR,i<2?steer:0,0,'YXZ')),W.set(1,1,1));g.wh.setMatrixAt(i,M4)}g.wh.instanceMatrix.needsUpdate=true;EU.order='XYZ'}
