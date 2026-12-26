const S=DATOS.s,$=i=>document.getElementById(i),K='umaes1';
const nuevo=n=>({n,uma:'',estilo:0,dist:0,sup:0,giro:0,listo:false,pista:0,curso:'',estacion:0,clima:0,estado:0,base:0,bm:{},sk:{},cartas:[]});
// Valida datos guardados o importados
function limpio(p){const b=nuevo(String(p?.n||'Plan').slice(0,40));for(const k of['estilo','dist','sup','giro','pista','estacion','clima','estado','base'])b[k]=+p?.[k]||0;b.uma=DATOS.u.some(u=>u[0]===p?.uma)?p.uma:'';b.listo=!!p?.listo;b.curso=DATOS.c.some(c=>c[0]===p?.curso)?p.curso:'';for(const[i,v]of Object.entries(p?.bm||{}))if(S[i]&&isFinite(v))b.bm[i]=+v;
 for(const[i,v]of Object.entries(p?.sk||{}))if(S[i])b.sk[i]={e:['factor','evento','no'].includes(v.e)?v.e:'no',h:Math.min(5,Math.max(0,v.h|0)),t:'SABC'.includes(v.t)?v.t:''};
 b.cartas=(p?.cartas||[]).slice(0,6).map(c=>({n:String(c.n||''),sk:(c.sk||[]).filter(i=>S[i])}));return b}
let E={a:0,p:[nuevo('Plan 1')]};
try{const g=JSON.parse(localStorage.getItem(K));if(g){E={a:0,p:g.p.map(limpio)};E.a=g.a<E.p.length?g.a:0}}catch{}
const P=()=>E.p[E.a];
const ids=Object.keys(S).filter(i=>listable(i,S[i])).sort((a,b)=>S[b][2]-S[a][2]||S[a][4]-S[b][4]||S[a][5]-S[b][5]);
const el=(t,txt,fn)=>{const e=document.createElement(t);if(txt!=null)e.textContent=txt;if(fn)e[t==='button'?'onclick':'onchange']=fn;return e};
function sel(e,ops,v){e.replaceChildren(...ops.map(([a,b])=>new Option(b,a)));e.value=v;return e}
const uma=()=>DATOS.u.find(u=>u[0]===P().uma);
const origen=i=>[...(uma()?.[5].includes(i)?['Despertar']:[]),...P().cartas.filter(c=>c.sk.includes(i)).map(c=>c.n||'Carta')];
const est=i=>P().sk[i]?.e||(origen(i).length?'evento':'no');
const dat=i=>P().sk[i]||={e:est(i),h:0,t:''};
const activas=e=>ids.filter(i=>est(i)===e&&compatible(S[i],P()));
const suma=l=>sp(S,l.map(i=>[i,P().sk[i]?.h||0]),P().listo);
function pinta(){const p=P();
 $('pest').replaceChildren(...E.p.map((x,i)=>{const b=el('button',x.n,()=>{E.a=i;pinta()});if(i===E.a)b.className='on';return b}),
  el('button','+ Plan',()=>{E.p.push(nuevo('Plan '+(E.p.length+1)));E.a=E.p.length-1;pinta()}),
  el('button','Duplicar',()=>{E.p.push(limpio({...structuredClone(p),n:p.n+' (copia)'}));E.a=E.p.length-1;pinta()}),
  el('button',borrar?'¿Seguro? Borrar':'Borrar plan',()=>{if(!borrar){borrar=true}else{borrar=false;E.p.splice(E.a,1);if(!E.p.length)E.p=[nuevo('Plan 1')];E.a=0}pinta()}));
 sel($('uma'),[['','Sin personaje'],...DATOS.u.map(u=>[u[0],u[1]+' '+u[2]])],p.uma);
 const O={estilo:['Estilo','Front Runner','Pace Chaser','Late Surger','End Closer'],dist:['Distancia','Sprint','Mile','Medium','Long'],sup:['Superficie','Turf','Dirt'],giro:['Giro','Derecha','Izquierda'],estacion:['Season','Spring','Summer','Fall','Winter'],clima:['Weather','Sunny','Cloudy','Rainy','Snowy'],estado:['Condición','Firm','Good','Soft','Heavy']};
 for(const k in O)sel($(k),O[k].map((t,i)=>[i,t]),p[k]);
 sel($('curso'),[['','Sin hipódromo'],...DATOS.c.map(c=>[c[0],c[1]+' '+(c[4]===2?'Dirt':'Turf')+' '+c[2]+'m'+(c[5]===1?' →':c[5]===2?' ←':'')+' #'+c[0]])],p.curso);
 $('listo').checked=p.listo;
 $('cartas').replaceChildren(...[0,1,2,3,4,5].map(n=>{const c=p.cartas[n]||{n:'',sk:[]},d=el('div');d.className='f';const set=()=>{p.cartas[n]=c;for(let j=0;j<n;j++)p.cartas[j]||={n:'',sk:[]};pinta()};
  const nom=el('input',null,ev=>{c.n=ev.target.value;set()});nom.value=c.n;nom.placeholder='Carta '+(n+1);
  const db=sel(el('select',null,ev=>{const k=DATOS.k.find(x=>x[0]===ev.target.value);if(k){c.n=k[1]+' #'+k[0];c.sk=[...k[3]];set()}}),[['','Elegir Support Card'],...DATOS.k.map(k=>[k[0],k[1]+' · '+k[2]+' #'+k[0]])],'');
  const add=sel(el('select',null,ev=>{c.sk.push(ev.target.value);set()}),[['','+ habilidad'],...ids.filter(i=>!c.sk.includes(i)).map(i=>[i,S[i][0]])],'');
  d.append(db,nom,add,...c.sk.map(i=>el('button',S[i][0]+' ✕',()=>{c.sk=c.sk.filter(x=>x!==i);set()})));return d}));
 lista();guarda()}
