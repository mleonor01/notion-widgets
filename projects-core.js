/* What the calendar, the next event and the ideas share. What I write stays in my browser; nothing about me is in this file. */
const BASE=[{id:'b',n:'Be The Change',c:'#9dbcf5'},{id:'y',n:'Youth For The Future',c:'#f2b9c8'},{id:'s',n:'Sempre Cultura',c:'#f0dfae'}],COL=['#c9b2f0','#a9d8c6','#f3c6a5','#8fd0dc','#e6a3a3','#c3cf9b','#b9c4e2'];
const kindsE=()=>S.get('evk',BASE),kindE=i=>kindsE().find(k=>k.id===i)||{id:'',n:'',c:'#b9c4e2'};
const evs=()=>S.keys('ev/').map(k=>({...S.get(k),id:k.slice(3)}));
const falls=(e,d)=>e.d===d||(e.r&&d>e.d&&(e.r==='w'?gap(e.d,d)%7===0:e.r==='m'?e.d.slice(8)===d.slice(8):e.d.slice(5)===d.slice(5)));
const onDay=(d,L=evs())=>L.filter(e=>falls(e,d)).sort((a,b)=>(a.h||'').localeCompare(b.h||''));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const saveEv=(id,e)=>S.set('ev/'+(id||uid()),e);
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const longD=d=>DN[dow(d)]+' '+(+d.slice(8))+' '+MN[+d.slice(5,7)-1];
const inDays=d=>{const n=gap(today(),d);return n===0?'today':n===1?'tomorrow':'in '+n+' days'};
/* the next things, one after the other, counting what repeats */
const coming=(n=3)=>{const L=evs(),o=[];for(let i=0;i<800&&o.length<n;i++){const d=plus(today(),i);for(const e of onDay(d,L))if(o.length<n&&!o.some(x=>x.e.id===e.id))o.push({d,e})}return o};
const NP=12,pic=e=>e.u||`projects-p${((e.im??[...(e.t||'')].reduce((a,c)=>a+c.charCodeAt(0),0))%NP+NP)%NP+1}.webp`;
