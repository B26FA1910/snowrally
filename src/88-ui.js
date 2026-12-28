/* ================= Words ================= */
const TXT={mn:{load:'Ертөнцийг үүсгэж байна…',play:'Уралдах',online:'Онлайн',set:'Тохиргоо',back:'Буцах',less:'Цөөлөх',more:'Нэмэх',prev:'Өмнөх зам',nextt:'Дараах зам',tracks:'Зам сонгох',laps:'тойрог',lap:'Тойрог',km:'км',best:'Шилдэг',
 wnum:'Дугаар',wnew:'Өөр ертөнц',peaks:'Уулын өндөр',rough:'Барзгар байдал',steer:'Жолоо',buttons:'Товч',wheel:'Хүрд',slide:'Гулсуур',tilt:'Хазайлт',
 nbuttons:'Зүүн, баруун сумыг дарж эргэнэ.',nwheel:'Жолооны хүрдийг хуруугаараа эргүүлнэ. Бага эргүүлбэл бага эргэнэ.',nslide:'Хуруугаа хажуу тийш гулсуулна. Хол гулсуулах тусам хурц эргэнэ.',ntilt:'Утсаа зүүн, баруун тийш хазайлгана.',
 gas:'Хурд',pedals:'Дөрөө',lever:'Хөшүүрэг',auto:'Автомат',npedals:'Газ, тоормосоо өөрөө гишгэнэ. Дөрөөний дээд хэсэгт дарвал газ ихэснэ.',nlever:'Хөшүүргээр хурдаа тогтооно. Машин тэр хурдаа өөрөө барина.',nauto:'Машин үргэлж хурдална. Та зөвхөн тоормослоно.',
 sens:'Жолооны мэдрэмж',assist:'Замаа барихад туслах',dmg:'Эвдрэл жолоодлогод нөлөөлөх',gfx:'График',gauto:'Автомат',high:'Өндөр',mid:'Дунд',low:'Хөнгөн',gfxn:'Тоглоом гацвал «Хөнгөн» гэснийг сонгоорой.',mirror:'Арын толь',unit:'Хурдны нэгж',kmh:'км/ц',mph:'mph',sound:'Дуу',on:'Асаах',off:'Унтраах',color:'Машины өнгө',car:'Машин',models:'Машины загвар сонгох',mprev:'Өмнөх машин',mnext:'Дараах машин',gt_m:'Загвар',gt_p:'Өнгө, дугаар',h_v:'Дээд хурд',h_a:'Хурдатгал',h_t:'Эргэлт',h_g:'Наалдац',h_s:'Гүн цас',h_m:'Жин',size:'Хэмжээ {s} м, жин {w} кг',num:'Машины дугаар',numn:'Дугаар дээр дарж шууд бичиж болно.',numm:'Дугаарыг багасгах',nump:'Дугаарыг нэмэх',
 turbo:'Турбо',gasb:'Газ',brake:'Тоормос',drift:'Дрифт',look:'Арагш харах',reset:'Замд буцах',pause:'Түр зогсоох',go:'Яв!',final:'Сүүлийн тойрог',wrong:'Буруу тийш!',behind:'Хашлаганы ард гарлаа, замд буцаана…',draft:'Ар салхинд орлоо',hour:'Цаг',wx:'Агаар',td_auto:'Цаг: авто',td_dawn:'Өглөө',td_day:'Өдөр',td_dusk:'Орой',td_night:'Шөнө',wx_auto:'Агаар: авто',wx_clear:'Цэлмэг',wx_cloudy:'Үүлэрхэг',wx_snow:'Цастай',wx_fog:'Манантай',wx_storm:'Шуурга',
 steerk:'Жолоо',free:'Чөлөөт харах (дараад чирнэ)',faster:'Хурд нэмэх',slower:'Хурд хасах',space:'Space',mouse:'Хулганы баруун товч',
 paused:'Түр зогссон',cont:'Үргэлжлүүлэх',again:'Дахин уралдах',menu:'Цэс',next:'Дараагийн зам',place:'-р байр',total:'Нийт хугацаа',blap:'Шилдэг тойрог',tsp:'Дээд хурд',record:'Шинэ дээд амжилт!',w1:'Ялалт! Гайхалтай жолоодлоо.',w3:'Тавцанд гарлаа.',w9:'Дахиад оролдоод үзээрэй.',
 netT:'Онлайн уралдаан',nick:'Таны нэр',mk:'Өрөө нээх',jn:'Нэгдэх',code:'Өрөөний код',rooms:'Нээлттэй өрөөнүүд',norooms:'Одоогоор нээлттэй өрөө алга. Өрөө нээгээд найздаа кодоо хэлээрэй.',invite:'Найзаа урих',players:'Уралдагчид',host:'эзэн',you:'та',start:'Эхлүүлэх',change:'Зам солих',done:'Болсон',bots:'Сул байранд компьютер жолооч',leave:'Өрөөнөөс гарах',toroom:'Өрөөнд буцах',
 conn:'Холбогдож байна…',nonet:'Онлайн горим зөвхөн claude.ai дээрх энэ хуудсанд, нэвтэрсэн бөгөөд урилга авсан хүмүүст ажиллана. Энд холбогдож чадсангүй.',lobby:'Холбогдлоо. Хуудсан дээр байгаа хүн: ',waith:'Өрөөний эзэн уралдааныг эхлүүлэхийг хүлээж байна.',youh:'Та өрөөний эзэн. Бүгд ирмэгц эхлүүлээрэй.',racing:'Уралдаж байна',waitp:'Бусдыг ачаалахыг хүлээж байна…',left:'гарлаа',full:'Өрөө дүүрсэн байна.',nosrv:'Серверт холбогдож чадсангүй. Интернэтээ шалгаад дахин оролдоно уу.',come:'Snow Rally тоглоомд хамт уралдъя! Өрөөний код: ',copied:'Холбоос хуулагдлаа',open:'Өрөөг жагсаалтад харуулах',lost:'Холболт тасарлаа.',nerr:'Өрөөнд орж чадсангүй. Дахин оролдоно уу.',running:'уралдаж байна'},
en:{load:'Growing the world…',play:'Race',online:'Online',set:'Settings',back:'Back',less:'Fewer',more:'More',prev:'Previous track',nextt:'Next track',tracks:'Choose a track',laps:'laps',lap:'Lap',km:'km',best:'Best',
 wnum:'Number',wnew:'New world',peaks:'Peak height',rough:'Roughness',steer:'Steering',buttons:'Buttons',wheel:'Wheel',slide:'Slider',tilt:'Tilt',
 nbuttons:'Press the left and right arrows.',nwheel:'Turn the steering wheel with your thumb. A small turn is a small steer.',nslide:'Slide your thumb sideways. The further it goes, the sharper you turn.',ntilt:'Lean the phone left and right.',
 gas:'Speed',pedals:'Pedals',lever:'Speed lever',auto:'Automatic',npedals:'You work the gas and the brake. Pressing higher on the pedal gives more gas.',nlever:'Set your speed with the lever and the car holds it.',nauto:'The car always accelerates. You only brake.',
 sens:'Steering sensitivity',assist:'Lane assist',dmg:'Damage affects driving',gfx:'Graphics',gauto:'Auto',high:'High',mid:'Medium',low:'Light',gfxn:'If the game stutters, choose Light.',mirror:'Rear mirror',unit:'Speed unit',kmh:'km/h',mph:'mph',sound:'Sound',on:'On',off:'Off',color:'Car colour',car:'Car',models:'Choose a car',mprev:'Previous car',mnext:'Next car',gt_m:'Model',gt_p:'Colour, number',h_v:'Top speed',h_a:'Acceleration',h_t:'Turning',h_g:'Grip',h_s:'Deep snow',h_m:'Weight',size:'Size {s} m, weight {w} kg',num:'Car number',numn:'Tap the number to type your own.',numm:'Lower number',nump:'Higher number',
 turbo:'Turbo',gasb:'Gas',brake:'Brake',drift:'Drift',look:'Look back',reset:'Back to the road',pause:'Pause',go:'Go!',final:'Final lap',wrong:'Wrong way!',behind:'Behind the barrier, taking you back…',draft:'Slipstream',hour:'Time',wx:'Weather',td_auto:'Time: auto',td_dawn:'Morning',td_day:'Day',td_dusk:'Evening',td_night:'Night',wx_auto:'Weather: auto',wx_clear:'Clear',wx_cloudy:'Cloudy',wx_snow:'Snowfall',wx_fog:'Fog',wx_storm:'Blizzard',
 steerk:'Steer',free:'Free look (hold and drag)',faster:'Speed up',slower:'Slow down',space:'Space',mouse:'Right mouse button',
 paused:'Paused',cont:'Continue',again:'Race again',menu:'Menu',next:'Next track',place:'',total:'Race time',blap:'Best lap',tsp:'Top speed',record:'New best time!',w1:'You won. Superb driving.',w3:'On the podium.',w9:'Have another go.',
 netT:'Online race',nick:'Your name',mk:'Open a room',jn:'Join',code:'Room code',rooms:'Open rooms',norooms:'No open rooms right now. Open one and tell a friend the code.',invite:'Invite a friend',players:'Drivers',host:'host',you:'you',start:'Start',change:'Change track',done:'Done',bots:'Computer drivers in empty places',leave:'Leave room',toroom:'Back to the room',
 conn:'Connecting…',nonet:'Online play works on this page at claude.ai for people who are signed in and invited. It could not connect here.',lobby:'Connected. People on this page: ',waith:'Waiting for the host to start the race.',youh:'You are the host. Start when everyone is here.',racing:'Racing',waitp:'Waiting for the others to load…',left:'left',full:'That room is full.',nosrv:'Could not reach the server. Check your internet and try again.',come:'Race me in Snow Rally! Room code: ',copied:'Link copied',open:'Show this room in the list',lost:'Connection lost.',nerr:'Could not enter the room. Please try again.',running:'racing'}};
