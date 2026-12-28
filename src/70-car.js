/* ================= Rally cars, moulded from distance fields ================= */
/* A body is one smooth solid (rounded boxes, planes and arches blended together) turned into a mesh; glass, trim and lamps are then laid onto its real surface. Forward is -z. */
/* The shapes are drawn on a simple grid; `real` says what they measure on a true car, in metres: [length, width, height of sill, window line and roof, wheel radius] and weight in kg.
   warp() carries every point of the drawing over to those measures, so nothing on the road is bigger or smaller than the real thing. */
const REAL={khuleg:[4.08,1.80,.27,.93,1.40,.325,1230],shonkhor:[4.07,1.875,.26,.96,1.42,.328,1190],chono:[4.50,1.84,.26,.945,1.43,.33,1320],irves:[4.36,1.87,.335,1.10,1.63,.36,1460],yangir:[4.38,1.84,.235,.845,1.28,.325,1260],buga:[4.52,1.81,.25,.90,1.36,.325,1280],tuulai:[3.90,1.73,.24,.83,1.16,.315,980],takhi:[4.70,1.83,.28,.955,1.47,.33,1510]};
function warp(sp){let[len,wid,s0,b0,r0,wr,kg]=REAL[sp.id];s0-=.012;b0-=.012;r0-=.012;const kz=len/(sp.zn+sp.zt+sp.bump[2]*2),kx=wid/2/sp.fl,yb=sp.A?sp.A[1]:1.0,yr=sp.B?sp.B[1]+.012:1.435,m1=(b0-s0)/(yb-.47),m2=(r0-b0)/(yr-yb),w=.055,h=(m2-m1)/2,a=(m1+m2)/2;
 const Y=y=>{const t=y-yb;return b0+a*t+h*(Math.sqrt(t*t+w*w)-w)},dY=y=>{const t=y-yb;return a+h*t/Math.sqrt(t*t+w*w)},yi=v=>{let y=yb;for(let i=0;i<30;i++)y-=(Y(y)-v)/dY(y);return y};
 sp.h.m=kg/1230;return Object.assign(sp,{Y,dY,yi,kx,kz,wr,kg,len,wid,hgt:r0,hw:wid/2-.128,Zf:sp.zf*kz,Zr:sp.zr*kz,Zn:sp.zn*kz,Zt:sp.zt*kz,out:sp.bump[2]*kz,ay:wr+.004,aR:wr+.108+(sp.ar-.6)})}
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const rbox=(x,y,z,hx,hy,hz,r)=>{const a=Math.abs(x)-hx+r,b=Math.abs(y)-hy+r,c=Math.abs(z)-hz+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))+Math.min(Math.max(a,b,c),0)-r};
const poly=(p,v)=>{if(v<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(v<p[i][0]){const a=p[i-1],b=p[i],t=(v-a[0])/(b[0]-a[0]);return lerp(a[1],b[1],t*t*(3-2*t)*.5+t*.5)}return p[p.length-1][1]};
/* ================= Eight rally cars of our own design ================= */
/* Side view in metres, nose at -z: top = line from nose to tail, plan = half width along the car, cab = screen base A, roof front B, roof rear C, rear screen base D.
   h: how it drives. a pull, v top speed, g grip, t turning, s drag in deep snow (less is better), m weight, r how much the rear wheels alone drive it */
const MODELS=[
 {id:'khuleg',mn:'Хүлэг',en:'Khuleg',tmn:'Хуучны ралли хэтчбек, бүх дугуй хөтөлдөг, тэнцвэртэй',ten:'Old-school rally hatch, all-wheel drive, well balanced',awd:1,h:{a:1,v:1,g:1,t:1,s:1,m:1,r:0},
  zf:-1.28,zr:1.25,zn:1.985,zt:1.985,ns:.10,ts:.05,hi:1.71,fl:.965,ar:.60,ex:2.5,
  top:[[-2.05,.78],[-1.96,.865],[-1.84,.93],[-1.5,.985],[-1.1,1.03],[-.75,1.07],[-.3,1.095],[1.6,1.105],[1.86,1.085],[1.97,1.03]],plan:[[-2.05,.60],[-1.97,.70],[-1.84,.765],[-1.55,.80],[-1.1,.818],[0,.826],[1.2,.818],[1.62,.80],[1.86,.768],[1.98,.70]],
  A:[-.74,1.07],B:[-.077,1.705],C:[1.181,1.705],D:[1.71,1.07],wb:.765,ti:.28,bulge:[.27,.05,-1.16,.40],bump:[.575,.105,.14],pil:[.415,1.15],doors:[-.626,.418],
  face:'pods',tail:'blocks',wing:'roof',louvres:1,scoop:1,vents:1,liv:'sill',roof:'#e9ecf0',rims:0,flap:['#c9252b','#16191e'],pipes:[.36,.49],mir:0},
 {id:'shonkhor',mn:'Шонхор',en:'Shonkhor',tmn:'Богино, өргөн хэтчбек, огцом хурдалдаг, хурдан эргэдэг',ten:'Short, wide hatch that leaps forward and turns in fast',awd:1,h:{a:1.05,v:0.99,g:1.02,t:1.07,s:1.06,m:.94,r:0},
  zf:-1.25,zr:1.27,zn:1.90,zt:1.86,ns:.16,ts:.22,hi:1.70,fl:1.005,ar:.625,ex:3.3,
  top:[[-1.96,.78],[-1.86,.90],[-1.6,.99],[-1.2,1.055],[-.8,1.11],[0,1.135],[1.5,1.15],[1.80,1.13],[1.88,1.06]],plan:[[-1.96,.56],[-1.84,.70],[-1.55,.795],[-1.1,.83],[0,.838],[1.2,.832],[1.6,.80],[1.86,.72]],
  A:[-.82,1.10],B:[-.06,1.69],C:[1.06,1.655],D:[1.60,1.15],wb:.775,ti:.30,bump:[.60,.15,.13],paint:1,pil:[.44,1.02],doors:[-.66,.46],
  face:'stack',tail:'vert',wing:'double',scoop:1,vents:2,liv:'slash',rims:1,flap:['#f0b418','#f0b418'],pipes:[0],mir:.03},
 {id:'chono',mn:'Чоно',en:'Chono',tmn:'Бүх дугуй хөтөлдөг седан, том далавчтай, наалдац сайтай',ten:'All-wheel-drive saloon with a tall wing and strong grip',awd:1,h:{a:0.99,v:1.015,g:1.055,t:.97,s:1.02,m:1.06,r:0},
  zf:-1.31,zr:1.28,zn:2.01,zt:2.09,ns:.13,ts:.02,hi:1.68,fl:.965,ar:.60,ex:2.3,
  top:[[-2.08,.76],[-1.97,.86],[-1.8,.92],[-1.4,.985],[-1.0,1.03],[-.7,1.065],[.3,1.10],[1.3,1.125],[1.9,1.135],[2.05,1.11],[2.12,1.05]],plan:[[-2.08,.58],[-1.96,.70],[-1.7,.785],[-1.2,.822],[0,.83],[1.3,.822],[1.8,.79],[2.02,.745],[2.11,.68]],
  A:[-.76,1.06],B:[.02,1.67],C:[.84,1.665],D:[1.44,1.125],wb:.77,ti:.29,bump:[.59,.14,.13],paint:1,pil:[.36,.98],doors:[-.64,.36,1.14],
  face:'bar',tail:'wide',wing:'high',vents:2,liv:'sweep',rims:2,flap:['#16191e','#16191e'],pipes:[-.52,.52],mir:0},
 {id:'irves',mn:'Ирвэс',en:'Irves',tmn:'Өндөр кроссовер, гүн цасанд хамгийн сайн явдаг',ten:'Tall crossover, the best of all in deep snow',awd:1,h:{a:0.94,v:0.988,g:1.03,t:.98,s:.52,m:1.15,r:0},
  zf:-1.27,zr:1.27,zn:1.92,zt:1.89,ns:.10,ts:.12,hi:1.85,fl:.985,ar:.615,ex:2.9,clad:.60,
  top:[[-1.99,.90],[-1.88,1.02],[-1.6,1.10],[-1.2,1.15],[-.8,1.195],[.2,1.215],[1.5,1.235],[1.80,1.22],[1.90,1.14]],plan:[[-1.99,.60],[-1.87,.72],[-1.55,.80],[-1.1,.828],[0,.836],[1.2,.828],[1.62,.80],[1.90,.72]],
  A:[-.80,1.19],B:[-.14,1.81],C:[1.18,1.79],D:[1.70,1.235],wb:.782,ti:.24,bump:[.615,.165,.13],pil:[.42,1.08],doors:[-.66,.44,1.16],
  face:'slots',tail:'vert',wing:'lip',rails:1,bar:1,liv:'none',rims:3,flap:['#16191e','#16191e'],pipes:[.44],mir:.11},
 {id:'yangir',mn:'Янгир',en:'Yangir',tmn:'Нам, шовх хошуут купе, дээд хурд нь хамгийн өндөр',ten:'Low wedge coupe with the highest top speed',awd:1,h:{a:0.995,v:1.04,g:.985,t:.97,s:1.14,m:1.0,r:0},
  zf:-1.32,zr:1.24,zn:2.09,zt:2.02,ns:.30,ts:-.10,hi:1.60,fl:.955,ar:.585,ex:2.05,
  blend:.17,top:[[-2.16,.68],[-2.05,.765],[-1.8,.855],[-1.45,.935],[-1.0,.98],[-.7,1.01],[0,1.035],[1.0,1.055],[1.6,1.075],[1.92,1.125],[2.03,1.13],[2.08,1.08]],plan:[[-2.16,.58],[-2.02,.70],[-1.7,.785],[-1.2,.82],[0,.826],[1.2,.82],[1.7,.79],[1.96,.75],[2.06,.70]],
  A:[-.70,1.0],B:[.16,1.565],C:[.60,1.575],D:[1.78,1.09],wb:.745,ti:.33,bump:[.56,.10,.12],pil:[.58],doors:[-.56,.62],
  face:'visor',tail:'line',wing:'blade',vents:1,liv:'nose',rims:4,flap:['#16191e','#16191e'],pipes:[.38,.50],mir:-.06},
 {id:'buga',mn:'Буга',en:'Buga',tmn:'Арын хөтлөгчтэй купе, урт дрифтэнд зориулсан',ten:'Rear-wheel-drive coupe made for long drifts',awd:0,h:{a:1.0,v:1.02,g:.975,t:1.08,s:1.22,m:1.02,r:.55},
  zf:-1.37,zr:1.27,zn:2.05,zt:2.07,ns:.06,ts:.03,hi:1.62,fl:.955,ar:.59,ex:2.1,
  blend:.16,top:[[-2.12,.75],[-2.0,.86],[-1.8,.92],[-1.4,.975],[-1.0,1.0],[-.5,1.035],[.4,1.065],[1.3,1.09],[1.85,1.115],[2.02,1.125],[2.10,1.05]],plan:[[-2.12,.60],[-2.0,.71],[-1.7,.785],[-1.2,.82],[0,.828],[1.2,.822],[1.7,.79],[1.98,.74],[2.09,.68]],
  A:[-.50,1.03],B:[.20,1.60],C:[.80,1.595],D:[1.40,1.095],wb:.755,ti:.31,bump:[.575,.12,.13],paint:1,pil:[.70],doors:[-.40,.74],
  face:'wedge',tail:'slim',wing:'boot',vents:0,liv:'center',rims:5,flap:['#16191e','#16191e'],pipes:[-.44,-.33],mir:-.03},
 {id:'tuulai',mn:'Туулай',en:'Tuulai',tmn:'Дээвэргүй, хамгийн хөнгөн, арын хөтлөгчтэй, маш эвсэлтэй',ten:'Open, lightest of all, rear-wheel drive and very nimble',awd:0,h:{a:1.12,v:0.985,g:.97,t:1.15,s:1.30,m:.84,r:.42},
  zf:-1.24,zr:1.19,zn:1.86,zt:1.84,ns:.12,ts:.14,hi:1.45,fl:.945,ar:.585,ex:2.0,open:1,
  blend:.18,top:[[-1.93,.72],[-1.82,.83],[-1.5,.935],[-1.1,.975],[-.6,.99],[-.2,1.0],[.8,1.0],[1.3,.985],[1.65,.945],[1.88,.86]],plan:[[-1.93,.55],[-1.8,.67],[-1.5,.765],[-1.05,.805],[0,.812],[1.0,.805],[1.45,.775],[1.75,.70],[1.88,.62]],
  bump:[.55,.10,.11],pil:[],doors:[-.36,.62],
  face:'single',tail:'dots',wing:'none',vents:1,liv:'center',rims:0,flap:['#c9252b','#16191e'],pipes:[.0],mir:-.10},
 {id:'takhi',mn:'Тахь',en:'Takhi',tmn:'Урт универсал, хүнд, тогтвортой, мөргөлдөөнд бат бөх',ten:'Long estate, heavy and steady, hard to push aside',awd:1,h:{a:0.925,v:1.018,g:1.035,t:.92,s:.74,m:1.22,r:0},
  zf:-1.33,zr:1.30,zn:2.04,zt:2.11,ns:.09,ts:.06,hi:1.71,fl:.96,ar:.595,ex:2.6,
  top:[[-2.11,.79],[-1.99,.88],[-1.8,.935],[-1.4,.99],[-1.0,1.03],[-.7,1.065],[.3,1.095],[1.7,1.11],[2.0,1.10],[2.12,1.04]],plan:[[-2.11,.61],[-1.99,.715],[-1.7,.79],[-1.2,.822],[0,.83],[1.4,.826],[1.85,.80],[2.03,.76],[2.12,.70]],
  A:[-.76,1.065],B:[-.06,1.69],C:[1.66,1.675],D:[1.97,1.10],wb:.772,ti:.26,bump:[.59,.125,.13],pil:[.36,1.04],doors:[-.64,.36,1.10],
  face:'lamps',tail:'tall',wing:'lip',rails:1,liv:'two',rims:3,flap:['#1f5fc4','#16191e'],pipes:[.42],mir:0}];
const model=id=>MODELS.find(m=>m.id===id)||MODELS[0];SET.md=model(SET.md).id;MODELS.forEach(warp);
/* the solid itself */
function field(sp){const{A,B,C,D,wb,ti,top:tl,plan:pl,zf,zr,zn,zt,ns,ts,fl,ex,bulge:bg,Y,kz,wr,ay,aR}=sp;let cabin=null;
 if(A){const l=Math.hypot(B[0]-A[0],B[1]-A[1]),m=Math.hypot(D[0]-C[0],C[1]-D[1]),f0=(B[0]-A[0])/l,f1=(B[1]-A[1])/l,r0=(D[0]-C[0])/m,r1=(C[1]-D[1])/m,ct=Math.cos(ti),st=Math.sin(ti),zm=(B[0]+C[0])/2,hf=Math.max(.6,(C[0]-B[0])/2+.1);
  cabin=(x,y,z)=>{const a=Math.abs(x),w=(y-A[1])*f0-(z-A[0])*f1,r=(y-D[1])*r0+(z-D[0])*r1,s=(a-wb)*ct+(y-1.07)*st+.012*(z-zm)*(z-zm),q=clamp((z-B[0])/(C[0]-B[0]),0,1),t=y-lerp(B[1],C[1],q)+.045*(a/.6)**2+.018*((z-zm)/hf)**2;return Math.max(smax(smax(smax(w,r,.05),s,.11),t,.12),.9-y,z-zt+.07)}}
 return(x,y,z)=>{const a=Math.abs(x),up=y-.74,T0=poly(tl,z),sd=(a-poly(pl,z)+(up>0?.36:.22)*up*up-.012*sm(.865,.90,y))*.98,tp=(y-T0+.03*(a/.8)**2)*.96;
  let d=smax(sd,tp,.10);d=smax(d,.47-y,.06);d=smax(d,-(z+zn)+ns*Math.max(0,y-.66),.09);d=smax(d,z-zt+ts*Math.max(0,y-.8),.09);
  if(cabin)d=smin(d,cabin(x,y,z),.045);
  if(sp.open){d=smax(d,-rbox(x,y-1.14,z-.36,.585,.36,.52,.14),.035);const h=Math.hypot((a-.31)*1.05,(y-.99)*1.1,Math.max(0,z-.98)*.42,Math.min(0,z-.98)*2)-.185;d=smin(d,h,.06)}
  if(bg)d=smin(d,rbox(x,y-T0-.012,z-bg[2],bg[0],bg[1],bg[3],.045),.07);
  const yr=Y(y)-ay;for(const w of[zf,zr]){const rz=(z-w)*kz,o=Math.pow(Math.pow(Math.abs(yr),ex)+Math.pow(Math.abs(rz),ex),1/ex);let f=smax(o-aR,a-(fl-.075*sm(.12,.46,yr)),.04);f=smax(f,.62-a,.05);f=smax(f,.44-y,.03);d=smin(d,f,sp.blend||.10)}
  for(const w of[zf,zr]){const c=Math.max(Math.hypot(yr,(z-w)*kz)-wr-.050,y-T0+.115-2.4*Math.max(0,a-.655));d=smax(d,-smax(c,.50-a,.03),.022)}
  return d}}
function bumper(sp){const[yc,hh,out]=sp.bump,F0=sp.zn+out,R0=sp.zt+out,pl=sp.plan;return(x,y,z)=>{const a=Math.abs(x),v=smax(Math.abs(y-yc)-hh-.003,a-poly(pl,z)-.035,.05);
 const fr=smax(smax(v,-(z+F0)+.085*(a/.8)**2,.06),z-sp.zf+.52,.02),lip=smax(smax(Math.abs(y-.445)-.018,a-.74,.02),smax(-(z+F0-.025)+.09*(a/.8)**2,z-sp.zf+.47,.02),.02),re=smax(smax(v,z-R0+.07*(a/.8)**2,.06),sp.zr+.55-z,.02);
 return Math.min(smin(fr,lip,.02),re)}}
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
/* part flags: 0 plain, 1 paint, 2 stripe, 3 glass, 4 tail lamp, 5 headlamp, 7 LED, 8 round lens */
/* parts that can break: 0 the body, 1 front bumper, 2 rear bumper, 3 wing, 4 and 5 right and left mirror, 6 windscreen, 7 rear screen, 8 and 9 right and left side glass */
class Skin{constructor(){this.p=[];this.n=[];this.c=[];this.f=[];this.i=[];this.q=0}
 add(m,k,f,pick,part){const o=this.p.length/3;for(const v of m.p)this.p.push(v);for(const v of m.n)this.n.push(v);for(let i=0;i<m.p.length/3;i++){let q=k,e=f;if(pick){const r=pick(m.p[i*3],m.p[i*3+1],m.p[i*3+2],m.n[i*3],m.n[i*3+1],m.n[i*3+2]);if(r){q=r[0];e=r[1]}}col.set(q);this.c.push(col.r,col.g,col.b);this.f.push(e+16*(part?part(m.p[i*3+2]):this.q))}for(const v of m.ix)this.i.push(v+o)}
 mesh(m,f=0){const p=m.p,n=creased(p,38),o=this.p.length/3;for(let i=0;i<p.length;i++){this.p.push(p[i]);this.n.push(n[i]);this.c.push(m.c[i])}for(let i=0;i<p.length/3;i++){this.f.push(f+16*this.q);this.i.push(o+i)}}
 /* lay a patch on the field F: q(u,v) gives a point outside, dir points inward */
 lay(F,nu,nv,q,dir,off,k,f){const o=this.p.length/3;col.set(k);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){let[x,y,z]=q(i/nu,j/nv);for(let s=0;s<26;s++){const d=F(x,y,z);if(Math.abs(d)<.0006)break;const t=clamp(d*.92,-.06,.12);x+=dir[0]*t;y+=dir[1]*t;z+=dir[2]*t}
   const e=.012,a=F(x+e,y,z)-F(x-e,y,z),b=F(x,y+e,z)-F(x,y-e,z),c=F(x,y,z+e)-F(x,y,z-e),l=Math.hypot(a,b,c)||1;this.p.push(x+a/l*off,y+b/l*off,z+c/l*off);this.n.push(a/l,b/l,c/l);this.c.push(col.r,col.g,col.b);this.f.push(f+16*this.q);
   if(i<nu&&j<nv){const w=nu+1,s=o+j*w+i;this.i.push(s,s+1,s+w+1,s,s+w+1,s+w)}}return this}
 /* drawing to true size, normals included */
 fit(sp){const{p,n}=this,{Y,dY,kx,kz}=sp;for(let i=0;i<p.length;i+=3){const x=n[i]/kx,y=n[i+1]/dY(p[i+1]),z=n[i+2]/kz,l=Math.hypot(x,y,z)||1;n[i]=x/l;n[i+1]=y/l;n[i+2]=z/l;p[i]*=kx;p[i+1]=Y(p[i+1]);p[i+2]*=kz}return this}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('aP',new T.Float32BufferAttribute(this.f,1));g.setIndex(this.i);return g}}
