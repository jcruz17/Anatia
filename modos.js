// Simulador de la ruedita de modos. Todo se calcula en tercios de paso, como en la cámara.
{
const {cuadro,pon,adulto,ruido}=DIBUJO;
const FS=[4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22]; // f/4 a f/22, como un 20-70 f/4
const TS=['30"','25"','20"','15"','13"','10"','8"','6"','5"','4"','3.2"','2.5"','2"','1.6"','1.3"','1"','0.8"','0.6"','0.5"','0.4"',...[3,4,5,6,8,10,13,15,20,25,30,40,50,60,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000].map(x=>'1/'+x)];
const IS=[100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800,16000,20000,25600,32000,40000,51200];
const T0=15,IMAX=21,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),seg=t=>2**(-(t-T0)/3);
const MODOS=['AUTO','P','A','S','M','1','2','3'];
const NOMBRE={AUTO:'Auto. inteligente',P:'Programa auto.',A:'Priorid. abertura',S:'Pr. tiempo expo.',M:'Exposic. manual',1:'Ajustes guardados 1',2:'Ajustes guardados 2',3:'Ajustes guardados 3'};
const QUE={AUTO:'La cámara decide todo. No hay nada para girar.',P:'La cámara elige apertura y velocidad. Vos podés cambiar la combinación, el ISO y la compensación.',A:'Vos elegís la apertura y la cámara busca la velocidad.',S:'Vos elegís la velocidad y la cámara busca la apertura.',M:'Vos elegís apertura y velocidad. Con ISO AUTO, la cámara todavía ajusta el ISO.'};
// lv: luz de la escena en tercios. f, d y b: milímetros, distancia a la persona y al fondo. mv: movimiento en un segundo.
const ESC=[
 {n:'Perro corriendo',g:'Congelá al perro en plena carrera.',lv:42,f:70,d:3.5,b:40,mv:1700,reco:'',im:['parque-dia','perro'],h:{fondo:'dia'},s:()=>pon(FO('perro',-69.4,-125,138.8,128.7),300,372,1.75)},
 {n:'Retrato',g:'Que ella se separe del fondo.',lv:33,f:70,d:1.8,b:40,mv:160,reco:'Retrato',im:['parque','mujer'],h:{fondo:'amplio',bs:1.7},s:()=>pon(adulto(),300,870,2)},
 {n:'En casa',g:'Poca luz: que la nena no salga movida.',lv:20,f:35,d:2,b:2.5,mv:420,reco:'Poca iluminación',im:['casa','nena'],h:{fondo:'casa'},s:()=>pon(FO('nena',-56.8,-234,113.5,240.9),250,388,1.4)},
 {n:'Noche',g:'Que se vea la calle y ella salga nítida.',lv:13,f:35,d:2.5,b:30,mv:260,reco:'Retrato nocturno',im:['noche','mujer'],h:{fondo:'calle',noche:1},s:()=>pon(adulto(),300,520,1.05)},
 {n:'Montañas',g:'Flores y montañas nítidas a la vez.',lv:43,f:24,d:.9,b:500,mv:0,reco:'Paisaje',im:['lago','flores'],h:{fondo:'paisaje'},s:()=>'',fr:()=>FRENTE}];
const EJ={1:{m:'A',a:0,t:39,i:-1,c:0},2:{m:'S',a:0,t:45,i:-1,c:0},3:{m:'A',a:9,t:39,i:0,c:0}};
let G;try{G=JSON.parse(localStorage.getItem('foto-modos'))}catch{}G={...EJ,...G};
const st={esc:0,modo:2,u:{a:0,t:39,i:-1,c:0,p:0},sel:'a'};