const tx=k=>(TXT[SET.lang]||TXT.mn)[k]??TXT.en[k]??k,nm=o=>o[SET.lang]||o.mn;
const unit=()=>SET.unit==='mph'?[2.23694,'mph']:[3.6,tx('kmh')],placeTx=n=>SET.lang==='mn'?n+'-р байр':'P'+n;
const LATIN=['Bat','Saraa','Temuulen','Nomin','Ganbaa','Oyu','Erdene','Bold'];
let msgT=0;const say=(t,d=1)=>{$('msg').textContent=t;msgT=d};
const show=id=>{if(id==='hud'||!id)document.activeElement?.blur?.();for(const k of['menu','gar','set','net','fin','pau'])$(k).hidden=k!==id;$('hud').hidden=!['hud','pau'].includes(id)};
const ic=(n,box)=>`<svg class="i"${box?` viewBox="${box}"`:''}><use href="#i-${n}"/></svg>`;

/* ================= Track picker ================= */
const lapsOf=t=>SET.laps[t.id]||t.laps,bestKey=()=>`${TR.id}${TR.id==='world'?SET.world.seed:''}|${SET.cls}|${LAPS}`;
const css=c=>`rgb(${c.map(v=>Math.round(v*255)).join()})`;
function miniPath(t,w,h){const p=route(t).mini;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,z]of p){a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z)}const k=Math.min(w/(c-a),h/(d-b));return'M'+p.map(([x,z])=>((x-(a+c)/2)*k+w/2).toFixed(1)+' '+((z-(b+d)/2)*k+h/2).toFixed(1)).join('L')+'Z'}
const skyOf=q=>lightFor(q,q.id==='world'?SET.world.seed:q.seed,SET.td,SET.wx).sky;
function drawPicker(){const t=track(SET.track),n=lapsOf(t),r=route(t),w=t.id==='world';
 $('tracks').innerHTML=TRACKS.map(q=>{const l=skyOf(q);return`<button class="tk" role="radio" data-id="${q.id}" aria-checked="${q.id===SET.track}" style="background:linear-gradient(${css(l[2])},${css(l[1])} 45%,${css(l[0])})"><svg viewBox="0 0 92 70"><path d="${miniPath(q,80,58)}" transform="translate(6 6)"/></svg><b>${nm(q)}</b></button>`}).join('');
 drawPick()}