function carBody(sp,h,fine){const F=sp.F||(sp.F=field(sp)),BF=sp.BF||(sp.BF=bumper(sp)),{A,B,C,D,wb,ti,zf,zr,zn,zt,top:TL,plan:PL}=sp,S0=new Skin(),dk='#1a1f26',blk='#0c0f13',ln='#1b2027',seg=fine?1:.5,N1=n=>Math.max(1,Math.round(n*seg));
 const AF=(sp.aR+.05)/sp.kz,nose=zn+sp.bump[2],rear=zt+sp.bump[2],deck=z=>poly(TL,z),line=(P,Q,y)=>P[0]+(Q[0]-P[0])*(y-P[1])/(Q[1]-P[1]),wide=y=>wb-(y-1.07)*Math.tan(ti);
 S0.add(nets(F,[-1.12,.36,-zn-.16,1.12,sp.hi+.15,zt+.16],h),'#ffffff',1);
 S0.add(nets(BF,[-1.0,.36,-nose-.14,1.0,sp.bump[0]+sp.bump[1]+.08,rear+.14],h*.8),sp.paint?'#ffffff':dk,sp.paint?1:0,null,z=>z<0?1:2);
 const side=s=>[-s,0,0],flip=(s,q)=>s>0?q:(u,v)=>q(1-u,v);
 const strip=(s,y0,y1,z0,z1,k,f,n=14,off=.004,dy=0)=>S0.lay(F,N1(n),y1-y0>.2?N1(6):1,flip(s,(u,v)=>{const w=s>0?u:u;return[s*1.05,lerp(y0,y1,v)+dy*(1-w),lerp(z1,z0,w)]}),side(s),off,k,f);
 /* whatever fn builds belongs to part q */
 const on=(q,fn)=>{const old=S0.q;S0.q=q;fn();S0.q=old},own=(q,fn)=>on(q,()=>{const keep=m;m=new Mesher();fn();if(m.p.length)S0.mesh(m);m=keep});
 /* patches pressed onto the nose, the tail and the upper surfaces */
 const front=(x0,x1,y0,y1,k,f,o={})=>on(o.F?1:S0.q,()=>S0.lay(o.F||F,N1(o.n||6),N1(o.m||3),(u,v)=>[lerp(x1,x0,u),lerp(y0,y1,v)+(o.sl||0)*(Math.abs(lerp(x1,x0,u))-Math.min(Math.abs(x0),Math.abs(x1))),-2.7],[0,0,1],o.off??.005,k,f)),
  back=(x0,x1,y0,y1,k,f,o={})=>on(o.F?2:S0.q,()=>S0.lay(o.F||F,N1(o.n||6),N1(o.m||3),(u,v)=>[lerp(x0,x1,u),lerp(y0,y1,v),2.7],[0,0,-1],o.off??.005,k,f)),
  over=(x0,x1,z0,z1,k,f,o={})=>S0.lay(F,N1(o.n||2),N1(o.m||10),(u,v)=>[lerp(x0,x1,u)+(o.dx||0)*v,2.2,lerp(z1,z0,v)],[0,-1,0],o.off??.004,k,f),
  two=(f,x0,x1,...r)=>{f(x0,x1,...r);f(-x1,-x0,...r)};
 let m=new Mesher();const paint=new Mesher(),stripe=new Mesher(),cyl=(r,l,x,y,z,c,ax='z',n=14,r2=r)=>{const q=new T.CylinderGeometry(r,r2,l,fine?n:6);if(ax==='z')q.rotateX(Math.PI/2);if(ax==='x')q.rotateZ(Math.PI/2);round(q,x,y,z,c)},
  round=(q,x,y,z,c,o=m)=>o.geo(q.scale(1/sp.kx,1/sp.dY(y),1/sp.kz).translate(x,y,z),c);
 const ext=(sh,d,b,x)=>{const e=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:10});e.translate(0,0,-d/2);e.rotateY(-Math.PI/2);e.translate(x,0,0);return e};
 /* a round lens: bright in the middle, dark toward the rim */
 const lens=(x,y,z,r,f=7)=>{const rg=fine?[0,.35,.72,.86,1]:[0,1],n=fine?20:9,o=S0.p.length/3,v=[.95,.80,.42,.62,.30];rg.forEach((q,j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;S0.p.push(x+Math.cos(a)*q*r/sp.kx,y+Math.sin(a)*q*r/sp.dY(y),z+.012*q*q);S0.n.push(Math.cos(a)*q*.4,Math.sin(a)*q*.4,-.92);const g=fine?v[j]:j?.4:.95;S0.c.push(g,g*.985,g*.90);S0.f.push(f+16*S0.q);if(j&&i<n){const a0=o+(j-1)*(n+1)+i,b0=o+j*(n+1)+i;S0.i.push(a0,b0+1,b0,a0,a0+1,b0+1)}}})};
 const pod=(x,y,z,r)=>{r*=.86;cyl(r*1.12,.12,x,y,z+.065,blk,'z',18,r*.82);round(new T.TorusGeometry(r*1.02,r*.08,6,fine?22:8),x,y,z,'#8f979f');lens(x,y,z-.004,r*.95)};
 /* doors, seams, handles, filler */
 const d0=sp.doors[0],dn=sp.doors[sp.doors.length-1],hy=A?A[1]-.115:.90;
 for(const s of[1,-1]){strip(s,.47,.53,zf+AF-.03,zr-AF+.03,dk,0);for(const z of sp.doors)strip(s,.53,hy+.10,z-.006,z+.006,ln,0,1,.0045);strip(s,.533,.543,d0,dn,ln,0,10,.0045);
  if(fine){for(let i=1;i<sp.doors.length;i++)strip(s,hy-.015,hy+.017,sp.doors[i]-.22,sp.doors[i]-.06,blk,0,2,.012);strip(s,hy+.01,hy+.095,zr+.16,zr+.29,ln,0,3,.004);strip(s,hy+.02,hy+.085,zr+.17,zr+.28,'#ffffff',1,3,.007);{const y=Math.min(sp.bump[0]+.22,deck(-zn+.115)-.11);strip(s,y,y+.03,-zn+.075,-zn+.155,'#f28a1c',5,2,.006)}}}
 /* livery */
 const W0='#ffffff';
 for(const s of[1,-1]){
  if(sp.liv==='sill'){strip(s,.565,.625,zf+AF,zr-AF,W0,2);strip(s,.64,.657,zf+AF,zr-AF,W0,2)}
  if(sp.liv==='two'){strip(s,.532,.70,zf+AF,zr-AF,W0,2,16,.0042)}
  if(sp.liv==='sweep'){strip(s,.60,.72,zf+AF+.02,zr-AF,W0,2,18,.0042,.10);strip(s,.745,.765,zf+AF+.02,zr-AF,W0,2,18,.0042,.10)}
  if(sp.liv==='slash')for(let i=0;i<4;i++)S0.lay(F,N1(3),N1(8),flip(s,(u,v)=>[s*1.05,lerp(.55,1.03,v),lerp(.60,.60-.095+i*.022,u)-i*.125+v*.16]),side(s),.0045,W0,2);
  if(sp.liv==='nose'){strip(s,.72,.80,zf+AF,zr-AF,W0,2,16,.0042,-.0);over(s*.50-.05,s*.50+.05,-zn+.12,A[0]-.10,W0,2,{m:12})}}
 if(sp.liv==='center'){const z1=A?A[0]-.07:-.30;for(const x of[-.15,.15])over(x-.085,x+.085,-zn+.10,z1,W0,2,{m:14});if(A)for(const x of[-.15,.15])over(x-.085,x+.085,B[0]+.05,C[0]-.05,W0,2,{m:10})}
 if(sp.roof&&A)over(-.50,.50,B[0]+.055,C[0]-.05,sp.roof,0,{n:8,m:8});
 /* glass: rubber seal first, tinted pane on top */
 const pane=(c,dir,n0,n1,f=3,k='#0b1118')=>{const P=(u,v)=>{const a=c[0],b=c[1],d=c[3],e=c[2];return[0,1,2].map(i=>lerp(lerp(a[i],b[i],u),lerp(d[i],e[i],u),v)-dir[i]*.12)},l=Math.hypot(...dir),D0=dir.map(v=>v/l);S0.lay(F,N1(n0),N1(n1),P,D0,.004,blk,0);const q=.028;S0.lay(F,N1(n0),N1(n1),(u,v)=>P(q+u*(1-2*q),q*1.5+v*(1-3*q)),D0,.009,k,f)};
 if(A){const f0=B[0]-A[0],f1=B[1]-A[1],fl=Math.hypot(f0,f1),r0=D[0]-C[0],r1=C[1]-D[1],rl=Math.hypot(r0,r1),ya=A[1]+.035,yb=B[1]-.05,yc=C[1]-.055,yd=D[1]+.055;
  S0.q=6;pane([[wide(ya)-.085,ya,line(A,B,ya)],[-wide(ya)+.085,ya,line(A,B,ya)],[-wide(yb)+.082,yb,line(A,B,yb)],[wide(yb)-.082,yb,line(A,B,yb)]],[0,-f0/fl,f1/fl],12,8);
  S0.q=7;pane([[-wide(yd)+.085,yd,line(D,C,yd)],[wide(yd)-.085,yd,line(D,C,yd)],[wide(yc)-.082,yc,line(D,C,yc)],[-wide(yc)+.082,yc,line(D,C,yc)]],[0,-r0/rl,-r1/rl],12,8);
  const y0=Math.max(A[1],D[1])+.045,y1=Math.min(B[1],C[1])-.09,za=[line(A,B,y0)+.14,line(A,B,y1)+.07],zb=[line(D,C,y0)-.15,line(D,C,y1)-.05],E=[za,...sp.pil.map(z=>[z,lerp(z,(B[0]+C[0])/2,.09)]),zb];
  for(const s of[1,-1])for(let i=0;i<E.length-1;i++){const g0=i?.03:0,g1=i<E.length-2?.03:0,P=[[s*(wide(y0)+.05),y0,E[i+1][0]-g1],[s*(wide(y0)+.05),y0,E[i][0]+g0],[s*(wide(y1)+.05),y1,E[i][1]+g0],[s*(wide(y1)+.05),y1,E[i+1][1]-g1]];S0.q=s>0?8:9;pane(s>0?P:[P[1],P[0],P[3],P[2]],[-s,-.12,0],5,6)}
  S0.q=0;  if(fine){for(const s of[1,-1]){const w=new T.BoxGeometry(.5,.014,.018);w.rotateZ(.09);m.geo(w.translate(s*.28+.05,A[1]+.065,A[0]+.005),blk)}if(sp.wing!=='high'){const q=new T.BoxGeometry(.42,.012,.014);q.rotateZ(.05);m.geo(q.translate(.18,D[1]+.065,D[0]+.025),blk);cyl(.022,.04,-.03,D[1]+.05,D[0]+.035,blk,'z',8)}}}
 /* bonnet: seams, vents, pins */
 const bz=A?A[0]:-.36,hw0=poly(PL,-1.3)-.135;for(const s of[1,-1])over(s*hw0-.006,s*hw0+.006,-zn+.125,bz-.06,ln,0,{n:1});over(-hw0,hw0,bz-.066,bz-.054,ln,0,{n:6,m:1});
 if(fine&&sp.vents===1)for(const s of[1,-1])for(let i=0;i<4;i++){const z=zf+.22+i*.075;m.box(s*.47,deck(z)+.006,z,.20,.012,.034,blk)}
 if(sp.vents===2){two(over,.14,.40,zf+.02,zf+.36,blk,0,{n:3,m:3,off:.006});if(fine)for(const s of[1,-1])for(let i=0;i<4;i++){const z=zf+.06+i*.085;m.box(s*.27,deck(z)+.012,z,.25,.010,.040,'#262d36')}}
 if(fine)for(const s of[1,-1]){const z=-zn+.285;cyl(.02,.02,s*.46,deck(z)+.005,z,'#c9ced3','y',8)}
 if(sp.rails)for(const s of[1,-1]){const x=s*(wide(B[1])-.09),zc=(B[0]+C[0])/2,l=C[0]-B[0]-.12;m.box(x,B[1]+.035,zc,.035,.028,l,'#20262e');for(const z of[-l/2+.05,0,l/2-.05])m.box(x,B[1]+.005,zc+z,.045,.06,.06,'#20262e')}
 /* louvres over the rear screen */
 if(sp.louvres){for(const s of[1,-1])m.quad([s*.61-.016,1.15,1.69],[s*.61+.016,1.15,1.69],[s*.50+.016,1.63,1.29],[s*.50-.016,1.63,1.29],blk);
  for(let i=0;i<(fine?8:5);i++){const t=.10+i*(fine?.112:.19),y=lerp(1.10,1.66,t),z=1.715-(y-1.07)*.833,w=lerp(.70,.555,t)*.90;m.fr(y,y+.011,[w,z+.012,z+.070],[w,z+.012,z+.060],'#1b222a')}}
 /* chassis: floor, axles, dampers, exhaust */
 const yx=sp.yi(sp.wr),ye=sp.yi(.27),yf=sp.yi(.17);m.box(0,.62,0,.98,.36,3.4,blk);m.box(0,.44,0,1.2,.05,2.0,'#23292f');
 for(const z of[zf,zr]){cyl(.03,1.45,0,yx,z,'#3a4149','x',8);m.box(0,yx,z,.24,.16,.24,'#2b3138');for(const s of[1,-1]){m.box(s*.46,yx-.06,z,.5,.03,.13,'#444c55');cyl(.045,.32,s*.55,yx+.18,z+.02,'#2f363e','y',8);if(fine)for(let i=0;i<5;i++)round(new T.TorusGeometry(.06,.010,5,10).rotateX(Math.PI/2),s*.55,yx+.08+i*.045,z+.02,'#b0322a')}}
 const px=sp.pipes[0]>=0?.25:-.25;cyl(.028,2.4,px,sp.yi(.2),.7,'#5d656d','z',8);
 for(const s of[1,-1]){m.box(s*.88,yf,zf+(sp.wr+.10)/sp.kz,.2,.20,.014,sp.flap[0]);m.box(s*.88,yf,zr+(sp.wr+.10)/sp.kz,.2,.20,.014,sp.flap[1])}
 /* ---- faces ---- */
 const LED='#eef4fb',R1='#d81a1a',R2='#ff5a44',yb=sp.bump[0],fb={F:BF},ty=deck(-zn+.05)-.02;
 const mesh=(x,y0,y1,n)=>{if(fine)for(let i=0;i<n;i++)front(-x,x,lerp(y0,y1,(i+.5)/n)-.005,lerp(y0,y1,(i+.5)/n)+.005,'#59626b',0,{...fb,off:.012,n:8,m:1})};
 if(sp.face==='pods'){m.box(0,.775,-zn-.015,.80,.15,.07,blk);if(fine)for(let i=0;i<4;i++)m.box(0,.72+i*.036,-zn-.053,.78,.009,.012,'#59626b');m.box(0,.775,-zn-.06,.11,.075,.016,'#d8292f');for(const s of[1,-1])m.box(s*.565,.775,-zn,.31,.18,.08,blk);
  own(1,()=>{m.box(0,.575,-nose,.86,.10,.03,blk);if(fine)for(let i=0;i<3;i++)m.box(0,.545+i*.03,-nose-.017,.84,.008,.008,'#39414a');m.box(0,.705,-nose-.005,1.06,.026,.05,blk);for(const x of[-.39,-.13,.13,.39]){pod(x,.835,-2.186,.10);m.box(x,.77,-2.13,.035,.13,.05,blk)}})}
 if(sp.face==='stack'){front(-.44,.44,.51,.70,blk,0,{...fb,n:10,off:.008});mesh(.42,.52,.69,5);two(front,.36,.655,.735,.895,blk,0,{n:5,m:3,off:.006});for(const y of[.752,.832])for(const x of[.395,.525])two(front,x,x+.105,y,y+.052,LED,7,{n:2,m:1,off:.012});two(front,.53,.66,.50,.60,blk,0,{...fb,off:.008});front(-.36,.36,.80,.835,blk,0,{n:8,m:1,off:.005})}
 if(sp.face==='bar'){front(-.67,.67,.775,.865,blk,0,{n:14,m:2,off:.006});front(-.65,.65,.825,.848,LED,7,{n:14,m:1,off:.012});two(front,.42,.62,.785,.812,'#aeb8c4',7,{n:3,m:1,off:.012});front(-.60,.60,.485,.60,blk,0,{...fb,n:12,m:2,off:.008});mesh(.36,.49,.60,3);own(1,()=>{for(const s of[1,-1])pod(s*.46,.64,-nose-.03,.115)})}
 if(sp.face==='slots'){front(-.66,.66,.84,.985,blk,0,{n:12,m:3,off:.006});for(let i=0;i<3;i++)two(front,.40+i*.095,.455+i*.095,.862,.965,LED,7,{n:1,m:3,off:.012});if(fine)for(let i=0;i<7;i++)front(-.315+i*.09,-.285+i*.09+.03,.862,.965,'#39424c',0,{n:1,m:2,off:.011});front(-.52,.52,.50,.64,'#59626b',0,{...fb,n:8,m:2,off:.009});front(-.40,.40,.66,.74,blk,0,{...fb,n:8,m:2,off:.008})}
 if(sp.face==='visor'){front(-.68,.68,.625,.735,blk,0,{n:14,m:3,off:.006});two(front,.36,.63,.645,.715,'#dfe6ee',5,{n:5,m:2,off:.012});own(1,()=>{for(const x of[-.12,.12])pod(x,.70,-zn-.10,.088)});front(-.5,.5,.50,.60,blk,0,{...fb,n:10,m:2,off:.008});mesh(.48,.50,.60,3)}
 if(sp.face==='wedge'){two(front,.27,.67,.70,.80,blk,0,{n:7,m:3,off:.006,sl:.12});two(front,.30,.64,.768,.788,LED,7,{n:6,m:1,off:.012,sl:.12});two(front,.34,.60,.715,.752,'#c9d2dc',5,{n:5,m:1,off:.012,sl:.12});front(-.50,.50,.49,.64,blk,0,{...fb,n:10,m:3,off:.008});mesh(.48,.50,.63,4)}
 if(sp.face==='single'){for(const s of[1,-1]){pod(s*.47,.735,-zn-.045,.105)}front(-.30,.30,.665,.735,blk,0,{n:8,m:2,off:.006});for(const x of[-.13,.13])pod(x,.80,-zn-.08,.082);front(-.45,.45,.49,.59,blk,0,{...fb,n:10,m:2,off:.008});mesh(.43,.49,.59,3)}
 if(sp.face==='lamps'){front(-.68,.68,.70,.86,blk,0,{n:14,m:3,off:.006});two(front,.45,.66,.72,.84,'#dfe3e4',5,{n:4,m:3,off:.012});if(fine)for(let i=0;i<4;i++)front(-.40,.40,.725+i*.033,.735+i*.033,'#59626b',0,{n:8,m:1,off:.012});own(1,()=>{for(const s of[1,-1])pod(s*.22,.79,-zn-.155,.15);m.box(0,.655,-nose+.005,.9,.03,.05,blk)});front(-.46,.46,.50,.62,blk,0,{...fb,n:10,m:2,off:.008})}
 own(1,()=>round(new T.TorusGeometry(.036,.011,6,12),.40,.50,-nose+.022,'#e0252b'));
 /* ---- tails ---- */
 const red=new Mesher(),amb=new Mesher(),tz=zt+.02;
 if(sp.tail==='blocks'){for(const s of[1,-1]){m.box(s*.60,.86,1.965,.33,.30,.07,blk)}m.box(0,1.012,1.972,.26,.03,.05,blk);if(fine){m.box(0,1.045,1.93,1.24,.010,.05,ln);for(const s of[1,-1])m.box(s*.425,.865,1.985,.010,.33,.02,ln);m.box(0,.705,1.99,.85,.010,.02,ln);m.box(0,.60,2.128,1.1,.05,.014,'#242b33')}
  for(const s of[1,-1]){for(let i=0;i<(fine?3:1);i++)for(let j=0;j<(fine?2:1);j++)red.box(s*(fine?.505+i*.096:.60),fine?.945-j*.066:.912,2.004,fine?.088:.28,fine?.058:.12,.016,i===0&&fine?R2:R1);amb.box(s*.665,.785,2.004,.13,.105,.016,'#8a4a1c');amb.box(s*.525,.785,2.004,.13,.105,.016,'#8d97a3')}}
 else{back(-.5,.5,yb-.075,yb+.02,blk,0,{...fb,n:10,m:2,off:.008});
  if(sp.tail==='vert'){const y1=deck(zt-.06)-.05;two(back,.52,.69,.74,y1,blk,0,{n:3,m:5,off:.005});two(back,.545,.665,.76,.88,R1,4,{n:2,m:2,off:.011});two(back,.545,.665,.90,y1-.02,R2,4,{n:2,m:2,off:.011});two(back,.42,.50,.76,.80,'#8d97a3',0,{n:1,m:1,off:.008})}
  if(sp.tail==='wide'){back(-.69,.69,.90,1.03,blk,0,{n:14,m:2,off:.005});back(-.67,.67,.985,1.005,R2,4,{n:14,m:1,off:.011});two(back,.36,.66,.915,.968,R1,4,{n:4,m:1,off:.011});two(back,.26,.34,.915,.968,'#8d97a3',0,{n:1,m:1,off:.011})}
  if(sp.tail==='line'){back(-.655,.655,.885,1.02,blk,0,{n:14,m:3,off:.005});for(let i=0;i<4;i++)two(back,.235+i*.10,.32+i*.10,.912,.992,i%2?R1:R2,4,{n:1,m:2,off:.011})}
  if(sp.tail==='slim'){two(back,.30,.68,.86,.985,blk,0,{n:6,m:2,off:.005});two(back,.33,.66,.925,.965,R1,4,{n:5,m:1,off:.011});two(back,.45,.66,.875,.905,R2,4,{n:4,m:1,off:.011});two(back,.33,.42,.875,.905,'#8d97a3',0,{n:1,m:1,off:.011})}
  if(sp.tail==='dots')for(const s of[1,-1])for(const x of[.36,.55]){cyl(.066,.04,s*x,.78,zt+.0,blk,'z',16);cyl(.052,.03,s*x,.78,zt+.018,x>.5?R1:R2,'z',16)}
  if(sp.tail==='tall'){two(back,.60,.725,.74,1.06,blk,0,{n:2,m:6,off:.005});two(back,.615,.71,.76,.85,'#8a4a1c',0,{n:1,m:1,off:.011});two(back,.615,.71,.87,1.04,R1,4,{n:1,m:3,off:.011})}}
 m.fr(.37,.49,[.5,sp.zr+.37,zt-.065],[.56,sp.zr+.37,zt+.065],blk);for(let i=-3;i<4;i++)m.box(i*.15,.415,zt-.065,.014,.15,.34,'#343c45');
 for(const x of sp.pipes){const r=sp.pipes.length>1?.036:.046;cyl(r,.26,x,ye,rear-.075,'#aeb5bb','z',16);cyl(r*.8,.01,x,ye,rear+.057,'#050607','z',16)}
 own(2,()=>round(new T.TorusGeometry(.036,.011,6,12),sp.pipes[0]<-.4?.30:-.40,.50,rear-.012,'#e0252b'));
 /* ---- roof scoop, aerial, light bar, wings ---- */
 if(A){const ry=B[1]+.02,az=C[0]-.36;if(sp.scoop){const z=B[0]+.077;m.fr(ry,ry+.11,[.19,z,z+.42],[.14,z+.06,z+.38],'#eef1f3');m.box(0,ry+.05,z+.015,.26,.055,.02,blk)}
  cyl(.02,.03,.36,ry+.01,az,blk,'y',8);{const q=new T.CylinderGeometry(.004,.008,.85,5);q.rotateX(.18);m.geo(q.translate(.36,ry+.425,az+.08),blk)}
  if(sp.bar){const z=B[0]+.13;m.box(0,ry+.105,z,.98,.075,.07,blk);for(const s of[1,-1])m.box(s*.42,ry+.04,z+.02,.03,.10,.05,blk);for(let i=0;i<(fine?6:3);i++){const n=fine?6:3,w=.92/n;S0.mesh((()=>{const e=new Mesher();e.box(-.46+w*(i+.5),ry+.105,z-.037,w*.86,.052,.006,LED);return e})(),7)}}}
 else{/* open car: low screen, hoop, driver */
  const g=new Mesher();for(const[x,w]of[[0,.98]]){const q=new T.BoxGeometry(w,.17,.012);q.rotateX(-.75);g.geo(q.translate(x,1.055,-.215),'#26323f')}S0.mesh(g,3);
  const hoop=new T.CatmullRomCurve3([[-.60,.90],[-.60,1.20],[-.50,1.39],[-.3,1.435],[.3,1.435],[.50,1.39],[.60,1.20],[.60,.90]].map(([x,y])=>new T.Vector3(x,y,.90)));m.geo(new T.TubeGeometry(hoop,fine?26:10,.026,fine?8:4),'#d8dde2');for(const s of[1,-1]){const q=new T.CylinderGeometry(.02,.02,.72,6);q.rotateX(-.86);m.geo(q.translate(s*.42,1.15,1.165),'#d8dde2')}
  m.box(0,.70,.36,1.05,.10,.9,blk);for(const s of[1,-1]){m.box(s*.29,.86,.62,.42,.50,.12,'#20262e');m.box(s*.29,.70,.40,.42,.14,.46,'#20262e')}
  m.fr(.80,1.14,[.20,.30,.56],[.17,.34,.58],'#2b3a55',-.29);round(new T.SphereGeometry(.135,fine?18:8,fine?14:6),-.29,1.27,.44,'#ffffff',stripe);m.box(-.29,1.275,.30,.20,.075,.05,'#0a0d11');
  round(new T.TorusGeometry(.17,.014,6,18).rotateX(-.35),-.29,1.0,.02,blk);
  cyl(.018,.03,.52,.97,1.30,blk,'y',8);{const q=new T.CylinderGeometry(.004,.008,.8,5);q.rotateX(.18);m.geo(q.translate(.52,1.37,1.37),blk)}}
 const foil=(z0,z1,y,w,k='#f1f3f5',lift=.045)=>{const q=new T.Shape(),l=z1-z0;q.moveTo(z0,y);q.quadraticCurveTo(z0+l*.07,y+.037,z0+l*.44,y+.025);q.lineTo(z1,y+.015+lift);q.lineTo(z1,y-.007+lift);q.quadraticCurveTo(z0+l*.44,y-.018,z0,y);m.geo(ext(q,w,.007,0),k)},
  plate=(pts,x,msh=paint)=>{for(const s of[1,-1]){const q=new T.Shape();pts.forEach(([z,y],i)=>i?q.lineTo(z,y):q.moveTo(z,y));q.closePath();const g=new T.ExtrudeGeometry(q,{depth:.018,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2});g.translate(0,0,-.009);g.rotateY(-Math.PI/2);msh.geo(g.translate(s*x,0,0),'#ffffff')}};
 S0.mesh(m);m=new Mesher();S0.q=3;
 if(sp.wing==='roof'){foil(1.32,1.73,1.93,1.44);m.box(0,2.005,1.735,1.44,.05,.014,blk);for(const s of[1,-1])m.fr(1.62,1.93,[.014,1.18,1.40],[.014,1.44,1.62],blk,s*.36);plate([[1.23,1.86],[1.30,2.03],[1.79,2.075],[1.81,1.84]],.735)}
 if(sp.wing==='double'){const z=C[0]+.10;foil(z,z+.40,1.80,1.50,blk,.05);foil(z+.28,z+.60,1.93,1.50,'#ffffff',.07);plate([[z-.08,1.66],[z-.04,1.92],[z+.30,2.03],[z+.66,2.05],[z+.62,1.72],[z+.30,1.62]],.765);for(const s of[1,-1])m.fr(1.60,1.81,[.012,z-.02,z+.22],[.012,z+.06,z+.26],blk,s*.34)}
 if(sp.wing==='high'){const z=1.66;foil(z,z+.42,1.60,1.52,blk,.055);m.box(0,1.667,z+.43,1.50,.035,.012,'#ffffff');plate([[z-.05,1.50],[z-.05,1.66],[z+.47,1.74],[z+.47,1.50]],.775);for(const s of[1,-1])m.fr(1.10,1.60,[.016,z-.02,z+.20],[.016,z+.10,z+.30],blk,s*.50)}
 if(sp.wing==='lip'){const y=C[1]-.03,z=C[0]-.02,q=new T.Shape();q.moveTo(z,y);q.lineTo(z+.10,y+.045);q.lineTo(z+.32,y+.035);q.lineTo(z+.32,y+.008);q.lineTo(z+.10,y-.03);q.closePath();paint.geo(ext(q,1.10,.008,0),'#ffffff');const r3=new Mesher();r3.box(0,y+.018,z+.334,.30,.018,.006,R2);S0.mesh(r3,4)}
 if(sp.wing==='blade'){const z=1.74,y=1.225;foil(z,z+.30,y,1.36,blk,.035);for(const s of[1,-1])m.fr(1.08,y+.005,[.014,z+.02,z+.20],[.014,z+.06,z+.22],blk,s*.52)}
 if(sp.wing==='boot'){const q=new T.Shape(),z=1.88;q.moveTo(z-.10,1.10);q.quadraticCurveTo(z+.05,1.14,z+.17,1.215);q.lineTo(z+.185,1.20);q.lineTo(z+.16,1.10);q.closePath();paint.geo(ext(q,1.26,.008,0),'#ffffff')}
 if(m.p.length)S0.mesh(m);if(paint.p.length)S0.mesh(paint,1);S0.q=0;if(stripe.p.length)S0.mesh(stripe,2);
 /* mirrors */
 const mz=A?A[0]+.27:-.28,my=1.185+sp.mir,mb=A?0:-.045;for(const s of[1,-1]){S0.q=s>0?4:5;S0.add(nets((x,y,z)=>smin(rbox(x-s*(.945+mb),y-my,z-mz,.10,.075,.065,.04),rbox(x-s*(.82+mb),y-my+.055,z-mz,.09,.018,.03,.014),.03),[Math.min(s*.68,s*1.07),my-.105,mz-.10,Math.max(s*.68,s*1.07),my+.105,mz+.10],fine?.026:.05),'#ffffff',1);const q=new Mesher();q.box(s*(.945+mb),my,mz+.068,.15,.10,.006,'#8fa6bd');S0.mesh(q,3)}
 S0.q=0; if(sp.face==='pods'){const lit=new Mesher();for(const s of[1,-1]){lit.box(s*.635,.775,-2.028,.13,.145,.014,'#cfcab4');lit.box(s*.495,.775,-2.028,.13,.145,.014,'#d6d6cc')}S0.mesh(lit,5)}
 if(red.p.length)S0.mesh(red,4);if(amb.p.length)S0.mesh(amb,0);
 return S0.fit(sp).geo()}
