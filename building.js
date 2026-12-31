/* Draws a 19th-century Budapest corner house and returns it as a glTF data address. ring: metres east/north, counter-clockwise; street: number of street walls (first ones). */
function building(o){
const W=2048,H=768,C=256,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');let R=9;const rnd=()=>(R=R*16807%2147483647)/2147483647;
const base=['#d6cfc6','#cfc0a2','#e0ded9','#c6c2ba','#d6cfc6','#4a4f55','#a9664a','#bdb3a0'];
base.forEach((c,i)=>{const x=i*C;g.save();g.beginPath();g.rect(x,0,C,C);g.clip();g.fillStyle=c;g.fillRect(x,0,C,C);
 for(let k=0;k<70;k++){const r=10+rnd()*45;g.fillStyle=rnd()<.5?'rgba(60,50,40,.025)':'rgba(255,255,250,.03)';g.beginPath();g.ellipse(x+rnd()*C,rnd()*C,r*.6,r,0,0,7);g.fill()}
 if(i===3)for(let y=0;y<C;y+=36){g.fillStyle='rgba(50,42,34,.5)';g.fillRect(x,y,C,5);g.fillStyle='rgba(255,255,245,.35)';g.fillRect(x,y+5,C,3)}
 if(i===4||i===5){const q=g.createLinearGradient(x,0,x+90,C);q.addColorStop(0,'#74879a');q.addColorStop(.5,'#3b4752');q.addColorStop(1,'#232a31');g.fillStyle=q;g.fillRect(x,0,C,C);g.fillStyle='rgba(200,215,228,.16)';g.beginPath();g.moveTo(x+30,0);g.lineTo(x+95,0);g.lineTo(x+20,C);g.lineTo(x-40,C);g.fill()}
 if(i===4){g.fillStyle='rgba(225,218,200,.28)';g.fillRect(x+20,80,34,C);g.fillRect(x+C-54,80,34,C);g.fillStyle='#ddd8cb';for(const r of[[0,0,16,C],[C-16,0,16,C],[0,0,C,12],[0,C-14,C,14],[C/2-9,0,18,C],[0,74,C,11]])g.fillRect(x+r[0],r[1],r[2],r[3])}
 if(i===5){g.fillStyle='#33302c';for(const r of[[0,0,9,C],[C-9,0,9,C],[0,58,C,9],[C/2-4,58,8,C],[0,C-26,C,26]])g.fillRect(x+r[0],r[1],r[2],r[3]);g.fillStyle='rgba(255,214,150,.22)';g.fillRect(x+20,90,90,90);g.fillRect(x+146,100,80,100)}
 if(i===6)for(let y=0;y<C;y+=13)for(let k=-1;k<20;k++){const b=rnd();g.fillStyle=`rgb(${135+b*55|0},${72+b*38|0},${50+b*28|0})`;g.fillRect(x+k*14+(y/13%2)*7,y,13,11);g.fillStyle='rgba(30,18,12,.45)';g.fillRect(x+k*14,y+11,14,2)}
 g.restore()});
g.drawImage(cv,0,0,W,C,0,C,W,C);g.drawImage(cv,0,0,W,C,0,2*C,W,C);g.globalCompositeOperation='multiply';g.fillStyle='rgb(158,172,204)';g.fillRect(0,C,W,C);g.fillStyle='rgb(96,108,140)';g.fillRect(0,2*C,W,C);
const P=[],N=[],U=[],ox=o.ring.reduce((a,p)=>a+p[0],0)/o.ring.length,oy=o.ring.reduce((a,p)=>a+p[1],0)/o.ring.length,sun=[.45,.62,.64];
const quad=(a,b,c,d,t,sh)=>{const s=(p,q)=>p.map((v,i)=>v-q[i]),x=s(c,a),y=s(d,b);let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);const k=n[0]*sun[0]+n[1]*sun[1]+n[2]*sun[2];if(sh==null)sh=k>.2?0:k>-.35?1:2;
 const u0=(t*C+3)/W,u1=(t*C+C-3)/W,v0=(sh*C+C-3)/H,v1=(sh*C+3)/H,uv=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],pt=[a,b,c,d];for(const i of[0,1,2,0,2,3]){P.push(...pt[i]);N.push(...n);U.push(...uv[i])}};
