// Mi progreso: puntajes de la corrección semanal. Quedan solo en este dispositivo.
const {progresoVista,progresoArranca,PUNTAJES}=(()=>{
const C=[['Nitidez','nitidez','Subí la velocidad: 1/125 para gente quieta, 1/500 para juegos. Y revisá que el foco esté en los ojos.','velocidad'],['Luz','luz','Antes de disparar, buscá de dónde viene la luz y girá hasta que dé en la cara.','luz'],['Encuadre','encuadre','Recorré los cuatro bordes y el fondo antes de disparar. Un paso al costado limpia casi todo.','ojo'],['Momento','momento','Usá ráfaga y seguí mirando: el mejor gesto suele llegar justo después de la pose.','salida']];
const CL='foto-puntajes';let P={};// {semana:[[n,l,e,m],…3]}, 0 = sin cargar
try{P=JSON.parse(localStorage.getItem(CL))||{}}catch{}
const guardar=()=>{try{localStorage.setItem(CL,JSON.stringify(P));return true}catch{return false}};
const vacia=()=>[0,1,2].map(()=>[0,0,0,0]),llena=s=>!!P[s]?.some(f=>f.some(Boolean));
const prom=(s,c)=>{const v=(P[s]||[]).map(f=>f[c]).filter(Boolean);return v.length?v.reduce((a,b)=>a+b)/v.length:null};
const num=x=>x.toFixed(1).replace('.',','),sem=()=>Object.keys(P).map(Number).filter(llena).sort((a,b)=>a-b);
// Acepta "Semana 1: 5/5/4/4 4/3/3/5 4/2/3/4", una o varias por mensaje.
function leer(t){const r={};for(const m of t.matchAll(/(?:semana|sem\.?|s)\s*([1-8])\b(?!\s*\/)([^]*?)(?=(?:semana|sem\.?|\bs)\s*[1-8]\b(?!\s*\/)|$)/gi)){const f=[...m[2].matchAll(/(?<!\d)([1-5])\s*\/\s*([1-5])\s*\/\s*([1-5])\s*\/\s*([1-5])(?![\d/])/g)].slice(0,3).map(x=>x.slice(1,5).map(Number));if(f.length)r[m[1]]=[...f,...vacia()].slice(0,3)}return r}
const PUNTAJES={pegar(t){const r=leer(t),k=Object.keys(r).map(Number);if(k.length){Object.assign(P,r);guardar()}return k},codigo:()=>sem().map(s=>s+'='+P[s].map(f=>f.join('')).join('.')).join(','),
 traer(t){let n=0;for(const m of t.matchAll(/([1-8])=([0-5]{4})\.([0-5]{4})\.([0-5]{4})/g)){if(!llena(m[1])){P[m[1]]=m.slice(2,5).map(x=>[...x].map(Number));n++}}if(n)guardar();return n}};
const faltan=()=>sem().filter(n=>!AVANCE.completa(n));
let sel=null,punto=null,msj='',borra=false;
const W=330,H=128,X=s=>26+(s-1)*39.6,Y=v=>14+(5-v)*21;
function grafico(c){const S=sem().map(s=>[s,prom(s,c)]).filter(x=>x[1]!==null),u=S.at(-1),a=punto&&punto[0]===c?S.find(x=>x[0]===punto[1]):null,d=S.length>1?u[1]-S[0][1]:0,m=a||u;
 return `<div class="gra"><div class="gt"><h3>${C[c][0]}</h3><p>${a?`<b>${num(a[1])}</b> Semana ${a[0]}`:u?`<b>${num(u[1])}</b>${S.length>1?(Math.abs(d)<.05?' Igual que al empezar':` ${d>0?'▲ +':'▼ −'}${num(Math.abs(d))} desde la semana ${S[0][0]}`):''}`:''}</p></div>
<svg viewBox="0 0 ${W} ${H+22}" role="img" aria-label="${C[c][0]}: ${S.map(x=>`semana ${x[0]}, ${num(x[1])}`).join('; ')||'sin puntajes'}">${[1,3,5].map(v=>`<path d="M26 ${Y(v)}H${X(8)+10}" stroke="#34363d"/><text x="14" y="${Y(v)+5}" text-anchor="middle">${v}</text>`).join('')}${[1,2,3,4,5,6,7,8].map(s=>`<text x="${X(s)}" y="${H+16}" text-anchor="middle"${m&&m[0]===s?' class="on"':''}>${s}</text>`).join('')}
${a?`<path d="M${X(a[0])} ${Y(5)}V${Y(1)}" stroke="#6a6c74"/>`:''}<path d="${S.map((x,i)=>`${i?'L':'M'}${X(x[0]).toFixed(1)} ${Y(x[1]).toFixed(1)}`).join('')}" fill="none" stroke="#ff5f4d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${S.map(x=>`<circle cx="${X(x[0])}" cy="${Y(x[1])}" r="${m===x?6.5:5}" fill="#ff5f4d" stroke="#18191c" stroke-width="2"/>`).join('')}${S.map(x=>`<rect data-p="${c}-${x[0]}" x="${X(x[0])-19.8}" y="0" width="39.6" height="${H+22}" fill="transparent"/>`).join('')}</svg></div>`}
function resumen(){const S=sem();if(!S.length)return `<p class="grande">Todavía no hay puntajes.</p><p>Cargá los de tu última corrección acá abajo y mirá cómo cambian semana a semana.</p>`;
 const u=S.at(-1),ult=C.map((_,c)=>prom(u,c)),con=ult.map((v,c)=>[c,v]).filter(x=>x[1]!==null),peor=con.reduce((a,b)=>b[1]<a[1]?b:a),dif=S.length>1?C.map((_,c)=>[c,prom(S[0],c)===null||ult[c]===null?-9:ult[c]-prom(S[0],c)]).reduce((a,b)=>b[1]>a[1]?b:a):null;
 return `<p class="grande">${dif&&dif[1]>=.3?`Lo que más mejoró: ${C[dif[0]][1]}, +${num(dif[1])}.`:S.length>1?'Venís parejo. Elegí un solo punto para trabajar.':'Primera semana cargada. Este es tu punto de partida.'}</p><p><b>Para trabajar ahora: ${C[peor[0]][1]}.</b> ${C[peor[0]][2]}</p><a class="btn sec" href="#${C[peor[0]][3]}">Practicar ${C[peor[0]][1]}</a>`}
const progresoVista=()=>`<header class="band head"><p class="where"><a href="#curso"><svg class="fle" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Curso</a></p><h1>Mi progreso</h1><p>Los puntajes de tus tres fotos de cada semana, del 1 al 5.</p></header><div id="prog"></div>`;
function progresoArranca(V){const b=V.querySelector('#prog');sel??=sem().at(-1)||1;let texto='';
 const d=()=>{const S=sem(),p=P[sel]||vacia();
  pintar(b,`<section class="band resu"><div>${resumen()}</div></section>${S.length?`<section class="band"><h2>Semana a semana</h2><p class="baj">Promedio de las tres fotos. Tocá un punto para ver su valor.</p><div class="gras">${C.map((_,c)=>grafico(c)).join('')}</div></section>`:''}
<section class="band practica"><h2>Cargar puntajes</h2><p>Pegá la línea que viene con tu corrección, o tocá los números.</p><div class="row pega"><input id="lin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Semana 1: 4/3/4/5 …" aria-label="Línea con los puntajes"><button class="btn" data-a="pegar">Cargar</button></div><p class="save" aria-live="polite">${msj}</p>${faltan().length?`<div class="suma"><p>Esto carga los puntajes, no las lecciones. ¿Ya hiciste ${faltan().length>1?'las semanas':'la semana'} ${faltan().join(' y ')}?</p><button class="btn sec" data-a="sem">Marcar ${faltan().length>1?'esas semanas':'esa semana'} como ${faltan().length>1?'hechas':'hecha'}</button></div>`:''}
<div class="chips tira" role="group" aria-label="Semana">${[1,2,3,4,5,6,7,8].map(s=>`<button data-w="${s}" aria-pressed="${s===sel}">${llena(s)?'✓ ':''}Sem. ${s}</button>`).join('')}</div>
<div class="fotos3">${[0,1,2].map(f=>`<fieldset><legend>Foto ${f+1}</legend>${C.map((c,j)=>`<div class="nota"><span>${c[0]}</span><div role="group" aria-label="${c[0]}, foto ${f+1}">${[1,2,3,4,5].map(n=>`<button data-n="${f}-${j}-${n}" aria-pressed="${p[f][j]===n}">${n}</button>`).join('')}</div></div>`).join('')}</fieldset>`).join('')}</div>
${llena(sel)?`<button class="btn sec" data-a="borrar">${borra?`Sí, borrar la semana ${sel}`:`Borrar la semana ${sel}`}</button>`:''}<p class="save">Se guardan solo en este dispositivo. Para llevarlos a otro, usá Curso, "Pasar mi avance a otra instalación".</p></section>`);
  const l=b.querySelector('#lin');if(l.value!==texto)l.value=texto};
 b.addEventListener('input',e=>{if(e.target.id==='lin')texto=e.target.value});
 b.addEventListener('click',e=>{const g=e.target.closest('[data-p]');if(g){const [c,s]=g.dataset.p.split('-').map(Number);punto=punto&&punto[0]===c&&punto[1]===s?null:[c,s];return d()}
  const t=e.target.closest('button');if(!t)return;const x=t.dataset;if(x.a!=='borrar')borra=false;
  if(x.w){sel=+x.w;msj=''}
  else if(x.n){const [f,j,n]=x.n.split('-').map(Number);P[sel]??=vacia();P[sel][f][j]=P[sel][f][j]===n?0:n;if(!llena(sel))delete P[sel];msj=guardar()?'':'No se pudo guardar en este navegador.'}
  else if(x.a==='pegar'){const r=AVANCE.leerCodigo(texto);if(r.nada)msj='No encontré los puntajes. Tiene que decir la semana y cuatro números por foto, así: Semana 1: 4/3/4/5 3/3/4/4 5/4/4/3';else{texto='';if(r.sem.length)sel=r.sem.at(-1);msj=r.sem.length?`Listo: puntajes de ${r.sem.length>1?'las semanas':'la semana'} ${r.sem.join(' y ')}.`:`Listo: recuperé ${r.l.length} ${r.l.length===1?'marca':'marcas'} del curso${r.p?' y tus puntajes':''}.`}}
  else if(x.a==='sem'){const l=faltan();AVANCE.semanasHechas(l);msj=`Listo: ${l.length>1?'semanas':'semana'} ${l.join(' y ')} del curso, hechas.`}
  else if(x.a==='borrar'){if(!borra)borra=true;else{delete P[sel];guardar();borra=false;msj=''}}
  punto=null;d()});
 b.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const g=e.target.closest('[data-p]'),n=g?g.dataset.p.split('-').map(Number):null;if(String(n)!==String(punto)){punto=n;d()}});
 d()}
return{progresoVista,progresoArranca,PUNTAJES}})();