function drawPick(){const t=track(SET.track),n=lapsOf(t),r=route(t),w=t.id==='world';for(const b of $('tracks').children)b.setAttribute('aria-checked',b.dataset.id===SET.track);
 $('tName').textContent=nm(t);const bk=SET.best[`${t.id}${w?SET.world.seed:''}|${SET.cls}|${n}`];$('tDesc').textContent=`${(r.L/1000).toFixed(1)} ${tx('km')}.${SET.td==='auto'&&SET.wx==='auto'?` ${SET.lang==='mn'?t.tmn:t.ten}.`:''}${bk?` ${tx('best')} ${time(bk)}`:''}`;
 $('lN').textContent=`${n} ${SET.lang==='en'&&n===1?'lap':tx('laps')}`;$('wBox').hidden=!w;$('wS').textContent=SET.world.seed;$('pk').value=SET.world.peaks;$('ro').value=SET.world.rough;
 seg('classes',Object.keys(CLASS),k=>nm(CLASS[k]),SET.cls,k=>{SET.cls=k;store();CLS=CLASS[k];drawPick();roomCfg()});$('cDesc').textContent=SET.lang==='mn'?CLASS[SET.cls].dmn:CLASS[SET.cls].den;
 $('play').textContent=inRoom()?tx('done'):tx('play');$('bOn').hidden=inRoom()}
/* segmented choice, optionally with a picture */
function seg(id,keys,label,cur,on,icon){const e=$(id);if(e.childElementCount!==keys.length||e.dataset.lg!==SET.lang){e.dataset.lg=SET.lang;e.innerHTML='';for(const k of keys){const b=document.createElement('button');b.type='button';b.dataset.k=k;if(icon)b.innerHTML=ic(icon(k),'0 0 48 32');b.append(label(k));e.append(b)}}for(const b of e.children){b.setAttribute('aria-pressed',b.dataset.k===String(cur));b.onclick=()=>on(b.dataset.k)}}
const pickTrack=(id,scroll)=>{if(SET.track!==id){SET.track=id;store()}drawPick();roomCfg();wantWorld();if(scroll)$('tracks').querySelector(`[data-id=${id}]`)?.scrollIntoView({behavior:calm?'auto':'smooth',inline:'center',block:'nearest'})};
$('tracks').onclick=e=>{const b=e.target.closest('.tk');if(b)pickTrack(b.dataset.id,true)};
const stepTrack=d=>pickTrack(TRACKS[(TRACKS.findIndex(t=>t.id===SET.track)+d+TRACKS.length)%TRACKS.length].id,true);$('nL').onclick=()=>stepTrack(-1);$('nR').onclick=()=>stepTrack(1);
const stepLaps=d=>{const t=track(SET.track);SET.laps[t.id]=clamp(lapsOf(t)+d,1,9);store();drawPick();roomCfg()};$('lM').onclick=()=>stepLaps(-1);$('lP').onclick=()=>stepLaps(1);
$('wNew').onclick=()=>{let n;do n=1+Math.floor(Math.random()*9999);while(n===SET.world.seed);SET.world.seed=n;store();drawPicker();roomCfg();wantWorld()};
$('pk').onchange=e=>{SET.world.peaks=+e.target.value;store();roomCfg();wantWorld()};$('ro').onchange=e=>{SET.world.rough=+e.target.value;store();roomCfg();wantWorld()};

