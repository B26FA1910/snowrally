/* ================= Renderer and quality levels ================= */
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'})}
catch(e){$('menu').hidden=true;$('load').textContent='Энэ хөтөч 3D зураглал (WebGL) дэмжихгүй байна. Chrome эсвэл Safari-н шинэ хувилбараар нээгээрэй. / This browser cannot show 3D graphics (WebGL).';throw e}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.info.autoReset=false;
const QUAL={high:{pr:2,ms:4,sh:2048,near:92,fx:1,flakes:1,clods:75},mid:{pr:1.5,ms:4,sh:2048,near:66,fx:1,flakes:.7,clods:50},low:{pr:1,ms:0,sh:1024,near:44,fx:0,flakes:.4,clods:0}};
let QL=QUAL[SET.gfx]||QUAL.high,pr=Math.min(devicePixelRatio||1,QL.pr),NEAR=QL.near;

/* ================= Shared shader pieces ================= */
/* Every colour is written display-ready into one target, then graded in the post pass. The sky and the haze use one function. */
const v3=()=>({value:new T.Vector3()}),U={uM:{value:0},uC:{value:new T.Vector2()},uT:{value:0},uX:{value:1.2},uN:{value:null},uLM:{value:null},uTM:{value:null},uSh:v3(),uSD:v3(),uS0:v3(),uS1:v3(),uS2:v3(),uS3:v3(),uSK:{value:new T.Vector4()},uMist:v3(),uLake:v3(),uBare:v3(),uGlass:{value:0},uNight:{value:0},uAur:{value:0},uCl:{value:.5},uAmb:v3(),uWind:v3(),uCR:{value:null},uRLo:v3()};
const SKY=`uniform vec3 uSD,uS0,uS1,uS2,uS3,uMist;uniform vec4 uSK;
vec3 skyc(vec3 n){float h=max(n.y,0.),m=max(dot(n,uSD),0.);
 vec3 c=mix(uS0,uS1,smoothstep(0.,.2,h));c=mix(c,uS2,smoothstep(.15,.8,h));
 c=mix(c,uS3,pow(m,4.)*uSK.x*(1.-.5*smoothstep(.1,.7,h)));return mix(c,mix(uS3,vec3(1.),.62),pow(m,24.)*uSK.y);}
`;
const GL=`uniform float uM,uT;uniform vec2 uC;
vec2 h2(vec2 p){float a=fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453)*6.2832;return vec2(cos(a),sin(a));}
float pn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}
float paper(vec2 p){return 12.+16.*pn(p/85.+uT*.12)+5.*pn(p/31.-uT*.2);}
float mm(vec2 p){return smoothstep(0.,1.,uM-distance(p,uC)/420.);}
`;
/* baked light: height of the terrain's shadow, open sky, and the long shadows of every tree */
const LITE=`uniform sampler2D uLM,uTM;uniform vec3 uSh;
void shade(vec3 p,float k){vec2 a=texture2D(uLM,p.xz/1285.+.5).rg,b=texture2D(uTM,p.xz/1280.+.5).rg;
 gSun=smoothstep(-1.5,2.5,p.y-a.r)*mix(1.,b.r,k*smoothstep(uSh.z-20.,uSh.z-4.,distance(p.xz,uSh.xy)));gAO=a.g*mix(1.,b.g,k);}
vec3 envL(vec3 d){vec3 c=pow(skyc(d),vec3(2.2))*.95;return c*mix(.38,1.,smoothstep(-.01,.14,d.y));}
`;
T.ShaderChunk.common+=`
uniform float uX;
vec3 tm(vec3 x){x*=uX;x=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);return pow(x,vec3(1./2.2));}
float gSun=1.,gAO=1.;vec3 gLit=vec3(0.),gDir=vec3(0.,1.,0.);
`;
{const c=T.ShaderChunk.lights_fragment_begin,k='getDirectionalLightInfo( directionalLight, directLight );',i=c.indexOf(k)+k.length,j=c.indexOf('RE_Direct(',i);
 T.ShaderChunk.lights_fragment_begin=c.slice(0,i)+'directLight.color*=gSun;'+c.slice(i,j)+'gLit=directLight.color;gDir=directLight.direction;'+c.slice(j)}
