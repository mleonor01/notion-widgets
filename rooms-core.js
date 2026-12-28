/* what Studies, Finances and Health share. What I write stays in my browser; nothing about me is in this file. */
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const longD=d=>DN[dow(d)]+' '+(+d.slice(8))+' '+MN[+d.slice(5,7)-1],inD=d=>{const n=gap(today(),d);return n===0?'today':n===1?'tomorrow':n===-1?'yesterday':n<0?-n+' days ago':n+' days'};
const pic=(n,p='50% 50%')=>`background-image:url(r-${n}.webp);background-position:${p}`,Pm=new URLSearchParams(location.search);
/* the names of my pages come from my Notion, after the #, and are never sent or saved anywhere */
const hashed=()=>{try{return decodeURIComponent(location.hash.slice(1))}catch(e){return ''}};
const page=id=>/^[0-9a-f]{32}$/.test(id||'')?`href="https://app.notion.com/p/${id}" target="_top"`:'';
const alive=f=>{const g=()=>f();g();addEventListener('nh',g);let d=today();setInterval(()=>{if(today()!==d){d=today();g()}},6e4)};
/* redraw without losing what I am typing */
const hold=(el,html)=>{const sc=el.scrollTop,v=[...el.querySelectorAll('input[id],textarea[id]')].map(i=>[i.id,i.value]),f=document.activeElement,id=f&&el.contains(f)?f.id:'',s=id&&f.selectionStart;el.innerHTML=html;v.forEach(([i,x])=>{const e=document.getElementById(i);if(e&&(i===id||e.dataset.keep))e.value=x});if(id&&document.getElementById(id)){const e=document.getElementById(id);e.focus({preventScroll:true});try{e.setSelectionRange(s,s)}catch(x){}}el.scrollTop=sc};
const all=p=>S.keys(p).map(k=>({...S.get(k),id:k.slice(p.length)})),keepIt=(p,o)=>{const{id,...v}=o;S.set(p+(id||uid()),v)},drop=(p,id)=>S.set(p+id,null);
/* a small month. mark(d) gives the colour of a day, or nothing */
const Cal=(M,mark,sel)=>{const[y,m]=M.split('-').map(Number),a=wk(M+'-01'),n=new Date(y,m,0).getDate(),off=gap(a,M+'-01');return `<div class="cal"><div class="hd"><b>${MN[m-1]}${y!==new Date().getFullYear()?' '+y:''}</b><span><button data-mo="-1" aria-label="The month before">‹</button><button data-mo="1" aria-label="The month after">›</button></span></div><div class="gr m">${DL.map(x=>`<span>${x}</span>`).join('')}</div><div class="gr">${'<i></i>'.repeat(off)}${Array.from({length:n},(_,i)=>{const d=M+'-'+pad(i+1),c=mark(d);return `<button data-d="${d}" class="${d===today()?'now ':''}${d===sel?'sel':''}" style="${c?`background:${c};color:#22282e`:''}" aria-label="${longD(d)}${c?', something here':''}">${i+1}</button>`}).join('')}</div></div>`};
const shift=(M,n)=>{let[y,m]=M.split('-').map(Number);m+=n;while(m<1){m+=12;y--}while(m>12){m-=12;y++}return y+'-'+pad(m)};
const euro=n=>{const r=Math.round(n*100)/100;return (r<0?'− ':'')+Math.abs(r).toLocaleString('en-GB',{minimumFractionDigits:r%1?2:0,maximumFractionDigits:2}).replace(/,/g,' ')+' €'},num=s=>{const v=parseFloat(String(s).replace(/\s/g,'').replace(',','.'));return isFinite(v)&&v>=0?Math.round(v*100)/100:null};
/* what I typed is kept a moment after the press, so the press is not lost */
const soon=f=>setTimeout(f,220);