let borrar=false;
function lista(){const q=$('q').value.toLowerCase(),v=$('ver').value;
 let l=ids.filter(i=>S[i][0].toLowerCase().includes(q));
 const F={'':()=>1,factor:i=>est(i)==='factor',evento:i=>est(i)==='evento',oro:i=>S[i][2]===2,hered:i=>HERED(i),compat:i=>compatible(S[i],P()),tier:i=>P().sk[i]?.t};
 l=l.filter(F[v]);if(v==='tier')l.sort((a,b)=>'SABC'.indexOf(P().sk[a].t)-'SABC'.indexOf(P().sk[b].t));
 $('lista').replaceChildren(...l.map(i=>{const s=S[i],e=est(i),ok=compatible(s,P()),c=el('article');c.className=e+(s[2]===2?' oro':'');c.dataset.id=i;
  const b=el('button',{factor:'Factor',evento:'Evento',no:'No obtener'}[e],()=>{const n={factor:'evento',evento:'no',no:'factor'}[e];
   if(n!=='no'&&e==='no'&&HERED(i)&&ids.filter(j=>HERED(j)&&est(j)!=='no').length>=6)return $('tot').append(' — Máximo 6 heredadas');dat(i).e=n;pinta()});
  const h=sel(el('select',null,ev=>{dat(i).h=+ev.target.value;pinta()}),DESC.map((d,n)=>[n,'Pista '+n+' (−'+d+'%)']),P().sk[i]?.h||0);
  const t=sel(el('select',null,ev=>{dat(i).t=ev.target.value;pinta()}),['','S','A','B','C'].map(x=>[x,x?'Tier '+x:'Sin Tier']),P().sk[i]?.t||'');
  const f=el('div');f.className='f';f.append(b,h,t);
  const det=el('details');det.append(el('summary','Condiciones'),...s[6].map(a=>el('small',(a[1]?a[1]+' → ':'')+a[0])));
  c.append(el('h3',s[0]),...s[6].map(a=>el('small',efecto(a))),el('small','SP: '+suma([i])+(origen(i).length?' · '+origen(i).join(', '):'')+(ok?'':' · Incompatible')+(p_(i))),f,det);return c}));
 const fa=activas('factor'),ev=activas('evento'),t=suma([...fa,...ev]),se=suma(ev);
 $('tot').textContent=`SP necesarios: ${t} · Evento: ${se} · Factor: ${t-se} · Habilidades: ${fa.length+ev.length} · Mostradas: ${l.length}`}