/* headlights throw their light far down the road instead of burning a spot at the bumper */
{const k='getSpotLightInfo( spotLight, geometryPosition, directLight );';T.ShaderChunk.lights_fragment_begin=T.ShaderChunk.lights_fragment_begin.replace(k,k+'{float d=length(spotLight.position-geometryPosition);directLight.color*=(.06+.94*smoothstep(3.,30.,d))*(1.-smoothstep(80.,165.,d));}')}
Object.assign(T.ShaderChunk,{tonemapping_fragment:'gl_FragColor.rgb=tm(gl_FragColor.rgb);',colorspace_fragment:'',aomap_fragment:'reflectedLight.indirectDiffuse*=gAO;',
 fog_pars_vertex:'#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogD;\n#endif',
 fog_vertex:'#ifdef USE_FOG\nvFogDepth=length(mvPosition.xyz);vFogD=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif',
 fog_pars_fragment:'#ifdef USE_FOG\nuniform vec3 fogColor;varying float vFogDepth;varying vec3 vFogD;uniform float fogDensity;\n'+SKY+'\n#endif',
 fog_fragment:'#ifdef USE_FOG\nvec3 fd=normalize(vFogD);float fm=uMist.z*exp(-max(cameraPosition.y+vFogD.y*.6-uMist.x,0.)*uMist.y),ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth-fm*max(vFogDepth-14.,0.)*.0042);gl_FragColor.rgb=mix(gl_FragColor.rgb,skyc(vec3(fd.x,max(fd.y,0.)*.5,fd.z)),ff);\n#ifdef OPAQUE\ngl_FragColor.a=mix(1.,.56,smoothstep(30.,170.,vFogDepth));\n#endif\n#endif'});

/* tiling noise baked once: rg = slope, b = height */
rnd=rng(56);shuffle();
const NTH=new Float32Array(65536),NT=(()=>{const n=256,h=new Float32Array(n*n),d=new Uint8Array(n*n*4),f=t=>t*t*t*(t*(t*6-15)+10),g=(X,Y,a,b,p,i,j)=>{const q=PM[PM[((X+i)%p+p)%p]+((Y+j)%p+p)%p];return GX[q]*(a-i)+GY[q]*(b-j)},
  tn=(x,y,p)=>{const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,u=f(a);return lerp(lerp(g(X,Y,a,b,p,0,0),g(X,Y,a,b,p,1,0),u),lerp(g(X,Y,a,b,p,0,1),g(X,Y,a,b,p,1,1),u),f(b))};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0,a=1;for(const p of[6,13,27,55]){v+=a*tn(x/n*p,y/n*p,p);a*=.52}h[y*n+x]=v}
 NTH.set(h); for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4,w=(i,j)=>h[((y+j+n)%n)*n+(x+i+n)%n];
  d[k]=clamp(128+(w(1,0)-w(-1,0))*900,0,255);d[k+1]=clamp(128+(w(0,1)-w(0,-1))*900,0,255);d[k+2]=clamp(128+w(0,0)*150,0,255);d[k+3]=255}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t})();
