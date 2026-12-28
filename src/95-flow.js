/* ================= Loading a world ================= */
const LAND0={peaks:1,rough:.5,open:104,rw:5.3,bank:1,lump:1,trees:1,mix:[.7,.2,.1],bare:0,grip:1,roll:.75};let worldKey='',busyW=null,wantT=0;
const soloCfg=()=>({tr:SET.track,sd:SET.world.seed,pk:SET.world.peaks,ro:SET.world.rough,cl:SET.cls,lp:lapsOf(track(SET.track)),td:SET.td,wx:SET.wx});
const keyOf=c=>c.tr==='world'?`world|${c.sd}|${c.pk}|${c.ro}`:c.tr;
function genSpeeds(){VT.length=0;for(let i=0;i<N;i++)VT.push(Math.min(VMAX*.97,Math.sqrt(LATG*GRIP()/Math.max(.001,Math.abs(KA[i])))));for(let i=2*N-1;i>=0;i--){const v=VT[(i+1)%N];VT[i%N]=Math.min(VT[i%N],Math.sqrt(v*v+2*STOP*GRIP()*DS))}}
const frame2=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,0))));
function buildWorld(c){WG.traverse(o=>{if(o.isInstancedMesh)o.dispose();o.geometry?.dispose()});WG.clear();wires.length=casters.length=rocks.length=knocks.length=0;
 TR=track(c.tr);LAND={...LAND0,...TR.land};if(TR.id==='world'){LAND.peaks=c.pk;LAND.rough=c.ro}WSEED=c.sd;seed=TR.id==='world'?c.sd:TR.seed;RW=LAND.rw;WALL=RW+(LAND.lake?11:6.6);CLS=CLASS[c.cl];
 U.uLake.value.set(LAND.lake?LAND.lake.y:0,LAND.lake?1:0,0);U.uBare.value.set(LAND.bare,0,0);U.uGlass.value=.55;U.uRLo.value.set(...(LAND.bare>.3?[.16,.118,.08]:[.125,.135,.158]));litKey=(c.td||'auto')+(c.wx||'auto');setLight(lightFor(TR,seed,c.td,c.wx));
 rnd=rng(seed);shuffle();genTrack();genHeight();if(LAND.lake)genCracks();pickSun(LT);genTerrain();genRoad();genScatter();genRoadside();genRails();genGate();genLight();genTreeMap();nightly();mapBase();worldKey=keyOf(c)}
/* another hour or other weather over the same land: only the light is worked out again */
let litKey='';function relight(c){const k=(c.td||'auto')+(c.wx||'auto');if(k===litKey)return;litKey=k;setLight(lightFor(TR,seed,c.td,c.wx));pickSun(LT);genLight();genTreeMap();nightly()}
/* returns when the asked-for world is standing; quick skips the paper intro */
async function loadWorld(c,quick){while(busyW)await busyW;if(worldKey===keyOf(c)){relight(c);if(CLS!==CLASS[c.cl]){CLS=CLASS[c.cl];genSpeeds()}if(quick)settle();return}
 $('load').textContent=tx('load');$('load').hidden=false;$('play').disabled=true;let done;busyW=new Promise(r=>done=r);await frame2();
 try{buildWorld(c);soloCars();toGrid();place(0);U.uC.value.set(me.x,me.z);U.uM.value=0;menuT=0;gate.visible=puffs.visible=marks.visible=false;cars.forEach(k=>k.m.visible=false);if(quick||calm){settle();menuT=9}camera(1,true)}
 finally{busyW=null;$('load').hidden=true;$('play').disabled=false;done()}}
function wantWorld(){clearTimeout(wantT);if(netRace)return;wantT=setTimeout(()=>{if(mode==='menu'||mode==='over'){mode='menu';loadWorld(soloCfg())}},320)}
function settle(){U.uM.value=9;wires.forEach(w=>w.visible=false);casters.forEach(o=>o.castShadow=true);gate.visible=marks.visible=puffs.visible=true;cars.forEach(c=>c.m.visible=!c.gone);alone()}

