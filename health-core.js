/* What all my Health widgets share: the light of the day, one memory, and the reading of my week.
   Nothing here is about me: what I write stays in the browser where I write it. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],W=$('#w'),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function sun(d,lat,lon){const r=Math.PI/180,J=d.getTime()/864e5+2440587.5,n=Math.round(J-2451545.0009+lon/360),Js=n-lon/360,M=(357.5291+.98560028*Js)%360,C=1.9148*Math.sin(M*r)+.02*Math.sin(2*M*r)+.0003*Math.sin(3*M*r),L=(M+C+282.9372)%360,Jt=2451545+Js+.0053*Math.sin(M*r)-.0069*Math.sin(2*L*r),dec=Math.asin(Math.sin(L*r)*Math.sin(23.4397*r)),w=Math.acos((Math.sin(-.833*r)-Math.sin(lat*r)*Math.sin(dec))/(Math.cos(lat*r)*Math.cos(dec)))/r,f=j=>(j-2440587.5)*864e5;return[f(Jt-w/360),f(Jt+w/360)]}
function light(){const f=new URLSearchParams(location.search).get('theme'),t=Date.now(),[a,b]=sun(new Date(),38.72,-9.14),h=36e5;W.className=f||(t>a+.6*h&&t<b-.9*h?'day':t>a-.6*h&&t<b+.6*h?'dusk':'night')}
light();setInterval(light,6e4);
/* ---- one memory for all the pages ---- */
const mem={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const S={d:{},load(){try{this.d=JSON.parse(mem.get('nh')||'{}')||{}}catch(e){this.d={}}},get(k,d=null){const x=this.d[k];return x&&x.v!==null&&x.v!==undefined?x.v:d},
set(k,v){this.load();this.d[k]={v:v===undefined?null:v,u:Date.now()};mem.set('nh',JSON.stringify(this.d));cloud.later();dispatchEvent(new Event('nh'))},
keys(p){return Object.keys(this.d).filter(k=>k.startsWith(p)&&this.d[k].v!==null&&this.d[k].v!==undefined).sort()},
merge(o){this.load();let n=0;for(const k in o)if(o[k]&&typeof o[k].u==='number'&&(!this.d[k]||o[k].u>this.d[k].u)){this.d[k]=o[k];n++}if(n){mem.set('nh',JSON.stringify(this.d));dispatchEvent(new Event('nh'))}return n}};
/* ---- optional: the same data on all my devices, through my own Google Drive ---- */
const cloud={t:0,on(){return mem.get('nh-url')},url(){return this.on()+'?k='+encodeURIComponent(mem.get('nh-key')||'')},
later(){if(this.on()){clearTimeout(this.t);this.t=setTimeout(()=>this.sync(),1500)}},
async sync(){if(!this.on())return null;try{const r=await fetch(this.url(),{method:'POST',body:JSON.stringify(S.d)});const j=await r.json();if(j&&j.data){S.merge(j.data);return true}return false}catch(e){return false}}};
S.load();addEventListener('storage',e=>{if(e.key==='nh'){S.load();dispatchEvent(new Event('nh'))}});
addEventListener('load',()=>cloud.sync());addEventListener('visibilitychange',()=>{if(!document.hidden){S.load();dispatchEvent(new Event('nh'));cloud.sync()}});
/* ---- days ---- */
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),noon=s=>new Date(s+'T12:00'),today=()=>iso(new Date()),plus=(s,n)=>{const d=noon(s);d.setDate(d.getDate()+n);return iso(d)},gap=(a,b)=>Math.round((noon(b)-noon(a))/864e5);
const wk=(s=today())=>plus(s,-((noon(s).getDay()+6)%7)),DL=['M','T','W','T','F','S','S'],DN=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],dow=s=>(noon(s).getDay()+6)%7;
const M3=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],nice=s=>+s.slice(8)+' '+M3[+s.slice(5,7)-1];
const D=(d,k,x=null)=>S.get('d/'+d+'/'+k,x),setD=(d,k,v)=>S.set('d/'+d+'/'+k,v);
let DAY=today();const dayName=()=>DAY===today()?'today':DAY===plus(today(),-1)?'yesterday':nice(DAY);
const dayNav=()=>`<div class="dn"><button data-dn="-1" aria-label="The day before">‹</button><span>${dayName()}</span><button data-dn="1" aria-label="The day after" ${DAY>=today()?'disabled':''}>›</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-dn]');if(b&&!b.disabled){DAY=plus(DAY,+b.dataset.dn);if(DAY>today())DAY=today();dispatchEvent(new Event('nh'))}});
/* ---- small drawings ---- */
const star=(x,y,r)=>{const k=r*.17;return `M${x} ${y-r}Q${x+k} ${y-k} ${x+r} ${y}Q${x+k} ${y+k} ${x} ${y+r}Q${x-k} ${y+k} ${x-r} ${y}Q${x-k} ${y-k} ${x} ${y-r}Z`};
const st=(on=1,s=13)=>`<svg width="${s}" height="${s}" viewBox="0 0 14 14" style="flex:none;display:inline-block;vertical-align:-1px" aria-hidden="true"><path d="${star(7,7,6.5)}" fill="${on?'currentColor':'none'}" stroke="currentColor" stroke-width="${on?0:1}"/></svg>`;
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,dust=(n,w,h,s=11)=>{sd=s;return Array.from({length:n},()=>`<circle cx="${(rnd()*w).toFixed()}" cy="${(rnd()*h).toFixed()}" r="${(.5+rnd()).toFixed(1)}" fill="var(--star)" opacity="${(.22+rnd()*.45).toFixed(2)}" ${rnd()>.72?`class="tw" style="animation-delay:-${(rnd()*5).toFixed(1)}s"`:''}/>`).join('')};
const GL='<defs><radialGradient id="gl"><stop offset="0" stop-color="var(--star)" stop-opacity=".85"/><stop offset=".35" stop-color="var(--star)" stop-opacity=".28"/><stop offset="1" stop-color="var(--star)" stop-opacity="0"/></radialGradient></defs>';
if($('#sky')){const q=$('#sky');q.setAttribute('viewBox','0 0 1000 340');q.setAttribute('preserveAspectRatio','xMidYMid slice');q.setAttribute('aria-hidden','true');q.innerHTML=dust(70,1000,340)}
const arc=(cx,cy,r,f)=>{f=Math.max(.0001,Math.min(.9999,f));const a=-Math.PI/2+2*Math.PI*f;return `M${cx} ${cy-r}A${r} ${r} 0 ${f>.5?1:0} 1 ${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)}`};
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,hm=h=>{const m=Math.round(h*60);return m<60?m+' minutes':Math.floor(m/60)+' h'+(m%60?' '+pad(m%60):'')},T2=t=>{const[a,b]=t.split(':').map(Number);return a*60+b},clock=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
/* ---- what each thing means ---- */
const DR=[['w','water',0],['t','tea',30],['c','coffee',80],['j','juice',0],['o','other',0]],glasses=d=>{const a=DR.map(x=>D(d,x[0]));return a.every(x=>x===null)?null:a.reduce((x,y)=>x+(y||0),0)};
const GOAL=()=>S.get('goal/dr',8);
const slept=d=>{const x=D(d,'sl');if(!x||!x.b||!x.u)return null;const m=(T2(x.u)-T2(x.b)+1440)%1440;return m/60};
const MEALS=['breakfast','lunch','dinner','in between'],FG=[['v','vegetables'],['f','fruit'],['g','bread, rice, pasta'],['b','beans, lentils'],['p','fish'],['e','eggs'],['m','meat'],['d','milk, yogurt, cheese'],['n','nuts, seeds'],['s','something sweet'],['r','fried or ready-made']];
const eaten=d=>D(d,'fd'),fcount=(d,ks)=>{const x=eaten(d);return x?Object.values(x).flat().filter(k=>ks.includes(k)).length:0};
/* energy: MET values from the 2024 Adult Compendium of Physical Activities. [name, light, medium, hard, is it strength?] */
const EX={pilates:['pilates',1.8,2.8,4,1],calis:['calisthenics',2.8,3.8,7.5,1],yoga:['yoga',2.3,2.7,4,0],stretch:['stretching',2.3,2.3,2.8,0],walk:['walk',2.8,3.8,4.8,0],run:['run',6.5,8.5,10.5,0],dance:['dancing',3,5,7.3,0],bike:['cycling',4,6.8,10,0],swim:['swimming',4,5.8,9.8,0],gym:['weights',3,3.5,6,1],hike:['hike',4.5,5.3,7.8,0],racket:['tennis, padel',4.5,6,8,0]};
const kinds=()=>({...EX,...S.get('ex/mine',{})}),kg=()=>{const k=S.keys('w/');return k.length?S.get(k[k.length-1]):60};
const kcalEx=x=>{const k=kinds()[x.k]||['',3,4,6,0];return Math.max(0,k[1+(x.e||0)]-1)*3.5*kg()/200*x.m},kcalSt=n=>n/110*(3.3-1)*3.5*kg()/200;
const exs=d=>D(d,'ex',[]),mins=d=>exs(d).reduce((a,x)=>{const k=kinds()[x.k]||['',3,4,6,0],m=k[1+(x.e||0)];return a+x.m*(m>=6?2:1)},0),rawMin=d=>exs(d).reduce((a,x)=>a+x.m,0),kcal=d=>exs(d).reduce((a,x)=>a+kcalEx(x),0)+kcalSt(Math.max(0,(D(d,'st',0)||0)-exs(d).filter(x=>['walk','run','hike'].includes(x.k)).reduce((a,x)=>a+x.m*110,0)));
const meds=()=>S.get('meds',[]),MW=['morning','afternoon','night'],due=d=>meds().filter(m=>m.when.length&&(!m.from||m.from<=d)&&!m.off).flatMap(m=>m.when.map(w=>m.id+'.'+w));
const did={sleep:d=>{const h=slept(d);return h===null?null:h>=7&&h<=10},food:d=>{const x=eaten(d);if(!x||Object.values(x).flat().length<3)return null;return fcount(d,['v','f'])>=2&&fcount(d,['r'])<=1},drinks:d=>{const g=glasses(d);return g===null?null:g>=GOAL()},movement:d=>{const a=D(d,'st'),m=rawMin(d);return a===null&&!m?null:m>=20||(a||0)>=7000},medicine:d=>{const q=due(d),t=D(d,'md');return !q.length||t===null?null:q.every(x=>t.includes(x))},mood:d=>{const m=D(d,'mo');return m===null?null:m>=4}};
const AREAS=['sleep','food','drinks','movement','medicine','mood'];
const goodDay=d=>{const v=AREAS.map(a=>did[a](d)).filter(x=>x!==null);return v.length>=3&&v.filter(Boolean).length>=Math.ceil(v.length*.6)},anyDay=d=>AREAS.some(a=>did[a](d)!==null);
/* ---- the reading: what goes well, what needs care ---- */
function reading(end=today(),n=7){const ds=Array.from({length:n},(_,i)=>plus(end,-i)),R={},good=[],care=[],lim=x=>Math.max(1,Math.min(5,Math.round(x)));
const put=(a,l,g,c,todo)=>{R[a]={level:l,good:g,care:c,todo};if(g)good.push([a,g,l]);if(c)care.push([a,c,l,todo])};
{const N=ds.filter(d=>slept(d)!==null);if(N.length){const a=mean(N.map(slept)),B=N.map(d=>{const t=T2(D(d,'sl').b);return t<720?t+1440:t}),sp=N.length>2?Math.max(...B)-Math.min(...B):0,tired=N.filter(d=>D(d,'sl').q===2).length;
put('sleep',lim(a>=7?(sp>90?4:5):5-(7-a)*1.6),a>=7?`You sleep ${hm(a)} a night. That is enough.`:null,a<7?`${hm(a)} a night. Adults need at least 7.`:sp>90?`Your bedtime moves by ${hm(sp/60)}. The body likes the same hour.`:tired>=3?`You woke up tired ${tired} times, even with enough hours.`:null,a<7?'Lights off half an hour earlier tonight.':sp>90?'Choose one bedtime and keep it for three nights.':'If it goes on, tell your doctor.')}}
{const N=ds.filter(d=>eaten(d)&&Object.values(eaten(d)).flat().length);if(N.length){const v=mean(N.map(d=>fcount(d,['v','f']))),fish=N.reduce((a,d)=>a+fcount(d,['p']),0),bean=N.reduce((a,d)=>a+fcount(d,['b']),0),r=N.filter(d=>fcount(d,['r'])).length,sw=mean(N.map(d=>fcount(d,['s'])));
put('food',lim(v*1.25+(r<=N.length/3?1:0)),v>=3?`Vegetables or fruit ${v>=4?'at every turn':'three times a day'}.`:N.length>=4&&fish>=2?'Fish twice this week.':r===0&&N.length>=3?'Nothing fried or ready-made.':null,v<3?`Vegetables or fruit only ${v<1?'now and then':v<2?'once a day':'twice a day'}. The WHO suggests five portions.`:r>N.length/2?`Fried or ready-made on ${r} of ${N.length} days.`:sw>=2?'Something sweet twice a day.':N.length>=5&&!fish&&!bean?'No fish and no beans this week.':null,v<3?'Something green at dinner tonight.':r>N.length/2?'Cook once, eat it twice.':sw>=2?'Fruit in place of one of them.':'Beans or fish, once, before Sunday.')}}
{const N=ds.filter(d=>glasses(d)!==null&&d!==today()||glasses(d)>=GOAL());if(N.length){const a=mean(N.map(glasses)),c=mean(N.map(d=>D(d,'c',0)||0)),late=N.filter(d=>D(d,'ct')&&T2(D(d,'ct'))>=16*60).length;
put('drinks',lim(a/GOAL()*5-(c>4?1:0)),a>=GOAL()?`${a.toFixed(0)} glasses a day. Well watered.`:null,a<GOAL()?`${a.toFixed(1).replace('.0','')} glasses a day, out of ${GOAL()}.`:c>4?`${c.toFixed(0)} coffees a day is over the 400 mg of caffeine that Europe calls safe.`:late>=2?`Coffee after four, on ${late} days.`:null,a<GOAL()?'One glass before you leave the house.':c>4?'Make the last one a decaf.':'Last coffee at lunch.')}}
{const N=ds.filter(d=>D(d,'st')!==null||exs(d).length);if(N.length){const m=ds.reduce((a,d)=>a+mins(d),0),so=ds.filter(d=>exs(d).some(x=>(kinds()[x.k]||[])[4])).length,sN=ds.filter(d=>D(d,'st')!==null),sA=mean(sN.map(d=>D(d,'st')));
const g=m>=150?`${m} active minutes this week. The WHO asks for 150.`:sN.length>2&&sA>=7000?`${Math.round(sA/100)*100} steps a day. Past the 7,000 that count most.`:so>=2?`Strength ${so} times this week.`:null;
put('movement',lim(Math.max(m/150,sN.length?sA/7000*.8:0)*4+(so>=2?1:0)),g,m<150&&!(sA>=7000)?`${m} active minutes in seven days. The WHO asks for 150.`:so<2?`Strength only ${so===1?'once':'zero times'} this week. Twice is the advice.`:null,m<150&&!(sA>=7000)?'Ten minutes with the coach, today.':'One short strength session with the coach.')}}
{const N=ds.filter(d=>due(d).length&&D(d,'md')!==null);if(N.length){const f=mean(N.map(d=>D(d,'md').filter(x=>due(d).includes(x)).length/due(d).length));put('medicine',lim(f*5),f>=.95?'You did not forget a single medicine.':null,f<.95?`You take ${Math.round(f*100)}% of your medicines.`:null,'Put the box next to the toothbrush.')}}
{const N=ds.filter(d=>D(d,'mo')!==null);if(N.length){const a=mean(N.map(d=>D(d,'mo')));put('mood',lim(a),a>=3.6?'Mostly good days.':null,a<2.6&&N.length>=3?'The days have been heavy.':null,'Call someone you like. If it lasts two weeks, tell a doctor.')}}
good.sort((a,b)=>b[2]-a[2]);care.sort((a,b)=>a[2]-b[2]);
const days=ds.filter(anyDay).length,lv=Object.values(R).map(x=>x.level),avg=mean(lv);
/* two things that happen together, only with enough days */
let note=null;const L=Array.from({length:60},(_,i)=>plus(end,-i)),cmp=(f,g,yes,no)=>{const a=L.filter(d=>f(d)===true).map(g).filter(x=>x!==null),b=L.filter(d=>f(d)===false).map(g).filter(x=>x!==null);return a.length>=4&&b.length>=4?[mean(a)-mean(b),a.length+b.length]:null};
const mo=d=>D(d,'mo');let q;if((q=cmp(did.sleep,mo))&&q[0]>=.5)note='You feel better on the days after 7 hours of sleep.';else if((q=cmp(did.movement,mo))&&q[0]>=.5)note='You feel better on the days you move.';else if((q=cmp(d=>D(plus(d,-1),'ct')?T2(D(plus(d,-1),'ct'))>=960:glasses(plus(d,-1))===null?null:false,slept))&&q[0]<=-.4)note='After a late coffee, you sleep '+Math.round(-q[0]*60)+' minutes less.';
return{R,good,care,days,avg,note}}
const say=()=>{const h=new Date().getHours();return h<5?'Good night':h<12?'Good morning':h<19?'Good afternoon':'Good evening'};
const lune=(cx,cy,R,f)=>{f=Math.max(0,Math.min(1,f));if(f>=.995)return `M${cx-R} ${cy}a${R} ${R} 0 1 1 ${2*R} 0a${R} ${R} 0 1 1 ${-2*R} 0Z`;const rx=Math.abs(1-2*f)*R;return `M${cx} ${cy-R}A${R} ${R} 0 0 1 ${cx} ${cy+R}A${rx} ${R} 0 0 ${f<.5?0:1} ${cx} ${cy-R}Z`};
/* redraw when anything changes, without stealing what I am typing */
const live=f=>{const g=()=>{const a=document.activeElement;if(a&&a.matches('input:not([type=time]):not([type=date]),textarea')&&a.value&&!a.dataset.free)return;f()};f();addEventListener('nh',g);let d=today();setInterval(()=>{if(today()!==d){d=today();DAY=d;g()}},6e4)};
