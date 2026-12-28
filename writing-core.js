/* What the four pieces of Writing & Research share. What I write stays in my browser; nothing about me is in this file. */
const KD=[{n:'Journal',c:'#c9bbe2',r:['idea','writing','sent','published'],d:['the paper','their answer','the last version']},{n:'Conference',c:'#b7c6e2',r:['idea','abstract','accepted','presented'],d:['the abstract','their answer','the paper','the day itself']},{n:'Book chapter',c:'#e3c2cb',r:['idea','writing','sent','published'],d:['the abstract','the chapter','their answer','the last version']},{n:'Just for me',c:'#e9e1d4',r:['idea','writing','read aloud','finished'],d:['finish it']}];
const kd=t=>KD[t&&t.k!==undefined?t.k:0]||KD[0],uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const T=id=>{const v=S.get('wt/'+id);return v?{...v,id}:null},all=()=>S.keys('wt/').map(k=>T(k.slice(3))).filter(Boolean),here=()=>all().filter(t=>!t.z);
const saveT=t=>{const{id,...v}=t;S.set('wt/'+id,v)};
const newT=(t,o={})=>{const id=uid();const used=here().map(x=>x.im);let im=0;while(used.includes(im)&&im<11)im++;S.set('wt/'+id,{t,k:0,s:0,im,w:0,g:0,st:'',l:'',ds:[],p:[],n:[],a:Date.now(),...o});if(!T(S.get('wnow')))S.set('wnow',id);return id};
const NP=12,pic=t=>`writing-p${(((t&&t.im)||0)%NP+NP)%NP+1}.webp`;
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],longD=d=>DN[dow(d)]+' '+(+d.slice(8))+' '+MN[+d.slice(5,7)-1],dayM=d=>+d.slice(8)+' '+MN[+d.slice(5,7)-1];
const inD=d=>{const n=gap(today(),d);return n===0?'today':n===1?'tomorrow':n+' days'};
/* every date: the ones inside my texts, and the loose ones */
const dates=()=>[...here().flatMap(t=>(t.ds||[]).map((x,i)=>({d:x.d,n:x.n,t,i,c:kd(t).c}))),...S.keys('wd/').map(k=>({...S.get(k),k,c:'#cfd3dc'}))].sort((a,b)=>a.d.localeCompare(b.d));
const next=t=>(t.ds||[]).filter(x=>x.d>=today()).sort((a,b)=>a.d.localeCompare(b.d))[0];
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s,noThe=s=>cap(s.replace(/^the /,'')),num=n=>(+n||0).toLocaleString('en-GB');
const safe=u=>/^https?:\/\//i.test(u||'')?u:/^[\w-]+(\.[\w-]+)+/.test(u||'')?'https://'+u:'';
const alive=f=>{f();addEventListener('nh',f);let d=today();setInterval(()=>{if(today()!==d){d=today();f()}},6e4)};
const copy=async s=>{try{await navigator.clipboard.writeText(s);return true}catch(e){const a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}};
