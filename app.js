const TICK='<span class="tick"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.5 3.5L12 3.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></span>';
const AVANCE={};
{
const $=s=>document.querySelector(s),V=$('#vista'),CLAVE='foto-avance';
const ORDEN=SEMANAS.flatMap(s=>s.l||[]),semDe=id=>SEMANAS.find(s=>s.l?.includes(id));
const G=new Map(GLOSARIO.map(g=>[g[0],g])),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const def=g=>`<div><dt>${g[0]}</dt><dd>${g[1]}${g[2]?`<em>${g[2]}</em>`:''}</dd></div>`;

// Avance: {id:{ok:bool,t:ms}}. Queda en este navegador y, cuando se puede, en la cuenta para verlo en otros dispositivos.
let av={},col=null,mem={q:'',i:0};
try{av=JSON.parse(localStorage.getItem(CLAVE))||{}}catch{}
const ok=id=>!!av[id]?.ok;
const local=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(av))}catch{}};
const subir=id=>col?.doc(id).set(av[id]).catch(()=>aviso('No se pudo guardar en tu cuenta. Tu avance queda en este dispositivo.'));
const marcar=(id,v)=>{av[id]={ok:v,t:Date.now()};local();subir(id)};
Object.assign(AVANCE,{ok,marcar});
const aviso=t=>{const e=$('#guardado');if(e)e.textContent=t};
(async()=>{try{const u=await window.claude?.use('user'),db=await window.claude?.use('db'),id=await u?.id();if(!db||!id)return;
 col=db.collection('data/users/'+id);let primera=true;
 col.onSnapshot(s=>{let cambio=false;const hay=new Set();s.docs.forEach(d=>{const x=d.data();hay.add(d.id);if(x&&typeof x.t==='number'&&x.t>(av[d.id]?.t||0)){av[d.id]={ok:!!x.ok,t:x.t};cambio=true}});
  if(primera&&!s.metadata?.fromCache){primera=false;Object.keys(av).forEach(k=>{const d=s.docs.find(d=>d.id===k);if(!d||(d.data()?.t||0)<av[k].t)subir(k)})}
  if(cambio){local();if(!LECCIONES[ruta()]&&!['repaso','simulador','menu','creditos','campo','luz','ojo','salida','progreso','hoy'].includes(ruta()))ver(false)}},()=>{col=null});
}catch{}})();

const ruta=()=>location.hash.slice(1)||'curso';
const FLE='<svg class="fle" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const aro=(n,t,x)=>`<span class="aro"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"/><circle cx="22" cy="22" r="20" pathLength="100" stroke-dasharray="${n/t*100} 100"${n?'':' stroke="none"'}/></svg>${n===t?'<svg class="listo" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.5 3.5L12 3.5"/></svg>':x}</span>`;
// El lente de la portada: se abre según el avance y se cierra un instante al disparar.
let vista=0,cuadroId=0;
function mover(pasos){const g=V.querySelector('.len .iris');if(!g)return;cancelAnimationFrame(cuadroId);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){vista=pasos.at(-1)[0];g.innerHTML=irisSVG(vista);return}
 let k=0,de=vista,t0=performance.now();const f=t=>{const [a,ms]=pasos[k],u=Math.max(0,Math.min(1,(t-t0)/ms)),e=1-(1-u)**3;vista=de+(a-de)*e;g.innerHTML=irisSVG(vista);if(u===1){if(++k===pasos.length)return;de=a;t0=t}cuadroId=requestAnimationFrame(f)};cuadroId=requestAnimationFrame(f)}