// Devuelve los ajustes de la foto y qué valor no alcanza (el que parpadea en la cámara).
function medir(m,u,e){const au=u.i<0||m==='AUTO',c=m==='AUTO'||m==='M'&&!au?0:u.c,need=e.lv-c,min=T0+Math.round(3*Math.log2(e.f));let a=u.a,t=u.t,i=au?0:u.i,av;
 // luz: 12+a + (t-T0) - i = need
 const ti=()=>need-12-a+i+T0;
 if(m==='A'||m==='P'||m==='AUTO'){
  if(m!=='A'){const E=need+i;a=E<=36?0:lim(Math.round((E-36)/2),0,15)}
  t=ti();if(au&&t<min){i=lim(min-t,0,IMAX);t=ti()}
  if(m==='P'&&u.p){const p=lim(u.p,-a,15-a),q=lim(p,t-(TS.length-1),t);a+=q;t-=q}
  if(t>TS.length-1){t=TS.length-1;av='t'}if(t<0){t=0;av='t'}
 }else if(m==='S'){a=need-12-(t-T0)+i;if(au&&a<0){i=lim(-a,0,IMAX);a+=i}if(a<0||a>15){a=lim(a,0,15);av='a'}}
 else if(au){i=12+a+(t-T0)-need;if(i<0||i>IMAX){i=lim(i,0,IMAX);av='i'}}
 return{a,t,i,av,au,ev:(e.lv-12-a-(t-T0)+i)/3,c}}
const base=()=>{const k=MODOS[st.modo];return'123'.includes(k)?G[k].m:k};
const vos=(m,au)=>({a:m==='A'||m==='M',t:m==='S'||m==='M',i:m!=='AUTO',c:!(m==='AUTO'||m==='M'&&!au)});

function movida(s,dx){if(dx<2||!s)return s;const n=Math.min(25,Math.max(5,Math.round(dx/7)));return `<g opacity="${Math.min(1,260/dx).toFixed(2)}">`+Array.from({length:n},(_,i)=>`<g transform="translate(${((i/(n-1)-.5)*Math.min(dx,420)).toFixed(1)} 0)" opacity="${(1/(i+1)).toFixed(3)}">${s}</g>`).join('')+'</g>'}
function foto2(e,r){const N=FS[r.a],T=seg(r.t),cm=e.f*e.f*e.b/(N*e.d*1000*(e.d+e.b)),dif=N>=16?(N-12)*.08:0,sh=T>.07?Math.min(14,46*T*e.f/50):0,dx=e.mv*T;
 return cuadro({...e.h,blur:Math.max(cm/36*600*.42,dif),sb:Math.max(dif,Math.min(3,dx/110)),fb:dif,shake:sh>1?sh:0,suj:movida(e.s(),dx),frente:e.fr?.()||'',ev:Math.abs(r.ev)>.2?r.ev:0,alt:'Foto con estos ajustes'})+ruido(noiseI(IS[r.i]))}
function juicio(e,r){const T=seg(r.t),N=FS[r.a],dx=e.mv*T;
 if(r.ev>=.9)return[0,`<b>Muy clara.</b> ${r.av==='t'?'La cámara ya no puede ir más rápido.':r.av==='a'?'La cámara ya cerró todo el lente.':r.av==='i'?'El ISO ya está en el mínimo.':'Bajá el ISO, cerrá la apertura o usá menos tiempo.'}`];
 if(r.ev<=-.9)return[0,`<b>Muy oscura.</b> ${r.av==='t'?'La cámara ya no puede ir más lento.':r.av==='a'?''+(r.au?'El lente está abierto del todo y el ISO AUTO llegó al tope. Usá más tiempo.':'El lente ya está abierto del todo. Subí el ISO o usá más tiempo.'):r.av==='i'?'El ISO ya llegó al tope. Usá más tiempo o abrí la apertura.':'Subí el ISO, abrí la apertura o usá más tiempo.'}`];
 if(T>.07&&46*T*e.f/50>1)return[0,'<b>Se movió tu mano.</b> Con tanto tiempo necesitás un apoyo.'];
 if(dx>(e.mv>1000?4:5))return[0,e.mv>1000?`<b>El perro salió movido.</b> ${TS[r.t]} es lento para él. Probá 1/500 o más rápido.`:'<b>Se nota un poco de movimiento.</b> Buscá 1/125 o más rápido.'];
 if(e.f===70&&!e.mv)return[1,''];
 if(e.n==='Retrato'&&N>5.6)return[0,'<b>El fondo compite con ella.</b> Abrí la apertura: F4 o F5.6.'];
 if(e.n==='Montañas'&&N<8)return[0,'<b>Las montañas están blandas.</b> Cerrá a F8 o F11.'];
 if(N>=18)return[0,'<b>Nítida, pero no tanto.</b> Con el agujero tan chico se pierde detalle. Probá F11.'];
 if(IS[r.i]>12800)return[0,'<b>Bien de luz, con mucho ruido.</b> Bajá el ISO si podés.'];
 return[1,`<b>¡Lograda!</b> ${IS[r.i]>=3200?'Hay ruido, y vale la pena.':r.ev?'La luz quedó casi justa.':'La luz está justa.'}`]}