/* ================= Time of day and weather ================= */
const whenText=(td,wx)=>[td,wx].map((v,i)=>v==='auto'?'':tx((i?'wx_':'td_')+v).toLowerCase()).filter(Boolean).join(', ');
function drawWhen(){for(const e of document.querySelectorAll('select[data-w]')){const w=e.dataset.w,list=w==='td'?TODS:WXS;if(e.dataset.lg!==SET.lang){e.dataset.lg=SET.lang;e.replaceChildren(...list.map(k=>new Option(tx(w+'_'+k),k)))}e.value=SET[w]}}
document.addEventListener('change',e=>{const w=e.target.dataset?.w;if(!w)return;SET[w]=e.target.value;store();drawWhen();for(const b of $('tracks').children){const l=skyOf(track(b.dataset.id));b.style.background=`linear-gradient(${css(l[2])},${css(l[1])} 45%,${css(l[0])})`}drawPick();roomCfg();
 if(!netRace&&!busyW&&worldKey===keyOf(soloCfg()))relight(soloCfg());else wantWorld()});

/* ================= Settings ================= */
let setFrom='menu';const tiltOK=touch&&'DeviceOrientationEvent'in window&&window.top===window.self&&window.isSecureContext;
function drawSet(){const st=['buttons','wheel','slide'];if(tiltOK)st.push('tilt');if(!st.includes(SET.steer))SET.steer='buttons';
 seg('oSteer',st,tx,SET.steer,async k=>{if(k==='tilt'){try{if(DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!=='granted')return}catch(e){return}}SET.steer=k;save()},k=>({buttons:'btn',wheel:'wheel',slide:'slide',tilt:'tilt'}[k]));$('nSteer').textContent=tx('n'+SET.steer);
 seg('oGas',['pedals','lever','auto'],tx,SET.gas,k=>{SET.gas=k;save()},k=>({pedals:'ped',lever:'lev',auto:'auto'}[k]));$('nGas').textContent=tx('n'+SET.gas);$('sens').value=SET.sens;
 const yn=(id,p)=>seg(id,['1','0'],k=>tx(k==='1'?'on':'off'),SET[p]?1:0,k=>{SET[p]=+k;save()});yn('oAssist','assist');yn('oDmg','dmg');yn('oMirror','mirror');yn('oSound','sound');
 seg('oGfx',['auto','high','mid','low'],k=>tx(k==='auto'?'gauto':k),SET.gfx,k=>{SET.gfx=k;save();setQuality()});seg('oUnit',['kmh','mph'],tx,SET.unit,k=>{SET.unit=k;save()});}
function save(){store();drawSet();padMode();if(AC)mg.gain.value=SET.sound?.5:0}
/* ================= Your car: model, number and colour ================= */
let garFrom='menu',repT=0,garT='m';
/* side view drawn from the same numbers that shape the car */
function sideOf(sp){const{A,B,C,D,zf,zr,zn,zt,top:t,kz,wr:W}=sp,P=([z,y])=>(z*kz).toFixed(2)+' '+(-sp.Y(y)).toFixed(2),F=p=>'M'+p.map(P).join('L')+'Z',box=(z0,z1,y0,y1)=>F([[z0,y0],[z1,y0],[z1,y1],[z0,y1]]),o=sp.bump[2]*.8,yb=sp.bump[0]+sp.bump[1],a0=A?A[0]:9,d0=D?D[0]:9,R=W+.075,r=R/kz,pt=[[-zn-o,.50],[-zn-o,yb],[-zn+.02,yb],...t.filter(p=>p[0]>-zn+.04&&p[0]<a0),...(A?[A,[B[0]-.10,B[1]-.05],[B[0]+.08,B[1]],[C[0]-.06,C[1]],[C[0]+.07,C[1]-.07],D]:[]),...t.filter(p=>A&&p[0]>d0+.04&&p[0]<zt-.03),[zt,yb],[zt+o,yb],[zt+o,.50]];
 let d='M'+pt.map(P).join('L')+[zr,zf].map(z=>`L${P([z+r,.50])}A${R} ${R} 0 0 0 ${P([z-r,.50])}`).join('')+'Z',x='';
 if(A){const y=Math.max(A[1],D[1])+.07,f=(U,V,h)=>U[0]+(V[0]-U[0])*(h-U[1])/(V[1]-U[1]),e=Math.min(B[1],C[1])-.09;d+=F([[f(A,B,y)+.13,y],[f(A,B,e)+.08,e],[f(D,C,e)-.06,e],[f(D,C,y)-.14,y]]);for(const p of sp.pil)x+=box(p-.03,p+.03,y-.03,e+.03)}
 else{const h=-sp.Y(1.27);x+=box(.85,.92,.9,1.43)+box(.27,.61,.9,1.12)+`M.58 ${h.toFixed(2)}a.14.14 0 1 0-.28 0a.14.14 0 1 0 .28 0Z`}
 const c=C?C[0]:0,q=C?C[1]:0,w={roof:F([[1.2,1.84],[1.32,2.02],[1.8,2.05],[1.8,1.86]])+F([[1.2,1.68],[1.32,1.68],[1.5,1.9],[1.38,1.9]]),double:F([[c,1.74],[c+.06,2.0],[c+.70,2.05],[c+.70,1.75]])+F([[c,q],[c+.16,q],[c+.28,q+.16],[c+.12,q+.16]]),high:F([[1.62,1.5],[1.62,1.68],[2.12,1.74],[2.12,1.52]])+F([[1.7,1.1],[1.87,1.1],[1.96,1.55],[1.79,1.55]]),lip:F([[c-.04,q-.02],[c+.32,q+.01],[c+.32,q+.07],[c+.02,q+.05]]),blade:F([[1.72,1.2],[2.06,1.26],[2.06,1.31],[1.72,1.25]])+F([[1.82,1.05],[1.94,1.05],[1.98,1.24],[1.86,1.24]]),boot:F([[1.72,1.09],[2.07,1.22],[2.07,1.05]])}[sp.wing];if(w)x+=w;if(sp.rails)x+=box(B[0]+.1,c-.05,B[1]+.06,B[1]+.12);if(sp.bar)x+=box(B[0]+.08,B[0]+.24,B[1]+.02,B[1]+.18);
 return`<svg viewBox="-2.4 -1.78 4.8 1.8" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/><path d="${x}"/>`+[sp.Zf,sp.Zr].map(z=>`<path fill-rule="evenodd" d="M${(z-W).toFixed(3)} ${-W}a${W} ${W} 0 1 0 ${2*W} 0a${W} ${W} 0 1 0 ${-2*W} 0ZM${(z-.17).toFixed(3)} ${-W}a.17.17 0 1 0 .34 0a.17.17 0 1 0-.34 0Z"/>`).join('')+'</svg>'}