U.uN.value=NT;
const smp=(u,v)=>{const X=Math.floor(u),Y=Math.floor(v),a=u-X,b=v-Y,x0=X&255,x1=(X+1)&255,y0=(Y&255)<<8,y1=((Y+1)&255)<<8,p=NTH[y0+x0],q=NTH[y1+x0],m=p+(NTH[y0+x1]-p)*a;return m+(q+(NTH[y1+x1]-q)*a-m)*b};
/* cracks in lake ice: distance to the edges of two warped Voronoi nets, built when a lake is first driven */
U.uCR.value=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);U.uCR.value.needsUpdate=true;let cracked=false;
function genCracks(){if(cracked)return;cracked=true;const n=512,d=new Uint8Array(n*n*4),r=rng(5),nets=[6,17].map(c=>({c,p:Float32Array.from({length:c*c*2},()=>r())}));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4,wx=smp(x*.5,y*.5)*.020+smp(x*.125+40,y*.125)*.05,wy=smp(x*.5+90,y*.5+70)*.020+smp(x*.125,y*.125+90)*.05;
  for(let q=0;q<2;q++){const{c,p}=nets[q],X=(x/n+wx/(q+1))*c,Y=(y/n+wy/(q+1))*c,ix=Math.floor(X),iy=Math.floor(Y);let a=9,b=9;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const o=((((iy+j)%c+c)%c)*c+((ix+i)%c+c)%c)*2,e=Math.hypot(ix+i+p[o]-X,iy+j+p[o+1]-Y);if(e<a){b=a;a=e}else if(e<b)b=e}d[k+q]=clamp((b-a)*(q?900:1250),0,255)}d[k+3]=255}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;U.uCR.value=t}