/* ================= Race flow ================= */
/* rivals drive a different mix of cars on every track, the same mix on everyone's screen */
const botCars=()=>{const k=[...TR.id].reduce((a,c)=>a+c.charCodeAt(0),0);return MODELS.map((_,i)=>MODELS[(k+i*3)%MODELS.length])};
const botDef=(i,n,ci,slot,num,sp)=>({kind:'bot',ci,num,sp,name:SET.lang==='mn'?NAMES[i]:LATIN[i],slot,p:lerp(CLS.p[1],CLS.p[0],n>1?i/(n-1):.5)});
function soloCars(){const n=CLS.n,free=PAINT.map((_,i)=>i).filter(i=>i!==SET.col),list=[],no=botNums([SET.num]),me1=model(SET.md),bc=botCars().filter(m=>m!==me1);for(let i=0;i<n;i++)list.push(botDef(i,n,free[i],i,no[i],bc[i]));list.push({kind:'me',ci:SET.col,sp:me1,num:SET.num,name:SET.lang==='mn'?'Та':'You',slot:n});setCars(list);cars.forEach(tag)}
let cdN=0;function countdown(){mode='count';cd=3.6;cdN=0;paused=false;$('msg').style.fontSize='';say('',0);freeAll();pad.set=0;if(me)cars.forEach(tag)}
async function start(){audio();netRace=false;await loadWorld(soloCfg());LAPS=lapsOf(TR);CLS=CLASS[SET.cls];genSpeeds();settle();soloCars();moldAll();toGrid();hudCars();countdown();show('hud');place(0);camera(1,true);document.activeElement?.blur()}
function finish(){const p=rank(me);me.fin=clock;mode='over';overT=0;if(netRace)tell({f:[net.loaded,r2(clock)]});const k=bestKey(),b=SET.best[k],rec=!netRace&&(!b||clock<b);if(rec){SET.best[k]=r2(clock);store()}
 $('fp').textContent=placeTx(p);$('fn').textContent=rec&&b?tx('record'):tx(p===1?'w1':p<4?'w3':'w9');$('f1').textContent=time(clock);$('f2').textContent=time(bestLap||clock);const[q,u]=unit();$('f3').textContent=Math.round(top*q)+' '+u;
 $('fA').textContent=netRace?tx('toroom'):tx('again');$('fN').hidden=$('fM').hidden=netRace;standings();[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.35),i*130));clock+=0;show('fin')}
function toMenu(){mode='menu';paused=false;menuT=9;freeAll();$('msg').style.fontSize='';if(netRace){netRace=false;tell({q:net.loaded,s:null,b:null})}soloCars();toGrid();settle();place(0);camera(1,true);show('menu');drawPick()}
function backToRoom(){const q=mode==='race'||mode==='count'||mode==='hold';mode='menu';paused=false;menuT=9;freeAll();$('msg').style.fontSize='';netRace=false;tell(q?{q:net.loaded,s:null,b:null}:{s:null,b:null});if(net.host){net.ph='lobby';tell({ph:'lobby'});lobbyTell()}soloCars();toGrid();settle();place(0);camera(1,true);show('net');drawNet()}
function pause(v){if(mode!=='race'&&mode!=='count'&&mode!=='hold')return;paused=v;freeAll();$('pA').hidden=$('pWhen').hidden=netRace;$('pM').textContent=netRace?tx('toroom'):tx('menu');show(v?'pau':'hud')}
$('play').onclick=()=>{if(inRoom()){show('net');drawNet()}else start()};$('fA').onclick=()=>netRace?backToRoom():start();$('fN').onclick=()=>{SET.track=TRACKS[(TRACKS.findIndex(t=>t.id===SET.track)+1)%TRACKS.length].id;store();drawPicker();start()};
$('fM').onclick=()=>{toMenu();wantWorld()};$('pM').onclick=()=>{if(netRace)backToRoom();else toMenu()};$('pz').onclick=()=>pause(true);$('pC').onclick=()=>pause(false);$('pA').onclick=start;$('pO').onclick=()=>openSet('pau');
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!netRace)pause(true);else freeAll();if(AC){eg.gain.value=ng.gain.value=wg.gain.value=tg.gain.value=twg.gain.value=0}}});

/* ================= Quality: chosen, or stepped down until the game runs smoothly ================= */
const STEPS=[QUAL.high,{...QUAL.high,pr:1.6},{...QUAL.mid,pr:1.35},{...QUAL.mid,pr:1.15,near:50,clods:30},{...QUAL.low}];let step0=0,avg0=0,lockQ=false,slT=0,slN=0;
function useQ(q){const s=q.sh!==QL.sh,m=q.ms!==QL.ms;QL=q;pr=Math.min(devicePixelRatio||1,q.pr);NEAR=q.near;if(m||RT.samples!==q.ms){RT.samples=q.ms;RT.dispose()}if(s||!sun.shadow.map){sun.shadow.mapSize.set(q.sh,q.sh);sun.shadow.map?.dispose();sun.shadow.map=null}size();mirPlace()}
function setQuality(){step0=0;avg0=0;lockQ=SET.gfx!=='auto';useQ(QUAL[SET.gfx]||STEPS[0])}
function watch(raw){if(lockQ||mode!=='race'||paused||raw>.25)return;slT+=raw;if(++slN<70)return;const a=slT/slN;slT=slN=0;if(avg0&&a>avg0*.94&&a>.030&&a<.036){lockQ=true;step0=Math.max(0,step0-1);useQ(STEPS[step0]);return} /* the phone caps itself at 30: keep the better picture */
 if(a>.0215&&step0<STEPS.length-1){avg0=a;useQ(STEPS[++step0])}else avg0=0}