const pol=(r,g)=>`${(170+r*Math.sin(g*Math.PI/180)).toFixed(1)} ${(170-r*Math.cos(g*Math.PI/180)).toFixed(1)}`;
const DIAL=`<svg viewBox="0 0 340 142" aria-hidden="true"><defs><radialGradient id="mt" cx=".4" cy=".25" r=".9"><stop stop-color="#47484e"/><stop offset=".6" stop-color="#2a2b30"/><stop offset="1" stop-color="#17181b"/></radialGradient><linearGradient id="mb" x2="0" y2="1"><stop stop-color="#0b0b0d"/><stop offset="1" stop-color="#232428"/></linearGradient></defs><path d="M161 2h18l-9 12z" fill="#ff5f4d"/><circle cx="170" cy="188" r="170" fill="url(#mb)"/>
<g transform="translate(0 18)"><g id="giro">${Array.from({length:96},(_,i)=>`<path d="M${pol(163,i*3.75)}L${pol(150,i*3.75)}" stroke="#5b5d64" stroke-width="5"/>`).join('')}<circle cx="170" cy="170" r="151" fill="url(#mt)" stroke="#0c0c0e" stroke-width="3"/>${MODOS.map((m,i)=>`<g transform="rotate(${i*45} 170 170)"><path d="M170 22v7" stroke="#8c8f98" stroke-width="2"/><text class="lt" data-l="${i}" x="170" y="${m==='AUTO'?60:66}" text-anchor="middle" font-size="${m==='AUTO'?22:34}">${m}</text></g>`).join('')}</g><circle cx="170" cy="170" r="56" fill="#0f0f11"/><circle cx="170" cy="170" r="48" fill="url(#mt)"/></g></svg>`;