const BARS=['v','a','t','g','s','m'],HR=BARS.map(k=>{const l=MODELS.map(m=>m.h[k]);return[Math.min(...l),Math.max(...l)]});
function drawGar(){$('bNum').textContent=SET.num;if(document.activeElement!==$('cNum'))$('cNum').value=SET.num;const sp=model(SET.md),box=$('models');
 seg('garTab',['m','p'],k=>tx('gt_'+k),garT,k=>{garT=k;drawGar()});$('gM').hidden=garT!=='m';$('gP').hidden=garT!=='p';
 if(box.dataset.lg!==SET.lang||!box.childElementCount){box.dataset.lg=SET.lang;box.innerHTML=MODELS.map(m=>`<button type="button" class="mk" role="radio" data-id="${m.id}">${sideOf(m)}<b>${nm(m)}</b></button>`).join('')}
 for(const b of box.children)b.setAttribute('aria-checked',b.dataset.id===sp.id);$('mDesc').textContent=SET.lang==='mn'?sp.tmn:sp.ten;$('mSize').textContent=tx('size').replace('{s}',[sp.len,sp.wid,sp.hgt+.012].map(v=>v.toFixed(2)).join(' × ')).replace('{w}',sp.kg);
 $('mBars').innerHTML=BARS.map((k,i)=>{const[a,b]=HR[i],u=(sp.h[k]-a)/(b-a),v=Math.round(2+8*(k==='s'?1-u:u));return`<div><span>${tx('h_'+k)}</span><i role="img" aria-label="${v}/10" style="--v:${v*10}%"></i></div>`}).join('');
 $('oCol').innerHTML=PAINT.map((p,i)=>`<button type="button" style="background:${p[0]}" aria-pressed="${i===SET.col}" aria-label="${tx('color')} ${i+1}" data-i="${i}"></button>`).join('')}
const modelIn=smooth=>$('models').querySelector(`[data-id=${SET.md}]`)?.scrollIntoView({behavior:smooth&&!calm?'smooth':'auto',inline:'center',block:'nearest'}),
 setModel=id=>{if(id!==SET.md){SET.md=model(id).id;carNew()}modelIn(true)},stepModel=d=>setModel(MODELS[(MODELS.indexOf(model(SET.md))+d+MODELS.length)%MODELS.length].id);
$('models').onclick=e=>{const b=e.target.closest('.mk');if(b)setModel(b.dataset.id)};$('mL').onclick=()=>stepModel(-1);$('mR').onclick=()=>stepModel(1);
/* the car on screen changes at once, and so does what others in the room see */
function carNew(){store();drawGar();if(me&&mode==='menu'){soloCars();toGrid();place(0);trimPlates();alone()}roomMe()}
/* only your own car stands in the garage, and it turns; drag it to look from any side */
const alone=()=>{if(U.uM.value>=9&&mode==='menu')for(const c of cars)c.m.visible=!c.gone&&(c===me||$('gar').hidden)};
$('gar').addEventListener('pointerdown',e=>{if(e.target===$('gar')){garD=1;$('gar').setPointerCapture(e.pointerId)}});$('gar').addEventListener('pointermove',e=>{if(garD)garA-=e.movementX*.010});for(const t of['pointerup','pointercancel'])$('gar').addEventListener(t,()=>garD=0);
const setNo=v=>{if(isNo(v)&&v!==SET.num){SET.num=v;carNew()}},stepNo=d=>{$('cNum').blur();setNo(String(((+SET.num+d)%1000+1000)%1000));$('cNum').value=SET.num};
$('oCol').onclick=e=>{const b=e.target.closest('button');if(b){SET.col=+b.dataset.i;carNew()}};
$('cNum').oninput=e=>{const v=e.target.value.replace(/\D/g,'').slice(0,3);if(e.target.value!==v)e.target.value=v;setNo(v)};$('cNum').onfocus=e=>e.target.select();$('cNum').onblur=()=>{$('cNum').value=SET.num};$('cNum').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
for(const[id,d]of[['cM',-1],['cP',1]]){const b=$(id),stop=()=>{clearTimeout(repT);repT=0};let held=false; /* hold to run through the numbers */
 b.onpointerdown=()=>{held=false;stop();const go=w=>{repT=setTimeout(()=>{held=true;stepNo(d);go(Math.max(45,(w>200?160:w)*.9))},w)};go(380)};b.onpointerup=b.onpointercancel=b.onpointerleave=stop;b.oncontextmenu=e=>e.preventDefault();b.onclick=()=>{stop();if(!held)stepNo(d);held=false}}
