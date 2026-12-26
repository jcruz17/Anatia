// Simuladores. Cada uno recibe el contenedor y dibuja sus controles.
const W=600,H=400;
const svg=(s,c='lay')=>`<svg class="${c}" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;

// La nena del piloto amarillo. Luz desde la izquierda.
const nena=(run)=>`
<ellipse cx="6" cy="4" rx="58" ry="8" fill="#23331f" opacity=".45"/>
${run?`<path d="M-8-78L-44-44L-66-52" stroke="#384c69" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60-66l-20 4 4 18 14 2z" fill="#a8483c"/><path d="M10-78L36-46L34-12" stroke="#465d7c" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M23-22h22l14 14q3 8-4 8H23z" fill="#a8483c"/>`
:`<path d="M-15-80V-16M15-80V-16" stroke="#465d7c" stroke-width="20"/><path d="M-27-28h22V0h-28q-4-10 6-14zM5-28h22v14q10 4 6 14H5z" fill="#a8483c"/><path d="M18-28h9v14q10 4 6 14H18z" fill="#7f332b"/>`}
${run?`<path d="M-24-138L-56-112L-50-92" stroke="#b8872f" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="M-28-140L-46-92" stroke="#ecc566" stroke-width="18" stroke-linecap="round"/><path d="M28-140L46-92" stroke="#b8872f" stroke-width="18" stroke-linecap="round"/><circle cx="-48" cy="-84" r="8" fill="#eab58f"/><circle cx="48" cy="-84" r="8" fill="#cf9872"/>`}
<path d="M-26-156Q0-168 26-156L44-68Q0-54-44-68Z" fill="#e6b647"/>
<path d="M8-161Q20-160 26-156L44-68Q30-62 14-60Z" fill="#b8872f"/>
<path d="M-20-160Q0-148 20-160L15-151Q0-141-15-151Z" fill="#cf9f3c"/><path d="M-30-92h17v3h-17zM13-92h17v3H13z" fill="#8a6422" opacity=".65"/><path d="M0-148V-59" stroke="#8a6422" stroke-width="1.6"/><g fill="#5f461a"><circle cx="-5" cy="-138" r="3"/><circle cx="-5" cy="-114" r="3"/><circle cx="-5" cy="-90" r="3"/></g>
${run?`<path d="M26-140L54-122L66-142" stroke="#ecc566" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="68" cy="-150" r="8" fill="#eab58f"/>`:''}
<path d="M-34-190Q-38-232 0-234Q38-232 34-190L36-166Q18-158 0-158Q-18-158-36-166Z" fill="#4a2a1b"/>
<path d="M-25-196Q-25-214 0-214Q25-214 25-196Q25-166 0-162Q-25-166-25-196Z" fill="#f3c39d"/>
<path d="M12-212Q25-208 25-196Q25-170 6-163Q18-180 12-212Z" fill="#dba27b"/>
<path d="M-27-196Q-24-222 0-222Q24-222 27-196Q14-206 0-206Q-14-206-27-196Z" fill="#5d3623"/>
<path d="M-16-198q6-3 11 0M6-198q5-3 11 0" stroke="#5d3623" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="-10" cy="-190" rx="2.5" ry="3" fill="#2a1712"/><ellipse cx="11" cy="-190" rx="2.5" ry="3" fill="#2a1712"/><path d="M1-188q3 6-1 7" stroke="#c98d68" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M-24-208Q-10-222 12-216" stroke="#8a5a3e" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/>
<path d="M-7-176Q0-171 8-176" stroke="#9c4a3c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
`;

const DEFS=`<defs><linearGradient id="gs" x2="0" y2="1"><stop stop-color="#7ea7bf"/><stop offset="1" stop-color="#f2decb"/></linearGradient><linearGradient id="gw" x2="1" y2="1"><stop stop-color="#cfe6f2"/><stop offset="1" stop-color="#7fb6d6"/></linearGradient></defs>`;
const edificios=()=>{const b=[[-160,150,70],[-86,190,60],[-20,120,64],[50,170,54],[110,86,58],[174,150,66],[246,190,50],[302,110,62],[370,160,58],[434,70,54],[494,140,70],[570,180,60],[636,120,74]];
 return b.map(([x,y,w],i)=>`<path d="M${x} ${y}h${w}V280h-${w}z" fill="${['#b59c91','#938892','#c6ac9b'][i%3]}"/><path d="M${x+w*.62} ${y}h${w*.38}V280h-${w*.38}z" fill="#5c5566" opacity=".55"/>`+[0,1,2,3].map(r=>[0,1].map(c=>y+16+r*26<250?`<path d="M${x+9+c*17} ${y+14+r*26}h9v13h-9z" fill="#f1e2bd"/>`:'').join('')).join('')).join('')};
const FONDO={
parque:()=>DEFS+`<path d="M-200-200H800V300H-200z" fill="url(#gs)"/><circle cx="70" cy="80" r="34" fill="#fdf1dc"/>${edificios()}
<path d="M-200 262Q100 236 320 258T800 250V600H-200z" fill="#6d8658"/><path d="M-200 312Q160 280 800 318V600H-200z" fill="#8ba069"/><path d="M-200 372Q200 330 800 352V384Q240 356-200 412z" fill="#d8caab"/>
${[[60,262,1.05],[168,258,.7],[470,258,.85],[565,268,1.15],[-90,270,1],[700,268,1]].map(([x,y,s])=>`<g transform="translate(${x} ${y})scale(${s})"><path d="M-6 0L-4-60H4L7 0z" fill="#6b4630"/><ellipse cy="-92" rx="44" ry="50" fill="#4e6c4a"/><path d="M8-141Q46-128 43-88Q40-44 2-42Q34-86 8-141z" fill="#34503c"/><ellipse cx="-16" cy="-108" rx="17" ry="15" fill="#78905f"/></g>`).join('')}`,
casa:()=>DEFS+`<path d="M-100-100H700V310H-100z" fill="#b7a99b"/><path d="M-100 300H700V500H-100z" fill="#86684f"/><path d="M-100 296H700v10H-100z" fill="#f0dcc0"/>
<path d="M52 44h170v196H52z" fill="#f7ead5"/><path d="M64 56h146v172H64z" fill="url(#gw)"/><path d="M133 56h8v172h-8zM64 136h146v8H64z" fill="#f7ead5"/><path d="M26 30h40v226H22zM208 30h40l4 226h-44z" fill="#e4dccd"/><path d="M50 30h16v226H50zM232 30h16l4 226h-20z" fill="#cdc1ad"/>
<path d="M420 74h96v72h-96z" fill="#f0dcc0"/><path d="M430 84h76v52h-76z" fill="#39677a"/><path d="M430 136l26-30 18 18 14-12 18 24z" fill="#8ba069"/>
<path d="M392 226q0-24 24-24h170v104H392z" fill="#4c6366"/><path d="M380 250h34v66h-34zM392 276h210v40H392z" fill="#3b4f52"/><path d="M440 214h56v50h-56z" fill="#e6b647"/>
<path d="M545 92h44l16 52h-76z" fill="#f1e2bd"/><path d="M564 144h6v66h-6z" fill="#3a2a20"/>`,
paisaje:()=>DEFS+`<path d="M-100-100H700V400H-100z" fill="url(#gs)"/><path d="M-60 250L70 110L150 180L262 60L380 190L450 130L660 260z" fill="#8d95a8"/><path d="M262 60L380 190L450 130L660 260H330L290 150z" fill="#616a80"/><path d="M262 60l-46 50 22 4 18-12 16 22 26-2 12 6z" fill="#fff"/>
<path d="M-100 232Q120 200 300 236T700 222V500H-100z" fill="#5f7d5d"/><path d="M-100 262Q220 236 700 268V330H-100z" fill="#6f9db0"/><path d="M120 276h150M330 290h180M20 296h90" stroke="#d8f0f2" stroke-width="4" stroke-linecap="round"/>`
};
const FRENTE=`<path d="M-100 330Q150 286 330 338T700 318V500H-100z" fill="#566f47"/><path d="M400 348q20-54 74-46 60-8 82 50z" fill="#b9aa98"/><path d="M474 302q60-8 82 50H490z" fill="#85786c"/>${[[60,356],[104,338],[150,366],[206,344],[258,372],[318,360],[370,380]].map(([x,y],i)=>`<path d="M${x} ${y}v34" stroke="#34503c" stroke-width="4"/><circle cx="${x}" cy="${y}" r="13" fill="${i%2?'#e6b647':'#c8513f'}"/><circle cx="${x}" cy="${y}" r="5" fill="#6b2b16"/>`).join('')}`;
const pone=(x,y,s,run)=>`<g transform="translate(${x} ${y})scale(${s})">${nena(run)}</g>`;

// Foto simulada: capas separadas para desenfocar el fondo, mover a la nena, aclarar y sumar ruido.
function foto(box,{fondo='parque',x=300,y=376,s=1.25,run=false}={}){
 const pais=fondo==='paisaje', suj=pais?FRENTE:pone(x,y,s,run), N=9;
 box.innerHTML=`<div class="photo" role="img" aria-label="Foto simulada"><div class="world">${svg(FONDO[fondo]())}${svg(`<g class="suj">${suj}</g>`)}</div><canvas class="noise" width="300" height="200"></canvas></div>`;
 const w=box.querySelector('.world'),g=box.querySelector('.suj'),back=w.firstElementChild,c=box.querySelector('canvas'),k=c.getContext('2d'),im=k.createImageData(300,200);
 for(let i=0;i<im.data.length;i+=4){const v=128+(Math.random()-.5)*250;im.data[i]=v+(Math.random()-.5)*70;im.data[i+1]=v;im.data[i+2]=v+(Math.random()-.5)*90;im.data[i+3]=255}
 k.putImageData(im,0,0);
 const api={el:box.firstElementChild,set({blur=0,move=0,ev=0,noise=0}){
  back.style.filter=blur>.3?`blur(${(blur*(w.clientWidth||600)/600).toFixed(1)}px)`:'';back.style.transform=blur>.3?`scale(${1+blur/250})`:'';
  g.innerHTML=move<2?suj:Array.from({length:N},(_,i)=>`<g transform="translate(${((i/(N-1)-.5)*move).toFixed(1)} 0)" opacity="${(1/(i+1)).toFixed(3)}">${suj}</g>`).join('');
  w.style.filter=Math.abs(ev)>.05?`brightness(${(2**(ev*.62)).toFixed(3)})`:'';c.style.opacity=noise}};api.set({});return api;
}
const blurF=n=>26/n, moveT=(d,v=1500)=>Math.min(150,v/d), noiseI=i=>Math.max(0,Math.log2(i/100)/7*.32-.03);
const vel=d=>d>=1?`1/${d}`:`${1/d} s`;
const slider=(id,name,max,val,a,b)=>`<div><label for="${id}"><span>${name}</span><output id="${id}-o" for="${id}"></output></label><input type="range" id="${id}" min="0" max="${max}" step="1" value="${val}"><div class="ends"><span>${a}</span><span>${b}</span></div></div>`;
const wire=(root,id,vals,fmt,cb)=>{const r=root.querySelector('#'+id),o=root.querySelector(`#${id}-o`);const R=/^(F?[\d.,]+( ?(mm|cm|m|K))?|1\/\d+|ISO \d+|∞)$/,T=vals.map(fmt);
 if(vals.length>2&&vals.length<=11&&T.every(x=>R.test(x))){const e=r.parentNode.querySelector('.ends'),n=vals.length;r.insertAdjacentHTML('afterend',`<div class="marcas" aria-hidden="true">${T.map((x,i)=>`<span class="${n>7&&i%2&&i<n-1||n>7&&n%2===0&&i===n-2?'sec':''}" style="left:calc(14px + ${i/(n-1)} * (100% - 28px))">${x.replace(/^ISO |^F| (mm|K)$/g,'')}</span>`).join('')}</div>`);if(e&&(!e.textContent||/\d/.test(e.textContent)))e.remove()}
 const f=()=>{const v=vals[+r.value];r.style.setProperty('--p',r.value/r.max);o.textContent=fmt(v);r.setAttribute('aria-valuetext',fmt(v));cb(v)};r.addEventListener('input',f);return f};