function mirPlace(){const w=Math.min(300,port?VW-182:VW*.4),h=w/3.5,x=port?114+(VW-182-w)/2:(VW-w)/2;mirRect=[x/VW,1-(port?84:52)/VH-h/VH,w/VW,h/VH]}addEventListener('resize',mirPlace);

/* ================= Loop ================= */
let simT=0;function step(dt){hitT-=dt;if(freeze>0){freeze-=dt;dt*=.35} /* the blink of a hard impact */
 U.uT.value+=dt;padStep(dt);if(!me)return;
 if(mode==='menu'){menuT+=dt;if(menuT>4||!$('gar').hidden)moldNext(dt);if(U.uM.value<9){U.uM.value=Math.max(0,menuT-.7)*.95;if(U.uM.value>3.2)settle()}puffStep(dt);camera(dt);return}
 if(paused&&!netRace)return;
 if(mode==='hold'){place(dt);camera(dt);hud(dt);return}
 if(mode==='count'){cd=netRace?clamp((net.t0-performance.now())/1000+.6,0,3.6):cd-dt;const n=Math.ceil(cd-.6);if(n!==cdN&&n>0){cdN=n;say(n,1);tone(440,.2)}readInput(0);if(cd<=.6){mode='race';clock=0;lapT=0;say(tx('go'),.9);tone(880,.5)}}
 else{const dc=netRace?Math.max(0,(performance.now()-net.t0)/1000-clock):dt;clock+=dc;if(mode==='race')lapT+=dc; /* online the clock is real time, the same for everyone */
  if(netRace&&!net.host&&!net.solo&&performance.now()-net.bT>2600)net.solo=true;let b=0;for(const c of cars){if(c.gone)continue;if(c.kind==='bot'){const i=b++;if(netRace&&!net.host&&!net.solo)botMove(c,i,dt);else{rival(c,dt);if(!c.fin&&c.s>=L*LAPS)c.fin=clock}}else if(c.kind==='net')netMove(c,dt)}
  drive(me,dt);contact();for(const c of cars)if(!c.gone&&(c===me||c.free&&owned(c)))barrier(c,dt);top=Math.max(top,me.v);if(mode==='race'&&me.s>=L*LAPS)finish();if(mode==='over'){overT+=dt;simT+=dt;if(simT>.5){simT=0;standings()}}}
 place(dt);camera(dt);if(mode!=='over')hud(dt)}
let last=0;const dbg=window.rally={step,draw,R,cam,key,pad,I,net,U,SET,TRACKS,CLASS,MODELS,carBody,runs,railAt,ruin,tear,undent,loose1,bentAt,bits:()=>bitN,KA,VT,pose:(i,l)=>[at(PX,i*DS)-at(TZ,i*DS)*l,at(PZ,i*DS)+at(TX,i*DS)*l,yawAt(i*DS)],get RAIL(){return RAIL},setModel:(c,sp)=>{c.sp=sp;paintCar(c.m,c.ci,c.num,sp);carLod(c.m,1);carLod(c.m,0);c.snow=.06;cake(c,0);c.m.u.uS.value=.06},rank,start,loadWorld,soloCfg,pickTrack,useQ,QUAL,show,netStep,rp,rc,marks,S,RN,locate,ground,surf,PY,BK,pp,get me(){return me},get cars(){return cars},get L(){return L},get LAPS(){return LAPS},get mode(){return mode},get clock(){return clock},get q(){return[step0,pr,NEAR]},set auto(v){auto=v},set noRand(v){},lane:0,get RW(){return RW},hold:false,nodraw:false};
function loop(t){requestAnimationFrame(loop);const raw=(t-last)/1000;last=t;netStep(Math.min(raw,.2));if(dbg.hold||document.hidden)return;let d=Math.min(raw,netRace?.3:.1);while(d>1e-4){const h=Math.min(d,1/60);step(h);d-=h}
 engine();if(dbg.nodraw)return;draw();watch(raw)}
applyLang();padMode();setQuality();$('load').hidden=false;$('tracks').querySelector('[aria-checked=true]')?.scrollIntoView({inline:'center',block:'nearest'});
await loadWorld(soloCfg());requestAnimationFrame(t=>{last=t;loop(t)});fromLink();