function guarda(){try{localStorage.setItem(K,JSON.stringify(E))}catch{}}
async function copia(t){try{await navigator.clipboard.writeText(t);$('tot').append(' — Copiado')}catch{$('cod').value=t;$('cod').select()}}
const texto=l=>l.map(i=>(P().sk[i]?.t?'['+P().sk[i].t+'] ':'')+S[i][0]).join('\n');
$('uma').onchange=e=>{const p=P();p.uma=e.target.value;const u=uma();if(u){p.estilo=u[4]}pinta()};
for(const k of['estilo','dist','sup','giro','estacion','clima','estado'])$(k).onchange=e=>{P()[k]=+e.target.value;pinta()};
$('listo').onchange=e=>{P().listo=e.target.checked;pinta()};
sel($('ver'),[['','Todas'],['factor','Factores'],['evento','Evento'],['oro','Doradas'],['hered','Heredadas'],['compat','Compatibles'],['tier','Por Tier']],'');
const p_=i=>(P().bm[i]!=null?' · '+P().bm[i]+' L':'')+(DATOS.ev.some(e=>e[2].includes(S[i][0]+' hint'))?' · Disponible en eventos':'');
$('curso').onchange=e=>{const p=P(),c=DATOS.c.find(x=>x[0]===e.target.value);p.curso=c?c[0]:'';p.dist=c?c[3]:0;p.sup=c?c[4]:0;p.giro=c&&c[5]<3?c[5]:0;p.pista=c?c[6]:0;p.base=c?(c[2]%400?2:1):0;pinta()};
$('auto').onclick=()=>{const p=P(),m={};for(const i of ids)m[S[i][0].toLowerCase()]=i;let mal=0;p.bm={};
 for(const l of $('bm').value.split('\n')){const q=l.match(/^(.*)[,;\t]\s*(-?\d+(?:\.\d+)?)\s*$/),i=q&&m[q[1].trim().toLowerCase()];if(i)p.bm[i]=+q[2];else if(l.trim())mal++}
 const base=activas('evento').map(i=>[i,p.sk[i]?.h||0]),ya=new Set(base.map(x=>S[x[0]][4]));
 const cand=Object.entries(p.bm).filter(([i])=>compatible(S[i],p)&&!ya.has(S[i][4])).map(([i,v])=>[i,v,p.sk[i]?.h||0]);
 const r=elegir(S,base,cand,+$('tope').value||0,p.listo);for(const i in p.bm)if(est(i)==='factor')dat(i).e='no';for(const i of r)dat(i).e='factor';pinta();$('tot').append(` — Elegidas: ${r.length}, líneas no reconocidas: ${mal}`)};
$('qe').oninput=e=>{const q=e.target.value.toLowerCase();$('eventos').replaceChildren(...(q.length<3?[]:DATOS.ev.filter(x=>(x[0]+x[2]).toLowerCase().includes(q)).slice(0,30).map(x=>{const d=el('p',x[0]+(x[1]?' ['+x[1]+']':'')+': '+x[2]);d.style.whiteSpace='pre-line';return d})))};
$('q').oninput=$('ver').onchange=lista;
$('cf').onclick=()=>copia(texto(activas('factor')));
$('ct').onclick=()=>copia(texto([...activas('factor'),...activas('evento')]));
$('comp').onclick=()=>copia(btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(P())))));
function mete(l){E.p.push(...l.map(limpio));E.a=E.p.length-1;pinta()}
$('cod').onchange=e=>{try{mete([JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(e.target.value.trim()),c=>c.charCodeAt(0))))]);e.target.value=''}catch{e.target.value='Código no válido'}};
$('exp').onclick=()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(E)],{type:'application/json'}));a.download='uma-checker-es.json';a.click()};
$('imp').onchange=async e=>{try{mete(JSON.parse(await e.target.files[0].text()).p)}catch{$('tot').textContent='Archivo no válido'}e.target.value=''};
pinta();
