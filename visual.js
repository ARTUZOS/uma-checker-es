/* Identidad visual y recursos oficiales enlazados por ID. No altera cálculos ni datos. */
const iniciales=nombre=>String(nombre||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const CDN='https://media.gametora.com/umamusume';
const rutas={
 umas:id=>[`${CDN}/characters/portrait/trainee/256/${id}.png`, `https://gametora.com/images/umamusume/characters/chara_stand_${String(id).slice(0,4)}_${id}.png`],
 skills:id=>[`${CDN}/skills/icon/${id}.png`,`${CDN}/skills/icon/${id}.webp`],
 cartas:id=>[`${CDN}/supports/full/small/${id}.png`,`${CDN}/supports/full/${id}.png`]
};
const imagen=(tipo,id,nombre,clase='')=>{
 const box=el('span');box.className=`recurso recurso-${tipo} ${clase}`.trim();box.title=nombre||'';
 const img=el('img');img.alt=nombre||'';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
 const local=IMAGENES[tipo]?.[String(id)];
 const urls=[...(local?[`recursos/${tipo}/${local}`]:[]),...(rutas[tipo]?.(String(id))||[])];let intento=0;
 const fallback=()=>{img.remove();box.classList.add('sin-imagen');box.textContent=iniciales(nombre)};
 img.onerror=()=>{intento++;if(intento<urls.length)img.src=urls[intento];else fallback()};
 if(urls.length)img.src=urls[0];else fallback();box.append(img);return box
};
const CAT={acel:['Aceleración','#f08a48','↗'],vel:['Velocidad','#52a7e8','➤'],rec:['Recuperación','#61b879','＋'],pas:['Pasiva','#b58ad8','◇'],otro:['Especial','#9aa5b1','✦']};
const categoria=s=>{const t=s[6].flatMap(a=>a[3].map(e=>e[0]));return t.includes(31)?'acel':t.includes(9)?'rec':t.some(x=>[21,22,27].includes(x))?'vel':t.some(x=>x<=5)?'pas':'otro'};
function chip(texto,color){const c=el('span',texto);c.className='chip';if(color)c.style.setProperty('--chip-color',color);return c}
function preparaEstructura(){
 const header=document.querySelector('header');header.innerHTML='<div class="marca"><span class="marca-sello">UMA</span><div><strong>UMA CHECKER <i>ES</i></strong><small>UMAMUSUME · PLANIFICADOR</small></div></div><div class="header-meta"><span class="estado-online"><b></b> Guardado local</span><span class="version">FAN TOOL</span></div>';
 const nav=$('pest');nav.classList.add('tabs');
 const details=[...document.querySelectorAll('body > details')];
 const how=details.find(d=>d.querySelector('summary')?.textContent.includes('Cómo se usa'));
 const tot=$('tot'),lista=$('lista'),toolbar=$('q').parentElement;
 const main=document.createElement('main');main.className='workspace';
 const side=document.createElement('aside');side.className='sidebar';side.setAttribute('aria-label','Configuración del entrenamiento');
 const content=document.createElement('section');content.className='content';
 details.filter(d=>d!==how).forEach((d,i)=>{d.classList.add('panel');if(i===0){d.classList.add('panel-config');d.id='panel-config'}if(d.querySelector('summary')?.textContent.includes('Support Cards'))d.id='panel-cartas';if(d.querySelector('summary')?.textContent.includes('Selección automática'))d.id='panel-auto';side.append(d)});
 const intro=document.createElement('div');intro.className='page-intro';intro.innerHTML='<div><span class="eyebrow">PLANIFICADOR DE ENTRENAMIENTO</span><h2>Configuración y habilidades</h2><p>Seleccioná tu Umamusume, definí la carrera y organizá las habilidades que querés obtener.</p></div><div class="intro-mark">UMA</div>';
 toolbar.id='skill-toolbar';content.append(intro,tot,toolbar,lista);
 main.append(side,content);nav.after(main);
 if(how){how.classList.add('panel','help-panel');how.id='panel-help';content.append(how)}
 const links=document.createElement('nav');links.className='header-links';links.setAttribute('aria-label','Secciones');
 [['Configuración','panel-config'],['Compartir habilidades','skill-toolbar'],['Formación','panel-cartas'],['Cómo usar','panel-help']].forEach(([label,target])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>{const el=document.getElementById(target);if(!el)return;if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'});};links.append(b)});
 header.insertBefore(links,header.querySelector('.header-meta'));
}
function decora(){
 for(const a of $('lista').children){if(a.querySelector('.skill-head'))continue;const s=S[a.dataset.id];if(!s)continue;const k=CAT[categoria(s)],h=a.querySelector('h3');
  const head=el('div');head.className='skill-head';const art=imagen('skills',s[1],s[0]);const title=el('div');title.className='skill-title';
  title.append(h,chip(s[2]===2?'Dorada':s[2]===5?'Única':'Normal',s[2]===2?'#e7b84d':'#a6b1bf'),chip(k[0],k[1]));head.append(art,title);a.prepend(head);
  const cost=a.querySelector('small');if(cost)cost.classList.add('skill-cost');
 }
 for(const d of $('cartas').children){if(d.querySelector('.support-visual'))continue;const id=d.querySelector('input')?.value.match(/#(\d+)$/)?.[1],k=DATOS.k.find(x=>x[0]===id);if(!k)continue;
  const visual=el('div');visual.className='support-visual';const art=imagen('cartas',id,k[1]);const info=el('div');info.className='support-info';const rarity=k[1].match(/\((SSR|SR|R)\)/)?.[1]||'R';
  info.append(el('strong',k[1].replace(/ \((SSR|SR|R)\)/,'')),chip(rarity,rarity==='SSR'?'#d8b34e':rarity==='SR'?'#b38bd9':'#a7b1bd'),chip(k[2]));
  const det=el('details');det.className='support-effects';det.append(el('summary','Ver efectos'),...k[4].map(x=>el('small',x)));info.append(det);visual.append(art,info);d.prepend(visual);
 }
 const u=uma();const selector=$('elegir');if(selector){selector.replaceChildren(...(u?[imagen('umas',u[0],u[1]+' '+u[2]),el('span',u[1]),el('small',u[2]),el('b','⌄')]:[el('span','Elegir Umamusume'),el('b','⌄')]));selector.classList.add('character-select')}
}
const dlg=el('dialog'),busca=el('input'),rej=el('div');rej.className='uma-grid';busca.type='search';busca.placeholder='Buscar personaje por nombre o versión';
function rellena(){const q=busca.value.toLowerCase();rej.replaceChildren(...DATOS.u.filter(u=>(u[1]+u[2]).toLowerCase().includes(q)).map(u=>{const b=el('button');b.className='uma-option';b.onclick=()=>{$('uma').value=u[0];$('uma').dispatchEvent(new Event('change'));dlg.close()};b.append(imagen('umas',u[0],u[1]+' '+u[2]),el('span',u[1]),el('small',u[2]));return b}))}
busca.oninput=rellena;const dlgHead=el('div');dlgHead.className='dialog-head';dlgHead.append(el('div','Seleccionar Umamusume'),el('button','Cerrar',()=>dlg.close()));dlg.append(dlgHead,busca,rej);document.body.append(dlg);
const elegirBtn=el('button');elegirBtn.id='elegir';elegirBtn.onclick=()=>{rellena();dlg.showModal()};elegirBtn.className='character-select';$('uma').before(elegirBtn);
function aviso(t){$('aviso')?.remove();const a=el('div',t);a.id='aviso';a.role='status';document.body.append(a);setTimeout(()=>a.remove(),2200)}
for(const id of['cf','ct','comp'])$(id).addEventListener('click',()=>setTimeout(()=>{if($('tot').textContent.includes('Copiado'))aviso('Copiado al portapapeles')},200));
$('exp').addEventListener('click',()=>aviso('Archivo JSON generado'));
for(const id of['imp','cod'])$(id).addEventListener('change',()=>{const n=E.p.length;setTimeout(()=>aviso(E.p.length>n?'Plan importado':'No se pudo importar'),300)});
preparaEstructura();
const mo=new MutationObserver(()=>requestAnimationFrame(decora));for(const id of['lista','cartas'])mo.observe($(id),{childList:true});decora();
