/* ================= Online link for the website ================= */
/* On claude.ai the page is given rooms by its host. Anywhere else the same rooms are kept by the game's own site (worker/index.js): one WebSocket for the lobby and one for the room you are in.
   A lost connection is picked up again under the same seat, so a tunnel or a phone call does not end the race. */
const HOME='https://snowrally.lutnyamotgonsuren.workers.dev',own=()=>!window.claude?.use&&!/claude|anthropic/.test(location.hostname),SITE=location.protocol.startsWith('http')?location.origin:HOME;
const PAGE=(()=>{const b=crypto.getRandomValues(new Uint8Array(18));return btoa(String.fromCharCode(...b)).replace(/[+/]/g,'-')})();
function link(name){
 const P=new Map(),subs=new Set();let ws=null,me='',mine={},delta=null,alive=true,up=false,tries=0,heard=0,sentT=0,sendQ=0,flushQ=0,retry=0,ev={j:new Map,u:new Map,l:new Map},ok,no;const ready=new Promise((a,b)=>{ok=a;no=b});ready.catch(()=>{});
 const mk=(peer,presence)=>({peer,kind:'viewer',sameTab:peer===me,presence}),list=()=>[...P.values()];
 const flush=()=>{flushQ=0;if(!alive)return;const c={peers:list(),joined:[...ev.j.values()],updated:[...ev.u.values()],left:[...ev.l.values()]};ev={j:new Map,u:new Map,l:new Map};for(const s of subs){const d=s.first?{peers:c.peers,joined:c.peers,updated:[],left:[]}:c;s.first=false;s.fn(d)}},soon=()=>{if(!flushQ)flushQ=setTimeout(flush,4)};
 const patch=(o,p)=>{const n={...o};for(const k in p)if(p[k]===null)delete n[k];else n[k]=p[k];return n};
 const put=(id,p)=>{const old=P.get(id),n=mk(id,p);P.set(id,n);if(old&&!ev.j.has(id))ev.u.set(id,n);else ev.j.set(id,n);ev.l.delete(id);soon()},drop=id=>{const o=P.get(id);if(o){P.delete(id);ev.l.set(id,o);ev.u.delete(id);ev.j.delete(id);soon()}};
 const send=()=>{sendQ=0;if(up&&delta){sentT=performance.now();ws.send(JSON.stringify({p:delta}));delta=null}},later=()=>{if(!sendQ)sendQ=setTimeout(send,Math.max(0,45-(performance.now()-sentT)))};
 const end=code=>{if(!alive)return;alive=up=false;clearInterval(beat);clearTimeout(retry);clearTimeout(sendQ);no({code});for(const s of subs)s.err?.({code});subs.clear()};
 const open=()=>{heard=performance.now();const w=ws=new WebSocket(`${SITE.replace(/^http/,'ws')}/ws/${name}?k=${PAGE}`);
  w.onmessage=e=>{if(w!==ws||!alive)return;heard=performance.now();if(e.data==='pong')return;let m;try{m=JSON.parse(e.data)}catch(x){return}
   if(m.t==='hi'){up=true;tries=0;me=String(m.me);const now=new Set([me]);put(me,mine);for(const[id,p]of m.peers||[]){now.add(id);put(id,p||{})}for(const id of[...P.keys()])if(!now.has(id))drop(id);delta={...mine};send();ok()}
   else if(m.t==='j')put(m.i,{});else if(m.t==='u'&&m.p&&typeof m.p==='object')put(m.i,patch(P.get(m.i)?.presence||{},m.p));else if(m.t==='l')drop(m.i)};
  w.onclose=e=>{if(w!==ws||!alive)return;up=false;if(e.code===4001)return end('limit_reached');if(e.code===4003||++tries>9)return end('lost');retry=setTimeout(open,Math.min(4000,250*2**tries))}};
 const beat=setInterval(()=>{const q=performance.now()-heard;if(up&&q>8000)ws.send('ping');if(q>21000){const w=ws;w.onclose({code:0});try{w.close()}catch(x){}}},4000);
 open();
 return{ready,me:()=>me,async presence(p){if(!alive)throw{code:'lost'};mine=patch(mine,p);delta={...delta,...p};if(me)put(me,mine);later()},onPeers(fn,err){const s={fn,err,first:true};subs.add(s);soon();return()=>subs.delete(s)},
  async leave(){if(!alive)return;alive=up=false;clearInterval(beat);clearTimeout(retry);clearTimeout(sendQ);subs.clear();try{ws.close(1000)}catch(x){}}}}
const inTime=(l,ms)=>Promise.race([l.ready,new Promise((_,b)=>setTimeout(()=>b({code:'lost'}),ms))]).then(()=>l,e=>{l.leave();throw e});
async function ownRooms(){const l=await inTime(link('lobby'),12000);return{...l,join:name=>inTime(link(name),12000)}}
const getRooms=async()=>own()?ownRooms():window.claude?.use?.('room');