const abierto=()=>ORDEN.filter(ok).length/ORDEN.length;
const circulo=(id,t)=>`<button class="mar" data-l="${id}" aria-pressed="${ok(id)}" aria-label="${t}: hecha">${TICK}</button>`;
const deSemana=n=>[...SEMANAS[n-1].l,'mision-'+n,'top3-'+n];
// Marca las semanas completas; devuelve cuántas marcas nuevas hizo.
const semanasHechas=l=>{const x=l.flatMap(deSemana).filter(i=>!ok(i));x.forEach(i=>marcar(i,true));return x.length};
// Un solo lector para los dos códigos: el del avance (foto:…) y la línea de puntajes (Semana 1: 5/5/4/4…).
const VALE=x=>LECCIONES[x]||/^(mision|top3)-[1-8]$|^final-([1-9]|10)$|^menu-([1-9]|1[0-2])$/.test(x);
function leerCodigo(t){const m=/foto:\s*([\w,\s-]*)/i.exec(t),l=m?m[1].split(',').map(x=>x.trim()).filter(VALE):[],p=PUNTAJES.traer((/\|\s*p:(.*)/is.exec(t)||[])[1]||''),sem=m?[]:PUNTAJES.pegar(t);l.filter(x=>!ok(x)).forEach(x=>marcar(x,true));return{l,p,sem,nada:!l.length&&!p&&!sem.length}}
Object.assign(AVANCE,{leerCodigo,semanasHechas,completa:n=>deSemana(n).every(ok)});
function curso(){const n=ORDEN.filter(ok).length,sig=ORDEN.find(i=>!ok(i)),hoy=SEMANAS.find(s=>s.l.some(i=>!ok(i))||!ok('top3-'+s.id));
 return `<header class="band hero"><div><div class="txt"><h1>Photophy</h1><p>Fotografía desde cero. Primero entendés la cámara. Después, retratos y viajes.</p><a class="btn" href="#${sig||'repaso'}">${sig?(n?'Seguir':'Empezar el curso'):'Repasar definiciones'}</a>${sig?`<p class="prox">${n?'Sigue':'Primera lección'}: ${LECCIONES[sig].t}</p>`:''}<div class="avance"><button class="lente" id="lente" aria-label="Disparar: cerrar y abrir el diafragma del lente">${lenteSVG(vista)}</button><div><div class="bar" aria-hidden="true"><i style="width:${n/ORDEN.length*100}%"></i></div><small>${n} de ${ORDEN.length} lecciones hechas</small></div></div></div><div id="clima">${HOY.tarjeta()}</div></div></header>
<section class="band"><h2>Programa</h2><p class="baj">Ocho semanas, a tu ritmo. Cada lección lleva unos 10 minutos, y cada semana cierra con una práctica y la corrección de tus tres mejores fotos.</p><div class="atajos"><a href="#luz"><b>Simulador de luz</b><span>Cómo cambia la cara</span></a><a href="#ojo"><b>Encontrá el error</b><span>Tres fotos por día</span></a><a href="#salida"><b>Modo salida</b><span>Qué poner en la cámara, ya</span></a><a href="#progreso"><b>Mi progreso</b><span>Tus puntajes por semana</span></a></div><div class="weeks">${SEMANAS.map(s=>{const h=s.l.filter(ok).length+ok('top3-'+s.id),t=s.l.length+1;return `<details${s===hoy?' open':''}><summary>${aro(h,t,s.id)}<span class="tit"><h3><span class="oculto">Semana ${s.id}: </span>${s.t}</h3><small>${h===t?'Completa':h?`${h} de ${t} hechas`:`${s.l.length} lecciones y práctica`}</small></span>${FLE}</summary><div class="dentro"><p>${s.d}${s.dom?' '+s.dom:''}</p><ul class="les">${s.l.map(i=>`<li class="${ok(i)?'done':''}">${circulo(i,LECCIONES[i].t)}<a href="#${i}"><span>${LECCIONES[i].t}</span>${FLE}</a></li>`).join('')}<li class="pra ${ok('top3-'+s.id)?'done':''}">${circulo('top3-'+s.id,'Práctica y tu top 3')}<a href="#practica-${s.id}"><span>Práctica y tu top 3</span>${FLE}</a></li></ul><button class="btn sec toda" data-sem="${s.id}">${h===t?'Desmarcar la semana':'Ya hice toda la semana'}</button></div></details>`}).join('')}</div><p class="save" id="guardado">Tu avance se guarda solo, sin usuario. ¿Reinstalaste la app? Tocá los círculos de lo que ya hiciste, o marcá la semana entera.</p><details class="pasar"><summary>Pasar mi avance a otra instalación ${FLE}</summary><div><p>Sirve para cambiar el ícono o el teléfono sin empezar de nuevo. Si ya borraste la app anterior, marcá arriba lo que hiciste.</p><ol class="ej"><li>En la app que ya usás, copiá tu código y guardalo en Notas.<div class="row"><button class="btn sec" id="sacar">Copiar mi código</button></div><p class="msj" id="codigo" hidden></p></li><li>En la app nueva, abrí esta misma parte y pegalo acá.<div class="row pega"><input id="entra" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="foto:…" aria-label="Código de avance"><button class="btn" id="traer">Traer mi avance</button></div></li></ol><p id="pasado" aria-live="polite"></p></div></details></section>`}
const cual=r=>`<div class="chips tira sub">${[['simulador','Cámara'],['luz','Luz'],['campo','Profundidad'],['ojo','Errores']].map(([h,n])=>`<a href="#${h}"${r===h?' aria-current="page"':''}>${n}</a>`).join('')}</div>`;
const pantalla=(r,cl,pie='')=>`<header class="band head corto"><h1 class="oculto">Simulador</h1>${cual(r)}</header><section class="band sim ${cl}" aria-label="Simulador"><div class="simbox" id="sim"></div><p class="fotos-de"><a href="#creditos">Créditos de las fotos</a></p></section>${pie}`;
const camaraVista=()=>pantalla('simulador','');
const simulador=()=>`<header class="band head corto"><h1 class="oculto">Simulador de profundidad</h1>${cual('campo')}<p>Mové los controles y mirá qué parte de la escena queda nítida, y cómo sale la foto.</p></header><section class="band sim" aria-label="Simulador"><div class="simbox" id="sim"></div></section><section class="band"><div class="pts"><div><h3>La franja roja</h3><p>Es la profundidad de campo. Lo que queda adentro sale nítido.</p></div><div><h3>Tres formas de achicarla</h3><p>Acercate, usá más milímetros o abrí la apertura (número F más chico).</p></div><div><h3>Y el fondo</h3><p>Cuanto más lejos esté de la persona, más borroso se ve, aunque la franja no cambie.</p></div></div><div class="row" style="margin-top:28px"><a class="btn sec" href="#profundidad">Ir a la lección</a></div><p class="fotos-de"><a href="#creditos">Créditos de las fotos</a></p></section>`;
const volver=(s,t,i)=>`<p class="where"><a href="#curso">${FLE}Semana ${s.id}</a><span>${t}</span></p><div class="seg" aria-hidden="true">${[...s.l,'top3-'+s.id].map((x,j)=>`<i class="${ok(x)?'h':''}${j===i?' a':''}"></i>`).join('')}</div>`;
function leccion(id){const L=LECCIONES[id],s=semDe(id),k=ORDEN.indexOf(id),ult=s.l.at(-1)===id,n=ult?null:ORDEN[k+1];
 return `<header class="band head">${volver(s,`Lección ${s.l.indexOf(id)+1} de ${s.l.length}`,s.l.indexOf(id))}<h1>${L.t}</h1><p>${L.i}</p></header>
<section class="band sim" aria-label="Simulador"><div class="simbox" id="sim"></div></section>
<section class="band"><div class="pts">${L.p.map(p=>`<div><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div></section>
<section class="band practica"><h2>Ahora en tu cámara</h2><ol>${L.s.map(x=>`<li>${x}</li>`).join('')}</ol></section>
<section class="band"><h2>Comprobá si quedó</h2>${L.q.map((q,i)=>`<fieldset class="q" data-q="${i}"><legend>${q[0]}</legend>${q[1].map((o,j)=>`<button data-o="${j}">${o}</button>`).join('')}<p aria-live="polite"></p></fieldset>`).join('')}</section>
<section class="band"><h2>Palabras de esta lección</h2><dl>${L.g.map(x=>def(G.get(x))).join('')}</dl></section>
<section class="band next"><div class="row"><button class="btn" id="hecha">${ok(id)?(n?'Siguiente: '+LECCIONES[n].t:'Ir a la práctica'):n?'Lección hecha, seguir':'Lección hecha, ir a la práctica'}</button>${ok(id)?'<button class="btn sec" id="deshacer">Marcar como no hecha</button>':''}<a class="btn sec" href="#curso">Ver programa</a></div></section>`}
const mensaje=s=>`Semana ${s.id}, ${s.t.toLowerCase()}. Estas son mis 3 mejores fotos. Evaluá cada una del 1 al 5 en nitidez, luz, encuadre y momento. Decime qué hice bien, qué corregir y qué repetir. Al final, poné los puntajes en una línea así: Semana ${s.id}: 4/3/4/5 3/4/4/3 5/4/3/4. Fijate también en el objetivo de la semana: ${s.top[0].toLowerCase()+s.top.slice(1)}`;
function practica(s){const k='mision-'+s.id,t='top3-'+s.id,n=SEMANAS[s.id];
 return `<header class="band head">${volver(s,'Práctica y evaluación',s.l.length)}<h1>A sacar fotos: ${s.t[0].toLowerCase()+s.t.slice(1)}</h1><p>Tres ejercicios, y después elegís tus tres mejores fotos para que te las corrija.</p></header>
<section class="band"><h2>Ejercicios</h2><ol class="ej">${s.pr.map(x=>`<li>${x}</li>`).join('')}</ol><button class="btn sec" data-m="${k}" aria-pressed="${ok(k)}">${TEXTO.mision[+ok(k)]}</button></section>
<section class="band practica"><h2>Elegí tu top 3</h2><p>Descartá las movidas y las repetidas. De las que quedan, elegí las tres que imprimirías. Antes de mandarlas, poné vos un puntaje del 1 al 5 en cada punto y después comparalo con la corrección.</p><dl>${CRITERIOS.map(c=>`<div><dt>${c[0]}</dt><dd>${c[1]}</dd></div>`).join('')}<div><dt>Objetivo de la semana</dt><dd>${s.top}</dd></div></dl></section>
<section class="band"><h2>Mandalas para corregir</h2><p>Las fotos no se suben a esta app. Copiá el mensaje, pegalo en el chat de tu proyecto en Claude y adjuntá las tres.</p><p class="msj" id="msj">${mensaje(s)}</p><div class="row"><button class="btn" id="copiar">Copiar mensaje</button><button class="btn sec" data-m="${t}" aria-pressed="${ok(t)}">${TEXTO.top3[+ok(t)]}</button></div><p class="save" id="copiado" aria-live="polite"></p><p>Cuando tengas la corrección, <a href="#progreso">cargá los puntajes en Mi progreso</a>.</p></section>
<section class="band next"><div class="row">${n?`<a class="btn" href="#${n.l[0]}">Empezar la semana ${n.id}: ${n.t}</a>`:''}<a class="btn sec" href="#curso">Ver programa</a></div></section>`}
const TEXTO={mision:['Marcar ejercicios como hechos','Ejercicios hechos'],top3:['Marcar top 3 como enviado','Top 3 enviado']};
function lista(q){const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),t=n(q.trim()),r=GLOSARIO.filter(g=>!t||n(g[0]+' '+g[1]).includes(t)),gs=[...new Set(r.map(g=>g[3]))];
 return r.length?gs.map(x=>`<div class="group"><h2>${x}</h2><dl>${r.filter(g=>g[3]===x).map(def).join('')}</dl></div>`).join(''):`<p>No encontré "${esc(q)}". Probá con otra palabra.</p>`}
const glosario=()=>`<header class="band head"><h1>Glosario</h1><p>${GLOSARIO.length} definiciones cortas, con ejemplos de tu cámara.</p><input id="buscar" type="search" placeholder="Buscar: ISO, bokeh, RAW…" aria-label="Buscar una palabra" value="${esc(mem.q)}"><div class="row" style="margin-top:14px"><a class="btn sec" href="#repaso">Repasar con tarjetas</a></div></header><section class="band"><div id="lista" aria-live="polite">${lista(mem.q)}</div></section>`;
let mazo=GLOSARIO.map((_,i)=>i),cara=false;
const CREDITOS=[['Árbol de Navidad','Gavin Llewellyn','gavinjllewellyn/6606579663'],['Montañas y lago','regienbb','regienycarlos/5002321336'],['Pradera con montañas','Greg Albert','61327469@N08/6475611521'],['Calle de día','Rory Marinich','rorymarinich/5650477491'],['Calle de noche','HIBIKIFL','hibiki_fl/7830642312'],['Nieve','Luca Sbardella','sbardella/1816420428'],['Escenario','michael dornbierer','ausnahmezustand/14553303303'],['Torre','Prasad Pillai','prasad-om/5547939156'],['Flores','stefg74','stg_gr1/2461319981'],['Helado','Magnus D','magnus_d/5520491409'],['Perro corriendo','Craig Howell','seat850/2443552715'],['Perro saltando','Gloria','feeferlump/5982248335'],['Cartel','jeff horne','jephotos/7938848508'],['Tacho','Fuzzy Gerdes','fuzzy/3419467758'],['Pelota','stachelbeer','mario_storch/7234789018'],['Farol','Andrea Schaffer','aschaf/4831063296']];
const creditos=()=>`<header class="band head"><p class="where"><a href="#simulador">${FLE}Simulador</a></p><h1>Créditos de las fotos</h1><p>La mujer, la nena, el parque y el living se generaron con inteligencia artificial. Esas personas no existen.</p></header><section class="band"><p>Las demás son fotos reales con licencia <a href="https://creativecommons.org/licenses/by/2.0/deed.es" target="_blank" rel="noopener">CC BY 2.0</a>. Están recortadas y algunas tienen el color ajustado.</p><dl class="cred">${CREDITOS.map(([q,a,u])=>`<div><dt>${q}</dt><dd><a href="https://www.flickr.com/photos/${u}" target="_blank" rel="noopener">${a}</a></dd></div>`).join('')}</dl></section>`;
const repaso=()=>`<header class="band head"><p class="where"><a href="#glosario">${FLE}Glosario</a></p><h1>Repaso</h1><p>Leé la palabra, decí la definición en voz alta y dala vuelta.</p></header><section class="band"><div class="flash"><button class="face" id="carta" aria-live="polite"></button><div class="row"><button class="btn sec" id="ant">Anterior</button><button class="btn" id="sig">Siguiente</button><button class="btn sec" id="mez">Mezclar</button></div><p class="save" id="cuenta"></p></div></section>`;
function carta(){const g=GLOSARIO[mazo[mem.i]];$('#carta').innerHTML=cara?`<span>${g[1]}</span>${g[2]?`<span class="nota">${g[2]}</span>`:''}`:`<strong>${g[0]}</strong><span>Tocá para ver la definición</span>`;$('#cuenta').textContent=`${mem.i+1} de ${mazo.length}`}
const guardaVista=()=>window.claude?.hot?.snapshot?.(()=>({...mem,mazo}));

function ver(arriba=true){const r=ruta(),L=LECCIONES[r],P=/^practica-([1-8])$/.exec(r);
 V.innerHTML=L?leccion(r):P?practica(SEMANAS[P[1]-1]):r==='simulador'?camaraVista():r==='campo'?simulador():r==='luz'?pantalla('luz','deluz'):r==='ojo'?pantalla('ojo','deojo'):r==='salida'?salidaVista():r==='hoy'?hoyVista():r==='progreso'?progresoVista():r==='menu'?menuVista():r==='glosario'?glosario():r==='repaso'?repaso():r==='creditos'?creditos():curso();
 document.querySelectorAll('nav a').forEach(a=>{const on=a.hash==='#'+(L?'curso':r==='repaso'?'glosario':['creditos','campo','luz','ojo'].includes(r)?'simulador':r==='hoy'?'salida':['glosario','simulador','menu','salida'].includes(r)?r:'curso');on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(L)SIM[L.sim]($('#sim'));if(r==='simulador')SIM.modos($('#sim'));if(r==='campo')SIM.campo($('#sim'));if(['luz','ojo'].includes(r))SIM[r]($('#sim'));if(r==='salida')salidaArranca(V);if(r==='hoy')hoyArranca(V);if(r==='progreso')progresoArranca(V);if(r==='menu')menuArranca(V);if(r==='repaso')carta();if($('#lente'))mover([[abierto(),900]]);
 if(arriba){scrollTo(0,0);V.focus({preventScroll:true})}}
V.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const r=ruta();
 if(t.dataset.m){const v=!ok(t.dataset.m);marcar(t.dataset.m,v);t.setAttribute('aria-pressed',v);t.textContent=TEXTO[t.dataset.m.split('-')[0]][+v]}
 else if(t.dataset.l||t.dataset.sem){const f=t.dataset.l?`[data-l="${t.dataset.l}"]`:`[data-sem="${t.dataset.sem}"]`,ab=[...V.querySelectorAll('.weeks details')].map(d=>d.open);
  if(t.dataset.l)marcar(t.dataset.l,!ok(t.dataset.l));else{const x=deSemana(+t.dataset.sem),v=!x.filter(i=>!i.startsWith('mision')).every(ok);x.forEach(i=>ok(i)!==v&&marcar(i,v))}
  ver(false);V.querySelectorAll('.weeks details').forEach((d,i)=>{d.open=ab[i]});V.querySelector(f)?.focus({preventScroll:true})}
 else if(t.id==='clima-gps')HOY.ubicar();
 else if(t.id==='copiar'){const x=$('#msj'),e=$('#copiado');Promise.resolve().then(()=>navigator.clipboard.writeText(x.textContent)).then(()=>e.textContent='Copiado. Ahora pegalo en el chat y adjuntá tus tres fotos.',()=>{getSelection().selectAllChildren(x);e.textContent='No se pudo copiar solo. El texto quedó seleccionado: mantenelo apretado y tocá Copiar.'})}
 else if(t.dataset.o&&t.closest('.q')){const f=t.closest('.q'),q=LECCIONES[r].q[+f.dataset.q],b=+t.dataset.o===q[2];t.classList.add(b?'si':'no');f.querySelector('p').textContent=b?'Correcto. '+q[3]:'No es esa. Probá otra.'}
 else if(t.id==='hecha'){if(!ok(r))marcar(r,true);const s=semDe(r);location.hash=s.l.at(-1)===r?'practica-'+s.id:ORDEN[ORDEN.indexOf(r)+1]}
 else if(t.id==='deshacer'){marcar(r,false);location.hash='curso'}
 else if(t.id==='lente')mover([[-.63,130],[-.63,90],[abierto(),520]]);
 else if(t.id==='sacar'){const x=$('#codigo'),l=Object.keys(av).filter(ok),pu=PUNTAJES.codigo();if(!l.length&&!pu){$('#pasado').textContent='Todavía no hay nada marcado en esta app.';return}
  x.hidden=false;x.textContent='foto:'+l.join(',')+(pu?'|p:'+pu:'');Promise.resolve().then(()=>navigator.clipboard.writeText(x.textContent)).then(()=>$('#pasado').textContent=`Código copiado, con ${l.length} ${l.length===1?'marca':'marcas'}${pu?' y tus puntajes':''}. Pegalo en Notas.`,()=>{getSelection().selectAllChildren(x);$('#pasado').textContent='No se pudo copiar solo. El código quedó seleccionado: mantenelo apretado y tocá Copiar.'})}
 else if(t.id==='traer'){const r=leerCodigo($('#entra').value);
  if(r.nada){$('#pasado').textContent='Ese código no sirve. Tiene que empezar con foto: y estar completo.';return}
  ver(false);const d=$('.pasar');d.open=true;$('#pasado').innerHTML=r.sem.length?`Esa línea trae los puntajes, no las lecciones. Ya los cargué en <a href="#progreso">Mi progreso</a>. Para las lecciones, tocá arriba "Ya hice toda la semana".`:`Listo. Tenés ${ORDEN.filter(ok).length} lecciones hechas en esta app${r.p?', y tus puntajes':''}.`;d.scrollIntoView({block:'center'})}
 else if(t.id==='carta'){cara=!cara;carta()}
 else if(['ant','sig','mez'].includes(t.id)){cara=false;if(t.id==='mez'){for(let i=mazo.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[mazo[i],mazo[j]]=[mazo[j],mazo[i]]}mem.i=0}else mem.i=(mem.i+(t.id==='sig'?1:-1)+mazo.length)%mazo.length;carta();guardaVista()}});
V.addEventListener('input',e=>{if(e.target.id==='buscar'){mem.q=e.target.value;$('#lista').innerHTML=lista(mem.q);guardaVista()}});
addEventListener('hashchange',()=>ver());
const arranca=d=>{if(d?.mazo?.length===GLOSARIO.length){mazo=d.mazo;mem={q:d.q||'',i:d.i||0}}ver(false)};
window.claude?.hot?.ready?window.claude.hot.ready(arranca):arranca();
}
