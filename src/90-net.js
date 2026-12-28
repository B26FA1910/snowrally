/* ================= Online rooms ================= */
/* Everyone with this page open can meet here. Each player publishes only their own presence (name, car, position); nothing else is needed, so invited guests can race too. */
/* One person hosts: their page picks the track, starts the race and drives the computer cars. What others send is checked before use. */
const net={room:null,rm:null,st:'idle',code:'',lobby:[],peers:[],host:false,cfg:null,ph:'lobby',rn:0,seen:0,loaded:0,started:0,grid:[],bots:1,noHost:0,tS:0,tL:0,bb:[],boff:null,busy:false,open:1,note:'',t0:0,goRn:0,bT:0,bh:'',solo:false};
const inRoom=()=>!!net.rm,isNum=v=>typeof v==='number'&&Number.isFinite(v);
const clean=s=>String(s??'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>&]/g,'').trim().slice(0,14);
if(!clean(SET.name)){SET.name=(SET.lang==='mn'?'Жолооч ':'Driver ')+(10+Math.floor(Math.random()*89));store()}
const cfgOf=()=>({tr:SET.track,sd:SET.world.seed,pk:SET.world.peaks,ro:SET.world.rough,cl:SET.cls,lp:lapsOf(track(SET.track)),td:SET.td,wx:SET.wx,bt:net.bots});
const readCfg=c=>({tr:track(String(c?.tr)).id,sd:clamp(Math.round(isNum(c?.sd)?c.sd:56),1,9999),pk:clamp(isNum(c?.pk)?c.pk:1,.4,1.7),ro:clamp(isNum(c?.ro)?c.ro:.5,.25,.72),cl:Object.hasOwn(CLASS,c?.cl)?c.cl:'medium',lp:clamp(Math.round(isNum(c?.lp)?c.lp:2),1,9),td:TODS.includes(c?.td)?c.td:'auto',wx:WXS.includes(c?.wx)?c.wx:'auto',bt:c?.bt?1:0});
const mine=()=>net.peers.find(p=>p.sameTab),hostP=()=>net.peers.filter(p=>p.presence.hs===1).sort((a,b)=>a.peer<b.peer?-1:1)[0];
const tell=p=>net.rm?.presence(p).catch(()=>{});
const lobbyTell=()=>net.room?.presence({g:'sr',nm:SET.name,rm:net.rm&&net.host&&net.open?net.code:null,tr:SET.track,cl:SET.cls,n:net.peers.length,st:net.ph==='lobby'?0:1}).catch(()=>{});
const roomMe=()=>{tell({nm:SET.name,ci:SET.col,no:SET.num,md:SET.md});lobbyTell()},roomCfg=()=>{if(net.rm&&net.host){net.cfg=cfgOf();tell({cfg:net.cfg});lobbyTell()}};
const nonet=()=>tx(own()?'nosrv':'nonet');
async function netOpen(){show('net');drawNet();if(net.st==='ok'||net.st==='wait')return;net.st='wait';drawNet();
 const slow=setTimeout(()=>{if(net.st==='wait'){net.note=nonet();drawNet()}},15000);let r=null;try{r=await getRooms()}catch(e){}clearTimeout(slow);net.note='';
 if(!r){net.st='none';drawNet();return}net.room=r;net.st='ok';
 r.onPeers(c=>{net.lobby=c.peers;if(!$('net').hidden&&!net.rm)drawNet()},()=>{net.st='none';net.room=null;if(net.rm)net.note=tx('lost');drawNet()});lobbyTell();drawNet()}
async function enter(code,own){code=code.toUpperCase().replace(/[^A-Z0-9]/g,'');if(!net.room||net.busy||code.length!==4)return;net.busy=true;net.note='';drawNet();audio();
 try{const r=await net.room.join('sr-'+code.toLowerCase());Object.assign(net,{rm:r,code,host:own,peers:[],cfg:own?cfgOf():null,ph:'lobby',rn:0,seen:0,loaded:0,started:0,goRn:0,noHost:performance.now()});
  r.onPeers(onRoom,()=>{if(net.rm===r)leaveRoom(tx('lost'))});tell({nm:SET.name,ci:SET.col,no:SET.num,md:SET.md,hs:own?1:0,ld:0,ph:'lobby',rn:0,cfg:net.cfg,grid:null,s:null,b:null,f:null,q:0});lobbyTell()}
 catch(e){net.note=tx(e?.code==='limit_reached'?'full':'nerr')}net.busy=false;drawNet()}
function leaveRoom(note=''){const r=net.rm;Object.assign(net,{rm:null,host:false,peers:[],ph:'lobby',note});r?.leave?.().catch(()=>{});lobbyTell();if(netRace)toMenu();show('net');drawNet()}
function onRoom(c){net.peers=c.peers.filter(p=>p.kind==='viewer');const h=hostP(),i=mine();if(h)net.noHost=performance.now();if(net.host&&h&&i&&h.peer!==i.peer){net.host=false;tell({hs:0})}
 if(netRace){for(const p of c.updated)hear(p);for(const p of c.joined)hear(p);for(const p of c.left){const k=cars.find(q=>q.peer===p.peer);if(k&&!k.gone&&!k.fin){k.gone=true;if(mode==='race')say(k.name+' '+tx('left'),1.4)}}}
 sync();if(!$('net').hidden)drawNet();lobbySoon()}
let lobT=0;const lobbySoon=()=>{if(net.host&&!lobT)lobT=setTimeout(()=>{lobT=0;lobbyTell()},400)};
/* follow the host: load the world when told, count down when everyone is ready */
function sync(){const h=hostP(),i=mine();if(!h||!i)return;const p=h.presence;if(p.cfg&&!net.host)net.cfg=readCfg(p.cfg);const rn=isNum(p.rn)?p.rn:0;
 if(p.ph==='load'&&rn>net.seen&&Array.isArray(p.grid)){net.seen=rn;if(p.grid.includes(i.peer))loadRace(readCfg(p.cfg),rn,p.grid.filter(v=>typeof v==='string').slice(0,8))}
 if(p.ph==='go'&&rn&&net.goRn!==rn){net.goRn=rn;net.t0=performance.now()+3000}
 if(p.ph==='go'&&rn&&rn===net.loaded&&net.started!==rn){net.started=rn;countdown()}
 if(net.host&&net.ph==='load'&&net.loaded===net.rn){const wait=net.grid.filter(k=>{const q=net.peers.find(q=>q.peer===k);return q&&q.presence.ld!==net.rn});if(!wait.length||performance.now()-net.tL>14000){net.ph='go';tell({ph:'go'});sync()}}}
function hostStart(){if(!net.host)return;const ids=net.peers.map(p=>p.peer).slice(0,8);for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 net.rn=Math.max(net.rn,net.seen)+1;net.ph='load';net.grid=ids;net.tL=performance.now();net.cfg=cfgOf();tell({ph:'load',rn:net.rn,grid:ids,cfg:net.cfg});lobbyTell();sync()}
async function loadRace(cfg,rn,grid){net.grid=grid;netRace=true;audio();say('',0);show('');await loadWorld(cfg,true);if(!net.rm)return;CLS=CLASS[cfg.cl];LAPS=cfg.lp;genSpeeds();
 const used=new Set,list=grid.map((id,i)=>{const q=net.peers.find(p=>p.peer===id),ci=clamp(Math.round(isNum(q?.presence.ci)?q.presence.ci:i),0,PAINT.length-1);used.add(ci);return{kind:q?.sameTab?'me':'net',peer:id,ci,sp:model(q?.sameTab?SET.md:q?.presence.md),num:q?.sameTab?SET.num:isNo(q?.presence.no)?q.presence.no:String(NUMS[i]),name:clean(q?.presence.nm)||'?',slot:i,buf:[],off:null,heard:performance.now(),gone:!q}});
 if(cfg.bt){const n=Math.max(0,Math.min(8,CLS.n+1)-list.length),free=PAINT.map((_,i)=>i).filter(i=>!used.has(i)),h=list.length,no=botNums(list.map(c=>c.num));for(let i=0;i<n;i++)list.push(botDef(i,n,free[i%Math.max(1,free.length)]??i,h+i,no[i],botCars()[i]))}
 Object.assign(net,{bb:[],boff:null,solo:false,bh:'',bT:performance.now()+9000});setCars(list);moldAll();toGrid();settle();mode='hold';paused=false;hudCars();mapBase();show('hud');place(0);camera(1,true);say(tx('waitp'),60);$('msg').style.fontSize='22px';net.loaded=rn;tell({ld:rn,s:null,f:null,dg:null,q:0});sync()}
/* what another player told us about their own car */
function hear(p){const c=cars.find(q=>q.peer===p.peer),d=p.presence,now=performance.now();if(p.presence.hs===1&&!net.host&&Array.isArray(d.b)&&d.b[0]===net.loaded&&isNum(d.b[1])&&Array.isArray(d.b[2])){const t=d.b[1];if(net.bh!==p.peer){net.bh=p.peer;net.bb=[];net.boff=null}if(!net.bb.length||t>net.bb.at(-1).t){net.bT=now;if(net.solo){net.solo=false;for(const c of cars)if(c.kind==='bot'){c.free=false;if(c.fin&&c.s<L*LAPS)c.fin=0}}} /* the host can be heard again: take the rivals from there */
 if(!net.bb.length||t>net.bb.at(-1).t){net.boff=net.boff===null?now-t:Math.min(now-t,net.boff+(now-t-net.boff)*.02);net.bb.push({t,l:d.b[2]});if(net.bb.length>24)net.bb.shift()}}
 if(!c||c.kind!=='net')return;if(d.q===net.loaded){if(!c.gone&&!c.fin){c.gone=true;if(mode==='race')say(c.name+' '+tx('left'),1.4)}return}
 if(Array.isArray(d.f)&&d.f[0]===net.loaded&&isNum(d.f[1])&&d.f[1]>5&&!c.fin)c.fin=d.f[1];
 if(Array.isArray(d.dg)&&d.dg[0]===net.loaded){const k=d.dg.join();if(c.dgk!==k){c.dgk=k;dmgIn(c,d.dg.slice(1))}}
 const s=d.s;if(!Array.isArray(s)||s.length<12||s[0]!==net.loaded||!s.every(isNum))return;if(c.buf.length&&s[1]<=c.buf.at(-1).t)return;
 const lim=HALF;c.off=c.off===null?now-s[1]:Math.min(now-s[1],c.off+(now-s[1]-c.off)*.02);c.heard=now;c.gone=false;c.buf.push({t:s[1],x:clamp(s[2],-lim,lim),y:clamp(s[3],-60,400),z:clamp(s[4],-lim,lim),yaw:s[5],v:clamp(s[6],-15,90),st:clamp(s[7],-1,1),sl:clamp(s[8],-1.6,1.6),fl:s[9]|0,s:clamp(s[10],-200,L*(LAPS+1)),sn:clamp(s[11],0,1)});if(c.buf.length>24)c.buf.shift()}
/* play others back a moment late, so their motion is smooth whatever the network does */
function pick2(buf,t){let i=buf.length-1;while(i>0&&buf[i-1].t>t)i--;return[buf[Math.max(0,i-1)],buf[i]]}
function netMove(c,dt){const now=performance.now();if(!c.buf.length){fall(c,under(c.x,c.z,c),dt);if(now-c.heard>9000&&mode==='race')c.gone=true;return}if(now-c.heard>5000&&!c.fin){c.gone=true;return}
 const t=now-c.off-120,[a,b]=pick2(c.buf,t),h=Math.max(1,b.t-a.t),u=clamp((t-a.t)/h,0,1),ex=clamp((t-b.t)/1000,0,.35),yaw=a.yaw+wrapA(b.yaw-a.yaw)*u,mv=yaw-lerp(a.sl,b.sl,u),v=lerp(a.v,b.v,u),fx0=-Math.sin(mv),fz=-Math.cos(mv);
 let x=lerp(a.x,b.x,u),z=lerp(a.z,b.z,u);if(ex){x+=fx0*v*ex;z+=fz*v*ex}const far=Math.hypot(x-c.x,z-c.z)>9,k=far?1:Math.min(1,dt*22);c.x+=(x-c.x)*k;c.z+=(z-c.z)*k;c.yaw+=wrapA(yaw-c.yaw)*k;
 c.acc+=(clamp((v-c.v)/Math.max(dt,.001),-30,20)-c.acc)*Math.min(1,dt*5);c.v=v;c.vx=fx0*v;c.vz=fz*v;c.steer=lerp(a.st,b.st,u);c.slip=lerp(a.sl,b.sl,u);c.yr=wrapA(b.yaw-a.yaw)/h*1000;c.boost=b.fl&1;c.brk=b.fl&2?1:0;c.hb=b.fl&4;c.snow=b.sn;
 const q=locate(c.x,c.z,far?-1:c.idx);c.idx=q.i;c.l=q.l;c.s=lerp(a.s,b.s,u)+(ex?v*ex:0);const gy=under(c.x,c.z,c),y=lerp(a.y,b.y,u);c.gy=gy;c.air=!!(b.fl&8);c.y=c.air?Math.max(gy,y):gy;c.vy=0}
function botMove(c,i,dt){if(!net.bb.length||net.boff===null)return;const t=performance.now()-net.boff-120,[a,b]=pick2(net.bb,t),p=a.l[i],q=b.l[i];if(!Array.isArray(p)||!Array.isArray(q)||!p.every(isNum)||!q.every(isNum))return;const u=clamp((t-a.t)/Math.max(1,b.t-a.t),0,1),ex=clamp((t-b.t)/1000,0,.35),ol=c.l,s=lerp(p[0],q[0],u)+q[2]*ex;
 c.s+=(s-c.s)*(Math.abs(s-c.s)>9?1:Math.min(1,dt*22));c.l=clamp(lerp(p[1],q[1],u),-WALL,WALL);c.yo=isNum(p[5])&&isNum(q[5])?p[5]+wrapA(q[5]-p[5])*u:0;c.v=lerp(p[2],q[2],u);c.boost=q[3]&1;c.brk=q[3]&2?1:0;if(q[4]>0&&!c.fin)c.fin=q[4];follow(c,dt,ol)}
const r2=v=>Math.round(v*100)/100,r3=v=>Math.round(v*1000)/1000;
function netStep(dt){if(!net.rm)return;const now=performance.now();if(!hostP()&&now-net.noHost>2600){const ids=net.peers.map(p=>p.peer).sort(),i=mine();if(i&&ids[0]===i.peer){net.host=true;net.noHost=now;net.cfg=net.cfg||cfgOf();net.ph=net.ph==='load'?'load':'lobby';net.rn=Math.max(net.rn,net.seen);tell({hs:1,cfg:net.cfg,ph:mode==='race'||mode==='count'?'go':'lobby',rn:net.rn});lobbyTell();drawNet()}}
 if(net.host&&net.ph==='load')sync();if(!netRace||!me||!(mode==='race'||mode==='count'||mode==='over'))return;net.tS-=dt;if(net.tS>0)return;net.tS=own()?.08:.066;
 const p={s:[net.loaded,Math.round(now),r2(me.x),r2(me.y),r2(me.z),r3(me.yaw),r2(me.v),r2(me.steer),r3(me.slip),(me.boost?1:0)|(me.brk>.05?2:0)|(me.hb?4:0)|(me.air?8:0),r2(me.s),r2(me.snow)]};
 {const d=dmgOut(me.m),k=d.join();if(k!==me.m.dm?.sent){me.m.dm.sent=k;p.dg=[net.loaded,...d]}}
 if(net.host&&cars.some(c=>c.kind==='bot'))p.b=[net.loaded,Math.round(now),cars.filter(c=>c.kind==='bot').map(c=>[r2(c.s),r2(c.l),r2(c.v),(c.boost?1:0)|(c.brk?2:0),r2(c.fin||0),r3(c.free?wrapA(c.yaw-yawAt(c.s)):c.yo)])];tell(p)}
/* ---- room screens ---- */
function drawNet(){const ok=net.st==='ok',i=mine(),h=hostP();$('netHome').hidden=inRoom();$('netRoom').hidden=!inRoom();$('nMk').disabled=$('nJn').disabled=!ok||net.busy;if(document.activeElement!==$('nick'))$('nick').value=SET.name;
 const n=net.lobby.filter(p=>p.kind==='viewer').length;$('netS').textContent=net.note||(net.st==='none'?nonet():net.st==='wait'?tx('conn'):ok&&!inRoom()?tx('lobby')+Math.max(1,n):'');$('netS').hidden=!$('netS').textContent;
 const row=(col,txt,em,on)=>{const d=document.createElement(on?'button':'div');d.className='li';const u=document.createElement('u'),s=document.createElement('span'),e=document.createElement('em');u.style.background=col;s.textContent=txt;e.textContent=em;d.append(u,s,e);if(on)d.onclick=on;return d};
 if(!inRoom()){const box=$('rooms');box.innerHTML='';const seen=new Set;for(const p of net.lobby){const q=p.presence,code=String(q.rm||'');if(q.g!=='sr'||!/^[A-Z0-9]{4}$/.test(code)||p.sameTab||seen.has(code))continue;seen.add(code);const t=track(String(q.tr)),cl=Object.hasOwn(CLASS,q.cl)?CLASS[q.cl]:CLASS.medium;box.append(row(css(lightOf(t,1).sky[1]),`${clean(q.nm)}, ${nm(t)}, ${nm(cl)}`,q.st?tx('running'):`${code} (${clamp(q.n|0,1,99)})`,()=>enter(code,false)))}
  if(!seen.size){const e=document.createElement('p');e.className='note';e.textContent=tx('norooms');box.append(e)}return}
 $('rCode').textContent=net.code;const li=$('rList');li.innerHTML='';for(const p of net.peers){const q=p.presence;li.append(row(PAINT[clamp(q.ci|0,0,PAINT.length-1)][0],(isNo(q.no)?q.no+'  ':'')+(clean(q.nm)||'…'),[nm(model(q.md)),h&&p.peer===h.peer?tx('host'):'',p.sameTab?tx('you'):''].filter(Boolean).join(', ')))}
 const c=net.host?cfgOf():net.cfg;$('rCfg').textContent=c?`${nm(track(c.tr))}${c.tr==='world'?' '+c.sd:''}, ${nm(CLASS[c.cl])}, ${c.lp} ${tx('laps')}${whenText(c.td,c.wx)?', '+whenText(c.td,c.wx):''}`:'';$('rNote').textContent=net.host?tx('youh'):h&&(h.presence.ph==='go'||h.presence.ph==='load')?tx('racing'):tx('waith');
 $('rGo').hidden=$('rCh').hidden=$('rBots').hidden=$('rOpen').hidden=!net.host;$('rInv').hidden=!own();seg('oOpen',['1','0'],k=>tx(k==='1'?'on':'off'),net.open,k=>{net.open=+k;lobbyTell();drawNet()});seg('oBots',['1','0'],k=>tx(k==='1'?'on':'off'),net.bots?1:0,k=>{net.bots=+k;roomCfg();drawNet()})}
$('nick').oninput=()=>{const v=clean($('nick').value);if(v){SET.name=v;store();roomMe()}};$('nick').onblur=()=>{$('nick').value=SET.name};
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';$('nMk').onclick=()=>enter(Array.from({length:4},()=>AB[Math.floor(Math.random()*AB.length)]).join(''),true);
$('nJn').onclick=()=>enter($('code').value,false);$('code').onkeydown=e=>{if(e.key==='Enter')$('nJn').click()};
$('bOn').onclick=netOpen;$('netX').onclick=()=>{if(inRoom())leaveRoom();else{show('menu');drawPick()}};$('rLv').onclick=()=>leaveRoom();$('rGo').onclick=hostStart;$('rCh').onclick=()=>{show('menu');drawPick()};
/* a link that brings a friend straight into this room */
$('rInv').onclick=async()=>{const url=`${SITE}/?room=${net.code}`,b=$('rInv');try{if(touch&&navigator.share){await navigator.share({title:'Snow Rally',text:tx('come')+net.code,url});return}await navigator.clipboard.writeText(url);b.textContent=tx('copied')}catch(e){if(e?.name==='AbortError')return;b.textContent=url.replace(/^https?:\/\//,'')}setTimeout(()=>{b.textContent=tx('invite')},2600)};
async function fromLink(){const c=own()&&(new URLSearchParams(location.search).get('room')||'').toUpperCase();if(!c)return;history.replaceState(null,'',location.pathname);if(!/^[A-Z0-9]{4}$/.test(c))return;await netOpen();if(net.st==='ok')enter(c,false)}
/* name tags float over real people */
function tag(c){if(!c.m.tag){c.m.tag=new T.Sprite(fx(new T.SpriteMaterial({transparent:true,depthWrite:false,fog:false}),'plain',{key:'tag'}));c.m.tag.scale.set(2.6,.65,1);c.m.tag.position.y=2.75;c.m.tag.renderOrder=8;c.m.add(c.m.tag)}
 const on=c.kind==='net';c.m.tag.visible=on;if(on){c.m.tag.material.map?.dispose();c.m.tag.material.map=cvs(256,64,g=>{g.font='800 34px Inter,Helvetica,Arial';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='rgba(10,18,28,.75)';g.strokeText(c.name,128,34,240);g.fillStyle='#fff';g.fillText(c.name,128,34,240)});c.m.tag.material.needsUpdate=true}}
