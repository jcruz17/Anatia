// Simulador de profundidad de campo. Fórmulas estándar; círculo de confusión de 0,03 mm en full frame.
{
const {cuadro,pon,adulto}=DIBUJO;
const D=[.5,.7,1,1.5,2,2.5,3,4,5,7,10],F=[20,24,28,35,50,70,85,135,200],A=[1.4,1.8,2.8,4,5.6,8,11,16,22],B=[.5,1,2,3,5,8,15,30];
const SEN=[['Full frame',1],['APS-C',1.5],['Teléfono',3.5]];
// nombre, sensor, distancia, milímetros, apertura, fondo
const PRE=[['Retrato',0,2,70,4,8],['En casa',0,1.5,35,4,2],['Grupo',0,4,35,5.6,3],['Paisaje',0,5,24,8,30],['Detalle',0,.5,70,4,1],['Lente 50 mm f/1.8',0,2,50,1.8,8],['Teléfono',2,1.5,24,1.8,5]];
const lim2=x=>x===Infinity?'Infinito':x<.995?(x*100).toLocaleString('es',{maximumFractionDigits:x<.1||Math.abs(x-.5)<.1?1:0})+' cm':x.toLocaleString('es',{minimumFractionDigits:x<10?2:1,maximumFractionDigits:x<10?2:1})+' m';
const m=x=>x===Infinity?'∞':x<1?(x*100).toLocaleString('es',{maximumFractionDigits:x<.1?1:0})+' cm':x.toLocaleString('es',{maximumFractionDigits:x<10?2:0})+' m';
function calculo(d,mm,n,crop){const f=mm/crop,c=.03/crop,s=d*1000,H=f*f/(n*c)+f,a=s*(H-f)/(H+s-2*f),z=s<H?s*(H-f)/(H-s):Infinity;return{a:a/1000,z:z>1e6?Infinity:z/1000,t:z>1e6?Infinity:(z-a)/1000}}
const fotografo='<circle cx="4" cy="-160" r="12"/><path d="M-14-136Q0-148 13-137L12-86H-14Z"/><path d="M4-90L18-48L10-5M-6-90L-14-46L-32-5" stroke-width="17"/><path d="M4-130L24-112L27-146" stroke-width="11"/><path d="M4-7h18q6 1 6 7H1zM-39-7h16q6 1 6 7h-24z"/><path d="M16-163h13v18H16zM28-161h17v13H28z"/>';
const persona='<circle cx="-1" cy="-156" r="12"/><path d="M-8-168Q14-174 15-152Q15-138 18-128Q4-124 4-140Z"/><path d="M-13-134Q0-146 14-134L16-84H-14Z"/><path d="M-5-90L-6-6M8-90L10-6" stroke-width="15"/><path d="M-4-128L-15-104L-26-88" stroke-width="10"/><path d="M-20 0q0-7 7-7H2v7zM-3 0q0-7 7-7h14v7z"/>';
function escena(v,r){const R=Math.max(3.8,v.d*1.55),e=510/R,k=e/100,y=262,ox=56,lx=ox+45*k,sx=lx+v.d*e,ly=y-154*k,ang=Math.atan(12/v.f),x=q=>Math.min(620,lx+q*e),L=620-lx,fx=lx+(v.d+v.b)*e,x1=x(r.a),x2=r.z===Infinity?620:x(r.z),an=Math.max(3,x2-x1),lado=Math.min(sx,520);
 const pers=`<g transform="translate(${sx} ${y})scale(${k})" stroke-linecap="round" stroke-linejoin="round">${persona}</g>`;
 return `<svg viewBox="0 0 600 300" class="esc" role="img" aria-label="Vista de costado: persona a ${m(v.d)}, zona nítida desde ${m(r.a)} hasta ${m(r.z)}"><defs><clipPath id="zn"><path d="M${x1} 0h${an}v300h-${an}z"/></clipPath><linearGradient id="cono"><stop stop-color="#fff" stop-opacity=".26"/><stop offset="1" stop-color="#fff" stop-opacity=".07"/></linearGradient></defs>
<path d="M${lx} ${ly}L${lx+L} ${ly-L*Math.tan(ang)}V${ly+L*Math.tan(ang)}Z" fill="url(#cono)"/>
<path d="M${x1} 0h${an}V${y}h-${an}z" fill="#ff4b3a" opacity=".3"/><path d="M${x1} 0V${y}${r.z===Infinity?'':`M${x1+an} 0V${y}`}" stroke="#ff6a5a" stroke-width="1.5"/>
${fx<590?`<g transform="translate(${fx} ${y})scale(${k})" fill="#6d7079"><path d="M-9 0L-5-150H5L9 0z"/><circle cy="-210" r="78"/><circle cx="-46" cy="-170" r="52"/><circle cx="46" cy="-165" r="54"/></g>`:''}
<path d="M0 ${y}H600" stroke="#55575e" stroke-width="1.5"/>
<g fill="#c9cbd2" stroke="#c9cbd2" stroke-width="0" transform="translate(${ox} ${y})scale(${k})" stroke-linecap="round" stroke-linejoin="round">${fotografo}</g>
<g fill="#85888f" stroke="#85888f" stroke-width="0">${pers}</g><g fill="#fff" stroke="#fff" stroke-width="0" clip-path="url(#zn)">${pers}</g>
<path d="M${lx} ${y+9}V${y+17}M${lx} ${y+13}H${sx}M${sx} ${y+9}V${y+17}" stroke="#a5a7b0" stroke-width="1.5"/><text x="${(lx+sx)/2}" y="${y+33}" text-anchor="middle">${m(v.d)}</text>
${fx<590?'':`<text x="592" y="${y+33}" text-anchor="end">Fondo a ${m(v.b)} →</text>`}</svg>`}
SIM.campo=b=>{let sen=0;const sl=(id,n,v,i)=>slider(id,n,v.length-1,i,'','');
 b.innerHTML=`<div class="chips tira" role="group" aria-label="Ejemplos">${PRE.map((p,i)=>`<button data-pre="${i}">${p[0]}</button>`).join('')}</div><div id="f"><div class="esc-caja"></div><div class="lect"><div class="photo"></div><dl class="cifras"><div><dt>Desde</dt><dd id="ca"></dd></div><div><dt>Hasta</dt><dd id="cz"></dd></div><div class="tot"><dt>Zona nítida</dt><dd id="ct"></dd></div></dl></div></div>
 <div class="ctl"><p class="say" aria-live="polite"></p>${sl('cd','Distancia a la persona',D,4)}${sl('cf','Distancia focal',F,5)}${sl('cn','Apertura',A,3)}${sl('cb','De la persona al fondo',B,5)}<div class="chips" role="group" aria-label="Sensor">${SEN.map((s,i)=>`<button data-sen="${i}">${s[0]}</button>`).join('')}</div><p>Cálculo para ver una foto a tamaño normal. Si la ampliás mucho, la zona nítida parece más chica. El desenfoque del dibujo es aproximado.</p></div>`;
 const q=s=>b.querySelector(s),g=id=>+q('#'+id).value;
 const d=()=>{const crop=SEN[sen][1],v={d:D[g('cd')],f:F[g('cf')],n:A[g('cn')],b:B[g('cb')]},r=calculo(v.d,v.f,v.n,crop);
  q('.esc-caja').innerHTML=escena(v,r);q('#ca').textContent=lim2(r.a);q('#cz').textContent=lim2(r.z);q('#ct').textContent=lim2(r.t);
  const fr=v.f/crop,cm=fr*fr*v.b/(v.n*v.d*1000*(v.d+v.b)),px=cm/(36/crop)*600,k=v.f/v.d*.0698;
  pintar(q('.photo'),cuadro({fondo:'amplio',blur:Math.min(60,px*.4),bs:v.f/22+.09,suj:pon(adulto(k),300,Math.max(388,140+376*k),k),alt:'Foto que resulta con estos valores'}));
  q('.say').innerHTML=(v.d+v.b<=r.z?'<b>Fondo dentro de la zona nítida.</b> Se va a leer con claridad.':r.t<.1?'<b>Zona mínima.</b> Si enfocás la nariz, los ojos pueden quedar blandos. Enfocá el ojo.':r.t<.5?'<b>Alcanza para una cara.</b> El fondo se separa. Para dos personas, ponelas a la misma distancia de la cámara.':r.t<2?'<b>Alcanza para una o dos filas.</b> El fondo queda fuera de la zona nítida.':'<b>Zona amplia.</b> Entra un grupo, y el fondo todavía queda afuera.')+(crop>1?` Con este sensor, ${v.f} mm es el equivalente: el lente real mide ${Math.round(fr)} mm.`:'');
  b.querySelectorAll('[data-sen]').forEach((x,i)=>x.setAttribute('aria-pressed',i===sen));
  b.querySelectorAll('[data-pre]').forEach((x,i)=>{const p=PRE[i];x.setAttribute('aria-pressed',p[1]===sen&&p[2]===v.d&&p[3]===v.f&&p[4]===v.n&&p[5]===v.b)})};
 let listo=false;const dd=()=>listo&&d(),fs=[wire(b,'cd',D,m,dd),wire(b,'cf',F,x=>x+' mm',dd),wire(b,'cn',A,x=>'F'+x,dd),wire(b,'cb',B,m,dd)];
 b.addEventListener('click',e=>{const s=e.target.closest('[data-sen]'),p=e.target.closest('[data-pre]');if(s){sen=+s.dataset.sen;d()}if(p){const P=PRE[+p.dataset.pre];sen=P[1];listo=false;[['cd',D],['cf',F],['cn',A],['cb',B]].forEach(([id,l],i)=>q('#'+id).value=l.indexOf(P[i+2]));fs.forEach(f=>f());listo=true;d()}});
 fs.forEach(f=>f());listo=true;d()};
SIM.profundidad=SIM.campo;
}