const n=o.ring.length,E=o.eaves,F=[0,5.8,11.2,16.2,E-1.6];
for(let w=0;w<n;w++){const A=o.ring[w],B=o.ring[(w+1)%n],L=Math.hypot(B[0]-A[0],B[1]-A[1]),tx=(B[0]-A[0])/L,ty=(B[1]-A[1])/L;
 const X=(u,v,d)=>[A[0]+tx*u+ty*d-ox,v,-(A[1]+ty*u-tx*d-oy)],face=(u0,u1,v0,v1,d,t,sh)=>quad(X(u0,v0,d),X(u1,v0,d),X(u1,v1,d),X(u0,v1,d),t,sh);
 const box=(u0,u1,v0,v1,d0,d1,t)=>{face(u0,u1,v0,v1,d1,t);quad(X(u0,v1,d1),X(u1,v1,d1),X(u1,v1,d0),X(u0,v1,d0),t);quad(X(u0,v0,d0),X(u1,v0,d0),X(u1,v0,d1),X(u0,v0,d1),t,2);quad(X(u0,v0,d0),X(u0,v0,d1),X(u0,v1,d1),X(u0,v1,d0),t);quad(X(u1,v0,d1),X(u1,v0,d0),X(u1,v1,d0),X(u1,v1,d1),t)};
 if(w>=o.street){for(let u=0;u<L-.1;u+=6)for(let v=0;v<E-.1;v+=E/4)face(u,Math.min(L,u+6),v,v+E/4,0,7);continue}
 const nb=Math.round(L/3.35),b=L/nb,mid=nb>7,c0=mid?Math.floor(nb/2)-2:99,c1=c0+(nb%2?5:4);
 for(let i=0;i<nb;i++){const u=i*b,m=u+b/2,ctr=i>=c0&&i<c1,D=ctr?.45:0;if(mid&&(i===c0||i===c1)){const q=X(u,0,0),r=X(u,0,.45),up=(p,v)=>[p[0],v,p[2]];i===c0?quad(q,r,up(r,E),up(q,E),0):quad(r,q,up(q,E),up(r,E),0)}
  for(let f=0;f<4;f++){const v0=F[f],v1=F[f+1],hw=[1.15,.66,.66,.62][f],lo=[.25,1.15,1.05,.95][f],hh=[4.4,3,2.7,2.2][f],t=f?(ctr?2:0):3,a=m-hw,e=m+hw,y0=v0+lo,y1=y0+hh,rc=f?.28:.45;
   face(u,a,v0,v1,D,t);face(e,u+b,v0,v1,D,t);face(a,e,v0,y0,D,t);face(a,e,y1,v1,D,t);face(a,e,y0,y1,D-rc,f?4:5);
   quad(X(a,y0,D),X(a,y0,D-rc),X(a,y1,D-rc),X(a,y1,D),2,1);quad(X(e,y0,D-rc),X(e,y0,D),X(e,y1,D),X(e,y1,D-rc),2,0);quad(X(a,y1,D-rc),X(e,y1,D-rc),X(e,y1,D),X(a,y1,D),2,2);quad(X(a,y0,D),X(e,y0,D),X(e,y0,D-rc),X(a,y0,D-rc),2);face(a,e,y1-.45,y1,D-rc+.02,f?4:5,2);
   if(!f)continue;for(const[p,q]of[[a-.24,a],[e,e+.24]])box(p,q,y0,y1+.15,D,D+.1,2);box(a-.34,e+.34,y0-.22,y0,D,D+.24,2);box(a-.38,e+.38,y1+.15,y1+.42,D,D+.32,2);face(a-.4,e+.4,y1-.12+.02,y1+.15,D+.105,2,1);
   if(f===1){const y=y1+.42,k=.62,q=.3;quad(X(a-.38,y,D+q),X(e+.38,y,D+q),X(m,y+k,D+q),X(m,y+k,D+q),2);quad(X(a-.38,y,D+q),X(m,y+k,D+q),X(m,y+k,D),X(a-.38,y,D),2);quad(X(m,y+k,D+q),X(e+.38,y,D+q),X(e+.38,y,D),X(m,y+k,D),2)}
   if(f===2)box(m-.18,m+.18,y1-.1,y1+.4,D,D+.36,2);box(a-.2,a,y0-.6,y0-.22,D,D+.16,2);box(e,e+.2,y0-.6,y0-.22,D,D+.16,2)}
  if(ctr)for(const p of[u,...(i===c1-1?[u+b]:[])])box(p-.24,p+.24,F[1]+.3,E-1.3,D,D+.2,2);
  for(const f of[1,2,3]){const s=f===1?.42:.24,y=F[f];box(u,u+b,y-.22,y+.2,D,D+s,2);face(u,u+b,y-.6,y-.22,D+.012,f===1?3:ctr?2:0,1)}
  face(u,u+b,E-2.0,E-1.3,D+.012,ctr?2:0,1);box(u,u+b,E-1.3,E-.85,D,D+.18,2);box(u,u+b,E-.5,E-.2,D,D+.95,2);box(u,u+b,E-.2,E,D,D+1.1,2);face(u,u+b,E-.85,E-.5,D+.02,2,2);for(let k=0;k<4;k++){const p=u+b*(k+.5)/4;box(p-.13,p+.13,E-.85,E-.5,D,D+.75,2)}
  if(ctr){box(u,u+b,E,E+.25,D-.3,D+.1,2);box(u,u+b,E+.95,E+1.15,D-.3,D+.1,2);for(let k=0;k<7;k++){const p=u+b*(k+.5)/7;box(p-.09,p+.09,E+.25,E+.95,D-.2,D,2)}box(u-.2,u+.2,E,E+1.3,D-.35,D+.15,2);if(i===c1-1)box(u+b-.2,u+b+.2,E,E+1.3,D-.35,D+.15,2)}}
 if(mid){const u0=(c0+1)*b,u1=(c1-1)*b;box(u0,u1,F[1]+.2,F[1]+.45,.45,1.55,2);box(u0,u1,F[1]+1.25,F[1]+1.4,1.38,1.55,2);for(let p=u0+.1;p<u1;p+=.33)box(p,p+.14,F[1]+.45,F[1]+1.25,1.4,1.53,2)}}