const PARTES={
 lente:['Lente','Los vidrios juntan la luz y la enfocan sobre el sensor. Fijate que la imagen llega dada vuelta: la cámara la endereza.'],
 diafragma:['Diafragma','Láminas que abren o cierran el agujero. Eso es la apertura, el número F.'],
 obturador:['Obturador','Una cortina que controla cuánto tiempo recibe luz el sensor: 1/250 de segundo, por ejemplo.'],
 sensor:['Sensor','Mide la luz con 33 millones de puntitos. Es lo que antes hacía la película.'],
 visor:['Visor y pantalla','Te muestran en vivo lo que ve el sensor. En esta cámara no hay espejo.']};
function camaraSVG(on){const c=k=>`class="part${on&&on!==k?' off':''}" data-p="${k}"`;
 return `<svg class="cam" viewBox="0 0 820 440" role="img" aria-label="Corte de una cámara: la luz va de la nena al lente, al diafragma, al obturador y al sensor">
<defs><linearGradient id="cu" x2="0" y2="1"><stop stop-color="#55565b"/><stop offset=".12" stop-color="#323338"/><stop offset="1" stop-color="#1b1c1f"/></linearGradient><linearGradient id="ba" x2="0" y2="1"><stop stop-color="#1f2023"/><stop offset=".08" stop-color="#6a6c72"/><stop offset=".22" stop-color="#3a3b40"/><stop offset=".85" stop-color="#232427"/><stop offset="1" stop-color="#101113"/></linearGradient><linearGradient id="vi" x2="1" y2="1"><stop stop-color="#e4f2fb"/><stop offset=".45" stop-color="#86b4d4"/><stop offset="1" stop-color="#8b7cc0"/></linearGradient><linearGradient id="se" x2="0" y2="1"><stop stop-color="#6fd0c0"/><stop offset=".5" stop-color="#8f9ee0"/><stop offset="1" stop-color="#d087b0"/></linearGradient></defs>
<g transform="translate(74 330)scale(.92)">${nena(false)}</g>
<path d="M474 88L498 50q4-6 12-6h86q8 0 12 6l24 38z" fill="url(#cu)"/><path d="M430 86H718q24 0 24 24V320q0 24-24 24H430z" fill="url(#cu)"/><path d="M430 130H742v2H430z" fill="#000" opacity=".25"/><path d="M446 104H700V326H446z" fill="#08080a"/>
<path d="M236 122H400l30 12V322l-30 12H236q-12 0-12-12V134q0-12 12-12z" fill="url(#ba)"/><path d="M236 142H430V288H236z" fill="#08080a"/>
<path d="M256 122h112v14H256zM256 306h112v14H256z" fill="#111214"/><path d="M256 129h112M256 313h112" stroke="#5b5d63" stroke-width="14" stroke-dasharray="3 5"/><path d="M392 124h5v16h-5zM392 304h5v28h-5z" fill="#e0392b"/>
<g fill="none" stroke="#ffe9b0" stroke-width="3"><path class="ray" d="M80 136L262 160L388 215L604 262"/><path class="ray" d="M80 136L262 215L388 215L604 262" opacity=".55"/><path class="ray" d="M80 318L262 270L388 215L604 166"/><path class="ray" d="M80 318L262 215L388 215L604 166" opacity=".55"/></g>
<g ${c('lente')}><path d="M262 146q26 69 0 138q-24-69 0-138z" fill="url(#vi)" opacity=".9"/><path d="M318 152q-20 63 0 126h12q-18-63 0-126z" fill="url(#vi)" opacity=".8"/><path d="M256 168q-9 42-1 84" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M232 128H350V302H232z" fill="transparent"/></g>
<g ${c('diafragma')}><path d="M383 144h10v52l-5 8-5-8zM383 286h10v-52l-5-8-5 8z" fill="#d7d9de"/><path d="M360 130h56v170h-56z" fill="transparent"/></g>
<g ${c('obturador')}><path class="shut" d="M561 132h8V298h-8z" fill="#e0392b"/><path d="M536 110h48v210h-48z" fill="transparent"/></g>
<g ${c('sensor')}><path d="M604 146h12V284h-12z" fill="url(#se)"/><path d="M616 154h9V276h-9z" fill="#3f6f63"/><path d="M590 120h50v190h-50z" fill="transparent"/></g>
<g ${c('visor')}><path d="M604 52h36v30h-36z" fill="#85888f"/><path d="M632 56h8v22h-8z" fill="#cfe3f2"/><path d="M742 124h14V292h-14z" fill="#85888f"/><path d="M752 130h5v156h-5z" fill="#cfe3f2"/><path d="M730 110h60v200h-60zM596 36h60v50h-60z" fill="transparent"/></g>
<path d="M448 74h36q3 0 3 4v8h-42v-8q0-4 3-4z" fill="#8d9097"/>
<g fill="currentColor"><text x="252" y="98">Lente</text><text x="424" y="376" text-anchor="end">Diafragma</text><text x="592" y="380" text-anchor="end">Obturador</text><text x="618" y="424" text-anchor="middle">Sensor</text><text x="652" y="68">Visor</text><text x="814" y="380" text-anchor="end">Pantalla</text></g>
<g stroke="currentColor" stroke-width="1.5" opacity=".6" fill="none"><path d="M388 346V292M565 352V302M614 396L611 290M750 352V298"/></g></svg>`}
// Frente de un lente. a: apertura del diafragma, de 0 a 1.
const irisSVG=a=>{const p=(r,t)=>(200+r*Math.cos(t)).toFixed(1)+' '+(200+r*Math.sin(t)).toFixed(1),N=9,T=2*Math.PI/N,r=Math.max(.5,34+a*54),g=(1-a)*.5,I=[...Array(N).keys()];
 return I.map(i=>`<path d="M${p(r,i*T+g)}L${p(96,i*T+.9+g)}A96 96 0 0 1 ${p(96,i*T+T+.9+g)}L${p(r,i*T+T+g)}z" fill="${['#303238','#26272c','#393b42'][i%3]}" stroke="#0d0d10" stroke-width="1.2"/>`).join('')+`<path d="M${I.map(i=>p(r,i*T+g)).join('L')}z" fill="url(#l4)"/>`};