/* fx: gives a built-in material the shared light, haze and the look of its kind. 'sharp' keeps it out of the speed blur (alpha 0). */
const SNOWY=kind=>{const road=kind==='road',bank=kind==='bank',rock=kind==='rock';return{
 decl:'uniform sampler2D uCR;uniform vec3 uRLo;'+(road?'varying vec2 vT;':''),
 color:`
 vec3 wp=cameraPosition+vFogD,wn=normalize((vec4(vNormal,0.)*viewMatrix).xyz);shade(wp,1.);vec2 vW=wp.xz;
 vec4 n1=texture2D(uN,vW*.13),n2=texture2D(uN,vW*.47+.31),n3=texture2D(uN,vW*.017);float fade=exp(-vFogDepth*.02),ro=0.,ic=0.,sn=1.;vec2 rq=vec2(0.);vec4 r1=vec4(.5),r2=vec4(.5);
 ${road?`vec4 rt=diffuseColor;diffuseColor=vec4(mix(uRLo*mix(.7,1.3,n2.b),vec3(.60,.645,.72)*mix(.84,1.16,n1.b)*mix(.92,1.12,n2.b),rt.b),1.);sn=smoothstep(.3,.75,rt.b);`:bank?'diffuseColor.rgb*=mix(.84,1.08,n1.b);':`{rq=vec2(abs(wn.x)>abs(wn.z)?vW.y:vW.x,wp.y)+(n3.rg-.5)*16.;float s1=texture2D(uN,rq*vec2(.021,.0075)).b;r1=texture2D(uN,rq*vec2(.052,.030));r2=texture2D(uN,rq*vec2(.19,.12)+.4);
 ro=${rock?'smoothstep(.62,.38,wn.y+(n2.b-.5)*.7+(n1.b-.5)*.4)':'smoothstep(.0,.13,(1.-wn.y)*1.5+(s1-.5)*1.15+(r1.b-.5)*.7-.47)*mm(vW)'};
 float ly=sin((wp.y+rq.x*.22+r1.b*5.)*.95)*.5+.5; /* tilted strata */
 vec3 rc=mix(vec3(.034,.034,.038),vec3(.135,.124,.118),clamp(r1.b*.9+r2.b*.55-.35+ly*.16,0.,1.));rc=mix(rc,vec3(.12,.085,.06),smoothstep(.55,.8,n3.b)*.35);
 rc=mix(rc,vec3(.8,.84,.9),smoothstep(.62,.78,r1.b*.42+(r2.b-.5)*.25*fade+wn.y*.62)*.8);diffuseColor.rgb=mix(diffuseColor.rgb*mix(.86,1.06,n1.b),rc,ro);sn=1.-ro;}`}
 ${rock?'':`if(uBare.x>0.){float b=smoothstep(1.02-uBare.x,1.2-uBare.x,n3.b*.75+n1.b*.42+(1.-wn.y)*${bank?'.5':'.9'}${road?'-.42':bank?'-.16':''});diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.085,.055,.034),vec3(.30,.205,.105),clamp(n2.b*1.3-.2+n1.g*.3,0.,1.)),b*.92);sn*=1.-b;}
 if(uLake.y>.5){float hg=wp.y-uLake.x+(n1.b-.5)*.2+(n2.b-.5)*.08+${road?'(rt.b-.45)*.16':'(n3.b-.5)*.16'};ic=smoothstep(.17,.05,hg)*step(.7,wn.y)*mm(vW);
  if(ic>0.){vec2 pv=vFogD.xz/max(-vFogD.y,.22*length(vFogD.xz)+.01);vec2 k0=texture2D(uCR,vW*.047).rg,k1=texture2D(uCR,vW.yx*.019+.37).rg,k2=texture2D(uCR,(vW+pv*.30)*.047).rg,k3=texture2D(uCR,(vW+pv*.62)*.036+.21).rg;float c4=texture2D(uN,(vW+pv*.8)*.031+.6).b;
   vec3 ice=mix(vec3(.004,.030,.044),vec3(.016,.112,.142),smoothstep(.3,.8,n3.b*.7+c4*.5));ice+=vec3(.05,.13,.15)*smoothstep(.60,.05,k3.r)*.7+vec3(.07,.15,.17)*smoothstep(.34,.0,k2.r)+vec3(.20,.27,.30)*smoothstep(.66,.9,c4)*.5;
   float cr=max(smoothstep(.15,.02,k0.r)*smoothstep(.28,.5,n1.b+.12),smoothstep(.075,.01,k1.r)*.85);cr=max(cr,smoothstep(.13,.02,k0.g)*.30*smoothstep(.4,.65,n1.b));
   ice=mix(ice,vec3(.62,.72,.77),cr*(.5+.5*n2.b));ice+=vec3(.10,.12,.13)*smoothstep(.55,.95,n2.b)*.5${road?'+vec3(.16,.18,.20)*smoothstep(.12,.55,rt.b)*.6':''};
   diffuseColor.rgb=mix(diffuseColor.rgb,ice,ic);sn*=1.-ic;}}`}
 vec2 w=vec2(dot(vW,uWind.xy),dot(vW,vec2(-uWind.y,uWind.x)));float gust=smoothstep(.5,.75,texture2D(uN,vW*.006+uT*.004*uWind.z).b),st=texture2D(uN,vec2(w.x*.008-uT*.03*uWind.z,w.y*.07)).b;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.84,.9),gust*smoothstep(.5,.8,st)*min(.2+uWind.z*.05,.8)*exp(-vFogDepth*.012));
 vec2 gc=floor(vW*14.);float gh=fract(sin(dot(gc,vec2(12.99,78.23)))*43758.5),ga=fract(gh*91.7);
 float spk=sn*step(.972,gh)*pow(max(0.,sin(ga*6.28+dot(vViewPosition.xy,vec2(1.7,2.3)))),14.)*smoothstep(.3,.1,length(fract(vW*14.)-.5))*exp(-vFogDepth*.08);`,
 normal:`{vec2 g=(n1.rg-.5)*${road?'.22':'.75'}+(n2.rg-.5)*${road?'.35':'.7'}*fade${rock?'*1.8':''};vec2 far=texture2D(uN,vW*.017).rg-.5;g+=far*${kind==='land'?'1.1':'.2'};
 ${road?'{vec2 q=(rt.rg-.5)*3.2*exp(-vFogDepth*.012);g+=vec2(-vT.y,vT.x)*q.x+vT*q.y;}':''}g*=(1.-ic*.93)*(1.-ro*.7);normal=normalize(normal-(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);
 ${road||bank?'':'if(ro>.01){vec2 t=normalize(vec2(-wn.z,wn.x)+1e-4);vec2 q=(r1.rg-.5)*1.9+(r2.rg-.5)*1.5*exp(-vFogDepth*.006);normal=normalize(normal-ro*(viewMatrix*vec4(t.x*q.x,q.y,t.y*q.x,0.)).xyz);}'}}`,
 /* light bleeds through snow past the shadow line, crust glistens toward the sun */
 light:`{float nd=dot(normal,gDir);vec3 V=normalize(vViewPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*gLit*RECIPROCAL_PI*sn*(max(0.,(nd+.4)/1.4)-max(0.,nd))*.42*vec3(.86,.9,1.08);
 reflectedLight.directDiffuse+=gLit*(spk*.9+pow(max(dot(normal,normalize(gDir+V)),0.),40.)*.035*sn);}`,
 out:`${rock?'':`{vec3 V=normalize(vViewPosition),Rv=reflect(-V,normal),Rw=normalize((vec4(Rv,0.)*viewMatrix).xyz);float fr=pow(1.-max(dot(V,normal),0.),5.),k=ic*(.05+.95*fr)${road?'+(1.-ic)*(.02+.98*fr)*uGlass*rt.a':''};
 outgoingLight=mix(outgoingLight,envL(Rw),min(k,1.)*gAO)+gLit*(pow(max(dot(Rv,gDir),0.),520.)*1.6+pow(max(dot(Rv,gDir),0.),40.)*.045)*(ic${road?'+uGlass*.4*rt.a':''});}`}`}};