/* wheel: rounded studded tyre, deep rim, eight spokes, brake disc */
const RIM=[{n:8,w:.046,k:'#eceff2',l:'#f4f6f8',b:'#8d959d'},{n:5,w:.034,k:'#f4f6f8',l:'#f4f6f8',b:'#3a4048',d:.17},{n:10,w:.026,k:'#2a3038',l:'#d9dee3',b:'#23282f'},{n:6,w:.075,k:'#aab2ba',l:'#c3cad1',b:'#6d757d'},{n:4,w:.17,k:'#e3e7ea',l:'#eef1f3',b:'#aeb5bc'},{n:5,w:.062,k:'#59626b',l:'#9aa3ab',b:'#30363d'}];
function wheel(fine,st=0){const R=RIM[st],m=new Mesher(),n=fine?26:12,pr=[[.25,-.13],[.34,-.147],[.385,-.134],[.405,-.09],[.405,.09],[.385,.134],[.34,.147],[.25,.13]].map(([a,b])=>new T.Vector2(a,b));
 m.geo(new T.LatheGeometry(pr,n).rotateZ(Math.PI/2),'#15181c');
 if(fine)for(let i=0;i<26;i++)for(const s of[1,-1]){const g=new T.BoxGeometry(.105,.028,.05);g.rotateY(s*.35);g.translate(s*.068,.406,0);g.rotateX((i+(s>0?.5:0))/26*Math.PI*2);m.geo(g,'#23272d')}
 m.geo(new T.CylinderGeometry(.255,.255,.16,fine?22:10,1,true).rotateZ(Math.PI/2),R.b);m.geo(new T.CylinderGeometry(.19,.19,.05,fine?18:8).rotateZ(Math.PI/2),'#5a6168');
 const sp=fine||R.n<7?R.n:5;for(const s of[1,-1]){m.geo(new T.TorusGeometry(.248,.014,fine?6:3,fine?26:10).rotateY(Math.PI/2).translate(s*.128,0,0),R.l);
  for(let i=0;i<sp;i++)for(const e of R.d&&fine?[-1,1]:[0]){const g=new T.BoxGeometry(.035,.2,R.w*(fine?1:1.25)*(R.d&&!fine?1.6:1));g.translate(s*.1,.15,0);g.rotateX(i/sp*Math.PI*2+e*(R.d||0));m.geo(g,R.k)}
  m.geo(new T.CylinderGeometry(.065,.08,.06,fine?12:6).rotateZ(Math.PI/2).translate(s*.105,0,0),R.k);
  if(fine)for(let i=0;i<4;i++){const g=new T.CylinderGeometry(.011,.011,.03,6).rotateZ(Math.PI/2);g.translate(s*.14,.042,0);g.rotateX(i/4*Math.PI*2+.4);m.geo(g,'#4a5057')}}
 const g=m.build(38);g.setAttribute('aP',new T.Float32BufferAttribute(new Float32Array(m.p.length/3),1));return g}