function lenteSVG(a){
 return `<svg class="len" viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="l1" x2="1" y2="1"><stop stop-color="#74767d"/><stop offset=".3" stop-color="#2a2b2f"/><stop offset=".7" stop-color="#151618"/><stop offset="1" stop-color="#4a4b51"/></linearGradient><linearGradient id="l2" x2="1" y2="1"><stop stop-color="#0c0c0e"/><stop offset="1" stop-color="#3a3b40"/></linearGradient><radialGradient id="l3" cx=".38" cy=".32" r=".8"><stop stop-color="#5b6ea8"/><stop offset=".45" stop-color="#2b2a5c"/><stop offset="1" stop-color="#0a0a14"/></radialGradient><radialGradient id="l4" cx=".4" cy=".35"><stop stop-color="#fff6df"/><stop offset=".6" stop-color="#e9c99a"/><stop offset="1" stop-color="#a87a5c"/></radialGradient><linearGradient id="l5" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><path id="lt" d="M200 200m-139 0a139 139 0 1 1 278 0a139 139 0 1 1-278 0"/></defs>
<circle cx="200" cy="200" r="196" fill="url(#l1)"/><circle cx="200" cy="200" r="188" fill="none" stroke="#08080a" stroke-width="13" stroke-dasharray="4 4.2"/><circle cx="200" cy="200" r="178" fill="#17181a"/><circle cx="200" cy="200" r="172" fill="none" stroke="#e0392b" stroke-width="3"/><circle cx="200" cy="200" r="166" fill="url(#l2)"/><circle cx="200" cy="200" r="158" fill="#121315"/>
<text fill="#c9cbd1" font-size="13" font-weight="600" letter-spacing="2.5"><textPath href="#lt" startOffset="13%">35 mm   1:1.8   ⌀ 67 mm</textPath></text>
<circle cx="200" cy="200" r="130" fill="url(#l1)"/><circle cx="200" cy="200" r="124" fill="#08080c"/><circle cx="200" cy="200" r="118" fill="url(#l3)"/>
<circle cx="200" cy="200" r="96" fill="#1d1e22"/><g class="iris">${irisSVG(a)}</g>
<circle cx="200" cy="200" r="118" fill="#3b3f9a" opacity=".16"/><path d="M104 168Q124 96 200 88Q258 86 290 122Q236 104 190 122Q134 142 104 168z" fill="url(#l5)"/><ellipse cx="252" cy="262" rx="30" ry="17" fill="#c05fa8" opacity=".3" transform="rotate(-42 252 262)"/><ellipse cx="150" cy="150" rx="17" ry="10" fill="#8fe0d8" opacity=".35" transform="rotate(-42 150 150)"/><circle cx="270" cy="282" r="6" fill="#fff" opacity=".35"/></svg>`}