const KIND={
 land:SNOWY('land'),bank:SNOWY('bank'),road:SNOWY('road'),rock:SNOWY('rock'),
 tree:{color:'shade(cameraPosition+vFogD,.75);',light:'reflectedLight.directDiffuse+=diffuseColor.rgb*gLit*RECIPROCAL_PI*max(0.,.25-dot(normal,gDir)*.9)*.55*vec3(1.1,1.05,.7);'},
 thing:{color:'shade(cameraPosition+vFogD,.8);'},plain:{}};
const VERT={land:'vec3 transformed=position;transformed.y=mix(paper(position.xz),position.y,mm(position.xz));',low:'vec3 transformed=position;transformed.y=mix(paper(position.xz)-9.,position.y,mm(position.xz));',
 inst:'float gm=mm(instanceMatrix[3].xz);vec3 transformed=position*gm*gm;',tree:'float gm=mm(instanceMatrix[3].xz);vec3 transformed=position*gm*gm;{float b=instanceMatrix[3].x*.7+instanceMatrix[3].z,a=position.y*position.y*.00055*(1.+uWind.z*.12);transformed.x+=sin(uT*(1.1+uWind.z*.05)+b)*a;transformed.z+=cos(uT*1.4+b*1.3)*a*.7;}'};
function fx(m,kind='plain',o={}){const k=KIND[kind]||{},vert=o.vert||{road:'low',bank:'low',land:'land',rock:'inst',tree:'tree'}[kind];
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,o.u);
  if(vert)s.vertexShader=GL+'uniform vec3 uWind;\n'+s.vertexShader.replace('#include <begin_vertex>',VERT[vert]);
  let f=s.fragmentShader;const put=(a,b,after)=>{if(b)f=f.replace(a,after?a+'\n'+b:b+'\n'+a)};
  if(k.color)f=f.replace('void main() {',GL+LITE+'uniform sampler2D uN;uniform vec3 uLake,uBare,uWind;uniform float uGlass;\n'+(k.decl||'')+'\nvoid main() {');
  if(kind==='road')s.vertexShader=s.vertexShader.replace('void main() {','attribute vec2 aT;varying vec2 vT;\nvoid main() {vT=aT;');
  put('#include <color_fragment>',k.color,1);put('#include <normal_fragment_maps>',k.normal,1);put('#include <aomap_fragment>',k.light,1);put('#include <opaque_fragment>',k.out);
  if(kind==='tree')f=f.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
   /* needles keep their mass in the distance */
   .replace('#include <alphatest_fragment>','diffuseColor.a*=1.+min(vFogDepth*.011,1.2);if(diffuseColor.a<.42)discard;');
  if(o.sharp)f=f.replace('#include <dithering_fragment>','gl_FragColor.a=0.;');
  if(o.edit)f=o.edit(f);s.fragmentShader=f;if(o.vedit)s.vertexShader=o.vedit(s.vertexShader)};
 m.customProgramCacheKey=()=>'v6-'+kind+(vert||'')+(o.sharp?'s':'')+(o.key||'');return m}

