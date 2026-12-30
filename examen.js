// Preguntas de opción múltiple: banco por lección, examen por semana, examen final y repaso de lo que falló.
// Se guarda solo en el dispositivo: foto-examen = {b:{semana:[aciertos,total]}, f:['leccion.numero',…]}. La semana 9 es el examen final y la 10, el de Lightroom.
const EXAMEN=(()=>{
const K='foto-examen',esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let D={b:{},f:[]},q=null;
try{const x=JSON.parse(localStorage.getItem(K));if(x)D={b:x.b||{},f:Array.isArray(x.f)?x.f:[]}}catch{}
const guardar=()=>{try{localStorage.setItem(K,JSON.stringify(D))}catch{}};
const mezclar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const lec=id=>LECCIONES[id]||TALLER.L[id],banco=id=>[...lec(id).q,...(MAS[id]?.q||[])],leer=k=>{const [id,i]=k.split('.');return lec(id)&&banco(id)[i]};
const fallas=()=>D.f.filter(leer);
// bien: sale del repaso; mal: entra (una sola vez).
const anotar=(k,bien)=>{const esta=D.f.includes(k);if(bien===!esta)return;D.f=bien?D.f.filter(x=>x!==k):[...D.f,k];guardar()};
const foto=p=>p[4]?`<div class="qfoto">${FOTO[p[4]]()}</div>`:'';
const opciones=(p,f)=>mezclar(p[1].map((_,j)=>j)).map(f).join('');
// Reparte entre las lecciones para que ninguna quede afuera.
function sortear(ids,n){const m=mezclar(ids).map(id=>mezclar(banco(id).map((_,i)=>id+'.'+i))),r=[];for(let i=0;r.length<n&&m.some(x=>x[i]);i++)for(const x of m)if(x[i]&&r.length<n)r.push(x[i]);return mezclar(r)}
const datos=r=>r==='fallas'?{t:'Repasar lo que fallé'}:r==='examen-lightroom'?{n:10,c:12,t:'Examen de Lightroom',ids:TALLER.IDS}:r==='examen-final'?{n:9,c:20,t:'Examen final',ids:SEMANAS.flatMap(s=>s.l)}:{n:+r.slice(7),c:10,t:'Examen: '+SEMANAS[r.slice(7)-1].t.toLowerCase(),ids:SEMANAS[r.slice(7)-1].l};
const es=r=>/^(examen-([1-8]|final|lightroom)|fallas)$/.test(r),pasa=(a,t)=>a/t>=.7;
const nota=n=>D.b[n],aprobado=n=>D.b[n]?pasa(...D.b[n]):AVANCE.ok('examen-'+n);
const FL='<svg class="fle" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const cab=(t,x)=>`<header class="band head"><p class="where"><a href="#curso">${FL}Curso</a><span>${x}</span></p><h1>${t}</h1></header>`;
function vista(r){const d=datos(r);
 return `${cab(d.t,d.n?'Preguntas al azar':'')}<section class="band exam" id="exam" tabindex="-1"></section>`}
function empezar(r){const d=datos(r);q={r,d,l:d.n?sortear(d.ids,d.c):mezclar(fallas()).slice(0,15),i:-1,mal:[]};q.ord=[];pintar()}
function pintar(){const b=document.querySelector('#exam');if(!b)return;const {d,l,i,mal}=q,t=l.length,otro=`<a class="btn sec" href="#curso">Ver programa</a>`;
 if(!t)b.innerHTML=`<p class="intro">No tenés preguntas para repasar. Cuando falles una, en una lección o en un examen, queda guardada acá hasta que la aciertes.</p><div class="row">${otro}</div>`;
 else if(i<0){const m=nota(d.n);b.innerHTML=`<p class="intro">${d.n?`${t} preguntas, algunas con fotos. Se aprueba con ${Math.ceil(t*.7)}. Podés repetirlo cuando quieras: las preguntas cambian.`:`${fallas().length===1?'Tenés 1 pregunta':`Tenés ${fallas().length} preguntas`} para repasar${fallas().length>t?`. Van de a ${t}`:''}. Las que aciertes salen de la lista.`}</p>${m?`<p class="save">Tu mejor resultado: ${m[0]} de ${m[1]}.</p>`:''}<div class="row"><button class="btn" data-x="ir">Empezar</button>${otro}</div>`}
 else if(i<t){const p=leer(l[i]),o=q.ord[i]??=mezclar(p[1].map((_,j)=>j)),e=q.e;
  b.innerHTML=`<div class="paso"><span>Pregunta ${i+1} de ${t}</span><span>${i+(e!=null?1:0)-mal.length} bien</span></div><div class="bar" aria-hidden="true"><i style="width:${(i+(e!=null))/t*100}%"></i></div>${foto(p)}<p class="tema">${lec(l[i].split('.')[0]).t}</p><fieldset class="q ex"><legend>${p[0]}</legend>${o.map(j=>`<button data-x="r" data-n="${j}"${e!=null?' disabled':''} class="${e==null?'':j===p[2]?'si':j===e?'no':''}">${p[1][j]}</button>`).join('')}<p aria-live="polite">${e==null?'':`<b>${e===p[2]?'Correcto.':'No era esa.'}</b> ${p[3]}`}</p></fieldset>${e!=null?`<div class="row"><button class="btn" data-x="sig">${i+1<t?'Siguiente':'Ver resultado'}</button>${e===p[2]?'':`<a class="btn sec" href="#${l[i].split('.')[0]}">Ir a la lección</a>`}</div>`:''}`}
 else{const a=t-mal.length,si=pasa(a,t);
  b.innerHTML=`<p class="cifra">${a}<small> de ${t}</small></p><p class="intro">${!d.n?(mal.length?`Salieron de la lista ${a}. Te quedan ${fallas().length}.`:fallas().length?`Todas bien. Te quedan ${fallas().length}.`:'Todas bien. Ya no te queda nada para repasar.'):a===t?'Perfecto, sin errores.':si?'Aprobado. Mirá abajo lo que conviene repasar.':'Todavía no. Repasá estas respuestas y probá de nuevo.'}</p><div class="row">${d.n&&mal.length?'<a class="btn" href="#fallas">Repasar lo que fallé</a>':''}${d.n||fallas().length?`<button class="btn${d.n&&mal.length?' sec':''}" data-x="otra">${d.n?'Hacer otro examen':'Seguir repasando'}</button>`:''}${otro}</div>${mal.length?`<h2>Lo que fallaste</h2><ul class="rev">${mal.map(([k,e])=>{const p=leer(k),id=k.split('.')[0];return `<li>${foto(p)}<h3>${p[0]}</h3><p class="tu">Elegiste: ${p[1][e]}</p><p class="era">Correcta: ${p[1][p[2]]}</p><p>${p[3]}</p><a href="#${id}">Lección: ${lec(id).t}</a></li>`}).join('')}</ul>`:''}`}
}
function clic(x){const b=document.querySelector('#exam');
 if(x.x==='ir'){q.i=0;q.e=null}
 else if(x.x==='r'){if(q.e!=null)return;q.e=+x.n;const k=q.l[q.i],bien=q.e===leer(k)[2];if(!bien)q.mal.push([k,q.e]);anotar(k,bien);
  const s=scrollY;pintar();scrollTo(0,s);const v=b.querySelector('[data-x=sig]');v.focus({preventScroll:true});v.scrollIntoView({block:'nearest'});return}
 else if(x.x==='sig'){q.i++;q.e=null;if(q.i===q.l.length&&q.d.n){const n=q.d.n,t=q.l.length,a=t-q.mal.length,m=nota(n);if(!m||a/t>m[0]/m[1]){D.b[n]=[a,t];guardar()}if(pasa(a,t)&&!AVANCE.ok('examen-'+n))AVANCE.marcar('examen-'+n,true)}}
 else if(x.x==='otra')empezar(q.r);
 pintar();scrollTo(0,0);b.focus({preventScroll:true})}
document.addEventListener('click',e=>{const t=e.target.closest('#exam [data-x]');if(t)clic(t.dataset)});
// Partes de la lección
const fondo=id=>{const m=MAS[id];return `<section class="band" id="fondo"><h2>Más a fondo</h2><div class="acor">${m.a.map((x,i)=>`<details${i?'':' open'}><summary><h3>${x[0]}</h3>${FL}</summary><p>${x[1]}</p></details>`).join('')}</div><h3 class="tt">${m.tt}</h3><table class="tabla"><tbody>${m.t.map(f=>`<tr><th scope="row">${f[0]}</th><td>${f[1]}</td></tr>`).join('')}</tbody></table></section>`};
const errores=id=>`<section class="band" id="errores"><h2>Errores comunes</h2><div class="errs">${MAS[id].e.map(x=>`<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></section>`;
const preguntas=id=>`<section class="band" id="preguntas"><h2>Comprobá si quedó</h2><p>${banco(id).length} preguntas. Si fallás una, queda guardada para repasarla.</p>${banco(id).map((p,i)=>`<div class="unq">${foto(p)}<fieldset class="q" data-q="${i}"><legend>${p[0]}</legend>${opciones(p,j=>`<button data-o="${j}">${p[1][j]}</button>`)}<p aria-live="polite"></p></fieldset></div>`).join('')}<div class="fin" id="fin" aria-live="polite" hidden></div></section>`;
// Respuesta en la lección: cuenta el primer intento de cada pregunta.
function responder(id,f,t){const i=+f.dataset.q,p=banco(id)[i],bien=+t.dataset.o===p[2];if(f.dataset.r)return;
 t.classList.add(bien?'si':'no');f.querySelector('p').textContent=bien?'Correcto. '+p[3]:'No es esa. Probá otra.';
 if(!f.dataset.p){f.dataset.p=bien?1:2;anotar(id+'.'+i,bien)}
 if(bien){f.dataset.r=1;const h=[...document.querySelectorAll('#preguntas .q')];if(h.every(x=>x.dataset.r)){const a=h.filter(x=>x.dataset.p==='1').length,e=document.querySelector('#fin');e.hidden=false;e.innerHTML=`<p><b>${a} de ${h.length} a la primera.</b> ${a===h.length?'Todo claro.':'Las que fallaste te esperan en el repaso.'}</p>${a===h.length?'':'<a class="btn sec" href="#fallas">Repasar lo que fallé</a>'}`}}}
const fila=n=>{const m=nota(n),si=aprobado(n);return `<li class="exa${si?' done':''}"><span class="mar" aria-hidden="true"><span class="tick">${'<svg viewBox="0 0 14 14"><path d="M2 7.5l3.5 3.5L12 3.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>'}</span></span><a href="#examen-${n===10?'lightroom':n===9?'final':n}"><span>${n===10?'Examen de Lightroom':n===9?'Examen final':'Examen de la semana'}</span>${m?`<small>${m[0]} de ${m[1]}</small>`:si?'<small>Aprobado</small>':''}${FL}</a></li>`};
const resumen=()=>`<section class="band"><h2>Exámenes</h2><p>Tu mejor resultado de cada semana.</p><ul class="les exas">${SEMANAS.map(s=>fila(s.id).replace('Examen de la semana',`${s.id}. ${s.t}`)).join('')}${fila(9)}${fila(10)}</ul>${fallas().length?`<div class="row" style="margin-top:22px"><a class="btn sec" href="#fallas">Repasar lo que fallé (${fallas().length})</a></div>`:''}</section>`;
// Para "Pasar mi avance": |e:1-8-10,2-9-10
const codigo=()=>Object.keys(D.b).map(n=>[n,...D.b[n]].join('-')).join(',');
function traer(t){let n=0;for(const x of (t||'').split(',')){const r=/^\s*(10|[1-9])-(\d{1,2})-(10|12|20)\s*$/.exec(x);if(!r)continue;const [,s,a,b]=r.map(Number);if(a>b)continue;n++;const m=nota(s);if(!m||a/b>m[0]/m[1])D.b[s]=[a,b]}if(n)guardar();return n}
return{es,vista,empezar,fondo,errores,preguntas,responder,fila,resumen,fallas,codigo,traer}})();
