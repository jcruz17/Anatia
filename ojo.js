// Encontrá el error: se toca la foto donde está el problema. z: zonas que valen [x, y, radio x, radio y] en 600 × 400.
{
const {cuadro,pon,adulto,mov,ruido}=DIBUJO;
const nn=(x,y,s,f)=>pon(FO('nena',-56.8,-234,113.5,240.9),x,y,s,f),pe=(x,y,s,f)=>pon(FO('perro',-69.4,-125,138.8,128.7),x,y,s,f),ella=()=>pon(adulto(),300,870,2);
const luz={};// retratos con luz calculada, se cargan al entrar
const cara=k=>`<image href="${luz[k]||'img/cara.webp'}" x="62" y="-22" width="476" height="476"/>`,liso=(a,b)=>`<defs><linearGradient id="pared" x2="1" y2=".4"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M-200-200H800V600H-200z" fill="url(#pared)"/>`;
const E=[
{id:'poste',mal:()=>cuadro({fondo:'amplio',suj:nn(248,392,1.4),atras:FO('farol',62,-215,345,585),blur:.9}),bien:()=>cuadro({fondo:'amplio',suj:nn(400,392,1.4),atras:FO('farol',-40,-215,345,585),blur:2.5}),z:[[250,60,62,100]],
 p:'Mirá qué hay justo detrás de la cabeza.',t:'El farol le sale de la cabeza',c:'Antes de disparar, recorré el borde de la cabeza con la vista. Un paso al costado alcanza para separarla.'},
{id:'horizonte',mal:()=>cuadro({fondo:'paisaje',tilt:5,zoom:1.12}),bien:()=>cuadro({fondo:'paisaje',zoom:1.12}),z:[[300,235,320,75]],
 p:'Buscá la línea que tendría que estar derecha.',t:'El horizonte está torcido',c:'El agua no se inclina. Usá la grilla de tercios o el nivel de la pantalla y girá apenas la cámara.'},
{id:'pies',mal:()=>cuadro({fondo:'parque',suj:nn(300,428,1.5),blur:5}),bien:()=>cuadro({fondo:'parque',suj:nn(300,384,1.35),blur:5}),z:[[300,382,100,48]],
 p:'Recorré los bordes de la foto.',t:'Los pies están cortados',c:'Cortar justo en los pies parece un descuido. Da un paso atrás y mostrala entera, o acercate y cortá por la cintura.'},
{id:'tacho',mal:()=>cuadro({fondo:'parque',suj:nn(400,384,1.35),atras:FO('tacho',107,232,110,135),blur:1}),bien:()=>cuadro({fondo:'parque',suj:nn(400,384,1.35),blur:4}),z:[[162,300,85,95]],
 p:'Hay algo que nadie querría en el recuerdo.',t:'El tacho roba la mirada',c:'Un objeto claro o de color fuerte pesa tanto como una persona. Movete hasta que salga del cuadro.'},
{id:'cartel',mal:()=>cuadro({fondo:'amplio',suj:nn(230,390,1.4),atras:FO('cartel',430,60,130,328),blur:.8}),bien:()=>cuadro({fondo:'amplio',suj:nn(230,390,1.4),blur:4}),z:[[495,215,85,190]],
 p:'Tapá a la nena con un dedo. ¿Qué queda llamando la atención?',t:'El cartel compite con ella',c:'Los colores fuertes y las letras se miran primero. Cambiá de ángulo o esperá a pasar el cartel.'},
{id:'movido',mal:()=>cuadro({fondo:'dia',suj:mov(pe(310,366,1.8),62),blur:3}),bien:()=>cuadro({fondo:'dia',suj:pe(310,366,1.8),blur:3}),z:[[310,265,190,130]],
 p:'El fondo está quieto. ¿Y el resto?',t:'El perro salió movido',c:'La velocidad fue lenta para él. Para algo que corre, empezá en 1/500 y subí a 1/1000 si hace falta.'},
{id:'foco',mal:()=>cuadro({fondo:'amplio',bs:1.5,suj:ella(),sb:6}),bien:()=>cuadro({fondo:'amplio',bs:1.5,suj:ella(),blur:8}),z:[[300,215,130,200]],
 p:'Fijate qué parte está nítida y qué parte no.',t:'El foco quedó en el fondo',c:'Los árboles están nítidos y ella no. Poné el punto de enfoque sobre la cara y esperá la confirmación.'},
{id:'contraluz',r:['atras',{az:172,el:8,suave:.7,amb:.11},1],mal:()=>cuadro({html:liso('#fdfeff','#d9d6cf'),suj:cara('atras')}),bien:()=>cuadro({html:liso('#b9ad9c','#8d8172'),suj:cara('diag')}),z:[[297,150,95,125]],
 p:'¿Qué parte tendría que tener la mejor luz?',t:'La cara está oscura',c:'La luz fuerte está detrás de ella. Girá hasta que la luz le dé de frente o en diagonal. Si querés el contraluz, compensá +1 o más.'},
{id:'techo',r:['techo',{az:0,el:80,suave:.2,amb:.08},1.35],mal:()=>cuadro({html:liso('#8b7c66','#54493b'),suj:cara('techo')}),bien:()=>cuadro({html:liso('#8b7c66','#6d604f'),suj:cara('diag')}),z:[[297,165,85,110]],
 p:'Mirá las sombras de la cara. ¿De dónde viene la luz?',t:'La luz cae de arriba',c:'La lámpara del techo oscurece los ojos y la boca. Apagala y acercala a una ventana, o alejala un metro de la lámpara.'},
{id:'quemado',mal:()=>cuadro({fondo:'nieve',ev:1.9}),bien:()=>cuadro({fondo:'nieve'}),z:[[300,200,330,220]],
 p:'Buscá dónde se perdió el detalle.',t:'Las zonas claras quedaron blancas',c:'Lo que llega a blanco puro no se recupera. Compensá -0.7 o -1 y mirá el histograma: no tiene que chocar a la derecha.'},
{id:'lejos',mal:()=>cuadro({fondo:'parque',suj:nn(300,322,.42)}),bien:()=>cuadro({fondo:'parque',suj:nn(215,388,1.45),blur:6}),z:[[300,274,75,85]],
 p:'¿Cuál es el tema de la foto? ¿Cuánto ocupa?',t:'Está demasiado lejos',c:'Si la foto es de ella, tiene que ocupar lugar. Acercate caminando hasta que llene al menos la mitad del alto.'},
{id:'borde',mal:()=>cuadro({fondo:'dia',suj:pe(520,372,1.7),blur:4}),bien:()=>cuadro({fondo:'dia',suj:pe(215,372,1.7),blur:4}),z:[[520,280,110,130]],
 p:'El perro corre hacia un lado. ¿Tiene lugar?',t:'El perro se sale de la foto',c:'Dejá más espacio hacia donde corre que detrás. Apuntá un poco adelante de él y acompañalo.'},
{id:'bien1',ok:1,mal:()=>cuadro({fondo:'amplio',bs:1.5,suj:pon(adulto(),390,870,2),blur:8}),t:'Está bien así',c:'Ojos nítidos, fondo tranquilo y lugar libre a un costado. No todo lo que está fuera del centro es un error.'},
{id:'bien2',ok:1,mal:()=>cuadro({fondo:'casa',suj:nn(390,388,1.4),blur:3}),t:'Está bien así',c:'Está entera, separada del fondo y a su altura. Saber cuándo no tocar nada también es tener ojo.'}];
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},CL='foto-ojo';
let G;try{G=JSON.parse(localStorage.getItem(CL))}catch{}G={dia:'',n:0,vistos:[],...G};
const guardar=()=>{try{localStorage.setItem(CL,JSON.stringify(G))}catch{}};
// Primero las que hace más que no salen; así no se repiten hasta dar la vuelta completa.
function elegir(){const r=E.filter(e=>!G.vistos.includes(e.id));if(!r.length){G.vistos=G.vistos.slice(-4);return elegir()}return r[Math.random()*r.length|0]}
let act=null;
SIM.ojo=b=>{
 let e,mal=0,fin=false,ver='mal',toque=null;if(G.dia!==hoy()){G.dia=hoy();G.n=0}
 b.classList.add('ojo');
 const nueva=()=>{e=act=elegir();mal=0;fin=false;ver='mal';toque=null;d()};
 const d=()=>{const m=Math.min(G.n,3),marca=toque&&!fin?`<circle cx="${toque[0]}" cy="${toque[1]}" r="20" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>`:fin&&!e.ok&&ver==='mal'?e.z.map(z=>`<ellipse cx="${z[0]}" cy="${z[1]}" rx="${z[2]}" ry="${z[3]}" fill="none" stroke="#ff5f4d" stroke-width="4"/>`).join(''):'';
  pintar(b,`<div class="ctl puntos"><i class="${m>0?'h':fin?'':'a'}"></i><i class="${m>1?'h':m===1&&!fin?'a':''}"></i><i class="${m>2?'h':m===2&&!fin?'a':''}"></i><span>${G.n<3?`Hoy: ${G.n} de 3`:`Hoy: ${G.n}. ¡Listo por hoy!`}</span></div>
<div class="photo" data-foto="1">${e[ver]()}<svg class="marcas2" viewBox="0 0 600 400" aria-hidden="true">${marca}</svg>${fin&&!e.ok?`<span class="vs">${ver==='mal'?'Con el error':'Corregida'}</span>`:''}</div>
<div class="ctl"><p class="say" aria-live="polite">${fin?`<b>${fin==='si'?'¡Bien visto! ':''}${e.t}.</b> ${e.c}`:mal===-1?`<b>Acá hay algo para corregir.</b> ${e.p}`:mal?`<b>Eso no molesta.</b> ${mal>1?e.p||'¿Y si no le sobra nada?':'Probá en otro lado.'}`:'Tocá lo que está mal o lo que sobra. Si no le cambiarías nada, decilo también.'}</p>
<div class="row">${fin?`${e.ok?'':`<button class="btn sec" data-a="ver">${ver==='mal'?'Ver corregida':'Ver el error'}</button>`}<button class="btn" data-a="otra">Otra foto</button>`:`<button class="btn sec" data-a="bien">Está bien así</button>${mal>1||mal===-1?'<button class="btn sec" data-a="ver0">Mostrame</button>':''}`}</div></div>`)};
 const termina=x=>{fin=x;G.vistos.push(e.id);G.n++;guardar();d()};
 b.addEventListener('click',v=>{const t=v.target.closest('button');
  if(t){const a=t.dataset.a;if(a==='otra'){nueva();b.scrollIntoView({block:'nearest'})}else if(a==='ver'){ver=ver==='mal'?'bien':'mal';d()}else if(a==='ver0')termina('no');else if(a==='bien'){if(e.ok)termina('si');else{mal=-1;toque=null;d()}}return}
  const f=v.target.closest('[data-foto]');if(!f||fin)return;const r=f.getBoundingClientRect(),x=(v.clientX-r.left)/r.width*600,y=(v.clientY-r.top)/r.height*400;
  if(!e.ok&&e.z.some(z=>((x-z[0])/z[2])**2+((y-z[1])/z[3])**2<=1.15)){toque=null;return termina('si')}
  toque=[x,y];mal=mal<0?2:mal+1;d()});
 nueva();
 if(!luz.diag)Promise.all([LUZ.retrato({az:42,el:14,suave:.8,amb:.12},1.05).then(u=>{luz.diag=u}),...E.filter(x=>x.r).map(x=>LUZ.retrato(x.r[1],x.r[2]).then(u=>{luz[x.r[0]]=u}))]).then(()=>{if(b.isConnected)d()},()=>{});
};
window.OJO={E,luz};
}