const MC={},once=(k,f)=>MC[k]||(MC[k]=f());

/* ================= Scene, sun, moon and headlights ================= */
const S=new T.Scene();S.fog=new T.FogExp2('#fff',.003);
const cam=new T.PerspectiveCamera(60,1,.2,1700),SUN=new T.Vector3(0,1,0);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),beam=new T.SpotLight('#ffe3b4',0,170,.56,.9,1);
const SHR=62;sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-SHR,right:SHR,top:SHR,bottom:-SHR,near:1,far:300});sun.shadow.bias=-.0007;sun.shadow.normalBias=.09;
S.add(hemi,sun,sun.target);
const sx=new T.Vector3(),sy=new T.Vector3();
function setLight(l){LT=l;SUN.set(...l.sv).normalize();sx.crossVectors(new T.Vector3(0,1,0),SUN).normalize();sy.crossVectors(SUN,sx);
 sun.color.set(l.sun[0]);sun.intensity=l.sun[1];hemi.color.set(l.hemi[0]);hemi.groundColor.set(l.hemi[1]);hemi.intensity=l.hemi[2];S.fog.density=l.fog;
 U.uSD.value.copy(SUN);l.sky.forEach((c,i)=>U['uS'+i].value.set(...c));U.uSK.value.set(...l.gk,0,0);U.uMist.value.set(...l.mist);U.uX.value=l.exp;U.uCl.value=l.cloud;U.uNight.value=l.night||0;U.uAur.value=l.aurora||0;
 const a=l.night?.46:.8;U.uAmb.value.set(a*lerp(1,l.sky[0][0],.5),a*lerp(1,l.sky[0][1],.5),a*lerp(1,l.sky[0][2],.4));U.uWind.value.set(.8,.6,l.wind);
 if(l.night){if(!beam.parent)S.add(beam,beam.target);beam.intensity=125}else S.remove(beam,beam.target);
 GU.sat.value=l.sat;GU.ts.value.set(...l.ts);GU.th.value.set(...l.th)}
