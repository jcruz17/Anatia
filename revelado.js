// Revelado: aplica sobre los píxeles de una foto ajustes parecidos a los de Lightroom. Es una aproximación para aprender, no el mismo cálculo.
// Todo pasa en el dispositivo. Los valores van como en Lightroom: exposición en pasos; el resto, de −100 a 100 (enfoque y ruido, de 0 a 100).
const REVELADO=(()=>{
const lim=x=>x<0?0:x>1?1:x,aLin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4,aVer=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;
const VER=new Float32Array(4097);for(let i=0;i<4097;i++)VER[i]=aVer(i/4096);
const LIN=new Float32Array(256);for(let i=0;i<256;i++)LIN[i]=aLin(i/255);
const lienzo=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
// Desenfoque de caja en dos pasadas, sobre un plano de un canal.
function caja(a,w,h,r){const t=new Float32Array(a.length),o=new Float32Array(a.length),n=2*r+1;
 for(let y=0;y<h;y++){const f=y*w;let s=0;for(let k=-r;k<=r;k++)s+=a[f+Math.min(w-1,Math.max(0,k))];for(let x=0;x<w;x++){t[f+x]=s/n;s+=a[f+Math.min(w-1,x+r+1)]-a[f+Math.max(0,x-r)]}}
 for(let x=0;x<w;x++){let s=0;for(let k=-r;k<=r;k++)s+=t[Math.min(h-1,Math.max(0,k))*w+x];for(let y=0;y<h;y++){o[y*w+x]=s/n;s+=t[Math.min(h-1,y+r+1)*w+x]-t[Math.max(0,y-r)*w+x]}}
 return o}
// Promedia solo con vecinos parecidos: baja el ruido sin borrar los bordes.
function limpiar(d,w,h){const o=new Uint8ClampedArray(d.length),R=3;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,a=d[i],b=d[i+1],c=d[i+2];let r=0,g=0,l=0,s=0;
 for(let v=-R;v<=R;v++){const q=y+v;if(q<0||q>=h)continue;for(let u=-R;u<=R;u++){const p=x+u;if(p<0||p>=w)continue;const j=(q*w+p)*4,e=(Math.abs(d[j]-a)+Math.abs(d[j+1]-b)+Math.abs(d[j+2]-c))/150;if(e>=1)continue;const k=(1-e)*(1-e);r+=d[j]*k;g+=d[j+1]*k;l+=d[j+2]*k;s+=k}}
 o[i]=r/s;o[i+1]=g/s;o[i+2]=l/s;o[i+3]=255}return o}
// f: {d: píxeles RGBA, w, h, m: máscara 0 a 1}
function preparar(f){const n=f.w*f.h,l=new Float32Array(n);for(let i=0,j=0;i<n;i++,j+=4)l[i]=(f.d[j]*.3+f.d[j+1]*.59+f.d[j+2]*.11)/255;
 f.l=l;f.gr=caja(caja(l,f.w,f.h,Math.round(f.w/28)),f.w,f.h,Math.round(f.w/28));f.fi=caja(l,f.w,f.h,1);f.me=caja(l,f.w,f.h,3);return f}
const CERO={ex:0,co:0,hi:0,sh:0,wh:0,bl:0,te:0,ti:0,vi:0,sa:0,tx:0,cl:0,dh:0,vn:0,en:0,nr:0,giro:0,mex:0,mte:0,msh:0};
function tabla(p){const e=2**(p.ex||0),t=(p.te||0)/100,g=(p.ti||0)/100,k=lim(p.ex||0),R=2**(.75*t+.12*g),G=2**(-.42*g),B=2**(-.95*t+.12*g),N=.3*R+.59*G+.11*B;
 return[R/N,G/N,B/N].map(m=>{const o=new Float32Array(256);for(let i=0;i<256;i++){const x=LIN[i]*e*m,s=x<.6?x:.6+.4*(1-Math.exp(-(x-.6)/.4));o[i]=VER[Math.round(4096*lim(Math.min(1,x)*(1-k)+s*k))]}return o})}
function aplicar(f,q,sal){const p={...CERO,...q},{d,w,h,l,gr,fi,me,m}=f,n=w*h,o=sal||new Uint8ClampedArray(n*4),[TR,TG,TB]=tabla(p),TY=tabla({ex:p.ex})[1];
 const v=k=>p[k]/100,co=v('co'),hi=v('hi'),sh=v('sh'),wh=v('wh'),bl=v('bl'),vi=v('vi'),sa=v('sa'),tx=v('tx'),cl=v('cl'),dh=v('dh')*.36,vn=v('vn'),en=v('en'),nr=v('nr'),nf=Math.min(1,nr*1.6);
 const mex=p.mex/2.2,mt=p.mte/100,ms=p.msh/100,hm=m&&(mex||mt||ms);if(nr&&!f.li)f.li=limpiar(d,w,h);const li=f.li,cx=w/2,cy=h/2,rr=cx*cx+cy*cy;
 for(let i=0,j=0;i<n;i++,j+=4){let a=d[j],b=d[j+1],c=d[j+2];if(nr){a+=(li[j]-a)*nf;b+=(li[j+1]-b)*nf;c+=(li[j+2]-c)*nf}
  let r=TR[a|0],g=TG[b|0],u=TB[c|0];
  if(dh){const A=dh*.86,z=1-dh;r=(r-A)/z;g=(g-A)/z;u=(u-A)/z;if(r<0)r=0;if(g<0)g=0;if(u<0)u=0}
  const Y=r*.3+g*.59+u*.11+1e-4,bs=TY[gr[i]*255|0]*.6+Y*.4;let y=Y;
  if(hm){const k=m[i];if(k){if(mex)y*=2**(mex*k);if(ms){const s=lim(1-bs/.62);y+=ms*k*.42*s*s*(3-2*s)*Math.min(1,.2+y*5)}}}
  if(sh){const s=lim(1-bs/.62);y+=sh*.4*s*s*(3-2*s)*Math.min(1,.15+y*5)}
  let hs=0;if(hi){const s=lim((bs-.42)/.5);y+=hi*.3*s*s*(3-2*s)*(hi>0?1-y*.6:1);if(hi<0)hs=-hi*.5*s}
  if(wh)y*=1+wh*.26*y;if(bl){const s=1-lim(y);y+=bl*.2*s*s*s*s}
  if(co){const t=lim(y);y=co>0?t+(t*t*(3-2*t)-t)*co*1.25:t+(.5-t)*-co*.6}
  if(cl)y+=cl*.75*(l[i]-gr[i])*4*lim(y)*(1-lim(y)*.8);if(tx)y+=tx*1.3*(l[i]-me[i])*(1-(nr?nr*.7:0));if(en)y+=en*1.5*(l[i]-fi[i])*(1-(nr?nr*.8:0));
  if(vn){const X=i%w-cx,Z=(i/w|0)-cy,s=lim(((X*X+Z*Z)/rr-.22)/.78);y*=1+vn*.85*s}
  const k=Math.max(0,y)/Y;r*=k;g*=k;u*=k;
  if(hm&&mt){const q=mt*m[i];r*=1+.24*q;u*=1-.34*q}
  let S=1+sa+hs;if(vi||dh>0){const M=Math.max(r,g,u),N=Math.min(r,g,u),s=M>0?(M-N)/M:0,piel=r>g&&g>u&&s>.15?.4:1;S+=vi*(vi>0?(1-s)*1.25*piel:.8)+(dh>0?dh*.5:0)}
  if(S!==1){const Q=r*.3+g*.59+u*.11;r=Q+(r-Q)*S;g=Q+(g-Q)*S;u=Q+(u-Q)*S}
  o[j]=r*255;o[j+1]=g*255;o[j+2]=u*255;o[j+3]=255}
 return o}
const imagen=n=>new Promise((s,f)=>{const i=new Image();i.onload=()=>s(i);i.onerror=f;i.src=n.includes(':')?n:`img/${n}.webp`});
// Escenas: fondo que cubre 600 × 400, persona [archivo, x, y, escala] y el defecto que hay que corregir (d: toda la foto; ds: solo la persona).
const NENA=['nena',-56.8,-234,113.5,240.9],MUJER=['mujer',-91.4,-406,182.9,418];
const W=720,H=480,guardadas={};
async function escena(e){if(guardadas[e.n])return guardadas[e.n];const [fo,su]=await Promise.all([imagen(e.f),e.s?imagen(e.s[0][0]):null]),c=lienzo(W,H),k=c.getContext('2d',{willReadFrequently:true}),z=W/600;
 const dib=(k,s)=>{k.save();if(e.giro){k.translate(W/2,H/2);k.rotate(e.giro*Math.PI/180);k.scale(1.14,1.14);k.translate(-W/2,-H/2)}s();k.restore()};
 const fondo=()=>{const q=Math.max(W/fo.width,H/fo.height),a=fo.width*q,b=fo.height*q;k.imageSmoothingQuality='high';if(e.b){const t=lienzo(W/e.b|0,H/e.b|0),g=t.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(fo,(W-a)/2/e.b,(H-b)*(e.fy??.5)/e.b,a/e.b,b/e.b);k.drawImage(t,0,0,W,H)}else k.drawImage(fo,(W-a)/2,(H-b)*(e.fy??.5),a,b)};
 const per=k=>{const [[,x,y,w,h],px,py,s]=e.s;k.drawImage(su,(px+x*s)*z,(py+y*s)*z,w*s*z,h*s*z)};
 dib(k,fondo);let m=null,base=k.getImageData(0,0,W,H).data;
 if(su){const c2=lienzo(W,H),k2=c2.getContext('2d',{willReadFrequently:true});dib(k2,()=>per(k2));const a=k2.getImageData(0,0,W,H).data;m=new Float32Array(W*H);for(let i=0;i<m.length;i++)m[i]=a[i*4+3]/255;dib(k,()=>per(k));base=k.getImageData(0,0,W,H).data}
 else if(e.cielo){m=new Float32Array(W*H);for(let i=0;i<m.length;i++)m[i]=lim((e.cielo-(i/W|0)/H)/.12)}
 let f=preparar({d:base,w:W,h:H,m});if(e.d||e.ds)f=preparar({d:aplicar(f,{...e.d,...e.ds}),w:W,h:H,m});
 if(e.ruido){let s=7;const az=()=>(s=s*16807%2147483647)/2147483647-.5,d=f.d;for(let i=0;i<d.length;i+=4){const l=(az()+az()+az())*e.ruido;d[i]+=l+(az()+az())*e.ruido*.5;d[i+1]+=l+(az()+az())*e.ruido*.3;d[i+2]+=l+(az()+az())*e.ruido*.6}f=preparar({d,w:W,h:H,m})}
 return guardadas[e.n]=f}
async function propia(archivo){const u=URL.createObjectURL(archivo);try{const i=await imagen(u),q=Math.min(1,W/Math.max(i.naturalWidth,i.naturalHeight)),w=Math.max(2,Math.round(i.naturalWidth*q)),h=Math.max(2,Math.round(i.naturalHeight*q)),c=lienzo(w,h),k=c.getContext('2d',{willReadFrequently:true});k.imageSmoothingQuality='high';k.drawImage(i,0,0,w,h);return preparar({d:k.getImageData(0,0,w,h).data,w,h,m:null})}finally{URL.revokeObjectURL(u)}}
// Máscara radial sobre una foto propia: centro en x, y (0 a 1).
const radial=(f,x,y)=>{const m=new Float32Array(f.w*f.h),R=Math.min(f.w,f.h)*.38;for(let i=0;i<m.length;i++){const s=lim(1.25-Math.hypot(i%f.w-x*f.w,(i/f.w|0)-y*f.h)/R);m[i]=s*s*(3-2*s)}f.m=m};
return{CERO,aplicar,escena,propia,radial,lienzo,NENA,MUJER}})();
