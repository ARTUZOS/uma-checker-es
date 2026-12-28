const DESC=[0,10,20,30,35,40];
const HERED=i=>i[0]==='9';
const listable=(i,s)=>s[3]>0&&(s[2]===1||s[2]===2)&&!s[0].endsWith('×');
const cadenas=new WeakMap();
function cadena(S,i){let cache=cadenas.get(S);if(!cache)cadenas.set(S,cache=new Map());if(!cache.has(i)){const s=S[i];cache.set(i,[i,...Object.keys(S).filter(j=>{const t=S[j];return j!==i&&t[4]===s[4]&&t[5]>s[5]&&t[3]>0&&!/[×◎]$/.test(t[0])})])}return cache.get(i).slice()}
// SP de un conjunto: cada habilidad de la cadena se cobra una sola vez, con su mejor pista
function sp(S,sel,listo){const p={};for(const[i,h]of sel)for(const j of cadena(S,i))p[j]=Math.max(p[j]??0,h);
 return Object.entries(p).reduce((a,[j,h])=>a+Math.floor(S[j][3]*(100-DESC[h]-(listo?10:0))/100),0)}
function compatible(s,c){return s[6].some(a=>(a[0]+'&'+a[1]).split('@').some(r=>
 [['track_id',c.pista],['season',c.estacion],['weather',c.clima],['ground_condition',c.estado],['is_basis_distance',c.base],['running_style',c.estilo],['distance_type',c.dist],['ground_type',c.sup],['rotation',c.giro]].every(([k,v])=>{
  const x=[...r.matchAll(new RegExp('(?<![a-z_])'+k+'==(\\d+)','g'))].map(q=>+q[1]);return !v||!x.length||x.includes(k==='is_basis_distance'?v%2:v)})))}
const EF={1:'Speed',2:'Stamina',3:'Power',4:'Guts',5:'Wit',8:'Campo visual',9:'Recuperación',10:'Reacción en salida',13:'Tiempo de descontrol',21:'Velocidad actual',22:'Velocidad actual (con caída)',27:'Velocidad objetivo',28:'Velocidad lateral',31:'Aceleración',35:'Cambio de carril'};
function efecto(a){return a[3].map(([t,m])=>{const v=m/10000,g=v>0?'+':'';return (EF[t]||'Efecto '+t)+' '+(t<=5?g+v:t===9?g+v*100+'%':g+v+(t===27||t===21||t===22?' m/s':t===31?' m/s²':''))}).join(', ')+(a[2]>0?' · '+a[2]/10000+' s':'')}
// Selección voraz por cuerpos ganados (L) por SP; no considera sinergias
function elegir(S,base,cand,tope,listo){const sel=[...base],out=[];let r=cand.filter(x=>x[1]>0);
 for(;;){let best,val=0;for(const x of r){const c=sp(S,[...sel,[x[0],x[2]]],listo),q=x[1]/Math.max(1,c-sp(S,sel,listo));if(c<=tope&&q>val){val=q;best=x}}
  if(!best)return out;out.push(best[0]);sel.push([best[0],best[2]]);r=r.filter(x=>S[x[0]][4]!==S[best[0]][4])}}
if(typeof module!=='undefined')module.exports={elegir,cadena,sp,compatible,efecto,listable,HERED,DESC};