/* sky: two layers of drifting cloud, sun or moon, stars and northern lights at night */
{const m=new T.Mesh(new T.SphereGeometry(1500,32,20),new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:GL+SKY+`varying vec3 d;uniform float uCl,uNight,uAur;
 void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec2 p=n.xz/(h+.16);
 float a=0.,k=.55;vec2 q=p*1.5+vec2(uT*.018,uT*.007);for(int i=0;i<4;i++){a+=k*pn(q+a*.6);q=q*2.1+3.7;k*=.5;}
 float b=pn(p*vec2(.9,3.2)+vec2(uT*.03,4.))*.6+pn(p*vec2(2.6,7.)+9.)*.4; /* high thin streaks */
 vec3 c=skyc(n);float m=max(dot(n,uSD),0.),cv=uCl,cl=smoothstep(.36-cv*.72,.72-cv*.45,a)*smoothstep(.02,.22,h);
 if(uNight>.5){vec2 g=n.xz/(1.+n.y)*150.;vec2 id=floor(g);float s=fract(sin(dot(id,vec2(12.9,78.2)))*43758.5),t=fract(s*77.);vec2 o=fract(g)-.5-(vec2(t,fract(s*311.))-.5)*.6;
  c+=vec3(.9,.95,1.)*step(.955,s)*smoothstep(.16,.0,length(o))*(.35+.9*t*t)*(.75+.25*sin(uT*(1.+t*3.)+s*90.))*(1.-cl)*smoothstep(.02,.2,h);
  if(uAur>0.){vec3 e=vec3(0.);for(int i=0;i<7;i++){float z=.52+float(i)*.075;vec2 r=n.xz/max(n.y,.03)*z;float w=pn(r*.55+vec2(uT*.02,0.)),f=abs(pn(vec2(r.x*.35+w*1.5+uT*.012,r.y*.9+w)));float st=.55+.45*pn(vec2(r.x*3.+w*3.,uT*.15)*2.);e+=mix(vec3(.10,.95,.52),vec3(.55,.22,.85),float(i)/6.)*smoothstep(.13,.0,f)*st*exp(-float(i)*.28);}
   c+=e*.34*smoothstep(.05,.3,h)*(1.-smoothstep(.75,1.,h))*uAur*(1.-cl*.7);}}
 vec3 lit=mix(uS0*1.06,mix(uS3,vec3(1.),.45),pow(m,3.));lit*=1.-.15*smoothstep(.2,.7,a)*(1.-pow(m,8.)); /* thicker cloud is greyer, its sunward edge glows */
 c=mix(c,lit,cl*mix(.62,.8,cv));c=mix(c,lit*1.03,smoothstep(.12,.5,b)*.3*(1.-cl)*smoothstep(.05,.4,h)*(1.-uNight));
 float disc=uNight>.5?smoothstep(.99962,.99976,m):smoothstep(.99935,.99965,m);c+=mix(uS3,vec3(1.),.4)*(pow(m,420.)*.55+pow(m,60.)*.16)*(1.-cl*.45);c=mix(c,vec3(1.,.995,.96),disc*(1.-cl*.35));gl_FragColor=vec4(c,.54);}`}));
 m.renderOrder=-2;m.frustumCulled=false;S.add(m);S.sky=m}

