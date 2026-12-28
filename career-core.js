/* What the three pieces of Career share. What I write stays in my browser; nothing about me is in this file. */
const KC=[{n:'interview',c:'#e6bba3'},{n:'it closes',c:'#a9bfdb'},{n:'write to them',c:'#b9c4b0'},{n:'for me',c:'#e9ddcc'}],SR=['found it','preparing','sent','interview','answer'],SC=['#e9ddcc','#a9bfdb','#b9c4b0','#e6bba3','#e6bba3'],SD=['#a8895a','#5f80b0','#74885f','#c17d5a','#c17d5a'];
/* the pictures, and the words that choose them */
const PX=[['Brussels',/bruss?el|bruxel/i,'60% 72%'],['Geneva',/gen[eè]v|genebra|genf/i,'40% 45%'],['Vienna',/vienn|viena|wien/i,'50% 47%'],['New York',/new york|nova iorque|nova york|\bnyc\b/i,'50% 62%'],['Lisbon',/lisbo|lisboa/i,'50% 66%'],['The Hague',/hague|haia|den haag/i,'60% 60%'],['Paris',/paris/i,'70% 45%'],['London',/lond/i,'60% 68%'],['Rome',/\brom[ae]\b/i,'30% 55%'],['Luxembourg',/luxemb/i,'50% 40%'],['Strasbourg',/stra(s|ß)|estrasburgo/i,'50% 60%'],['Berlin',/berlin|berlim/i,'50% 55%'],['A blue door',/embass|embaix|consul/i,'50% 72%'],['A long table',/parl|council|conselho|minist/i,'50% 55%'],['A globe',/(?!)/,'50% 45%'],['A platform',/(?!)/,'45% 45%']];
const NP=PX.length,uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const guess=a=>{let i=PX.findIndex(p=>p[1].test(a.c||''));if(i<0)i=PX.findIndex(p=>p[1].test(a.p||''));if(i<0){let h=0;for(const x of (a.p||''))h=(h*31+x.charCodeAt(0))%997;i=12+h%4}return i};
const im=a=>a.im===undefined||a.im===null?guess(a):a.im,pic=(a,i=im(a))=>`background-image:url(career-p${i+1}.webp);background-position:${PX[i][2]}`;
const A=id=>{const v=id&&S.get('ca/'+id);return v?{...v,id}:null},apps=()=>S.keys('ca/').map(k=>A(k.slice(3))).filter(Boolean),here=()=>apps().filter(a=>!a.z),saveA=a=>{const{id,...v}=a;S.set('ca/'+id,v)};
const E=id=>{const v=id&&S.get('cd/'+id);return v?{...v,id}:null},saveE=e=>{const{id,...v}=e;S.set('cd/'+(id||uid()),v)};
/* every date I still need: a date goes to sleep with its application */
const evs=()=>S.keys('cd/').map(k=>E(k.slice(3))).filter(Boolean).filter(e=>!e.a||(A(e.a)&&!A(e.a).z)).sort((a,b)=>a.d.localeCompare(b.d)||(a.h||'99').localeCompare(b.h||'99'));
const ofA=id=>evs().filter(e=>e.a===id),nextA=id=>ofA(id).find(e=>e.d>=today()&&!e.x);
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],longD=d=>DN[dow(d)]+' '+(+d.slice(8))+' '+MN[+d.slice(5,7)-1],dayM=d=>+d.slice(8)+' '+MN[+d.slice(5,7)-1];
const inD=d=>{const n=gap(today(),d);return n===0?'today':n===1?'tomorrow':n===-1?'yesterday':n<0?-n+' days ago':n+' days'};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s,nameE=e=>{const a=A(e.a);return e.n||(a?e.k===1?`${a.c||a.p} closes`:e.k===2?`write to ${a.p}`:'the interview':KC[e.k].n)};
const safe=u=>/^https?:\/\//i.test(u||'')?u:/^[\w-]+(\.[\w-]+)+/.test(u||'')?'https://'+u:'';
const alive=f=>{f();addEventListener('nh',f);let d=today();setInterval(()=>{if(today()!==d){d=today();f()}},6e4)};
/* redraw without losing what I am typing */
const hold=(el,html)=>{const sc=el.scrollTop,v=[...el.querySelectorAll('input[id],textarea[id]')].map(i=>[i.id,i.value]),f=document.activeElement,id=f&&el.contains(f)?f.id:'',s=id&&f.selectionStart;el.innerHTML=html;v.forEach(([i,x])=>{const e=document.getElementById(i);if(e&&(i===id||!e.dataset.own))e.value=x});if(id&&document.getElementById(id)){const e=document.getElementById(id);e.focus();try{e.setSelectionRange(s,s)}catch(x){}}el.scrollTop=sc};
const box=(L,k)=>L.map((x,i)=>`<div class="li"><button class="ck ${x.x?'on':''}" data-${k}="${i}" aria-label="${x.x?'Done':'Not done'}: ${esc(x.n)}">${x.x?'✓':''}</button><span class="${x.x?'off':''}">${esc(x.n)}</span><button class="q" data-${k}x="${i}" aria-label="Take off ${esc(x.n)}">×</button></div>`).join('');
