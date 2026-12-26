// Simulador de luz: la misma persona, iluminada desde donde esté la ventana, el árbol o la lámpara.
// img/cara-luz.webp guarda el relieve aproximado de la cara: hacia dónde mira cada punto (R, G) y cuánto sale (B).
const LUZ=(()=>{
const N=256,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),lado=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const imagen=n=>new Promise((s,f)=>{const i=new Image();i.onload=()=>s(i);i.onerror=f;i.src=`img/${n}.webp`});
let listo;const cargar=()=>listo??=Promise.all([imagen('cara'),imagen('cara-luz')]).then(([cara,rel])=>{
 const c=lado(N),k=c.getContext('2d',{willReadFrequently:true});k.drawImage(rel,0,0);const d=k.getImageData(0,0,N,N).data;k.clearRect(0,0,N,N);k.drawImage(cara,0,0,N,N);const a=k.getImageData(0,0,N,N).data;
 const nx=new Float32Array(N*N),ny=nx.slice(),nz=nx.slice(),h=nx.slice(),al=nx.slice();
 for(let i=0;i<N*N;i++){nx[i]=(d[i*4]-128)/127;ny[i]=(d[i*4+1]-128)/127;nz[i]=Math.sqrt(Math.max(.02,1-nx[i]**2-ny[i]**2));h[i]=d[i*4+2]/255*80;al[i]=a[i*4+3]/255}
 // Borde: cuánto falta de silueta alrededor de cada punto. Es donde pega la luz de atrás.
 const bo=borrar(al,9);for(let i=0;i<N*N;i++)bo[i]=lim((1-bo[i])*2.2,0,1);
 return{cara,nx,ny,nz,h,al,bo}}).catch(e=>{listo=null;throw e});
function borrar(s,r){r=Math.round(r);if(r<1)return s;let a=s,b;for(const [p,q] of [[1,N],[N,1]]){b=new Float32Array(N*N);for(let j=0;j<N;j++){let t=0;for(let i=-r;i<=r;i++)t+=a[j*q+lim(i,0,N-1)*p];for(let i=0;i<N;i++){b[j*q+i*p]=t/(2*r+1);t+=a[j*q+Math.min(N-1,i+r+1)*p]-a[j*q+Math.max(0,i-r)*p]}}a=b}return a}
// az: 0 de frente, + hacia la derecha de la foto, 180 de atrás. el: altura de la luz en grados. suave: 0 a 1.
function iluminar(R,{az,el,suave,amb}){
 const a=az*Math.PI/180,e=Math.min(el,52)*Math.PI/180,lx=Math.sin(a)*Math.cos(e),ly=-Math.sin(e),lz=Math.cos(a)*Math.cos(e),w=suave*.45,hor=Math.hypot(lx,ly);
 let s=new Float32Array(N*N).fill(1);
 if(hor>.05){const ux=lx/hor,uy=ly/hor,sub=lz/hor;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;if(!R.al[i])continue;let m=0;const z=R.h[i];
  for(let t=2;t<58;t+=t<20?2:4){const X=Math.round(x+ux*t),Y=Math.round(y+uy*t);if(X<0||Y<0||X>=N||Y>=N)break;const v=(R.h[Y*N+X]-z-t*sub)/(1+t*(.08+suave*.55));if(v>m)m=v}s[i]=lim(1-m/.55,0,1)}
  s=borrar(borrar(s,1+suave*3),1+suave*2)}
 const f=new Float32Array(N*N),b=new Float32Array(N*N);let sum=0,n=0;
 for(let i=0;i<N*N;i++){const p=R.nx[i]*lx+R.ny[i]*ly;f[i]=lim((p+R.nz[i]*lz+w)/(1+w),0,1)*s[i]*1.05+amb;b[i]=lz<0?-lz*R.bo[i]*lim(p*.9+.5,0,1):0;const x=i%N,y=i/N|0;if(x>98&&x<154&&y>45&&y<115){sum+=f[i];n++}}
 return{f,b,media:sum/n}}