/* dark ground around the walls, hides the rim of the cut */{const r=o.ring.map(p=>{const x=p[0]-ox,y=p[1]-oy,l=Math.hypot(x,y),k=1+2/l;return[x*k,.07,-y*k]});r.forEach((p,i)=>{const m=[0,.07,0];quad(p,r[(i+1)%n],m,m,7,1)})}
/* roof: tiled slopes up to a low ridge, then a flat middle */
const s=o.roof||.52,q=(i,k)=>{const p=o.ring[i%n];return[(p[0]-ox)*k,-(p[1]-oy)*k]},top=E+(o.rise||3.4);
for(let i=0;i<n;i++){const a=q(i,1),b=q(i+1,1),c=q(i+1,s),d=q(i,s),nu=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/4)),nv=2,M=(x,y)=>{const l=[a[0]+(b[0]-a[0])*x,a[1]+(b[1]-a[1])*x],r=[d[0]+(c[0]-d[0])*x,d[1]+(c[1]-d[1])*x];return[l[0]+(r[0]-l[0])*y,E+(top-E)*y,l[1]+(r[1]-l[1])*y]};
 for(let x=0;x<nu;x++)for(let y=0;y<nv;y++)quad(M(x/nu,y/nv),M((x+1)/nu,y/nv),M((x+1)/nu,(y+1)/nv),M(x/nu,(y+1)/nv),6);const m=[0,top,0];quad(M(0,1),M(1,1),m,m,7)}
const bytes=x=>x instanceof Uint8Array?x:new Uint8Array(new Float32Array(x).buffer),img=Uint8Array.from(atob(cv.toDataURL('image/jpeg',.88).split(',')[1]),x=>x.charCodeAt(0));const bv=[],parts=[];let off=0;for(const x of[P,N,U,img]){const b=bytes(x);bv.push({buffer:0,byteOffset:off,byteLength:b.length});parts.push([off,b]);off+=b.length+(4-b.length%4)%4}
const mn=[1/0,1/0,1/0],mx=[-1/0,-1/0,-1/0];P.forEach((v,i)=>{v=Math.fround(v);mn[i%3]=Math.min(mn[i%3],v);mx[i%3]=Math.max(mx[i%3],v)});const ct=P.length/3;
let js=JSON.stringify({asset:{version:'2.0',generator:'Parallax Insight'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},material:0}]}],accessors:[{bufferView:0,componentType:5126,count:ct,type:'VEC3',min:mn,max:mx},{bufferView:1,componentType:5126,count:ct,type:'VEC3'},{bufferView:2,componentType:5126,count:ct,type:'VEC2'}],bufferViews:bv,buffers:[{byteLength:off}],images:[{bufferView:3,mimeType:'image/jpeg'}],samplers:[{magFilter:9729,minFilter:9729,wrapS:33071,wrapT:33071}],textures:[{source:0,sampler:0}],materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0},baseColorFactor:[.22,.22,.22,1],metallicFactor:0,roughnessFactor:.9},emissiveTexture:{index:0},emissiveFactor:[.7,.7,.7]}]});while(js.length%4)js+=' ';
const out=new Uint8Array(28+js.length+off),dv=new DataView(out.buffer);[0x46546C67,2,out.length,js.length,0x4E4F534A].forEach((v,i)=>dv.setUint32(i*4,v,true));out.set(new TextEncoder().encode(js),20);const z=20+js.length;dv.setUint32(z,off,true);dv.setUint32(z+4,0x4E4942,true);parts.forEach(([p,b])=>out.set(b,z+8+p));let t='';for(let i=0;i<out.length;i+=32768)t+=String.fromCharCode(...out.subarray(i,i+32768));
return{src:'data:model/gltf-binary;base64,'+btoa(t),x:ox,y:oy,triangles:ct/3,kb:Math.round(out.length/1024)}}