const SIM={
camara(b){let on='lente';
 b.innerHTML=`<div id="cv"></div><div class="ctl"><div class="chips">${Object.entries(PARTES).map(([k,v])=>`<button data-p="${k}">${v[0]}</button>`).join('')}</div><p class="say" aria-live="polite"></p><div class="row"><button class="btn" id="disparar">Disparar</button><span id="click" aria-live="polite"></span></div></div>`;
 const d=()=>{b.querySelector('#cv').innerHTML=camaraSVG(on);b.querySelectorAll('.chips button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.p===on));b.querySelector('.say').innerHTML=`<b>${PARTES[on][0]}.</b> ${PARTES[on][1]}`};
 b.addEventListener('click',e=>{const p=e.target.closest('[data-p]');if(p){on=p.dataset.p;d()}});
 b.querySelector('#disparar').onclick=()=>{const c=b.querySelector('.cam');c.classList.remove('shoot');void c.getBoundingClientRect();c.classList.add('shoot');b.querySelector('#click').textContent='Clic. El obturador se abrió, el sensor recibió la luz y se cerró.'};d()},
sensor(b){const v=[12,20,32,50,80,130,220,600];
 b.innerHTML=`<div class="photo"><canvas width="600" height="400" role="img" aria-label="La misma foto con distinta cantidad de píxeles"></canvas></div><div class="ctl">${slider('px','Píxeles',7,2,'Pocos','Muchos')}<p class="say" aria-live="polite"></p></div>
 <svg class="sizes" viewBox="0 0 600 250" role="img" aria-label="Tamaños de sensor comparados"><path d="M10 40h270v180H10z" fill="#e0392b"/><path d="M318 103h176v117H318z" fill="#8a8d95"/><path d="M516 165h74v55h-74z" fill="#4d4f55"/><text x="10" y="26">Full frame</text><text x="318" y="90">APS-C</text><text x="510" y="152">iPhone</text></svg><p class="ctl">Tamaño relativo de los sensores. El del iPhone es aproximado.</p>`;
 const c=b.querySelector('canvas'),k=c.getContext('2d'),t=document.createElement('canvas'),img=new Image();let n=32;
 const d=()=>{if(!img.naturalWidth)return;t.width=n;t.height=Math.round(n*2/3);const q=t.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(img,0,0,t.width,t.height);k.imageSmoothingEnabled=false;k.drawImage(t,0,0,600,400)};
 img.onload=d;img.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">${FONDO.parque()}${pone(300,440,1.7,false)}</svg>`);
 wire(b,'px',v,x=>(x*Math.round(x*2/3)).toLocaleString('es-AR'),x=>{n=x;d();b.querySelector('.say').innerHTML=x<60?'Se ven los cuadraditos. Cada uno es un píxel, con un solo color.':x<200?'Ya reconocés la cara. Más píxeles, más detalle.':'<b>Parece continua.</b> Tu cámara usa unos 33 millones: muchísimos más que esta imagen.'})()},
lente(b){b.innerHTML=`<div id="f"></div><div class="ctl">${slider('mm','Distancia focal',50,0,'20 mm, entra mucho','70 mm, cerrado')}<p class="say" aria-live="polite"></p></div>`;
 const f=foto(b.querySelector('#f'),{x:300,y:330,s:.42}),w=b.querySelector('.world');w.style.transformOrigin='50% 66%';
 wire(b,'mm',Array.from({length:51},(_,i)=>20+i),x=>x+' mm',x=>{w.style.transform=`scale(${x/20})`;b.querySelector('.say').innerHTML=x<29?'<b>Ciudad y paisaje.</b> Ella se ve chica y el lugar es protagonista.':x<46?'<b>Escena familiar.</b> Se ve a la persona y dónde está.':x<60?'<b>Natural.</b> La persona ya domina la foto.':'<b>Retrato.</b> Queda poco fondo que distraiga. Desde el mismo lugar, entra mucha menos escena.'})()},
pantalla(b){const z=[['A',3,4,'modo','El modo de disparo: prioridad de apertura.'],['1/250',3,78,'velocidad','El tiempo que dura la foto.'],['F4.0',27,78,'apertura','El tamaño del agujero del lente.'],['±0.0',48,78,'compensación','Para pedir una foto más clara o más oscura.'],['ISO 800',69,78,'ISO','Cuánto se aclara la señal.'],['AF-C',3,24,'modo de foco','Autofoco continuo: sigue a quien se mueve.'],['87%',86,4,'batería','Lo que queda de carga.']];
 let i=0;const orden=[2,1,4,0,5,3,6];
 b.innerHTML=`<div class="lcd"><div id="f"></div><div class="hud">${z.map((a,j)=>`<button data-i="${j}" style="left:${a[1]}%;top:${a[2]}%">${a[0]}</button>`).join('')}</div></div><div class="ctl"><p class="say" aria-live="polite"></p><p>Esquema simplificado. En tu cámara la ubicación puede variar.</p></div>`;
 const f=foto(b.querySelector('#f'),{s:1.3});f.set({blur:5});
 const s=b.querySelector('.say'),ask=()=>i<orden.length?`Tocá en la pantalla dónde dice <b>${z[orden[i]][3]}</b>.`:'<b>Listo.</b> Ya sabés leer la pantalla. Tocá cualquier dato para repasarlo.';s.innerHTML=ask();
 b.querySelector('.hud').onclick=e=>{const t=e.target.closest('button');if(!t)return;const j=+t.dataset.i;b.querySelectorAll('.miss').forEach(x=>x.classList.remove('miss'));
  if(i>=orden.length){s.innerHTML=`<b>${z[j][0]}</b>: ${z[j][3]}. ${z[j][4]}`;return}
  if(j===orden[i]){t.classList.add('hit');i++;s.innerHTML=`Bien. ${z[j][4]}<br>${ask()}`}else{t.classList.add('miss');s.innerHTML=`Ese es: ${z[j][3]}. ${ask()}`}}},
exposicion(b){const v=[-3,-2,-1,0,1,2,3],base=[2,4,7,10,13,15,16,18,21,25,28,30,29,26,24,23,25,28,29,26,21,16,12,9,6,4,3,2,1,1];
 b.innerHTML=`<div id="f"></div><div class="ctl">${slider('ev','Exposición',6,3,'Más oscura','Más clara')}<div class="hist" role="img" aria-label="Histograma"></div><div class="ends" style="margin:0"><span>Negros</span><span>Histograma</span><span>Blancos</span></div><p class="say" aria-live="polite"></p></div>`;
 const f=foto(b.querySelector('#f'));
 wire(b,'ev',v,x=>(x>0?'+':'')+x+(Math.abs(x)===1?' paso':' pasos'),x=>{f.set({ev:x});const h=base.map(()=>0);base.forEach((n,i)=>h[Math.max(0,Math.min(29,i+x*5))]+=n);
  b.querySelector('.hist').innerHTML=h.map((n,i)=>`<i class="${(i===0||i===29)&&n>30?'x':''}" style="height:${Math.min(100,n*2.2)}%"></i>`).join('');
  b.querySelector('.say').innerHTML=x<-1?'<b>Subexpuesta.</b> Las sombras se amontonan en el negro.':x>1?'<b>Sobreexpuesta.</b> El cielo se quemó: es blanco sin detalle.':x===0?'<b>Equilibrada.</b> Hay detalle en las sombras y en el cielo.':x<0?'Un poco oscura. Protege el cielo y se puede aclarar después.':'Un poco clara. Queda bien en retratos, si el cielo no importa.'})()},
apertura(b){const v=[1.8,2.8,4,5.6,8,11,16,22];
 b.innerHTML=`<div id="f"></div><div class="ctl"><div class="row" style="flex-wrap:nowrap"><svg id="iris" viewBox="0 0 120 120" width="96" height="96" style="flex:none" role="img" aria-label="Agujero del lente"></svg><div style="flex:1">${slider('fn','Apertura',7,2,'Muy abierto','Muy cerrado')}</div></div><p class="say" aria-live="polite"></p></div>`;
 const f=foto(b.querySelector('#f'),{x:250,y:560,s:2});
 wire(b,'fn',v,x=>'F'+x,x=>{f.set({blur:blurF(x)});const r=46*1.8/x;b.querySelector('#iris').innerHTML=`<circle cx="60" cy="60" r="56" fill="#4d4f55"/><circle cx="60" cy="60" r="50" fill="#26272b"/>${Array.from({length:7},(_,i)=>`<path d="M60 10L60 60" stroke="#5f6168" stroke-width="2" transform="rotate(${i*51.43} 60 60)translate(${r*.7} 0)"/>`).join('')}<polygon points="${Array.from({length:7},(_,i)=>{const a=i*2*Math.PI/7;return (60+r*Math.cos(a)).toFixed(1)+','+(60+r*Math.sin(a)).toFixed(1)}).join(' ')}" fill="#fff1cf"/>`;
  b.querySelector('.say').innerHTML=x<4?`<b>Tu lente no llega a F${x}.</b> Lo logran lentes fijos luminosos, como un 35 mm f/1.8.`:x===4?'<b>Lo más abierto de tu 20-70.</b> Fondo suave: ideal para retratos.':x<11?'<b>Más fondo reconocible.</b> Entra menos luz que a F4. F8 va muy bien en ciudad y paisaje.':'<b>Casi todo nítido,</b> pero entra muy poca luz. Suele pedir ISO alto o trípode.'})()},
velocidad(b){const v=[8,15,30,60,125,250,500,1000,2000];
 b.innerHTML=`<div id="f"></div><div class="ctl">${slider('sp','Velocidad',8,3,'Lenta','Rápida')}<p class="say" aria-live="polite"></p></div>`;
 const f=foto(b.querySelector('#f'),{run:true});f.set({});
 wire(b,'sp',v,vel,x=>{f.set({move:moveT(x),blur:4});b.querySelector('.say').innerHTML=x<60?'<b>Muy movida.</b> Mientras el sensor recibía luz, ella avanzó bastante.':x<250?'<b>Todavía movida.</b> El fondo está quieto, pero ella no.':x<500?'<b>Casi.</b> Alcanza si camina, pero corriendo se nota en manos y pies.':x<1000?'<b>Casi congelada.</b> Es un buen mínimo. Si salta o pasa muy cerca, subí a 1/1000.':'<b>Congelada.</b> El tiempo es tan corto que casi no llegó a moverse.'})()},
iso(b){const v=[100,200,400,800,1600,3200,6400,12800,25600,51200];
 b.innerHTML=`<div id="f"></div><div class="ctl">${slider('is','ISO',9,1,'Limpio','Con ruido')}<p class="say" aria-live="polite"></p></div>`;
 const f=foto(b.querySelector('#f'),{fondo:'casa',s:1.3});
 wire(b,'is',v,x=>'ISO '+x,x=>{f.set({ev:Math.min(1.3,(Math.log2(x/100)-5)*.75),noise:noiseI(x),blur:2});b.querySelector('.say').innerHTML=(x<800?'<b>Oscura.</b> De noche en casa, este ISO no alcanza.':x<=6400?'<b>Buen equilibrio.</b> La foto se aclara y el ruido es tolerable.':x===12800?'<b>Un buen límite.</b> Ruido visible, foto rescatable.':'<b>Demasiado.</b> Clara de más y con mucho ruido.')+' El ruido está exagerado para que lo notes.'})()},
triangulo(b){const E=[
 {n:'Corre en la plaza',f:{run:true},ev:14,d:'Tarde de sol. Congelá a la nena y que la luz quede bien.',ok:(n,t)=>t>=500||'Se mueve: usá 1/500 o más rápido.',run:1},
 {n:'Retrato en casa',f:{fondo:'casa',s:1.4},ev:7,d:'Luz de ventana. Fondo suave, sin que salga movida.',ok:(n,t)=>n>5.6?'El fondo quedó muy marcado: probá F4 o F5.6.':t>=125||'Con menos de 1/125 un gesto la deja movida.',run:.35},
 {n:'Montañas y lago',f:{fondo:'paisaje'},ev:13,d:'Querés nítidas las flores y las montañas, con poco ruido.',ok:(n,t,i)=>n<8?'Las montañas se ven blandas: cerrá a F8 o más.':t<60?'A pulso, no bajes de 1/60.':i<=800||'Hay luz de sobra: bajá el ISO.',run:0}];
 const Ns=[4,5.6,8,11,16,22],Ts=[30,60,125,250,500,1000,2000],Is=[100,200,400,800,1600,3200,6400,12800];let e=0,f;
 b.innerHTML=`<div class="chips ctl" style="display:flex">${E.map((x,i)=>`<button data-e="${i}">${x.n}</button>`).join('')}</div><div id="f"></div><div class="ctl"><p id="des"></p>${slider('tn','Apertura',5,2,'F4','F22')}${slider('tt','Velocidad',6,1,'1/30','1/2000')}${slider('ti','ISO',7,3,'100','12800')}<p class="say" aria-live="polite"></p></div>`;
 const g=id=>+b.querySelector('#'+id).value;
 const d=()=>{const n=Ns[g('tn')],t=Ts[g('tt')],i=Is[g('ti')],x=E[e];
  // pasos respecto de la exposición correcta; F nominales redondeados al paso exacto
  const ev=x.ev-(g('tn')+4)-Math.round(Math.log2(t))+g('ti');
  f.set({ev:Math.max(-4,Math.min(3,ev)),blur:blurF(n),move:x.run?moveT(t,1500*x.run):0,noise:noiseI(i)});
  const r=x.ok(n,t,i);b.querySelector('.say').innerHTML=Math.abs(ev)>1?`<b>${ev>0?'Muy clara':'Muy oscura'}: ${Math.abs(ev)} pasos.</b> ${ev>0?'Bajá el ISO, cerrá la apertura o usá menos tiempo.':'Subí el ISO, abrí la apertura o usá más tiempo.'}`:r===true?`<b>Lograda.</b> F${n}, 1/${t}, ISO ${i}. ${ev?'Quedó a un paso de la luz justa, y se corrige fácil.':'La luz está justa.'}`:`<b>La luz está bien.</b> ${r}`};
 const fs=[wire(b,'tn',Ns,x=>'F'+x,d),wire(b,'tt',Ts,vel,d),wire(b,'ti',Is,x=>'ISO '+x,d)];
 const pick=i=>{e=i;f=foto(b.querySelector('#f'),E[i].f);b.querySelector('#des').textContent=E[i].d;b.querySelectorAll('[data-e]').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));fs.forEach(q=>q())};
 b.addEventListener('click',q=>{const c=q.target.closest('[data-e]');if(c)pick(+c.dataset.e)});pick(0)}
};