const openGar=from=>{garFrom=from;drawGar();show('gar');modelIn();alone()},closeGar=()=>{clearTimeout(repT);garD=0;show(garFrom);alone();if(garFrom==='net')drawNet();else drawPick()};
$('bCar').onclick=()=>openGar('menu');$('rCar').onclick=()=>openGar('net');$('garX').onclick=$('garOk').onclick=closeGar;
$('sens').oninput=e=>{SET.sens=+e.target.value;store()};
const openSet=from=>{setFrom=from;drawSet();show('set')};$('bSet').onclick=()=>openSet('menu');$('setX').onclick=()=>{show(setFrom);if(setFrom==='pau')pause(true)};
function applyLang(){document.documentElement.lang=SET.lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tx(e.dataset.t));document.querySelectorAll('[data-l]').forEach(e=>e.setAttribute('aria-label',tx(e.dataset.l)));$('bLang').textContent=SET.lang==='mn'?'EN':'MN';$('load').textContent=tx('load');drawPicker();drawWhen();drawSet();drawGar();drawNet();if(worldKey)genGate()}
$('bLang').onclick=()=>{SET.lang=SET.lang==='mn'?'en':'mn';if(SET.unit!=='mph'||SET.lang==='mn')SET.unit='kmh';store();applyLang()};

/* ================= Touch controls ================= */
const ptr=new Map(),pads=$('pads');let wheelA=0,wheelV=0;
function padMode(){pads.dataset.steer=SET.steer;pads.dataset.gas=SET.gas;const v={pL:'buttons',pR:'buttons',pW:'wheel',pS:'slide',pT:'tilt'};for(const k in v)$(k).hidden=SET.steer!==v[k];$('pG').hidden=SET.gas!=='pedals';$('pH').hidden=SET.gas!=='lever';ptr.clear();padRead();legend()}
const rel=(id,e)=>{const b=$(id).getBoundingClientRect();return[(e.x-b.left)/b.width,(e.y-b.top)/b.height,b]};
/* every finger is read together, so a thumb can roll from gas onto turbo or drift without letting go of the throttle */
function padRead(){Object.assign(pad,{st:0,on:0,gas:0,brk:0,hb:0,tb:0,back:0});const on={};
 for(const p of ptr.values()){on[p.k]=1;if(p.k==='l'||p.k==='r')pad.st+=p.k==='l'?-1:1;
  else if(p.k==='slide'){pad.on=1;const v=clamp((p.x-p.x0)/(62/SET.sens),-1,1);pad.st=Math.sign(v)*Math.pow(Math.abs(v),1.25)}
  else if(p.k==='wheel'){pad.on=1}
  else if(p.k==='gas'){const v=rel('pG',p)[1];p.g=clamp(1.18-v*.85,.3,1);pad.gas=Math.max(pad.gas,p.g)}
  else if(p.k==='brk')pad.brk=Math.max(pad.brk,clamp(1.2-rel('pB',p)[1]*.8,.4,1));
  else if(p.k==='lev'){const v=rel('pH',p)[1];pad.set=clamp((.89-v)/.78,0,1);if(v>.97)pad.brk=1}
  else if(p.k==='tb'){pad.tb=1}else if(p.k==='hb'){pad.hb=1;if(p.g)pad.gas=Math.max(pad.gas,p.g)}else if(p.k==='back')pad.back=1}
 if(SET.steer==='buttons'&&pad.st)pad.on=0;if(SET.steer==='wheel'){pad.on=1;pad.st=clamp(wheelA/(95/SET.sens),-1,1)}if(SET.steer==='tilt'){pad.on=1;pad.st=tiltV}
 for(const e of pads.querySelectorAll('[data-k]'))e.classList.toggle('on',!!on[e.dataset.k])}
pads.addEventListener('pointerdown',e=>{const c=e.target.closest('[data-k]');if(!c)return;e.preventDefault();audio();const k=c.dataset.k,p={k,g0:c.dataset.g,x:e.clientX,y:e.clientY,x0:e.clientX};if(k==='reset'){respawn();c.classList.add('on');setTimeout(()=>c.classList.remove('on'),160);return}
 if(k==='slide'){const[,,b]=rel('pS',p);p.x0=Math.abs(e.clientX-b.left-b.width/2)<34?b.left+b.width/2:e.clientX}if(k==='wheel'){const[,,b]=rel('pW',p);p.a=Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)}ptr.set(e.pointerId,p);padRead()});
addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;
 if(p.g0){const c=document.elementFromPoint(p.x,p.y)?.closest?.('[data-g]');if(c)p.k=c.dataset.k}
 if(p.k==='wheel'){const[,,b]=rel('pW',p),a=Math.atan2(p.y-b.top-b.height/2,p.x-b.left-b.width/2);wheelA=clamp(wheelA+wrapA(a-p.a)*57.3,-130,130);p.a=a}padRead()});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(ptr.delete(e.pointerId))padRead()});