let mapa,brillo;
function pintarCara(cv,R,L,gan,color){mapa??=lado(N);brillo??=lado(N);const put=(c,g)=>{const k=c.getContext('2d'),m=k.createImageData(N,N);for(let i=0;i<N*N;i++){for(let j=0;j<3;j++)m.data[i*4+j]=255*Math.min(1,(g[i]*gan*color[j])**(1/2.2));m.data[i*4+3]=255}k.putImageData(m,0,0)};
 put(mapa,L.f);put(brillo,L.b.map(v=>v*v*.5));const W=cv.width,k=cv.getContext('2d');k.imageSmoothingQuality='high';k.globalCompositeOperation='source-over';k.clearRect(0,0,W,W);k.drawImage(R.cara,0,0,W,W);k.globalCompositeOperation='multiply';k.drawImage(mapa,0,0,W,W);k.globalCompositeOperation='lighter';k.drawImage(brillo,0,0,W,W);k.globalCompositeOperation='destination-in';k.drawImage(R.cara,0,0,W,W);k.globalCompositeOperation='source-over'}
// Un retrato suelto, como imagen, para otras pantallas.
async function retrato(o,gan=1,color=[1,1,1],w=700){const R=await cargar(),c=lado(w);pintarCara(c,R,iluminar(R,o),gan,color);return c.toDataURL('image/webp',.86)}
return{cargar,iluminar,pintarCara,retrato,lim}})();
{
const {cuadro,ruido}=DIBUJO,{lim}=LUZ;
// El cuarto mide 6 × 4 metros, visto desde arriba. iso: el que haría falta a 1 metro con F4 y 1/125. tam: tamaño de la luz.
const F={
 v:{n:'Ventana',x:0,y:2,alto:.25,tam:1.3,iso:320,amb:.1,color:[.97,1,1.03],p:[1.2,2.2],c:[4.2,1.9],reto:'Está de espaldas a la ventana. Movela, o caminá con la cámara, hasta que la luz le dé en diagonal.'},
 a:{n:'Árbol',x:5.2,y:.75,alto:-.1,tam:1.1,iso:5000,amb:.15,color:[1.08,.96,.76],p:[4.35,1.7],c:[2.5,2.7],reto:'El árbol quedó atrás y la cara, oscura. Hacé que ella mire hacia el árbol y acercala.'},
 l:{n:'Lámpara',x:3,y:2,alto:1,tam:.25,iso:1600,amb:.1,color:[1.06,.97,.82],p:[3,2.1],c:[4.9,2.9],reto:'Está justo debajo de la lámpara: mirá los ojos. Sacala de ahí y dejá la luz adelante de ella.'}};
const ISO=[100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800];
const st={s:'v',comp:false,...Object.fromEntries(Object.entries(F).map(([k,f])=>[k,{p:[...f.p],c:[...f.c]}]))};
const ang=(x,y)=>Math.atan2(y,x)*180/Math.PI,giro=a=>((a+540)%360)-180;
function medir(){const f=F[st.s],{p,c}=st[st.s],dx=f.x-p[0],dy=f.y-p[1],d=Math.max(.35,Math.hypot(dx,dy)),v=ang(c[0]-p[0],c[1]-p[1]);
 // Ella mira a la cámara. La derecha de la foto queda a la izquierda de ella.
 const az=giro(v-ang(dx,dy)),el=lim(ang(d,f.alto),-10,80),suave=lim(f.tam/d*(f.tam<.5?.5:.85),.05,1);
 return{f,p,c,d,az,el,suave,caida:(d*d+f.tam**2+(f.alto>.5?f.alto**2:0))/(1+f.tam**2+(f.alto>.5?f.alto**2:0))}}
// Fondo: cada cosa del cuarto se ubica según dónde está la cámara.
function fondo(m,g){const {p,c}=m,vx=p[0]-c[0],vy=p[1]-c[1],V=Math.hypot(vx,vy),en=(x,y,z=0)=>{const a=x-c[0],b=y-c[1],pr=(a*vx+b*vy)/V,la=(-a*vy+b*vx)/V;return pr>V*.8?[300+la/pr*820,225-z/pr*820,820/pr,la/pr]:null};
 const noche=st.s!=='v',luz=noche?.5:.8,br=v=>lim(v*Math.sqrt(g)*luz,0,1.5),col=(r,G,b,k=1)=>`rgb(${[r,G,b].map((x,i)=>Math.round(lim(x*br(k)*m.f.color[i],0,255))).join()})`;let h=`<path d="M-200-200H800V600H-200z" fill="${col(196,184,168,.8)}"/>`;
 const cosas=[];const rect=(x,y,z,w,al,fi,ex='')=>{const q=en(x,y,z);if(q){const k=q[2];cosas.push([k,`<rect x="${(q[0]-w*k/2).toFixed(1)}" y="${(q[1]-al*k/2).toFixed(1)}" width="${(w*k).toFixed(1)}" height="${(al*k).toFixed(1)}" rx="4" fill="${fi}"/>${ex}`])}};
 rect(3.5,0,.35,.9,.65,col(92,104,112));rect(2.1,0,.4,.5,.7,col(150,96,72));rect(3,3.9,-.55,2,.8,col(96,108,122));rect(6,2.6,.1,.95,2.3,col(120,92,66));rect(.3,3.7,-.1,.5,1.2,col(66,92,60));rect(.9,.1,-.2,.7,1.5,col(132,110,86));
 const w=en(0,2,.25);if(w){const [x,y,k]=w,W=1.4*k*Math.max(.35,Math.abs(vx)/V),H=1.6*k,cl=noche?'#1c2438':'#fbfdff',b=noche?1:lim(.8+g*.2,0,1);cosas.push([k,`<g opacity="${b}"><rect x="${x-W*.56}" y="${y-H*.55}" width="${W*1.12}" height="${H*1.1}" fill="${col(214,206,194)}"/><rect x="${x-W/2}" y="${y-H/2}" width="${W}" height="${H}" fill="${cl}"/>${noche?'':`<path d="M${x} ${y-H/2}v${H}M${x-W/2} ${y}h${W}" stroke="#cfd6da" stroke-width="${.05*k}"/>`}</g>`])}
 const a=en(5.2,.75,-.1);if(a){const [x,y,k]=a,W=1.8*k,H=2.3*k,q=st.s==='a'?lim(.75+g*.25,0,1.6):br(.9);cosas.push([k,`<clipPath id="cono"><path d="M${x} ${y-H*.55}L${x+W/2} ${y+H*.45}H${x-W/2}z"/></clipPath><image href="img/arbol.webp" x="${x-W*.7}" y="${y-H*.55}" width="${W*1.4}" height="${H}" preserveAspectRatio="xMidYMid slice" clip-path="url(#cono)" style="filter:brightness(${q.toFixed(2)})"/>${[[0,-.4],[-.1,-.2],[.12,-.12],[-.2,.05],[.05,.08],[.25,.2],[-.3,.3],[-.05,.32],[.36,.4]].map(([i,j])=>`<circle cx="${x+i*W}" cy="${y+j*H}" r="${.035*k}" fill="#ffe2a0" opacity="${st.s==='a'?1:.55}"/>`).join('')}`])}
 if(st.s==='l'){const l=en(3,2,1);if(l)cosas.push([l[2],`<circle cx="${l[0]}" cy="${l[1]}" r="${.2*l[2]}" fill="#fff3d0"/><circle cx="${l[0]}" cy="${l[1]}" r="${.6*l[2]}" fill="#ffd98a" opacity=".3"/>`])}
 return h+cosas.sort((x,y)=>x[0]-y[0]).map(x=>x[1]).join('')}
const enCuadro=m=>{const {f,p,c}=m,vx=p[0]-c[0],vy=p[1]-c[1],a=f.x-c[0],b=f.y-c[1];return st.s!=='l'&&Math.abs(giro(ang(vx,vy)-ang(a,b)))<27&&a*vx+b*vy>vx*vx+vy*vy};
function juicio(m,oscura,iso){const a=Math.abs(m.az),l=st.s==='l',cerca=m.d<(st.s==='v'?1.9:1.5);
 if(l&&m.d<.6)return[0,'De arriba','La lámpara cae sobre la cabeza y mete los ojos y la boca en sombra. Alejala un metro y que mire hacia la luz.'];
 if(l&&a<=78&&m.el>34)return[0,'Todavía muy de arriba','Mirá la sombra debajo de la nariz y del mentón. Con un paso más lejos de la lámpara, la luz entra más de frente.'];
 if(a>125)return[0,'Luz de atrás',oscura?'La cámara cuida el fondo claro y la cara queda oscura. Girá vos: dejá la luz a tu espalda. Si querés la luz atrás, compensá.':'Con la luz atrás se dibuja el borde del pelo, pero la cara recibe poca luz. Sirve si es lo que buscás.'];
 if(a>78)return[0,'Luz de costado','Media cara queda en sombra. Es dramática. Para algo más natural, movete un paso hacia la luz.'];
 if(!cerca)return[0,a<28?'De frente, pero lejos':'Buena dirección, pero lejos',`La luz llega débil${l?'':' y más dura'}: la cámara sube a ISO ${iso}. Acercala.`];
 if(a<28)return[1,'Luz de frente','Pareja y segura: se ven bien los dos ojos y casi no hay sombras. Si la querés con más volumen, correte vos un poco a un costado.'];
 return[2,'Luz en diagonal','Una mejilla más clara, la otra con una sombra suave. Da volumen y queda natural. Esta es la que buscás.']}

SIM.luz=b=>{
 b.innerHTML=`<div class="chips tira" role="group" aria-label="De dónde viene la luz">${Object.entries(F).map(([k,f])=>`<button data-s="${k}">${f.n}</button>`).join('')}</div>
<div id="f"><div class="visor"><div class="photo"><div class="esc2"></div><canvas class="retr" width="900" height="900" role="img" aria-label="Retrato con esta luz"></canvas><div class="grano"></div></div><div class="barra"><span>F4</span><span>1/125</span><span id="lcomp"></span><span id="liso"></span></div></div></div>
<svg class="plano" viewBox="0 0 600 400" role="group" aria-label="El cuarto visto desde arriba"></svg>
<div class="ctl"><p class="say" aria-live="polite"></p><div class="row"><button class="btn sec" id="compe" aria-pressed="false">Compensar +1.7</button><button class="btn sec" id="otra">Reiniciar</button></div><p>Arrastrá a la persona o la cámara. Ella siempre te mira. Las sombras se calculan sobre un relieve aproximado de la cara, y el ISO es orientativo.</p></div>`;
 const q=s=>b.querySelector(s),cv=q('.retr'),pl=q('.plano');let R=null,pend=0,agarra=null;
 const pers=(p,c)=>{const a=ang(c[0]-p[0],c[1]-p[1]);return `<g transform="translate(${p[0]*100} ${p[1]*100})rotate(${a.toFixed(1)})"><ellipse rx="17" ry="33" fill="#b5321f"/><circle cx="2" r="17" fill="#3a2a22"/><path d="M8-14a17 17 0 0 1 0 28q6-14 0-28z" fill="#eec3a2"/><path d="M19-4l7 4-7 4z" fill="#eec3a2"/></g>`};
 function plano(m){const {f,p,c}=m,P=[p[0]*100,p[1]*100],C=[c[0]*100,c[1]*100],v=ang(P[0]-C[0],P[1]-C[1]),on=k=>st.s===k,L=[f.x*100,f.y*100],rad=x=>x*Math.PI/180,D=Math.hypot(P[0]-C[0],P[1]-C[1])+60,pt=a=>`${(C[0]+D*Math.cos(rad(a))).toFixed(1)} ${(C[1]+D*Math.sin(rad(a))).toFixed(1)}`;
  pintar(pl,`<defs><radialGradient id="halo" gradientUnits="userSpaceOnUse" cx="${L[0]}" cy="${L[1]}" r="${on('v')?380:on('a')?230:260}"><stop stop-color="${on('v')?'#dcecff':'#ffd58a'}" stop-opacity=".62"/><stop offset="1" stop-color="${on('v')?'#dcecff':'#ffd58a'}" stop-opacity="0"/></radialGradient></defs>
<rect x="3" y="3" width="594" height="394" rx="8" fill="#222329" stroke="#5c5e67" stroke-width="6"/><rect x="200" y="350" width="200" height="42" rx="10" fill="#34363e"/><rect x="6" y="6" width="588" height="388" fill="url(#halo)"/>
<path d="M4 130V270" stroke="${on('v')?'#fff':'#6d7486'}" stroke-width="10"/><g opacity="${on('a')?1:.5}"><circle cx="520" cy="75" r="50" fill="#2f5138"/><circle cx="520" cy="75" r="30" fill="#3f6b4a"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${520+38*Math.cos(rad(a))}" cy="${75+38*Math.sin(rad(a))}" r="4" fill="#ffd98a"/>`).join('')}</g><circle cx="300" cy="200" r="15" fill="${on('l')?'#ffe9b0':'none'}" stroke="${on('l')?'#fff6dc':'#6d7486'}" stroke-width="4"/>
<path d="M${C[0]} ${C[1]}L${pt(v-13)}L${pt(v+13)}z" fill="#fff" opacity=".09"/>${pers(p,c)}
<g transform="translate(${C[0]} ${C[1]})rotate(${v.toFixed(1)})"><rect x="-16" y="-22" width="26" height="44" rx="6" fill="#f3f3f5"/><rect x="10" y="-11" width="15" height="22" rx="3" fill="#ff5f4d"/></g>
<text x="18" y="120" fill="#d5d7dd">Ventana</text><text x="520" y="150" text-anchor="middle" fill="#d5d7dd">Árbol</text><text x="300" y="180" text-anchor="middle" fill="#d5d7dd">Lámpara</text>
${[['p','Persona',P],['c','Cámara',C]].map(([k,n,z])=>`<circle class="agarre" data-h="${k}" tabindex="0" role="button" aria-label="${n}. Movela con las flechas" cx="${z[0]}" cy="${z[1]}" r="46" fill="transparent"/>`).join('')}`,1)}
 function d(){pend=0;const m=medir();plano(m);b.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===st.s));q('#compe').setAttribute('aria-pressed',st.comp);
  if(!R)return;const L=LUZ.iluminar(R,{az:m.az,el:m.el,suave:m.suave,amb:m.f.amb}),ve=enCuadro(m);
  // La cámara levanta la cara hasta un punto, salvo que la luz esté en cuadro: ahí cuida el fondo.
  let g=lim(.66/L.media,.8,ve?1.05:2.6);if(st.comp)g*=3.2;
  const pide=m.f.iso*m.caida*g,i=ISO.findIndex(x=>x>=pide*.9),iso=i<0?12800:ISO[i],falta=i<0?12800/pide:1;g*=falta;
  LUZ.pintarCara(cv,R,L,g,m.f.color);pintar(q('.esc2'),cuadro({html:fondo(m,g),blur:9,alt:'El cuarto detrás de ella'}));pintar(q('.grano'),ruido(Math.max(0,Math.log2(iso/100)/7*.3-.03)));
  q('#liso').textContent='ISO '+iso;q('#lcomp').textContent=st.comp?'+1.7':'±0.0';const j=juicio(m,L.media*g<.42,iso);q('.say').innerHTML=(tocado?'':m.f.reto+' ')+(tocado?`<b>${j[1]}.</b> ${st.comp&&L.media*g>1.05?'Con la compensación quedó muy clara: sacala.':j[2]}`:'');q('.say').dataset.nota=j[0]}
 let tocado=false;const pedir=()=>{pend||=requestAnimationFrame(d)};
 function mover(k,x,y){const o=st[st.s];x=lim(x,.35,5.65);y=lim(y,.35,3.65);if(k==='p'){const a=x-5.2,e=y-.75,r=Math.hypot(a,e);if(r<.85){x=5.2+a/(r||1)*.85;y=.75+e/(r||1)*.85;if(x>5.65||y<.35)return}}
  const z=o[k==='p'?'c':'p'];if(Math.hypot(x-z[0],y-z[1])<.95)return;o[k]=[x,y];tocado=true;pedir()}
 const pt=v=>{const r=pl.getBoundingClientRect();return[(v.clientX-r.left)/r.width*6,(v.clientY-r.top)/r.height*4]};
 pl.addEventListener('pointerdown',v=>{const h=v.target.closest('[data-h]');if(!h)return;const o=st[st.s],[x,y]=pt(v),ds=z=>Math.hypot(x-o[z][0],y-o[z][1]),k=ds('p')<ds('c')?'p':'c';agarra=[k,o[k][0]-x,o[k][1]-y];v.preventDefault();try{pl.setPointerCapture(v.pointerId)}catch{}});
 pl.addEventListener('pointermove',v=>{if(!agarra)return;const [x,y]=pt(v);mover(agarra[0],x+agarra[1],y+agarra[2])});
 // Mientras se arrastra, la página no se desplaza.
 pl.addEventListener('touchmove',v=>{if(agarra)v.preventDefault()},{passive:false});
 for(const e of ['pointerup','pointercancel'])pl.addEventListener(e,()=>{agarra=null});
 pl.addEventListener('keydown',v=>{const h=v.target.closest('[data-h]'),n={ArrowRight:[.2,0],ArrowLeft:[-.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[v.key];if(h&&n){v.preventDefault();const o=st[st.s][h.dataset.h];mover(h.dataset.h,o[0]+n[0],o[1]+n[1])}});
 b.addEventListener('click',v=>{const t=v.target.closest('button');if(!t)return;if(t.dataset.s){st.s=t.dataset.s;st.comp=false;tocado=false}else if(t.id==='compe'){st.comp=!st.comp;tocado=true}else if(t.id==='otra'){st[st.s]={p:[...F[st.s].p],c:[...F[st.s].c]};st.comp=false;tocado=false}else return;d()});
 d();LUZ.cargar().then(r=>{R=r;d()},()=>{q('.say').textContent='No se pudo cargar la foto. Revisá la conexión y volvé a entrar.'})};
}