/* paint: sun highlight, sky and passing tree line mirrored in it; noise decides where snow freezes on, low rear surfaces first */
const H3=`float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3d(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
/* Bent metal. Every car carries a cage of 5 x 4 x 11 points around its body; a crash pushes those points (82-damage.js) and the skin between them follows, folding into sharp creases where it is squeezed.
   xyz of a point is how far it has moved, w how badly the metal is hurt. uQ says how each part is holding: 0 firm, up to 1 hanging by one side, 2 gone. */
const LX=5,LY=4,LZ=11,DENT=`uniform highp sampler2D uLat;uniform vec3 uBx;uniform float uQ[10],uJg,uHr;varying float vDn,vSt,vCr,vFd;
vec4 cage(vec3 p){vec3 g=clamp(vec3((p.x/uBx.x*.5+.5)*${LX-1}.,(p.y-.12)/uBx.y*${LY-1}.,(p.z/uBx.z*.5+.5)*${LZ-1}.),vec3(0.),vec3(${LX-1}.,${LY-1}.,${LZ-1}.));ivec3 i=ivec3(min(g,vec3(${LX-2}.,${LY-2}.,${LZ-2}.)));vec3 f=g-vec3(i);
#define CG(a,b,c) texelFetch(uLat,ivec2(i.x+a+(i.y+b)*${LX},i.z+c),0)
vec4 u=mix(mix(CG(0,0,0),CG(1,0,0),f.x),mix(CG(0,1,0),CG(1,1,0),f.x),f.y),v=mix(mix(CG(0,0,1),CG(1,0,1),f.x),mix(CG(0,1,1),CG(1,1,1),f.x),f.y);return mix(u,v,f.z);}
float tw(float x){return abs(fract(x)-.5)*2.;}
/* sheet metal gives way in a few long folds across the push, with smaller buckles between them */
float fold(vec3 p,float sd,out float cr){float a=tw(p.z*2.15+sin(p.x*3.1+p.y*2.3)*.34+sin(p.x*7.7)*.09),b=tw((p.x*1.1+p.y*1.5)*1.75+sin(p.z*4.3)*.30),c=tw(p.z*5.3+p.x*3.7+sin(p.y*9.)*.25);cr=max(smoothstep(.90,1.,max(a,1.-a)),smoothstep(.93,1.,max(b,1.-b))*.8);return mix(a*.56+b*.30+c*.14,a*.42+b*.42+c*.16,sd);}
vec3 bendP(vec3 p,vec3 n,float soft,out vec4 c,out float cr,out float fd){c=cage(p);float sd=smoothstep(.5,.85,abs(n.x)),k=fold(p,sd,cr),am=smoothstep(.02,.24,length(c.xyz))*soft;fd=k*am;return p+c.xyz-n*am*(k*mix(.115,.170,sd)-mix(.032,.045,sd));}
vec3 dN;
void dentIt(inout vec3 p,vec3 n,float fl,float q){dN=vec3(0.);vFd=0.;if(uHr<.5){vDn=vSt=vCr=0.;return;}vec4 c=cage(p);vDn=c.w;vCr=0.;float st=uQ[int(q+.5)];vSt=st;
 if(c.w>.03){float soft=fl>.5&&fl<2.5?1.:.22,cr,c2,f2;vec4 e;vec3 t1=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),t2=cross(n,t1),o=bendP(p,n,soft,c,cr,vFd),a=bendP(p+t1*.028,n,soft,e,c2,f2),b=bendP(p+t2*.028,n,soft,e,c2,f2);vCr=cr;dN=cross(a-o,b-o);p=o;}
 if(st!=0.){if(st>1.5)p=vec3(0.,.4,0.);
  else if(q<2.5){float s=sign(st),e=abs(st),m=q<1.5?-1.:1.,h=(p.x*s+uBx.x)/uBx.x;p.y-=e*h*.15*(1.+uJg*.35);p.z+=m*e*h*(.10+uJg*.05);p.y=max(p.y,.035);} /* one side has let go and drags */
  else if(q<3.5){float s=sign(st),e=abs(st);p.y-=e*(p.x*s+uBx.x*.5)*.26*(1.+uJg*.3);p.z+=e*(p.x*s+uBx.x*.5)*.16;}}}