let tiltV=0,tiltS=0;if(tiltOK)addEventListener('deviceorientation',e=>{if(SET.steer!=='tilt'||e.gamma==null)return;const a=(screen.orientation?.angle??window.orientation??0),g=a===90?e.beta:a===270||a===-90?-e.beta:e.gamma;tiltV=clamp(g/(26/SET.sens),-1,1)});
function padStep(dt){if(SET.steer==='wheel'){const held=[...ptr.values()].some(p=>p.k==='wheel');if(!held&&wheelA){wheelA*=Math.exp(-dt*13);if(Math.abs(wheelA)<.5)wheelA=0;padRead()}$('pW').firstElementChild.style.transform=`rotate(${wheelA.toFixed(1)}deg)`}
 if(SET.steer==='slide')$('pS').lastElementChild.style.transform=`translateX(${(pad.st*58).toFixed(0)}px)`;if(SET.steer==='tilt'){padRead();$('pT').firstElementChild.style.transform=`translateX(${(tiltV*74).toFixed(0)}px)`}}
addEventListener('contextmenu',e=>{if(!/INPUT/.test(e.target.tagName))e.preventDefault()});
addEventListener('touchmove',e=>{if(!e.target.closest?.('.pick,.sheet,.end'))e.preventDefault()},{passive:false});
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'h',ShiftLeft:'t',ShiftRight:'t',KeyN:'t',KeyC:'b',KeyB:'b'};
addEventListener('keydown',e=>{if(/INPUT/.test(e.target.tagName)&&e.target.type!=='range')return;const race=mode==='race'||mode==='count';
 if(race){if(e.code==='Escape'||e.code==='KeyP'){pause(!paused);return}if(paused)return;const k=KM[e.code];if(k){key[k]=1;e.preventDefault()}if(e.code==='KeyR'&&!e.repeat)respawn()}
 else if(!$('menu').hidden){if(e.target.type==='range')return;if(e.code==='ArrowLeft'){stepTrack(-1);e.preventDefault()}if(e.code==='ArrowRight'){stepTrack(1);e.preventDefault()}if(e.code==='Enter'&&e.target.tagName!=='BUTTON'&&!$('play').disabled)$('play').click()}
 else if(!$('gar').hidden&&garT==='m'&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){stepModel(e.code==='ArrowLeft'?-1:1);e.preventDefault()}
 else if(e.code==='Escape'){if(!$('gar').hidden)closeGar();else if(!$('set').hidden)$('setX').click();else if(!$('net').hidden)$('netX').click()}});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)key[k]=0});
const freeAll=()=>{for(const k in key)key[k]=0;ptr.clear();padRead()};addEventListener('blur',freeAll);

/* the keys stay on screen at the bottom right for anyone with a keyboard; a pressed key lights up */
const KEYS=[['u',['W','↑'],()=>tx(SET.gas==='lever'?'faster':'gasb')],['h',['space'],()=>tx('drift')],['d',['S','↓'],()=>tx(SET.gas==='lever'?'slower':'brake')],['t',['Shift'],()=>tx('turbo')],['lr',['A','D'],()=>tx('steerk')],['b',['C'],()=>tx('look')],['x',['R'],()=>tx('reset')],['p',['Esc'],()=>tx('pause')],['m',['mouse'],()=>tx('free')]];
function legend(){$('kl').replaceChildren(...KEYS.filter(k=>k[0]!=='u'||SET.gas!=='auto').map(([id,caps,label])=>{const d=document.createElement('div'),s=document.createElement('span');d.dataset.k=id;if(id==='m')d.className='wide';for(const c of caps){const b=document.createElement('kbd');if(c==='mouse'){b.innerHTML='<svg class="i" viewBox="0 0 20 24"><rect x="3" y="2" width="14" height="20" rx="7"/><path d="M10 2v8M3 10h14"/><path d="M10.8 3.2h1.4A4 4 0 0 1 16.2 7v2.2h-5.4z" fill="currentColor"/></svg>';b.setAttribute('aria-label',tx('mouse'))}else b.textContent=c==='space'?tx('space'):c;s.append(b)}d.append(s,label());return d}))}
function legendLit(){for(const d of $('kl').children){const k=d.dataset.k;d.classList.toggle('on',k==='lr'?!!(key.l||key.r):k==='m'?!!look.on:!!key[k])}}

/* ================= Free look: hold the right mouse button and drag; the wheel moves closer or further ================= */
const look={on:0,a:0,p:0,z:0,k:0};
addEventListener('mousedown',e=>{if(e.button!==2||!['race','count','hold','over'].includes(mode)||paused||e.target.closest?.('button,select,input'))return;look.on=1;$('c').style.cursor=document.body.style.cursor='grabbing';e.preventDefault()});
addEventListener('pointerdown',e=>{if(e.button===2&&e.pointerType==='mouse')try{document.body.setPointerCapture(e.pointerId)}catch(x){}}); /* keeps turning when the pointer leaves the window */
addEventListener('mousemove',e=>{if(!look.on)return;if(!(e.buttons&2)){lookEnd();return}look.a=wrapA(look.a-e.movementX*.0056);look.p=clamp(look.p+e.movementY*.0042,-.32,1.15)});
const lookEnd=()=>{look.on=0;document.body.style.cursor=$('c').style.cursor=''};addEventListener('mouseup',e=>{if(e.button===2)lookEnd()});addEventListener('blur',lookEnd);
addEventListener('wheel',e=>{if(look.on)look.z=clamp(look.z+Math.sign(e.deltaY)*.8,-2.6,9)},{passive:true});
/* swings back behind the car when the button is let go */
function lookStep(dt){look.k+=((look.on?1:0)-look.k)*Math.min(1,dt*(look.on?14:5));if(!look.on){const f=Math.exp(-dt*5.5);look.a*=f;look.p*=f;look.z*=f;if(look.k<.002)look.k=look.a=look.p=look.z=0}}