SIM.modos=b=>{
 b.innerHTML=`<div class="chips tira" role="group" aria-label="Escenas">${ESC.map((e,i)=>`<button data-esc="${i}">${e.n}</button>`).join('')}</div>
<div id="f"><div class="visor"><div class="photo"><div class="esc2"></div><div class="cort"></div></div><span class="insig" aria-hidden="true"></span><div class="barra" aria-hidden="true"></div></div></div>
<div class="dmodo" role="slider" tabindex="0" aria-label="Ruedita de modos" aria-valuemin="0" aria-valuemax="7">${DIAL}</div>
<p class="nmodo"><b></b></p>
<div class="fichas">${[['a','Apertura'],['t','Velocidad'],['i','ISO'],['c','Compens.']].map(([k,n])=>`<button data-k2="${k}"><small>${n}</small><strong></strong><em></em></button>`).join('')}</div>
<div class="rueda"><button data-paso="-1" aria-label="Bajar un tercio">−</button><div class="mol" role="slider" tabindex="0"><span></span></div><button data-paso="1" aria-label="Subir un tercio">+</button></div>
<div class="ctl"><p class="say" aria-live="polite"></p><p class="que"></p><div class="row"><button class="btn" id="dispara">Disparar</button><button class="btn sec" id="guarda"></button></div><p>Lente de ejemplo: 20-70 f/4. Las luces de cada escena y el ISO AUTO hasta 12800 son aproximados, y el ruido está exagerado para que lo notes.</p></div>`;
 const q=s=>b.querySelector(s),dial=q('.dmodo'),giro=q('#giro'),mol=q('.mol');let previo=null,ang=0,aviso='',ultimo;
 const lista=()=>st.sel==='c'?31:st.sel==='i'?IS.length+1:st.sel==='t'?TS.length:FS.length;
 const e=()=>ESC[st.esc];
 function d(){const k=MODOS[st.modo],m=base(),E=e(),r=medir(m,st.u,E),v=vos(m,r.au);ultimo=r;
  // En P, apertura y velocidad se mueven juntas.
  const act=x=>v[x]||m==='P'&&(x==='a'||x==='t');if(!act(st.sel))st.sel=['a','t','i','c'].find(act)||'';
  pintar(q('.esc2'),foto2(E,r));
  const mm=m==='M'&&!r.au,cv=mm?r.ev:r.c/3,num=x=>(x>0?'+':x<0?'−':'±')+Math.abs(x).toFixed(1),val={a:'F'+(FS[r.a]<10?FS[r.a].toFixed(1):FS[r.a]),t:TS[r.t],i:(r.au?'AUTO ':'')+IS[r.i],c:Math.abs(cv)>9?'':num(cv)};
  q('.insig').textContent=(k===m?m:k+' '+m)+(m==='P'&&st.u.p?'*':'');
  q('.barra').innerHTML=`<span class="${r.av==='t'?'late':''}">${val.t}</span><span class="${r.av==='a'?'late':''}">${val.a}</span><span>${mm?'M.M. ':''}${val.c}</span><span class="${r.av==='i'?'late':''}">ISO ${val.i}</span>`;
  b.querySelectorAll('[data-k2]').forEach(x=>{const y=x.dataset.k2,mio=v[y]&&!(y==='i'&&r.au),puede=act(y);x.querySelector('strong').innerHTML=y==='i'?(r.au?`<i>AUTO</i>${IS[r.i]}`:IS[r.i]):val[y];
   x.querySelector('em').textContent=y==='c'&&mm?'Lectura':mio?'Vos':m==='P'&&(y==='a'||y==='t')?'Combinar':y==='c'?'No se usa':'Cámara';x.className=(mio?'mio ':'')+(puede?'':'no ')+(st.sel===y?'sel':'');x.setAttribute('aria-pressed',st.sel===y);x.setAttribute('aria-disabled',!puede)});
  q('.nmodo b').textContent=NOMBRE[k];q('.que').textContent=k===m?(m==='AUTO'&&E.reco?`${QUE.AUTO} Escena reconocida: ${E.reco}.`:QUE[m]):`Un ejemplo guardado, en modo ${m}. Podés cambiarlo y guardarlo.`;
  dial.setAttribute('aria-valuenow',st.modo);dial.setAttribute('aria-valuetext',`${k}, ${NOMBRE[k]}`);b.querySelectorAll('.lt').forEach((x,i)=>x.classList.toggle('on',i===st.modo));
  q('.rueda').classList.toggle('apagada',!st.sel);mol.setAttribute('aria-disabled',!st.sel);mol.setAttribute('aria-label',{a:'Apertura',t:'Velocidad',i:'ISO',c:'Compensación'}[st.sel]||'Sin control');
  const pos=st.sel==='c'?st.u.c+15:st.sel==='i'?st.u.i+1:m==='P'?st.u.p+15:st.sel==='t'?st.u.t:st.u.a;mol.setAttribute('aria-valuemin',0);mol.setAttribute('aria-valuemax',lista()-1);mol.setAttribute('aria-valuenow',pos);mol.setAttribute('aria-valuetext',st.sel?val[st.sel]:'La cámara decide todo');mol.style.backgroundPositionX='0px,'+pos*14+'px';
  q('.mol span').textContent=!st.sel?'La cámara decide todo':m==='P'&&(st.sel==='a'||st.sel==='t')?'Girá: cambia la combinación':{a:'Girá: apertura',t:'Girá: velocidad',i:'Girá: ISO',c:'Girá: compensación'}[st.sel];
  const j=juicio(E,r);q('.say').innerHTML=aviso||`${E.g} ${j[1]}`;
  q('#guarda').textContent=k===m?'Guardar en 1':`Guardar en ${k}`;q('#guarda').hidden=m==='AUTO';
  b.querySelectorAll('[data-esc]').forEach((x,i)=>x.setAttribute('aria-pressed',i===st.esc))}
 const gira=(a,fin)=>{giro.style.transition=fin?'transform .28s cubic-bezier(.2,.9,.3,1.2)':'none';giro.style.transform=`rotate(${a}deg)`};
 let vuelta=st.modo;
 function modo(n){vuelta+=n;st.modo=(vuelta%8+8)%8;const k=MODOS[st.modo];aviso='';if(!'123'.includes(k)&&previo){st.u=previo;previo=null;ultimo=medir(k==='S'?'S':k==='M'?'M':'A',st.u,e())}
  if('123'.includes(k)){previo??=st.u;const g=G[k];st.u={a:g.a,t:g.t,i:g.i,c:g.c,p:0};st.sel={A:'a',S:'t',M:'a',P:'a'}[g.m]}
  else{const r=ultimo;if(r&&(k==='M'||k==='A'||k==='S')){st.u.a=r.a;st.u.t=r.t}st.u.p=0;st.sel={A:'a',S:'t',M:'a',P:'a'}[k]||''}
  gira(-vuelta*45,1);d()}
 function paso2(n){if(!st.sel||!n)return;const m=base(),u=st.u,s=st.sel;aviso='';
  if(s==='c')u.c=lim(u.c+n,-15,15);else if(s==='i')u.i=lim(u.i+n,-1,IS.length-1);
  else if(m==='P'){const antes=JSON.stringify(medir(m,u,e())),p=u.p;u.p=lim(p+(s==='a'?n:-n),-15,15);if(JSON.stringify(medir(m,u,e()))===antes)u.p=p}
  else if(s==='a')u.a=lim(u.a+n,0,15);else u.t=lim(u.t+n,0,TS.length-1);d()}
 // Arrastre de las dos ruedas
 const arrastra=(el,ini,mueve,fin)=>{let x0=null,movio;el.addEventListener('pointerdown',v=>{x0=v.clientX;movio=false;ini();try{el.setPointerCapture(v.pointerId)}catch{}});el.addEventListener('pointermove',v=>{if(x0===null)return;const dx=v.clientX-x0;if(Math.abs(dx)>4)movio=true;if(movio)mueve(dx)});const f=v=>{if(x0===null)return;const dx=v.clientX-x0;x0=null;fin(movio?dx:0,movio,v)};el.addEventListener('pointerup',f);el.addEventListener('pointercancel',f)};
 const esca=()=>dial.clientWidth/340*151*Math.PI/180;
 arrastra(dial,()=>{ang=-vuelta*45},dx=>gira(ang+dx/esca()),(dx,mv,v)=>{if(mv)return modo(-Math.round(dx/esca()/45));
  const o=dial.getBoundingClientRect(),x=(v.clientX-o.left)/o.width*340-170,y=188-(v.clientY-o.top)/o.width*340;modo(lim(Math.round(Math.atan2(x,y)*180/Math.PI/45),-2,2))});
 dial.addEventListener('keydown',v=>{const n={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[v.key];if(n){v.preventDefault();modo(n)}});
 let hecho=0;arrastra(mol,()=>{hecho=0},dx=>{const n=Math.round(dx/14);if(n!==hecho){paso2(n-hecho);hecho=n}},()=>{});
 mol.addEventListener('keydown',v=>{const n={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[v.key];if(n){v.preventDefault();paso2(n)}});
 b.addEventListener('click',v=>{const t=v.target.closest('button');if(!t)return;
  if(t.dataset.esc){st.esc=+t.dataset.esc;aviso='';st.u.p=0;ESC[st.esc].im.forEach(x=>{new Image().src=`img/${x}.webp`});d()}
  else if(t.dataset.paso)paso2(+t.dataset.paso);
  else if(t.dataset.k2){const y=t.dataset.k2,m=base();if(t.getAttribute('aria-disabled')==='true'){aviso=m==='AUTO'?'<b>En AUTO no podés cambiarlo.</b> Girá la ruedita a P, A, S o M.':y==='c'?'<b>En M con ISO fijo no hay compensación.</b> Ese número es el fotómetro: buscá que quede cerca de 0.':y==='a'?'<b>En S, la apertura la elige la cámara.</b> Para elegirla vos, girá a A o M.':'<b>En A, la velocidad la elige la cámara.</b> Para elegirla vos, girá a S o M.'}else{aviso='';st.sel=y}d()}
  else if(t.id==='guarda'){const k=MODOS[st.modo],n='123'.includes(k)?k:'1',r=ultimo;G[n]={m:base(),a:base()==='P'?0:st.u.a,t:st.u.t,i:st.u.i,c:st.u.c};try{localStorage.setItem('foto-modos',JSON.stringify(G))}catch{}aviso=`<b>Guardado en ${n}.</b> En la cámara, esto se hace desde el menú y después lo llamás con la ruedita.`;d()}
  else if(t.id==='dispara'){const c=q('.cort'),ms=lim(seg(ultimo.t)*1000,70,1500);c.classList.add('on');setTimeout(()=>{c.classList.remove('on');const j=juicio(e(),ultimo);q('.say').innerHTML=`${j[0]?'':'La foto quedó así. '}${j[1]}`},ms)}});
 gira(-vuelta*45);
 d()};
}