`;
const lattice=()=>{const t=new T.DataTexture(new Float32Array(LX*LY*LZ*4),LX*LY,LZ,T.RGBAFormat,T.FloatType);t.needsUpdate=true;return t};
const dents=()=>({uLat:{value:lattice()},uBx:{value:new T.Vector3(.9,1.4,2.1)},uQ:{value:new Float32Array(10)},uJg:{value:0},uHr:{value:0},uLb:{value:new T.Vector4()},uBz:{value:new T.Vector4(.5,2,2,.4)}});
KIND.car={decl:'varying float vDn,vSt,vCr,vFd;uniform vec4 uLb,uBz;uniform float uQ[10];uniform vec3 uAr,uAw;uniform float uS,uBrk,uHd;uniform vec3 uPnt,uStr;varying vec3 vO,vN;varying float vP;\n'+H3,
 color:`shade(cameraPosition+vFogD,.8);float is1=step(.5,vP)*step(vP,1.5),is2=step(1.5,vP)*step(vP,2.5),is3=step(2.5,vP)*step(vP,3.5),is4=step(3.5,vP)*step(vP,4.5),is7=step(6.5,vP)*step(vP,7.5),is8=step(7.5,vP),is5=step(4.5,vP)*step(vP,5.5)+is8;
 diffuseColor.rgb*=mix(vec3(1.),uPnt,is1)*mix(vec3(1.),uStr,is2);
 /* wheel wells, their rubber lip and the belly are black, cut per pixel */
 #ifndef WHEEL
 {float w=min(length(vO.yz-vec2(uAw.x,uAr.x)),length(vO.yz-vec2(uAw.x,uAr.y))),b=max((1.-smoothstep(uAw.y,uAw.y+.004,w))*(1.-smoothstep(.45,.6,vN.y)),smoothstep(-.62,-.72,vN.y));{float cl=(1.-smoothstep(uAr.z,uAr.z+.006,w))*step(.68,abs(vO.x));cl=max(cl,step(.1,uAr.z)*(1.-smoothstep(uAw.z,uAw.z+.005,vO.y)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.020,.023),cl*(1.-b)*is1);is1*=1.-cl*(1.-b);}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.006,.007,.009),b*max(is1,step(.1,uAr.z)*step(.5,vP)*step(vP,1.5)));is1*=1.-b;}
 #endif
 float glassy=is3,lampOut=0.;
 #ifndef WHEEL
 if(is8>.5)diffuseColor.rgb*=.96+sin(vO.x*330.)*.07;else if(is5>.5)diffuseColor.rgb*=.55+.35*step(.5,fract(vO.x*38.));
 /* a broken lamp is a dark socket with splinters round the edge */
 if(is4+is5+is7>.5&&abs(vO.z)>uBz.y*.55){lampOut=vO.z<0.?(vO.x<0.?uLb.x:uLb.y):(vO.x<0.?uLb.z:uLb.w);if(lampOut>.5){float k=n3d(vO*31.)+.35*n3d(vO*83.);diffuseColor.rgb=mix(vec3(.012,.013,.015),diffuseColor.rgb*.45,smoothstep(.86,.92,k));}}
 /* behind a lost bumper: the bare front structure and its steel beam */
 if(vP>.5&&vP<2.5&&vO.y<uBz.x&&vSt<.5){float e=vO.z<0.?step(1.5,uQ[1])*step(uBz.y,-vO.z):step(1.5,uQ[2])*step(uBz.z,vO.z);if(e>.5){float bm=smoothstep(.055,.045,abs(vO.y-uBz.w))*step(abs(vO.x),.66);diffuseColor.rgb=mix(vec3(.010,.011,.013)+.02*n3d(vO*9.),vec3(.16,.17,.18)*(.7+.5*n3d(vO*vec3(5.,30.,5.))),bm);is1=is2=0.;}}
 /* glass: first a web of cracks, then crumbs in the frame and the dark cabin behind */
 if(is3>.5&&vSt>.02){vec2 p=abs(vN.x)>.6?vO.zy:vO.xy;vec2 c=abs(vN.x)>.6?vec2(uQ[8]>uQ[9]?.1:-.15,uAw.z+.62):vec2(sin(uAr.x*91.+uBz.y*37.)*.34,uAw.z+.72);vec2 d=(p-c)*vec2(1.,1.35);float r=length(d),an=atan(d.y,d.x),wb=n3d(vec3(d*9.,2.))-.5;
  float ray=abs(fract(an*2.07+wb*.55*r+.13)-.5)*r*2.6,ry2=abs(fract(an*5.09+wb*1.3*r)-.5)*r*1.4+step(r,.12)*.0,ring=abs(fract(r*(9.-r*5.)+wb*1.1+sin(an*3.)*.12)-.5)/(9.-r*5.);float w=.0045+fwidth(r)*.7,reach=.30+vSt*1.1;
  float ck=max(1.-smoothstep(w*.5,w*1.7,ray),max((1.-smoothstep(w*.4,w*1.5,ry2))*step(r,reach*.62),(1.-smoothstep(w*.3,w*1.3,ring))*step(.35,n3d(vec3(an*2.,r*7.,4.)))*step(r,reach*.8)));ck*=smoothstep(reach,reach*.55,r);
  float haze=smoothstep(.16,.02,r)*.8;if(vSt<.95){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.67,.72),clamp(ck*.85+haze,0.,1.));glassy=1.-clamp(ck+haze,0.,.8);}
  else{float cr=n3d(vec3(p*8.,7.))*.55+n3d(vec3(p*26.,3.))*.45;vec2 q=fwidth(vO.xy)+.0001;float edge=step(.70,cr);diffuseColor.rgb=mix(vec3(.006,.007,.009),vec3(.30,.36,.40)*(.6+.7*n3d(vec3(p*60.,1.))),edge*.75);glassy=edge*.5;}}
 #endif
 float frost;{float k=n3d(vO*5.)*.5+n3d(vO*13.)*.32+n3d(vO*34.)*.18;
 #ifdef WHEEL
 k+=.12;
 #else
 k+=max(vN.y,0.)*.1+smoothstep(.95,.36,vO.y)*(.34+.2*max(vN.z,0.))-is3*.10-(is4+is5+is7)*.18-.34*step(vO.y,.235)*step(.70,abs(vO.x))-.45*step(vO.y,.31)*step(1.6,vO.z)*(1.-is1);
 #endif
 float t=1.02-uS*.42;frost=smoothstep(t-.06,t+.05,k)*.96;
 #ifndef WHEEL
 frost*=1.-.7*min(1.,vDn);if(vDn>.02){float g1=n3d(vec3(vO.x*3.,vO.y*34.,vO.z*3.)),g2=n3d(vec3(vO.x*7.,vO.y*78.,vO.z*6.)),wr=n3d(vO*8.+11.),pt=is1+is2;
  float hurt=smoothstep(.10,.95,vDn),line=smoothstep(.80,.86,g2*.8+vDn*.12)*smoothstep(.04,.2,vDn)*pt,lost=smoothstep(.40,.56,vCr*.5+g1*.30+hurt*.22-.16)*smoothstep(.35,.6,wr+hurt*.12)*smoothstep(.22,.55,vDn)*pt;
  diffuseColor.rgb*=1.-hurt*pt*(.20+.28*n3d(vO*6.+3.)); /* dirt in the dents */
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.155,.165),max(lost,line*.75)*.9);float bare=smoothstep(.62,.75,vCr*.5+g1*.30+hurt*.22-.16)*lost;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.050,.050,.054),bare);is1*=1.-.8*max(lost,line);is2*=1.-.8*lost;diffuseColor.rgb*=1.-.70*smoothstep(.26,.74,vFd);}
 #ifdef NEVER
 {float sc=smoothstep(.52,.66,n3d(vec3(vO.x*4.,vO.y*26.,vO.z*4.))*.7+vDn*.22)*min(1.,vDn*1.5)*(is1+is2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.105,.11),sc*.8);}
 #endif
 #endif
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.845,.91),frost);}
 is3=glassy;specularStrengthK=(is1*.9+is2*.6+is3*1.3+.12)*(1.-frost);`,
 normal:'{float a=n3d(vO*70.)-.5;normal=normalize(normal+frost*.35*vec3(a,n3d(vO*70.+9.)-.5,a*.5));\n#ifndef WHEEL\nif(vDn>.10&&vP<2.5)normal=normalize(normal+(vec3(n3d(vO*13.+3.),n3d(vO*13.+21.),n3d(vO*13.+47.))-.5)*min(vDn,1.)*.34);\n#endif\n}',
 out:`{vec3 V=normalize(vViewPosition),Rv=reflect(-V,normal),Rw=normalize((vec4(Rv,0.)*viewMatrix).xyz);vec3 wp=cameraPosition+vFogD;float fr=pow(1.-max(dot(V,normal),0.),4.);
 float tl=.07+.15*texture2D(uN,vec2(atan(Rw.z,Rw.x)*.55+dot(wp.xz,vec2(.006,.004)),.3)).b;vec3 en=envL(vec3(Rw.x,max(Rw.y,.02),Rw.z));en=mix(uS1*uS1*.10*vec3(.8,1.,.9),en,smoothstep(tl-.03,tl+.03,Rw.y));en=mix(uS1*uS1*.42+gLit*.03,en,smoothstep(-.05,.02,Rw.y));
 en=mix(en,vec3(dot(en,vec3(.3,.59,.11)))*.85,is3*.6);float rf=(is1*(.055+.55*fr)+is2*(.04+.4*fr)+(is3+is5*.8)*(.13+.72*fr)+(1.-is1-is2-is3)*.22*fr)*(1.-frost);outgoingLight=mix(outgoingLight,en*mix(.35,1.,gAO),rf);
 float lit=1.;
 #ifndef WHEEL
 lit=1.-lampOut;
 #endif
 outgoingLight+=diffuseColor.rgb*(is4*(.28+uBrk*3.4)+is5*(.06+uHd*2.9)+is7*(.62+uHd*2.6))*(1.-frost*.6)*lit;}`};
const carMat=(u,wheelOnly)=>fx(new T.MeshPhongMaterial({vertexColors:true,specular:'#ffffff',shininess:90}),'car',{u,sharp:1,key:wheelOnly?'w':'b',vedit:v=>'attribute float aP;varying float vP;varying vec3 vO,vN;\n'+(wheelOnly?'varying float vDn,vSt,vCr,vFd;\n':DENT)+v.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;vN=normal;float qp=floor(aP/16.+.01);vP=aP-qp*16.;'+(wheelOnly?'vDn=0.;vSt=0.;vCr=0.;vFd=0.;':'dentIt(transformed,normal,vP,qp);if(dot(dN,dN)>0.)vNormal=normalize(normalMatrix*dN);')),
 edit:f=>(wheelOnly?'#define WHEEL\n':'')+f.replace('void main() {','float specularStrengthK=1.;\nvoid main() {').replace('#include <specularmap_fragment>','float specularStrength=specularStrengthK;')});
/* bodies are moulded the first time a model is seen, in three levels of detail */
const FINE=[.050,.085,.16],moulds=new Map(),mould=(k,f)=>{let g=moulds.get(k);if(!g)moulds.set(k,g=f());return g};
const bodyOf=(sp,n)=>mould(sp.id+n,()=>carBody(sp,FINE[n],n===0)),wheelOf=(sp,n)=>mould('w'+sp.rims+(n?1:0),()=>wheel(!n,sp.rims));
/* what the grid will need soon is moulded piece by piece while the menu is open, the rest just before the race */
const queue=[];let queueT=0;const order1=(sp,n)=>{if(!moulds.has(sp.id+n)&&!queue.some(q=>q[0]===sp&&q[1]===n))queue.push([sp,n])},moldNext=dt=>{if(queue.length&&(queueT-=dt)<0){queueT=.12;const q=queue.shift();bodyOf(...q);wheelOf(...q)}},moldAll=()=>{while(queue.length){const q=queue.shift();bodyOf(...q);wheelOf(...q)}};
const clumpG=lumpy(2,.5,.17,2,180),clumpM=fx(new T.MeshLambertMaterial({color:'#d9dee7'}),'thing',{sharp:1});
const aoTex=cvs(128,256,c=>{for(let i=0;i<22;i++){c.fillStyle='rgba(13,28,48,.075)';const k=i*1.25;c.beginPath();c.roundRect(12+k,14+k,104-2*k,228-2*k,26);c.fill()}});
const aoG=new T.PlaneGeometry(2.7,5.0).rotateX(-Math.PI/2),aoM=fx(new T.MeshBasicMaterial({map:aoTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),'plain');
const plates=new Map();
function plateTex(num){if(!plates.has(num))plates.set(num,cvs(128,128,c=>{c.fillStyle='#f6f8f9';c.fillRect(0,0,128,128);c.strokeStyle='#10161d';c.lineWidth=5;c.strokeRect(5,5,118,118);c.fillStyle='#10161d';c.textAlign='center';c.textBaseline='middle';c.font=`800 ${num.length>2?66:82}px Inter,Helvetica,Arial`;c.fillText(num,64,70,108);const r=rng(parseInt(num,10)+3||9);for(let i=0;i<70;i++){c.fillStyle=`rgba(214,221,232,${.3+r()*.6})`;c.beginPath();c.ellipse(r()*128,128-r()*r()*60,2+r()*8,1+r()*5,r()*3,0,7);c.fill()}}));return plates.get(num)}
/* a number plate bends with the panel it is stuck to, and falls off with the wing it is on */
const plateFor=(u,num)=>fx(new T.MeshLambertMaterial({map:plateTex(String(num)),polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),'thing',{sharp:1,u,key:'pl',vedit:v=>'attribute float aP;\n'+DENT+v.replace('#include <begin_vertex>','#include <begin_vertex>\ndentIt(transformed,normal,1.,floor(aP/16.+.01));if(dot(dN,dN)>0.)vNormal=normalize(normalMatrix*dN);')});
const TPL={chono:[.735,.885],irves:[.80,1.04],tuulai:[.665,.855],shonkhor:[.775,1.0],takhi:[.775,1.01],buga:[.755,.985],yangir:[.69,.862]};
const platesOf=sp=>mould('p'+sp.id,()=>{const p=[],F=sp.F||(sp.F=field(sp)),u=[],S1=new Skin(),put=(nu,nv,q,dir,off)=>{S1.lay(F,nu,nv,q,dir,off,'#fff',0);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)u.push(i/nu,j/nv)};
 const zc=(sp.doors[0]+sp.doors[1])/2-.006,y0=sp.A?sp.A[1]-.38:.60,h=sp.A?.34:.28,rh=sp.A?Math.min(.23,(sp.C[0]-sp.B[0]-.14)/2):.2,rz=sp.A?Math.min((sp.B[0]+sp.C[0])/2+.2,sp.C[0]-.07-rh):-.62;for(const s of[1,-1])put(4,18,(a,v)=>[s*1.05,lerp(y0,y0+h,v),zc+s*lerp(h/2,-h/2,a)],[-s,0,0],.010);
 put(4,4,(a,v)=>[lerp(-rh*.913,rh*.913,a),2.1,lerp(rz+rh,rz-rh,v)],[0,-1,0],.007);
 const flat=(a,b,c,d,nn)=>{const o=S1.p.length/3;for(const[q,U0,V0]of[[a,0,0],[b,1,0],[c,1,1],[d,0,1]]){S1.p.push(...q);S1.n.push(...nn);u.push(U0,V0)}S1.i.push(o,o+1,o+2,o,o+2,o+3)};
 const t=TPL[sp.id]||[.735,.975],w=(t[1]-t[0])*.875;if(sp.id==='khuleg')flat([-.21,.735,2.002],[.21,.735,2.002],[.21,.975,2.0],[-.21,.975,2.0],[0,.05,1]);else put(10,9,(a,v)=>[lerp(-w,w,a),lerp(t[0],t[1],v),2.6],[0,0,-1],.016);
 if(sp.wing==='roof')flat([-.30,2.003,1.70],[.30,2.003,1.70],[.30,1.976,1.37],[-.30,1.976,1.37],[0,1,.1]);
 S1.fit(sp);const g=new T.BufferGeometry(),ap=new Float32Array(S1.p.length/3);if(sp.wing==='roof')ap.fill(48,ap.length-4);g.setAttribute('aP',new T.Float32BufferAttribute(ap,1));g.setAttribute('position',new T.Float32BufferAttribute(S1.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(S1.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(S1.i);return g});
const flameT=cvs(64,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(110,160,255,.9)');g.addColorStop(.16,'rgba(255,226,170,1)');g.addColorStop(.42,'rgba(255,150,40,.9)');g.addColorStop(.75,'rgba(255,80,14,.45)');g.addColorStop(1,'rgba(200,40,6,0)');c.fillStyle=g;c.beginPath();c.moveTo(22,0);c.quadraticCurveTo(4,46,32,128);c.quadraticCurveTo(60,46,42,0);c.fill()});
const flameOf=sp=>mould('f'+sp.id,()=>{const g=new T.BufferGeometry(),p=[],u=[],ix=[];for(const x of sp.pipes)for(const a of[0,Math.PI/3,Math.PI*2/3]){const o=p.length/3,c=Math.cos(a)*.13,s=Math.sin(a)*.13;for(const[e,t]of[[-1,0],[1,0],[1,1],[-1,1]]){p.push(x*sp.kx+c*e*.72,.27+s*e*.72,t*.85);u.push(e*.5+.5,1-t)}ix.push(o,o+1,o+2,o,o+2,o+3)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g});
const PAINT=[['#dd5a14','#f4f6f8'],['#c81e25','#f4f6f8'],['#1f5fc4','#f6c21c'],['#eef1f3','#1f62c4'],['#1b7a55','#f4f6f8'],['#f0b418','#1a1f26'],['#343c47','#e0252b'],['#6b3aa8','#f4f6f8']];
/* where snow freezes onto a model: ledges, arches, bonnet, roof and wing; always the same number of places */
const CLN=72,WTOP={roof:[2.0,1.40,1.66,1.3],double:[1.985,.50,.68,1.3],high:[1.675,1.70,2.04,1.35],lip:[0,0,0,0],blade:[1.262,1.80,2.0,1.2],boot:[0,0,0,0],none:[0,0,0,0]};
function clumpsOf(sp,num){const q=rng(parseInt(num,10)+90||7),F=sp.F||(sp.F=field(sp)),list=[],yb=sp.bump[0]+sp.bump[1]+.01,A=(x,y,z,on=1)=>{const e=on*(.034+q()*.048);list.push([x*sp.kx,sp.Y(y)-.010,z*sp.kz,e*(1.2+q()*1.1),e*(.42+q()*.3),e*(.9+q()*.8),q()*6,.10+q()*.66])},
  drop=(x,z)=>{let y=2.1;for(let i=0;i<40;i++){const d=F(x,y,z);if(d<.004||y<.5)break;y-=Math.max(.004,d*.9)}A(x,y,z,y>.55?1:0)},wt=WTOP[sp.wing],wz=sp.wing==='double'?sp.C[0]:0;
 for(let i=0;i<11;i++)A((q()-.5)*1.4,yb,sp.zt+.045+q()*.06);for(let i=0;i<8;i++)A((q()-.5)*1.3,yb,-sp.zn-.065);for(let i=0;i<9;i++)A((q()-.5)*wt[3],wt[0],wz+lerp(wt[1],wt[2],q()),wt[0]?1:0);
 const a0=sp.A?sp.A[0]:-.4,d0=sp.D?sp.D[0]:1.0;for(let i=0;i<6;i++)drop((q()-.5)*1.2,Math.min(sp.zt-.05,d0+.06+q()*Math.max(.05,sp.zt-d0-.12)));for(let i=0;i<8;i++)sp.A?drop((q()-.5)*.9,lerp(sp.B[0]+.1,sp.C[0]-.1,q())):A(0,0,0,0);for(let i=0;i<10;i++)drop((q()-.5)*1.3,a0-.06-q()*.5);
 for(const s of[1,-1])for(const z of[sp.zf,sp.zr])for(let i=0;i<4;i++){const a=q()*Math.PI,R=sp.aR-.012;A(s*(sp.fl-.065+q()*.05),sp.yi(sp.ay+Math.sin(a)*R),z+Math.cos(a)*R/sp.kz)}for(const s of[1,-1])for(let i=0;i<2;i++)A(s*.83,.51+q()*.04,-.6+q()*1.2);return list}
/* one car: sprung body over four free wheels, plates, frozen clumps, contact shadow, lamps and exhaust flame */
function makeCar(ci,num){const sp=MODELS[0],g=new T.Group(),bd=new T.Group(),u={uS:{value:.1},uBrk:{value:0},uHd:{value:0},uAr:{value:new T.Vector3()},uAw:{value:new T.Vector3(.34,.4,.4)},uPnt:{value:new T.Color(PAINT[ci][0])},uStr:{value:new T.Color(PAINT[ci][1])},...dents()};
 const body=new T.Mesh(bodyOf(sp,2),carMat(u)),wh=new T.InstancedMesh(wheelOf(sp,2),carMat(u,1),4);for(const m of[body,wh]){m.castShadow=m.receiveShadow=true;m.frustumCulled=false}bd.add(body);
 const pl=new T.Mesh(platesOf(sp),plateFor(u,num));pl.receiveShadow=true;bd.add(pl);
 const cl=new T.InstancedMesh(clumpG,clumpM,CLN);cl.list=[];cl.frustumCulled=false;cl.castShadow=true;bd.add(cl);
 const fl=new T.Mesh(flameOf(sp),fx(new T.MeshBasicMaterial({map:flameT,transparent:true,depthWrite:false,side:T.DoubleSide,color:new T.Color(2.6,2.1,1.7)}),'plain'));fl.visible=false;fl.renderOrder=6;fl.frustumCulled=false;bd.add(fl);
 bd.position.y=.04;g.add(bd);g.add(wh);const ao=new T.Mesh(aoG,aoM);ao.position.y=.05;ao.renderOrder=2;g.add(ao);g.rotation.order='YXZ';
 Object.assign(g,{bd,wh,body,clump:cl,plate:pl,flame:fl,ao,u,lodN:2,bent:[0,1,2,3].map(()=>[0,0,0,0]),wy:[.33,.33,.33,.33]});return g}
/* colour, number and model can all change on a car that already stands there */
function paintCar(g,ci,num,sp=g.sp||MODELS[0]){g.u.uPnt.value.set(PAINT[ci][0]);g.u.uStr.value.set(PAINT[ci][1]);g.plate.material.map=plateTex(String(num));if(g.sp!==sp){g.sp=sp;g.u.uAr.value.set(sp.Zf,sp.Zr,sp.clad?sp.wr+.118:0);g.u.uBx.value.set(sp.wid/2,sp.hgt+.02,sp.len/2);g.u.uBz.value.set(sp.Y(sp.bump[0]+sp.bump[1]+.015),sp.Zn-.16,sp.Zt-.16,sp.Y(sp.bump[0]));g.u.uAw.value.set(sp.ay,sp.wr+.070,sp.Y(.60));g.body.geometry=bodyOf(sp,g.lodN);g.wh.geometry=wheelOf(sp,g.lodN);g.plate.geometry=platesOf(sp);g.flame.geometry=flameOf(sp);g.flame.position.z=sp.Zt+sp.out+.045;g.ao.scale.set(sp.wid/1.93,1,sp.len/4.25);g.wy.fill(sp.wr);g.no=null;if(g.glow)glowAt(g)}
 if(g.no!==String(num)){g.no=String(num);g.clump.list=clumpsOf(sp,num);g.fresh=true}}
const trimPlates=()=>{if(plates.size<20)return;const on=new Set(pool.map(m=>m.plate.material.map));for(const[k,t]of plates)if(!on.has(t)){t.dispose();plates.delete(k)}};
const carLod=(g,n)=>{if(g.lodN===n)return;g.lodN=n;g.body.geometry=bodyOf(g.sp,n);g.wh.geometry=wheelOf(g.sp,n);g.clump.visible=n<2;g.plate.visible=n<2};
/* how a wheel has been knocked out of place: [sideways, back, toe, camber] */
function setWheels(g,spinF,spinR,steer){for(let i=0;i<4;i++){const k=g.bent[i];const q=g.sp.wr/.41;M4.compose(V.set((i%2?-g.sp.hw:g.sp.hw)+k[0],g.wy[i],(i<2?g.sp.Zf:g.sp.Zr)+k[1]),QQ.setFromEuler(EU.set(i<2?spinF:spinR,(i<2?steer:0)+k[2],k[3],'YZX')),W.set(.80,q,q));g.wh.setMatrixAt(i,M4)}g.wh.instanceMatrix.needsUpdate=true;EU.order='XYZ'}
