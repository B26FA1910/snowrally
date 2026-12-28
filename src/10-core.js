/* ================= Helpers ================= */
const $=i=>document.getElementById(i);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const time=t=>`${Math.floor(t/60)}:${(t%60).toFixed(1).padStart(4,'0')}`;
let T;
try{T=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js')}
catch(e){$('load').textContent='Three.js ачаалагдсангүй. Интернэтээ шалгаад дахин нээнэ үү. / Three.js could not be loaded.';throw e}

/* ================= Settings kept in this browser ================= */
const SET={lang:'mn',name:'',col:0,num:'56',md:'khuleg',steer:'buttons',gas:'pedals',sens:1,assist:1,dmg:1,gfx:'auto',unit:'kmh',sound:1,mirror:0,track:'terelj',cls:'medium',td:'auto',wx:'auto',laps:{},best:{},ph:0,world:{seed:56,peaks:1,rough:.5}};
try{Object.assign(SET,JSON.parse(localStorage.getItem('snow-rally-2')||'{}'));if(!localStorage.getItem('snow-rally-2'))Object.assign(SET.world,JSON.parse(localStorage.getItem('snow-rally-world')||'{}'))}catch(e){}
/* a racing number is one to three digits, kept as written, so 7 and 07 are different plates */
const isNo=v=>typeof v==='string'&&/^\d{1,3}$/.test(v);if(!isNo(SET.num))SET.num='56';
for(const[k,l]of[['td',['auto','dawn','day','dusk','night']],['wx',['auto','clear','cloudy','snow','fog','storm']]])if(!l.includes(SET[k]))SET[k]='auto';
/* times set with the old, lighter cars cannot be compared with today's */
if(SET.ph!==2){SET.ph=2;SET.best={}}
const store=()=>{try{localStorage.setItem('snow-rally-2',JSON.stringify(SET))}catch(e){}};
const touch=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ================= Perlin noise, fBM, ridged fBM ================= */
const GX=Float32Array.from({length:256},(_,i)=>Math.cos(i/256*Math.PI*2)),GY=Float32Array.from({length:256},(_,i)=>Math.sin(i/256*Math.PI*2)),PM=new Uint8Array(512);
let rnd=rng(56);
function shuffle(){const p=[...Array(256).keys()];for(let i=255;i;i--){const j=rnd()*(i+1)|0;[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)PM[i]=p[i&255]}
function noise(x,y){
 const X=Math.floor(x),Y=Math.floor(y),a=x-X,b=y-Y,u=a*a*a*(a*(a*6-15)+10),v=b*b*b*(b*(b*6-15)+10),A=PM[X&255],B=PM[(X+1)&255],y0=Y&255,y1=(Y+1)&255;
 const h0=PM[A+y0],h1=PM[B+y0],h2=PM[A+y1],h3=PM[B+y1],p=GX[h0]*a+GY[h0]*b,q=GX[h1]*(a-1)+GY[h1]*b,r=GX[h2]*a+GY[h2]*(b-1),s=GX[h3]*(a-1)+GY[h3]*(b-1);
 const m=p+(q-p)*u;return 1.5*(m+(r+(s-r)*u-m)*v)}
function fbm(x,y,o=4){let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise(x,y);x=x*2.03+17;y=y*2.03+31;a*=.5}return s}
function ridged(x,y,o=5,gain=.5){let s=0,a=.5,w=1;for(let i=0;i<o;i++){let n=1-Math.abs(noise(x,y));n*=n*w;s+=a*n;w=clamp(n*1.6,0,1);x=x*2.07+9;y=y*2.07+5;a*=gain}return s}