/* ================= Post: bloom, sun shafts, speed blur, grade ================= */
const RT=new T.WebGLRenderTarget(4,4,{samples:QL.ms}),RA=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),RB=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),RM=new T.WebGLRenderTarget(420,120,{samples:4});
const PC=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2)),PS=new T.Scene();quad.frustumCulled=false;PS.add(quad);
const pass=(u,f)=>new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f});
const GU={t:{value:RT.texture},g:{value:RB.texture},mi:{value:RM.texture},mr:{value:new T.Vector4(0,0,0,0)},b:{value:0},k:{value:0},bo:{value:0},tb:{value:0},sp:{value:new T.Vector3()},c:{value:new T.Vector2(.5,.6)},sat:{value:.8},ts:v3(),th:v3()};
const PB=pass({t:GU.t,px:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i==0||i==2?-1.:1.);vec3 q=texture2D(t,u+o*px).rgb;float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(.80,1.,l);}gl_FragColor=vec4(c*.25,1.);}`);
const PH=pass({t:{value:RA.texture},d:{value:new T.Vector2()},sp:GU.sp},`uniform sampler2D t;uniform vec2 d;uniform vec3 sp;void main(){vec3 c=texture2D(t,u).rgb*.2;for(int i=1;i<6;i++){float w=.2*exp(-float(i*i)*.09);c+=(texture2D(t,u+d*float(i)).rgb+texture2D(t,u-d*float(i)).rgb)*w*.55;}
 if(d.y>0.&&sp.z>.01){vec2 s=(sp.xy-u)/18.;vec3 r=vec3(0.);float w=1.;vec2 p=u;for(int i=0;i<18;i++){p+=s;r+=texture2D(t,p).rgb*w;w*=.93;}c+=r*.052*sp.z*vec3(1.,.9,.75);}gl_FragColor=vec4(c,1.);}`);
const PF=pass(GU,`uniform sampler2D t,g,mi;uniform float b,k,bo,sat,tb;uniform vec2 c;uniform vec3 ts,th;uniform vec4 mr;
 void main(){vec4 q=texture2D(t,u);vec3 o=q.rgb;float gn=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))+k));
 if(q.a>.5&&b>.002){vec2 d=u-c;float r=length(d);d*=b*smoothstep(.12,.62,r)*clamp((q.a-.54)*2.2,0.,1.);vec3 a=q.rgb;float w=1.;for(int i=0;i<9;i++){vec4 z=texture2D(t,u-d*((float(i)+gn)/9.));float e=step(.5,z.a);a+=z.rgb*e;w+=e;}o=a/w;}
 vec3 gl=texture2D(g,u).rgb;o+=gl*bo*(1.-o*.6);o*=1.+tb*.05;
 float l=dot(o,vec3(.3,.59,.11));o=mix(vec3(l),o,sat);o=mix(o,o*o*(3.-2.*o),.30);o=mix(o*ts,o*th,smoothstep(.3,.8,l));
 o*=1.-.36*pow(length((u-.5)*vec2(.95,1.05)),2.6)*2.;
 if(mr.z>0.){vec2 m=(u-mr.xy)/mr.zw;if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){vec2 e=min(m,1.-m)*vec2(3.5,1.);float r=min(e.x,e.y);o=mix(vec3(.05,.06,.08),texture2D(mi,vec2(1.-m.x,m.y)).rgb*.95,smoothstep(.02,.05,r));}}
 o+=(gn-.5)*.02;gl_FragColor=vec4(o,1.);}`);
let rutFull=true,port=false,VW=1,VH=1;const camM=new T.PerspectiveCamera(40,3.5,.3,1700),sv=new T.Vector3();let mirT=0,mirOn=false;
function size(){VW=innerWidth;VH=innerHeight;R.setPixelRatio(pr);R.setSize(VW,VH,false);port=VW<VH;cam.aspect=VW/VH;cam.fov=port?64:52;cam.updateProjectionMatrix();
 const v=R.getDrawingBufferSize(new T.Vector2());RT.setSize(v.x,v.y);const w=Math.max(2,v.x>>2),h=Math.max(2,v.y>>2);RA.setSize(w,h);RB.setSize(w,h);PB.uniforms.px.value.set(1/v.x,1/v.y)}
addEventListener('resize',size);
function full(m,to){quad.material=m;R.setRenderTarget(to);R.render(PS,PC)}
function draw(){R.info.reset();GU.k.value=(GU.k.value+.618)%1;
 if(mirOn&&(mirT^=1)){const v=me&&me.m.visible;if(v)me.m.visible=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(RM);R.render(S,camM);R.shadowMap.autoUpdate=true;if(v)me.m.visible=true}
 R.setRenderTarget(RT);R.render(S,cam);rutFull=false;for(const b of banks)b.full=false;
 if(QL.fx){/* sun on screen? shafts only when it is */sv.copy(cam.position).addScaledVector(SUN,400).project(cam);const on=sv.z<1&&Math.abs(sv.x)<1.4&&Math.abs(sv.y)<1.5;GU.sp.value.set(sv.x*.5+.5,sv.y*.5+.5,on&&!LT.night?glare.material.opacity*1.3*(1-sm(1,1.45,Math.max(Math.abs(sv.x),Math.abs(sv.y)))):0);
  full(PB,RA);PH.uniforms.t.value=RA.texture;PH.uniforms.d.value.set(1.4/RA.width,0);full(PH,RB);PH.uniforms.t.value=RB.texture;PH.uniforms.d.value.set(0,1.4/RA.height);full(PH,RA);GU.g.value=RA.texture;GU.bo.value=LT.night?1.25:.62}else GU.bo.value=0;
 full(PF,null)}