/* ================= Race display ================= */
const mapC=$('map').getContext('2d');let mapB=null,mapK=1,mapX=0,mapY=0,dots=[],hudT=0,lastR=0;
function mapBase(){const c=document.createElement('canvas');c.width=c.height=176;const g=c.getContext('2d');let a=1e9,b=1e9,p=-1e9,q=-1e9;for(let i=0;i<N;i++){a=Math.min(a,PX[i]);b=Math.min(b,PZ[i]);p=Math.max(p,PX[i]);q=Math.max(q,PZ[i])}mapK=150/Math.max(p-a,q-b);mapX=88-(a+p)/2*mapK;mapY=88-(b+q)/2*mapK;
 for(const[w,s]of[[13,'rgba(12,24,38,.55)'],[6,'#fff']]){g.lineWidth=w;g.strokeStyle=s;g.lineJoin='round';g.beginPath();for(let i=0;i<N;i+=3)g.lineTo(PX[i]*mapK+mapX,PZ[i]*mapK+mapY);g.closePath();g.stroke()}g.fillStyle='#ff7a1a';g.save();g.translate(PX[0]*mapK+mapX,PZ[0]*mapK+mapY);g.rotate(Math.atan2(TZ[0],TX[0]));g.fillRect(-3,-9,6,18);g.restore();mapB=c}
function hudCars(){$('trk').querySelectorAll('i').forEach(e=>e.remove());dots=cars.map(c=>{const e=document.createElement('i');e.style.background=c.k;if(c===me)e.className='me';$('trk').append(e);return e});lastR=0;$('hint').textContent=''}
function hud(dt){if(msgT>0){msgT-=dt;if(msgT<=0)$('msg').textContent=''}hudT-=dt;if(hudT>0)return;hudT=.07;const[k,u]=unit(),r=rank(me),live=cars.filter(c=>!c.gone).length;
 $('pos').firstChild.data=r;$('pos').lastChild.textContent='/'+live;$('spd').firstChild.data=Math.round(Math.abs(me.v)*k)+' ';$('spd').lastChild.textContent=u;
 if(mode==='race'&&clock>4&&lastR&&r<lastR&&!me.draftP){me.nos=Math.min(1,me.nos+.07)}lastR=r;
 const f=c=>clamp(clamp(me.s/(L*LAPS),0,1)+clamp((c.s-me.s)/420,-.3,.3),0,1)*100; /* gaps magnified so rivals stay readable */
 cars.forEach((c,i)=>{dots[i].style.left=f(c)+'%';dots[i].hidden=!!c.gone});$('trk').firstElementChild.style.width=f(me)+'%';
 $('lap').textContent=`${tx('lap')} ${clamp(Math.floor(me.s/L)+1,1,LAPS)}/${LAPS}`;$('clk').textContent=time(mode==='count'?0:clock);$('hint').textContent=me.draft&&!me.boost&&mode==='race'&&!msgT?tx('draft'):'';
 $('pN').style.setProperty('--n',me.nos.toFixed(3));$('pN').classList.toggle('full',me.nos>.97);$('tb').style.transform=`scaleX(${me.nos})`;if(!touch)legendLit();
 $('pG').firstElementChild.style.height=(I.gas*100).toFixed(0)+'%';$('pB').firstElementChild.style.height=(I.brk*100).toFixed(0)+'%';if(SET.gas==='lever'){$('pH').firstElementChild.style.height=(pad.set*100).toFixed(0)+'%';const e=$('pH').lastElementChild;e.style.bottom=`calc(3px + ${pad.set.toFixed(3)}*(100% - 52px))`;e.textContent=Math.round(pad.set*VMAX*k)}
 if(mapB){mapC.clearRect(0,0,176,176);mapC.drawImage(mapB,0,0);for(const c of cars.filter(c=>c!==me).concat(me)){if(c.gone)continue;mapC.beginPath();mapC.arc(c.x*mapK+mapX,c.z*mapK+mapY,c===me?9:6.5,0,7);mapC.fillStyle=c.k;mapC.fill();mapC.lineWidth=c===me?3.5:2;mapC.strokeStyle='#fff';mapC.stroke()}}}
/* standings, shared by solo and online */
function standings(){const e=$('fl');e.innerHTML='';const est1=c=>c.fin||(c.kind==='bot'?clock+Math.max(0,L*LAPS-c.s)/Math.max(18,L*LAPS/Math.max(1,clock)*.96):0),o=order().map(c=>[c,est1(c)]).sort((a,b)=>(a[1]||1e9)-(b[1]||1e9)||b[0].s-a[0].s),lead=o[0][0];o.forEach(([c,est],i)=>{const d=document.createElement('div');d.className='li'+(c===me?' me':'');
  const b=document.createElement('b'),u=document.createElement('u'),s=document.createElement('span'),t=document.createElement('em');b.textContent=i+1;u.style.background=c.k;s.textContent=c.name+(c===me&&netRace?` (${tx('you')})`:'');t.textContent=est?(i&&lead.fin&&est>lead.fin?'+'+(est-lead.fin).toFixed(1):time(est)):tx('racing');d.append(b,u,s,t);e.append(d)})}
