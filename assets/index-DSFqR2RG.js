const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-DwwijrTE.js","./three.module-DUZIWVqv.js","./BufferGeometryUtils-BOHXdtb3.js","./editor-CTeG_-b1.js","./dom-CckHr2cJ.js","./editor-BlNU1C6S.css"])))=>i.map(i=>d[i]);
import{A as e,At as t,B as n,Bt as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,Gt as p,Ht as m,I as h,It as g,J as _,K as v,L as y,Lt as b,M as x,Mt as S,N as C,Nt as w,O as T,Ot as E,P as D,Pt as O,R as k,Rt as A,S as j,St as M,T as N,Tt as P,U as F,Ut as I,V as ee,Vt as L,W as R,Wt as z,X as te,Y as ne,_ as re,_t as ie,a as B,b as ae,bt as oe,c as se,d as ce,dt as le,f as ue,ft as de,g as fe,gt as pe,h as me,ht as he,i as ge,it as V,j as _e,jt as ve,k as ye,kt as be,l as xe,lt as Se,m as Ce,mt as we,n as Te,o as Ee,p as De,pt as Oe,q as ke,r as H,rt as Ae,s as je,t as Me,u as Ne,ut as Pe,v as Fe,vt as Ie,w as Le,wt as Re,x as ze,xt as Be,y as Ve,yt as He,z as Ue,zt as We}from"./dom-CckHr2cJ.js";import{A as Ge,At as Ke,Bt as qe,D as U,E as Je,Et as Ye,F as Xe,Ft as Ze,Gt as Qe,Ht as $e,I as et,It as tt,Jt as nt,Kt as rt,L as it,Lt as at,M as ot,Mt as st,Nt as ct,O as lt,Ot as ut,P as dt,Pt as ft,S as pt,St as W,Tt as mt,U as ht,Ut as gt,Vt as _t,W as vt,Wt as yt,X as bt,Xt as xt,Y as St,_ as Ct,_t as wt,a as Tt,at as Et,b as Dt,c as Ot,ct as kt,d as At,f as G,g as jt,h as Mt,ht as Nt,i as Pt,it as K,jt as Ft,k as It,kt as Lt,l as Rt,m as zt,mt as Bt,n as Vt,nt as Ht,o as Ut,ot as Wt,qt as q,r as Gt,rt as Kt,s as qt,u as Jt,ut as Yt,v as Xt,w as Zt,wt as Qt,y as $t,yt as en,z as tn,zt as nn}from"./three.module-DUZIWVqv.js";import{t as rn}from"./BufferGeometryUtils-BOHXdtb3.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.title=`${I.name} · горнолыжный симулятор`,document.querySelector(`main`)?.setAttribute(`aria-label`,`Горнолыжный симулятор ${I.name}`),document.getElementById(`viewport`)?.setAttribute(`aria-label`,`Вид на склоны ${I.nameOf}`);var an=document.querySelector(`.boot-title`);an&&(an.textContent=I.name);var J=6400,Y=24e3,on=5e3,sn=23500,cn=6010,ln=6380,un={POWDER:{id:`powder`,label:`Пухляк`,grip:.86,baseDrag:.0155,sinkDepth:.25,chatter:.08,sprayMult:1.35},PACKED:{id:`packed`,label:`Плотный снег`,grip:.96,baseDrag:.0085,sinkDepth:.09,chatter:.24,sprayMult:.72},CRUST:{id:`crust`,label:`Наст`,grip:.76,baseDrag:.0068,sinkDepth:.05,chatter:.56,sprayMult:.42},ICE:{id:`ice`,label:`Лёд`,grip:.42,baseDrag:.0038,sinkDepth:.015,chatter:.95,sprayMult:.16},GRANITE:{id:`granite`,label:`Скала`,grip:.28,baseDrag:.024,sinkDepth:0,chatter:1.25,sprayMult:.06},CORN:{id:`corn`,label:`Весенний снег`,grip:.92,baseDrag:.0105,sinkDepth:.08,chatter:.18,sprayMult:.6},GROOMED:{id:`groomed`,label:`Ратрак`,grip:1,baseDrag:.0058,sinkDepth:.012,chatter:.1,sprayMult:.34}},dn=e=>Math.min(1,Math.max(0,e));function fn(e,t,n,r){let i=Math.sin(e*.047+t*.029)*Math.cos(e*.023-t*.051),a=Math.sin(e*.115-t*.088+1.3)*Math.cos(e*.072+t*.131-.7),o=Math.sin(e*.24+t*.195-2.1)*Math.sin(e*.18-t*.27+.5),s=Math.sin((e*.74+t*.67)*.082+i*1.4)*.68,c=dn((n-.08)/.45),l=dn((n-.78)/.45),u=(.55+.45*r)*(.45+.55*c)*(1-l*.45),d=l*(Math.abs(a)*1.65+o*.55);return(i*1.35+s*.85+a*.42+o*.14)*u+d}function pn(e,t,n){let r=e+Math.sin(e*.0061+t*.0043)*34,i=t+Math.cos(e*.0038-t*.0069)*34,a=Math.sin(r*.0137+i*.0211+.4)*Math.cos(r*.0193-i*.0119-1.1),o=Math.sin(r*.0331-i*.0259+2.2)*Math.cos(r*.0247+i*.0373-.6),s=Math.sin(r*.0727+i*.0541+1.7)*Math.sin(r*.0599-i*.0833+.9),c=.55-Math.sqrt(o*o+.02);return(a*2.4+c*2.2+s*.55)*(.4+.6*dn(n/.55))}function mn(e,t,n){if(n<=.72)return 0;let r=dn((n-.72)/.55);return(1-Math.abs(Math.sin(e*.019+t*.014)*Math.cos(e*.012-t*.023))-.5)*4.5*r}var hn=.5,gn=e=>e<0?0:e>1?1:e,_n=new Float64Array(4),vn=new Float64Array(4),yn=new Float64Array(4),bn=new Float64Array(4);function xn(e,t,n){let r=e*e,i=r*e;t[0]=-.5*i+r-.5*e,t[1]=1.5*i-2.5*r+1,t[2]=-1.5*i+2*r+.5*e,t[3]=.5*i-.5*r,n[0]=-1.5*r+2*e-.5,n[1]=4.5*r-5*e,n[2]=-4.5*r+4*e+.5,n[3]=1.5*r-e}var Sn=class{constructor(e,t){this.elev=e,this.size=t,this.cell=2*Y/(t-1),this.gradX=0,this.gradZ=0}cubicHeight(e,t){let n=this.size,r=n-1,i=this.elev,a=gn((e+Y)/(2*Y))*r,o=gn((t+Y)/(2*Y))*r,s=Math.min(Math.floor(a),n-2),c=Math.min(Math.floor(o),n-2);xn(a-s,_n,vn),xn(o-c,yn,bn);let l=0,u=0,d=0;for(let e=0;e<4;e++){let t=Math.max(0,Math.min(r,c+e-1))*n,a=0,o=0;for(let e=0;e<4;e++){let n=i[t+Math.max(0,Math.min(r,s+e-1))];a+=n*_n[e],o+=n*vn[e]}l+=a*yn[e],d+=a*bn[e],u+=o*yn[e]}return this.gradX=u/this.cell,this.gradZ=d/this.cell,l}heightAt(e,t){let n=this.cubicHeight(e,t),r=Math.hypot(this.gradX,this.gradZ);return n+fn(e,t,r,hn)+mn(e,t,r)+pn(e,t,r)}},Cn=14.4,wn=.04,Tn=.3,En=.18,Dn=.55,On=2750,kn=3050,An=.5,jn=1.64,Mn=1700,Nn=1780,Pn=3050,Fn=3150,In=.016,Ln=.16,Rn={0:[3,8],1:[20,32],2:[26,36],3:[10,22]},zn={0:[.88,.22],1:[.6,.16],2:[.54,.14],3:[.49,.14]},Bn=18,Vn=.35,Hn=8,Un=16;function Wn(e,t,n,r,i){return(Math.min(511,Math.round(e*Hn))|Math.min(127,Math.round(t*Un))<<9|n<<16|Math.min(63,r)<<18|i<<24)>>>0}var Gn=e=>(e&511)/Hn,Kn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},qn=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Jn(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=qn(n,r),l=qn(n+1,r),u=qn(n,r+1),d=qn(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function Yn(e){return e<Ln?0:e<.23?3:e<.39?2:1}function Xn(e,t,n,r){return wn*(1+Tn*(Jn((e+311)*.0052,(t-173)*.0052)-.5)*2)*Kn(En,Dn,n)*(1-An*Kn(On,kn,r))}var Zn=e=>.62+Math.max(0,e-16)*.032,Qn=e=>1-.46*Kn(2520,2840,e),$n=(e,t)=>.82+.36*Jn(e*In,t*In);function er(e,t,n,r){let i=Rn[e],a=i[0]+(i[1]-i[0])*t;return e===0?a:a*n*r}function tr(e,t,n,r){let i=zn[e];return t/Cn*(i[0]+n*i[1])*r}function nr(e,t,n,r,i,a){let o=t/i*a;return Math.max(Vn,n*Math.min(1,e/Bn))+o*r}var rr=Math.ceil(2*Y/256),ir=16,ar=wn*1.3*ir,or=.88,sr=40,cr=sn-500,lr=sn+200,ur=230,dr=77,fr=2654435761,pr=e=>e===6?0:256>>e+1,mr=e=>e===6?4:256>>e,hr=(e,t)=>Math.imul(e^t,fr)>>>26;function gr(e,t,n){let r=Math.imul(e,461845907)^Math.imul(t,3432918353)^n;return r^=r>>>15,r=Math.imul(r,2246822519),r^=r>>>13,r=Math.imul(r,3266489917),(r^r>>>16)>>>0}function _r(e,t){let n=t*t,r=new Uint8Array(n);for(let t=0,i=0;t<n;t++,i+=4)r[t]=e[i+2]>=ur&&e[i]<dr?0:e[i+1];return r}function vr(e,t){let n=new Uint8Array(rr*rr),r=Math.floor(En*255),i=2*Y/t/256;for(let a=0,o=0;a<t;a++){let s=Math.min(rr-1,Math.floor(a*i))*rr;for(let c=0;c<t;c++,o++){if(e[o]<r)continue;let t=Math.floor(c*i),l=Math.min(rr-1,Math.floor((c+1)*i)),u=Math.min(rr-1,Math.floor((a+1)*i))*rr;n[s+t]=1,n[s+l]=1,n[u+t]=1,n[u+l]=1}}return n}var yr=class{constructor({cover:e,width:t,stride:n,elev:r,elevSize:i,rMax:a,trunk:o}){this.cover=e,this.width=t,this.stride=n,this.surface=new Sn(r,i),this.rMax=a,this.trunk=o,this.capacity=0,this.grow(1024)}grow(e){this.capacity=e,this.floats=new Float32Array(e*4),this.words=new Uint32Array(this.floats.buffer),this.grounds=new Float32Array(e),this.slopes=new Int8Array(e*2)}_texel(e){let{cover:t,stride:n}=this;if(n===1)return t[e];let r=e*4;return t[r+2]>=ur&&t[r]<dr?0:t[r+1]}shareAt(e,t){let n=this.width,r=Math.max(0,Math.min(n-1.001,(e+Y)/(2*Y)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+Y)/(2*Y)*n-.5)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*n+a,u=l+n;return((this._texel(l)*(1-s)+this._texel(l+1)*s)*(1-c)+(this._texel(u)*(1-s)+this._texel(u+1)*s)*c)/255}_plantSite(e,t,n,r,i){let a=gr(e,t,1374496523),o=-Y+(e+.12/2+or*(a&65535)/65536)*4,s=-Y+(t+.12/2+or*(a>>>16)/65536)*4,c=Math.max(Math.abs(o),Math.abs(s));if(c<6375||c>=lr)return i;let l=gr(e,t,795749139),u=(l&65535)/65536;if(u>=ar)return i;let d=this.shareAt(o,s);if(d<.18)return i;let{surface:f}=this,p=f.heightAt(o,s);if(p<1700||p>=3150)return i;let m=f.gradX,h=f.gradZ,g=m*m+h*h;if(g>1.64||u>=Xn(o,s,d,p)*ir*Kn(1700,1780,p)*(1-Kn(3050,3150,p))*(1-Kn(cr,lr,c)))return i;let _=gr(e,t,2050858049),v=Yn((l>>>16&255)/256),y=this.rMax[v],b=er(v,(_&4095)/4096,Qn(p),$n(o,s)),x=tr(v,b,(l>>>24)/256,y),S=Math.sqrt(g),C=nr(b,x,Zn(180/Math.PI*Math.atan(S)),S,y,this.trunk[v]);i>=this.capacity&&this._enlarge();let w=i*4;return this.floats[w]=o,this.floats[w+1]=p-C,this.floats[w+2]=s,this.words[w+3]=Wn(b,x,v,_>>>12&63,n+Math.floor((_>>>18)/16384*r)),this.grounds[i]=p,this.slopes[i*2]=Math.max(-127,Math.min(127,Math.round(m*sr))),this.slopes[i*2+1]=Math.max(-127,Math.min(127,Math.round(h*sr))),i+1}_enlarge(){let{floats:e,grounds:t,slopes:n,capacity:r}=this;this.grow(r*2),this.floats.set(e),this.grounds.set(t),this.slopes.set(n)}plantLayer(e,t,n,r,i){let a=i===6,o=(i&1)==1,s=1<<(i>>1),c=pr(i),l=mr(i)-c,u=Math.ceil(e/s),d=Math.ceil(n/s),f=Math.ceil(r/s),p=0;for(let e=Math.ceil(t/s);e<f;e++)if(!o||e&1)for(let t=u;t<d;t++)(o?!(t&1):!a&&!(t+e&1))||(p=this._plantSite(t*s,e*s,c,l,p));return p}plantTileLayer(e,t,n){let r=e*64,i=t*64,a=this.plantLayer(r,i,r+64,i+64,n),o=new Uint32Array(a*4),s=new Float32Array(a),c=new Int8Array(a*2),l=new Uint32Array(257);for(let e=0;e<a;e++)l[(this.words[e*4+3]>>>24)+1]++;for(let e=0;e<256;e++)l[e+1]+=l[e];let u=new Uint32Array(this.floats.buffer),d=1/0,f=-1/0;for(let e=0;e<a;e++){let t=l[this.words[e*4+3]>>>24]++;o[t*4]=u[e*4],o[t*4+1]=u[e*4+1],o[t*4+2]=u[e*4+2],o[t*4+3]=u[e*4+3],s[t]=this.grounds[e],c[t*2]=this.slopes[e*2],c[t*2+1]=this.slopes[e*2+1];let n=this.floats[e*4+1];n<d&&(d=n);let r=n+(this.words[e*4+3]&511)/8;r>f&&(f=r)}return{layer:n,n:a,records:o,grounds:s,slopes:c,y0:d,y1:f}}},br=16,xr=br*4,Sr=Math.ceil(2*Y/xr),Cr=256,wr=5,Tr=256,Er=512,Dr=.3,Or=.022,kr=.95,Ar=.73,jr=class{constructor({cover:e,width:t,elev:n,elevSize:r,rMax:i,trunk:a}){this.planter=new yr({cover:e,width:t,stride:4,elev:n,elevSize:r,rMax:i,trunk:a}),this.cells=new Map,this.lastKey=-1,this.lastCell=null,this.ownScan=new Int32Array(Er),this.tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}_plant(e){let t=Math.floor(e/Sr),n=(e-t*Sr)*br,r=t*br,{planter:i}=this,a=new Float32Array(160),o=0;for(let e=0;e<7;e++){let t=i.plantLayer(n,r,n+br,r+br,e);if(o+t>a.length/wr){let e=new Float32Array((o+t)*wr);e.set(a),a=e}for(let e=0;e<t;e++,o++){let t=(i.words[e*4+3]&511)/8;a[o*wr]=i.floats[e*4],a[o*wr+1]=i.floats[e*4+1],a[o*wr+2]=i.floats[e*4+2],a[o*wr+3]=Math.min(kr,Dr+t*Or),a[o*wr+4]=t*Ar}}return{data:a,n:o}}_cell(e){if(e===this.lastKey)return this.lastCell;let{cells:t}=this,n=t.get(e);return n?t.delete(e):(n=this._plant(e),t.size>=Tr&&t.delete(t.keys().next().value)),t.set(e,n),this.lastKey=e,this.lastCell=n,n}seek(e,t,n,r,i){if(Math.max(Math.abs(e),Math.abs(t))+n<6375)return 0;let a=e=>Math.max(0,Math.min(Sr-1,Math.floor((e+Y)/xr))),o=a(e-n),s=a(e+n),c=a(t+n),l=0;for(let u=a(t-n);u<=c;u++)for(let a=o;a<=s;a++){let o=u*Sr+a,s=this._cell(o);for(let a=0;a<s.n&&l<i.length;a++){let c=a*wr,u=o*Cr+a;u<=r||Math.abs(s.data[c]-e)<=n&&Math.abs(s.data[c+2]-t)<=n&&(i[l++]=u)}}return l}read(e,t=this.tree){let n=Math.floor(e/Cr),r=e-n*Cr,{data:i}=this._cell(n),a=r*wr;return t.x=i[a],t.y=i[a+1],t.z=i[a+2],t.r=i[a+3],t.h=i[a+4],t.kind=`tree`,t}touches(e,t,n){let r=n+kr,i=this.seek(e,t,r,-1,this.ownScan);for(let r=0;r<i;r++){let i=this.read(this.ownScan[r]);if(Math.hypot(e-i.x,t-i.z)<i.r+n)return!0}return!1}};function Mr(e,t,n){let r=!1,i=1/0;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a];c>n!=u>n&&t<s+(n-c)/(u-c)*(l-s)&&(r=!r);let d=l-s,f=u-c,p=Math.max(0,Math.min(1,((t-s)*d+(n-c)*f)/Math.max(1e-9,d*d+f*f)));i=Math.min(i,(t-s-d*p)**2+(n-c-f*p)**2)}return(r?-1:1)*Math.sqrt(i)}function Nr({points:e}){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{points:e,x0:Math.min(...t),x1:Math.max(...t),z0:Math.min(...n),z1:Math.max(...n)}}function Pr(e){let t=e.map(Nr);return(e,n,r)=>t.some(t=>e>t.x0-r&&e<t.x1+r&&n>t.z0-r&&n<t.z1+r&&Mr(t.points,e,n)<r)}function Fr(e,t,n,r,i){let a=2*n/(t-1),o=e=>(e+n)/a;for(let s of r.map(Nr)){let r=Math.max(0,Math.floor(o(s.x0-i))),c=Math.min(t-1,Math.ceil(o(s.x1+i))),l=Math.max(0,Math.floor(o(s.z0-i))),u=Math.min(t-1,Math.ceil(o(s.z1+i)));for(let o=l;o<=u;o++){let l=-n+o*a;for(let u=r;u<=c;u++){let r=Mr(s.points,-n+u*a,l);r<i&&r<e[o*t+u]&&(e[o*t+u]=r)}}}}var Ir=70,Lr=90,Rr=25,zr=8,Br=1.15;async function Vr(){try{let e=await fetch(I.runWidthsUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);return(await e.json()).widths}catch(e){return console.error(`Run widths failed to load, runs keep their baked width`,e),null}}var Hr=await Vr(),Ur=e=>!!Hr&&Hr[String(e.id)]/2<=2;function Wr(e){let t=[];if(!Hr)return t;for(let n of e){let e=Hr[String(n.id)];if(!n.groomed||!e)continue;let r=0;for(let i=0;i+1<n.points.length;i++){let[a,o]=n.points[i],[s,c]=n.points[i+1],l=Math.hypot(s-a,c-o);t.push({ax:a,az:o,bx:s,bz:c,len:l,along:r,half:e/2,phaseA:n.id%17,phaseB:n.id%5}),r+=l}}return t}function Gr(e,t,n){let r=e.bx-e.ax,i=e.bz-e.az;return Math.max(0,Math.min(1,((t-e.ax)*r+(n-e.az)*i)/Math.max(1e-6,r*r+i*i)))}function Kr(e,t){let n=e.along+e.len*t;return e.half*(1+.1*Math.sin(n*.019+e.phaseA)+.05*Math.sin(n*.047+e.phaseB))}function qr(e,t){let n=[];for(let t of e.lifts){let e=t.points;for(let{x:t,z:r}of[e[0],e[e.length-1]])n.push({x:t,z:r,r:Ir})}for(let e of t)n.push({x:e.x,z:e.z,r:Lr});return n}function Jr(e,t,n,r,i,a){let o=Wr(i.pistes);if(!o.length)return e;let s=2*n/(t-1),c=e=>-n+e*s,l=new Float32Array(t*t).fill(r/2);for(let e of o){let r=e.half*Br+zr,i=Math.max(0,Math.floor((Math.min(e.ax,e.bx)-r+n)/s)),a=Math.min(t-1,Math.ceil((Math.max(e.ax,e.bx)+r+n)/s)),o=Math.max(0,Math.floor((Math.min(e.az,e.bz)-r+n)/s)),u=Math.min(t-1,Math.ceil((Math.max(e.az,e.bz)+r+n)/s));for(let n=o;n<=u;n++){let o=c(n);for(let s=i;s<=a;s++){let i=c(s),a=Gr(e,i,o),u=Math.hypot(i-(e.ax+(e.bx-e.ax)*a),o-(e.az+(e.bz-e.az)*a));if(u>r)continue;let d=u-Kr(e,a);d<l[n*t+s]&&(l[n*t+s]=d)}}}Fr(l,t,n,i.pisteAreas??[],zr);let u=qr(i,a);for(let n=0;n<t;n++){let i=c(n);for(let a=0;a<t;a++){let o=n*t+a,s=((e[o*4]*256+e[o*4+1])/65535-.5)*r;if(s>=zr||l[o]<=s)continue;let d=c(a),f=1;for(let e of u){let t=d-e.x,n=i-e.z,r=e.r+Rr;if(t*t+n*n>=r*r)continue;let a=Math.max(0,(Math.hypot(t,n)-e.r)/Rr);f=Math.min(f,a*a*(3-2*a))}let p=s+(l[o]-s)*f,m=Math.round((Math.min(r/2,p)/r+.5)*65535);e[o*4]=m>>8,e[o*4+1]=m&255}}return e}var Yr=128,Xr=65535;function Zr(e,t,n){let r=Math.min(e,t),i=Math.max(e,t);return n>=i?r:n<=r?i:e+t-n}function Qr(e,t,n,r){let i=new Int32Array(t*n),a=r||[],o=0;for(let r=0,s=0;r<n;r++)for(let n=0;n<t;n++,s++){let c=0;c=r===0?n===0?0:i[s-1]:n===0?i[s-t]:Zr(i[s-1],i[s-t],i[s-t-1]);let l;o<a.length&&a[o]===s?(l=a[o+1],o+=2):l=e[s*4]-Yr,i[s]=c+l}return i}function $r(e,t,n,r,i,a){let o=Qr(e,n,r,a),s=new Uint8Array(n*r*4);for(let e=0,n=0;e<o.length;e++,n+=4){let r=Math.max(0,Math.min(Xr,o[e]*i));s[n]=r>>8,s[n+1]=r&255,s[n+2]=t[n],s[n+3]=255}return{data:s,width:n,height:r}}var ei=(e,t,n)=>(e*256+t)/Xr*n,ti=8;function ni(e){return new Promise((t,n)=>{let r=new Image;e.startsWith(`data:`)||(r.crossOrigin=`anonymous`),r.onload=()=>t(r),r.onerror=()=>n(Error(`Failed to load ${e.slice(0,64)}`)),r.src=e})}async function ri(e){let t=await ni(e),n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.drawImage(t,0,0),{data:r.getImageData(0,0,t.width,t.height).data,width:t.width,height:t.height}}async function ii(e,t=!1){let n=new nn(await ni(e));return n.wrapS=Lt,n.wrapT=Lt,n.minFilter=bt,n.magFilter=St,n.anisotropy=ti,n.colorSpace=t?Ke:``,n.needsUpdate=!0,n}function ai(e,t,n,r=St){let i=new Xt(e,t,n,Qt,yt);return i.minFilter=r,i.magFilter=r,i.wrapS=At,i.wrapT=At,i.generateMipmaps=!1,i.flipY=!1,i.colorSpace=``,i.needsUpdate=!0,i}function oi(e){let t=ai(new Uint8Array(e.data),e.width,e.height);return t.minFilter=bt,t.generateMipmaps=!0,t.anisotropy=ti,t}async function si(e){try{let t=await fetch(`${e}/far_meta.json`);if(!t.ok)return null;let n=await t.json(),[r,i]=await Promise.all([ri(`${e}/${n.res}`),ii(`${e}/${n.color}`,!0)]),a=$r(r.data,r.data,r.width,r.height,n.step,n.esc),o=new Float32Array(n.size*n.size);for(let e=0;e<o.length;e++)o[e]=ei(a.data[e*4],a.data[e*4+1],n.maxElev);return i.wrapS=At,i.wrapT=At,i.flipY=!1,i.needsUpdate=!0,{halfSpan:n.halfSpan,size:n.size,height:o,color:i}}catch{return null}}var ci=2,li=6;function ui(e,t,n){let r=new Uint16Array(t*t*2),i=$t.toHalfFloat;for(let a=0,o=0;a<t;a++){let s=Math.max(a-1,0),c=Math.min(a+1,t-1),l=(c-s)*n;for(let u=0;u<t;u++){let d=Math.max(u-1,0),f=Math.min(u+1,t-1);r[o++]=i((e[a*t+f]-e[a*t+d])/((f-d)*n)),r[o++]=i((e[c*t+u]-e[s*t+u])/l)}}let a=new Xt(r,t,t,Ye,Ge);return a.minFilter=St,a.magFilter=St,a.wrapS=At,a.wrapT=At,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=``,a.needsUpdate=!0,a}function di(e,t,n){let r=new Uint8Array(n*n*8);r.set(e,0),r.set(t,n*n*4);let i=new Ct(r,n,n,2);return i.format=Qt,i.type=yt,i.minFilter=St,i.magFilter=St,i.wrapS=At,i.wrapT=At,i.generateMipmaps=!1,i.flipY=!1,i.colorSpace=``,i.needsUpdate=!0,i}function fi(e,t){let n=new Uint8Array(e);for(let e=0;e<n.length;e+=4)n[e+3]=t[e+2];return n}function pi(e,t,n,r,i,a,o){let s=2*n/(t-1),c=e=>(e+n)/s,l=Math.max(0,Math.floor(c(Math.min(r,a)-li))),u=Math.min(t-1,Math.ceil(c(Math.max(r,a)+li))),d=Math.max(0,Math.floor(c(Math.min(i,o)-li))),f=Math.min(t-1,Math.ceil(c(Math.max(i,o)+li))),p=a-r,m=o-i,h=Math.max(1e-6,p*p+m*m);for(let a=d;a<=f;a++){let o=-n+a*s;for(let c=l;c<=u;c++){let l=-n+c*s,u=Math.max(0,Math.min(1,((l-r)*p+(o-i)*m)/h)),d=Math.hypot(l-(r+p*u),o-(i+m*u));if(d>=li)continue;let f=Math.max(0,(d-ci)/4),g=Math.round(255*(1-f*f*(3-2*f))),_=(a*t+c)*4+2;g>e[_]&&(e[_]=g)}}}function mi(e,t,n,r){for(let t=2;t<e.length;t+=4)e[t]=0;for(let i of r)if(Ur(i))for(let r=0;r+1<i.points.length;r++){let[a,o]=i.points[r],[s,c]=i.points[r+1];pi(e,t,n,a,o,s,c)}return e}var hi=30,gi=20,_i=e=>e<0?0:e>1?1:e,vi=(e,t,n)=>{let r=_i((n-e)/(t-e));return r*r*(3-2*r)};function yi(e,t){let n=Math.max(Math.abs(e),Math.abs(t));return n<=6010?0:n>=6380?1:vi(cn,ln,n)}var bi=(e,t,n)=>{let r=new Uint8Array(n);for(let i=0;i<n;i++)r[i]=e[i*4+t];return r},xi=class extends Sn{constructor({elev:e,size:t,dem:n,aux1:r,aux2:i},a){super(e,t);let o=t*t;this.ao=bi(n,2,o),this.powder=bi(r,0,o),this.curv=bi(i,2,o),this.cover=a}_texel(e,t,n,r){let i=Math.max(0,Math.min(t-1.001,(n+Y)/(2*Y)*t-.5)),a=Math.max(0,Math.min(t-1.001,(r+Y)/(2*Y)*t-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return((e[u]*(1-c)+e[u+1]*c)*(1-l)+(e[d]*(1-c)+e[d+1]*c)*l)/255}blendFactsInto(e,t,n,r){return r.ao+=(this._texel(this.ao,this.size,e,t)-r.ao)*n,r.powder+=(this._texel(this.powder,this.size,e,t)-r.powder)*n,r.curv+=(this._texel(this.curv,this.size,e,t)-r.curv)*n,r}_bareEvidence(e,t){let{data:n,width:r}=this.cover,i=Math.max(0,Math.min(r-1.001,(e+Y)/(2*Y)*r-.5)),a=Math.max(0,Math.min(r-1.001,(t+Y)/(2*Y)*r-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(s*r+o)*4,d=u+r*4;return(((n[u]*(1-c)+n[u+4]*c)*(1-l)+(n[d]*(1-c)+n[d+4]*c)*l)/255-.5)*2}isBare(e,t,n,r,i){if(!this.cover)return!1;let a=vi(2350,3250,i),o=.5*(32-a*4.2+43.5-a*3.5),s=this._bareEvidence(e,t),c=I.winterSnowM;return c&&s>0&&(s*=vi(c[0],c[1],i)),n+s*hi+(r-.5)*gi>=o}},Si=8,Ci=1.1,wi={data:new Uint8Array([128,0,128,255]),width:1,height:1},Ti=(e,t,n,r,i)=>(e[t]*(1-r)+e[t+1]*r)*(1-i)+(e[n]*(1-r)+e[n+1]*r)*i,Ei={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1},Di={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1};async function Oi(e){let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status} loading ${e}`);return t.json()}async function ki(e,t,n){let[r,i,a,o]=await Promise.all([ri(`${t}/${e.res}`),ri(`${t}/${e.ao}`),ri(`${t}/${n}_aux1.webp`),ri(`${t}/${n}_aux2.webp`)]);return{dem:$r(r.data,i.data,r.width,r.height,e.step,e.esc),aux1:a.data,aux2:o.data,size:r.width}}async function Ai(e,t){let n=(t,n=!1)=>ii(`${e}/${t}.webp`,n),r=(e,n=!1)=>ii(`${t}/${e}.webp`,n).catch(()=>null),[i,a,o,s,c,l,u,d,f]=await Promise.all([n(`granite_albedo`,!0),n(`granite_normal`),n(`snow_normal`),n(`snow_cavity`),n(`ice_normal`),n(`powder_puff`),n(`spruce_bough`,!0),r(`cliff_albedo`,!0),r(`cliff_normal`)]);for(let e of[l,u])e.wrapS=At,e.wrapT=At;return{graniteAlbedo:i,graniteNormal:a,snowNormal:o,snowCavity:s,iceNormal:c,powderPuff:l,spruceBough:u,cliffAlbedo:d||i,cliffNormal:f||a}}function ji(e,t,n,r,i,a){return e?un.GROOMED:t>48||t>43&&n>.62?un.GRANITE:t>37.5&&n>.58&&i>2350?un.ICE:n>.63&&r<.42?un.CRUST:i<1850&&a>.25?un.CORN:r>.48&&i>1950?un.POWDER:un.PACKED}var Mi=class{constructor(){this.meta=null,this.coreSize=1024,this.outerSize=512,this.coreElev=null,this.coreAO=null,this.corePowder=null,this.coreCurv=null,this.coreRelief=null,this.outerElev=null,this.pisteSdf=null,this.pisteSize=0,this.pisteHalf=0,this.hasSatellite=!1,this.far=null,this.textures={}}async load(e=`./assets`,t=`karakol`){let n=`${e}/${t}`,[r,i]=await Promise.all([Oi(`${n}/${t}_meta.json`),Oi(`${n}/dem_packed.json`)]),[a,o,s,c,l,u]=await Promise.all([ki(i.core_dem,n,`core`),ki(i.outer_dem,n,`outer`),Ai(e,n),ri(`${n}/sat_core.webp`).catch(()=>null),ri(`${n}/sat_outer.webp`).catch(()=>null),si(n)]);this.meta=r,this.far=u,this.hasSatellite=!!(c&&l),this.coreSize=a.size,this.outerSize=o.size,this._readCoreGrids(a),this._readOuterGrid(o);let d=r.resort?await this._readPistes(r,n,a.aux1):null;return this.textures={...s,...this._gridTextures(a,o),satCore:oi(this.hasSatellite?c:wi),satOuter:oi(this.hasSatellite?l:wi),pisteMap:d},this.outerGround=new xi({elev:this.outerElev,size:o.size,dem:o.dem.data,aux1:o.aux1,aux2:o.aux2},this.hasSatellite?this.textures.satOuter.image:null),this}_readCoreGrids({dem:e,aux1:t,aux2:n,size:r}){let i=r*r;this.coreElev=new Float32Array(i),this.coreAO=new Float32Array(i),this.corePowder=new Float32Array(i),this.coreCurv=new Float32Array(i);for(let r=0,a=0;r<i;r++,a+=4)this.coreElev[r]=ei(e.data[a],e.data[a+1],on),this.coreAO[r]=e.data[a+2]/255,this.corePowder[r]=t[a]/255,this.coreCurv[r]=n[a+2]/255}_readOuterGrid({dem:e,size:t}){this.outerElev=new Float32Array(t*t);for(let t=0,n=0;t<this.outerElev.length;t++,n+=4)this.outerElev[t]=ei(e.data[n],e.data[n+1],on)}async _readPistes(e,t,n){let{resort:r}=e,[i,a]=await Promise.all([ri(`${t}/${r.groom}`),ri(`${t}/${r.pisteMap.file}`)]),o=this.coreSize*this.coreSize;this.coreRelief=new Float32Array(o);for(let e=0;e<o;e++)n[e*4+3]=i.data[e*4],this.coreRelief[e]=i.data[e*4]/255;let s=a.width,c=r.pisteMap.sdfRange;this.pisteSize=s,this.pisteHalf=r.pisteMap.halfSpan,this.pisteSdf=new Float32Array(s*s);for(let e=0;e<this.pisteSdf.length;e++)this.pisteSdf[e]=((a.data[e*4]*256+a.data[e*4+1])/65535-.5)*c;let l=Jr(new Uint8Array(a.data),s,this.pisteHalf,c,r,e.dropZones);return mi(l,s,this.pisteHalf,r.pistes),ai(l,s,s,Yt)}_gridTextures(e,t){let n=e.size,r=t.size;return{coreDem:ai(e.dem.data,n,n,Yt),coreAux1:ai(new Uint8Array(e.aux1),n,n),coreAux2:ai(fi(e.aux2,e.dem.data),n,n),coreGrad:ui(this.coreElev,n,2*J/(n-1)),outerDem:ai(t.dem.data,r,r,Yt),outerFacts:di(t.aux1,fi(t.aux2,t.dem.data),r),outerGrad:ui(this.outerElev,r,2*Y/(r-1))}}sampleRawDEM(e,t){return this._rawInto(e,t,{elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1})}_elevOnly(e,t){let n=this.coreSize,r=(e+J)/(2*J)*(n-1),i=(t+J)/(2*J)*(n-1);if(r>=0&&r<=n-1&&i>=0&&i<=n-1){let e=Math.min(n-2,Math.max(0,Math.floor(r))),t=Math.min(n-2,Math.max(0,Math.floor(i)));return Ti(this.coreElev,t*n+e,(t+1)*n+e,r-e,i-t)}return this._outerElevAt(e,t)}_outerElevAt(e,t){let n=this.outerSize,r=Math.min(n-1.001,Math.max(0,(e+Y)/(2*Y)*(n-1))),i=Math.min(n-1.001,Math.max(0,(t+Y)/(2*Y)*(n-1))),a=Math.floor(r),o=Math.floor(i);return Ti(this.outerElev,o*n+a,(o+1)*n+a,r-a,i-o)}_groomReliefAt(e,t){if(!this.coreRelief)return 1;let n=this.coreSize,r=Math.max(0,Math.min(n-1.001,(e+J)/(2*J)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+J)/(2*J)*n-.5)),a=Math.floor(r),o=Math.floor(i);return Ti(this.coreRelief,o*n+a,(o+1)*n+a,r-a,i-o)}_rawInto(e,t,n){let r=this.coreSize,i=(e+J)/(2*J)*(r-1),a=(t+J)/(2*J)*(r-1);if(i>=0&&i<=r-1&&a>=0&&a<=r-1){let o=Math.min(r-2,Math.max(0,Math.floor(i))),s=Math.min(r-2,Math.max(0,Math.floor(a))),c=i-o,l=a-s,u=s*r+o,d=(s+1)*r+o;return n.elev=Ti(this.coreElev,u,d,c,l),n.ao=Ti(this.coreAO,u,d,c,l),n.powder=Ti(this.corePowder,u,d,c,l),n.curv=Ti(this.coreCurv,u,d,c,l),n.relief=this._groomReliefAt(e,t),n.inCore=!0,n}return n.elev=this._outerElevAt(e,t),this.outerGround.blendFactsInto(e,t,1,n),n.relief=1,n.inCore=!1,n}samplePisteSdf(e,t){if(!this.pisteSdf)return 1/0;let n=this.pisteSize,r=(e+this.pisteHalf)/(2*this.pisteHalf)*(n-1),i=(t+this.pisteHalf)/(2*this.pisteHalf)*(n-1);if(r<0||i<0||r>n-1||i>n-1)return 1/0;let a=Math.min(n-2,Math.floor(r)),o=Math.min(n-2,Math.floor(i));return Ti(this.pisteSdf,o*n+a,(o+1)*n+a,r-a,i-o)}_rawSlope(e,t){let n=Si,r=(this._elevOnly(e+n,t)-this._elevOnly(e-n,t))/16,i=(this._elevOnly(e,t+n)-this._elevOnly(e,t-n))/16;return Math.hypot(r,i)}sampleCoreHeight(e,t){let n=this._rawInto(e,t,Ei);if(!n.inCore)return n.elev;let r=this._rawSlope(e,t);return n.elev+(fn(e,t,r,n.powder)+mn(e,t,r))*n.relief}sampleHeight(e,t){let n=yi(e,t);if(n>=1)return this.outerGround.heightAt(e,t);let r=this.sampleCoreHeight(e,t);return n>0?r+(this.outerGround.heightAt(e,t)-r)*n:r}sampleTerrain(e,t){return this.sampleTerrainInto(e,t,{})}sampleTerrainInto(e,t,n){let r=this._rawInto(e,t,Di),i=this.sampleHeight(e,t),a=yi(e,t);a>0&&r.inCore&&this.outerGround.blendFactsInto(e,t,a,r);let{elev:o,ao:s,powder:c,curv:l}=r,u=Ci,d=(this.sampleHeight(e+u,t)-this.sampleHeight(e-u,t))/(2*u),f=(this.sampleHeight(e,t+u)-this.sampleHeight(e,t-u))/(2*u),p=1/Math.sqrt(d*d+1+f*f),m=-d*p,h=p,g=-f*p,_=Math.acos(Math.min(1,Math.max(0,h))),v=_*180/Math.PI,y=a>.5&&this.outerGround.isBare(e,t,v,l,i)?un.GRANITE:ji(this.samplePisteSdf(e,t)<0,v,l,c,i,g);return n.y=i,n.rawY=o,n.nx=m,n.ny=h,n.nz=g,n.gx=d,n.gz=f,n.slopeRad=_,n.slopeDeg=v,n.ao=s,n.powder=c,n.curv=l,n.surface=y,n}},Ni=.25,Pi=.4;function Fi(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ii=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Li=class{constructor(e){this.heightRef=e,this.pos=[],this.norm=[],this.uv=[],this.mat=[],this.idx=[],this.padId=0,this.cardSeq=0}cardType(e){let t=Math.imul(this.cardSeq++^1540483477,2246822507);return t^=t>>>13,t=Math.imul(t,3266489909),t^=t>>>16,e+(t>>>0)/4294967296*Pi}vert(e,t,n,r,i,a){let o=Math.hypot(t[0],t[1],t[2])||1;return this.pos.push(e[0],e[1],e[2]),this.norm.push(t[0]/o,t[1]/o,t[2]/o),this.uv.push(n,r),this.mat.push(i,a,Math.min(1,Math.max(0,e[1]/this.heightRef))),this.pos.length/3-1}tri(e,t,n){let r=this.pos,i=this.norm,a=r[t*3]-r[e*3],o=r[t*3+1]-r[e*3+1],s=r[t*3+2]-r[e*3+2],c=r[n*3]-r[e*3],l=r[n*3+1]-r[e*3+1],u=r[n*3+2]-r[e*3+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=i[e*3]+i[t*3]+i[n*3],h=i[e*3+1]+i[t*3+1]+i[n*3+1],g=i[e*3+2]+i[t*3+2]+i[n*3+2];d*m+f*h+p*g<0?this.idx.push(e,n,t):this.idx.push(e,t,n)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}build(){let e=new Ut;return e.setAttribute(`position`,new Je(this.pos,3)),e.setAttribute(`normal`,new Je(this.norm,3)),e.setAttribute(`uv`,new Je(this.uv,2)),e.setAttribute(`aMat`,new Je(this.mat,3)),e.setIndex(this.idx),e}};function Ri(e,t,n,{r0:r,r1:i,sides:a,type:o,ao:s,cap:c=!1}){let l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u=Math.hypot(l[0],l[1],l[2])||1,d=[l[0]/u,l[1]/u,l[2]/u],f=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],p=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],m=Math.hypot(p[0],p[1],p[2])||1,h=[p[0]/m,p[1]/m,p[2]/m],g=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]],_=(t,n,r)=>{let i=[];for(let c=0;c<=a;c++){let l=c/a*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=[h[0]*u+g[0]*d,h[1]*u+g[1]*d,h[2]*u+g[2]*d];i.push(e.vert([t[0]+f[0]*n,t[1]+f[1]*n,t[2]+f[2]*n],f,c/a*Math.max(1,n*6),r,o,s))}return i},v=_(t,r,0),y=_(n,i,u*.42);for(let t=0;t<a;t++)e.quad(v[t],y[t],y[t+1],v[t+1]);if(c&&i>.01){let t=e.vert(n,d,.25,.25,o,s*1.25),r=[];for(let t=0;t<=a;t++){let c=t/a*Math.PI*2,l=Math.cos(c),u=Math.sin(c);r.push(e.vert([n[0]+(h[0]*l+g[0]*u)*i,n[1]+(h[1]*l+g[1]*u)*i,n[2]+(h[2]*l+g[2]*u)*i],d,.25+l*.2,.25+u*.2,o,s*1.1))}for(let n=0;n<a;n++)e.tri(t,r[n],r[n+1])}}var zi=e=>(e&1)*.5,Bi=e=>e<2?.5:0,Vi=.4,Hi=1,Ui=5,Wi=.62,Gi=.64,Ki=.82,qi=.34,Ji=.8,Yi=.055,Xi=.17,Zi=.5,Qi=.86,$i=.6,ea={drop:.34,ridge:.08,lean:.5},ta={drop:.62,ridge:.14,lean:.72},na=[[-1,0,-.7,.72,0],[0,1,0,1,.5],[1,0,.7,.72,1]],ra=[[-1,0,-.7,.72,0],[-.44,1,-.3,.95,.28],[.44,1,.3,.95,.72],[1,0,.7,.72,1]],ia=.34,aa=.18,oa=.3,sa=.1,ca=.35,la=.05,ua=(e,t,n)=>e>t?t+(e-t)*n:e;function da(e,t){let n=e.len*t,r=e.y+e.rise*t-e.droop*t**1.7+e.tipUp*t**4;return[e.ox+e.dx*n,r,e.oz+e.dz*n]}function fa(e,t){let n=da(e,Math.max(0,t-.04)),r=da(e,Math.min(1,t+.04)),i=r[0]-n[0],a=r[1]-n[1],o=r[2]-n[2],s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=[-e.dz,0,e.dx],l=c[1]*o-c[2]*a,u=c[2]*i-c[0]*o,d=c[0]*a-c[1]*i;return u<0&&(l=-l,u=-u,d=-d),{tangent:[i,a,o],side:c,up:[l,u,d]}}var pa=(e,t,n,r,i)=>[e[0]+t[0]*n+r[0]*i,e[1]+t[1]*n+r[1]*i,e[2]+t[2]*n+r[2]*i],ma=(e,t,n,r)=>[e[0]*t+n[0]*r,e[1]*t+n[1]*r,e[2]*t+n[2]*r];function ha(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=t[0]*e[0]+t[1]*e[1]+t[2]*e[2];return[e[0]*r+(t[1]*e[2]-t[2]*e[1])*i+t[0]*a*(1-r),e[1]*r+(t[2]*e[0]-t[0]*e[2])*i+t[1]*a*(1-r),e[2]*r+(t[0]*e[1]-t[1]*e[0])*i+t[2]*a*(1-r)]}function ga(e,t,n,r,i,a,o,s,c=ea){let l=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],u=Math.hypot(l[0],l[1],l[2])||1,d=[l[0]/u,l[1]/u,l[2]/u],f=i*Gi*.5,p=zi(a),m=Bi(a),h=e.cardType(1),g=[t[0]+n[0]*i,t[1]+n[1]*i-s*i,t[2]+n[2]*i],_=(t,n,i)=>[e.vert(pa(t,d,-f,r,-f*c.drop),ma(r,.86,d,-c.lean),p+.01,n,h,o*i*.9),e.vert(pa(t,d,0,r,f*c.ridge),r,p+.25,n,h,o*i),e.vert(pa(t,d,f,r,-f*c.drop),ma(r,.86,d,c.lean),p+.49,n,h,o*i*.9)],v=_(t,m+.015,.82),y=_(g,m+.485,1);e.quad(v[0],y[0],y[1],v[1]),e.quad(v[1],y[1],y[2],v[2])}function _a(e,t,n,r=1,i=null,a=!1){let o=Math.max(Hi,Math.min(Ui,Math.round(t.len/Vi*r))),s=Math.min(1,.52+t.len*.38)*t.sprig,c=+(t.len<.85),l=1/(o+.18),u=e=>t.aoBase+(t.aoTip-t.aoBase)*e**.8;for(let r=0;r<o;r++){let d=(r+.62)*l,f=Wi*s*(1.12-.52*d)*(.88+n()*.26);for(let p of[-1,1]){let m=Ki*(.9+n()*.22),h=.1+n()*.1,g=.12+n()*.1;if(!i){let n=da(t,d),{tangent:r,side:i,up:a}=fa(t,d),o=ma(r,Math.cos(m),i,p*Math.sin(m));o[1]-=h,ga(e,n,o,a,f,c,u(d),g);continue}let _=d+p*.22*l,v=da(t,_),{tangent:y,side:b,up:x}=fa(t,_),S=!(r+ +(p>0)&1);if(a&&r===0&&!S&&(o>1||t.len<$i))continue;let C=(S?Yi:-.06)*s*(.7+i()*.6),w=[v[0]+x[0]*C,v[1]+x[1]*C,v[2]+x[2]*C],T=ma(y,Math.cos(m),b,p*Math.sin(m));T[1]-=h+(S?-.04:Xi)+i()*.1;let E=Math.hypot(T[0],T[1],T[2]);ga(e,w,T,ha(x,[T[0]/E,T[1]/E,T[2]/E],(i()*2-1)*Zi),f,c,u(_)*(S?1:Qi),g,ta)}}if(a&&i)return;let d=da(t,.86),f=fa(t,.95);ga(e,d,f.tangent,f.up,Wi*s*.86,1,t.aoTip,.14,i?ta:ea)}function va(e,t,n,r){let i=zi(n),a=Bi(n),o=e.cardType(1),s=[];for(let n=0;n<=r;n++){let c=n/r,l=da(t,c),{side:u,up:d}=fa(t,c),f=t.w*(.7+.3*Math.sin(Math.PI*Math.min(1,c*1.08))),p=t.aoBase+(t.aoTip-t.aoBase)*c**.8,m=a+.5*(.03+c*.94);s.push([e.vert(pa(l,u,-f,d,-f*t.sag),ma(d,.84,u,-.54),i+.01,m,o,p*.92),e.vert(pa(l,u,0,d,f*.1),d,i+.25,m,o,p),e.vert(pa(l,u,f,d,-f*t.sag),ma(d,.84,u,.54),i+.49,m,o,p*.92)])}for(let t=0;t<r;t++)e.quad(s[t][0],s[t+1][0],s[t+1][1],s[t][1]),e.quad(s[t][1],s[t+1][1],s[t+1][2],s[t][2])}function ya(e,t,n,r,i=ea){for(let a=0;a<r;a++){let o=.34+(a+n())/r*.62,s=da(t,o),{side:c}=fa(t,o),l=n()<.5?-1:1,u=[s[0]+c[0]*l*t.w*.16,s[1]+.02,s[2]+c[2]*l*t.w*.16],d=t.dx*.22+c[0]*l*.18,f=t.dz*.22+c[2]*l*.18,p=Math.hypot(d,1,f),m=(t.aoBase+(t.aoTip-t.aoBase)*o)*.84,h=Math.min(Ji,t.hang*(.72+n()*.4));ga(e,u,[d/p,-1/p,f/p],[t.dx,.18,t.dz],h,1,m,.02,i)}}function ba(e,t,n){let r=zi(2),i=Bi(2),a=e.cardType(1),o=[],s=[];for(let c=0;c<=n;c++){let l=c/n,u=.28+l*.72,d=da(t,u),{side:f,up:p}=fa(t,u),m=t.hang*(.74+.26*Math.sin(l*Math.PI)),h=ma(f,.82,p,.32),g=(t.aoBase+(t.aoTip-t.aoBase)*u)*.86,_=r+.02+l*.46;o.push(e.vert([d[0],d[1]+.03,d[2]],h,_,i+.485,a,g)),s.push(e.vert([d[0]+t.dx*m*.1,d[1]-m,d[2]+t.dz*m*.1],h,_,i+.05,a,g*.72))}for(let t=0;t<n;t++)e.quad(s[t],s[t+1],o[t+1],o[t])}function xa(e,t,n,r,i,a){e.padId+=1;let o=e.padId*2,s=e.cardType(2),c=a===ra,l=c?i*.04+ua(t.snow*.75,sa,ca)+.03:i*.1+t.snow+.04,u=c?Math.min(l-i*ia,la):-i*t.sag*.6+.05,d=[];for(let c=0;c<=1;c++){let f=n+(r-n)*c,p=da(t,f),{side:m,up:h}=fa(t,f),g=.84+.16*c;d.push(a.map(([t,n,r,a,d])=>e.vert(pa(p,m,t*i,h,n?l:u),ma(h,a,m,r),o+d,c,s,n?g:g*.92)))}for(let t=0;t+1<a.length;t++)e.quad(d[0][t],d[1][t],d[1][t+1],d[0][t+1])}function Sa(e,t,n,r=!1){let i=t.len>1.1?2:1,a=.74/i;for(let o=0;o<i;o++){let i=.12+o*a+n()*a*.16,s=Math.min(qi,t.w*(.3+n()*.14)),c=i+a*(.66+n()*.24);if(r){let e=2*s*(c-i)*t.len,n=Math.sqrt(ua(e,aa,oa)/e),r=(i+c)/2,a=(c-i)*.5*n;s*=n,i=r-a,c=r+a}xa(e,t,i,c,s,r?ra:na)}}var Ca=-2.4,wa=-.25,Ta=14.65,Ea=3.725,Da=2.399963,Oa=3.15,ka=.74,Aa=.46,ja=1.12,Ma=.7,Na=[{seed:4101,rMax:3.3,power:.94,step:.92,gap:.03,crownBase:.12,tipFloor:.06,trunk:.24,droopK:.46,riseK:1.7,whorl:[5.2,2.4],sprig:1.3,density:.8,curtain:.12,snowChance:.34,midTiers:10},{seed:5233,rMax:1.94,power:.62,step:.54,gap:.06,crownBase:1.15,tipFloor:.85,trunk:.34,droopK:1,riseK:1,whorl:[4.3,1.5],sprig:1,density:1,curtain:.72,snowChance:.42,midTiers:15},{seed:6427,rMax:2.62,power:.56,step:.6,gap:.2,crownBase:2.2,tipFloor:1.05,trunk:.47,droopK:1.45,riseK:.7,whorl:[4.4,1.6],sprig:.84,density:1.3,curtain:.86,snowChance:.38,midTiers:14},{seed:7919,rMax:1.15,snag:!0,trunk:.56,shadowRadius:.8}];function Pa(e,t){let n=.84+.16*Ii(0,.16,e),r=Math.max(0,1-e)**+t.power,i=.72+.28*Ii(1,.8,e);return t.rMax*n*r*i}function Fa(e,t){let n=Math.min(1,Math.max(0,(e-Ca)/(Cn-Ca))),r=Math.sin(n*Math.PI);return[r*t.crookX,r*t.crookZ]}function Ia(e,t,{sides:n,segments:r,radius:i,topY:a=Cn*.985,taper:o=.965,type:s=0}){let c=[];for(let l=0;l<=r;l++){let u=l/r,d=Ca+(a-Ca)*u,[f,p]=Fa(d,t),m=1+.34*Ii(.27,.13,u),h=i*(1-u*o)**1.1*m,g=[];for(let t=0;t<=n;t++){let r=t/n*Math.PI*2,i=Math.cos(r),a=Math.sin(r);g.push(e.vert([f+i*h,d,p+a*h],[i,.12,a],t/n*2,d*.42,s,.2+.16*u))}c.push(g)}for(let t=0;t<r;t++)for(let r=0;r<n;r++)e.quad(c[t][r],c[t+1][r],c[t+1][r+1],c[t][r+1])}function La(e,t,n){let r=zi(3),i=Bi(3),a=Cn+.2,o=a-n,[s,c]=Fa(o,t);for(let t of[.4,.4+Math.PI/2]){let l=Math.cos(t)*n*.36,u=Math.sin(t)*n*.36,d=[-Math.sin(t),.2,Math.cos(t)],f=e.vert([s-l,o,c-u],d,r+.02,i+.03,1,.9),p=e.vert([s+l,o,c+u],d,r+.48,i+.03,1,.9),m=e.vert([s+l,a,c+u],d,r+.48,i+.47,1,1),h=e.vert([s-l,a,c-u],d,r+.02,i+.47,1,1);e.quad(f,p,m,h)}}function Ra(e,t,n,r,i,a,o,s,c=.26){let[l,u]=Fa(r,n),d=Math.max(c,Pa(i,t)*o),f=.3+.3*(1-i)*(t.droopK>1.2?1.5:1),p=d*(.05+.34*i*i)*t.riseK,m=Math.min(d*f*t.droopK*(.82+e()*.36),Math.max(0,r+p-t.tipFloor));return{y:r,ox:l,oz:u,dx:Math.cos(a),dz:Math.sin(a),len:d,w:(.2+d*.42)*s,rise:p,droop:m,tipUp:d*(.05+e()*.08),sag:.3+e()*.14,hang:(.26+d*.42)*(.82+e()*.36)*Math.min(1.35,t.droopK),aoBase:.26+i*.26,aoTip:1,snow:0,sprig:t.sprig}}function za(e,t,n,r,i,a){let o=Cn*(.7+r()*.12);Ia(e,n,{sides:a,segments:a>5?8:3,radius:t.trunk,topY:o,taper:.7,type:Ni});let[s,c]=Fa(o,n),l=t.trunk*.3**1.1;Ri(e,[s,o-.05,c],[s+.12,o+.85,c-.08],{r0:l,r1:.012,sides:Math.max(3,a-2),type:Ni,ao:.5});let u=r()*Math.PI*2;for(let a=0;a<i;a++){let s=(a+r())/i,c=1.1+(o-1.5)*s;u+=Da+(r()-.5)*.5;let[l,d]=Fa(c,n),f=(.18+r()*.56)*(1.05-s*.55),p=Math.cos(u),m=Math.sin(u),h=t.trunk*(1-(c-Ca)/(o-Ca)*.7)*.86,g=.03+f*.045;Ri(e,[l+p*h,c,d+m*h],[l+p*(h+f),c-f*(.12+r()*.34),d+m*(h+f)],{r0:g,r1:g*.28,sides:3,type:Ni,ao:.46+r()*.2})}}function Ba(e,t){let n=Fi(e.seed),r=Fi(e.seed^11291),i=new Li(Cn);if(e.snag)return za(i,e,t,n,30,12),i.build();Ia(i,t,{sides:12,segments:10,radius:e.trunk});let a=Cn-.5,o=e.crownBase,s=n()*Math.PI*2;for(;o<a;){let c=(o-e.crownBase)/(a-e.crownBase);s+=Da;let l=Math.max(3,Math.round(e.whorl[0]-c*e.whorl[1]));for(let a=0;a<l;a++){if(c>.14&&n()<e.gap)continue;let u=s+a/l*Math.PI*2+(n()-.5)*.7,d=Ra(n,e,t,o+(n()-.5)*.22,c,u,.76+n()*.36,.94+n()*.2);_a(i,d,n,e.density,r),c<.84&&n()<e.curtain&&ya(i,d,n,d.len>1?2:1,ta),n()<e.snowChance-c*.08&&(d.snow=(.05+d.len*.055)*(.78+n()*.5),Sa(i,d,n,!0))}if(c<.9){let a=s+1.1+(n()-.5)*.6,l=Ra(n,e,t,o+(n()-.5)*.2,c,a,.44+n()*.18,.86);l.aoBase=.14,l.aoTip=.48,l.sprig=e.sprig*.8,_a(i,l,n,Ma,r,!0)}o+=e.step*(1-c*.42)*(.86+n()*.28)}return La(i,t,1.75),i.build()}function Va(e,t){let n=Fi(e.seed+1),r=new Li(Cn);if(e.snag)return za(r,e,t,Fi(e.seed),10,5),r.build();Ia(r,t,{sides:5,segments:3,radius:e.trunk});let i=n()*Math.PI*2;for(let a=0;a<e.midTiers;a++){let o=a/(e.midTiers-1),s=e.crownBase+.05+(Cn-.5-e.crownBase)*o**+ka;i+=Da;let c=o>.72?4:6;for(let a=0;a<c;a++){if(o>.14&&n()<e.gap*.7)continue;let l=i+a/c*Math.PI*2+(n()-.5)*.4,u=Ra(n,e,t,s+(n()-.5)*.18,o,l,.92+n()*.2,ja,Aa);va(r,u,+(u.len<.85),1),o<.8&&n()<e.curtain&&ba(r,u,1)}if(o<.88)for(let a=0;a<2;a++){let c=Ra(n,e,t,s,o,i+.9+a*Math.PI,.5,1);c.aoBase=.14,c.aoTip=.48,va(r,c,1,1)}}return La(r,t,1.9),r.build()}var Ha=e=>Na[e].shadowRadius??Oa;function Ua(e){let t=Na[e],n=Fi(t.seed^24380),r={crookX:(n()-.5)*.26,crookZ:(n()-.5)*.26};return{near:Ba(t,r),mid:Va(t,r),rMax:t.rMax,shadowRadius:Ha(e),trunkRadius:t.trunk}}function Wa(){let e=new Ut;return e.setAttribute(`position`,new Je([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setAttribute(`uv`,new Je([0,0,1,0,1,1,0,1],2)),e.setIndex([0,1,2,0,2,3]),e}var Ga=Math.round(2*J/16),Ka=20261123,qa=17e5,Ja=25,Ya=450,Xa=3.6,Za=8,Qa=.12,$a=40;function eo(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function to(e){let t=e.outerSize,n=e.outerElev,r=(e,r)=>{let i=Math.min(t-1.001,Math.max(0,(e+Y)/(2*Y)*(t-1))),a=Math.min(t-1.001,Math.max(0,(r+Y)/(2*Y)*(t-1))),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return(n[u]*(1-c)+n[u+1]*c)*(1-l)+(n[d]*(1-c)+n[d+1]*c)*l};return(t,n)=>{let i=e.sampleCoreHeight(t,n),a=Math.max(Math.abs(t),Math.abs(n));return a<=6400-Ya?i:i+(r(t,n)-i)*Kn(J-Ya,J-20,a)}}var no=(e,t)=>(Math.floor(t/5)*(Ga/5)+Math.floor(e/5))*5*5+t%5*5+e%5,ro=no;function io(e,t,n,r,i,a,o,s){let c=e=>Math.min(Ga-1,Math.max(0,Math.floor((e+J)/16))),l=new Uint32Array(Ga*Ga+1),u=new Uint32Array(e);for(let n=0;n<e;n++)u[n]=no(c(t[n]),c(r[n])),l[u[n]+1]++;for(let e=0;e<Ga*Ga;e++)l[e+1]+=l[e];let d=l.slice(),f=new Uint32Array(e);for(let t=0;t<e;t++)f[d[u[t]]++]=t;let p=new ArrayBuffer(e*16),m=new Float32Array(p),h=new Uint32Array(p),g=new Float32Array(e),_=new Int8Array(e*2);for(let e=0;e<Ga*Ga;e++){let c=l[e],u=l[e+1],d=u-c;for(let e=u-1;e>c;e--){let t=c+Math.floor(s()*(e-c+1)),n=f[e];f[e]=f[t],f[t]=n}let p=s();for(let e=c;e<u;e++){let s=f[e],l=e*4;m[l]=t[s],m[l+1]=n[s],m[l+2]=r[s],g[e]=a[s],_[e*2]=o[s*2],_[e*2+1]=o[s*2+1],h[l+3]=(i[s]|Math.min(255,Math.floor((e-c+p)/d*256))<<24)>>>0}}return{count:e,floats:m,words:h,cellStart:l,grounds:g,slopes:_}}function ao({terrainData:e,mask:t,ground:n,stride:r,count:i,isClear:a,isFarFromResort:o}){let s=performance.now(),c=eo(Ka),l=t.size,u=2*J/l,d=u*u,f=to(e),p=new Uint16Array(l*l);for(let e=0;e<i;e++){let t=Math.floor((n[e*r]+J)/u),i=Math.floor((n[e*r+2]+J)/u);t>=0&&i>=0&&t<l&&i<l&&p[i*l+t]++}let m=new Float32Array((l+1)*(l+1)).fill(NaN),h=(e,t)=>{let n=t*(l+1)+e;return Number.isNaN(m[n])&&(m[n]=f(-J+e*u,-J+t*u)),m[n]},g=(e,t,n)=>{let r=Xa+n*Math.SQRT2+1;return o(e,t,r)&&a(e,t,r)},_=Math.ceil(l/Za),v=new Int8Array(_*_),y=(e,t)=>{let n=Math.floor(e/Za),r=Math.floor(t/Za),i=r*_+n;if(!v[i]){let e=Za*u;v[i]=g(-6400+(n+.5)*e,-6400+(r+.5)*e,e/2)?1:-1}return v[i]>0},b=new Float32Array(qa),x=new Float32Array(qa),S=new Float32Array(qa),C=new Uint32Array(qa),w=new Float32Array(qa),T=new Int8Array(qa*2),E=J-Ja,D=0;for(let n=0;n<l&&D<qa;n++){let r=-J+n*u;if(!(Math.abs(r+u/2)>E))for(let i=0;i<l&&D<qa;i++){let o=t.data[n*l+i]/255;if(o<.18)continue;let s=-J+i*u;if(Math.abs(s+u/2)>E)continue;let m=h(i,n),_=h(i+1,n),v=h(i,n+1),O=h(i+1,n+1),k=(_+O-m-v)/(2*u),A=(v+O-m-_)/(2*u),j=k*k+A*A;if(j>1.64)continue;let M=(m+_+v+O)/4,N=Xn(s,r,o,M)*d-p[n*l+i];if(N<=0)continue;let P=Math.floor(N);if(c()<N-P&&P++,!P)continue;let F=Zn(180/Math.PI*Math.atan(Math.sqrt(j))),I=Qn(M),ee=$n(s,r),L=Math.ceil(Math.sqrt(P)),R=Math.abs(f(s+u/2,r+u/2)-M)>Qa,z=Math.sqrt(j),te=Math.max(-127,Math.min(127,Math.round(k*$a))),ne=Math.max(-127,Math.min(127,Math.round(A*$a))),re=y(i,n)||g(s+u/2,r+u/2,u/2);for(let t=0;t<P&&D<qa;t++){let n=(t%L+c())/L,i=(Math.floor(t/L)+c())/L,o=s+n*u,l=r+i*u,d=c(),p=c(),h=c(),g=c();if(!re&&!a(o,l,3.6))continue;let y=Yn(d),{rMax:E,trunk:k}=Na[y],A=er(y,p,I,ee),j=tr(y,A,h,E),M=Math.max(Math.abs(o),Math.abs(l))>J-Ya,N=R?f(o,l):(m*(1-n)+_*n)*(1-i)+(v*(1-n)+O*n)*i,P=M?e.sampleHeight(o,l):N,ie=nr(A,j,F,z,E,k);b[D]=o,S[D]=l,x[D]=P-ie,w[D]=P,T[D*2]=te,T[D*2+1]=ne,C[D]=Wn(A,j,y,Math.floor(g*64),0),D++}}}let O=io(D,b,x,S,C,w,T,c);return O.placeMs=Math.round(performance.now()-s),O}var oo=16,so=9.8,co=1.5,lo=.01,uo=Ga*16/2,fo=9.81,po=9,mo=.3,ho=.022,go=.95,_o=.73,vo=class{constructor(){this.ground=null,this.stride=1,this.treeCount=0,this.plainTrees=0,this.stand=null,this.far=null,this.objects=[],this._tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}setTrees(e,t,n){this.ground=e,this.treeCount=t,this.plainTrees=t,this.stride=n}setStand(e){this.stand=e,this.treeCount=this.plainTrees+(e?e.count:0)}setFar(e){this.far=e}get length(){return this.treeCount+this.objects.length}push(...e){return this.objects.push(...e),this.length}readTree(e,t=this._tree){if(e>=this.plainTrees){let n=(e-this.plainTrees)*4,r=Gn(this.stand.words[n+3]);return t.x=this.stand.floats[n],t.y=this.stand.floats[n+1],t.z=this.stand.floats[n+2],t.r=Math.min(go,mo+r*ho),t.h=r*_o,t}let n=e*this.stride,r=this.ground;return t.x=r[n],t.y=r[n+1],t.z=r[n+2],t.r=.75*(r[n+6]/3.15),t.h=10.5*(r[n+7]/12.6),t}at(e){if(e<this.treeCount)return this.readTree(e);let t=e-this.treeCount;return t<this.objects.length?this.objects[t]:this.far.read(t-this.objects.length)}some(e){for(let t=0;t<this.length;t=t+1===this.plainTrees?this.treeCount:t+1)if(e(this.at(t)))return!0;return!1}filter(e){let t=[];for(let n=0;n<this.length;n=n+1===this.plainTrees?this.treeCount:n+1){let r=this.at(n);e(r)&&t.push(n<this.treeCount?{...r}:r)}return t}touches(e,t,n){let r=r=>Math.hypot(e-r.x,t-r.z)<r.r+n;if(this.some(r)||this.far&&this.far.touches(e,t,n))return!0;if(!this.stand)return!1;let i=n+go,a=e=>Math.floor((e+uo)*.0625),o=Math.max(0,a(e-i)),s=Math.min(Ga-1,a(e+i)),c=Math.max(0,a(t-i)),l=Math.min(Ga-1,a(t+i));for(let e=c;e<=l;e++)for(let t=o;t<=s;t++){let n=ro(t,e),i=this.stand.cellStart[n+1];for(let e=this.stand.cellStart[n];e<i;e++)if(r(this.readTree(this.plainTrees+e)))return!0}return!1}},yo=class{constructor(e){let t=e;t instanceof vo||(t=new vo,t.objects=e),this.list=t,this.treeCount=t.treeCount,this.plainTrees=t.plainTrees,this.stand=t.stand,this._rangeStart=new Uint32Array(po),this._rangeEnd=new Uint32Array(po),this._rangeN=0,this._range=0,this._standAt=0,this._farBase=0,this._farScan=t.far?new Int32Array(512):null,this._farN=0,this._farAt=0;let n=t.length,r=e=>{for(let t=0;t<this.plainTrees;t++)e(t);for(let t=this.treeCount;t<n;t++)e(t)},i=e=>(e.kind===`tree`?Math.max(so,e.r+co):e.r+co)+lo,a=1/0,o=1/0,s=-1/0,c=-1/0;r(e=>{let n=t.at(e),r=i(n);n.x-r<a&&(a=n.x-r),n.x+r>s&&(s=n.x+r),n.z-r<o&&(o=n.z-r),n.z+r>c&&(c=n.z+r)}),this.originX=n?a:0,this.originZ=n?o:0,this.invCell=1/oo,this.nx=n?Math.floor((s-a)*this.invCell)+1:0,this.nz=n?Math.floor((c-o)*this.invCell)+1:0;let l=new Uint32Array(this.nx*this.nz+1),u=(e,t)=>{let n=i(e),r=Math.floor((e.x-n-this.originX)*this.invCell),a=Math.min(this.nx-1,Math.floor((e.x+n-this.originX)*this.invCell)),o=Math.floor((e.z-n-this.originZ)*this.invCell),s=Math.min(this.nz-1,Math.floor((e.z+n-this.originZ)*this.invCell));for(let e=Math.max(0,o);e<=s;e++)for(let n=Math.max(0,r);n<=a;n++)t(e*this.nx+n)};r(e=>u(t.at(e),e=>{l[e+1]++}));for(let e=0;e<this.nx*this.nz;e++)l[e+1]+=l[e];let d=new Int32Array(l[this.nx*this.nz]),f=l.slice();r(e=>u(t.at(e),t=>{d[f[t]++]=e})),this.cellStart=l,this.items=d,this._cursor=0,this._end=0,this._farBase=n}seek(e,t,n=-1){this._seekStand(e,t,n),this._seekFar(e,t,n);let r=Math.floor((e-this.originX)*this.invCell),i=Math.floor((t-this.originZ)*this.invCell);if(!(r>=0&&r<this.nx&&i>=0&&i<this.nz)){this._cursor=0,this._end=0;return}let a=i*this.nx+r,o=this.cellStart[a+1],s=this.cellStart[a],c=o;for(;s<c;){let e=s+c>>>1;this.items[e]<=n?s=e+1:c=e}this._cursor=s,this._end=o}_seekFar(e,t,n){this._farN=0,this._farAt=0,this._farScan&&n!==this.treeCount-1&&(this._farN=this.list.far.seek(e,t,fo,n-this._farBase,this._farScan))}_seekStand(e,t,n){if(this._rangeN=0,this._range=0,!this.stand||n>=this.treeCount-1)return;let r=Math.max(0,n+1-this.plainTrees),i=1/16,a=Math.max(0,Math.floor((e-fo+uo)*i)),o=Math.min(Ga-1,Math.floor((e+fo+uo)*i)),s=Math.max(0,Math.floor((t-fo+uo)*i)),c=Math.min(Ga-1,Math.floor((t+fo+uo)*i)),l=this.stand.cellStart,u=this._rangeStart,d=this._rangeEnd;for(let e=s;e<=c;e++)for(let t=a;t<=o;t++){let n=ro(t,e),i=Math.max(l[n],r),a=l[n+1];if(i>=a)continue;let o=this._rangeN++;for(;o>0&&u[o-1]>i;)u[o]=u[o-1],d[o]=d[o-1],o--;u[o]=i,d[o]=a}this._rangeN&&(this._standAt=u[0])}next(){if(this._cursor<this._end&&this.items[this._cursor]<this.plainTrees)return this.items[this._cursor++];for(;this._range<this._rangeN;){if(this._standAt<this._rangeEnd[this._range])return this.plainTrees+this._standAt++;++this._range<this._rangeN&&(this._standAt=this._rangeStart[this._range])}return this._cursor<this._end?this.items[this._cursor++]:this._farAt<this._farN?this._farBase+this._farScan[this._farAt++]:-1}at(e){return e>=this._farBase?this.list.far.read(e-this._farBase):this.list.at(e)}},bo=20261123,xo=48e3,So=1.7,Co=.45,wo=6.5,To=.45,Eo=.095,Do=2.6,Oo=1.4,ko=.42,Ao=[-1,-.5,.5,1],jo=[1.35,.8,0,.8,1.35],Mo=8,No=[[4,.42],[0,.16],[1,.13],[3,.05],[2,.06]],Po=[[0,.48],[1,.36],[4,.16]],Fo=[[4,.58],[2,.22],[3,.2]],Io=[[.7,1.35],[.6,1.5],[.72,1.28],[.7,1.3],[.75,1.25]];function Lo(e,t){let n=0;for(let[r,i]of e)if(n+=i,t<n)return r;return-1}function Ro({terrainData:e,pistes:t,isClear:n,ground:r,stride:i,count:a,edge:o}){let s=Fi(bo),c=new Float32Array(xo*7),l=new Uint8Array(xo),u=0,d=(e,t,r,i,a)=>{if(!n(t,r,Co))return!1;if(e===2){let e=Math.cos(i)*Do*a,o=Math.sin(i)*Do*a;for(let i of Ao)if(!n(t+e*i,r-o*i,Co))return!1;return!0}let o=jo[e]*a;for(let e=0;e<Mo;e++){let i=e/Mo*Math.PI*2;if(!n(t+Math.cos(i)*o,r+Math.sin(i)*o,Co))return!1}return!0},f=(t,n,r,i)=>{if(u>=xo||t<0)return;let[a,o]=Io[t],f=a+s()*(o-a);if(!d(t,n,r,i,f))return;let p=e.sampleHeight(n,r),m=0;if(t===2){let t=Do*f,a=Math.cos(i),o=Math.sin(i),s=e.sampleHeight(n+a*t,r-o*t)-e.sampleHeight(n-a*t,r+o*t);m=Math.max(-.42,Math.min(ko,Math.atan2(s,2*t)))}let h=u*7;c[h]=n,c[h+1]=p,c[h+2]=r,c[h+3]=i,c[h+4]=f,c[h+5]=m,c[h+6]=s(),l[u++]=t};for(let e of t){if(!Ur(e))continue;let t=0;for(let n=0;n+1<e.points.length;n++){let[r,i]=e.points[n],[a,o]=e.points[n+1],c=Math.hypot(a-r,o-i);if(c<.001)continue;let l=(a-r)/c,u=(o-i)/c,d=Math.atan2(-u,l);for(let e=t;e<c;e+=So)for(let t of[-1,1]){let n=Lo(No,s()),a=s(),o=2.4+(n===2?Oo:0)+a*a*wo,c=(s()-.5)*So;f(n,r+l*(e+c)-u*t*o,i+u*(e+c)+l*t*o,n===2?d+(s()-.5)*.7:s()*Math.PI*2)}t=Math.max(0,t+Math.ceil((c-t)/So)*So-c)}}let p=(e,t,n,i)=>{let a=s()*Math.PI*2,o=n+s()*(i-n);f(t,r[e]+Math.cos(a)*o,r[e+2]+Math.sin(a)*o,s()*Math.PI*2)};for(let e=0;e<a;e++){let t=e*i,n=s();o[e]>To&&n<Eo?p(t,Lo(Po,s()),2.2,6.5):n>.973&&p(t,Lo(Fo,s()),1.2,5)}return{count:u,data:c.slice(0,u*7),types:l.slice(0,u)}}var zo=5.6,Bo=10,Vo=34,Ho=3.6,Uo=3,Wo=8,Go=.5,Ko=64,qo=2,Jo=I.localLandmarks?[[-635.33,-567.75]]:[],Yo=.02;function Xo(e){return e.map(e=>({x:e.x,z:e.z,kx:e.kx,kz:e.kz,from:-(zo*e.sc+Bo),to:Vo,half:Ho*e.sc+Uo}))}function Zo(e){let t=Math.ceil(2*J/Ko),n=e=>Math.min(t-1,Math.max(0,Math.floor((e+J)/Ko))),r=new Uint8Array(t*t);for(let i of e){let e=Math.hypot(Math.max(-i.from,i.to),i.half)+Wo;for(let a=n(i.z-e);a<=n(i.z+e);a++)for(let o=n(i.x-e);o<=n(i.x+e);o++)r[a*t+o]=1}return(i,a,o)=>{if(!r[n(a)*t+n(i)])return!1;for(let t of e){let e=i-t.x,n=a-t.z,r=e*t.kx+n*t.kz,s=Math.abs(n*t.kx-e*t.kz),c=Math.max(t.from-r,r-t.to,0),l=Math.max(s-t.half,0);if(c*c+l*l<o*o)return!0}return!1}}function Qo(e,t,n,r){let i=n[0]*t;for(let a=0;a<n.length;a++){let o=(n[a]+1)*t,s=(a+1<n.length?n[a+1]:r)*t;e.copyWithin(i,o,s),i+=s-o}return e.slice(0,i)}function $o(e,t){let{floats:n,words:r,count:i}=e,a=[];for(let e=0;e<i;e++){let i=e*4;t(n[i],n[i+2],(r[i+3]>>>9&127)/16)&&a.push(e)}if(!a.length)return e;let o=Qo(n,4,a,i),s=e.cellStart.slice(),c=0;for(let e=0;e<=Ga*Ga;e++){for(;c<a.length&&a[c]<s[e];)c++;s[e]-=c}return{...e,count:i-a.length,floats:o,words:new Uint32Array(o.buffer),cellStart:s,grounds:Qo(e.grounds,1,a,i),slopes:Qo(e.slopes,2,a,i)}}function es(e,t){let n=[];for(let r=0;r<e.count;r++){let i=r*7;t(e.data[i],e.data[i+2],Go)&&n.push(r)}return n.length?{count:e.count-n.length,data:Qo(e.data,7,n,e.count),types:Qo(e.types,1,n,e.count)}:e}function ts(e,t,n){let{count:r,ground:i}=e,a=[];for(let e=0;e<r;e++){let r=e*t;n(i[r],i[r+2],i[r+6])&&a.push(e)}if(!a.length)return e;let o=new Set(a),s=0,c=new Int32Array(r);for(let e=0;e<r;e++)o.has(e)&&s++,c[e]=s;return{...e,count:r-a.length,matrices:Qo(e.matrices,16,a,r),tints:Qo(e.tints,1,a,r),ground:Qo(i,t,a,r),looks:Qo(e.looks,1,a,r),heroTrees:e.heroTrees.filter(e=>!o.has(e.index)).map(e=>({...e,index:e.index-c[e.index]}))}}function ns(e,t,n){return ts({...e,stand:e.stand?$o(e.stand,n):null,understory:es(e.understory,n)},t,n)}function rs(e,t,n){let r=[];for(let e of n)for(let t=0;t+1<e.points.length;t++){let n=e.points[t],i=e.points[t+1],a=Math.hypot(i.x-n.x,i.z-n.z);a>1e-6&&r.push({x:n.x,z:n.z,kx:(i.x-n.x)/a,kz:(i.z-n.z)/a,from:0,to:a,half:0})}let i=Zo(r),a=Xa+qo;return ts(e.stand?{...e,stand:$o(e.stand,(e,t)=>i(e,t,a))}:e,t,(e,t)=>Jo.some(([n,r])=>Math.hypot(e-n,t-r)<Yo))}var is=2048,as=384,os=64,ss=24e3,cs=12,ls=2304,us=20,ds=4096,fs=140,ps=.55,ms=420,hs=520,gs=760,_s=350,vs=1.5,ys=256*Math.SQRT1_2,bs=350,xs=1700,Ss=250,Cs=180,ws=e=>e*e*(3-2*e);function Ts(e,t,n){let r=t/Math.max(e,1),i=Math.min(1,r*Math.sqrt(r)),a=Math.min(1,Math.max(0,(e-bs)/550));return i*(1+(n-1)*ws(a))}var Es=class{constructor(e){this.size=e,this.used=0,this.starts=[0],this.ends=[e]}alloc(e){for(let t=0;t<this.starts.length;t++){if(this.ends[t]-this.starts[t]<e)continue;let n=this.starts[t];return this.starts[t]+=e,this.starts[t]===this.ends[t]&&(this.starts.splice(t,1),this.ends.splice(t,1)),this.used+=e,n}return-1}free(e,t){let n=0,r=this.starts.length;for(;n<r;){let t=n+r>>1;this.starts[t]<e?n=t+1:r=t}let i=n>0&&this.ends[n-1]===e,a=n<this.starts.length&&this.starts[n]===e+t;i&&a?(this.ends[n-1]=this.ends[n],this.starts.splice(n,1),this.ends.splice(n,1)):i?this.ends[n-1]=e+t:a?this.starts[n]=e:(this.starts.splice(n,0,e),this.ends.splice(n,0,e+t)),this.used-=t}},Ds=class{constructor({terrainData:e,rMax:t,trunk:n}){this.terrainData=e,this.rMax=t,this.trunk=n,this.tiles=[],this.byKey=new Map,this.occupied=null,this.worker=null,this.mainPlanter=null,this.jumpPlanter=null,this.inFlight=0,this.queue=new Float64Array(ds),this.queueMasks=new Uint8Array(rr*rr),this.queueN=0,this.queueAt=0,this.uploads=[],this.uploadAt=0,this.gl=null,this.texture=new nn,this.pool=null,this.rows=0,this.scanFrames=us,this.scan={x:1/0,z:1/0},this.last={x:0,z:0,t:0,speed:0},this.changed=!1,this.started=!1,this.stats={tiles:0,trees:0,poolShare:0,planted:0,planMs:0,waiting:0}}setJumpPlanter(e){this.jumpPlanter=e}prepare(e,t){if(this.gl)return;let n=e.getContext();this.gl=n,this.renderer=e,this.rows=t?os:as,this.pool=new Es(this.rows*is),this._createTexture(),e.domElement.addEventListener(`webglcontextrestored`,()=>{this._createTexture(),this._forgetAll()}),setTimeout(()=>this._start(),0)}_createTexture(){let{gl:e,renderer:t}=this,n=e.createTexture();t.state.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32UI,is,this.rows),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let r=t.properties.get(this.texture);r.__webglTexture=n,r.__webglInit=!0}_forgetAll(){for(let e of this.tiles)e.layers.fill(null);this.tiles.length=0,this.byKey.clear(),this.uploads.length=0,this.uploadAt=0,this.pool=new Es(this.rows*is),this.scanFrames=us,this.changed=!0}_start(){if(this.started)return;this.started=!0;let{terrainData:e,rMax:t,trunk:n}=this,r=e.hasSatellite?e.textures.satOuter.image:null;if(!r)return;let i={width:r.width,elevSize:e.outerSize,rMax:t,trunk:n};try{let t=new Worker(new URL(new URL(`far_worker-CWpwZwTG.js`,import.meta.url).href,``+import.meta.url),{type:`module`});t.onmessage=({data:e})=>this._onWorker(e),t.onerror=e=>{console.warn(`Far forest worker failed, planting on the main thread`,e.message),t.terminate(),this.worker=null,this.inFlight=0;for(let e of this.tiles)e.pending=0;this._startOnMain(r,i)};let n=r.data.slice(),a=e.outerElev.slice();t.postMessage({type:`init`,...i,cover:n,elev:a},[n.buffer,a.buffer]),this.worker=t}catch(e){console.warn(`Far forest worker unavailable, planting on the main thread`,e),this._startOnMain(r,i)}}_startOnMain(e,t){let n=_r(e.data,e.width);this.mainPlanter=new yr({...t,cover:n,stride:1,elev:this.terrainData.outerElev}),this.occupied=vr(n,e.width),this.scanFrames=us}_onWorker(e){if(e.type===`ready`){this.occupied=e.occupied,this.scanFrames=us;return}this.inFlight--,this.stats.planMs+=e.ms;let t=this.byKey.get(e.key);t&&this._receive(t,e.layers),this._pump()}_receive(e,t){for(let n of t){e.pending&=~(1<<n.layer),this.stats.planted+=n.n;let t=e.layers[n.layer];if(t){t.words=n.records,t.floats=new Float32Array(n.records.buffer),t.grounds=n.grounds,t.slopes=n.slopes;continue}if(n.n===0){e.layers[n.layer]={start:0,n:0,ready:!0,words:n.records,floats:null,grounds:n.grounds,slopes:n.slopes};continue}let r=this._allocate(n.n,e,n.layer);if(r<0)continue;let i={start:r,n:n.n,ready:!1,words:n.records,floats:new Float32Array(n.records.buffer),grounds:n.grounds,slopes:n.slopes};e.layers[n.layer]=i,e.y0=Math.min(e.y0,n.y0),e.y1=Math.max(e.y1,n.y1),this.uploads.push({tile:e,layer:i})}}_allocate(e,t,n){let r=this.pool.alloc(e),i=this._score(t.d,n);for(let t=0;r<0&&t<16;t++){let t=null,n=-1,a=i;for(let e of this.tiles)for(let r=0;r<7;r++){let i=e.layers[r];if(!i||!i.n)continue;let o=this._score(e.d,r);o>a&&(t=e,n=r,a=o)}if(!t)return-1;this._dropLayer(t,n),r=this.pool.alloc(e)}return r}_score(e,t){return e+(6-t)*_s}_dropLayer(e,t){let n=e.layers[t];n&&(n.n&&this.pool.free(n.start,n.n),n.n=0,n.ready=!1,e.layers[t]=null,this.changed=!0)}_tile(e,t,n){let r=this.byKey.get(n);return r||(r={key:n,tx:e,tz:t,x:-Y+(e+.5)*256,z:-Y+(t+.5)*256,y0:1/0,y1:-1/0,d:0,pending:0,layers:Array(7).fill(null)},this.byKey.set(n,r),this.tiles.push(r)),r}_scan(e,t,n,r,i){let{occupied:a}=this,o=fs+Math.min(n,xs)*ps,s=r.farEnd+r.farFade+o,c=e=>Math.floor((e+Y)/256),l=Math.max(0,c(e-s)),u=Math.min(rr-1,c(e+s)),d=Math.max(0,c(t-s)),f=Math.min(rr-1,c(t+s)),p=0;for(let n=this.tiles.length-1;n>=0;n--){let a=this.tiles[n],c=a.x-e,l=a.z-t;a.d=Math.max(0,Math.sqrt(c*c+l*l)-ys);let u=Ts(Math.max(0,a.d-o-ms),r.keepR,i),d=!1;for(let e=0;e<7;e++){let t=a.layers[e];t&&(a.d>s+ms||u*256<=pr(e)?this._dropLayer(a,e):(d=!0,a.d>gs&&t.ready&&t.floats&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)))}!d&&!a.pending&&(this.byKey.delete(a.key),this.tiles[n]=this.tiles[this.tiles.length-1],this.tiles.pop())}for(let n=d;n<=f;n++){let c=-Y+(n+.5)*256;for(let d=l;d<=u;d++){let l=n*rr+d;if(this.queueMasks[l]=0,!a[l])continue;let u=-Y+(d+.5)*256;if(Math.max(Math.abs(u),Math.abs(c))+128<6375)continue;let f=Math.max(0,Math.sqrt((u-e)*(u-e)+(c-t)*(c-t))-ys);if(f>s)continue;let m=Ts(Math.max(0,f-o),r.keepR,i),h=this.byKey.get(l),g=f<hs+o,_=0,v=1/0;for(let e=6;e>=0&&!(m*256<=pr(e));e--){if(h&&h.pending&1<<e)continue;let t=h&&h.layers[e];(!t||g&&!t.words)&&(_|=1<<e,v=Math.min(v,this._score(f,e)))}!_||p>=ds||(this.queueMasks[l]=_,this.queue[p++]=Math.floor(v+4096)*67108864+l)}}this.queue.subarray(0,p).sort(),this.queueN=p,this.queueAt=0}_next(){for(;this.queueAt<this.queueN;){let e=this.queue[this.queueAt++]%67108864,t=this.queueMasks[e];if(!t)continue;this.queueMasks[e]=0;let n=Math.floor(e/rr),r=e-n*rr,i=this._tile(r,n,e);i.d=Math.max(0,Math.hypot(i.x-this.last.x,i.z-this.last.z)-ys);let a=[];for(let e=6;e>=0;e--)!(t&1<<e)||i.pending&1<<e||(i.pending|=1<<e,a.push(e));if(a.length)return{tile:i,layers:a}}return null}_pump(){if(this.worker)for(;this.inFlight<cs;){let e=this._next();if(!e)return;this.inFlight++,this.worker.postMessage({type:`plant`,key:e.tile.key,tx:e.tile.tx,tz:e.tile.tz,layers:e.layers})}}_plantOnMain(){let e=performance.now();for(;performance.now()-e<vs;){let e=this._next();if(!e)return;this._receive(e.tile,e.layers.map(t=>this.mainPlanter.plantTileLayer(e.tile.tx,e.tile.tz,t)))}}_bindForUpload(){let{gl:e,renderer:t}=this;t.state.bindTexture(e.TEXTURE_2D,t.properties.get(this.texture).__webglTexture),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4)}_uploadLayer(e,t){let{gl:n}=this,r=t.start,i=0,a=t.n;for(;a>0;){let e=r%is,o=Math.min(a,is-e);n.texSubImage2D(n.TEXTURE_2D,0,e,Math.floor(r/is),o,1,n.RGBA_INTEGER,n.UNSIGNED_INT,t.words,i*4),r+=o,i+=o,a-=o}t.ready=!0,this.changed=!0,e.d>=hs&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)}_upload(){if(this.uploadAt>=this.uploads.length)return;this._bindForUpload();let e=ss;for(;this.uploadAt<this.uploads.length&&e>0;){let{tile:t,layer:n}=this.uploads[this.uploadAt++];n.n&&!n.ready&&(this._uploadLayer(t,n),e-=n.n)}this.uploadAt>=this.uploads.length&&(this.uploads.length=0,this.uploadAt=0)}_plantAround(e,t){if(!this.jumpPlanter)return;let n=e=>Math.max(0,Math.min(rr-1,Math.floor((e+Y)/256))),r=n(e+Cs),i=n(t+Cs);this._bindForUpload();for(let a=n(t-Cs);a<=i;a++)for(let i=n(e-Cs);i<=r;i++){let n=a*rr+i,r=-Y+(i+.5)*256,o=-Y+(a+.5)*256;if(!this.occupied[n]||Math.max(Math.abs(r),Math.abs(o))+128<6375)continue;let s=this._tile(i,a,n);s.d=Math.max(0,Math.sqrt((s.x-e)**2+(s.z-t)**2)-ys);let c=[];for(let e=6;e>=0;e--){let t=s.layers[e];t&&t.words||c.push(this.jumpPlanter.plantTileLayer(i,a,e))}let l=this.uploads.length;this._receive(s,c);for(let e=l;e<this.uploads.length;e++)this._uploadLayer(s,this.uploads[e].layer)}}update(e,t,n,r){if(!this.gl||!this.occupied)return;let i=performance.now(),a=this.last,o=Math.max(1,i-a.t)/1e3,s=Math.hypot(e-a.x,t-a.z);s>Ss&&this._plantAround(e,t);let c=s/o>xs*1.5?a.speed:s/o;a.speed+=(c-a.speed)*Math.min(1,o*4),a.x=e,a.z=t,a.t=i;let l=e-this.scan.x,u=t-this.scan.z;(l*l+u*u>=ls||++this.scanFrames>=us)&&(this.scan.x=e,this.scan.z=t,this.scanFrames=0,this._scan(e,t,a.speed,n,r)),this.worker?this._pump():this.mainPlanter&&this._plantOnMain(),this._upload();let d=this.stats;d.tiles=this.tiles.length,d.trees=this.pool.used,d.poolShare=+(this.pool.used/this.pool.size).toFixed(3),d.waiting=this.queueN-this.queueAt+this.inFlight}},Os=9,ks=2.399963,As=e=>({ox:0,oz:0,rise:0,droop:0,tipUp:.03,sag:.34,hang:.2,aoBase:.32,aoTip:1,snow:0,sprig:.6,...e});function js(e,t,{count:n,radius:r,height:i,ao:a,size:o}){for(let s=0;s<n;s++){let c=.04+(s+.5)/n*.92,l=Math.sqrt(1-c*c),u=s*ks+t()*.4,d=Math.cos(u),f=Math.sin(u),p=[d*l,c,f*l],m=[d*c,-l,f*c],h=o*(.86+t()*.3);ga(e,[d*l*r-m[0]*h*.42,c*i+.12-m[1]*h*.42,f*l*r-m[2]*h*.42],m,p,h,t()<.5?0:1,a*(.85+t()*.15),.05)}}function Ms(){let e=Fi(8101),t=new Li(Os);js(t,e,{count:14,radius:.44,height:.48,ao:.6,size:.42}),js(t,e,{count:34,radius:.9,height:.76,ao:.92,size:.46});for(let n=0;n<3;n++){let r=n*ks+e();Sa(t,As({y:.8-e()*.1,ox:Math.cos(r)*.08,oz:Math.sin(r)*.08,dx:Math.cos(r),dz:Math.sin(r),len:.62,w:.46,snow:.05,droop:.2}),e)}return t.build()}function Ns(){let e=Fi(8209),t=new Li(Os);Ri(t,[0,-.1,0],[0,1.66,0],{r0:.04,r1:.006,sides:4,type:0,ao:.5});let n=e()*Math.PI*2;for(let r=0;r<6;r++){let i=r/5;n+=ks;let a=i>.7?4:5;for(let r=0;r<a;r++){let o=n+r/a*Math.PI*2+(e()-.5)*.5,s=Math.cos(o),c=Math.sin(o),l=.22+e()*.1,u=Math.hypot(1,l);ga(t,[s*.02,.14+i*1.32,c*.02],[s/u,-l/u,c/u],[-.25*s,1,-.25*c],(.66-i*.42)*(.88+e()*.26),e()<.5?0:1,.8+i*.2,.2)}}return ga(t,[0,1.3,0],[0,1,0],[1,0,.3],.46,1,1,0),t.build()}function Ps(){let e=Fi(8317),t=new Li(Os);Ri(t,[-2.6,.12,0],[.2,.13,.05],{r0:.27,r1:.21,sides:10,type:Ni,ao:.62}),Ri(t,[.2,.13,.05],[2.6,.07,-.03],{r0:.21,r1:.15,sides:10,type:Ni,ao:.62,cap:!0}),Ri(t,[-2.59,.12,0],[-2.61,.12,0],{r0:.27,r1:.27,sides:10,type:Ni,ao:.62,cap:!0});for(let n=0;n<4;n++){let r=-1.9+n*1.2+e()*.4,i=n%2?1:-1,a=.32+e()*.42;Ri(t,[r,.2,i*.16],[r+a*.45,.28+e()*.2,i*(.2+a)],{r0:.045,r1:.012,sides:3,type:Ni,ao:.55})}return Sa(t,As({y:.38,ox:-2.3,dx:1,dz:0,len:4.5,w:.62,snow:.075,rise:-.15}),e),t.build()}function Fs(){let e=Fi(8423),t=new Li(Os);Ri(t,[0,-.22,0],[.03,.46,.02],{r0:.42,r1:.29,sides:8,type:0,ao:.5,cap:!0});for(let n=0;n<5;n++){let r=n/5*Math.PI*2+e()*.5,i=Math.cos(r),a=Math.sin(r);Ri(t,[i*.26,.1,a*.26],[i*(.62+e()*.26),-.14,a*(.62+e()*.26)],{r0:.11,r1:.03,sides:4,type:0,ao:.46})}return Sa(t,As({y:.49,ox:-.22,dx:1,dz:.1,len:.46,w:.46,snow:.05}),e),t.build()}function Is(){let e=Fi(8527),t=new Li(Os);for(let n=0;n<9;n++){let n=(e()-.5)*2.2,r=(e()-.5)*2.2,i=e()*Math.PI*2,a=.16+e()*e()*.52;Ri(t,[n,.02,r],[n+Math.cos(i)*a,.015+e()*.04,r+Math.sin(i)*a],{r0:.012+e()*.014,r1:.005,sides:3,type:Ni,ao:.86+e()*.14})}for(let n=0;n<4;n++){let n=(e()-.5)*2,r=(e()-.5)*2,i=e()*Math.PI*2,a=Math.cos(i)*.05,o=Math.sin(i)*.05,s=[n+a,.05,r+o];Ri(t,[n,.04,r],s,{r0:.01,r1:.03,sides:4,type:0,ao:.82}),Ri(t,s,[n+a*2.6,.05,r+o*2.6],{r0:.03,r1:.004,sides:4,type:0,ao:.9})}return t.build()}function Ls(){return[Ms(),Ns(),Ps(),Fs(),Is()]}var Rs=32,zs=3,Bs=16,Vs=.995,Hs=18,Us=[100,95,135,110,72],Ws=[1.5,1.8,3.2,1,1.9],Gs=[900,700,260,240,1100],Ks=class{constructor(e,t,n,r){this.capacity=n,this.triangles=e.index.count/3,this.matrixSlots=[],this.instSlots=[];for(let e=0;e<zs;e++){let e=new dt(new Float32Array(n*16),16),t=new dt(new Float32Array(n*3),3);e.setUsage(pt),t.setUsage(pt),this.matrixSlots.push(e),this.instSlots.push(t)}this.slot=0,this.n=0,this.geometry=e,this.mesh=new it(e,t,n),this.mesh.instanceMatrix=this.matrixSlots[0],e.setAttribute(`aInst`,this.instSlots[0]),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,r.add(this.mesh)}begin(){this.n=0;let e=(this.slot+1)%zs;this.m=this.matrixSlots[e].array,this.a=this.instSlots[e].array}push(e,t,n,r,i,a,o,s){if(this.n>=this.capacity)return;let c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),d=Math.sin(a),f=this.n*16,p=this.m;p[f]=c*u*i,p[f+1]=d*i,p[f+2]=-l*u*i,p[f+3]=0,p[f+4]=-c*d*i,p[f+5]=u*i,p[f+6]=l*d*i,p[f+7]=0,p[f+8]=l*i,p[f+9]=0,p[f+10]=c*i,p[f+11]=0,p[f+12]=e,p[f+13]=t,p[f+14]=n,p[f+15]=1;let m=this.n*3;this.a[m]=o,this.a[m+1]=s,this.a[m+2]=0,this.n++}end(){this.slot=(this.slot+1)%zs;let e=this.matrixSlots[this.slot],t=this.instSlots[this.slot];return this.n>0&&(e.clearUpdateRanges(),e.addUpdateRange(0,this.n*16),e.needsUpdate=!0,t.clearUpdateRanges(),t.addUpdateRange(0,this.n*3),t.needsUpdate=!0),this.mesh.instanceMatrix=e,this.geometry.attributes.aInst=t,this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n*this.triangles}};function qs({records:e,material:t,coreHalf:n}){let r=new It,i={total:e.count,drawn:0,triangles:0},a=Ls().map((e,n)=>new Ks(e,t,Gs[n],r)),o=Math.ceil(2*n/Rs),s=e=>Math.max(0,Math.min(o-1,Math.floor((e+n)/Rs))),c=new Int32Array(o*o+1),l=new Int32Array(e.count);for(let t=0;t<e.count;t++){let n=t*7;l[t]=s(e.data[n+2])*o+s(e.data[n]),c[l[t]+1]++}for(let e=1;e<c.length;e++)c[e]+=c[e-1];let u=c.slice(),d=new Float32Array(e.data.length),f=new Uint8Array(e.count);for(let t=0;t<e.count;t++){let n=u[l[t]]++;d.set(e.data.subarray(t*7,(t+1)*7),n*7),f[n]=e.types[t]}let p=Math.max(...Us),m=new K,h=new lt,g=new tt,_={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},v=!1;function y(e,t,n,r){m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),h.setFromProjectionMatrix(m);for(let e of a)e.begin();let l=s(t-p),u=s(t+p),_=s(r-p),v=s(r+p);for(let e=_;e<=v;e++)for(let i=l;i<=u;i++){let s=c[e*o+i+1];for(let l=c[e*o+i];l<s;l++){let e=l*7,i=f[l],o=d[e]-t,s=d[e+1]-n,c=d[e+2]-r,u=Us[i],p=o*o+s*s+c*c;if(p>u*u||(g.center.set(d[e],d[e+1],d[e+2]),g.radius=Ws[i]*d[e+4]+6,!h.intersectsSphere(g)))continue;let m=Math.min(1,(u-Math.sqrt(p))/Hs);a[i].push(d[e],d[e+1],d[e+2],d[e+3],d[e+4],d[e+5],d[e+6],Math.max(m,.001))}}let y=0,b=0;for(let e of a)b+=e.end(),y+=e.n;i.drawn=y,i.triangles=b}function b(e){let t=We();if(r.visible=!t,t){v=!0;return}let n=e.matrixWorld.elements,i=n[12],a=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=i-_.x,d=a-_.y,f=o-_.z;u*u+d*d+f*f<Bs&&s*_.fx+c*_.fy+l*_.fz>Vs&&!v||(v=!1,Object.assign(_,{x:i,y:a,z:o,fx:s,fy:c,fz:l}),y(e,i,a,o))}return{group:r,stats:i,update:b}}var Js=2.72,Ys=.54,Xs=I.plainStructures?.stopRangeM??[7,15],Zs=I.plainStructures?.stopRangeM??[7,16],Qs=36,$s=.24,ec=.62,tc=1.6,nc=1.8,rc=2.6,ic=.16,ac=3.2,oc=.6,sc=.65,cc=5,lc=2.75,uc=.8,dc=5.5,fc=11,pc=8,mc=2,hc=4,{clamp:gc}=Ht,_c=e=>e*e*(3-2*e),vc=(e,t,n)=>_c(gc((e-t)/(n-t),0,1)),yc=(e,t)=>(e%t+t)%t,bc=e=>Math.atan2(Math.sin(e),Math.cos(e)),xc=(e,t)=>Math.atan2(e,-t);function Sc(e){let t=new Rt(e.map(e=>new q(e.x,0,e.z)),!1,`centripetal`),n=t.getSpacedPoints(Math.max(16,Math.ceil(t.getLength()/1.5))),r=t.getLength()/(n.length-1);return{points:n,step:r,length:r*(n.length-1)}}function Cc(e,t,n){let r=gc(t/e.step,0,e.points.length-1.001),i=Math.floor(r),a=e.points[i],o=e.points[i+1],s=r-i;return n.x=a.x+(o.x-a.x)*s,n.z=a.z+(o.z-a.z)*s,n.yaw=xc(o.x-a.x,o.z-a.z),n}function wc(e,t,n){let r=n.x-t.x,i=n.z-t.z,a=gc(((e.x-t.x)*r+(e.z-t.z)*i)/Math.max(1e-6,r*r+i*i),0,1);return Math.hypot(e.x-(t.x+r*a),e.z-(t.z+i*a))}function Tc(e,t,n){let{exit:r}=e,i=Math.sin(r.yaw),a=-Math.cos(r.yaw),o=[{x:n.x,z:n.z},{x:t.p.x+t.dir.x*t.length*.5,z:t.p.z+t.dir.y*t.length*.5},t.end];if(Math.hypot(r.x-t.end.x,r.z-t.end.z)>26){o.push({x:t.end.x+t.dir.x*7,z:t.end.z+t.dir.y*7});let e=ac+Math.max(t.rise,1)/ec+5;wc(t.p,t.end,r)<e&&o.push({x:t.p.x-t.f.x*(e+7),z:t.p.z-t.f.y*(e+7)}),o.push({x:r.x-i*10,z:r.z-a*10})}return o.push({x:r.x,z:r.z}),o}function Ec({terrainData:e,resort:t,colliders:n}){let r=(t,n,r)=>{let i=new q,a=n,o=1/0;for(let s=n;s<=r;s+=.5){t.loop.at(s,i);let n=i.y-Js-Ys-e.sampleHeight(i.x,i.z);n<o&&(o=n,a=s)}return a},i=(t,n,r)=>{for(let i=1;i<=Qs;i+=.5)if(r-$s*i<=e.sampleHeight(t.x+n.x*i,t.z+n.y*i))return i;return Qs},a=(e,t,r,a,o,s)=>{let c=n.filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<50),l=null,u=1/0;for(let n of[0,.4,-.4,.8,-.8]){let d=Math.cos(n),f=Math.sin(n),p=new rt(r.x*d-r.y*f,r.x*f+r.y*d);if((o?1:-1)*p.dot(t)>.5)continue;let m=i(e,p,a),h=0;for(let t=1.5;t<=m+8;t+=1.5){let n=e.x+p.x*t,r=e.z+p.y*t;c.some(e=>Math.hypot(e.x-n,e.z-r)<e.r+1.3)&&h++}let g=s?new rt(s.x-e.x,s.z-e.z).normalize().dot(p):1,_=m+h*30+Math.abs(n)*1.5+(1-g)*5;_<u&&(u=_,l={dir:p,length:m})}return l},o=(t,n,r,i)=>{let o=t.loop.at(n,new q),s=t.loop.at(n+1.2,new q),c=new rt(s.x-o.x,s.z-o.z).normalize(),l=new rt(-c.y,c.x),u=l.x*(o.x-r.x)+l.y*(o.z-r.z)>=0?1:-1,d=l.clone().multiplyScalar(u),f=o.y-Js-Ys,p=f-e.sampleHeight(o.x,o.z),{dir:m,length:h}=a(o,c,d,f,i,i?t.exit:null),g=new rt(-m.y,m.x),_={x:o.x+m.x*h,z:o.z+m.y*h},v=t.seats===1?0:-t.seats*.29+.29;return{s:n,p:o,f:c,dir:m,across:g,outward:d,end:_,length:h,rise:p,deckY:f,stand:{x:o.x+l.x*v+c.x*.12,z:o.z+l.y*v+c.y*.12}}},s=new Map;for(let e of t.lifts){let t=e.loop.upLength;s.set(e,{board:o(e,r(e,Xs[0],Xs[1]),e.base,!1),unload:o(e,r(e,t-Zs[1],t-Zs[0]),e.top,!0)})}return s}function Dc(e){let t=[];for(let[n,{board:r,unload:i}]of e){for(let e of[r,i])t.push({x:e.p.x,z:e.p.z,kx:e.dir.x,kz:e.dir.y,from:-4.2,to:e.length+pc,half:4.2});let{points:e}=Sc(Tc(n,i,i.stand));for(let n=0;n+hc<e.length;n+=hc){let r=e[n],i=e[n+hc],a=Math.hypot(i.x-r.x,i.z-r.z);a<.001||t.push({x:r.x,z:r.z,kx:(i.x-r.x)/a,kz:(i.z-r.z)/a,from:0,to:a,half:mc})}}return t}function Oc({terrainData:e,resort:t,physics:n,colliders:r,markWorldOpaque:i}){let a=i(new kt({color:new G(1.62,1.67,1.76),roughness:.84,metalness:0,normalMap:e.textures.snowNormal,normalScale:new rt(.3,.3)})),o=e=>{let{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,deckY:u,stand:d}=e,f=0,p=(e,t)=>{let r=e-n.x,o=t-n.z,s=r*i.x+o*i.y,l=r*a.x+o*a.y,d=s<=-1?0:s>=1?s:(s+1)*(s+1)/4,p=s<-4.2?-4.2-s:s>c?s-c:0,m=Math.max(0,Math.abs(l)-ac);f=Math.sqrt(p*p+m*m);let h=f<tc?f*f/(2*tc):f-tc/2,g=ic*vc(f,.8,3.2)*Math.sin(e*.53+t*.21)*Math.cos(t*.47-e*.17);return u-$s*d-ec*h+g};return{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,profile:p,height:(e,t,n)=>{let r=p(e,t),i=Math.max(.04,nc*vc(f,0,rc)),a=r-n;if(a<=-i)return n;if(a>=i)return r;let o=(i-Math.abs(a))/i;return Math.max(n,r)+o*o*i/4},stand:d,yaw:xc(r.x,r.y)}},s=t=>{let n=Math.max(t.rise,1)/ec+tc/2+nc+1,r=-4.2-n,i=t.length+n,o=ac+n,s=Math.ceil((i-r)/.9),c=Math.ceil(2*o/.9),l=[],u=[],d=[],f=[];for(let n=0;n<=c;n++){let a=-o+2*o*n/c;for(let n=0;n<=s;n++){let o=r+(i-r)*n/s,c=t.p.x+t.dir.x*o+t.across.x*a,d=t.p.z+t.dir.y*o+t.across.y*a,p=e.sampleHeight(c,d),m=t.height(c,d,p),h=1-vc(m-p,.015,.14);l.push(c,m+.03-h*.4,d),u.push(c/3.5,d/3.5);let g=.55,_=t.height(c+g,d,e.sampleHeight(c+g,d))-t.height(c-g,d,e.sampleHeight(c-g,d)),v=t.height(c,d+g,e.sampleHeight(c,d+g))-t.height(c,d-g,e.sampleHeight(c,d-g)),y=1/Math.hypot(_,2*g,v);f.push(-_*y,2*g*y,-v*y)}}for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*(s+1)+t,r=n+1,i=n+s+1,a=i+1;d.push(n,i,r,r,i,a)}let p=new Ut;p.setAttribute(`position`,new Je(l,3)),p.setAttribute(`uv`,new Je(u,2)),p.setIndex(d),p.computeVertexNormals(),p.attributes.normal.getY(Math.floor((c+1)*(s+1)*.5))<0&&p.setIndex(d.slice().reverse()),p.setAttribute(`normal`,new Je(f,3));let m=new Et(p,a);return m.receiveShadow=!0,m},c=t.liftPlan||Ec({terrainData:e,resort:t,colliders:r}),l=new Map;for(let e of t.lifts){let n=c.get(e),r=o(n.board),i=o(n.unload);t.group.add(s(r),s(i)),i.route=t=>Tc(e,i,t),e.rideFrom=r.s,e.rideTo=i.s,l.set(e,{board:r,unload:i})}t.liftSites=l;let u=null,d=(t,n)=>{let r=e.sampleHeight(t,n);return u&&(r=u.board.height(t,n,r),r=u.unload.height(t,n,r)),r},f=(e,t,r,i,a)=>{let o=n.state,s=d(e,t),c=.6,l=(d(e+c,t)-d(e-c,t))/(2*c),u=(d(e,t+c)-d(e,t-c))/(2*c);o.x=e,o.y=s,o.z=t,o.terrainY=s,o.yaw=r,o.vx=Math.sin(r)*i,o.vy=0,o.vz=-Math.cos(r)*i,o.speed=i,o.grounded=!0,o.crouch=a,o.edgeAngle=0,o.edgeDeg=0,o.sprayRate=0,o.slopeDeg=Ht.radToDeg(Math.atan(Math.hypot(l,u))),o.normal.set(-l*.6,1,-u*.6).normalize(),n._smoothNormal.copy(o.normal),n._updateGroundedQuaternion()},p=(e,t)=>yc(t*(e.loop.length/e.chairCount)+e.phase,e.loop.length),m=new q,h=new q,g=e=>{let t=e.lift,n=p(t,e.chair);t.loop.at(n,m),t.loop.at(n+1.2,h);let r=Math.hypot(h.x-m.x,h.z-m.z)||1,i=(h.x-m.x)/r,a=(h.z-m.z)/r,o=t.seats===1?0:-t.seats*.29+.29;return{x:m.x-a*o+i*.12,z:m.z+i*o+a*.12,yaw:xc(i,a)}},_=(e,t)=>{let r=n.state,i={x:r.x,z:r.z},a=[i];return wc(e.base,i,t.end)<6.5&&a.push({x:e.base.x+t.outward.x*11,z:e.base.z+t.outward.y*11}),Math.hypot(i.x-t.end.x,i.z-t.end.z)>3&&a.push(t.end),a.push(t.stand),Sc(a)},v=(e,t)=>Sc(Tc(e,t,n.state)),y={x:0,z:0,yaw:0};return{surfaceHeight:d,begin(e){let r=e.speed,i=t.startRide(e),a=e.speed;e.speed=r,e.playerChair=-1,u=l.get(e);let o=_(e,u.board);return Object.assign(i,{phase:`approach`,label:`Подъезжаем к посадке`,stand:1,time:null,t:0,chair:-1,normalSpeed:r,fullSpeed:a,path:o,travelled:0,approachTime:gc(o.length/7,1.4,3.6),yaw:n.state.yaw,head:0,camYaw:0,prevGap:1/0,v:0,vMax:0,done:!1})},end(e){t.endRide(e),u=null},update(e,t){e.time===null&&(e.time=t);let r=gc(t-e.time,0,.1);e.time=t;let{lift:i}=e,a=l.get(i);if(e.phase===`approach`){e.t+=r;let t=gc(e.t/e.approachTime,0,1),n=_c(t)*e.path.length,o=r>0?(n-e.travelled)/r:0;e.travelled=n,Cc(e.path,n,y);let s=vc(t,.62,1),c=y.yaw+bc(a.board.yaw-y.yaw)*s;if(e.yaw+=bc(c-e.yaw)*Math.min(1,r*8),f(y.x,y.z,e.yaw,o,.15),t>=1){let t=-1,n=1/0;for(let e=0;e<i.chairCount;e++){let r=yc(a.board.s-p(i,e),i.loop.length);r>=cc&&r<n&&(n=r,t=e)}e.chair=t,e.prevGap=n,i.playerChair=t,e.phase=`wait`,e.label=`Кресло подходит`}}else if(e.phase===`wait`){let t=yc(a.board.s-p(i,e.chair),i.loop.length),o=t<.05||t>e.prevGap+1;e.prevGap=t,i.speed=gc(t*1.5,e.normalSpeed,14),e.head=Math.min(1,e.head+r*2.6);let s=e.head*vc(t,1.6,4.4);e.yaw=a.board.yaw,e.camYaw=s*lc,n.lookYawOff=0,n.lookPitchOff=-.08+s*.2,f(a.board.stand.x,a.board.stand.z,e.yaw,0,.15+.5*(1-vc(t,.2,2.6))),o&&(i.speed=e.normalSpeed,e.phase=`sit`,e.label=`Садимся`,e.t=0)}else if(e.phase===`sit`){e.t+=r;let t=gc(e.t/oc,0,1);e.stand=1-_c(t),e.camYaw*=Math.max(0,1-r*9),n.lookPitchOff+=(-.08-n.lookPitchOff)*Math.min(1,r*9);let a=g(e);f(a.x,a.z,a.yaw,e.normalSpeed,.65+.2*t),t>=1&&(e.camYaw=0,e.phase=`ride`,e.label=`${Math.round(i.baseElev)} → ${Math.round(i.topElev)} м · Пробел — сразу наверх`)}else if(e.phase===`ride`){let t=p(i,e.chair);i.speed=Math.max(e.normalSpeed,Math.min(e.fullSpeed,e.normalSpeed+uc*Math.max(0,t-a.board.s),e.normalSpeed+uc*Math.max(0,a.unload.s-t))),t>=a.unload.s&&t<i.loop.upLength&&(i.speed=e.normalSpeed,e.phase=`rise`,e.label=`Выход с кресла`,e.t=0)}else if(e.phase===`rise`){e.t+=r;let t=gc(e.t/sc,0,1);e.stand=_c(t);let n=g(e);f(n.x,n.z,n.yaw,e.normalSpeed,.65-.45*t),e.yaw=n.yaw,t>=1&&(e.stand=1,e.path=v(i,a.unload),e.travelled=0,e.v=e.normalSpeed,e.vMax=gc(e.path.length/4.2,7,20),e.phase=`descend`)}else if(e.phase===`descend`){let t=e.path.length-e.travelled,n=Math.min(e.vMax,fc+t*.5);e.v=Math.min(n,e.v+dc*r),e.travelled+=e.v*r,Cc(e.path,e.travelled,y),e.yaw+=bc(y.yaw-e.yaw)*Math.min(1,r*7),f(y.x,y.z,e.yaw,e.v,.2),e.travelled>=e.path.length&&(e.done=!0)}}}}var kc=new q;function Ac(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;kc.copy(t),kc[r]=0,kc.normalize();let l=.5*o/(o+s),u=1-kc.angleTo(e)/c;return Math.sign(kc[n])===1?u*l:s/(o+s)+l+l*(1-u)}var jc=class extends Pt{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new q,s=new q,c=new q(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new q,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=Ac(p,s,`z`,`y`,i,n),d[a+1]=1-Ac(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-Ac(p,s,`z`,`y`,i,n),d[a+1]=1-Ac(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-Ac(p,s,`x`,`z`,i,e),d[a+1]=Ac(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-Ac(p,s,`x`,`z`,i,e),d[a+1]=1-Ac(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-Ac(p,s,`x`,`y`,i,e),d[a+1]=1-Ac(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=Ac(p,s,`x`,`y`,i,e),d[a+1]=1-Ac(p,s,`y`,`x`,i,t)}}},Mc=`modulepreload`,Nc=function(e,t){return new URL(e,t).href},Pc={},Fc=function(e){return e.pathname.endsWith(`.css`)},Ic=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Lc=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Nc(t,n);let r=s(t),i=Fc(r);return Ic(Pc,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Mc,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function Rc(e){let{GLTFLoader:t}=await Lc(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-DwwijrTE.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1,2]),import.meta.url),n=await new t().loadAsync(e);n.scene.updateMatrixWorld(!0);let r=[];return n.scene.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone();t.applyMatrix4(e.matrixWorld),t.attributes.normal||t.computeVertexNormals();let n=t.attributes.position.count,[i,a,o=``]=e.name.split(`_`);r.push({group:i,look:a,label:o,position:Float32Array.from(t.attributes.position.array),normal:Float32Array.from(t.attributes.normal.array),index:t.index?Array.from(t.index.array):Array.from({length:n},(e,t)=>t)}),t.dispose(),e.geometry.dispose(),e.material?.dispose?.()}),r}function zc(e,t){return Promise.race([e,new Promise(e=>setTimeout(()=>e(null),t))])}var Bc=`./assets/resort/kapriz_facade.glb`,Vc=[`winn`,`winw`,`baln`,`balw`,`col`],Hc=null;async function Uc(){try{let e={};for(let t of await Rc(Bc)){let n=new Ut;n.setAttribute(`position`,new Tt(t.position,3)),n.setAttribute(`normal`,new Tt(t.normal,3)),n.setIndex(t.index),(e[t.group]??=[]).push({look:t.look,geometry:n})}let t=Vc.filter(t=>!e[t]);if(t.length)throw Error(`missing ${t.join(`, `)}`);let n=new Gt;for(let[t,r]of[[`winn`,.15],[`baln`,.9]]){n.makeEmpty();for(let r of e[t])r.geometry.computeBoundingBox(),n.union(r.geometry.boundingBox);if(n.max.z<r)throw Error(`${t} faces the wall`)}return e}catch(e){return console.warn(`Kapriz facade model not loaded, keeping the built-in one:`,e?.message??e),null}}function Wc(e){Hc=e}var Gc=()=>Hc!==null,Kc=new q,qc=new K,Jc=new W,Yc=new q(1,1,1),Xc=new q(0,1,0);function Zc(e,t,n,r,i,a,o,s){qc.compose(Kc.set(r,i,a),Jc.setFromAxisAngle(Xc,o),Yc);for(let r of Hc[n]){let[n,i]=s[r.look]??s.trim,a=r.geometry.clone();a.applyMatrix4(qc),t.push(e.surf(a,n,i))}}var Qc=4,$c=3.05,el=.55,tl=1.62,nl=3.7,rl=2.2,il=1.05,al=1.02,ol=1.15,sl=3.4,cl=3.7,ll=.75,ul=.25,dl=5.2,fl=3.3,pl=[{x:-21,w:11.1,columns:[-3.7,0,3.7]},{x:0,w:14.8,columns:[-5.6,-1.9,1.9,5.6]},{x:21,w:11.1,columns:[-3.7,0,3.7]}],ml=16184298,hl=14867144,gl=6175266,_l=2240575,vl=9395248,yl=3113561,bl=12033150,xl=new G(.22,1.05,.6),Sl=new G(1.8,1.55,1.22),Cl=new G(2.1,2,1.85);function wl(e,t){let{PBR:n,SNOW:r}=e.kit;return{frame:[gl,n.paint],glass:[_l,[n.glass[0],n.glass[1],t]],trim:[hl,n.paint],wood:[vl,n.fabric],snow:[r,n.snow],wall:[ml,n.paint]}}function Tl(e,t,n,r,i,a=0){for(let o=a;o<Qc;o++)o>=i?Dl(e,t,o,n,r):El(e,t,e.plinthTop+tl+o*$c,n,r)}function El(e,t,n,r,i){let{box:a,PBR:o}=e.kit,{L0:s,L1:c}=e,l=i?1.9:1.3,u=[o.glass[0],o.glass[1],e.glow()];c.flat.push(a(l+.16,1.66,.06,t,n,r+.04,4602159,u)),Gc()?Zc(e.kit,s.flat,i?`winw`:`winn`,t,n,r,0,wl(e,u[2])):(s.flat.push(a(l+.22,1.74,.07,t,n,r+.03,gl,o.paint)),s.flat.push(a(l,1.52,.05,t,n,r+.07,_l,u)),s.flat.push(a(.06,1.52,.05,t,n,r+.1,gl,o.paint)),s.flat.push(a(l+.42,.07,.24,t,n-.9,r+.11,hl,o.paint)))}function Dl(e,t,n,r,i){let{box:a,PBR:o,SNOW:s}=e.kit,{L0:c,L1:l}=e,u=e.plinthTop+n*$c+.04,d=i?3.05:2.75,f=r+il,p=r+il/2,m=u+al,h=[o.glass[0],o.glass[1],e.glow()];if(l.flat.push(a(d,.13,il,t,u-.07,p,hl,o.fabric)),l.flat.push(a(d,al,.05,t,u+al/2,f,vl,o.fabric)),l.flat.push(a(1.7,2.1,.05,t,u+1.1,r+.04,4602159,h)),Gc()){Zc(e.kit,c.flat,i?`balw`:`baln`,t,u,r,0,wl(e,h[2]));return}c.flat.push(a(1.1,2.26,.07,t-.42,u+1.13,r+.03,gl,o.paint)),c.flat.push(a(.9,2.08,.05,t-.42,u+1.12,r+.07,_l,h)),c.flat.push(a(.92,1.46,.07,t+.62,u+1.42,r+.03,gl,o.paint)),c.flat.push(a(.74,1.28,.05,t+.62,u+1.42,r+.07,_l,h)),c.flat.push(a(d,.13,1.1,t,u-.07,p,hl,o.paint)),c.flat.push(a(d-.12,.09,.9500000000000001,t,u+.045,p,s,o.snow)),c.flat.push(a(d,.07,.08,t,m,f,vl,o.fabric)),c.flat.push(a(d,.05,.06,t,u+.14,f,vl,o.fabric)),c.flat.push(a(d-.1,.04,.09,t,m+.06,f,s,o.snow));for(let e of[-1,1]){let n=t+e*(d-.06)/2;c.flat.push(a(.07,al,.07,n,u+al/2,f,vl,o.fabric)),c.flat.push(a(.06,.06,il,n,m,p,vl,o.fabric))}let g=i?11:9;for(let e=1;e<g;e++)c.flat.push(a(.045,.88,.035,t-d/2+e*d/g,u+al/2+.07,f,vl,o.fabric))}function Ol(e,t,n){let{box:r,PBR:i}=e.kit;for(let a=1;a<=Qc;a++)e.L0.flat.push(r(t,.09,.08,0,e.plinthTop+a*$c-.03,n+.04,hl,i.paint));e.L0.flat.push(r(t+.12,.14,.16,0,e.plinthTop+.06,n+.06,hl,i.paint))}function kl(e,t,n){for(let r=-e.w/2+rl;r<=e.w/2-rl+.01;r+=nl){if(n&&pl.some(e=>Math.abs(r-e.x)<e.w/2+1))continue;let i=Math.round((r+e.w/2)/nl);Tl(e,r,t,!1,i%2?1:Qc)}}function Al(e){let{box:t,tbox:n,flatOf:r,PBR:i}=e.kit,{L0:a,L1:o,L2:s,w:c,d:l,plinthTop:u,wallTop:d,rng:f}=e,p=(u+d)/2;a.concrete.push(n(`concrete`,c+.3,u,l+.3,0,u/2,0,Sl,0,0,0,f()*2,f())),a.flat.push(t(c,d-u,l,0,p,0,ml,i.paint)),o.flat.push(t(c+.2,u,l+.2,0,u/2,0,r(`concrete`,Sl),i.fabric)),o.flat.push(t(c,d-u,l,0,p,0,ml,i.fabric)),s.flat.push(t(c+.2,u,l+.2,0,u/2,0,bl,i.fabric)),s.flat.push(t(c,d-u,l,0,p,0,ml,i.fabric));for(let e of[-1,1])for(let n=0;n<Qc;n++)s.flat.push(t(c-2.4,1.25,.06,0,u+tl+n*$c,e*(l/2+.04),5660779,i.fabric));for(let n of[-1,1]){let r=n*(c/2+.03);for(let e=1;e<=Qc;e++)a.flat.push(t(.08,.09,l,n*(c/2+.04),u+e*$c-.03,0,hl,i.paint));for(let e of[-1,1])a.flat.push(t(.1,d-u,.34,n*(c/2+.04),p,e*(l/2-.15),hl,i.paint));for(let s=0;s<Qc;s++)for(let l of[-4.4,0,4.4]){let d=u+tl+s*$c,f=e.glow();Gc()?Zc(e.kit,a.flat,`winn`,c/2*n,d,l,n*Math.PI/2,wl(e,f)):(a.flat.push(t(.07,1.72,1.5,r,d,l,gl,i.paint)),a.flat.push(t(.05,1.5,1.26,r+n*.035,d,l,_l,[i.glass[0],i.glass[1],f]))),o.flat.push(t(.06,1.6,1.4,r,d,l,4602159,[i.glass[0],i.glass[1],f]))}}}function jl(e){let{box:t,tbox:n,surf:r,cyl:i,snowSlab:a,roofPrism:o,PBR:s,SNOW:c}=e.kit,{L0:l,L1:u,L2:d,w:f,d:p,wallTop:m,rng:h}=e,g=p/2+ll,_=f/2+ll,v=Math.atan2(cl,g),y=Math.hypot(g,cl);for(let e of[-1,1]){l.iron.push(n(`iron`,_*2,.1,y,0,m+cl/2,e*g/2,xl,e*v,0,0,h()*2));let i=a(_*2-.5,y*.62,.3,h);i.rotateX(e*v);let o=y*.1;i.translate(0,m+cl/2+Math.cos(v)*.1+Math.sin(v)*o,e*(g/2+Math.sin(v)*.1-Math.cos(v)*o)),l.flat.push(r(i,c,s.snow)),u.flat.push(t(_*2-.6,.07,y*.58,0,m+cl/2+.22,e*(g/2-.2),c,s.snow,e*v)),l.flat.push(t(_*2+.08,.32,.1,0,m-.08,e*g,yl,s.paint)),l.flat.push(t(_*2,.05,g-p/2,0,m-.2,e*(p/2+(g-p/2)/2),hl,s.paint))}l.flat.push(t(_*2-.2,.16,.42,0,m+cl+.06,0,yl,s.paint)),u.flat.push(o(g,_,3.75,m,yl,s.paint)),d.flat.push(o(g,_,cl,m,yl,s.fabric));for(let e of[-27,-10.5,10.5,27]){let n=m+cl*.72;l.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,bl,s.fabric)),l.flat.push(t(1.04,.1,.76,e,n+1.84,-2.1,3881530,s.dark)),l.flat.push(i(.4,.5,.2,e,n+1.98,-2.1,c,s.snow,`y`,8)),u.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,bl,s.fabric))}for(let t of[-1,1]){let n=t*(f/2+.01),i=()=>r(t>0?e.kit.triGeo([n,m,-p/2],[n,m+cl*.96,0],[n,m,p/2]):e.kit.triGeo([n,m,-p/2],[n,m,p/2],[n,m+cl*.96,0]),ml,s.paint);l.flat.push(i()),u.flat.push(i())}}function Ml(e,t){let{box:n,bar:r,surf:i,triGeo:a,snowSlab:o,roofPrism:s,PBR:c,SNOW:l,V:u}=e.kit,{L0:d,L1:f,d:p,plinthTop:m,wallTop:h,rng:g}=e,_=(m+h)/2,v=p/2+ol,y=h+.05,b=t.w/2+.45,x=()=>{let e=s(b,4.75/2,sl,y,yl,c.paint);return e.rotateY(Math.PI/2),e.translate(t.x,0,p/2+-2.45/2+.25),e};d.flat.push(x()),f.flat.push(x()),d.flat.push(n(t.w,h-m,ol,t.x,_,p/2+ol/2,ml,c.paint)),f.flat.push(n(t.w,h-m,ol,t.x,_,p/2+ol/2,ml,c.fabric));let S=v+ul+.02,C=sl*((t.w/2+.2)/b)-.08,[w,T,E]=[[t.x-t.w/2-.2,y,S],[t.x+t.w/2+.2,y,S],[t.x,y+C,S]];d.flat.push(i(a(w,T,E),ml,c.paint)),f.flat.push(i(a(w,T,E),ml,c.fabric));let D=Math.atan2(sl,b),O=Math.hypot(b,sl);for(let e of[-1,1]){d.flat.push(r(u(t.x+e*b,y-.04,S+.1),u(t.x,y+sl,S+.1),.13,yl,c.paint,5));let n=o(4.25,O*.8,.24,g);n.rotateX(e*D),n.rotateY(Math.PI/2),n.translate(t.x+e*b/2,y+sl/2+.1,p/2+-2.45/2+.25),d.flat.push(i(n,l,c.snow))}let k=t.x===0;for(let n of t.columns)Tl(e,t.x+n,v,k,1,+!!k);d.flat.push(n(t.w+.1,.09,.08,t.x,h-.28,v+.04,hl,c.paint));for(let e=1;e<Qc;e++)d.flat.push(n(t.w,.08,.07,t.x,m+e*$c-.03,v+.04,hl,c.paint));for(let e of[-1,1])d.flat.push(n(.34,h-m,.1,t.x+e*(t.w-.3)/2,_,v+.05,hl,c.paint));if(k&&e.signUv){let n=()=>e.kit.atlasQuad(4.2,2.1,e.signUv,t.x,y+1.12,S+.05);d.atlas.push(n()),f.atlas.push(n())}else k||(d.flat.push(n(1.7,.86,.07,t.x,y+1.05,S+.03,gl,c.paint)),d.flat.push(n(1.5,.68,.05,t.x,y+1.05,S+.07,_l,[c.glass[0],c.glass[1],.5])))}function Nl(e){let{box:t,cyl:n,ball:r,bar:i,tbox:a,surf:o,triGeo:s,roofPrism:c,snowSlab:l,atlasQuad:u,PBR:d,SNOW:f,V:p}=e.kit,{L0:m,L1:h,d:g,plinthTop:_,rng:v}=e,y=g/2+ol,b=g/2+dl,x=_+.1,S=_+fl;m.concrete.push(a(`concrete`,12.3,x,b-y+.2,0,x/2,(b+y)/2,Sl,0,0,0,v(),v())),h.flat.push(t(12.3,x,b-y,0,x/2,(b+y)/2,bl,d.fabric));for(let e of[-3.9,0,3.9]){let n=e===0?2.5:1.9;m.flat.push(t(n+.26,2.72,.09,e,x+1.36,y+.05,6961954,d.paint)),m.flat.push(t(n,2.48,.05,e,x+1.3,y+.11,_l,[d.glass[0],d.glass[1],.9])),e===0&&m.flat.push(t(.07,2.48,.07,e,x+1.3,y+.15,6961954,d.paint))}h.flat.push(t(9.6,2.5,.06,0,x+1.3,y+.05,4602159,[d.glass[0],d.glass[1],.9]));let C=b-.55;for(let r of[-5.4,-2.1,2.1,5.4])Gc()?Zc(e.kit,m.flat,`col`,r,x,C,0,wl(e,0)):(m.flat.push(n(.2,.25,3,r,x+3/2,C,ml,d.paint,`y`,12)),m.flat.push(t(.68,.16,.68,r,x+.08,C,hl,d.paint)),m.flat.push(t(.64,.14,.64,r,S-.28,C,hl,d.paint))),h.flat.push(t(.42,3.0999999999999996,.42,r,x+3.0999999999999996/2,C,ml,d.fabric));for(let e of[-3.75,3.75])m.flat.push(n(.015,.015,.34,e,S-.42,C,2369324,d.dark,`y`,5)),m.flat.push(r(.14,e,S-.66,C,16773577,[.3,0,1.1],1,1.15,1,8,6));m.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,hl,d.paint)),h.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,hl,d.fabric));let w=()=>{let e=c(6.75,(b-y+1)/2,2.4,S,yl,d.paint);return e.rotateY(Math.PI/2),e.translate(0,0,(b+y)/2),e};m.flat.push(w()),h.flat.push(w());let T=b+.52,[E,D,O]=[[-6.3,S,T],[6.3,S,T],[0,S+2.3,T]];m.flat.push(o(s(E,D,O),ml,d.paint)),h.flat.push(o(s(E,D,O),ml,d.fabric));let k=Math.atan2(2.4,6.75),A=Math.hypot(6.75,2.4);for(let e of[-1,1]){m.flat.push(i(p(e*6.75,S-.05,T+.08),p(0,S+2.4,T+.08),.14,yl,d.paint,5));let t=l(b-y+.4,A*.8,.2,v);t.rotateX(e*k),t.rotateY(Math.PI/2),t.translate(e*6.75/2,S+1.3,(b+y)/2),m.flat.push(o(t,f,d.snow))}e.signUv&&(m.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03)),h.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03))),Pl(e,x,b)}function Pl(e,t,n){let{tbox:r,box:i,addSkiRack:a,PBR:o}=e.kit,{L0:s,ground:c,rng:l}=e,u=Math.min(t-.15,c(0,n+1.2)),d=Math.max(1,Math.min(12,Math.round((t-u)/.18)));for(let e=0;e<d;e++){let i=t-(e+1)*(t-u)/d,a=i-u+.4;s.concrete.push(r(`concrete`,8+e*.3,a,.36,0,i-a/2,n+.18+e*.34,Cl,0,0,0,l(),l()))}let f=d*.34,p=t-u;e.L1.flat.push(i(8.6,.2,Math.hypot(f,p),0,(t+u)/2-.1,n+f/2,12433064,o.fabric,Math.atan2(p,f))),a(e.kit,s.flat,-7.9,u,n+.9,0,l),a(e.kit,s.flat,7.9,u,n+.9,0,l)}function Fl(e,t){let{w:n,d:r,ground:i,rng:a,signUv:o,faceLocal:s}=t,c=()=>e.newParts(),[l,u,d]=[c(),c(),c()],f=s[1]>=0?1:-1,p=(e,t)=>i(f*e,f*t),m=0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])m=Math.max(m,p(e*n/2,t*r/2));let h=m+el,g={kit:e,L0:l,L1:u,L2:d,w:n,d:r,ground:p,rng:a,signUv:o,plinthTop:h,wallTop:h+Qc*$c,glow:()=>a()<.62?.5+a()*.45:.015};Al(g),jl(g),Ol(g,n,r/2),kl(g,r/2,!0);for(let e of pl)Ml(g,e);Nl(g);let _=[g.L0,g.L1];g.L0=c(),g.L1=c(),Ol(g,n,r/2),kl(g,r/2,!1);let v=new K().makeRotationY(Math.PI);e.transformParts(g.L0,v),e.transformParts(g.L1,v);for(let e of Object.keys(l))_[0][e].push(...g.L0[e]);for(let e of Object.keys(u))_[1][e].push(...g.L1[e]);let y=[l,u,d];if(f<0)for(let t of y)e.transformParts(t,v);return y}function Il(e,t){let n=(t[1]>=0?1:-1)*(e.d/2+8.8/2),r=Math.cos(e.angle),i=Math.sin(e.angle);return{x:e.x-n*i,z:e.z+n*r,w:12.6,d:8.8,angle:e.angle}}function Ll(e,t,n){let r=t[1]>=0?1:-1,i=Math.cos(e.angle),a=Math.sin(e.angle),o=(t,n)=>({x:e.x+r*(t*i-n*a),z:e.z+r*(t*a+n*i)}),s=-1/0;for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let i=o(t*e.w/2,r*e.d/2);s=Math.max(s,n(i.x,i.z))}let c=s+el,l=e.d/2+dl,u=Math.atan2(-r*a,-r*i),d=[];for(let[e,t]of[[-3.2,.9],[3.1,1.2],[-1.1,1.8],[.9,2.6],[5.4,2.2],[-5.6,2.9]]){let n=o(e,l+2.6+t);d.push({x:n.x,z:n.z,y:null,yaw:u+e*.12,group:`door`})}for(let[e,t]of[[-3.3,-2.1],[2.9,-2.4],[.6,-1.5]]){let n=o(e,l+t);d.push({x:n.x,z:n.z,y:c+.1,yaw:u+e*.2,group:`porch`})}return[[-25.3,2],[-17,3],[-5.6,2],[1.9,3],[17,1],[25,3]].forEach(([t,n],r)=>{let i=(Math.abs(t)<8||Math.abs(Math.abs(t)-21)<6?ol:0)+e.d/2+il*.55,a=o(t+(r%2?.5:-.5),i);d.push({x:a.x,z:a.z,y:c+n*$c+.04,yaw:u,group:`balcony`})}),d}var Rl=new G(1.5,.075,.085),zl=new G(.86,.055,.075),Bl=14246443,Vl=1857200,Hl=new G(.8,1.02,1),Ul=3881530,Wl=2369324,Gl=new G(2.5,2.25,1.4),Kl=new G(3.5,1.72,.48),ql=new G(2.7,1.5,.62),Jl={siding:{trim:15328466,outer:15987438,frame:16316660,snow:.38,tint:Gl,roofFar:!0},shed:{trim:6253164,outer:4015176,frame:13225680,snow:.3,roofFar:!0,tint:new G(1.25,1.3,1.28)},log:{trim:9065510,outer:3810325,frame:5913124,snow:.72,tint:Kl,roofFar:!1,porch:!0,plinth:7829626}},Yl=[[`КАРАКОЛ`,`#c8222a`,!0],[`РЕСТОРАН`,`#7a3b12`],[`КАПРИЗ`,`#1f5a3e`],[`КАФЕ`,`#7a3b12`],[`ПРОКАТ`,`#1c5fb8`],[`СПОРТТОВАРЫ`,`#2b5f8a`],[`ПАНОРАМА`,`#1f3a5f`]],Xl=[{x:-753.3,z:-1103.1,kind:`aframe`,main:!0,roof:Rl,sign:`КАРАКОЛ`,sub:`РЕСТОРАН`,faceTo:[-742,-1077]},{x:-740.6,z:-1024.6,kind:`siding`,levels:3,roof:zl,dormers:!0,awning:!0},{x:-770.2,z:-1110.8,kind:`siding`,levels:2,roof:Rl},{x:-731,z:-1094.1,kind:`siding`,levels:1,roof:Rl,sign:`ПРОКАТ`,rack:!0},{x:-742,z:-1077.3,kind:`siding`,levels:1,roof:Rl},{x:-732.3,z:-1005.6,kind:`siding`,levels:1,roof:zl},{x:-736.4,z:-1133.3,kind:`siding`,levels:1,roof:Rl},{x:-712.7,z:-1141.4,kind:`siding`,levels:1,roof:Rl},{x:-702.5,z:-1095.4,kind:`siding`,levels:1,roof:Rl},{x:-769.9,z:-969.6,kind:`aframe`,roof:Rl},{x:-767.5,z:-942.9,kind:`aframe`,roof:Vl},{x:-697.8,z:-1003.2,kind:`shed`,roof:Hl,sign:`СПОРТТОВАРЫ`},{x:-347.7,z:180.5,kind:`siding`,levels:1,roof:Bl,sign:`КАФЕ`,rack:!0},{x:-369.9,z:177.3,kind:`shed`,roof:Hl}];function Zl(e){let t=I.localLandmarks?Xl.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<1.5):null;if(t)return t;let n=e.name||``;return n.includes(`Капсула`)?{kind:`capsule`}:n.includes(`Юрта`)?{kind:`yurt`}:n.includes(`Купол`)?{kind:`dome`}:n.includes(`A-frame`)?{kind:`aframe`,roof:Ul,honey:!0}:n.includes(`Барнхаус`)?{kind:`log`,levels:2,roof:Ul}:/^\d/.test(n)?{kind:`log`,roof:Ul,rack:n.includes(`Ресторан`)}:null}var Ql=I.localLandmarks?{kapriz:{x:-557.46,z:-748.63,w:66.23,d:16.87,angle:-.87,faceTo:[-600,-790]},kaprizTerrace:{x:-595.1,z:-727,w:12,d:6,yaw:2.356},midCafeTerrace:{x:-343.5,z:187.8,w:9,d:5.5,yaw:.785},rental:{x:-1254.37,z:-1188.71,w:7.05,d:2.98,angle:-1.92},topDeck:{x:327.7,z:939.3,w:15,d:8,yaw:0}}:{},$l={x:-1468.6,z:-1066.3,approach:[-1426.9,-1069.5]},eu=[-1338.3,-1126.3],tu=[[-1262,-1050.7],[-1274.2,-1078],[-1272.6,-1137.8],[-1299.1,-1188.5],[-1328.5,-1142.9],[-1336.3,-1128.3],[-1336.9,-1123.9],[-1340.8,-1124.9],[-1335.6,-1112.5],[-1342.4,-1112.2],[-1341.8,-1095.1],[-1334.9,-1095.2],[-1335.1,-1103.2],[-1342.2,-1103.3],[-1325.6,-1072.5],[-1363,-1060.8],[-1426.9,-1069.5],[-1393.7,-1062.6]];function nu(e,t){let{box:n,PBR:r,SNOW:i}=e;t.push(n(1.7,.06,.42,0,.46,0,8015658,r.fabric)),t.push(n(1.7,.3,.05,0,.78,-.2,8015658,r.fabric)),t.push(n(1.55,.05,.34,0,.51,0,i,r.snow));for(let e of[-.7,.7])t.push(n(.08,.46,.4,e,.23,0,5191200,r.fabric)),t.push(n(.07,.62,.05,e,.62,-.2,5191200,r.fabric))}function ru(e,t){for(let n of Object.keys(t))e[n].push(...t[n])}function iu(e,t){let n=new K().makeRotationY(Math.PI/2);for(let r of t)e.transformParts(r,n)}function au(e,t,n,r,i,a,o){let{box:s,PBR:c}=e,l=[s(.09,1.25,.09,-1.15,.62,0,7031339,c.fabric),s(.09,1.25,.09,1.15,.62,0,7031339,c.fabric),s(2.45,.08,.1,0,1.18,0,9069112,c.fabric),s(2.45,.06,.08,0,.32,.26,9069112,c.fabric)],u=[14231086,1860824,15856629,15908884,2106670,3120708];for(let e=0;e<6;e++){let t=u[Math.floor(o()*u.length)],n=-.95+e*.38;l.push(s(.075,1.68,.025,n,.84,.17,t,c.plastic,-.17)),l.push(s(.075,1.68,.025,n+.1,.84,.17,t,c.plastic,-.17))}let d=new K().compose(new q(n,r,i),new W().setFromAxisAngle(new q(0,1,0),a),new q(1,1,1));for(let e of l)e.applyMatrix4(d),t.push(e)}function ou(e,t,n,r,i,a,o,s,c,l){let{surf:u,triGeo:d,PBR:f}=e,p=e=>a*(1-(e-i)/o),m=p(r)+.03,h=p(r+c),g=[n-s,r,m],_=[n+s,r,m],v=[n,r+c,m],y=[n,r+c,h];t.push(u(d(g,_,v),16053230,f.paint));let b=.72,x=n,S=r+c/3,C=e=>[x+(e[0]-x)*b,S+(e[1]-S)*b,m+.03];t.push(u(d(C(g),C(_),C(v)),2240575,[f.glass[0],f.glass[1],.6])),t.push(u(d(g,v,y),l,f.paint)),t.push(u(d(_,y,v),l,f.paint))}var su={K:[[0,0,0,1],[0,.45,.8,1],[.25,.6,.85,0]],A:[[0,0,.45,1],[.45,1,.9,0],[.18,.38,.72,.38]],R:[[0,0,0,1],[0,1,.65,1],[.65,1,.78,.75],[.78,.75,.65,.5],[.65,.5,0,.5],[.3,.5,.82,0]],O:[[.2,0,.65,0],[.65,0,.85,.25],[.85,.25,.85,.75],[.85,.75,.65,1],[.65,1,.2,1],[.2,1,0,.75],[0,.75,0,.25],[0,.25,.2,0]],L:[[0,1,0,0],[0,0,.7,0]],S:[[.75,.85,.6,1],[.6,1,.15,1],[.15,1,0,.82],[0,.82,.15,.55],[.15,.55,.6,.45],[.6,.45,.78,.2],[.78,.2,.6,0],[.6,0,.15,0],[.15,0,0,.15]],I:[[.1,0,.1,1]]},cu={K:.95,A:1,R:.95,O:1,L:.8,S:.9,I:.32," ":.42};function lu(e,t){return[...e].reduce((e,n)=>e+(cu[n]??.9)*t,0)}function uu(e,t,n,r,i,a,o,s){let{box:c,PBR:l}=e,u=r-lu(n,o)/2,d=o*.17;for(let e of n){for(let[n,r,f,p]of su[e]??[]){let e=u+n*o,m=i+r*o,h=u+f*o,g=i+p*o,_=Math.hypot(h-e,g-m)+d*.8;t.push(c(_,d,.16,(e+h)/2,(m+g)/2,a,s,l.paint,0,0,Math.atan2(g-m,h-e)))}u+=(cu[e]??.9)*o}}function du(e,t){let{box:n,tbox:r,surf:i,cyl:a,triGeo:o,snowSlab:s,atlasQuad:c,newParts:l,flatOf:u,addWindow:d,roofPrism:f,PBR:p,SNOW:m,TILE:h}=e,{w:g,d:_,fullH:v,wallH:y,roof:b,main:x,rng:S,signUv:C,subUv:w,faceLocal:T,honey:E}=t,D=l(),O=l(),k=l(),A=g>=_,j=A?g:_,M=A?_:g,N=(A?T[1]:T[0])>=0?1:-1,P=Math.max(.45,v-y+.3),F=x?2.5:.75,I=P+F,ee=M/2,L=ee+(x?.85:.42),R=j/2+.32,z=x?Math.min(12.6,L*2.25):Math.min(8.8,L*1.72),te=I+z,ne=Math.atan2(z,L),re=Math.hypot(L,z),ie=Math.cos(ne),B=Math.sin(ne),ae=(e,t=0)=>({y:I+z*e+ie*t,z:L*(1-e)+B*t}),oe=E?Kl:Gl,se=u(`wood`,oe),ce=u(`iron`,b),le=E?Jl.log:Jl.siding;D.concrete.push(r(`concrete`,j+.2,P,M+.2,0,P/2,0,13620187,0,0,0,S()*2,S())),D.wood.push(r(`wood`,j,F,M,0,P+F/2,0,oe,0,0,0,S()*3,S()*3)),O.flat.push(n(j+.1,I,M+.1,0,I/2,0,se,p.fabric)),k.flat.push(n(j,I,M,0,I/2,0,se,p.fabric));for(let e of[-1,1]){D.iron.push(r(`iron`,R*2,.1,re,0,I+z/2,e*L/2,b,e*ne,0,0,S()*2)),D.flat.push(n(R*2+.05,.14,.09,0,I-.03,e*L,15790057,p.paint));let t=s(R*2-.3,re*(x?.15:.3),.26,S);t.rotateX(e*ne);let a=ae(x?.085:.16,.08);t.translate(0,a.y,e*a.z),D.flat.push(i(t,m,p.snow));for(let t of[-1,1])D.flat.push(n(.1,.2,re+.05,t*R,I+z/2+ie*.02,e*L/2+e*B*.02,x?15790057:b,p.paint,e*ne))}D.flat.push(n(R*2,.14,.34,0,te+.06,0,x?10951715:b,p.paint)),O.flat.push(f(L,R,z+.05,I,ce,p.paint)),k.flat.push(f(L,R,z,I,ce,p.fabric));let ue=1/h.wood;for(let e of[-1,1]){let t=e*(j/2+.01),n=[[[t,I,-L],[t,I,L],[t,te,0]],[[t,P,-ee],[t,P,ee],[t,I,L]],[[t,P,-ee],[t,I,L],[t,I,-L]]];for(let[t,r,a]of n)D.wood.push(i(e>0?o(t,a,r,ue):o(t,r,a,ue),oe)),O.flat.push(i(e>0?o(t,a,r):o(t,r,a),se,p.fabric));let r=e*(j/2+.03),a=e*Math.PI/2,s=()=>S()<.7?.55+S()*.4:.015,c=(e,t,n=1.1,i=1.25)=>d(D,O,null,n,i,r,e,t,a,s(),le.outer,le.frame);if(x){for(let e of[-2.4,2.4])c(P+1.45,e);for(let e of[-2.1,2.1])c(I+1.6,e);c(I+4.7,0),c(I+7.6,0,.9,1.05)}else c(I+1.5,0,1.5,1.2),c(I+4.05,0,1,1.05)}if(x){let r=Math.atan2(L-ee,F),i=Math.hypot(F,L-ee);for(let e of[-1,1]){let t=P+F/2,a=e*(ee+(L-ee)/2+.03);D.flat.push(n(j-1.1,i-.3,.05,0,t,a,2240575,[p.glass[0],p.glass[1],.7],e*r)),O.flat.push(n(j-1.1,i-.3,.05,0,t,a,2240575,[p.glass[0],p.glass[1],.7],e*r));for(let o=-j/2+.55;o<=j/2-.5;o+=1.72)D.flat.push(n(.1,i,.12,o,t,a+e*.03,16053230,p.paint,e*r));D.flat.push(n(j-1,.1,.16,0,P+.14,e*(ee+.08),16053230,p.paint))}let o=Math.max(3,Math.floor(j/6.5));for(let t of[-1,1]){let n=l();for(let t=0;t<o;t++)ou(e,n.flat,-j/2+(t+.5)/o*j,I+z*.14,I,L,z,1.05,2.3,ce);t<0&&e.transformParts(n,new K().makeRotationY(Math.PI)),ru(D,n)}let s=(e,t,r,i,a)=>{let o=ae((r+i)/2,.075);return n(t-e,.03,(i-r)*re,(e+t)/2,o.y,N*o.z,a,p.paint,N*ne)},u=N>0?-R+.05:j*.08,d=N>0?-j*.08:R-.05;for(let e of[D,O,k])e.flat.push(s(u,d,.67,.985,16119282)),e.flat.push(s(u,d,.36,.67,2250677));if(C){let e=Math.min(13,j*.34),t=(N>0?1:-1)*j*.24,n=ae(.66,.1),r=()=>{let r=c(e,e/2,C,0,0,0);return r.rotateX(ne-Math.PI/2),r.translate(N>0?t:-t,n.y,n.z),N<0&&r.rotateY(Math.PI),r};D.atlas.push(r()),O.atlas.push(r())}let f=l(),m=L+.05;f.flat.push(n(2.3,2.3,.1,0,P+1.15,m,16053230,p.paint)),f.flat.push(n(1.9,2.1,.06,0,P+1.07,m+.07,2240575,[p.glass[0],p.glass[1],.85])),f.flat.push(n(.07,2.1,.08,0,P+1.07,m+.1,16053230,p.paint)),f.flat.push(n(3.3,.1,1.6,0,P+2.5,m+.65,15790057,p.paint,.12)),f.flat.push(a(.05,.05,2.5,-1.5,P+1.25,m+1.3,14276559,p.paint,`y`,6)),f.flat.push(a(.05,.05,2.5,1.5,P+1.25,m+1.3,14276559,p.paint,`y`,6)),w&&f.atlas.push(c(2.9,1.45,w,0,P+3.2,m+.09)),au(e,f.flat,5.2,Math.max(0,t.localGround(N*5.2,N*(m+1.2))),m+1.2,0,S),au(e,f.flat,-5.2,Math.max(0,t.localGround(-N*5.2,N*(m+1.2))),m+1.2,0,S),N<0&&e.transformParts(f,new K().makeRotationY(Math.PI)),ru(D,f)}else{let e=j/2+.06;D.flat.push(n(.06,2.05,1.05,e,P+1.03,1.55,8014888,p.paint)),D.flat.push(n(1.1,.09,2,e+.46,P+2.3,1.55,15526367,p.paint))}let de=[D,O,k];return A||iu(e,de),de}function fu(e,{w:t,d:n,fullH:r,wallH:i,rng:a}){let{surf:o,box:s,tbox:c,newParts:l,flatOf:u,addWindow:d,PBR:f,SNOW:p}=e,m=l(),h=l(),g=l(),_=t>=n,v=_?t:n,y=(_?n:t)/2,b=Math.max(.35,r-i+.2),x=(e,t,n,r,i,a)=>{let s=new Mt(e,e,t,16,1,!0,n,r);return s.rotateZ(Math.PI/2),s.translate(0,b,0),o(s,i,a)},S=(e,t,n)=>{let r=new Jt(y-.02,16,0,Math.PI);return r.rotateY(e*Math.PI/2),r.translate(e*v/2,b,0),o(r,t,n)};m.concrete.push(c(`concrete`,v+.1,b,y*2+.1,0,b/2,0,9409174,0,0,0,a(),a())),m.flat.push(x(y,v+.16,0,Math.PI,7023400,f.paint)),m.flat.push(x(y+.1,v*.86,Math.PI*.2,Math.PI*.6,p,f.snow)),h.flat.push(x(y,v,0,Math.PI,7023400,f.fabric)),g.flat.push(s(v,b+y*.85,y*1.7,0,(b+y*.85)/2,0,7023400,f.fabric));let C=u(`wood`,Kl);for(let e of[-1,1])m.flat.push(S(e,C,f.fabric)),h.flat.push(S(e,C,f.fabric)),m.flat.push(s(.05,1.95,.9,e*(v/2+.03),b+.98,-.75,3023128,f.paint)),d(m,h,null,.85,.55,e*(v/2+.04),b+1.5,.85,e*Math.PI/2,a()<.7?.8:.02,Jl.log.outer,Jl.log.frame);let w=[m,h,g];return _||iu(e,w),w}function pu(e,{w:t,d:n,fullH:r,wallH:i}){let{cyl:a,box:o,surf:s,newParts:c,PBR:l,SNOW:u}=e,d=c(),f=c(),p=c(),m=Math.min(t,n)/2-.05,h=Math.max(.2,r-i+.12),g=15525592;d.flat.push(a(m+.06,m+.1,h,0,h/2,0,8350291,l.fabric,`y`,18)),d.flat.push(a(m,m,1.9,0,h+.95,0,g,l.fabric,`y`,18)),d.flat.push(a(m+.02,m+.02,.28,0,h+1.72,0,11741229,l.fabric,`y`,18)),d.flat.push(a(m+.03,m+.03,.07,0,h+1.5,0,14725690,l.fabric,`y`,18));let _=new zt(m+.14,1.65,18,1,!0);_.translate(0,h+1.9+.82,0),d.flat.push(s(_,u,l.snow)),d.flat.push(a(.48,.5,.2,0,h+3.6,0,7031339,l.fabric,`y`,10)),d.flat.push(o(.95,1.65,.1,0,h+.82,m+.02,11023660,l.paint)),f.flat.push(a(m,m,h+1.9,0,(h+1.9)/2,0,g,l.fabric,`y`,10));let v=new zt(m+.14,1.65,10);return v.translate(0,h+2.72,0),f.flat.push(s(v,u,l.snow)),p.flat.push(a(m,m,h+2.6,0,(h+2.6)/2,0,g,l.fabric,`y`,6)),[d,f,p]}function mu(e,{w:t,d:n,fullH:r,wallH:i}){let{surf:a,cyl:o,box:s,newParts:c,PBR:l,SNOW:u}=e,d=c(),f=c(),p=c(),m=Math.min(t,n)/2-.05,h=Math.max(.3,r-i+.18),g=(e,t,n,r)=>{let i=new at(m,e,t,0,Math.PI*2,0,Math.PI/2);return i.translate(0,h,0),a(i,n,r)};d.flat.push(o(m+.08,m+.12,h,0,h/2,0,7632763,l.fabric,`y`,18)),d.flat.push(g(16,6,14474971,l.fabric));let _=new at(m+.07,16,3,0,Math.PI*2,0,Math.PI*.2);return _.translate(0,h,0),d.flat.push(a(_,u,l.snow)),d.flat.push(s(1,1.9,.12,0,h+.95,m-.1,4861210,l.paint)),d.flat.push(s(1.6,1,.1,0,h+2.45,m*.72,2240575,[l.glass[0],l.glass[1],.75],-.7)),f.flat.push(g(10,4,14474971,l.fabric)),p.flat.push(o(m*.7,m,h+m*.9,0,(h+m*.9)/2,0,14474971,l.fabric,`y`,6)),[d,f,p]}function hu(e,t){let{box:n,tbox:r,cyl:i,bar:a,softBox:o,newParts:s,flatOf:c,PBR:l,SNOW:u,V:d}=e,{w:f,d:p,ground:m,rng:h,open:g=`s`,tables:_=3,umbrellas:v=0,awning:y=!1,letters:b=``}=t,x=s(),S=s(),C=s(),w=-1/0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])w=Math.max(w,m(e*f/2,t*p/2));let T=w+.32,E=c(`wood`,ql);x.wood.push(r(`wood`,f,.14,p,0,T-.07,0,ql,0,0,0,h(),h(),!0)),S.flat.push(n(f,.16,p,0,T-.08,0,E,l.fabric)),C.flat.push(n(f,.2,p,0,T-.1,0,E,l.fabric));for(let e=-f/2+.2;e<=f/2-.19;e+=(f-.4)/Math.max(2,Math.round(f/3)))for(let t of[-p/2+.2,p/2-.2]){let r=m(e,t)-.25,i=T-.12-r;x.flat.push(n(.2,i,.2,e,r+i/2,t,6178352,l.fabric))}let D=1.05,O=(e,t,r,i)=>{let o=Math.hypot(r-e,i-t),s=Math.max(1,Math.round(o/1.7)),c=t=>e+(r-e)*t,u=e=>t+(i-t)*e;for(let e=0;e<=s;e++)x.flat.push(n(.06,D,.06,c(e/s),T+D/2,u(e/s),Wl,l.dark));let f=-Math.atan2(i-t,r-e),p=(e+r)/2,m=(t+i)/2;for(let e of[T+D,T+.12])x.flat.push(n(o,.05,.05,p,e,m,Wl,l.dark,0,f));for(let e=0;e<s;e++){let t=d(c(e/s),T+.14,u(e/s)),n=d(c((e+1)/s),T+D-.03,u((e+1)/s)),r=d(c(e/s),T+D-.03,u(e/s)),i=d(c((e+1)/s),T+.14,u((e+1)/s));x.flat.push(a(t,n,.018,Wl,l.dark,4)),x.flat.push(a(r,i,.018,Wl,l.dark,4))}S.flat.push(n(o,.07,.07,p,T+D,m,Wl,l.dark,0,f))},k=f/2-.05,A=p/2-.05;g!==`n`&&O(-k,-A,k,-A),g!==`s`&&O(-k,A,k,A),g!==`e`&&O(k,-A,k,A),g!==`w`&&O(-k,-A,-k,A);let j=e=>-f/2+(e+.5)/_*f;for(let e=0;e<_;e++){let t=j(e),r=(e%2?.45:-.45)*(p/2-1.2);x.flat.push(n(1.7,.07,.78,t,T+.76,r,8015658,l.fabric)),x.flat.push(o(1.56,.05,.64,.02,t,T+.815,r,u,l.snow));for(let e of[-.62,.62])x.flat.push(n(.08,.74,.62,t+e,T+.37,r,6176546,l.fabric));for(let e of[-.68,.68]){x.flat.push(n(1.7,.06,.28,t,T+.44,r+e,8015658,l.fabric)),x.flat.push(n(1.5,.04,.22,t,T+.48,r+e,u,l.snow));for(let i of[-.62,.62])x.flat.push(n(.07,.42,.22,t+i,T+.21,r+e,6176546,l.fabric))}if(e<v){let n=e%2?15854816:13115946;x.flat.push(i(.035,.035,2.5,t,T+1.25,r,14276559,l.steel,`y`,6)),x.flat.push(i(.03,1.5,.52,t,T+2.32,r,n,l.fabric,`y`,8)),x.flat.push(i(.03,1.1,.3,t,T+2.5,r,u,l.snow,`y`,8)),S.flat.push(i(.03,1.5,.52,t,T+2.32,r,n,l.fabric,`y`,6))}}if(y){let e=T+2.65;x.iron.push(r(`iron`,f-.4,.07,p*.62,0,e,-p*.2,15854816,.11)),S.flat.push(n(f-.4,.08,p*.62,0,e,-p*.2,15328470,l.fabric,.11)),x.flat.push(n(f-.5,.1,p*.56,0,e+.1,-p*.2,u,l.snow,.11));for(let e=-f/2+.4;e<=f/2-.39;e+=(f-.8)/3)x.flat.push(n(.11,2.5,.11,e,T+1.25,p*.07,7230008,l.fabric))}if(b){let t=A-.32,n=s();uu(e,n.flat,b,0,T+.03,0,1.15,12002079);let r=new K().makeRotationY(Math.PI);e.transformParts(n,r),e.transformParts(n,new K().makeTranslation(0,0,t)),ru(x,n)}return[x,S,C]}function gu(e,t,n,{doorX:r,doorZ:i,doorBase:a,depth:o,ground:s,roofHex:c,rng:l}){let{box:u,tbox:d,surf:f,bar:p,triGeo:m,snowSlab:h,flatOf:g,roofPrism:_,PBR:v,SNOW:y,V:b}=e,x=4.7,S=2.55,C=i+o,w=g(`wood`,Kl);t.wood.push(d(`wood`,x,.13,o+.1,r,a-.06,i+o/2,ql,0,0,0,l(),l(),!0)),n.flat.push(u(x,.14,o,r,a-.07,i+o/2,w,v.fabric));for(let e of[-1,1]){let c=r+e*(x/2-.1),l=Math.min(a-.2,s(c,C))-.2;t.flat.push(u(.2,a+S-l,.2,c,(a+S+l)/2,C-.1,w,v.fabric)),t.flat.push(u(.2,S,.2,c,a+S/2,i+.12,w,v.fabric)),n.flat.push(u(.2,S,.2,c,a+S/2,C-.1,w,v.fabric));let d=r+e*1.05,f=a+.08,m=a+.98,h=C-.08;t.flat.push(u(Math.abs(c-d),.09,.09,(c+d)/2,m,h,w,v.fabric)),t.flat.push(p(b(d,f,h),b(c,m,h),.04,w,v.fabric,4)),t.flat.push(p(b(d,m,h),b(c,f,h),.04,w,v.fabric,4)),t.flat.push(u(.09,.09,o-.2,c,m,i+o/2,w,v.fabric)),t.flat.push(p(b(c,f,i+.2),b(c,m,C-.2),.04,w,v.fabric,4)),t.flat.push(p(b(c,m,i+.2),b(c,f,C-.2),.04,w,v.fabric,4))}let T=a+S,E=1.15,D=2.77,O=g(`iron`,c),k=()=>{let e=_(D,(o+.75)/2,E,T,O,v.paint);return e.rotateY(Math.PI/2),e.translate(r,0,i+(o+.75)/2-.2),e};t.flat.push(k()),n.flat.push(k());let A=[r-x/2,T,C+.02],j=[r+x/2,T,C+.02],M=[r,T+E-.05,C+.02];t.flat.push(f(m(A,j,M),w,v.fabric)),n.flat.push(f(m(A,j,M),w,v.fabric));let N=Math.atan2(E,D),P=Math.hypot(D,E);for(let e of[-1,1]){let n=h(o+.55,P*.86,.22,l);n.rotateX(e*N),n.rotateY(Math.PI/2),n.translate(r+e*D/2,T+E/2+.07,i+(o+.75)/2-.2),t.flat.push(f(n,y,v.snow))}}var _u=null;function vu(e){_u=e||null}var yu=e=>(_u?.objects||[]).filter(t=>t.kind===e),bu=()=>yu(`house`),xu=()=>yu(`tree`),Su=()=>yu(`lift`);function Cu(e){return Math.imul(e^1540483477,2654435761)>>>0||1}var wu=.35,Tu=.6,Eu=.55,Du=1.8,Ou=.55,ku=.1,Au=.5,ju=1.1,Mu=.9;function Nu({x:e,z:t,w:n,d:r,angle:i}){let a=Math.cos(i),o=Math.sin(i),s=(n,r,i)=>({x:e+n*a-r*o,z:t+n*o+r*a,r:i}),c=Math.max(n,r),l=Math.min(n,r)/2,u=n>=r,d=c/2-l,f=[],p=Math.max(1,Math.ceil(d*2/(l*Tu)));for(let e=0;e<=p;e++){let t=d===0?0:-d+e*2*d/p;f.push(u?s(t,0,l+wu):s(0,t,l+wu))}let m=Math.min(Du,l*Eu),h=n/2-m*.8,g=r/2-m*.8;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(s(e*h,t*g,m));return Pu(f,n,r,s),f}function Pu(e,t,n,r){let i=t=>e.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<e.r+Ou-ku),a=(t,n,a,o)=>{i(r(t,n,0))||e.push(r(t+a*Mu,n+o*Mu,ju))};for(let e=-t/2;e<=t/2;e+=Au)a(e,-n/2,0,1),a(e,n/2,0,-1);for(let e=-n/2;e<=n/2;e+=Au)a(-t/2,e,1,0),a(t/2,e,-1,0)}function Fu(e,t,n,r,i){let a=Nu(n),o=-1/0;for(let e of a)o=Math.max(o,t(e.x,e.z));for(let t of a)e.push({x:t.x,y:o,z:t.z,r:t.r,h:i,kind:r});return a.length}function Iu(e,t,n){let r=0;for(let i of n){let n=Math.max(4,i.w),a=Math.max(4,i.d),o=2.9*Math.min(3,Math.max(1,i.levels||1)),s=Math.min(4.2,Math.min(n,a)*.42);r+=Fu(e,t,{x:i.x,z:i.z,w:n,d:a,angle:i.angle},`building part`,o+s)}return r}var Lu=5,Ru=4,zu=.2,Bu=.11,Vu=4,Hu=2200,Uu=1.55,Wu=.8,Gu=.2,Ku=210,qu=1.5,Ju=175,Yu=.9,Xu=30,Zu=56,Qu=6,$u=4,ed=48;function td(e){let t=e.points;t[0][2]<t[t.length-1][2]&&(t=t.slice().reverse());let n=[],r=0;for(let e=0;e+1<t.length;e++){let[i,a]=t[e],[o,s]=t[e+1],c=Math.hypot(o-i,s-a);if(c<.001)continue;let l=r;for(;l<c;){let e=l/c;n.push({x:i+(o-i)*e,z:a+(s-a)*e,tx:(o-i)/c,tz:(s-a)/c}),l+=Lu}r=l-c}return n}function nd(e){let t=new Map,n=(e,t)=>(e+4096)*8192+t+4096;for(let r of Wr(e)){let e=r.half+4,i=Math.floor((Math.min(r.ax,r.bx)-e)/ed),a=Math.floor((Math.max(r.ax,r.bx)+e)/ed),o=Math.floor((Math.min(r.az,r.bz)-e)/ed),s=Math.floor((Math.max(r.az,r.bz)+e)/ed);for(let e=i;e<=a;e++)for(let i=o;i<=s;i++){let a=n(e,i);t.has(a)||t.set(a,[]),t.get(a).push(r)}}return(e,r,i)=>{let a=t.get(n(Math.floor(e/ed),Math.floor(r/ed)));if(!a)return!1;for(let t of a){let n=t.bx-t.ax,a=t.bz-t.az,o=Math.max(0,Math.min(1,((e-t.ax)*n+(r-t.az)*a)/Math.max(1e-6,n*n+a*a)));if(Math.hypot(e-(t.ax+n*o),r-(t.az+a*o))<t.half+i)return!0}return!1}}function rd(e,t,n,r){let{surf:i,cyl:a,box:o,bar:s,newParts:c,PBR:l,V:u}=e,d=c(),f=c(),p=[],m=[],h=0;for(let e=0;e+1<r.length;e++){let[n,i]=[r[e],r[e+1]],c=t(n.x,n.z)+.04,g=t(i.x,i.z)+.04,_=Math.hypot(i.x-n.x,i.z-n.z);p.push(n.x,c,n.z,i.x,g,i.z,i.x,g+Uu,i.z,n.x,c,n.z,i.x,g+Uu,i.z,n.x,c+Uu,n.z);let[v,y,b]=[h/Gu,(h+_)/Gu,Uu/Gu];m.push(v,0,y,0,y,b,v,0,y,b,v,b),h+=_,d.flat.push(a(.024,.03,1.8,n.x,c+Uu/2+.005,n.z,13183530,l.plastic,`y`,6)),d.flat.push(s(u(n.x,c+Uu,n.z),u(i.x,g+Uu,i.z),.012,13183530,l.plastic,4)),f.flat.push(o(.05,Uu,.05,n.x,c+Uu/2,n.z,13183530,l.plastic)),f.flat.push(s(u(n.x,c+Uu,n.z),u(i.x,g+Uu,i.z),.03,14231086,l.plastic,3))}let g=new Ut;g.setAttribute(`position`,new Je(p,3)),g.setAttribute(`uv`,new Je(m,2)),g.computeVertexNormals(),d.net.push(i(g,16777215,l.fabric));let _=r[r.length>>1];return n.add(_.x,t(_.x,_.z),_.z,[d,f,c()]),h}function id(e,t,n){let{kit:r,groundAt:i,decorChunks:a,isClear:o,budget:s}=e,c=null,l=()=>{c&&c.length>=Vu&&s.net>0&&(s.net-=rd(r,i,a,c)),c=null},u=0;for(let e=Ru;e+Ru<t.length;e++){let r=t[e-Ru],i=t[e+Ru],a=r.tx*i.tz-r.tz*i.tx,s=Math.atan2(a,r.tx*i.tx+r.tz*i.tz),d=c?Bu:zu,f=-Math.sign(s);if((Math.abs(s)<d||c&&f!==u)&&(l(),Math.abs(s)<zu))continue;let p=t[e],m=n+Wu,h=p.x-p.tz*f*m,g=p.z+p.tx*f*m;o(h,g,.3)?(u=f,(c??=[]).push({x:h,z:g})):l()}l()}function ad(e,t,n,r,i){let{kit:a,groundAt:o,decorChunks:s}=e,{box:c,cyl:l,atlasQuad:u,newParts:d,transformParts:f,PBR:p,SNOW:m,V:h}=a,g=r+qu,_=t.x-t.tz*n*g,v=t.z+t.tx*n*g;if(!e.isClear(_,v,.5))return!1;let y=o(_,v),b=d(),x=d();b.flat.push(l(.035,.045,1.9,0,.95,-.03,8818326,p.galv,`y`,6)),b.flat.push(c(.98,.52,.04,0,1.78,-.03,3422784,p.dark)),b.flat.push(c(.92,.05,.08,0,2.06,-.03,m,p.snow)),b.atlas.push(u(.9,.45,i,0,1.78,0)),x.flat.push(c(.07,1.9,.07,0,.95,-.03,8818326,p.galv)),x.atlas.push(u(.9,.45,i,0,1.78,0));let S=Math.atan2(-t.tx,-t.tz),C=new K().compose(h(_,y,v),new W().setFromAxisAngle(h(0,1,0),S),h(1,1,1));return f(b,C),f(x,C),s.add(_,y,v,[b,x,d()]),!0}function od(e){let{cyl:t,box:n,bar:r,surf:i,newParts:a,PBR:o,V:s}=e,c=a(),l=a(),[u,d,f]=[15908884,2501168,8818326];c.flat.push(t(.055,.075,2.5,0,1.25,0,f,o.galv,`y`,8));for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.5;c.flat.push(r(s(0,1.05,0),s(Math.cos(t)*.95,-.06,Math.sin(t)*.95),.032,f,o.galv,5)),c.flat.push(n(.2,.05,.2,Math.cos(t)*.95,-.03,Math.sin(t)*.95,d,o.dark))}l.flat.push(n(.11,2.5,.11,0,1.25,0,f,o.galv));let p=a(),m=a();p.flat.push(t(.54,.54,.86,0,0,0,u,o.plastic,`z`,18)),p.flat.push(t(.47,.47,.02,0,0,-.44,d,o.dark,`z`,16)),p.flat.push(t(.47,.47,.02,0,0,.44,4869975,o.dark,`z`,16)),p.flat.push(i(new _t(.55,.035,5,18).translate(0,0,-.43),14231086,o.plastic));for(let e=0;e<4;e++)p.flat.push(n(.92,.024,.02,0,0,-.46,7041143,o.steel,0,0,e*Math.PI/4));p.flat.push(t(.12,.12,.3,0,0,-.5,3422271,o.dark,`z`,8)),p.flat.push(n(.5,.34,.5,0,-.62,.1,3883080,o.dark)),m.flat.push(t(.54,.54,.86,0,0,0,u,o.plastic,`z`,8)),m.flat.push(t(.45,.45,.02,0,0,-.44,d,o.dark,`z`,8));let h=new K().compose(s(0,2.82,0),new W().setFromEuler(new Zt(.42,0,0)),s(1,1,1));return e.transformParts(p,h),e.transformParts(m,h),c.flat.push(...p.flat),l.flat.push(...m.flat),[c,l,a()]}function sd(e,t,n,r){let{kit:i,groundAt:a,chunks:o,colliders:s,lifts:c,rng:l}=e,u=r+Yu,d=t.x-t.tz*n*u,f=t.z+t.tx*n*u;if(!e.isClear(d,f,.4))return!1;for(let e of c)if(Math.hypot(e.base.x-d,e.base.z-f)<Zu||Math.hypot(e.top.x-d,e.top.z-f)<Zu)return!1;let p=a(d,f),m=Math.atan2(t.tz*n,-t.tx*n)+(l()-.5)*.5,h=od(i),g=new K().compose(i.V(d,p,f),new W().setFromAxisAngle(i.V(0,1,0),m),i.V(1,1,1));return h.forEach(e=>i.transformParts(e,g)),o.add(d,p,f,h),s.push({x:d,y:p,z:f,r:.55,h:3.4,kind:`snow gun`}),!0}function cd(e){let{resort:t,rng:n,markerUv:r,distanceToLift:i}=e;if(!Hr)return{netMetres:0,markers:0,guns:0};let a=nd(t.pistes),o=(t,n,r)=>a(t,n,r)||i(t,n)<Qu||e.inCorridor(t,n)?!1:!e.blockers.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+$u),s={net:Hu},c={...e,isClear:o,budget:s},l=0,u=0,d=t.pistes.filter(e=>e.groomed&&!Ur(e)&&Hr[String(e.id)]).sort((e,t)=>t.length-e.length);for(let e of d){let t=td(e);if(t.length<10)continue;let i=Hr[String(e.id)]/2;id(c,t,i);let a=e.name?r(e):null;if(a){let e=Math.round(Ku/Lu);for(let n=Math.round(e*.4);n<t.length;n+=e)ad(c,t[n],n%2?1:-1,i,a)&&l++}if(e.length>260){let e=Math.round(Ju/Lu);for(let r=Math.round(e*.5+n()*e*.5);r<t.length&&u<Xu;r+=e)sd(c,t[r],n()<.5?1:-1,i)&&u++}}return{netMetres:Math.round(Hu-s.net),markers:l,guns:u}}var ld=9.6,ud=[-2.6,2.6],dd=1.3,fd=1.6,pd=6,md=9,hd=14;function gd(e,t,n,r){let{kit:i,chunks:a,groundAt:o,rng:s,spots:c}=e,{box:l,newParts:u,PBR:d}=i,f=u(),p=u(),m=o(t,n);au(i,f.flat,t,m,n,r,s);let h=l(2.45,1.2,.16,0,.62,.08,7031339,d.fabric);h.applyMatrix4(new K().compose(new q(t,m,n),new W().setFromAxisAngle(new q(0,1,0),r),new q(1,1,1))),p.flat.push(h),a.add(t,m,n,[f,p,u()]),c.push({x:t,z:n,r:fd})}function _d(e,t,n){for(let r of t){if(!r.isBase)continue;let t=Math.cos(r.yaw),i=Math.sin(r.yaw);for(let a of ud){let o=r.p.x+ld*t+a*i,s=r.p.z-ld*i+a*t;n(o,s)||gd(e,o,s,r.yaw-Math.PI/2)}}}function vd(e,t){for(let n of t){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);for(let i of[-1,1]){let a=i*(n.w/2-1.6),o=-n.d/2-dd;gd(e,n.x+a*t-o*r,n.z+a*r+o*t,-n.yaw+Math.PI)}}}function yd(e,t){for(let n=0;n<md;n++){let r=n*pd,i=n===0?1:hd;for(let n=0;n<i;n++){let a=n/i*Math.PI*2,o=e[0]+Math.cos(a)*r,s=e[1]+Math.sin(a)*r;if(t(o,s))return[o,s]}}return null}var bd=8357259,xd=3817285,Sd=13028304,Cd=2373709,wd={radius:2.25,height:3,skirt:.75,band:.3,gap:.3},Td={legX:1.7,legZ:-4.4},Ed=3.3,Dd=3.4,Od=22,kd=2.1,Ad=5.2,jd=2.3,Md={w:2.7,d:2.7,h:2.3,legs:1.15,shedLegs:.28},Nd=4.75,Pd=9.05,Fd=[14146006,13225424,12035469,15000024,10463149],Id=[6120553,7436156,5204826,8014390],Ld=.22,Rd=1.6,zd=3.6,Bd=e=>Number.parseInt(e.slice(1),16),Vd=(e,t)=>e[Math.floor(t*e.length)],Hd=e=>new G(e).multiplyScalar(jd);function Ud(e,t,n,r){let{radius:i,height:a,skirt:o,band:s,gap:c}=wd,l=t+c,u=[new rt(i,0),new rt(i,o)];for(let e=1;e<=r;e++){let t=e/r*(Math.PI/2),n=e===r?0:i*Math.cos(t)**.75;u.push(new rt(n,o+(a-o)*Math.sin(t)))}let d=new vt(u,n);return d.translate(0,l,0),[e.surf(d,Sd,e.PBR.galv),e.cyl(i+.02,i+.02,s,0,l+s/2,0,xd,e.PBR.dark,`y`,n),e.cyl(i,i,.04,0,l,0,xd,e.PBR.dark,`y`,n)]}function Wd(e,t,n,r){let{box:i,bar:a,tbox:o,PBR:s,V:c}=e,[l,u,d]=t,{legX:f,legZ:p}=Td,m=n+wd.gap+.42,h=-p+.9,g=p/2+.2;for(let e of[-1,1]){let t=e*f,n=r(t,p),h=n-.3;l.concrete.push(o(`concrete`,.95,.7,.95,t,n+.05,p,14870254)),l.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,bd,s.steel)),l.flat.push(a(c(t,m-.5,p),c(t,r(t,p-1.7)+.1,p-1.7),.09,bd,s.steel,8)),u.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,bd,s.steel)),d.flat.push(i(.4,m-h,.4,t,(m+h)/2,p,bd,s.steel))}let _=(r(-f,p)+r(f,p))/2+1.6;l.flat.push(i(f*2,.2,.2,0,_,p,bd,s.steel)),l.flat.push(i(f*2+.34,.46,.46,0,m,p,bd,s.steel)),l.flat.push(i(.9,.46,h,0,m,g,bd,s.steel)),l.flat.push(i(1,.6,1,0,n+.25,0,xd,s.steel)),l.flat.push(...Ud(e,n,32,10)),u.flat.push(i(f*2+.34,.46,.46,0,m,p,bd,s.steel)),u.flat.push(i(.9,.46,h,0,m,g,bd,s.steel)),u.flat.push(...Ud(e,n,18,5)),d.flat.push(i(f*2+.34,.5,.5,0,m,p,bd,s.steel)),d.flat.push(i(.9,.5,h,0,m,g,bd,s.steel)),d.flat.push(...Ud(e,n,10,3))}function Gd(e,t,{cabX:n,color:r,roof:i,shed:a,nameUv:o,ground:s}){let{box:c,tbox:l,atlasQuad:u,flatOf:d,PBR:f}=e,[p,m,h]=t,g=Md.w+(a?.5:0),_=Md.d+(a?.3:0),v=Md.h,y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[n+e*g/2,t*_/2]),b=y.map(([e,t])=>s(e,t)),x=Math.max(...b)+(a?Md.shedLegs:Md.legs),S=x+v/2,C=x+v+.14,w=-Math.sign(n),T=-w*.12,E=a?d(`iron`,r):r;y.forEach(([e,t],n)=>{let r=b[n]-.25;p.flat.push(c(.14,x-r,.14,e,(x+r)/2,t,bd,f.steel)),m.flat.push(c(.16,x-r,.16,e,(x+r)/2,t,bd,f.steel))}),p.flat.push(c(g+.16,.12,_+.16,n,x-.04,0,xd,f.dark)),a?p.iron.push(l(`iron`,g,v,_,n,S,0,Hd(r))):p.flat.push(c(g,v,_,n,S,0,r,f.paint));let D=[f.glass[0],f.glass[1],.8],O=n+w*(g/2+.02);p.flat.push(c(.05,1.08,_-.56,O,x+1.42,0,xd,f.dark)),p.flat.push(c(.06,.94,_-.72,O+w*.012,x+1.42,0,Cd,D)),p.flat.push(c(.05,1.9,.86,n-w*(g/2+.02),x+.97,.4,xd,f.paint)),p.flat.push(c(g+.5,.1,_+.5,n,C,0,i,f.paint,0,0,T)),o&&(p.flat.push(c(2.3,.56,.05,n,x+v-.42,_/2+.02,xd,f.dark)),p.atlas.push(u(2.2,.49,o,n,x+v-.42,_/2+.05))),m.flat.push(c(g,v,_,n,S,0,E,f.fabric)),m.flat.push(c(.05,.94,_-.72,O,x+1.42,0,Cd,D)),m.flat.push(c(g+.5,.14,_+.5,n,C,0,i,f.paint,0,0,T));let k=Math.min(...b)-.1;h.flat.push(c(g,x+v-k,_,n,(x+v+k)/2,0,E,f.fabric)),h.flat.push(c(g+.4,.2,_+.4,n,C,0,i,f.paint))}function Kd(e,t,n,{side:r,boardUv:i,ground:a}){if(!i)return;let{box:o,atlasQuad:s,PBR:c}=e,l=r*Nd;for(let e of[-.62,.62]){let n=a(l+e,9)-.15;t.flat.push(o(.07,3.5-n,.07,l+e,(3.5+n)/2,9,xd,c.dark))}t.flat.push(o(1.62,.78,.05,l,3.16,Pd,xd,c.dark)),t.atlas.push(s(1.5,.67,i,l,3.16,9.082)),n.atlas.push(s(1.5,.67,i,l,3.16,9.082))}var qd=()=>[[-Td.legX,Td.legZ],[Td.legX,Td.legZ]];function Jd(e,t,n,r,i){let a=Math.hypot(t.x-e.x,t.z-e.z),o=(t.x-e.x)/a,s=(t.z-e.z)/a,c=Math.min(1.8,a*.011),l=r(e.x,e.z),u=Ed+i;for(let t=-3.4;t<=Math.min(Od,a*.8);t+=1){let d=Math.max(0,t)/a;for(let a of[-3.4,-2.1,0,kd,Dd]){let f=r(e.x+o*t-s*a,e.z+s*t+o*a);u=Math.max(u,(f+Ed+i+c*4*d*(1-d)-n*d)/(1-d)-l)}}return u}function Yd(e,t,n,r,i,a){let o=Math.hypot(n.x-e.x,n.z-e.z),s=(n.x-e.x)/o,c=(n.z-e.z)/o,l=Math.min(1.8,o*.011);for(let n=1;n<o;n+=2){let u=n/o,d=t+(r-t)*u-l*4*u*(1-u);for(let t of[-2.1,0,kd])if(d-i(e.x+s*n-c*t,e.z+c*n+s*t)<a)return!1}return!0}function Xd(e,t,n,r){let i=e.length-1;for(let[a,o,s]of[[0,1,2],[i,i-1,i-2]]){let i=e[a],c=e[o],l=e[s],u=n(c.x,c.z),d=n(l.x,l.z)+t[s],f=t[o];for(let e=Ad;e<t[o];e+=.2)if(Yd(c,u+e,l,d,n,4.2)){f=e;break}t[o]=f,t[a]=Math.min(t[a],Jd(i,c,u+f,n,r))}}function Zd(e,t){let n=[e.newParts(),e.newParts(),e.newParts()];return Wd(e,n,t.ropeY,t.ground),Gd(e,n,{...t,color:Bd(t.color),roof:Bd(t.roof)}),Kd(e,n[0],n[1],t),n}function Qd(e,{w:t,d:n,wallH:r,fullH:i,rng:a,signUv:o,localGround:s}){let{box:c,tbox:l,roofPrism:u,atlasQuad:d,flatOf:f,newParts:p,PBR:m,SNOW:h}=e,g=p(),_=p(),v=p(),y=Vd(Fd,a()),b=Vd(Id,a()),x=f(`iron`,y),S=Math.max(.35,i-r+.2),C=i-S,w=S+C/2;g.concrete.push(l(`concrete`,t+.12,S,n+.12,0,S/2,0,13620187)),g.iron.push(l(`iron`,t,C,n,0,w,0,Hd(y),0,0,0,a()*2,a()*2)),_.flat.push(c(t,i,n,0,i/2,0,x,m.fabric)),v.flat.push(c(t,i,n,0,i/2,0,x,m.fabric));let T=t>=n,E=T?n:t,D=T?t:n,O=Math.min(Rd,E*Ld),k=E/2+.3,A=D/2+.3,j=e=>T?e:e.rotateY(Math.PI/2);g.flat.push(j(u(k,A,O,i,b,m.paint))),g.flat.push(j(u(k*.62,A*.97,O*.62,i+O*.38+.06,h,m.snow))),_.flat.push(j(u(k,A,O,i,b,m.paint))),v.flat.push(j(u(k,A,O,i,b,m.paint)));let M=s(0,n/2)>=s(0,-n/2)?1:-1,N=[m.glass[0],m.glass[1],.55],P=Math.max(1,Math.floor(t/zd)),F=Math.floor(P/2);for(let e=0;e<P;e++){let r=-t/2+(e+.5)/P*t;e===F?g.flat.push(c(.92,2,.05,r,S+1,M*(n/2+.02),xd,m.paint)):g.flat.push(c(1.1,.9,.05,r,S+1.45,M*(n/2+.02),Cd,N))}if(o){let e=Math.min(i-.45,S+2.5),t=M*(n/2+.05);g.flat.push(c(2.3,.56,.05,0,e,M*(n/2+.025),xd,m.dark)),g.atlas.push(d(2.2,.49,o,0,e,t,M>0?0:Math.PI))}return[g,_,v]}var $d=.9,ef=.12,tf=.55,nf={w:.08,h:.32},rf={w:1.5,h:.55,d:1.1},af=2500909,of=10134443,sf=8357259,cf=[2,8,24],lf=new q(0,1,0);function uf(e,t,n,r,i,a,o){let s=t.distanceTo(n),c=new Pt(r,i,s),l=new K().lookAt(n,t,lf);return l.setPosition((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2),c.applyMatrix4(l),e.surf(c,a,o)}function df(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=Math.hypot(o,s),l=Math.max(1,Math.round(c/n)),u=-s/c,d=o/c,f=[];for(let t=0;t<=l;t++){let n=e[0]+o*t/l+u*i,c=e[1]+s*t/l+d*i;f.push(new q(n,a(n,c)+r,c))}return f}function ff(e,t,n,r,i,a,o){for(let s=0;s+1<n.length;s++)t.push(uf(e,n[s],n[s+1],r,i,a,o))}function pf(e,t,n){let{PBR:r}=e,i=[e.newParts(),e.newParts(),e.newParts()];return i.forEach((i,a)=>{let o=cf[a];if(ff(e,i.flat,df(t.from,t.to,o,ef/2,0,n),$d,ef,af,r.rubber),a===2)return;for(let a of[-.55,tf])ff(e,i.flat,df(t.from,t.to,o,nf.h/2,a,n),nf.w,nf.h,of,r.steel);let s=t.to[0]-t.from[0],c=t.to[1]-t.from[1],l=Math.hypot(s,c);for(let[a,o]of[[t.from,-1],[t.to,1]]){let t=a[0]+s/l*o*(rf.d/2),u=a[1]+c/l*o*(rf.d/2),d=n(t,u)+rf.h/2,f=new Pt(rf.w,rf.h,rf.d);f.rotateY(Math.atan2(s,c)),f.translate(t,d,u),i.flat.push(e.surf(f,sf,r.steel))}}),i}var mf=2.9,hf=1.25,gf=4.2,_f=17,vf=2.6,yf=.34,bf=.08,xf=[-722,-1050],Sf=9,Cf=12,wf=6,Tf=34,Ef=2.4,Df=30,Of=5.4,kf=5.9,Af={novice:3120708,easy:1860824,intermediate:14231086,advanced:1382429,freeride:15764480},jf={novice:`ЗЕЛЁНАЯ`,easy:`СИНЯЯ`,intermediate:`КРАСНАЯ`,advanced:`ЧЁРНАЯ`,freeride:`ФРИРАЙД`},Mf=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096],Nf=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202],Pf=`./assets/resort/`,Ff={wood:1.35,iron:2.7,concrete:2.7},If={wood:[.6,.58,.53],iron:[.35,.35,.32],concrete:[.55,.52,.44]},Lf={wood:`planks`,iron:`iron`,concrete:`concrete`},X={paint:[.6,.08,0],steel:[.46,.3,0],dark:[.62,.18,0],galv:[.38,.38,0],rubber:[.92,0,0],snow:[.84,0,0],plastic:[.42,0,0],fabric:[.88,0,0],glass:[.1,.12,0],lens:[.24,.3,0]},Rf=16054267,zf=2.6,Bf=2.3,Vf=130,Hf=150,Uf=280,Wf=1700,Gf=900,Kf=95;function qf(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Z=(e,t,n)=>new q(e,t,n);function Jf(e,t,n=X.paint,r=0){let i=e.index?e.toNonIndexed():e,a=t&&t.isColor?t:new G(t),o=i.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o);for(let e=0;e<o;e++)s[e*3]=a.r,s[e*3+1]=a.g,s[e*3+2]=a.b,c[e*3]=n[0],c[e*3+1]=n[1],c[e*3+2]=n[2],l[e]=r;return i.setAttribute(`color`,new Tt(s,3)),i.setAttribute(`aPbr`,new Tt(c,3)),i.setAttribute(`aMask`,new Tt(l,1)),i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute(`uv`,new Tt(new Float32Array(o*2),2)),i}function Yf(e,t){let n=If[e],r=new G().setRGB(n[0],n[1],n[2],Ke).multiply(new G(t));return e===`iron`?r.multiplyScalar(Bf):r}var Xf=(e,t,n,r)=>((t||n||r)&&e.applyMatrix4(new K().makeRotationFromEuler(new Zt(t,n,r))),e);function Q(e,t,n,r,i,a,o,s=X.paint,c=0,l=0,u=0,d=0){let f=Xf(new Pt(e,t,n),c,l,u);return f.translate(r,i,a),Jf(f,o,s,d)}function Zf(e,t,n,r,i,a,o,s,c=X.paint,l=0,u=0){let d=Xf(new jc(e,t,n,1,Math.min(r,e/2,t/2,n/2)),l,0,0);return d.translate(i,a,o),Jf(d,s,c,u)}function Qf(e,t,n,r,i,a,o,s=X.paint,c=`y`,l=10,u=0,d=!1){let f=new Mt(e,t,n,l,1,d);return c===`x`&&f.rotateZ(Math.PI/2),c===`z`&&f.rotateX(Math.PI/2),f.translate(r,i,a),Jf(f,o,s,u)}function $f(e,t,n,r,i=X.steel,a=6,o=0){let s=new q().subVectors(t,e),c=s.length(),l=new Mt(n,n,c,a);return l.applyQuaternion(new W().setFromUnitVectors(new q(0,1,0),s.normalize())),l.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),Jf(l,r,i,o)}function ep(e,t,n,r,i,a=X.plastic,o=1,s=1,c=1,l=10,u=7,d=0){let f=new at(e,l,u);return f.scale(o,s,c),f.translate(t,n,r),Jf(f,i,a,d)}function tp(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=0,f=0,p=!1){let m=new Pt(t,n,r),h=m.attributes.uv,g=Ff[e],_=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t,r=h.getX(n)*_[e][0]/g+d,i=h.getY(n)*_[e][1]/g+f;p&&(e===2||e===3)?h.setXY(n,i,r):h.setXY(n,r,i)}return Xf(m,c,l,u),m.translate(i,a,o),Jf(m,s,X.paint)}function np(e,t,n,r=0){let i=new Ut;return i.setAttribute(`position`,new Je([...e,...t,...n],3)),r&&i.setAttribute(`uv`,new Je([e[2]*r,e[1]*r,t[2]*r,t[1]*r,n[2]*r,n[1]*r],2)),i.computeVertexNormals(),i}function rp(e,t,n,r,i,a=X.snow){let o=[-t,r,-e],s=[t,r,-e],c=[t,r,e],l=[-t,r,e],u=[-t,r+n,0],d=[t,r+n,0],f=[l,c,d,l,d,u,s,o,u,s,u,d,c,s,d,o,l,u,o,s,c,o,c,l],p=new Ut;return p.setAttribute(`position`,new Je(f.flat(),3)),p.computeVertexNormals(),Jf(p,i,a)}function ip(e,t,n,r){let i=Math.max(3,Math.min(14,Math.ceil(e/1.4))),a=Math.max(3,Math.min(6,Math.ceil(t/1.1))),o=[],s=[],c=(e,t)=>{let n=Math.max(0,Math.min(1,t/e));return n*n*(3-2*n)};for(let s=0;s<=a;s++)for(let l=0;l<=i;l++){let u=l/i,d=s/a,f=c(.42,Math.min(u,1-u)*e)*c(.3,Math.min(d,1-d)*t);o.push((u-.5)*e,n*f*(.8+r()*.32)-.02,(d-.5)*t)}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+1,a=n+i+1,o=a+1;s.push(n,a,r,r,a,o)}let l=new Ut;return l.setAttribute(`position`,new Je(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function ap(e,t,n,r,i,a,o=0){let s=new wt(e,t),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,n[0]+c.getX(e)*n[2],n[1]+c.getY(e)*n[3]);return o&&s.rotateY(o),s.translate(r,i,a),Jf(s,16777215,X.plastic)}var op=()=>({flat:[],wood:[],iron:[],concrete:[],atlas:[],net:[],banner:[]});function sp(e,t){for(let n of Object.values(e))for(let e of n)e.applyMatrix4(t);return e}function cp(e){let t={value:0},n={value:1},r=(t,n,r)=>{e(t);let i=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{i(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\nreflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * ${zf.toFixed(2)};`),r&&r(e)},t.customProgramCacheKey=()=>`karakol_resort_${n}_v1`,t},i=e=>{e.uniforms.uGlow=t,e.uniforms.uDay=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute vec3 aPbr;
varying vec3 vPbr;
#include <common>`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPbr = aPbr;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`varying vec3 vPbr;
uniform float uGlow;
uniform float uDay;
#include <common>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vPbr.y;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        if (vPbr.x < 0.2) {
          // Window glass: cheap sky reflection by day, warm interior light at dusk.
          vec3 rv = reflect(-normalize(vViewPosition), normalize(vNormal));
          totalEmissiveRadiance += mix(vec3(0.03, 0.04, 0.06), vec3(0.1, 0.15, 0.21), clamp(rv.y * 0.5 + 0.5, 0.0, 1.0)) * uDay;
          totalEmissiveRadiance += vec3(1.0, 0.62, 0.28) * vPbr.z * uGlow;
        }`)},a=r(new kt({vertexColors:!0}),`flat`,i),o=r(new kt({vertexColors:!0}),`rope`,e=>{i(e),e.vertexShader=e.vertexShader.replace(`vPbr = aPbr;`,`vPbr = aPbr;
      #ifdef USE_INSTANCING
        float ropeDist = length((modelViewMatrix * instanceMatrix * vec4(position, 1.0)).xyz);
      #else
        float ropeDist = length((modelViewMatrix * vec4(position, 1.0)).xyz);
      #endif
      transformed += normal * clamp(ropeDist * 0.00036 - 0.03, 0.0, 0.11);`)}),s=r(new kt({vertexColors:!0}),`tinted`,e=>{i(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute float aMask;
attribute vec3 aTintA;
attribute vec3 aTintB;
#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        if (aMask > 1.5) vColor.rgb *= aTintB;
        else if (aMask > 0.5) vColor.rgb *= aTintA;`)}),c=(e,t,n,r)=>{let i=new Xt(new Uint8Array([e,t,n,255]),1,1);return i.wrapS=Lt,i.wrapT=Lt,r&&(i.colorSpace=Ke),i.needsUpdate=!0,i},l=new qe,u=(e,t,n)=>{let i=If[e],a=r(new kt({vertexColors:!0,roughness:t,metalness:n,map:c(i[0]*255,i[1]*255,i[2]*255,!0),normalMap:c(128,128,255,!1),normalScale:new rt(.9,.9)}),`textured`,null);e===`iron`&&a.color.setScalar(Bf);let o=(t,n,r)=>l.load(`${Pf}${Lf[e]}_${n}.webp`,e=>{e.wrapS=Lt,e.wrapT=Lt,e.anisotropy=8,r&&(e.colorSpace=Ke),a[t].dispose(),a[t]=e});return o(`map`,`albedo`,!0),o(`normalMap`,`normal`,!1),a};return{glow:t,day:n,flat:a,rope:o,tinted:s,net:r(new kt({map:(()=>{let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.strokeStyle=`#d9262e`,t.lineWidth=9,t.beginPath();for(let e=-128;e<=256;e+=64)t.moveTo(e,0),t.lineTo(e+128,128),t.moveTo(e+128,0),t.lineTo(e,128);t.stroke();let n=new qt(e);return n.colorSpace=Ke,n.wrapS=Lt,n.wrapT=Lt,n.anisotropy=4,n})(),alphaTest:.42,side:2,roughness:.8}),`net`,null),wood:u(`wood`,.82,0),iron:u(`iron`,.52,.22),concrete:u(`concrete`,.9,0),atlas:r(new kt({roughness:.55}),`atlas`,null),banner:r(new kt({roughness:.6}),`banner`,null)}}var lp=class{constructor(e){this.cell=e,this.cells=new Map,this.lods=[]}setDetailScale(e){for(let t of this.lods)for(let n of t.levels)n.baseDistance??=n.distance,n.distance=n.baseDistance*e}add(e,t,n,r){let i=`${Math.floor(e/this.cell)}:${Math.floor(n/this.cell)}`,a=this.cells.get(i);a||(a={sx:0,sy:0,sz:0,n:0,levels:[op(),op(),op()]},this.cells.set(i,a)),a.sx+=e,a.sy+=t,a.sz+=n,a.n+=1,r.forEach((e,t)=>{for(let n of Object.keys(e))a.levels[t][n].push(...e[n])})}build(e,t){let n=0;for(let r of this.cells.values()){let i=r.sx/r.n,a=r.sy/r.n,o=r.sz/r.n,s=new ht;s.position.set(i,a,o);let c=10,l=r.levels.map(e=>{let r=new It;for(let s of Object.keys(e)){if(!e[s].length)continue;let l=rn(e[s]);for(let t of e[s])t.dispose();l.translate(-i,-a,-o),l.computeBoundingSphere(),c=Math.max(c,l.boundingSphere.center.length()+l.boundingSphere.radius),r.add(new Et(l,t[s])),n+=1}return r});s.addLevel(l[0],0,.06),s.addLevel(l[1],130+c*.9,.06),s.addLevel(l[2],520+c,.06),e.add(s),this.lods.push(s)}return this.cells.clear(),n}},up=class extends Bt{constructor(e){super(),this.isLOD=!0,this.autoUpdate=!0,this.onCull=e}update(e){this.onCull(e)}},dp=class{constructor(e,t,n,r,i,a=!1){let o=t;this.tintA=null,this.tintB=null,a&&(this.tintA=new dt(new Float32Array(r*3),3).setUsage(pt),this.tintB=new dt(new Float32Array(r*3),3).setUsage(pt),o.setAttribute(`aTintA`,this.tintA),o.setAttribute(`aTintB`,this.tintB)),this.mesh=new it(o,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(pt),this.mesh.count=0,this.mesh.visible=!1,this.capacity=r,this.n=0,e.add(this.mesh)}begin(){this.n=0}get full(){return this.n>=this.capacity}push(e,t,n){let r=this.n++;this.mesh.instanceMatrix.array.set(e,r*16),t&&(this.tintA.array[r*3]=t.r,this.tintA.array[r*3+1]=t.g,this.tintA.array[r*3+2]=t.b),n&&(this.tintB.array[r*3]=n.r,this.tintB.array[r*3+1]=n.g,this.tintB.array[r*3+2]=n.b)}end(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,!this.n)return;let t=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0};t(e.instanceMatrix,16),this.tintA&&(t(this.tintA,3),t(this.tintB,3))}},fp=class{constructor(e,t,n,r,i=24){this.items=t,this.levels=n.map((n,i)=>({max:n.max,pool:new dp(e,n.geo,n.mat,Math.max(1,n.capacity??t.length),`${r}_lod${i}`,!!n.tints)})),this.groups=[];for(let e=0;e<t.length;e+=i){let n=t.slice(e,e+i),r=new Gt;for(let e of n)r.expandByPoint(Z(e.x,e.y,e.z));let a=r.getBoundingSphere(new tt),o=n.reduce((e,t)=>Math.max(e,t.r),0);this.groups.push({run:n,x:a.center.x,y:a.center.y,z:a.center.z,r:a.radius+o})}}update(e,t,n=null){for(let e of this.levels)e.pool.begin();let r=this.levels[this.levels.length-1];for(let i of this.groups)if(t(i.x,i.y,i.z,i.r))for(let a of i.run){if(n&&n(a)||!t(a.x,a.y,a.z,a.r))continue;let i=(a.x-e.x)**2+(a.y-e.y)**2+(a.z-e.z)**2;if(!(i>r.max*r.max)){for(let e of this.levels)if(i<=e.max*e.max&&!e.pool.full){e.pool.push(a.m,a.tint,a.tint);break}}}for(let e of this.levels)e.pool.end()}};function pp(e,t=null){let n=t?.frame??2896443,r=t?.seat??(e===3?13116459:1920916),i=t?.hanger??(e===3?16106001:15761434),a=13028564,o=e*.29,s=o+.09,c=[];c.push(Q(.13,.15,.46,0,.03,0,2237996,X.dark)),c.push($f(Z(0,0,0),Z(.2,-.14,0),.036,n,X.dark)),c.push(Q(.11,.17,.2,.2,-.17,0,2237996,X.dark));let l=new Rt([Z(.2,-.2,.01),Z(.2+(s-.2)*.45,-.62,.08),Z(s-.02,-1.25,.2),Z(s,-1.95,.3),Z(s,-2.55,.35),Z(s-.07,-2.82,.36),Z(s-.28,-2.9,.35),Z(0,-2.92,.35),Z(-s+.28,-2.9,.35),Z(-s+.07,-2.82,.36),Z(-s,-2.55,.35),Z(-s,-2.22,.345),Z(-s+.04,-2.13,.34)],!1,`catmullrom`,.35);c.push(Jf(new $e(l,56,.042,9,!1),i,X.paint)),c.push(ep(.05,-s+.04,-2.13,.34,i,X.paint,1,1,1,8,5));for(let e of[-o*.55,o*.55])c.push($f(Z(e,-2.76,.3),Z(e,-2.9,.35),.024,n,X.steel,6));c.push(Qf(.034,.034,o*2+.1,0,-2.13,.34,n,X.steel,`x`,8)),c.push(Qf(.03,.03,o*2+.06,0,-2.76,.28,n,X.steel,`x`,8)),c.push(Qf(.026,.026,o*2+.06,0,-2.77,-.22,n,X.steel,`x`,8));for(let e of[-1,1]){let t=e*o;c.push($f(Z(t,-2.13,.34),Z(t,-2.7,.33),.026,n,X.steel,7)),c.push($f(Z(t,-2.7,.33),Z(t,-2.76,.26),.026,n,X.steel,7)),c.push($f(Z(t,-2.76,.26),Z(t,-2.77,-.22),.026,n,X.steel,7)),c.push($f(Z(t+e*.03,-2.17,.33),Z(t+e*.03,-2.24,-.37),.017,a,X.galv,12)),c.push(ep(.032,t+e*.03,-2.17,.33,n,X.dark,1,1,1,7,5)),c.push(ep(.0215,t+e*.03,-2.24,-.37,a,X.galv,1,1,1,14,10)),c.push($f(Z(t+e*.03,-2.181,.25),Z(t+e*.03,-2.215,-.09),.026,1382429,X.rubber,12))}c.push(Qf(.018,.018,o*2+.06,0,-2.24,-.37,a,X.galv,`x`,14));let u=e===3?[-o/3,o/3]:[0];for(let e of u)c.push($f(Z(e,-2.24,-.37),Z(e,-3.28,-.44),.015,a,X.galv,12));c.push(Qf(.02,.02,o*2-.04,0,-3.3,-.44,a,X.galv,`x`,8));for(let t=0;t<e;t++){let n=e===1?0:-o+o*2*(t+.5)/e,i=o*2/e-.035;c.push(Zf(i,.07,.5,.03,n,-2.72,.035,r,X.fabric)),c.push(Zf(i,.48,.07,.03,n,-2.43,.315,r,X.fabric,-.1)),c.push(Q(.2,.05,.11,n,-3.3,-.44,1382429,X.rubber))}c.push(Q(.34,.15,.012,0,-2.3,.372,15856629,X.plastic,-.1));let d=[Q(.1,.14,.34,.04,0,0,2237996,X.dark),$f(Z(.16,-.12,0),Z(s-.02,-1.25,.2),.05,i,X.paint,4),$f(Z(s-.02,-1.25,.2),Z(s,-2.55,.35),.05,i,X.paint,4),$f(Z(s,-2.55,.35),Z(s-.14,-2.88,.35),.05,i,X.paint,4),$f(Z(s-.14,-2.88,.35),Z(-s+.14,-2.88,.35),.05,i,X.paint,4),$f(Z(-s+.14,-2.88,.35),Z(-s,-2.55,.35),.05,i,X.paint,4),$f(Z(-s,-2.55,.35),Z(-s,-2.13,.34),.05,i,X.paint,4),Q(o*2+.08,.05,.06,0,-2.13,.34,n,X.steel),Q(o*2,.07,.52,0,-2.72,.04,r,X.fabric),Q(o*2,.5,.08,0,-2.44,.31,r,X.fabric,-.1),Q(o*2+.05,.03,.03,0,-2.24,-.37,a,X.galv),Q(o*2,.03,.07,0,-3.3,-.44,n,X.steel)];for(let e of[-1,1])d.push(Q(.035,.62,.035,e*o,-2.43,.33,n,X.steel)),d.push(Q(.026,.026,.72,e*(o+.03),-2.2,-.02,a,X.galv));d.push(Q(.022,1.05,.022,0,-2.76,-.4,a,X.galv));let f=[$f(Z(.16,-.1,0),Z(s,-1.3,.2),.07,i,X.paint,3),$f(Z(s,-1.3,.2),Z(s,-2.85,.35),.07,i,X.paint,3),Q(o*2,.07,.5,0,-2.72,.04,r,X.fabric),Q(o*2,.52,.08,0,-2.44,.31,r,X.fabric)];return[rn(c),rn(d),rn(f)]}var mp=[`ski_helmet`,`ski_beanie`,`board`,`kid`];function hp(e){let t=[15320744,14265734,12881768][e===`kid`?0:e===`board`?2:1],n=e===`board`?3817287:1777188,r=[],i=new Ot(.19,.3,3,10);if(i.scale(1.08,1,.82),i.rotateX(-.08),i.translate(0,-2.34,.15),r.push(Jf(i,16777215,X.fabric,1)),r.push(ep(.13,-.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(ep(.13,.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(Qf(.085,.11,.09,0,-2.05,.13,16777215,X.fabric,`y`,10,1)),r.push(ep(.2,0,-2.6,.09,16777215,X.fabric,1.04,.62,1,10,6,2)),r.push(ep(.112,0,-1.91,.1,t,X.fabric,.92,1.08,1,10,7)),e===`ski_beanie`){let e=new at(.128,10,5,0,Math.PI*2,0,Math.PI*.52);e.rotateX(.5),e.translate(0,-1.875,.115),r.push(Jf(e,16777215,X.fabric,1));let t=new Mt(.126,.13,.05,10);t.rotateX(.5),t.translate(0,-1.872,.112),r.push(Jf(t,15856629,X.fabric)),r.push(ep(.04,0,-1.76,.17,15856629,X.fabric,1,1,1,6,4))}else{let t=new at(.142,12,6,0,Math.PI*2,0,Math.PI*.6);t.scale(1,.96,1.1),t.rotateX(.62),t.translate(0,-1.875,.125),r.push(Jf(t,e===`board`?3120708:e===`kid`?15908884:15330543,X.plastic)),r.push(Q(.03,.012,.16,0,-1.75,.16,1777188,X.plastic,.62))}r.push(Zf(.205,.085,.05,.022,0,-1.895,-.012,1316636,X.plastic)),r.push(Zf(.175,.06,.02,.009,0,-1.895,-.04,e===`ski_beanie`?1871832:e===`board`?3129201:15764480,X.lens)),r.push(Qf(.117,.117,.035,0,-1.895,.1,1316636,X.fabric,`y`,10,0,!0)),r.push(Qf(.09,.098,.07,0,-2,.08,2831426,X.fabric,`y`,9));for(let t of[-1,1]){let i=Z(t*.215,-2.17,.14),a=Z(t*.3,-2.42,.02),o=Z(t*.26,-2.25,-.32);r.push($f(i,a,.066,16777215,X.fabric,7,1)),r.push($f(a,o,.056,16777215,X.fabric,7,1)),r.push(ep(.066,a.x,a.y,a.z,16777215,X.fabric,1,1,1,7,4,1)),r.push(ep(.062,o.x,o.y-.005,o.z-.02,1513758,X.fabric,1,.85,1.25,7,5));let s=Z(t*.105,-2.63,.05),c=Z(t*.12,-2.64,-.33),l=Z(t*.125,-3.1,-.42);if(r.push($f(s,c,.09,16777215,X.fabric,8,2)),r.push(ep(.092,c.x,c.y,c.z,16777215,X.fabric,1,1,1,8,5,2)),r.push($f(c,l,.076,16777215,X.fabric,8,2)),r.push(Zf(.125,.2,.2,.04,t*.125,-3.16,-.43,n,X.plastic)),r.push(Zf(.12,.075,.33,.03,t*.125,-3.255,-.49,n,X.plastic)),r.push(Q(.128,.018,.04,t*.125,-3.15,-.43,11384253,X.galv)),e!==`board`){let n=e===`kid`?1860824:14231086;r.push(Q(.085,.022,1.3,t*.125,-3.305,-.58,n,X.plastic)),r.push(Q(.08,.018,.26,t*.125,-3.272,-1.34,n,X.plastic,.42)),r.push(Q(.08,.018,.14,t*.125,-3.285,.13,n,X.plastic,-.3)),r.push(Q(.095,.05,.3,t*.125,-3.285,-.49,2830392,X.dark)),r.push($f(Z(t*.33,-2.22,-.33),Z(t*.37,-3.32,.12),.009,11384253,X.galv,5)),r.push(Qf(.05,.05,.012,t*.365,-3.2,.07,1382429,X.rubber,`y`,7))}}if(e===`board`){let e=new jc(.29,.022,1.52,1,.01);e.rotateX(-.12),e.rotateY(.14),e.translate(.02,-3.325,-.62),r.push(Jf(e,7358696,X.plastic)),r.push(Q(.27,.03,.09,.02,-3.3,-.3,1316636,X.dark)),r.push(Q(.27,.03,.09,0,-3.34,-.86,1316636,X.dark))}e===`ski_beanie`&&(r.push(Zf(.31,.42,.16,.05,0,-2.3,.33,2831426,X.fabric)),r.push(Zf(.24,.16,.05,.02,0,-2.38,.42,15227148,X.fabric)));let a=rn(r);return e===`kid`&&(a.translate(0,2.685,-.05),a.scale(.8,.8,.8),a.translate(0,-2.685,.05)),a}function gp(e){let t=[],n=new Ot(.2,.32,1,6);n.scale(1.05,1,.82),n.translate(0,-2.33,.14),t.push(Jf(n,16777215,X.fabric,1)),t.push(ep(.14,0,-1.89,.1,e?3120708:15330543,X.plastic,1,1,1.05,7,4)),t.push(Q(.2,.07,.05,0,-1.9,-.035,15764480,X.lens));for(let n of[-1,1])t.push($f(Z(n*.22,-2.17,.14),Z(n*.27,-2.28,-.3),.06,16777215,X.fabric,4,1)),t.push($f(Z(n*.11,-2.63,.05),Z(n*.12,-2.64,-.33),.09,16777215,X.fabric,4,2)),t.push($f(Z(n*.12,-2.64,-.33),Z(n*.125,-3.14,-.42),.075,16777215,X.fabric,4,2)),t.push(Q(.12,.16,.3,n*.125,-3.21,-.47,1777188,X.plastic)),e||t.push(Q(.085,.022,1.55,n*.125,-3.305,-.62,14231086,X.plastic));return e&&t.push(Q(.29,.024,1.5,.02,-3.32,-.62,7358696,X.plastic,-.12,.14)),rn(t)}function _p(){return rn([Q(.4,.62,.34,0,-2.34,.14,16777215,X.fabric,0,0,0,1),Q(.22,.24,.24,0,-1.92,.1,2106668,X.plastic),Q(.34,.16,.48,0,-2.66,-.12,16777215,X.fabric,0,0,0,2),Q(.3,.56,.14,0,-3,-.38,16777215,X.fabric,0,0,0,2)])}function vp(e=13183530){let t=gf*.5,n=(e,n)=>{let r=new _t(t,.12,n,e);return r.rotateX(Math.PI/2),r},r=[Jf(n(48,8),e,X.paint)],i=new _t(t,.062,6,48);i.rotateX(Math.PI/2),i.scale(1.016,1.5,1.016),r.push(Jf(i,1382429,X.rubber)),r.push(Qf(.46,.46,.5,0,0,0,2830392,X.dark,`y`,18)),r.push(Qf(.3,.3,.72,0,0,0,8818326,X.steel,`y`,14));for(let t=0;t<8;t++){let n=t/8*Math.PI*2,i=Math.cos(n),a=Math.sin(n);r.push($f(Z(i*.4,.12,a*.4),Z(i*2.02,.03,a*2.02),.05,e,X.paint,6)),r.push($f(Z(i*.4,-.12,a*.4),Z(i*2.02,-.03,a*2.02),.05,e,X.paint,6))}let a=[Jf(n(20,4),e,X.paint),Qf(.42,.42,.5,0,0,0,2830392,X.dark,`y`,8)];for(let n=0;n<4;n++){let r=n/4*Math.PI;a.push($f(Z(Math.cos(r)*-2.1,0,Math.sin(r)*-2.1),Z(Math.cos(r)*t,0,Math.sin(r)*t),.06,e,X.paint,3))}return[rn(r),rn(a)]}function yp(e,t,n,r=!1,i=!1){let a=9146518,o=2830392,s=[];s.push(Qf(r?.6:.98,r?.62:1.08,.7,0,-.1,0,10328720,X.fabric,`y`,16)),s.push(Qf(.58,.6,.06,0,.27,0,o,X.dark,`y`,16));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;s.push(Qf(.03,.03,.1,Math.cos(t)*.5,.32,Math.sin(t)*.5,11384253,X.galv,`y`,6))}i||(s.push(Qf(.6,.62,2.3,0,1.4,0,15227148,X.fabric,`y`,16)),s.push(Qf(.612,.622,.3,0,2,0,15856629,X.fabric,`y`,16)),s.push(Qf(.612,.622,.3,0,.9,0,15856629,X.fabric,`y`,16)));let c=e+.46,l=e=>.42-.15*e/c;s.push(Qf(l(c),l(0),c,0,c/2,0,a,X.steel,`y`,14));for(let e=5.5;e<c-1;e+=5.5)s.push(Qf(l(e)+.045,l(e)+.045,.05,0,e,0,o,X.dark,`y`,14));let u=.42;if(!i){for(let e of[-1,1]){s.push(Q(.035,c-1.1,.035,e*.17,1.1+(c-1.1)/2,u,11384253,X.galv));for(let t=3;t<c;t+=3)s.push(Q(.03,.03,.21999999999999997,e*.17,t,.31,o,X.dark))}for(let e=2.6;e<c-.2;e+=.32)s.push(Q(.34,.018,.022,0,e,u,11384253,X.galv))}let d=new K().makeTranslation(0,e,0),f=[],p=4.32;f.push(Q(p,.3,.34,0,.62,0,a,X.steel)),f.push(Q(4.36,.03,.38,0,.785,0,o,X.dark)),f.push(Q(.62,.72,.52,0,.28,0,a,X.steel));for(let e of[-1,1])f.push($f(Z(e*.28,-.02,0),Z(e*1.15,.47,0),.05,a,X.steel,6));if(!i){f.push(Q(4.220000000000001,.03,.46,0,.42,.42,8818326,X.galv));for(let e=-1.9;e<=1.91;e+=.95)f.push(Q(.025,.72,.025,e,.78,.64,15908884,X.paint)),f.push(Q(.025,.025,.28,e,.42,.28,o,X.dark));f.push(Q(4.220000000000001,.025,.025,0,1.13,.64,15908884,X.paint)),f.push(Q(4.220000000000001,.02,.02,0,.8,.64,15908884,X.paint))}f.push(Zf(p*(.7+n()*.25),.09,.3,.04,(n()-.5)*.3,.84,0,Rf,X.snow));let m=.17;for(let e of[-1,1]){let n=e*gf*.5,r=[];r.push(Q(.05,.1,2.2,n-e*.09,-.19,0,4870750,X.steel)),r.push(Q(.05,.1,2.2,n+e*.09,-.19,0,4870750,X.steel)),r.push(Qf(.05,.05,.26,n,-.19,0,o,X.dark,`x`,8));for(let e of[-.84,-.28,.28,.84])r.push(Qf(m,m,.075,n,-.185,e,1382429,X.rubber,`x`,14)),r.push(Qf(m*.68,m*.68,.095,n,-.185,e,11384253,X.galv,`x`,10)),r.push(Qf(.028,.028,.24,n,-.185,e,o,X.dark,`x`,6));let i=new K().makeRotationX(-t);for(let e of r)e.translate(-n,0,0),e.applyMatrix4(i),e.translate(n,0,0),f.push(e);f.push(Q(.09,.9,.16,n-e*.17,.2,0,a,X.steel)),f.push(Q(.26,.09,.16,n-e*.08,-.2,0,a,X.steel))}for(let e of f)e.applyMatrix4(d),s.push(e);return rn(s)}function bp(){let e=new Mt(.28,.42,1,7,1,!0);return e.translate(0,.5,0),rn([Jf(e,9146518,X.steel)])}function xp(){let e=[Q(4.32,.32,.36,0,.62,0,9146518,X.steel),Q(.6,.72,.5,0,.28,0,9146518,X.steel),Q(gf*.8,.09,.3,0,.82,0,Rf,X.snow)];for(let t of[-1,1])e.push(Q(.2,.26,2.1,t*gf*.5,-.17,0,2830392,X.dark)),e.push(Q(.09,.8,.16,t*(gf*.5-.17),.2,0,9146518,X.steel));return rn(e)}function Sp(e,t,n,r,i,a,o){let s=op(),c=op(),l=op(),u=e?1859512:13183530,d=5660781,f=2830392,p=15908884,m=(e,t,n,r)=>Math.min(o(e-n,t-r),o(e+n,t-r),o(e+n,t+r),o(e-n,t+r),o(e,t)),h=m(0,0,.58,1.7)-.3,g=.65-h;s.concrete.push(tp(`concrete`,1.16,g,3.4,0,h+g/2,0,14870254)),s.flat.push(Qf(.46,.56,4.55,0,2.875,0,d,X.steel,`y`,16));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push($f(Z(e*.4,.62,t*1.45),Z(e*.28,2.9,t*.38),.075,d,X.steel,8)),s.flat.push(Q(.3,.05,.34,e*.4,.66,t*1.45,f,X.dark));for(let e=1.7;e<4.8;e+=1.4)s.flat.push(Qf(.56,.56,.05,0,e,0,4541784,X.dark,`y`,16));s.flat.push(Qf(.34,.34,1.3,0,5.82,0,8818326,X.steel,`y`,14));let _=6.82;s.iron.push(tp(`iron`,3.3,1.34,5,0,_,0,u,0,0,0,a()*2)),s.flat.push(Q(3.42,.09,5.12,0,6.140000000000001,0,f,X.dark)),s.flat.push(Q(3.42,.09,5.12,0,7.5,0,f,X.dark));for(let e of[-1,1]){s.flat.push(Q(.03,.5,1.4,e*1.665,_,1.1,1780797,X.dark));for(let t=0;t<5;t++)s.flat.push(Q(.035,.04,1.3,e*1.672,6.640000000000001+t*.09,1.1,8818326,X.galv))}let v=3.95,y=[-3.4,4.3];for(let e of[-1,1]){for(let t of y){let n=o(e*v,t),r=7.5;s.concrete.push(tp(`concrete`,.62,.5,.62,e*v,n+.02,t,14870254)),s.flat.push(Q(.24,r-n+.1,.24,e*v,(r+n-.1)/2,t,d,X.steel)),s.flat.push($f(Z(e*v,6.75,t),Z(e*1.65,7.45,t),.07,d,X.steel,6))}s.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}for(let e of y)s.flat.push(Q(v*2,.26,.2,0,7.5,e,d,X.steel));let b=4.5,x=.24,S=10.6,C=.45,w=7.640000000000001,T=Math.tan(x)*b,E=b/Math.cos(x);for(let e of[-1,1]){let t=e*b/2,n=w+T/2;s.iron.push(tp(`iron`,E,.1,S,t,n,C,u,0,0,-e*x,0,0,!0)),s.flat.push(Q(.1,.34,10.66,e*4.52,7.580000000000001,C,f,X.dark));let r=ip(E*.96,10.4,.36,a);r.rotateZ(-e*x),r.translate(t-e*.02+Math.sin(e*x)*.05,n+.06,C),s.flat.push(Jf(r,Rf,X.snow)),c.flat.push(Q(E,.14,S,t,n,C,Yf(`iron`,u),X.paint,0,0,-e*x)),c.flat.push(Q(E*.96,.16,10.4,t,n+.11,C,Rf,X.snow,0,0,-e*x)),l.flat.push(Q(E,.3,S,t,n+.05,C,Rf,X.snow,0,0,-e*x))}s.flat.push(Zf(.6,.2,10.299999999999999,.08,0,w+T+.09,C,Rf,X.snow));for(let e of[-1,1]){let t=C+e*S/2;s.flat.push(Q(9.2,.3,.09,0,7.61,t,f,X.dark));let n=Yf(`iron`,u),r=[-4.5,w,t],i=[b,w,t],a=[0,w+T,t],o=e>0?np(r,i,a):np(i,r,a);s.flat.push(Jf(o,n,X.paint)),c.flat.push(Jf(o.clone(),n,X.paint));for(let e of[-1,1])s.flat.push(Q(E+.1,.2,.09,e*b/2,w+T/2+.03,t,u,X.paint,0,0,-e*x))}let D=r.get(`lift:${i}`);D&&(s.flat.push(Q(4.5,1.12,.1,0,7.76,5.779999999999999,f,X.dark)),s.atlas.push(ap(4.3,.96,D,0,7.76,5.84)),c.atlas.push(ap(4.3,.96,D,0,7.76,5.84)));let O=t*v,k=[.6,3.2,5.8,8.4,11,13.6];k.forEach((e,t)=>{let n=o(O,e);if(s.flat.push(Q(.05,1.2,.05,O,n+.5,e,p,X.paint)),!t)return;let r=k[t-1],i=o(O,r);s.flat.push($f(Z(O,i+1.06,r),Z(O,n+1.06,e),.026,p,X.paint,6)),s.flat.push($f(Z(O,i+.6,r),Z(O,n+.6,e),.018,p,X.paint,5)),c.flat.push($f(Z(O,i+1.06,r),Z(O,n+1.06,e),.04,p,X.paint,3))});let A=r.get(e?`ПОСАДКА`:`ВЫСАДКА`);if(A){let e=t*4.75;for(let t of[-.62,.62]){let n=o(e+t,9)-.15;s.flat.push(Q(.07,3.5-n,.07,e+t,(3.5+n)/2,9,f,X.dark))}s.flat.push(Q(1.62,.78,.05,e,3.16,9.05,f,X.dark)),s.atlas.push(ap(1.5,.67,A,e,3.16,9.082)),c.atlas.push(ap(1.5,.67,A,e,3.16,9.082))}s.flat.push(Q(.2,.46,.14,t*v,3.2,y[1]+.2,1316636,X.dark)),s.flat.push(ep(.05,t*v,3.34,y[1]+.28,14231086,X.plastic,1,1,1,6,4)),s.flat.push(Jf(new at(.05,6,4).translate(t*v,3.16,y[1]+.28),3120708,[.15,0,.8]));let j=2.8,M=3.3,N=2.42,P=-Math.sign(n),F=e?13149564:11832936,I=m(n,0,1.5,1.75)-.25;s.concrete.push(tp(`concrete`,3,.35-I,3.5,n,(.35+I)/2,0,14475496)),s.wood.push(tp(`wood`,j,N,M,n,1.53,0,F,0,0,0,a()*2,a()));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push(Q(.14,N,.14,n+e*j/2,1.53,t*M/2,6047280,X.fabric));let ee=(e,t,n,r,i,a,o)=>Q(e,t,n,r,i,a,2373709,[X.glass[0],X.glass[1],o]),L=n+P*1.4149999999999998;s.flat.push(Q(.05,1.28,2.62,L,1.82,0,2830392,X.dark)),s.flat.push(ee(.06,1.12,2.46,L+P*.012,1.82,0,.9));for(let e of[-.82,0,.82])s.flat.push(Q(.075,1.12,.05,L+P*.018,1.82,e,2830392,X.dark));s.flat.push(Q(.2,.05,2.74,L+P*.06,1.15,0,15330543,X.paint)),s.flat.push(Q(1.3,.92,.05,n,1.9,1.67,2830392,X.dark)),s.flat.push(ee(1.16,.8,.06,n,1.9,1.68,.7)),s.flat.push(Q(.05,1.95,.92,n-P*1.4149999999999998,1.3,.5,4008991,X.paint)),s.flat.push(ep(.035,n-P*1.45,1.3,.2,11384253,X.galv,1,1,1,6,4));let R=-P*.17;s.iron.push(tp(`iron`,3.5,.08,4,n,2.9799999999999995,0,u,0,0,R,0,0,!0));let z=ip(3.3499999999999996,3.8499999999999996,.3,a);z.rotateZ(R),z.translate(n,3.0299999999999994,0),s.flat.push(Jf(z,Rf,X.snow)),s.flat.push(Qf(.075,.075,1.25,n-P*.7,3.4299999999999997,-.8,4804695,X.steel,`y`,8)),s.flat.push(Qf(.13,.09,.09,n-P*.7,4.06,-.8,3422784,X.steel,`y`,8)),c.flat.push(Q(1.16,.65-h,3.2,0,(.65+h)/2,0,Yf(`concrete`,14870254),X.fabric)),c.flat.push(Qf(.48,.56,4.9,0,2.75,0,d,X.steel,`y`,8)),c.flat.push(Q(3.3,1.34,5,0,_,0,Yf(`iron`,u),X.paint));for(let e of[-1,1]){for(let t of y){let n=o(e*v,t)-.1;c.flat.push(Q(.24,7.5-n,.24,e*v,(7.5+n)/2,t,d,X.steel))}c.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}c.flat.push(Q(j,2.7399999999999998-I,M,n,(2.7399999999999998+I)/2,0,Yf(`wood`,F),X.fabric)),c.flat.push(ee(.05,1.12,2.46,L,1.82,0,.9)),c.flat.push(Q(3.5,.26,4,n,3.0199999999999996,0,Rf,X.snow,0,0,R)),l.flat.push(Q(1,6-h,1,0,(6+h)/2,0,d,X.steel)),l.flat.push(Q(3.3,1.3,5,0,_,0,Yf(`iron`,u),X.paint));for(let e of[-1,1]){let t=m(e*v,.45,.15,4)-.1;l.flat.push(Q(.3,7.5-t,8,e*v,(7.5+t)/2,.45,4870750,X.steel))}return l.flat.push(Q(j,2.87-I,M,n,(2.87+I)/2,0,Yf(`wood`,F),X.fabric)),l.flat.push(Q(3.3,.3,3.8,n,3.0799999999999996,0,Rf,X.snow)),[s,c,l]}function Cp(){let e=14231086,t=2040617,n=8818326,r=op(),i=op(),a=op(),o=r.flat;o.push(Zf(2.56,.86,3.5,.12,0,1.2,-.15,e,X.paint)),o.push(Zf(2.3,.5,1.3,.1,0,1.82,1.02,e,X.paint));for(let e=0;e<6;e++)o.push(Q(1.7,.025,.06,0,2.08,.62+e*.16,2830392,X.dark));o.push(Q(2.58,.07,3.54,0,.92,-.15,15856629,X.paint)),o.push(Zf(2.08,1.14,1.82,.14,0,2.2,-.62,e,X.paint));let s=[X.glass[0],X.glass[1],.1];o.push(Q(1.86,.66,.05,0,2.34,-1.53,1780797,s,-.14));for(let e of[-1,1])o.push(Q(.05,.62,1.46,e*1.03,2.34,-.62,1780797,s));o.push(Q(1.8,.56,.05,0,2.34,.3,1780797,s)),o.push(Q(.05,.66,.05,0,2.34,-1.54,t,X.dark)),o.push(Zf(2.14,.08,1.9,.03,0,2.8,-.62,t,X.dark)),o.push(Zf(1.86,.14,1.66,.06,0,2.9,-.62,Rf,X.snow)),o.push(Q(1.5,.08,.12,0,2.98,-1.32,t,X.dark));for(let e of[-.56,-.19,.19,.56])o.push(Q(.26,.11,.05,e,2.98,-1.39,16774358,[.15,0,.5]));o.push(Qf(.09,.11,.16,.7,3.06,.05,16755021,[.15,0,.7],`y`,10));for(let e of[-1,1]){let n=e*1.54;o.push(Zf(.92,.84,4.3,.34,n,.43,-.05,t,X.rubber));for(let e=-2.1;e<=2.05;e+=.26)o.push(Q(.96,.05,.07,n,.015,e,3422784,X.dark));for(let e=-1.9;e<=1.91;e+=.27)o.push(Q(.96,.045,.07,n,.86,e,3422784,X.dark));for(let t of[-1.62,-.82,-.02,.78,1.58])o.push(Qf(.3,.3,.05,n+e*.47,.42,t,4804695,X.steel,`x`,14));o.push(Q(.18,.08,3.6,e*1.32,.98,-.1,15856629,X.paint))}o.push(Q(4.36,.78,.09,0,.62,-2.72,15330543,X.steel,.16)),o.push(Q(4.4,.08,.3,0,.26,-2.78,8818326,X.galv)),o.push(Q(4.36,.06,.16,0,1.03,-2.62,15764480,X.paint)),o.push(Zf(4.1,.12,.24,.05,0,1.1,-2.6,Rf,X.snow));for(let e of[-1,1])o.push($f(Z(e*.9,.78,-1.75),Z(e*1.15,.72,-2.62),.075,n,X.steel,8)),o.push($f(Z(e*.55,1.42,-1.7),Z(e*.8,1,-2.6),.05,13554906,X.galv,8));o.push(Qf(.34,.34,3.5,0,.42,2.72,3422784,X.dark,`x`,14)),o.push(Q(3.6,.3,.75,0,.72,2.7,e,X.paint)),o.push(Q(3.72,.06,.85,0,.9,2.7,15856629,X.paint)),o.push(Q(3.56,.03,.7,0,.14,3.2,8818326,X.galv,-.12)),o.push($f(Z(0,.9,1.62),Z(0,.85,2.4),.09,n,X.steel,8));let c=i.flat;c.push(Q(2.56,.86,3.5,0,1.2,-.15,e,X.paint)),c.push(Q(2.3,.5,1.3,0,1.82,1.02,e,X.paint)),c.push(Q(2.08,1.14,1.82,0,2.2,-.62,e,X.paint)),c.push(Q(2.12,.62,1.86,0,2.34,-.62,1780797,s)),c.push(Q(1.9,.18,1.7,0,2.86,-.62,Rf,X.snow)),c.push(Q(4.36,.78,.1,0,.62,-2.72,15330543,X.steel,.16)),c.push(Q(3.6,.62,.9,0,.56,2.72,3422784,X.dark));for(let e of[-1,1])c.push(Q(.92,.84,4.3,e*1.54,.43,-.05,t,X.rubber));return a.flat.push(Q(3.9,1.3,4.3,0,.75,-.05,e,X.paint)),a.flat.push(Q(2.08,1,1.8,0,2.2,-.6,8006190,X.paint)),a.flat.push(Q(4.3,.8,.12,0,.62,-2.7,15330543,X.steel)),[r,i,a]}function wp(e,t,n,r,i,a,o,s,c,l,u=4008991,d=15196628){let f=new K().compose(Z(a,o,s),new W().setFromAxisAngle(Z(0,1,0),c),Z(1,1,1)),p=[X.glass[0],X.glass[1],l],m=(e,t)=>{t.applyMatrix4(f),e.push(t)};m(e.flat,Q(r+.16,i+.16,.05,0,0,.01,u,X.paint)),m(e.flat,Q(r,i,.05,0,0,.035,2240575,p)),m(e.flat,Q(r+.1,.07,.07,0,i/2+.01,.06,d,X.paint)),m(e.flat,Q(r+.1,.07,.07,0,-i/2-.01,.06,d,X.paint)),m(e.flat,Q(.07,i,.07,-r/2-.01,0,.06,d,X.paint)),m(e.flat,Q(.07,i,.07,r/2+.01,0,.06,d,X.paint)),m(e.flat,Q(.045,i,.05,0,0,.065,d,X.paint)),m(e.flat,Q(r,.04,.05,0,i*.14,.065,d,X.paint)),m(e.flat,Q(r+.3,.05,.2,0,-i/2-.07,.1,14209733,X.paint)),m(e.flat,Zf(r+.24,.07,.17,.03,0,-i/2-.015,.11,Rf,X.snow)),m(t.flat,Q(r+.16,i+.16,.05,0,0,.01,d,X.paint)),m(t.flat,Q(r,i,.05,0,0,.04,2240575,p)),n&&m(n.flat,Q(r,i,.05,0,0,.03,2240575,p))}function Tp({w:e,d:t,wallH:n,fullH:r,rise:i,levels:a,style:o,tint:s,roofTint:c,rng:l,signUv:u,localGround:d,look:f=null,dormers:p=!1,awning:m=!1,rack:h=!1}){let g=op(),_=op(),v=op(),y=o===`iron`?`iron`:`wood`,b=Yf(y,s),x=Math.max(.55,r-n+.42),S=r-x,C=x+S/2,w=f?.trim??4863268,T=f?.plinth??13620187,E=f?.outer??4008991,D=f?.frame??15196628;g.concrete.push(tp(`concrete`,e+.18,x,t+.18,0,x/2,0,T,0,0,0,l()*2,l())),g[y].push(tp(y,e,S,t,0,C,0,s,0,0,0,l()*3,l()*3)),_.flat.push(Q(e+.1,x,t+.1,0,x/2,0,Yf(`concrete`,T),X.fabric)),_.flat.push(Q(e,S,t,0,C,0,b,X.fabric)),v.flat.push(Q(e,r,t,0,r/2,0,b,X.fabric));for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.flat.push(Q(.2,S,.2,n*e/2,C,r*t/2,w,X.fabric));g.flat.push(Q(e+.1,.14,t+.1,0,r-.07,0,w,X.fabric)),g.flat.push(Q(e+.06,.07,t+.06,0,x+.02,0,w,X.fabric));for(let i=1;i<a;i++)g.flat.push(Q(e+.08,.09,t+.08,0,r-n+i*2.9,0,w,X.fabric));let O=Math.max(1,Math.floor(e/3.2)),k=Math.floor(O/2),A=d(0,t/2)>=d(0,-t/2)?1:-1,j=-e/2+(k+.5)/O*e,M=e>=t,N=M?t:e,P=M?e:t,F=N/2+.55,I=P/2+.45,ee=Math.atan2(i,F),L=Math.hypot(F,i),R=op(),z=op(),te=op(),ne=f?.snow??.9,re=f?.roofFar?Yf(`iron`,c):Rf,ie=f?.roofFar?X.paint:X.snow;for(let e of[-1,1]){let t=e*ee,n=e*F/2,a=r+i/2,o=Math.cos(ee),s=e*Math.sin(ee);R.iron.push(tp(`iron`,I*2,.09,L,0,a+o*.05,n+s*.05,c,t,0,0,l()*2));let u=ip(I*2-.2,L*ne,.3+l()*.14,l);u.rotateX(t);let d=(.98-ne)/2*L;u.translate(0,a+o*.1+Math.sin(ee)*d,n+s*.1-e*Math.cos(ee)*d),R.flat.push(Jf(u,Rf,X.snow)),R.flat.push(Q(I*2+.06,.2,.07,0,r-.06,e*F,w,X.fabric)),R.flat.push(Qf(.065,.065,I*2,0,r-.05,e*(F+.08),8818326,X.galv,`x`,6));for(let e of[-1,1])R.flat.push(Q(.09,.22,L+.05,e*I,a+o*.01,n+s*.01,w,X.fabric,t));R.flat.push(Q(I*2,.04,.6,0,r-.01,e*(F-.3),7034688,X.fabric));let f=Math.floor(I*1.1);for(let t=0;t<f;t++){if(l()>.55)continue;let t=.16+l()*.34,n=new zt(.028+l()*.02,t,4);n.rotateX(Math.PI);let i=(l()-.5)*I*1.9;M&&e===A&&Math.abs(i-j)<2.3||(n.translate(i,r-.12-t/2,e*(F+.09)),R.flat.push(Jf(n,14675707,[.18,.05,0])))}}R.flat.push(Zf(I*2-.15,.2,.52,.08,0,r+i+.1,0,Rf,X.snow)),z.flat.push(rp(F,I,i+.16,r+.04,re,ie)),z.flat.push(Q(I*2+.05,.16,F*2+.05,0,r-.05,0,Yf(`iron`,c),X.paint)),te.flat.push(rp(F,I,i+.1,r,re,ie));let B=1/Ff.wood,ae=P/2,oe=N/2;for(let e of[-1,1]){let t=e*ae,n=[t,r,-oe],a=[t,r,oe],o=[t,r+i,0],c=e>0?np(n,o,a,B):np(n,a,o,B);R.wood.push(Jf(c,s)),z.flat.push(Jf(e>0?np(n,o,a):np(n,a,o),b,X.fabric))}let se=(l()<.5?-1:1)*P*(.16+l()*.16),ce=(l()<.5?-1:1)*Math.min(.8,N*.12),le=r+i*(1-Math.abs(ce)/F)-.3,ue=1.25+l()*.4;if(o===`iron`?(R.flat.push(Qf(.11,.11,ue,se,le+ue/2,ce,4804695,X.steel,`y`,8)),R.flat.push(Qf(.2,.13,.12,se,le+ue+.04,ce,3422784,X.steel,`y`,8))):(R.concrete.push(tp(`concrete`,.62,ue,.62,se,le+ue/2,ce,11048070)),R.flat.push(Q(.74,.07,.74,se,le+ue+.02,ce,7300186,X.fabric)),R.flat.push(Qf(.11,.11,.22,se,le+ue+.15,ce,3817287,X.steel,`y`,8)),R.flat.push(Zf(.56,.08,.56,.03,se,le+ue+.09,ce,Rf,X.snow))),z.flat.push(Q(.6,ue,.6,se,le+ue/2,ce,Yf(`concrete`,11048070),X.fabric)),p){let e=Yf(`iron`,c),t=Math.max(2,Math.floor(P/3.4));for(let n of[-1,1]){let a=op();for(let n=0;n<t;n++)ou(Ep,a.flat,-P/2+(n+.5)/t*P,r+i*.12,r,F,i,.82,i*.56,e);n<0&&sp(a,new K().makeRotationY(Math.PI)),R.flat.push(...a.flat)}}if(!M){let e=new K().makeRotationY(Math.PI/2);sp(R,e),sp(z,e),sp(te,e)}for(let e of Object.keys(R))g[e].push(...R[e]);for(let e of Object.keys(z))_[e].push(...z[e]);for(let e of Object.keys(te))v[e].push(...te[e]);let de=e=>r-n+1.55+e*2.9,fe=()=>l()<.72?.55+l()*.45:.015;for(let n=0;n<O;n++){let r=-e/2+(n+.5)/O*e;for(let e of[-1,1])for(let i=0;i<a;i++)(e!==A||i!==0||n!==k)&&wp(g,_,v,1.12,1.26,r,de(i),e*(t/2+.005),e>0?0:Math.PI,fe(),E,D)}let pe=Math.floor(t/4);for(let n=0;n<pe;n++){let r=-t/2+(n+.5)/pe*t;for(let t of[-1,1])for(let n=0;n<a;n++)wp(g,_,null,.95,1.1,t*(e/2+.005),de(n),r,t*Math.PI/2,fe(),E,D)}if(m){let i=e>=t,a=i?e:t,o=(i?t:e)/2,s=r-n+2.9+.12;for(let e of[-1,1]){let t=tp(`iron`,a+.5,.07,1.25,0,s,e*(o+.5),c,e*.42),n=Q(a+.55,.09,.06,0,s-.27,e*(o+1.08),15790057,X.paint),r=Q(a+.5,.08,1.25,0,s,e*(o+.5),Yf(`iron`,c),X.paint,e*.42);if(!i){let e=new K().makeRotationY(Math.PI/2);t.applyMatrix4(e),n.applyMatrix4(e),r.applyMatrix4(e)}g.iron.push(t),g.flat.push(n),_.flat.push(r)}}let me=(e,t,n)=>{x-d(e,t)>1.45&&wp(g,_,null,.86,.46,e,x-.56,t,n,l()<.4?.5:.015)};for(let n=0;n<O;n++){let r=-e/2+(n+.5)/O*e;me(r,t/2+.095,0),me(r,-t/2-.095,Math.PI)}for(let n=0;n<pe;n++){let r=-t/2+(n+.5)/pe*t;me(e/2+.095,r,Math.PI/2),me(-e/2-.095,r,-Math.PI/2)}let he=op(),ge=op(),V=j*A,_e=x,ve=t/2;he.flat.push(Q(1.32,2.2,.06,V,_e+1.1,ve+.02,15196628,X.paint)),he.flat.push(Q(1.12,2.08,.07,V,_e+1.05,ve+.04,5911328,X.paint)),he.flat.push(Q(.7,.62,.02,V,_e+1.56,ve+.08,2240575,[X.glass[0],X.glass[1],.85])),he.flat.push(ep(.05,V+.42,_e+1.02,ve+.1,13554906,X.galv,1,1,1,6,4));let ye=f?.porch?2.1:0,be=Math.min(_e-.08,d(j,A*(t/2+1+ye))),xe=_e-be,Se=Math.max(1,Math.min(16,Math.round(xe/.19))),Ce=xe/Se;for(let e=0;e<Se;e++){let t=_e-e*Ce,n=t-be+.35;he.concrete.push(tp(`concrete`,1.9,n,.34,V,t-n/2,ve+ye+.2+e*.3,14870254))}let we=ve+ye+.2+Se*.3;if(Se>3)for(let e of[-1,1]){let t=V+e*.92;he.flat.push($f(Z(t,_e+.95,ve+ye+.15),Z(t,be+.95,we),.024,3422784,X.steel,6)),he.flat.push(Q(.04,.96,.04,t,be+.48,we,3422784,X.steel))}let Te=_e+2.5;if(f?.porch)gu(Ep,he,ge,{doorX:V,doorZ:ve,doorBase:_e,depth:ye,ground:(e,t)=>d(A*e,A*t),roofHex:c,rng:l});else{he.iron.push(tp(`iron`,2.5,.07,1.7,V,Te,ve+.78,c,.2));let e=ip(2.36,1.56,.24,l);e.rotateX(.2),e.translate(V,Te+.05,ve+.78),he.flat.push(Jf(e,Rf,X.snow));let n=Math.min(_e,d(j,A*(t/2+1.45)))-.1;for(let e of[-1,1])he.flat.push(Q(.13,Te-n,.13,V+e*1.08,(Te+n)/2,ve+1.45,6047280,X.fabric))}if(he.flat.push(Q(.16,.26,.12,V+.86,_e+2.12,ve+.08,2830392,X.dark)),he.flat.push(Q(.1,.17,.03,V+.86,_e+2.12,ve+.15,16769709,[.15,0,1])),ge.flat.push(Q(1.2,2.1,.08,V,_e+1.05,ve+.03,5911328,X.paint)),f?.porch||ge.flat.push(Q(2.5,.2,1.6,V,Te,ve+.75,Rf,X.snow,.2)),ge.flat.push(Q(1.9,xe+.2,Se*.3,V,_e-(xe+.2)/2,ve+ye+.05+Se*.3/2,Yf(`concrete`,14870254),X.fabric)),u){let t=f?.porch?Math.min(2.3,e*.4):Math.min(3.4,e*.5),n=f?.porch?_e+2.86:Math.min(Te+.62,r-.42),i=ve+ye+(f?.porch?.12:.05);he.flat.push(Q(t+.16,.86,.09,V,n,i,4008991,X.fabric)),he.atlas.push(ap(t,.72,u,V,n,i+.055)),ge.atlas.push(ap(t,.72,u,V,n,i+.05))}if(h){let e=V+(V>0?-3.3:3.3),n=Math.max(0,d(A*e,A*(t/2+1.1)));au(Ep,he.flat,e,n,ve+1.1,0,l)}if(A<0){let e=new K().makeRotationY(Math.PI);sp(he,e),sp(ge,e)}for(let e of Object.keys(he))g[e].push(...he[e]);for(let e of Object.keys(ge))_[e].push(...ge[e]);return[g,_,v]}var Ep={box:Q,softBox:Zf,cyl:Qf,bar:$f,ball:ep,tbox:tp,surf:Jf,triGeo:np,roofPrism:rp,snowSlab:ip,atlasQuad:ap,newParts:op,transformParts:sp,flatOf:Yf,addWindow:wp,addSkiRack:au,PBR:X,SNOW:Rf,V:Z,TILE:Ff},Dp=e=>`#${e.toString(16).padStart(6,`0`)}`;function Op(e,t,n,r,i=`bold`){let a=r;do e.font=`${i} ${a}px system-ui, -apple-system, 'Segoe UI', sans-serif`,a-=2;while(e.measureText(t).width>n&&a>12)}function kp(e,t,n,r,i,a,o){let s=Dp(Af[t.difficulty]??Af.easy);e.fillStyle=`#f8f9fa`,e.fillRect(r,i,a,o),e.fillStyle=s,e.fillRect(r,i,132,o),e.fillRect(r,i+o-10,a,10),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(r+66,i+80,50,0,Math.PI*2),e.fill(),e.fillStyle=s,e.font=`bold 62px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+66,i+83),e.fillStyle=`#ffffff`,e.font=`bold 19px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(jf[t.difficulty]??`ТРАССА`,r+66,i+158),e.fillStyle=`#14181f`,Op(e,t.name,a-156,46),e.fillText(t.name,r+258,i+70),e.fillStyle=`#495057`,e.font=`26px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(`${Math.round(t.length)} м · −${Math.round(t.drop)} м`,r+258,i+134)}function Ap(e,t,n,r,i,a,o){e.fillStyle=Dp(Af[t.difficulty]??Af.easy),e.fillRect(r,i,a,o),e.fillStyle=`#ffffff`,e.font=`bold 124px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+96,i+o/2+6),Op(e,t.name.toUpperCase(),a-200,40),e.fillText(t.name.toUpperCase(),r+268,i+o/2+2)}function jp(e,t,n){let r=[...Yl,[`ПОСАДКА`,`#1c64d8`],[`ВЫСАДКА`,`#d9262e`]],i=e.slice(0,48),a=i.length*2+t.length+r.length+n.length,o=Math.ceil(a/4),s=document.createElement(`canvas`);s.width=1536,s.height=o*192;let c=s.getContext(`2d`),l=new Map,u=0,d=e=>{let t=u++,n=t%4*384,r=Math.floor(t/4)*192;return l.set(e,[t%4/4+.5/s.width,1-(Math.floor(t/4)+1)/o+.5/s.height,1/4-1/s.width,1/o-1/s.height]),[n,r]};c.textAlign=`center`,c.textBaseline=`middle`,i.forEach((e,t)=>{let[n,r]=d(e);kp(c,e,t+1,n,r,384,192);let[i,a]=d(`marker:${e.name}`);Ap(c,e,t+1,i,a,384,192)});for(let e of t){let[t,n]=d(`lift:${e.id}`);c.fillStyle=`#12263f`,c.fillRect(t,n,384,192),c.fillStyle=`#f2c014`,c.fillRect(t,n,384,9),c.fillRect(t,n+192-9,384,9),c.fillStyle=`#ffffff`,Op(c,e.name.toUpperCase(),354,44),c.fillText(e.name.toUpperCase(),t+192,n+74),c.fillStyle=`#ffd98a`,c.font=`bold 32px system-ui, -apple-system, 'Segoe UI', sans-serif`,c.fillText(`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м`,t+192,n+138)}for(let[e,t,n]of r){let[r,i]=d(e);c.fillStyle=t,c.fillRect(r,i,384,192),n||(c.strokeStyle=`rgba(255,255,255,0.85)`,c.lineWidth=6,c.strokeRect(r+10,i+10,364,172)),c.fillStyle=`#ffffff`,Op(c,e,328,74),c.fillText(e,r+192,i+96+3)}for(let e of n){let[t,n]=d(`house:${e}`);c.fillStyle=`#1f3a5f`,c.fillRect(t,n,384,192),c.strokeStyle=`#e9ecef`,c.lineWidth=8,c.strokeRect(t+12,n+12,360,168),c.fillStyle=`#ffffff`,Op(c,e,324,82),c.fillText(e,t+192,n+96+3)}let f=new qt(s);return f.colorSpace=Ke,f.anisotropy=8,{tex:f,uvs:l}}function Mp(){let e=document.createElement(`canvas`);e.width=2048,e.height=384;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,384);n.addColorStop(0,`#d32f2f`),n.addColorStop(1,`#a51d1d`),t.fillStyle=n,t.fillRect(0,0,2048,384),t.fillStyle=`rgba(255,255,255,0.1)`,t.beginPath(),t.moveTo(0,384);for(let[e,n]of[[0,300],[180,190],[310,262],[520,110],[700,240],[860,170],[1040,268],[1230,120],[1420,250],[1600,150],[1790,262],[1920,200],[2048,280]])t.lineTo(e,n);t.lineTo(2048,384),t.closePath(),t.fill(),t.fillStyle=`#f2c014`,t.fillRect(0,0,2048,18),t.fillRect(0,366,2048,18),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`rgba(70,8,8,0.55)`,t.font=`900 208px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillText(I.name.toUpperCase(),1030,158),t.fillStyle=`#ffffff`,t.fillText(I.name.toUpperCase(),1024,150),t.font=`600 48px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillStyle=`#ffe9b0`,t.fillText(I.bannerLine,1024,316);let r=new qt(e);return r.colorSpace=Ke,r.anisotropy=8,r}var Np=class{constructor(e,t){let n=.5,r=[],i=new q,a=(e,t,n,r)=>{let i=new q().lerpVectors(e,t,n);return i.y-=r*4*n*(1-n),i};for(let t=0;t<e.length-1;t++){let n=e[t],i=e[t+1],o=Math.hypot(i.x-n.x,i.z-n.z),s=Math.min(1.8,o*.011),c=Math.max(3,Math.ceil(o/4));for(let e=0;e<c;e++)r.push(a(n,i,e/c,s))}r.push(e[e.length-1].clone()),this.centerline=r;let o=(e,t)=>e.map((n,r)=>{let a=e[Math.max(0,r-2)],o=e[Math.min(e.length-1,r+2)];return i.set(o.x-a.x,0,o.z-a.z).normalize(),new q(n.x-i.z*t*gf*.5,n.y,n.z+i.x*t*gf*.5)}),s=o(r,1),c=o(r,-1).reverse();this.upLine=s,this.downLine=c;let l=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new q(e.x+Math.cos(n)*gf*.5,e.y,e.z+Math.sin(n)*gf*.5))}return r},u=l(r[r.length-1],s[s.length-1],c[0]),d=l(r[0],c[c.length-1],s[0]),f=[...s,...u,...c,...d,s[0].clone()],p=0,m=[0];for(let e=1;e<f.length;e++)p+=f[e].distanceTo(f[e-1]),m.push(p);let h=0;for(let e=1;e<s.length;e++)h+=s[e].distanceTo(s[e-1]);this.length=p,this.upLength=h,this.ds=n,this.count=Math.floor(p/n),this.samples=new Float32Array(this.count*3);let g=0;for(let e=0;e<this.count;e++){let t=e*n;for(;g<m.length-2&&m[g+1]<t;)g++;let r=(t-m[g])/Math.max(1e-6,m[g+1]-m[g]);this.samples[e*3]=f[g].x+(f[g+1].x-f[g].x)*r,this.samples[e*3+1]=f[g].y+(f[g+1].y-f[g].y)*r,this.samples[e*3+2]=f[g].z+(f[g+1].z-f[g].z)*r}}at(e,t){let n=(e%this.length+this.length)%this.length/this.ds,r=Math.floor(n)%this.count,i=(r+1)%this.count,a=n-Math.floor(n),o=this.samples;return t.set(o[r*3]+(o[i*3]-o[r*3])*a,o[r*3+1]+(o[i*3+1]-o[r*3+1])*a,o[r*3+2]+(o[i*3+2]-o[r*3+2])*a),t}};function Pp(e,{markWorldOpaque:t,colliders:n,shadows:r}){let i=e.meta.resort,a=new It;a.name=`karakol_resort`;let o=qf(2344),s=qf(90417),c=new Bt,l=cp(t),u=new lp(240),d=(t,n)=>e.sampleHeight(t,n),f=(t,n,i,a,s,c,l=o)=>{let u=e.sampleTerrain(t,n);r.push({x:t,y:u.y,z:n,nx:u.nx,ny:u.ny,nz:u.nz,radius:i,height:a,opacity:s,kind:c,seed:l()})},p=[],m=[],h=[],g=i.lifts.map((t,r)=>{let a=t.points,s=t.authored?qf(Cu(t.id)):o,c=a.map((e,t)=>t===0||t===a.length-1?Of:7.6+s()*2.8),l=e=>d(a[e].x,a[e].z)+c[e];for(let e=0;e<6;e++)for(let e=0;e<a.length-1;e++){let t=a[e],n=a[e+1],r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.min(1.8,r*.011),o=0,s=l(e),u=l(e+1);for(let e=1;e<14;e++){let r=e/14,a=s+(u-s)*r-i*4*r*(1-r),c=d(t.x+(n.x-t.x)*r,t.z+(n.z-t.z)*r);o=Math.max(o,c+kf-a)}o>0&&(e>0&&(c[e]=Math.min(24,c[e]+o*.7)),e+1<a.length-1&&(c[e+1]=Math.min(24,c[e+1]+o*.7)))}I.plainStructures&&Xd(a,c,d,I.plainStructures.boardingClearM);let u=a.map((e,t)=>new q(e.x,l(t),e.z)),g=new Np(u);for(let e=1;e<a.length-1;e++){let t=a[e-1],r=a[e+1],i=Math.atan2(r.x-t.x,r.z-t.z),o=d(a[e].x,a[e].z),c=Math.atan2(u[e+1].y-u[e-1].y,Math.hypot(r.x-t.x,r.z-t.z));p.push({x:a[e].x,z:a[e].z,gy:o,h:u[e].y-o,yaw:i,pitch:c,near:!1,mesh:null}),n.push({x:a[e].x,y:o,z:a[e].z,r:.62,h:u[e].y-o,kind:`lift tower`}),f(a[e].x,a[e].z,1.2,u[e].y-o,.62,3,s)}let _=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new q(e.x+Math.cos(n)*gf*.5,e.y,e.z+Math.sin(n)*gf*.5))}return r},v=g.centerline;m.push([...g.upLine,..._(v[v.length-1],g.upLine[g.upLine.length-1],g.downLine[0]),...g.downLine,..._(v[0],g.downLine[g.downLine.length-1],g.upLine[0]),g.upLine[0]]);let y=(e,t)=>new rt(t.x-e.x,t.z-e.z).normalize(),b=y(a[0],a[1]),x=y(a[a.length-2],a[a.length-1]),S=(e,r,i)=>{let a=d(e.x,e.z),o=Math.atan2(r.x,r.y),l=new Bt;l.position.set(e.x,i?u[0].y:u[u.length-1].y,e.z),h.push({p:e,gy:a,yaw:o,isBase:i,liftId:t.id,wheel:l,ropeY:c[i?0:c.length-1]+.1}),n.push({x:e.x,y:a,z:e.z,r:3.2,h:7,kind:`lift station`});let p=e.x+Math.cos(o)*5.6,m=e.z-Math.sin(o)*5.6;if(n.push({x:p,y:a,z:m,r:2.2,h:3.2,kind:`lift station`}),I.plainStructures){let t=i?o:o+Math.PI;for(let[r,i]of qd()){let a=e.x+r*Math.cos(t)+i*Math.sin(t),o=e.z-r*Math.sin(t)+i*Math.cos(t);n.push({x:a,y:d(a,o),z:o,r:.45,h:6,kind:`lift station`})}}return f(e.x,e.z,5.8,6.5,.62,1,s),l},C=S(a[0],b,!0),w=S(a[a.length-1],x,!1),T=a[a.length-1],E=null,D=1/0;for(let e of i.pistes)if(e.groomed)for(let t=0;t<e.points.length-3;t++){let n=e.points[t],r=Math.hypot(n[0]-T.x,n[1]-T.z);if(r<52||r>190)continue;let i=e.points[Math.min(e.points.length-1,t+2)],a=Math.hypot(i[0]-n[0],i[1]-n[1]),o=(n[2]-i[2])/Math.max(1,a);if(o<.09||o>.42)continue;let s=r+t*2;s<D&&(D=s,E={x:n[0],z:n[1],yaw:Math.atan2(i[0]-n[0],-(i[1]-n[1])),piste:e.name})}if(!E){let t=T.x-x.x*16,n=T.z-x.y*16,r=e.sampleTerrain(t,n);E={x:t,z:n,yaw:Math.atan2(-r.gx,r.gz),piste:``}}return{idx:r,id:t.id,name:t.name,seats:t.seats||2,length:t.length,baseElev:t.baseElev,topElev:t.topElev,base:{x:a[0].x,y:d(a[0].x,a[0].z),z:a[0].z,dirX:b.x,dirZ:b.y},top:{x:T.x,y:d(T.x,T.z),z:T.z},exit:E,loop:g,phase:s()*Tf,ownRand:t.authored?s:null,speed:Ef,chairCount:Math.floor(g.length/Tf),baseWheel:C,topWheel:w,playerChair:-1}}),_=()=>{},v=new up(e=>_(e));v.name=`resort_instances`,a.add(v);let y=e=>p.map(t=>(e(t),c.updateMatrix(),{x:t.x,y:t.gy+t.h/2,z:t.z,r:t.h/2+3.2,m:c.matrix.elements.slice(),tower:t})),b=new fp(v,y(e=>{c.position.set(e.x,e.gy-.5,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,e.h+.96,1)}),[{geo:bp(),mat:l.flat,max:2600}],`resort_tower_shaft`,8),x=new fp(v,y(e=>{c.position.set(e.x,e.gy+e.h,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,1,1)}),[{geo:xp(),mat:l.flat,max:2600}],`resort_tower_head`,8);p.forEach((e,t)=>{e.seed=5300+t});let S=e=>(e.mesh||(e.mesh=new Et(yp(e.h,e.pitch,qf(e.seed),B(e.x,e.z,1.1),!!I.plainStructures),l.flat),e.mesh.position.set(e.x,e.gy,e.z),e.mesh.rotation.y=e.yaw,e.mesh.updateMatrix(),e.mesh.matrixAutoUpdate=!1,v.add(e.mesh),e.mesh.updateWorldMatrix(!0,!1)),e.mesh),C=new q(0,1,0),w=new q,T=[];for(let e of m)for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];w.subVectors(r,n);let i=w.length();i<1e-4||(c.position.copy(n).addScaledVector(w,.5),c.quaternion.setFromUnitVectors(C,w.normalize()),c.scale.set(1,i+.02,1),c.updateMatrix(),T.push({x:c.position.x,y:c.position.y,z:c.position.z,r:i/2+.4,m:c.matrix.elements.slice()}))}c.quaternion.identity(),c.scale.set(1,1,1);let E=e=>Jf(new Mt(.03,.03,1,e,1,!0),2369582,X.dark),D=new fp(v,T,[{geo:E(6),mat:l.rope,max:Vf,capacity:Math.min(T.length,420)},{geo:E(3),mat:l.rope,max:3200}],`resort_rope`,18),O=new Map,k=[],A=[],j=[...new Set(g.map(e=>e.seats))];for(let e of j){let t=g.filter(t=>t.seats===e).reduce((e,t)=>e+t.chairCount,0),[n,r,i]=pp(e,I.plainStructures?.chair);O.set(e,[new dp(v,n,l.flat,Math.min(t,16),`resort_chair${e}_lod0`),new dp(v,r,l.flat,Math.min(t,90),`resort_chair${e}_lod1`),new dp(v,i,l.flat,t,`resort_chair${e}_lod2`)])}for(let e of g)for(let t=0;t<e.chairCount;t++){let n={lift:e,i:t,riders:[]};k.push(n);let r=e.seats*.29,i=e.ownRand||o;for(let a=0;a<e.seats;a++){if(i()>.34)continue;let o=e.seats===1?0:-r+r*2*(a+.5)/e.seats,s={lift:e,chair:t,sx:o,color:Mf[Math.floor(i()*Mf.length)]};A.push(s),n.riders.push(s)}}let M=qf(3301);for(let e of k){let{lift:t}=e,n=t.seats*.29;for(let r=0;r<t.seats;r++){let i=t.seats===1?0:-n+n*2*(r+.5)/t.seats,a=t.ownRand||M;if(e.riders.some(e=>Math.abs(e.sx-i)<.01)||a()>yf)continue;let o={lift:t,chair:e.i,sx:i,extra:!0,color:Mf[Math.floor(a()*Mf.length)]};A.push(o),e.riders.push(o)}}for(let e of g)e.chairSlots=k.filter(t=>t.lift===e);for(let e of A){let t=e.lift.ownRand||s,n=t();e.variant=n<.42?0:n<.68?1:n<.88?2:3,e.jacket=new G(e.color),e.pants=new G(Nf[Math.floor(t()*Nf.length)])}let N=Math.max(1,A.length),P=mp.map(e=>new dp(v,hp(e),l.tinted,Math.min(N,12),`resort_rider_${e}_lod0`,!0)),F=[!1,!0].map(e=>new dp(v,gp(e),l.tinted,Math.min(N,120),`resort_rider_${e?`board`:`ski`}_lod1`,!0)),ee=new dp(v,_p(),l.tinted,N,`resort_rider_lod2`,!0),[L,R]=vp(I.plainStructures?.wheelRim),z=new dp(v,L,l.flat,g.length*2,`resort_wheel_lod0`),te=new dp(v,R,l.flat,g.length*2,`resort_wheel_lod1`),ne=new q,re=new q,ie=(e,t,n,r)=>{let i=t*(e.loop.length/e.chairCount)+e.phase;e.loop.at(i,ne),e.loop.at(i+1.2,re);let a=Math.atan2(-(re.x-ne.x),-(re.z-ne.z)),o=Math.sin(n*.9+t*1.7)*.022;return r.position.copy(ne),r.rotation.set(o,a,Math.sin(n*.63+t)*.016,`YXZ`),i};function B(e,t,n=.2){return h.some(r=>{let i=r.isBase?r.yaw:r.yaw+Math.PI,a=e-r.p.x,o=t-r.p.z,s=a*Math.cos(i)-o*Math.sin(i),c=a*Math.sin(i)+o*Math.cos(i),l=(r.isBase?-1:1)*gf*.5;return c>=-n&&c<=14+n&&Math.abs(s-l)<=1.5+n})}let ae=[],oe=new Set;i.pistes.forEach(e=>{e.name&&!oe.has(e.name)&&e.points.length>4&&(oe.add(e.name),ae.push(e)),e.points.length>=3&&o()});let se=e=>(e||``).replace(/^[\d\s|]+/,``).trim(),ce=jp(ae,g,[...new Set(i.buildings.map(e=>se(e.name)).filter(Boolean))]);l.atlas.map=ce.tex;let le=[],ue=[];for(let t of ae){let n=ce.uvs.get(t);if(!n)continue;let r=t.points[1],i=t.points[3],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1,o=(i[0]-r[0])/a,s=(i[1]-r[1])/a,c=r[0],l=r[1];for(let n=3;n<36&&(c=r[0]-s*n,l=r[1]+o*n,!((!t.groomed||e.samplePisteSdf(c,l)>1.2)&&!B(c,l,1)));n+=1.5);let u=d(c,l),f=Math.atan2(-o,-s),p=Math.sin(f),m=Math.cos(f);le.push(ap(1.7,.85,n,c+p*.035,u+2.05,l+m*.035,f)),le.push(ap(1.7,.85,n,c-p*.035,u+2.05,l-m*.035,f+Math.PI));let h=[Q(1.78,.93,.06,0,2.05,0,3422784,X.dark),Zf(1.72,.07,.11,.03,0,2.54,0,Rf,X.snow),Qf(.04,.05,2.5,-.62,.95,-.05,8818326,X.galv,`y`,8),Qf(.04,.05,2.5,.62,.95,-.05,8818326,X.galv,`y`,8),Qf(.16,.18,.1,-.62,-.02,-.05,3422784,X.dark,`y`,8),Qf(.16,.18,.1,.62,-.02,-.05,3422784,X.dark,`y`,8)],g=new K().compose(Z(c,u,l),new W().setFromAxisAngle(C,f),Z(1,1,1));for(let e of h)e.applyMatrix4(g),ue.push(e)}le.length&&(a.add(new Et(rn(le),l.atlas)),a.add(new Et(rn(ue),l.flat)));for(let e of h){let t=(e.isBase?1:-1)*5.6,n=e.isBase?-1:1,r=e.isBase?e.yaw:e.yaw+Math.PI,a=Math.cos(r),o=Math.sin(r),c=(t,n)=>d(e.p.x+t*a+n*o,e.p.z-t*o+n*a)-(e.gy-.1),l=I.plainStructures,f=i.lifts.find(t=>t.id===e.liftId),p=l?Zd(Ep,{side:n,cabX:t,ropeY:e.ropeY,color:f.color,roof:l.boothRoofs[f.name]??`#8d9195`,shed:l.shedLifts.includes(f.name),nameUv:ce.uvs.get(`lift:${e.liftId}`),boardUv:ce.uvs.get(e.isBase?`ПОСАДКА`:`ВЫСАДКА`),ground:c}):Sp(e.isBase,n,t,ce.uvs,e.liftId,s,c),m=new K().compose(Z(e.p.x,e.gy-.1,e.p.z),new W().setFromAxisAngle(C,e.isBase?e.yaw:e.yaw+Math.PI),Z(1,1,1));p.forEach(e=>sp(e,m)),u.add(e.p.x,e.gy,e.p.z,p)}let de=[10251071,9067059,11566154,8081196,13218447,14275269],fe=[13736546,12419664,14725754,11696712,15785152,16183782],pe=[9213856,5210015,10112320,6586474],me=[9386546,3499598,4281194,7370108];for(let e of i.buildings){let t=Math.max(4,e.w),r=Math.max(4,e.d),i=Math.min(I.plainStructures?.maxLevels??3,Math.max(1,e.levels||1)),a=2.9*i,c=Math.cos(e.angle),l=Math.sin(e.angle),p=1/0;for(let[n,i]of[[-t/2,-r/2],[t/2,-r/2],[t/2,r/2],[-t/2,r/2]])p=Math.min(p,d(e.x+n*c-i*l,e.z+n*l+i*c));let m=p-.25,h=d(e.x,e.z),g=a+Math.max(0,h-m),_=new K().compose(new q(e.x,m,e.z),new W().setFromAxisAngle(C,-e.angle),new q(1,1,1)),v=Math.floor(o()*de.length),y=Math.min(4.2,(t>=r?r:t)*.42),b=Math.max(t,r)>Math.min(t,r)*2.6||s()<.14,x=se(e.name),S=b?pe[Math.floor(s()*pe.length)]:fe[v],w=me[Math.floor(s()*me.length)],T=qf(Math.floor(s()*1e9)),E=(t,n)=>d(e.x+t*c-n*l,e.z+t*l+n*c)-m,D=Zl(e),O=D?Jl[D.kind]??null:null,k=D?.levels??i,A=2.9*k,j=A+(g-a),M=D?.sign??null,N=M?ce.uvs.get(M):x?ce.uvs.get(`house:${x}`):null,P={w:t,d:r,fullH:j,wallH:A,rng:T},F;if(I.plainStructures)F=Qd(Ep,{w:t,d:r,wallH:A,fullH:j,rng:T,signUv:N,localGround:E});else if(D?.kind===`aframe`){let t=D.faceTo??[e.x+c,e.z+l],n=t[0]-e.x,r=t[1]-e.z;F=du(Ep,{...P,roof:D.roof,main:!!D.main,honey:!!D.honey,signUv:N,subUv:D.sub?ce.uvs.get(D.sub):null,faceLocal:[n*c+r*l,-n*l+r*c],localGround:E})}else F=D?.kind===`capsule`?fu(Ep,P):D?.kind===`yurt`?pu(Ep,P):D?.kind===`dome`?mu(Ep,P):Tp({w:t,d:r,wallH:A,fullH:j,rise:y,levels:k,style:D?D.kind===`shed`?`iron`:`wood`:b?`iron`:`wood`,tint:O?.tint??(D?.kind===`shed`?9213856:S),roofTint:D?.roof??w,rng:T,signUv:N,localGround:E,look:O,dormers:!!D?.dormers,awning:!!D?.awning,rack:!!D?.rack});if(F.forEach(e=>sp(e,_)),u.add(e.x,m,e.z,F),n.push({x:e.x,y:h,z:e.z,r:Math.min(t,r)*.5+.4,h:a+y,kind:`building`}),Math.max(t,r)>Math.min(t,r)*1.6){let i=(Math.max(t,r)-Math.min(t,r))*.5,o=t>=r?c:-l,s=t>=r?l:c;for(let c of[-1,1])n.push({x:e.x+o*i*c,y:h,z:e.z+s*i*c,r:Math.min(t,r)*.5+.4,h:a+y,kind:`building`})}f(e.x,e.z,Math.max(t,r)*.6,a+y,.62,1)}let he=qf(61803),ge=(t,n,i,a)=>{let o=t.angle??t.yaw,s=Math.cos(o),c=Math.sin(o),l=1/0;for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=e*t.w/2,i=n*t.d/2;l=Math.min(l,d(t.x+r*s-i*c,t.z+r*c+i*s))}let f=l-.25,p=a((e,n)=>d(t.x+e*s-n*c,t.z+e*c+n*s)-f,s,c),m=new K().compose(Z(t.x,f,t.z),new W().setFromAxisAngle(C,-o),Z(1,1,1));p.forEach(e=>sp(e,m)),u.add(t.x,f,t.z,p);let h=e.sampleTerrain(t.x,t.z);r.push({x:t.x,y:h.y,z:t.z,nx:h.nx,ny:h.ny,nz:h.nz,radius:n,height:i,opacity:.62,kind:1,seed:he()})};if(I.localLandmarks){let{kapriz:t,kaprizTerrace:n,midCafeTerrace:r,rental:a,topDeck:o}=Ql,s=[(t.faceTo[0]-t.x)*Math.cos(t.angle)+(t.faceTo[1]-t.z)*Math.sin(t.angle),-(t.faceTo[0]-t.x)*Math.sin(t.angle)+(t.faceTo[1]-t.z)*Math.cos(t.angle)];ge(t,t.w*.6,17,e=>Fl(Ep,{w:t.w,d:t.d,ground:e,rng:qf(7741),signUv:ce.uvs.get(`КАПРИЗ`),faceLocal:s})),ge(n,7,3,e=>hu(Ep,{w:n.w,d:n.d,ground:e,rng:qf(7742),open:`n`,tables:4,umbrellas:2})),ge(r,5,3,e=>hu(Ep,{w:r.w,d:r.d,ground:e,rng:qf(7743),open:`n`,tables:3,awning:!0})),ge(o,8,3,e=>hu(Ep,{w:o.w,d:o.d,ground:e,rng:qf(7744),open:`n`,tables:2,umbrellas:1,letters:`KARAKOL SKI`})),ge(a,4,4,e=>Tp({w:a.w,d:a.d,wallH:2.9,fullH:2.9+Math.max(0,e(0,0)),rise:1.25,levels:1,style:`wood`,tint:Jl.log.tint,roofTint:3881530,rng:qf(7745),signUv:ce.uvs.get(`ПРОКАТ`),localGround:e,look:{...Jl.log,porch:!1},rack:!0}));let c=(e,t,n,r)=>{let i=op(),a=op();r(i,a);let o=d(e,t),s=new K().compose(Z(e,o,t),new W().setFromAxisAngle(C,n),Z(1,1,1));sp(i,s),sp(a,s),u.add(e,o,t,[i,a,op()])},l=(t,n)=>e.samplePisteSdf(t,n)>1.5&&Fp(i,t,n)>8;for(let[e,t]of tu){if(!l(e,t))continue;let[n,r]=Math.hypot(e-eu[0],t-eu[1])<24?eu:[$l.x,$l.z];c(e,t,Math.atan2(n-e,r-t),e=>nu(Ep,e.flat))}let{x:f,z:p,approach:m}=$l;if(l(f,p)){let e=ce.uvs.get(`ПАНОРАМА`);c(f,p,Math.atan2(m[0]-f,m[1]-p),(t,n)=>{t.flat.push(Q(.1,2.3,.1,0,1.15,0,6178352,X.fabric)),t.flat.push(Q(1.74,.9,.05,0,2,0,2830392,X.dark));for(let n of[0,Math.PI]){let r=ap(1.6,.8,e,0,2,.035);r.rotateY(n),t.atlas.push(r)}n.flat.push(Q(1.7,.86,.06,0,2,0,2046559,X.fabric))})}}for(let e of bu()){let t={x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},n=mf*e.levels;ge(t,Math.max(e.w,e.d)*.6,n+hf,t=>{let r=n+Math.max(0,t(0,0)),i=qf(Cu(e.id));return I.plainStructures?Qd(Ep,{w:e.w,d:e.d,wallH:n,fullH:r,rng:i,signUv:null,localGround:t}):Tp({w:e.w,d:e.d,wallH:n,fullH:r,rise:hf,levels:e.levels,style:`wood`,tint:Jl.log.tint,roofTint:3881530,rng:i,signUv:null,localGround:t,look:{...Jl.log,porch:!1}})})}for(let e of I.plainStructures?.carpets??[]){let[t,n]=[(e.from[0]+e.to[0])/2,(e.from[1]+e.to[1])/2];u.add(t,d(t,n),n,pf(Ep,e,d))}let V=g.reduce((e,t)=>t.baseElev<e.baseElev?t:e,g[0]),_e=g.find(e=>e.name.includes(`Школьный`))||V,ve=(t,n)=>e.samplePisteSdf(t,n)>Sf&&Fp(i,t,n)>Cf&&i.buildings.every(e=>Math.hypot(t-e.x,n-e.z)>Math.max(e.w,e.d)*.7+wf),ye=(e,t)=>I.localLandmarks?[e,t]:yd([e,t],ve),be=ye(_e.base.x+_e.base.dirX*34-_e.base.dirZ*16,_e.base.z+_e.base.dirZ*34+_e.base.dirX*16);if(be){let[e,t]=be,r=d(e,t),i=Math.atan2(_e.base.dirX,_e.base.dirZ),o=Math.cos(i),s=-Math.sin(i),c=op(),f=op(),p=op(),m=3883596,h=new K().compose(Z(e,r,t),new W().setFromAxisAngle(C,i),Z(1,1,1));for(let i of[-1,1]){let a=e+o*i*6.2,l=t+s*i*6.2,u=d(a,l),h=u-r;c.flat.push(Qf(.15,.19,6.5,i*6.2,h+2.95,0,m,X.steel,`y`,12)),c.concrete.push(tp(`concrete`,.9,.5,.9,i*6.2,h+.1,0,14870254)),c.flat.push(Qf(.2,.2,.06,i*6.2,h+3.1,0,2237996,X.dark,`y`,12)),c.flat.push(Qf(.2,.2,.06,i*6.2,h+5.9,0,2237996,X.dark,`y`,12)),c.flat.push(ep(.2,i*6.2,h+6.24,0,Rf,X.snow,1,.65,1,10,6)),f.flat.push(Qf(.17,.19,6.5,i*6.2,h+2.95,0,m,X.steel,`y`,6)),p.flat.push(Q(.34,6.5,.34,i*6.2,h+2.95,0,m,X.steel)),n.push({x:a,y:u,z:l,r:.34,h:6,kind:`gate post`})}for(let e of[3.82,6.18])c.flat.push(Q(12.24,.1,.1,0,e,0,m,X.steel)),f.flat.push(Q(12.24,.1,.1,0,e,0,m,X.steel));c.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),f.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),p.flat.push(Q(12.1,2.3,.1,0,5,0,11543845,X.paint)),c.flat.push(Zf(11.6,.1,.16,.04,0,6.27,0,Rf,X.snow));for(let e of[c,f,p])sp(e,h);u.add(e,r,t,[c,f,p]),l.banner.map=Mp();let g=[0,Math.PI].map(e=>{let t=ap(12,2.25,[0,0,1,1],0,5,.035);return t.rotateY(e),t.applyMatrix4(h),t});a.add(new Et(rn(g),l.banner))}if([[_e.base.x-_e.base.dirZ*22-_e.base.dirX*10,_e.base.z+_e.base.dirX*22-_e.base.dirZ*10,.5],[V.base.x+V.base.dirZ*20-V.base.dirX*8,V.base.z-V.base.dirX*20-V.base.dirZ*8,2.3]].forEach(([e,t,r])=>{let i=ye(e,t);if(!i)return;let[a,o]=i,s=d(a,o),c=new K().compose(Z(a,s-.04,o),new W().setFromAxisAngle(C,r),Z(1,1,1)),l=Cp();l.forEach(e=>sp(e,c)),u.add(a,s,o,l),n.push({x:a,y:s,z:o,r:2.3,h:3,kind:`groomer`}),f(a,o,2.6,3,.62,1)}),Iu(n,d,i.buildings),I.localLandmarks){let{kapriz:e,kaprizTerrace:t,midCafeTerrace:r,rental:i,topDeck:a}=Ql,o=e.faceTo[0]-e.x,s=e.faceTo[1]-e.z,c=[o*Math.cos(e.angle)+s*Math.sin(e.angle),-o*Math.sin(e.angle)+s*Math.cos(e.angle)];Fu(n,d,e,`hotel`,_f),Fu(n,d,Il(e,c),`hotel`,6),Fu(n,d,i,`building part`,4.2);for(let e of[t,r,a])Fu(n,d,{x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},`terrace`,vf)}let xe=[...i.buildings.map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2})),...Object.values(Ql).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2}))],Se=new lp(240),Ce=cd({kit:Ep,resort:I.runFurniture?i:{...i,pistes:[]},lifts:g,chunks:u,decorChunks:Se,colliders:n,groundAt:d,blockers:xe,rng:qf(52711),inCorridor:(e,t)=>B(e,t,1),distanceToLift:(e,t)=>Fp(i,e,t),markerUv:e=>ce.uvs.get(`marker:${e.name}`)??null}),we=[];{let t={kit:Ep,chunks:Se,groundAt:d,rng:qf(52712),spots:we};_d(t,h,(e,t)=>B(e,t,1)),I.localLandmarks&&vd(t,[Ql.kaprizTerrace,Ql.midCafeTerrace,Ql.topDeck]);let a=yd(I.localLandmarks?xf:[V.base.x-V.base.dirZ*30,V.base.z+V.base.dirX*30],(t,n)=>e.samplePisteSdf(t,n)<2.5||Fp(i,t,n)<14||g.some(e=>Math.hypot(e.base.x-t,e.base.z-n)<56)||xe.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+4)?!1:e.sampleTerrain(t,n).ny>.97);if(a){let[t,i]=a,o=e.sampleTerrain(t,i),s=new K().compose(Z(t,o.y-.04,i),new W().setFromAxisAngle(C,1.1),Z(1,1,1)),c=Cp();c.forEach(e=>sp(e,s)),u.add(t,o.y,i,c),n.push({x:t,y:o.y,z:i,r:2.3,h:3,kind:`parked groomer`}),r.push({x:t,y:o.y,z:i,nx:o.nx,ny:o.ny,nz:o.nz,radius:2.6,height:3,opacity:.62,kind:1,seed:.37}),we.push({x:t,z:i,r:3.4})}}u.build(a,l);let Te=new It;Te.name=`resort_decor`,a.add(Te),Se.build(Te,l);let Ee=new lt,De=new K,Oe=new q,ke=new q(1/0,0,0),H=new q,Ae=new q,je=new q,Me=new q,Ne=Ee.planes,Pe=(e,t,n,r)=>{for(let i=0;i<6;i++){let a=Ne[i];if(a.normal.x*e+a.normal.y*t+a.normal.z*n+a.constant<-r)return!1}return!0},Fe=(e,t,n,r)=>Pe(e,t,n,r+5+.045*Math.hypot(e-Oe.x,t-Oe.y,n-Oe.z)),Ie=e=>e.tower.near,Le=new Bt,Re=new Float32Array(16),ze=new Bt,Be=0,Ve=0,He=!0,Ue=0,We=e=>{if(e===Ue)return;Ue=e;let t=e>=2;Te.visible=!t,He=!t,u.setDetailScale(t?bf:1)},Ge=!1,Ke=()=>{let e=0;Ge=!1;for(let t of p)t.near=Math.hypot(t.x-Oe.x,t.gy+t.h*.5-Oe.y,t.z-Oe.z)<Hf,t.near&&!t.mesh&&e++>0&&(t.near=!1,Ge=!0),t.near?S(t).visible=Fe(t.x,t.gy+t.h*.5,t.z,t.h*.5+4):t.mesh&&(t.mesh.visible=!1);b.update(Oe,Fe,Ie),x.update(Oe,Fe,Ie),D.update(Oe,Fe)},qe=()=>{for(let e of O.values())for(let t of e)t.begin();for(let e of P)e.begin();for(let e of F)e.begin();ee.begin();for(let e of k){let t=e.lift,n=t.playerChair===e.i,r=ie(t,e.i,Be,Le),{x:i,y:a,z:o}=Le.position,s=(i-Oe.x)**2+(a-1.7-Oe.y)**2+(o-Oe.z)**2;if(!n&&(s>Wf*Wf||!Pe(i,a-1.7,o,3.4)))continue;Le.updateMatrix();let c=Le.matrix.elements,[l,u,d]=O.get(t.seats);if(((n||s<2116)&&!l.full?l:s<Uf*Uf&&!u.full?u:d).push(c),n||!e.riders.length||s>Gf*Gf)continue;let f=(r%t.loop.length+t.loop.length)%t.loop.length;if(f<(t.rideTo??t.loop.upLength-3)&&f>(t.rideFrom??2))for(let t of e.riders){if(t.extra&&!He)continue;Re.set(c),Re[12]+=c[0]*t.sx,Re[13]+=c[1]*t.sx,Re[14]+=c[2]*t.sx;let e=ee;s<1600&&!P[t.variant].full?e=P[t.variant]:s<52900&&!F[+(t.variant===2)].full&&(e=F[+(t.variant===2)]),e.push(Re,t.jacket,t.pants)}}for(let e of O.values())for(let t of e)t.end();for(let e of P)e.end();for(let e of F)e.end();ee.end(),z.begin(),te.begin();for(let e of h){let t=e.wheel;Pe(t.position.x,t.position.y,t.position.z,3)&&(ze.position.copy(t.position),ze.rotation.set(0,t.rotation.y,0),ze.updateMatrix(),(t.position.distanceTo(Oe)<Kf?z:te).push(ze.matrix.elements))}z.end(),te.end()};_=e=>{De.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Ee.setFromProjectionMatrix(De),Oe.setFromMatrixPosition(e.matrixWorld);let t=e.matrixWorld.elements;H.set(-t[8],-t[9],-t[10]).normalize(),je.set(t[4],t[5],t[6]).normalize(),(Ge||Oe.distanceToSquared(ke)>1.5||H.dot(Ae)<.99985||je.dot(Me)<.99985||e.fov!==Ve)&&(ke.copy(Oe),Ae.copy(H),Me.copy(je),Ve=e.fov,Ke()),qe()};let U=null,Je=(e,t=0)=>{let n=U===null?0:Math.min(.1,Math.max(0,e-U));U=e,Be=e;for(let e of g){e.phase=(e.phase+e.speed*n)%e.loop.length;let t=e.speed*n/(gf*.5);e.baseWheel.rotation.y-=t,e.topWheel.rotation.y-=t}l.glow.value=.05+t*3.4,l.day.value=1-Math.min(1,t)*.92};return Je(0),{furniture:Ce,furnitureSpots:we,setDetailTier:We,group:a,lifts:g,update:Je,nearestLiftBase:(e,t)=>{let n=null,r=1/0;for(let i of g){let a=Math.hypot(i.base.x-e,i.base.z-t);a<r&&(r=a,n=i)}return{lift:n,dist:r}},startRide:e=>{let t=0,n=1/0,r=e.loop.length/e.chairCount;for(let i=0;i<e.chairCount;i++){let a=((i*r+e.phase)%e.loop.length+e.loop.length)%e.loop.length,o=a<e.loop.upLength*.5?a:1/0;o<n&&(n=o,t=i)}return e.playerChair=t,e.speed=Math.max(Ef,e.loop.upLength/Df),{lift:e,chair:t}},ridePose:(e,t,n)=>{let r=(ie(e.lift,e.chair,t,n)%e.lift.loop.length+e.lift.loop.length)%e.lift.loop.length;return n.updateMatrix(),e.seatX=e.lift.seats===1?0:-e.lift.seats*.29+e.lift.seats*.58/(e.lift.seats*2),r/e.lift.loop.upLength},endRide:e=>{e.lift.playerChair=-1,e.lift.speed=Ef},distanceToLiftLine:(e,t)=>{let n=1/0;for(let r of i.lifts)for(let i=0;i<r.points.length-1;i++){let a=r.points[i],o=r.points[i+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((e-a.x)*s+(t-a.z)*c)/Math.max(1e-6,s*s+c*c)));n=Math.min(n,Math.hypot(e-(a.x+s*l),t-(a.z+c*l)))}return n},stats:{lifts:g.length,towers:p.length,chairs:k.length,riders:A.length,signs:ae.length,buildings:i.buildings.length}}}function Fp(e,t,n){let r=1/0;for(let i of e.lifts)for(let e=0;e<i.points.length-1;e++){let a=i.points[e],o=i.points[e+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((t-a.x)*s+(n-a.z)*c)/Math.max(1e-6,s*s+c*c)));r=Math.min(r,Math.hypot(t-(a.x+s*l),n-(a.z+c*l)))}return r}var Ip=64,Lp=8,Rp=1.5,zp=2.5,Bp=1.2,Vp=4,Hp=70,Up=9,Wp=.5,Gp=5,Kp=8,qp=40,Jp=(e,t)=>(e+32768)*65536+(t+32768);function Yp(e){let t=Wr(e.pistes);for(let n of t)n.underLift=n.half<=2&&Fp(e,n.ax,n.az)<Up&&Fp(e,n.bx,n.bz)<Up;let n=new Map;return t.forEach((e,t)=>{let r=e.half*Br+Lp,i=Math.floor((Math.min(e.ax,e.bx)-r)/Ip),a=Math.floor((Math.max(e.ax,e.bx)+r)/Ip),o=Math.floor((Math.min(e.az,e.bz)-r)/Ip),s=Math.floor((Math.max(e.az,e.bz)+r)/Ip);for(let e=o;e<=s;e++)for(let r=i;r<=a;r++){let i=Jp(r,e);n.has(i)||n.set(i,[]),n.get(i).push(t)}}),{segments:t,cells:n}}function Xp(){let e=[];if(!Ql.kapriz)return e;for(let t of Object.values(Ql)){let n=t.angle??t.yaw,r=t===Ql.kapriz?Kp:Gp;e.push({x:t.x,z:t.z,c:Math.cos(n),s:Math.sin(n),hw:t.w/2+r,hd:t.d/2+r})}let t=Ql.kapriz,n=Math.cos(t.angle),r=Math.sin(t.angle),i=(t.faceTo[0]-t.x)*-r+(t.faceTo[1]-t.z)*n>=0?1:-1,a=t.d/2+qp/2;return e.push({x:t.x-r*i*a,z:t.z+n*i*a,c:n,s:r,hw:t.w/2+Kp,hd:qp/2}),e}function Zp(e,t){let n=e.meta.resort;if(!n)return t;let r=Qp(e,t,n);if(!n.pisteAreas?.length)return r;let i=Pr(n.pisteAreas);return(e,t,n)=>!i(e,t,Math.min(n,Rp))&&r(e,t,n)}function Qp(e,t,n){let r=Xp(),i=(e,t,n)=>r.some(r=>{let i=e-r.x,a=t-r.z;return Math.abs(i*r.c+a*r.s)<r.hw+n&&Math.abs(-i*r.s+a*r.c)<r.hd+n});if(!Hr)return(e,n,r)=>!i(e,n,r)&&t(e,n,r);let{segments:a,cells:o}=Yp(n),s=qr(n,e.meta.dropZones),c=n.lifts.flatMap(e=>[e.points[0],e.points[e.points.length-1]]),l=(e,t,r)=>n.buildings.every(n=>Math.hypot(e-n.x,t-n.z)>=Math.max(n.w,n.d)*.7+r),u=(e,t,r)=>{let i=c.some(n=>Math.hypot(e-n.x,t-n.z)<Hp);return Fp(n,e,t)>=r+(i?Vp:Bp)},d=(e,t,n)=>{let r=o.get(Jp(Math.floor(e/Ip),Math.floor(t/Ip)));if(!r)return!0;for(let i of r){let r=a[i],o=Gr(r,e,t),s=e-(r.ax+(r.bx-r.ax)*o),c=t-(r.az+(r.bz-r.az)*o),l=r.underLift?Wp:r.half<=2?zp:Rp,u=Kr(r,o)+Math.min(n,l);if(s*s+c*c<u*u)return!1}return!0};return(t,n,r)=>{if(i(t,n,r)||!l(t,n,r)||!u(t,n,r))return!1;if(e.samplePisteSdf(t,n)>=r)return!0;for(let e of s)if(Math.hypot(t-e.x,n-e.z)<e.r)return!1;return d(t,n,r)}}var $p=3,em=null;function tm(e){em=e}var nm=new K,rm=new lt,im=new Float64Array(24);function am(e){nm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),rm.setFromProjectionMatrix(nm);for(let e=0;e<6;e++){let t=rm.planes[e];im[e*4]=t.normal.x,im[e*4+1]=t.normal.y,im[e*4+2]=t.normal.z,im[e*4+3]=t.constant}}function om(e,t,n,r){let i=im;for(let a=0;a<24;a+=4)if(i[a]*e+i[a+1]*t+i[a+2]*n+i[a+3]<-r)return!1;return!0}var sm=class{constructor(e,t){this.itemSize=e,this.slots=[];for(let n=0;n<$p;n++){let n=Math.max(1,t)*e,r=em&&em(n)||new Float32Array(n),i=new dt(r,e);i.setUsage(pt),this.slots.push(i)}this.index=0,this.shownCount=0}get current(){return this.slots[this.index]}get write(){return this.slots[(this.index+1)%$p].array}commit(e){let t=this.slots[(this.index+1)%$p],n=this.slots[this.index].array,r=e*this.itemSize,i=e===this.shownCount;if(i){let e=t.array;for(let t=0;t<r;t++)if(e[t]!==n[t]){i=!1;break}}return!i&&(this.index=(this.index+1)%$p,this.shownCount=e,e>0&&(t.clearUpdateRanges(),t.addUpdateRange(0,r),t.needsUpdate=!0),!0)}},cm=class{constructor(e,t,n,r){this.capacity=Math.max(1,n),this.mesh=new it(e,t,this.capacity),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,this.matrixRing=new sm(16,this.capacity),this.instRing=new sm(3,this.capacity),this.mesh.instanceMatrix=this.matrixRing.current,e.setAttribute(`aInst`,this.instRing.current),this.geometry=e,this.triangles=(e.index?e.index.count:e.attributes.position.count)/3,this.n=0,this.matrices=null,this.inst=null,r.add(this.mesh)}begin(){this.n=0,this.matrices=this.matrixRing.write,this.inst=this.instRing.write}push(e,t,n,r,i){if(this.n>=this.capacity)return;let a=this.n*16,o=t*16,s=this.matrices;for(let t=0;t<16;t++)s[a+t]=e[o+t];let c=this.n*3,l=this.inst;l[c]=n,l[c+1]=r,l[c+2]=i,this.n++}end(){let{mesh:e,n:t}=this;return this.matrixRing.commit(t)&&(e.instanceMatrix=this.matrixRing.current),this.instRing.commit(t)&&(this.geometry.attributes.aInst=this.instRing.current),e.count=t,e.visible=t>0,t*this.triangles}},lm=`
const float HAZE_REF_ALT_M = 2500.0;
const float HAZE_SCALE_HEIGHT_M = 1600.0;
const float HAZE_MAX = 0.94;

float hazeAirAt(float y) { return exp((HAZE_REF_ALT_M - y) / HAZE_SCALE_HEIGHT_M); }

// Mean air density along a straight ray between two heights, integrated in closed form.
float hazeRayMean(float camY, float pointY) {
  float rise = pointY - camY;
  float a = hazeAirAt(camY), b = hazeAirAt(pointY);
  return abs(rise) > 1.0 ? (a - b) * HAZE_SCALE_HEIGHT_M / rise : 0.5 * (a + b);
}

float aerialHaze(float dist, float camY, float pointY, float density, float maxHaze) {
  return clamp(1.0 - exp(-dist * density * hazeRayMean(camY, pointY)), 0.0, maxHaze);
}
`,um=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,dm=new wt(2,2),fm=new Nt(-1,1,1,-1,0,1),pm=class{constructor({uniforms:e,fragmentShader:t}){this.uniforms=e,this.material=new st({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:um,fragmentShader:t});let n=new Et(dm,this.material);n.frustumCulled=!1,this.scene=new Ft,this.scene.add(n)}draw(e,t){e.setRenderTarget(t),e.render(this.scene,fm)}};function mm(e,t,n){let r=e.getContext(),i=Math.min(t,e.capabilities.maxSamples||0);if(i<=0)return 0;let a=r.createFramebuffer(),o=r.createRenderbuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.bindRenderbuffer(r.RENDERBUFFER,o);try{r.renderbufferStorageMultisample(r.RENDERBUFFER,i,n?r.RGBA16F:r.RGBA8,4,4),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,o),(r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE||r.getError()!==r.NO_ERROR)&&(i=0)}catch{i=0}return r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindRenderbuffer(r.RENDERBUFFER,null),r.deleteRenderbuffer(o),r.deleteFramebuffer(a),i}var hm={value:new rt},gm=8,_m=.1,vm=6,ym=Math.cos(Ht.degToRad(25)),bm=400,xm=5.588238,Sm=(e,t)=>{let n=1,r=0;for(let i=e;i>0;i=Math.floor(i/t))n/=t,r+=i%t*n;return r},Cm=Array.from({length:gm},(e,t)=>[Sm(t+1,2)-.5,Sm(t+1,3)-.5]),wm=`
  precision highp float;
  uniform sampler2D uCurrent;
  uniform sampler2D uHistory;
  uniform sampler2D uDepth;
  uniform mat4 uClipToPrev;
  uniform vec2 uTexel;
  uniform float uWeight;
  varying vec2 vUv;
  const float MOTION_WEIGHT = 0.025;
  const float MAX_WEIGHT = 0.3;
  // Below this the mask is mostly rider (0) rather than world (0.55).
  const float SKIER_MASK = 0.3;

  // Colours are compared and blended with their brightness compressed, so one bright sparkle cannot pull the
  // neighbourhood box open and a sunlit snow edge does not ring.
  vec3 squash(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
  vec3 unsquash(vec3 c) { return c / max(1.0 - max(c.r, max(c.g, c.b)), 1e-3); }
  vec3 toYCoCg(vec3 c) { return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); }
  vec3 fromYCoCg(vec3 c) { return vec3(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }


  // Five bilinear taps of a Catmull-Rom filter: the history stays as sharp as it was drawn.
  vec3 history(vec2 uv) {
    vec2 size = 1.0 / uTexel;
    vec2 p = uv * size;
    vec2 c = floor(p - 0.5) + 0.5;
    vec2 f = p - c;
    vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
    vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
    vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
    vec2 w3 = f * f * (-0.5 + 0.5 * f);
    vec2 w12 = w1 + w2;
    vec2 t0 = (c - 1.0) * uTexel;
    vec2 t3 = (c + 2.0) * uTexel;
    vec2 t12 = (c + w2 / w12) * uTexel;
    vec3 s = texture2D(uHistory, vec2(t12.x, t0.y)).rgb * (w12.x * w0.y)
           + texture2D(uHistory, vec2(t0.x, t12.y)).rgb * (w0.x * w12.y)
           + texture2D(uHistory, t12).rgb * (w12.x * w12.y)
           + texture2D(uHistory, vec2(t3.x, t12.y)).rgb * (w3.x * w12.y)
           + texture2D(uHistory, vec2(t12.x, t3.y)).rgb * (w12.x * w3.y);
    float w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
    return max(s / w, vec3(0.0));
  }

  void main() {
    // This frame's pixel as drawn, sub-pixel offset and all: over eight frames the offsets add up to the supersample.
    vec2 uv = vUv;
    vec4 cur = texture2D(uCurrent, uv);
    vec3 c = toYCoCg(squash(cur.rgb));

    // Mean and spread of the 3x3 neighbourhood: the history may only take colours that could be here now.
    vec3 m1 = c, m2 = c * c;
    float nearSkier = cur.a;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        if (x == 0 && y == 0) continue;
        vec4 t = texture2D(uCurrent, uv + vec2(float(x), float(y)) * uTexel);
        vec3 s = toYCoCg(squash(t.rgb));
        m1 += s;
        m2 += s * s;
        nearSkier = min(nearSkier, t.a);
      }
    }
    m1 /= 9.0;
    vec3 sigma = sqrt(max(m2 / 9.0 - m1 * m1, 0.0));

    float depth = texture2D(uDepth, uv).r;
    vec4 prev = uClipToPrev * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec2 prevUv = prev.xy / prev.w * 0.5 + 0.5;
    bool inside = all(greaterThan(prevUv, uTexel)) && all(lessThan(prevUv, 1.0 - uTexel));

    // Each frame the history is resampled once more; where the picture slides, fewer frames are kept, so detail is
    // not worn away by repeated resampling. A still or slow pixel keeps the full average that settles the dither.
    float motionPx = length((vUv - prevUv) / uTexel);
    float weight = clamp(uWeight + MOTION_WEIGHT * motionPx, uWeight, MAX_WEIGHT);
    // Next to the rider the colour box takes in the jacket, so it cannot hold a stale jacket back: keep less history.
    if (nearSkier < SKIER_MASK) weight = max(weight, 0.5);
    // The rider moves with the camera, not with the world, so rider pixels and the ground just uncovered start over.
    vec4 hist = texture2D(uHistory, prevUv);
    if (!inside || cur.a < SKIER_MASK || hist.a < SKIER_MASK) weight = 1.0;
    vec3 h = toYCoCg(squash(history(prevUv)));
    // Clip toward the mean rather than clamp per channel: the colour keeps its hue at the box's edge.
    vec3 d = h - m1;
    vec3 ext = abs(d) / max(sigma, vec3(1e-4));
    h = m1 + d / max(1.0, max(ext.x, max(ext.y, ext.z)));
    vec3 outColor = mix(h, c, weight);
    gl_FragColor = vec4(unsquash(fromYCoCg(outColor)), cur.a);
  }
`,Tm=class{constructor(e,t,n){let r={...n,depthBuffer:!1};this.targets=[0,1].map(()=>new xt(e,t,r)),this.read=0,this.frame=0,this.valid=!1,this.lastMs=0,this.width=e,this.height=t,this.prevViewProj=new K,this.viewProj=new K,this.lastPos=new q,this.lastDir=new q(0,0,-1),this.dir=new q,this.savedProj=new K,this.pass=new pm({uniforms:{uCurrent:{value:null},uHistory:{value:null},uDepth:{value:null},uClipToPrev:{value:new K},uTexel:{value:new rt(1/e,1/t)},uWeight:{value:_m}},fragmentShader:wm})}get texture(){return this.targets[this.read].texture}reset(){this.valid=!1}resize(e,t){this.width=e,this.height=t;for(let n of this.targets)n.setSize(e,t);this.pass.uniforms.uTexel.value.set(1/e,1/t),this.valid=!1}jitter(e){let[t,n]=Cm[this.frame%gm];this.savedProj.copy(e.projectionMatrix);let r=e.projectionMatrix.elements;r[8]+=2*t/this.width,r[9]+=2*n/this.height,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let i=this.frame%64;hm.value.set(xm*i,xm*i)}restore(e){e.projectionMatrix.copy(this.savedProj),e.projectionMatrixInverse.copy(this.savedProj).invert()}resolve(e,t,n,r){let i=performance.now();this.viewProj.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),r.getWorldDirection(this.dir);let a=!this.valid||i-this.lastMs>bm||r.position.distanceTo(this.lastPos)>vm||this.dir.dot(this.lastDir)<ym,o=this.pass.uniforms;o.uClipToPrev.value.copy(this.viewProj).invert().premultiply(this.prevViewProj),o.uCurrent.value=t,o.uDepth.value=n,o.uHistory.value=this.targets[this.read].texture,o.uWeight.value=a?1:_m;let s=1-this.read;return this.pass.draw(e,this.targets[s]),this.read=s,this.valid=!0,this.lastMs=i,this.prevViewProj.copy(this.viewProj),this.lastPos.copy(r.position),this.lastDir.copy(this.dir),this.frame++,this.texture}dispose(){for(let e of this.targets)e.dispose();hm.value.set(0,0)}},Em=e=>`
  uniform sampler2D uCoreDem;
  uniform sampler2D uCoreAux1;
  uniform sampler2D uCoreAux2;
  uniform highp sampler2DArray uOuterFacts;
  uniform vec4 uHorizonBlend;
  uniform float uSunElev;
  uniform float uStorm;
  uniform float uTime;
  uniform float uCloudShadowStrength;
  varying float vSunVis;
  varying float vEnvAO;
  const float CORE_HALF = ${e.toFixed(1)};

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float cloudShadowAt(vec2 xz, float t) {
    vec2 p = (xz - vec2(t * 22.0, t * 8.5)) * 0.00052;
    float n = vnoise2(p) * 0.62 + vnoise2(p * 2.15 + vec2(7.3, -4.1)) * 0.38;
    return smoothstep(0.50, 0.78, n);
  }
  void computeSiteLight(vec2 xz) {
    vec2 pUv = clamp((xz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
    vec3 aux1 = texture2D(uCoreAux1, pUv).rgb;
    vec3 aux2 = texture2D(uCoreAux2, pUv).rgb;
    float demAO = texture2D(uCoreDem, pUv).b;
    // Past the core its maps only repeat their edge, so light comes from the outer maps, across the ground's own band.
    float toOuter = smoothstep(${cn.toFixed(1)}, ${ln.toFixed(1)}, max(abs(xz.x), abs(xz.y)));
    if (toOuter > 0.0) {
      vec2 outerUv = (xz + ${Y.toFixed(1)}) / ${(2*Y).toFixed(1)};
      vec4 outer2 = texture(uOuterFacts, vec3(outerUv, 1.0));
      aux1 = mix(aux1, texture(uOuterFacts, vec3(outerUv, 0.0)).rgb, toOuter);
      aux2 = mix(aux2, outer2.rgb, toOuter);
      demAO = mix(demAO, outer2.a, toOuter);
    }
    float hAng = dot(vec4(aux1.g, aux1.b, aux2.r, aux2.g) * 1.5707963, uHorizonBlend);
    float mtn = smoothstep(-0.020, 0.044, uSunElev - hAng);
    mtn = mix(mtn, 0.32, uStorm * 0.85);
    float csh = cloudShadowAt(xz, uTime) * uCloudShadowStrength * (1.0 - uStorm * 0.8);
    vSunVis = mtn * (1.0 - csh);
    vEnvAO = mix(0.42, 1.0, pow(demAO, 1.05));
  }
  vec3 spruceWind(vec2 baseXZ, float h, float tint, float tip, vec3 p) {
    float phase = mod(baseXZ.x * 0.13 + baseXZ.y * 0.17, 62.83) + tint * 6.283;
    float gust = sin(uTime * 1.15 + phase + sin(uTime * 0.42 + mod(baseXZ.x, 128.0) * 0.05))
               + 0.42 * sin(uTime * 2.35 + phase * 1.6);
    float bend = pow(clamp(h, 0.0, 1.0), 1.65);
    float amp = mix(0.11, 0.46, uStorm);
    float lat = sin(uTime * 1.65 + phase * 1.3) * amp * 0.34 * bend;
    float flutter = sin(uTime * 4.6 + p.x * 2.1 + p.z * 2.4 + phase) * tip * mix(0.022, 0.09, uStorm);
    vec2 xz = vec2(0.84, 0.54) * (gust * amp * bend + flutter) + vec2(-0.54, 0.84) * lat;
    return vec3(xz.x, -abs(gust * amp * bend) * 0.08 - flutter * 0.30, xz.y);
  }
`,Dm=`
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uShadowSky;
  uniform vec3 uGroundBounce;
  uniform vec3 uSSSColor;
  uniform vec3 uFogColor;
  uniform vec3 uCamPos;
  uniform float uSunIntensity;
  uniform float uShadowFill;
  uniform float uFogDensity;
  uniform float uStorm;
  uniform float uTime;
  uniform float uTwilight;
  uniform float uValleyCloudAlt;
  uniform float uValleyCloudDensity;
  varying float vSunVis;
  varying float vEnvAO;

  // Moves on every frame while temporal anti-aliasing is on, so the dither averages out; zero otherwise.
  uniform vec2 uDitherShift;
  float ign(vec2 p) {
    p += uDitherShift;
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }
  float fHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float fNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(fHash(i), fHash(i + vec2(1.0, 0.0)), u.x),
               mix(fHash(i + vec2(0.0, 1.0)), fHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  // Schrenk spruce needles stay dark and blue-green; tint only nudges individual trees.
  vec3 needleTint(float tint) {
    return mix(vec3(0.54, 0.62, 0.68), vec3(0.74, 0.70, 0.60), tint);
  }

  vec3 shadeSpruce(vec3 albN, vec3 albS, vec3 N, vec3 crownN, float ao, float snow, vec3 P, float thin) {
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(uCamPos - P);
    float NdotL = dot(N, L);
    float sunGate = vSunVis;
    // The side of the crown facing away from the sun sits in the tree's own shade.
    float crownLit = smoothstep(-0.46, 0.58, dot(crownN, L));
    float selfShadow = mix(0.16, 1.0, crownLit) * mix(0.40, 1.0, smoothstep(0.22, 0.92, ao));
    float skyF = clamp(0.42 + 0.58 * N.y, 0.16, 1.0);
    vec3 ambient = mix(uGroundBounce * 0.64, uShadowSky, skyF) * uShadowFill * vEnvAO;

    float wrap = clamp((NdotL + 0.38) / 1.38, 0.0, 1.0);
    vec3 needleDirect = uSunColor * uSunIntensity * wrap * wrap * sunGate * selfShadow * 0.94;
    vec3 needle = albN * (needleDirect + ambient * mix(0.32, 1.0, ao));

    vec3 H = normalize(L + V);
    #ifndef SPRUCE_LOW
    // Soft light through thin needle sprays when looking toward the sun.
    float toward = pow(clamp(dot(-V, L) * 0.5 + 0.5, 0.0, 1.0), 5.0);
    float through = clamp(0.32 - NdotL * 0.68, 0.0, 1.0);
    needle += (albN * vec3(1.15, 1.55, 1.0) + vec3(0.004, 0.010, 0.006)) * uSunColor * uSunIntensity
            * toward * through * sunGate * mix(0.34, 1.0, crownLit) * (1.0 - uStorm * 0.85) * 0.42 * thin;

    needle += uSunColor * uSunIntensity * pow(max(0.0, dot(N, H)), 26.0) * 0.035 * ao * sunGate * selfShadow;
    #endif

    float snowDiff = mix(max(NdotL, 0.0), clamp((NdotL + 0.10) / 1.10, 0.0, 1.0), 0.18);
    vec3 snowDirect = uSunColor * uSunIntensity * snowDiff * sunGate * mix(0.42, 1.0, crownLit);
    vec3 snowCol = albS * (snowDirect + ambient * mix(0.84, 1.16, ao));
    #ifndef SPRUCE_LOW
    float back = pow(clamp(dot(V, -L + N * 0.40), 0.0, 1.0), 2.8) * (1.0 - uStorm * 0.78);
    float rim = pow(max(0.0, 1.0 - max(0.0, dot(N, V))), 3.2); // a cone tip can face the camera exactly
    snowCol += mix(uSSSColor, uSunColor * vec3(0.82, 0.92, 1.0), 0.45) * (back * 0.09 + rim * 0.04) * (0.12 + 0.88 * sunGate);
    snowCol += uSunColor * uSunIntensity * pow(max(0.0, dot(N, H)), 24.0) * 0.10 * sunGate * crownLit;
    #endif

    return mix(needle, snowCol, snow);
  }

${lm}
  vec3 applyAtmosphere(vec3 col, vec3 P) {
    vec3 L = normalize(uSunDir);
    vec3 toCam = uCamPos - P;
    float dist = length(toCam);
    vec3 V = toCam / max(dist, 1e-3);
    float distFog = aerialHaze(dist, uCamPos.y, P.y, uFogDensity, HAZE_MAX);
    float sunScatter = pow(max(0.0, dot(-V, L)), 4.0) * (1.0 - uStorm * 0.9);
    col = mix(col, mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter), distFog);
    if (P.y < uValleyCloudAlt + 260.0) {
      float hBand = 1.0 - smoothstep(uValleyCloudAlt - 180.0, uValleyCloudAlt + 260.0, P.y);
      float mistNoise = 0.65 + 0.35 * fNoise(P.xz * 0.0008 + vec2(uTime * 0.006, 0.0));
      float valleyFog = clamp(hBand * uValleyCloudDensity * mistNoise * mix(1.0, 0.56, uTwilight) * smoothstep(140.0, 900.0, dist), 0.0, 0.90);
      vec3 mistCol = mix(uShadowSky * 1.15, vec3(0.94, 0.96, 0.99) * (0.55 + 0.45 * uSunColor), 0.62);
      col = mix(col, mistCol, valleyFog);
    }
    return col;
  }
`,Om=`
  float padHeight(vec2 uv, float seed) {
    vec2 p = uv * 2.0 - 1.0;
    float r = dot(p * vec2(1.0, 0.92), p * vec2(1.0, 0.92));
    // A few broad lumps: finer, deeper noise tore caps into ragged scraps with hard corners.
    float n = fNoise(uv * vec2(3.2, 5.0) + seed) * 0.66 + fNoise(uv * vec2(8.0, 11.0) + seed * 1.7) * 0.34;
    return 1.0 - r * 1.1 - (1.0 - n) * 0.8;
  }
`,km=`
  vec3 deadWood(vec3 bark, float type) {
    float grey = dot(bark, vec3(0.33));
    return mix(bark, vec3(grey) * vec3(1.62, 1.56, 1.48), clamp(type * 4.0, 0.0, 1.0));
  }
`,Am=`
  // Keeps thin needles from dissolving in lower mip levels.
  float needleCutoff(vec2 uv) {
    vec2 dx = dFdx(uv * 1024.0);
    vec2 dy = dFdy(uv * 1024.0);
    float mip = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 1e-6));
    return 0.46 / (1.0 + 0.34 * max(mip, 0.0));
  }
`,jm=e=>`
  attribute vec3 aMat;
  attribute vec3 aInst;
  varying vec2 vUv;
  varying vec3 vMat;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vCrownN;
  varying float vFade;
  varying float vTint;
  ${Em(e)}
  void main() {
    vUv = uv;
    vMat = aMat;
    vTint = aInst.x;
    vFade = aInst.y;
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vec3 base = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec3 c0 = instanceMatrix[0].xyz;
    vec3 c1 = instanceMatrix[1].xyz;
    vec3 c2 = instanceMatrix[2].xyz;
    vec3 invSq = vec3(1.0 / max(1e-5, dot(c0, c0)), 1.0 / max(1e-5, dot(c1, c1)), 1.0 / max(1e-5, dot(c2, c2)));
    vWorldNormal = normalize(mat3(c0 * invSq.x, c1 * invSq.y, c2 * invSq.z) * normal);
    vec2 radial = wp.xz - base.xz;
    vCrownN = normalize(vec3(radial.x, 0.34 + 0.7 * aMat.z, radial.y));
    float tip = smoothstep(0.45, 0.98, aMat.y) * smoothstep(0.08, 0.48, aMat.z);
    wp.xyz += spruceWind(base.xz, aMat.z, aInst.x, tip, position);
    vWorldPos = wp.xyz;
    computeSiteLight(base.xz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Mm=`
  #define NEAR_NEEDLE_GONE_M 0.7
  #define NEAR_NEEDLE_FULL_M 2.2
  #define PAD_UNDER_GONE_M 12.0
  #define CARD_TAG_SCALE ${(1/Pi).toFixed(4)}
  uniform sampler2D uNeedleAlbedo;
  uniform sampler2D uNeedleNormal;
  uniform sampler2D uBarkAlbedo;
  uniform sampler2D uBarkNormal;
  uniform sampler2D uSnowCavity;
  uniform float uCardSnow;
  varying vec2 vUv;
  varying vec3 vMat;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vCrownN;
  varying float vFade;
  varying float vTint;
  ${Dm}
  ${Om}
  ${Am}
  ${km}

  vec3 perturb(vec3 N, vec3 P, vec2 uv, vec2 nxy, float k) {
    vec3 dpx = dFdx(P);
    vec3 dpy = dFdy(P);
    vec2 dux = dFdx(uv);
    vec2 duy = dFdy(uv);
    vec3 r1 = cross(dpy, N);
    vec3 r2 = cross(N, dpx);
    vec3 T = r1 * dux.x + r2 * duy.x;
    vec3 B = r1 * dux.y + r2 * duy.y;
    float m = sqrt(max(dot(T, T), dot(B, B)));
    if (m < 1e-9) return N;
    return normalize(N + (T * nxy.x + B * nxy.y) / m * k);
  }

  void main() {
    float type = vMat.x;
    #if defined(SPRUCE_NEAR) && !defined(SPRUCE_LOW)
      vec3 flatN = cross(dFdx(vWorldPos), dFdy(vWorldPos));
    #endif
    // Each needle card and snow cap carries its own value (fraction of its material code).
    float cardR = type > 0.5 ? fract(type) * CARD_TAG_SCALE : 0.0;
    // Cards fade as wholes, each at its own threshold, and only a narrow screen-space band softens each switch:
    // a pixel pattern across every fading bough read as a shimmering screen. Bark keeps the pixel pattern.
    float dn = ign(gl_FragCoord.xy);
    float dc = type > 0.5 ? cardR * 0.85 + dn * 0.15 : dn;
    if (vFade > 0.0 ? dc >= vFade : dc < -vFade) discard;

    // Needles right at the lens dissolve, so a rider standing against a trunk sees out of the crown instead of a
    // screen of boughs. Bark stays: the trunk is what stopped the rider.
    if (type > 0.5 && dc >= smoothstep(NEAR_NEEDLE_GONE_M, NEAR_NEEDLE_FULL_M, distance(vWorldPos, cameraPosition))) discard;
    #if defined(SPRUCE_NEAR) && !defined(SPRUCE_LOW)
      // A needle card or snow cap seen almost edge-on is only a sliver; the shoots and caps around it carry the bough.
      if (type > 0.5 && abs(dot(normalize(flatN), normalize(cameraPosition - vWorldPos))) < 0.07 + 0.10 * cardR) discard;
    #endif
    float ao = clamp(vMat.y, 0.12, 1.0);
    vec3 N = normalize(gl_FrontFacing ? vWorldNormal : -vWorldNormal);
    vec3 crownN = normalize(vCrownN);
    vec3 col;

    if (type < 0.5) {
      vec3 bark = deadWood(texture2D(uBarkAlbedo, vUv).rgb * vec3(0.92, 0.88, 0.84), type);
      #if defined(SPRUCE_NEAR) && !defined(SPRUCE_LOW)
        vec2 bn = texture2D(uBarkNormal, vUv).xy * 2.0 - 1.0;
        N = perturb(N, vWorldPos, vUv, bn, 0.9);
      #endif
      col = shadeSpruce(bark, vec3(0.9), N, crownN, ao * 0.82 + type * 1.1, 0.0, vWorldPos, 0.0);
    } else if (type < 1.5) {
      vec4 tex = texture2D(uNeedleAlbedo, vUv);
      if (tex.a < needleCutoff(vUv)) discard;
      vec3 alb = tex.rgb * needleTint(vTint);
      float lum = dot(tex.rgb, vec3(0.2126, 0.7152, 0.0722));
      float layerAO = 1.0;
      #if defined(SPRUCE_NEAR) && !defined(SPRUCE_LOW)
        vec3 nt = texture2D(uNeedleNormal, vUv).xyz;
        layerAO = mix(0.62, 1.0, nt.z);
        N = perturb(N, vWorldPos, vUv, nt.xy * 2.0 - 1.0, 0.62);
      #endif
      #if defined(SPRUCE_LOW)
        float grain = 0.5;
      #elif defined(SPRUCE_NEAR)
        float grain = fNoise(mod(vWorldPos.xz, 64.0) * 11.0 + vWorldPos.y * 6.5);
      #else
        float grain = fNoise(mod(vWorldPos.xz, 64.0) * 2.6 + vWorldPos.y * 0.7);
      #endif
      float snow = smoothstep(0.54, 0.90, N.y + (grain - 0.5) * 0.52) * uCardSnow * smoothstep(0.34, 0.8, ao + 0.2);
      if (vUv.x < 0.5 && vUv.y < 0.5) snow = 0.0;
      // Snow is light and uneven: some trees carry a little, others almost none.
      snow *= mix(0.2, 1.0, fract(vTint * 7.31));
      #if defined(SPRUCE_NEAR)
        // Up close snow is frost on the brighter needles, never whole sprigs painted white and never an even veil:
        // the veil turned every bough grey on LOW, where there is no noise to break it.
        #ifdef SPRUCE_LOW
          snow *= 3.0 * smoothstep(0.030, 0.052, lum) * step(0.35, cardR);
        #else
          snow = min(0.9, snow * 5.5 * smoothstep(0.50, 0.72, grain) * smoothstep(0.018, 0.042, lum));
        #endif
      #else
        // Clumps keep dark needles showing when the mid mesh is seen from above; on LOW each card is its own clump.
        #ifdef SPRUCE_LOW
          snow *= smoothstep(0.25, 0.75, cardR);
        #else
          snow *= smoothstep(0.36, 0.62, fNoise(mod(vWorldPos.xz, 64.0) * 1.35 + vWorldPos.y * 0.9));
        #endif
      #endif
      col = shadeSpruce(alb, vec3(0.86, 0.90, 0.95), N, crownN, ao * layerAO, snow, vWorldPos, 1.0);
    } else {
      // A cap's underside seen from below showed as a bright white sheet, so near the camera it is gone, each cap at
      // its own distance. Further off it stays as shaded snow: from the ground that is much of a tree's white. LOW has
      // no relief on caps, where an underside is a flat grey plate at any distance.
      // Seen from above, the far side stays and is lit as the outside it is, so the lumpy outline is the edge.
      float under = !gl_FrontFacing && cameraPosition.y < vWorldPos.y ? 1.0 : 0.0;
      #ifdef SPRUCE_LOW
        if (under > 0.5) discard;
      #else
        if (under > 0.5 && distance(vWorldPos, cameraPosition) < PAD_UNDER_GONE_M + 8.0 * cardR) discard;
      #endif
      N = normalize(vWorldNormal);
      float id = floor(vUv.x * 0.5);
      vec2 puv = vec2(vUv.x - id * 2.0, vUv.y);
      float seed = fract(id * 0.61803) * 37.0;
      float h = padHeight(puv, seed);
      if (h < 0.0 || fract(id * 0.61803 + vTint * 3.7) > mix(0.22, 0.95, fract(vTint * 7.31))) discard;
      #ifdef SPRUCE_LOW
        // No relief on LOW; the snow grain alone keeps a cap in shade from reading as a flat grey plate.
        vec3 sN = N;
        float cav = texture2D(uSnowCavity, mod(vWorldPos.xz, 32.0) * 0.34).r;
      #else
        float e = 0.035;
        vec2 grad = vec2(padHeight(puv + vec2(e, 0.0), seed) - h, padHeight(puv + vec2(0.0, e), seed) - h) / e;
        vec3 sN = perturb(N, vWorldPos, puv, -grad, 0.42);
        float cav = texture2D(uSnowCavity, mod(vWorldPos.xz, 32.0) * 0.34).r;
      #endif
      vec3 snowAlb = mix(vec3(0.78, 0.83, 0.90), vec3(0.92, 0.94, 0.98), cav * 0.5 + clamp(h, 0.0, 1.0) * 0.4);
      col = shadeSpruce(snowAlb, snowAlb, sN, crownN, ao * mix(0.72, 1.0, smoothstep(0.0, 0.36, h)), 1.0, vWorldPos, 1.0);
      col *= 1.0 - 0.3 * under;
    }
    gl_FragColor = vec4(applyAtmosphere(col, vWorldPos), 0.55);
  }
`,Nm=`
  attribute float aTree;
  uniform float uDensity;
  mat4 treeXf;
  vec3 treeInst;
  #ifdef SPRUCE_STAND
    // Compact record of the dense stand, layout in forest/stand_placement.js.
    uniform highp usampler2D uStandRecords;
    uniform float uStandRMax[4];
    uniform float uStandSteep;
    uniform float uStandBoost;
    void loadTree() {
      int id = int(aTree + 0.5);
      uvec4 r = texelFetch(uStandRecords, ivec2(id % 2048, id / 2048), 0);
      float height = float(r.w & 511u) / 8.0;
      float radius = float((r.w >> 9u) & 127u) / 16.0;
      uint look = (r.w >> 16u) & 3u;
      float sx = radius / uStandRMax[int(look)], sy = height / 14.4;
      #ifdef STAND_FAR
        float yaw = float(((r.x ^ r.z) * 2654435761u) >> 26u) * (6.2831853 / 64.0); // far_plant.js, farYawStep
      #else
        float yaw = float((id * 41) & 63) * (6.2831853 / 64.0);
      #endif
      float c = cos(yaw), s = sin(yaw);
      treeXf = mat4(vec4(c * sx, 0.0, -s * sx, 0.0), vec4(0.0, sy, 0.0, 0.0), vec4(s * sx, 0.0, c * sx, 0.0),
                    vec4(uintBitsToFloat(r.x), uintBitsToFloat(r.y), uintBitsToFloat(r.z), 1.0));
      treeInst = vec3(float((r.w >> 18u) & 63u) / 63.0, float(r.w >> 24u) / 256.0, float(look));
    }
  #else
    uniform highp sampler2D uTreeXf;
    uniform highp sampler2D uTreeInst;
    void loadTree() {
      int id = int(aTree + 0.5);
      ivec2 cell = ivec2(id % 512, id / 512);
      ivec2 xf = ivec2(cell.x * 4, cell.y);
      treeXf = mat4(texelFetch(uTreeXf, xf, 0), texelFetch(uTreeXf, xf + ivec2(1, 0), 0),
                    texelFetch(uTreeXf, xf + ivec2(2, 0), 0), texelFetch(uTreeXf, xf + ivec2(3, 0), 0));
      treeInst = texelFetch(uTreeInst, cell, 0).xyz;
    }
  #endif
  #define instanceMatrix treeXf
  #define aInst treeInst
`,Pm=e=>`
  #ifdef SPRUCE_INDEXED
    ${Nm}
  #else
    attribute vec3 aInst;
  #endif
  uniform vec3 uCamPos;
  uniform float uImpHalfW;
  uniform float uImpY0;
  uniform float uImpY1;
  uniform float uLodScale;
  uniform float uMidEnd;
  uniform float uMidFade;
  uniform float uFarEnd;
  uniform float uFarFade;
  varying vec2 vUvA;
  varying vec2 vUvB;
  varying vec3 vWorldPos;
  varying vec3 vCrownN;
  varying vec3 vAxisX;
  varying vec3 vAxisZ;
  varying float vBlend;
  varying float vFade;
  varying float vTint;
  ${Em(e)}
  void main() {
    #ifdef SPRUCE_INDEXED
      loadTree();
    #endif
    vTint = aInst.x;
    vec3 base = instanceMatrix[3].xyz;
    vec3 c0 = instanceMatrix[0].xyz;
    vec3 c1 = instanceMatrix[1].xyz;
    vec3 c2 = instanceMatrix[2].xyz;
    float sx = length(c0);

    // Impostor buffers are static: LOD selection happens here, with the same formula as the CPU side.
    vec3 toCenter = base + c1 * 7.2 - uCamPos;
    float dist = length(toCenter);
    float elev = abs(toCenter.y) / max(dist, 1.0);
    float steep = clamp((elev - 0.35) / 0.35, 0.0, 1.0);
    float lod = dist * (1.0 - 0.62 * steep) * uLodScale;
    #ifdef SPRUCE_STAND
      lod = dist * (1.0 - uStandSteep * steep) * uLodScale; // same formula as the kernel's stand_mesh_lod
    #endif
    // Far away fewer, larger impostors keep the forest reading as one solid mass.
    #ifdef SPRUCE_LOW
      float keep = 1.0 - 0.65 * smoothstep(220.0, 1000.0, dist);
    #else
      float keep = 1.0 - 0.70 * smoothstep(1500.0, 4200.0, dist);
    #endif
    #ifdef SPRUCE_INDEXED
      keep *= mix(1.0, uDensity, smoothstep(350.0, 900.0, dist));
    #endif
    float farEnd = uFarEnd;
    #ifdef SPRUCE_STAND
      farEnd *= 1.0 + uStandBoost * steep; // from above billboards replace cones for longer
    #endif
    if (lod < uMidEnd || dist > farEnd + uFarFade || aInst.y > keep) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    if (lod < uMidEnd + uMidFade) {
      vFade = -(1.0 - (lod - uMidEnd) / uMidFade);
    } else {
      float f = min(1.0, (keep - aInst.y) / 0.04);
      if (dist > farEnd) f = min(f, 1.0 - (dist - farEnd) / uFarFade);
      vFade = max(f, 0.001);
    }
    float grow = smoothstep(450.0, 2400.0, dist);
    vec2 toCam = uCamPos.xz - base.xz;
    toCam /= max(length(toCam), 1e-3);
    vec3 right = vec3(toCam.y, 0.0, -toCam.x);
    float yLocal = mix(uImpY0, uImpY1, position.y);
    vec3 wp = base + right * (position.x * 2.0 * uImpHalfW * sx * (1.0 + grow)) + c1 * yLocal * (1.0 + 0.38 * grow);
    #ifdef SPRUCE_STAND
      // From above the card turns to face the camera and shortens the way the tree does, so it is never edge-on.
      float sinView = toCenter.y < 0.0 ? elev : 0.0;
      float cosView = sqrt(max(0.0, 1.0 - sinView * sinView));
      vec3 cardUp = vec3(0.0, cosView, 0.0) - vec3(toCam.x, 0.0, toCam.y) * sinView;
      float sy = length(c1);
      float shortened = max(cosView, 1.8 * uImpHalfW * sx / ((uImpY1 - uImpY0) * sy));
      wp = base + c1 * 7.2 + right * (position.x * 2.0 * uImpHalfW * sx * (1.0 + grow))
        + cardUp * (yLocal - 7.2) * sy * shortened * (1.0 + 0.38 * grow);
    #endif
    float hNorm = clamp(yLocal / 14.4, 0.0, 1.0);
    wp += spruceWind(base.xz, hNorm, aInst.x, 0.0, vec3(0.0));

    vAxisX = c0 / sx;
    vAxisZ = c2 / max(length(c2), 1e-5);
    float lx = dot(vec3(toCam.x, 0.0, toCam.y), vAxisX);
    float lz = dot(vec3(toCam.x, 0.0, toCam.y), vAxisZ);
    float f = fract(atan(lx, lz) / 6.2831853) * ${8 .toFixed(1)};
    float k0 = floor(f);
    float k1 = mod(k0 + 1.0, ${8 .toFixed(1)});
    vBlend = f - k0;
    vec2 cell = vec2(position.x + 0.5, position.y);
    vec2 atlas = vec2(${8 .toFixed(1)}, 4.0);
    // A half-texel inset keeps bilinear filtering inside the frame.
    vec2 inset = cell * (1.0 - 2.0 / vec2(128.0, 256.0)) + 1.0 / vec2(128.0, 256.0);
    vUvA = (vec2(k0, aInst.z) + inset) / atlas;
    vUvB = (vec2(k1, aInst.z) + inset) / atlas;

    vCrownN = normalize(right * position.x * 1.9 + vec3(toCam.x, 0.0, toCam.y) * 0.72 + vec3(0.0, 0.34 + 0.7 * hNorm, 0.0));
    vWorldPos = wp;
    computeSiteLight(base.xz);
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  }
`,Fm=`
  uniform sampler2D uImpAlbedo;
  uniform sampler2D uImpNormal;
  varying vec2 vUvA;
  varying vec2 vUvB;
  varying vec3 vWorldPos;
  varying vec3 vCrownN;
  varying vec3 vAxisX;
  varying vec3 vAxisZ;
  varying float vBlend;
  varying float vFade;
  varying float vTint;
  ${Dm}

  vec3 octDecode(vec2 e) {
    vec3 n = vec3(e.x, 1.0 - abs(e.x) - abs(e.y), e.y);
    if (n.y < 0.0) {
      vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.z >= 0.0 ? 1.0 : -1.0);
      n.xz = (1.0 - abs(n.zx)) * s;
    }
    return normalize(n);
  }

  void main() {
    float dn = ign(gl_FragCoord.xy);
    if (vFade > 0.0 ? dn >= vFade : dn < -vFade) discard;

    // Explicit gradients: the dither between frames must not disturb mip selection.
    vec2 gx = dFdx(vUvA);
    vec2 gy = dFdy(vUvA);
    vec2 uv = fract(dn * 7.31 + 0.13) < vBlend ? vUvB : vUvA;
    vec4 a = textureGrad(uImpAlbedo, uv, gx, gy);
    if (a.a < 0.36) discard;
    vec4 b = textureGrad(uImpNormal, uv, gx, gy) / a.a;
    vec3 stored = a.rgb / a.a;
    vec3 alb = stored * stored;
    // Calibrated so the baked crown carries the same snow as the mid mesh at the LOD switch.
    float snow = pow(clamp(b.b, 0.0, 1.0), 1.25) * 0.55 * mix(0.2, 1.0, fract(vTint * 7.31));
    vec3 nl = octDecode(b.rg * 2.0 - 1.0);
    vec3 N = normalize(vAxisX * nl.x + vec3(0.0, nl.y, 0.0) + vAxisZ * nl.z);
    vec3 albN = alb * needleTint(vTint);
    vec3 col = shadeSpruce(albN, vec3(0.88, 0.91, 0.96), N, normalize(vCrownN), clamp(b.a, 0.12, 1.0), snow, vWorldPos, 1.0);
    gl_FragColor = vec4(applyAtmosphere(col, vWorldPos), 0.55);
  }
`,Im=`
  attribute vec3 aMat;
  varying vec2 vUv;
  varying vec3 vMat;
  varying vec3 vNormalL;
  varying vec3 vPosL;
  void main() {
    vUv = uv;
    vMat = aMat;
    vNormalL = normal;
    vPosL = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Lm=`
  uniform sampler2D uNeedleAlbedo;
  uniform sampler2D uBarkAlbedo;
  uniform float uBakeMode;
  uniform float uCardSnow;
  varying vec2 vUv;
  varying vec3 vMat;
  varying vec3 vNormalL;
  varying vec3 vPosL;

  float fHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float fNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(fHash(i), fHash(i + vec2(1.0, 0.0)), u.x),
               mix(fHash(i + vec2(0.0, 1.0)), fHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  ${Om}
  ${Am}
  ${km}

  vec2 octEncode(vec3 n) {
    vec2 p = n.xz / (abs(n.x) + abs(n.y) + abs(n.z));
    if (n.y < 0.0) {
      vec2 s = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
      p = (1.0 - abs(p.yx)) * s;
    }
    return p;
  }

  void main() {
    vec3 N = normalize(gl_FrontFacing ? vNormalL : -vNormalL);
    float type = vMat.x;
    float ao = clamp(vMat.y, 0.12, 1.0);
    vec3 alb;
    float snow = 0.0;
    if (type < 0.5) {
      alb = deadWood(texture2D(uBarkAlbedo, vUv).rgb * vec3(0.92, 0.88, 0.84), type);
    } else if (type < 1.5) {
      vec4 tex = texture2D(uNeedleAlbedo, vUv);
      if (tex.a < needleCutoff(vUv)) discard;
      alb = tex.rgb;
      float grain = fNoise(vPosL.xz * 2.6 + vPosL.y * 0.7);
      snow = smoothstep(0.54, 0.90, N.y + (grain - 0.5) * 0.52) * uCardSnow * smoothstep(0.34, 0.8, ao + 0.2);
      if (vUv.x < 0.5 && vUv.y < 0.5) snow = 0.0;
    } else {
      float id = floor(vUv.x * 0.5);
      vec2 puv = vec2(vUv.x - id * 2.0, vUv.y);
      float h = padHeight(puv, fract(id * 0.61803) * 37.0);
      if (h < 0.0) discard;
      // Snow colour comes from the mask at shading time; keeping needle colour here stops
      // mip-averaged texels from turning the needles pale.
      alb = vec3(0.030, 0.062, 0.046);
      snow = 1.0;
    }
    if (uBakeMode < 0.5) gl_FragColor = vec4(sqrt(clamp(alb, 0.0, 1.0)), 1.0);
    else gl_FragColor = vec4(octEncode(N) * 0.5 + 0.5, snow, ao);
  }
`;function Rm({sharedUniforms:e,terrainTextures:t,textures:n,coreHalf:i,lodRanges:a}){let o={...e,uDitherShift:hm,uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2},uOuterFacts:{value:t.outerFacts}},s=e=>new st({defines:e?{SPRUCE_NEAR:1}:{},uniforms:{...o,uSnowCavity:{value:t.snowCavity},uNeedleAlbedo:{value:n.needleAlbedo},uNeedleNormal:{value:n.needleNormal},uBarkAlbedo:{value:n.barkAlbedo},uBarkNormal:{value:n.barkNormal},uCardSnow:{value:e?.2:.52}},side:2,vertexShader:jm(i),fragmentShader:Mm}),c=new st({uniforms:{...o,uImpHalfW:{value:Ea},uImpY0:{value:wa},uImpY1:{value:Ta},uLodScale:{value:1},uMidEnd:{value:a.midEnd},uMidFade:{value:a.midFade},uFarEnd:{value:a.farEnd},uFarFade:{value:a.farFade},uImpAlbedo:{value:null},uImpNormal:{value:null}},side:2,vertexShader:Pm(i),fragmentShader:Fm}),l=new st({uniforms:{uNeedleAlbedo:{value:n.needleAlbedo},uBarkAlbedo:{value:n.barkAlbedo},uBakeMode:{value:0},uCardSnow:{value:.18}},side:2,blending:0,vertexShader:Im,fragmentShader:Lm}),u=s(!0),d=s(!1),f=new st({defines:{SPRUCE_INDEXED:1},uniforms:{...c.uniforms,uTreeXf:{value:null},uTreeInst:{value:null},uDensity:{value:1}},side:2,vertexShader:Pm(i),fragmentShader:Fm}),p=new st({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1},uniforms:{...c.uniforms,uStandRecords:{value:null},uStandRMax:{value:[1,1,1,1]},uStandSteep:{value:0},uStandBoost:{value:0},uDensity:{value:1},uMidEnd:{value:a.midEnd},uMidFade:{value:a.midFade},uFarEnd:{value:a.farEnd},uFarFade:{value:a.farFade}},side:2,vertexShader:Pm(i),fragmentShader:Fm}),m=e=>{let t=new st({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1,STAND_FAR:1},uniforms:{...p.uniforms,uStandRecords:{value:e}},side:2,vertexShader:Pm(i),fragmentShader:Fm});return r(t,`SPRUCE_LOW`),t};for(let e of[u,d,c,f,p])r(e,`SPRUCE_LOW`);return{near:u,mid:d,impostor:c,impostorIndexed:f,standImpostor:p,farImpostor:m,bake:l}}var zm=new URL(`spruce_kernel-BiPcmD5H.wasm`,import.meta.url).href,Bm=65536,Vm=41943040,Hm=4,Um=32,Wm=512,Gm=64,Km=256,qm=320,Jm={cellStart:0,centers:1,render:2,inst:3,variant:4,ground:5,sparse:6,sparseN:7,stride:8,grid:9,chunks:10,batches:11,cellRecs:12,cellRecsN:13,groundMin:14,horizon:15,rayDirs:16,rays:17,raySteps:18,order:19,flags:20,occluderGrid:21,standRecords:22,standCells:23,standBlocks:24,standBlocksN:25,standOrder:26,standYaw:27,standGrid:28,standKeys:29,standGrounds:30,standSlopes:31},Ym={coreHalf:0,cell:1,nearEnd:2,nearFade:3,midEnd:4,midFade:5,shadowDense:6,shadowSparse:7,cx:9,cy:10,cz:11,scale:12,planes:13,density:37,movePad:38,turnPad:39,farEnd:40,farFade:41,keepFrom:42,keepTo:43,keepAmount:44,occluderCell:45,standMeshEnd:46,standMeshFade:47,standImpEnd:48,standImpFade:49,standKeepR:50,standDensity:51,standConeSplit:52,standRMax:53,standSteep:57,standBoost:58},Xm=null;async function Zm(){try{if(typeof WebAssembly!=`object`||new URLSearchParams(window.location.search).get(`wasm`)===`0`)return;let e=await fetch(zm);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await e.arrayBuffer();if(!WebAssembly.validate(t))return;Xm=await WebAssembly.compile(t)}catch(e){console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e)}}var Qm=class{constructor(e,t,n,r,i){this.x=e.exports,this.memory=t,this.top=n,this.limit=r,this.arenaTop=r,this.arenaEnd=i,this.ints=new Int32Array(t.buffer,this.reserve(128),32),this.floats64=new Float64Array(t.buffer,this.reserve(512),64),this.table=null,this.ringFloats=this.ringFloats.bind(this)}reserve(e){let t=this.top+15&-16;if(t+e>this.limit)throw Error(`spruce kernel memory layout overflow`);return this.top=t+e,t}floats(e){return new Float32Array(this.memory.buffer,this.reserve(e*4),e)}int32s(e){return new Int32Array(this.memory.buffer,this.reserve(e*4),e)}bytes(e){return new Uint8Array(this.memory.buffer,this.reserve(e),e)}ringFloats(e){let t=this.arenaTop+15&-16;return t+e*4>this.arenaEnd?null:(this.arenaTop=t+e*4,new Float32Array(this.memory.buffer,t,e))}owns(e){return e.buffer===this.memory.buffer}bind(e){let{ints:t,floats64:n}=this;t[Jm.cellStart]=e.cellStart.byteOffset,t[Jm.centers]=e.centers.byteOffset,t[Jm.render]=e.render.byteOffset,t[Jm.inst]=e.inst.byteOffset,t[Jm.variant]=e.variantOf.byteOffset,t[Jm.ground]=e.ground.byteOffset,t[Jm.sparse]=e.sparse.byteOffset,t[Jm.sparseN]=e.sparse.length,t[Jm.stride]=e.stride,t[Jm.grid]=e.grid,t[Jm.chunks]=e.chunks,this.table=this.int32s(e.variants*2*Hm),t[Jm.batches]=this.table.byteOffset,n[Ym.coreHalf]=e.coreHalf,n[Ym.cell]=e.cell,n[Ym.nearEnd]=e.nearEnd,n[Ym.nearFade]=e.nearFade,n[Ym.midEnd]=e.midEnd,n[Ym.midFade]=e.midFade,n[Ym.shadowDense]=e.shadowDense,n[Ym.shadowSparse]=e.shadowSparse,n[Ym.density]=1,t[Jm.cellRecs]=this.reserve(e.cells*Um),t[Jm.order]=this.reserve(e.cells*3*4),t[Jm.cellRecsN]=this.x.forest_build_cells(t.byteOffset,n.byteOffset)}setOccluders(e,t,n){let r=qm,i=2*n/r,a=this.floats(r*r);a.fill(1/0);let o=2*n/(t-1)/i;for(let n=0;n<t;n++){let i=Math.min(319,Math.floor(n*o));for(let s=0;s<t;s++){let c=i*r+Math.min(319,Math.floor(s*o)),l=e[n*t+s];l<a[c]&&(a[c]=l)}}let s=this.floats(Wm*2);for(let e=0;e<Wm;e++){let t=e/Wm*Math.PI*2;s[e*2]=Math.cos(t),s[e*2+1]=Math.sin(t)}let{ints:c}=this;c[Jm.groundMin]=a.byteOffset,c[Jm.rayDirs]=s.byteOffset,c[Jm.horizon]=this.reserve(Wm*Km*4),c[Jm.rays]=Wm,c[Jm.raySteps]=Km,c[Jm.occluderGrid]=r,this.floats64[Ym.occluderCell]=i}setImpostorProfile(e,t,n,r,i){let a=this.floats64;a[Ym.farEnd]=e.farEnd,a[Ym.farFade]=e.farFade,a[Ym.keepFrom]=e.keepFrom,a[Ym.keepTo]=e.keepTo,a[Ym.keepAmount]=e.keepAmount,a[Ym.density]=t,a[Ym.movePad]=r,a[Ym.turnPad]=i,this.ints[Jm.flags]=n}adoptStand(e,t,n,r){let i=Math.max(1,Math.ceil(e.count/t)),a=this.reserve(i*t*16);new Uint8Array(this.memory.buffer,a,e.count*16).set(new Uint8Array(e.floats.buffer,0,e.count*16)),e.floats=new Float32Array(this.memory.buffer,a,i*t*4),e.words=new Uint32Array(this.memory.buffer,a,i*t*4);let o=new Uint32Array(this.memory.buffer,this.reserve(e.cellStart.length*4),e.cellStart.length);o.set(e.cellStart),e.cellStart=o,e.rows=i;let s=new Float32Array(this.memory.buffer,this.reserve(e.count*4),e.count);s.set(e.grounds),e.grounds=s;let c=new Int8Array(this.memory.buffer,this.reserve(e.count*2),e.count*2);c.set(e.slopes),e.slopes=c;let l=n*n,{ints:u,floats64:d}=this,f=this.floats(128);for(let e=0;e<Gm;e++){let t=e/Gm*Math.PI*2;f[e*2]=Math.cos(t),f[e*2+1]=Math.sin(t)}u[Jm.standRecords]=a,u[Jm.standCells]=o.byteOffset,u[Jm.standBlocks]=this.reserve(l*Um),u[Jm.standKeys]=this.reserve(l*4),u[Jm.standOrder]=this.reserve(l*12),u[Jm.standYaw]=f.byteOffset,u[Jm.standGrid]=n,u[Jm.standGrounds]=s.byteOffset,u[Jm.standSlopes]=c.byteOffset,d.set(r,Ym.standRMax),this.standCounts=this.int32s(3),u[Jm.standBlocksN]=this.x.forest_stand_blocks(u.byteOffset,d.byteOffset),this.hasStand=!0}setStandProfile(e,t,n=e.steep){let r=this.floats64;r[Ym.standMeshEnd]=e.meshEnd,r[Ym.standMeshFade]=e.meshFade,r[Ym.standImpEnd]=e.impEnd,r[Ym.standImpFade]=e.impFade,r[Ym.standKeepR]=e.keepR,r[Ym.standDensity]=t,r[Ym.standConeSplit]=e.coneSplit,r[Ym.standSteep]=n,r[Ym.standBoost]=e.steepBoost,r[Ym.farEnd]=e.farEnd,r[Ym.farFade]=e.farFade}setCullPads(e,t,n){this.ints[Jm.flags]=e,this.floats64[Ym.movePad]=t,this.floats64[Ym.turnPad]=n}standLists(e,t,n){return this.x.forest_stand_lists(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,e.length,t.byteOffset,t.length,n.byteOffset,n.length,this.standCounts.byteOffset),this.standCounts}updateHorizon(){this.x.forest_horizon(this.ints.byteOffset,this.floats64.byteOffset)}impostors(e,t){return this.x.forest_impostors(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t)}setCamera(e,t,n,r,i){let a=this.floats64;a[Ym.cx]=e,a[Ym.cy]=t,a[Ym.cz]=n,a[Ym.scale]=r,a.set(i,Ym.planes)}cullMeshes(e,t){let n=this.table;for(let r=0;r<e.length;r++)this.writeRecord(n,r*2*Hm,e[r]),this.writeRecord(n,(r*2+1)*Hm,t[r]);let r=this.x.forest_cull(this.ints.byteOffset,this.floats64.byteOffset);for(let r=0;r<e.length;r++)e[r].plainN=n[r*2*Hm+3],t[r].plainN=n[(r*2+1)*Hm+3];this.hasStand&&(r+=this.x.forest_stand_meshes(this.ints.byteOffset,this.floats64.byteOffset));for(let r=0;r<e.length;r++)e[r].n=n[r*2*Hm+3],t[r].n=n[(r*2+1)*Hm+3];return r}writeRecord(e,t,n){e[t]=n.matrices.byteOffset,e[t+1]=n.inst.byteOffset,e[t+2]=n.capacity,e[t+3]=0}shadows(e,t,n,r,i,a){let o=[this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t.byteOffset,n.byteOffset,r.byteOffset],s=this.x.forest_shadows(...o,i,a);return this.hasStand?this.x.forest_stand_shadows(...o,s,a):s}};function $m({count:e,stride:t,cells:n,standCount:r=0,standCells:i=0,standBlocks:a=0,standRowTrees:o=1}){try{if(!Xm)return null;let s=(e+512)*80,c=n*48+qm*qm*4+Wm*258*4,l=(r+o)*16+r*6+i*4+a*48+512,u=s+e*(28+t*4+1+4)+c+l+131072,d=1048576+u,f=Math.ceil((d+Vm)/Bm),p=new WebAssembly.Memory({initial:f,maximum:f}),m=new WebAssembly.Instance(Xm,{env:{memory:p}}),h=m.exports.__heap_base.value;return new Qm(m,p,h,Math.ceil((h+u)/16)*16,f*Bm)}catch(e){return console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e),null}}var eh=.123,th={high:11e4,low:12e3},nh=1.15,rh=.15,ih=.97,ah=1.012,oh=.8,sh=7,ch=16,lh=25;function uh(e,t,n){let r=new Xt(e,t,n,Qt,U);return r.minFilter=Yt,r.magFilter=Yt,r.generateMipmaps=!1,r.needsUpdate=!0,r}var dh=class{constructor({kernel:e,render:t,inst:n,count:r,rows:i,material:a,quad:o,parent:s}){this.kernel=e,this.capacity=r,this.flags=sh,this.useBudget=!0,this.density=1,this.n=0,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.horizonAt={x:1/0,y:0,z:0},this.forceRefresh=!1;let c=e.floats(i*512*4);for(let e=0;e<r;e++)c[e*4]=n[e*3],c[e*4+1]=n[e*3+1],c[e*4+2]=n[e*3+2];a.uniforms.uTreeXf.value=uh(t,2048,i),a.uniforms.uTreeInst.value=uh(c,512,i),this.uDensity=a.uniforms.uDensity,this.ring=new sm(1,r);let l=new Xe;l.setIndex(o.index),l.setAttribute(`position`,o.attributes.position),l.setAttribute(`uv`,o.attributes.uv),l.setAttribute(`aTree`,this.ring.current),l.instanceCount=0,this.geometry=l,this.mesh=new Et(l,a),this.mesh.frustumCulled=!1,this.mesh.visible=!1,s.add(this.mesh)}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}update(e,t,n,r,i,a,o){this.rebuilt=!1;let{kernel:s}=this,c=this.horizonAt,l=t-c.x,u=n-c.y,d=r-c.z,f=l*l+u*u+d*d,p=!a&&f>=ch;if(!this.isStale(e,t,n,r,i,a))return p&&this.rebuildHorizon(t,n,r,i,o),this.mesh.visible=this.n>0,this.n;!a&&f>=lh&&this.rebuildHorizon(t,n,r,i,o),this.rebuilt=!0;let m=e.matrixWorld.elements,h=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-m[8],fy:-m[9],fz:-m[10],scale:i,p0:h[0],p5:h[5],low:a}),s.setCamera(t,n,r,i,im);let g=a?this.flags&-3:this.flags,_=this.ring.write,v=e=>(s.setImpostorProfile(o,e,g,15,eh),s.impostors(_,this.capacity)),y=a?th.low:th.high,b=this.useBudget?this.density:1,x=v(b);for(;this.useBudget&&x>y*1.5&&b>rh;)b=Math.max(rh,b*oh),x=v(b);return this.uDensity.value=b,this.useBudget?(this.density=x>y?Math.max(rh,b*ih):x<y*.8?Math.min(1,b*ah):b,this.forceRefresh=x>y*nh):this.forceRefresh=!1,this.ring.commit(x)&&(this.geometry.attributes.aTree=this.ring.current),this.geometry.instanceCount=x,this.mesh.visible=x>0,this.n=x,x}rebuildHorizon(e,t,n,r,i){this.kernel.setCamera(e,t,n,r,im),this.kernel.setImpostorProfile(i,this.density,this.flags,15,eh),this.kernel.updateHorizon(),Object.assign(this.horizonAt,{x:e,y:t,z:n})}hide(){this.mesh.visible=!1,this.last.x=1/0,this.horizonAt.x=1/0}setOptions({flags:e=this.flags,budget:t=this.useBudget}){this.flags=e,this.useBudget=t,this.density=1,this.last.x=1/0,this.horizonAt.x=1/0}},fh=e=>`
  attribute float aStand;
  uniform highp usampler2D uStandRecords;
  uniform vec3 uCamPos;
  uniform float uLodScale;
  uniform float uKeepR;
  uniform float uDensity;
  uniform float uConeFrom;
  uniform float uMeshEnd;
  uniform float uMeshFade;
  uniform float uStandSteep;
  uniform float uStandBoost;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vTint;
  varying float vHeight;
  ${Em(e)}
  const float CONE_BAND = 40.0;
  const float MAX_GROW = 4.0;

  void main() {
    int id = int(aStand + 0.5);
    uvec4 r = texelFetch(uStandRecords, ivec2(id % 2048, id / 2048), 0);
    vec3 base = vec3(uintBitsToFloat(r.x), uintBitsToFloat(r.y), uintBitsToFloat(r.z));
    float height = float(r.w & 511u) / 8.0;
    float radius = float((r.w >> 9u) & 127u) / 16.0;
    float rank = float(r.w >> 24u) / 256.0;
    vec3 toCenter = base + vec3(0.0, height * 0.5, 0.0) - uCamPos;
    float dist = length(toCenter);
    float elev = abs(toCenter.y) / max(dist, 1.0);
    float steep = clamp((elev - 0.35) / 0.35, 0.0, 1.0);
    float lod = dist * (1.0 - uStandSteep * steep) * uLodScale; // same as the kernel's stand_mesh_lod

    // Same keep curve as forest_stand_lists in the kernel.
    float keep = min(1.0, pow(uKeepR / max(dist, 1.0), 1.5)) * mix(1.0, uDensity, smoothstep(350.0, 900.0, dist));
    float thin = clamp((keep - rank) / (0.25 * keep + 0.004), 0.0, 1.0);
    float coneFrom = (uConeFrom + CONE_BAND) * (1.0 + uStandBoost * steep) - CONE_BAND;
    float byDistance = smoothstep(coneFrom, coneFrom + CONE_BAND, dist);
    float appear = byDistance * smoothstep(uMeshEnd, uMeshEnd + uMeshFade, lod);
    float size = thin * appear;
    if (size <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    // Thinned-out neighbours leave gaps; the survivors widen so the canopy stays closed.
    float grow = min(MAX_GROW, (1.0 + 0.45 * smoothstep(400.0, 1600.0, dist)) / sqrt(max(keep, 0.02)));
    #ifdef STAND_FAR
      float yaw = float(((r.x ^ r.z) * 2654435761u) >> 26u) * (6.2831853 / 64.0); // far_plant.js, farYawStep
    #else
      float yaw = float((id * 41) & 63) * (6.2831853 / 64.0);
    #endif
    float c = cos(yaw), s = sin(yaw);
    vec2 xz = mat2(c, s, -s, c) * position.xz * radius * grow * size;
    vec3 wp = base + vec3(xz.x, position.y * height * size * sqrt(grow), xz.y);
    vec2 nxz = mat2(c, s, -s, c) * normal.xz;
    vWorldNormal = normalize(vec3(nxz.x, normal.y, nxz.y));
    vTint = float((r.w >> 18u) & 63u) / 63.0;
    vHeight = position.y;
    vWorldPos = wp;
    computeSiteLight(base.xz);
    gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  }
`,ph=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vTint;
  varying float vHeight;
  ${Dm}

  void main() {
    vec3 N = normalize(vWorldNormal);
    float ao = mix(0.26, 1.0, smoothstep(0.0, 0.9, vHeight));
    vec3 albedo = vec3(0.046, 0.076, 0.050) * needleTint(vTint) * (0.85 + 0.3 * vHeight);
    float snow = smoothstep(0.45, 0.92, N.y) * mix(0.015, 0.10, fract(vTint * 7.31)) * smoothstep(0.2, 0.6, vHeight);
    vec3 col = shadeSpruce(albedo, vec3(0.88, 0.91, 0.96), N, N, ao, snow, vWorldPos, 1.0);
    gl_FragColor = vec4(applyAtmosphere(col, vWorldPos), 0.55);
  }
`;function mh(e,t){let n=[],r=[],i=[],a=e=>{let n=t[e],r=t[e+1]||[1,0];return(n[1]-r[1])/Math.max(r[0]-n[0],.001)};t.forEach(([i,o],s)=>{let c=a(Math.min(s,t.length-1));for(let t=0;t<e;t++){let a=(t+s*.5)/e*Math.PI*2,l=new q(Math.cos(a),c*.32+.22,Math.sin(a)).normalize();n.push(Math.cos(a)*o,i,Math.sin(a)*o),r.push(l.x,l.y,l.z)}});let o=n.length/3;n.push(0,1,0),r.push(0,1,0);for(let n=0;n+1<t.length;n++)for(let t=0;t<e;t++){let r=n*e+t,a=n*e+(t+1)%e,o=(n+1)*e+t,s=(n+1)*e+(t+1)%e;i.push(r,o,a,a,o,s)}let s=(t.length-1)*e;for(let t=0;t<e;t++)i.push(s+t,o,s+(t+1)%e);let c=new Xe;return c.setAttribute(`position`,new Je(n,3)),c.setAttribute(`normal`,new Je(r,3)),c.setIndex(i),c}function hh(e,t){let n=new st({uniforms:{...e,uStandRecords:{value:null},uKeepR:{value:1},uDensity:{value:1},uConeFrom:{value:0},uMeshEnd:{value:0},uMeshFade:{value:1},uStandSteep:{value:0},uStandBoost:{value:0}},vertexShader:fh(t),fragmentShader:ph});return r(n,`SPRUCE_LOW`),n}function gh(e,t,n){let i=new st({defines:{STAND_FAR:1},uniforms:{...e.uniforms,uStandRecords:{value:t}},vertexShader:fh(n),fragmentShader:ph});return r(i,`SPRUCE_LOW`),i}var _h=2048,vh=Ga/5,yh={high:{meshEnd:62,meshFade:12,steep:.62,steepTris:3e5,steepBoost:.4,impEnd:300,impFade:50,keepR:1250,coneSplit:1100,farEnd:6500,farFade:900,budget:21e4},weak:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:0,impEnd:70,impFade:20,keepR:110,coneSplit:0,farEnd:6500,farFade:900,budget:6e3},low:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:1.8,impEnd:160,impFade:30,keepR:520,coneSplit:0,farEnd:6500,farFade:900,budget:6e4}},bh=40,xh=4e4,Sh=11e4,Ch=3e5,wh=1.15,Th=.12,Eh=.97,Dh=1.012,Oh=.8,kh=.05,Ah=.01,jh=.08,Mh=[[.05,.94],[.5,.54]],Nh=[[.04,1]];function Ph(e,t){let n=new Xt(e,_h,t,mt,Qe);return n.internalFormat=`RGBA32UI`,n.minFilter=Yt,n.magFilter=Yt,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Fh(e,t,n,r,i,a){e.setAttribute(r,n.current),e.instanceCount=0;let o=new Et(e,t);return o.frustumCulled=!1,o.visible=!1,o.renderOrder=a,i.add(o),o}var Ih=class{constructor({kernel:e,stand:t,billboardMaterial:n,siteUniforms:r,quad:i,coreHalf:a,rMax:o,parent:s}){this.kernel=e,this.stand=t,this.rMax=o,this.matrix=new Float32Array(16),this.density=1,this.weak=!1,this.steepWanted=1,this.steepShare=1,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.forceRefresh=!1,this.counts={billboards:0,near:0,far:0},this.usedDensity=1,this.otherTrees=0;let c=t.rows||Math.max(1,Math.ceil(t.count/2048)),l=t.words;l.length<c*2048*4&&(l=new Uint32Array(c*_h*4),l.set(t.words));let u=Ph(l,c);this.coneMaterial=hh(r,a),this.coneMaterial.uniforms.uStandRecords.value=u,this.billboardMaterial=n,n.uniforms.uStandRecords.value=u,n.uniforms.uStandRMax.value=o;let d=new Xe;d.setIndex(i.index),d.setAttribute(`position`,i.attributes.position),d.setAttribute(`uv`,i.attributes.uv),this.lists=[{key:`billboards`,ring:new sm(1,xh),attribute:`aTree`,geometry:d,material:n,order:0},{key:`near`,ring:new sm(1,Sh),attribute:`aStand`,geometry:mh(6,Mh),material:this.coneMaterial,order:-1},{key:`far`,ring:new sm(1,Ch),attribute:`aStand`,geometry:mh(4,Nh),material:this.coneMaterial,order:-1}];for(let e of this.lists)e.mesh=Fh(e.geometry,e.material,e.ring,e.attribute,s,e.order);this.blocks=null}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}applyProfile(e,t,n,r){let i=this.coneMaterial.uniforms,a=this.billboardMaterial.uniforms;i.uKeepR.value=e.keepR,i.uDensity.value=t,i.uConeFrom.value=n?-40:e.impEnd-bh,i.uMeshEnd.value=n&&this.weak?-e.meshFade:e.meshEnd,i.uMeshFade.value=e.meshFade,i.uStandSteep.value=n?0:r,i.uStandBoost.value=n?0:e.steepBoost,a.uStandSteep.value=r,a.uStandBoost.value=e.steepBoost,a.uMidEnd.value=e.meshEnd,a.uMidFade.value=e.meshFade,a.uFarEnd.value=e.impEnd,a.uFarFade.value=e.impFade,a.uDensity.value=t}update(e,t,n,r,i,a,o,s){let c=a?this.weak?yh.weak:yh.low:yh.high;this.profile=c,o&&this.kernel.setStandProfile(c,this.density,c.steep*this.steepShare),Math.abs(this.steepWanted-this.steepShare)>jh&&(this.forceRefresh=!0);let l=this.isStale(e,t,n,r,i,a);if(l&&s&&this.last.x!==1/0&&(this.forceRefresh=!0),!l||s&&this.last.x!==1/0){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],low:a});let[f,p,m]=this.lists.map(e=>e.ring.write);this.steepShare=this.steepWanted;let h=c.steep*this.steepShare,g=e=>(this.applyProfile(c,e,!o,h),o?(this.kernel.setCamera(t,n,r,i,im),this.kernel.setStandProfile(c,e,h),this.kernel.setCullPads(a?1:3,15,eh),this.kernel.standLists(f,p,m)):(this.blocks=this.blocks||Lh(this.stand),Rh(this.stand,this.blocks,p,m,t,n,r,c,e))),_=e=>e[0]+e[1]+e[2],v=this.density,y=g(v);for(;(_(y)>c.budget*1.5||y[1]>=Sh||y[2]>=Ch)&&v>Th;)v=Math.max(Th,v*Oh),y=g(v);this.usedDensity=v;let b=_(y)+this.otherTrees,x=y[0]>=xh||y[1]>=Sh||y[2]>=Ch;return this.density=b>c.budget||x?Math.max(Th,v*Eh):b<c.budget*.8?Math.min(1,v*Dh):v,this.forceRefresh=(b>c.budget*wh||x)&&v>Th,this.lists.forEach((e,t)=>{let n=y[t];e.ring.commit(n)&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=n,e.mesh.visible=n>0,this.counts[e.key]=n}),b}pushMeshesWithoutKernel(e,t,n,r,i,a,o,s){if(this.weak||!this.profile)return 0;let{floats:c,words:l,cellStart:u}=this.stand,{meshEnd:d,meshFade:f}=this.profile,p=d+f,m=p/a,h=this.matrix,g=Ga*16/2,_=e=>Math.min(Ga-1,Math.max(0,Math.floor((e+g)/16))),v=_(n+m),y=_(i+m),b=0;for(let g=_(i-m);g<=y;g++)for(let y=_(n-m);y<=v;y++){let m=ro(y,g),_=u[m+1];for(let g=u[m];g<_;g++){let u=g*4,m=c[u],_=c[u+1],v=c[u+2],y=l[u+3],x=(y&511)/8,S=_+x*.5,C=Math.hypot(m-n,S-r,v-i)*a;if(C>=p)continue;let w=(y>>>9&127)/16;if(!om(m,S,v,x*.6+w*1.45+.6))continue;let T=y>>>16&3,E=w/this.rMax[T],D=x/Cn,O=(Math.imul(g,41)&63)*(Math.PI/32),k=Math.cos(O),A=Math.sin(O);h[0]=k*E,h[2]=-A*E,h[5]=D,h[8]=A*E,h[10]=k*E,h[12]=m,h[13]=_,h[14]=v,h[15]=1;let j=(y>>>18&63)/63;if(C<o+s&&e[T].push(h,0,j,C<=o?1:1-(C-o)/s,T),C>=o){let e=1;C<o+s?e=-(1-(C-o)/s):C>d&&(e=1-(C-d)/f),t[T].push(h,0,j,e,T)}b++}}return b}noteMeshTriangles(e){let t=this.profile?this.profile.steepTris:0;e>t?this.steepWanted=Math.max(0,this.steepWanted-kh):e<t*.75&&(this.steepWanted=Math.min(1,this.steepWanted+Ah))}total(){return this.counts.billboards+this.counts.near+this.counts.far}};function Lh(e){let t=[],n=vh;for(let r=0;r<n*n;r++){let n=e.cellStart[r*25],i=e.cellStart[(r+1)*25];if(i<=n)continue;let a=1/0,o=-1/0,s=1/0,c=-1/0,l=1/0,u=-1/0;for(let t=n;t<i;t++){let n=e.floats[t*4],r=e.floats[t*4+1],i=e.floats[t*4+2];a=Math.min(a,n),o=Math.max(o,n),s=Math.min(s,r),c=Math.max(c,r+36),l=Math.min(l,i),u=Math.max(u,i)}t.push({a:n,b:i,x:(a+o)/2,y:(s+c)/2,z:(l+u)/2,r:.5*Math.hypot(o-a,c-s,u-l)+24})}return t}function Rh(e,t,n,r,i,a,o,s,c){let l=0,u=0;for(let d of t){let t=Math.hypot(d.x-i,d.y-a,d.z-o);if(t-d.r>s.farEnd+s.farFade||!om(d.x,d.y,d.z,d.r+t*.123+15))continue;let f=Math.max(1,t-d.r-15),p=s.keepR/f,m=Math.min(1,Math.max(0,(f-350)/550)),h=Math.min(1,p*Math.sqrt(p))*(1+(c-1)*m*m*(3-2*m)),g=t<s.coneSplit;for(let t=d.a;t<d.b;t++)(e.words[t*4+3]>>>24)/256>h||(g&&l<n.length?n[l++]=t:!g&&u<r.length&&(r[u++]=t))}return[0,l,u]}var zh=24e3,Bh=8e4,Vh=22e4,Hh=40,Uh=.5,Wh=8,Gh=80,Kh=40,qh=24,Jh=.03,Yh=420,Xh=10,Zh=12,Qh=64,$h=128,eg=128,tg=[[.05,.94],[.5,.54]],ng=[[.04,1]],rg=e=>Math.min(1,Math.max(0,(e-.35)/.35)),ig=class{constructor({tiles:e,coneMaterial:t,billboardMaterial:n,quad:r,rMax:i,parent:a}){this.tiles=e,this.elev=e.terrainData.outerElev,this.elevSize=e.terrainData.outerSize,this.rMax=i,this.matrix=new Float32Array(16),this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,density:0,low:!1},this.counts={billboards:0,near:0,far:0},this.order=new Uint32Array(8192),this.bucketOf=new Uint8Array(8192),this.sorted=new Uint32Array(8192),this.bucketCounts=new Uint32Array(129);let o=new Xe;o.setIndex(r.index),o.setAttribute(`position`,r.attributes.position),o.setAttribute(`uv`,r.attributes.uv);let s=(e,t,n,r,i,o)=>{let s=new sm(1,t);r.setAttribute(n,s.current),r.instanceCount=0;let c=new Et(r,i);return c.frustumCulled=!1,c.visible=!1,c.renderOrder=o,a.add(c),{key:e,cap:t,ring:s,attribute:n,geometry:r,mesh:c}};this.lists=[s(`billboards`,zh,`aTree`,o,n,0),s(`near`,Bh,`aStand`,mh(6,tg),t,-1),s(`far`,Vh,`aStand`,mh(4,ng),t,-1)]}_isStale(e,t,n,r,i,a,o){let s=this.last,c=e.matrixWorld.elements,l=e.projectionMatrix.elements,u=t-s.x,d=n-s.y,f=r-s.z;return this.tiles.changed||u*u+d*d+f*f>=100||a!==s.low||Math.abs(i-s.scale)>s.scale*.04||Math.abs(l[0]-s.p0)>s.p0*.015||Math.abs(l[5]-s.p5)>s.p5*.015||Math.abs(o-s.density)>.02||-c[8]*s.fx-c[9]*s.fy-c[10]*s.fz<.9962}update(e,t,n,r,i,a,o,s,c,l){if(!this._isStale(e,t,n,r,i,a,s)){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],density:s,low:a}),this.tiles.changed=!1;let f=this._fill(t,n,r,i,o,s,c,l);return this.lists.forEach((e,t)=>{e.ring.commit(f[t])&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=f[t],e.mesh.visible=f[t]>0,this.counts[e.key]=f[t]}),f[0]+f[1]+f[2]}_lowestGround(e,t){let n=this.elevSize,r=this.elev,i=(n-1)/(2*Y),a=Math.max(0,Math.min(n-2,Math.floor((e+Y)*i))),o=Math.max(0,Math.min(n-2,Math.floor((t+Y)*i)))*n+a,s=o+n;return Math.min(r[o],r[o+1],r[s],r[s+1])}_lineBlocked(e,t,n,r,i,a){for(let o=1;o<=Xh;o++){let s=o/11;if(this._lowestGround(e+(r-e)*s,n+(a-n)*s)-Zh>t+(i-t)*s)return!0}return!1}_behindRidge(e,t,n,r){let i=e.y1+qh;return this._lineBlocked(t,n,r,e.x-eg,i,e.z-eg)&&this._lineBlocked(t,n,r,e.x+eg,i,e.z-eg)&&this._lineBlocked(t,n,r,e.x-eg,i,e.z+eg)&&this._lineBlocked(t,n,r,e.x+eg,i,e.z+eg)}_visibleTiles(e,t,n,r){let{tiles:i}=this.tiles;i.length>this.order.length&&(this.order=new Uint32Array(i.length*2),this.bucketOf=new Uint8Array(i.length*2),this.sorted=new Uint32Array(i.length*2));let{order:a,bucketOf:o,sorted:s,bucketCounts:c}=this;c.fill(0);let l=0;for(let s=0;s<i.length;s++){let u=i[s];if(u.y1<u.y0)continue;let d=(u.y0+u.y1)/2,f=(u.y1-u.y0)/2,p=Math.sqrt(2*eg*eg+f*f)+qh,m=u.x-e,h=d-t,g=u.z-n,_=Math.sqrt(m*m+h*h+g*g);if(u.viewD=_,u.viewR=p,_-p>r||!om(u.x,d,u.z,p+_*.123+15)||_-p>Yh&&this._behindRidge(u,e,t,n))continue;let v=Math.min(127,Math.floor(_/Qh));a[l]=s,o[l]=v,c[v+1]++,l++}for(let e=1;e<=$h;e++)c[e]+=c[e-1];for(let e=0;e<l;e++)s[c[o[e]]++]=a[e];return l}_fill(e,t,n,r,i,a,o,s){let c=i.farEnd+i.farFade+15,[l,u,d]=this.lists.map(e=>e.ring.write),f=s?-40:i.impEnd,p=s?0:i.steepBoost,m=s?0:o,h=f+i.impFade+15,g=f*(1+p)+i.impFade+15,_=this._visibleTiles(e,t,n,c),{tiles:v}=this.tiles,y=0,b=0,x=0;for(let o=0;o<_;o++){let _=v[this.sorted[o]],S=_.viewD,C=_.viewR,w=Math.max(0,S-C-15),T=(_.y0+_.y1)/2-t,E=(Math.abs(T)+C+15)/Math.max(S-C-15,1)>.35?g:h,D=S<i.coneSplit,O=w>E&&w*r*(1-m)>i.meshEnd;for(let o=6;o>=0;o--){let h=_.layers[o];if(!h||!h.ready||!h.n)continue;let g=pr(o)/256;if(O||!h.floats){let e=Ts(w,i.keepR,a);if(e<=g)continue;let t=mr(o)/256,n=Math.min(h.n,Math.ceil(h.n*((e-g)/(t-g)+Jh))),r=h.start+n;if(D)for(let e=h.start;e<r&&b<u.length;e++)u[b++]=e;else for(let e=h.start;e<r&&x<d.length;e++)d[x++]=e;continue}let{floats:v,words:S}=h;for(let o=0;o<h.n;o++){let g=o*4,_=S[g+3],C=(_&511)*.125,w=v[g],T=v[g+2],E=v[g+1]+C*.5,D=w-e,O=E-t,k=T-n,A=Math.sqrt(D*D+O*O+k*k);if(A>c)continue;let j=(_>>>9&127)*.0625*4;if(!om(w,E,T,C*.75+j+A*.123+15))continue;let M=A+30;if(M*(1-m*rg(Math.max(0,Math.abs(O)-30)/Math.max(M,1)))*r<i.meshEnd)continue;let N=Math.max(0,Math.abs(O)-15)/Math.max(A+15,1),P=(Math.abs(O)+15)/Math.max(A-15,1),F=h.start+o;!s&&A<=f*(1+p*rg(P))+i.impFade+15&&y<l.length&&(l[y++]=F),A>=f*(1+p*rg(N))-Hh-15&&(_>>>24)/256<=Ts(Math.max(0,A-15),i.keepR,a)&&(A<i.coneSplit?b<u.length&&(u[b++]=F):x<d.length&&(d[x++]=F))}}}return[y,b,x]}pushMeshes(e,t,n,r,i,a,o,s,c,l,u){if(u||!c)return 0;let{meshEnd:d,meshFade:f}=c,p=d+f,m=p/(a*(1-l)),h=this.matrix,g=0;for(let c of this.tiles.tiles)if(!(Math.max(Math.abs(c.x-n),Math.abs(c.z-i))-eg>m))for(let u=0;u<7;u++){let _=c.layers[u];if(!_||!_.ready||!_.floats)continue;let{floats:v,words:y}=_;for(let c=0;c<_.n;c++){let u=c*4,_=y[u+3],b=v[u],x=v[u+1],S=v[u+2],C=(_&511)*.125,w=x+C*.5,T=b-n,E=w-r,D=S-i,O=T*T+E*E+D*D;if(O>m*m)continue;let k=Math.sqrt(O),A=rg(Math.abs(E)/Math.max(k,1)),j=k*(1-l*A)*a;if(j>=p)continue;let M=(_>>>9&127)*.0625;if(!om(b,w,S,C*.6+M*1.45+.6))continue;let N=E>0?Math.min(1,Math.max(0,(Math.hypot(T,D)-Wh)/8)):1,P=k*a/(1-(l>0?Uh:0)*A*N*N*(3-2*N)),F=_>>>16&3,I=M/this.rMax[F],ee=C/Cn,L=hr(y[u],y[u+2])*(Math.PI/32),R=Math.cos(L),z=Math.sin(L);h[0]=R*I,h[2]=-z*I,h[5]=ee,h[8]=z*I,h[10]=R*I,h[12]=b,h[13]=x,h[14]=S,h[15]=1;let te=(_>>>18&63)/63;if(P<o+s&&e[F].push(h,0,te,P<=o?1:1-(P-o)/s,F),P>=o){let e=1;P<o+s?e=-(1-(P-o)/s):j>d&&(e=1-(j-d)/f),t[F].push(h,0,te,e,F)}g++}}return g}writeShadows(e,t,n,r,i,a,o,s,c){let l=i;for(let i of this.tiles.tiles)if(!(Math.max(Math.abs(i.x-o),Math.abs(i.z-c))-eg>Gh))for(let u=0;u<7;u++){let d=i.layers[u];if(!d||!d.ready||!d.floats||!d.grounds)continue;let{floats:f,words:p,grounds:m,slopes:h}=d;for(let i=0;i<d.n;i++){if(l>=a)return l;let u=f[i*4],d=f[i*4+2],g=p[i*4+3],_=m[i],v=u-o,y=_-s,b=d-c,x=v*v+y*y+b*b;if(x>6400)continue;let S=g>>>16&3,C=(g>>>9&127)*.0625,w=(g&511)*.125,T=3.15*C/this.rMax[S],E=12.6*w/Cn;if(!om(u,_,d,T*1.6+Math.min(E*1.75,22)+2))continue;let D=Math.sqrt(x),O=h[i*2]/Kh,k=h[i*2+1]/Kh,A=1/Math.sqrt(O*O+1+k*k);e[l*3]=u,e[l*3+1]=_,e[l*3+2]=d,t[l*3]=-O*A,t[l*3+1]=A,t[l*3+2]=-k*A,n[l*4]=T,n[l*4+1]=E,n[l*4+2]=.85*(D<Gh*.75?1:(Gh-D)/(Gh*.25)),n[l*4+3]=0,r[l]=(g>>>18&63)/63,l++}}return l}total(){return this.counts.billboards+this.counts.near+this.counts.far}},ag=16,og=3,sg=.86,cg=.34,lg=[2,6],ug=[13,25],dg=[22,33],fg=[10,24],pg=[[.88,.22],[.6,.16],[.54,.14],[.7,.2]],mg=.016,hg=1.12,gg=3,_g=.66,vg=.66,yg=18,bg=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function xg(e,t){let n=e*mg,r=t*mg,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=bg(i,a),d=bg(i+1,a),f=bg(i,a+1),p=bg(i+1,a+1);return(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l}function Sg(e,t,n,r){let i=Math.ceil(2*r/ag),a=new Uint8Array(i*i),o=e=>Math.max(0,Math.min(i-1,Math.floor((e+r)/ag)));for(let r=0;r<n;r++)a[o(e[r*t+2])*i+o(e[r*t])]=1;let s=new Int32Array((i+1)*(i+1));for(let e=0;e<i;e++){let t=0;for(let n=0;n<i;n++)t+=a[e*i+n],s[(e+1)*(i+1)+n+1]=s[e*(i+1)+n+1]+t}let c=(e,t,n,r)=>{let a=Math.max(0,e),o=Math.min(i,t),c=Math.max(0,n),l=Math.min(i,r);return o<=a||l<=c?0:(s[l*(i+1)+o]-s[c*(i+1)+o]-s[l*(i+1)+a]+s[c*(i+1)+a])/((t-e)*(r-n))},l=og,u=new Float32Array(n);for(let r=0;r<n;r++){let n=o(e[r*t]),i=o(e[r*t+2]),a=Math.min(c(n-l,n,i-l,i+l+1),c(n+1,n+l+1,i-l,i+l+1),c(n-l,n+l+1,i-l,i),c(n-l,n+l+1,i+1,i+l+1));u[r]=Ii(sg,cg,a)}return u}function Cg(e,t,n,r){let i=.12+.4*t+.08*n,a=r?.11+.04*n:0,o=.15*(1-t)*(1-.75*n);return e<i?0:e<i+a?3:e<i+a+o?2:1}var wg=(e,t)=>e[0]+(e[1]-e[0])*t;function Tg(e,t,n){return e===0?wg(lg,t**1.25):e===2?wg(dg,t):e===3?wg(fg,t):wg(ug,.62*t+.38*n)}function Eg({matrices:e,ground:t,stride:n,count:r,coreHalf:i,keepAdult:a}){let o=Sg(t,n,r,i),s=new Uint8Array(r),c=new Set(a);for(let i=0;i<r;i++){let r=i*n,a=i*16,l=t[r],u=t[r+1],d=t[r+2],f=t[r+8],p=bg(f*917.3+i*.013,l*.37),m=bg(f*411.9-i*.007,d*.53),h=bg(d*.71+f*53.1,l*.29+i*.003),g=o[i],_=Ii(2520,2840,u),v=.75*(t[r+6]/3.15),y=c.has(i)?1:Cg(p,g,_,v<=_g);s[i]=y;let b=1-.46*_,x=xg(l,d),S=.82+.36*x,C=y===0?Tg(y,m,x):Tg(y,m,x)*b*S,w=Math.max(C,v*gg),T=Na[y].rMax,E=pg[y][0]+h*pg[y][1],D=w/Cn,O=D*E;O=y===3?Math.max(O*.7,v*vg/Na[y].trunk):Math.max(O,v*hg/T);let k=Math.hypot(e[a],e[a+1],e[a+2]),A=Math.hypot(e[a+4],e[a+5],e[a+6]),j=O/k,M=D/A;for(let t of[0,1,2])e[a+t]*=j,e[a+4+t]*=M,e[a+8+t]*=j;let N=u-e[a+13];e[a+13]=u-N*Math.min(1,w/yg)}return{looks:s,edge:o}}var Dg=36e4,Og=5900,kg=20261122,Ag=.03,jg=.022,Mg=.012,Ng=1400;async function Pg(){try{let e=await fetch(I.forestMaskUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await createImageBitmap(await e.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),n=new OffscreenCanvas(t.width,t.height).getContext(`2d`,{willReadFrequently:!0});n.drawImage(t,0,0);let r=n.getImageData(0,0,t.width,t.height).data,i=new Uint8Array(t.width*t.height);for(let e=0;e<i.length;e++)i[e]=r[e*4];let a=t.width;return t.close(),{size:a,data:i}}catch(e){return console.error(`Forest mask failed to load, falling back to elevation and aspect only`,e),null}}var Fg=await Pg();function Ig(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Lg=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Rg(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function zg(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Rg(n,r),l=Rg(n+1,r),u=Rg(n,r+1),d=Rg(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function Bg(e,t){let n=2*J/t,r=new Float32Array(t*t).fill(1e6);for(let i of e)for(let e=0;e+1<i.points.length;e++){let[a,o]=i.points[e],[s,c]=i.points[e+1],l=Math.max(1,Math.ceil(Math.hypot(s-a,c-o)/(n*.5)));for(let e=0;e<=l;e++){let i=e/l,u=Math.floor((a+(s-a)*i+J)/n),d=Math.floor((o+(c-o)*i+J)/n);u>=0&&d>=0&&u<t&&d<t&&(r[d*t+u]=0)}}let i=n,a=n*Math.SQRT2;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let o=e*t+n,s=r[o];n>0&&(s=Math.min(s,r[o-1]+i)),e>0&&(s=Math.min(s,r[o-t]+i),n>0&&(s=Math.min(s,r[o-t-1]+a)),n+1<t&&(s=Math.min(s,r[o-t+1]+a))),r[o]=s}for(let e=t-1;e>=0;e--)for(let n=t-1;n>=0;n--){let o=e*t+n,s=r[o];n+1<t&&(s=Math.min(s,r[o+1]+i)),e+1<t&&(s=Math.min(s,r[o+t]+i),n+1<t&&(s=Math.min(s,r[o+t+1]+a)),n>0&&(s=Math.min(s,r[o+t-1]+a))),r[o]=s}return{field:r,n:t,cell:n}}function Vg(e){return e<55?Ag:e<170?Ag+-.008*((e-55)/115):e<Ng?jg+-.009999999999999998*((e-170)/1230):Mg}function Hg(e,t,n=t,r=null){let i=Ig(kg),a=e.meta.resort?e.meta.resort.pistes:[],o=(e.meta.resort?.pisteAreas??[]).map(e=>({points:[...e.points,e.points[0]]})),s=Bg([...a,...o],512),c=Fg?Fg.size:1024,l=2*J/c,u=l*l,d=e.coreElev,f=e.coreSize,p=2*J/(f-1),m=(e,t)=>s.field[Math.floor((t+J)/s.cell)*s.n+Math.floor((e+J)/s.cell)],h=new Uint32Array((c+1)*(c+1));if(Fg)for(let e=0;e<c;e++){let t=0;for(let n=0;n<c;n++)t+=Fg.data[e*c+n],h[(e+1)*(c+1)+n+1]=h[e*(c+1)+n+1]+t}let g=(e,t,n)=>{let r=Math.max(0,e-n),i=Math.min(c,e+n+1),a=Math.max(0,t-n),o=Math.min(c,t+n+1);return(h[o*(c+1)+i]-h[a*(c+1)+i]-h[o*(c+1)+r]+h[a*(c+1)+r])/((i-r)*(o-a)*255)},_=new Float32Array(c*c),v=new Float32Array(c*c),y=0,b=0;for(let e=0;e<c;e++){let t=-J+(e+.5)*l;if(Math.abs(t)>Og)continue;let n=Math.min(f-2,Math.max(1,Math.round((t+J)/p)));for(let r=0;r<c;r++){let i=-J+(r+.5)*l;if(Math.abs(i)>Og)continue;let a=Math.min(f-2,Math.max(1,Math.round((i+J)/p))),o=n*f+a,s=d[o];if(s<1750||s>2985)continue;let h=(d[o+1]-d[o-1])/(2*p),x=(d[o+f]-d[o-f])/(2*p),S=h*h+x*x;if(S>.76)continue;let C=Lg(.06,.42,-x/Math.sqrt(1+S)),w=m(i,t),T;Fg?(T=Lg(.12,.62,Fg.data[e*c+r]/255),!I.bareSlopes&&w<45&&s<2800&&(T=Math.max(T,Lg(.08,.4,g(r,e,3))*(1-Lg(25,45,w)*.6)))):T=(1-C)*(1-Lg(2500,2800,s));let E=1-.93*Lg(2540,2900,s),D=Lg(.46,.72,zg(i*.0068+3.1,t*.0068-1.7)),O=Lg(2480,2760,s),k=1-O+O*D*2.3,A=T*E*k*(1-.74*C),j=(I.bareSlopes?0:42e-5)*(1-T)*(1-C)*Lg(.6,.8,zg(i*.011-5.3,t*.011+2.2))*(1-Lg(2820,2950,s)),M=u*Math.max(0,Vg(w)-Mg)*A,N=u*(Mg*A+j);_[e*c+r]=M,v[e*c+r]=N,y+=M,b+=N}}let x=Math.min(1,Math.max(0,Dg*.97-y)/Math.max(1,b)),S=new Float32Array(Dg*16),C=new Float32Array(Dg),w=new Float32Array(Dg*10),T=[],E=new Bt,D=0;for(let n=0;n<c&&D<Dg;n++)for(let r=0;r<c&&D<Dg;r++){let a=n*c+r,o=_[a]+v[a]*x;if(o<=0)continue;let s=Math.floor(o);if(i()<o-s&&s++,!s)continue;let u=Math.ceil(Math.sqrt(s));for(let a=0;a<s&&D<Dg;a++){let s=-J+(r+(a%u+i())/u)*l,c=-J+(n+(Math.floor(a/u)+i())/u)*l,d=i(),f=i(),p=i()*Math.PI*2,h=i(),g=(i()-.5)*.03,_=(i()-.5)*.03,v=i(),y=e.sampleTerrain(s,c);if(y.slopeDeg>41)continue;let b=Ht.clamp((2980-y.rawY)/560,.56,1.3),x=(.82+d*.46)*b**.55,O=(.92+f*f*.92)*b;if(!t(s,c,2.4+1.5*x))continue;let k=.62+Math.max(0,y.slopeDeg-16)*.032,A=y.y-k*x;E.position.set(s,A,c),E.rotation.set(g,p,_),E.scale.set(x,O,x),E.updateMatrix(),E.matrix.toArray(S,D*16),C[D]=h;let j=m(s,c),M=D*10;w[M]=s,w[M+1]=y.y,w[M+2]=c,w[M+3]=y.nx,w[M+4]=y.ny,w[M+5]=y.nz,w[M+6]=3.15*x,w[M+7]=12.6*O,w[M+8]=v,w[M+9]=+(o<.16),j<62&&T.length<130&&T.push({index:D,x:s,y:A,z:c,sc:x,hScale:O,yaw:p,tint:h}),D++}}let O=S.slice(0,D*16),k=w.slice(0,D*10),{looks:A,edge:j}=Eg({matrices:O,ground:k,stride:10,count:D,coreHalf:J,keepAdult:T.map(e=>e.index)});for(let e of T){let t=e.index*16;e.y=O[t+13],e.sc=Math.hypot(O[t],O[t+1],O[t+2]),e.hScale=Math.hypot(O[t+4],O[t+5],O[t+6])}let M=Ro({terrainData:e,pistes:a,isClear:t,ground:k,stride:10,count:D,edge:j}),N=Fg?ao({terrainData:e,mask:Fg,ground:k,stride:10,count:D,isClear:t,isFarFromResort:n}):null,P={count:D,stand:N,matrices:O,tints:C.slice(0,D),ground:k,looks:A,understory:M,heroTrees:T};return r?ns(P,10,r):P}var Ug=46,Wg=14,Gg=135,Kg=3400,qg=30,Jg=6500,Yg=900,Xg=1050,Zg=250,Qg=12e3,$g=36,e_=.9986,t_=8,n_=.056,r_=1024,i_=80,a_=160,o_=10,s_=85e4,c_=56e4,l_=165,u_=760,d_=1.3;function f_(e,t,n){let r=new qe,i,a=new Promise(e=>{i=e}),o=r.load(`./assets/spruce/${e}`,()=>i(!0),void 0,t=>{console.error(`Failed to load spruce texture ${e}`,t),i(!1)});return o.wrapS=Lt,o.wrapT=Lt,o.colorSpace=t?Ke:``,o.minFilter=bt,o.magFilter=St,o.anisotropy=n,{tex:o,ready:a}}function p_({matrices:e,tints:t,ground:n,looks:r,stand:i=null,farTiles:a=null,sharedUniforms:o,terrainTextures:s,coreHalf:c,elevation:l=null,elevationSize:u=0}){let d=t.length,f=new It;f.visible=!1;let p={needleAlbedo:f_(`needles_albedo.webp`,!0,4),needleNormal:f_(`needles_normal.webp`,!1,2),barkAlbedo:f_(`bark_albedo.webp`,!0,4),barkNormal:f_(`bark_normal.webp`,!1,2)},m={};for(let e in p)m[e]=p[e].tex;let h=!1;Promise.all(Object.values(p).map(e=>e.ready)).then(e=>{h=e.every(Boolean)});let g=Rm({sharedUniforms:o,terrainTextures:s,textures:m,coreHalf:c,lodRanges:{midEnd:Gg,midFade:qg,farEnd:Jg,farFade:Yg}}),_=Na.map((e,t)=>Ua(t)),v=e=>Math.min(159,Math.max(0,Math.floor((e+c)/i_))),y=(e,t)=>((t>>4)*o_+(e>>4))*256+(t&15)*16+(e&15),b=25601,x=$m({count:d,stride:10,cells:b,standCount:i?i.count:0,standCells:i?i.cellStart.length:0,standBlocks:vh*vh,standRowTrees:_h}),S=e=>x?x.floats(e):new Float32Array(e),C=e=>x?x.int32s(e):new Int32Array(e),w=C(b),T=new Int32Array(d);for(let t=0;t<d;t++)T[t]=y(v(e[t*16+12]),v(e[t*16+14])),w[T[t]+1]++;for(let e=1;e<w.length;e++)w[e]+=w[e-1];let E=w.slice(),D=new Int32Array(d);for(let e=0;e<d;e++)D[E[T[e]]++]=e;let O=Math.max(1,Math.ceil(d/512)),k=S((x?O*512:d)*16),j=S(d*3+12),M=S((d+4)*4),N=S(d*10),P=x?x.bytes(d):new Uint8Array(d),F=new Int32Array(_.length),I=0;for(let i=0;i<d;i++){let a=D[i];k.set(e.subarray(a*16,a*16+16),i*16),N.set(n.subarray(a*10,(a+1)*10),i*10);let o=r[a];P[i]=o,F[o]++,j[i*3]=t[a],j[i*3+1]=a*.61803398875%1,j[i*3+2]=o;let s=i*16,c=Math.hypot(k[s],k[s+1],k[s+2]),l=Math.hypot(k[s+4],k[s+5],k[s+6]),u=.5*l*Cn;N[i*10+6]=_[o].shadowRadius*c,N[i*10+7]=12.6*l,N[i*10+8]=N[i*10+8]%1+Math.round(_[o].trunkRadius*d_*c*100),M[i*4]=k[s+12]+k[s+4]*Cn*.5,M[i*4+1]=k[s+13]+k[s+5]*Cn*.5,M[i*4+2]=k[s+14]+k[s+6]*Cn*.5,M[i*4+3]=Math.hypot(u,_[o].rMax*c*1.45)+.6,N[i*10+9]>.5&&I++}let ee=C(I);for(let e=0,t=0;e<d;e++)N[e*10+9]>.5&&(ee[t++]=e);tm(x?x.ringFloats:null);let L=_.map((e,t)=>new cm(e.near,g.near,Math.min(F[t],500),f)),R=_.map((e,t)=>new cm(e.mid,g.mid,Math.min(F[t],Kg),f)),z=x;if(x){x.bind({cellStart:w,centers:M,render:k,inst:j,variantOf:P,ground:N,sparse:ee,stride:10,grid:a_,chunks:o_,variants:_.length,coreHalf:c,cell:i_,nearEnd:Ug,nearFade:Wg,midEnd:Gg,midFade:qg,shadowDense:l_,shadowSparse:u_,cells:b}),l&&x.setOccluders(l,u,c);let e=e=>e.matrixRing.slots.every(e=>x.owns(e.array))&&e.instRing.slots.every(e=>x.owns(e.array));L.every(e)&&R.every(e)||(z=null)}let te=Wa(),ne=[];for(let e=0;e<100;e++){let t=w[e*256],n=w[(e+1)*256];if(n<=t)continue;let r=new Ut;r.setIndex(te.index),r.setAttribute(`position`,te.attributes.position),r.setAttribute(`uv`,te.attributes.uv),r.setAttribute(`aInst`,new dt(j.subarray(t*3,n*3),3));let i=new it(r,g.impostor,0);i.instanceMatrix=new dt(k.subarray(t*16,n*16),16),i.count=n-t,i.frustumCulled=!1;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0;for(let e=t;e<n;e++){let t=M[e*4+3]*2.2;a=Math.min(a,M[e*4]-t),c=Math.max(c,M[e*4]+t),o=Math.min(o,M[e*4+1]-t),l=Math.max(l,M[e*4+1]+t),s=Math.min(s,M[e*4+2]-t),u=Math.max(u,M[e*4+2]+t)}f.add(i),ne.push({mesh:i,n:n-t,x:(a+c)/2,y:(o+l)/2,z:(s+u)/2,r:.5*Math.hypot(c-a,l-o,u-s)})}let re=z?new dh({kernel:x,render:k,inst:j,count:d,rows:O,material:g.impostorIndexed,quad:te,parent:f}):null,ie=Na.map(e=>e.rMax);i&&z&&z.adoptStand(i,_h,vh,ie);let B=i?new Ih({kernel:z,stand:i,billboardMaterial:g.standImpostor,siteUniforms:g.impostor.uniforms,quad:te,coreHalf:c,rMax:ie,parent:f}):null,ae=a&&B?new ig({tiles:a,coneMaterial:gh(B.coneMaterial,a.texture,c),billboardMaterial:g.farImpostor(a.texture),quad:te,rMax:ie,parent:f}):null,oe={farEnd:Jg,farFade:Yg,keepFrom:1500,keepTo:4200,keepAmount:.7},se={farEnd:Xg,farFade:Zg,keepFrom:220,keepTo:1e3,keepAmount:.65},ce=null,le={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0},ue=1;function de(e,t,n,r){ce.n=0;let i=1308,a=v(e-i),o=v(e+i),s=v(n-i),l=v(n+i);for(let u=s;u<=l;u++){let s=-c+(u+.5)*i_,l=Math.max(0,Math.abs(s-n)-i_*.5);for(let s=a;s<=o;s++){let a=-c+(s+.5)*i_,o=Math.max(0,Math.abs(a-e)-i_*.5);if(o*o+l*l>i*i)continue;let d=y(s,u),f=w[d+1];for(let a=w[d];a<f;a++){let o=a*4,s=M[o],c=M[o+1],l=M[o+2],u=s-e,d=c-t,f=l-n,p=u*u+d*d+f*f;if(p>i*i)continue;let m=Math.sqrt(p),h=Math.min(1,Math.max(0,(m-t_-220)/780));if(j[a*3+1]>(1-.65*h*h*(3-2*h))*ue)continue;let g=Math.abs(d)/Math.max(m,1);m*(1-.62*(g<=.35?0:Math.min(1,(g-.35)/.35)))*r<Gg-t_*r||om(s,c,l,M[o+3]*1.8+m*n_)&&ce.push(k,a,j[a*3],j[a*3+1],j[a*3+2])}}}return ce.n}function fe(e,t,n,r,i){if(!ce){let e=new Ut;e.setIndex(te.index),e.setAttribute(`position`,te.attributes.position),e.setAttribute(`uv`,te.attributes.uv),ce=new cm(e,g.impostor,Math.min(d,Qg),f)}let a=e.matrixWorld.elements,o=-a[8],s=-a[9],c=-a[10],l=t-le.x,u=n-le.y,p=r-le.z;if(l*l+u*u+p*p<$g&&i===le.scale&&o*le.fx+s*le.fy+c*le.fz>e_)return ce.n;Object.assign(le,{x:t,y:n,z:r,fx:o,fy:s,fz:c,scale:i}),ce.begin();let m=de(t,n,r,i);for(let e=0;e<4&&m>=ce.capacity;e++)ue*=.82,m=de(t,n,r,i);return m<ce.capacity*.7&&ue<1&&(ue=Math.min(1,ue*1.04)),ce.end(),ce.n}let pe=!1,me=null,he=!1;function ge(e){let t=performance.now();he||(he=!0,e.domElement.addEventListener(`webglcontextrestored`,()=>{pe=!1})),me&&me.forEach(e=>e.dispose());let n=new xt(r_,r_,{depthBuffer:!0,magFilter:St,minFilter:bt,generateMipmaps:!0}),r=n.clone(),i=new Ft,a=(Ta-wa)*.5,o=new Nt(-Ea,Ea,a,-a,.1,40),s=(wa+Ta)*.5,c=e.getRenderTarget(),l=e.autoClear,u=new G;e.getClearColor(u);let d=e.getClearAlpha();e.autoClear=!1,e.setClearColor(0,0);let p=r_/8,m=r_/_.length;[n,r].forEach((t,n)=>{g.bake.uniforms.uBakeMode.value=n,t.scissorTest=!1,t.viewport.set(0,0,r_,r_),e.setRenderTarget(t),e.clear(!0,!0,!1),t.scissorTest=!0,_.forEach((n,r)=>{let a=new Et(n.near,g.bake);a.frustumCulled=!1,i.add(a);for(let n=0;n<8;n++){let a=n/8*Math.PI*2;o.position.set(Math.sin(a)*20,s,Math.cos(a)*20),o.lookAt(0,s,0),o.updateMatrixWorld(),t.viewport.set(n*p,r*m,p,m),t.scissor.set(n*p,r*m,p,m),e.setRenderTarget(t),e.render(i,o)}i.remove(a)}),t.scissorTest=!1,t.viewport.set(0,0,r_,r_)}),e.setRenderTarget(c),e.autoClear=l,e.setClearColor(u,d),g.impostor.uniforms.uImpAlbedo.value=n.texture,g.impostor.uniforms.uImpNormal.value=r.texture,me=[n,r],pe=!0,f.visible=!0,V.bakeMs=+(performance.now()-t).toFixed(1)}let V={ready:!1,near:0,mid:0,impostor:0,visible:0,triangles:0,lodScale:1,autoScale:1,bakeMs:0};function _e(e){if(!pe)return;let t=e.matrixWorld.elements[12],n=e.matrixWorld.elements[13],r=e.matrixWorld.elements[14],i=V.lodScale*V.autoScale,o=g.impostor.uniforms;o.uLodScale.value=i;let s=We();o.uFarEnd.value=s?Xg:Jg,o.uFarFade.value=s?Zg:Yg;let c=!!(z&&re),l=0,u=o.uFarEnd.value+o.uFarFade.value;for(let e=0;e<ne.length;e++){let i=ne[e],a=u+i.r,o=i.x-t,d=i.y-n,f=i.z-r,p=!c&&!s&&o*o+d*d+f*f<a*a&&om(i.x,i.y,i.z,i.r);i.mesh.visible=p,p&&(l+=i.n)}c?l=re.update(e,t,n,r,i,s,s?se:oe):re&&re.hide(),s&&!c?l=fe(e,t,n,r,i):ce&&(ce.mesh.visible=!1,le.x=1/0),B&&(V.stand=B.update(e,t,n,r,i,s,!!z,!!(c&&re.rebuilt)));let d=z&&B?B.profile.steep*B.steepShare:0;if(ae){let{profile:o,usedDensity:c}=B;a.update(t,r,o,c),V.far=ae.update(e,t,n,r,i,s,o,c,d,!z),B.otherTrees=V.far}for(let e of L)e.begin();for(let e of R)e.begin();let f;if(z)z.setCamera(t,n,r,i,im),f=z.cullMeshes(L,R);else{f=ve(t,n,r,i);for(let e of L)e.plainN=e.n;for(let e of R)e.plainN=e.n;B&&(f+=B.pushMeshesWithoutKernel(L,R,t,n,r,i,Ug,Wg))}ae&&(f+=ae.pushMeshes(L,R,t,n,r,i,Ug,Wg,B.profile,d,B.weak&&!z));let p=0,m=0,h=0,_=0,v=0;for(let e of[L,R])for(let t of e)_+=t.plainN*t.triangles,v+=(t.n-t.plainN)*t.triangles;for(let e of L)p+=e.end(),m+=e.n;for(let e of R)p+=e.end(),h+=e.n;B&&z&&B.noteMeshTriangles(v),_>s_?V.autoScale=Math.min(2.6,V.autoScale*1.06):_<c_&&V.autoScale>1&&(V.autoScale=Math.max(1,V.autoScale*.985)),V.ready=!0,V.near=m,V.mid=h,V.impostor=l,V.visible=f,V.triangles=p+l*2}function ve(e,t,n,r){let i=165/r,a=i*i,o=i/.38,s=o*o,l=v(e-o),u=v(e+o),d=v(n-o),f=v(n+o),p=0;for(let i=d;i<=f;i++){let o=-c+(i+.5)*i_,d=Math.max(0,Math.abs(o-n)-i_*.5-4);for(let o=l;o<=u;o++){let l=-c+(o+.5)*i_,u=Math.max(0,Math.abs(l-e)-i_*.5-4);if(u*u+d*d>s)continue;let f=y(o,i),m=w[f+1];for(let i=w[f];i<m;i++){let o=i*4,c=M[o],l=M[o+1],u=M[o+2],d=c-e,f=l-t,m=u-n,h=d*d+f*f+m*m;if(h>s||h>a&&f*f<.1225*h||!om(c,l,u,M[o+3]))continue;let g=Math.sqrt(h),_=Math.abs(f)/Math.max(g,1),v=g*(1-.62*(_<=.35?0:Math.min(1,(_-.35)/.35)))*r;if(v>=165)continue;p++;let y=P[i],b=j[i*3];if(v<60){let e=v<=Ug?1:1-(v-Ug)/Wg;L[y].push(k,i,b,e,y)}if(v>=Ug){let e=1;v<60?e=-(1-(v-Ug)/Wg):v>Gg&&(e=1-(v-Gg)/qg),R[y].push(k,i,b,e,y)}}}}return p}let ye=(e,t,n,r,i,a,o)=>{let s=e*10,c=N;n[o*3]=c[s],n[o*3+1]=c[s+1],n[o*3+2]=c[s+2],r[o*3]=c[s+3],r[o*3+1]=c[s+4],r[o*3+2]=c[s+5],i[o*4]=c[s+6],i[o*4+1]=c[s+7],i[o*4+2]=.85*t,i[o*4+3]=0,a[o]=c[s+8]},be=e=>{let t=e*10;return N[t+6]*1.6+Math.min(N[t+7]*1.75,22)+2};function xe(e,t,n,r,i,a,o,s,c){if(z&&z.owns(e)&&z.owns(t)&&z.owns(n)&&z.owns(r)){z.setCamera(o,s,c,V.lodScale*V.autoScale,im);let l=z.shadows(e,t,n,r,i,a);return ae?ae.writeShadows(e,t,n,r,l,a,o,s,c):l}let l=i,u=N,d=v(o-l_),f=v(o+l_),p=v(c-l_),m=v(c+l_);for(let i=p;i<=m;i++)for(let p=d;p<=f;p++){let d=y(p,i),f=w[d+1];for(let i=w[d];i<f&&l<a;i++){let a=i*10;if(u[a+9]>.5)continue;let d=u[a]-o,f=u[a+1]-s,p=u[a+2]-c,m=d*d+f*f+p*p;if(m>27225||!om(u[a],u[a+1],u[a+2],be(i)))continue;let h=Math.sqrt(m);ye(i,h<l_*.75?1:(l_-h)/(l_*.25),e,t,n,r,l++)}}for(let i=0;i<ee.length&&l<a;i++){let a=ee[i],d=a*10,f=u[d]-o,p=u[d+1]-s,m=u[d+2]-c,h=f*f+p*p+m*m;if(h>u_*u_||!om(u[d],u[d+1],u[d+2],be(a)))continue;let g=Math.sqrt(h);ye(a,g<u_*.75?1:(u_-g)/(u_*.25),e,t,n,r,l++)}return ae?ae.writeShadows(e,t,n,r,l,a,o,s,c):l}return V.kernel=z?`wasm`:`js`,a&&(V.farTiles=a.stats),{group:f,stats:V,materials:g,prepare(e){B&&(B.weak=A(e.getContext())),ae&&a.prepare(e,B.weak),!pe&&h&&ge(e)},cull:_e,writeShadows:xe}}var m_=`
const float FLOOR_SUN_BLOCK = 0.84; // a closed spruce canopy lets through about a sixth of the direct sun
const vec3 FLOOR_SKY = vec3(0.58, 0.60, 0.64); // crowns hide part of the sky and the bounce from open snow
`,h_=`
#ifndef TERRAIN_OUTER
const float FLOOR_TRAIL_CANOPY = 0.5; // crowns still close over much of a 3 m path
const float FLOOR_STAND_LOD = 4.0; // the mask averaged over about 100 m
const float FLOOR_OUTER_LOD = 2.3; // the same width on the 20 m map beyond the core

// 1 inside the core, 0 where the ground reads only the outer map.
float coreRimFade(vec2 xz) { return 1.0 - smoothstep(CORE_HALF - 450.0, CORE_HALF - 30.0, max(abs(xz.x), abs(xz.y))); }

// A few forest pixels inside a clearing are not a stand: no trees grow there, so they cast no canopy shade.
float canopyShare(vec2 xz, float forest) {
  float rim = coreRimFade(xz);
  float around = rim > 0.0 ? textureLod(uSatCore, (xz + CORE_HALF) / (2.0 * CORE_HALF), FLOOR_STAND_LOD).g : 0.0;
  if (rim < 1.0) around = mix(textureLod(uSatOuter, (xz + OUTER_HALF) / (2.0 * OUTER_HALF), FLOOR_OUTER_LOD).g, around, rim);
  return smoothstep(0.10, 0.80, forest) * smoothstep(0.10, 0.32, around);
}

// Runs are cut through the stand, so they get no canopy shade even where the 10 m mask says forest.
float canopyOverRun(float sdf, float path) { return max(smoothstep(-1.4, 3.5, sdf), path * FLOOR_TRAIL_CANOPY); }
#endif
`,g_=1;function __(){let e=new URLSearchParams(window.location.search).get(`forestfloor`);return e===null?g_:Number(e===`1`)}var v_=`
// x = signed distance to the drawn run edge, y = how much the cell belongs to a narrow forest path.
vec2 drawnPiste(vec2 xz) {
  vec2 cell = (xz + uPisteHalf) / (2.0 * uPisteHalf) * (uPisteSize - 1.0);
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x > uPisteSize - 1.0 || cell.y > uPisteSize - 1.0) return vec2(uPisteRange, 0.0);
  ivec2 a = ivec2(floor(cell));
  ivec2 b = min(a + 1, ivec2(int(uPisteSize) - 1));
  vec2 f = cell - vec2(a);
  vec4 t00 = texelFetch(uPisteTex, a, 0);
  vec4 t10 = texelFetch(uPisteTex, ivec2(b.x, a.y), 0);
  vec4 t01 = texelFetch(uPisteTex, ivec2(a.x, b.y), 0);
  vec4 t11 = texelFetch(uPisteTex, b, 0);
  vec3 c00 = vec3((t00.r * 255.0 * 256.0 + t00.g * 255.0) / 65535.0, t00.b, 0.0);
  vec3 c10 = vec3((t10.r * 255.0 * 256.0 + t10.g * 255.0) / 65535.0, t10.b, 0.0);
  vec3 c01 = vec3((t01.r * 255.0 * 256.0 + t01.g * 255.0) / 65535.0, t01.b, 0.0);
  vec3 c11 = vec3((t11.r * 255.0 * 256.0 + t11.g * 255.0) / 65535.0, t11.b, 0.0);
  vec3 v = mix(mix(c00, c10, f.x), mix(c01, c11, f.x), f.y);
  return vec2((v.x - 0.5) * uPisteRange, v.y);
}

float pisteCover(float sdf) { return 1.0 - smoothstep(-1.4, 1.2, sdf); }

// A path is narrow by definition: deep inside a wide run or a station apron the snow stays machine-clean.
float forestPath(vec2 here) { return here.y * smoothstep(-5.0, -2.5, here.x); }
`,y_=`
struct Marks { float depth, berm, ice, sunOcclusion; vec2 gradient; };
struct Slab { float crown, rim, bed, debris; };
struct Piste { float mask, edge, band, corduroy, trail, sdf; vec2 gradient; };

#ifndef TERRAIN_OUTER
bool insideCascade(vec2 uv) { return uv.x > 0.01 && uv.x < 0.99 && uv.y > 0.01 && uv.y < 0.99; }
float cascadeFade(vec2 uv, float margin) {
  return smoothstep(0.01, margin, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
}

#ifndef TERRAIN_LOW
vec2 trackSlope(sampler2D tex, vec2 uv, float res, float span, float bermHeight, float grooveDepth) {
  float du = 1.15 / max(512.0, res);
  vec4 e = texture2D(tex, uv + vec2(du, 0.0));
  vec4 w = texture2D(tex, uv - vec2(du, 0.0));
  vec4 s = texture2D(tex, uv + vec2(0.0, du));
  vec4 n = texture2D(tex, uv - vec2(0.0, du));
  vec2 rise = vec2((e.g - w.g), (s.g - n.g)) * bermHeight - vec2((e.r - w.r), (s.r - n.r)) * grooveDepth;
  return rise / (2.0 * du * span);
}
#endif

// Near cascade holds individual ski lines, the macro cascade keeps the whole descent visible behind the skier.
Marks readMarks(vec2 xz, vec3 sunDir) {
  Marks m = Marks(0.0, 0.0, 0.0, 1.0, vec2(0.0));
  vec2 uv = (xz - uTrackOrigin) / uTrackSpan + 0.5;
  float nearWeight = 0.0;
  if (insideCascade(uv)) {
    nearWeight = cascadeFade(uv, 0.11);
    vec4 t = texture2D(uTrackTex, uv);
    m.depth = t.r * nearWeight;
    m.berm = t.g * nearWeight;
    m.ice = t.b * nearWeight;
    #ifndef TERRAIN_LOW
    if (t.a > 0.004) {
      m.gradient = trackSlope(uTrackTex, uv, uTrackRes, uTrackSpan, 0.16, 0.44) * 2.2 * nearWeight;
      vec2 toSun = normalize(sunDir.xz + vec2(1e-4)) * (0.28 / uTrackSpan);
      vec4 rim = texture2D(uTrackTex, clamp(uv + toSun, 0.005, 0.995));
      float rise = (rim.g * 0.22 - rim.r * 0.28) - (t.g * 0.22 - t.r * 0.34);
      m.sunOcclusion = 1.0 - smoothstep(0.02, 0.24, rise) * 0.65 * nearWeight;
    }
    #endif
  }
  if (nearWeight < 0.99) {
    vec2 macroUv = (xz - uMacroTrackOrigin) / uMacroTrackSpan + 0.5;
    if (insideCascade(macroUv)) {
      float w = (1.0 - nearWeight) * cascadeFade(macroUv, 0.09);
      vec4 t = texture2D(uMacroTrackTex, macroUv);
      if (t.a > 0.004) {
        m.depth += t.r * w * 0.92;
        m.berm += t.g * w * 0.85;
        m.ice += t.b * w * 0.78;
        #ifndef TERRAIN_LOW
        m.gradient += trackSlope(uMacroTrackTex, macroUv, uMacroTrackRes, uMacroTrackSpan, 0.14, 0.42) * 2.8 * w;
        #endif
      }
    }
  }
  return m;
}

Slab readSlab(vec2 xz) {
  Slab s = Slab(0.0, 0.0, 0.0, 0.0);
  if (uAvyActive <= 0.01) return s;
  vec2 rel = xz - uAvyOrigin;
  float along = dot(rel, uAvyDir);
  float across = dot(rel, vec2(-uAvyDir.y, uAvyDir.x));
  float width = 1.0 - smoothstep(uAvyWidth * 0.62, uAvyWidth * 1.08, abs(across));
  if (width <= 0.01) return s;
  float jag = (noise4(xz * 0.095).r - 0.5) * 7.5 + sin(across * 0.24) * 3.4 + (noise4(xz * 0.26).g - 0.5) * 2.2;
  float fromCrown = along - jag;
  float strength = width * uAvyActive;
  s.crown = smoothstep(-0.3, 0.6, fromCrown) * (1.0 - smoothstep(1.2, 4.2, fromCrown)) * strength;
  s.rim = smoothstep(-2.4, -0.3, fromCrown) * (1.0 - smoothstep(-0.1, 0.8, fromCrown)) * strength;
  s.bed = smoothstep(0.6, 4.0, fromCrown) * (1.0 - smoothstep(uAvyFront - 8.0, uAvyFront + 2.0, along)) * strength;
  vec2 blockP = vec2(across * 0.42, (along - uAvyFront * 0.4) * 0.35);
  s.debris = smoothstep(0.54, 0.78, noise4(blockP).b) * s.bed;
  return s;
}

${v_}

#ifndef TERRAIN_LOW
// Groomer passes and corduroy follow the run edge; the distance field folds along the middle of a run.
void addGroomerLines(inout Piste p, vec2 xz, float sdf) {
  vec2 rise = vec2(drawnPiste(xz + vec2(1.4, 0.0)).x - sdf, drawnPiste(xz + vec2(0.0, 1.4)).x - sdf);
  vec2 across = normalize(rise + vec2(1e-5));
  float unfolded = smoothstep(0.50, 0.92, length(rise) / 1.4);
  float pass = sdf / 3.6;
  p.band = (hash12(vec2(mod(floor(pass), 64.0), 3.7)) - 0.5) * unfolded * (1.0 - smoothstep(420.0, 1500.0, vDist));
  float phase = sdf * 6.2831853 / 0.105;
  // A groomer never fits on a 3 m forest path, so paths get no corduroy.
  // Ridges closer than about six pixels apart beat against the pixel grid into chevrons, so they fade out first.
  float cordFade = (1.0 - smoothstep(7.0, 30.0, vDist)) * unfolded * (1.0 - smoothstep(0.45, 1.05, fwidth(phase))) * (1.0 - smoothstep(0.2, 0.7, p.trail));
  if (cordFade > 0.0) {
    p.corduroy = sin(phase) * cordFade;
    p.gradient = across * cos(phase) * 0.130 * cordFade * p.mask;
  }
  float seam = 1.0 - smoothstep(0.0, 0.05, min(fract(pass), 1.0 - fract(pass)));
  p.gradient += across * seam * 0.055 * sign(fract(pass) - 0.5) * p.mask * unfolded * (1.0 - smoothstep(40.0, 180.0, vDist));
}
#endif

Piste readPiste(vec2 xz) {
  Piste p = Piste(0.0, 0.0, 0.0, 0.0, 0.0, 1000.0, vec2(0.0));
  if (vDist >= 5200.0) return p;
  vec2 here = drawnPiste(xz);
  p.sdf = here.x;
  p.trail = forestPath(here);
  if (here.x >= 6.0) return p;
  p.mask = pisteCover(here.x);
  p.edge = (1.0 - smoothstep(0.0, 2.8, abs(here.x + 0.5))) * (1.0 - smoothstep(180.0, 900.0, vDist));
  #ifndef TERRAIN_LOW
  if (vDist < 1500.0) addGroomerLines(p, xz, here.x);
  #endif
  return p;
}
#endif
`,b_=`
const float CORE_HALF = ${J.toFixed(1)};
const float OUTER_HALF = ${Y.toFixed(1)};
const float MAX_ELEV = ${on.toFixed(1)};
const float CORE_BLEND_START = ${cn.toFixed(1)};
const float CORE_BLEND_END = ${ln.toFixed(1)};
const float OUTER_CELL_M = ${(2*Y/176).toFixed(6)};

float outerShare(vec2 p) { return smoothstep(CORE_BLEND_START, CORE_BLEND_END, max(abs(p.x), abs(p.y))); }
`,x_=`
float unpackHeight(vec4 t) {
  return ((t.r * 255.0 * 256.0 + t.g * 255.0) / 65535.0) * MAX_ELEV;
}

// Bilinear interpolation after decoding: filtering packed bytes would wrap at every 256th step.
float gridHeight(sampler2D grid, float size, vec2 wxz, float halfSpan) {
  vec2 cell = clamp((wxz + halfSpan) / (2.0 * halfSpan), 0.0, 1.0) * (size - 1.0);
  ivec2 a = ivec2(floor(cell));
  ivec2 b = min(a + 1, ivec2(int(size) - 1));
  vec2 f = fract(cell);
  float h00 = unpackHeight(texelFetch(grid, a, 0));
  float h10 = unpackHeight(texelFetch(grid, ivec2(b.x, a.y), 0));
  float h01 = unpackHeight(texelFetch(grid, ivec2(a.x, b.y), 0));
  float h11 = unpackHeight(texelFetch(grid, b, 0));
  return mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
}

float microRelief(vec2 p, float slopeMag, float powder) {
  float broad = sin(p.x * 0.047 + p.y * 0.029) * cos(p.x * 0.023 - p.y * 0.051);
  float mid = sin(p.x * 0.115 - p.y * 0.088 + 1.3) * cos(p.x * 0.072 + p.y * 0.131 - 0.7);
  float fine = sin(p.x * 0.240 + p.y * 0.195 - 2.1) * sin(p.x * 0.180 - p.y * 0.270 + 0.5);
  float roll = sin((p.x * 0.74 + p.y * 0.67) * 0.082 + broad * 1.4) * 0.68;
  float midSlope = clamp((slopeMag - 0.08) / 0.45, 0.0, 1.0);
  float steep = clamp((slopeMag - 0.78) / 0.45, 0.0, 1.0);
  float snowAmp = (0.55 + 0.45 * powder) * (0.45 + 0.55 * midSlope) * (1.0 - steep * 0.45);
  float rib = steep * (abs(mid) * 1.65 + fine * 0.55);
  return (broad * 1.35 + roll * 0.85 + mid * 0.42 + fine * 0.14) * snowAmp + rib;
}
`,S_=`
float fixedVertexHeight(vec2 wxz) {
  float h = gridHeight(uOuterDem, uOuterSize, wxz, OUTER_HALF);
  // Tucked under the core's rim so the two meshes never fight for depth.
  float edgeDist = max(abs(wxz.x), abs(wxz.y));
  if (edgeDist < CORE_HALF + 80.0) h -= (1.0 - smoothstep(CORE_HALF - 380.0, CORE_HALF + 80.0, edgeDist)) * 22.0;
  return h;
}
`,C_=`
vec4 cubicWeights(float t) {
  float t2 = t * t, t3 = t2 * t;
  return vec4(-0.5 * t3 + t2 - 0.5 * t, 1.5 * t3 - 2.5 * t2 + 1.0, -1.5 * t3 + 2.0 * t2 + 0.5 * t, 0.5 * t3 - 0.5 * t2);
}

vec4 cubicSlopes(float t) {
  float t2 = t * t;
  return vec4(-1.5 * t2 + 2.0 * t - 0.5, 4.5 * t2 - 5.0 * t, -4.5 * t2 + 4.0 * t + 0.5, 1.5 * t2 - t);
}

// x = height, yz = gradient in metres per metre.
vec3 outerCubic(vec2 wxz) {
  vec2 cell = clamp((wxz + OUTER_HALF) / (2.0 * OUTER_HALF), 0.0, 1.0) * (uOuterSize - 1.0);
  ivec2 base = ivec2(min(floor(cell), vec2(uOuterSize - 2.0)));
  vec2 t = cell - vec2(base);
  vec4 wx = cubicWeights(t.x), sx = cubicSlopes(t.x), wz = cubicWeights(t.y), sz = cubicSlopes(t.y);
  int last = int(uOuterSize) - 1;
  vec3 sum = vec3(0.0);
  for (int j = 0; j < 4; j++) {
    int row = clamp(base.y + j - 1, 0, last);
    vec4 line;
    for (int i = 0; i < 4; i++) line[i] = unpackHeight(texelFetch(uOuterDem, ivec2(clamp(base.x + i - 1, 0, last), row), 0));
    float across = dot(line, wx);
    sum += vec3(across * wz[j], dot(line, sx) * wz[j], across * sz[j]);
  }
  return vec3(sum.x, sum.yz / (2.0 * OUTER_HALF / (uOuterSize - 1.0)));
}

float ridgeSharpen(vec2 p, float slopeMag) {
  if (slopeMag <= 0.72) return 0.0;
  float weight = clamp((slopeMag - 0.72) / 0.55, 0.0, 1.0);
  float crest = 1.0 - abs(sin(p.x * 0.019 + p.y * 0.014) * cos(p.x * 0.012 - p.y * 0.023));
  return (crest - 0.5) * 4.5 * weight;
}

float mesoRelief(vec2 p, float slopeMag) {
  vec2 q = p + vec2(sin(p.x * 0.0061 + p.y * 0.0043), cos(p.x * 0.0038 - p.y * 0.0069)) * 34.0;
  float swell = sin(q.x * 0.0137 + q.y * 0.0211 + 0.4) * cos(q.x * 0.0193 - q.y * 0.0119 - 1.1);
  float fold = sin(q.x * 0.0331 - q.y * 0.0259 + 2.2) * cos(q.x * 0.0247 + q.y * 0.0373 - 0.6);
  float knoll = sin(q.x * 0.0727 + q.y * 0.0541 + 1.7) * sin(q.x * 0.0599 - q.y * 0.0833 + 0.9);
  float rib = 0.55 - sqrt(fold * fold + 0.02);
  return (swell * 2.4 + rib * 2.2 + knoll * 0.55) * (0.4 + 0.6 * clamp(slopeMag / 0.55, 0.0, 1.0));
}

float outerGround(vec2 wxz, vec3 cubic) {
  float slopeMag = length(cubic.yz);
  return cubic.x + microRelief(wxz, slopeMag, 0.5) + ridgeSharpen(wxz, slopeMag) + mesoRelief(wxz, slopeMag);
}

// The surface of the fixed mesh between its vertices, with the same diagonal as its index buffer.
float fixedMeshHeight(vec2 wxz) {
  vec2 grid = (wxz + OUTER_HALF) / OUTER_CELL_M;
  vec2 c = floor(grid), f = grid - c;
  vec2 corner = -OUTER_HALF + c * OUTER_CELL_M;
  float h10 = fixedVertexHeight(corner + vec2(OUTER_CELL_M, 0.0));
  float h01 = fixedVertexHeight(corner + vec2(0.0, OUTER_CELL_M));
  if (f.x + f.y < 1.0) {
    float h00 = fixedVertexHeight(corner);
    return h00 + f.x * (h10 - h00) + f.y * (h01 - h00);
  }
  float h11 = fixedVertexHeight(corner + vec2(OUTER_CELL_M));
  return h11 + (1.0 - f.x) * (h01 - h11) + (1.0 - f.y) * (h10 - h11);
}
`,w_=`
vec2 mesoGradient(vec2 p, float slopeMag) {
  float wa = p.x * 0.0061 + p.y * 0.0043, wb = p.x * 0.0038 - p.y * 0.0069;
  vec2 q = p + vec2(sin(wa), cos(wb)) * 34.0;
  vec2 warpX = vec2(0.0061, 0.0043) * cos(wa) * 34.0;
  vec2 warpZ = -vec2(0.0038, -0.0069) * sin(wb) * 34.0;

  float a1 = q.x * 0.0137 + q.y * 0.0211 + 0.4, b1 = q.x * 0.0193 - q.y * 0.0119 - 1.1;
  vec2 dSwell = vec2(0.0137, 0.0211) * cos(a1) * cos(b1) - vec2(0.0193, -0.0119) * sin(a1) * sin(b1);
  float a2 = q.x * 0.0331 - q.y * 0.0259 + 2.2, b2 = q.x * 0.0247 + q.y * 0.0373 - 0.6;
  float fold = sin(a2) * cos(b2);
  vec2 dFold = vec2(0.0331, -0.0259) * cos(a2) * cos(b2) - vec2(0.0247, 0.0373) * sin(a2) * sin(b2);
  vec2 dRib = -dFold * fold / sqrt(fold * fold + 0.02);
  float a3 = q.x * 0.0727 + q.y * 0.0541 + 1.7, b3 = q.x * 0.0599 - q.y * 0.0833 + 0.9;
  vec2 dKnoll = vec2(0.0727, 0.0541) * cos(a3) * sin(b3) + vec2(0.0599, -0.0833) * sin(a3) * cos(b3);

  vec2 g = dSwell * 2.4 + dRib * 2.2 + dKnoll * 0.55;
  return (g + g.x * warpX + g.y * warpZ) * (0.4 + 0.6 * clamp(slopeMag / 0.55, 0.0, 1.0));
}
`,T_=120,E_=2,D_=36,O_=.9995,k_=32,A_=12.6,j_=22,M_=e=>e<0?0:e>1?1:e;function N_({matrices:e,ground:t,stride:n,looks:r,count:i,coreHalf:a}){let o=Math.ceil(2*a/k_),s=e=>Math.max(0,Math.min(o-1,Math.floor((e+a)/k_))),c=new Int32Array(o*o+1),l=new Int32Array(i);for(let t=0;t<i;t++)l[t]=s(e[t*16+14])*o+s(e[t*16+12]),c[l[t]+1]++;for(let e=1;e<c.length;e++)c[e]+=c[e-1];let u=c.slice(),d=new Int32Array(i);for(let e=0;e<i;e++)d[u[l[e]]++]=e;let f=new Float32Array(14400),p=new Float32Array(14400),m=new Uint8Array(28800),h=new Xt(m,T_,T_,Ye,yt);h.magFilter=St,h.minFilter=St,h.wrapS=At,h.wrapT=At;let g=new q(0,0,1/240),_={x:1/0,z:0,sx:0,sy:0,sz:0};function v(i,a,o,s,c,l,u){let d=i*16,m=i*n,h=e[d+12],g=e[d+14],_=Ha(r[i])*Math.hypot(e[d],e[d+1],e[d+2]),v=A_*Math.hypot(e[d+4],e[d+5],e[d+6]),y=t[m+4],b=Math.max(.26,t[m+3]*a.x+y*a.y+t[m+5]*a.z),x=v*Math.max(.35,y)/b*o,S=Math.max(_*.6,Math.min(x,v*1.75,j_)),C=_*1.2,w=S+_*.85,T=_*1.2+S*.06,E=Math.abs(s)*Math.max(C,w)+Math.abs(c)*T,D=Math.abs(c)*Math.max(C,w)+Math.abs(s)*T,O=Math.max(0,Math.floor((h-E-l)/E_)),k=Math.min(119,Math.ceil((h+E-l)/E_)),A=Math.max(0,Math.floor((g-D-u)/E_)),j=Math.min(119,Math.ceil((g+D-u)/E_));for(let e=A;e<=j;e++){let t=u+(e+.5)*E_-g;for(let n=O;n<=k;n++){let r=l+(n+.5)*E_-h,i=r*s+t*c,a=Math.abs(-r*c+t*s),o=a*a+i*i,u=_*1.1;if(o<u*u){let t=1-Math.sqrt(o)/u;p[e*T_+n]+=t*t*.84}if(i>-_*.3&&i<w){let t=M_(i/S),r=_*(.68-.58*t)+_*(.14+t*.26)*.3,o=_*(.14+t*.26)+.2,s=M_((r+o-a)/(2*o));f[e*T_+n]+=s*M_(1.2-t*.28)*M_((w-i)/(_*.85+.4))}}}}function y(e,t,n){let r=e-_.x,i=t-_.z,a=n.x*_.sx+n.y*_.sy+n.z*_.sz>O_;if(r*r+i*i<D_&&a)return;Object.assign(_,{x:e,z:t,sx:n.x,sy:n.y,sz:n.z});let l=Math.round(e/E_)*E_,u=Math.round(t/E_)*E_,y=l-120,b=u-120;f.fill(0),p.fill(0);let x=Math.hypot(n.x,n.z),S=x>.001?-n.x/x:1,C=x>.001?-n.z/x:0,w=s(y-28),T=s(y+240+28),E=s(b-28),D=s(b+240+28);for(let e=E;e<=D;e++)for(let t=w;t<=T;t++){let r=c[e*o+t+1];for(let i=c[e*o+t];i<r;i++)v(d[i],n,x,S,C,y,b)}for(let e=0;e<14400;e++)m[e*2]=Math.min(255,Math.round(f[e]/6*255)),m[e*2+1]=Math.min(255,Math.round(p[e]/6*255));g.x=l,g.y=u,h.needsUpdate=!0}return{texture:h,area:g,update:y}}var P_=`
  attribute vec3 aOrigin;
  attribute vec3 aNormal;
  attribute vec4 aMeta; // radius, height, opacity, kind
  attribute float aSeed;
  uniform sampler2D uCoreDem;
  uniform sampler2D uCoreAux1;
  uniform sampler2D uCoreAux2;
  uniform float uCoreSize;
  uniform vec3 uSunDir;
  uniform float uSunElev;
  uniform vec3 uSunColor;
  uniform float uSunIntensity;
  uniform vec3 uShadowSky;
  uniform float uShadowFill;
  uniform vec3 uGroundBounce;
  uniform vec4 uHorizonBlend;
  uniform vec3 uCamPos;
  uniform float uStorm;

  varying vec2 vMeters;
  varying vec4 vParams;
  varying vec3 vLogCast;
  varying vec3 vLogCastCanopy; // the same strength for snow that already lies under a closed canopy
  varying float vLit;
  varying float vSeed;
  varying float vDist;
  varying vec2 vGroundXZ;
  varying float vTrunk;

  uniform sampler2D uOuterDem;
  uniform highp sampler2DArray uOuterFacts;
  uniform float uOuterSize;
  ${b_}
  ${x_}
  ${S_}
  ${C_}
  ${m_}

  float demTexel(vec2 cell) {
    vec4 t = texture2D(uCoreDem, (cell + 0.5) / uCoreSize);
    return ((t.r * 255.0 * 256.0 + t.g * 255.0) / 65535.0) * MAX_ELEV;
  }
  float demHeight(vec2 xz) {
    vec2 g = clamp((xz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0) * (uCoreSize - 1.0);
    vec2 a = floor(g);
    vec2 b = min(a + 1.0, vec2(uCoreSize - 1.0));
    vec2 f = g - a;
    return mix(mix(demTexel(a), demTexel(vec2(b.x, a.y)), f.x),
               mix(demTexel(vec2(a.x, b.y)), demTexel(b), f.x), f.y);
  }
  // The same small relief the terrain adds on top of the DEM, so decals lie on the drawn snow.
  float reliefAt(vec2 p, float slope, float powder) {
    float a = sin(p.x * 0.047 + p.y * 0.029) * cos(p.x * 0.023 - p.y * 0.051);
    float b = sin(p.x * 0.115 - p.y * 0.088 + 1.3) * cos(p.x * 0.072 + p.y * 0.131 - 0.7);
    float c = sin(p.x * 0.240 + p.y * 0.195 - 2.1) * sin(p.x * 0.180 - p.y * 0.270 + 0.5);
    float swell = sin((p.x * 0.74 + p.y * 0.67) * 0.082 + a * 1.4) * 0.68;
    float mid = clamp((slope - 0.08) / 0.45, 0.0, 1.0);
    float steep = clamp((slope - 0.78) / 0.45, 0.0, 1.0);
    float amp = (0.55 + 0.45 * powder) * (0.45 + 0.55 * mid) * (1.0 - steep * 0.45);
    return (a * 1.35 + swell * 0.85 + b * 0.42 + c * 0.14) * amp + steep * (abs(b) * 1.65 + c * 0.55);
  }
  float coreGroundAt(vec2 p) {
    const float e = 8.0;
    float h = demHeight(p);
    vec2 grad = vec2(demHeight(p + vec2(e, 0.0)) - demHeight(p - vec2(e, 0.0)),
                     demHeight(p + vec2(0.0, e)) - demHeight(p - vec2(0.0, e))) / (2.0 * e);
    float slope = length(grad);
    vec4 aux = texture2D(uCoreAux1, clamp((p + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0));
    float y = h + reliefAt(p, slope, aux.r) * aux.a;
    if (slope > 0.72) {
      float rib = 1.0 - abs(sin(p.x * 0.019 + p.y * 0.014) * cos(p.x * 0.012 - p.y * 0.023));
      y += (rib - 0.5) * 4.5 * clamp((slope - 0.72) / 0.55, 0.0, 1.0) * aux.a;
    }
    return y;
  }
  // Past the core the decal lies on the outer ground, the surface the far trees stand on.
  float groundAt(vec2 p) {
    float toOuter = outerShare(p);
    if (toOuter <= 0.0) return coreGroundAt(p);
    float outer = outerGround(p, outerCubic(p));
    return toOuter >= 1.0 ? outer : mix(coreGroundAt(p), outer, toOuter);
  }

  void main() {
    vec3 N = normalize(aNormal);
    vec3 L = normalize(uSunDir);
    float radius = aMeta.x;
    float kind = aMeta.w;

    vec2 originUv = clamp((aOrigin.xz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
    vec3 aux1 = texture2D(uCoreAux1, originUv).rgb;
    vec3 aux2 = texture2D(uCoreAux2, originUv).rgb;
    float originOuter = outerShare(aOrigin.xz);
    if (originOuter > 0.0) {
      vec2 outerUv = (aOrigin.xz + OUTER_HALF) / (2.0 * OUTER_HALF);
      aux1 = mix(aux1, texture(uOuterFacts, vec3(outerUv, 0.0)).rgb, originOuter);
      aux2 = mix(aux2, texture(uOuterFacts, vec3(outerUv, 1.0)).rgb, originOuter);
    }
    float horizon = dot(vec4(aux1.g, aux1.b, aux2.r, aux2.g) * 1.5707963, uHorizonBlend);
    float clearSky = smoothstep(-0.020, 0.044, uSunElev - horizon);
    float ndl = max(0.0, dot(N, L));
    float lit = clearSky * smoothstep(0.02, 0.20, ndl) * (1.0 - uStorm * 0.92);

    // Ratio of the light left in shade to the full light, using the same shade light as the ground.
    vec3 sun = uSunColor * uSunIntensity * ndl * clearSky * (1.0 - uStorm * 0.92);
    vec3 sky = mix(uGroundBounce * 0.64, uShadowSky, clamp(0.42 + 0.58 * N.y, 0.16, 1.0)) * uShadowFill;
    vec3 shade = mix(vec3(dot(sky, vec3(0.2126, 0.7152, 0.0722))), sky, 0.90)
      + uSunColor * uSunIntensity * max(L.y, 0.0) * 0.175 * (1.0 - uStorm * 0.7);
    vLogCast = log(clamp(shade * 0.90 / max(sun + shade, vec3(0.06)), vec3(0.14, 0.16, 0.20), vec3(1.0)));
    // Snow under a closed canopy already lost most of its sun in the ground shader; the cast shadow takes only the rest.
    vec3 underSky = shade * FLOOR_SKY;
    vLogCastCanopy = log(clamp(underSky * 0.90 / max(sun * (1.0 - FLOOR_SUN_BLOCK) + underSky, vec3(0.06)), vec3(0.14, 0.16, 0.20), vec3(1.0)));
    vLit = lit;
    // Tree seeds carry the trunk radius in cm in their whole part; other objects have none.
    vSeed = fract(aSeed);
    vTrunk = floor(aSeed) / 100.0;

    float sunFlat = length(L.xz);
    vec2 along = sunFlat > 0.001 ? -L.xz / sunFlat : vec2(1.0, 0.0);
    vec2 across = vec2(-along.y, along.x);
    // Where the ray over the top of the object meets the sloped ground.
    float reach = (aMeta.y * max(0.35, N.y) / max(0.26, dot(N, L))) * sunFlat;
    float castLen = clamp(reach, radius * 0.6, min(aMeta.y * 1.75, ${22 .toFixed(1)})) * lit;

    float back = radius * 1.38;
    float side = radius * 1.48 + castLen * 0.10;
    float lx = position.x * 2.0 * side;
    float lz = mix(-back, max(back, castLen + radius * 0.85), position.z + 0.5);
    vMeters = vec2(lx, lz);
    vParams = vec4(radius, max(0.01, castLen), kind, aMeta.z);

    vec2 p = aOrigin.xz + across * lx + along * lz;
    float y = groundAt(p);
    float dist = length(vec3(p.x, y, p.y) - uCamPos);
    vDist = dist;
    vGroundXZ = p;

    float lift = kind > 2.5 ? 0.035 : mix(0.045, 0.18, smoothstep(${7 .toFixed(1)}, ${45 .toFixed(1)}, dist));
    lift += clamp((dist - ${18 .toFixed(1)}) * 0.0026, 0.0, ${2 .toFixed(1)});
    gl_Position = projectionMatrix * viewMatrix * vec4(p.x, y + lift, p.y, 1.0);
  }
`,F_=`
  uniform float uFogDensity;
  uniform sampler2D uCrowding;
  uniform vec3 uCrowdArea;
  uniform sampler2D uSatCore, uSatOuter, uPisteTex;
  uniform float uForestFloor, uPisteHalf, uPisteSize, uPisteRange;
  const float CORE_HALF = ${J.toFixed(1)};
  const float OUTER_HALF = ${Y.toFixed(1)};
  ${m_}
  ${h_}
  ${v_}
  varying vec2 vMeters;
  varying vec4 vParams;
  varying vec3 vLogCast;
  varying vec3 vLogCastCanopy;
  varying float vLit;
  varying float vSeed;
  varying float vDist;
  varying vec2 vGroundXZ;
  varying float vTrunk;

  // The ground's canopy share here: the floor is not shaded twice, and a shadow on an open run keeps its full strength.
  float canopyUnderShadow(vec2 xz) {
    vec2 run = drawnPiste(xz);
    float rim = coreRimFade(xz);
    float forest = rim > 0.0 ? texture2D(uSatCore, (xz + CORE_HALF) / (2.0 * CORE_HALF)).g : 0.0;
    if (rim < 1.0) forest = mix(texture2D(uSatOuter, (xz + OUTER_HALF) / (2.0 * OUTER_HALF)).g, forest, rim);
    return canopyShare(xz, forest) * canopyOverRun(run.x, forestPath(run));
  }

  // How much of its strength this decal keeps: x for the cast shadow, y for the tree well.
  vec2 crowdShare(bool tree) {
    #ifdef SHADOW_LOW
      return vec2(1.0);
    #else
      if (!tree) return vec2(1.0);
      vec2 uv = (vGroundXZ - uCrowdArea.xy) * uCrowdArea.z + 0.5;
      vec2 off = abs(uv - 0.5) * 2.0;
      float inside = 1.0 - smoothstep(0.82, 1.0, max(off.x, off.y));
      vec2 sum = texture2D(uCrowding, uv).rg * ${6 .toFixed(1)};
      return mix(vec2(1.0), 1.0 / max(vec2(1.0), sum), inside);
    #endif
  }

  // Tapering crown shadow with scalloped bough tiers and a penumbra that widens with distance.
  float treeCast(float lx, float h, float crown, float castLen, float opacity) {
    #ifdef SHADOW_LOW
      const float tiers = 1.0;
    #else
      float tiers = 1.0 + (0.20 * sin(h * 19.0 + vSeed * 6.283) + 0.11 * cos(h * 35.0 - vSeed * 9.0))
        * smoothstep(0.0, 0.12, h) * (1.0 - h * 0.28);
    #endif
    float half_ = crown * mix(0.68, 0.10, pow(h, 0.72)) * tiers;
    float pen = crown * (0.14 + h * 0.26) + castLen * 0.024 * h;
    float width = 1.0 - smoothstep(half_ - pen * 0.45, half_ + pen, abs(lx));
    return width * mix(1.0, 0.72, pow(h, 1.35)) * clamp(opacity * 1.18, 0.0, 1.0);
  }
  float rockCast(float lx, float h, float crown, float opacity) {
    float half_ = crown * mix(1.04, 0.36, pow(h, 0.9));
    float pen = crown * (0.24 + h * 0.22);
    return (1.0 - smoothstep(half_ - pen * 0.5, half_ + pen, abs(lx))) * opacity * 0.92;
  }
  float stakeCast(float lx, float h, float opacity) {
    float half_ = mix(0.048, 0.088, h);
    return (1.0 - smoothstep(half_, half_ + 0.052 + h * 0.085, abs(lx))) * opacity * 0.86;
  }

  void main() {
    float reachFade = 1.0 - smoothstep(950.0, 2600.0, vDist);
    if (reachFade < 0.01) discard;
    float crown = vParams.x, castLen = vParams.y, kind = vParams.z, opacity = vParams.w;
    float lx = vMeters.x, lz = vMeters.y;
    bool tree = kind < 0.5, stake = kind > 2.5;

    float well = length(vMeters) / max(0.22, crown * (stake ? 0.58 : (tree ? 0.80 : 1.24)));
    float wellMask = exp(-well * well * (stake ? 3.2 : 1.85)) * (1.0 - smoothstep(0.10, 1.42, well))
      * (tree ? 0.84 : (stake ? 0.62 : 0.56)) * opacity;

    float castMask = 0.0;
    if (vLit > 0.02 && castLen > 0.45) {
      float h = clamp(lz / castLen, 0.0, 1.0);
      float start = stake ? smoothstep(-0.08, 0.05, lz) : smoothstep(-crown * 0.60, crown * 0.08, lz);
      float tail = stake ? 0.28 + castLen * 0.055 : 0.45 + castLen * 0.075;
      float end = 1.0 - smoothstep(castLen - tail * 0.45, castLen + tail, lz);
      float body = stake ? stakeCast(lx, h, opacity) : (tree ? treeCast(lx, h, crown, castLen, opacity) : rockCast(lx, h, crown, opacity));
      castMask = body * start * end * vLit;
    }

    // A tight dark rim where the trunk enters the snow, so it reads as standing in it.
    float contact = 0.0;
    #ifndef SHADOW_LOW
      if (vTrunk > 0.0) {
        float around = length(vMeters) * (1.0 + 0.10 * sin(atan(lz, lx) * 7.0 + vSeed * 23.0));
        contact = 1.0 - smoothstep(vTrunk * 0.92, vTrunk * 1.55 + 0.10, around);
      }
    #endif

    float haze = exp(-vDist * uFogDensity * 1.05) * reachFade;
    if (clamp(max(max(castMask, wellMask), contact), 0.0, 1.0) * haze < 0.004) discard;

    vec3 wellTone = vec3(0.30, 0.33, 0.39);
    if (tree) {
      #ifdef SHADOW_LOW
        float wobble = well;
        float litter = (1.0 - smoothstep(0.08, 0.32, wobble)) * 0.72;
      #else
        float ang = dot(vMeters, vMeters) > 1e-6 ? atan(lz, lx) : 0.0;
        float wobble = well * (1.0 + 0.14 * sin(ang * 5.0 + vSeed * 19.3) + 0.09 * cos(ang * 9.0 - vSeed * 11.7));
        float litter = (1.0 - smoothstep(0.08, 0.32, wobble)) * (0.72 + 0.28 * sin(ang * 13.0 + vSeed * 31.0));
      #endif
      wellTone = mix(wellTone, vec3(0.19, 0.22, 0.27), exp(-wobble * wobble * 3.8) * 0.85);
      wellTone = mix(wellTone, vec3(0.09, 0.11, 0.12), litter * 0.65);
    }
    float canopy = uForestFloor > 0.5 ? canopyUnderShadow(vGroundXZ) : 0.0;
    wellTone = mix(wellTone, min(wellTone / FLOOR_SKY, vec3(1.0)), canopy); // the floor already lost this share of the sky
    // Strengths add up in log space across overlapping decals, and the share caps their sum.
    vec2 share = crowdShare(tree);
    vec3 logCast = mix(vLogCast, vLogCastCanopy, canopy) * clamp(castMask * haze, 0.0, 1.0) * share.x;
    vec3 logWell = log(wellTone) * clamp(wellMask * haze * 0.95, 0.0, 1.0) * share.y;
    // Contact is not shared out: each trunk has its own rim however crowded the stand is.
    vec3 logContact = log(vec3(0.26, 0.30, 0.38)) * contact * haze;
    gl_FragColor = vec4(clamp(exp(min(min(logCast, logWell), logContact)), vec3(0.06, 0.11, 0.14), vec3(1.0)), 1.0);
  }
`;function I_({uniforms:e,terrainData:t,crowding:n,crowdArea:i}){let a=new st({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-2.8,polygonOffsetUnits:-2.8,uniforms:{...e,uCoreDem:{value:t.textures.coreDem},uCoreAux1:{value:t.textures.coreAux1},uCoreAux2:{value:t.textures.coreAux2},uCoreSize:{value:t.coreSize},uOuterDem:{value:t.textures.outerDem},uOuterFacts:{value:t.textures.outerFacts},uOuterSize:{value:t.outerSize},uCrowding:{value:n},uCrowdArea:{value:i},uSatCore:{value:t.textures.satCore},uSatOuter:{value:t.textures.satOuter},uForestFloor:{value:__()},uPisteTex:{value:t.textures.pisteMap},uPisteHalf:{value:t.pisteHalf||1},uPisteSize:{value:t.pisteSize||1},uPisteRange:{value:t.meta.resort?t.meta.resort.pisteMap.sdfRange:48}},vertexShader:P_,fragmentShader:F_});return r(a,`SHADOW_LOW`),a}var L_=2200,R_=2600,z_=22,B_=4,V_=10;function H_({items:e,forest:t,trees:n,uniforms:r,terrainData:i,coreHalf:a}){let o=e.length,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*4),u=new Float32Array(o);e.forEach((e,t)=>{s.set([e.x,e.y,e.z],t*3),c.set([e.nx,e.ny,e.nz],t*3),l.set([e.radius,e.height,e.opacity,e.kind??0],t*4),u[t]=e.seed??.5});let d=new wt(1,1,B_,V_);d.rotateX(-Math.PI/2);let f=new Xe;f.index=d.index,f.attributes.position=d.attributes.position,f.attributes.uv=d.attributes.uv;let p=o+L_,m={aOrigin:new sm(3,p),aNormal:new sm(3,p),aMeta:new sm(4,p),aSeed:new sm(1,p)};for(let e in m)f.setAttribute(e,m[e].current);f.instanceCount=0;let h=N_({...n,coreHalf:a}),g=I_({uniforms:r,terrainData:i,crowding:h.texture,crowdArea:h.area}),_=new Et(f,g);_.frustumCulled=!1,_.renderOrder=1;function v(e,n,i){We()||h.update(e,i,r.uSunDir.value);let a=m.aOrigin.write,d=m.aNormal.write,g=m.aMeta.write,v=m.aSeed.write,y=0;for(let t=0;t<o;t++){let r=s[t*3],o=s[t*3+1],f=s[t*3+2],p=l[t*4]*1.6+Math.min(l[t*4+1]*1.75,z_)+2,m=r-e,h=o-n,_=f-i,b=R_+p;m*m+h*h+_*_>b*b||!om(r,o,f,p)||(a[y*3]=r,a[y*3+1]=o,a[y*3+2]=f,d[y*3]=c[t*3],d[y*3+1]=c[t*3+1],d[y*3+2]=c[t*3+2],g[y*4]=l[t*4],g[y*4+1]=l[t*4+1],g[y*4+2]=l[t*4+2],g[y*4+3]=l[t*4+3],v[y]=u[t],y++)}y=t.writeShadows(a,d,g,v,y,p,e,n,i),f.instanceCount=y,_.visible=y>0;for(let e in m)m[e].commit(y)&&(f.attributes[e]=m[e].current);return y}return{mesh:_,update:v}}var U_=-5.6,W_=3.1,G_=.42,K_=9,q_=15,J_=1.08,Y_=.16,X_=2.75,Z_=.9,Q_=[-6,U_,-3.8,-2.2,-.8,.5,1.5,2.3,2.84,3,W_,3.24,3.38,3.52,4.6,6.4,K_,10.8,12.6,14,q_,15.4],$_=[-1.3,-1.12,-.92,-.7,-.35,0,.35,.7,.92,1.12,1.3],ev=1.35,tv=.028,nv=.34,rv=new G(1316636),iv=new G(15886862),av=[[-3.2,.5],[.6,.45],[2.9,.4],[6.2,.4],[9.6,.42],[13.6,.5]],ov=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function sv(e){return e<=U_?0:e<W_?J_*((e-U_)/8.7)**1.75:e<3.52?J_+-.92*ov(0,1,(e-W_)/G_):e<K_?Y_:e<q_?Y_*(1-(e-K_)/6)**1.5:0}var cv=e=>X_+-.5*ov(W_,4.3,e);function lv(e,t,n,r){let i=t(n,r)-.1,a=(t,i,a,o)=>{let s=e.pos.length/3;for(let s of[t,i])for(let[t,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.pos.push(n+t*a,s,r+i*a),e.prop.push(1,1,.5),e.kick.push(99,0),e.tint.push(o.r,o.g,o.b);for(let t=0;t<4;t++){let n=(t+1)%4;e.idx.push(s+t,s+4+t,s+n,s+n,s+4+t,s+4+n)}e.idx.push(s+4,s+6,s+5,s+4,s+7,s+6)};a(i,i+ev-nv,tv,rv),a(i+ev-nv,i+ev,tv*1.25,iv)}function uv(e,t,n){let r=-t.kz,i=t.kx,a=e.pos.length/3;for(let a of Q_){let o=cv(a),s=sv(a),c=a===Q_[0]||a===Q_[Q_.length-1];for(let l of $_){let u=l*o,d=t.x+(t.kx*a+r*u)*t.sc,f=t.z+(t.kz*a+i*u)*t.sc,p=Math.abs(l)>=1.3||c,m=s*(1-ov(.72,1.12,Math.abs(l)))*t.sc*Z_;e.pos.push(d,n(d,f)+(p?-.25:m+.02),f),e.prop.push(0,.84+.16*Math.min(1,s/J_),.5),e.kick.push(a,u),e.tint.push(0,0,0)}}let o=$_.length;for(let t=0;t+1<Q_.length;t++)for(let n=0;n+1<o;n++){let r=a+t*o+n,i=r+1,s=r+o,c=s+1;e.idx.push(r,i,s,i,c,s)}for(let[a,o]of av)for(let s of[-1,1]){let c=s*(cv(a)*1.02+o);lv(e,n,t.x+(t.kx*a+r*c)*t.sc,t.z+(t.kz*a+i*c)*t.sc)}}function dv(e,t){let n={pos:[],prop:[],kick:[],tint:[],idx:[]},r=(e,n)=>t.sampleHeight(e,n);for(let t of e)uv(n,t,r);let i=new Ut;return i.setAttribute(`position`,new Je(n.pos,3)),i.setAttribute(`aProp`,new Je(n.prop,3)),i.setAttribute(`aKick`,new Je(n.kick,2)),i.setAttribute(`aTint`,new Je(n.tint,3)),i.setIndex(n.idx),i.computeVertexNormals(),i}var fv=`
  uniform sampler2D uCoreDem;
  uniform sampler2D uCoreAux1;
  uniform sampler2D uCoreAux2;
  uniform vec3 uSunDir;
  uniform float uSunElev;
  uniform vec3 uSunColor;
  uniform float uSunIntensity;
  uniform vec3 uShadowSky;
  uniform float uShadowFill;
  uniform vec3 uGroundBounce;
  uniform vec3 uSSSColor;
  uniform float uCloudShadowStrength;
  uniform float uValleyCloudAlt;
  uniform float uValleyCloudDensity;
  uniform vec4 uHorizonBlend;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uCamPos;
  uniform float uStorm;
  uniform float uTime;
  uniform float uTwilight;
  const float CORE_HALF = ${J.toFixed(1)};

  float propHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float propNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(propHash(i), propHash(i + vec2(1.0, 0.0)), u.x),
               mix(propHash(i + vec2(0.0, 1.0)), propHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  // x: direct sun reaching this spot after mountains and clouds, y: sky visibility.
  vec2 siteLight(vec2 xz) {
    vec2 uv = clamp((xz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0);
    vec3 aux1 = texture2D(uCoreAux1, uv).rgb;
    vec3 aux2 = texture2D(uCoreAux2, uv).rgb;
    float horizon = dot(vec4(aux1.g, aux1.b, aux2.r, aux2.g) * 1.5707963, uHorizonBlend);
    float clearSky = mix(smoothstep(-0.020, 0.044, uSunElev - horizon), 0.32, uStorm * 0.85);
    vec2 cloudP = (xz - vec2(uTime * 22.0, uTime * 8.5)) * 0.00052;
    float cloud = smoothstep(0.50, 0.78, propNoise(cloudP) * 0.62 + propNoise(cloudP * 2.15 + vec2(7.3, -4.1)) * 0.38);
    float direct = clearSky * (1.0 - cloud * uCloudShadowStrength * (1.0 - uStorm * 0.8));
    return vec2(direct, mix(0.42, 1.0, pow(texture2D(uCoreDem, uv).b, 1.05)));
  }

  vec3 skyFill(vec3 N, vec3 L, float envAO, float ao) {
    float up = clamp(0.42 + 0.58 * N.y, 0.16, 1.0);
    float soft = clamp(0.76 + 0.30 * dot(N, normalize(vec3(-L.x, 0.72, -L.z))), 0.56, 1.22);
    vec3 sky = mix(uGroundBounce * 0.64, uShadowSky, up) * uShadowFill;
    // The same grey-blue shade light as the ground (src/terrain/glsl/lighting.js).
    vec3 shade = mix(vec3(dot(sky, vec3(0.2126, 0.7152, 0.0722))), sky, 0.90)
      + uSunColor * uSunIntensity * max(L.y, 0.0) * 0.175 * (1.0 - uStorm * 0.7);
    return shade * envAO * ao * soft;
  }

${lm}
  vec3 aerial(vec3 col, vec3 P, vec3 V, vec3 L, float dist) {
    float haze = aerialHaze(dist, uCamPos.y, P.y, uFogDensity, HAZE_MAX);
    float toward = pow(max(0.0, dot(-V, L)), 4.0) * (1.0 - uStorm * 0.9);
    col = mix(col, mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), toward), haze);
    if (P.y < uValleyCloudAlt + 260.0) {
      float band = 1.0 - smoothstep(uValleyCloudAlt - 180.0, uValleyCloudAlt + 260.0, P.y);
      float drift = 0.65 + 0.35 * propNoise(P.xz * 0.0008 + vec2(uTime * 0.006, 0.0));
      float mist = clamp(band * uValleyCloudDensity * drift * mix(1.0, 0.56, uTwilight) * smoothstep(140.0, 900.0, dist), 0.0, 0.90);
      col = mix(col, mix(uShadowSky * 1.15, vec3(0.94, 0.96, 0.99) * (0.55 + 0.45 * uSunColor), 0.62), mist);
    }
    return col;
  }
`,pv=`
  vec3 instanceNormal(vec3 n) {
    vec3 c0 = instanceMatrix[0].xyz, c1 = instanceMatrix[1].xyz, c2 = instanceMatrix[2].xyz;
    return normalize(mat3(c0 / max(1e-5, dot(c0, c0)), c1 / max(1e-5, dot(c1, c1)), c2 / max(1e-5, dot(c2, c2))) * n);
  }
`,mv=`
  attribute vec3 aProp;
  attribute vec2 aKick;
  attribute vec3 aTint;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vProp;
  varying vec2 vKick;
  varying vec3 vTint;
  void main() {
    vProp = aProp;
    vKick = aKick;
    vTint = aTint;
    vWorldNormal = normal;
    vWorldPos = position;
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
  }
`,hv=`
  uniform sampler2D uSnowNormal;
  uniform sampler2D uSnowCavity;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vProp;
  varying vec2 vKick;
  varying vec3 vTint;
  ${fv}

  const vec3 LIP_DYE = vec3(0.035, 0.150, 0.520);
  const vec3 EDGE_DYE = vec3(0.780, 0.180, 0.030);

  float band(float x, float a, float b, float soft) {
    return smoothstep(a - soft, a + soft, x) * (1.0 - smoothstep(b - soft, b + soft, x));
  }

  void main() {
    vec3 baseN = normalize(vWorldNormal);
    vec3 L = normalize(uSunDir);
    vec3 toCam = uCamPos - vWorldPos;
    float dist = length(toCam);
    vec3 V = toCam / max(dist, 1e-3);
    vec3 H = normalize(L + V);
    vec2 site = siteLight(vWorldPos.xz);
    float close = 1.0 - smoothstep(18.0, 180.0, dist);
    vec2 wrapped = mod(vWorldPos.xz, 64.0);

    vec3 n1 = texture2D(uSnowNormal, wrapped * 0.14).xyz * 2.0 - 1.0;
    float cav = texture2D(uSnowCavity, wrapped * 0.14).r;
    vec3 N = baseN + vec3(n1.x, 0.0, n1.y) * 0.26;
    #ifndef PROP_LOW
      vec3 n2 = texture2D(uSnowNormal, wrapped * 0.42).xyz * 2.0 - 1.0;
      cav = cav * 0.60 + texture2D(uSnowCavity, wrapped * 0.42).r * 0.40;
      N += vec3(n2.x, 0.0, n2.y) * 0.22 * close;
    #endif
    N = normalize(N);
    vec3 alb = mix(vec3(0.78, 0.83, 0.89), vec3(0.89, 0.92, 0.96), cav * 0.48 + clamp(N.y * 0.5 + 0.5, 0.0, 1.0) * 0.32 + 0.20);

    float solid = step(0.5, vProp.x);
    if (solid > 0.5) {
      alb = vTint;
      N = baseN;
    } else {
      float a = vKick.x, b = abs(vKick.y);
      // Dye soaks into the snow unevenly, so the lines are never perfectly clean.
      float soak = 0.72 + 0.28 * propNoise(vWorldPos.xz * 3.7);
      float lip = band(a, 2.84, 3.12, 0.015);
      float dash = step(0.42, fract(a * 0.5));
      float edges = band(b, 2.03, 2.17, 0.012) * band(a, 3.6, 14.4, 0.04) * dash;
      float marks = (band(a, 10.45, 10.6, 0.012) + band(a, 12.85, 13.0, 0.012)) * (1.0 - smoothstep(2.0, 2.05, b));
      alb = mix(alb, LIP_DYE, lip * soak);
      alb = mix(alb, EDGE_DYE, clamp(edges + marks, 0.0, 1.0) * soak * 0.9);
    }

    float NdotL = max(0.0, dot(N, L));
    float diff = mix(NdotL, max(0.0, (dot(N, L) + 0.06) / 1.06), 0.14);
    vec3 direct = uSunColor * uSunIntensity * diff * site.x * mix(0.32, 1.0, smoothstep(0.24, 0.82, vProp.y));
    vec3 col = alb * (direct + skyFill(N, L, site.y, vProp.y));
    if (solid < 0.5) {
      float back = pow(clamp(dot(V, -L + N * 0.38), 0.0, 1.0), 3.0);
      float rim = pow(1.0 - max(0.0, dot(N, V)), 3.2);
      float gleam = pow(max(0.0, dot(N, H)), 28.0) * 0.26 + rim * 0.12;
      col += uSSSColor * back * 0.28 * site.x * (1.0 - uStorm * 0.78)
           + uSunColor * gleam * uSunIntensity * site.x * 0.44 * (1.0 - uStorm * 0.82);
    }
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${g.toFixed(2)});
  }
`;function gv(e,t){let n=new st({uniforms:{...e,uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},side:2,vertexShader:mv,fragmentShader:hv});return r(n,`PROP_LOW`),n}var _v=[{along:135,across:14,sc:1.05},{along:280,across:-24,sc:1.25},{along:460,across:28,sc:1.35},{along:680,across:-36,sc:1.4},{along:940,across:18,sc:1.3}],vv=5800,yv=11,bv=41,xv=8,Sv=.08;function Cv({terrainData:e,isClear:t,kickers:n}){let r=[];for(let i of e.meta.dropZones){let a=Math.sin(i.yaw),o=-Math.cos(i.yaw),s=Math.cos(i.yaw),c=Math.sin(i.yaw);for(let{along:l,across:u,sc:d}of _v){let f=i.x+a*l+s*u,p=i.z+o*l+c*u;if(Math.abs(f)>vv||Math.abs(p)>vv)continue;let m=e.sampleTerrain(f,p);if(m.slopeDeg>bv||m.slopeDeg<yv||!t(f,p,xv))continue;let h=Math.hypot(m.gx,m.gz),g=h>Sv?-m.gx/h:a,_=h>Sv?-m.gz/h:o;r.push({x:f,z:p,kx:g,kz:_,sc:d}),n.push({x:f,y:m.y,z:p,fwdX:g,fwdZ:_,radius:4.8*d,rampSlope:.21+.035*d,boost:2.8+.8*d,width:4*d})}}return r}function wv(e,t,n){let r=new Et(dv(e,n),gv(t,n.textures));return r.frustumCulled=!1,r}var Tv={alpenglow:1,morning:.18};function Ev(){return{uSunDir:{value:new q(.4,.5,.5)},uSunElev:{value:.36},uSunColor:{value:new G(1,.94,.85)},uSunIntensity:{value:2.15},uShadowSky:{value:new G(.32,.48,.78)},uShadowFill:{value:.64},uGroundBounce:{value:new G(.46,.56,.74)},uSSSColor:{value:new G(.14,.48,.9)},uCloudShadowStrength:{value:.44},uValleyCloudAlt:{value:1480},uValleyCloudDensity:{value:.68},uHorizonBlend:{value:new nt(0,0,1,0)},uFogColor:{value:new G(.42,.57,.78)},uFogDensity:{value:46e-6},uCamPos:{value:new q},uStorm:{value:0},uTime:{value:0},uTwilight:{value:0}}}function Dv(e,t,n,r,i){let a=Tv[n.id]??0;return e.uCamPos.value.copy(t),e.uSunDir.value.copy(r),e.uSunElev.value=Math.asin(Ht.clamp(r.y,-1,1)),e.uSunColor.value.copy(n.sunColor),e.uSunIntensity.value=n.sunIntensity,e.uShadowSky.value.copy(n.shadowSkyColor),e.uShadowFill.value=n.shadowFillStrength,e.uGroundBounce.value.copy(n.groundBounceColor),e.uSSSColor.value.copy(n.sssColor),e.uCloudShadowStrength.value=n.cloudShadowStrength,e.uValleyCloudAlt.value=n.valleyCloudAlt,e.uValleyCloudDensity.value=n.valleyCloudDensity,e.uHorizonBlend.value.set(...n.horizonBlend),e.uFogColor.value.copy(n.fogColor),e.uFogDensity.value=n.fogDensity,e.uStorm.value=+(n.id===`storm`),e.uTime.value=i,e.uTwilight.value=a,a}var Ov=[[32,22],[14,10],[7,5]],kv=.9,Av=.74,jv=.98,Mv=[{cuts:9,cutBase:.52,roundness:.58,parts:[[0,0,0,1.24,1.02,.9,0,0],[.98,-.24,.36,.66,.54,.58,.72,17],[-.86,-.32,-.3,.52,.42,.48,-.95,41]]},{cuts:9,cutBase:.5,roundness:.6,parts:[[0,0,0,1.46,1,.98,.3,3],[-.34,.3,.1,.92,.46,.7,.5,29],[1.18,-.32,-.34,.46,.36,.56,-.4,53]]},{cuts:11,cutBase:.46,roundness:.46,parts:[[0,.06,0,1.02,1.08,.96,.2,7],[.82,-.08,.2,.62,.84,.74,-.34,23],[-.78,-.36,.52,.48,.38,.44,1.2,61]]}],Nv=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function Pv(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t,n)=>e+(t-e)*n,p=(e,t,n)=>Nv(r+e,i+t,a+n);return f(f(f(p(0,0,0),p(1,0,0),l),f(p(0,1,0),p(1,1,0),l),u),f(f(p(0,0,1),p(1,0,1),l),f(p(0,1,1),p(1,1,1),l),u),d)}function Fv(e,t,n){let r=[];for(let i=0;i<t;i++){let t=Nv(e,i,1.3)*Math.PI*2,a=Nv(e,i,2.7)*1.5-.55,o=Math.sqrt(Math.max(.02,1-Math.min(.98,a*a))),s=Math.hypot(o,a);r.push([Math.cos(t)*o/s,a/s,Math.sin(t)*o/s,n+Nv(e,i,4.1)*.3])}return r}function Iv(e,t,n,r,i,a){let o=2.5,s=(Math.abs(e)**o+Math.abs(t)**o+Math.abs(n)**o+1e-4)**(1/o),c=e+(e/s-e)*r,l=t+(t/s-t)*r,u=n+(n/s-n)*r;for(let[e,t,n,r]of i){let i=c*e+l*t+u*n-r;i>0&&(c-=e*i*.96,l-=t*i*.96,u-=n*i*.96)}let d=a*.37,f=Pv(c*1.7+d,l*1.7-d,u*1.7+d*.5)-.5,p=1-Math.abs(Pv(c*3.9-d,l*5.2+d,u*3.9)*2-1),m=Pv(c*9+d,l*9,u*9-d)-.5,h=1+f*.14+(p-.5)*.07+m*.03,g=t<0?1-t*.4:1-t*.14;return[c*h*g,l*h,u*h*g]}function Lv(e){e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let e=0;e<t.count;e++){let i=`${Math.round(t.getX(e)*500)},${Math.round(t.getY(e)*500)},${Math.round(t.getZ(e)*500)}`;r.has(i)||r.set(i,{x:0,y:0,z:0,ids:[]});let a=r.get(i);a.x+=n.getX(e),a.y+=n.getY(e),a.z+=n.getZ(e),a.ids.push(e)}for(let e of r.values()){let t=Math.hypot(e.x,e.y,e.z)||1;for(let r of e.ids)n.setXYZ(r,e.x/t,e.y/t,e.z/t)}}function Rv(e,t,n,r,i,a,o){let[s,c,l,u,d,f,p,m]=t,h=i+m,g=Fv(h,r.cuts,r.cutBase),_=new at(1,a,o),v=_.attributes.position,y=Math.cos(p),b=Math.sin(p);for(let e=0;e<v.count;e++){let t=v.getY(e),[i,a,o]=Iv(v.getX(e),t,v.getZ(e),r.roundness,g,h),p=i*u,m=o*f;if(n){let e=kv*(1-Ht.smoothstep(Math.abs(a*d+c),Av,jv)),t=Math.hypot(p,m);t>1e-4&&t<e&&(p*=e/t,m*=e/t)}v.setXYZ(e,p*y-m*b+s,a*d+c,p*b+m*y+l)}Lv(_);let x=e.pos.length/3,S=_.attributes.normal;for(let t=0;t<v.count;t++){let n=v.getX(t),r=v.getY(t),i=v.getZ(t);e.pos.push(n,r,i),e.nor.push(S.getX(t),S.getY(t),S.getZ(t));let a=Math.hypot(n-s*.5,i-l*.5);e.prop.push(Ht.clamp(.48+r*.42+a*.14,.36,1),h)}for(let t=0;t<_.index.count;t++)e.idx.push(x+_.index.getX(t));_.dispose()}function zv(e,t){let n=Mv[e],[r,i]=Ov[t],a={pos:[],nor:[],prop:[],idx:[]};n.parts.forEach((o,s)=>{(t!==2||s!==2)&&Rv(a,o,s===0,n,77+e*13,r,i)});let o=new Ut;return o.setAttribute(`position`,new Je(a.pos,3)),o.setAttribute(`normal`,new Je(a.nor,3)),o.setAttribute(`aRock`,new Je(a.prop,2)),o.setIndex(a.idx),o}function Bv(){let e=new ot(1,1),t=e.attributes.position,n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=.82+Pv(r*2.1+3,i*2.1,a*2.1)*.36;t.setXYZ(e,r*o*1.15,i*o*.62,a*o),n[e*2]=.7+Math.max(0,i)*.3,n[e*2+1]=41}return Lv(e),e.setAttribute(`aRock`,new Tt(n,2)),e}var Vv=`
  attribute vec2 aRock;
  attribute vec3 aInst;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocal;
  varying float vCavity;
  varying float vAboveSnow;
  varying float vFade;
  varying float vRockSeed;
  ${pv}
  void main() {
    vFade = aInst.y;
    vLocal = position;
    vCavity = aRock.x;
    vRockSeed = fract(instanceMatrix[3].x * 0.137 + instanceMatrix[3].z * 0.173);
    vWorldNormal = instanceNormal(normal);
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    // aInst.x: snow level above the rock origin; aInst.z: the slope, packed into one float.
    float high = floor(aInst.z / 256.0);
    vec2 slope = vec2(high, aInst.z - high * 256.0) / 63.75 - 2.0;
    vec3 origin = instanceMatrix[3].xyz;
    float snowY = origin.y + aInst.x + dot(slope, wp.xz - origin.xz);
    vAboveSnow = (wp.y - snowY) / max(length(instanceMatrix[1].xyz), 1e-3);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Hv=`
  uniform sampler2D uGraniteAlbedo;
  uniform sampler2D uSnowNormal;
  uniform sampler2D uSnowCavity;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocal;
  varying float vCavity;
  varying float vAboveSnow;
  varying float vFade;
  varying float vRockSeed;
  ${fv}

  // Moves on every frame while temporal anti-aliasing is on, so the dither averages out; zero otherwise.
  uniform vec2 uDitherShift;

  // The direction the prevailing wind blows from; it packs snow onto the faces that look at it.
  const vec3 WINDWARD = vec3(-0.84, 0.0, -0.54);

  void main() {
    float dn = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uDitherShift, vec2(0.06711056, 0.00583715))));
    if (vFade > 0.0 ? dn >= vFade : dn < -vFade) discard;

    vec3 baseN = normalize(vWorldNormal);
    vec3 L = normalize(uSunDir);
    vec3 toCam = uCamPos - vWorldPos;
    float dist = length(toCam);
    vec3 V = toCam / max(dist, 1e-3);
    vec3 H = normalize(L + V);
    vec2 site = siteLight(vWorldPos.xz);
    float close = 1.0 - smoothstep(18.0, 180.0, dist);
    float cavity = clamp(vCavity, 0.20, 1.05);

    // Tiling scales are whole multiples of 1/64, so these wrapped coordinates stay seamless.
    vec3 wp = mod(vWorldPos, 64.0);
    vec3 w = pow(abs(baseN), vec3(4.0));
    w /= max(w.x + w.y + w.z, 1e-4);
    vec3 tile = texture2D(uGraniteAlbedo, wp.zy * 0.1875, 3.4).rgb * w.x
              + texture2D(uGraniteAlbedo, wp.xz * 0.1875, 3.4).rgb * w.y
              + texture2D(uGraniteAlbedo, wp.xy * 0.1875, 3.4).rgb * w.z;
    vec3 macro = texture2D(uGraniteAlbedo, wp.yz * 0.078125, 3.0).rgb * w.x
               + texture2D(uGraniteAlbedo, wp.zx * 0.078125, 3.0).rgb * w.y
               + texture2D(uGraniteAlbedo, wp.yx * 0.078125, 3.0).rgb * w.z;
    vec3 granite = tile * (0.66 + 0.68 * macro);

    vec3 q = vLocal + vRockSeed * 17.0;
    float warp = propNoise(q.xz * 1.3 + q.y * 0.7);
    vec3 rockN = baseN;
    float joints = 1.0, speck = 0.0, dark = 0.0, grain = 0.5, lichen = 0.0, lichenHue = 0.5;
    #ifndef PROP_LOW
      grain = propNoise(q.xz * 9.0 + q.y * 5.0);
      float fine = propNoise(q.zy * 23.0 + 3.7);
      float micro = propNoise(q.xy * 61.0 + q.z * 13.0);
      speck = smoothstep(0.64, 0.82, micro) * close;
      dark = smoothstep(0.68, 0.86, propNoise(q.yx * 47.0 + q.z * 11.0 + 1.7)) * close;
      rockN = normalize(baseN + vec3(grain - 0.5, fine - 0.5, micro - 0.5) * (0.10 + 0.34 * close));
      float width_ = mix(0.040, 0.016, close);
      float lineA = abs(propNoise(q.xz * 1.5 + q.y * 0.8 + warp * 0.9) * 2.0 - 1.0);
      float lineB = abs(propNoise(q.zy * 2.2 + q.x * 0.6 - warp * 0.7 + 9.0) * 2.0 - 1.0);
      joints = mix(1.0, smoothstep(0.0, width_, lineA), smoothstep(0.44, 0.62, propNoise(q.zy * 0.9 + 5.0)))
             * mix(1.0, smoothstep(0.0, width_, lineB), smoothstep(0.54, 0.70, propNoise(q.xy * 1.1 + 2.0)));
      // Crusty lichen colonies on open faces that are not buried in snow.
      float colony = propNoise(q.xz * 3.1 + q.y * 1.9 + 3.1) * 0.55 + propNoise(q.zy * 11.0 + 1.3) * 0.30 + grain * 0.15;
      lichen = smoothstep(0.56, 0.66, colony) * smoothstep(-0.15, 0.35, baseN.y);
      lichenHue = propNoise(q.xy * 1.7 + 11.0);
    #endif

    vec2 snowUv = wp.xz * 0.25;
    vec3 snowTex = texture2D(uSnowNormal, snowUv).xyz * 2.0 - 1.0;
    float snowCav = texture2D(uSnowCavity, snowUv).r;
    vec3 snowN = normalize(baseN + vec3(snowTex.x, 0.0, snowTex.y) * (0.28 * close + 0.08));

    vec2 flatN = baseN.xz / max(length(baseN.xz), 1e-3);
    float windward = dot(flatN, WINDWARD.xz) * (1.0 - baseN.y * 0.5);
    float capLine = 0.78 - 0.16 * windward;
    float cap = smoothstep(capLine - 0.07, capLine + 0.07, baseN.y + (warp - 0.5) * 0.30 + (macro.r - 0.5) * 0.12);
    // Caps sit on the upper part of the rock; its flanks stay bare.
    cap *= smoothstep(0.14, 0.48, vAboveSnow + (warp - 0.5) * 0.22);
    // A thin ragged drift where the rock meets the snow.
    float drift = 1.0 - smoothstep(0.015, 0.12, vAboveSnow - (warp - 0.5) * 0.14);
    float snow = clamp(max(cap, drift), 0.0, 1.0);

    float grey = smoothstep(0.14, 0.68, granite.r);
    vec3 rock = granite * vec3(0.40, 0.40, 0.41) * mix(vec3(0.44, 0.46, 0.52), vec3(1.12, 1.08, 1.04), grey);
    rock = mix(rock, rock * vec3(1.14, 1.0, 0.86), smoothstep(0.50, 0.85, propNoise(q.xy * 1.1 + 7.0)) * 0.30);
    rock *= mix(0.46, 1.0, joints) * (0.90 + 0.20 * grain);
    rock = mix(rock, rock * 1.45 + 0.012, speck * 0.42);
    rock = mix(rock, rock * 0.42, dark * 0.50);
    vec3 lichenTone = mix(vec3(0.115, 0.125, 0.090), vec3(0.185, 0.135, 0.050), smoothstep(0.42, 0.62, lichenHue));
    rock = mix(rock, lichenTone * (0.72 + 0.56 * grain), lichen * 0.55);

    vec3 snowTone = mix(vec3(0.78, 0.83, 0.89), vec3(0.89, 0.92, 0.96), snowCav * 0.45 + 0.45);
    vec3 alb = mix(rock, snowTone, snow);
    vec3 N = normalize(mix(rockN, snowN, snow));

    float NdotH = max(0.0, dot(N, H));
    float glint = pow(NdotH, 34.0) * (0.10 + 0.16 * (1.0 - grey)) * (1.0 - snow) * joints + pow(NdotH, 24.0) * 0.22 * snow;
    vec3 spec = uSunColor * glint * uSunIntensity * site.x * 0.48 * (1.0 - uStorm * 0.82);
    float NdotL = max(0.0, dot(N, L));
    vec3 direct = uSunColor * uSunIntensity * NdotL * site.x * mix(0.32, 1.0, smoothstep(0.24, 0.82, cavity));
    vec3 col = alb * (direct + skyFill(N, L, site.y, cavity)) + spec;
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${g.toFixed(2)});
  }
`;function Uv(e,t){let n=new st({uniforms:{...e,uDitherShift:hm,uGraniteAlbedo:{value:t.graniteAlbedo},uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},vertexShader:Vv,fragmentShader:Hv});return r(n,`PROP_LOW`),n}var Wv=125,Gv=800,Kv=5900,qv=18,Jv=12,Yv=70,Xv=14,Zv=320,Qv=40,$v=7e3,ey=2.1,ty=9,ny=120,ry=22,iy=36,ay=-9,oy=e=>e-Math.floor(e);function sy(e,t){let n=e=>Math.round((Math.max(-2,Math.min(2,e))+2)*63.75);return n(e)*256+n(t)}var cy=sy(0,0);function ly({terrainData:e,rand:t,isClear:n,colliders:r,shadows:i}){let a=[];for(let o of e.meta.dropZones){let s=Math.sin(o.yaw),c=-Math.cos(o.yaw),l=Math.cos(o.yaw),u=Math.sin(o.yaw);for(let d=0;d<Wv;d++){let d=68+t()*1850,f=(t()-.5)*760;if(d<120&&Math.abs(f)<34)continue;let p=o.x+s*d+l*f,m=o.z+c*d+u*f;if(Math.abs(p)>Kv||Math.abs(m)>Kv)continue;let h=e.sampleTerrain(p,m);if(h.slopeDeg<qv||!n(p,m,Jv))continue;let g=1.6+t()**2*6.2,_=g*(.8+t()*.38),v=g*(.28+Math.max(0,h.slopeDeg-qv)*.01),y=(t()-.5)*.24,b=t()*Math.PI*2,x=(t()-.5)*.24;a.push({x:p,y:h.y-v,z:m,sink:v,slope:sy(h.gx,h.gz),sc:g,sy:_,rx:y,ry:b,rz:x}),a.length<Gv&&r.push({x:p,y:h.y,z:m,r:g*.78,h:_*.95,kind:`rock`}),i.push({x:p,y:h.y,z:m,nx:h.nx,ny:h.ny,nz:h.nz,radius:g*.96,height:_*1.15,opacity:.58,kind:1,seed:t()})}}for(let e of a)e.sx=e.sc*(.9+t()*.45),e.sz=e.sc*(.9+t()*.45);return a}function uy(e,t){let n=new Float32Array(e.length*ty*16),r=new Bt,i=0;return e.forEach((e,a)=>{for(let o=0;o<ty;o++){let s=e=>oy(Math.sin(a*12.9898+o*78.233+e*37.719)*43758.5453),c=s(1)*Math.PI*2,l=Math.max(e.sx,e.sz)*(1.05+s(2)*.72),u=e.x+Math.cos(c)*l,d=e.z+Math.sin(c)*l,f=(.045+s(3)**2*.16)*Math.min(1.6,.7+e.sc*.12);r.position.set(u,t.sampleHeight(u,d)+f*.12,d),r.rotation.set(s(4)*.8,s(5)*6.28,s(6)*.8),r.scale.setScalar(f),r.updateMatrix(),r.matrix.toArray(n,i*16),i++}}),n}function dy({rocks:e,group:t,uniforms:n,terrainData:r}){let i=Uv(n,r.textures),a=new Float32Array(e.length*16),o=new Float32Array(e.length*4),s=new Uint8Array(e.length),c=new Int32Array(3),l=new Bt;e.forEach((e,t)=>{l.position.set(e.x,e.y,e.z),l.rotation.set(e.rx,e.ry,e.rz),l.scale.set(e.sx,e.sy,e.sz),l.updateMatrix(),l.matrix.toArray(a,t*16),o.set([e.x,e.y,e.z,Math.max(e.sx,e.sy,e.sz)*ey],t*4),s[t]=Math.floor(oy(e.x*.0731+e.z*.0417)*3),c[s[t]]++});let u=[];for(let n=0;n<3;n++){let r=Math.max(1,n===0?e.length:c[n]);u.push([0,1,2].map(e=>new cm(zv(n,e),i,r,t)))}let d=uy(e,r),f=new cm(Bv(),i,Math.max(1,Math.min(1400,e.length*ty)),t),p={x:1/0,z:0},m=[0,0,0];function h(e,t,n){f.begin();let r=d.length/16;for(let i=0;i<r;i++){let r=i*16,a=d[r+12]-e,o=d[r+13]-t,s=d[r+14]-n,c=a*a+o*o+s*s;c>14400||f.push(d,i,ay,Math.max(.001,Math.min(1,(ny-Math.sqrt(c))/ry)),cy)}f.end()}function g(t,n,r){let i=We();for(let e of u)for(let t of e)t.begin();m.fill(0);for(let c=0;c<e.length;c++){let l=c*4,d=o[l],f=o[l+1],p=o[l+2],h=d-t,g=f-n,_=p-r,v=h*h+g*g+_*_;if(v>$v*$v||!om(d,f,p,o[l+3]))continue;let y=Math.sqrt(v),b=u[i?0:s[c]];if(y<84&&(b[0].push(a,c,e[c].sink,y<=Yv?1:1-(y-Yv)/Xv,e[c].slope),m[0]++),y>=Yv&&y<360){let t=1;y<84?t=-(1-(y-Yv)/Xv):y>Zv&&(t=1-(y-Zv)/Qv),b[1].push(a,c,e[c].sink,t,e[c].slope),m[1]++}y>=Zv&&(b[2].push(a,c,e[c].sink,y<360?-(1-(y-Zv)/Qv):1,e[c].slope),m[2]++)}for(let e of u)for(let t of e)t.end();if(f.mesh.visible=!i&&f.n>0,!i){let e=t-p.x,i=r-p.z;e*e+i*i>iy&&(p.x=t,p.z=r,h(t,n,r))}return m}return{update:g}}var fy=38,py=.7,my=1.9,hy=.5,gy=.034,_y=5,vy=.12,yy=260,by=460,xy=25,Sy=.995,Cy=.25,wy=6,Ty=.12,Ey=new G(15886862),Dy={novice:new G(3120708),easy:new G(1860824),intermediate:new G(14231086),advanced:new G(1382429)};function Oy(e,t,n){let r=[];if(!Hr)return r;for(let i of e){if(!i.groomed||Ur(i)||!Hr[String(i.id)])continue;let e=i.points,a=e[0][2]>=e[e.length-1][2]?1:-1,o=Dy[i.difficulty]??Dy.easy,s=fy*.5;for(let e of Wr([i])){let i=(e.bx-e.ax)/Math.max(e.len,.001),c=(e.bz-e.az)/Math.max(e.len,.001);for(;s<e.along+e.len;){let l=(s-e.along)/Math.max(e.len,.001),u=Kr(e,l)+py;for(let s of[-1,1]){let d=e.ax+(e.bx-e.ax)*l-c*s*u,f=e.az+(e.bz-e.az)*l+i*s*u;n(d,f,Cy)&&r.push({x:d,y:t.sampleHeight(d,f)-vy,z:f,color:o,right:s===a})}s+=fy}}}return r}function ky({pistes:e,terrainData:t,isClear:n}){let r=Oy(e,t,n),i=new It,a=new Mt(gy,gy*1.25,1.4,_y,1,!0);a.translate(0,1.4/2,0);let o=new Mt(gy*1.15,gy*1.3,hy,_y,1,!1);o.translate(0,my-hy/2,0);let s=b(new kt({color:16777215,roughness:.5})),c=new it(a,s,by),l=new it(o,s,by);for(let e of[c,l])e.instanceMatrix.setUsage(pt),e.setColorAt(0,Ey),e.instanceColor.setUsage(pt),e.frustumCulled=!1,e.count=0,i.add(e);let u=new K,d=new K,f=new lt,p=new tt,m={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},h=!1;function g(e,t,n,i){d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f.setFromProjectionMatrix(d);let a=0;for(let e=0;e<r.length&&a<by;e++){let o=r[e],s=o.x-t,d=o.y-n,m=o.z-i;s*s+d*d+m*m>yy*yy||(p.center.set(o.x,o.y+my*.5,o.z),p.radius=Math.max(wy,Math.hypot(s,m)*Ty),f.intersectsSphere(p)&&(u.makeTranslation(o.x,o.y,o.z),c.setMatrixAt(a,u),l.setMatrixAt(a,u),c.setColorAt(a,o.color),l.setColorAt(a,o.right?Ey:o.color),a++))}for(let e of[c,l])e.count=a,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,a*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,a*3),e.instanceColor.needsUpdate=!0}function _(e){let t=We();if(i.visible=!t,t){h=!0;return}let n=e.matrixWorld.elements,r=n[12],a=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=r-m.x,d=a-m.y,f=o-m.z;u*u+d*d+f*f<xy&&s*m.fx+c*m.fy+l*m.fz>Sy&&!h||(h=!1,Object.assign(m,{x:r,y:a,z:o,fx:s,fy:c,fz:l}),g(e,r,a,o))}return{group:i,update:_,total:r.length}}var Ay=.25,jy=.01,My=.16,Ny=.12;function Py({matrices:e,ground:t,stride:n,looks:r,count:i}){let a=new Uint8Array(i),o=new Uint8Array(i),s=Na[3].trunk;for(let c=0;c<i;c++){let i=c*16,l=c*n,u=Math.hypot(e[i],e[i+1],e[i+2]),d=Math.hypot(e[i+4],e[i+5],e[i+6]),f=e[i+13]+d*Cn,p=Math.max(0,f-t[l+1]),m=.75*(t[l+6]/3.15);r[c]===0?m=Math.min(m,p*My):r[c]===3&&(m=s*u),a[c]=Math.min(255,Math.round(Math.max(Ny,m)/jy)),o[c]=Math.min(255,Math.ceil(p/Ay))}return{count:i,radii:a,heights:o,radiusUnit:jy,heightUnit:Ay}}var Fy=70,Iy=7;function Ly(e,t){let[n,r]=[e.base,e.top];t.sampleHeight(n[0],n[1])>t.sampleHeight(r[0],r[1])&&([n,r]=[r,n]);let i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=Math.max(1,Math.round(i/Fy)),o=[];for(let e=0;e<=a;e++){let i=e/a,s=n[0]+(r[0]-n[0])*i,c=n[1]+(r[1]-n[1])*i,l=e===0||e===a?`station`:`pylon`;o.push({x:s,z:c,y:t.sampleHeight(s,c),kind:l})}return{id:e.id,name:e.name,type:`chair_lift`,seats:e.seats,color:e.color||`#2b5ea8`,length:Math.round(i),baseElev:Math.round(o[0].y),topElev:Math.round(o[o.length-1].y),points:o,authored:!0}}function Ry(e){let t=e.points[0],n=e.points[e.points.length-1],r=Math.hypot(n.x-t.x,n.z-t.z)||1;return{x:t.x,z:t.z,kx:(n.x-t.x)/r,kz:(n.z-t.z)/r,from:-7,to:r+Iy,half:Iy}}var zy=7,By={0:.9,1:.62},Vy=.25,Hy=.45,Uy=1/16,Wy=.45,Gy=1.5,Ky=e=>e-Math.floor(e);function qy(e,t,n,r){if(!t.length)return e;let{count:i}=e,a=i+t.length,o=new Float32Array(a*16);o.set(e.matrices.subarray(0,i*16));let s=new Float32Array(a*r);s.set(e.ground.subarray(0,i*r));let c=new Float32Array(a);c.set(e.tints.subarray(0,i));let l=new Uint8Array(a);l.set(e.looks.subarray(0,i));let u=new Bt;return t.forEach((e,t)=>{let a=i+t,d=n.sampleTerrain(e.x,e.z),f=e.h<zy?0:1,p=e.h/Cn,m=p*By[f];u.position.set(e.x,d.y-Vy,e.z),u.rotation.set(0,Ky(e.id*.6180339)*Math.PI*2,0),u.scale.set(m,p,m),u.updateMatrix(),u.matrix.toArray(o,a*16);let h=Math.min(Gy,Math.max(Wy,e.h*Uy)),g=a*r;s[g]=e.x,s[g+1]=d.y,s[g+2]=e.z,s[g+3]=d.nx,s[g+4]=d.ny,s[g+5]=d.nz,s[g+6]=3.15*h,s[g+7]=e.h,s[g+8]=Ky(e.id*.7548777),s[g+9]=1,c[a]=Hy,l[a]=f}),{...e,count:a,matrices:o,ground:s,tints:c,looks:l}}var Jy=4808,Yy=39233,Xy=1831565813,Zy=4,Qy=3,$y=4.2;function eb(e,t){let n=(e,n,r)=>t?Fp(t,e,n)<r+Zy?!1:t.buildings.every(t=>Math.hypot(e-t.x,n-t.z)>=Math.max(t.w,t.d)*.7+r):!0;return{clearOfStructures:n,clearOfResort:(r,i,a)=>t?e.samplePisteSdf(r,i)<a?!1:n(r,i,a):!0}}function tb(e,t){let n=!1;e.addEventListener(`added`,()=>{let r=e.parent;if(n||!r||!r.isScene)return;n=!0;let i=r.onBeforeRender;r.onBeforeRender=function(e,n,r,a){i.call(this,e,n,r,a),t(e,r)}})}function nb(e){let t=new It,n=new vo,r=[],i=[],a=e.meta.resort||null,{clearOfStructures:o,clearOfResort:s}=eb(e,a),c=Ev(),l=Fi(Jy+Math.imul(Yy,Xy)>>>0),u=I.kickers?Cv({terrainData:e,isClear:s,kickers:r}):[],d=Zp(e,s,o),f=Hg(e,d,s,Zo(Xo(u)));n.setTrees(f.ground,f.count,10),n.setStand(f.stand);let p=I.bareSlopes?[]:ly({terrainData:e,rand:l,isClear:s,colliders:n,shadows:i}),m=a?Su().map(t=>Ly(t,e)):[];m.length&&a.lifts.push(...m);let h=a?Pp(e,{markWorldOpaque:b,colliders:n,shadows:i}):null;h&&(h.liftPlan=Ec({terrainData:e,resort:h,colliders:n}),f=ns(f,10,Zo(Dc(h.liftPlan))),f=rs(f,10,a.lifts),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let g=bu();(g.length||m.length)&&(f=ns(f,10,Zo([...g.map(e=>({x:e.x,z:e.z,kx:Math.cos(e.yaw),kz:Math.sin(e.yaw),from:-e.w/2-Qy,to:e.w/2+Qy,half:e.d/2+Qy})),...m.map(Ry)])),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let _=xu();_.length&&(f=qy(f,_,e,10),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let v=f.count,y=f.stand&&e.hasSatellite?new Ds({terrainData:e,rMax:Na.map(e=>e.rMax),trunk:Na.map(e=>e.trunk)}):null;if(y){let t=e.textures.satOuter.image,r=new jr({cover:t.data,width:t.width,elev:e.outerElev,elevSize:e.outerSize,rMax:y.rMax,trunk:y.trunk});n.setFar(r),y.setJumpPlanter(r.planter)}let x=p_({matrices:f.matrices,tints:f.tints,ground:f.ground,looks:f.looks,stand:f.stand,farTiles:y,sharedUniforms:c,terrainTextures:e.textures,coreHalf:J,elevation:e.coreElev,elevationSize:e.coreSize});t.add(x.group);let S=qs({records:f.understory,material:x.materials.near,coreHalf:J});x.group.add(S.group),n.treeShapes=Py({matrices:f.matrices,ground:f.ground,stride:10,looks:f.looks,count:v});let C=dy({rocks:p,group:t,uniforms:c,terrainData:e});u.length&&t.add(wv(u,c,e)),h&&t.add(h.group);let w=a&&I.runFurniture?ky({pistes:a.pistes,terrainData:e,isClear:d}):null;w&&t.add(w.group);let T=H_({items:i,forest:x,trees:{matrices:f.matrices,ground:f.ground,stride:10,looks:f.looks,count:v},uniforms:c,terrainData:e,coreHalf:J});t.add(T.mesh);let E={forest:x.stats,understory:S.stats,rocks:[0,0,0],shadows:0,cullMs:0,cullMaxMs:0};tb(t,(e,t)=>{x.prepare(e);let n=performance.now();am(t),x.cull(t),S.update(t),w&&w.update(t);let r=t.matrixWorld.elements;E.rocks=C.update(r[12],r[13],r[14]),E.shadows=T.update(r[12],r[13],r[14]);let i=performance.now()-n;E.cullMs=i,E.cullMaxMs=Math.max(E.cullMaxMs,i)});for(let t of g)Fu(n,(t,n)=>e.sampleHeight(t,n),{x:t.x,z:t.z,w:t.w,d:t.d,angle:t.yaw},`building part`,$y*t.levels);return{group:t,colliders:n,kickers:r,resort:h,understoryRecords:null,stats:{trees:n.treeCount,rocks:p.length,kickers:u.length,treeColliders:n.treeCount,shadows:i.length+v,runPoles:w?w.total:0,resort:h?h.stats:null,render:E},update(e,t,n,r=0){let i=Dv(c,e,t,n,r);h&&h.update(r,i)}}}var rb=3,ib=.08;function ab(e,t=rb){let n=Math.floor(e.sampleRate*t),r=Math.floor(e.sampleRate*ib),i=new Float32Array(n+r),a=0,o=0,s=0;for(let e=0;e<i.length;e++){let t=Math.random()*2-1;a=.997*a+t*.029,o=.985*o+t*.032,s=.95*s+t*.048,i[e]=Math.max(-1,Math.min(1,(a+o+s+t*.16)*1.4))}for(let e=0;e<r;e++){let t=e/r;i[e]=i[e]*t+i[n+e]*(1-t)}let c=e.createBuffer(1,n,e.sampleRate);return c.copyToChannel(i.subarray(0,n),0),c}function ob(e,t,n,r,i,a){let o=e.createBufferSource();o.buffer=t,o.loop=!0;let s=Math.random()*t.duration,c=e.createBiquadFilter();c.type=r,c.frequency.value=i,c.Q.value=a;let l=e.createStereoPanner(),u=e.createGain();return u.gain.value=1e-4,o.connect(c).connect(l).connect(u).connect(n),o.start(0,s),{source:o,filter:c,panner:l,gain:u}}var sb=1e-4,cb=105,lb=15,ub=18,db=.15,fb=new Set([`packed`,`corn`,`groomed`]),pb=new Set([`packed`,`corn`,`groomed`,`crust`]),mb=new Set([`ice`,`granite`]);function hb(e,t,n){let r=e===`powder`?t*.44:fb.has(e)?t*.14:sb,i=t*.2;pb.has(e)?i=t*.34:e===`powder`&&(i=t*.12);let a=n*.14;return mb.has(e)?a=t*.4+n*.24:e===`crust`&&(a=t*.15+n*.18),{powder:r,edge:i,chatter:a}}var gb=class{constructor(e,t,n){let r=(r,i,a)=>ob(e,t,n,r,i,a);this.wind=r(`bandpass`,260,.9),this.windHigh=r(`highpass`,1400,.7),this.powder=r(`lowpass`,620,.7),this.edge=r(`bandpass`,1850,1.4),this.chatter=r(`bandpass`,3600,3.8),this.sluff=r(`bandpass`,920,.8),this.breath=r(`bandpass`,720,1.8),this.avalancheLow=r(`lowpass`,115,1.1),this.avalancheMid=r(`bandpass`,380,.75),this.spray=r(`bandpass`,2400,1.1),this.breathPhase=0}update(e,t,n,r,i){let a=t.speed*3.6;this.updateWind(e,t,a,+(n.id===`storm`)),this.updateSnow(e,t,a),this.updateBreath(e,t,a,i),this.updateAvalanche(e,r);let o=Math.max(t.faceShotIntensity||0,(t.bowWave||0)*.55);this.spray.gain.gain.setTargetAtTime(Math.max(sb,o*.19),e,.06),this.spray.filter.frequency.setTargetAtTime(1950+o*1350,e,.06)}updateWind(e,t,n,r){let i=Math.min(1,n/cb),a=(.04+(Math.max(.08,Math.min(.45,(t.y-1600)/3600))+r*.35)*.12+i*i*.42)*(t.grounded?1:1.32);this.wind.filter.frequency.setTargetAtTime(180+i*720+(t.grounded?0:160),e,.08),this.wind.gain.gain.setTargetAtTime(a,e,.08);let o=i*i*(t.grounded?.06:.15)+r*.05;this.windHigh.gain.gain.setTargetAtTime(o,e,.08)}updateSnow(e,t,n){let r=Math.abs(Math.sin(t.slipAngle)),i=t.grounded&&!t.crashed?Math.min(1,t.speed/lb):0,a=Math.min(1,Math.abs(t.edgeAngle)),o=i*(.24+r*1.15+(t.sideslip||0)*.72+a*.42),s=t.surface.id,c=hb(s,o,t.washOut||0),l=Math.max(-.78,Math.min(.78,-t.edgeAngle*.78)),u=t.grounded?.05:.025,d=(t,n,r,i=.05)=>{t.gain.gain.setTargetAtTime(Math.max(sb,n),e,u),t.filter.frequency.setTargetAtTime(r,e,.06),t.panner.pan.setTargetAtTime(l,e,i)};d(this.powder,c.powder,380+i*520+r*300),d(this.edge,c.edge,1400+n*16+r*700),d(this.chatter,c.chatter,s===`granite`?2400:3400+n*14),this.sluff.gain.gain.setTargetAtTime(Math.max(sb,t.sluffTrigger*.14),e,.25)}updateBreath(e,t,n,r){this.breathPhase+=r*(2.2+t.breathing*1.4);let i=Math.max(0,1-n/ub),a=t.breathing>db?(t.breathing-db)*i:0,o=Math.sin(this.breathPhase);this.breath.filter.frequency.setTargetAtTime(o>0?820:520,e,.08);let s=a*Math.abs(o)**1.6*.16;this.breath.gain.gain.setTargetAtTime(Math.max(sb,s),e,.08)}updateAvalanche(e,t){let n=t&&t.active?t.proximity:0;this.avalancheLow.gain.gain.setTargetAtTime(Math.max(sb,n*.62),e,.16),this.avalancheMid.gain.gain.setTargetAtTime(Math.max(sb,n*.36),e,.16),this.avalancheMid.filter.frequency.setTargetAtTime(260+n*380,e,.16)}},_b=(e,t,n)=>Math.max(t,Math.min(n,e)),vb=class{constructor(e,t,n){this.ctx=e,this.noise=t,this.output=n}panned(e){let t=this.ctx.createStereoPanner();return t.pan.value=e,t.connect(this.output),t}noiseHit(e,{type:t,frequency:n,q:r=1,level:i,decay:a,offsetRange:o=1.5,length:s,to:c=this.output}){let l=this.ctx.createBufferSource();l.buffer=this.noise;let u=this.ctx.createBiquadFilter();u.type=t,u.frequency.setValueAtTime(n,e),u.Q.value=r;let d=this.ctx.createGain();return d.gain.setValueAtTime(i,e),d.gain.exponentialRampToValueAtTime(.001,e+a),l.connect(u).connect(d).connect(c),l.start(e,Math.random()*o,s??a+.05),u}toneDrop(e,{type:t=`sine`,from:n,to:r,glide:i,level:a,decay:o,floor:s=.001,out:c=this.output}){let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(r,e+i);let u=this.ctx.createGain();u.gain.setValueAtTime(a,e),u.gain.exponentialRampToValueAtTime(s,e+o),l.connect(u).connect(c),l.start(e),l.stop(e+o+.01)}impact(e,t,n){let r=this.ctx.currentTime;this.toneDrop(r,{from:n?95:t?76:118,to:28,glide:n?.38:.22,level:Math.min(.65,.18+e*.35),decay:n?.42:.25}),this.noiseHit(r,{type:t?`lowpass`:`bandpass`,frequency:t?950:2100,level:Math.min(.55,.14+e*.32),decay:n?.85:.42,length:.9})}pop(e){let t=this.ctx.currentTime;this.noiseHit(t,{type:`bandpass`,frequency:650,level:.14+e*.16,decay:.18,offsetRange:1,length:.2}).frequency.exponentialRampToValueAtTime(1900,t+.14),this.toneDrop(t,{type:`triangle`,from:1950+e*550,to:420,glide:.038,level:.11+e*.1,decay:.042,floor:8e-4})}avalancheCrack(){let e=this.ctx.currentTime;this.toneDrop(e,{from:64,to:22,glide:.95,level:.75,decay:1.15}),this.noiseHit(e,{type:`bandpass`,frequency:280,q:.6,level:.55,decay:1.4,length:1.5})}polePlant(e,t,n){let r=this.ctx.currentTime,i=this.panned(_b(e*.56,-.75,.75));this.noiseHit(r,{type:`bandpass`,frequency:n?720:1650,q:n?1:2.2,level:Math.min(.32,.09+t*.14),decay:.095,offsetRange:1.8,length:.12,to:i}).frequency.exponentialRampToValueAtTime(n?260:620,r+.085),this.toneDrop(r,{type:`triangle`,from:n?640:1480,to:140,glide:.03,level:.04+t*(n?.045:.09),decay:.034,floor:8e-4,out:i})}treeWhoosh(e,t,n){let r=this.ctx.currentTime,i=_b(n/20,.35,1.5),a=_b(.44-i*.16,.18,.46),o=this.ctx.createStereoPanner();o.pan.setValueAtTime(_b(e*.85,-.92,.92),r),o.pan.linearRampToValueAtTime(_b(e*.35,-.92,.92),r+a),o.connect(this.output);let s=this.ctx.createBufferSource();s.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=`bandpass`,c.Q.value=1.65,c.frequency.setValueAtTime(760+i*640,r),c.frequency.exponentialRampToValueAtTime(195,r+a);let l=this.ctx.createGain();l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(Math.min(.42,(.09+t*.26)*i),r+a*.28),l.gain.exponentialRampToValueAtTime(8e-4,r+a),s.connect(c).connect(l).connect(o),s.start(r,Math.random()*1.5,a+.04)}creak(e,{from:t,to:n,glide:r,band:i,q:a,peak:o,attack:s,decay:c,out:l=this.output}){let u=this.ctx.createOscillator();u.type=`sawtooth`,u.frequency.setValueAtTime(t,e),u.frequency.exponentialRampToValueAtTime(n,e+r);let d=this.ctx.createBiquadFilter();d.type=`bandpass`,d.frequency.value=i,d.Q.value=a;let f=this.ctx.createGain();f.gain.setValueAtTime(6e-4,e),f.gain.linearRampToValueAtTime(o,e+s),f.gain.exponentialRampToValueAtTime(6e-4,e+c),u.connect(d).connect(f).connect(l),u.start(e),u.stop(e+c+.02)}bootCreak(e){let t=155+Math.random()*40;this.creak(this.ctx.currentTime,{from:t,to:t*.76,glide:.14,band:460,q:6.5,peak:.032*Math.min(1,e),attack:.04,decay:.16})}distantIceGroan(){let e=48+Math.random()*44;this.creak(this.ctx.currentTime,{from:e,to:e*.52,glide:1.45,band:210+Math.random()*240,q:4.2,peak:.085,attack:.14,decay:1.75,out:this.panned((Math.random()-.5)*1.4)})}},yb=22050,bb=Math.PI*2;function xb(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Sb(e,t,n=.9){let r=1e-6;for(let e=0;e<t.length;e++)r=Math.max(r,Math.abs(t[e]));let i=n/r;for(let e=0;e<t.length;e++)t[e]*=i;let a=e.createBuffer(1,t.length,yb);return a.copyToChannel(t,0),a}function Cb(e,t){let n=e.length-t;for(let r=0;r<t;r++){let i=r/t;e[r]=e[r]*i+e[n+r]*(1-i)}return e.subarray(0,n)}function wb(e,t){let n=Math.exp(-Math.PI*t/yb),r=2*n*Math.cos(bb*e/yb),i=-n*n,a=0,o=0;return e=>{let t=e*(1-n)+r*a+i*o;return o=a,a=t,t}}function Tb(e){let t=yb*4,n=new Float32Array(t),r=xb(16850),i=[[49,1],[98,.8],[147,.34],[196,.3],[293,.14],[441,.07],[587,.04]],a=i.map(()=>r()*bb),o=Math.floor(yb*.1),s=new Float32Array(90405),c=0;for(let e=0;e<s.length;e++)c+=(r()*2-1-c)*.035,s[e]=c;let l=Cb(s,o);for(let e=0;e<t;e++){let t=e/yb,r=0;i.forEach(([e,n],i)=>{r+=n*Math.sin(bb*e*t+a[i])});let o=.86+.14*Math.sin(bb*.5*t);n[e]=r*o*.5+l[e]*1.6}return Sb(e,n,.8)}var Eb=[[730,1090],[530,1840],[270,2290],[570,840],[300,870],[440,1020]];function Db(e,t,n){let r=105+t()*120,i=Math.floor(t()*yb*.5),a=0;for(;i<e.length;){let o=3+Math.floor(t()*7);for(let s=0;s<o&&i<e.length;s++){let o=Math.floor(yb*(.11+t()*.17)),[s,c]=Eb[Math.floor(t()*Eb.length)],l=wb(s,110),u=wb(c,170),d=1+(t()-.5)*.18;for(let t=0;t<o&&i+t<e.length;t++){let s=t/o;a+=r*(1+(d-1)*s)/yb;let c=a%1*2-1,f=Math.sin(Math.PI*s)**.7;e[i+t]+=(l(c)*1+u(c)*.55)*f*n}i+=o+Math.floor(t()*yb*.05)}i+=Math.floor(yb*(.3+t()*1.1))}}function Ob(e){let t=yb,n=new Float32Array(220500),r=xb(30659);for(let e=0;e<7;e++)Db(n,r,.45+r()*.55);return Sb(e,Cb(n,t),.7)}function kb(e,t,n,r,i,a){let o=Math.max(2,Math.round(yb/n)),s=new Float32Array(o);for(let e=0;e<o;e++)s[e]=a()*2-1;let c=Math.min(e.length-t,Math.floor(yb*i)),l=0;for(let n=0;n<c;n++){let i=n%o,a=s[i];s[i]=(a+l)*.4985,l=a,e[t+n]+=a*r*(1-n/c)}}function Ab(e,t,n){let r=Math.min(e.length-t,Math.floor(yb*.16)),i=0;for(let a=0;a<r;a++){let o=a/r;i+=(46+70*(1-o)**3)/yb,e[t+a]+=Math.sin(bb*i)*(1-o)**2*n}}var jb=[[0,2,3,2,4,-1,3,2],[0,2,3,4,5,4,3,-1],[3,4,5,4,3,2,0,-1],[2,3,2,0,1,0,-1,-1]],Mb=[0,3,2,0],Nb=[0,3,5,7,10,12],Pb=196,Fb=104;function Ib(e){let t=Math.round(yb*60/Fb/2),n=t*8,r=n*jb.length,i=Math.floor(yb*.5),a=new Float32Array(r+i),o=xb(15049),s=(e,t=0)=>Pb*2**(Nb[e]/12+t);return jb.forEach((e,r)=>{let i=r*n;e.forEach((e,n)=>{e>=0&&kb(a,i+n*t,s(e),.5,.7,o)});let c=Mb[r];for(let e of[0,3,6])kb(a,i+e*t,s(c,-2),.8,.5,o);for(let e of[0,4])Ab(a,i+e*t,.7)}),Sb(e,Cb(a,i),.75)}var Lb=Object.freeze({drive:{refM:9,maxM:170,level:.34},crowd:{refM:7,maxM:130,level:.3},music:{refM:10,maxM:150,level:.2},clatter:{refM:6,maxM:120,level:.34}}),Rb=7.5,zb=/ресторан|кафе|бар|cafe|restaurant/i;function Bb(e){return e.filter(e=>e.name&&zb.test(e.name)).map(e=>({x:e.x,z:e.z,music:!0,crowd:.8}))}function Vb(e){let t=[],n=[];for(let r of e?.lifts??[])r.points.filter(e=>e.kind===`station`).forEach((e,n)=>t.push({x:e.x,y:e.y,z:e.z,gain:n===0?1:.55})),r.points.filter(e=>e.kind===`pylon`).forEach((e,t)=>n.push({x:e.x,y:e.y,z:e.z,interval:Rb,phase:t*.37%1}));let{kaprizTerrace:r,midCafeTerrace:i,rental:a,topDeck:o}=Ql,s=[...r?[{x:r.x,z:r.z,music:!0,crowd:1},{x:i.x,z:i.z,music:!0,crowd:.8},{x:a.x,z:a.z,music:!1,crowd:.7},{x:o.x,z:o.z,music:!1,crowd:.45}]:[],...Bb(e?.buildings??[])],c=(e?.lifts??[]).map(e=>e.points[0]).sort((e,t)=>e.y-t.y)[0];return c&&s.push({x:c.x,z:c.z,music:!1,crowd:1}),{drives:t,towers:n,gatherings:s}}function Hb(e,t){if(e>=t.maxM)return 0;let n=Math.min(1,t.refM/Math.max(.1,e)),r=e/t.maxM,i=1-r*r*(3-2*r);return t.level*n*i}function Ub(e){return Math.max(520,7800/(1+e/28))}var Wb=2,Gb=2,Kb=1,qb=1e-4,Jb=.25,Yb=.18,Xb=.9,Zb=.19,Qb=90,$b=.65,ex=.6,tx=class{constructor(e,t,n,r){this.ctx=e,this.profile=r,this.site=null,this.source=e.createBufferSource(),this.source.buffer=t,this.source.loop=!0,this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=2e3,this.panner=e.createStereoPanner(),this.gain=e.createGain(),this.gain.gain.value=qb,this.source.connect(this.filter).connect(this.panner).connect(this.gain).connect(n),this.source.start(0,Math.random()*t.duration)}drive(e,t,n,r){if(this.site=t,!t){this.gain.gain.setTargetAtTime(qb,e,Yb);return}let i=t.x-n.x,a=(t.y??n.y)-n.y,o=t.z-n.z,s=Math.sqrt(i*i+a*a+o*o),c=Hb(s,this.profile)*(t.weight??1)*r,l=s>.5?(i*n.rightX+o*n.rightZ)/s:0;this.gain.gain.setTargetAtTime(Math.max(qb,c),e,Yb),this.filter.frequency.setTargetAtTime(Ub(s),e,Yb),this.panner.pan.setTargetAtTime(l*Math.min(.85,.35+s/60),e,Yb)}};function nx(e,t,n,r){let i=[];for(let n of e){let e=(n.x-t.x)**2+(n.z-t.z)**2;e<r*r&&i.push({site:n,d2:e})}return i.sort((e,t)=>e.d2-t.d2),i.slice(0,n).map(e=>e.site)}var rx=class{constructor(e,t,n,r){this.ctx=e,this.output=e.createGain(),this.output.connect(t),this.noise=n,this.setResort(r);let i=Tb(e),a=Ob(e),o=Ib(e),s=(t,n,r)=>Array.from({length:t},()=>new tx(e,n,this.output,r));this.driveVoices=s(Wb,i,Lb.drive),this.crowdVoices=s(Gb,a,Lb.crowd),this.musicVoices=s(Kb,o,Lb.music),this.retargetIn=0,this.nextClatter=0,this.listener={x:0,y:0,z:0,rightX:1,rightZ:0}}setResort(e){this.sites=Vb(e),this.crowdSites=this.sites.gatherings.map(e=>({...e,weight:e.crowd})),this.musicSites=this.sites.gatherings.filter(e=>e.music),this.driveSites=this.sites.drives.map(e=>({...e,weight:e.gain})),this.retargetIn=0}update(e,t,n,r,i,a,o){let{listener:s}=this;s.x=t,s.y=n,s.z=r,s.rightX=Math.cos(i),s.rightZ=Math.sin(i);let c=(1-Math.min(1,a/Qb)*$b)*(o?ex:1);this.retargetIn-=e,this.retargetIn<=0&&(this.retargetIn=Jb,this.assign(this.driveVoices,this.driveSites,Lb.drive.maxM,c),this.assign(this.crowdVoices,this.crowdSites,Lb.crowd.maxM,c),this.assign(this.musicVoices,this.musicSites,Lb.music.maxM,c)),this.scheduleClatter(c)}assign(e,t,n,r){let i=this.ctx.currentTime,a=nx(t,this.listener,e.length,n),o=a.filter(t=>!e.some(e=>e.site===t));for(let t of e){let e=a.includes(t.site)?t.site:o.shift()??null;t.drive(i,e,this.listener,r)}}scheduleClatter(e){let t=this.ctx.currentTime;if(t<this.nextClatter)return;let[n]=nx(this.sites.towers,this.listener,1,Lb.clatter.maxM);if(!n){this.nextClatter=t+1;return}let r=n.x-this.listener.x,i=n.z-this.listener.z,a=Math.hypot(r,n.y-this.listener.y,i),o=Hb(a,Lb.clatter)*e,s=t+(1-(t/n.interval+n.phase)%1)*n.interval;if(o>.002){let e=a>.5?(r*this.listener.rightX+i*this.listener.rightZ)/a:0;this.clack(s,o,e,a),this.clack(s+Zb,o*.7,e,a)}this.nextClatter=s+Math.max(Xb,n.interval*.5)}clack(e,t,n,r){let{ctx:i}=this,a=i.createStereoPanner();a.pan.value=n*.8,a.connect(this.output);let o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.value=Ub(r),o.connect(a);let s=i.createOscillator();s.type=`triangle`,s.frequency.setValueAtTime(240+Math.random()*70,e),s.frequency.exponentialRampToValueAtTime(120,e+.07);let c=i.createGain();c.gain.setValueAtTime(t,e),c.gain.exponentialRampToValueAtTime(4e-4,e+.11),s.connect(c).connect(o),s.start(e),s.stop(e+.12);let l=i.createBufferSource();l.buffer=this.noise;let u=i.createBiquadFilter();u.type=`bandpass`,u.frequency.value=1500,u.Q.value=2.4;let d=i.createGain();d.gain.setValueAtTime(t*.55,e),d.gain.exponentialRampToValueAtTime(4e-4,e+.06),l.connect(u).connect(d).connect(o),l.start(e,Math.random()*2,.08)}},ix=.68,ax=.75,ox=2750,sx=22,cx=12,lx=400,ux=class{constructor(){this.ctx=null,this.enabled=!1,this.muted=!1,this.volume=1,this.master=null,this.bed=null,this.shots=null,this.noise=null,this.resortData=null,this.ambience=null,this.listenerOverride=null,this.ears={x:0,y:0,z:0,yaw:0},this.groanIn=cx}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination),this.noise=ab(this.ctx),this.bed=new gb(this.ctx,this.noise,this.master),this.shots=new vb(this.ctx,this.noise,this.master),window.requestIdleCallback?window.requestIdleCallback(()=>this.startAmbience(),{timeout:lx}):setTimeout(()=>this.startAmbience(),lx))}setResort(e){this.resortData=e,this.ambience&&this.ambience.setResort(e)}setListener(e,t,n,r){if(e===void 0){this.listenerOverride=null;return}let i=this.ears;i.x=e,i.y=t,i.z=n,i.yaw=r,this.listenerOverride=i}startAmbience(){this.ambience=new rx(this.ctx,this.master,this.noise,this.resortData)}setMasterLevel(e){let t=this.muted?0:ix*this.volume;this.master.gain.setTargetAtTime(t,this.ctx.currentTime,e)}resumeContext(){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}unlock(){this.init(),this.ctx&&(this.resumeContext(),this.enabled=!0,this.muted||this.setMasterLevel(.15))}setVolume(e){this.volume=Math.max(0,Math.min(1,Number(e)||0)),this.muted=this.volume===0,this.ctx&&(this.volume>0&&this.resumeContext(),this.setMasterLevel(.06))}toggleMute(){return this.init(),this.ctx?(this.resumeContext(),this.enabled=!0,this.muted=!this.muted,!this.muted&&this.volume<=.01&&(this.volume=ax),this.setMasterLevel(.1),!this.muted):!1}get audible(){return!!this.ctx&&this.enabled&&!this.muted}playImpact(e=.6,t=!0,n=!1){this.audible&&this.shots.impact(e,t,n)}playPop(e=.5){this.audible&&this.shots.pop(e)}playAvalancheCrack(){this.audible&&this.shots.avalancheCrack()}playPolePlant(e=1,t=.7,n=!0){this.audible&&this.shots.polePlant(e,t,n)}playTreeWhoosh(e=.7,t=.7,n=18){this.audible&&this.shots.treeWhoosh(e,t,n)}playBootCreak(e=.5){this.audible&&this.shots.bootCreak(e)}update(e,t,n=null,r=.016){if(this.audible&&(this.bed.update(this.ctx.currentTime,e,t,n,r),this.updateDistantIce(e,n,r),this.ambience)){let n=this.listenerOverride??e;this.ambience.update(r,n.x,n.y,n.z,n.yaw,e.speed*3.6,t.id===`storm`)}}updateDistantIce(e,t,n){if(this.groanIn-=n,this.groanIn>0)return;this.groanIn=11+Math.random()*14;let r=e.speed*3.6<sx&&!(t&&t.active);e.y>ox&&r&&this.shots.distantIceGroan()}},dx=3,fx=7500,px=8,mx=400,hx=4,gx=.09,_x=72,vx=5,yx=1.52,bx=12e3,xx=260,Sx=2,Cx=90,wx=.01,Tx=.6,Ex=7,Dx=(e,t,n)=>e.has(t)||e.has(n)?1:0,Ox=e=>Math.max(-1,Math.min(1,e));function kx(e,t){let n=new q,r=new q,i=new q,a=new q,o=new q,s=new Zt(0,0,0,`YXZ`),c=0,l=0,u=70,d=(e,t)=>Math.abs(e)<=23500&&Math.abs(t)<=23500,f=()=>{s.set(l,-c,0),e.quaternion.setFromEuler(s),e.position.copy(n);let r=n.y-t.sampleHeight(n.x,n.z),i=Ht.clamp(r*.04,gx,4);(e.fov!==_x||Math.abs(e.near-i)>e.near*.05)&&(e.fov=_x,e.near=i,e.updateProjectionMatrix())};return{enter(){a.set(0,0,-1).applyQuaternion(e.quaternion),c=Math.atan2(a.x,-a.z),l=-.22,n.copy(e.position),n.y=Math.max(n.y,t.sampleHeight(n.x,n.z)+35),r.set(0,0,0),f()},exit(){e.near=gx,e.fov=86,e.updateProjectionMatrix()},pose(){return{x:n.x,y:n.y,z:n.z,yaw:c,pitch:l}},setPose(e){n.set(e.x,Math.max(e.y,t.sampleHeight(e.x,e.z)+dx),e.z),c=e.yaw,l=Ht.clamp(e.pitch,-1.52,yx),r.set(0,0,0),f()},look(e,t){c+=e,l=Ht.clamp(l+t,-1.52,yx)},adjustSpeed(e){u=Ht.clamp(u*Math.exp(-e*.0015),px,mx)},update(e,s,d){let p=Ox(Dx(s,`KeyW`,`ArrowUp`)-Dx(s,`KeyS`,`ArrowDown`)+d.fore),m=Ox(Dx(s,`KeyD`,`ArrowRight`)-Dx(s,`KeyA`,`ArrowLeft`)+d.strafe),h=Ox(Dx(s,`Space`,`KeyE`)-Dx(s,`KeyQ`,`ControlLeft`)+d.lift),g=u*(Dx(s,`ShiftLeft`,`ShiftRight`)?hx:1),_=Math.cos(l);if(a.set(Math.sin(c)*_,Math.sin(l),-Math.cos(c)*_),o.set(Math.cos(c),0,Math.sin(c)),i.set(0,0,0).addScaledVector(a,p).addScaledVector(o,m),i.y+=h,i.lengthSq()>1&&i.normalize(),i.multiplyScalar(g),e>0){r.lerp(i,1-Math.exp(-e*vx)),n.addScaledVector(r,e),n.x=Ht.clamp(n.x,-sn,sn),n.z=Ht.clamp(n.z,-sn,sn);let a=t.sampleHeight(n.x,n.z)+dx;n.y<a&&(n.y=a,r.y=Math.max(0,r.y)),n.y>fx&&(n.y=fx,r.y=Math.min(0,r.y))}f()},focusPoint(e){return e.set(n.x+Math.sin(c)*45,n.z-Math.cos(c)*45)},canLandAt:d,spotAt(e,n){if(!d(e,n))return null;let r=t.sampleTerrain(e,n);return{x:e,z:n,yaw:r.slopeDeg>3&&Math.hypot(r.gx,r.gz)>.001?Math.atan2(-r.gx,r.gz):c}},landingSpot(){return this.spotAt(n.x,n.z)},aimPoint(e){let r=Math.cos(l),i=Math.sin(c)*r,a=Math.sin(l),o=-Math.cos(c)*r,s=e=>n.y+a*e-t.sampleHeight(n.x+i*e,n.z+o*e),u=0,d=Sx;for(let r=0;r<xx&&d<bx;r++){let r=s(d);if(r<=0){let r=u,a=d;for(let e=0;e<Ex;e++){let e=(r+a)/2;s(e)>0?r=e:a=e}let c=n.x+i*a,l=n.z+o*a;return e.set(c,t.sampleHeight(c,l),l),!0}u=d,d+=Ht.clamp(r*Tx,Sx+d*wx,Cx)}return!1},get speed(){return r.length()},get yaw(){return c}}}var Ax=`(pointer: coarse) and (hover: none)`,jx=()=>window.matchMedia(Ax).matches;function Mx(){return window.navigator.standalone===!0||window.matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches}function Nx(){let e=window.navigator.userAgent;return/iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&window.navigator.maxTouchPoints>1}function Px(){if(!jx()||Mx()||Ie()||document.fullscreenElement)return;let e=document.documentElement;document.fullscreenEnabled&&typeof e.requestFullscreen==`function`&&e.requestFullscreen({navigationUI:`hide`}).then(Fx,()=>{})}function Fx(){let e=window.screen.orientation;e&&typeof e.lock==`function`&&e.lock(`landscape`).catch(()=>{})}function Ix(e,t){let n=window.matchMedia(`${Ax} and (orientation: portrait)`);n.addEventListener(`change`,()=>{n.matches&&e.started&&!e.userPaused&&t()})}var Lx=`
#locker { position: fixed; inset: 0; z-index: 60; display: none; pointer-events: none; color: var(--snow); }
#locker.open { display: block; }
#lockerPanel {
  position: absolute; top: 14px; bottom: 14px; left: 14px; width: min(500px, calc(100vw - 28px));
  display: flex; flex-direction: column; pointer-events: auto; overflow: hidden; background: var(--panel-solid);
  clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
}
.lk-head { display: flex; align-items: center; justify-content: space-between; padding: 14px 16px 8px; }
.lk-title { font-size: 21px; font-weight: 800; }
.lk-sub { font-size: 12px; color: var(--mist); margin-top: 2px; }
.lk-close { width: 34px; height: 34px; border: 0; background: var(--ink-3); color: var(--snow); font-size: 18px; cursor: pointer; }
.lk-close:hover { background: #2f4950; }
.lk-tabs { display: flex; flex-wrap: wrap; gap: 3px; padding: 2px 16px 10px; border-bottom: 1px solid var(--line); }
.lk-tab { padding: 6px 10px; border: 0; background: var(--ink-3); color: var(--mist); font-size: 12px; font-weight: 600; cursor: pointer; }
.lk-tab:hover { color: var(--snow); }
.lk-tab.active { background: var(--lake); color: #06211f; }
.lk-body { flex: 1; min-height: 0; overflow-y: auto; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 8px; touch-action: pan-y; }
.lk-note { font-size: 12px; line-height: 1.45; color: var(--mist); }
.lk-card { display: block; width: 100%; text-align: left; padding: 11px 12px; cursor: pointer; color: inherit; border: 0; background: var(--ink-2); font: inherit; }
.lk-card:hover { background: var(--ink-3); }
.lk-card.sel { background: rgba(53, 189, 179, 0.2); box-shadow: inset 3px 0 0 var(--lake); }
.lk-card-top { display: flex; gap: 11px; align-items: center; }
.lk-deck { flex: none; width: 62px; height: 16px; border-radius: 8px; }
.lk-name { font-size: 14px; font-weight: 700; }
.lk-type { font-size: 11px; color: var(--mist); }
.lk-desc { font-size: 12px; color: var(--mist); margin: 6px 0 7px; line-height: 1.35; }
.lk-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 14px; }
.lk-stat { display: grid; grid-template-columns: 68px 1fr; align-items: center; gap: 6px; font-size: 10.5px; color: var(--mist); }
.lk-bar { height: 4px; background: rgba(242, 245, 242, 0.13); overflow: hidden; }
.lk-bar i { display: block; height: 100%; background: var(--lake); }
.lk-swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 6px; }
.lk-swatch { padding: 8px; cursor: pointer; text-align: center; font-size: 11.5px; color: inherit; font-family: inherit; border: 0; background: var(--ink-2); }
.lk-swatch:hover { background: var(--ink-3); }
.lk-swatch.sel { background: rgba(53, 189, 179, 0.2); box-shadow: inset 0 -3px 0 var(--lake); }
.lk-dot { display: block; width: 36px; height: 36px; margin: 0 auto 5px; border-radius: 50%; border: 2px solid rgba(242, 245, 242, 0.3); }
.lk-go { margin: 10px 16px 14px; padding: 12px; border: 0; background: var(--lake); color: #06211f; font-size: 15px; font-weight: 700; cursor: pointer; }
.lk-go:hover { background: #4fd0c6; }
#lockerMap { flex: none; width: 100%; max-height: 52vh; display: block; background: #e9eff6; touch-action: manipulation; }
#lockerMap .pst { fill: none; stroke-linecap: round; stroke-linejoin: round; cursor: pointer; }
#lockerMap .pst:hover { stroke-width: 34; }
#lockerMap .lft { fill: none; stroke: #14181f; stroke-width: 9; stroke-dasharray: 24 12; cursor: pointer; }
#lockerMap .lft:hover { stroke: var(--felt); }
.lk-legend { display: flex; flex-wrap: wrap; gap: 5px 12px; font-size: 11px; color: var(--mist); }
.lk-legend i { display: inline-block; width: 16px; height: 4px; margin-right: 5px; vertical-align: middle; }
.lk-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; background: var(--ink-2); font-size: 12.5px; }
.lk-row b { display: block; font-size: 13px; }
.lk-row span { color: var(--mist); font-size: 11px; }
.lk-mini { flex: none; padding: 6px 10px; border: 0; background: var(--lake); color: #06211f; font-weight: 700; font-size: 12px; cursor: pointer; }
.lk-mini:hover { background: #4fd0c6; }
.lk-h { font-size: 12px; font-weight: 700; margin-top: 4px; color: var(--lake); }
@media (max-width: 640px) {
  #lockerPanel { top: auto; left: 0; right: 0; bottom: 0; width: 100%; height: 62vh; clip-path: none; }
  .lk-stats { grid-template-columns: 1fr; }
}
`,Rx=[[`ski`,`Лыжи`],[`board`,`Сноуборд`],[`jacket`,`Куртка`],[`pants`,`Штаны`],[`gloves`,`Перчатки`],[`helmet`,`Шлем`],[`goggles`,`Маска`],[`poles`,`Палки`],[`map`,`Трассы`]],zx={jacket:E,pants:be,gloves:P,helmet:s,goggles:l,poles:t},Bx={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},Vx={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},Hx=e=>e.rgb?`rgb(${e.rgb.join(`,`)})`:`#${e.hex.toString(16).padStart(6,`0`)}`,Ux=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r};function Wx(e){let t=Ux(`div`,`lk-stats`),n=[[`Скорость`,1/e.glide,.92,1.18],[`Сцепление`,e.grip,.85,1.2],[`Поворот`,e.turn,.78,1.34],[`Целина`,e.float,.68,1.52],[`Прыжок`,e.pop,.88,1.34]];for(let[e,r,i,a]of n){let n=Ux(`div`,`lk-stat`);n.append(Ux(`span`,``,e));let o=Ux(`div`,`lk-bar`),s=document.createElement(`i`);s.style.width=`${Math.round(18+(r-i)/(a-i)*82)}%`,o.append(s),n.append(o),t.append(n)}return t}function Gx({gear:e,resort:t,onChange:n,onOpen:r,onClose:i,onRide:a,onPiste:o,isPisteHidden:s=()=>!1}){let c=document.createElement(`style`);c.textContent=Lx,document.head.append(c);let l=Ux(`div`);l.id=`locker`,l.setAttribute(`role`,`dialog`),l.setAttribute(`aria-label`,`Снаряжение`);let u=Ux(`div`);u.id=`lockerPanel`;let d=Ux(`div`,`lk-head`),f=Ux(`div`),p=Ux(`div`,`lk-title`,`СНАРЯЖЕНИЕ`),m=Ux(`div`,`lk-sub`);f.append(p,m);let h=Ux(`button`,`lk-close`,`×`);h.type=`button`,h.title=`Закрыть (I / Esc)`,h.setAttribute(`aria-label`,`Закрыть`),d.append(f,h);let g=Ux(`div`,`lk-tabs`);g.setAttribute(`role`,`tablist`);let _=Ux(`div`,`lk-body`),v=Ux(`button`,`lk-go`,`На склон`);v.type=`button`,u.append(d,g,_,v),l.append(u),document.body.append(l);let y=e.discipline===`board`?`board`:`ski`,b=!1,x=new Map,C=()=>{let t=S(e);m.textContent=`${e.discipline===`board`?`Сноуборд`:`Лыжи`}: ${t.name} · ${t.lengthCm} см`},w=(t,r)=>{let i=t===`ski`==(e.discipline===`ski`);for(let a of r){let r=Ux(`button`,`lk-card${i&&e[t]===a.id?` sel`:``}`);r.type=`button`;let o=Ux(`div`,`lk-card-top`),s=Ux(`span`,`lk-deck`),c=a.art||{base:`#d9dee6`,accent:`#e64e24`};s.style.background=`linear-gradient(90deg, ${c.base} 0 58%, ${c.accent} 58% 74%, ${c.base} 74%)`;let l=Ux(`div`);l.append(Ux(`div`,`lk-name`,a.name),Ux(`div`,`lk-type`,`${a.type} · ${a.lengthCm} см · талия ${a.waistMm} мм`)),o.append(s,l),r.append(o,Ux(`div`,`lk-desc`,a.desc),Wx(a.mods)),r.addEventListener(`click`,()=>{e[t]=a.id,e.discipline=t,n(),D()}),_.append(r)}},T=t=>{t===`poles`&&e.discipline===`board`&&_.append(Ux(`div`,`lk-note`,`На сноуборде палки не нужны. Цвет применится, когда вернёшься на лыжи.`));let r=Ux(`div`,`lk-swatches`);for(let i of zx[t]){let a=Ux(`button`,`lk-swatch${e[t]===i.id?` sel`:``}`);a.type=`button`;let o=Ux(`span`,`lk-dot`);o.style.background=Hx(i),a.append(o,document.createTextNode(i.name)),a.addEventListener(`click`,()=>{e[t]=i.id,n(),D()}),r.append(a)}_.append(r)},E=()=>{let e=t.pisteAreas??[],n=[...t.pistes.flatMap(e=>e.points.map(e=>[e[0],e[1]])),...e.flatMap(e=>e.points),...t.lifts.flatMap(e=>e.points.map(e=>[e.x,e.z]))],r=n.map(e=>e[0]),i=n.map(e=>e[1]),c=Math.min(...r)-70,l=Math.min(...i)-70,u=Math.max(...r)-c+70,d=Math.max(...i)-l+70,f=`http://www.w3.org/2000/svg`,p=document.createElementNS(f,`svg`);p.id=`lockerMap`,p.setAttribute(`viewBox`,`${c} ${l} ${u} ${d}`),p.style.aspectRatio=`${u} / ${d}`,p.setAttribute(`role`,`img`),p.setAttribute(`aria-label`,`Карта трасс и подъёмников ${I.nameOf}`);for(let t of e){let e=document.createElementNS(f,`polygon`);e.setAttribute(`points`,t.points.map(e=>`${e[0]},${e[1]}`).join(` `)),e.setAttribute(`fill`,Bx[t.difficulty]||Bx.easy),e.setAttribute(`fill-opacity`,`0.3`),e.setAttribute(`pointer-events`,`none`),p.append(e)}for(let e of t.pistes){if(s(e))continue;let t=document.createElementNS(f,`polyline`);t.setAttribute(`class`,`pst`),t.setAttribute(`points`,e.points.map(e=>`${e[0]},${e[1]}`).join(` `)),t.setAttribute(`stroke`,Bx[e.difficulty]||Bx.easy),t.setAttribute(`stroke-width`,e.groomed?20:11),e.groomed||t.setAttribute(`stroke-dasharray`,`26 22`);let n=document.createElementNS(f,`title`);n.textContent=`${e.name||`Трасса`} · ${Vx[e.difficulty]||``} · ${Math.round(e.length)} м`,t.append(n),t.addEventListener(`click`,()=>o(e)),p.append(t)}t.lifts.forEach((e,t)=>{let n=document.createElementNS(f,`polyline`);n.setAttribute(`class`,`lft`),n.setAttribute(`points`,e.points.map(e=>`${e.x},${e.z}`).join(` `));let r=document.createElementNS(f,`title`);r.textContent=`${e.name} · ${Math.round(e.baseElev)}→${Math.round(e.topElev)} м`,n.append(r),n.addEventListener(`click`,()=>a(t)),p.append(n)}),_.append(p);let m=Ux(`div`,`lk-legend`);for(let e of[`novice`,`easy`,`intermediate`,`advanced`,`freeride`]){let t=Ux(`span`),n=document.createElement(`i`);n.style.background=Bx[e],t.append(n,document.createTextNode(Vx[e])),m.append(t)}_.append(m,Ux(`div`,`lk-note`,`Нажми на трассу, чтобы встать на её старт, или на линию канатки, чтобы подняться.`)),_.append(Ux(`div`,`lk-h`,`КАНАТНЫЕ ДОРОГИ`)),t.lifts.forEach((e,t)=>{let n=Ux(`div`,`lk-row`),r=Ux(`div`);r.append(Ux(`b`,``,e.name),Ux(`span`,``,`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м · ${Math.round(e.length)} м · ${e.seats}-местная`));let i=Ux(`button`,`lk-mini`,`Подняться`);i.type=`button`,i.addEventListener(`click`,()=>a(t)),n.append(r,i),_.append(n)})};function D(){C();for(let[e,t]of x)t.classList.toggle(`active`,e===y),t.setAttribute(`aria-selected`,e===y?`true`:`false`);_.replaceChildren(),y===`ski`?w(`ski`,ve):y===`board`?w(`board`,Re):y===`map`?E():T(y),_.scrollTop=0}for(let[e,t]of Rx){let n=Ux(`button`,`lk-tab`,t);n.type=`button`,n.setAttribute(`role`,`tab`),n.addEventListener(`click`,()=>{y=e,D()}),x.set(e,n),g.append(n)}let O=()=>{b&&(b=!1,l.classList.remove(`open`),i())},k=(e=null)=>{e&&(y=e),b||(b=!0,l.classList.add(`open`),r()),D()};h.addEventListener(`click`,O),v.addEventListener(`click`,()=>{Px(),O()});for(let e of[`pointerdown`,`mousedown`,`click`,`wheel`,`touchstart`])u.addEventListener(e,e=>e.stopPropagation());return{open:k,close:O,isOpen:()=>b,toggle:()=>b?O():k()}}var Kx=`skisim_minimap_v1`,qx=1e3/15,Jx=2,Yx=2048,Xx=[{radius:320,contour:20,majorEvery:5,gridStep:1,piste:3.4,freeride:2,lift:2,station:3.6},{radius:900,contour:50,majorEvery:5,gridStep:2,piste:2.2,freeride:1.3,lift:1.4,station:2.6}],Zx={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},Qx=`#d9472f`,$x=`#8d9fb4`,eS=`#35bdb3`,tS=`rgba(255,255,255,0.86)`,nS=`66`,rS=`
#minimap {
  --mm-size: clamp(96px, min(32vw, 26vh), 184px);
  position: absolute; z-index: -1; left: calc(14px + var(--safe-l, 0px)); bottom: max(var(--mm-above, 96px), var(--mm-floor, 0px));
  width: var(--mm-size); display: none; overflow: hidden; pointer-events: none; contain: layout paint;
  background: var(--panel-solid); border-top: 2px solid var(--lake);
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
}
#minimap canvas { display: block; width: 100%; aspect-ratio: 1; }
.mm-btn {
  position: absolute; top: 5px; width: 26px; height: 26px; padding: 0; pointer-events: auto; cursor: pointer;
  border: 0; background: rgba(15, 28, 34, 0.84); color: var(--snow); font: 700 12px/1 var(--font); touch-action: manipulation;
}
.mm-btn:hover { background: var(--ink-3); }
.mm-btn:focus-visible { outline: 2px solid var(--sun); outline-offset: 1px; }
.mm-mode { left: 5px; }
.mm-zoom { right: 16px; }
.mm-cap {
  display: flex; align-items: center; justify-content: space-between; gap: 6px; height: 21px; padding: 0 8px 0 13px;
  color: var(--snow); font: 600 10.5px/21px var(--font); white-space: nowrap;
}
.mm-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; color: var(--mist); }
.mm-dist { flex: none; color: var(--sun); font-family: var(--digits); font-size: 12px; font-variant-numeric: tabular-nums; }
.mm-progress[hidden] { display: none; }
.mm-progress {
  position: absolute; left: 5px; bottom: 26px; max-width: calc(100% - 10px); padding: 1px 6px; overflow: hidden;
  background: rgba(15, 28, 34, 0.84); color: var(--snow); font: 700 10.5px/15px var(--font); white-space: nowrap;
}
.mm-progress span { color: var(--lake); font-weight: 600; }
@media (pointer: coarse), (hover: none), (max-width: 1080px) {
  .mm-btn { width: 30px; height: 30px; font-size: 13px; }
}
@media (max-width: 820px) { #minimap { --mm-floor: 146px; } }
@media (max-width: 680px) {
  #minimap { --mm-floor: 124px; left: calc(8px + var(--safe-l, 0px)); }
  .mm-cap { gap: 4px; padding: 0 6px 0 12px; font-size: 9.5px; }
  .mm-progress span { display: none; }
}
/* Phone held sideways: no height on the left, so the map sits above the action buttons. */
@media (max-height: 480px) and ((pointer: coarse) or (hover: none) or (max-width: 1080px)) {
  #minimap { left: auto; right: calc(8px + var(--safe-r, 0px)); bottom: calc(70px + var(--safe-b, 0px)); }
  .mm-btn { width: 28px; height: 28px; }
  .mm-cap { height: 19px; font-size: 9.5px; line-height: 19px; }
}
`,iS=(e,t,n)=>Math.min(n,Math.max(t,e)),aS=e=>Math.atan2(Math.sin(e),Math.cos(e));function oS(){let e={visible:!0,mode:`north`,zoom:0};try{let t=window.localStorage&&window.localStorage.getItem(Kx);if(t){let n=JSON.parse(t);typeof n.visible==`boolean`&&(e.visible=n.visible),(n.mode===`north`||n.mode===`course`)&&(e.mode=n.mode),(n.zoom===0||n.zoom===1)&&(e.zoom=n.zoom)}}catch{}return e}function sS(e){try{window.localStorage&&window.localStorage.setItem(Kx,JSON.stringify(e))}catch{}}var cS={willReadFrequently:!0},lS={alpha:!1,willReadFrequently:!0},uS=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n};function dS(e,t,n=J){let r=uS(t,t),i=r.getContext(`2d`,cS),a=i.createImageData(t,t),o=a.data,s=1.7/(2*(2*n/(t-1))),c=Math.hypot(.55,.68,.48),l=-.55/c,u=.68/c,d=-.48/c;for(let n=0;n<t;n++){let r=n>0?-t:0,i=n<t-1?t:0;for(let a=0;a<t;a++){let c=n*t+a,f=(e[c+ +(a<t-1)]-e[c-+(a>0)])*s,p=(e[c+i]-e[c+r])*s,m=iS(.64+((-f*l+u-p*d)/Math.sqrt(f*f+1+p*p)-u)*1.3,0,1),h=c*4;o[h]=92+156*m,o[h+1]=112+138*m,o[h+2]=140+113*m,o[h+3]=255}}return i.putImageData(a,0,0),r}var fS=[null,[3,2],[2,1],[3,1],[0,1],null,[0,2],[3,0],[3,0],[0,2],null,[0,1],[3,1],[2,1],[3,2],null];function pS(e,t,n,r){let i=2*J/(t-1),a=r.gridStep,o=iS(Math.floor((n.x0+J)/i),a,t-1-a),s=iS(Math.floor((n.z0+J)/i),a,t-1-a),c=iS(Math.ceil((n.x1+J)/i),a,t-1-a),l=iS(Math.ceil((n.z1+J)/i),a,t-1-a),u=Math.floor((c-o)/a)+1,d=Math.floor((l-s)/a)+1,f=new Float32Array(u*d);for(let n=0;n<d;n++){let r=s+n*a;for(let i=0;i<u;i++){let s=o+i*a,c=0;for(let n=-a;n<=a;n++)for(let i=-a;i<=a;i++)c+=e[(r+n)*t+s+i];f[n*u+i]=c/((2*a+1)*(2*a+1))}}let p=new Path2D,m=new Path2D,h=i*a,g=-J+o*i,_=-J+s*i,v=[0,0,0,0],y=[0,0,0,0],b=(e,t,n)=>{e.moveTo(v[t],y[t]),e.lineTo(v[n],y[n])};for(let e=0;e<d-1;e++)for(let t=0;t<u-1;t++){let n=e*u+t,i=f[n],a=f[n+1],o=f[n+u],s=f[n+u+1],c=Math.min(i,a,s,o),l=Math.floor(Math.max(i,a,s,o)/r.contour);for(let n=Math.ceil(c/r.contour);n<=l;n++){let c=n*r.contour,l=(i>=c?8:0)|(a>=c?4:0)|(s>=c?2:0)|o>=c;if(l===0||l===15)continue;let u=g+t*h,d=_+e*h,f=(e,t)=>e===t?.5:iS((c-e)/(t-e),0,1);v[0]=u+f(i,a)*h,y[0]=d,v[1]=u+h,y[1]=d+f(a,s)*h,v[2]=u+f(o,s)*h,y[2]=d+h,v[3]=u,y[3]=d+f(i,o)*h;let x=n%r.majorEvery===0?m:p;if(l===5||l===10){let e=(i+a+s+o)/4>=c;l===5===e?(b(x,3,0),b(x,2,1)):(b(x,0,1),b(x,3,2))}else{let e=fS[l];b(x,e[0],e[1])}}}return{minor:p,major:m}}function mS(e,t,n,r,i,a,o,s){let c=o.radius*1.3,l={x0:Math.max(-J,a.x0-c),z0:Math.max(-J,a.z0-c),x1:Math.min(J,a.x1+c),z1:Math.min(J,a.z1+c)},u=l.x1-l.x0,d=l.z1-l.z0,f=Math.min(s/(2*o.radius),Yx/Math.max(u,d)),p=uS(Math.ceil(u*f),Math.ceil(d*f)),m=p.getContext(`2d`,lS),h=(n-1)/(2*J);m.imageSmoothingEnabled=!0,m.imageSmoothingQuality=`high`,m.drawImage(e,(l.x0+J)*h,(l.z0+J)*h,u*h,d*h,0,0,u*f,d*f),m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f),m.lineCap=`round`,m.lineJoin=`round`;let g=pS(t,n,l,o);m.strokeStyle=`rgba(46,68,100,0.40)`,m.lineWidth=.8/f,m.stroke(g.minor),m.strokeStyle=`rgba(34,54,84,0.78)`,m.lineWidth=1.3/f,m.stroke(g.major),m.fillStyle=`#39414f`;for(let e of r.buildings){let t=Math.max(e.w,2.2/f),n=Math.max(e.d,2.2/f),r=Math.cos(e.angle),i=Math.sin(e.angle);m.setTransform(f*r,f*i,-f*i,f*r,(e.x-l.x0)*f,(e.z-l.z0)*f),m.fillRect(-t/2,-n/2,t,n)}m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f);for(let e of i.areas)m.fillStyle=e.fill,m.fill(e.path);let _=[...i.pistes].sort((e,t)=>Number(e.groomed)-Number(t.groomed));m.strokeStyle=`rgba(255,255,255,0.86)`;for(let e of _)m.lineWidth=((e.groomed?o.piste:o.freeride)+1.8)/f,m.stroke(e.path);for(let e of _)m.strokeStyle=e.color,m.lineWidth=(e.groomed?o.piste:o.freeride)/f,m.setLineDash(e.groomed?[]:[7/f,5/f]),m.stroke(e.path);m.setLineDash([]);for(let e of i.lifts){m.strokeStyle=`rgba(255,255,255,0.9)`,m.lineWidth=(o.lift+1.6)/f,m.stroke(e.path),m.strokeStyle=`#14181f`,m.lineWidth=o.lift/f,m.setLineDash([6/f,3.5/f]),m.stroke(e.path),m.setLineDash([]);for(let t of e.stations)m.beginPath(),m.arc(t.x,t.z,o.station/f,0,Math.PI*2),m.fillStyle=`#14181f`,m.fill(),m.strokeStyle=`#ffffff`,m.lineWidth=1.2/f,m.stroke()}return{canvas:p,k:f,x0:l.x0,z0:l.z0,x1:l.x1,z1:l.z1}}function hS(e){let t=e.replace(/\s*подъ[её]мник\s*/i,` `).trim();return t?t[0].toUpperCase()+t.slice(1):e}function gS(e){return e<100?`${Math.round(e/5)*5} м`:e<1e3?`${Math.round(e/10)*10} м`:`${(e/1e3).toFixed(1).replace(`.`,`,`)} км`}var _S={update(){},toggle(){},setMode(){},setZoom(){},redraw(){},setProgress(){},isVisible:()=>!1,stats:()=>null};function vS(e,t=null){let n=e.meta&&e.meta.resort,r=document.getElementById(`hud`);if(!n||!r||!e.coreElev)return _S;let i=performance.now(),a=oS(),o=iS(window.devicePixelRatio||1,1,Jx),s=o*(window.matchMedia(`(pointer: coarse), (hover: none), (max-width: 1080px)`).matches?140:184),c=n.pistes.map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),{id:e.id,path:t,groomed:!!e.groomed,color:Zx[e.difficulty]||Zx.easy}}),l=(n.pisteAreas??[]).map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),{path:t,fill:`${Zx[e.difficulty]||Zx.easy}${nS}`}}),u=n.lifts.map(e=>{let t=new Path2D;e.points.forEach((e,n)=>n?t.lineTo(e.x,e.z):t.moveTo(e.x,e.z));let n=e.points[0],r=e.points[e.points.length-1];return{path:t,base:n,top:r,name:e.name,short:hS(e.name),stations:e.points.filter(e=>e.kind===`station`),bearing:Math.atan2(r.x-n.x,-(r.z-n.z))}}),d={x0:1/0,z0:1/0,x1:-1/0,z1:-1/0},f=(e,t)=>{d.x0=Math.min(d.x0,e),d.x1=Math.max(d.x1,e),d.z0=Math.min(d.z0,t),d.z1=Math.max(d.z1,t)};n.pistes.forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),(n.pisteAreas??[]).forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),n.lifts.forEach(e=>e.points.forEach(e=>f(e.x,e.z))),n.buildings.forEach(e=>f(e.x,e.z));let p=e.coreSize,m=dS(e.coreElev,p),h=new Set(t?.hidden||[]),g={pistes:c.filter(e=>!h.has(e.id)),lifts:u,areas:l},_=Xx.map(t=>mS(m,e.coreElev,p,n,g,d,t,s)),v=uS(512,512),y=v.getContext(`2d`,lS);y.imageSmoothingQuality=`high`,y.drawImage(m,0,0,512,512);let b=dS(e.outerElev,e.outerSize,Y);m.width=0,m.height=0;let x=performance.now()-i,S=document.createElement(`style`);S.textContent=rS,document.head.append(S);let C=document.createElement(`div`);C.id=`minimap`,C.setAttribute(`role`,`group`),C.setAttribute(`aria-label`,`Мини-карта курорта`);let w=document.createElement(`canvas`);w.setAttribute(`role`,`img`),w.setAttribute(`aria-label`,`Карта трасс и канаток вокруг игрока`);let T=w.getContext(`2d`,{alpha:!1}),E=e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`mm-btn ${e}`,t},D=E(`mm-mode`),O=E(`mm-zoom`),k=document.createElement(`div`);k.className=`mm-cap`;let A=document.createElement(`span`);A.className=`mm-name`;let j=document.createElement(`span`);j.className=`mm-dist`,k.append(A,j);let M=document.createElement(`div`);M.className=`mm-progress`,C.append(w,D,O,M,k),r.append(C);let N=document.getElementById(`btnMinimap`),P=(e,t,n,r)=>{let i=Math.ceil(e*o),a=uS(i,i),s=a.getContext(`2d`,cS);return s.setTransform(o,0,0,o,i/2,i/2),s.lineJoin=`round`,s.lineWidth=r,s.strokeStyle=`#ffffff`,s.stroke(t),s.fillStyle=n,s.fill(t),a},F=new Path2D;F.arc(0,0,4.5,0,Math.PI*2);let I=P(28,new Path2D(`M0 -10 L7 8 L0 4.4 L-7 8 Z`),`#d6336c`,2.4),ee=P(18,new Path2D(`M0 -8 L4.6 4.5 L0 2.2 L-4.6 4.5 Z`),Qx,1.6),L=P(14,F,Qx,1.6),R=(e,t,n,r)=>{let i=Math.cos(r),a=Math.sin(r);T.setTransform(i,a,-a,i,t,n),T.drawImage(e,-e.width/2,-e.height/2)},z=Math.ceil(16*o),te=uS(z,z);{let e=te.getContext(`2d`,cS);e.scale(o,o),e.fillStyle=`rgba(8,14,26,0.78)`,e.beginPath(),e.arc(8,8,7.5,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.font=`700 10px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`С`,8,8.5)}let ne=!1,re=!0;w.addEventListener(`contextrestored`,()=>{re=!0});let ie=!0,B=!1,ae=-1/0,oe=0,se=0,ce=0,le=0,ue=0,de=0,fe=0,pe=-1,me=``,he=``,ge=-1,V=0,_e=0,ve=0,ye=0,be=()=>{D.textContent=a.mode===`north`?`С↑`:`↻`,D.title=a.mode===`north`?`Север вверху. Нажми: по движению`:`По движению. Нажми: север вверху`,D.setAttribute(`aria-label`,D.title),O.textContent=a.zoom===0?`−`:`+`,O.title=a.zoom===0?`Отдалить карту`:`Приблизить карту`,O.setAttribute(`aria-label`,O.title),N&&(N.classList.toggle(`active`,a.visible),N.setAttribute(`aria-pressed`,a.visible?`true`:`false`))},xe=()=>{ie=!1;let e=document.querySelector(`[data-map-anchor]`);if(e){let t=e.getBoundingClientRect();C.style.setProperty(`--mm-above`,`${Math.max(0,Math.ceil(window.innerHeight-t.top+8))}px`)}let t=Math.max(2,Math.round(w.clientWidth*o));w.width!==t&&(w.width=t,w.height=t,T.imageSmoothingEnabled=!0)},Se=e=>{if(!B)le=pe>=0?u[pe].bearing:fe;else{let t=ue-se,n=de-ce,r=Math.hypot(t,n);if(r>Math.max(20,90*e))le=pe>=0?u[pe].bearing:fe;else{let i=fe;pe>=0?i=u[pe].bearing:r>1.3*e&&(i=Math.atan2(t,-n)),le=aS(le+aS(i-le)*(1-Math.exp(-e*10)))}}B=!0,se=ue,ce=de},Ce=()=>{if(pe>=0){ge=pe;let e=u[pe].top;V=Math.hypot(e.x-ue,e.z-de)}else{let e=-1,t=1/0;for(let n=0;n<u.length;n++){let r=u[n].base.x-ue,i=u[n].base.z-de,a=r*r+i*i;a<t&&(t=a,e=n)}ge=e,V=Math.sqrt(t)}let e=ge>=0?u[ge].short:``,t=ge>=0?`${pe>=0?`↑ `:``}${gS(V)}`:``;e!==me&&(me=e,A.textContent=e,A.title=ge>=0?u[ge].name:``),t!==he&&(he=t,j.textContent=t)},we=()=>{ie&&xe();let e=w.width,t=w.height,n=Xx[a.zoom],r=_[a.zoom],i=e/(2*n.radius),s=a.mode===`course`?-le:0,c=Math.cos(s),l=Math.sin(s),d=i*c,f=i*l,p=e/2,m=a.mode===`course`?t*.64:t/2,h=p-d*ue+f*de,g=m-f*ue-d*de,y=Math.hypot(e/2,Math.max(m,t-m))/i,x=ue-y,S=ue+y,C=de-y,E=de+y;T.setTransform(d,f,-f,d,h,g),(x<r.x0||S>r.x1||C<r.z0||E>r.z1)&&(T.fillStyle=$x,T.setTransform(1,0,0,1,0,0),T.fillRect(0,0,e,t),T.setTransform(d,f,-f,d,h,g),T.drawImage(b,-Y,-Y,2*Y,2*Y),T.drawImage(v,-J,-J,2*J,2*J));let D=Math.max(0,Math.floor((x-r.x0)*r.k)),O=Math.max(0,Math.floor((C-r.z0)*r.k)),k=Math.min(r.canvas.width,Math.ceil((S-r.x0)*r.k)),A=Math.min(r.canvas.height,Math.ceil((E-r.z0)*r.k));k>D&&A>O&&T.drawImage(r.canvas,D,O,k-D,A-O,r.x0+D/r.k,r.z0+O/r.k,(k-D)/r.k,(A-O)/r.k);let j=ge>=0?u[ge]:null;if(j){T.lineCap=`butt`,T.lineJoin=`miter`,T.strokeStyle=Qx,T.lineWidth=3*o/i,T.stroke(j.path);let n=pe>=0?j.top:j.base,r=d*n.x-f*n.z+h,a=f*n.x+d*n.z+g,s=r-e/2,c=a-t/2,l=e/2-11*o,u=Math.hypot(s,c);u>l?R(ee,e/2+s/u*l,t/2+c/u*l,Math.atan2(s,-c)):R(L,r,a,0)}if(T.setTransform(1,0,0,1,0,0),a.mode===`course`){let n=e/2-11*o;T.drawImage(te,e/2+Math.sin(s)*n-z/2,t/2-Math.cos(s)*n-z/2)}R(I,p,m,a.mode===`course`?0:le),T.setTransform(1,0,0,1,0,0)},Te=e=>{let t=performance.now(),n=iS((e-oe)/1e3,.001,.25);oe=e,ae=e,re=!1,Se(n),Ce(),we();let r=performance.now()-t;_e++,ve+=r,r>ye&&(ye=r)},Ee=e=>{e!==ne&&(ne=e,C.style.display=e?`block`:`none`,e&&(ie=!0,re=!0,B=!1))},De=(e,t,n,r,i=-1)=>{let o=r&&a.visible;if(Ee(o),!o)return;ue=e,de=t,fe=n,i!==pe&&(pe=i<u.length?i:-1,re=!0);let s=performance.now();if(!(!re&&s-ae<qx)){if(!re&&B&&e===se&&t===ce){let e=pe>=0?u[pe].bearing:n;if(Math.abs(aS(e-le))<.003){ae=s;return}}Te(s)}},Oe=(e,t)=>{_.forEach((n,r)=>{let i=n.canvas.getContext(`2d`),a=e.groomed?Xx[r].piste:Xx[r].freeride;i.setTransform(n.k,0,0,n.k,-n.x0*n.k,-n.z0*n.k),i.lineCap=`round`,i.lineJoin=`round`,i.setLineDash([]),i.strokeStyle=t?eS:tS,i.lineWidth=(a+(t?3.4:1.8))/n.k,i.stroke(e.path),i.strokeStyle=e.color,i.lineWidth=a/n.k,i.setLineDash(e.groomed?[]:[7/n.k,5/n.k]),i.stroke(e.path),i.setLineDash([])})},ke=new Set,H=e=>{for(let t of c){let n=e.hidden.has(t.id),r=e.done.has(t.id),i=h.has(t.id)&&!n;i&&h.delete(t.id),!n&&(i||r&&!ke.has(t.id))&&Oe(t,r),r&&ke.add(t.id)}if(M.hidden=!e.counts,!e.counts){re=!0;return}let{done:t,total:n,foundSecrets:r,totalSecrets:i}=e.counts;if(M.textContent=`${t} из ${n}`,r>0){let e=document.createElement(`span`);e.textContent=` · тропы ${r}/${i}`,M.append(e)}M.title=`Пройдено трасс: ${t} из ${n}. Найдено троп: ${r} из ${i}`,re=!0},Ae=()=>{sS(a),be(),re=!0},je=()=>{a.visible=!a.visible,Ae(),a.visible||Ee(!1)},Me=e=>{(e===`north`||e===`course`)&&(a.mode=e,Ae())},Ne=e=>{(e===0||e===1)&&(a.zoom=e,Ae())},Pe=(e,t)=>{for(let t of[`pointerdown`,`mousedown`,`touchstart`])e.addEventListener(t,e=>e.stopPropagation(),{passive:!0});e.addEventListener(`click`,n=>{n.stopPropagation(),t(),e.blur()})};Pe(D,()=>Me(a.mode===`north`?`course`:`north`)),Pe(O,()=>Ne(+(a.zoom===0))),N&&Pe(N,je),window.addEventListener(`resize`,()=>{ie=!0,re=!0});let Fe=document.querySelector(`[data-map-anchor]`);Fe&&typeof ResizeObserver==`function`&&new ResizeObserver(()=>{ie=!0,re=!0}).observe(Fe),be(),t&&H(t);let Ie={update:De,setProgress:H,toggle:je,setMode:Me,setZoom:Ne,isVisible:()=>a.visible,redraw:()=>{ne&&Te(performance.now())},stats:()=>({bakeMs:+x.toFixed(1),redraws:_e,avgMs:_e?+(ve/_e).toFixed(4):0,maxMs:+ye.toFixed(3),shown:ne,mode:a.mode,zoom:a.zoom,heading:+(le*180/Math.PI).toFixed(1),nearest:ge>=0?u[ge].name:null,nearestDist:+V.toFixed(1),caption:`${me} · ${he}`,progress:M.textContent,hiddenRuns:h.size,layers:_.map(e=>[e.canvas.width,e.canvas.height])}),resetStats:()=>{_e=0,ve=0,ye=0}};return window.__SKI_MINIMAP__=Ie,Ie}var yS=1,bS=2,xS=3,SS=4,CS=1.1,wS=.8,TS=3.2,ES=3.5,DS=4.6,OS=.9,kS=44,AS=3.5,jS=1.6,MS=7.8,NS=1.9,PS=180,FS=2.6,IS=25,LS=16,RS=.7,zS=4,BS=(e,t)=>(e%t+t)%t;function VS(e,t){let n=Sc(e.filter((t,n)=>n===0||Math.hypot(t.x-e[n-1].x,t.z-e[n-1].z)>.6)),r=n.points.length,i={n:r,step:n.step,length:n.length,x:new Float32Array(r),y:new Float32Array(r),z:new Float32Array(r),nx:new Float32Array(r),ny:new Float32Array(r),nz:new Float32Array(r),yaw:new Float32Array(r)};for(let e=0;e<r;e++){let a=n.points[e],o=n.points[Math.min(r-1,e+1)],s=n.points[Math.max(0,e-1)],c=(t(a.x+RS,a.z)-t(a.x-RS,a.z))/(2*RS),l=(t(a.x,a.z+RS)-t(a.x,a.z-RS))/(2*RS),u=1/Math.sqrt(c*c+1+l*l);i.x[e]=a.x,i.y[e]=t(a.x,a.z),i.z[e]=a.z,i.nx[e]=-c*u,i.ny[e]=u,i.nz[e]=-l*u,i.yaw[e]=Math.atan2(o.x-s.x,-(o.z-s.z))}return i}function HS(e,t){let n=null,r=18;for(let i of e){if(!i.groomed)continue;let e=i.points[0][2]>=i.points[i.points.length-1][2]?i.points:i.points.slice().reverse();for(let i=0;i<e.length-2;i++){let a=Math.hypot(e[i][0]-t.x,e[i][1]-t.z);a<r&&(r=a,n={pts:e,k:i})}}let i=[];if(!n)return i;let a=0;for(let e=n.k+1;e<n.pts.length&&a<PS;e++)a+=Math.hypot(n.pts[e][0]-n.pts[e-1][0],n.pts[e][1]-n.pts[e-1][1]),(e%3==0||a>=PS)&&i.push({x:n.pts[e][0],z:n.pts[e][1]});return i}function US(e,t){let n=[],r=-t.f.y,i=t.f.x;for(let a=0;a<Math.min(e.seats,zS);a++){let o=e.seats===1?0:-e.seats*.29+.29+a*.58;n.push({x:t.p.x+r*o+t.f.x*.12,z:t.p.z+i*o+t.f.y*.12})}return n}function WS({terrainData:e,resort:t,lines:n,arrays:r,count:i,rng:a}){let{X:o,Y:s,Z:c,YAW:l,NX:u,NY:d,NZ:f,TINT:p}=r,m=new Uint8Array(i),h=new Float32Array(i),g=new Float32Array(i),_=new Float32Array(i),v=new Float32Array(i),y=new Float32Array(i),b=new Int8Array(i),x=new Float32Array(i),S=new Float32Array(i),C=new Float32Array(i),w=[];for(let r of n){let{lift:n,spots:i,members:o}=r,s=t.liftSites.get(n);if(!s||!n.chairSlots)continue;let{board:c,unload:l}=s,u=i.length,d=new Float32Array(u),f=new Float32Array(u*3);i.forEach((t,n)=>{let r=e.sampleTerrain(t.x,t.z);d[n]=r.y,f[n*3]=r.nx*.5,f[n*3+1]=r.ny*.5+.5,f[n*3+2]=r.nz*.5});let p=(t,n)=>c.height(t,n,e.sampleHeight(t,n)),h=(t,n)=>l.height(t,n,e.sampleHeight(t,n)),g=i[0],_=US(n,c).map(e=>VS(Math.hypot(g.x-c.end.x,g.z-c.end.z)>3?[g,c.end,e]:[g,e],p)),v=l.route({x:l.stand.x,z:l.stand.z});v.push(...HS(e.meta.resort.pistes,n.exit));let x=VS(v,h),S=i[u-1],C=u>1?S.x-i[u-2].x:-n.base.dirX,T=u>1?S.z-i[u-2].z:-n.base.dirZ,E=Math.hypot(C,T)||1,D={lift:n,board:c,unload:l,spots:i,spotY:d,spotN:f,size:u,boardTracks:_,exitTrack:x,arriveTrack:VS([{x:S.x+C/E*kS,z:S.z+T/E*kS},{x:S.x+C/E*kS*.45,z:S.z+T/E*kS*.45},S],(t,n)=>e.sampleHeight(t,n)),faceYaw:Math.atan2(-C/E,T/E),order:new Int16Array(u),lineN:0,incoming:0,cooldown:0,pool:new Int16Array(o.length),poolN:0,waiting:new Int16Array(zS),waitN:0,waitChair:-1,boardChair:0,unloadChair:0};o.forEach((e,t)=>{y[e]=a()*Math.PI*2,b[e]=w.length,t<u?(D.order[D.lineN++]=e,m[e]=yS):(D.pool[D.poolN++]=e,m[e]=0)}),D.boardChair=BS(Math.floor((c.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),D.unloadChair=BS(Math.floor((l.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),w.push(D)}let T=new Float64Array(3),E=(e,t)=>{m[t]=0,e.pool[e.poolN++]=t},D=(e,t)=>{let n=e.lift.chairSlots[t].riders.length;e.waitChair=t,e.waitN=0;let r=Math.min(n,e.lineN,zS,e.boardTracks.length);for(let t=0;t<r;t++){let n=e.order[t];m[n]=bS,_[n]=0,x[n]=o[n],S[n]=s[n],C[n]=c[n],e.waiting[e.waitN++]=n}for(let t=r;t<e.lineN;t++)e.order[t-r]=e.order[t];e.lineN-=r},O=(e,t)=>{if(t===e.waitChair&&t===e.lift.playerChair)e.waitChair=BS(t-1,e.lift.chairCount);else{if(t===e.waitChair){let n=e.lift.chairSlots[t].riders;for(let t=0;t<e.waitN;t++){let r=e.waiting[t],i=n[t];if(i){let e=r*9;i.jacket.r=p[e],i.jacket.g=p[e+1],i.jacket.b=p[e+2],i.pants.r=p[e+3],i.pants.g=p[e+4],i.pants.b=p[e+5]}E(e,r)}e.waitN=0}e.waitN===0&&D(e,BS(t-1,e.lift.chairCount))}},k=(e,t)=>{if(t===e.lift.playerChair)return;let n=e.lift.chairSlots[t].riders;for(let t=0;t<n.length&&e.poolN>0;t++){let r=e.pool[--e.poolN],i=r*9;p[i]=n[t].jacket.r,p[i+1]=n[t].jacket.g,p[i+2]=n[t].jacket.b,p[i+3]=n[t].pants.r,p[i+4]=n[t].pants.g,p[i+5]=n[t].pants.b,m[r]=xS,_[r]=-t*1.4,v[r]=jS}},A=(e,t)=>{let n=T[2],r=Math.min(Math.max(T[1]/t.step,0),t.n-1.001),i=r|0,a=r-i,p=t.yaw[i],m=Math.cos(p),h=Math.sin(p),g=t.nx[i],_=t.ny[i],v=t.nz[i];o[e]=t.x[i]+(t.x[i+1]-t.x[i])*a+m*n,c[e]=t.z[i]+(t.z[i+1]-t.z[i])*a+h*n,s[e]=t.y[i]+(t.y[i+1]-t.y[i])*a-(g*m+v*h)/_*n,l[e]=p,u[e]=g*.6,d[e]=_*.6+.4,f[e]=v*.6},j=e=>{let t=T[0];for(let n=0;n<e.lineN;n++){let r=e.order[n],i=e.spots[n].x,a=e.spots[n].z,p=i-o[r],m=a-c[r],v=Math.sqrt(p*p+m*m),y=CS*t,b=v>.03;if(b){let t=Math.min(1,y/v);o[r]+=p*t,c[r]+=m*t,s[r]+=(e.spotY[n]-s[r])*t}l[r]+=Math.atan2(Math.sin(e.faceYaw-l[r]),Math.cos(e.faceYaw-l[r]))*Math.min(1,t*3),u[r]=e.spotN[n*3],d[r]=e.spotN[n*3+1],f[r]=e.spotN[n*3+2],h[r]=b?.14:.05,g[r]=b?.34*Math.sin(_[r]):0,b&&(_[r]+=t*6)}},M=e=>{let t=T[0],n=e.lift,r=n.loop.length/n.chairCount,i=n.loop.length,a=((e.board.s-(e.waitChair*r+n.phase))%i+i)%i,u=Math.max(.4,a/Math.max(.5,n.speed));for(let n=0;n<e.waitN;n++){let r=e.waiting[n],i=e.boardTracks[Math.min(n,e.boardTracks.length-1)],a=i.length-_[r],d=Math.min(Math.max(a/u,wS),TS);a>.02&&(_[r]=Math.min(i.length,_[r]+d*t)),T[1]=_[r],T[2]=0,A(r,i);let f=1-Math.min(_[r]/ES,1);f>0&&(o[r]+=(x[r]-o[r])*f,s[r]+=(S[r]-s[r])*f,c[r]+=(C[r]-c[r])*f),a<=.02&&(l[r]=e.board.yaw),h[r]=a>.02?.16:.12+.34*Math.max(1-u/1.6,0),g[r]=a>.02?.36*Math.sin(_[r]*2.2):0}},N=(e,t)=>{let n=T[0];if(m[t]===xS){let r=e.exitTrack;if(v[t]=Math.min(MS,v[t]+NS*n),_[t]+=v[t]*n,_[t]>=r.length-.1){E(e,t);return}let i=Math.max(0,_[t]),a=Math.min(Math.max((i-e.unload.length-LS)/22,0),1),o=y[t]+i*Math.PI*2/IS;T[1]=i,T[2]=FS*a*Math.sin(o),A(t,r),l[t]+=a*.42*Math.cos(o),h[t]=.2+.16*a*Math.abs(Math.sin(o)),g[t]=a*.6*Math.cos(o)}else if(m[t]===SS){let r=e.arriveTrack,i=r.length-_[t],a=Math.min(Math.max(i*.34,OS),DS);_[t]+=a*n,T[1]=_[t],T[2]=0,A(t,r),h[t]=.2,g[t]=.2*Math.sin(_[t]*.7),_[t]>=r.length-.05&&(e.incoming--,e.order[e.lineN++]=t,m[t]=yS,_[t]=y[t])}};return{mode:m,crouch:h,swing:g,step:e=>{T[0]=e;for(let e=0;e<w.length;e++){let t=w[e],n=t.lift,r=n.loop.length/n.chairCount,i=BS(Math.floor((t.board.s-n.phase)/r),n.chairCount);for(let e=0;t.boardChair!==i&&e<6;e++)O(t,t.boardChair),t.boardChair=BS(t.boardChair-1,n.chairCount);t.boardChair=i;let o=BS(Math.floor((t.unload.s-n.phase)/r),n.chairCount);for(let e=0;t.unloadChair!==o&&e<6;e++)k(t,t.unloadChair),t.unloadChair=BS(t.unloadChair-1,n.chairCount);if(t.unloadChair=o,t.cooldown-=T[0],t.cooldown<=0&&t.poolN>0&&t.lineN+t.incoming<t.size){let e=t.pool[--t.poolN];m[e]=SS,_[e]=0,t.incoming++,t.cooldown=AS+a()*3}j(t),M(t)}for(let e=0;e<i;e++)(m[e]===xS||m[e]===SS)&&N(w[b[e]],e)},stats:()=>{let e={line:0,boarding:0,exiting:0,arriving:0,hidden:0};for(let t of w)e.line+=t.lineN,e.boarding+=t.waitN,e.hidden+=t.poolN;for(let t=0;t<i;t++)m[t]===xS?e.exiting++:m[t]===SS&&e.arriving++;return e}}}var GS=61027,KS=2.5,qS=7,JS=-7.5,YS=2.5,XS=6,ZS=.5,QS=Math.round(12/ZS)+1,$S=40,eC=4.2,tC=1.5,nC=190,rC=7,iC=14,aC=8,oC=9,sC=34,cC=6,lC=18,uC=3,dC=[11,22],fC=[2,20],pC=8,mC=[20,13,8],hC=[30,24,16],gC=[130,105,130],_C=[560,340,0],vC=[130,70,36],yC=[78,50,26],bC=[450,450,260],xC=96,SC=4,CC={nearSki:36,nearBoard:14,midSki:100,midBoard:40,far:230,shadow:180},wC=15,TC={novice:0,easy:1,intermediate:2,advanced:3,freeride:4},EC=[1.7,1.4,1,.5,.08],DC=[1,2,3],OC=[[1.8,4.2],[4.5,9.5],[8.5,15.5]],kC=[[1.4,2.6],[2.4,3.8],[3.4,5.2]],AC=[[13,19],[22,32],[34,48]],jC=[.12,.48,.82],MC=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096,2106670,3899041,9060348],NC=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202,13225686],PC=[15330543,1382429,14231086,1860824,15908884,4804695,3120708],FC=[15908884,15092096,1226886,15227148,5090295],IC=14692657;function LC(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var RC=(e,t,n)=>e<t?t:e>n?n:e,zC=[.88,0],BC=[.42,0],VC=[.4,.45];function HC(e,t,n,r,i=zC){let a=e.index?e.toNonIndexed():e;a.deleteAttribute(`uv`);let o=new G(t),s=a.attributes.position.count,c=new Float32Array(s*3),l=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*3]=o.r,c[e*3+1]=o.g,c[e*3+2]=o.b,l[e*4]=r,l[e*4+1]=n,l[e*4+2]=i[0],l[e*4+3]=i[1];return a.setAttribute(`color`,new Tt(c,3)),a.setAttribute(`aRig`,new Tt(l,4)),a}var UC=new q(0,1,0),WC=new q,GC=new W;function KC(e,t,n,r,i,a,o,s,c,l){WC.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]);let u=WC.length(),d=new Mt(r,n,u,i,a,!1);return GC.setFromUnitVectors(UC,WC.normalize()),d.applyQuaternion(GC),d.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),HC(d,o,s,c,l)}function qC(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=new at(e,s,c);return p.scale(i,a,o),p.translate(t,n,r),HC(p,l,u,d,f)}function JC(e,t,n,r,i,a,o,s,c,l,u=0){let d=new Pt(e,t,n);return u&&d.rotateX(u),d.translate(r,i,a),HC(d,o,s,c,l)}function YC(e,t){let n=e===0,r=n?8:4,i=[],a=t?.27:.12,o=t?.24:.12,s=t?.14:.11,c=new Ot(.19,.34,n?3:1,r+2);if(c.scale(1.1,1,.8),c.translate(0,1.23,0),i.push(HC(c,16777215,1,1)),i.push(qC(.185,0,.96,0,1.05,.72,.9,r+1,n?5:3,16777215,2,1)),i.push(KC([0,1.47,0],[0,1.55,-.01],.09,.075,r,1,2831426,0,1)),i.push(qC(.105,0,1.635,-.01,.94,1.08,1,n?10:6,n?7:4,14859676,0,2)),n){let e=new at(.128,12,6,0,Math.PI*2,0,Math.PI*.58);e.scale(1,.98,1.1),e.rotateX(-.22),e.translate(0,1.655,0),i.push(HC(e,16777215,3,2,BC)),i.push(JC(.19,.07,.05,0,1.635,-.1,1316636,0,2,BC)),i.push(JC(.16,.048,.02,0,1.635,-.128,15764480,0,2,VC))}else i.push(qC(.125,0,1.665,0,1,.85,1.08,6,3,16777215,3,2,BC)),i.push(JC(.17,.06,.04,0,1.63,-.1,1316636,0,2,BC));for(let e of[-1,1]){let c=e<0?3:4,l=e<0?5:6,u=e<0?7:8,d=[e*.235,1.42,0],f=[e*.3,1.17,t?0:-.05],p=[e*(t?.36:.31),.98,t?-.08:-.25];i.push(KC(d,f,.066,.058,r,1,16777215,1,c)),i.push(KC(f,p,.056,.048,r,1,16777215,1,c)),n&&i.push(qC(.066,d[0],d[1],0,1,1,1,7,4,16777215,1,c)),i.push(qC(.055,p[0],p[1],p[2],1,.9,1.2,n?7:4,n?4:2,1513758,0,c));let m=[e*s,.92,0],h=[e*o,.53,-.02],g=[e*a,.15,0];if(i.push(KC(m,h,.095,.075,r,n?3:2,16777215,2,l)),i.push(KC(h,g,.075,.06,r,n?3:2,16777215,2,l)),i.push(JC(.12,.17,.2,e*a,.13,0,1777188,0,u,BC)),i.push(JC(.115,.07,.31,e*a,.07,-.04,1777188,0,u,BC)),!t){let t=u+.5;i.push(JC(.085,.022,1.45,e*a,.024,-.05,14231086,0,t,BC)),i.push(JC(.075,.018,.24,e*a,.05,-.88,14231086,0,t,BC,.42)),n&&i.push(JC(.095,.04,.3,e*a,.05,-.04,2830392,0,t,VC));let r=c+.5;if(i.push(KC(p,[e*.37,.05,.2],.011,.011,n?5:3,1,11384253,0,r,VC)),n){let t=new Mt(.048,.048,.012,7);t.translate(e*.366,.13,.17),i.push(HC(t,1382429,0,r))}}}if(t){i.push(JC(1.3,.024,.28,0,.026,0,7358696,0,0,BC));for(let e of[-1,1]){let t=new Pt(.18,.018,.24);t.rotateZ(e*.34),t.translate(e*.72,.052,0),i.push(HC(t,7358696,0,0,BC)),i.push(JC(.15,.035,.25,e*a,.05,0,1316636,0,0,BC))}}let l=rn(i);for(let e of i)e.dispose();return l}function XC(){let e=[KC([0,.03,0],[0,.9,0],.17,.17,4,1,16777215,2,0),KC([0,.9,0],[0,1.5,0],.23,.2,4,1,16777215,1,0),qC(.13,0,1.65,0,1,1,1,4,2,16777215,3,0,BC)],t=rn(e);for(let t of e)t.dispose();return t}var ZC=`
attribute vec4 aRig;
attribute vec4 iPose;  // crouch, upper-body twist, arm swing, plough
attribute vec4 iTintA; // jacket, head yaw
attribute vec4 iTintB; // trousers, gear hidden
attribute vec3 iTintC; // helmet
varying vec2 vNpcPbr;

vec3 npcRotY(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c); }
vec3 npcRotX(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }

vec3 npcRig(vec3 v, float w) {
  float bone = floor(aRig.x + 0.01);
  if (w > 0.5 && fract(aRig.x) > 0.25 && iTintB.a > 0.5) return vec3(0.0);
  if (bone < 0.5) return v;
  float crouch = iPose.x;
  float plow = iPose.w;
  if (bone > 6.5) {
    float side = bone < 7.5 ? -1.0 : 1.0;
    vec3 pivot = vec3(side * 0.12, 0.0, 0.0) * w;
    return npcRotY(v - pivot, -side * plow * 0.3) + pivot + vec3(side * plow * 0.17, 0.0, 0.0) * w;
  }
  if (bone > 4.5) {
    if (w < 0.5) return v;
    float side = bone < 5.5 ? -1.0 : 1.0;
    float t = clamp((v.y - 0.14) / 0.78, 0.0, 1.0);
    v.y -= 0.3 * crouch * t;
    v.z -= sin(3.14159 * t) * (0.05 + 0.26 * crouch);
    v.x += side * plow * 0.17 * (1.0 - t);
    return v;
  }
  if (bone > 2.5) {
    float side = bone < 3.5 ? -1.0 : 1.0;
    vec3 shoulder = vec3(side * 0.235, 1.42, 0.0) * w;
    v = npcRotX(v - shoulder, 0.16 + side * iPose.z * 0.62) + shoulder;
  } else if (bone > 1.5) {
    vec3 neck = vec3(0.0, 1.52, 0.0) * w;
    v = npcRotY(v - neck, iTintA.a) + neck;
  }
  vec3 hip = vec3(0.0, 0.92, 0.0) * w;
  v = npcRotX(npcRotY(v - hip, iPose.y), -(0.06 + 0.5 * crouch)) + hip;
  v.y -= 0.3 * crouch * w;
  return v;
}
`;function QC(e){let t=new kt({vertexColors:!0});e(t);let n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`${ZC}\n#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vNpcPbr = aRig.zw;
        if (aRig.y > 2.5) vColor.rgb *= iTintC;
        else if (aRig.y > 1.5) vColor.rgb *= iTintB.rgb;
        else if (aRig.y > 0.5) vColor.rgb *= iTintA.rgb;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
objectNormal = npcRig(objectNormal, 0.0);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = npcRig(transformed, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`varying vec2 vNpcPbr;
#include <common>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vNpcPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vNpcPbr.y;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * 2.6;`)},t.customProgramCacheKey=()=>`karakol_npc_figure_v1`,t}function $C(){return new st({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        gl_FragColor = vec4(0.03, 0.05, 0.1, (1.0 - smoothstep(0.12, 1.0, d)) * 0.36);
      }`})}var ew=class{constructor(e,t,n,r,i){this.capacity=r,this.n=0,this.data=new Float32Array(r*wC),this.buffer=new et(this.data,wC).setUsage(pt),t.setAttribute(`iPose`,new tn(this.buffer,4,0)),t.setAttribute(`iTintA`,new tn(this.buffer,4,4)),t.setAttribute(`iTintB`,new tn(this.buffer,4,8)),t.setAttribute(`iTintC`,new tn(this.buffer,3,12)),this.mesh=new it(t,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.instanceMatrix.setUsage(pt),this.mesh.count=0,this.mesh.visible=!1,e.add(this.mesh)}end(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.needsUpdate=!0,this.buffer.needsUpdate=!0)}};function tw(e,t,n,r){let i=n.objects||[],a=(e.meta.resort.buildings||[]).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)*.5+1})),o=[],s=[];t.lifts.forEach((t,n)=>{let r=e.meta.resort.lifts[n].points,i=r[r.length-2],a=r[r.length-1],c=Math.hypot(a.x-i.x,a.z-i.z)||1;o.push({x:t.base.x,z:t.base.z,turn:Math.atan2(t.base.dirX,t.base.dirZ),ropeX:-2.1}),o.push({x:a.x,z:a.z,turn:Math.atan2((a.x-i.x)/c,(a.z-i.z)/c)+Math.PI,ropeX:eC*.5}),s.push({x:t.base.x,z:t.base.z},{x:a.x,z:a.z})});let c=new Set,l=(e,t)=>(e+32768)*65536+(t+32768),u=e.textures.snowNormal;for(let n of t.group.children){if(!n.isMesh||!n.geometry.index||!u||n.material.normalMap!==u)continue;let t=n.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n),i=t.getZ(n);if(t.getY(n)<=e.sampleHeight(r,i))continue;let a=Math.floor(r/tC),o=Math.floor(i/tC);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)c.add(l(a+e,o+t))}}let d=(e,t)=>c.has(l(Math.floor(e/tC),Math.floor(t/tC))),f=(e,t)=>{for(let n of o){let r=e-n.x,i=t-n.z,a=Math.cos(n.turn),o=Math.sin(n.turn),s=r*a-i*o,c=r*o+i*a;if(c>=-1&&c<=15&&Math.abs(s-n.ropeX)<=2.2)return!0}return!1};return{objects:i,buildings:a,inMound:d,inCorridor:f,nearLiftEnd:(e,t,n)=>s.some(r=>Math.abs(r.x-e)<n&&Math.abs(r.z-t)<n),isFree:(e,n)=>{if(d(e,n)||f(e,n))return!1;for(let t of a)if(Math.hypot(t.x-e,t.z-n)<t.r)return!1;for(let r of t.furnitureSpots??[])if(Math.hypot(r.x-e,r.z-n)<r.r)return!1;for(let t of i)if(Math.hypot(t.x-e,t.z-n)<t.r+.8)return!1;if(r){r.seek(e,n);for(let t=r.next();t>=0&&t<r.treeCount;t=r.next()){let i=r.at(t);if(Math.hypot(i.x-e,i.z-n)<i.r+.6)return!1}}return!0},moundCells:c.size}}function nw(e,t,n,r,i){let a=e.points;a[0][2]<a[a.length-1][2]&&(a=a.slice().reverse());let o=0;for(let e=1;e<a.length;e++)o+=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);if(o<$S)return null;let s=Math.floor(o/KS)+1,c=new Float32Array(s),l=new Float32Array(s),u=0,d=0;for(let e=0;e<s;e++){let t=e*KS;for(;u<a.length-2;){let e=Math.hypot(a[u+1][0]-a[u][0],a[u+1][1]-a[u][1]);if(d+e>=t)break;d+=e,u++}let n=a[u],r=a[u+1],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1,o=RC((t-d)/i,0,1);c[e]=n[0]+(r[0]-n[0])*o,l[e]=n[1]+(r[1]-n[1])*o}for(let e=0;e<3;e++){let e=c[0],t=l[0];for(let n=1;n<s-1;n++){let r=c[n],i=l[n];c[n]=(e+2*r+c[n+1])/4,l[n]=(t+2*i+l[n+1])/4,e=r,t=i}}let f=new Float32Array(s),p=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-1),n=Math.min(s-1,e+1),r=c[n]-c[t],i=l[n]-l[t],a=Math.hypot(r,i)||1;f[e]=r/a,p[e]=i/a}let m=new Float32Array(s*qS);for(let e=0;e<s;e++)for(let t=0;t<qS;t++){let r=JS+t*YS;m[e*qS+t]=n.sampleHeight(c[e]-p[e]*r,l[e]+f[e]*r)}let h=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-2),n=Math.min(s-1,e+2);h[e]=(m[t*qS+3]-m[n*qS+3])/Math.max(KS,(n-t)*KS)}let g=1/0,_=-1/0,v=1/0,y=-1/0;for(let e=0;e<s;e++)g=Math.min(g,c[e]),_=Math.max(_,c[e]),v=Math.min(v,l[e]),y=Math.max(y,l[e]);let b=(e,t)=>e.x>g-t&&e.x<_+t&&e.z>v-t&&e.z<y+t,x=r.objects.filter(e=>b(e,e.r+XS+2)),S=r.buildings.filter(e=>b(e,e.r+XS+2)),C=new Float32Array(s),w=new Float32Array(s),T=new Uint8Array(QS);for(let e=0;e<s;e++){T.fill(0);let t=c[e],n=l[e],a=-p[e],o=f[e],s=(r,i,s)=>{let c=r-t,l=i-n,u=c*f[e]+l*p[e];if(Math.abs(u)>=s)return;let d=c*a+l*o,m=Math.sqrt(s*s-u*u),h=Math.max(0,Math.ceil((d-m+XS)/ZS)),g=Math.min(24,Math.floor((d+m+XS)/ZS));for(let e=h;e<=g;e++)T[e]=1};if(i){i.seek(t,n);for(let e=i.next();e>=0&&e<i.treeCount;e=i.next()){let t=i.at(e);s(t.x,t.z,t.r+.75)}}for(let e of x)s(e.x,e.z,e.r+.9);for(let e of S)s(e.x,e.z,e.r);if(r.nearLiftEnd(t,n,60))for(let e=0;e<QS;e++){let i=-6+e*ZS,s=t+a*i,c=n+o*i;(r.inMound(s,c)||r.inCorridor(s,c))&&(T[e]=1)}let u=-1,d=-1,m=-1/0;for(let e=0;e<QS;e++){if(T[e])continue;let t=e;for(;t+1<QS&&!T[t+1];)t++;let n=(e+t)*.5*ZS-XS,r=(t-e)*ZS-Math.abs(n)*.35;r>m&&(m=r,u=e,d=t),e=t}C[e]=u<0?0:-6+u*ZS,w[e]=u<0?0:-6+d*ZS}let E=new Float32Array(s),D=new Float32Array(s);for(let e=0;e<s;e++){let t=-1/0,n=1/0;for(let r=Math.max(0,e-2);r<=Math.min(s-1,e+2);r++)t=Math.max(t,C[r]),n=Math.min(n,w[r]);t>n&&(t=n=(t+n)*.5),E[e]=(t+n)*.5,D[e]=Math.max(0,(n-t)*.5-.3)}for(let e=0;e<2;e++)for(let e=1;e<s-1;e++)E[e]=(E[e-1]+E[e]+E[e+1])/3,D[e]=Math.min(D[e],(D[e-1]+D[e]+D[e+1])/3);let O=new Uint8Array(s);for(let e=0;e<s;e++){let t=-p[e],n=f[e];if(r.nearLiftEnd(c[e],l[e],60)){let i=i=>r.inMound(c[e]+t*i,l[e]+n*i)||r.inCorridor(c[e]+t*i,l[e]+n*i);for(;D[e]>0&&(i(E[e]-D[e])||i(E[e]+D[e]));)D[e]=Math.max(0,D[e]-.25);i(E[e])&&(O[e]=1)}!O[e]&&D[e]<.6&&!r.isFree(c[e]+t*E[e],l[e]+n*E[e])&&(O[e]=1)}let k=0,A=0,j=-1;for(let e=0;e<=s;e++)e<s&&!O[e]?j<0&&(j=e):j>=0&&(e-j>A&&(A=e-j,k=j),j=-1);if((A-1)*KS<$S)return null;let M=(e,t=1)=>e.slice(k*t,(k+A)*t);return{index:t,n:A,length:(A-1)*KS,cls:TC[e.difficulty]??1,cx:M(c),cz:M(l),tx:M(f),tz:M(p),heights:M(m,qS),slope:M(h),mid:M(E),half:M(D),links:[]}}function rw(e){for(let t of e){let n=t.cx[t.n-1],r=t.cz[t.n-1];for(let i of e){if(t===i)continue;let e=-1,a=256;for(let t=0;t<i.n;t++){let o=(i.cx[t]-n)**2+(i.cz[t]-r)**2;o<a&&(a=o,e=t)}e<0||(i.n-1-e)*KS<$S||t.tx[t.n-1]*i.tx[e]+t.tz[t.n-1]*i.tz[e]<-.1||t.links.push({to:i,s:e*KS})}}}function iw(e,t,n,r,i){let{x:a,z:o,dirX:s,dirZ:c}=e.base,l=e=>e[0]+(e[1]-e[0])*i();for(let e of[-1,1])for(let u=0;u<uC;u++)for(let u=0;u<8;u++){let u=l(fC),d=e*l(dC),f=a+s*u-c*d,p=o+c*u+s*d;if(!t.isFree(f,p)||!n(f,p))continue;let m=3+Math.floor(i()*3),h=pC+Math.floor(i()*12);for(let e=0;e<m;e++){let n=e/m*Math.PI*2+i()*.5,a=.9+i()*.5,o=f+Math.cos(n)*a,s=p+Math.sin(n)*a;t.isFree(o,s)&&r(o,s,Math.atan2(f-o,-(p-s))+(i()-.5)*.6,{keep:h,hideGear:0})}break}}function aw(e,t,n){let{kapriz:r,kaprizTerrace:i,midCafeTerrace:a,topDeck:o}=Ql,s=(t,n)=>e.sampleHeight(t,n),c=r.faceTo[0]-r.x,l=r.faceTo[1]-r.z,u=Ll(r,[c*Math.cos(r.angle)+l*Math.sin(r.angle),-c*Math.sin(r.angle)+l*Math.cos(r.angle)],s);u.forEach((e,r)=>{let i={keep:pC+Math.floor(r/u.length*12),hideGear:e.group===`door`?0:1};e.y!==null&&(i.y=e.y),t(e.x,e.z,e.yaw+(n()-.5)*.7,i)});for(let e of[i,a,o]){let r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=-1/0;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])a=Math.max(a,s(e.x+t*e.w*r/2-n*e.d*i/2,e.z+t*e.w*i/2+n*e.d*r/2));for(let o=0;o<cC;o++){let s=(n()-.5)*(e.w-1.6),c=(n()-.5)*(e.d-1.6);t(e.x+s*r-c*i,e.z+s*i+c*r,n()*Math.PI*2,{y:a+.32,hideGear:1,keep:pC+Math.floor(o/cC*12),nx:0,ny:1,nz:0})}}}function ow({terrainData:e,resort:t,colliders:n,colliderGrid:r,markWorldOpaque:i}){let a=performance.now(),o=LC(GS),s=(e,t)=>e+(t-e)*o(),c=e=>e[Math.floor(o()*e.length)],l=new It;l.name=`npc_skiers`;let u=tw(e,t,n,r),d=[];e.meta.resort.pistes.forEach((t,n)=>{if(Ur(t))return;let i=nw(t,n,e,u,r);i&&d.push(i)}),rw(d);let f=[0,1,2].map(e=>{let t=d.filter(t=>t.cls<=DC[e]),n=new Float32Array(t.length),r=0;return t.forEach((e,t)=>{r+=e.length*EC[e.cls],n[t]=r}),{list:t,cumulative:n,sum:r}}),p=d.filter(e=>e.cls===4),m=(e,t=0)=>{if(t&&p.length)return p[Math.floor(o()*p.length)];let n=f[e],r=o()*n.sum;for(let e=0;e<n.list.length;e++)if(r<=n.cumulative[e])return n.list[e];return n.list[n.list.length-1]},h=[],g=(e,t,n,r)=>(e.jacket=new G(t),e.pants=new G(n),e.helmet=new G(r),e),_=(e,t)=>g({level:e,board:t?o()<.7?1:2:0,scale:s(.93,1.09),speed:s(OC[e][0],OC[e][1]),amp:s(kC[e][0],kC[e][1]),wave:s(AC[e][0],AC[e][1]),leader:-1,behind:0,keep:Math.floor(o()*20)},c(MC),c(NC),c(PC));for(let e=0;e<nC;e++){let t=o(),n=+(e<rC),r=n?2:t<.26?0:t<.72?1:2,i=_(r,r>0?o()<.3:o()<.08);i.free=n,h.push(i)}for(let e=0;e<iC;e++){let t=_(0,!1),n=e%3!=2;n&&t.jacket.set(IC),t.speed=s(2.2,3.6),t.amp=s(1.6,2.6),t.wave=s(15,20),t.train=0;let r=h.length;h.push(t);let i=3+Math.floor(o()*3);for(let e=1;e<=i;e++){let i=_(0,!1);n&&(i.jacket.set(c(FC)),i.scale=s(.6,.76)),i.leader=r,i.behind=e*s(2.8,3.4),i.amp=t.amp,i.wave=t.wave,i.keep=t.keep,h.push(i)}t.train=i}let v=h.length,y=[],b=(t,n,r,i)=>{let a=e.sampleTerrain(t,n),s=_(1,o()<.22);return Object.assign(s,{x:t,z:n,y:a.y,yaw:r,nx:a.nx*.5,ny:a.ny*.5+.5,nz:a.nz*.5,queue:-1,hideGear:0},i),y.push(s),s},x=(t,n)=>e.sampleTerrain(t,n).ny>.92,S=0,C=[];for(let e of t.lifts){let{x:t,z:n,dirX:r,dirZ:i}=e.base,a=-i,c=r,l=null;for(let e of[8,11,14,17]){for(let o of[5.5,-5.5,8,-8,2.5,-2.5]){for(let s of[0,.35,-.35,.7,-.7]){let d=t-r*e+a*o,f=n-i*e+c*o,p=Math.cos(s),m=Math.sin(s),h=-r*p- -i*m,g=-r*m+-i*p,_=[];for(let e=0;e<aC;e++){let t=d+h*e*1.9,n=f+g*e*1.9;if(!u.isFree(t,n)||!x(t,n))break;_.push({x:t,z:n})}if((!l||_.length>l.line.length)&&(l={line:_,ux:h,uz:g}),_.length===aC)break}if(l&&l.line.length===aC)break}if(l&&l.line.length===aC)break}if(!l||l.line.length<3)continue;let d=Math.atan2(-l.ux,l.uz),f=l.line.length,p={lift:e,spots:l.line,members:[]};C.push(p),l.line.forEach((e,t)=>{let n=s(-.24,.24),r=s(-.2,.2),i=e.x+a*n+l.ux*r,o=e.z+c*n+l.uz*r;u.isFree(i,o)||(i=e.x,o=e.z),b(i,o,d+s(-.14,.14),{queue:t,keep:Math.floor(t/f*20)}),p.members.push(v+y.length-1)});let m=l.line[f-1];for(let e=0;e<oC;e++)b(m.x,m.z,d,{keep:pC+Math.floor(o()*12)}),p.members.push(v+y.length-1);S++}let w=[];for(let t of e.meta.resort.buildings)/Ресторан|Юрта|A-frame|Барнхаус|Капсула|Купол|Администрация/.test(t.name||``)&&w.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+2.5});for(let e of t.lifts)w.push({x:e.base.x,z:e.base.z,r:15});for(let t of e.meta.resort.buildings)Math.hypot(t.x+745,t.z+1075)<95&&t.w*t.d>90&&w.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+3});let T=0;for(let e=0;T<sC&&e<136;e++){let t=w[e%w.length];for(let e=0;e<10;e++){let e=o()*Math.PI*2,n=t.r+s(.5,6),r=t.x+Math.cos(e)*n,i=t.z+Math.sin(e)*n;if(!u.isFree(r,i)||!x(r,i))continue;let a=2+Math.floor(o()*4),c=[];for(let e=0;e<a;e++){let t=e/a*Math.PI*2+s(-.25,.25),n=s(.85,1.3),o=r+Math.cos(t)*n,l=i+Math.sin(t)*n;u.isFree(o,l)&&c.push({x:o,z:l})}if(c.length<2)continue;let l=+(o()<.6),d=T<lC?Math.floor(o()*20):pC+Math.floor(o()*12);for(let e of c)b(e.x,e.z,Math.atan2(r-e.x,-(i-e.z))+s(-.3,.3),{hideGear:l,keep:d});T++;break}}for(let e of t.lifts)iw(e,u,x,b,o);Ql.kapriz&&aw(e,b,o),h.push(...y);let E=h.length,D=new Int16Array(E),O=new Int16Array(E).fill(-1),k=new Int16Array(E).fill(-1),A=new Int16Array(E).fill(-2),j=new Int16Array(E),M=new Uint8Array(E),N=new Uint8Array(E),P=new Uint8Array(E),F=new Uint8Array(E),I=new Uint8Array(E),ee=new Uint8Array(E),L=new Uint8Array(E),R=new Float32Array(E),z=new Float32Array(E),te=new Float32Array(E),ne=new Float32Array(E),re=new Float32Array(E),ie=new Float32Array(E),B=new Float32Array(E),ae=new Float32Array(E),oe=new Float32Array(E),se=new Float32Array(E),ce=new Float32Array(E),le=new Float32Array(E),ue=new Float32Array(E),de=new Float32Array(E),fe=new Float32Array(E),pe=new Float32Array(E),me=new Float32Array(E),he=new Float32Array(E),ge=new Float32Array(E),V=new Float32Array(E),_e=new Float32Array(E),ve=new Float32Array(E),ye=new Float32Array(E*9),be=new Map(d.map((e,t)=>[e,t])),xe=(e,t,n=-1)=>{let r=se[e+M[e]]+4;D[e]=be.get(t),O[e]=-1,A[e]=-2,z[e]=0,R[e]=n>=0?Math.max(n,Math.min(r,t.length*.4)):s(Math.min(r,t.length*.4),Math.max(r+1,t.length-10)),ne[e]=o()*200,re[e]=ie[e]*.7,I[e]=0,k[e]=-1,le[e]=0,ue[e]=0,de[e]=0;for(let t=1;t<=M[e];t++)k[e+t]=-1,le[e+t]=0,ue[e+t]=0,de[e+t]=0};h.forEach((e,t)=>{j[t]=e.leader>=0?e.leader:t,M[t]=e.train||0,N[t]=e.level,P[t]=e.board,F[t]=e.keep,ee[t]=e.free||0,fe[t]=e.scale,ie[t]=e.speed,B[t]=e.amp,ae[t]=Math.PI*2/e.wave,se[t]=e.behind,oe[t]=o()*Math.PI*2,e.leader>=0&&(oe[t]=oe[e.leader]),ye.set([e.jacket.r,e.jacket.g,e.jacket.b,e.pants.r,e.pants.g,e.pants.b,e.helmet.r,e.helmet.g,e.helmet.b],t*9),t>=v&&(pe[t]=e.x,me[t]=e.y,he[t]=e.z,ge[t]=e.yaw,V[t]=e.nx,_e[t]=e.ny,ve[t]=e.nz,L[t]=e.hideGear)});for(let e=0;e<v;e++)j[e]===e&&xe(e,m(N[e],ee[e]));let Se=new Uint8Array(E);for(let e of C)for(let t of e.members)Se[t]=1;let Ce=t.liftSites?WS({terrainData:e,resort:t,lines:C,arrays:{X:pe,Y:me,Z:he,YAW:ge,NX:V,NY:_e,NZ:ve,TINT:ye},count:E,rng:LC(61028)}):null,we=1/0,Te=1/0,Ee=-1/0,De=-1/0;for(let e of d)for(let t=0;t<e.n;t+=SC)we=Math.min(we,e.cx[t]),Ee=Math.max(Ee,e.cx[t]),Te=Math.min(Te,e.cz[t]),De=Math.max(De,e.cz[t]);let Oe=Math.floor((Ee-we)/xC)+1,ke=Math.floor((De-Te)/xC)+1,H=new Uint32Array(Oe*ke+1),Ae=(e,t)=>Math.floor((t-Te)/xC)*Oe+Math.floor((e-we)/xC);for(let e of d)for(let t=0;t<e.n;t+=SC)H[Ae(e.cx[t],e.cz[t])+1]++;for(let e=0;e<Oe*ke;e++)H[e+1]+=H[e];let je=new Int32Array(H[Oe*ke]),Me=H.slice();d.forEach((e,t)=>{for(let n=0;n<e.n;n+=SC)je[Me[Ae(e.cx[n],e.cz[n])]++]=t*65536+n});let Ne=QC(i),Pe={nearSki:new ew(l,YC(0,!1),Ne,CC.nearSki,`npc_ski_lod0`),nearBoard:new ew(l,YC(0,!0),Ne,CC.nearBoard,`npc_board_lod0`),midSki:new ew(l,YC(1,!1),Ne,CC.midSki,`npc_ski_lod1`),midBoard:new ew(l,YC(1,!0),Ne,CC.midBoard,`npc_board_lod1`),far:new ew(l,XC(),Ne,CC.far,`npc_lod2`)},Fe=Object.values(Pe),Ie=new wt(1,1);Ie.rotateX(-Math.PI/2);let Le=new it(Ie,$C(),CC.shadow);Le.name=`npc_contact_shadows`,Le.frustumCulled=!1,Le.instanceMatrix.setUsage(pt),Le.count=0,Le.visible=!1,Le.renderOrder=1,l.add(Le);let Re=0,ze=new K,Be=new lt,Ve=new Float64Array(24),He=20,Ue=30,We=130,Ge=560,Ke=130,qe={camX:.5,camY:.5,camZ:.5,sunX:.5,sunZ:.5,shadowLen:2.5,viewScale:400.5,lastTime:-1.5},U=new Float64Array(20),Je=0,Ye=0,Xe=null,Ze=null,Qe=(e,t,n,r)=>{for(let i=0;i<24;i+=4)if(Ve[i]*e+Ve[i+1]*t+Ve[i+2]*n+Ve[i+3]<-r)return!1;return!0},$e=()=>{let e=U[0],t=U[1],n=U[2];for(let r=0;r<24;r+=4)if(Ve[r]*e+Ve[r+1]*t+Ve[r+2]*n+Ve[r+3]<-1.6)return!1;return!0},et=(e,t,n)=>{let r=(e-qe.camX)**2+(t-qe.camY)**2+(n-qe.camZ)**2;return r>48400||r>900&&!Qe(e,t,n,3)},tt=(e,t,n)=>n?e===4:e<=DC[t],nt=(e,t,n)=>{let r=0;for(let i=0;i<e.links.length;i++)tt(e.links[i].to.cls,t,n)&&r++;if(!r)return-1;let i=Math.floor(o()*r);for(let r=0;r<e.links.length;r++)if(tt(e.links[r].to.cls,t,n)&&i--===0)return r;return-1},rt=e=>{for(let t=0;t<v;t++){if(j[t]!==t||F[t]>=He)continue;let n=d[D[t]];if(I[t]){let e=t+M[t],n=!0;for(let r=t;r<=e&&n;r++)n=et(pe[r],me[r],he[r]);if(n){let e=m(N[t],ee[t]),n=e.cx[e.n>>1],r=e.cz[e.n>>1],i=e.heights[(e.n>>1)*qS+3];et(n,i,r)&&xe(t,e)}continue}let r=Math.min(Math.max(R[t]/KS,0),n.n-1.001),i=r|0,a=n.slope[i]+(n.slope[i+1]-n.slope[i])*(r-i),o=n.length-R[t];o<26&&A[t]===-2&&(A[t]=nt(n,N[t],ee[t]));let s=OC[N[t]],c=Math.min(Math.max(ie[t]*(.55+1.5*Math.max(0,a)),s[0]*.8),s[1]*1.1);A[t]===-1&&(c=Math.min(c,Math.max(0,o-.5)*.5)),re[t]+=Math.min(Math.max(c-re[t],-2.6*e),1.3*e);let l=Math.min(B[t],n.half[i]),u=oe[t]+ne[t]*ae[t],f=l*ae[t]*Math.cos(u),p=re[t]*e/Math.sqrt(1+f*f);if(R[t]+=p,ne[t]+=p,R[t]>=n.length-.25){if(A[t]>=0){let e=n.links[A[t]],r=R[t]-n.length;O[t]=D[t],te[t]=n.length,D[t]=be.get(e.to),z[t]=e.s,R[t]=e.s+Math.max(0,r),A[t]=-2}else R[t]=n.length-.25,re[t]=0,I[t]=1}else A[t]===-1&&re[t]<.12&&o<3&&(re[t]=0,I[t]=1)}},at=0,ot=0,st=()=>{if(ot>=yC[Ye])return;let e=bC[Ye];for(let t=0;t<8;t++){at=(at+1)%v;let t=at;if(j[t]!==t||F[t]>=He||(pe[t]-qe.camX)**2+(he[t]-qe.camZ)**2<(e+230)**2)continue;let n=o()*Math.PI*2,r=90+o()*(e-110),i=qe.camX+Math.cos(n)*r,a=qe.camZ+Math.sin(n)*r;if(i<we||i>=Ee+xC||a<Te||a>=De+xC)continue;let s=Math.floor((i-we)/xC);if(s>=Oe)continue;let c=Math.floor((a-Te)/xC)*Oe+s;if(c<0||c>=Oe*ke)continue;let l=H[c],u=H[c+1]-l;if(!u)continue;let f=je[l+Math.floor(o()*u)],p=d[f>>>16],m=f&65535;if(!tt(p.cls,N[t],ee[t])||(p.n-1-m)*KS<24)continue;let h=p.cx[m],g=p.cz[m],_=p.heights[m*qS+3];if(!((h-qe.camX)**2+(g-qe.camZ)**2<6400||!et(h,_,g))){xe(t,p,m*KS);return}}},ct=(e,t)=>{let n=U[0],r=U[1],i=U[2],a=U[3],o=U[4],s=U[5],c=U[6],l=U[7],u=U[8],d=U[9],f=U[10],p=U[11],m=U[12],h=U[13],g=U[14],_=U[15],v=U[16],y=U[17],b=U[18],x=e.n++,S=e.mesh.instanceMatrix.array,C=x*16;S[C]=a*m,S[C+1]=o*m,S[C+2]=s*m,S[C+3]=0,S[C+4]=c*m,S[C+5]=l*m,S[C+6]=u*m,S[C+7]=0,S[C+8]=d*m,S[C+9]=f*m,S[C+10]=p*m,S[C+11]=0,S[C+12]=n,S[C+13]=r,S[C+14]=i,S[C+15]=1;let w=e.data,T=x*wC,E=t*9;w[T]=h,w[T+1]=g,w[T+2]=_,w[T+3]=v,w[T+4]=ye[E],w[T+5]=ye[E+1],w[T+6]=ye[E+2],w[T+7]=y,w[T+8]=ye[E+3],w[T+9]=ye[E+4],w[T+10]=ye[E+5],w[T+11]=b,w[T+12]=ye[E+6],w[T+13]=ye[E+7],w[T+14]=ye[E+8],Je++},ut=e=>{let t=U[19],n=Math.min(Math.max(1.9*t/(.46*qe.viewScale),1),6),r=Math.min(Math.max(Math.sqrt(n),1),2.1),i=e.mesh.instanceMatrix.array,a=(e.n-1)*16;for(let e=0;e<3;e++)i[a+e]*=n,i[a+4+e]*=r,i[a+8+e]*=n},dt=e=>{let t=U[19];if(t<Ue){let t=e?Pe.nearBoard:Pe.nearSki;if(t.n<t.capacity)return t}if(t<We){let t=e?Pe.midBoard:Pe.midSki;if(t.n<t.capacity)return t}return t<Ge&&Pe.far.n<Pe.far.capacity?Pe.far:null},ft=()=>{if(Re>=CC.shadow)return;let e=U[0],t=U[1],n=U[2],r=U[6],i=U[7],a=U[8],o=U[12],s=Math.max(.3,i),c=-(r*qe.sunX+a*qe.sunZ)/s,l=-qe.sunZ,u=qe.sunX,d=-(r*l+a*u)/s,f=qe.shadowLen*o,p=.72*o,m=Le.instanceMatrix.array,h=Re++*16;m[h]=qe.sunX*f,m[h+1]=c*f,m[h+2]=qe.sunZ*f,m[h+3]=0,m[h+4]=r,m[h+5]=i,m[h+6]=a,m[h+7]=0,m[h+8]=l*p,m[h+9]=d*p,m[h+10]=u*p,m[h+11]=0,m[h+12]=e+qe.sunX*f*.36,m[h+13]=t+c*f*.36+.035,m[h+14]=n+qe.sunZ*f*.36,m[h+15]=1},W=(e,t,n)=>{let r=Math.max(0,1-e*2),i=t?t.x:1e9,a=t?t.z:1e9,o=0,s=bC[Ye];for(let c=0;c<v;c++){if(F[c]>=He)continue;let l=j[c],u=D[l],f=R[l];l!==c&&(f-=se[c],f<z[l]&&O[l]>=0&&(f=te[l]-(z[l]-f),u=O[l]),f<0&&(f=0));let p=d[u],m=Math.min(Math.max(f/KS,0),p.n-1.001),h=m|0,g=m-h,_=p.cx[h]+(p.cx[h+1]-p.cx[h])*g,v=p.cz[h]+(p.cz[h+1]-p.cz[h])*g,y=p.tx[h]+(p.tx[h+1]-p.tx[h])*g,b=p.tz[h]+(p.tz[h+1]-p.tz[h])*g,x=p.mid[h]+(p.mid[h+1]-p.mid[h])*g,S=p.half[h]+(p.half[h+1]-p.half[h])*g,C=Math.min(B[c],S),w=l===c?ne[c]:ne[l]-se[c],T=oe[c]+w*ae[c],E=Math.sin(T),A=Math.cos(T),M=-b,ee=y,L=x+C*E,ie=i-_,ge=a-v,V=0;if(ie*ie+ge*ge<100){let e=ie*M+ge*ee,t=ie-M*L,n=ge-ee*L,r=Math.sqrt(t*t+n*n);r<7&&(V=(L>=e?1:-1)*(7-r)*.55)}ce[c]+=(V-ce[c])*Math.min(1,e*3),L=Math.min(Math.max(L+ce[c],x-S),x+S);let _e=_+M*L,ve=v+ee*L,ye=k[c]!==u&&k[c]>=0;k[c]!==u&&(k[c]>=0&&(le[c]=Math.min(Math.max(pe[c]-_e,-24),24),ue[c]=Math.min(Math.max(he[c]-ve,-24),24)),k[c]=u),le[c]*=r,ue[c]*=r,_e+=le[c],ve+=ue[c],pe[c]=_e,he[c]=ve;let be=Math.min(Math.max((L-JS)/YS,0),5.9990000000000006),xe=be|0,Se=be-xe,Ce=p.heights,we=Ce[h*qS+xe],Te=Ce[h*qS+xe+1],Ee=Ce[(h+1)*qS+xe],De=Ce[(h+1)*qS+xe+1],Oe=(we+(Te-we)*Se)*(1-g)+(Ee+(De-Ee)*Se)*g;ye&&(de[c]=Math.min(Math.max(me[c]-Oe,-6),6)),de[c]*=r,Oe+=de[c],me[c]=Oe;let ke=_e-qe.camX,H=Oe+.9-qe.camY,Ae=ve-qe.camZ;ke*ke+Ae*Ae<s*s&&o++;let je=ke*ke+H*H+Ae*Ae,Me=Ge>0?Ge:We;if(je>Me*Me||je<.81||(U[0]=_e,U[1]=Oe+.9,U[2]=ve,!$e())||t&&(_e-i)**2+(ve-a)**2<n*n)continue;let Ne=Math.sqrt(je),Fe=P[c]>0;U[19]=Ne;let Ie=dt(Fe);if(!Ie)continue;let Le=(Ee-we+(De-Te)*Se-(Ee-we)*Se)/KS,Re=(Te-we+(De-Ee-Te+we)*g)/YS,ze=y*Le+M*Re,Be=b*Le+ee*Re,Ve=1/Math.sqrt(ze*ze+1+Be*Be),Ue=-ze*Ve,Je=Ve,Ye=-Be*Ve,Xe=I[l]===1,Ze=Xe?0:C*ae[c]*A,Qe=Xe?0:-C*ae[c]*ae[c]*E,et=y+M*Ze,tt=b+ee*Ze,nt=Math.sqrt(et*et+tt*tt)||1;et/=nt,tt/=nt;let rt=-(Ue*et+Ye*tt)/Je,it=1/Math.sqrt(et*et+rt*rt+tt*tt),at=et*it,ot=rt*it,st=tt*it,lt=ot*Ye-st*Je,pt=st*Ue-at*Ye,W=at*Je-ot*Ue,mt=re[l],ht=Qe/(1+Ze*Ze)**1.5,gt=jC[N[c]],_t=Math.min(Math.max(Math.atan(mt*mt*ht/9.81),-gt),gt),vt=Math.cos(_t),yt=Math.sin(_t),bt=Ue*vt+lt*yt,xt=Je*vt+pt*yt,St=Ye*vt+W*yt,Ct=lt*vt-Ue*yt,wt=pt*vt-Je*yt,Tt=W*vt-Ye*yt,Et=N[c],Dt=Math.abs(E),Ot=Xe?.06:Fe?.36+.2*Dt:Et===0?.24:Et===1?.25+.16*Dt:.36+.3*Dt,kt=Fe?_t*.2:-_t*.42,At=Xe?0:Et===0?.12:A*.75,G=!Fe&&Et===0?Xe?.35:1:0,jt=fe[c];if(U[0]=_e,U[1]=Oe,U[2]=ve,U[6]=bt,U[7]=xt,U[8]=St,U[12]=jt,U[13]=Ot,U[14]=kt,U[18]=0,Fe){let e=P[c]===1?-1:1;U[3]=at*e,U[4]=ot*e,U[5]=st*e,U[9]=Ct*e,U[10]=wt*e,U[11]=Tt*e,U[15]=At*.3,U[16]=0,U[17]=e<0?1.2:-1.2}else U[3]=Ct,U[4]=wt,U[5]=Tt,U[9]=-at,U[10]=-ot,U[11]=-st,U[15]=At,U[16]=G,U[17]=Math.min(Math.max(Ze*.45,-.5),.5);ct(Ie,c),Ie===Pe.far&&ut(Ie),Ne<Ke&&(U[6]=Ue,U[7]=Je,U[8]=Ye,ft())}ot=o},mt=(e,t,n)=>{let r=t?t.x:1e9,i=t?t.z:1e9,a=Ge>0?Ge:We;for(let o=v;o<E;o++){if(F[o]>=He)continue;let s=Se[o]===1&&Ce!==null;if(s&&Ce.mode[o]===0)continue;let c=pe[o],l=me[o],u=he[o],d=c-qe.camX,f=l+.9-qe.camY,p=u-qe.camZ,m=d*d+f*f+p*p;if(m>a*a||m<.81||(U[0]=c,U[1]=l+.9,U[2]=u,!$e())||t&&(c-r)**2+(u-i)**2<n*n)continue;let h=Math.sqrt(m),g=P[o]>0;U[19]=h;let _=dt(g);if(!_)continue;let v=oe[o],y=ge[o],b=Math.sin(y),x=-Math.cos(y),S=V[o],C=_e[o],w=ve[o],T=1/Math.sqrt(S*S+C*C+w*w),E=S*T,D=C*T,O=w*T,k=-(E*b+O*x)/D,A=1/Math.sqrt(b*b+k*k+x*x);b*=A;let j=k*A;x*=A;let M=j*O-x*D,N=x*E-b*O,I=b*D-j*E,ee=s?Ce.crouch[o]:.04+.03*Math.sin(e*.7+v),R=.14*Math.sin(e*.31+v*2.1),z=s?Ce.swing[o]:.07*Math.sin(e*.9+v*1.3),te=.5*Math.sin(e*.23+v*3.1);if(U[0]=c,U[1]=l,U[2]=u,U[6]=E,U[7]=D,U[8]=O,U[12]=fe[o],U[13]=ee,U[14]=R,U[15]=z,U[16]=0,g){let e=P[o]===1?-1:1;U[3]=b*e,U[4]=j*e,U[5]=x*e,U[9]=M*e,U[10]=N*e,U[11]=I*e,U[17]=te+(e<0?.9:-.9),U[18]=0}else U[3]=M,U[4]=N,U[5]=I,U[9]=-b,U[10]=-j,U[11]=-x,U[17]=te,U[18]=L[o];ct(_,o),_===Pe.far&&ut(_),h<Ke&&ft()}},ht=e=>{let n=Math.min(Math.max(e|0,0),2);Ye=n,t.setDetailTier&&t.setDetailTier(n),He=mC[n],Ue=hC[n],We=gC[n],Ge=_C[n],Ke=vC[n]},gt=(e,t,n,r=1.1,i=null,a=0)=>{let o=qe.lastTime<0?0:Math.min(Math.max(t-qe.lastTime,0),.1);qe.lastTime=t,Xe=e,Ze=n,ht(a),ze.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Be.setFromProjectionMatrix(ze);for(let e=0;e<6;e++){let t=Be.planes[e];Ve[e*4]=t.normal.x,Ve[e*4+1]=t.normal.y,Ve[e*4+2]=t.normal.z,Ve[e*4+3]=t.constant}let s=e.matrixWorld.elements;if(qe.camX=s[12],qe.camY=s[13],qe.camZ=s[14],qe.viewScale=.5*window.innerHeight*e.projectionMatrix.elements[5],i){let e=Math.sqrt(i.x*i.x+i.z*i.z)||1;qe.sunX=-i.x/e,qe.sunZ=-i.z/e,qe.shadowLen=1.15+Math.min(3.2,1.05/Math.max(.16,i.y))}for(let e=0;e<Fe.length;e++)Fe[e].n=0;Re=0,Je=0,o>0&&rt(o),o>0&&Ce&&Ce.step(o),W(o,n,r),mt(t,n,r),o>0&&st();for(let e=0;e<Fe.length;e++)Fe[e].end();Le.count=Re,Le.visible=Re>0,Re&&(Le.instanceMatrix.needsUpdate=!0)},_t=(e,t,n,r=He)=>{let i=0;for(let a=0;a<E;a++)F[a]<r&&(pe[a]-e)**2+(he[a]-t)**2<n*n&&i++;return i},vt=e=>{for(let t=0;t<e;t+=1/30)rt(1/30)},yt=(e=400)=>{for(let t=0;t<e;t++)gt(Xe,Math.max(0,qe.lastTime)+1/30,Ze,1.1,null,Ye)},bt=(e=300)=>{let t=performance.now();return yt(e),(performance.now()-t)/e},xt=Math.round(performance.now()-a);return{group:l,update:gt,advance:vt,settle:yt,bench:bt,people:()=>Array.from({length:v},(e,t)=>({i:t,x:pe[t],y:me[t],z:he[t],level:N[t],cls:d[D[j[t]]].cls,board:P[t],keep:F[t],lead:j[t],v:re[j[t]]})),countWithin:_t,stats:()=>({total:E,bakeMs:xt,moundCells:u.moundCells,narrowStations:d.reduce((e,t)=>e+t.half.reduce((e,t)=>e+ +(t<.5),0),0),stations:d.reduce((e,t)=>e+t.n,0),moving:v,standing:E-v,queues:S,groups:T,trains:iC,ribbons:d.length,drawn:Je,lod:Fe.map(e=>e.n),shadows:Re,triangles:Fe.map(e=>e.mesh.geometry.attributes.position.count/3|0),crowd:Ce?Ce.stats():null}),spots:()=>y.map(e=>({x:e.x,z:e.z,queue:e.queue})),isFree:(e,t)=>u.isFree(e,t),inBoardingZone:(e,t)=>u.inMound(e,t)||u.inCorridor(e,t)}}var sw=Object.freeze({transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});function cw(e){let t=e>>>0;return()=>{t=t+2654435769>>>0;let e=t;return e=Math.imul(e^e>>>16,569420461),e=Math.imul(e^e>>>15,1935289751),((e^e>>>15)>>>0)/4294967296}}var lw=1/5.2,uw=1.38,dw=.25,fw=1.85,pw=1.35,mw=2.3,hw=1.4,gw=.45,_w=.72,vw=.45,yw=`
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRot;
  attribute float aKind;
  uniform float uFocalScale;
  uniform vec3 uSunDir;
  varying float vOpacity;
  varying float vHeavy;
  varying float vBacklight;
  varying vec2 vSpin;
  varying vec3 vSunView;

  void main() {
    // Spent sprites leave clip space so they cost no fragments.
    if (aAlpha <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec4 view = viewMatrix * world;
    vec3 toPuff = world.xyz - cameraPosition;
    float range = length(toPuff);
    float heavy = step(0.5, aKind);

    // Sprites fade before they reach the lens instead of covering it with a white disc.
    float nearFade = smoothstep(mix(0.95, 2.2, heavy), mix(2.35, 5.0, heavy), range)
      * smoothstep(0.65, 1.95, -view.z);
    vOpacity = aAlpha * nearFade;
    vHeavy = heavy;
    vSpin = vec2(cos(aRot), sin(aRot));
    vSunView = normalize(mat3(viewMatrix) * uSunDir);
    vBacklight = pow(max(0.0, dot(toPuff / max(range, 0.001), normalize(uSunDir))), 3.0);

    float maxPx = mix(160.0, 280.0, heavy);
    gl_PointSize = clamp(aSize * uFocalScale / max(0.35, -view.z), 1.0, maxPx);
    gl_Position = projectionMatrix * view;
  }
`,bw=`
  uniform sampler2D uMap;
  uniform vec3 uSunColor;
  uniform vec3 uShadowColor;
  uniform float uStorm;
  varying float vOpacity;
  varying float vHeavy;
  varying float vBacklight;
  varying vec2 vSpin;
  varying vec3 vSunView;

  void main() {
    if (vOpacity <= 0.004) discard;
    vec2 p = gl_PointCoord - 0.5;
    vec2 uv = vec2(vSpin.x * p.x + vSpin.y * p.y, vSpin.x * p.y - vSpin.y * p.x) + 0.5;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
    vec4 sprite = texture2D(uMap, uv);
    float alpha = sprite.a * vOpacity;
    if (alpha < 0.008) discard;

    // The normal is in texture space. Undo the sprite spin, then flip y because point coords run down.
    vec2 tilt = sprite.rg * 2.0 - 1.0;
    vec2 screenTilt = vec2(vSpin.x * tilt.x - vSpin.y * tilt.y, -(vSpin.y * tilt.x + vSpin.x * tilt.y));
    vec3 normal = vec3(screenTilt, sqrt(max(0.05, 1.0 - dot(tilt, tilt))));
    float sunWrap = clamp((dot(normal, vSunView) + 0.55) / 1.55, 0.0, 1.0);
    // Powder is lit from above by the sky. The sun only models it from the front or side:
    // against the light the whole sprite glows, and a dark blue core would look wrong.
    float skyLit = (0.5 + screenTilt.y * 0.5) * 0.52 + (1.0 - gl_PointCoord.y) * 0.42 + 0.08 * (1.0 - sprite.b);
    float lit = clamp(skyLit + (sunWrap - 0.5) * 0.28 * (1.0 - vBacklight), 0.0, 1.0);

    vec3 belly = uShadowColor * mix(1.02, 0.68, vHeavy);
    vec3 crest = vec3(0.96, 0.98, 1.0) * mix(vec3(0.84, 0.88, 0.94), uSunColor * 1.32, 1.0 - uStorm * 0.72);
    vec3 color = mix(belly, crest, lit);

    // Thin edges glow when the sun shines through them.
    float thinEdge = (1.0 - sprite.b) * smoothstep(0.02, 0.45, sprite.a);
    float glow = (0.36 + 0.85 * vBacklight * (1.0 - uStorm * 0.85)) * (1.0 - uStorm * 0.8);
    color += uSunColor * thinEdge * glow;
    gl_FragColor = vec4(color, min(alpha, 0.94));
  }
`,xw=e=>Math.sin(Math.min(1,e/lw)*Math.PI*.5)*(1-e)**uw,Sw=class{constructor(e,t){this.capacity=t,this.cursor=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.size=new Float32Array(t),this.expand=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t).fill(-1),this.rot=new Float32Array(t),this.peakAlpha=new Float32Array(t),this.opacity=new Float32Array(t),this.kind=new Float32Array(t),this.wasLive=!1;let n=new Ut,r=(e,t,r)=>{let i=new Tt(t,r);i.setUsage(pt),n.setAttribute(e,i)};r(`position`,this.pos,3),r(`aSize`,this.size,1),r(`aAlpha`,this.opacity,1),r(`aRot`,this.rot,1),r(`aKind`,this.kind,1),this.uniforms={uMap:{value:e},uSunDir:{value:new q(0,1,0)},uSunColor:{value:new G(1,1,1)},uShadowColor:{value:new G(.32,.5,.78)},uFocalScale:{value:650},uStorm:{value:0}};let i=new st({...sw,depthTest:!0,uniforms:this.uniforms,vertexShader:yw,fragmentShader:bw});this.mesh=new en(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}emit(e,t,n,r,i,a,o,s,c,l,u){let d=this.cursor;this.cursor=(d+1)%this.capacity;let f=d*3;this.pos[f]=e,this.pos[f+1]=t,this.pos[f+2]=n,this.vel[f]=r,this.vel[f+1]=i,this.vel[f+2]=a,this.size[d]=o,this.expand[d]=l,this.age[d]=0,this.life[d]=s,this.rot[d]=Math.random()*Math.PI*2,this.peakAlpha[d]=c,this.opacity[d]=c*.25,this.kind[d]=u}clearKind(e){for(let t=0;t<this.capacity;t++)this.kind[t]===e&&(this.life[t]=-1,this.opacity[t]=0);this.mesh.geometry.attributes.aAlpha.needsUpdate=!0}advanceSlot(e,t,n,r){this.age[e]+=t;let i=this.age[e]/this.life[e];if(i>=1){this.life[e]=-1,this.opacity[e]=0;return}let a=this.kind[e]>.5,o=e*3,s=Math.exp(-t*(a?pw:fw)),c=(1-s)*vw;this.vel[o]=this.vel[o]*s+n*c,this.vel[o+1]=this.vel[o+1]*s-(a?hw:mw)*t,this.vel[o+2]=this.vel[o+2]*s+r*c,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.size[e]+=t*this.expand[e]*(.55+(1-i)*.85),this.rot[e]+=t*(a?_w:gw)*(e%2?1:-1),this.opacity[e]=xw(i)*this.peakAlpha[e]}simulate(e,t,n){let r=!1;for(let i=0;i<this.capacity;i++)if(this.life[i]<=0)this.opacity[i]=0;else if(e>0)this.advanceSlot(i,e,t,n),r||=this.life[i]>0;else{let e=Math.min(.99,this.age[i]/Math.max(.001,this.life[i])),t=Math.max(dw*lw,e);this.opacity[i]=Math.sin(Math.min(1,t/lw)*Math.PI*.5)*(1-e)**uw*this.peakAlpha[i],r=!0}if(r||this.wasLive){let{position:e,aSize:t,aAlpha:n,aRot:r,aKind:i}=this.mesh.geometry.attributes;e.needsUpdate=!0,t.needsUpdate=!0,n.needsUpdate=!0,r.needsUpdate=!0,i.needsUpdate=!0}this.wasLive=r}},Cw=44,ww=26,Tw=44,Ew=49734321,Dw=[4.2,-1.5,1.8],Ow=[16.5,-5.4,7.8],kw=`
  attribute float aSeed;
  uniform float uTime;
  uniform float uRate;
  uniform float uStorm;
  uniform vec3 uWind;
  uniform vec3 uSunDir;
  uniform float uFocalScale;
  varying float vAlpha;
  varying float vWarm;
  varying float vDust;
  varying float vHue;

  const vec3 BOX = vec3(${Cw}.0, ${ww}.0, ${Tw}.0);

  void main() {
    float isSnow = step(aSeed, uRate);
    // The top of the seed range doubles as diamond dust, which hangs in clear air.
    float isDust = step(0.86, aSeed) * (1.0 - uStorm * 0.92);
    if (max(isSnow, isDust) < 0.5) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }

    vec3 drift = mix(uWind, uWind * 0.22 + vec3(0.6, -0.35, 0.3), isDust);
    vec3 p = position + drift * uTime * (0.55 + aSeed * 0.95);
    float sway = mix(1.25, 0.45, isDust);
    p.x += sin(uTime * 1.9 + aSeed * 30.0) * sway;
    p.z += cos(uTime * 1.5 + aSeed * 25.0) * sway;
    vec3 fromCam = mod(p - cameraPosition + BOX * 0.5, BOX) - BOX * 0.5;
    vec3 world = cameraPosition + mix(fromCam, fromCam * 0.44, isDust);
    vec4 view = viewMatrix * vec4(world, 1.0);
    float depth = max(0.3, -view.z);

    float towardSun = pow(max(0.0, dot(normalize(world - cameraPosition), normalize(uSunDir))), 2.2);
    float twinkle = pow(0.5 + 0.5 * sin(uTime * (4.2 + fract(aSeed * 37.0) * 5.0) + aSeed * 190.0), 4.0);

    float snowAlpha = isSnow * smoothstep(2.2, 4.5, depth) * (1.0 - smoothstep(14.0, 22.0, depth))
      * (0.30 + 0.52 * uRate);
    float dustAlpha = isDust * smoothstep(1.8, 3.6, depth) * (1.0 - smoothstep(9.0, 17.0, depth))
      * (0.10 + 0.85 * twinkle) * (0.32 + 0.68 * towardSun) * 0.68;
    vAlpha = max(snowAlpha, dustAlpha);
    vWarm = step(0.84, aSeed);
    vDust = isDust * (0.35 + 0.65 * twinkle) * (0.55 + 0.95 * towardSun);
    vHue = fract(aSeed * 71.3);

    float snowSize = mix(0.05, 0.11, fract(aSeed * 13.7)) * (0.75 + 0.85 * uRate);
    float dustSize = mix(0.015, 0.032, fract(aSeed * 29.1)) * (0.75 + 0.65 * twinkle);
    float maxPx = isDust > 0.5 ? 4.4 : 8.5;
    gl_PointSize = clamp(mix(snowSize, dustSize, isDust) * uFocalScale / depth, 1.2, maxPx);
    gl_Position = projectionMatrix * view;
  }
`,Aw=`
  uniform vec3 uSunColor;
  varying float vAlpha;
  varying float vWarm;
  varying float vDust;
  varying float vHue;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec2 d = gl_PointCoord - 0.5;
    float r2 = dot(d, d);
    if (r2 > 0.25) discard;
    float disc = 1.0 - smoothstep(0.02, 0.25, r2);
    float spikes = 0.0;
    if (vDust > 0.1) {
      vec2 a = abs(d);
      spikes = exp(-a.x * 18.0 - a.y * 4.5) + exp(-a.y * 18.0 - a.x * 4.5);
    }
    vec3 flake = mix(vec3(0.95, 0.98, 1.02), uSunColor * 1.85, vWarm * 0.65);
    vec3 prism = mix(vec3(1.22, 0.96, 0.72), vec3(0.76, 0.98, 1.26), vHue);
    vec3 dust = prism * (uSunColor * 1.15 + vec3(0.55)) * (1.5 + spikes * 1.4);
    gl_FragColor = vec4(mix(flake, dust, clamp(vDust, 0.0, 1.0)),
      clamp((disc + spikes * 0.35 * vDust) * vAlpha, 0.0, 0.95));
  }
`;function jw(e){let t=cw(Ew),n=new Float32Array(e*3),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=(t()-.5)*Cw,n[i*3+1]=(t()-.5)*ww,n[i*3+2]=(t()-.5)*Tw,r[i]=t();let i=new Ut;i.setAttribute(`position`,new Tt(n,3)),i.setAttribute(`aSeed`,new Tt(r,1));let a={uTime:{value:0},uRate:{value:.12},uStorm:{value:0},uWind:{value:new q(...Dw)},uSunDir:{value:new q(0,1,0)},uSunColor:{value:new G(1,1,1)},uFocalScale:{value:650}},o=new st({...sw,uniforms:a,vertexShader:kw,fragmentShader:Aw}),s=new en(i,o);return s.frustumCulled=!1,s.renderOrder=6,{mesh:s,update:(e,t,n,r,i)=>{a.uTime.value=e,a.uRate.value=t.snowfallRate,a.uStorm.value=+!!i,a.uSunDir.value.copy(n),a.uSunColor.value.copy(t.sunColor),a.uFocalScale.value=r,a.uWind.value.fromArray(i?Ow:Dw)}}}var Mw=3650,Nw=new q(.86,.04,.51).normalize(),Pw=2,Fw=128,Iw=7999973,Lw=`
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vPlaneNormal;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vPlaneNormal = mat3(modelMatrix) * mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Rw=`
  uniform sampler2D uNoise;
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uShadowColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uStorm;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vPlaneNormal;

  float wisps(vec2 p) {
    vec2 a = texture2D(uNoise, p * 0.11).rg;
    vec2 b = texture2D(uNoise, p * 0.27 + a * 0.09).rg;
    return a.r * 0.55 + b.g * 0.30 + b.r * 0.15;
  }

  void main() {
    // u runs downwind from the crest, v across the plume.
    // MSAA can interpolate just outside the quad, and pow() of a negative base is NaN.
    float u = clamp(vUv.x, 0.0, 1.0);
    float v = clamp(vUv.y, 0.0, 1.0);
    float axis = 0.42 + u * 0.14 - u * u * 0.22;
    float halfWidth = mix(0.14, 0.46, pow(u, 0.65));
    float off = abs(v - axis) / halfWidth;
    float across = exp(-off * off * 2.6) * (1.0 - smoothstep(0.70, 1.0, off));
    float along = smoothstep(0.0, 0.09, u) * pow(1.0 - u, 1.55);
    if (across * along < 0.01) discard;

    vec2 flow = vec2(u * 3.8 - uTime * 0.14, (v - axis) * 5.2 + sin(u * 4.5 - uTime * 0.3) * 0.25);
    float streaks = wisps(flow) * 0.65 + wisps(flow * 2.2 + vec2(-uTime * 0.12, 3.1)) * 0.35;
    float density = smoothstep(0.42, 0.84, streaks) * along * across;

    vec3 toFrag = vWorld - cameraPosition;
    float dist = length(toFrag);
    // Large quads must not sweep across the lens at close range.
    float alpha = density * (0.42 + 0.16 * uStorm) * smoothstep(260.0, 950.0, dist);
    // A flat plume seen edge-on would rasterise into a thin dashed line.
    alpha *= smoothstep(0.05, 0.22, abs(dot(normalize(vPlaneNormal), toFrag / dist)));
    if (alpha < 0.008) discard;

    float backlit = pow(max(0.0, dot(toFrag / dist, normalize(uSunDir))), 2.4) * (1.0 - uStorm * 0.85);
    vec3 color = mix(uShadowColor * 1.35, vec3(0.95, 0.97, 1.0) * (0.85 + 0.45 * uSunColor), 0.55 + 0.35 * v);
    color += uSunColor * (0.45 + 1.35 * backlit) * (1.0 - uStorm * 0.82);
    float haze = clamp(1.0 - exp(-dist * uFogDensity * 0.55), 0.0, 0.78);
    color = mix(color, uFogColor, haze * 0.5);
    gl_FragColor = vec4(color, min(alpha * (1.0 - haze * 0.4), 0.62));
  }
`;function zw(){let e=cw(Iw),t=new Uint8Array(32768),n=e=>e*e*(3-2*e),r=r=>{let i=new Float32Array(16384);for(let[t,r]of[[6,.55],[13,.3],[27,.15]]){let a=Float32Array.from({length:t*t},()=>e());for(let e=0;e<Fw;e++){let o=e/Fw*t,s=Math.floor(o),c=n(o-s);for(let o=0;o<Fw;o++){let l=o/Fw*t,u=Math.floor(l),d=n(l-u),f=(e,n)=>a[n%t*t+e%t],p=f(u,s)+(f(u+1,s)-f(u,s))*d,m=f(u,s+1)+(f(u+1,s+1)-f(u,s+1))*d;i[e*Fw+o]+=(p+(m-p)*c)*r}}}for(let e=0;e<i.length;e++)t[e*2+r]=Math.round(Math.min(1,i[e])*255)};r(0),r(1);let i=new Xt(t,Fw,Fw,Ye,yt);return i.wrapS=i.wrapT=Lt,i.minFilter=bt,i.magFilter=St,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Bw(e){return e>4400?1150:e>4e3?880:620}function Vw(e){let t=(e||[]).filter(e=>e.elev>=Mw);if(!t.length)return null;let n={uNoise:{value:zw()},uTime:{value:0},uSunDir:{value:new q(0,1,0)},uSunColor:{value:new G(1,1,1)},uShadowColor:{value:new G(.32,.5,.78)},uFogColor:{value:new G},uFogDensity:{value:0},uStorm:{value:0}},r=new st({...sw,side:2,uniforms:n,vertexShader:Lw,fragmentShader:Rw}),i=new wt(1,1,6,1);i.translate(.5,0,0);let a=new it(i,r,t.length*Pw);a.frustumCulled=!1,a.renderOrder=4;let o=new Bt,s=-Math.atan2(Nw.z,Nw.x);return t.forEach((e,t)=>{let n=Bw(e.elev);for(let r=0;r<Pw;r++)o.position.set(e.x,e.elev+15+r*18,e.z),o.scale.set(n,n*.32,1),o.rotation.set(r?.24:-.1,s+(r?.34:0),.04),o.updateMatrix(),a.setMatrixAt(t*Pw+r,o.matrix)}),a.instanceMatrix.needsUpdate=!0,{mesh:a,update:(e,t,r,i)=>{n.uTime.value=e,n.uSunDir.value.copy(r),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor),n.uFogDensity.value=t.fogDensity,n.uStorm.value=+!!i}}}var Hw={x:3.4,z:1.5},Uw={x:9.5,z:4.2},Ww=18,Gw=.72,Kw=e=>(Math.random()-.5)*e,qw=(e,t)=>e+Math.random()*(t-e),Jw=class{constructor(e,t=1800,n=2600){this.group=new It,this.maxPuffs=t,this.puffs=new Sw(e,t),this.pos=this.puffs.pos,this.life=this.puffs.life,this.age=this.puffs.age,this.opacity=this.puffs.opacity,this.group.add(this.puffs.mesh),this.snowfall=jw(n),this.group.add(this.snowfall.mesh),this.banners=null,this.avalancheBacklog=0}get cursor(){return this.puffs.cursor}addRidgeSnowBanners(e){this.banners=Vw(e),this.banners&&this.group.add(this.banners.mesh)}emitPuff(e,t,n,r,i,a,o=1.2,s=1.9,c=.65,l=1.75,u=0){this.puffs.emit(e,t,n,r,i,a,o,s,c,l,u)}emitBurst(e,t,n,r,i,a,o,s,c=.72,l=2,u=0){for(let d=0;d<r;d++){let r=Math.random()*Math.PI*2,d=qw(.3,1)*i;this.emitPuff(e+Kw(1.1),t+Math.random()*.45,n+Kw(1.1),Math.cos(r)*d,.35+Math.random()*Math.min(2.2,i*.3),Math.sin(r)*d,qw(a,o),s*qw(.72,1.27),c,l,u)}}emitCarveRoosterTail(e){let t=Math.min(2.2,e.rate),n=t>1.25?2:1;for(let r=0;r<n;r++)this.emitPuff(e.x+Kw(.42),e.y+qw(.08,.26),e.z+Kw(.42),e.vx+Kw(1.8),e.vy*.62+Math.random()*.45,e.vz+Kw(1.8),qw(.55,1.1)*(.76+.32*t),qw(.95,1.67),.3+Math.min(.2,t*.1),qw(.82,1.17),0)}emitAvalancheWave(e,t,n){if(!e||!e.active||e.strength<.05)return;this.avalancheBacklog+=n*(38+e.speed*1.5);let r=Math.min(Ww,Math.floor(this.avalancheBacklog));if(!(r<=0)){this.avalancheBacklog-=r;for(let n=0;n<r;n++)this.emitAvalanchePuff(e,t,Math.random()<Gw)}}emitAvalanchePuff(e,t,n){let r=n?e.frontDist-Math.random()*10:Math.max(2,e.frontDist-8-Math.random()*Math.min(e.frontDist,42)),i=Kw(2)*e.width*(n?.92:.78),a=e.originX+e.dirX*r-e.dirZ*i,o=e.originZ+e.dirZ*r+e.dirX*i,s=t.sampleHeight(a,o),c=e.speed*(n?.75:.35);this.emitPuff(a,s+(n?qw(1.4,4):qw(1,3.2)),o,e.dirX*c+Kw(4.5),(n?3.2:1.4)+Math.random()*3.8,e.dirZ*c+Kw(4.5),n?qw(4.2,9.4):qw(3.4,7.8),n?qw(2.2,3.8):qw(2.6,4.2),(n?.84:.62)*e.strength,n?3.2:2.1,1)}clearAvalanchePuffs(){this.puffs.clearKind(1),this.avalancheBacklog=0}update(e,t,n,r,i,a,o){let s=n*.5/Math.tan(Ht.degToRad(r*.5)),c=i.id===`storm`,l=this.puffs.uniforms;l.uFocalScale.value=s,l.uSunDir.value.copy(a),l.uSunColor.value.copy(i.sunColor),l.uShadowColor.value.copy(i.shadowSkyColor),l.uStorm.value=+!!c;let u=c?Uw:Hw;this.puffs.simulate(e,u.x,u.z),this.snowfall.update(o,i,a,s,c),this.banners&&this.banners.update(o,i,a,c)}},Yw=9.81,Xw=Math.PI/180,Zw=.93,Qw=64*Xw,$w=(e,t)=>Math.sqrt(e*e+t*t),eT=(e,t,n)=>Math.sqrt(e*e+t*t+n*n),tT=(e,t,n)=>e<t?t:e>n?n:e;function nT(e,t,n){let r=tT((e-t)/(n-t),0,1);return r*r*(3-2*r)}var rT=(e,t,n,r)=>e+(t-e)*Math.min(1,n*r);function iT(e){return Math.atan2(Math.sin(e),Math.cos(e))}var aT=e=>.5*Zw*e/82,oT=42,sT=6,cT=2.7,lT=.05,uT=-22,dT=30,fT=-18,pT=32,mT={min:10,max:29,base:9,perDeg:.65,fromDeg:10,rate:1.4},hT={base:16.5,perDeg:.45,fromDeg:20,maxBonus:10,front:4,proximity:.65,shake:.72},gT=54,_T=.55,vT=28,yT=920,bT=.16,xT=135,ST={edge:.72,width:.85,behind:5,reach:3.5,tail:42,buried:3,clear:6.5,age:1.4};function CT(){return{active:!1,strength:0,originX:0,originZ:0,dirX:0,dirZ:1,frontDist:0,width:28,speed:20,age:0,maxDist:yT,proximity:0,engulfed:!1,cooldown:0}}function wT(e){e.active=!1,e.strength=0,e.frontDist=0,e.age=0,e.proximity=0,e.engulfed=!1,e.cooldown=0}function TT(e,t=uT,n=dT,r=!1){if(!e.avalanchesEnabled&&!r)return!1;let i=e.state,a=e.terrainData.sampleTerrainInto(i.x,i.z,e.slabSample),o=-a.gx,s=-a.gz,c=$w(o,s);c>.04?(o/=c,s/=c):(o=Math.sin(i.yaw),s=-Math.cos(i.yaw));let l=e.avalanche;l.active=!0,l.strength=1,l.originX=i.x+o*t,l.originZ=i.z+s*t,l.dirX=o,l.dirZ=s,l.frontDist=hT.front,l.width=n,l.speed=hT.base+tT((a.slopeDeg-hT.fromDeg)*hT.perDeg,0,hT.maxBonus),l.age=0,l.proximity=hT.proximity,l.engulfed=!1,l.cooldown=oT,e.slabStress=0,i.camShake=Math.max(i.camShake,hT.shake);let u=e.pool.emit(`avalancheStart`);return u.x=l.originX,u.y=e.terrainData.sampleHeight(l.originX,l.originZ),u.z=l.originZ,u.width=l.width,!0}var ET=e=>e.avalanchesEnabled&&!e.avalanche.active&&e.avalanche.cooldown<=0;function DT(e,t){ET(e)&&(e.slabStress+=t*1.05,e.slabStress>=sT&&TT(e,uT,dT))}function OT(e){ET(e)&&(e.slabStress+=cT,e.slabStress>=sT&&TT(e,fT,pT))}function kT(e,t,n){let r=t.originX+t.dirX*t.frontDist,i=t.originZ+t.dirZ*t.frontDist,a=e.terrainData.sampleTerrainInto(r,i,e.slabSample),o=tT(mT.base+Math.max(0,a.slopeDeg-mT.fromDeg)*mT.perDeg,mT.min,mT.max);t.speed=rT(t.speed,o,mT.rate,n),t.frontDist+=t.speed*n,t.width=Math.min(gT,t.width+n*_T)}function AT(e,t){let n=e.avalanche,r=e.state;if(e.slabStress=Math.max(0,e.slabStress-t*lT),n.cooldown>0&&(n.cooldown=Math.max(0,n.cooldown-t)),!n.active)return n.proximity=0,!1;if(n.age+=t,kT(e,n,t),(n.age>vT||n.frontDist>n.maxDist)&&(n.strength=Math.max(0,n.strength-t*bT),n.strength<=.01))return n.active=!1,n.proximity=0,!1;let i=r.x-n.originX,a=r.z-n.originZ,o=i*n.dirX+a*n.dirZ,s=a*n.dirX-i*n.dirZ;n.proximity=tT(1-$w(o-n.frontDist,Math.max(0,Math.abs(s)-n.width*ST.edge))/xT,0,1)*n.strength,n.proximity>.25&&(r.camShake=Math.max(r.camShake,n.proximity*.36));let c=Math.abs(s)<n.width*ST.width&&o>ST.behind,l=n.frontDist>=o-ST.reach&&n.frontDist<=o+ST.tail;return!c||!l||r.y-r.terrainY>=ST.clear||r.crashed||n.age<=ST.age||(r.faceShotIntensity=Math.min(1,r.faceShotIntensity+t*3.8),n.frontDist<o+ST.buried||n.engulfed)?!1:(n.engulfed=!0,!0)}var jT=8,MT=.55,NT=.45,PT=2.15,FT=.35,IT={x:4.8,y:2.6,z:5.2,fullSpeedMs:6},LT=.15,RT={afterS:2.35,belowMs:2.2},zT=new W,BT=new Zt;function VT(e,t,n,r,i){let a=e.state;a.crashed=!0,a.crashTimer=0,a.crashReason=t,a.lastLandingQuality=`wipeout`,a.lastTrickText=`wipeout|${t}`,a.lastTrickTime=i,a.faceShotIntensity=.72,a.camShake=1,a.vx*=MT,a.vz*=MT,a.vy=0;let o=e.pool.emit(`crash`);o.x=a.x,o.y=n,o.z=a.z,o.impact=Math.max(jT,r),o.reason=t}function HT(e,t){let n=e.state;n.crashTimer+=t;let r=Yw*n.normal.y*NT;n.vx+=n.normal.x*r*t,n.vz+=n.normal.z*r*t;let i=Math.exp(-t*PT);n.vx*=i,n.vz*=i,n.x+=n.vx*t,n.z+=n.vz*t;let a=e.terrainData.sampleHeight(n.x,n.z);n.y=a+FT,n.speed=$w(n.vx,n.vz);let o=Math.min(1,n.speed/IT.fullSpeedMs);if(BT.set(t*IT.x*o,t*IT.y*o,t*IT.z*o),n.quat.multiply(zT.setFromEuler(BT)),n.sprayRate=o*1.4,o>LT){let t=e.pool.emit(`crashTrail`);t.x=n.x,t.y=a,t.z=n.z,t.speed=n.speed}n.crashTimer>RT.afterS&&n.speed<RT.belowMs&&e.standUpHere()}var UT=7.2,WT=new K,GT=new W;function KT(e,t){let n=Math.sin(e),r=-Math.cos(e),i=n*t.x+r*t.z,a=n-i*t.x,o=-i*t.y,s=r-i*t.z,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c;let l=o*t.z-s*t.y,u=s*t.x-a*t.z,d=a*t.y-o*t.x,f=1/Math.sqrt(l*l+u*u+d*d);l*=f,u*=f,d*=f;let p=WT.elements;p[0]=l,p[1]=u,p[2]=d,p[4]=u*s-d*o,p[5]=d*a-l*s,p[6]=l*o-u*a,p[8]=-a,p[9]=-o,p[10]=-s}function qT(e,t=0){let n=e.state;KT(n.yaw,e._smoothNormal),e.landingBlend>.001&&t>0?(GT.setFromRotationMatrix(WT),e.landingBlend=Math.max(0,e.landingBlend-t*UT),n.quat.copy(e.landingFromQuat).slerp(GT,1-e.landingBlend*e.landingBlend)):n.quat.setFromRotationMatrix(WT)}var JT={groomed:{glide:.032,side:.17,edge:1,carve:1.5,stop:1,plow:.42,soak:0,pole:1.04},packed:{glide:.038,side:.19,edge:.95,carve:1.42,stop:.94,plow:.4,soak:0,pole:1.04},corn:{glide:.046,side:.22,edge:.88,carve:1.28,stop:.88,plow:.42,soak:4e-4,pole:1},crust:{glide:.032,side:.15,edge:.68,carve:.9,stop:.64,plow:.3,soak:0,pole:.96},ice:{glide:.02,side:.08,edge:.42,carve:.56,stop:.39,plow:.17,soak:0,pole:.6},powder:{glide:.06,side:.26,edge:.74,carve:1,stop:.84,plow:.5,soak:.0013,pole:.86},granite:{glide:.13,side:.3,edge:.3,carve:.4,stop:.42,plow:.3,soak:0,pole:.6}},YT=e=>e===`packed`||e===`corn`||e===`groomed`,XT=180/Math.PI,ZT={impact:21.5,tilt:58,cross:68},QT={impact:16.5,tilt:48,cross:54},$T={impact:13,tilt:48,cross:54},eE={impact:13,tilt:38,cross:42},tE=8,nE={seconds:.42,heightM:.72,crossSpeedMs:11},rE={tilt:.65,impact:.72,cross:.72},iE={sketchy:.72,clean:.96,powder:.9},aE=9.5,oE=32,sE=.5,cE=3,lE=-.35,uE=Math.PI*1.65,dE=Math.PI*.85,fE=1.25,pE=.18,mE=new q,hE=new q,gE=new q,_E=new q,vE=new q,yE=e=>e===`powder`?ZT:YT(e)?QT:e===`crust`?$T:eE;function bE(e,t){let n=e.state;t.impact=Math.max(0,-(n.vx*mE.x+n.vy*mE.y+n.vz*mE.z)),hE.set(0,1,0).applyQuaternion(n.quat),gE.set(0,0,-1).applyQuaternion(n.quat),t.upAlign=hE.dot(mE),t.tiltDeg=Math.acos(tT(t.upAlign,-1,1))*XT,_E.set(n.vx,n.vy,n.vz).addScaledVector(mE,-(n.vx*mE.x+n.vy*mE.y+n.vz*mE.z)),t.planeSpeed=_E.length(),t.crossDeg=0,t.travelDot=1,t.planeSpeed<=cE||(_E.normalize(),vE.copy(gE).addScaledVector(mE,-gE.dot(mE)),vE.length()<=.1||(vE.normalize(),t.travelDot=vE.dot(_E),t.crossDeg=Math.acos(tT(Math.abs(t.travelDot),0,1))*XT))}function xE(e,t,n){return e.impact>t.impact?`impact:${e.impact.toFixed(0)}`:e.crossDeg>n?`edge:${e.crossDeg.toFixed(0)}`:e.upAlign<0?`inverted`:`over_rotated`}function SE(e,t,n,r){let i=e.state,a=e.suspension,o=r?iE.sketchy:n.id===`powder`?iE.powder:iE.clean;i.vx*=o,i.vz*=o,i.camShake=r?.85:Math.min(.55,t.impact*.04);let s=i.vx*mE.x+i.vy*mE.y+i.vz*mE.z;i.vx-=s*mE.x,i.vy-=s*mE.y,i.vz-=s*mE.z;let c=n.id===`powder`?.88:n.id===`ice`?1.12:1.02,l=i.edgeAngle>=0?1:-1;a.vel+=Math.min(4.4,(1.25+Math.min(3.3,t.impact*.36))*c),a.pitchVel-=Math.min(2.6,(.55+t.impact*.19)*c),a.rollVel+=r?l*Math.min(2.4,t.impact*.16):-l*Math.min(.45,t.impact*.03),e.scissorTarget=(r?.86:Math.min(.6,t.impact*.05))*l,n.id===`powder`&&(i.bowWave=Math.min(1,Math.max(i.bowWave,t.impact*.085))),i.faceShotIntensity=Math.min(.65,i.faceShotIntensity+(n.id===`powder`?Math.min(.38,t.impact*.03):.06))}function CE(e,t,n,r){let i=[t];n&&i.push(`switch`);let a=Math.round(Math.abs(e.airPitch)/uE),o=Math.round(Math.abs(e.airYaw)/dE)*180;return a>=1&&i.push(`flip_${e.airPitch>0?`back`:`front`}_${Math.min(a,2)}`),Math.abs(e.airRoll)>fE&&o>=360?i.push(`cork_${o}`):o>=180&&i.push(`spin_${o}`),e.grabDuration>pE&&i.push(`grab`),r&&!n&&i.push(`to_switch`),i.length===1&&i.push(`drop`),i.push(`air:${e.peakAirHeight.toFixed(1)}`),i.join(`|`)}var wE={impact:0,upAlign:1,tiltDeg:0,planeSpeed:0,crossDeg:0,travelDot:1};function TE(e,t,n,r){let i=e.state;i.y=t.y,i.grounded=!0,mE.set(t.nx,t.ny,t.nz),bE(e,wE);let a=wE,o=t.surface,s=yE(o.id),c=s.cross+(e.gear.isBoard?tE:0),l=i.airTime>nE.seconds&&i.peakAirHeight>nE.heightM;if(a.tiltDeg>s.tilt||a.impact>s.impact||l&&a.crossDeg>c&&a.planeSpeed>nE.crossSpeedMs){VT(e,xE(a,s,c),t.y,a.impact,n);return}let u=i.isSwitch,d=a.travelDot<lE;i.isSwitch=d;let f=a.tiltDeg>s.tilt*rE.tilt||a.impact>s.impact*rE.impact||a.crossDeg>c*rE.cross;i.lastLandingQuality=f?`sketchy`:`clean`,SE(e,a,o,f),t.slopeDeg>oE&&t.powder>sE&&a.impact>aE&&OT(e),l&&(i.lastTrickText=CE(i,i.lastLandingQuality,u,d),i.lastTrickTime=n);let p=e.pool.emit(`land`);p.x=i.x,p.y=t.y,p.z=i.z,p.impact=a.impact,p.powder=o.id===`powder`,p.sketchy=f,i.angPitch=0,i.angYaw=0,i.angRoll=0,e.clampLookOffsets(e.camMode),e.landingFromQuat.copy(i.quat),e.landingBlend=1,qT(e,r)}var EE=.045,DE=1.24,OE=.32,kE=.85,AE={spin:6.2,flip:5.4,cork:4.6},jE={spin:11.5,flip:10.2,cork:9.5},ME={spin:2.2,flip:3.2,cork:2.6},NE=.05,PE=1.25,FE=.25,IE=new W,LE=new Zt(0,0,0,`YXZ`),RE=new q;function zE(e,t){e.stanceMode=`AIR`,e.sideslip=0,e.washOut=0,e.carveLoadG=0,e.sprayRate=0,e.bowWave=Math.max(0,e.bowWave-t*6),e.polePlantL=Math.max(0,e.polePlantL-t*4.5),e.polePlantR=Math.max(0,e.polePlantR-t*4.5),e.skatePush=Math.max(0,e.skatePush-t*5),e.insideUnweight*=Math.exp(-t*4)}function BE(e,t,n,r,i,a){return Math.abs(t)>NE?tT(e+t*n*a,-r,r):e*Math.exp(-a*i)}function VE(e,t,n){let r=e.state,i=t.grab?DE:1;e.airPitchHoldMask&&t.fore<=.15&&(e.airPitchHoldMask=!1);let a=e.airPitchHoldMask&&t.fore>0?0:t.fore,o=tT(t.steer,-1.25,PE);r.angYaw=BE(r.angYaw,o,jE.spin*i,AE.spin*i,ME.spin,n),r.angPitch=BE(r.angPitch,-a,jE.flip*i,AE.flip*i,ME.flip,n),r.angRoll=BE(r.angRoll,t.cork,jE.cork*i,AE.cork*i,ME.cork,n),r.airYaw+=r.angYaw*n,r.airPitch+=r.angPitch*n,r.airRoll+=r.angRoll*n,LE.set(r.angPitch*n,-r.angYaw*n,-r.angRoll*n,`YXZ`),IE.setFromEuler(LE),r.quat.multiply(IE).normalize(),e.airBodyQuat.multiply(IE).normalize(),r.bodyQuat.copy(e.airBodyQuat),RE.set(0,0,-1).applyQuaternion(r.quat),$w(RE.x,RE.z)>FE&&(r.yaw=Math.atan2(RE.x,-RE.z))}function HE(e,t,n,r){let i=e.state;i.airTime+=r,zE(i,r),i.vy-=Yw*r;let a=Math.exp(-r*EE);i.vx*=a,i.vz*=a,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r,i.speed=eT(i.vx,i.vy,i.vz);let o=e.terrainData.sampleTerrainInto(i.x,i.z,e.airSample);i.terrainY=o.y,i.normal.set(o.nx,o.ny,o.nz),i.peakAirHeight=Math.max(i.peakAirHeight,i.y-o.y),t.grab&&(i.grabDuration+=r),i.crouch=rT(i.crouch,t.grab?kE:OE,9,r),VE(e,t,r),i.y<=o.y&&TE(e,o,n,r)}var UE=.55,WE=9,GE=9.8,KE=1.5,qE=1.35,JE=.55,YE={reach:9.5,behind:-2.2,ahead:3.5,panM:5.5,minClose:.12,repeatS:1.8,gapS:.14},XE=16;function ZE(){return{trees:new Int32Array(XE).fill(-1),times:new Float64Array(XE),next:0,nextTime:0}}function QE(e){e.trees.fill(-1),e.times.fill(0),e.next=0,e.nextTime=0}function $E(e,t,n){for(let r=0;r<XE;r++)if(e.trees[r]===t&&n-e.times[r]<=YE.repeatS)return!0;return!1}function eD(e,t,n,r,i,a,o){let s=e.state,c=e.whoosh;if(o<c.nextTime)return;let l=n.x-s.x,u=n.z-s.z,d=l*i+u*a;if(d<=YE.behind||d>=YE.ahead||$E(c,t,o))return;c.nextTime=o+YE.gapS,c.trees[c.next]=t,c.times[c.next]=o,c.next=(c.next+1)%XE;let f=s.yaw+e.lookYawOff,p=e.pool.emit(`treeWhoosh`);p.pan=tT((l*Math.cos(f)+u*Math.sin(f))/YE.panM,-1,1),p.closeness=tT(1-r/YE.reach,YE.minClose,1),p.speed=s.speed}function tD(e,t,n,r,i,a,o){let s=e.state,c=r/n,l=i/n;s.x=t.x+c*a,s.z=t.z+l*a;let u=s.vx*c+s.vz*l;return u<-10.5?(VT(e,`struck:${t.kind}`,e.terrainData.sampleHeight(s.x,s.z),-u,o),!0):(u<0&&(s.vx-=c*u*qE,s.vz-=l*u*qE,s.camShake=Math.max(s.camShake,JE)),!1)}function nD(e,t){let n=e.state;if(n.crashed)return;let r=n.speed>WE,i=r?1/Math.max(.1,$w(n.vx,n.vz)):0,a=n.vx*i,o=n.vz*i,s=e.colliderGrid,c=e.colliders.treeShapes??null;s.seek(n.x,n.z);for(let i=s.next();i>=0;i=s.next()){let l=s.at(i),u=l.kind===`tree`,d=u&&c!==null&&i<c.count,f=d?c.radii[i]*c.radiusUnit:l.r,p=d?c.heights[i]*c.heightUnit:l.h,m=r&&u?GE:f+KE,h=n.x-l.x;if(Math.abs(h)>m)continue;let g=n.z-l.z;if(Math.abs(g)>m||n.y>l.y+p)continue;let _=$w(h,g),v=f+UE;if(_<v&&_>.001){if(tD(e,l,_,h,g,v,t))return;s.seek(n.x,n.z,i)}else r&&u&&_<YE.reach&&eD(e,i,l,_,a,o,t)}}var rD=64,iD=class{constructor(e){this.queue=e,this.records=[],this.used=0;for(let e=0;e<rD;e++)this.records.push({type:``})}emit(e){this.queue.length===0&&(this.used=0),this.used===this.records.length&&this.records.push({type:``});let t=this.records[this.used++];return t.type=e,this.queue.push(t),t}},aD=12,oD=2.5,sD={isBoard:!1,sidecutM:17,leanLowRad:24*Xw,leanHighRad:54*Xw,rollRate:7,releaseRate:5,brakeRollRate:9.5,pivotLow:1.5,pivotHigh:.16,uprightCdA:.78,tuckCdA:.4,baseFriction:1,stopGrip:1,stopPivotRate:3.4,stopCrossRad:78*Xw,canPlow:!0,tipPressure:.14,tailPressure:.2},cD={isBoard:!0,sidecutM:8,leanLowRad:26*Xw,toeLeanRad:56*Xw,heelLeanRad:46*Xw,rollRate:6,releaseRate:4.2,brakeRollRate:8,pivotLow:2.1,pivotHigh:.24,uprightCdA:.86,tuckCdA:.62,baseFriction:1.08,stopGrip:.8,stopPivotRate:4.4,stopCrossRad:88*Xw,canPlow:!1,tipPressure:.08,tailPressure:.12},lD=e=>e.isBoard?cD:sD;function uD(e,t){return e.isBoard?t===1?e.toeLeanRad:e.heelLeanRad:e.leanHighRad}function dD(e,t,n){let r=nT(n,oD,aD);return e.leanLowRad+(uD(e,t)-e.leanLowRad)*r}function fD(e,t,n){let r=nT(t,.2,.62)*tT(n,0,1);return aT(e.uprightCdA+(e.tuckCdA-e.uprightCdA)*r)}function pD(e,t,n){let r=t>=0?1-t*e.tipPressure:1-t*e.tailPressure;return e.sidecutM*r/n}var mD=.16,hD=.18;function gD(){return{nx:0,ny:1,nz:0,fx:0,fy:0,fz:-1,rx:1,ry:0,rz:0,gtx:0,gty:0,gtz:0,normalAccel:Yw,slopeAccel:0,sinSlope:0,hasSlope:!1,gFwd:0,gLat:0,sinFall:0,cosFall:1,fallAngle:0,uphillSign:0}}function _D(e,t){e.nx=t.nx,e.ny=t.ny,e.nz=t.nz;let n=Yw*t.ny;e.gtx=n*t.nx,e.gty=n*t.ny-Yw,e.gtz=n*t.nz,e.normalAccel=Math.max(.5,n),e.slopeAccel=Math.sqrt(e.gtx*e.gtx+e.gty*e.gty+e.gtz*e.gtz),e.sinSlope=Math.min(1,e.slopeAccel/Yw),e.hasSlope=e.slopeAccel>mD}function vD(e,t){let n=Math.sin(t),r=-Math.cos(t),i=n*e.nx+r*e.nz,a=n-i*e.nx,o=-i*e.ny,s=r-i*e.nz,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c,e.fx=a,e.fy=o,e.fz=s,e.rx=o*e.nz-s*e.ny,e.ry=s*e.nx-a*e.nz,e.rz=a*e.ny-o*e.nx,e.gFwd=e.gtx*a+e.gty*o+e.gtz*s,e.gLat=e.gtx*e.rx+e.gty*e.ry+e.gtz*e.rz,e.hasSlope?(e.fallAngle=Math.atan2(e.gLat,e.gFwd),e.sinFall=e.gLat/e.slopeAccel,e.cosFall=e.gFwd/e.slopeAccel):(e.fallAngle=0,e.sinFall=0,e.cosFall=1),e.uphillSign=Math.abs(e.gLat)>hD?-Math.sign(e.gLat):0}var yD=.04,bD=.1,xD=3*Xw,SD=12*Xw,CD=16*Xw,wD=.85,TD=40*Xw,ED=.12,DD=.6,OD=3,kD=46*Xw,AD=16*Xw,jD=7,MD=.38,ND=16,PD=3.8,FD=5,ID=.2,LD=.9,RD=36,zD=1.2,BD=6.5,VD=.46,HD=5.5,UD=22,WD=.5,GD=4,KD=.05,qD=.3,JD=2,YD=.8,XD=3,ZD=8,QD=3,$D=2;function eO(e,t,n){return Math.abs(n)>bD?e.brakeSide=Math.sign(n):e.brakeSide===0&&(e.brakeSide=t.uphillSign||Math.sign(e.state.edgeAngle)||1),e.brakeSide}function tO(e,t,n,r,i,a,o){let s=e.state;a?e.wasBraking||(e.plowLatched=t.canPlow&&i<jD&&n.sinSlope<MD):e.plowLatched=!1,Math.abs(r)>bD&&(e.plowLatched=!1),s.plow=rT(s.plow,+!!e.plowLatched,8,o)}function nO(e,t,n,r,i,a){let o=e.state;if(a&&!e.plowLatched)return eO(e,n,r)*Math.min(Qw,kD+n.sinSlope*AD);if(a)return 0;if(Math.abs(r)>yD)return r*dD(t,Math.sign(r),i);let s=n.hasSlope?-n.sinFall*Math.min(CD,n.sinSlope*wD):0,c=i>OD?-Math.sign(o.slipAngle)*TD*nT(Math.abs(o.slipAngle),ED,DD):0,l=Math.abs(c)>Math.abs(s)?c:s;return e.holdEdge=l/Qw,l}function rO(e,t,n,r,i,a){let o=e.state,s=tT(r.steer,-1,1),c=r.brake>0;c||(e.brakeSide=0),tO(e,t,n,s,i,c,a),e.holdEdge=0;let l=nO(e,t,n,s,i,c)/Qw,u=o.edgeAngle;o.edgeAngle=rT(u,l,c?t.brakeRollRate:Math.abs(l)<Math.abs(u)?t.releaseRate:t.rollRate+Math.min(2.4,i*.1),a),u*o.edgeAngle<0&&i>FD&&(e.rebound=Math.min(1,i/ND)),e.rebound=Math.max(0,e.rebound-a*PD),o.edgeDeg=o.edgeAngle*64;let d=Math.abs(o.edgeAngle)>=.08;o.uphillEdge=!n.hasSlope||!d?0:Math.sign(o.edgeAngle)===n.uphillSign?1:-1,o.boardEdge=t.isBoard&&d?Math.sign(o.edgeAngle)*1:0,e.wasBraking=c}function iO(e,t,n,r,i){let a=e.state,o=a.edgeAngle-e.holdEdge,s=Math.abs(o)*Qw;if(s<xD)return a.carveRadiusM=0,e.washTarget=0,0;let c=nT(s,xD,SD)/(pD(t,a.foreAft,e.gear.turn)*Math.cos(s)),l=Math.max(1,i*i),u=n.normalAccel*Math.tan(s),d=Math.min(c,u/l),f=n.normalAccel*r.carve*e.gear.grip*(1-e.rebound*.25),p=d*l;return e.washTarget=p>f&&i>5?tT((p-f)/Math.max(3.5,f),0,1):0,p>f&&(d=f/l),d*=1-nT(Math.abs(a.slipAngle),ID,LD)*.6,a.carveRadiusM=d>1e-4?1/d:0,d*Math.sign(o)}function aO(e,t,n,r,i){let a=e.state;if(r.brake<=0||e.plowLatched||i<=YD)return 0;let o=e.brakeSide||1,s=tT(-o*a.slipAngle/t.stopCrossRad,0,1),c=o*t.stopPivotRate*(1-s*s),l=n.hasSlope?tT(iT(n.fallAngle+o*Math.PI/2)*$D,-1,1)*t.stopPivotRate:0,u=1-nT(i,QD,ZD);return(c+(l-c)*u)*Math.min(1,i/XD)}function oO(e,t,n,r){let i=e.state;if(!t.hasSlope||n.brake>0||e.switchSpin.left>KD)return 0;let a=1-nT(Math.abs(i.edgeAngle),.12,.52),o=nT(i.slopeDeg,HD,UD),s=nT(r,WD,GD);return(i.isSwitch?-t.sinFall:t.sinFall)*t.sinSlope*a*o*s*VD}function sO(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=e.vy*t.nz-e.vz*t.ny,o=e.vz*t.nx-e.vx*t.nz,s=e.vx*t.ny-e.vy*t.nx;e.vx=e.vx*r+a*i,e.vy=e.vy*r+o*i,e.vz=e.vz*r+s*i}function cO(e,t,n,r,i,a,o){let s=e.state,c=s.vx*n.fx+s.vy*n.fy+s.vz*n.fz,l=s.isSwitch?0:nT(-c,qD,JD),u=tT(c,-36,RD)*iO(e,t,n,i,a)*(1-l);e.carveAccel=Math.abs(c*u),sO(s,n,u*o);let d=tT(r.steer,-1,1),f=Math.max(l,1-nT(a,zD,BD)),p=e.switchSpin.left>KD?0:d*(t.pivotHigh+(t.pivotLow-t.pivotHigh)*f);s.yaw+=(u+p+aO(e,t,n,r,a)+oO(e,n,r,a))*o,vD(n,s.yaw),lO(e,n,o)}function lO(e,t,n){let r=e.state,i=Math.sqrt(t.normalAccel*t.normalAccel+e.carveAccel*e.carveAccel);r.carveLoadG=rT(r.carveLoadG,tT(i/Yw,.65,2.8),8,n)}var uO={impulse:1.8,seconds:.28,cooldown:.44,capMs:8},dO={impulse:1.28,seconds:.22,cooldown:.21,capMs:7.4},fO={impulse:.85,seconds:.3,cooldown:.62,capMs:2.8},pO=2.25,mO=7.6,hO=5,gO=.14,_O={min:.14,max:1.05,bonus:1.15},vO=.16,yO=.032,bO=9.4,xO=.24,SO=2.2,CO=.08,wO=.78,TO=-.044,EO=-.022,DO={speedMs:1.4,maxAccel:5,margin:.7},OO={side:.44,ahead:.46,singleSide:.48,singleAhead:.52};function kO(){return{timer:0,seconds:.28,impulse:0,side:0,cooldown:0,lastHand:0,lastTime:-99,prevQ:!1,prevE:!1,prevF:!1,prevAuto:!1,prevSin:0,active:!1}}function AO(e){e.timer=0,e.impulse=0,e.side=0,e.cooldown=0,e.lastHand=0,e.lastTime=-99,e.prevQ=!1,e.prevE=!1,e.prevF=!1,e.prevAuto=!1,e.prevSin=0,e.active=!1}function jO(e,t,n,r,i,a,o){let s=e.state,c=s.x+t.rx*n+t.fx*r,l=s.z+t.rz*n+t.fz*r,u=e.pool.emit(`polePlant`);u.side=i,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=a,u.powder=o}function MO(e,t,n,r,i){let a=e.state;a.poleStrokePulse=1,n===0?(a.polePlantL=Math.max(a.polePlantL,.95),a.polePlantR=Math.max(a.polePlantR,.95),a.skatePush=Math.max(a.skatePush,.85),jO(e,t,-OO.side,OO.ahead,-.42,.56*r,i),jO(e,t,OO.side,OO.ahead,.42,.56*r,i)):(n<0?a.polePlantL=1:a.polePlantR=1,jO(e,t,n*OO.singleSide,OO.singleAhead,n*.72,.62*r,i))}function NO(e,t,n,r=1){let i=e.state;if(!i.grounded||i.crashed)return!1;let a=e.poling,o=e.gear.isBoard,s=o?fO:t===0?uO:dO;if(a.cooldown>0&&(t===0||o)||t!==0&&a.cooldown>vO&&a.lastHand===t)return!1;let c=e.terrainData.sampleTerrainInto(i.x,i.z,e.strokeSample),l=e.strokeFrame;_D(l,c),vD(l,i.yaw);let u=i.isSwitch?-1:1,d=(i.vx*l.fx+i.vy*l.fy+i.vz*l.fz)*u;if(d>=s.capMs)return!1;let f=JT[c.surface.id],p=tT(1-Math.max(0,d)/s.capMs,CO,1),m=n-a.lastTime,h=t!==0&&a.lastHand!==0&&a.lastHand!==t&&m>_O.min&&m<_O.max;return a.impulse=s.impulse*f.pole*(h?_O.bonus:1)*r*p**+wO,a.seconds=s.seconds,a.timer=s.seconds,a.side=o?0:t,a.cooldown=s.cooldown,a.lastHand=t,a.lastTime=n,o||MO(e,l,t,r,c.surface.id===`powder`),!0}function PO(e,t,n,r){let i=e.poling,a=t.poleL&&!i.prevQ,o=t.poleR&&!i.prevE,s=t.poleF&&!i.prevF;i.prevQ=t.poleL,i.prevE=t.poleR,i.prevF=t.poleF,e.gear.isBoard||t.brake>0||t.jump||(s||t.poleF&&i.cooldown<=0&&n<7.8?NO(e,0,r,1.06):a||t.poleL&&!t.poleR&&i.cooldown<=0&&n<7.2?NO(e,-1,r,1):(o||t.poleR&&!t.poleL&&i.cooldown<=0&&n<7.2)&&NO(e,1,r,1))}function FO(e,t,n,r,i,a){let o=e.state,s=e.poling,c=(o.vx*t.fx+o.vy*t.fy+o.vz*t.fz)*(o.isSwitch?-1:1),l=e.gear.isBoard?fO.capMs:t.gFwd<pO?mO:hO,u=n.fore>gO&&n.brake<=0&&!n.jump&&c<l;if(u){o.skatePush=Math.min(1,o.skatePush+a*5.8),s.prevAuto||(o.skatePhase=.18,NO(e,0,i,.96*n.fore)),o.skatePhase+=a*(bO+Math.min(SO,r*xO));let t=Math.sin(o.skatePhase);s.prevSin<=0&&t>0&&s.cooldown<=0&&NO(e,0,i,.96*n.fore),s.prevSin=t}else s.timer>0&&s.side===0?(o.skatePush=Math.min(1,o.skatePush+a*6.5),o.skatePhase+=a*10.2,s.prevSin=Math.sin(o.skatePhase)):(o.skatePush=Math.max(0,o.skatePush-a*4.8),s.prevSin=0);return s.prevAuto=u,u}function IO(e,t){let n=e.isSwitch?-1:1,r=-t.gFwd*n;if(r<=0)return 0;let i=(e.vx*t.fx+e.vy*t.fy+e.vz*t.fz)*n;if(i>=DO.speedMs)return 0;let a=1-Math.max(0,i)/DO.speedMs;return n*Math.min(DO.maxAccel,r+DO.margin)*a}function LO(e,t,n,r,i,a){let o=e.state,s=e.poling;s.cooldown>0&&(s.cooldown=Math.max(0,s.cooldown-a)),o.poleStrokePulse=Math.max(0,o.poleStrokePulse-a*2.8),PO(e,n,r,i);let c=FO(e,t,n,r,i,a),l=0,u=0;if(s.timer>0){let e=1-s.timer/Math.max(.05,s.seconds),t=Math.sin(e*Math.PI)*(Math.PI/2);l=(o.isSwitch?-1:1)*(s.impulse/Math.max(.05,s.seconds))*t,s.side!==0&&(o.yaw-=s.side*yO*(t/Math.max(.05,s.seconds))*a),u=(s.side===0?TO:EO)*Math.sin(e*Math.PI),s.timer=Math.max(0,s.timer-a)}return e.suspension.poleBob=rT(e.suspension.poleBob,u,18,a),s.active=c||s.timer>0,c&&!e.gear.isBoard?l+IO(o,t):l}var RO=11.5,zO=2.5,BO={base:18,perRate:16},VO={rate:.16,speed:2.8},HO=.35,UO={min:.14,max:6},WO={slopeDeg:27,spray:.4,speed:5,base:4.5,perSpray:5,span:16},GO={slopeDeg:32,powder:.5,spray:1.45,speed:13},KO={spray:1.35,speed:13.5,limit:.55,gain:.42};function qO(e){return e.fxSeed=Math.imul(e.fxSeed,1664525)+1013904223>>>0,e.fxSeed/4294967296}function JO(e,t,n){let r=e.state,i=Math.abs(Math.sin(r.slipAngle));r.sprayRate=tT(r.speed*(i*1.45+Math.abs(r.edgeAngle)*.55+r.sideslip*.65+(t.brake>0?1.15:0))/RO*r.surface.sprayMult,0,zO);let a=0;return r.surface.id===`powder`?a=tT(tT((r.speed-4.8)/13,0,1)*(.44+.5*Math.abs(r.edgeAngle)+.52*i+Math.max(0,r.foreAft)*.25),0,1):n&&t.brake>0&&r.speed>7&&(a=tT((r.speed-7)/18,0,.35)),a}function YO(e,t,n){let r=e.state,i=r.slopeDeg>WO.slopeDeg&&r.surface.id===`powder`&&r.sprayRate>WO.spray&&r.speed>WO.speed,a=$w(t.gx,t.gz);if(!i||a<=.15){i||(e.sluffAccum=0);return}if(e.sluffAccum+=n*(WO.base+r.sprayRate*WO.perSpray*Math.min(1.5,(r.slopeDeg-24)/WO.span)),e.sluffAccum<1)return;e.sluffAccum=Math.min(2,e.sluffAccum-1);let o=-t.gx/a,s=-t.gz/a,c=(qO(e)-.5)*2.2,l=.8+qO(e)*1.4,u=r.x-s*c+o*l,d=r.z+o*c+s*l,f=e.pool.emit(`sluffStream`);f.x=u,f.y=e.terrainData.sampleHeight(u,d)+.08,f.z=d,f.dirX=o,f.dirZ=s,f.slopeDeg=r.slopeDeg,f.strength=tT((r.slopeDeg-26)/18+r.sprayRate*.35,.25,1)}function XO(e,t,n){let r=e.state;if(r.sprayRate<=VO.rate||r.speed<=VO.speed){e.sprayAccum=0;return}if(e.sprayAccum+=n*(BO.base+r.sprayRate*BO.perRate),e.sprayAccum<1)return;e.sprayAccum=Math.min(2,e.sprayAccum-1);let i=Math.cos(r.yaw),a=Math.sin(r.yaw),o=r.edgeAngle>=0?-1:1,s=1.8+r.sprayRate*2.6,c=e.pool.emit(`spray`);c.x=r.x+i*o*.35-Math.sin(r.yaw)*.45,c.y=r.y+.08,c.z=r.z+a*o*.35+Math.cos(r.yaw)*.45,c.vx=r.vx*.28+i*o*s,c.vy=.72+r.sprayRate*1.05,c.vz=r.vz*.28+a*o*s,c.rate=r.sprayRate,c.sluff=r.sluffTrigger>.3,c.slopeX=-t.gx,c.slopeZ=-t.gz}function ZO(){return{left:[[0,0],[0,0]],right:[[0,0],[0,0]]}}var QO=(e,t)=>t===e[0]?e[1]:e[0];function $O(e,t){let n=e.state,r=n.surface;if(r.sinkDepth<=.01||n.speed<=HO)return;let i=e.gear.trackSep,a=Math.cos(n.yaw),o=Math.sin(n.yaw),s=n.x-a*i,c=n.z-o*i,l=n.x+a*i,u=n.z+o*i,d=e.trackBuffers;if(!n.prevLeftSki||!n.prevRightSki){n.prevLeftSki=d.left[0],n.prevRightSki=d.right[0],n.prevLeftSki[0]=s,n.prevLeftSki[1]=c,n.prevRightSki[0]=l,n.prevRightSki[1]=u;return}let f=$w(s-n.prevLeftSki[0],c-n.prevLeftSki[1]);if(f<=UO.min||f>=UO.max)return;let p=Math.abs(Math.sin(n.slipAngle)),m=t.brake>0,h=tT(r.sinkDepth*3.15*(.48+.52*Math.min(1,n.speed/12)+Math.abs(n.edgeAngle)*.32),.14,.94),g=QO(d.left,n.prevLeftSki),_=QO(d.right,n.prevRightSki);g[0]=s,g[1]=c,_[0]=l,_[1]=u;let v=e.pool.emit(`track`);v.lA=n.prevLeftSki,v.lB=g,v.rA=n.prevRightSki,v.rB=_,v.radius=(.088+p*.036+(m?.068:0))*e.gear.trackWidth,v.depth=h,v.berm=tT(h*(.62+p*.68+(m?.5:0)),.18,.96),v.skew=Math.sign(n.edgeAngle||n.slipAngle||1)*Math.min(1,Math.abs(n.slipAngle)*1.6),v.iceGlint=r.id===`powder`?.45:.88,n.prevLeftSki=g,n.prevRightSki=_}function ek(e,t,n,r,i){let a=e.state;a.bowWave=rT(a.bowWave,JO(e,n,r),6.5,i),a.sprayRate>KO.spray&&a.surface.id===`powder`&&a.speed>KO.speed&&(a.faceShotIntensity=Math.min(KO.limit,a.faceShotIntensity+i*(a.sprayRate-1.25)*KO.gain)),a.slopeDeg>33&&a.sprayRate>.52&&a.surface.id===`powder`&&(a.sluffTrigger=Math.min(1,a.sluffTrigger+i*1.25)),YO(e,t,i),a.slopeDeg>GO.slopeDeg&&t.powder>GO.powder&&a.sprayRate>GO.spray&&a.speed>GO.speed&&DT(e,i),$O(e,n),XO(e,t,i)}var tk=.42,nk=.55,rk=.1,ik=.8,ak=.4,ok=.75,sk=.1,ck=.42,lk=.6,uk=9,dk=.34,fk=.28,pk=2,mk=.5,hk=.18,gk=.45,_k=6.5,vk=-5.8,yk=2.2,bk=2.4,xk=1.8,Sk=.05,Ck=.12,wk=.55,Tk=10,Ek=4.2,Dk=7;function Ok(e,t){let n=e.vx*t.nx+e.vy*t.ny+e.vz*t.nz;e.vx-=n*t.nx,e.vy-=n*t.ny,e.vz-=n*t.nz}function kk(e,t,n,r){let i=e.state;e.switchSpin.left>Sk||r<=bk||(i.isSwitch&&t>yk?i.isSwitch=!1:!i.isSwitch&&t<vk&&Math.abs(n)<xk&&(i.isSwitch=!0))}function Ak(e,t,n,r,i){let a=e.state,o=Math.sign(Math.abs(i)>rk?i:t.gLat),s=Math.max(0,-a.edgeAngle*o)*Qw;e.edgeBite=s;let c=Math.sin(Math.min(s,Math.PI/2))**+ik,l=1+Math.min(nk,Math.max(0,a.carveLoadG-1)*tk),u=n.side+n.edge*c*e.gear.grip;if(r.brake>0&&!e.plowLatched){let t=n.stop*e.gear.grip*e.model.stopGrip*(ak+ok*c);u=Math.max(u,t)}return t.normalAccel*l*u*(1-e.rebound*.25)}function jk(e,t,n,r){let i=e.state,a=i.surface.id===`powder`,o=a?e.gear.float:1,s=n.glide*e.gear.glide*e.model.baseFriction/o;if(a){let e=tT(r/uk,0,1);s*=1+dk*(1-e)-Math.max(0,-i.foreAft)*fk}s*=1+mk*Math.exp(-r/pk);let c=1+Math.max(0,i.carveLoadG-1)*tk,l=n.soak/o*r*r*(1-Math.max(0,-i.foreAft)*.35),u=i.plow*n.plow*t.normalAccel*(.6+.4*Math.min(1,r/Dk));return s*t.normalAccel*c+l+u+e.carveAccel*sk}function Mk(e,t,n){let r=e.state;if(r.surface.id!==`powder`||r.isSwitch||r.foreAft<=wk||r.pitchContact<=Ck||t<=Tk)return 0;let i=Math.min(1,(r.pitchContact-Ck)*3)*(r.foreAft-.45);return r.faceShotIntensity=Math.min(.42,r.faceShotIntensity+i*n*.55),r.camShake=Math.max(r.camShake,i*.3),i*Ek}function Nk(e,t,n,r){let i=e.state;i.washOut=rT(i.washOut,e.washTarget,10,r);let a=Math.max(0,Math.abs(t)-.65)/5.5;i.sideslip=rT(i.sideslip,tT(a*(.5+.5*Math.sin(Math.abs(n))),0,1),8,r)}function Pk(e,t,n,r){(e.surface.id===`ice`||e.surface.id===`crust`)&&(Math.abs(e.rollContact)>.32&&Math.abs(t)>.42&&n>10||e.washOut>.25||Math.abs(r)>3.5)&&(e.camShake=Math.max(e.camShake,Math.min(.45,.16+e.washOut*.3)))}function Fk(e,t,n,r,i,a){let o=e.state;o.vx+=(t.gtx+t.fx*i)*a,o.vy+=(t.gty+t.fy*i)*a,o.vz+=(t.gtz+t.fz*i)*a,Ok(o,t);let s=o.vx*t.fx+o.vy*t.fy+o.vz*t.fz,c=o.vx*t.rx+o.vy*t.ry+o.vz*t.rz,l=$w(s,c);kk(e,s,c,l),o.slipAngle=l>.55?Math.atan2(c,Math.max(.28,Math.abs(s))):0;let u=Ak(e,t,r,n,c);c-=Math.sign(c)*Math.min(Math.abs(c),u*a),Pk(o,o.slipAngle,l,c),Nk(e,c,o.slipAngle,a);let d=1-Math.min(1,Math.abs(o.slipAngle)/lk),f=n.brake>0&&!e.plowLatched?t.normalAccel*r.stop*e.gear.grip*e.model.stopGrip*ck*d:0,p=jk(e,t,r,l)+f+Mk(e,l,a);s-=Math.sign(s)*Math.min(Math.abs(s),p*a);let m=Math.max(0,1-fD(e.model,o.crouch,o.foreAft)*l*a);s*=m,c*=m,$w(s,c)<(n.brake>0?gk:hk)&&!e.poling.active&&Math.abs(t.gFwd)<p+(n.brake>0?u:0)&&(s=0),o.slopeDeg<_k&&Math.abs(c)<.08&&Math.abs(t.gLat)<u*.9&&(c=0),o.vx=t.fx*s+t.rx*c,o.vy=t.fy*s+t.ry*c,o.vz=t.fz*s+t.rz*c,o.speed=$w(s,c),e.cleanCarve=(1-nT(Math.abs(o.slipAngle),.18,.72))*nT(Math.abs(o.edgeAngle),.1,.42)}var Ik=7.5,Lk=1.6,Rk=1.2,zk=.35,Bk=.24,Vk=4.8,Hk=[1.8,5.6],Uk=1.1,Wk=.14,Gk=13,Kk=15,qk=.04,Jk=1.4,Yk=1.65,Xk=.85,Zk=6,Qk=18,$k=.35,eA=.8,tA=.9,nA=.035,rA=.35;function iA(e,t,n){let r=e.state;if(e.kickerCooldown>0||r.speed<=Ik)return null;let i=e.kickers;for(let e=0;e<i.length;e++){let a=i[e],o=t-a.x;if(Math.abs(o)>a.radius)continue;let s=n-a.z;if(Math.abs(s)>a.radius)continue;let c=o*a.fwdX+s*a.fwdZ,l=Math.abs(s*a.fwdX-o*a.fwdZ),u=(r.vx*a.fwdX+r.vz*a.fwdZ)/Math.max(.1,$w(r.vx,r.vz));if(c>Rk&&c<a.radius&&l<a.width&&u>zk)return a}return null}function aA(e,t,n,r,i){let a=1/(eT(t,n,r)||1);e.vx+=t*a*i,e.vy+=n*a*i,e.vz+=r*a*i}function oA(e,t){let n=e.state,r=e.pool.emit(`pop`);r.x=n.x,r.y=n.y,r.z=n.z,r.charge=t}function sA(e,t,n,r){let i=e.state;e.kickerCooldown=Lk;let a=Math.min(Vk,i.speed*(n.rampSlope||Bk)),o=i.popCharge*Uk*e.gear.pop;aA(i,t.nx*.55,t.ny*.78+.22,t.nz*.55,tT(a+o,Hk[0],Hk[1])),i.angYaw=r.steer*1.3,i.angPitch=r.fore<-.2?r.fore*1.4:0,oA(e,Math.max(.6,i.popCharge))}function cA(e,t,n){let r=e.state,i=r.surface.id,a=i===`powder`?eA:i===`corn`?tA:1,o=tT((r.speed-Zk)/Qk,0,1)*$k*r.popCharge,s=((Jk+Yk*r.popCharge**+Xk)*a+o)*e.gear.pop;aA(r,t.nx*.82,t.ny*.82+.18,t.nz*.82,s),r.angYaw=n.steer*(1.1+1.9*r.popCharge),r.angPitch=n.fore<-.2?n.fore*(1.2+1.8*r.popCharge):0,oA(e,r.popCharge),e.suspension.vel=Math.min(0,e.suspension.vel)-rA}function lA(e,t){let n=e.state;n.grounded=!1,n.stanceMode=`AIR`,n.airTime=0,n.launchY=n.y,n.peakAirHeight=0,n.airPitch=0,n.airYaw=0,n.airRoll=0,n.angPitch=0,n.angYaw=0,n.angRoll=0,n.grabDuration=0,n.prevLeftSki=null,n.prevRightSki=null,e.poling.timer=0,e.airBodyQuat.setFromAxisAngle(e.upAxis,-n.yaw),n.bodyQuat.copy(e.airBodyQuat),e.airPitchHoldMask=t.fore>.2,e.landingBlend=0}function uA(e,t,n,r,i,a,o){let s=e.state,c=iA(e,r,i),l=!n.jump&&e.prevJumpHeld&&s.popCharge>qk,u=s.y+s.vy*o,d=u-a>Wk&&$w(s.vx,s.vz)>Gk&&s.slopeDeg>Kk;return!l&&!d&&!c?!1:(lA(e,n),c?sA(e,t,c,n):l?cA(e,t,n):s.angYaw=n.steer*.55,s.popCharge=0,s.x=r,s.z=i,s.y=Math.max(u,a+nA),!0)}var dA=180/Math.PI,fA=2.2,pA={jump:.92,pole:.24,tuck:.62,brake:.36,rest:.12,landShare:.36},mA={maxSpeed:1.3,minDelta:.0045,gap:.52,scale:75},hA={minSpeed:4,gap:.44,maxSkate:.25,minEdge:.28,reachSide:.56,reachAhead:.65},gA={from:.8,to:4.8,steer:.15,rate:11.5,decay:12,mask:.25},_A={tip:.96,tail:.86,side:.28,minSpeed:10},vA=.2;function yA(e,t,n){let r=e.state;r.foreAft=rT(r.foreAft,t.fore,8,n),t.jump&&(r.popCharge=Math.min(1,r.popCharge+n*fA));let i=pA.rest;t.jump?i=pA.jump:e.poling.active?i=pA.pole:t.fore>vA?i=pA.tuck:t.brake>0&&(i=pA.brake);let a=Math.max(i,r.landImpact*pA.landShare),o=a<r.crouch&&(e.suspension.vel>.05||r.landImpact>.14);r.crouch=rT(r.crouch,a,o?2.2:11,n)}function bA(e,t,n){let r=e.state;e.creakCooldown>0&&(e.creakCooldown=Math.max(0,e.creakCooldown-n));let i=Math.abs(r.crouch-e.prevCrouch);t<mA.maxSpeed&&i>mA.minDelta&&e.creakCooldown<=0&&(e.pool.emit(`bootCreak`).strength=Math.min(1,i*mA.scale),e.creakCooldown=mA.gap),e.prevCrouch=r.crouch}function xA(e,t,n,r,i){let a=e.state;a.polePlantL=Math.max(0,a.polePlantL-i*3),a.polePlantR=Math.max(0,a.polePlantR-i*3),e.plantCooldown>0&&(e.plantCooldown=Math.max(0,e.plantCooldown-i));let o=tT(n.steer,-1,1);if(Math.abs(a.edgeAngle)<.08&&Math.abs(o)<.1&&(e.plantSide=0),e.gear.isBoard||r<=hA.minSpeed||n.brake>0||a.skatePush>=hA.maxSkate||e.poling.timer>0||Math.abs(o)<=hA.minEdge)return;let s=Math.sign(o);if(s===e.plantSide||e.plantCooldown>0)return;s>0?a.polePlantR=1:a.polePlantL=1,e.plantSide=s,e.plantCooldown=hA.gap;let c=a.x+t.rx*s*hA.reachSide+t.fx*hA.reachAhead,l=a.z+t.rz*s*hA.reachSide+t.fz*hA.reachAhead,u=e.pool.emit(`polePlant`);u.side=s,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=Math.min(1,.45+r/22),u.powder=a.surface.id===`powder`}function SA(e,t,n,r){let i=e.state,a=Math.min(1,Math.abs(i.edgeAngle));i.turnLead=rT(i.turnLead,Math.sign(i.edgeAngle)*a,7.5,r),i.insideUnweight=rT(i.insideUnweight,tT(i.edgeAngle*Math.min(1,.25+n/12),-1,1),10,r),e.scissorTarget*=Math.exp(-r*2.6),i.scissorSpread=rT(i.scissorSpread,e.scissorTarget,14,r);let o=1-nT(n,gA.from,gA.to);o>gA.mask&&Math.abs(t.steer)>gA.steer?(e.stepPhase+=r*gA.rate,i.stepBounce=Math.abs(Math.sin(e.stepPhase))*o):i.stepBounce*=Math.exp(-r*gA.decay)}function CA(e,t){let n=e.state;if(n.pitchContact=0,n.rollContact=0,t<=_A.minSpeed)return;let r=n.surface.id,i=Math.sin(n.yaw),a=-Math.cos(n.yaw);if(r===`powder`&&n.foreAft>.5)n.pitchContact=(e.terrainData.sampleHeight(n.x+i*_A.tip,n.z+a*_A.tip)-e.terrainData.sampleHeight(n.x-i*_A.tail,n.z-a*_A.tail))/(_A.tip+_A.tail);else if(r===`ice`||r===`crust`){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);n.rollContact=(e.terrainData.sampleHeight(n.x+t*_A.side,n.z+r*_A.side)-e.terrainData.sampleHeight(n.x-t*_A.side,n.z-r*_A.side))/(2*_A.side)}}function wA(e,t,n){let r=e.state;if(e.poling.active)return`POLE`;if(n.brake>0)return r.speed>1.2?`SKID`:`HOLD`;let i=r.isSwitch?-t.cosFall:t.cosFall;return t.hasSlope&&r.slopeDeg>3.5&&i<-.25&&r.speed>.6?`UPHILL`:r.washOut>.28||r.sideslip>.26&&e.edgeBite<.35?`SLIP`:e.cleanCarve>.32&&Math.abs(r.edgeAngle)>.26&&r.speed>4?`CARVE`:Math.abs(r.slipAngle)>.34&&r.speed>3.5?`SKID`:r.slopeDeg<4.5&&r.speed<.8?`FLAT`:`GLIDE`}function TA(e,t,n,r,i){let a=e.state,o=e.frame,s=lD(e.gear);e.model=s,_D(o,n),vD(o,a.yaw),a.fallAngleDeg=o.fallAngle*dA;let c=eT(a.vx,a.vy,a.vz);CA(e,c);let l=LO(e,o,t,c,r,i);yA(e,t,i),bA(e,c,i),rO(e,s,o,t,c,i),SA(e,t,c,i),xA(e,o,t,c,i);let u=JT[n.surface.id];cO(e,s,o,t,u,c,i),Fk(e,o,t,u,l,i),a.stanceMode=wA(e,o,t);let d=a.x+a.vx*i,f=a.z+a.vz*i,p=e.terrainData.sampleHeight(d,f);uA(e,o,t,d,f,p,i)||(a.x=d,a.z=f,a.y=p,ek(e,n,t,YT(n.surface.id),i),qT(e,i))}var EA={yaw:82*Xw,minPitch:-38*Xw,maxPitch:46*Xw},DA={yaw:58*Xw,minPitch:-42*Xw,maxPitch:42*Xw},OA=118*Xw,kA=72*Xw;function AA(e,t){let n=t===`chesty`?DA:EA,r=t!==`chesty`&&e.isSwitch&&e.grounded?OA:n.yaw;return{maxYaw:e.grounded?r:Math.min(r,kA),minPitch:n.minPitch,maxPitch:n.maxPitch}}function jA(e,t){let n=AA(e.state,t);e.lookYawOff=tT(iT(e.lookYawOff),-n.maxYaw,n.maxYaw),e.lookPitchOff=tT(e.lookPitchOff,n.minPitch,n.maxPitch)}function MA(e,t,n){if(e.state.crashed)return;let r=AA(e.state,e.camMode);e.lookYawOff=tT(e.lookYawOff+t,-r.maxYaw,r.maxYaw),e.lookPitchOff=tT(e.lookPitchOff+n,r.minPitch,r.maxPitch)}var NA=1.35,PA=6.2,FA=9.5,IA=.005,LA=.5;function RA(){return{steer:0,fore:0,cork:0,brake:0,jump:!1,grab:!1,poleL:!1,poleR:!1,poleF:!1}}var zA=(e,t,n)=>e.has(t)||e.has(n)?1:0;function BA(e,t){let n=zA(e.keys,`KeyD`,`ArrowRight`)-zA(e.keys,`KeyA`,`ArrowLeft`);return e.smoothCarve?(e.smoothKeySteer=rT(e.smoothKeySteer,n,n===0?FA:PA,t),n===0&&Math.abs(e.smoothKeySteer)<IA&&(e.smoothKeySteer=0),e.smoothKeySteer):(e.smoothKeySteer=n,n)}function VA(e,t,n){let{keys:r}=e,i=(e.touchSteer||0)+(e.tiltSteer||0);n.steer=tT(BA(e,t)+e.mouseSteer+(e.gamepadSteer||0)+i,-1.35,NA),n.fore=tT(zA(r,`KeyW`,`ArrowUp`)-zA(r,`KeyS`,`ArrowDown`)+(e.gamepadFore||0)+(e.touchFore||0),-1,1),n.cork=tT(+!!r.has(`KeyE`)-!!r.has(`KeyQ`)+(e.gamepadCork||0),-1,1),n.brake=Math.min(1,Math.max(zA(r,`ShiftLeft`,`ShiftRight`),e.gamepadBrake||0,e.touchBrake||0,+!!e.touchBrakeHeld)),n.jump=r.has(`Space`)||e.jumpHeld||!!e.gamepadJump,n.grab=r.has(`KeyF`)||e.grabHeld||!!e.gamepadGrab,n.poleL=r.has(`KeyQ`)||e.gamepadCork<-.5,n.poleR=r.has(`KeyE`)||e.gamepadCork>LA,n.poleF=n.grab||e.touchPoleHeld}var HA=30,UA=3600,WA=`x.y.z.terrainY.yaw.edgeAngle.crouch.foreAft.slipAngle.turnLead.shiftyAngle.landImpact.grabbing.speed.grounded.crashed.isSwitch.slopeDeg.sprayRate.polePlantL.polePlantR.skatePhase.skatePush.insideUnweight.scissorSpread.bowWave.edgeDeg.fallAngleDeg.stanceMode`.split(`.`),GA=.5;function KA(){let e={t:GA,nx:GA,ny:GA,nz:GA,qx:GA,qy:GA,qz:GA,qw:GA,surfId:``};for(let t=0;t<WA.length;t++)e[WA[t]]=GA;return e}var qA=class{constructor(e){this.frames=e,this.spare=Array.from({length:UA},KA),this.accum=0}reset(){for(let e=0;e<this.frames.length;e++)this.spare.push(this.frames[e]);this.frames.length=0,this.accum=0}takeFrame(){let{frames:e}=this;if(e.length<UA){let t=this.spare.pop();return e.push(t),t}let t=e[0];return e.copyWithin(0,1),e[3599]=t,t}write(e,t){let n=this.takeFrame();n.t=t;for(let t=0;t<WA.length;t++)n[WA[t]]=e[WA[t]];n.nx=e.normal.x,n.ny=e.normal.y,n.nz=e.normal.z,n.qx=e.quat.x,n.qy=e.quat.y,n.qz=e.quat.z,n.qw=e.quat.w,n.surfId=e.surface.id}tick(e,t,n){this.accum+=n,this.accum<1/HA||(this.accum-=1/HA,this.write(e,t))}},JA=5,YA=.025;function XA(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:0,yaw:0,edgeAngle:0,edgeDeg:0,crouch:0,popCharge:0,foreAft:0,slipAngle:0,turnLead:0,shiftyAngle:0,isSwitch:!1,grounded:!0,crashed:!1,crashTimer:0,crashReason:``,grabbing:!1,airTime:0,peakAirHeight:0,launchY:0,airPitch:0,airYaw:0,airRoll:0,angPitch:0,angYaw:0,angRoll:0,grabDuration:0,surface:un.POWDER,slopeDeg:0,terrainY:0,normal:new q(0,1,0),quat:new W,bodyQuat:new W,prevLeftSki:null,prevRightSki:null,rollContact:0,pitchContact:0,startElev:0,verticalDropped:0,maxSpeedKmh:0,lastTrickText:``,lastTrickTime:-99,lastLandingQuality:``,faceShotIntensity:0,camShake:0,landImpact:0,sluffTrigger:0,sprayRate:0,breathing:0,polePlantL:0,polePlantR:0,skatePhase:0,skatePush:0,insideUnweight:0,scissorSpread:0,bowWave:0,fallAngleDeg:0,uphillEdge:0,sideslip:0,washOut:0,carveLoadG:1,stanceMode:`FLAT`,poleStrokePulse:0,stepBounce:0,plow:0,boardEdge:0,carveRadiusM:0}}function ZA(e){e.isSwitch=!1,e.edgeAngle=0,e.edgeDeg=0,e.crouch=0,e.polePlantL=0,e.polePlantR=0,e.skatePush=0,e.insideUnweight=0,e.scissorSpread=0,e.bowWave=0,e.sideslip=0,e.washOut=0,e.carveLoadG=1,e.poleStrokePulse=0,e.stepBounce=0,e.landImpact=0,e.plow=0,e.boardEdge=0,e.carveRadiusM=0,e.angPitch=0,e.angYaw=0,e.angRoll=0,e.airPitch=0,e.airYaw=0,e.airRoll=0,e.prevLeftSki=null,e.prevRightSki=null}function QA(e,t,n,r,i){ZA(e),e.x=n,e.z=r,e.y=t.y,e.terrainY=t.y,e.yaw=i,e.vx=0,e.vy=0,e.vz=0,e.speed=0,e.popCharge=0,e.foreAft=0,e.slipAngle=0,e.turnLead=0,e.shiftyAngle=0,e.grounded=!0,e.crashed=!1,e.crashTimer=0,e.crashReason=``,e.grabbing=!1,e.airTime=0,e.peakAirHeight=0,e.grabDuration=0,e.surface=t.surface,e.slopeDeg=t.slopeDeg,e.normal.set(t.nx,t.ny,t.nz),e.startElev=t.y,e.verticalDropped=0,e.maxSpeedKmh=0,e.faceShotIntensity=0,e.camShake=0,e.sluffTrigger=0,e.sprayRate=0,e.breathing=0,e.skatePhase=0,e.uphillEdge=0,e.lastTrickText=``,e.rollContact=0,e.pitchContact=0,e.stanceMode=t.slopeDeg<JA?`FLAT`:`GLIDE`,e.fallAngleDeg=$w(t.gx,t.gz)>YA?Ht.radToDeg(iT(Math.atan2(-t.gx,t.gz)-i)):0}var $A={stiffness:29,damping:9.2,min:-.05,max:.44},ej={stiffness:36,damping:10.4,min:-.26,max:.14},tj={stiffness:42,damping:10,min:-.24,max:.24},nj=.28,rj=4e-4,ij=.002;function aj(){return{disp:0,vel:0,pitch:0,pitchVel:0,roll:0,rollVel:0,poleBob:0}}function oj(e){e.disp=0,e.vel=0,e.pitch=0,e.pitchVel=0,e.roll=0,e.rollVel=0,e.poleBob=0}function sj(e,t){return e.vel+=(-$A.stiffness*e.disp-$A.damping*e.vel)*t,e.disp=tT(e.disp+e.vel*t,$A.min,$A.max),Math.abs(e.disp)<rj&&Math.abs(e.vel)<ij&&(e.disp=0,e.vel=0),e.pitchVel+=(-ej.stiffness*e.pitch-ej.damping*e.pitchVel)*t,e.pitch=tT(e.pitch+e.pitchVel*t,ej.min,ej.max),e.rollVel+=(-tj.stiffness*e.roll-tj.damping*e.rollVel)*t,e.roll=tT(e.roll+e.rollVel*t,tj.min,tj.max),tT(Math.max(0,e.disp)/nj,0,1)}var cj=-.14,lj=sn,uj=-.25,dj=16,fj={face:2.4,shake:3.2,sluff:1.5},pj={minRate:7.2,share:13.5,lookDecay:12,hopDecay:3.85,rest:5e-4},mj=.45,hj={hardKmh:32,up:.16,down:.055},gj=.1,_j=.08,vj=5369127,yj=.25,bj=()=>({y:0,rawY:0,nx:0,ny:1,nz:0,gx:0,gz:0,slopeRad:0,slopeDeg:0,ao:0,powder:0,curv:0,surface:null}),xj=class{constructor(e,t=[],n=[]){this.terrainData=e,this.colliders=t,this.colliderGrid=new yo(t),this.kickers=n,this.gear={isBoard:!1,grip:1,glide:1,float:1,turn:1,pop:1,trackSep:.31,trackWidth:1},this.model=sD,this.state=XA(),this.avalanche=CT(),this.avalanchesEnabled=!0,this.events=[],this.pool=new iD(this.events),this.replayFrames=[],this.recorder=new qA(this.replayFrames),this.camMode=`gopro`,this.lookYawOff=0,this.lookPitchOff=0,this.cameraCut=!0,this.initInputs(),this.initWorkspace(),this.resetInternals()}initInputs(){this.keys=new Set,this.mouseSteer=0,this.gamepadSteer=0,this.gamepadFore=0,this.gamepadBrake=0,this.gamepadCork=0,this.gamepadJump=!1,this.gamepadGrab=!1,this.touchSteer=0,this.touchFore=0,this.smoothCarve=!1,this.smoothKeySteer=0,this.headSteerEnabled=!1,this.freeLookHeld=!1,this.grabHeld=!1,this.touchPoleHeld=!1,this.jumpHeld=!1,this.prevJumpHeld=!1,this.input=RA()}initWorkspace(){this.frame=gD(),this.strokeFrame=gD(),this.sample=bj(),this.airSample=bj(),this.strokeSample=bj(),this.slabSample=bj(),this.suspension=aj(),this.poling=kO(),this.switchSpin={left:0,dir:1,hop:0},this.whoosh=ZE(),this.trackBuffers=ZO(),this._smoothNormal=new q(0,1,0),this.airBodyQuat=new W,this.landingFromQuat=new W,this.upAxis=new q(0,1,0)}resetInternals(){this.rebound=0,this.holdEdge=0,this.brakeSide=0,this.wasBraking=!1,this.plowLatched=!1,this.washTarget=0,this.carveAccel=0,this.edgeBite=0,this.cleanCarve=0,this.scissorTarget=0,this.stepPhase=0,this.prevCrouch=0,this.creakCooldown=0,this.plantCooldown=0,this.plantSide=0,this.kickerCooldown=0,this.sprayAccum=0,this.sluffAccum=0,this.slabStress=0,this.airPitchHoldMask=!1,this.landingBlend=0,this.smoothKeySteer=0,this.fxSeed=vj,this.switchSpin.left=0,this.switchSpin.dir=1,this.switchSpin.hop=0,oj(this.suspension),AO(this.poling),QE(this.whoosh)}get _landDisp(){return this.suspension.disp}get _switchSpinRem(){return this.switchSpin.left}_updateGroundedQuaternion(e=0){qT(this,e)}spawn(e){let t=this.terrainData.sampleTerrain(e.x,e.z),n=this.state;QA(n,t,e.x,e.z,e.yaw),this._smoothNormal.set(t.nx,t.ny,t.nz),this.lookYawOff=0,this.lookPitchOff=cj,this.resetInternals(),this.airBodyQuat.setFromAxisAngle(this.upAxis,-n.yaw),n.bodyQuat.copy(this.airBodyQuat),qT(this),wT(this.avalanche),this.recorder.reset(),this.events.length=0,this.cameraCut=!0}resetAvalanche(){wT(this.avalanche)}setAvalanchesEnabled(e){if(this.avalanchesEnabled=!!e,!this.avalanchesEnabled){if(this.avalanche.active){this.state.camShake=0;for(let e=this.events.length-1;e>=0;e--)this.events[e].type===`avalancheStart`&&this.events.splice(e,1)}wT(this.avalanche)}}triggerAvalanche(e=-22,t=30,n=!1){return TT(this,e,t,n)}triggerPoleStroke(e=0,t=0,n=1){return NO(this,e,t,n)}standUpHere(){let e=this.state,t=this.terrainData.sampleTerrain(e.x,e.z);e.y=t.y,e.vx*=gj,e.vy=0,e.vz*=gj,e.crashed=!1,e.crashTimer=0,e.grounded=!0,ZA(e),this.rebound=0,this.scissorTarget=0,this.landingBlend=0,this.switchSpin.left=0,this.switchSpin.hop=0,this.poling.timer=0,this.poling.impulse=0,oj(this.suspension),$w(t.gx,t.gz)>_j&&(e.yaw=Math.atan2(-t.gx,t.gz)),this.lookYawOff=0,this.lookPitchOff=cj,qT(this),this.cameraCut=!0}toggleSwitch(e=0,t=!1){let n=this.state;if(!n.grounded||n.crashed)return!1;n.isSwitch=!n.isSwitch;let r=this.switchSpin;if(t){let e=r.left>.001?r.dir*r.left:0;return n.yaw=iT(n.yaw+Math.PI-e),r.left=0,r.hop=0,this.lookYawOff=0,this.landingBlend=0,this.cameraCut=!0,qT(this),!0}return r.left>.01?(r.left=Math.PI-r.left,r.dir=-r.dir):(r.left=Math.PI,r.dir=Math.abs(n.edgeAngle)>.08?Math.sign(n.edgeAngle):1),r.hop=1,this.suspension.vel=Math.max(this.suspension.vel,mj),!0}getLookBounds(e=this.camMode){return AA(this.state,e)}setCamMode(e){this.camMode=e||`gopro`,jA(this,this.camMode)}clampLookOffsets(e=this.camMode){jA(this,e)}addHeadLookDelta(e,t){MA(this,e,t)}stepSwitchSpin(e){let t=this.state,n=this.switchSpin;if(n.left>pj.rest&&t.grounded&&!t.crashed){let r=Math.min(n.left,Math.max(e*pj.minRate,n.left*Math.min(1,e*pj.share)));t.yaw=iT(t.yaw+n.dir*r),n.left=Math.max(0,n.left-r),this.lookYawOff*=Math.exp(-e*pj.lookDecay)}else(!t.grounded||t.crashed)&&(n.left=0);n.hop>0&&(n.hop=Math.max(0,n.hop-e*pj.hopDecay))}sampleUnderRider(e){let t=this.state,n=this.terrainData.sampleTerrainInto(t.x,t.z,this.sample);return t.terrainY=n.y,t.surface=n.surface,t.slopeDeg=n.slopeDeg,t.normal.set(n.nx,n.ny,n.nz),this._smoothNormal.lerp(t.normal,Math.min(1,e*dj)).normalize(),n}decayEffects(e){let t=this.state;t.faceShotIntensity=Math.max(0,t.faceShotIntensity-e*fj.face),t.camShake=Math.max(0,t.camShake-e*fj.shake),t.sluffTrigger=Math.max(0,t.sluffTrigger-e*fj.sluff),t.landImpact=sj(this.suspension,e)}keepOnMap(){let e=this.state;Math.abs(e.x)<=lj&&Math.abs(e.z)<=lj||(e.x=tT(e.x,-lj,lj),e.z=tT(e.z,-lj,lj),e.vx*=uj,e.vz*=uj)}updateRunStats(e){let t=this.state;t.verticalDropped=Math.max(t.verticalDropped,t.startElev-t.y);let n=t.speed*3.6;n>t.maxSpeedKmh&&(t.maxSpeedKmh=n),t.breathing=n>hj.hardKmh?Math.min(1,t.breathing+e*hj.up):Math.max(0,t.breathing-e*hj.down)}step(e,t){let n=this.state,r=this.input;VA(this,e,r),n.grabbing=r.grab,this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-e));let i=this.sampleUnderRider(e);AT(this,e)&&VT(this,`avalanche`,i.y,18,t),this.decayEffects(e),this.stepSwitchSpin(e),n.crashed?(HT(this,e),this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump):(this.keepOnMap(),n.grounded?TA(this,r,i,t,e):HE(this,r,t,e),nD(this,t),this.updateRunStats(e),(n.speed>yj||!n.grounded||this.replayFrames.length>0)&&this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump)}};async function Sj(){return xj}var Cj=1.18,wj=2.2,Tj=1.8,Ej=`
  const float KERNEL_CENTER = 0.227027;
  const float KERNEL[4] = float[4](0.1945946, 0.1216216, 0.054054, 0.016216);
`,Dj=`
  uniform sampler2D uScene;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${Ej}

  vec3 highlight(vec2 uv) {
    vec3 c = texture2D(uScene, clamp(uv, 0.0, 1.0)).rgb;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    return c * max(0.0, lum - ${Cj}) / (lum + 0.001);
  }

  void main() {
    vec3 sum = highlight(vUv) * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (highlight(vUv + offset) + highlight(vUv - offset)) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,Oj=`
  uniform sampler2D uSource;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${Ej}

  void main() {
    vec3 sum = texture2D(uSource, vUv).rgb * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (texture2D(uSource, clamp(vUv + offset, 0.0, 1.0)).rgb
        + texture2D(uSource, clamp(vUv - offset, 0.0, 1.0)).rgb) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,kj=class{constructor(e,t,n){let r=Math.max(1,e>>1),i=Math.max(1,t>>1);this.extractTarget=new xt(r,i,n),this.blurTarget=new xt(r,i,n),this.extract=new pm({uniforms:{uScene:{value:null},uStep:{value:new rt}},fragmentShader:Dj}),this.blur=new pm({uniforms:{uSource:{value:this.extractTarget.texture},uStep:{value:new rt}},fragmentShader:Oj}),this.setSteps(e,i)}get texture(){return this.blurTarget.texture}setSteps(e,t){this.extract.uniforms.uStep.value.set(wj/e,0),this.blur.uniforms.uStep.value.set(0,Tj/t)}resize(e,t){let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.extractTarget.setSize(n,r),this.blurTarget.setSize(n,r),this.setSteps(e,r)}render(e,t){this.extract.uniforms.uScene.value=t,this.extract.draw(e,this.extractTarget),this.blur.uniforms.uSource.value=this.extractTarget.texture,this.blur.draw(e,this.blurTarget)}},Aj=`
  precision highp float;
  uniform sampler2D uScene;
  uniform sampler2D uBloom;
  uniform sampler2D uShafts;
  uniform float uHasShafts;
  uniform float uSharpen;
  uniform float uEdgeAA;
  uniform vec2 uTexel;
  uniform float uExposure;
  uniform float uBloomStrength;
  uniform float uBarrel;
  uniform float uSpeedFactor;
  uniform vec2 uAngVel;
  uniform float uRollVel;
  uniform vec2 uHorizonUV;
  uniform vec2 uSunUV;
  uniform float uSunVis;
  uniform vec3 uSunColor;
  uniform float uFaceShot;
  uniform float uLensWet;
  uniform float uBreath;
  uniform float uStormStreaks;
  uniform float uAspect;
  uniform float uTime;
  varying vec2 vUv;

  
  float noise21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float pixelLuma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

  // Narkowicz fit of the ACES curve. Every material in the game is exposed against it.
  vec3 filmCurve(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  }

  vec2 barrelWarp(vec2 uv, float k) {
    vec2 c = uv - 0.5;
    return 0.5 + c * (1.0 + k * dot(c, c)) * (1.0 - k * 0.25);
  }

  float skyMaskAt(vec2 uv) {
    return smoothstep(0.72, 0.96, texture2D(uScene, clamp(uv, 0.001, 0.999)).a);
  }

  
  vec3 edgeResolve(vec2 uv, vec3 center) {
    vec3 tl = texture2D(uScene, uv - uTexel).rgb;
    vec3 tr = texture2D(uScene, uv + vec2(uTexel.x, -uTexel.y)).rgb;
    vec3 bl = texture2D(uScene, uv + vec2(-uTexel.x, uTexel.y)).rgb;
    vec3 br = texture2D(uScene, uv + uTexel).rgb;
    if (uEdgeAA < 0.5) return center;
    float lc = pixelLuma(center), ltl = pixelLuma(tl), ltr = pixelLuma(tr), lbl = pixelLuma(bl), lbr = pixelLuma(br);
    float lo = min(lc, min(min(ltl, ltr), min(lbl, lbr)));
    float hi = max(lc, max(max(ltl, ltr), max(lbl, lbr)));
    if (hi - lo < max(0.05, hi * 0.12)) return center;

    vec2 along = vec2((lbl + lbr) - (ltl + ltr), (ltl + lbl) - (ltr + lbr));
    float bias = max((ltl + ltr + lbl + lbr) * 0.03125, 0.0078125);
    along = clamp(along / (min(abs(along.x), abs(along.y)) + bias), vec2(-4.0), vec2(4.0)) * uTexel;
    vec3 inner = 0.5 * (texture2D(uScene, uv - along / 6.0).rgb + texture2D(uScene, uv + along / 6.0).rgb);
    vec3 outer = inner * 0.5 + 0.25 * (texture2D(uScene, uv - along * 0.5).rgb + texture2D(uScene, uv + along * 0.5).rgb);
    float lOuter = pixelLuma(outer);
    return (lOuter < lo || lOuter > hi) ? inner : outer;
  }

  
  vec3 sharpenScene(vec2 uv, vec3 color) {
    if (uSharpen <= 0.001) return color;
    vec3 n = texture2D(uScene, uv - vec2(0.0, uTexel.y)).rgb;
    vec3 s = texture2D(uScene, uv + vec2(0.0, uTexel.y)).rgb;
    vec3 w = texture2D(uScene, uv - vec2(uTexel.x, 0.0)).rgb;
    vec3 e = texture2D(uScene, uv + vec2(uTexel.x, 0.0)).rgb;
    vec3 lo = min(min(n, s), min(w, e));
    vec3 hi = max(max(n, s), max(w, e));
    // Weaker where the neighbourhood is already contrasty, as AMD's CAS does: thin bright lines stay unclipped.
    float spread = pixelLuma(hi) - pixelLuma(lo);
    float amount = uSharpen * (1.0 - smoothstep(0.25, 1.2, spread / max(0.05, pixelLuma(hi))));
    vec3 sharp = color + (color - 0.25 * (n + s + w + e)) * amount * 1.6;
    return clamp(sharp, min(lo, color), max(hi, color));
  }

  
  vec2 dropletRefraction(vec2 uv, float wet) {
    if (wet <= 0.01) return vec2(0.0);
    vec2 grid = vec2(uv.x * uAspect, uv.y) * 9.5;
    vec2 cell = floor(grid);
    float pick = noise21(cell + vec2(4.7, 9.2));
    if (pick < 0.72) return vec2(0.0);
    vec2 center = vec2(noise21(cell + 1.1) - 0.5, noise21(cell + 2.3) - 0.5) * 0.45;
    vec2 away = fract(grid) - 0.5 - center;
    float radius = (0.10 + 0.16 * fract(pick * 13.7)) * wet;
    float body = 1.0 - smoothstep(radius * 0.25, radius, length(away));
    // Drops collect toward the rim and leave the sightline clear.
    return -away * body * smoothstep(0.18, 0.52, length(uv - 0.5)) * 0.18;
  }

  
  // One layer of wind-driven crystals. The wobble keeps them from reading as straight lines.
  float blowingSnow(vec2 uv, float t, float scale, float speed, float density, float angle) {
    vec2 p = vec2(uv.x * uAspect, uv.y);
    p.y += sin(p.x * 3.8 + t * 2.1) * 0.032;
    float c = cos(angle), s = sin(angle);
    vec2 q = vec2(c * p.x + s * p.y, c * p.y - s * p.x) * vec2(scale * 0.62, scale * 1.45);
    q.x -= t * speed;
    vec2 cell = floor(q);
    float h = noise21(cell);
    if (h > density) return 0.0;
    vec2 local = fract(q) - 0.5 - vec2((fract(h * 27.7) - 0.5) * 0.25, (fract(h * 19.3) - 0.5) * 0.62);
    float dx = max(0.0, abs(local.x) - (0.05 + 0.14 * fract(h * 7.1)));
    float radius = 0.045 + 0.055 * fract(h * 53.1);
    float d = length(vec2(dx * 1.8, local.y * 1.6)) / radius;
    return exp(-d * d) * (0.30 + 0.65 * fract(h * 37.9));
  }

  vec3 addBlizzard(vec3 color) {
    if (uStormStreaks <= 0.02) return color;
    float near = blowingSnow(vUv, uTime + 11.0, 11.0, 11.0, 0.24, -0.34);
    float mid = blowingSnow(vUv, uTime + 47.0, 21.0, 17.0, 0.30, -0.26);
    float far = blowingSnow(vUv, uTime + 83.0, 38.0, 24.0, 0.36, -0.41);
    float amount = clamp((near * 0.48 + mid * 0.38 + far * 0.28) * uStormStreaks, 0.0, 0.85);
    return mix(color, vec3(0.92, 0.96, 1.02), amount * 0.78);
  }

  // Powder mist stays on the rim so the sightline and the skis remain readable.
  vec3 addPowderVeil(vec3 color, float mask) {
    if (uFaceShot <= 0.005) return color;
    vec2 d = vUv - 0.5;
    float r = length(d);
    float rim = smoothstep(0.28, 0.74, r);
    if (rim <= 0.001) return color;
    float angle = atan(d.y, d.x);
    float wisp = 0.58 + 0.42 * sin(angle * 5.0 + uTime * 3.8 + r * 6.5) * cos(angle * 3.0 - uTime * 2.4);
    float keepSkier = mix(0.35, 1.0, smoothstep(0.10, 0.42, mask));
    float veil = uFaceShot * rim * (0.55 + 0.45 * wisp) * 0.36 * keepSkier;
    return mix(color, vec3(0.90, 0.94, 1.00), clamp(veil, 0.0, 0.28));
  }

  vec3 addBreathFog(vec3 color) {
    if (uBreath <= 0.02) return color;
    float pulse = 0.5 + 0.5 * sin(uTime * 2.2);
    float low = (1.0 - smoothstep(0.0, 0.26, vUv.y)) * (1.0 - smoothstep(0.14, 0.58, abs(vUv.x - 0.5)));
    return mix(color, vec3(0.84, 0.90, 0.96), low * uBreath * pulse * 0.14);
  }

  vec3 addWetRim(vec3 color) {
    if (uLensWet <= 0.02) return color;
    return mix(color, vec3(0.86, 0.92, 0.99), smoothstep(0.48, 0.78, length(vUv - 0.5)) * uLensWet * 0.04);
  }

  #ifndef POST_LOW
  
  const float MAX_STREAK = 0.048;

  vec2 shutterStreak(vec2 uv) {
    vec2 fromHorizon = uv - uHorizonUV;
    // Near snow rushes past, far peaks hold still.
    float ground = mix(0.08, 1.0, 1.0 - smoothstep(uHorizonUV.y - 0.56, uHorizonUV.y + 0.14, uv.y));
    float rim = smoothstep(0.05, 0.50, length(fromHorizon));
    vec2 rush = fromHorizon * (uSpeedFactor * 0.032 * ground * (0.28 + 0.72 * rim));
    vec2 roll = vec2(-(uv.y - 0.5), uv.x - 0.5) * uRollVel;
    return rush + uAngVel + roll;
  }

  vec3 integrateShutter(vec2 uv, vec2 streak, vec3 sharp) {
    vec3 sum = sharp;
    float total = 1.0;
    float jitter = (noise21(gl_FragCoord.xy) - 0.5) * 0.20;
    for (int i = -4; i <= 4; i++) {
      if (i == 0) continue;
      float t = (float(i) + jitter) / 4.0;
      vec4 texel = texture2D(uScene, clamp(uv + streak * t, 0.001, 0.999));
      // Skier pixels (alpha 0) must not smear into the world behind them.
      float w = smoothstep(0.14, 0.46, texel.a) * (1.0 - abs(t) * 0.35);
      sum += texel.rgb * w;
      total += w;
    }
    return sum / max(total, 0.001);
  }

  vec3 colorFringe(vec3 color, vec2 uv, vec2 offset, float amount) {
    color.r = mix(color.r, texture2D(uScene, clamp(uv + offset, 0.0, 1.0)).r, amount);
    color.b = mix(color.b, texture2D(uScene, clamp(uv - offset, 0.0, 1.0)).b, amount);
    return color;
  }

  vec3 resolveWorld(vec2 uv, vec4 texel) {
    float mask = texel.a;
    vec3 sharp = edgeResolve(uv, texel.rgb);
    vec2 fromCenter = uv - 0.5;
    float fringe = (0.0012 + uSpeedFactor * 0.0020) * dot(fromCenter, fromCenter) * (uBarrel > 0.01 ? 1.0 : 0.35);
    float world = smoothstep(0.10, 0.44, mask);
    vec2 streak = shutterStreak(uv) * world;
    float streakLength = length(streak);
    if (streakLength <= 0.0014 || world <= 0.08) return colorFringe(sharp, uv, fromCenter * fringe, 0.5);
    if (streakLength > MAX_STREAK) streak *= MAX_STREAK / streakLength;
    vec3 smeared = colorFringe(integrateShutter(uv, streak, sharp), uv, fromCenter * fringe, 0.25);
    return mix(sharp, smeared, world);
  }

  
  vec3 gatherShafts(vec2 uv, float mask) {
    if (uHasShafts < 0.5) return vec3(0.0);
    vec2 d = uTexel * 1.15;
    vec3 shafts = texture2D(uShafts, uv).rgb * 0.48 + 0.13 * (
      texture2D(uShafts, clamp(uv + vec2(d.x, 0.0), 0.001, 0.999)).rgb
      + texture2D(uShafts, clamp(uv - vec2(d.x, 0.0), 0.001, 0.999)).rgb
      + texture2D(uShafts, clamp(uv + vec2(0.0, d.y), 0.001, 0.999)).rgb
      + texture2D(uShafts, clamp(uv - vec2(0.0, d.y), 0.001, 0.999)).rgb);
    // Stronger over dark trees and ridges, weak over the sky so it does not clip to white.
    float overSky = smoothstep(0.72, 0.96, mask);
    float overSkier = 1.0 - smoothstep(0.10, 0.42, mask);
    shafts *= mix(1.62, 0.26, overSky) * mix(1.0, 0.45, overSkier);
    return shafts / (1.0 + shafts * 0.82);
  }

  float sunClearance() {
    if (uSunUV.x <= 0.02 || uSunUV.x >= 0.98 || uSunUV.y <= 0.02 || uSunUV.y >= 0.98) return 1.0;
    vec2 o = vec2(0.011 / uAspect, 0.011);
    return clamp((skyMaskAt(uSunUV) * 2.0 + skyMaskAt(uSunUV + vec2(o.x, 0.0)) + skyMaskAt(uSunUV - vec2(o.x, 0.0))
      + skyMaskAt(uSunUV + vec2(0.0, o.y)) + skyMaskAt(uSunUV - vec2(0.0, o.y))) / 6.0, 0.0, 1.0);
  }

  float ringGhost(float r, float radius, float width) {
    float t = (r - radius) / width;
    return exp(-t * t);
  }

  vec3 lensGhosts(vec2 uv, vec2 scale) {
    vec2 axis = vec2(0.5) - uSunUV;
    float r1 = length((uv - (vec2(0.5) + axis * 0.48)) * scale);
    float r2 = length((uv - (vec2(0.5) + axis * 0.96)) * scale);
    float r3 = length((uv - (vec2(0.5) + axis * 1.48)) * scale);
    vec3 ghosts = vec3(1.05, 0.78, 0.52) * (ringGhost(r1, 0.042, 0.024) * 0.024 + exp(-r1 * r1 * 360.0) * 0.018);
    ghosts += vec3(0.54, 0.86, 1.15) * (1.0 - smoothstep(0.018, 0.075, r2)) * smoothstep(0.004, 0.036, r2) * 0.020;
    ghosts += vec3(0.95, 0.58, 0.78) * ringGhost(r3, 0.095, 0.036) * 0.014;
    return ghosts;
  }

  vec3 sunFlare(vec2 uv) {
    if (uSunVis <= 0.005) return vec3(0.0);
    float clearance = sunClearance();
    if (clearance <= 0.01) return vec3(0.0);
    vec2 scale = vec2(uAspect, 1.0);
    vec2 d = (uv - uSunUV) * scale;
    float r = length(d);
    float angle = r > 1e-4 ? atan(d.y, d.x) : 0.0;
    float spokes = pow(abs(cos(angle * 3.0 + 0.26)), 18.0) * 0.55 + pow(abs(cos(angle * 6.0)), 26.0) * 0.22;
    float star = exp(-r * 7.2) * (0.35 + 1.05 * spokes) * (1.0 - smoothstep(0.0, 0.65, r));
    // Thin horizontal streak from the curved visor.
    float streak = exp(-abs(d.y) * 58.0) * exp(-abs(d.x) * 3.2) * 0.22;
    float veil = exp(-r * 2.15) * 0.14;
    vec3 flare = uSunColor * (star * 0.42 + streak * 0.48 + veil) + lensGhosts(uv, scale);
    float nearFrame = smoothstep(-0.35, 0.08, uSunUV.x) * (1.0 - smoothstep(0.92, 1.35, uSunUV.x))
      * smoothstep(-0.30, 0.08, uSunUV.y) * (1.0 - smoothstep(0.92, 1.30, uSunUV.y));
    return flare * uSunVis * clearance * nearFrame;
  }

  #endif

  void main() {
    vec2 lensUv = barrelWarp(vUv, uBarrel);
    vec2 uv = clamp(lensUv + dropletRefraction(lensUv, uLensWet), 0.001, 0.999);
    // Alpha is the surface mask: 0 skier, 0.55 world, 1 sky.
    vec4 texel = texture2D(uScene, uv);
    float mask = texel.a;

    #ifdef POST_LOW
    vec3 color = sharpenScene(uv, edgeResolve(uv, texel.rgb));
    #else
    vec3 color = sharpenScene(uv, resolveWorld(uv, texel));
    color += texture2D(uBloom, uv).rgb * uBloomStrength;
    color += gatherShafts(uv, mask);
    color += sunFlare(uv);
    #endif

    color = addWetRim(addBreathFog(addPowderVeil(addBlizzard(color), mask)));

    float vignette = 1.0 - smoothstep(0.36, 0.88, length(vUv - 0.5)) * (uBarrel > 0.01 ? 0.22 : 0.13);
    color = pow(filmCurve(color * uExposure * vignette), vec3(1.0 / 2.2));
    // Sub-LSB noise removes banding from the smooth sky gradient.
    color += (noise21(gl_FragCoord.xy) - 0.5) / 255.0;
    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;function jj(e,t){let n=new pm({uniforms:{uScene:{value:null},uBloom:{value:null},uShafts:{value:null},uHasShafts:{value:0},uSharpen:{value:0},uEdgeAA:{value:1},uTexel:{value:new rt(1/e,1/t)},uExposure:{value:.72},uBloomStrength:{value:.24},uBarrel:{value:.055},uSpeedFactor:{value:0},uAngVel:{value:new rt},uRollVel:{value:0},uHorizonUV:{value:new rt(.5,.55)},uSunUV:{value:new rt(.5,.8)},uSunVis:{value:0},uSunColor:{value:new G(1,1,1)},uFaceShot:{value:0},uLensWet:{value:0},uBreath:{value:0},uStormStreaks:{value:0},uAspect:{value:e/t},uTime:{value:0}},fragmentShader:Aj});return r(n.material,`POST_LOW`),n}var Mj=22,Nj=`
  precision highp float;
  uniform sampler2D uScene;
  uniform vec2 uSunUV;
  uniform vec3 uSunColor;
  uniform float uIntensity;
  uniform float uAspect;
  varying vec2 vUv;

  // Interleaved gradient noise: offsets each pixel's march and hides radial banding.
  float marchJitter(vec2 frag) {
    return fract(52.9829189 * fract(dot(frag, vec2(0.06711056, 0.00583715))));
  }

  float sunOnScreen() {
    return smoothstep(-0.55, 0.06, uSunUV.x) * (1.0 - smoothstep(0.94, 1.55, uSunUV.x))
      * smoothstep(-0.45, 0.06, uSunUV.y) * (1.0 - smoothstep(0.94, 1.45, uSunUV.y));
  }

  vec3 skyEmission(vec2 at, vec2 scale, vec3 warmSun) {
    float inside = step(0.001, at.x) * step(at.x, 0.999) * step(0.001, at.y) * step(at.y, 0.999);
    vec4 texel = texture2D(uScene, clamp(at, 0.001, 0.999));
    float sky = smoothstep(0.72, 0.96, texel.a) * inside;
    float r = length((at - uSunUV) * scale);
    float corona = exp(-r * 4.2) * 0.95 + exp(-r * 12.5) * 2.85 + exp(-r * 28.0) * 2.10;
    float brightness = clamp(dot(texel.rgb, vec3(0.25, 0.60, 0.15)), 0.0, 3.6);
    vec3 tint = mix(warmSun, min(texel.rgb, vec3(2.6)), 0.22);
    return tint * sky * corona * (0.26 + 0.50 * min(brightness, 2.2));
  }

  void main() {
    vec2 scale = vec2(uAspect, 1.0);
    vec2 toSun = uSunUV - vUv;
    float sunDistance = length(toSun * scale);
    float onScreen = sunOnScreen();
    if (sunDistance > 1.22 || uIntensity <= 0.00003 || onScreen <= 0.001) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }
    vec2 stride = toSun * (0.94 / float(${Mj}));
    vec2 at = vUv + stride * marchJitter(gl_FragCoord.xy);
    vec3 warmSun = mix(uSunColor, vec3(1.0, 0.74, 0.36), 0.32);
    vec3 gathered = vec3(0.0);
    float weight = 1.0;
    for (int i = 0; i < ${Mj}; i++) {
      gathered += skyEmission(at, scale, warmSun) * weight;
      weight *= 0.942;
      at += stride;
    }
    float falloff = exp(-sunDistance * 1.12) * (1.0 - smoothstep(0.04, 1.24, sunDistance));
    gl_FragColor = vec4(gathered / float(${Mj}) * uIntensity * onScreen * falloff, 1.0);
  }
`,Pj=class{constructor(e,t,n){this.target=new xt(Math.max(1,e>>1),Math.max(1,t>>1),n),this.pass=new pm({uniforms:{uScene:{value:null},uSunUV:{value:new rt(.5,.8)},uSunColor:{value:new G(1,1,1)},uIntensity:{value:0},uAspect:{value:e/t}},fragmentShader:Nj})}get texture(){return this.target.texture}resize(e,t){this.target.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.pass.uniforms.uAspect.value=e/t}render(e,t,n,r,i,a){let o=this.pass.uniforms;o.uScene.value=t,n&&o.uSunUV.value.set(n.x,n.y),r&&o.uSunColor.value.copy(r),o.uIntensity.value=i*a,this.pass.draw(e,this.target)}},Fj=4,Ij=.22,Lj=.55,Rj=.055,zj=.005,Bj=new URLSearchParams(globalThis.location?.search||``).get(`taa`)===`1`,Vj=.4,Hj=class{constructor(e,t,n){this.renderer=e,this.width=Math.max(1,t),this.height=Math.max(1,n);let r=e.getContext();this.isHDR=!!(r.getExtension(`EXT_color_buffer_float`)||r.getExtension(`EXT_color_buffer_half_float`)),this.rtType=this.isHDR?Ge:yt,this.maxHardwareSamples=mm(e,Fj,this.isHDR),this.msaaSamples=this.maxHardwareSamples,this.sharpen=0,this.edgeAA=1;let i={type:this.rtType,format:Qt,minFilter:St,magFilter:St,depthBuffer:!1,stencilBuffer:!1};this.sceneRT=new xt(this.width,this.height,{...i,depthBuffer:!0,samples:this.msaaSamples,depthTexture:Bj?new Dt(this.width,this.height):null}),this.temporal=Bj?new Tm(this.width,this.height,i):null,this.bloom=new kj(this.width,this.height,i),this.shafts=new Pj(this.width,this.height,i),this.composite=jj(this.width,this.height)}setMSAA(e){let t=Math.max(0,Math.min(this.maxHardwareSamples,e|0));t!==this.msaaSamples&&(this.msaaSamples=t,this.sceneRT.samples=t,this.sceneRT.dispose(),this.temporal?.reset())}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.sceneRT.setSize(this.width,this.height),this.bloom.resize(this.width,this.height),this.shafts.resize(this.width,this.height),this.temporal?.resize(this.width,this.height);let n=this.composite.uniforms;n.uTexel.value.set(1/this.width,1/this.height),n.uAspect.value=this.width/this.height}render(e,t,n){let{renderer:r,temporal:i}=this;r.setRenderTarget(this.sceneRT),i&&i.jitter(t),r.render(e,t),i&&i.restore(t);let a=i?i.resolve(r,this.sceneRT.texture,this.sceneRT.depthTexture,t):this.sceneRT.texture,o=n.bloomStrength??Ij,s=!n.skipBloom&&o>zj;s&&this.bloom.render(r,a);let c=n.godRayVis??0,l=n.godRayStrength??Lj,u=!n.skipGodRays&&c>zj&&l>zj;u&&this.shafts.render(r,a,n.sunUV,n.sunColor,c,l),this.applyCompositeUniforms(n,s?o:0,u,a),this.composite.draw(r,null)}applyCompositeUniforms(e,t,n,r){let i=this.composite.uniforms;i.uScene.value=r,i.uBloom.value=this.bloom.texture,i.uShafts.value=this.shafts.texture,i.uHasShafts.value=+!!n,i.uSharpen.value=this.temporal?Math.max(this.sharpen,Vj):this.sharpen,i.uEdgeAA.value=this.temporal?0:this.edgeAA,i.uExposure.value=e.exposure,i.uBloomStrength.value=t,i.uBarrel.value=e.barrel??Rj;let a=!e.disableMotionBlur;i.uSpeedFactor.value=a?e.speedFactor??0:0,a&&e.angVel?i.uAngVel.value.set(e.angVel.x,e.angVel.y):i.uAngVel.value.set(0,0),i.uRollVel.value=a?e.rollVel??0:0,e.horizonUV?i.uHorizonUV.value.set(e.horizonUV.x,e.horizonUV.y):i.uHorizonUV.value.set(.5,.55),e.sunUV&&i.uSunUV.value.set(e.sunUV.x,e.sunUV.y),e.sunColor&&i.uSunColor.value.copy(e.sunColor),i.uSunVis.value=e.sunVis??0,i.uFaceShot.value=e.faceShot??0,i.uLensWet.value=e.lensWet??0,i.uBreath.value=e.breath??0,i.uStormStreaks.value=e.stormStreaks??0,i.uTime.value=e.time??0}},Uj=1024,Wj=5,Gj=256,Kj=6,qj=32,Jj={torso:[0,0,.5,.5],sleeveL:[.5,0,.75,.5],sleeveR:[.75,0,1,.5],legL:[0,.5,.25,1],legR:[.25,.5,.5,1],hips:[.5,.5,1,.75],hood:[.5,.75,1,1]};function Yj(e,t){let n=t[0]*Uj,r=(t[2]-t[0])*Uj,i=(t[3]-t[1])*Uj,a=Uj-t[3]*Uj;return{x:n,y:a,w:r,h:i,u:e=>n+e*r,v:e=>a+(1-e)*i}}var Xj=(e,t,n,r,i)=>{e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};function Zj(e,t,n,r,i,a,o,s,c){e.lineCap=`round`;for(let l=3;l>=1;l--)e.strokeStyle=`rgba(255,255,255,${c*.26/l})`,e.lineWidth=s*l,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(r,i,a,o),e.stroke();e.strokeStyle=`rgba(0,0,0,${c*.3})`,e.lineWidth=s*.6,e.beginPath(),e.moveTo(t+s,n+s),e.quadraticCurveTo(r+s,i+s,a+s,o+s),e.stroke()}function Qj(e,t,n,r,i,a,o=2.4){e.strokeStyle=`rgba(0,0,255,0.8)`,e.lineWidth=o,Xj(e,n,r,i,a),t.strokeStyle=`rgba(0,0,0,0.75)`,t.lineWidth=o+1,Xj(t,n,r,i,a);let s=Math.hypot(i-n,a-r)||1,c=(a-r)/s*Wj,l=-(i-n)/s*Wj;t.setLineDash([4,3]),t.strokeStyle=`rgba(255,255,255,0.8)`,t.lineWidth=1.6,Xj(t,n+c,r+l,i+c,a+l),t.setLineDash([]),e.setLineDash([4,3]),e.strokeStyle=`rgba(0,0,255,0.3)`,e.lineWidth=1.2,Xj(e,n+c,r+l,i+c,a+l),e.setLineDash([])}function $j(e,t,n,r,i,a,o,s){let c=n,l=r;for(let u=1;u<=14;u++){let d=u/14,f=(1-d)*(1-d)*n+2*d*(1-d)*i+d*d*o,p=(1-d)*(1-d)*r+2*d*(1-d)*a+d*d*s;Qj(e,t,c,l,f,p,2),c=f,l=p}}function eM(e,t,n,r,i){e.fillStyle=`rgb(255,255,0)`,e.fillRect(t,n,r,i)}function tM(e,t){let n=Yj(e,Jj.torso);eM(e,n.x,n.v(.86),n.w,n.v(1)-n.v(.86)+40),Qj(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86)),Qj(e,t,n.x,n.v(.09),n.x+n.w,n.v(.09),3);for(let r of[.25,.75])Qj(e,t,n.u(r),n.v(0),n.u(r),n.v(.86));let r=n.u(.5);e.fillStyle=`rgba(0,255,190,1)`,e.fillRect(r-5,n.v(1),10,n.h),t.fillStyle=`rgb(180,180,180)`,t.fillRect(r-9,n.v(1),18,n.h);for(let e=n.v(1);e<n.v(0);e+=5)t.fillStyle=`rgb(90,90,90)`,t.fillRect(r-3,e,6,2);Qj(e,t,r-15,n.v(1),r-15,n.v(0));for(let[r,i,a,o]of[[.385,.68,62,-.3],[.615,.68,62,.3],[.36,.28,92,.55],[.64,.28,92,-.55]]){let s=n.u(r),c=n.v(i),l=Math.sin(o)*a,u=Math.cos(o)*a;e.strokeStyle=`rgba(0,255,190,1)`,e.lineWidth=6,Xj(e,s-l/2,c-u/2,s+l/2,c+u/2),t.strokeStyle=`rgb(210,210,210)`,t.lineWidth=11,Xj(t,s-l/2,c-u/2,s+l/2,c+u/2)}e.fillStyle=`rgb(255,255,0)`,e.fillRect(n.u(0),n.v(.645),n.u(.09)-n.u(0),12),e.fillRect(n.u(.91),n.v(.645),n.u(1)-n.u(.91),12),$j(e,t,n.u(.02),n.v(.74),n.u(.14),n.v(.68),n.u(.235),n.v(.8)),$j(e,t,n.u(.98),n.v(.74),n.u(.86),n.v(.68),n.u(.765),n.v(.8));for(let[r,i]of[[.19,.17],[.31,.33],[.69,.67],[.81,.83]])$j(e,t,n.u(r),n.v(.8),n.u((r+i)/2+(r<.5?.012:-.012)),n.v(.42),n.u(i),n.v(.09));$j(e,t,n.u(.36),n.v(.86),n.u(.42),n.v(.76),n.u(.47),n.v(.74)),$j(e,t,n.u(.64),n.v(.86),n.u(.58),n.v(.76),n.u(.53),n.v(.74));for(let e=0;e<16;e++){let r=e/16+.02;Zj(t,n.u(r),n.v(.42+e%3*.03),n.u(r+.03),n.v(.33),n.u(r+.015),n.v(.2),5,.75)}for(let e of[.2,.3,.7,.8])Zj(t,n.u(e),n.v(.78),n.u(e+(e<.5?.05:-.05)),n.v(.7),n.u(e+(e<.5?.09:-.09)),n.v(.56),6,.8)}function nM(e,t,n){let r=Yj(e,n);Qj(e,t,r.x,r.v(.84),r.x+r.w,r.v(.84)),Qj(e,t,r.u(.5),r.v(.84),r.u(.5),r.v(0)),eM(e,r.x,r.v(.075),r.w,r.v(0)-r.v(.075)),Qj(e,t,r.x,r.v(.075),r.x+r.w,r.v(.075));for(let n of[.47,.52,.57])$j(e,t,r.u(.28),r.v(n),r.u(.14),r.v(n+.012),r.u(.02),r.v(n-.008));Qj(e,t,r.u(.3),r.v(.84),r.u(.42),r.v(.6));for(let e=0;e<5;e++){let n=.4+e*.045;Zj(t,r.u(.08),r.v(n),r.u(.5),r.v(n+.05-e*.015),r.u(.92),r.v(n-.015),5,.95)}for(let e=0;e<3;e++)Zj(t,r.u(.2),r.v(.74-e*.05),r.u(.5),r.v(.7-e*.05),r.u(.8),r.v(.76-e*.05),4,.5)}function rM(e,t,n,r){let i=Yj(e,n),a=r?.75:.25;Qj(e,t,i.u(a),i.v(1),i.u(a),i.v(0)),Qj(e,t,i.u(r?.25:.75),i.v(.95),i.u(r?.25:.75),i.v(0));let o=i.u(a)-40,s=i.v(.82);t.strokeStyle=`rgb(205,205,205)`,t.lineWidth=4,t.strokeRect(o,s,80,92),t.fillStyle=`rgb(190,190,190)`,t.fillRect(o-3,s-3,86,22),e.strokeStyle=`rgba(0,0,255,0.7)`,e.lineWidth=2,e.strokeRect(o,s,80,92),e.strokeRect(o-3,s-3,86,22);let c=i.u(r?0:.5);e.strokeStyle=`rgba(0,0,255,0.65)`,e.lineWidth=2.5,e.beginPath(),e.ellipse(c+(r?i.w*.5:0),i.v(.46),i.w*.24,i.h*.1,0,0,Math.PI*2),e.stroke(),eM(e,i.x,i.v(.075),i.w,i.v(0)-i.v(.075)),Qj(e,t,i.x,i.v(.075),i.x+i.w,i.v(.075));for(let n of[.56,.6,.35,.31])$j(e,t,i.u(.34),i.v(n),i.u(.5),i.v(n+(n>.45?-.018:.018)),i.u(.66),i.v(n));$j(e,t,i.u(.02),i.v(.9),i.u(.14),i.v(.86),i.u(.3),i.v(.94));for(let e=0;e<6;e++){let n=.36+e*.045;Zj(t,i.u(.1),i.v(n),i.u(.5),i.v(n+.04-e*.012),i.u(.9),i.v(n-.02),5,.85)}for(let e=0;e<5;e++)Zj(t,i.u(.08+e*.2),i.v(.2),i.u(.14+e*.2),i.v(.14),i.u(.05+e*.2),i.v(.08),5,.65)}function iM(e,t){let n=Yj(e,Jj.hips);Qj(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86),3);for(let e=.04;e<1;e+=.125)t.fillStyle=`rgb(200,200,200)`,t.fillRect(n.u(e),n.v(1),10,n.v(.86)-n.v(1));for(let e=0;e<12;e++){let r=e/12+.03;Zj(t,n.u(r),n.v(.5),n.u(r+.02),n.v(.3),n.u(r-.01),n.v(.05),5,.6)}}function aM(e,t){let n=Yj(e,Jj.hood);eM(e,n.x,n.v(1),n.w,n.v(.8)-n.v(1)),Qj(e,t,n.x,n.v(.8),n.x+n.w,n.v(.8));for(let e=0;e<7;e++)Zj(t,n.u(.06+e*.13),n.v(.7),n.u(.1+e*.13),n.v(.4),n.u(.03+e*.13),n.v(.08),7,.8)}function oM(e){e.globalAlpha=.09,e.fillStyle=`#000`;for(let t=0;t<Uj;t+=10)e.fillRect(t,0,1.5,Uj),e.fillRect(0,t,Uj,1.5);e.globalAlpha=1}function sM(e){let t=document.createElement(`canvas`);t.width=t.height=Gj;let n=t.getContext(`2d`),r=n.createImageData(Gj,Gj),i=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};for(let e=0;e<Gj;e++)for(let t=0;t<Gj;t++){let n=.5+.5*Math.sin((t+e)/Kj*Math.PI*2),a=t%qj<2||e%qj<2,o=a?1:.28+n*.34+i(t,e)*.1,s=a?.78:.42+n*.2+i(e,t)*.14,c=(e*Gj+t)*4;r.data[c]=o*255,r.data[c+1]=s*255,r.data[c+2]=0,r.data[c+3]=255}n.putImageData(r,0,0);let a=new qt(t);return a.colorSpace=``,a.wrapS=a.wrapT=Lt,a.anisotropy=e,a}function cM(e=4){let t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=t.height=Uj,n.width=n.height=Uj;let r=t.getContext(`2d`),i=n.getContext(`2d`);r.fillStyle=`rgb(255,0,0)`,r.fillRect(0,0,Uj,Uj),i.fillStyle=`rgb(128,128,128)`,i.fillRect(0,0,Uj,Uj),oM(i),tM(r,i),nM(r,i,Jj.sleeveL),nM(r,i,Jj.sleeveR),rM(r,i,Jj.legL,!1),rM(r,i,Jj.legR,!0),iM(r,i),aM(r,i);let a=t=>{let n=new qt(t);return n.colorSpace=``,n.anisotropy=e,n.generateMipmaps=!0,n.minFilter=bt,n};return{mask:a(t),height:a(n),weave:sM(e)}}var lM={FIXED:0,JACKET:1,PANTS:2,GLOVES:3,HELMET:4,LENS:5,POLE:6},uM={NONE:0,HEAD:1,CHEST:2,LEAD_ARM:3,UPPER_ARM:4},dM={fabric:[.82,.02],shell:[.46,.04],plastic:[.38,.03],rubber:[.86,0],leather:[.6,.02],skin:[.56,0],metal:[.3,.8],lens:[.07,.78]},fM=new q,pM=new q,mM=new Kt,hM=new G,gM=class{constructor(){this.position=[],this.uv=[],this.color=[],this.pbr=[],this.slot=[],this.hide=[],this.skinIndex=[],this.skinWeight=[],this.index=[],this.fixedNormals=[],this.count=0,this.style={color:16777215,finish:dM.fabric,slot:lM.FIXED,hide:uM.NONE},this.skin=()=>[0,1],this.matrix=null}paint(e){return this.style={...this.style,...e},this}bind(e){return this.skin=typeof e==`number`?()=>[e,1]:e,this}transform(e){return this.matrix=e,this}vertex(e,t,n,r=.5,i=.5){fM.set(e,t,n),this.matrix&&fM.applyMatrix4(this.matrix),this.position.push(fM.x,fM.y,fM.z),this.uv.push(r,i),hM.set(this.style.slot===lM.FIXED?this.style.color:16777215),this.color.push(hM.r,hM.g,hM.b),this.pbr.push(this.style.finish[0],this.style.finish[1]),this.slot.push(this.style.slot),this.hide.push(this.style.hide);let a=this.skin(fM.x,fM.y,fM.z),o=a.length>2?a[2]:a[0],s=a.length>2?a[3]:0;return this.skinIndex.push(a[0],o,0,0),this.skinWeight.push(a[1],s,0,0),this.count++}quad(e,t,n,r){this.index.push(e,t,r,t,n,r)}tube(e,{seg:t=12,capStart:n=!1,capEnd:r=!1,uvRect:i=null}={}){let a=this.count,o=e.length;for(let n=0;n<o;n++){let r=e[n],a=n/(o-1);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2,o=Math.cos(n),s=Math.sin(n),c=r.bulge?1+r.bulge(n):1,l=o*r.rx*c,u=s*r.rz*c,d=e/t;this.vertex(r.c[0]+r.ax[0]*l+r.az[0]*u,r.c[1]+r.ax[1]*l+r.az[1]*u,r.c[2]+r.ax[2]*l+r.az[2]*u,i?i[0]+(i[2]-i[0])*d:d,i?i[1]+(i[3]-i[1])*a:a)}}for(let e=0;e<o-1;e++)for(let n=0;n<t;n++){let r=a+e*(t+1)+n;this.quad(r,r+1,r+t+2,r+t+1)}return n&&this.cap(e[0],a,t,!0,i),r&&this.cap(e[o-1],a+(o-1)*(t+1),t,!1,i),this}cap(e,t,n,r,i){let a=i?(i[0]+i[2])/2:.5,o=i?r?i[1]:i[3]:.5,s=this.vertex(e.c[0],e.c[1],e.c[2],a,o);for(let e=0;e<n;e++)r?this.index.push(s,t+e+1,t+e):this.index.push(s,t+e,t+e+1)}sweep(e,t,n,r){let i=Math.abs(t[1])>.9?[1,0,0]:[0,1,0],a=new q(...t).normalize(),o=new q(...i).cross(a).normalize(),s=new q().crossVectors(a,o).normalize(),c=n.map(([t,n,r,i=0,c=0])=>({c:[e[0]+a.x*t+o.x*i+s.x*c,e[1]+a.y*t+o.y*i+s.y*c,e[2]+a.z*t+o.z*i+s.z*c],ax:o.toArray(),az:s.toArray(),rx:n,rz:r}));return this.tube(c,r)}block(e,t,n,r,i,a,o=0,s=0,c=0){let l=new Pt(e,t,n);return(o||s||c)&&l.rotateX(o).rotateY(s).rotateZ(c),l.translate(r,i,a),this.addGeometry(l),l.dispose(),this}addGeometry(e){let t=e.attributes.position,n=e.attributes.uv,r=this.count;for(let e=0;e<t.count;e++)this.vertex(t.getX(e),t.getY(e),t.getZ(e),n?n.getX(e):.5,n?n.getY(e):.5);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(r+e.index.getX(t));else for(let e=0;e<t.count;e++)this.index.push(r+e);return this}part(e,t,n,r=!1,i=null){let a=this.count,o=r?-1:1,s=this.matrix?mM.getNormalMatrix(this.matrix):null;for(let n=0;n<e.length;n+=3){let r=this.vertex(o*e[n],e[n+1],e[n+2],i?i[0]:.5,i?i[1]:.5);pM.set(o*t[n],t[n+1],t[n+2]),s&&pM.applyMatrix3(s),pM.normalize(),this.fixedNormals.push(r,pM.x,pM.y,pM.z)}for(let e=0;e<n.length;e+=3)r?this.index.push(a+n[e],a+n[e+2],a+n[e+1]):this.index.push(a+n[e],a+n[e+1],a+n[e+2]);return this}toGeometry(){let e=new Ut;e.setAttribute(`position`,new Je(this.position,3)),e.setAttribute(`uv`,new Je(this.uv,2)),e.setAttribute(`color`,new Je(this.color,3)),e.setAttribute(`aPbr`,new Je(this.pbr,2)),e.setAttribute(`aSlot`,new Je(this.slot,1)),e.setAttribute(`aHide`,new Je(this.hide,1)),e.setAttribute(`skinIndex`,new gt(this.skinIndex,4)),e.setAttribute(`skinWeight`,new Je(this.skinWeight,4)),e.setIndex(this.index),e.computeVertexNormals(),_M(e);let t=e.attributes.normal,n=this.fixedNormals;for(let e=0;e<n.length;e+=4)t.setXYZ(n[e],n[e+1],n[e+2],n[e+3]);return e}};function _M(e){let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let n=0;n<t.count;n++){let i=`${Math.round(t.getX(n)*2e4)}:${Math.round(t.getY(n)*2e4)}:${Math.round(t.getZ(n)*2e4)}:${e.attributes.aSlot.getX(n)}`;r.has(i)||r.set(i,[]),r.get(i).push(n)}for(let e of r.values()){if(e.length!==2)continue;let[t,r]=e,i=n.getX(t)+n.getX(r),a=n.getY(t)+n.getY(r),o=n.getZ(t)+n.getZ(r),s=Math.hypot(i,a,o)||1;s<1.5||(n.setXYZ(t,i/s,a/s,o/s),n.setXYZ(r,i/s,a/s,o/s))}}var vM=.192,yM=.27,bM=.05,xM=.028,SM=.145,CM=.044,wM=.086,TM=.078,EM=1.6,DM=2.6,OM=.012,kM=e=>e<0?0:e>1?1:e;function AM({waist:e,tip:t,tail:n,tipAt:r,tailAt:i,bootAt:a,tailCut:o=0}){return s=>{let c=kM(s);if(c>=r){let e=(c-r)/(1-r);return Math.max(OM,t*(1-e**+DM)**.42)}if(c<=i){let e=(i-c)/i,t=Math.max(OM,n*o);return t+(n-t)*(1-e**+DM)**.42}return c>=a?e+(t-e)*((c-a)/(r-a))**+EM:e+(n-e)*((a-c)/(a-i))**+EM}}function jM({tipRise:e,tailRise:t,tipStart:n,tailStart:r,camber:i}){return a=>{let o=kM(a);return(o>n?((o-n)/(1-n))**2.2*e:0)+(o<r?((r-o)/r)**2.1*t:0)+Math.sin(o*Math.PI)*i}}var MM={allmountain:{tip:1.38,tail:1.22,tipAt:.85,tailAt:.12,bootAt:.44,tipRise:.09,tailRise:.04,tipStart:.74,tailStart:.16,camber:.007,tailCut:.2},carver:{tip:1.72,tail:1.5,tipAt:.88,tailAt:.08,bootAt:.44,tipRise:.06,tailRise:.018,tipStart:.82,tailStart:.09,camber:.011,tailCut:.55},racer:{tip:1.6,tail:1.38,tipAt:.9,tailAt:.05,bootAt:.43,tipRise:.055,tailRise:.012,tipStart:.85,tailStart:.06,camber:.013,tailCut:.82},freeride:{tip:1.2,tail:1.1,tipAt:.8,tailAt:.16,bootAt:.45,tipRise:.13,tailRise:.07,tipStart:.62,tailStart:.24,camber:.003,tailCut:.2},park:{tip:1.32,tail:1.3,tipAt:.84,tailAt:.16,bootAt:.48,tipRise:.095,tailRise:.088,tipStart:.74,tailStart:.26,camber:.005,tailCut:.2}},NM={freestyle:{nose:1.17,tail:1.17,noseAt:.87,tailAt:.13,rise:.062,tailRise:.062,camber:.004},allround:{nose:1.19,tail:1.15,noseAt:.88,tailAt:.12,rise:.07,tailRise:.05,camber:.006},carve:{nose:1.14,tail:1.11,noseAt:.9,tailAt:.09,rise:.052,tailRise:.03,camber:.009},powder:{nose:1.26,tail:1.06,noseAt:.84,tailAt:.09,rise:.11,tailRise:.028,camber:.002}};function PM(e,t,n){return{length:t,bootAt:n,halfWidth:AM(e),rise:jM(e),thickness:e=>.005+.015*Math.max(0,Math.sin(kM(e)*Math.PI))**.8}}function FM(e){let t=MM[e.id]??MM.allmountain,n=e.waistMm/2e3;return PM({...t,waist:n,tip:n*t.tip,tail:n*t.tail},e.lengthCm/100,t.bootAt)}function IM(e){let t=NM[e.id]??NM.allround,n=e.waistMm/2e3*1.04;return PM({waist:n,tip:n*t.nose,tail:n*t.tail,tipAt:t.noseAt,tailAt:t.tailAt,bootAt:.5,tipRise:t.rise,tailRise:t.tailRise,tipStart:t.noseAt-.03,tailStart:t.tailAt+.03,camber:t.camber,tailCut:.35},e.lengthCm/100,.5)}AM({waist:CM,tip:wM,tail:TM,tipAt:.84,tailAt:.14,bootAt:.44,tailCut:.23});var $={PELVIS:0,SPINE:1,CHEST:2,NECK:3,HEAD:4,UPPER_ARM_L:5,FOREARM_L:6,HAND_L:7,UPPER_ARM_R:8,FOREARM_R:9,HAND_R:10,THIGH_L:11,SHIN_L:12,FOOT_L:13,THIGH_R:14,SHIN_R:15,FOOT_R:16},LM=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15],RM=.295,zM=.265,BM=new q(.56,-.81,-.16).normalize(),VM=new q(.5,-.83,-.25).normalize(),HM=e=>new q(e*.205,1.495,.012),UM=e=>HM(e).add(new q(e*BM.x,BM.y,BM.z).multiplyScalar(RM)),WM=e=>UM(e).add(new q(e*VM.x,VM.y,VM.z).multiplyScalar(zM)),GM=(()=>{let e=Array(17);e[$.PELVIS]=new q(0,1.02,0),e[$.SPINE]=new q(0,1.145,.004),e[$.CHEST]=new q(0,1.31,.012),e[$.NECK]=new q(0,1.565,.012),e[$.HEAD]=new q(0,1.64,-.006);for(let[t,n]of[[-1,$.UPPER_ARM_L],[1,$.UPPER_ARM_R]])e[n]=HM(t),e[n+1]=UM(t),e[n+2]=WM(t);for(let[t,n]of[[-1,$.THIGH_L],[1,$.THIGH_R]])e[n]=new q(t*.098,.985,0),e[n+1]=new q(t*.102,.56,-.012),e[n+2]=new q(t*.104,SM,0);return e})(),KM={thigh:GM[$.THIGH_L].distanceTo(GM[$.SHIN_L]),shin:GM[$.SHIN_L].distanceTo(GM[$.FOOT_L]),upperArm:RM,forearm:zM};function qM(e){let t=GM.map((e,t)=>{let n=new Vt;return n.name=Object.keys($)[t],n});return t.forEach((n,r)=>{let i=LM[r];i<0?(n.position.copy(GM[r]),e.add(n)):(n.position.copy(GM[r]).sub(GM[i]),t[i].add(n))}),e.updateMatrixWorld(!0),{bones:t,skeleton:new ft(t),parent:LM}}var JM=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},YM=(e,t,n)=>n<=.001?[e,1]:n>=.999?[t,1]:[e,1-n,t,n];function XM(e,t){return t>1.545?YM($.CHEST,$.NECK,JM(1.56,1.61,t)):t>1.25?YM($.SPINE,$.CHEST,JM(1.25,1.37,t)):YM($.PELVIS,$.SPINE,JM(1.06,1.19,t))}function ZM(e,t){return t>1?YM($.PELVIS,$.SPINE,JM(1.09,1.2,t)):YM($.PELVIS,e<0?$.THIGH_L:$.THIGH_R,1-JM(.86,.99,t))}function QM(e){let t=e<0?$.THIGH_L:$.THIGH_R;return(e,n)=>n>.78?YM($.PELVIS,t,1-JM(.9,1.01,n)):n>.3?YM(t+1,t,JM(.5,.63,n)):YM(t+2,t+1,JM(.15,.26,n))}var $M=new q,eN=new q,tN=(e,t,n,r,i)=>(eN.subVectors(t,e),$M.set(n,r,i).sub(e),$M.dot(eN)/eN.lengthSq());function nN(e){let t=e<0?$.UPPER_ARM_L:$.UPPER_ARM_R,n=GM[t],r=GM[t+1],i=GM[t+2];return(e,a,o)=>{let s=tN(n,r,e,a,o);if(s<.55)return YM($.CHEST,t,JM(-.14,.22,s));let c=tN(r,i,e,a,o);return YM(t,t+1,JM(-.14,.14,c))}}var rN=[0,1,0],iN=[[.872,.202,.162,.2],[.895,.214,.174,.16],[.95,.214,.174,.08],[1.01,.208,.167],[1.07,.2,.158],[1.12,.195,.151],[1.17,.195,.149],[1.23,.199,.15],[1.29,.207,.154],[1.35,.217,.158],[1.41,.228,.158],[1.455,.234,.152],[1.495,.232,.142],[1.525,.212,.128],[1.55,.168,.112],[1.57,.104,.094]],aN=[[1.555,.11,.108,-.01],[1.573,.118,.11,-.014],[1.587,.12,.11,-.016],[1.593,.115,.106,-.016],[1.585,.109,.1,-.016],[1.558,.106,.099,-.014]],oN=[[-.075,.016,.02],[-.055,.044,.05],[-.025,.061,.067],[.015,.071,.077],[.06,.075,.079],[.11,.074,.077],[.17,.071,.073],[.22,.069,.071]],sN=[[0,.069,.071],[.03,.07,.07],[.07,.066,.066],[.12,.06,.06],[.17,.053,.054],[.215,.05,.05],[.235,.046,.047],[.265,.04,.042],[.272,.034,.036]],cN=[[.845,.118,.114],[.875,.152,.128],[.91,.162,.14],[.96,.16,.138],[1,.15,.126],[1.04,.136,.108]],lN=[[.94,.07,.074,.004],[.915,.094,.102,.007],[.88,.104,.117,.008],[.84,.106,.119,.009],[.76,.101,.113,.009],[.68,.095,.106,.008],[.62,.092,.102,.007],[.6,.092,.102,.007],[.585,.093,.102,.007],[.57,.093,.102,.007],[.55,.092,.1,.007],[.53,.09,.098,.006],[.51,.088,.096,.006],[.46,.087,.096,.005],[.4,.087,.096,.005],[.34,.089,.099,.004],[.29,.092,.104,.003],[.265,.094,.107,.003],[.24,.096,.11,.002],[.22,.098,.113,.002],[.2,.1,.116,.002],[.17,.102,.12,.002],[.155,.095,.112,.002]];function uN(e,t,n){let r=0;for(let[n,i,a]of t){let t=(e-n)/i;r+=a*Math.exp(-t*t)}if(r<.004)return;let i=n*1.9;return e=>r*(Math.sin(3*e+i)*.7+Math.sin(5*e-i*1.4)*.3)}var dN=[[.575,.075,.075],[.24,.06,.05],[.93,.05,.03]],fN=[[1.15,.07,.03]],pN=[[.2,.05,.05]],mN=[[.05,.05,.065],[.2,.035,.035]];function hN(e,t){return new q().subVectors(GM[t],GM[e]).normalize().toArray()}function gN(e,t,n){let r=t<0?$.UPPER_ARM_L:$.UPPER_ARM_R,i=t<0?Jj.sleeveL:Jj.sleeveR;e.bind(nN(t));let a=hN(r,r+1),o=hN(r+1,r+2),s=GM[r+1],c=GM[r],l=oN.length+sN.length,u=(e,t,n,r,i)=>{let a=new q(...t),o=new q(0,1,0).cross(a).normalize(),s=new q().crossVectors(a,o).normalize();return n.map(([t,n,c],u)=>({bulge:uN(t,i,r+u),c:[e.x+a.x*t,e.y+a.y*t,e.z+a.z*t],ax:o.toArray(),az:s.toArray(),rx:n,rz:c,v:(r+u)/(l-1)}))},d=i[3]+(i[1]-i[3])*(oN.length/l),f=e.style.hide;e.paint({hide:uM.UPPER_ARM}),e.tube([...u(c,a,oN,0,pN),...u(s,o,sN.slice(0,2),oN.length,mN)],{seg:n,capStart:!0,uvRect:[i[0],i[3],i[2],d]}),e.paint({hide:f}),e.tube(u(s,o,sN,oN.length,mN),{seg:n,capStart:!0,capEnd:!0,uvRect:[i[0],d,i[2],i[1]]})}function _N(e,t){let n=t.torso;e.paint({slot:lM.JACKET,finish:dM.shell,hide:uM.CHEST}).bind((e,t)=>XM(e,t));let r=iN.map(([e,t,n,r=0],i)=>{let a=Math.hypot(r,1);return{c:[0,e,.004],ax:[0,-r/a,1/a],az:[1,0,0],rx:n,rz:t,bulge:uN(e,fN,i)}});e.tube(r,{seg:n,capStart:!0,uvRect:Jj.torso}),e.paint({hide:uM.HEAD}),e.sweep([0,0,.012],rN,aN,{seg:Math.max(10,n-8),capEnd:!0,uvRect:[.52,.76,.98,.8]});let i=[],a=t.low?5:9;for(let e=0;e<=a;e++){let t=-1.15+e/a*2.3,n=.055*Math.cos(t*.68)**.6+.012;i.push({c:[Math.sin(t)*.118,1.565+Math.cos(t)*.012,.012+Math.cos(t)*.105],ax:[Math.cos(t),0,-Math.sin(t)],az:[0,1,0],rx:n*.9,rz:n})}e.tube(i,{seg:t.low?6:10,capStart:!0,capEnd:!0,uvRect:Jj.hood}),e.paint({hide:uM.LEAD_ARM}),gN(e,-1,t.limb),e.paint({hide:uM.NONE}),gN(e,1,t.limb)}function vN(e,t){e.paint({slot:lM.PANTS,finish:dM.fabric,hide:uM.NONE}).bind((e,t)=>ZM(e,t)),e.sweep([0,0,.002],rN,cN,{seg:t.torso,capStart:!0,capEnd:!0,uvRect:Jj.hips});for(let n of[-1,1]){let r=GM[n<0?$.THIGH_L:$.THIGH_R],i=GM[n<0?$.FOOT_L:$.FOOT_R],a=r.y-i.y,o=lN.map(([e,t,o,s],c)=>{let l=(r.y-e)/a;return{bulge:uN(e,dN,c+(n>0?5:0)),c:[r.x+(i.x-r.x)*l+n*s,e,r.z+(i.z-r.z)*l+(e<.3?.012:0)],ax:[0,0,1],az:[-1,0,0],rx:o,rz:t}});e.bind(QM(n));let s=n<0?Jj.legL:Jj.legR;e.tube(o,{seg:t.limb,capStart:!0,uvRect:[s[0],s[3],s[2],s[1]]})}}var yN=1.22,bN=.075,xN=e=>new K().makeTranslation(e.x,e.y,e.z),SN=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},CN=new Map;function wN(e){if(!CN.has(e)){let t=e<0?$.HAND_L:$.HAND_R,n=new q().subVectors(GM[t-1],GM[t]).normalize(),r=new q(e*.2,.47,-.86);r.addScaledVector(n,-r.dot(n)).normalize();let i=new q().crossVectors(r,n);CN.set(e,new W().setFromRotationMatrix(new K().makeBasis(i,r,n)))}return CN.get(e)}function TN(e,t,n=new q){return new K().compose(GM[e],wN(t),new q(1,1,1)).multiply(xN(n))}var EN=null;function DN(e){EN=e}var ON={helmet:{slot:lM.HELMET,finish:dM.plastic},trim:{slot:lM.FIXED,color:1514016,finish:dM.rubber},vent:{slot:lM.FIXED,color:921620,finish:dM.rubber},frame:{slot:lM.FIXED,color:1316637,finish:dM.rubber},lens:{slot:lM.LENS,finish:dM.lens},strap:{slot:lM.FIXED,color:1777447,finish:dM.fabric},glove:{slot:lM.GLOVES,finish:dM.leather},palm:{slot:lM.FIXED,color:7231046,finish:dM.leather},grip:{slot:lM.FIXED,color:1382172,finish:dM.rubber},pad:{slot:lM.FIXED,color:2106154,finish:dM.rubber},sole:{slot:lM.FIXED,color:1777188,finish:dM.rubber},shell:{slot:lM.FIXED,color:2764600,finish:dM.plastic},cuff:{slot:lM.FIXED,color:3422789,finish:dM.plastic},metal:{slot:lM.FIXED,color:13225686,finish:dM.metal},accent:{slot:lM.FIXED,color:14231086,finish:dM.plastic},skin:{slot:lM.FIXED,color:13208937,finish:dM.skin},lips:{slot:lM.FIXED,color:11102808,finish:dM.skin},buff:{slot:lM.FIXED,color:2369584,finish:dM.fabric},sleeve:{slot:lM.JACKET,finish:dM.shell,uv:[.8125,.1]}};function kN(e,t){return EN?EN[e.low?`low`:`high`][t]:null}function AN(e,t,n){for(let r of t){let{uv:t=null,...i}=ON[r.look];e.paint({color:16777215,...i}),e.part(r.position,r.normal,r.index,n,t)}}function jN(e,t){let n=t.low?10:18;e.paint({slot:lM.FIXED,color:2106412,finish:dM.fabric}),e.sweep([0,0,-.012],[0,1,0],[[-.075,.066,.07],[-.03,.074,.08],[0,.08,.09,0,.004],[.03,.082,.094,0,.008],[.055,.08,.094,0,.008],[.075,.07,.085]],{seg:n,capEnd:!0}),e.paint({color:14463892,finish:dM.leather}),e.sweep([0,.052,-.058],[0,1,0],[[0,.03,.034],[.016,.022,.03],[.03,.012,.016]],{seg:8,capEnd:!0})}function MN(e,t){let n=t.low?14:28,r=t.low?8:16;e.paint({slot:lM.HELMET,finish:dM.plastic});let i=new at(.128,n,r,0,Math.PI*2,0,Math.PI*.6);i.scale(.98,1,1.14),i.rotateX(-.12),i.translate(0,.082,.006),e.addGeometry(i),i.dispose(),e.paint({slot:lM.FIXED,color:1514016,finish:dM.rubber});let a=new _t(.121,.007,5,n);a.rotateX(Math.PI/2-.12),a.scale(.98,1,1.14),a.translate(0,.043,.012),e.addGeometry(a),a.dispose();for(let n of[-1,1]){let r=new at(.052,t.low?6:10,t.low?5:8);r.scale(.38,1.1,.92),r.translate(n*.116,.01,.016),e.addGeometry(r),r.dispose()}if(!t.low){e.paint({color:921620,finish:dM.rubber});for(let t of[-1,0,1])for(let n of[0,1]){let r=.03+n*.066;e.block(.014,.008,.044,t*(.05-n*.008),.205-n*.012-Math.abs(t)*.012,r-.035,.18+n*.26,0,-t*.34)}}}function NN(e,t){let n=t.low?10:20,r=[0,.05,-.116];e.paint({slot:lM.FIXED,color:1316637,finish:dM.rubber});let i=new _t(.131,.019,4,t.low?10:20,Math.PI);i.rotateX(Math.PI/2-.05),i.scale(.98,.46,1.16),i.translate(0,.06,.012),e.addGeometry(i),i.dispose();let a=new at(.128,n,8,Math.PI*1.17,Math.PI*.66,Math.PI*.33,Math.PI*.32);a.scale(1.02,1,1.14),a.translate(0,.052,.012),e.addGeometry(a),a.dispose(),e.paint({slot:lM.LENS,finish:dM.lens});let o=new at(.131,n,8,Math.PI*1.2,Math.PI*.6,Math.PI*.36,Math.PI*.26);o.scale(1.02,1,1.14),o.translate(r[0],.052,.012),e.addGeometry(o),o.dispose()}function PN(e,t){e.paint({hide:uM.HEAD}).bind($.HEAD).transform(xN(GM[$.HEAD]));let n=kN(t,`head`);n?AN(e,n,!1):(jN(e,t),MN(e,t),NN(e,t)),e.transform(null).paint({hide:uM.NONE})}function FN(e,t,n,r){let i=t<0?$.HAND_L:$.HAND_R,a=n.low?6:12,o=new q(0,0,1).applyQuaternion(wN(t)),s=GM[i];e.bind((e,t,n)=>{let r=SN(.006,.07,(e-s.x)*o.x+(t-s.y)*o.y+(n-s.z)*o.z);return r<=.001?[i,1]:r>=.999?[i-1,1]:[i,1-r,i-1,r]}).transform(TN(i,t)),e.paint({slot:lM.GLOVES,finish:dM.leather,hide:r?uM.LEAD_ARM:uM.NONE});let c=kN(n,`glove`);if(c){AN(e,c,t<0),e.transform(null).paint({hide:uM.NONE});return}e.sweep([0,0,.09],[0,0,-1],[[0,.06,.062],[.03,.058,.06],[.06,.05,.053],[.09,.043,.047]],{seg:a,capStart:!0}),e.paint({slot:lM.FIXED,color:1382172,finish:dM.rubber}),e.sweep([0,0,.018],[0,0,-1],[[0,.046,.05],[.016,.045,.049]],{seg:a}),e.paint({slot:lM.GLOVES,finish:dM.leather}),e.sweep([0,0,.004],[0,0,-1],[[0,.04,.044],[.035,.042,.05,t*.006],[.07,.042,.053,t*.012],[.1,.036,.052,t*.016],[.122,.024,.044,t*.016]],{seg:a,capEnd:!0});let l=n.low?2:4,u=.092/l;for(let r=0;r<l;r++){let i=.034-u*(r+.5)*(n.low?1:.98)-(n.low?0:.01),a=[],o=n.low?4:7;for(let e=0;e<=o;e++){let n=-.35*Math.PI+e/o*Math.PI*1.3;a.push(new q(t*Math.cos(n)*.04,i,-.075+Math.sin(n)*-.042))}let s=new Rt(a),c=new $e(s,n.low?5:10,n.low?.024:.0135,n.low?4:6,!1);e.addGeometry(c),c.dispose()}let d=new Rt([new q(-t*.036,.028,-.03),new q(-t*.052,.038,-.07),new q(-t*.03,.04,-.112),new q(t*.012,.03,-.12)]),f=new $e(d,n.low?4:8,.0155,n.low?4:6,!1);e.addGeometry(f),f.dispose(),n.low||(e.paint({slot:lM.FIXED,color:2106154,finish:dM.rubber}),e.block(.016,.076,.03,t*.05,-.006,-.1,0,t*.5),e.block(.014,.05,.05,t*.05,0,-.03)),e.transform(null).paint({hide:uM.NONE})}function IN(e,t,n){FN(e,-1,t,n),FN(e,1,t,!1)}function LN(e){let t=e<0?$.FOOT_L:$.FOOT_R;return{bone:t,matrix:xN(GM[t])}}function RN(e,t,n){let r=t.map(([e,t,n,r])=>({c:[0,t,e],ax:[0,1,0],az:[1,0,0],rx:r,rz:n}));e.tube(r,{seg:n,capStart:!0,capEnd:!0})}function zN(e,t,n){let{bone:r,matrix:i}=LN(t),a=n.low?8:14,o=-SM;e.bind(r).transform(i);let s=kN(n,`boot`);if(s)AN(e,s,t<0),e.transform(null);else if(e.paint({slot:lM.FIXED,color:1777188,finish:dM.rubber}),e.block(.104,.024,.318,0,o+.012,-.015),e.block(.094,.015,.05,0,o+.008,-.178),e.block(.094,.015,.05,0,o+.008,.142),e.paint({color:2764600,finish:dM.plastic}),RN(e,[[.145,o+.05,.03,.028],[.12,o+.062,.05,.05],[.07,o+.078,.058,.064],[0,o+.085,.06,.07],[-.055,o+.07,.058,.056],[-.11,o+.055,.056,.044],[-.16,o+.048,.048,.034],[-.186,o+.044,.024,.02]],a),e.paint({color:3422789,finish:dM.plastic}),e.sweep([0,o+.1,.018],new q(0,1,-.19).normalize().toArray(),[[0,.061,.078],[.07,.062,.076],[.14,.06,.07],[.195,.062,.073],[.2,.05,.06]],{seg:a,capEnd:!0}),n.low)e.transform(null);else{for(let[n,r,i]of[[.078,-.078,.07],[.098,-.02,.074],[.16,-.043,.09],[.222,-.058,.09]])e.paint({color:13225686,finish:dM.metal}),e.block(i,.012,.018,t*.016,o+n,r-.038,.26,t*.1,0),e.paint({color:14231086,finish:dM.plastic}),e.block(.018,.014,.034,t*(i/2+.012),o+n,r-.035,.2);e.paint({color:1316379,finish:dM.rubber}),e.sweep([0,o+.285,.002],[0,1,0],[[0,.066,.078],[.03,.065,.077]],{seg:a}),e.transform(null)}}function BN(e,t,n){let{bone:r,matrix:i}=LN(t),a=n.low?8:14,o=-SM;if(e.bind(r).transform(i),e.paint({slot:lM.FIXED,color:1513758,finish:dM.rubber}),e.block(.112,.03,.31,0,o+.015,-.02),e.paint({color:3817289,finish:dM.fabric}),RN(e,[[.135,o+.062,.03,.03],[.11,o+.074,.056,.058],[.05,o+.092,.062,.074],[-.01,o+.094,.06,.07],[-.08,o+.072,.058,.05],[-.14,o+.06,.056,.04],[-.18,o+.056,.04,.03]],a),e.paint({color:4936029,finish:dM.fabric}),e.sweep([0,o+.1,.016],new q(0,1,-.1).normalize().toArray(),[[0,.06,.076],[.08,.06,.072],[.17,.06,.07],[.205,.064,.074],[.215,.05,.06]],{seg:a,capEnd:!0}),!n.low){e.paint({color:15264494,finish:dM.fabric});for(let t=0;t<5;t++)e.block(.076,.006,.01,0,o+.12+t*.03,-.052-t*.004,.1)}e.transform(null)}function VN(e,t,n){let r=n?BN:zN;r(e,-1,t),r(e,1,t)}function HN(e,t){let n=t.low?4:8;for(let r of[-1,1]){let i=r<0?$.HAND_L:$.HAND_R;e.bind(i).transform(TN(i,r,new q(0,0,-.075))),e.paint({slot:lM.FIXED,color:1843239,finish:dM.rubber}),e.sweep([0,.07,0],[0,-1,0],[[0,.028,.028],[.018,.024,.024],[.13,.019,.019],[.17,.023,.023],[.18,.012,.012]],{seg:n,capStart:!0}),e.paint({slot:lM.POLE,finish:[.28,.5]}),e.sweep([0,-.1,0],[0,-1,0],[[0,.0098,.0098],[yN*.36,.0088,.0088]],{seg:n}),e.paint({slot:lM.FIXED,color:2106412,finish:[.3,.55]}),e.sweep([0,-.1-yN*.36,0],[0,-1,0],[[0,.0088,.0088],[yN*.64-.1,.0052,.0052]],{seg:n});let a=-1.13;e.paint({color:1184792,finish:dM.rubber}),e.sweep([0,a,0],[0,1,0],[[-.002,.008,.008],[.004,.046,.046],[.012,.042,.042],[.02,.009,.009]],{seg:t.low?6:12,capStart:!0,capEnd:!0}),e.paint({color:12568013,finish:dM.metal}),e.sweep([0,a,0],[0,-1,0],[[0,.0048,.0048],[.09,8e-4,8e-4]],{seg:4,capEnd:!0}),e.transform(null)}}var UN=yN,WN=7,GN=.3,KN=new G(.035,.04,.05),qN=9,JN=.0016,YN=.62,XN={uFillGround:{value:new G(.68,.78,.94)},uFillSky:{value:new G(.5,.62,.86)},uFillRim:{value:new G(.86,.92,1)},uFillAmount:{value:.3},uFrost:{value:0}},ZN=`
uniform vec3 uFillGround;
uniform vec3 uFillSky;
uniform vec3 uFillRim;
uniform float uFillAmount;
uniform float uFrost;
`,QN=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 viewDir = normalize(vViewPosition);
  float upness = dot(normal, worldUp);
  float facing = max(0.0, dot(normal, viewDir));
  vec3 hemi = mix(uFillGround, uFillSky, upness * 0.5 + 0.5);
  reflectedLight.indirectDiffuse += hemi * uFillAmount * 1.9 * diffuseColor.rgb;
  reflectedLight.indirectSpecular += uFillRim * uFillAmount * pow(1.0 - facing, 3.2) * (0.16 + 0.5 * diffuseColor.rgb);
}
`,$N=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  float frost = smoothstep(0.35, 0.9, dot(normal, worldUp)) * uFrost;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uFillRim * 0.85, clamp(frost, 0.0, 0.3));
}
`;function eP(e){for(let t of Object.keys(XN))e.uniforms[t]=XN[t]}function tP(e){let t=Array.from({length:WN},()=>new G(1,1,1)),n=new nt(0,0,0,0),r=new kt({map:e.mask,bumpMap:e.height,bumpScale:1.6,vertexColors:!0,roughness:1,metalness:1});return r.onBeforeCompile=r=>{eP(r),r.uniforms.uPalette={value:t},r.uniforms.uHidden={value:n},r.uniforms.uWeave={value:e.weave},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 aPbr;
        attribute float aSlot;
        attribute float aHide;
        uniform vec4 uHidden;
        varying vec2 vRiderPbr;
        varying float vRiderSlot;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vRiderPbr = aPbr;
        vRiderSlot = aSlot;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        if ((aHide > 0.5 && aHide < 1.5 && uHidden.x > 0.5) || (aHide > 1.5 && aHide < 2.5 && uHidden.y > 0.5)
          || (aHide > 2.5 && aHide < 3.5 && uHidden.z > 0.5) || (aHide > 3.5 && uHidden.w > 0.5)) {
          gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
        }`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
        ${ZN}
        uniform vec3 uPalette[${WN}];
        uniform sampler2D uWeave;
        varying vec2 vRiderPbr;
        varying float vRiderSlot;`).replace(`#include <map_fragment>`,`
        int riderSlot = int(vRiderSlot + 0.5);
        if (riderSlot == 1 || riderSlot == 2) {
          vec3 mask = texture2D(map, vMapUv).rgb;
          vec3 cloth = uPalette[riderSlot];
          vec3 trimColor = mix(vec3(${KN.r}, ${KN.g}, ${KN.b}), cloth, ${GN.toFixed(2)});
          diffuseColor.rgb = mix(cloth, trimColor, mask.g) * (1.0 - 0.58 * mask.b * (1.0 - mask.g));
          #ifndef RIDER_LOW
          // Valleys of the painted folds stay darker, and each thread catches a little light of its own.
          float foldHeight = texture2D(bumpMap, vBumpMapUv).r;
          diffuseColor.rgb *= 1.0 + (foldHeight - 0.5) * ${YN.toFixed(2)};
          diffuseColor.rgb *= 0.86 + 0.3 * texture2D(uWeave, vMapUv * ${qN.toFixed(1)}).g;
          #endif
        } else if (riderSlot > 0) {
          diffuseColor.rgb = uPalette[riderSlot];
        }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vRiderPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vRiderPbr.y;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        #ifndef RIDER_LOW
        if (riderSlot == 1 || riderSlot == 2) {
          float thread = texture2D(uWeave, vMapUv * ${qN.toFixed(1)}).r;
          normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(thread), dFdy(thread)) * ${JN}, faceDirection);
        }
        #endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${QN}`).replace(`#include <dithering_fragment>`,`${$N}
        #include <dithering_fragment>
        gl_FragColor.a = 0.0;`)},r.customProgramCacheKey=()=>`rider_body_v2`,{mat:r,palette:t,hidden:n,setLow:t=>{let n=t?null:e.height;r.bumpMap!==n&&(r.bumpMap=n,r.defines=r.defines||{},t?r.defines.RIDER_LOW=1:delete r.defines.RIDER_LOW,r.needsUpdate=!0)}}}function nP(e){let t={uFlex:{value:0},uChatter:{value:0},uBend:{value:0},uSink:{value:0},uRoll:{value:0},uFlow:{value:0},uSnowLit:{value:new G(1,1.04,1.12)},uSnowShade:{value:new G(.32,.45,.68)}},n=new kt({map:e,vertexColors:!0,roughness:1,metalness:1});return n.transparent=!0,n.blending=5,n.blendEquation=100,n.blendSrc=204,n.blendDst=205,n.blendEquationAlpha=100,n.blendSrcAlpha=200,n.blendDstAlpha=205,n.onBeforeCompile=e=>{eP(e),Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec3 aDeck; // top surface share, roughness, metalness
        uniform float uFlex;
        uniform float uBend;
        uniform float uChatter;
        varying vec3 vDeck;
        varying vec2 vDeckUv;
        float deckLift(float t) {
          float nose = max(0.0, (t - 0.56) / 0.44);
          float heel = max(0.0, (0.24 - t) / 0.24);
          return nose * nose * (uFlex + uChatter) + heel * heel * uBend;
        }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vDeck = aDeck;
        vDeckUv = uv;
        transformed.y += deckLift(uv.y);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        ${ZN}
        uniform float uSink;
        uniform float uRoll;
        uniform float uFlow;
        uniform vec3 uSnowLit;
        uniform vec3 uSnowShade;
        varying vec3 vDeck;
        varying vec2 vDeckUv;
        float deckNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 s = f * f * (3.0 - 2.0 * f);
          vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)),
            dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + vec2(1, 1), vec2(127.1, 311.7)))) * 43758.5453);
          return mix(mix(h.x, h.y, s.x), mix(h.z, h.w, s.x), s.y);
        }`).replace(`#include <map_fragment>`,`
        #ifdef USE_MAP
        if (vDeck.x > 0.5) diffuseColor.rgb = texture2D(map, vMapUv).rgb;
        #endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vDeck.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vDeck.z;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${QN}`).replace(`#include <dithering_fragment>`,`${$N}
        float deckAlpha = 1.0;
        if (uSink > 0.02) {
          float across = vDeckUv.x * 2.0 - 1.0;
          vec2 p = vec2(across * 0.6, vDeckUv.y * 9.0 + uFlow * 0.8);
          float wobble = (deckNoise(p * 2.2) - 0.5) * 0.09 + (deckNoise(p * 6.5) - 0.5) * 0.03;
          float snowLine = mix(0.28, 0.8, clamp(uSink, 0.0, 1.0)) + across * across * 0.08 + clamp(across * uRoll * 0.15, -0.09, 0.14) + wobble;
          float depth = snowLine - vDeckUv.y;
          float soft = mix(0.16, 0.26, uSink);
          float weight = smoothstep(0.0, 0.35, uSink);
          deckAlpha = mix(1.0, 1.0 - smoothstep(0.0, soft, depth), weight);
          if (deckAlpha < 0.012) discard;
          float veil = smoothstep(-0.03, soft * 0.7, depth) * 0.6 * weight;
          vec3 snow = mix(uSnowShade, uSnowLit, 0.45 + 0.45 * deckNoise(p * 3.0));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, snow, veil);
        }
        #include <dithering_fragment>
        gl_FragColor.a = deckAlpha;`)},n.customProgramCacheKey=()=>`rider_deck_v1`,{mat:n,uniforms:t}}var rP={high:{torso:30,limb:16,low:!1},low:{torso:14,limb:8,low:!0}};function iP(e,t){let n=new gM;return vN(n,t),_N(n,t),PN(n,t),IN(n,t,e),VN(n,t,e),e||HN(n,t),n.toGeometry()}function aP(e){let t=qM(e);t.bones[$.HAND_L].userData.gloveTurn=wN(-1),t.bones[$.HAND_R].userData.gloveTurn=wN(1);let{mat:n,palette:r,hidden:i,setLow:a}=tP(cM()),o=new Map,s=(e,t)=>{let n=`${e?`board`:`ski`}:${t}`;return o.has(n)||o.set(n,iP(e,rP[t])),o.get(n)},c=new Ze(s(!1,`high`),n);return c.name=`rider_body`,c.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0,e.add(c),c.bind(t.skeleton),{mesh:c,rig:t,palette:r,hidden:i,use:(e,t)=>{let n=s(e,t);c.geometry!==n&&(c.geometry=n)},setLow:a}}var oP=[160,1024],sP=[256,1024];function cP(e,t,n,r,i){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,i),a.addColorStop(.11,r),a.addColorStop(.9,r),a.addColorStop(1,i),e.fillStyle=a,e.fillRect(0,0,t,n)}function lP(e,t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.moveTo(0,n+r);for(let a=0;a<=7;a++){let o=a/7*t,s=(Math.sin(i+a*2.4)*.5+.5)*r;e.lineTo(o,n-s+(a%2?r*.4:0))}e.lineTo(t,n+r*2.4),e.lineTo(0,n+r*2.4),e.fill()}var uP={mountains(e,t,n,r){e.globalAlpha=.9,lP(e,t,n*.3,44,1.2,r.accent),e.globalAlpha=.55,lP(e,t,n*.36,34,3.1,`#ffffff`),e.globalAlpha=1,lP(e,t,n*.74,30,2.2,r.accent),e.fillStyle=r.base,e.fillRect(0,n*.8,t,7)},chevrons(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=11;for(let r=0;r<7;r++){let i=n*.1+r*34;e.beginPath(),e.moveTo(0,i+30),e.lineTo(t/2,i),e.lineTo(t,i+30),e.stroke()}e.fillStyle=r.accent,e.fillRect(t*.46,n*.42,t*.08,n*.46)},race(e,t,n,r){e.fillStyle=r.accent,e.fillRect(t*.14,0,t*.1,n),e.fillRect(t*.76,0,t*.1,n),e.fillRect(0,n*.84,t,26),e.fillRect(0,n*.12,t,16),e.fillStyle=r.text,e.font=`bold 54px system-ui, sans-serif`,e.textAlign=`center`,e.fillText(`GS`,t/2,n*.84-16)},contours(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=3;for(let r=0;r<14;r++){let i=18+r*18;e.globalAlpha=.9-r*.045,e.beginPath(),e.ellipse(t*.55,n*.72,i*.62,i*1.5,.25,0,Math.PI*2),e.stroke()}e.globalAlpha=1,e.fillStyle=r.accent,e.beginPath(),e.moveTo(t/2,n*.04),e.lineTo(t*.86,n*.13),e.lineTo(t*.14,n*.13),e.fill()},blocks(e,t,n,r){let i=[r.accent,`#ffffff`,r.accent];for(let r=0;r<12;r++){e.fillStyle=i[r%3],e.globalAlpha=r%3==1?.75:1;let a=r*n/12;e.beginPath(),e.moveTo(r%2?0:t,a),e.lineTo(r%2?t*.74:t*.26,a+26),e.lineTo(r%2?0:t,a+58),e.fill()}e.globalAlpha=1},rosettes(e,t,n,r){e.fillStyle=r.accent;for(let i=0;i<46;i++){let a=i*47.3%1*t+i%2*8,o=i*.0217%1*n;e.beginPath(),e.ellipse(a,o,13,18,i,0,Math.PI*1.6),e.lineWidth=7,e.strokeStyle=r.accent,e.stroke()}},sun(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=7;let i=n*.62;for(let n of[34,62,92])e.beginPath(),e.arc(t/2,i,n,0,Math.PI*2),e.stroke();for(let n=0;n<24;n++){let r=n/24*Math.PI*2;e.beginPath(),e.moveTo(t/2+Math.cos(r)*98,i+Math.sin(r)*98),e.lineTo(t/2+Math.cos(r)*150,i+Math.sin(r)*150),e.stroke()}},slash(e,t,n,r){e.fillStyle=r.accent;for(let r=0;r<5;r++)e.beginPath(),e.moveTo(0,n*.5+r*44),e.lineTo(t,n*.3+r*44),e.lineTo(t,n*.3+r*44+16+r*3),e.lineTo(0,n*.5+r*44+16+r*3),e.fill()},wave(e,t,n,r){e.strokeStyle=r.accent;for(let r=0;r<6;r++){e.lineWidth=10-r,e.beginPath();for(let i=0;i<=n;i+=16){let n=t/2+Math.sin(i*.012+r*.5)*(40+r*14);i===0?e.moveTo(n,i):e.lineTo(n,i)}e.stroke()}}},dP={allmountain:`mountains`,carver:`chevrons`,racer:`race`,freeride:`contours`,park:`blocks`,freestyle:`rosettes`,allround:`sun`,carve:`slash`,powder:`wave`};function fP(e,t,n,r){e.save(),e.translate(t*.5,n*.4),e.rotate(-Math.PI/2),e.fillStyle=r.art.text,e.textAlign=`center`,e.textBaseline=`middle`;let i=Math.round(t*.3),a=r.name.toUpperCase();do e.font=`800 ${i}px system-ui, -apple-system, sans-serif`,i-=2;while(e.measureText(a).width>n*.36&&i>12);e.shadowColor=`rgba(0,0,0,0.45)`,e.shadowBlur=5,e.fillText(a,0,0),e.restore()}var pP=new Map;function mP(e,t){if(pP.has(e.id))return pP.get(e.id);let[n,r]=t?sP:oP,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);cP(a,n,r,e.art.base,e.art.accent),(uP[dP[e.id]]??uP.mountains)(a,n,r,e.art),fP(a,n,r,e);let o=new qt(i);return o.colorSpace=Ke,o.anisotropy=8,pP.set(e.id,o),o}var hP=[-.985,-.88,-.6,-.22,.22,.6,.88,.985],gP=[.56,.84,.97,1,1,.97,.84,.56],_P=.0022,vP=[.26,.82],yP=[.42,.05],bP=[.3,.05],xP=[.4,.05],SP=[.3,.75],CP={plate:[3159357,xP],body:[2303790,xP],cap:[3817289,xP],accent:[14231086,xP],steel:[13028564,SP],arm:[11449532,SP],pad:[1316379,[.8,0]]},wP=.048,TP=.04,EP=[-.006,.02],DP=null;function OP(e){DP=e}var kP={left:-Math.PI/2+.26,right:-Math.PI/2-.1},AP=class{constructor(){this.pos=[],this.uv=[],this.color=[],this.deck=[],this.index=[],this.count=0,this.fixedNormals=[]}point(e,t,n,r,i,a,o,s){this.pos.push(e,t,n),this.uv.push(r,i);let c=jP.set(a);return this.color.push(c.r,c.g,c.b),this.deck.push(o,s[0],s[1]),this.count++}strip(e,t,n,r,i){let a=this.count,o=0;e.forEach((e,a)=>{let s=t(e,a);o=s.length;for(let[t,a,o]of s)this.point(t,a,e.z,o,e.t,n,r,i)});for(let t=0;t+1<e.length;t++)for(let e=0;e+1<o;e++){let n=a+t*o+e;this.index.push(n,n+1,n+o,n+1,n+o+1,n+o)}}geometry(e,t,n,r,i){t&&e.applyMatrix4(t);let a=e.attributes.position,o=this.count;for(let e=0;e<a.count;e++)this.point(a.getX(e),a.getY(e),a.getZ(e),.5,i,n,0,r);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(o+e.index.getX(t));else for(let e=0;e<a.count;e++)this.index.push(o+e);e.dispose()}part(e,t,n,r){let[i,a]=CP[e.look]??CP.body,o=this.count,s=e.position;for(let o=0;o<s.length;o+=3){let c=s[o];e.brake&&Math.abs(c)>TP&&(c+=Math.sign(c)*r),this.point(c,s[o+1]+t,s[o+2],.5,n,i,0,a)}for(let t of e.index)this.index.push(o+t);this.fixedNormals.push([o,e.normal])}box(e,t,n,r,i,a,o,s,c,l=0,u=0){let d=new Pt(e,t,n);l&&d.rotateX(l),u&&d.rotateY(u),d.translate(r,i,a),this.geometry(d,null,o,s,c)}build(){let e=new Ut;e.setAttribute(`position`,new Je(this.pos,3)),e.setAttribute(`uv`,new Je(this.uv,2)),e.setAttribute(`color`,new Je(this.color,3)),e.setAttribute(`aDeck`,new Je(this.deck,3)),e.setIndex(this.index),e.computeVertexNormals();let t=e.attributes.normal.array;for(let[e,n]of this.fixedNormals)t.set(n,e*3);return e}},jP=new G;function MP(e,t){let n=[];for(let r=0;r<=t;r++){let i=r/t,a=.5-.5*Math.cos(i*Math.PI),o=i*.45+a*.55;n.push({t:o,z:(e.bootAt-o)*e.length,hw:e.halfWidth(o),y:e.rise(o),th:e.thickness(o)})}return n}function NP(e,t,n,r){let i=MP(t,n);e.strip(i,e=>hP.map((t,n)=>[t*e.hw,e.y+e.th*gP[n],(t+1)/2]),16777215,1,[.34,.08]),e.strip(i,e=>[[-e.hw,e.y+_P,0],[-e.hw*.985,e.y+e.th*.56,0]],r,0,yP),e.strip(i,e=>[[e.hw*.985,e.y+e.th*.56,1],[e.hw,e.y+_P,1]],r,0,yP),e.strip(i,e=>[[-e.hw,e.y,0],[-e.hw,e.y+_P,0]],13028564,0,vP),e.strip(i,e=>[[e.hw,e.y+_P,1],[e.hw,e.y,1]],13028564,0,vP),e.strip(i,e=>[[e.hw,e.y,1],[-e.hw,e.y,0]],1382430,0,bP)}function PP(e,t,n){let r=t.bootAt,i=t.rise(r)+t.thickness(r);if(DP){let a=Math.min(EP[1],Math.max(EP[0],t.halfWidth(r)-wP));for(let t of n?DP.low:DP.high)e.part(t,i,r,a);return}let a=2303790,o=14231086;if(e.box(.066,.012,.56,0,i+.006,0,3159357,xP,r),e.box(.082,.03,.074,0,i+.027,-.2,a,xP,r),e.box(.1,.022,.03,0,i+.056,-.176,3817289,xP,r),e.box(.05,.014,.036,0,i+.072,-.21,o,xP,r,-.22),e.box(.08,.034,.082,0,i+.029,.196,a,xP,r),e.box(.074,.03,.05,0,i+.064,.196,3817289,xP,r,.2),e.box(.026,.012,.09,0,i+.085,.222,o,xP,r,.5),!n){e.box(.012,.012,.03,.044,i+.018,-.226,13028564,SP,r),e.box(.012,.012,.03,-.044,i+.018,-.226,13028564,SP,r);for(let t of[-1,1])e.box(.006,.006,.13,t*.052,i+.024,.16,11449532,SP,r,-.16),e.box(.018,.012,.042,t*.056,i+.014,.102,1316379,xP,r,-.16)}}function FP(e,t){let n=new AP;return NP(n,e,t?26:64,2106411),PP(n,e,t),n.build()}function IP(e,t,n,r,i){let a=.5,o=t.rise(a)+t.thickness(a),s=new K().compose(new q(0,o,n),new W().setFromAxisAngle(new q(0,1,0),r),new q(1,1,1)),c=1777188,l=(t,n,r,i,o,c,l,u,d=0)=>{let f=new Pt(t,n,r);d&&f.rotateX(d),f.translate(i,o,c),e.geometry(f,s,l,u,a)},u=new Mt(.075,.08,.012,i?10:20);if(u.translate(0,.006,0),e.geometry(u,s,3817289,xP,a),l(.128,.012,.3,0,.016,-.015,c,xP),l(.012,.075,.1,-.064,.058,.09,c,xP),l(.012,.075,.1,.064,.058,.09,c,xP),l(.128,.06,.012,0,.05,.142,c,xP),l(.11,.21,.012,0,.17,.156,2830135,xP,.16),!i){l(.13,.03,.06,0,.11,-.03,14231086,xP,.34),l(.128,.022,.05,0,.066,-.13,2369326,xP,-.5);for(let e of[-1,1])l(.01,.018,.018,e*.07,.05,-.03,13028564,SP)}}function LP(e,t){let n=new AP;return NP(n,e,t?28:72,1777188),IP(n,e,-yM,kP.left,t),IP(n,e,yM,kP.right,t),n.build()}var RP=10,zP=24,BP=3.8,VP=2.6,HP=38,UP=1.98,WP=28,GP=2.8,KP=16,qP=.95,JP=.012,YP=38,XP=e=>{e.blendEquationAlpha=100,e.blendSrcAlpha=200,e.blendDstAlpha=201};function ZP(e){return e.blending=5,e.blendEquation=100,e.blendSrc=208,e.blendDst=200,XP(e),e}function QP(){let e=new wt(1,1,RP,zP);e.rotateX(-Math.PI/2);let t=e.attributes.uv;for(let e=0,n=0;e<=zP;e++)for(let r=0;r<=RP;r++,n++)t.setXY(n,r/RP,e/zP);let n={uTint:{value:new G(.18,.29,.5)},uStrength:{value:.9}},r=ZP(new ct({color:16777215,opacity:1,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4}));r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vSheetUv;
void main() {
  vSheetUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`uniform float opacity;`,`uniform float opacity;
uniform vec3 uTint;
uniform float uStrength;
varying vec2 vSheetUv;`).replace(`gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );`,`
        float sideFade = smoothstep(0.0, 0.14, vSheetUv.x) * (1.0 - smoothstep(0.86, 1.0, vSheetUv.x));
        float endFade = smoothstep(0.0, 0.06, vSheetUv.y) * (1.0 - smoothstep(0.88, 1.0, vSheetUv.y));
        float shade = clamp((1.0 - getShadowMask()) * uStrength * sideFade * endFade, 0.0, 1.0);
        gl_FragColor = vec4(mix(vec3(1.0), uTint, shade), 1.0);`)},r.customProgramCacheKey=()=>`rider_sun_sheet_v1`;let i=new Et(e,r);return i.receiveShadow=!0,i.frustumCulled=!1,i.renderOrder=1,{mesh:i,geo:e,uniforms:n}}function $P(e){let t=new Float32Array(34*e*3),n=new Float32Array(34*e),r=new Float32Array(34*e),i=[];for(let t=0;t<e;t++){let e=t*34;for(let t=0;t<KP;t++){let n=e+t*2;i.push(n,n+2,n+1,n+1,n+2,n+3)}for(let t=0;t<=KP;t++)n[e+t*2]=-1,n[e+t*2+1]=1,r[e+t*2]=r[e+t*2+1]=Math.min(1,Math.min(t,KP-t)/2.5)}let a=new Ut;a.setAttribute(`position`,new Tt(t,3).setUsage(pt)),a.setAttribute(`aAcross`,new Tt(n,1)),a.setAttribute(`aEnd`,new Tt(r,1)),a.setIndex(i);let o={uTint:{value:new G(.22,.32,.52)},uOpacity:{value:.8}},s=ZP(new st({uniforms:o,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`attribute float aAcross; attribute float aEnd; varying float vAcross; varying float vEnd;
      void main() { vAcross = aAcross; vEnd = aEnd; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uTint; uniform float uOpacity; varying float vAcross; varying float vEnd;
      void main() {
        float k = (1.0 - smoothstep(0.25, 1.0, abs(vAcross))) * vEnd * uOpacity;
        gl_FragColor = vec4(mix(vec3(1.0), uTint, k), 1.0);
      }`})),c=new Et(a,s);return c.frustumCulled=!1,c.renderOrder=2,{mesh:c,pos:t,geo:a,uniforms:o}}function eF(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,`rgba(16,26,48,0.9)`),n.addColorStop(.5,`rgba(16,26,48,0.42)`),n.addColorStop(1,`rgba(16,26,48,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Wt({map:new qt(e),transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205});XP(r);let i=new wt(2.6,3.6).rotateX(-Math.PI/2),a=new Et(i,r);return a.renderOrder=2,a.frustumCulled=!1,{mesh:a,mat:r}}function tF(){let e=new wt(.46,.34,8,4);e.translate(0,.17,0),e.rotateX(-.5);let t={uTime:{value:0},uAmount:{value:0},uLit:{value:new G(.95,.98,1.05)},uShade:{value:new G(.3,.44,.66)}},n=new st({uniforms:t,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,vertexShader:`uniform float uTime; varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z -= sin(uv.y * 3.14 + uTime * 7.0 + uv.x * 5.0) * 0.022 * uv.y;
        p.y += sin(uv.x * 8.0 + uTime * 9.0) * 0.012 * uv.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`uniform float uTime; uniform float uAmount; uniform vec3 uLit; uniform vec3 uShade; varying vec2 vUv;
      float n(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)), dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + vec2(1, 1), vec2(127.1, 311.7)))) * 43758.5453);
        return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
      }
      void main() {
        float across = 1.0 - smoothstep(0.2, 0.5, abs(vUv.x - 0.5));
        float rise = (1.0 - vUv.y) * smoothstep(0.0, 0.12, vUv.y);
        float grain = n(vec2(vUv.x * 9.0, vUv.y * 6.0 - uTime * 3.4)) * 0.65 + n(vec2(vUv.x * 23.0, vUv.y * 15.0 - uTime * 5.5)) * 0.35;
        float a = across * rise * smoothstep(0.3, 0.72, grain + uAmount * 0.25) * clamp(uAmount, 0.0, 1.0) * 0.8;
        if (a < 0.01) discard;
        gl_FragColor = vec4(mix(uShade, uLit, 0.45 + 0.55 * vUv.y), a);
      }`});XP(n);let r=new Et(e,n);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=3,{mesh:r,uniforms:t}}function nF(e,t){let n=QP(),r=$P(2),i=eF();e.add(n.mesh,r.mesh,i.mesh);let a=new q,o=new q,s=new q,c=new q,l=new q,u=new K,d=(e,r,i,a,o)=>{let s=Math.hypot(r.x,r.z),c=s>.05?-r.x/s:0,l=s>.05?-r.z/s:1,u=l,d=-c,f=r.y/Math.max(.05,s),p=WP;for(let n=1;n<=WP;n++)if(e.y+UP-n*f<=t.sampleHeight(e.x+c*n,e.z+l*n)){p=n;break}let m=VP+Math.max(9,Math.min(HP,p*1.32+5)),h=n.geo.attributes.position,g=0;for(let n=0;n<=zP;n++){let r=n/zP,i=-2.6+(.52*r+.48*r*r)*m,a=e.x+c*i,o=e.z+l*i,s=.032+Math.max(0,i)*.004;for(let e=0;e<=RP;e++,g++){let n=(e/RP*2-1)*BP,r=a+u*n,i=o+d*n;h.setXYZ(g,r,t.sampleHeight(r,i)+s,i)}}h.needsUpdate=!0,n.uniforms.uStrength.value=.9*a*Math.max(0,1-o/GP),n.uniforms.uTint.value.setRGB(i?.16:.18,i?.23:.29,i?.48:.5)},f=(e,n,i,a,o,s,c,l)=>{let u=Math.max(.28,c.y),d=-c.x/u,f=-c.z/u,p=Math.hypot(d,f);p>2.4&&(d*=2.4/p,f*=2.4/p);let m=r.pos,h=Math.hypot(i.right.x,i.right.z)||1,g=i.right.x/h,_=i.right.z/h,v=e*17*6;for(let e=0;e<=KP;e++){let r=e/KP,c=(r-a.bootAt)*a.length-s,u=Math.max(.008,l+a.rise(r)),p=n.x+i.right.x*o+i.fwd.x*c+d*u*.85,h=n.z+i.right.z*o+i.fwd.z*c+f*u*.85,y=a.halfWidth(r)+.036+u*.34;for(let e of[-1,1]){let n=p+g*y*e,r=h+_*y*e;m[v++]=n,m[v++]=t.sampleHeight(n,r)+JP,m[v++]=r}}},p=(e,t,n,r,d)=>{a.copy(e.normal).normalize();let f=Math.max(.24,t.y),p=Math.min(18,n/f*.65);i.mesh.position.set(e.x-t.x*p,e.terrainY+.1+Math.min(.35,n*.015),e.z-t.z*p),o.set(-t.x,0,-t.z),o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),s.copy(o).addScaledVector(a,-o.dot(a)).normalize(),c.crossVectors(s,a).normalize(),l.crossVectors(c,s).normalize(),u.makeBasis(c,l,s),i.mesh.quaternion.setFromRotationMatrix(u);let m=1+n*.14;i.mesh.scale.set(m*1.05,1,m*(r?1:Math.min(2.6,1+.65/f)));let h=!e.grounded||d?.85:.48;i.mat.opacity=Math.max(.16,1-n/32)*h*(r?.36:.72)};return{update:(e,t,a,o,{isStorm:s,isAlpenglow:c,sunVis:l,thirdPerson:u})=>{let m=Math.max(0,e.y-e.terrainY),h=!e.crashed&&!s&&l>.08&&m<GP;n.mesh.visible=h,h&&d(e,o,c,l,m);let g=!e.crashed&&m<qP;if(r.mesh.visible=g,g){for(let n=0;n<a.length;n++){let r=a[n];f(n,e,t,r.shape,r.lat,r.lead,o,m)}r.geo.setDrawRange(0,a.length*KP*6),r.geo.attributes.position.needsUpdate=!0;let n=Math.max(0,1-m/qP);r.uniforms.uOpacity.value=(s?.56:h?.68:.88)*n,s?r.uniforms.uTint.value.setRGB(.5,.55,.62):c?r.uniforms.uTint.value.setRGB(.2,.25,.48):r.uniforms.uTint.value.setRGB(.22,.32,.52)}let _=!e.crashed&&m<YP&&(!e.grounded&&m>.45||u&&(s||l<=.15));i.mesh.visible=_,_&&p(e,o,m,s,u)},hide:()=>{n.mesh.visible=!1,r.mesh.visible=!1,i.mesh.visible=!1}}}var rF=.9,iF=.02,aF=.028,oF=new q(0,1,0);function sF(){let{mat:e,uniforms:t}=nP(null),n=new Et(new Ut,e);n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1;let r=tF();return n.add(r.mesh),{mesh:n,uniforms:t,bow:r}}function cF(e){let t=new It;e.add(t);let n=sF(),r=sF(),i=sF();i.bow.mesh.removeFromParent(),t.add(n.mesh,r.mesh,i.mesh);let a=new Map,o=new Map,s=(e,t)=>(o.has(e.id)||o.set(e.id,t?IM(e):FM(e)),o.get(e.id)),c=(e,t,n)=>{let r=`${e.id}:${n?`low`:`high`}`;if(!a.has(r)){let i=s(e,t);a.set(r,t?LP(i,n):FP(i,n))}return a.get(r)},l={isBoard:!1,model:null,low:!1,shape:null},u={left:new q,right:new q},d=new W,f=new W,p=()=>{let{model:e,isBoard:t,low:a}=l;if(!e)return;let o=s(e,t);l.shape=o;let p=mP(e,t);n.mesh.visible=!t,r.mesh.visible=!t,i.mesh.visible=t;for(let o of t?[i]:[n,r])o.mesh.geometry=c(e,t,a),o.mesh.material.map!==p&&(o.mesh.material.map=p,o.mesh.material.needsUpdate=!0);let m=o.rise(o.bootAt)+o.thickness(o.bootAt);if(t){let e=m+xM+SM;u.left.set(0,e,-yM),u.right.set(0,e,yM),d.setFromAxisAngle(oF,kP.left),f.setFromAxisAngle(oF,kP.right)}else{let e=m+bM+SM;u.left.set(0,e,0),u.right.set(0,e,0),d.identity(),f.identity()}for(let e of[n,r])e.bow.mesh.position.set(0,o.rise(rF)+.01,(o.bootAt-rF)*o.length)},m=(e,t)=>{l.model=e,l.isBoard=t,p()};return m(ve[0],!1),{pivot:t,left:n,right:r,board:i,state:l,anchors:u,yawL:d,yawR:f,setModel:m,setLow:e=>{l.low!==e&&(l.low=e,p())},feetMeshes:()=>l.isBoard?[i.mesh,i.mesh]:[n.mesh,r.mesh],halfGap:()=>l.isBoard?0:vM,cushion:e=>e?iF:aF}}var lF=.998,uF=new q,dF=new q,fF=new q,pF=new K,mF=new q,hF=new q,gF=new q,_F=new q,vF=new W,yF=new W;function bF(e,t,n){return dF.copy(t).negate().normalize(),fF.copy(n).negate().addScaledVector(dF,n.dot(dF)),fF.lengthSq()<1e-6&&fF.set(dF.y,-dF.x,.3),fF.addScaledVector(dF,-fF.dot(dF)).normalize(),uF.crossVectors(dF,fF),pF.makeBasis(uF,dF,fF),e.setFromRotationMatrix(pF)}var xF=(e,t)=>new q().subVectors(GM[t],GM[e]).normalize();function SF(e,t,n){return bF(new W,xF(e,t),n).invert()}function CF(e){let{bones:t,parent:n}=e,r=t.map(()=>new q),i=t.map(()=>new W),a=t.map((e,t)=>n[t]<0?new q:new q().subVectors(GM[t],GM[n[t]])),o=new q(0,0,-1),s=new q(-.35,0,1),c=new q(.35,0,1),l={[$.THIGH_L]:SF($.THIGH_L,$.SHIN_L,o),[$.SHIN_L]:SF($.SHIN_L,$.FOOT_L,o),[$.THIGH_R]:SF($.THIGH_R,$.SHIN_R,o),[$.SHIN_R]:SF($.SHIN_R,$.FOOT_R,o),[$.UPPER_ARM_L]:SF($.UPPER_ARM_L,$.FOREARM_L,s),[$.FOREARM_L]:SF($.FOREARM_L,$.HAND_L,s),[$.UPPER_ARM_R]:SF($.UPPER_ARM_R,$.FOREARM_R,c),[$.FOREARM_R]:SF($.FOREARM_R,$.HAND_R,c)},u=(e,t)=>{let o=n[e];i[e].copy(i[o]).multiply(t),r[e].copy(a[e]).applyQuaternion(i[o]).add(r[o])},d=e=>{let t=n[e];r[e].copy(a[e]).applyQuaternion(i[t]).add(r[t])},f=(e,t,n)=>{bF(i[e],t,n).multiply(l[e])},p=(e,t,n,i,a,o,s)=>{d(e);let c=r[e];mF.subVectors(i,c);let l=mF.length()||1e-4,u=Math.min(Math.max(l,Math.abs(o-s)+.02),(o+s)*lF);mF.multiplyScalar(1/l);let p=(o*o-s*s+u*u)/(2*u),m=Math.sqrt(Math.max(0,o*o-p*p));hF.copy(a).addScaledVector(mF,-a.dot(mF)),hF.lengthSq()<1e-6&&hF.set(0,0,-1).addScaledVector(mF,mF.z),hF.normalize(),gF.copy(c).addScaledVector(mF,p).addScaledVector(hF,m),r[t].copy(gF),r[n].copy(c).addScaledVector(mF,u),_F.subVectors(gF,c).normalize(),f(e,_F,hF),_F.subVectors(r[n],gF).normalize(),f(t,_F,hF)};return{P:r,Q:i,chain:u,solveLeg:(e,t,n,r)=>{p(e,e+1,e+2,t,r,KM.thigh,KM.shin),i[e+2].copy(n)},solveArm:(e,t,n,r)=>{p(e,e+1,e+2,t,r,KM.upperArm,KM.forearm),i[e+2].copy(n)},commit:()=>{t[$.PELVIS].position.copy(r[$.PELVIS]),t[$.PELVIS].quaternion.copy(i[$.PELVIS]);for(let e=1;e<t.length;e++)yF.copy(i[n[e]]).invert(),vF.copy(yF).multiply(i[e]),t[e].quaternion.copy(vF)}}}var wF=-1.22,TF={tall:.83,deep:.47},EF=GM[$.PELVIS].y-GM[$.THIGH_L].y,DF=.03,OF=.1,kF=.7,AF=(e,t,n)=>e<t?t:e>n?n:e,jF=(e,t,n)=>e+(t-e)*n,MF=(e,t,n)=>{let r=AF((n-e)/(t-e),0,1);return r*r*(3-2*r)},NF=new Zt(0,0,0,`YXZ`),PF=new W,FF=new W,IF=new W,LF=new W,RF=new q,zF=new q,BF=new q,VF=new q,HF=new q,UF=new q,WF=new q,GF=new q,KF=new q,qF=new q,JF=new W,YF=new q,XF=new q,ZF=new q,QF=new q,$F=new W,eI=wN(-1).clone().invert(),tI=wN(1).clone().invert();function nI(){return{isBoard:!1,firstPerson:!1,chesty:!1,crouch:0,impact:0,edge:0,fore:0,slip:0,lookYaw:0,time:0,speed:0,air:0,grab:0,brake:0,crash:0,seat:0,plantL:0,plantR:0,skatePush:0,skateReach:0,skateDrive:0,ankleL:new q,ankleR:new q,footQL:new W,footQR:new W,grabPoint:new q,groundUnder:()=>-1/0}}function rI(e){let{P:t,Q:n,chain:r,solveLeg:i,solveArm:a,commit:o}=e,s=new q,c={flex:0,tuck:0,pelvisX:0,pelvisY:0,pelvisYaw:0,pelvisRoll:0,spineX:0,spineY:0,spineZ:0,chestX:0,chestY:0,chestZ:0,headX:0,headY:0,headZ:0},l=e=>{let t=Math.abs(e.edge),n=MF(.62,.96,e.crouch),r=AF(.17+e.crouch*.52+e.impact*.42+t*.16+e.brake*.14+e.skateDrive*e.skatePush*.12,0,.96),i=(e.ankleL.x+e.ankleR.x)*.5,a=(e.ankleL.y+e.ankleR.y)*.5,o=(e.ankleL.z+e.ankleR.z)*.5,l=jF(TF.tall,TF.deep,r);s.set(i+e.edge*.21,a+l+EF,o+.06+r*.15+e.brake*.05+e.fore*-.05),c.pelvisX=-.14-r*.36-n*.22,c.pelvisYaw=-e.edge*.12-e.slip*.12,c.pelvisRoll=-e.edge*.32,c.spineX=-.1-r*.14-e.skatePush*e.skateDrive*.16-n*.16,c.spineY=-e.edge*.1,c.spineZ=e.edge*.18,c.chestX=-.13-r*.16-e.fore*.08-n*.18,c.chestY=-e.edge*.2+(e.plantL-e.plantR)*.14,c.chestZ=e.edge*.2;let u=c.pelvisX+c.spineX+c.chestX;c.headX=-u*.86+.02,c.headY=-(c.pelvisYaw+c.spineY+c.chestY)*.7,c.headZ=-(c.pelvisRoll+c.spineZ+c.chestZ)*.8,c.flex=r,c.tuck=n},u=e=>{let t=Math.max(0,e.edge),n=Math.max(0,-e.edge),r=AF(.24+e.crouch*.5+e.impact*.42+n*.26+t*.12,0,.96),i=(e.ankleL.y+e.ankleR.y)*.5,a=jF(TF.tall-.02,TF.deep,r),o=t*.2-n*.25;s.set(Math.cos(wF+Math.PI/2)*o+(e.ankleL.x+e.ankleR.x)*.5,i+a+EF,-Math.sin(wF+Math.PI/2)*o+(e.ankleL.z+e.ankleR.z)*.5),c.pelvisX=-.14-r*.2-t*.18+n*.14,c.pelvisYaw=-1.08,c.pelvisRoll=0,c.spineX=-.08-r*.12-t*.1,c.spineY=.14,c.spineZ=0,c.chestX=-.08-r*.14+n*.06,c.chestY=.18-e.edge*.1,c.chestZ=-e.edge*.08;let l=c.pelvisYaw+c.spineY+c.chestY;c.headY=AF(-l*.92,-1.25,1.25),c.headX=-(c.pelvisX+c.spineX+c.chestX)*.7,c.headZ=0,c.flex=r,c.tuck=0},d=e=>{e.crash>.001&&f(e),e.seat>.001&&p(e),e.firstPerson&&(s.z+=OF*(1-e.seat)),t[$.PELVIS].copy(s),n[$.PELVIS].setFromEuler(NF.set(c.pelvisX,c.pelvisYaw,c.pelvisRoll)),PF.setFromEuler(NF.set(c.spineX,c.spineY,c.spineZ)),r($.SPINE,PF),FF.setFromEuler(NF.set(c.chestX,c.chestY,c.chestZ)),r($.CHEST,FF),IF.setFromEuler(NF.set(c.headX*.4,c.headY*.35,c.headZ*.4)),r($.NECK,IF),LF.setFromEuler(NF.set(c.headX*.6,c.headY*.65,c.headZ*.6)),r($.HEAD,LF)},f=e=>{let t=e.crash;s.y=jF(s.y,Math.min(e.ankleL.y,e.ankleR.y)+.14,t),s.z=jF(s.z,s.z+.32,t),c.pelvisX=jF(c.pelvisX,.78,t),c.spineX=jF(c.spineX,.3,t),c.chestX=jF(c.chestX,.2,t),c.pelvisRoll=jF(c.pelvisRoll,.3,t),c.chestZ=jF(c.chestZ,-.2,t),c.headX=jF(c.headX,-.28,t)},p=e=>{let t=e.seat;s.lerp(Se,t),c.pelvisX=jF(c.pelvisX,.2,t),c.pelvisYaw=jF(c.pelvisYaw,0,t),c.pelvisRoll*=1-t,c.spineX=jF(c.spineX,-.04,t),c.spineY*=1-t,c.spineZ*=1-t,c.chestX=jF(c.chestX,-.1,t),c.chestY*=1-t,c.chestZ*=1-t,c.headX=jF(c.headX,.02,t),c.headY=jF(c.headY,0,t),c.headZ*=1-t},m=e=>{let n=t[$.PELVIS];if(e.isBoard){let e=-Math.sin(wF),t=-Math.cos(wF);HF.set(e,.08,t-.28),UF.set(e,.08,t+.22)}else{let t=e.edge*.55;HF.set(t+.03*(n.x-e.ankleL.x),.15,-1),UF.set(t-.03*(e.ankleR.x-n.x),.15,-1)}e.seat>.001&&(HF.lerp(YF.set(0,1,-1),e.seat),UF.lerp(YF.set(0,1,-1),e.seat)),i($.THIGH_L,e.ankleL,e.footQL,HF),i($.THIGH_R,e.ankleR,e.footQR,UF)},h=(e,t,n)=>{YF.copy(t).addScaledVector(n,UN);let r=e.groundUnder(YF)+DF;if(YF.y>=r)return;let i=AF((r-t.y)/UN,-.999,.6),a=Math.hypot(n.x,n.z)||1,o=Math.sqrt(1-i*i)/a;n.set(n.x*o,i,n.z*o)},g=(e,n,r,i)=>{let a=t[$.PELVIS],{flex:o,tuck:s}=c,l=n.chesty?.62:n.firstPerson?.36:.44,u=n.chesty?.37:n.firstPerson?.42:.33,d=n.chesty?-.24:n.firstPerson?-.16:.06,f=n.impact*.09,p=Math.sin(n.time*3.1)*.016*Math.min(1,n.speed/12),m=a.x*.75+r*(u+f-o*.02)-n.edge*.05,h=a.y+d-o*.04-f*.6+i*.1+n.skatePush*(n.skateReach*.16-n.skateDrive*.09)+r*p,g=a.z-l-o*.08-i*.16-n.skatePush*n.skateReach*.26;e.set(jF(m,a.x+r*.2,s),jF(h,a.y+.1,s),jF(g,a.z-.52,s)),_(e,n,r)},_=(e,t,n)=>{if(!t.chesty)return;let r=AF(n*t.lookYaw/kF,0,1);e.z+=r*.72,e.y-=r*.12,e.x+=n*r*.2},v=(e,t,n,r)=>{let{tuck:i}=c;e.set(n*.2,-.88,.42),e.lerp(YF.set(n*.22,-.92,-.32),AF(r,0,1)),i>0&&e.lerp(YF.set(n*.1,-.2,.97),i),t.skatePush>.01&&e.lerp(YF.set(n*.14,-.74,t.skateReach>0?.25:.7),t.skatePush),t.air>.01&&e.lerp(YF.set(n*.34,-.62,.7),t.air),e.normalize()},y=e=>{if(g(WF,e,-1,e.plantL),g(GF,e,1,e.plantR),v(RF,e,-1,e.plantL),v(zF,e,1,e.plantR),e.grab>.02&&e.air>.05){let t=e.grab*e.air;GF.lerp(e.grabPoint,t),zF.lerp(YF.set(.5,.1,.86),t).normalize()}},b=e=>{let{flex:n}=c,r=t[$.PELVIS],i=Math.cos(wF),a=Math.sin(wF),o=(e,t,n,o)=>e.set(r.x+t*i-n*a,r.y+o,r.z-t*a-n*i),s=Math.sin(e.time*2.2)*.014;o(WF,-.46-n*.04,.26,.12-n*.06+e.edge*.05+s),o(GF,.4,.2,.02-n*.05-e.edge*.05-s),e.firstPerson&&(WF.set(r.x-.32,r.y-.08+s,r.z-.46),GF.set(r.x+.42,r.y-.14-s,r.z+.06),_(WF,e,-1),_(GF,e,1)),RF.set(.1,-.86,.5).normalize(),zF.set(.1,-.86,.5).normalize(),e.air>.01&&(WF.y+=e.air*.1,GF.y+=e.air*.14),e.grab>.02&&e.air>.05&&GF.lerp(e.grabPoint,e.grab*e.air)},x=e=>{if(e.seat<=.001)return;let n=t[$.PELVIS];WF.lerp(YF.set(n.x-.24,n.y+.03,n.z-.42),e.seat),GF.lerp(YF.set(n.x+.24,n.y+.03,n.z-.42),e.seat),RF.lerp(YF.set(-.14,-.86,-.48),e.seat).normalize(),zF.lerp(YF.set(.14,-.86,-.48),e.seat).normalize()},S=(e,n,r,i,o)=>{let s=t[$.CHEST];XF.subVectors(r,s).setY(0),XF.lengthSq()<1e-4&&XF.set(0,0,-1),XF.normalize(),YF.copy(XF),QF.copy(i);let c=n<0?BF:VF;c.set(n*.82,-.26,.5);for(let s=0;s<3;s++)bF(JF,QF,YF),qF.set(0,0,bN).applyQuaternion(JF),KF.copy(r).add(qF),a(e,KF,$F.copy(JF).multiply(n<0?eI:tI),c),ZF.subVectors(KF,t[e+1]).normalize(),YF.copy(ZF).addScaledVector(XF,o?.05:.25),o&&(QF.copy(i).addScaledVector(ZF,-i.dot(ZF)),QF.lengthSq()<.04&&QF.copy(i))};return{solve:e=>{e.isBoard?u(e):l(e),d(e),m(e),e.isBoard?b(e):y(e),x(e),e.isBoard||(h(e,WF,RF),h(e,GF,zF)),S($.UPPER_ARM_L,-1,WF,RF,e.isBoard),S($.UPPER_ARM_R,1,GF,zF,e.isBoard),o()}}}var iI=[.06,.18,.44,.64,.82,.96],aI=[.06,.18,.32,.44,.64,.82,.96],oI=1,sI=4,cI=2,lI=.44,uI=.48,dI=-.38,fI=.085,pI=.015,mI=new q,hI=(e,t)=>{if(e>.56){let n=(e-.56)/.44;return n*n*t}if(e<.24){let n=(.24-e)/.24;return n*n*t*.35}return 0};function gI(e){let t=new Float64Array(iI.length),n={right:new q,up:new q,fwd:new q,x:0,y:0,z:0,upY:1},r=e=>{n.right.set(1,0,0).applyQuaternion(e.quat),n.up.set(0,1,0).applyQuaternion(e.quat),n.fwd.set(0,0,-1).applyQuaternion(e.quat),n.x=e.x,n.y=e.y,n.z=e.z,n.upY=Math.max(.32,n.up.y)},i=(r,i,a,o)=>{let{right:s,fwd:c}=n,l=Math.cos(o),u=o<-.015?1:o>pI?-1:0;for(let o=0;o<iI.length;o++){let d=iI[o],f=-((r.bootAt-d)*r.length+a),p=n.x+s.x*i+c.x*f,m=n.y+s.y*i+c.y*f,h=n.z+s.z*i+c.z*f,g=e.sampleHeight(p,h)-m,_=r.halfWidth(d);if(u!==0){let t=u*_*l;g=Math.max(g,e.sampleHeight(p+s.x*t,h+s.z*t)-(m+s.y*t))}else g=Math.max(g,e.sampleHeight(p-s.x*_,h-s.z*_)-(m-s.y*_)),g=Math.max(g,e.sampleHeight(p+s.x*_,h+s.z*_)-(m+s.y*_));t[o]=g*n.upY}},a=(e,n)=>{let r=(iI[sI]-iI[oI])*e.length;n.pitch=Math.max(-.44,Math.min(lI,Math.atan2(t[sI]-t[oI],r)));let i=Math.max(0,.5*(t[sI]+t[oI])-t[cI]);n.concave=Math.min(fI,i*1.05)},o=(e,n,r,i,a)=>{let o=Math.cos(n),s=Math.abs(Math.sin(n)),c=Math.sin(a.pitch),l=Math.cos(a.pitch),u=-1/0;for(let n=0;n<iI.length;n++){let a=iI[n],d=(e.bootAt-a)*e.length,f=e.rise(a)+hI(a,r),p=(-e.halfWidth(a)*s+f*o)*l-d*c;u=Math.max(u,t[n]+i-p)}a.lift=Math.max(dI,Math.min(uI,u))},s=(t,n,r)=>{let i=1/0;for(let a=0;a<aI.length;a++){let o=aI[a],s=(n.bootAt-o)*n.length,c=n.halfWidth(o),l=n.rise(o)+hI(o,r);for(let n=-1;n<=1;n++){mI.set(n*c,l,s).applyMatrix4(t.matrixWorld);let r=mI.y-e.sampleHeight(mI.x,mI.z);r<i&&(i=r)}}return i};return{frame:n,setFrame:r,fit:(e,t,n,r,s,c,l)=>{i(e,t,n,r),a(e,l),o(e,r,s,c,l)},settle:(e,t,r,i)=>{let a=i/n.upY;for(let i=0;i<2;i++){let i=s(e,t,r);if(a-i<=.001)return i;e.position.y+=Math.min(.45,(a-i)*n.upY),e.updateMatrixWorld(!0)}return s(e,t,r)}}}var _I=3.5,vI=.45,yI=3.5,bI=[.77,.825,.9],xI=7,SI=7,CI=new q(0,1,0),wI=Ht.clamp,TI=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-r*n));function EI(e,t){e.setRGB(t[0]/255,t[1]/255,t[2]/255,Ke)}function DI(e=null){let t=new It,n=new It,r=new It;t.add(n,r);let i=aP(r),a=cF(n),o=e?gI(e):null,s=e?nF(t,e):null,c=rI(CF(i.rig)),l=nI(),u={minClearLCm:0,minClearRCm:0,minVertLCm:0,minVertRCm:0,powSinkL:0,powSinkR:0,concaveFlexL:0,concaveFlexR:0,dyL:0,dyR:0,dpLDeg:0,dpRDeg:0,surface:`powder`},d={pitch:0,concave:0,lift:0},f={pitch:0,concave:0,lift:0},p={air:0,grab:0,flexL:0,flexR:0,sinkL:0,sinkR:0,dust:0,crash:0,brake:0,flow:0},m={amount:0,position:new q,quaternion:new W,firstPerson:!0},h={x:NaN,z:NaN},g=new W,_=new W,v=!1,y=new K,b=new W,x=new q,C=new W,T=new G(1,1,1),E=new G(.32,.45,.68),D=new G,O=new G,k=new G,A=new q(.4,.5,.5),j={shape:null,lat:0,lead:0},M={shape:null,lat:0,lead:0},N=[j,M],P=[j],F=null;l.groundUnder=t=>!F||!F.grounded||!e||m.amount>0?-1/0:(x.copy(t).applyMatrix4(r.matrixWorld),e.sampleHeight(x.x,x.z)-F.y);let I=e=>{let t=e.discipline===`board`;a.setModel(S(e),t),i.use(t,a.state.low?`low`:`high`);let{palette:n}=i;EI(n[lM.JACKET],w(`jacket`,e.jacket).rgb),EI(n[lM.PANTS],w(`pants`,e.pants).rgb),EI(n[lM.GLOVES],w(`gloves`,e.gloves).rgb),n[lM.HELMET].setHex(w(`helmet`,e.helmet).hex),n[lM.LENS].setHex(w(`goggles`,e.goggles).hex),n[lM.POLE].setHex(w(`poles`,e.poles).hex)},ee=(e,t,n,r,i,a)=>{if(!n)return;let o=e.normal,s=o.x*t.x+o.y*t.y+o.z*t.z,c=Math.max(0,s)*.86+Math.max(0,(s+.06)/1.06)*.14,l=wI(.42+.58*o.y,.16,1),u=r?.3:a;k.copy(n.groundBounceColor).multiplyScalar(.64),D.copy(k).lerp(n.shadowSkyColor,l).multiplyScalar(n.shadowFillStrength*.84),O.copy(n.sunColor).multiplyScalar(n.sunIntensity*c*u),T.setRGB((D.r+O.r)*bI[0],(D.g+O.g)*bI[1],(D.b+O.b)*bI[2]),E.setRGB((D.r*.9+O.r*.52)*bI[0],(D.g*.9+O.g*.52)*bI[1],(D.b*.9+O.b*.52)*bI[2]);let d=r?.3:.24+.24*a;XN.uFillAmount.value=i?d*(.48+.38*a):d,XN.uFillGround.value.copy(n.groundBounceColor).lerp(n.sunColor,r?.12:.42),XN.uFillSky.value.copy(n.shadowSkyColor),XN.uFillRim.value.copy(n.shadowSkyColor).lerp(n.sunColor,r?.22:.48)},L=(e,t,n,r,i)=>{if(!e.grounded||e.crashed)return 0;let a=Math.abs(e.edgeAngle),o=Math.abs(Math.sin(e.slipAngle||0));if(n)return wI((a*.26+o*.24)*Math.min(1,e.speed/8),0,.28);if(!t)return 0;let s=e.foreAft||0;return wI(.62-wI((e.speed-5)/16,0,1)*.25-Math.max(0,-s)*.24+Math.max(0,s)*.18+(e.landImpact||0)*.3+a*.14+o*.16+i*(e.insideUnweight||0)*.14+wI(r*3.5,0,.2),.22,.94)},R=(e,t,n,r,i,a)=>{let o=e.uniforms;o.uFlex.value=t,o.uBend.value=t*.35,o.uChatter.value=n,o.uSink.value=r,o.uRoll.value=i,o.uFlow.value=p.flow,o.uSnowLit.value.copy(T),o.uSnowShade.value.copy(E),e.mesh.material.depthWrite=r<.02,e.mesh.castShadow=a},z=(e,t,n,r)=>{let i=t.grounded&&!t.crashed&&t.speed>yI&&n>.035;e.bow.mesh.visible=i,i&&(e.bow.uniforms.uTime.value=r,e.bow.uniforms.uAmount.value=wI(n,0,1.15),e.bow.uniforms.uLit.value.copy(T),e.bow.uniforms.uShade.value.copy(E))},te=(e,t,r,i)=>{let s=a.state.isBoard,{shape:c}=a.state,l=e.edgeAngle,h=s?0:e.insideUnweight||0,g=s?0:e.scissorSpread||0,_=-l*(l>0?.96:.86),v=s?_:-l*(l<0?.96:.86),y=a.halfGap(),b=e.surface?e.surface.id:`powder`,x=b===`powder`,S=b===`corn`,C=p.air*(.12+p.grab*.4);a.pivot.position.set(0,p.air*(-e.crouch*.14+C),-p.air*p.grab*.22),a.pivot.rotation.set(p.air*(p.grab*.42+e.foreAft*.18),p.air*(p.grab*.46+e.shiftyAngle),0);let w=s?0:e.turnLead*.09+g*.11,T=s?0:-e.turnLead*.09-g*.11;m.amount===0&&(d.pitch=f.pitch=d.concave=f.concave=d.lift=f.lift=0);let E=e.grounded&&o&&m.amount===0;if(o&&o.setFrame(e),E){let e=a.cushion(x);o.fit(c,-y,w,_,p.flexL,e,d),s?Object.assign(f,d):o.fit(c,y,T,v,p.flexR,e,f)}let D=e.grounded?e.landImpact*.095+Math.abs(l)*.036+Math.min(.03,e.speed*.0011):p.grab*.026,O=e.grounded?1+wI(h*.38,-.3,.42):1,k=e.grounded?1-wI(h*.38,-.42,.3):1,A=i?1:Math.min(1,t*16);p.flexL+=(D*O+d.concave-p.flexL)*A,p.flexR+=(D*k+f.concave-p.flexR)*A;let N=e.grounded?.01*e.surface.chatter*Math.min(1,e.speed/16):0,P=e.grounded?.004*e.surface.chatter*Math.min(1,e.speed/18):0,F=e.grounded&&h<0?-h:0,I=e.grounded&&h>0?h:0,ee=(e,t,n,i,a,o,s,c)=>{e.mesh.rotation.set(i+s*.045,0,a),e.mesh.position.set(t,n+s*.036+Math.sin(r*c)*P,o)};s?ee(a.board,0,(d.lift+f.lift)*.5+Math.abs(Math.sin(_))*.015,(d.pitch+f.pitch)*.5,_,0,0,72):(ee(a.left,-y,d.lift,d.pitch,_,w,F,75),ee(a.right,y,f.lift,f.pitch,v,T,I,69)),m.amount>0&&Pe(a,m.amount),n.updateMatrixWorld(!0);let te=0,ne=0;if(E){let e=a.cushion(x);s?te=ne=o.settle(a.board.mesh,c,p.flexL,e):(te=o.settle(a.left.mesh,c,p.flexL,e),ne=o.settle(a.right.mesh,c,p.flexR,e))}let re=i?1:1-Math.exp(-t*(e.grounded?8.5:5.5));p.sinkL+=((m.amount>0?0:L(e,x,S,d.concave,1))-p.sinkL)*re,p.sinkR+=((m.amount>0?0:L(e,x,S,f.concave,-1))-p.sinkR)*re;let ie=t=>!(e.grounded&&t>.25);if(s)R(a.board,p.flexL,Math.sin(r*72)*N,p.sinkL*.8,-_/.96,ie(p.sinkL));else{R(a.left,p.flexL,Math.sin(r*72)*N*(.85+.3*O),p.sinkL,-_/.96,ie(p.sinkL)),R(a.right,p.flexR,Math.sin(r*67+2.1)*N*(.85+.3*k),p.sinkR,-v/.96,ie(p.sinkR));let t=m.amount>0?0:e.bowWave||0;z(a.left,e,t*(l>.08?1.08:l<-.08?.44:.92),r),z(a.right,e,t*(l<-.08?1.08:l>.08?.44:.92),r)}let B=o?o.frame.upY:1;u.minClearLCm=+(te*B*100).toFixed(2),u.minClearRCm=+(ne*B*100).toFixed(2),u.minVertLCm=+(te*100).toFixed(2),u.minVertRCm=+(ne*100).toFixed(2),u.powSinkL=+p.sinkL.toFixed(3),u.powSinkR=+p.sinkR.toFixed(3),u.concaveFlexL=+(d.concave*100).toFixed(2),u.concaveFlexR=+(f.concave*100).toFixed(2);let ae=s?a.board.mesh:a.left.mesh,oe=s?a.board.mesh:a.right.mesh;u.dyL=+(ae.position.y*100).toFixed(2),u.dyR=+(oe.position.y*100).toFixed(2),u.dpLDeg=+Ht.radToDeg(d.pitch).toFixed(1),u.dpRDeg=+Ht.radToDeg(f.pitch).toFixed(1),u.surface=b,j.shape=M.shape=c,j.lat=-y,M.lat=y,j.lead=w,M.lead=T},ne=(e,t,n,i,o,s,u)=>{let d=a.state.isBoard;r.position.set(e.x,e.y,e.z),e.grounded?g.setFromAxisAngle(CI,-e.yaw):g.copy(e.bodyQuat||e.quat),!v||i?(_.copy(g),v=!0):_.slerp(g,1-Math.exp(-t*(e.grounded?p.air>.02?14:28:26))),r.quaternion.copy(_),m.amount>0&&(r.position.lerp(m.position,m.amount),r.quaternion.slerp(m.quaternion,m.amount)),r.updateMatrixWorld(!0),y.copy(r.matrixWorld).invert(),b.copy(r.quaternion).invert();let[f,h]=a.feetMeshes();l.ankleL.copy(a.anchors.left).applyMatrix4(f.matrixWorld).applyMatrix4(y),l.ankleR.copy(a.anchors.right).applyMatrix4(h.matrixWorld).applyMatrix4(y),f.getWorldQuaternion(C),l.footQL.copy(b).multiply(C).multiply(a.yawL),h.getWorldQuaternion(C),l.footQR.copy(b).multiply(C).multiply(a.yawR);let x=e.stanceMode;p.brake=TI(p.brake,+(x===`SKID`||x===`HOLD`),SI,t),p.crash=i&&!e.crashed?0:TI(p.crash,+!!e.crashed,xI,t),l.isBoard=d,l.firstPerson=o,l.chesty=s,l.crouch=e.crouch,l.impact=e.landImpact||0,l.edge=e.edgeAngle,l.fore=e.foreAft||0,l.slip=wI(e.slipAngle||0,-1,1),l.lookYaw=u,l.time=n,l.speed=e.speed,l.air=p.air,l.grab=p.grab,l.brake=p.brake,l.crash=p.crash,l.seat=m.amount,l.plantL=e.grounded?Math.sin(Math.min(1,e.polePlantL||0)*Math.PI):0,l.plantR=e.grounded?Math.sin(Math.min(1,e.polePlantR||0)*Math.PI):0;let S=e.skatePhase||0;if(l.skatePush=e.grounded?Math.max(e.skatePush||0,(e.poleStrokePulse||0)*.65):0,l.skateReach=Math.cos(S),l.skateDrive=Math.max(0,Math.sin(S)),p.grab>.02){let e=d?a.board.mesh:a.right.mesh;l.grabPoint.set(d?.1:-.04,.08,d?.05:-.36).applyMatrix4(e.matrixWorld).applyMatrix4(y)}c.solve(l)};return{group:t,applyGear:I,lastDiag:u,setSeated(e,t=null){m.amount=wI(e,0,1),t&&(m.position.copy(t.position),m.quaternion.copy(t.quaternion),m.firstPerson=t.firstPerson)},update(e,t,c,l,u=A,d=!1,f=0,g=1,_=!1,v=!1,y=null){F=e,n.position.set(e.x,e.y,e.z),n.quaternion.copy(e.quat),m.amount>0&&(n.position.lerp(m.position,m.amount),n.quaternion.slerp(m.quaternion,m.amount));let b=We();a.setLow(b),i.setLow(b),i.use(a.state.isBoard,b?`low`:`high`);let x=Number.isNaN(h.x)||Math.hypot(e.x-h.x,e.z-h.z)>_I||t>=vI;h.x=e.x,h.z=e.z,e.grounded&&!e.crashed&&(p.flow+=e.speed*t);let S=e.surface?e.surface.id:`powder`;e.grounded&&S===`powder`&&e.speed>5?p.dust=Math.min(.18,p.dust+t*(.06+Math.abs(e.slipAngle)*.16)):p.dust=Math.max(0,p.dust-t*(e.grounded?.08:.25)),XN.uFrost.value=wI(p.dust*2.1+(p.sinkL+p.sinkR)*.21,0,.72),ee(e,u,y,d,_,g);let C=+!e.grounded;p.air=x?C:TI(p.air,C,e.grounded?14:18,t),p.grab+=((e.grabbing&&!e.grounded?1:0)-p.grab)*Math.min(1,t*14),te(e,t,l,x);let w=!e.crashed||c;if(r.visible=w,w){let{hidden:n}=i,r=m.amount>.5,o=r?m.firstPerson:!c,s=v&&!r;n.x=+!!o,n.y=+!!s,n.z=a.state.isBoard&&s?1:0,n.w=o&&(s||r||a.state.isBoard)?1:0,ne(e,t,l,x,o,s,f)}if(s&&m.amount>0)s.hide();else if(s){let t=a.state.isBoard?P:N;s.update(e,o.frame,t,u,{isStorm:d,isAlpenglow:_,sunVis:g,thirdPerson:c})}m.amount=0}}}function OI(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kI(e,t,n){let r=new Float32Array(t*t*t*3);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=t/e,o=0;for(let n=0;n<e;n++){let s=(n+.5)*a,c=Math.floor(s);for(let n=0;n<e;n++){let l=(n+.5)*a,u=Math.floor(l);for(let n=0;n<e;n++){let e=(n+.5)*a,d=Math.floor(e),f=9;for(let n=-1;n<=1;n++){let i=(c+n+t)%t;for(let a=-1;a<=1;a++){let o=(u+a+t)%t;for(let p=-1;p<=1;p++){let m=(d+p+t)%t,h=((i*t+o)*t+m)*3,g=d+p+r[h]-e,_=u+a+r[h+1]-l,v=c+n+r[h+2]-s,y=g*g+_*_+v*v;y<f&&(f=y)}}}i[o++]=1-Math.min(1,Math.sqrt(f))}}}return i}function AI(e,t,n){let r=new Float32Array(t*t*t);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=e=>e*e*(3-2*e),o=(e,n,i)=>r[(i%t*t+n%t)*t+e%t],s=0;for(let n=0;n<e;n++){let r=n/e*t,c=Math.floor(r),l=a(r-c);for(let n=0;n<e;n++){let r=n/e*t,u=Math.floor(r),d=a(r-u);for(let n=0;n<e;n++){let r=n/e*t,f=Math.floor(r),p=a(r-f),m=o(f,u,c)*(1-p)+o(f+1,u,c)*p,h=o(f,u+1,c)*(1-p)+o(f+1,u+1,c)*p,g=o(f,u,c+1)*(1-p)+o(f+1,u,c+1)*p,_=o(f,u+1,c+1)*(1-p)+o(f+1,u+1,c+1)*p;i[s++]=(m*(1-d)+h*d)*(1-l)+(g*(1-d)+_*d)*l}}}return i}function jI(e,t,n,r){let i=1/0,a=-1/0;for(let t=0;t<e.length;t++)e[t]<i&&(i=e[t]),e[t]>a&&(a=e[t]);let o=255/Math.max(1e-6,a-i);for(let a=0;a<e.length;a++)t[a*r+n]=Math.round((e[a]-i)*o)}function MI(e=48){let t=OI(5357735),n=kI(e,3,t),r=kI(e,6,t),i=kI(e,12,t),a=kI(e,9,t),o=kI(e,18,t),s=AI(e,4,t),c=AI(e,8,t),l=AI(e,16,t),u=new Float32Array(e*e*e),d=new Float32Array(e*e*e);for(let e=0;e<u.length;e++){let t=n[e]*.625+r[e]*.25+i[e]*.125,f=s[e]*.57+c[e]*.29+l[e]*.14;u[e]=f-(t-1)>0?(f-(t-1)*.92)*t:0,d[e]=a[e]*.66+o[e]*.34}let f=new Uint8Array(e*e*e*2);jI(u,f,0,2),jI(d,f,1,2);let p=new jt(f,e,e,e);return p.format=Ye,p.type=yt,p.minFilter=bt,p.magFilter=St,p.wrapS=p.wrapT=p.wrapR=Lt,p.generateMipmaps=!0,p.unpackAlignment=1,p.needsUpdate=!0,p}function NI(e=256){let t=OI(2850325),n=e=>{let n=new Float32Array(e*e);for(let e=0;e<n.length;e++)n[e]=t();return{g:n,p:e}},r=[4,8,16,32,64].map(n),i=[4,8,16,32,64].map(n),a=e=>e*e*(3-2*e),o=({g:e,p:t},n,r)=>{let i=(n%1+1)%1*t,o=(r%1+1)%1*t,s=Math.floor(i),c=Math.floor(o),l=a(i-s),u=a(o-c),d=e[c*t+s],f=e[c*t+(s+1)%t],p=e[(c+1)%t*t+s],m=e[(c+1)%t*t+(s+1)%t];return(d*(1-l)+f*l)*(1-u)+(p*(1-l)+m*l)*u},s=(e,t,n)=>{let r=0,i=.52;for(let a of e)r+=o(a,t,n)*i,i*=.5;return r},c=new Float32Array(e*e),l=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=n/e,o=t/e,u=s(i,a+.31,o+.77)-.5,d=s(i,a+.63,o+.12)-.5;c[t*e+n]=s(r,a+u*.16,o+d*.16),l[t*e+n]=s(i,a-d*.09,o+u*.09)}let u=new Uint8Array(e*e*2);jI(c,u,0,2),jI(l,u,1,2);let d=new Xt(u,e,e,Ye,yt);return d.minFilter=bt,d.magFilter=St,d.wrapS=d.wrapT=Lt,d.generateMipmaps=!0,d.anisotropy=4,d.unpackAlignment=1,d.needsUpdate=!0,d}var PI=`
      precision highp sampler3D;
      uniform vec3 uSunDir, uCamPos, uCloudSun, uCloudAmbHi, uCloudAmbLo;
      uniform float uCloudCov, uStorm, uCuBase, uCuTop, uDeckBase, uDeckTop, uDeckCov, uOverlayOn, uSpan, uHasHeight;
      uniform vec2 uWindA, uWindB;
      uniform sampler2D uNoise2D, uHeightTex;
      uniform sampler3D uNoise3D;
      uniform mat4 uInvProj, uCamWorld;
      varying vec2 vNdc;

      const mat2 ROT_A = mat2(0.8, -0.6, 0.6, 0.8);
      const int CU_STEPS = 10;
      const int DECK_STEPS = 5;

      float hg(float c, float g) {
        float g2 = g * g;
        return (1.0 - g2) / (12.566371 * pow(max(1e-4, 1.0 + g2 - 2.0 * g * c), 1.5));
      }

      bool insideMap(vec2 xz) {
        return uHasHeight > 0.5 && abs(xz.x) < uSpan && abs(xz.y) < uSpan;
      }

      float groundAt(vec2 xz) {
        return textureLod(uHeightTex, xz / (2.0 * uSpan) + 0.5, 0.0).r;
      }

      // Terskey ridges to the south and east, the lake basin to the north-west.
      float ridgeBias(vec2 xz) {
        return max(smoothstep(3500.0, 13000.0, xz.y), smoothstep(7000.0, 16000.0, xz.x) * 0.6);
      }
      float basinBias(vec2 xz) {
        return 1.0 - smoothstep(-16000.0, -4000.0, xz.y);
      }
      // The sky right over the resort stays open.
      float resortBias(vec2 xz) {
        return 1.0 - smoothstep(2500.0, 10500.0, length(xz - vec2(-300.0, 200.0)));
      }

      // Two tiles with unrelated scales and a rotation hide visible repetition.
      float weatherAt(vec2 xz, float lod) {
        float a = textureLod(uNoise2D, xz / 15700.0 + uWindA, lod).r;
        float b = textureLod(uNoise2D, ROT_A * xz / 6100.0 + uWindB, lod).r;
        return a * 0.60 + b * 0.40 + (ridgeBias(xz) - basinBias(xz)) * 0.20 * ${I.localLandmarks?`1.0`:`0.0`} - resortBias(xz) * 0.15 - 0.05;
      }

      float deckWeatherAt(vec2 xz, float lod) {
        float a = textureLod(uNoise2D, xz / 23300.0 + uWindB, lod).r;
        float b = textureLod(uNoise2D, ROT_A * xz / 8300.0 + uWindA, lod).g;
        return a * 0.68 + b * 0.32 + ridgeBias(xz) * 0.26 - basinBias(xz) * 0.04 - resortBias(xz) * 0.24;
      }

      float cuShape(vec3 p, float w, float lod, bool detail) {
        float hN = clamp((p.y - uCuBase) / (uCuTop - uCuBase), 0.0, 1.0);
        float cov = smoothstep(1.0 - uCloudCov, 1.25 + uStorm * 0.32 - uCloudCov, w);
        // Flat base and rounded top: denser cloud reaches higher.
        float prof = smoothstep(0.0, 0.10, hN) * (1.0 - smoothstep(mix(0.36, 0.86, cov), 1.0, hN));
        float c = cov * prof;
        if (c <= 0.002) return 0.0;
        vec3 q0 = p * vec3(1.0 / 3100.0, 1.0 / 2300.0, 1.0 / 3100.0);
        vec3 wind = vec3(uWindA.x * 6.0, 0.0, uWindA.y * 6.0);
        float base = textureLod(uNoise3D, q0 + wind, lod).r;
        float dens = clamp((base - (1.0 - c)) / max(c, 0.12), 0.0, 1.0);
        if (detail && dens > 0.0 && dens < 0.75) {
          float fine = textureLod(uNoise3D, q0 * 3.17 + wind * 3.0 + 0.37, lod).g * 0.68
            + textureLod(uNoise3D, q0.zxy * 7.3 + wind.zxy * 7.0 + 0.11, lod).g * 0.32;
          dens = max(0.0, dens - (1.0 - fine) * 0.56 * (1.0 - dens));
        }
        return dens;
      }

      // Flat stratus deck at ridge height: wide, even, lightly eroded.
      float deckShape(vec3 p, float w, float lod, bool detail) {
        float hN = clamp((p.y - uDeckBase) / (uDeckTop - uDeckBase), 0.0, 1.0);
        float prof = smoothstep(0.0, 0.24, hN) * (1.0 - smoothstep(0.58, 1.0, hN));
        float cov = smoothstep(1.0 - uDeckCov, 1.20 - uDeckCov, w);
        float c = cov * prof;
        if (c <= 0.002) return 0.0;
        vec3 q0 = p * vec3(1.0 / 5300.0, 1.0 / 1500.0, 1.0 / 5300.0);
        vec3 wind = vec3(uWindB.x * 5.0, 0.0, uWindB.y * 5.0);
        float base = textureLod(uNoise3D, q0 + wind, lod).r;
        float dens = mix(c, clamp((base - (1.0 - c)) / max(c, 0.18), 0.0, 1.0), 0.58);
        if (detail && dens > 0.0 && dens < 0.6) {
          float fine = textureLod(uNoise3D, q0 * 4.3 + wind * 4.0 + 0.21, lod).g;
          dens = max(0.0, dens - (1.0 - fine) * 0.34 * (1.0 - dens));
        }
        return dens;
      }

      float shapeOf(bool deck, vec3 p, float w, float lod, bool detail) {
        return deck ? deckShape(p, w, lod, detail) : cuShape(p, w, lod, detail);
      }

      void marchLayer(vec3 d, bool deck, float tStop, float jitter, float phase, inout vec4 res, inout float tHit) {
        float base = deck ? uDeckBase : uCuBase;
        float top = deck ? uDeckTop : uCuTop;
        vec3 ro = uCamPos;
        float t0;
        float t1;
        if (abs(d.y) < 1e-4) {
          if (ro.y < base || ro.y > top) return;
          t0 = 0.0;
          t1 = 16000.0;
        } else {
          float a = (base - ro.y) / d.y;
          float b = (top - ro.y) / d.y;
          t0 = max(min(a, b), 0.0);
          t1 = max(a, b);
          if (t1 <= 0.0) return;
        }
        if (t0 > 70000.0 || t0 >= tStop) return;
        // Inside a thin layer a near-horizontal ray runs through it for kilometres and
        // paints an even band at eye level, so such rays are attenuated.
        float graze = 1.0;
        if (deck) {
          float inside = smoothstep(base - 120.0, base, ro.y) * (1.0 - smoothstep(top, top + 120.0, ro.y));
          graze = mix(1.0, smoothstep(0.012, 0.11, abs(d.y)), inside);
          if (graze <= 0.001) return;
        }
        t1 = min(min(t1, t0 + (deck ? 9000.0 : 7000.0)), tStop);
        // From above the layer is crossed almost vertically, so fewer steps are enough.
        bool looksDown = d.y < -0.08;
        int steps = deck ? (looksDown ? 3 : DECK_STEPS) : (looksDown ? 6 : CU_STEPS);
        float dt = max((t1 - t0) / float(steps), 1.0);
        float lod = clamp(log2(dt / 260.0), 0.0, 3.0);
        float t = t0 + dt * jitter;
        for (int i = 0; i < steps; i++) {
          vec3 p = ro + d * t;
          float soft = 1.0;
          if ((d.y < 0.0 || uOverlayOn > 0.5) && p.y < 5000.0 && insideMap(p.xz)) {
            float g = groundAt(p.xz);
            if (p.y < g) break;
            // The height map is coarse: near a slope the layer melts instead of being cut.
            soft = smoothstep(g + 20.0, g + 220.0, p.y);
          }
          float w = deck ? deckWeatherAt(p.xz, lod) : weatherAt(p.xz, lod);
          float de = shapeOf(deck, p, w, lod, true) * soft * graze;
          if (de > 0.005) {
            if (tHit < 0.0) tHit = t;
            float s1 = shapeOf(deck, p + uSunDir * 120.0, w, lod, false);
            float s2 = shapeOf(deck, p + uSunDir * 380.0, w, lod + 0.5, false);
            float s3 = looksDown ? s2 : shapeOf(deck, p + uSunDir * 900.0, w, lod + 1.0, false);
            float od = s1 * 1.0 + s2 * 1.8 + s3 * 2.6;
            float sunT = exp(-od) * 0.82 + exp(-od * 0.25) * 0.18;
            float powder = 1.0 - exp(-de * 5.0);
            float hN = clamp((p.y - base) / (top - base), 0.0, 1.0);
            vec3 amb = mix(uCloudAmbLo, uCloudAmbHi, smoothstep(0.0, 0.65, hN));
            vec3 L = uCloudSun * sunT * (0.46 + 0.42 * phase) * mix(0.72, 1.0, powder) + amb;
            float ts = exp(-de * dt * (deck ? 0.0062 : 0.0044));
            res.rgb += res.a * L * (1.0 - ts);
            res.a *= ts;
            if (res.a < 0.03) return;
          }
          t += dt;
        }
      }

      void main() {
        vec4 v = uInvProj * vec4(vNdc, 1.0, 1.0);
        vec3 d = normalize(mat3(uCamWorld) * (v.xyz / v.w));
        vec4 res = vec4(0.0, 0.0, 0.0, 1.0);
        if (d.y >= 0.0 || uOverlayOn > 0.5) {
          ivec2 px = ivec2(gl_FragCoord.xy) & 1;
          float jitter = (px.y == 0 ? (px.x == 0 ? 0.125 : 0.625) : (px.x == 0 ? 0.875 : 0.375));
          float sunCos = dot(d, uSunDir);
          float phase = min(mix(hg(sunCos, -0.2), hg(sunCos, 0.74), 0.5) * 12.566371, 4.0);
          float tHit = -1.0;
          float tStop = 1e7;
          if (uOverlayOn > 0.5) {
            // A mountain between the camera and the layer hides the cloud behind it.
            float tTop;
            if (d.y < 0.0) {
              float layerTop = uCamPos.y > uCuTop ? uCuTop : (uCamPos.y > uDeckTop ? uDeckTop : uCamPos.y);
              tTop = min((layerTop - uCamPos.y) / d.y, 40000.0);
            } else {
              tTop = d.y > 1e-3 ? min(max(5000.0 - uCamPos.y, 0.0) / d.y, 40000.0) : 40000.0;
            }
            for (int i = 1; i <= 6 && tTop > 1.0; i++) {
              float tp = tTop * float(i) / 6.0;
              vec3 pp = uCamPos + d * tp;
              if (insideMap(pp.xz) && pp.y < groundAt(pp.xz)) {
                tStop = tp;
                break;
              }
            }
          }
          if (d.y < 0.0) {
            marchLayer(d, false, tStop, jitter, phase, res, tHit);
            if (res.a > 0.03) marchLayer(d, true, tStop, jitter, phase, res, tHit);
          } else {
            marchLayer(d, true, tStop, jitter, phase, res, tHit);
            if (res.a > 0.03) marchLayer(d, false, tStop, jitter, phase, res, tHit);
          }
          if (tHit > 0.0) {
            // Distant clouds dissolve into the horizon haze.
            float fade = exp(-tHit / mix(38000.0, 90000.0, uStorm)) * (1.0 - smoothstep(46000.0, 70000.0, tHit));
            res = vec4(res.rgb * fade, mix(1.0, res.a, fade));
          }
        }
        gl_FragColor = res;
      }
`,FI=`
  vec4 bicubicClouds(vec2 uv) {
    vec2 st = uv / uCloudTexel - 0.5;
    vec2 i = floor(st);
    vec2 f = st - i;
    vec2 f2 = f * f;
    vec2 f3 = f2 * f;
    vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
    vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
    vec2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
    vec2 w3 = f3 / 6.0;
    vec2 g0 = w0 + w1;
    vec2 g1 = w2 + w3;
    vec2 p0 = (i + w1 / g0 - 0.5) * uCloudTexel;
    vec2 p1 = (i + 1.0 + w3 / g1 + 0.5) * uCloudTexel;
    return (texture2D(uCloudTex, vec2(p0.x, p0.y)) * g0.x
      + texture2D(uCloudTex, vec2(p1.x, p0.y)) * g1.x) * g0.y
      + (texture2D(uCloudTex, vec2(p0.x, p1.y)) * g0.x
      + texture2D(uCloudTex, vec2(p1.x, p1.y)) * g1.x) * g1.y;
  }
`,II=3,LI=640,RI=64,zI=100,BI=4,VI=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,HI=`
  uniform sampler2D uSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec2 o = uTexel * 0.5;
    gl_FragColor = (texture2D(uSrc, vUv + o) + texture2D(uSrc, vUv - o)
      + texture2D(uSrc, vUv + vec2(o.x, -o.y)) + texture2D(uSrc, vUv + vec2(-o.x, o.y))) * 0.25;
  }
`,UI=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,WI=`
  uniform float uNdcZ;
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, uNdcZ, 1.0);
  }
`,GI=`
  uniform sampler2D uCloudTex;
  uniform vec2 uCloudTexel;
  varying vec2 vUv;
  ${FI}
  void main() {
    vec4 quick = texture2D(uCloudTex, vUv);
    if (quick.a > 0.975 && quick.g < 0.02) discard;
    // Bicubic filtering matters only at cloud edges; one tap is enough inside.
    gl_FragColor = (quick.a > 0.86 || quick.a < 0.10) ? quick : bicubicClouds(vUv);
  }
`,KI=[`uSunDir`,`uCamPos`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uCloudCov`,`uStorm`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uOverlayOn`,`uSpan`,`uHasHeight`,`uHeightTex`,`uWindA`,`uWindB`,`uNoise2D`,`uNoise3D`],qI=(e,t,n)=>new st({depthTest:!1,depthWrite:!1,blending:0,uniforms:e,vertexShader:t,fragmentShader:n});function JI(e,t){let n=new st({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:204,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uCloudTex:t.uCloudTex,uCloudTexel:t.uCloudTexel,uNdcZ:{value:.99}},vertexShader:WI,fragmentShader:GI}),r=new Et(e,n);return r.frustumCulled=!1,r.renderOrder=2.5,r.visible=!1,r}function YI(e,t){let n=new xt(4,4,{type:Ge,format:Qt,minFilter:St,magFilter:St,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),r=n.clone();e.uCloudTex.value=r.texture;let i={uInvProj:{value:new K},uCamWorld:{value:new K}};for(let t of KI)i[t]=e[t];let a=qI(i,UI,PI),o=qI({uSrc:{value:n.texture},uTexel:e.uCloudTexel},VI,HI),s=new wt(2,2),c=e=>{let t=new Et(s,e);t.frustumCulled=!1;let n=new Ft;return n.add(t),n},l=c(a),u=c(o),d=new Nt(-1,1,1,-1,0,1),f=JI(s,e);t.add(f);let p=null,m=null,h=new rt,g=new K,_=new q;t.onBeforeRender=(e,n,r)=>{p=e,r.isPerspectiveCamera&&_.setFromMatrixPosition(r.matrixWorld).distanceToSquared(t.position)<BI&&(m=r)};let v=()=>{p.getDrawingBufferSize(h);let t=Math.max(RI,Math.min(LI,Math.ceil(h.x/II))),i=Math.max(RI,Math.round(t*h.y/Math.max(1,h.x)));(n.width!==t||n.height!==i)&&(n.setSize(t,i),r.setSize(t,i)),e.uCloudTexel.value.set(1/t,1/i)},y=()=>{m.updateMatrixWorld(),i.uInvProj.value.copy(m.projectionMatrixInverse),i.uCamWorld.value.copy(m.matrixWorld),g.extractRotation(m.matrixWorldInverse.copy(m.matrixWorld).invert()),e.uCloudVP.value.multiplyMatrices(m.projectionMatrix,g);let t=m.projectionMatrix.elements;f.material.uniforms.uNdcZ.value=(t[10]*-100+t[14])/zI};return{overlay:f,render:()=>{if(!p||!m)return;v(),y();let t=p.getRenderTarget(),i=p.autoClear;p.autoClear=!1,p.setRenderTarget(n),p.render(l,d),p.setRenderTarget(r),p.render(u,d),p.setRenderTarget(t),p.autoClear=i,e.uHasClouds.value=1}}}var XI=`
      uniform vec3 uSunDir, uSunColor, uHorizon, uFogColor, uLowColor;
      uniform vec3 uCloudSun, uCloudAmbHi, uCamPos, uFarGround, uMistColor;
      uniform float uSunAz, uCirrus, uStorm, uStarVis, uHasClouds, uOverlayOn, uAltMix, uDip, uFogDensity, uMistAmt;
      uniform vec2 uWindC, uCloudTexel;
      uniform mat4 uCloudVP;
      uniform sampler2D uRayLut, uMieLut, uRayLutHi, uMieLutHi, uNoise2D, uCloudTex;
      varying vec3 vRayDir;
${lm}

      const float PI = 3.14159265;
      const float EARTH_R = 6360000.0;
      const float DIP_LO = ${pe(he).toFixed(6)};
      const float DIP_HI = ${pe(Oe).toFixed(6)};
      const mat2 ROT_B = mat2(0.28, 0.96, -0.96, 0.28);

      float hg(float c, float g) {
        float g2 = g * g;
        return (1.0 - g2) / (12.566371 * pow(max(1e-4, 1.0 + g2 - 2.0 * g * c), 1.5));
      }

      vec2 lutUV(vec3 d, float dip) {
        float el = asin(clamp(d.y, -1.0, 1.0));
        float a = atan(d.x, -d.z) - uSunAz;
        a = abs(mod(a + PI, 2.0 * PI) - PI) / PI;
        vec2 uv = vec2(a, sqrt(clamp((el + dip) / (0.5 * PI + dip), 0.0, 1.0)));
        return (uv * 63.0 + 0.5) / 64.0;
      }

      ${FI}

      vec4 sampleClouds(vec3 d) {
        if (uHasClouds < 0.5) return vec4(0.0, 0.0, 0.0, 1.0);
        vec4 c = uCloudVP * vec4(d, 0.0);
        if (c.w <= 0.0) return vec4(0.0, 0.0, 0.0, 1.0);
        return bicubicClouds(c.xy / c.w * 0.5 + 0.5);
      }

      // Kungey Ala-Too: a wall beyond the lake, about 62 km north. Height includes Earth's
      // curvature: a thin band from the base, while from high up it drops below the view.
      vec4 kungeyRidge(vec3 d, vec3 aerial, vec3 haze) {
        float denom = d.z + 0.245 * d.x;
        if (denom > -0.05 || uStorm > 0.5) return vec4(0.0);
        float tW = (-62000.0 - (uCamPos.z + 0.245 * uCamPos.x)) / denom;
        if (tW <= 0.0 || tW > 260000.0) return vec4(0.0);
        vec3 p = uCamPos + d * tW;
        float rayH = p.y + tW * tW / (2.0 * 7420000.0);
        if (rayH > 5200.0 || rayH < 1200.0) return vec4(0.0);
        float n = texture2D(uNoise2D, vec2(p.x / 91000.0, 0.37)).r * 0.60
          + texture2D(uNoise2D, vec2(p.x / 23000.0, 0.71)).r * 0.28
          + texture2D(uNoise2D, vec2(p.x / 7300.0, 0.13)).g * 0.12;
        float teeth = 1.0 - abs(2.0 * texture2D(uNoise2D, vec2(p.x / 11800.0, 0.53)).g - 1.0);
        float crest = 2900.0 + 1450.0 * n + 460.0 * teeth + 420.0 * (1.0 - smoothstep(-110000.0, -20000.0, p.x));
        float aa = max(tW * 0.0009, 10.0);
        float m = 1.0 - smoothstep(crest - aa, crest + aa, rayH);
        if (m <= 0.0) return vec4(0.0);
        float up = clamp((rayH - 2100.0) / max(crest - 2100.0, 1.0), 0.0, 1.0);
        float streak = texture2D(uNoise2D, vec2(p.x / 2600.0, rayH / 2100.0)).g;
        vec3 snow = uFarGround * mix(0.86, 1.06, streak);
        vec3 ridge = mix(haze, mix(snow, aerial, 0.30), smoothstep(0.30, 0.82, up));
        ridge = mix(ridge, haze, uAltMix * 0.6);
        return vec4(ridge, m * (1.0 - 0.35 * uAltMix));
      }

      vec3 starField(vec3 d) {
        vec3 q = d * 170.0;
        vec3 c = floor(q);
        vec3 h = fract(c * vec3(0.1031, 0.1030, 0.0973));
        h += dot(h, h.yzx + 33.33);
        vec3 r = fract((h.xxy + h.yzz) * h.zyx);
        if (r.x < 0.93) return vec3(0.0);
        float dist = length(q - (c + 0.25 + r.yzx * 0.5));
        float core = 1.0 - smoothstep(0.0, 0.12, dist);
        float bright = pow(r.y, 5.0);
        return mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.86, 0.70), r.z) * core * (0.22 + 2.1 * bright);
      }

      void main() {
        vec3 d = normalize(vRayDir);
        float sunCos = clamp(dot(d, uSunDir), -1.0, 1.0);
        float sunAng = acos(sunCos);
        float clearSky = 1.0 - uStorm * 0.88;

        // Same formula as the far terrain, so the mountains do not detach from the horizon.
        float sunScatter = pow(max(0.0, sunCos), 4.0) * (1.0 - uStorm * 0.9);
        vec3 aerial = mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter);

        // Over the distant snowy plain the horizon line is lighter than clear sky.
        vec3 horizonCol = mix(aerial, uLowColor, 0.7);

        // The true horizon from camera height lies below zero by the angle uDip.
        float hy = d.y + uDip;

        vec3 col;
        if (hy <= 0.0) {
          // Ground past the far terrain ring: same fog as the mesh.
          float hg0 = max(uCamPos.y - ${we.toFixed(1)}, 1.0);
          float disc = max(d.y * d.y - 2.0 * hg0 / EARTH_R, 0.0);
          float tg = EARTH_R * (-d.y - sqrt(disc));
          float gf = aerialHaze(tg, uCamPos.y, ${we.toFixed(1)}, uFogDensity, HAZE_MAX);
          col = mix(mix(uFarGround, aerial, gf), uMistColor, uMistAmt);
          col = mix(horizonCol, col, smoothstep(0.0, 0.03, -hy));
        } else {
          vec2 uv = lutUV(d, DIP_LO);
          vec3 ray = texture2D(uRayLut, uv).rgb;
          vec3 mie = texture2D(uMieLut, uv).rgb;
          if (uAltMix > 0.001) {
            vec2 uvH = lutUV(d, DIP_HI);
            ray = mix(ray, texture2D(uRayLutHi, uvH).rgb, uAltMix);
            mie = mix(mie, texture2D(uMieLutHi, uvH).rgb, uAltMix);
          }
          col = ray + mie * hg(sunCos, 0.76) * clearSky;
          if (uStorm > 0.0) {
            col = mix(col, uHorizon * mix(1.12, 0.92, pow(max(d.y, 0.0), 0.6)), uStorm * 0.94);
          }
          if (uStarVis > 0.001) {
            float skyLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
            col += starField(d) * uStarVis * (1.0 - smoothstep(0.015, 0.11, skyLum)) * smoothstep(0.04, 0.28, d.y);
          }

          float mieMid = exp(-sunAng * 10.5);
          float mieCore = exp(-sunAng * 38.0);
          float sunDisk = (1.0 - smoothstep(0.011, 0.022, sunAng)) * 0.85 + exp(-sunAng * sunAng * 6800.0);
          col += uSunColor * (0.16 * mieMid + 1.0 * mieCore) * clearSky;
          col += mix(uSunColor, vec3(1.0, 0.99, 0.96), 0.55) * 4.4 * sunDisk * clearSky * (1.0 - uStorm * 0.92);

          // From above the haze band is thinner: the observer is already over it.
          float hz = 1.0 - smoothstep(0.0, mix(0.12, 0.05, uAltMix), hy);
          col = mix(col, horizonCol, hz * hz);

          // Cirrus: a thin fibrous veil at about 9.4 km.
          if (d.y > 0.03 && uCirrus > 0.001) {
            vec2 pc = uCamPos.xz + d.xz * (9400.0 - uCamPos.y) / max(d.y, 0.04);
            float warp = texture2D(uNoise2D, pc / 71000.0 + uWindC).r;
            vec2 qc = ROT_B * pc + vec2(warp * 9000.0, (warp - 0.5) * 3400.0);
            float patchy = smoothstep(0.47, 0.70, texture2D(uNoise2D, pc / 43000.0 - uWindC).r);
            float fib = texture2D(uNoise2D, qc * vec2(1.0 / 38000.0, 1.0 / 12500.0) + uWindC * 2.0).g;
            float fine = texture2D(uNoise2D, qc * vec2(1.0 / 6900.0, 1.0 / 2100.0) - uWindC).g;
            float thr = mix(0.60, 0.46, uCirrus);
            float ca = patchy * smoothstep(thr, thr + 0.26, fib * 0.56 + fine * 0.44) * smoothstep(0.04, 0.30, d.y);
            vec3 cirrusCol = uCloudAmbHi * 1.1 + uCloudSun * (0.34 + 0.55 * pow(max(0.0, sunCos), 6.0));
            col = mix(col, cirrusCol, ca * mix(0.26, 0.34, uStorm));
          }

        }

        if (abs(hy) < 0.09) {
          vec4 kg = kungeyRidge(d, aerial, horizonCol);
          col = mix(col, kg.rgb, kg.a);
        }

        // Above the lower layer all clouds are drawn by the overlay, on top of the terrain.
        if (d.y >= 0.0 && uOverlayOn < 0.5) {
          vec4 cu = sampleClouds(d);
          col = col * cu.a + cu.rgb;
        }

        gl_FragColor = vec4(col, 1.0);
      }
`;function ZI(e,t=192){let n=e?.meta?.outerHalfSpan;if(!n||typeof e.sampleRawDEM!=`function`)return null;let r=new Uint16Array(t*t);for(let i=0;i<t;i++){let a=-n+2*n*(i+.5)/t;for(let o=0;o<t;o++){let s=-n+2*n*(o+.5)/t;r[i*t+o]=$t.toHalfFloat(e.sampleRawDEM(s,a).elev)}}let i=new Xt(r,t,t,ut,Ge);return i.minFilter=i.magFilter=St,i.wrapS=i.wrapT=At,i.unpackAlignment=2,i.needsUpdate=!0,{tex:i,span:n}}function QI(e,t){let n=OI(7999973),r=new Float32Array(4096);for(let e=0;e<r.length;e++)r[e]=n();let i=e=>e*e*(3-2*e),a=e=>(e%64+64)%64,o=(e,t)=>{let n=Math.floor(e),o=Math.floor(t),s=i(e-n),c=i(t-o),l=(e,t)=>r[a(t)*64+a(e)];return(l(n,o)*(1-s)+l(n+1,o)*s)*(1-c)+(l(n,o+1)*(1-s)+l(n+1,o+1)*s)*c},s=(e,t)=>{let n=0,r=.56,i=e,a=t;for(let e=0;e<4;e++){n+=(1-Math.abs(2*o(i,a)-1))*r,r*=.5;let e=i*1.62-a*1.18+3.1;a=i*1.18+a*1.62-1.7,i=e}return n},c=Ht.smoothstep,l=25921,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l),p=new Float32Array(l);for(let n=0,r=0;n<=160;n++){let i=-4e4+n*500;for(let n=0;n<=160;n++,r++){let a=-4e4+n*500,l=Math.max(Math.abs(a)-t,Math.abs(i)-t,0),d=e.sampleRawDEM(Math.max(-t+1,Math.min(t-1,a)),Math.max(-t+1,Math.min(t-1,i))).elev,m=c(i+.46*a+3e3,-6e3,4e3),h=c(-i,3e4,4e4)*350,g=d+(1650+o(a/5200,i/5200)*130+h+m*(1350+2050*s(a/9e3,i/9e3))-d)*c(l,0,7e3),_=0;if(a<-23e3){let e=-17800-.18*(a+23800),t=-22700+.42*(a+23800);_=c(Math.min(i-t,e-i),-300,500),g+=(we-g)*_}p[r]=g-(l<1?25:0),f[r]=_*c(l,0,9e3),u[r*3]=a,u[r*3+1]=p[r],u[r*3+2]=i}}let m=(e,t)=>p[Math.max(0,Math.min(160,t))*161+Math.max(0,Math.min(160,e))];for(let e=0,t=0;e<=160;e++)for(let n=0;n<=160;n++,t++){let r=(m(n+1,e)-m(n-1,e))/1e3,i=(m(n,e+1)-m(n,e-1))/1e3,a=1/Math.sqrt(r*r+i*i+1);d[t*3]=-r*a,d[t*3+1]=a,d[t*3+2]=-i*a}let h=t-350,g=[];for(let e=0;e<160;e++)for(let t=0;t<160;t++){let n=-4e4+t*500,r=-4e4+e*500;if(n>=-h&&n+500<=h&&r>=-h&&r+500<=h)continue;let i=e*161+t,a=i+1,o=i+160+1,s=o+1;g.push(i,o,a,a,o,s)}let _=new Ut;_.setAttribute(`position`,new Tt(u,3)),_.setAttribute(`normal`,new Tt(d,3)),_.setAttribute(`aLake`,new Tt(f,1)),_.setIndex(new Tt(new Uint16Array(g),1));let v={uSunDir:{value:new q(.4,.5,.5)},uSunColor:{value:new G(1,1,1)},uShadow:{value:new G(.3,.45,.75)},uBounce:{value:new G(.4,.5,.7)},uFog:{value:new G(.42,.57,.7)},uZenith:{value:new G(.03,.06,.15)},uCamPos:{value:new q},uSunI:{value:2},uFill:{value:.6},uFogD:{value:46e-6},uAlt:{value:1900},uDens:{value:.4},uTwilight:{value:0},uStorm:{value:0}},y=new st({uniforms:v,vertexShader:`
      attribute float aLake;
      varying vec3 vW;
      varying vec3 vN;
      varying float vLake;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vN = normal;
        vLake = aLake;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir, uSunColor, uShadow, uBounce, uFog, uZenith, uCamPos;
      uniform float uSunI, uFill, uFogD, uAlt, uDens, uTwilight, uStorm;
      varying vec3 vW;
      varying vec3 vN;
      varying float vLake;
      void main() {
        vec3 N = normalize(vN);
        float rock = smoothstep(0.16, 0.34, 1.0 - N.y);
        vec3 albedo = mix(vec3(0.92, 0.94, 0.97), vec3(0.30, 0.29, 0.30), rock);
        float direct = max(0.0, dot(N, uSunDir)) * mix(1.0, 0.45, uStorm);
        float sky = clamp(0.42 + 0.58 * N.y, 0.16, 1.0);
        vec3 fill = mix(uBounce * 0.64, uShadow, sky) * uFill * 0.85;
        vec3 col = albedo * (uSunColor * uSunI * direct + fill);
        // Issyk-Kul reflects the sky and does not freeze.
        col = mix(col, mix(vec3(0.035, 0.11, 0.20), uZenith * 2.2 + uFog * 0.16, 0.5), vLake);

        vec3 toCam = uCamPos - vW;
        float dist = length(toCam);
        float distFog = clamp(1.0 - exp(-dist * uFogD * (1.0 + 0.25 * max(0.0, (2500.0 - vW.y) / 1500.0))), 0.0, 0.94);
        float scatter = pow(max(0.0, dot(-toCam / dist, uSunDir)), 4.0) * (1.0 - uStorm * 0.9);
        col = mix(col, mix(uFog, mix(uFog, uSunColor * 1.08, 0.52), scatter), distFog);
        if (vW.y < uAlt + 260.0) {
          float band = 1.0 - smoothstep(uAlt - 180.0, uAlt + 260.0, vW.y);
          float amt = clamp(band * uDens * 0.82 * mix(1.0, 0.56, uTwilight) * smoothstep(140.0, 900.0, dist), 0.0, 0.9);
          vec3 mist = mix(uShadow * 1.15, vec3(0.94, 0.96, 0.99) * (0.55 + 0.45 * uSunColor), 0.62);
          col = mix(col, mist, amt);
        }
        // Alpha 0.55 marks this as world for the sun shafts and motion blur.
        gl_FragColor = vec4(col, 0.55);
      }
    `}),b=new Et(_,y);return b.frustumCulled=!1,{mesh:b,uniforms:v}}var $I=52e3,eL=24e3,tL=4500,nL=6e3,rL=`
  varying vec3 vLayerPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vLayerPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,iL=`
  uniform vec3 uSunDir, uSunColor, uShadowColor, uFogColor, uCamPos;
  uniform float uDensity, uTwilight, uAlt, uSpan, uLandmarks;
  uniform vec2 uWindA, uWindB;
  uniform sampler2D uHeightTex, uNoise2D;
  varying vec3 vLayerPos;

  const mat2 TILE_TURN = mat2(0.8, -0.6, 0.6, 0.8);

  float mistAt(vec2 xz) {
    float broad = texture2D(uNoise2D, xz / 15700.0 + uWindA).r;
    float fine = texture2D(uNoise2D, TILE_TURN * xz / 5300.0 + uWindB).r;
    return broad * 0.64 + fine * 0.36;
  }

  void main() {
    vec2 xz = vLayerPos.xz;
    // The layer thins out where there is little air under it, so its edge on a slope stays soft.
    float ground = texture2D(uHeightTex, xz / (2.0 * uSpan) + 0.5).r;
    float soft = smoothstep(15.0, 170.0, uAlt - ground);
    if (soft <= 0.002) discard;

    float range = length(xz - uCamPos.xz);
    float belowCamera = smoothstep(80.0, 380.0, uCamPos.y - vLayerPos.y);
    float rangeFade = smoothstep(550.0, 2600.0, range) * (1.0 - smoothstep(19000.0, 25500.0, range));
    float here = mistAt(xz);
    float towardSun = mistAt(xz + normalize(uSunDir.xz + vec2(1e-4)) * 420.0);
    float billow = smoothstep(mix(0.30, 0.40, uTwilight), 0.74, here);
    float lit = clamp((here - towardSun) * 3.4 + 0.62, 0.0, 1.0);

    // Matches the valley fog in the terrain shader.
    vec3 bright = mix(uShadowColor * 1.15, vec3(0.94, 0.96, 0.99) * (0.55 + 0.45 * uSunColor), 0.62);
    vec3 color = mix(mix(uShadowColor * 1.05, uFogColor, 0.45), bright * 1.06, lit);

    // Toward Issyk-Kul the haze is denser and more even.
    float lake = uLandmarks * (1.0 - smoothstep(5000.0, 25000.0, length(xz - vec2(-20000.0, -22000.0))));
    color = mix(color, uFogColor, lake * 0.45);

    if (uTwilight > 0.02 && uLandmarks > 0.5) {
      // Warm street light from Karakol town under the evening mist.
      float townDist = length(xz - vec2(-6970.0, -10150.0));
      float halo = exp(-townDist * townDist / 3.2e6);
      color += vec3(1.0, 0.36, 0.05) * halo * uTwilight * (0.22 + 0.34 * (1.0 - billow));
    }
    float cover = mix(billow, 0.55 + billow * 0.45, lake);
    float alpha = cover * uDensity * mix(1.0, 0.56, uTwilight) * rangeFade * belowCamera * soft * 0.74;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(color, alpha);
  }
`,aL=e=>e-Math.floor(e);function oL(e,t){let n={uSunDir:{value:new q(0,1,0)},uSunColor:{value:new G},uShadowColor:{value:new G},uFogColor:{value:new G},uCamPos:{value:new q},uDensity:{value:0},uTwilight:{value:0},uAlt:{value:0},uLandmarks:{value:+!!I.localLandmarks},uSpan:{value:e?e.span:eL},uHeightTex:{value:e?e.tex:null},uNoise2D:{value:t},uWindA:{value:new rt},uWindB:{value:new rt}},r=new st({...sw,side:2,uniforms:n,vertexShader:rL,fragmentShader:iL}),i=new wt($I,$I);i.rotateX(-Math.PI/2);let a=new Et(i,r);return a.renderOrder=2,a.visible=!!e,{mesh:a,update:(e,t,i,o,s)=>{a.position.y=t.valleyCloudAlt,n.uSunDir.value.copy(i),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor);let c=1-Ht.smoothstep(e.y,tL,nL);n.uDensity.value=t.valleyCloudDensity*c,r.visible=c>.001,n.uAlt.value=t.valleyCloudAlt,n.uTwilight.value=o,n.uCamPos.value.copy(e),n.uWindA.value.set(aL(s*26e-5),aL(s*11e-5)),n.uWindB.value.set(aL(s*-47e-5),aL(s*19e-5))}}}var sL=42e3,cL=[48,32],lL=50,uL=64,dL=24e3,fL=3e3,pL=[.3,.4,.6],mL={alpenglow:1,morning:.18},hL=`
  varying vec3 vRayDir;
  void main() {
    vRayDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,gL=new G,_L=new G,vL=e=>e-Math.floor(e);function yL(){let e=new Xt(new Uint16Array(16384),uL,uL,Qt,Ge);return e.minFilter=e.magFilter=St,e.wrapS=e.wrapT=At,e}function bL(e,t,n,r){let i=e=>({value:e}),a={uRayLut:i(r.ray),uMieLut:i(r.mie),uRayLutHi:i(r.rayHigh),uMieLutHi:i(r.mieHigh),uNoise2D:i(t),uNoise3D:i(n),uHeightTex:i(e?e.tex:null),uHasHeight:i(+!!e),uSpan:i(e?e.span:dL),uCloudTex:i(null),uCloudVP:i(new K),uCloudTexel:i(new rt(1/640,1/480)),uSunDir:i(new q(0,1,0)),uCamPos:i(new q)};for(let e of[`uSunColor`,`uHorizon`,`uFogColor`,`uLowColor`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uFarGround`,`uMistColor`])a[e]=i(new G);for(let e of[`uWindA`,`uWindB`,`uWindC`])a[e]=i(new rt);for(let e of[`uSunAz`,`uCloudCov`,`uCirrus`,`uStorm`,`uStarVis`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uAltMix`,`uDip`,`uFogDensity`,`uMistAmt`,`uHasClouds`,`uOverlayOn`])a[e]=i(0);return a}function xL(e,t,n,r,i,a){e.uSunDir.value.copy(r),e.uSunAz.value=Math.atan2(r.x,-r.z),e.uSunColor.value.copy(n.sunColor),e.uHorizon.value.copy(n.skyHorizon),e.uFogColor.value.copy(n.fogColor),e.uCamPos.value.copy(t),e.uStorm.value=i,e.uCloudCov.value=i?.8:.3+n.cloudCoverage*.62,e.uCirrus.value=n.cirrusAmount,e.uStarVis.value=n.starVisibility,e.uCuBase.value=n.cloudBase,e.uCuTop.value=n.cloudTop,e.uDeckBase.value=n.deckBase,e.uDeckTop.value=n.deckTop,e.uDeckCov.value=n.deckCoverage,e.uAltMix.value=Ht.smoothstep(t.y,fL,Oe),e.uDip.value=pe(t.y),e.uFogDensity.value=n.fogDensity,e.uWindA.value.set(vL(a*31e-5),vL(a*12e-5)),e.uWindB.value.set(vL(a*53e-5),vL(a*-21e-5)),e.uWindC.value.set(vL(a*17e-5),vL(a*6e-5))}function SL(e,t,n,r,i){let a=t.sunColor,o=gL.copy(t.shadowSkyColor).multiplyScalar(1.15).lerp(_L.setRGB(.94*(.55+.45*a.r),.96*(.55+.45*a.g),.99*(.55+.45*a.b)),.62);e.uLowColor.value.copy(t.fogColor).lerp(o,.55*t.valleyCloudDensity+.3),e.uMistColor.value.copy(o),e.uMistAmt.value=Math.min(.9,t.valleyCloudDensity*.82*(1-.44*i)),e.uFarGround.value.copy(a).multiplyScalar(t.sunIntensity*Math.max(0,n.y)*(r?.45:1)).add(_L.copy(t.shadowSkyColor).multiplyScalar(t.shadowFillStrength*.85)).multiplyScalar(.92)}function CL(e,t,n){let r=Ht.smoothstep(t.elDeg,-5,1);if(e.uCloudSun.value.copy(t.sunColor).multiplyScalar(t.sunIntensity*(n?.16:.98)*r),n){e.uCloudAmbHi.value.copy(t.skyHorizon).multiplyScalar(1.02),e.uCloudAmbLo.value.copy(t.skyHorizon).multiplyScalar(.6);return}let i=t.atmo?t.atmo.ambient:pL;e.uCloudAmbHi.value.setRGB(i[0],i[1],i[2]).multiplyScalar(1.35).lerp(t.skyHorizon,.34),e.uCloudAmbLo.value.copy(e.uCloudAmbHi.value).multiplyScalar(.62).lerp(t.groundBounceColor,.26)}function wL(e,t,n,r,i,a){let o=e.uniforms;e.mesh.position.y=-n.valleyCloudAlt,o.uSunDir.value.copy(r),o.uSunColor.value.copy(n.sunColor),o.uShadow.value.copy(n.shadowSkyColor),o.uBounce.value.copy(n.groundBounceColor),o.uFog.value.copy(n.fogColor),o.uZenith.value.copy(n.skyZenith),o.uCamPos.value.copy(t),o.uSunI.value=n.sunIntensity,o.uFill.value=n.shadowFillStrength,o.uFogD.value=n.fogDensity,o.uAlt.value=n.valleyCloudAlt,o.uDens.value=n.valleyCloudDensity,o.uTwilight.value=a,o.uStorm.value=i}function TL(e=null){let t={ray:yL(),mie:yL(),rayHigh:yL(),mieHigh:yL()},n=NI(),r=ZI(e),i=bL(r,n,MI(),t),a=new Et(new at(sL,cL[0],cL[1]),new st({side:1,depthWrite:!1,depthTest:!0,uniforms:i,vertexShader:hL,fragmentShader:XI}));a.frustumCulled=!1,a.renderOrder=lL;let o=YI(i,a),s=oL(r,n),c=r&&(I.localLandmarks||!e.far)?QI(e,r.span):null;c&&s.mesh.add(c.mesh);let l=null,u=e=>{if(e&&e!==l){t.ray.image.data=e.rayData,t.mie.image.data=e.mieData,t.rayHigh.image.data=e.rayDataHi,t.mieHigh.image.data=e.mieDataHi;for(let e of Object.values(t))e.needsUpdate=!0;l=e}};return{skyMesh:a,valleyCloudMesh:s.mesh,update(e,t,n,r){a.position.copy(e),u(t.atmo);let l=+(t.id===`storm`),d=mL[t.id]??0;xL(i,e,t,n,l,r),o.overlay.visible=e.y>Math.min(i.uDeckBase.value,i.uCuBase.value),i.uOverlayOn.value=+!!o.overlay.visible,SL(i,t,n,l,d),CL(i,t,l),s.update(e,t,n,d,r),c&&wL(c,e,t,n,l,d),o.render()}}}var EL=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,DL=.00145,OL=.0018,kL=1.45,AL=3,jL=`
  uniform sampler2D uPrev;
  uniform vec2 uSegA0, uSegA1, uSegB0, uSegB1;
  uniform float uTwin;
  uniform float uRadius;
  uniform float uDepth;
  uniform float uBerm;
  uniform float uGlint;
  uniform float uBermSkew;
  varying vec2 vUv;

  // x trench, y berm, z glint for one ski segment.
  vec3 skiProfile(vec2 p, vec2 a, vec2 b) {
    vec2 axis = b - a;
    float axisLen2 = dot(axis, axis);
    bool isPoint = axisLen2 <= 1e-10;
    float along = isPoint ? 0.0 : clamp(dot(p - a, axis) / axisLen2, 0.0, 1.0);
    vec2 away = p - (a + axis * along);
    float dist = length(away);
    vec2 dir = isPoint ? vec2(0.0, 1.0) : axis / sqrt(axisLen2);
    float side = dot(away, vec2(-dir.y, dir.x));

    float feather = max(uRadius * 0.48, ${DL});
    float trench = (1.0 - smoothstep(max(0.0, uRadius - feather * 0.75), uRadius + feather, dist)) * uDepth;

    float bermWidth = max(uRadius * 0.72, ${OL});
    float bermT = (dist - (uRadius + feather * ${kL})) / bermWidth;
    // A skidding ski throws more snow to its outer side.
    float thrown = clamp(1.0 + sign(side) * uBermSkew * 0.72, 0.40, 1.72);
    float outside = smoothstep(max(0.0, uRadius - feather * 0.5), uRadius + feather * 0.5, dist);
    float berm = exp(-bermT * bermT) * uBerm * thrown * outside;

    float glint = (1.0 - smoothstep(max(0.0, uRadius * 0.15), uRadius + feather * 0.5, dist)) * uGlint;
    return vec3(trench, berm, glint);
  }

  void main() {
    vec4 prev = texture2D(uPrev, vUv);
    vec3 mark = skiProfile(vUv, uSegA0, uSegA1);
    if (uTwin > 0.5) {
      vec3 other = skiProfile(vUv, uSegB0, uSegB1);
      // The rib between two parallel skis takes snow from both sides.
      float rib = max(mark.y, other.y) + min(mark.y, other.y) * 0.35;
      mark = vec3(max(mark.x, other.x), clamp(rib, 0.0, 1.0), max(mark.z, other.z));
    }
    float trench = max(prev.r, mark.x);
    // A trench removes the berm under it. Tied to depth, so repeat stamps of one area change nothing.
    float berm = clamp(max(prev.g, mark.y) * (1.0 - smoothstep(0.004, 0.05, trench)), 0.0, 1.0);
    gl_FragColor = vec4(trench, berm, max(prev.b, mark.z), max(prev.a, max(trench, berm)));
  }
`,ML=`
  uniform sampler2D uPrev;
  uniform vec2 uShift;
  uniform float uFade;
  varying vec2 vUv;
  const float BORDER = 0.002;
  void main() {
    vec2 src = vUv + uShift;
    if (min(src.x, src.y) < BORDER || max(src.x, src.y) > 1.0 - BORDER) {
      gl_FragColor = vec4(0.0);
      return;
    }
    vec4 texel = texture2D(uPrev, src);
    gl_FragColor = vec4(max(texel.rgb - uFade, vec3(0.0)), texel.a);
  }
`,NL=`
  uniform sampler2D uPrev;
  varying vec2 vUv;
  void main() { gl_FragColor = texture2D(uPrev, vUv); }
`;function PL(e,t,n){let r=new st({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:EL,fragmentShader:e}),i=new Et(n,r);i.frustumCulled=!1;let a=new Ft;return a.add(i),{scene:a,uniforms:t}}function FL(e){let t=Math.max(e*.48,DL),n=Math.max(e*.72,OL);return e+t*kL+n*AL}function IL(){let e=new wt(2,2);return{stamp:PL(jL,{uPrev:{value:null},uSegA0:{value:new rt},uSegA1:{value:new rt},uSegB0:{value:new rt},uSegB1:{value:new rt},uTwin:{value:0},uRadius:{value:.002},uDepth:{value:.85},uBerm:{value:.72},uGlint:{value:.65},uBermSkew:{value:0}},e),scroll:PL(ML,{uPrev:{value:null},uShift:{value:new rt},uFade:{value:0}},e),copy:PL(NL,{uPrev:{value:null}},e),camera:new Nt(-1,1,1,-1,0,1)}}var LL=7,RL=48,zL=.36,BL=.42,VL=1.4,HL=.5,UL=1e-5,WL=.02,GL={minFilter:St,magFilter:St,format:Qt,type:yt,depthBuffer:!1,stencilBuffer:!1},KL=class{constructor(e,t,n){this.span=e,this.res=t,this.recenterM=n,this.originX=0,this.originZ=0,this.front=new xt(t,t,GL),this.back=new xt(t,t,GL)}clear(e,t,n){this.originX=t,this.originZ=n;for(let t of[this.front,this.back])t.scissorTest=!1,e.setRenderTarget(t),e.clear(!0,!1,!1)}toUv(e,t,n){return n.set((e-this.originX)/this.span+.5,(t-this.originZ)/this.span+.5)}follow(e,t,n,r,i){let a=n-this.originX,o=r-this.originZ,s=i>UL;if(Math.hypot(a,o)<this.recenterM&&!s)return;let c=this.span/this.res,l=Math.round(a/c)*c,u=Math.round(o/c)*c;if(l===0&&u===0&&!s)return;this.originX+=l,this.originZ+=u;let{scene:d,uniforms:f}=t.scroll;f.uPrev.value=this.front.texture,f.uShift.value.set(l/this.span,u/this.span),f.uFade.value=i,this.back.scissorTest=!1,e.setRenderTarget(this.back),e.render(d,t.camera),[this.front,this.back]=[this.back,this.front]}stamp(e,t,n,r){let i=this.pixelBox(n,FL(r));if(!i)return;let{stamp:a,copy:o,camera:s}=t;a.uniforms.uPrev.value=this.front.texture,this.back.scissor.set(i.x,i.y,i.w,i.h),this.back.scissorTest=!0,e.setRenderTarget(this.back),e.render(a.scene,s),o.uniforms.uPrev.value=this.back.texture,this.front.scissor.set(i.x,i.y,i.w,i.h),this.front.scissorTest=!0,e.setRenderTarget(this.front),e.render(o.scene,s),this.front.scissorTest=!1,this.back.scissorTest=!1}pixelBox(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),i=Math.max(i,t.x),r=Math.min(r,t.y),a=Math.max(a,t.y);let o=Math.max(0,Math.floor((n-t)*this.res)-1),s=Math.max(0,Math.floor((r-t)*this.res)-1),c=Math.min(this.res,Math.ceil((i+t)*this.res)+1),l=Math.min(this.res,Math.ceil((a+t)*this.res)+1);return c<=o||l<=s?null:{x:o,y:s,w:c-o,h:l-s}}},qL=class{constructor(e,t=64,n=1536,r=360,i=1024){this.renderer=e,this.worldSpan=t,this.res=n,this.macroSpan=r,this.macroRes=i,this.initialized=!1,this.near=new KL(t,n,LL),this.macro=new KL(r,i,RL),this.passes=IL()}get texture(){return this.near.front.texture}get macroTexture(){return this.macro.front.texture}get originX(){return this.near.originX}get originZ(){return this.near.originZ}get macroOriginX(){return this.macro.originX}get macroOriginZ(){return this.macro.originZ}reset(e,t){this.initialized=!0;let n=this.renderer.getRenderTarget();this.renderer.setClearColor(0,0),this.near.clear(this.renderer,e,t),this.macro.clear(this.renderer,e,t),this.renderer.setRenderTarget(n)}recenterIfNeeded(e,t,n=0){if(!this.initialized){this.reset(e,t);return}let r=this.renderer.getRenderTarget();this.near.follow(this.renderer,this.passes,e,t,n),this.macro.follow(this.renderer,this.passes,e,t,n*HL),this.renderer.setRenderTarget(r)}stampTwinSkis(e,t,n,r,i,a,o,s=.65,c=0){if(!this.initialized)return;let l=Math.max(i*VL,zL);this.drawStamp(this.near,[e,t,n,r],i,a,o,s,c),this.drawStamp(this.macro,[e,t,n,r],l,a,o*.92,s*.85,c)}stampPoleDimple(e,t,n=.14,r=.58){this.initialized&&this.stampCapsule(e,t,e+WL,t+WL,n,r,r*.72,.25,0,!1)}stampCapsule(e,t,n,r,i,a,o,s=.6,c=0,l=!0){if(!this.initialized)return;let u=[[e,t],[n,r]];if(this.drawStamp(this.near,u,i,a,o,s,c),l){let e=Math.max(i,BL);this.drawStamp(this.macro,u,e,a,o*.85,s,c)}}drawStamp(e,t,n,r,i,a,o){let s=this.passes.stamp.uniforms,c=[s.uSegA0.value,s.uSegA1.value,s.uSegB0.value,s.uSegB1.value];t.forEach((t,n)=>e.toUv(t[0],t[1],c[n])),s.uTwin.value=+(t.length===4);let l=n/e.span;s.uRadius.value=Math.max(l,5e-4),s.uDepth.value=r,s.uBerm.value=i,s.uGlint.value=a,s.uBermSkew.value=o;let u=this.renderer.getRenderTarget();e.stamp(this.renderer,this.passes,c.slice(0,t.length),s.uRadius.value),this.renderer.setRenderTarget(u)}},JL=150,YL=24,XL=.2,ZL=5,QL=3,$L=6,eR=10,tR=.08,nR=45,rR=8,iR=6,aR=22,oR=7,sR={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},cR=`Лесная тропа`;function lR(e){let t=new Float32Array(e.length);for(let n=1;n<e.length;n++)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return{points:e,arcs:t,length:t[t.length-1]}}function uR(e,t){let{points:n,arcs:r}=e,i=Math.max(0,Math.min(e.length,t)),a=0;for(;a<r.length-2&&r[a+1]<i;)a++;let o=Math.max(1e-6,r[a+1]-r[a]),s=(i-r[a])/o;return{x:n[a][0]+(n[a+1][0]-n[a][0])*s,z:n[a][1]+(n[a+1][1]-n[a][1])*s}}function dR(e,t,n){let r=uR(e,t),i=uR(e,t-oR),a=uR(e,t+oR),o=a.x-i.x,s=a.z-i.z,c=Math.max(1e-6,Math.hypot(o,s));return{x:r.x,z:r.z,tx:o/c,tz:s/c,half:n,arc:t}}function fR(e){let t=Hr?Hr[String(e.id)]:void 0;return t?Math.max(rR,t/2+iR):aR}function pR(e,t){let n=Math.min(YL,e.length*XL),r=e.length-Math.min(eR,e.length*tR),i=Math.max(1,Math.round((r-n)/nR)),a=[];for(let o=0;o<=i;o++)a.push(dR(e,n+(r-n)*o/i,t));return a}function mR(e,t){let n=uR(e,t),r=uR(e,t+oR);return{x:n.x,z:n.z,yaw:Math.atan2(r.x-n.x,-(r.z-n.z))}}function hR(e,t){let n=e.gates[0].arc-$L;for(let r=ZL;r<=n;r+=QL){let n=mR(e.axis,r);if(t(n.x,n.z))return n}return e.spawn}function gR(e,t){return e.name?e.name:t?cR:sR[e.difficulty]||`Трасса`}function _R(e){let t=new Map;for(let n of e)t.has(n.label)||t.set(n.label,[]),t.get(n.label).push(n);for(let[e,n]of t)n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id),n.forEach((t,r)=>{t.name=n.length>1?`${e} ${r+1}`:e})}function vR(e,t=0){let n=[];for(let r of e.pistes){let e=lR(r.points);if(!r.name&&e.length<JL||t&&r.points[0][2]-r.points[r.points.length-1][2]<t)continue;let i=Ur(r),a=fR(r);n.push({id:r.id,piste:r,label:gR(r,i),name:``,difficulty:r.difficulty,secret:i,length:e.length,drop:r.points[0][2]-r.points[r.points.length-1][2],topElev:r.points[0][2],axis:e,half:a,gates:pR(e,a),spawn:mR(e,Math.min(ZL,e.length*.04))})}return _R(n),n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id)}var yR=3e3,bR=1,xR=20,SR=10,CR=25,wR=256,TR=90,ER=2,DR=20,OR=1e3,kR=2e4,AR=Math.PI*2,jR=(e,t,n)=>Math.min(n,Math.max(t,e)),MR=e=>e<<1^e>>31,NR=e=>e>>>1^-(e&1);function PR(e){let t=new Uint8Array(e),n=0;return{varint(e){let r=e>>>0;for(;r>127;)t[n++]=r&127|128,r>>>=7;t[n++]=r},signed(e){this.varint(MR(e))},done:()=>t.slice(0,n)}}function FR(e){let t=0;return{varint(){let n=0;for(let r=0;r<35;r+=7){if(t>=e.length)throw RangeError(`ghost: truncated`);let i=e[t++];if(n|=(i&127)<<r,i<128)return n>>>0}throw RangeError(`ghost: bad number`)},signed(){return NR(this.varint())},atEnd:()=>t===e.length,get offset(){return t}}}var IR=e=>((e+wR/2)%wR+wR)%wR-wR/2;function LR(e){let t=PR(32+e.count*5*5);t.varint(bR),t.varint(e.hz),t.varint(Math.round(jR(e.leadMs,0,OR))),t.varint(e.count);let n=0,r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<e.count;l++){let u=l*5,d=Math.round(e.data[u]*xR),f=Math.round(e.data[u+1]*xR),p=Math.round(jR(e.data[u+2],0,CR)*SR),m=Math.round(e.data[u+3]/AR*wR),h=Math.round(jR(e.data[u+4],-90,TR));t.signed(d-n-i),t.signed(f-r-a),t.signed(p-o),t.signed(IR(m-s)),t.signed(h-c),i=d-n,a=f-r,n=d,r=f,o=p,s=m,c=h}return t.done()}function RR(e){if(!e||e.length>24e3)return null;try{let t=FR(e);if(t.varint()!==bR)return null;let n=t.varint(),r=t.varint(),i=t.varint();if(n<ER||n>DR||r>OR||i<2||i>3e3)return null;let a=new Float32Array(i*5),o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i;e++){c+=t.signed(),l+=t.signed(),o+=c,s+=l,u+=t.signed(),d+=t.signed(),f+=t.signed();let n=e*5;if(a[n]=o/xR,a[n+1]=s/xR,a[n+2]=u/SR,a[n+3]=d/wR*AR,a[n+4]=f,Math.abs(a[n])>kR||Math.abs(a[n+1])>kR||a[n+2]<0||a[n+2]>CR||Math.abs(f)>TR)return null}return t.atEnd()?{hz:n,leadMs:r,count:i,data:a}:null}catch{return null}}function zR(e){let t=``;for(let n=0;n<e.length;n+=4096)t+=String.fromCharCode(...e.subarray(n,n+4096));return btoa(t).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replace(/=+$/,``)}function BR(e){if(typeof e!=`string`||!/^[A-Za-z0-9_-]*$/.test(e))return null;try{let t=atob(e.replaceAll(`-`,`+`).replaceAll(`_`,`/`)),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}catch{return null}}function VR(e,t){return(e?.courses||[]).map(e=>({id:e.id,name:e.name,difficulty:e.difficulty,authored:!0,points:e.points.map(([e,n])=>[e,n,t.sampleHeight(e,n)])}))}function HR(e,t){return vR({pistes:VR(e,t)},0)}var UR=4,WR=2.5,GR=.045,KR=.8,qR=.55,JR=1.5,YR=new G(`#1fae9f`),XR=new G(`#e0432b`);function ZR(){let e=new Mt(GR,GR,WR,6).toNonIndexed();e.translate(0,WR/2,0);let t=new Pt(KR,qR,.02).toNonIndexed();t.translate(KR/2,WR-qR/2,0);for(let n of[e,t])n.deleteAttribute(`uv`);let n=rn([e,t]);return e.dispose(),t.dispose(),n}function QR(e){let t=b(new Wt({color:16777215})),n=new it(ZR(),t,UR);n.name=`course_gates`,n.frustumCulled=!1,n.visible=!1,n.count=0,n.setColorAt(0,YR);let r=new K,i=new q,a=new W,o=new q(1,1,1),s=new q(0,1,0),c=null,l=0,u=(t,c,u)=>{let d=Math.max(1,t.half-JR),f=t.x-t.tz*c*d,p=t.z+t.tx*c*d;i.set(f,e.sampleHeight(f,p)-.05,p),a.setFromAxisAngle(s,Math.atan2(-t.tz,t.tx)+(c>0?Math.PI:0)),n.setMatrixAt(l,r.compose(i,a,o)),n.setColorAt(l,u),l++},d=(e,t)=>{u(e,1,t),u(e,-1,t)};return{mesh:n,show(e){e!==c&&(c=e,l=0,e&&(d(e.gates[0],YR),d(e.gates[e.gates.length-1],XR)),n.count=l,n.visible=l>0,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))},hide(){n.visible=!1,c=null}}}var $R=new G(.32,.95,.88),ez=.82,tz=1.6,nz=5,rz=.55,iz=.9,az=Math.PI/180,oz=new q(0,1,0);function sz(e,t,n,r,i,a,o){let s=new q(e,t,n),c=new q(r,i,a).clone().sub(s),l=new Ot(o,c.length(),2,7);return l.applyQuaternion(new W().setFromUnitVectors(oz,c.clone().normalize())),l.translate((e+r)/2,(t+i)/2,(n+a)/2),l}function cz(e,t,n){let r=new Pt(e,.035,t);return r.translate(n,.03,-.06),r}function lz(e){return[e(1),e(-1)]}function uz(){let e=new at(.135,10,8);return e.translate(0,1.58,-.13),[e,sz(0,.96,.02,0,1.36,-.08,.17),...lz(e=>sz(e*.14,.09,.02,e*.14,.52,-.14,.075)),...lz(e=>sz(e*.14,.52,-.14,e*.11,.94,.03,.095)),...lz(e=>sz(e*.26,1.34,-.07,e*.34,1.06,-.2,.06)),...lz(e=>sz(e*.34,1.06,-.2,e*.31,.98,-.46,.05))]}function dz(e){let t=e?[cz(.27,1.56,0)]:[cz(.09,1.72,.14),cz(.09,1.72,-.14),...lz(e=>sz(e*.31,.98,-.46,e*.36,.06,-.3,.012))],n=[...uz(),...t].map(e=>e.index?e.toNonIndexed():e);for(let e of n)e.deleteAttribute(`uv`);let r=rn(n);return n.forEach(e=>e.dispose()),r}function fz(){return new st({...sw,uniforms:{uColor:{value:$R},uOpacity:{value:ez}},vertexShader:`
      varying vec3 vNormalView;
      varying vec3 vToEye;
      void main() {
        vec4 viewPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalMatrix * normal;
        vToEye = -viewPos.xyz;
        gl_Position = projectionMatrix * viewPos;
      }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec3 vNormalView;
      varying vec3 vToEye;
      void main() {
        float facing = abs(dot(normalize(vNormalView), normalize(vToEye)));
        float rim = pow(1.0 - facing, 2.0);
        gl_FragColor = vec4(uColor * (0.9 + 1.6 * rim), uOpacity * (0.46 + 0.5 * rim));
      }`})}function pz(e){let t=new It;t.name=`ghost_rider`,t.visible=!1,t.rotation.order=`YXZ`;let n={ski:dz(!1),board:dz(!0)},r=fz(),i=new Wt({colorWrite:!1}),a=new Et(n.ski,i),o=new Et(n.ski,r);return a.renderOrder=20,o.renderOrder=21,a.frustumCulled=!1,o.frustumCulled=!1,t.add(a,o),{group:t,get visible(){return t.visible},hide(){t.visible=!1},show(i,s,c){let l=n[s]||n.ski;o.geometry!==l&&(o.geometry=l,a.geometry=l);let u=e.sampleHeight(i.x,i.z),d=Math.sin(i.yaw)*iz,f=-Math.cos(i.yaw)*iz,p=e.sampleHeight(i.x+d,i.z+f),m=e.sampleHeight(i.x-d,i.z-f);t.position.set(i.x,u+i.height,i.z),t.rotation.set(Math.atan2(p-m,iz*2),-i.yaw,-i.edge*az*rz);let h=Ht.smoothstep(t.position.distanceTo(c),tz,nz);r.uniforms.uOpacity.value=ez*h,t.visible=h>.01}}}var mz=`skisim_ghost_v1_`,hz=`skisim_ghost_index_v1`,gz=125e4,_z=(e,t)=>`${mz}${e}_${t}`;function vz(){try{let e=JSON.parse(window.localStorage?.getItem(hz)||`{}`);return e&&typeof e==`object`?e:{}}catch{return{}}}function yz(){let e=vz(),t=()=>{try{window.localStorage?.setItem(hz,JSON.stringify(e))}catch{}},n=()=>Object.values(e).reduce((e,t)=>e+(t?.size||0),0),r=t=>{let n=null;for(let[r,i]of Object.entries(e))r!==t&&(!n||i.at<e[n].at)&&(n=r);if(!n)return!1;try{window.localStorage?.removeItem(n)}catch{}return delete e[n],!0};return{save(i,a,o){let s=_z(i,a),c=zR(LR(o));for(delete e[s];n()+c.length>gz&&r(s););for(;;)try{window.localStorage?.setItem(s,c);break}catch{if(!r(s))return t(),0}return e[s]={size:c.length,at:Date.now()},t(),c.length},load(e,t){try{let n=window.localStorage?.getItem(_z(e,t));return n?RR(BR(n)):null}catch{return null}},size:(t,n)=>e[_z(t,n)]?.size??0,usedChars:n}}function bz(){let e=yR,t=new Float32Array(e*5),n=new Float64Array(e),r=0;return{get total(){return r},push(i,a,o,s,c,l){let u=r%e,d=u*5;t[d]=a,t[d+1]=o,t[d+2]=s,t[d+3]=c,t[d+4]=l,n[u]=i,r++},cut(i,a){let o=r-i;if(o<2||o>e)return null;let s=new Float32Array(o*5);for(let n=0;n<o;n++){let r=(i+n)%e*5;s.set(t.subarray(r,r+5),n*5)}return{hz:15,leadMs:Math.max(0,(n[i%e]-a)*1e3),count:o,data:s}}}}var xz=`skisim_progress_v1${I.storageSuffix}`,Sz=1e3,Cz=36e5,wz=[`ski`,`board`],Tz=e=>Number.isInteger(e)&&e>=Sz&&e<=Cz;function Ez(){try{let e=window.localStorage?.getItem(xz);return e?JSON.parse(e):null}catch{return null}}function Dz(e,t){let n={best:{},done:new Set,found:new Set};if(!e||typeof e!=`object`)return n;for(let[r,i]of Object.entries(e.best||{})){if(!t.has(Number(r))||!i||typeof i!=`object`)continue;let e={};for(let t of wz)Tz(i[t])&&(e[t]=i[t]);Object.keys(e).length&&(n.best[r]=e)}for(let r of Array.isArray(e.done)?e.done:[])t.has(r)&&n.done.add(r);for(let r of Array.isArray(e.found)?e.found:[])t.has(r)&&n.found.add(r);return n}function Oz(e){let t=Dz(Ez(),new Set(e.map(e=>e.id))),n=()=>{try{window.localStorage?.setItem(xz,JSON.stringify({best:t.best,done:[...t.done],found:[...t.found]}))}catch{}};return{bestMs:(e,n)=>t.best[e]?.[n]??null,isDone:e=>t.done.has(e),isFound:e=>t.found.has(e),submit(e,r,i){let a=t.best[e]?.[r]??null,o=Tz(i)&&(a===null||i<a);return o&&(t.best[e]={...t.best[e],[r]:i}),t.done.add(e),t.found.add(e),n(),{previous:a,improved:o}},markFound(e){return!t.found.has(e)&&(t.found.add(e),n(),!0)},counts(){let n=e.filter(e=>!e.secret&&!e.piste?.authored),r=e.filter(e=>e.secret&&!e.piste?.authored);return{done:n.filter(e=>t.done.has(e.id)).length,total:n.length,foundSecrets:r.filter(e=>t.found.has(e.id)).length,totalSecrets:r.length}}}}function kz(e){let t=Math.round(e/10),n=Math.floor(t/6e3),r=Math.floor(t/100)%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)},${String(t%100).padStart(2,`0`)}`}function Az(e){let t=Math.round(Math.abs(e)/10),n=`${Math.floor(t/100)},${String(t%100).padStart(2,`0`)}`;return`${e<0?`−`:`+`}${n}`}var jz=8,Mz=25,Nz=60,Pz=8,Fz=`missed`,Iz=`stopped`,Lz=`discipline`;function Rz(e,t,n,r,i){let a=(t-e.x)*e.tx+(n-e.z)*e.tz,o=(r-e.x)*e.tx+(i-e.z)*e.tz;if(!(a<0&&o>=0))return-1;let s=-a/(o-a),c=t+(r-t)*s-e.x,l=n+(i-n)*s-e.z;return Math.abs(c*-e.tz+l*e.tx)<=e.half?s:-1}function zz(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.max(0,Math.min(1,((n-e.x)*i+(r-e.z)*a)/Math.max(1e-6,i*i+a*a)));return Math.hypot(n-e.x-i*o,r-e.z-a*o)}function Bz(e){let t=[],n=[],r=!1,i=0,a=0,o=0,s=(e,r)=>{let[i]=t.splice(e,1);n.push({type:`abort`,attempt:i,reason:r})},c=(e,r,c,l,u)=>{let d=t[e],{gates:f}=d.course;if(d.discipline!==u)return s(e,Lz);let p=Rz(f[d.next],i,a,r,c);if(p>=0)d.next++,d.lastGateT=l,d.next===f.length&&(t.splice(e,1),n.push({type:`finish`,attempt:d,seconds:o+(l-o)*p-d.t0}));else{if(d.next+1<f.length&&Rz(f[d.next+1],i,a,r,c)>=0)return s(e,Fz);if(zz(f[d.next-1],f[d.next],r,c)>d.course.half+Mz)return s(e,`off`);if(l-d.lastGateT>Nz)return s(e,Iz)}},l=(r,s,c,l)=>{for(let u of e){if(t.length>=jz)return;let e=Rz(u.gates[0],i,a,r,s);if(e<0||t.some(e=>e.course===u))continue;let d={course:u,discipline:l,t0:o+(c-o)*e,next:1,lastGateT:c};t.push(d),n.push({type:`start`,attempt:d})}};return{events:n,attempts:t,sample(e,n,s,u){if(r&&Math.hypot(e-i,n-a)>Pz&&this.cancelAll(`off`),r){for(let r=t.length-1;r>=0;r--)c(r,e,n,s,u);l(e,n,s,u)}r=!0,i=e,a=n,o=s},cancelAll(e){for(let n=t.length-1;n>=0;n--)s(n,e);r=!1},leading(){let e=null;for(let n of t){let t=(n.next-1)/(n.course.gates.length-1),r=e?(e.next-1)/(e.course.gates.length-1):-1;(t>r||t===r&&n.course.length>e.course.length)&&(e=n)}return e}}}var Vz=1.5;function Hz(e,t){let n=e.terrainData.meta.resort,r=[...n?vR(n,I.minCourseDropM):[],...HR(e.sceneDoc,e.terrainData)],i=new Map(r.map(e=>[e.id,e])),a=Oz(r),o=Bz(r);bz();let s=yz(),c=pz(e.terrainData),l={x:0,z:0,height:0,yaw:0,edge:0,done:!1},u=QR(e.terrainData);e.scene.add(c.group,u.mesh);let d=new Set,f=null,p=null,m=()=>e.gear.discipline===`board`?`board`:`ski`,h=()=>{p&&(Object.assign(e.gear,p.ownGear),p=null,t(),window.location.hash.startsWith(`#vyzov=`)&&window.history.replaceState(null,``,window.location.pathname+window.location.search))},g=(t,n)=>{let r=e.physics.colliderGrid;r.seek(t,n);for(let e=r.next();e>=0;e=r.next()){let i=r.at(e);if(Math.hypot(t-i.x,n-i.z)<i.r+Vz)return!1}return!0};return{courses:r,timed:!1,records:a,byId:i,discipline:m,subscribe:e=>d.add(e),get target(){return f},setTarget(e){p&&p.course!==e&&h(),f=e},spawnFor:e=>hR(e,g),get challenge(){return p},endChallenge:h,acceptChallenge(e){return null},challengeLink(e){return null},onStep(){},cancelRun(){o.cancelAll(null),o.events.length=0},isSecretHidden:e=>!1,mapProgress(){return{hidden:new Set,done:new Set,counts:null}},updateGhost(){u.hide(),c.hide()},forgetTarget(){f=null,h()},readout(){return{active:!1,finish:null,armed:null}},previewFinish(t,n,r){i.get(t),m(),e.simTime},debugState(){let e=o.leading();return{attempts:o.attempts.map(e=>({id:e.course.id,next:e.next,gates:e.course.gates.length})),leading:e?e.course.id:null,target:f?f.id:null,finishCount:0,lastFinish:null,challenge:p?{id:p.course.id,ms:p.ms,discipline:p.discipline,samples:p.ghost.count}:null,ghost:{visible:c.visible,samples:e?.ghost?.count??0,atX:c.visible?+l.x.toFixed(2):null,atZ:c.visible?+l.z.toFixed(2):null,storedChars:s.usedChars(),thisCourseChars:0},counts:a.counts()}}}}var Uz=2,Wz=420;function Gz(e,t){let n=new Float32Array((e+1)*(e+1)*3);for(let r=0,i=0;r<=e;r++)for(let a=0;a<=e;a++)n[i++]=t(a),n[i++]=0,n[i++]=t(r);return n}function Kz(e,t){let n=[],r=e+1;for(let i=0;i<e;i++)for(let a=0;a<e;a++){if(!t(a,i))continue;let e=i*r+a,o=e+r;n.push(e,o,e+1,e+1,o,o+1)}return n}function qz(e,t){let n=new Ut;return n.setAttribute(`position`,new Tt(e,3)),n.setIndex(t),n}function Jz(e,t){let n=e/2,r=e/4-Uz;return qz(Gz(e,e=>e-n),Kz(e,(e,i)=>!t||Math.abs(e-n+.5)>=r||Math.abs(i-n+.5)>=r))}function Yz(e,t){let n=2*Y/e,r=J-Wz-n,i=e=>-Y+(e+.5)*n,a=(e,t)=>Math.abs(i(e))>=r||Math.abs(i(t))>=r;return qz(Gz(e,e=>-Y+e*n),Kz(e,(e,n)=>t(a(e,n))))}function Xz(e){return Yz(e,e=>e)}function Zz(e){return Yz(e,e=>!e)}var Qz=720,$z=96,eB=18e3,tB=.985,nB=7/6*6371e3,rB=22e3;function iB(e){let t=e.size,n=2*e.halfSpan/(t-1),r=e.height;return(i,a)=>{let o=Math.min(t-1.001,Math.max(0,(i+e.halfSpan)/n)),s=Math.min(t-1.001,Math.max(0,(a+e.halfSpan)/n)),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*t+c,p=f+t;return(r[f]*(1-u)+r[f+1]*u)*(1-d)+(r[p]*(1-u)+r[p+1]*u)*d}}function aB(){let e=new Uint32Array(Qz*$z*6),t=0;for(let n=95;n>=0;n--)for(let r=0;r<Qz;r++){let i=n*721+r,a=i+1,o=i+Qz+1,s=o+1;e[t++]=i,e[t++]=a,e[t++]=o,e[t++]=o,e[t++]=a,e[t++]=s}return e}function oB(e){let t=iB(e),n=e.halfSpan*tB,r=2*e.halfSpan/(e.size-1),i=69937,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2);for(let i=0,c=0;i<=$z;i++){let l=eB*(n/eB)**+(i/$z),u=Math.max(0,l-rB)**2/(2*nB),d=Math.max(500,l*.01);for(let n=0;n<=Qz;n++,c++){let i=n/Qz*Math.PI*2,f=l*Math.cos(i),p=l*Math.sin(i);a.set([f,t(f,p)-u,p],c*3);let m=(t(f+d,p)-t(f-d,p))/(2*d),h=(t(f,p+d)-t(f,p-d))/(2*d),g=1/Math.sqrt(m*m+1+h*h);o.set([-m*g,g,-h*g],c*3),s.set([((f+e.halfSpan)/r+.5)/e.size,((p+e.halfSpan)/r+.5)/e.size],c*2)}}let c=new Ut;return c.setAttribute(`position`,new Tt(a,3)),c.setAttribute(`farNormal`,new Tt(o,3)),c.setAttribute(`farUv`,new Tt(s,2)),c.setIndex(new Tt(aB(),1)),c}var sB=`
  attribute vec3 farNormal;
  attribute vec2 farUv;
  varying vec2 vFarUv;
  varying vec3 vFarN;
  varying vec3 vFarPos;
  void main() {
    vFarUv = farUv;
    vFarN = farNormal;
    vFarPos = position;
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    clip.z = clip.w * 0.999999; // behind all map terrain, inside the far plane
    gl_Position = clip;
  }
`,cB=`
  precision highp float;
  uniform sampler2D uFarColor;
  uniform vec3 uCamPos, uSunDir, uSunColor, uShadowSkyColor, uFogColor, uSkyHorizon;
  uniform float uSunIntensity, uShadowFillStrength, uFogDensity, uStorm;
  varying vec2 vFarUv;
  varying vec3 vFarN;
  varying vec3 vFarPos;
${lm}
  void main() {
    vec3 N = normalize(vFarN);
    vec3 sunDir = normalize(uSunDir);
    vec3 toCam = uCamPos - vFarPos;
    float dist = length(toCam);
    float direct = max(0.0, dot(N, sunDir)) * (1.0 - uStorm * 0.68);
    vec3 light = uSunColor * uSunIntensity * direct + uShadowSkyColor * uShadowFillStrength * (0.42 + 0.58 * N.y);
    vec3 col = texture2D(uFarColor, vFarUv).rgb * light;
    // Same haze as the map up to its edge, thinner beyond it so ridges 60-130 km away still read.
    float hazeDist = dist < 26000.0 ? dist : 26000.0 + (dist - 26000.0) * 0.15;
    // The curvature drop is geometry, not lower air: haze reads the relief height, floored at the lake.
    float fog = aerialHaze(hazeDist, uCamPos.y, max(vFarPos.y, ${we.toFixed(1)}), uFogDensity, 0.90);
    float sunScatter = pow(max(0.0, dot(-toCam / dist, sunDir)), 4.0) * (1.0 - uStorm * 0.9);
    col = mix(col, mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter), fog);
    col = mix(col, uSkyHorizon, smoothstep(150000.0, 232000.0, length(vFarPos.xz)));
    gl_FragColor = vec4(col, 0.55); // world mask for post-processing
  }
`;function lB(e,t){let n=new st({depthWrite:!1,depthTest:!0,uniforms:{uFarColor:{value:e.color},uCamPos:t.uCamPos,uSunDir:t.uSunDir,uSunColor:t.uSunColor,uSunIntensity:t.uSunIntensity,uShadowSkyColor:t.uShadowSkyColor,uShadowFillStrength:t.uShadowFillStrength,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uSkyHorizon:t.uSkyHorizon,uStorm:t.uStorm},vertexShader:sB,fragmentShader:cB}),r=new Et(oB(e),n);return r.frustumCulled=!1,r.renderOrder=.5,r}var uB=Math.atan(Math.sqrt(jn))*180/Math.PI,dB=`
const float CROWN_FREQ = 0.30; // crowns per metre
const vec3 CROWN_DEEP = vec3(0.026, 0.040, 0.021);
const vec3 CROWN_LIT = vec3(0.058, 0.074, 0.032);
const float LITTER_RANGE_M = 90.0;
const float FAR_GAP_FROM = 0.34;   // how much of a far stand's noise reads as a gap between crowns
const float FAR_GAP_TO = 0.50;
const float FAR_CROWN_DARK = 0.82; // the painted mass matches the tone of the cones in front of it

// One spruce per jittered cell; density removes trees so a stand's edge thins into single crowns.
// Returns crown coverage and how far the shaded point leans toward the sun (-1..1).
vec2 crownField(vec2 p, vec2 sunXZ, float density) {
  vec2 corner = floor(p + 0.5);
  float best = 0.0;
  float side = 0.0;
  for (int j = -1; j <= 0; j++) {
    for (int i = -1; i <= 0; i++) {
      vec2 c = corner + vec2(float(i), float(j));
      vec2 id = mod(c, 256.0);
      if (hash12(id + vec2(0.37, 1.91)) > density) continue;
      vec2 jitter = vec2(hash12(id + vec2(5.13, 2.71)), hash12(id + vec2(9.77, 4.33)));
      vec2 rel = p - (c + 0.5 + (jitter - 0.5) * 0.72);
      float radius = 0.54 + 0.26 * jitter.y; // crowns overlap into a closed, uneven canopy
      float t = 1.0 - length(rel) / radius;
      if (t > best) {
        best = t;
        side = dot(rel / radius, sunXZ);
      }
    }
  }
  return vec2(smoothstep(0.0, 0.34, best), side);
}

// Beyond the core the channel also marks valley woods and orchards. Where far_plant.js grows no spruce, no stand is drawn.
float spruceGrowsHere(vec2 xz, float y, float slopeDeg) {
  float edge = max(abs(xz.x), abs(xz.y));
  if (edge <= CORE_HALF - 450.0) return 1.0;
  float band = smoothstep(${Mn.toFixed(1)}, ${Nn.toFixed(1)}, y)
    * (1.0 - smoothstep(${Pn.toFixed(1)}, ${Fn.toFixed(1)}, y))
    * (1.0 - smoothstep(${(uB-1).toFixed(1)}, ${(uB+1).toFixed(1)}, slopeDeg));
  return mix(1.0, band, smoothstep(CORE_HALF - 450.0, CORE_HALF - 30.0, edge));
}

vec3 paintForest(vec3 ground, Cover cover, float standCover, vec2 xz, float footprint, vec3 sunDir, vec4 broad, vec4 mid, out float canopy) {
  float crownPixels = footprint * CROWN_FREQ;
  float edgeNoise = ((mid.g - 0.5) * 0.9 + (broad.b - 0.5) * 0.7) * (1.0 - smoothstep(2.4, 9.0, crownPixels));
  float stand = standCover + edgeNoise * standCover * (1.0 - standCover) * 2.4;
  float groves = smoothstep(0.28, 0.72, broad.r * 0.55 + mid.r * 0.45);
  float density = smoothstep(0.30, 0.64, stand) * mix(0.90, 1.0, groves);
  float crowns = density * 0.82;
  float lean = 0.0;
  #ifndef TERRAIN_LOW
  float detail = 1.0 - smoothstep(0.30, 0.85, crownPixels);
  if (detail > 0.0) {
    const mat2 CROWN_ROT = mat2(0.848, 0.530, -0.530, 0.848);
    vec2 field = crownField(CROWN_ROT * xz * CROWN_FREQ, normalize(CROWN_ROT * sunDir.xz + vec2(1e-4)), density);
    crowns = mix(crowns, field.x, detail);
    lean = field.y * field.x * detail;
  }
  #endif
  // Warm olive tops over deep green shade; patchiness stands in for crowns too small to resolve.
  float warmth = clamp(groves * 0.55 + mid.b * 0.45 + lean * 0.35, 0.0, 1.0);
  vec3 crownColor = mix(CROWN_DEEP, CROWN_LIT, smoothstep(0.25, 0.85, warmth)) * (1.0 + lean * 0.55);
  vec3 understory = mix(ground, ground * vec3(0.17, 0.19, 0.20), density);
  // Past the last cones a stand is still separate crowns: dark clumps with snow showing between them.
  float unresolved = smoothstep(0.85, 2.4, crownPixels);
  #ifdef TERRAIN_LOW
    float mottle = mid.a * 0.62 + broad.g * 0.38;
  #else
    float mottle = noise4(xz * 0.083 + vec2(3.7, 1.9)).b * 0.55 + mid.a * 0.30 + broad.g * 0.15;
  #endif
  float gaps = unresolved * (1.0 - smoothstep(FAR_GAP_FROM, FAR_GAP_TO, mottle));
  crowns *= 1.0 - gaps * 0.62;
  understory = mix(understory, ground * 0.62, gaps);
  crownColor *= FAR_CROWN_DARK + unresolved * (mottle - 0.5) * 1.1 + (1.0 - unresolved) * (1.0 - FAR_CROWN_DARK);
  canopy = crowns * cover.forestFade;
  return mix(ground, mix(understory, crownColor, crowns), cover.forestFade);
}

const vec3 FLOOR_DUST = vec3(0.90, 0.875, 0.83); // what fallen needles and bark average to from afar

// Real trees reach this far from the camera on the whole map; past it the stand is painted.
const float FLOOR_FULL_M = 5200.0;
const float FLOOR_END_M = 6900.0;

// 1 where real trees replace the painted stand.
float forestFloorOn(vec2 xz) {
  #ifdef TERRAIN_OUTER
    return 0.0;
  #else
    return uForestFloor < 0.5 ? 0.0 : 1.0 - smoothstep(FLOOR_FULL_M, FLOOR_END_M, vDist);
  #endif
}

// Canopy share over this pixel. It stays continuous, because any threshold here would draw crown outlines on the snow.
float forestFloorShade(float forest, Piste piste, vec2 xz, vec4 broad, vec4 mid) {
  #ifdef TERRAIN_OUTER
    return 0.0;
  #else
    float wander = (mid.g - 0.5) * 0.9 + (broad.b - 0.5) * 0.7;
    #ifndef TERRAIN_LOW
      // Only the stand's edge pays for the extra lookup; it keeps the 10 m mask from reading as a cut-out.
      if (forest > 0.02 && forest < 0.98 && vDist < 900.0) wander += (noise4(xz * 0.13 + vec2(2.3, -6.1)).g - 0.5) * 1.1;
    #endif
    float share = canopyShare(xz, forest + wander * forest * (1.0 - forest) * 2.4);
    // The same wander keeps the cut along a run from reading as a ruled line.
    float overRun = canopyOverRun(piste.sdf + (mid.g - 0.5) * 3.0, piste.trail);
    return clamp(share * overRun * (0.90 + 0.20 * mid.a), 0.0, 1.0);
  #endif
}

#if !defined(TERRAIN_OUTER) && !defined(TERRAIN_LOW)
// One sliver per cell, kept inside the cell so a single lookup is enough.
// Cell sizes divide the 256 m wrap, so the pattern has no seam. Returns coverage and a colour pick.
vec2 sliver(vec2 p, float cellM, float salt, float density, float halfLen, float halfWidth, float bend, float aa) {
  vec2 g = p / cellM;
  vec2 id = floor(g);
  vec3 place = hash32(id + salt);
  if (place.z > density) return vec2(0.0);
  vec3 shape = hash32(id + salt + 7.31);
  vec2 local = (fract(g) - (0.3 + 0.4 * place.xy)) * cellM;
  float angle = shape.x * 6.2831853;
  float cs = cos(angle), sn = sin(angle);
  vec2 t = vec2(cs * local.x + sn * local.y, -sn * local.x + cs * local.y);
  float len = halfLen * (0.65 + 0.7 * shape.y);
  t.y += (shape.z - 0.5) * bend * t.x * t.x / len;
  float d = length(vec2(max(abs(t.x) - len, 0.0), t.y)) - halfWidth;
  return vec2((1.0 - smoothstep(-aa, aa, d)) * min(1.0, halfWidth * 2.0 / aa), shape.y);
}

void layOver(inout vec4 pile, vec3 color, float alpha) {
  pile.rgb = pile.rgb * (1.0 - alpha) + color * alpha;
  pile.a = pile.a * (1.0 - alpha) + alpha;
}

// Premultiplied litter colour: needles, bark crumbs, twigs, pale wood chips and cones.
vec4 forestLitter(vec2 xz, float amount, float footprint) {
  vec2 p = mod(xz, 256.0);
  float aa = max(footprint * 0.75, 0.0012);
  vec4 pile = vec4(0.0);
  vec2 s = sliver(p, 0.08, 1.3, amount * 0.80, 0.017, 0.0016, 0.2, aa);
  layOver(pile, mix(vec3(0.125, 0.086, 0.046), vec3(0.058, 0.070, 0.036), s.y), s.x * 0.90);
  s = sliver(p + vec2(0.04, 0.02), 0.08, 5.9, amount * 0.60, 0.015, 0.0014, 0.2, aa);
  layOver(pile, mix(vec3(0.160, 0.106, 0.054), vec3(0.078, 0.068, 0.040), s.y), s.x * 0.84);
  s = sliver(p, 0.32, 9.2, amount * 0.22, 0.016, 0.009, 0.3, aa);
  layOver(pile, mix(vec3(0.085, 0.056, 0.038), vec3(0.165, 0.102, 0.062), s.y), s.x * 0.9);
  s = sliver(p, 0.64, 13.7, amount * 0.16, 0.085, 0.0042, 0.28, aa);
  layOver(pile, mix(vec3(0.060, 0.042, 0.030), vec3(0.120, 0.082, 0.052), s.y), s.x * 0.92);
  if (vDist < 46.0) {
    s = sliver(p, 1.28, 21.1, amount * 0.16, 0.032, 0.012, 0.10, aa);
    layOver(pile, mix(vec3(0.46, 0.34, 0.20), vec3(0.62, 0.50, 0.32), s.y), s.x * 0.92);
    s = sliver(p, 2.56, 27.4, amount * 0.12, 0.042, 0.022, 0.0, aa);
    float scales = 0.72 + 0.28 * sin((p.x + p.y) * 210.0);
    layOver(pile, mix(vec3(0.105, 0.062, 0.036), vec3(0.205, 0.125, 0.070), s.y) * scales, s.x);
  }
  return pile;
}
#endif

// Litter covers forest snow and narrow paths; wide groomed runs are kept clean by the machines.
vec3 applyLitter(vec3 albedo, float forest, float trail, float pisteMask, float snow, vec2 xz, float footprint, vec4 mid) {
  #if defined(TERRAIN_OUTER) || defined(TERRAIN_LOW)
    return albedo;
  #else
    if (vDist > LITTER_RANGE_M) return albedo;
    // Litter gathers in drifts around the trunks rather than lying evenly over a clearing.
    float clumps = smoothstep(0.32, 0.60, noise4(xz * 0.19 + vec2(4.1, -2.6)).r);
    float underTrees = smoothstep(0.22, 0.62, forest + (mid.a - 0.5) * 0.42) * (1.0 - pisteMask) * clumps;
    float amount = max(underTrees, trail * 0.92 * (0.72 + 0.28 * clumps)) * snow * (1.0 - smoothstep(LITTER_RANGE_M * 0.55, LITTER_RANGE_M, vDist));
    if (amount < 0.02) return albedo;
    vec3 stained = mix(albedo, albedo * vec3(0.86, 0.82, 0.73), amount * (0.34 + 0.36 * mid.b));
    vec4 pile = forestLitter(xz, amount, footprint);
    return stained * (1.0 - pile.a) + pile.rgb;
  #endif
}
`,fB=`
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
// Snow in shade sees the sky and the sunlit snow around it, so it reads grey-blue instead of sky-blue.
const float SHADE_SKY_SATURATION = 0.90;
const float SNOW_BOUNCE = 0.175;

struct Shading {
  vec3 albedo, normal;
  float snow, bare, grass, canopy, ice, crust, crack, occlusion;
};

float cloudShadow(vec2 xz) {
  vec2 p = (xz - vec2(uTime * 22.0, uTime * 8.5)) * 0.00052;
  #ifdef TERRAIN_LOW
    float n = noise4(p).r;
  #else
    float n = noise4(p).r * 0.62 + noise4(p * 2.15 + vec2(7.3, -4.1)).g * 0.38;
  #endif
  return smoothstep(0.50, 0.78, n);
}

float sunVisibility(Site site, vec2 xz) {
  float clear = smoothstep(-0.020, 0.044, uSunElev - site.horizon);
  clear = mix(clear, 0.32, uStorm * 0.85);
  return clear * (1.0 - cloudShadow(xz) * uCloudShadowStrength * (1.0 - uStorm * 0.8));
}

vec3 ambientLight(Shading m, vec3 sunDir) {
  vec3 N = m.normal;
  float skyView = clamp(0.42 + 0.58 * N.y, 0.16, 1.0);
  vec3 sky = mix(uGroundBounceColor * 0.64, uShadowSkyColor, skyView) * uShadowFillStrength;
  float skyLuma = dot(sky, LUMA);
  vec3 snowSky = mix(vec3(skyLuma), sky, SHADE_SKY_SATURATION);
  vec3 bounce = uSunColor * uSunIntensity * max(sunDir.y, 0.0) * SNOW_BOUNCE * (1.0 - 0.55 * uTwilight) * (1.0 - uStorm * 0.7);
  vec3 canopySky = mix(vec3(skyLuma), sky, 0.35) * 0.74; // tree crowns shade each other and see less blue
  vec3 light = mix(mix(sky, canopySky, m.canopy), snowSky + bounce, m.snow);
  float fill = clamp(0.74 + 0.34 * dot(N, normalize(vec3(-sunDir.x, 0.72, -sunDir.z))), 0.52, 1.24);
  return light * m.occlusion * fill;
}

vec3 groundSpecular(Shading m, Marks marks, vec3 viewDir, vec3 sunDir, float sunVis, float NdotL) {
  vec3 N = m.normal;
  vec3 H = normalize(sunDir + viewDir);
  float NdotH = max(0.0, dot(N, H));
  float fresnel = pow(1.0 - max(0.0, dot(N, viewDir)), 3.6);
  float glaze = clamp(0.24 + m.crust * 0.58 + m.ice * 0.85 + marks.ice * 0.72 + marks.depth * 0.45, 0.0, 1.5);
  float forward = pow(max(0.0, dot(-viewDir, normalize(vec3(sunDir.x, -sunDir.y * 0.25, sunDir.z)))), 3.0);
  float wideLobe = pow(NdotH, mix(18.0, 10.0, m.crust * 0.5)) * (0.26 + 0.56 * m.crust + 0.35 * forward) * (0.35 + 0.65 * fresnel);
  float tightPower = mix(46.0, 132.0, clamp(m.ice + marks.ice * 0.75 + marks.depth * 0.35, 0.0, 1.0));
  float tightLobe = pow(NdotH, tightPower) * (0.28 + 0.72 * m.crust + 1.15 * m.ice + 1.05 * marks.ice + 0.65 * marks.berm);
  float sheen = fresnel * (0.16 + 0.36 * forward) * (0.28 + 0.72 * NdotL);
  float rockGlint = pow(NdotH, 32.0) * (0.16 + 0.18 * m.crack) * m.bare * (1.0 - m.grass * 0.8);
  vec3 tint = mix(uSunColor, vec3(0.96, 0.98, 1.04), 0.32);
  return tint * ((wideLobe * 0.72 + tightLobe * 0.85 + sheen) * m.snow * (0.65 + 0.35 * glaze) + rockGlint)
    * sunVis * uSunIntensity * 0.52 * (1.0 - uStorm * 0.82);
}

// Light scattered inside the snowpack shows at thin crests and in carved grooves.
vec3 snowScatter(Shading m, Marks marks, Site site, vec3 viewDir, vec3 sunDir, float sunVis) {
  float back = pow(clamp(dot(viewDir, -sunDir + m.normal * 0.42), 0.0, 1.0), 3.0);
  float rim = pow(1.0 - max(0.0, dot(m.normal, viewDir)), 3.2);
  float amount = m.snow * (0.28 + 0.72 * site.powder) * (0.35 + 0.65 * site.curvature + marks.depth * 1.45);
  vec3 tint = mix(vec3(dot(uSSSColor, LUMA)), uSSSColor, 0.55);
  return tint * (back * 0.30 + rim * 0.07 + marks.depth * 0.30) * amount * (0.22 + 0.78 * sunVis) * (1.0 - uStorm * 0.7);
}

vec3 applyHaze(vec3 color, vec3 viewDir, vec3 sunDir, vec2 xz, float height) {
  float fog = aerialHaze(vDist, uCamPos.y, height, uFogDensity, HAZE_MAX);
  float toSun = pow(max(0.0, dot(-viewDir, sunDir)), 4.0) * (1.0 - uStorm * 0.9);
  color = mix(color, mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), toSun), fog);
  if (height < uValleyCloudAlt + 260.0) {
    float band = smoothstep(uValleyCloudAlt + 260.0, uValleyCloudAlt - 180.0, height);
    float drift = 0.65 + 0.35 * noise4(xz * 0.0008 + vec2(uTime * 0.006, 0.0)).b;
    float mist = clamp(band * uValleyCloudDensity * drift * mix(1.0, 0.56, uTwilight) * smoothstep(140.0, 900.0, vDist), 0.0, 0.90);
    vec3 mistColor = mix(uShadowSkyColor * 1.15, vec3(0.94, 0.96, 0.99) * (0.55 + 0.45 * uSunColor), 0.62);
    color = mix(color, mistColor, mist);
  }
  return color;
}
`,pB=`
// Rock tint relative to the shaded rock colour, measured from sunlit Sentinel-2 rock (tools/bake_satellite.py).
const vec3 SAT_ROCK_COOL = vec3(1.049, 0.989, 0.961);
const vec3 SAT_ROCK_WARM = vec3(1.292, 0.948, 0.652);
const vec3 GRASS_DARK = vec3(0.132, 0.097, 0.066);
const vec3 GRASS_STRAW = vec3(0.300, 0.215, 0.105);
const vec3 SCREE_GREY = vec3(0.158, 0.140, 0.122);
const float ROCK_TILE_SCALE = 0.022; // repeats per metre
const float ROCK_DIP = 0.009; // strata lean on vertical faces

struct Rock { float mask, sure, crack; vec3 albedo, normal; };

vec2 sideUvX(vec3 p) { return vec2(p.z * ROCK_TILE_SCALE + p.y * ROCK_DIP, p.y * ROCK_TILE_SCALE); }
vec2 sideUvZ(vec3 p) { return vec2(p.x * ROCK_TILE_SCALE - p.y * ROCK_DIP, p.y * ROCK_TILE_SCALE); }

void sampleRockTiles(vec3 wp, vec3 n, out vec3 albedo, out vec3 tiled) {
  vec3 ddx = dFdx(wp), ddy = dFdy(wp);
  #ifdef TERRAIN_LOW
    vec3 an = abs(n);
    if (an.y >= an.x && an.y >= an.z) albedo = textureGrad(uRockAlbedo, wp.xz * ROCK_TILE_SCALE, ddx.xz * ROCK_TILE_SCALE, ddy.xz * ROCK_TILE_SCALE).rgb;
    else if (an.x > an.z) albedo = textureGrad(uRockAlbedo, sideUvX(wp), sideUvX(ddx), sideUvX(ddy)).rgb;
    else albedo = textureGrad(uRockAlbedo, sideUvZ(wp), sideUvZ(ddx), sideUvZ(ddy)).rgb;
    tiled = n;
  #else
    vec3 w = pow(abs(n), vec3(4.0));
    w /= max(w.x + w.y + w.z, 1e-4);
    albedo = vec3(0.0);
    vec3 bend = vec3(0.0);
    if (w.x > 0.02) {
      vec2 uv = sideUvX(wp), gx = sideUvX(ddx), gy = sideUvX(ddy);
      albedo += textureGrad(uRockAlbedo, uv, gx, gy).rgb * w.x;
      vec2 m = textureGrad(uRockNormal, uv, gx, gy).xy * 2.0 - 1.0;
      bend += vec3(0.0, m.y, m.x) * w.x;
    }
    if (w.y > 0.02) {
      vec2 uv = wp.xz * ROCK_TILE_SCALE, gx = ddx.xz * ROCK_TILE_SCALE, gy = ddy.xz * ROCK_TILE_SCALE;
      albedo += textureGrad(uRockAlbedo, uv, gx, gy).rgb * w.y;
      vec2 m = textureGrad(uRockNormal, uv, gx, gy).xy * 2.0 - 1.0;
      bend += vec3(m.x, 0.0, m.y) * w.y;
    }
    if (w.z > 0.02) {
      vec2 uv = sideUvZ(wp), gx = sideUvZ(ddx), gy = sideUvZ(ddy);
      albedo += textureGrad(uRockAlbedo, uv, gx, gy).rgb * w.z;
      vec2 m = textureGrad(uRockNormal, uv, gx, gy).xy * 2.0 - 1.0;
      bend += vec3(m.x, m.y, 0.0) * w.z;
    }
    tiled = normalize(n + bend * 0.62);
  #endif
}

float ridged(float n) { return 1.0 - abs(n * 2.0 - 1.0); }

// Erosion runs down the fall line, so the fine pattern is stretched along the slope instead of blotching.
vec3 dryGround(vec2 xz, Site site, vec4 broad, vec4 mid, float rockLuma) {
  float patches = clamp(broad.g * 0.45 + mid.b * 0.55, 0.0, 1.0);
  #ifdef TERRAIN_LOW
    return mix(GRASS_DARK, GRASS_STRAW, smoothstep(0.3, 0.72, patches)) * (0.86 + 0.28 * rockLuma);
  #else
    vec2 fall = normalize(site.gradient + vec2(1e-4));
    float alongX = noise4(vec2(xz.x * 0.017, xz.y * 0.085)).g;
    float alongZ = noise4(vec2(xz.x * 0.085, xz.y * 0.017)).b;
    float rills = mix(alongZ, alongX, fall.x * fall.x);
    vec4 clumps = noise4(xz * 0.12 + vec2(-5.2, 2.4)); // the 8 m scale that still resolves from the air
    vec4 tufts = noise4(xz * 0.41 + vec2(3.7, 1.2));
    vec4 specks = noise4(xz * 1.65 + vec2(-2.3, 5.1));
    vec3 color = mix(GRASS_DARK, GRASS_STRAW, smoothstep(0.30, 0.72, patches * 0.42 + clumps.r * 0.36 + tufts.r * 0.22));
    float scree = smoothstep(0.54, 0.72, rills * 0.60 + clumps.g * 0.22 + broad.a * 0.18) * smoothstep(14.0, 30.0, site.slopeDeg);
    color = mix(color, SCREE_GREY * (0.72 + 0.56 * rockLuma), scree * 0.78);
    color *= (0.70 + 0.60 * clumps.b) * (0.80 + 0.40 * tufts.g);
    color = mix(color, color * 0.46, smoothstep(0.68, 0.80, specks.b) * 0.72); // low juniper and stones
    color = mix(color, color * 1.32, smoothstep(0.70, 0.84, specks.a) * 0.45); // pale dead stalks
    return color;
  #endif
}

#ifndef TERRAIN_LOW
// A thawed grass slope keeps old snow in hollows and drifts, so bare ground breaks into tongues and patches
// finer than the 10 m satellite pixel. It reuses noise already sampled here: no extra texture reads.
float lingeringSnow(Site site, Cover cover, vec4 broad, vec4 mid, vec4 fine) {
  if (cover.grass <= 0.001) return 0.0;
  float hollow = 0.5 - site.curvature; // positive in a hollow, negative on a spur
  float lying = broad.r * 0.30 + mid.r * 0.40 + fine.g * 0.30 + hollow * 0.60; // centred on 0.5
  // A pixel measured as bare needs a deeper hollow or drift to keep its snow; steep grass sheds it.
  float need = 0.50 + 0.07 * smoothstep(0.55, 0.95, cover.rockEvidence);
  float hold = 1.0 - smoothstep(28.0, 40.0, site.slopeDeg);
  return smoothstep(need, need + 0.08, lying) * hold * cover.grass * 0.94;
}
#endif

Rock readRock(vec3 wp, Site site, Cover cover, float pisteKeep, vec4 broad, vec4 mid) {
  Rock r = Rock(0.0, 0.0, 0.0, vec3(0.2), site.normal);
  float high = smoothstep(2350.0, 3250.0, wp.y);
  float edgeLow = 32.0 - high * 4.2;
  float edgeHigh = 43.5 - high * 3.5;
  float edgeMid = 0.5 * (edgeLow + edgeHigh);
  // A mixed 10 m pixel is rock showing through snow, not grey snow, so measured pixels get a tight edge.
  float edgeHalf = 0.5 * (edgeHigh - edgeLow) * (1.0 - 0.80 * smoothstep(0.05, 0.45, abs(cover.rockEvidence)));
  float signal = site.slopeDeg + cover.rockEvidence * 30.0 + (site.curvature - 0.5) * 20.0;
  if (pisteKeep <= 0.0 || signal + 18.0 < edgeMid - edgeHalf) return r; // the jitter below adds at most 18 degrees

  vec3 tileAlbedo, tiled;
  sampleRockTiles(wp, site.normal, tileAlbedo, tiled);
  vec2 strata = vec2(wp.x * 0.0085 + wp.z * 0.0052 + wp.y * 0.0065, wp.z * 0.0085 - wp.x * 0.0052 - wp.y * 0.0042) * 2.6;
  float f3 = ridged(noise4(strata).r);
  #ifdef TERRAIN_LOW
    float f1 = f3, f2 = f3, stepX = f3, stepZ = f3, breakup = 0.0;
    vec4 fine = vec4(0.5);
  #else
    float f1 = ridged(noise4(wp.xz * 0.0075 + vec2(wp.y * 0.004, -wp.y * 0.003)).g);
    float f2 = ridged(noise4(wp.xz * 0.022 - vec2(wp.y * 0.009, wp.y * 0.006)).b);
    float stepX = ridged(noise4(strata + vec2(0.208, 0.0)).r);
    float stepZ = ridged(noise4(strata + vec2(0.0, 0.208)).r);
    vec4 fine = noise4(wp.xz * 0.085 + vec2(1.9, -0.7));
    float breakup = (fine.a - 0.5) * 9.0; // hides the 10 m satellite pixels
  #endif
  r.crack = pow(f1, 2.8) * 0.45 + pow(f2, 2.4) * 0.33 + pow(f3, 2.2) * 0.22;
  float sharp = mix(0.46, 0.85, smoothstep(220.0, 2600.0, vDist));
  r.normal = normalize(tiled + vec3((f1 - 0.5) * 0.52 + (stepX - f3) * 0.68 * sharp, (stepZ - f3) * 0.38 * sharp, (f2 - 0.5) * 0.52 + (stepZ - f3) * 0.62 * sharp));

  float jitter = (tileAlbedo.r - 0.46) * 14.0 + (r.crack - 0.4) * 13.0 + (f3 - 0.5) * 8.0 + breakup;
  r.mask = smoothstep(edgeMid - edgeHalf, edgeMid + edgeHalf, signal + jitter);
  float ledges = smoothstep(0.60, 0.85, r.normal.y) * smoothstep(1850.0, 2700.0, wp.y);
  float gullies = (1.0 - smoothstep(0.34, 0.62, site.curvature)) * (1.0 - smoothstep(31.0, 46.0, site.slopeDeg)) * 0.52;
  float veins = pow(f3, 4.2) * smoothstep(2450.0, 3300.0, wp.y) * (1.0 - smoothstep(52.0, 72.0, site.slopeDeg)) * 0.48;
  r.sure = smoothstep(0.05, 0.50, cover.rockEvidence); // guessed snow ledges must not wash out measured rock
  r.mask *= 1.0 - clamp(ledges * 0.62 + gullies + veins, 0.0, 0.88) * (1.0 - r.sure * 0.9);
  r.mask *= pisteKeep * (1.0 - cover.forest) * (1.0 - cover.water);
  #ifndef TERRAIN_LOW
    r.mask *= 1.0 - lingeringSnow(site, cover, broad, mid, fine);
  #endif
  if (r.mask <= 0.001) return r;

  float facet = noise4(wp.xz * 0.048 + vec2(wp.y * 0.025, -wp.y * 0.018)).r;
  float crevice = clamp(smoothstep(0.10, 0.52, r.crack) * (0.72 + 0.45 * facet), 0.0, 1.15);
  vec3 color = tileAlbedo * (0.68 + 0.56 * mid.g) * vec3(0.42, 0.42, 0.46) * mix(vec3(0.36, 0.40, 0.48), vec3(1.26, 1.14, 1.02), crevice);
  color = mix(color, color * mix(SAT_ROCK_COOL, SAT_ROCK_WARM, cover.tone), cover.reach);
  if (cover.grass > 0.001) {
    color = mix(color, dryGround(wp.xz, site, broad, mid, smoothstep(0.08, 0.30, tileAlbedo.g)), cover.grass);
    r.normal = normalize(mix(r.normal, mix(site.normal, tiled, 0.35), cover.grass));
  }
  float frost = smoothstep(0.56, 0.84, r.normal.y) * smoothstep(0.45, 0.82, facet) * 0.34 * (1.0 - r.sure * 0.75);
  r.albedo = mix(color, vec3(0.86, 0.90, 0.96), frost);
  return r;
}
`,mB=256,hB=4,gB=2,_B=3,vB=.19,yB=5370206,bB=6/mB;function xB(e,t,n,r){for(let i=0;i<mB;i++){let a=i*r,o=0;for(let t=-2;t<=gB;t++)o+=e[a+(t+mB)%mB*n];for(let r=0;r<mB;r++)t[a+r*n]=o/5,o+=e[a+(r+gB+1)%mB*n]-e[a+(r-gB+mB)%mB*n]}}function SB(e){let t=new Float32Array(mB*mB),n=new Float32Array(mB*mB);for(let n=0;n<t.length;n++)t[n]=e();for(let e=0;e<_B;e++)xB(t,n,1,mB),xB(n,t,mB,1);let r=0;for(let e of t)r+=e;r/=t.length;let i=0;for(let e of t)i+=(e-r)**2;let a=vB/Math.sqrt(i/t.length);for(let e=0;e<t.length;e++)t[e]=Math.max(0,Math.min(1,.5+(t[e]-r)*a));return n=null,t}function CB(){let e=yB,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),n=new Uint8Array(mB*mB*hB);for(let e=0;e<hB;e++){let r=SB(t);for(let t=0;t<r.length;t++)n[t*hB+e]=Math.round(r[t]*255)}let r=new Xt(n,mB,mB,Qt,yt);return r.wrapS=Lt,r.wrapT=Lt,r.minFilter=bt,r.magFilter=St,r.generateMipmaps=!0,r.anisotropy=4,r.colorSpace=``,r.needsUpdate=!0,r}var wB=I.winterSnowM?`c.rockEvidence = max(c.rockEvidence, 0.0) * smoothstep(${I.winterSnowM[0].toFixed(1)}, ${I.winterSnowM[1].toFixed(1)}, vWorldPos.y) + min(c.rockEvidence, 0.0);`:``,TB=[`
precision highp float;
uniform sampler2D uSatOuter, uRockAlbedo, uRockNormal, uSnowNormal, uSnowCavity, uNoise;
uniform highp sampler2DArray uOuterFacts;
uniform float uSatOn, uFarOn, uAvyActive, uAvyFront, uAvyWidth;
uniform vec2 uAvyOrigin, uAvyDir, uChildCenter;
uniform float uChildHalf;
uniform vec3 uRingWindow;
uniform vec3 uSunDir, uSunColor, uShadowSkyColor, uGroundBounceColor, uSSSColor, uFogColor, uCamPos;
uniform float uSunElev, uSunIntensity, uShadowFillStrength, uFogDensity;
uniform float uValleyCloudAlt, uValleyCloudDensity, uCloudShadowStrength, uSparkleIntensity;
uniform vec4 uHorizonBlend;
uniform float uTime, uStorm, uTwilight;
#ifdef TERRAIN_OUTER
  uniform sampler2D uOuterGrad;
  uniform float uOuterSize;
  uniform vec4 uRingReach;
#else
  varying vec3 vOuterSlope;
  uniform sampler2D uCoreGrad, uCoreAux1, uCoreAux2, uSatCore, uPisteTex, uTrackTex, uMacroTrackTex;
  uniform vec2 uTrackOrigin, uMacroTrackOrigin;
  uniform float uForestFloor;
  uniform float uCoreSize, uTrackSpan, uTrackRes, uMacroTrackSpan, uMacroTrackRes, uPisteHalf, uPisteSize, uPisteRange;
#endif
varying vec3 vWorldPos;
varying float vDist;
`,b_,`
vec4 noise4(vec2 p) { return texture2D(uNoise, p * ${bB.toFixed(7)}); }

float hash12(vec2 p) {
  vec3 q = fract(p.xyx * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 hash32(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yzz) * q.zyx);
}
`,w_,`
const float HALF_PI = 1.5707963;
const float SAT_TONE_MAX = 0.88;

struct Site {
  vec3 normal;
  vec2 gradient;
  float slopeDeg, occlusion, powder, curvature, horizon, groomRelief;
};

struct Cover {
  float reach, rockEvidence, forest, forestFade, rawForest, tone, water, grass;
};

bool insideRingWindow(vec2 xz, float inset) {
  vec2 fromWindow = abs(xz - uRingWindow.xy);
  return max(fromWindow.x, fromWindow.y) < uRingWindow.z - inset;
}

// The square map edge frays into the distant relief behind it, so no straight line shows from the air.
void frayMapEdge(vec2 xz, float strength) {
  if (uFarOn < 0.5) return;
  float edge = max(abs(xz.x), abs(xz.y));
  if (edge <= OUTER_HALF - 2800.0) return;
  float fray = smoothstep(OUTER_HALF - 2800.0, OUTER_HALF - 80.0, edge) * strength;
  float grain = noise4(xz * 0.0031).r * 0.6 + noise4(xz * 0.0137 + vec2(3.1, -1.7)).g * 0.4;
  if (grain < fray * 1.25 - 0.12) discard;
}

void discardHidden(vec2 xz) {
  vec2 fromChild = abs(xz - uChildCenter);
  #ifdef TERRAIN_OUTER
    // A pixel is left to the rings only where they really reach: from far away they cover part of the core or none.
    bool ringsReach = xz.x > uRingReach.x && xz.y > uRingReach.y && xz.x < uRingReach.z && xz.y < uRingReach.w;
    if (ringsReach && fromChild.x < uChildHalf && fromChild.y < uChildHalf) discard;
    // The strip under the rings' edge stays drawn: at a grazing angle a thinner overlap opens pinholes.
    if (insideRingWindow(xz, 40.0)) discard;
    frayMapEdge(xz, 1.0);
  #else
    if (uChildHalf > 0.0 && fromChild.x < uChildHalf && fromChild.y < uChildHalf) discard;
    if (abs(xz.x) > CORE_HALF - 38.0 || abs(xz.y) > CORE_HALF - 38.0) {
      if (!insideRingWindow(xz, 0.0) || max(abs(xz.x), abs(xz.y)) > OUTER_HALF) discard;
      // Solid under the rider, frayed like the fixed mesh where the window meets it.
      frayMapEdge(xz, smoothstep(1500.0, 3000.0, length(xz - uRingWindow.xy)));
    }
  #endif
}

#if !defined(TERRAIN_OUTER) && !defined(TERRAIN_LOW)
// Exact derivative of microRelief at a fixed slope: four times cheaper than finite differences.
vec2 reliefGradient(vec2 p, float slopeMag, float powder) {
  float a1 = p.x * 0.047 + p.y * 0.029, b1 = p.x * 0.023 - p.y * 0.051;
  float sa1 = sin(a1), ca1 = cos(a1), sb1 = sin(b1), cb1 = cos(b1);
  float broad = sa1 * cb1;
  vec2 dBroad = vec2(0.047, 0.029) * ca1 * cb1 - vec2(0.023, -0.051) * sa1 * sb1;

  float a2 = p.x * 0.115 - p.y * 0.088 + 1.3, b2 = p.x * 0.072 + p.y * 0.131 - 0.7;
  float sa2 = sin(a2), ca2 = cos(a2), sb2 = sin(b2), cb2 = cos(b2);
  vec2 dMid = vec2(0.115, -0.088) * ca2 * cb2 - vec2(0.072, 0.131) * sa2 * sb2;

  float a3 = p.x * 0.240 + p.y * 0.195 - 2.1, b3 = p.x * 0.180 - p.y * 0.270 + 0.5;
  vec2 dFine = vec2(0.240, 0.195) * cos(a3) * sin(b3) + vec2(0.180, -0.270) * sin(a3) * cos(b3);

  float rollPhase = (p.x * 0.74 + p.y * 0.67) * 0.082 + broad * 1.4;
  vec2 dRoll = 0.68 * cos(rollPhase) * (vec2(0.74, 0.67) * 0.082 + dBroad * 1.4);

  float midSlope = clamp((slopeMag - 0.08) / 0.45, 0.0, 1.0);
  float steep = clamp((slopeMag - 0.78) / 0.45, 0.0, 1.0);
  float snowAmp = (0.55 + 0.45 * powder) * (0.45 + 0.55 * midSlope) * (1.0 - steep * 0.45);
  vec2 dRib = steep * (sign(sa2 * cb2) * dMid * 1.65 + dFine * 0.55);
  return (dBroad * 1.35 + dRoll * 0.85 + dMid * 0.42 + dFine * 0.14) * snowAmp + dRib;
}
#endif

#ifndef TERRAIN_OUTER
// Beyond the core the snowpack and slope come from the outer maps. Inside the band the ground is a blend of
// two heights, so its true slope also carries their difference times the slope of the blend.
void joinOuterSite(vec2 xz, float toOuter, inout Site s, inout vec4 a1, inout vec4 a2, inout vec2 grad) {
  vec2 uv = (xz + OUTER_HALF) / (2.0 * OUTER_HALF);
  a1 = mix(a1, texture(uOuterFacts, vec3(uv, 0.0)), toOuter);
  a2 = mix(a2, texture(uOuterFacts, vec3(uv, 1.0)), toOuter);
  s.groomRelief = mix(s.groomRelief, 1.0, toOuter);
  vec2 outerGrad = vOuterSlope.xy;
  #ifndef TERRAIN_LOW
    float detail = 1.0 - smoothstep(260.0, 1800.0, vDist);
    if (detail > 0.01) outerGrad += (reliefGradient(xz, length(outerGrad), 0.5) + mesoGradient(xz, length(outerGrad))) * detail;
  #endif
  grad = mix(grad, outerGrad, toOuter);
  if (toOuter < 1.0) {
    float t = clamp((max(abs(xz.x), abs(xz.y)) - CORE_BLEND_START) / (CORE_BLEND_END - CORE_BLEND_START), 0.0, 1.0);
    vec2 outward = abs(xz.x) > abs(xz.y) ? vec2(sign(xz.x), 0.0) : vec2(0.0, sign(xz.y));
    grad += outward * 6.0 * t * (1.0 - t) / (CORE_BLEND_END - CORE_BLEND_START) * vOuterSlope.z;
  }
}
#endif

Site readSite(vec2 xz) {
  Site s;
  s.groomRelief = 1.0;
  #ifdef TERRAIN_OUTER
    vec2 uv = (xz + OUTER_HALF) / (2.0 * OUTER_HALF);
    vec4 a1 = texture(uOuterFacts, vec3(uv, 0.0));
    vec4 a2 = texture(uOuterFacts, vec3(uv, 1.0));
    vec2 grad = texture2D(uOuterGrad, (uv * (uOuterSize - 1.0) + 0.5) / uOuterSize).rg;
  #else
    vec2 uv = (xz + CORE_HALF) / (2.0 * CORE_HALF);
    vec4 a1 = texture2D(uCoreAux1, uv);
    vec4 a2 = texture2D(uCoreAux2, uv);
    vec2 grad = texture2D(uCoreGrad, (uv * (uCoreSize - 1.0) + 0.5) / uCoreSize).rg;
    s.groomRelief = a1.a;
    #ifndef TERRAIN_LOW
      float reliefFade = (1.0 - smoothstep(260.0, 1800.0, vDist)) * a1.a;
      if (reliefFade > 0.01) grad += reliefGradient(xz, length(grad), a1.r) * reliefFade;
    #endif
    float toOuter = outerShare(xz);
    if (toOuter > 0.0) joinOuterSite(xz, toOuter, s, a1, a2, grad);
  #endif
  s.powder = a1.r;
  s.curvature = a2.b;
  s.occlusion = a2.a;
  s.horizon = dot(vec4(a1.g, a1.b, a2.r, a2.g), uHorizonBlend) * HALF_PI;
  s.gradient = grad;
  s.normal = normalize(vec3(-grad.x, 1.0, -grad.y));
  s.slopeDeg = degrees(acos(clamp(s.normal.y, 0.0, 1.0)));
  return s;
}

vec3 sampleSatellite(vec2 xz, vec2 dx, vec2 dy) {
  if (uSatOn < 0.5) return vec3(0.5, 0.0, 0.5);
  float outerScale = 0.5 / OUTER_HALF;
  #ifdef TERRAIN_OUTER
    return textureGrad(uSatOuter, (xz + OUTER_HALF) * outerScale, dx * outerScale, dy * outerScale).rgb;
  #else
    float coreScale = 0.5 / CORE_HALF;
    float coreWeight = 1.0 - smoothstep(CORE_HALF - 450.0, CORE_HALF - 30.0, max(abs(xz.x), abs(xz.y)));
    if (coreWeight <= 0.0) return textureGrad(uSatOuter, (xz + OUTER_HALF) * outerScale, dx * outerScale, dy * outerScale).rgb;
    vec3 core = textureGrad(uSatCore, (xz + CORE_HALF) * coreScale, dx * coreScale, dy * coreScale).rgb;
    if (coreWeight >= 1.0) return core;
    return mix(textureGrad(uSatOuter, (xz + OUTER_HALF) * outerScale, dx * outerScale, dy * outerScale).rgb, core, coreWeight);
  #endif
}

// Channels: R = bare ground (1) or snow (0) with 0.5 for no data, G = forest, B = rock tone, 1.0 = open water.
// Measured rock holds until the last 100 m; under the skis the surface returns to what physics reads.
Cover readCover(vec3 sat, Site site) {
  Cover c;
  c.reach = uSatOn * max(smoothstep(28.0, 120.0, vDist), outerShare(vWorldPos.xz)); // past the core physics reads the snapshot too
  c.rockEvidence = (sat.r - 0.5) * 2.0 * c.reach * site.groomRelief;
  ${wB}
  c.rawForest = sat.g * uSatOn;
  c.forestFade = uSatOn * smoothstep(480.0, 1150.0, vDist);
  c.forest = sat.g * c.forestFade;
  c.tone = clamp(sat.b / SAT_TONE_MAX, 0.0, 1.0);
  c.water = uSatOn * smoothstep(0.92, 0.98, sat.b) * (1.0 - smoothstep(0.10, 0.30, sat.r));
  c.grass = c.reach * smoothstep(0.24, 0.62, c.tone) * (1.0 - smoothstep(40.0, 54.0, site.slopeDeg));
  return c;
}
`,y_,`
const mat2 DRIFT_ROT = mat2(0.914, 0.406, -0.406, 0.914);
const mat2 RIB_ROT = mat2(0.956, -0.292, 0.292, 0.956);
const mat2 GRAIN_ROT = mat2(0.342, 0.940, -0.940, 0.342);
const float DRIFT_TILE_M = 46.0;
const float RIB_TILE_M = 9.5;
const float GRAIN_TILE_M = 2.1;

struct SnowRelief { vec2 gradient; float cavity, crest, grain; };

// Normal maps store R = -dh/du and G = +dh/dv; the result is the slope in world XZ.
vec2 tileSlope(vec2 uv, mat2 rot) {
  vec2 n = texture2D(uSnowNormal, uv).xy * 2.0 - 1.0;
  return vec2(-n.x, n.y) * rot;
}

// wild = 1 on open snow and near 0 on groomed runs; pressed = how much a ski track flattened the surface.
SnowRelief readSnow(vec2 xz, float wild, float pressed) {
  SnowRelief s;
  // The wind wanders across a slope, so drift lines must not stay parallel for hundreds of metres.
  vec2 p = xz + (noise4(xz * 0.0068).rg - 0.5) * 16.0;
  vec2 driftUv = DRIFT_ROT * p / DRIFT_TILE_M;
  vec3 drift = texture2D(uSnowCavity, driftUv).rgb;
  float driftFade = 1.0 - smoothstep(320.0, 2400.0, vDist);
  s.gradient = tileSlope(driftUv, DRIFT_ROT) * 0.62 * driftFade * wild;
  s.cavity = mix(1.0, clamp(drift.r * 1.12, 0.38, 1.1), driftFade * 0.7);
  s.crest = smoothstep(0.58, 0.82, drift.g) * driftFade;
  s.grain = 0.0;
  #ifndef TERRAIN_LOW
  float ribFade = 1.0 - smoothstep(22.0, 190.0, vDist);
  if (ribFade > 0.001) {
    vec2 ribUv = RIB_ROT * p / RIB_TILE_M;
    vec3 rib = texture2D(uSnowCavity, ribUv).rgb;
    s.gradient += tileSlope(ribUv, RIB_ROT) * 0.46 * ribFade * wild * (1.0 - pressed * 0.55);
    s.cavity = mix(s.cavity, clamp(drift.r * 0.45 + rib.r * 0.65, 0.32, 1.12), ribFade);
    s.crest = max(s.crest, smoothstep(0.60, 0.84, rib.g) * ribFade);
    float grainFade = 1.0 - smoothstep(5.0, 42.0, vDist);
    if (grainFade > 0.001) {
      vec2 grainUv = GRAIN_ROT * p / GRAIN_TILE_M;
      s.gradient += tileSlope(grainUv, GRAIN_ROT) * 0.15 * grainFade * (wild * 0.75 + 0.25) * (1.0 - pressed * 0.7);
      s.grain = (texture2D(uSnowCavity, grainUv).b - 0.5) * 0.10 * grainFade;
    }
  }
  // Some stretches are wind-scoured and others lie smooth, which keeps the ribs from reading as a pattern.
  s.gradient *= mix(0.50, 1.18, smoothstep(0.34, 0.66, noise4(xz * 0.021 + vec2(-3.3, 8.2)).a));
  #endif
  return s;
}

#ifndef TERRAIN_LOW
float glintLayer(vec2 p, float salt, vec3 N, vec3 H, float power) {
  vec2 cell = floor(p);
  vec3 pick = hash32(cell + salt);
  if (pick.z < 0.66) return 0.0;
  vec2 offset = fract(p) - (0.2 + 0.6 * pick.xy);
  float spot = smoothstep(0.22, 0.03, length(offset));
  if (spot <= 0.0) return 0.0;
  vec3 tilt = hash32(cell + salt + 17.3) - 0.5;
  vec3 facet = normalize(N * 0.9 + tilt * vec3(1.3, 0.9, 1.3));
  return pow(max(dot(facet, H), 0.0), power) * spot;
}
#endif

vec3 snowGlints(vec3 wp, vec3 N, vec3 H) {
  #ifdef TERRAIN_LOW
    return vec3(0.0);
  #else
    if (vDist > 64.0) return vec3(0.0);
    // Wrapped coordinates keep the hash precise far from the map origin.
    vec2 q = mod(wp.xz, 64.0);
    float wide = glintLayer(mat2(0.848, 0.530, -0.530, 0.848) * q * 32.0, 3.7, N, H, 180.0);
    float fine = vDist < 20.0 ? glintLayer(mat2(0.616, 0.788, -0.788, 0.616) * q * 76.0, 11.9, N, H, 240.0) : 0.0;
    float fade = 1.0 - smoothstep(16.0, 64.0, vDist);
    return (vec3(1.06, 1.0, 0.94) * wide * 3.6 + vec3(0.92, 1.0, 1.12) * fine * 4.4) * fade;
  #endif
}
`,pB,m_,h_,dB,lm,fB,`
const float SNOW_RELIEF_SHADING = 0.62;

vec3 snowColor(Site site, SnowRelief relief, Piste piste, Marks marks, Slab slab, float ice) {
  vec3 color = mix(vec3(0.84, 0.86, 0.885), vec3(0.90, 0.915, 0.93), site.powder);
  // Lee hollows go slightly darker and wind-polished crests catch more light, with no added hue.
  color *= mix(0.84, 1.03, clamp(relief.cavity, 0.0, 1.0));
  color *= 1.0 + relief.crest * 0.035;
  color += vec3(relief.grain);
  if (piste.mask > 0.0 || piste.edge > 0.0) {
    vec3 groomed = vec3(0.885, 0.915, 0.95) * (1.0 + piste.band * 0.030 + piste.corduroy * 0.030);
    color = mix(color, groomed, piste.mask);
    color = mix(color, vec3(0.93, 0.95, 0.975), piste.edge * 0.42);
  }
  color = mix(color, vec3(0.28, 0.58, 0.82), ice * 0.78);
  color = mix(color, vec3(0.46, 0.63, 0.82), slab.bed * 0.56);
  color = mix(color, vec3(0.92, 0.95, 0.99), slab.debris * 0.62 + slab.rim * 0.45);
  color = mix(color, vec3(0.07, 0.20, 0.44), slab.crown * 0.94);
  color = mix(color, vec3(0.70, 0.78, 0.88), marks.depth * 0.34);
  return mix(color, vec3(0.96, 0.98, 1.00), marks.berm * 0.44);
}
`,`
void main() {
  vec2 xz = vWorldPos.xz;
  discardHidden(xz);
  vec3 sunDir = normalize(uSunDir);
  vec3 viewDir = normalize(uCamPos - vWorldPos);
  vec2 dx = dFdx(xz), dy = dFdy(xz);
  float footprint = max(length(dx), length(dy));

  Site site = readSite(xz);
  vec3 satellite = sampleSatellite(xz, dx, dy);
  Cover cover = readCover(satellite, site);
  float spruceHere = spruceGrowsHere(xz, vWorldPos.y, site.slopeDeg);
  satellite.g *= spruceHere;
  cover.rawForest *= spruceHere;
  cover.forest *= spruceHere;
  #ifdef TERRAIN_OUTER
    Marks marks = Marks(0.0, 0.0, 0.0, 1.0, vec2(0.0));
    Slab slab = Slab(0.0, 0.0, 0.0, 0.0);
    Piste piste = Piste(0.0, 0.0, 0.0, 0.0, 0.0, 1000.0, vec2(0.0));
  #else
    Marks marks = readMarks(xz, sunDir);
    Slab slab = readSlab(xz);
    Piste piste = readPiste(xz);
  #endif
  float pisteKeep = 1.0 - piste.mask;
  cover.forest *= pisteKeep;
  cover.forestFade *= pisteKeep;
  vec4 broad = noise4(xz * 0.0085 + vec2(1.7, -3.2));
  vec4 mid = noise4(vec2(xz.x * 0.032 + xz.y * 0.014, -xz.x * 0.014 + xz.y * 0.032));

  // With the floor on, crowns come from real trees: nothing is painted, and a stand still keeps guessed rock off its snow.
  float floorOn = forestFloorOn(xz);
  cover.forest = mix(cover.forest, cover.rawForest * cover.reach * pisteKeep, floorOn);
  cover.forestFade *= 1.0 - floorOn;
  float canopyShade = floorOn > 0.0 ? floorOn * forestFloorShade(cover.rawForest, piste, xz, broad, mid) : 0.0;

  Rock rock = readRock(vWorldPos, site, cover, pisteKeep, broad, mid);
  float ice = smoothstep(27.0, 39.0, site.slopeDeg) * smoothstep(0.51, 0.70, site.curvature + (broad.a - 0.5) * 0.28)
    * smoothstep(2150.0, 2650.0, vWorldPos.y) * (1.0 - rock.mask) * 0.15 * pisteKeep;
  float snowCover = (1.0 - rock.mask) * (1.0 - cover.forest * 0.97 * (1.0 - floorOn)) * (1.0 - cover.water);

  SnowRelief relief = readSnow(xz, pisteKeep + piste.mask * 0.10, marks.depth);
  vec2 crownSlope = uAvyDir * (-slab.crown * 2.2 + slab.debris * 0.65);
  vec2 snowSlope = relief.gradient - piste.gradient + (marks.gradient * 1.42 - crownSlope) * snowCover;
  vec3 snowNormal = normalize(site.normal - vec3(snowSlope.x, 0.0, snowSlope.y));
  vec3 N = normalize(mix(snowNormal, rock.normal, rock.mask));

  vec3 albedo = mix(snowColor(site, relief, piste, marks, slab, ice), rock.albedo, rock.mask);
  float canopy = 0.0;
  if (cover.forest > 0.004 && floorOn < 0.999) albedo = paintForest(albedo, cover, satellite.g, xz, footprint, sunDir, broad, mid, canopy);
  albedo = applyLitter(albedo, cover.rawForest, piste.trail, piste.mask, snowCover, xz, footprint, mid);
  albedo *= mix(vec3(1.0), FLOOR_DUST, canopyShade);
  albedo = mix(albedo, vec3(0.012, 0.036, 0.066), cover.water); // Issyk-Kul does not freeze

  float crustNoise = broad.b * 0.62 + mid.a * 0.38;
  float crust = smoothstep(0.34, 0.78, crustNoise + (site.curvature - 0.5) * 0.45) * (1.0 - site.powder * 0.42);
  float grooveShade = (1.0 - marks.depth * 0.26) * (1.0 - slab.crown * 0.65);
  float occlusion = mix(0.42, 1.0, pow(site.occlusion, 1.05)) * grooveShade * mix(0.82, 1.06, clamp(relief.cavity, 0.0, 1.0));
  Shading m = Shading(albedo, N, snowCover, rock.mask, cover.grass * rock.mask, canopy, ice, crust, rock.crack, occlusion);

  float sunVis = sunVisibility(site, xz) * (1.0 - canopyShade * FLOOR_SUN_BLOCK);
  float NdotL = max(0.0, dot(N, sunDir));
  // Light spreads inside snow, so fine relief shades more gently than the slope it sits on.
  float snowLight = max(0.0, (mix(dot(site.normal, sunDir), dot(N, sunDir), mix(SNOW_RELIEF_SHADING, 1.0, piste.mask)) + 0.06) / 1.06);
  float diffuse = mix(snowLight, NdotL, rock.mask);
  vec3 direct = uSunColor * uSunIntensity * diffuse * sunVis * grooveShade * marks.sunOcclusion;
  vec3 glints = snowGlints(vWorldPos, N, normalize(sunDir + viewDir)) * snowCover
    * (uSunColor * 0.85 + vec3(0.28, 0.34, 0.44)) * uSparkleIntensity * sunVis * (0.32 + 0.68 * NdotL) * (1.0 - uStorm * 0.90);

  vec3 color = albedo * (direct + ambientLight(m, sunDir) * mix(vec3(1.0), FLOOR_SKY, canopyShade))
    + snowScatter(m, marks, site, viewDir, sunDir, sunVis)
    + groundSpecular(m, marks, viewDir, sunDir, sunVis, NdotL)
    + glints;
  gl_FragColor = vec4(applyHaze(color, viewDir, sunDir, xz, vWorldPos.y), 0.55);
}
`].join(`
`),EB=`
precision highp float;
uniform sampler2D uCoreDem;
uniform sampler2D uCoreAux1;
uniform sampler2D uOuterDem;
uniform sampler2D uTrackTex;
uniform vec2 uTrackOrigin;
uniform vec2 uSnapCenter;
uniform vec2 uCamToCenter;
uniform vec3 uRingWindow;
uniform float uTrackSpan, uGridStep, uGridHalf, uLevel, uCoreSize, uOuterSize, uCamRelative;
uniform vec3 uCamPos;
varying vec3 vWorldPos;
varying vec3 vOuterSlope;
varying float vDist;
${b_}
${x_}
${S_}
${C_}

// Soft sag under a ski track on the finest rings; the sharp groove itself is drawn per pixel.
float trackSag(vec2 wxz, float slopeMag) {
  if (uLevel >= 2.5) return 0.0;
  vec2 uv = (wxz - uTrackOrigin) / uTrackSpan + 0.5;
  if (uv.x <= 0.01 || uv.x >= 0.99 || uv.y <= 0.01 || uv.y >= 0.99) return 0.0;
  float o = 0.35 / uTrackSpan;
  float depth = (texture2D(uTrackTex, uv).r
    + texture2D(uTrackTex, uv + vec2(o, 0.0)).r + texture2D(uTrackTex, uv - vec2(o, 0.0)).r
    + texture2D(uTrackTex, uv + vec2(0.0, o)).r + texture2D(uTrackTex, uv - vec2(0.0, o)).r) * 0.2;
  float edge = smoothstep(0.01, 0.08, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
  return depth * 0.018 * edge * (1.0 - smoothstep(0.82, 1.15, slopeMag));
}

// xy = outer slope, z = outer height minus core height. Read after surfaceHeight for per-pixel shading.
vec3 outerFacts = vec3(0.0);

float coreSurface(vec2 wxz) {
  vec4 aux = texture2D(uCoreAux1, clamp((wxz + CORE_HALF) / (2.0 * CORE_HALF), 0.0, 1.0));
  float groom = aux.a;
  float e = ${8 .toFixed(1)};
  float dx = gridHeight(uCoreDem, uCoreSize, wxz + vec2(e, 0.0), CORE_HALF) - gridHeight(uCoreDem, uCoreSize, wxz - vec2(e, 0.0), CORE_HALF);
  float dz = gridHeight(uCoreDem, uCoreSize, wxz + vec2(0.0, e), CORE_HALF) - gridHeight(uCoreDem, uCoreSize, wxz - vec2(0.0, e), CORE_HALF);
  float slopeMag = length(vec2(dx, dz) / (2.0 * e));
  float h = gridHeight(uCoreDem, uCoreSize, wxz, CORE_HALF) + microRelief(wxz, slopeMag, aux.r) * groom;
  h -= trackSag(wxz, slopeMag);
  if (slopeMag > 0.72) {
    float weight = clamp((slopeMag - 0.72) / 0.55, 0.0, 1.0);
    float crest = 1.0 - abs(sin(wxz.x * 0.019 + wxz.y * 0.014) * cos(wxz.x * 0.012 - wxz.y * 0.023));
    h += (crest - 0.5) * 4.5 * weight * groom;
  }
  return h;
}

// Past the core the rings end at the window's edge, so there they land exactly on the fixed mesh. This belongs
// inside the surface: a rim vertex averages two of these heights and must stay on its parent ring's edge.
float settleOnFixedMesh(vec2 wxz, float h) {
  vec2 fromWindow = abs(wxz - uRingWindow.xy);
  // Inside the core's rim the fixed mesh is tucked under the rings, and that gap is what keeps the seam closed.
  float pastRim = smoothstep(CORE_HALF - 38.0, CORE_HALF + 60.0, max(abs(wxz.x), abs(wxz.y)));
  float settle = smoothstep(uRingWindow.z - ${700 .toFixed(1)}, uRingWindow.z, max(fromWindow.x, fromWindow.y)) * pastRim;
  return settle > 0.0 ? mix(h, fixedMeshHeight(wxz), settle) : h;
}

float surfaceHeight(vec2 wxz) {
  // A coarse triangle reaching into the band needs the outer slope at its core-side corners too.
  if (max(abs(wxz.x), abs(wxz.y)) <= CORE_BLEND_START - 2.0 * uGridStep) return coreSurface(wxz);
  vec3 cubic = outerCubic(wxz);
  float toOuter = outerShare(wxz);
  float outer = outerGround(wxz, cubic) - trackSag(wxz, length(cubic.yz));
  outerFacts = vec3(cubic.yz, 0.0);
  if (toOuter >= 1.0) return settleOnFixedMesh(wxz, outer);
  float core = coreSurface(wxz);
  outerFacts.z = outer - core;
  return toOuter > 0.0 ? settleOnFixedMesh(wxz, mix(core, outer, toOuter)) : core;
}

// Rings stop drawing past the core outside the window, so those vertices skip the costly surface.
bool hiddenVertex(vec2 wxz) {
  float margin = uGridStep * ${2.5.toFixed(1)};
  vec2 fromWindow = abs(wxz - uRingWindow.xy);
  return max(abs(wxz.x), abs(wxz.y)) > CORE_HALF + margin && max(fromWindow.x, fromWindow.y) > uRingWindow.z + margin;
}

void main() {
  vec2 local = position.xz;
  vec2 wxz = uSnapCenter + local * uGridStep;
  float h;
  vOuterSlope = vec3(0.0);
  if (hiddenVertex(wxz)) {
    h = gridHeight(uOuterDem, uOuterSize, wxz, OUTER_HALF);
  } else {
    h = surfaceHeight(wxz);
    vOuterSlope = outerFacts;

    // Odd vertices near the rim slide onto the parent ring's edge, so neighbouring rings share a line.
    vec2 odd = mod(abs(local), 2.0);
    float morph = smoothstep(uGridHalf * 0.72, uGridHalf * 0.999, max(abs(local.x), abs(local.y)));
    // Past the core the window's last ring has no parent drawn beside it: it stays on the fixed mesh instead.
    bool parentDrawn = uLevel < ${8 .toFixed(1)} || max(abs(wxz.x), abs(wxz.y)) < CORE_HALF;
    if (parentDrawn && morph > 0.001 && (odd.x > 0.5 || odd.y > 0.5)) {
      vec2 toParent = odd * uGridStep;
      h = mix(h, 0.5 * (surfaceHeight(wxz - toParent) + surfaceHeight(wxz + toParent)), morph);
    }
  }

  vWorldPos = vec3(wxz.x, h, wxz.y);
  vDist = length(vWorldPos - uCamPos);
  if (uCamRelative > 0.5) {
    // Far from the origin a 32-bit world position shakes by millimetres, which shows right under the skis.
    vec3 fromCamera = vec3(uCamToCenter.x + local.x * uGridStep, h - uCamPos.y, uCamToCenter.y + local.y * uGridStep);
    gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * fromCamera, 1.0);
  } else {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorldPos, 1.0);
  }
}
`,DB=`
precision highp float;
uniform sampler2D uOuterDem;
uniform float uOuterSize;
uniform vec3 uCamPos;
varying vec3 vWorldPos;
varying float vDist;
${b_}
${x_}
${S_}

void main() {
  vec2 wxz = position.xz;
  vWorldPos = vec3(wxz.x, fixedVertexHeight(wxz), wxz.y);
  vDist = length(vWorldPos - uCamPos);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorldPos, 1.0);
}
`,OB=64,kB=.45,AB=11,jB=1.25,MB=55,NB=48,PB=2.5,FB=30;function IB(e,t){let n=e.textures,r=e=>({value:e});return{uCoreDem:r(n.coreDem),uCoreAux1:r(n.coreAux1),uCoreAux2:r(n.coreAux2),uCoreGrad:r(n.coreGrad),uOuterDem:r(n.outerDem),uOuterFacts:r(n.outerFacts),uOuterGrad:r(n.outerGrad),uCoreSize:r(e.coreSize),uOuterSize:r(e.outerSize),uRingWindow:r(new q),uRingReach:r(new nt),uCamRelative:r(0),uRockAlbedo:r(n.cliffAlbedo),uRockNormal:r(n.cliffNormal),uSnowNormal:r(n.snowNormal),uSnowCavity:r(n.snowCavity),uNoise:r(CB()),uSatCore:r(n.satCore),uSatOuter:r(n.satOuter),uSatOn:r(+!!e.hasSatellite),uForestFloor:r(__()),uFarOn:r(+!!e.far),uSkyHorizon:r(new G(.56,.72,.9)),uPisteTex:r(n.pisteMap),uPisteHalf:r(e.pisteHalf||1),uPisteSize:r(e.pisteSize||1),uPisteRange:r(e.meta.resort?e.meta.resort.pisteMap.sdfRange:NB),uTrackTex:r(t.texture),uTrackOrigin:r(new rt),uTrackSpan:r(t.worldSpan),uTrackRes:r(t.res),uMacroTrackTex:r(t.macroTexture),uMacroTrackOrigin:r(new rt),uMacroTrackSpan:r(t.macroSpan),uMacroTrackRes:r(t.macroRes),uAvyActive:r(0),uAvyOrigin:r(new rt),uAvyDir:r(new rt(0,1)),uAvyFront:r(0),uAvyWidth:r(26),uSunDir:r(new q(.4,.5,.5)),uSunElev:r(.52),uSunColor:r(new G),uSunIntensity:r(1),uShadowSkyColor:r(new G),uShadowFillStrength:r(.7),uGroundBounceColor:r(new G),uSSSColor:r(new G),uFogColor:r(new G),uFogDensity:r(5e-5),uValleyCloudAlt:r(1460),uValleyCloudDensity:r(.6),uCloudShadowStrength:r(.3),uSparkleIntensity:r(2),uHorizonBlend:r(new nt(0,0,1,0)),uTime:r(0),uCamPos:r(new q),uStorm:r(0),uTwilight:r(0)}}function LB(e,t){let n=kB*2**e,i=new st({uniforms:{...t,uSnapCenter:{value:new rt},uCamToCenter:{value:new rt},uGridStep:{value:n},uGridHalf:{value:OB*.5},uLevel:{value:e},uChildCenter:{value:new rt},uChildHalf:{value:-1}},vertexShader:EB,fragmentShader:TB});r(i,`TERRAIN_LOW`);let a=new Et(Jz(OB,e>0),i);return a.frustumCulled=!1,{mesh:a,material:i,cell:n}}function RB(e){let t=new st({defines:{TERRAIN_OUTER:1},uniforms:{...e,uChildCenter:{value:new rt},uChildHalf:{value:J-MB}},vertexShader:DB,fragmentShader:TB});r(t,`TERRAIN_LOW`);let n=new Et(Xz(176),t);n.frustumCulled=!1;let i=new Et(Zz(176),t);return i.frustumCulled=!1,i.visible=!1,{mesh:n,plug:i}}function zB(e,t,n){e.uSunDir.value.copy(n),e.uSunElev.value=Math.asin(Ht.clamp(n.y,-1,1)),e.uSunColor.value.copy(t.sunColor),e.uSunIntensity.value=t.sunIntensity,e.uShadowSkyColor.value.copy(t.shadowSkyColor),e.uShadowFillStrength.value=t.shadowFillStrength,e.uGroundBounceColor.value.copy(t.groundBounceColor),e.uSSSColor.value.copy(t.sssColor),e.uFogColor.value.copy(t.fogColor),e.uFogDensity.value=t.fogDensity,e.uSkyHorizon.value.copy(t.skyHorizon),e.uValleyCloudAlt.value=t.valleyCloudAlt,e.uValleyCloudDensity.value=t.valleyCloudDensity,e.uCloudShadowStrength.value=t.cloudShadowStrength,e.uSparkleIntensity.value=t.sparkleIntensity,e.uHorizonBlend.value.set(...t.horizonBlend),e.uStorm.value=+(t.id===`storm`),e.uTwilight.value=t.id===`alpenglow`?1:t.id===`morning`?.18:0}function BB(e,t){e.uTrackTex.value=t.texture,e.uTrackOrigin.value.set(t.originX,t.originZ),e.uTrackSpan.value=t.worldSpan,e.uTrackRes.value=t.res,e.uMacroTrackTex.value=t.macroTexture,e.uMacroTrackOrigin.value.set(t.macroOriginX,t.macroOriginZ),e.uMacroTrackSpan.value=t.macroSpan,e.uMacroTrackRes.value=t.macroRes}function VB(e,t){!t||!t.active?e.uAvyActive.value=0:(e.uAvyActive.value=t.strength,e.uAvyOrigin.value.set(t.originX,t.originZ),e.uAvyDir.value.set(t.dirX,t.dirZ),e.uAvyFront.value=t.frontDist,e.uAvyWidth.value=t.width)}function HB(e,t,n){for(let r=0;r<e.length;r++){let i=e[r],a=i.cell*2,o=i.material.uniforms.uSnapCenter.value;if(o.set(Math.round(t.x/a)*a,Math.round(t.y/a)*a),i.material.uniforms.uCamToCenter.value.set(o.x-n.x,o.y-n.z),r===0)continue;let s=e[r-1];i.material.uniforms.uChildCenter.value.copy(s.material.uniforms.uSnapCenter.value),i.material.uniforms.uChildHalf.value=OB*.5*s.cell-s.cell*jB}}function UB(e,t,n,r){let i=t[8].cell;e.uRingWindow.value.set(n.x,n.y,(OB*.5-PB)*i),e.uCamRelative.value=+(Math.max(Math.abs(r.x),Math.abs(r.z))>6400);let a=t[t.length-1],o=a.material.uniforms.uSnapCenter.value,s=OB*.5*a.cell-FB;return e.uRingReach.value.set(o.x-s,o.y-s,o.x+s,o.y+s),Math.abs(o.x)+6400>s||Math.abs(o.y)+6400>s}function WB(e,t){let n=IB(e,t),r=new It,i=[];for(let e=0;e<AB;e++){let t=LB(e,n);r.add(t.mesh),i.push(t)}let a=RB(n);return r.add(a.mesh,a.plug),e.far&&r.add(lB(e.far,n)),{group:r,sharedUniforms:n,update(e,t,r,o,s,c,l=null){n.uCamPos.value.copy(e),n.uTime.value=s,zB(n,r,o),BB(n,c),VB(n,l),HB(i,t,e),a.plug.visible=UB(n,i,t,e)}}}var GB=`./assets/gear/ski_binding.glb`;function KB(e){let t=0,n=0;for(let r of e)for(let e=2;e<r.position.length;e+=3)t+=r.position[e],n++;return n?t/n:0}async function qB(){try{let e={high:[],low:[]};for(let t of await Rc(GB)){let n={look:t.look,brake:t.label.startsWith(`brake`),toe:t.label.startsWith(`toe`),position:t.position,normal:t.normal,index:t.index};t.group===`hi`?e.high.push(n):t.group===`lo`&&e.low.push(n)}if(!e.high.length||!e.low.length)throw Error(`no parts in the file`);if(KB(e.high.filter(e=>e.toe))>=0)throw Error(`binding faces the tail`);return e}catch(e){return console.warn(`Ski binding model not loaded, keeping the built-in one:`,e?.message??e),null}}var JB=`./assets/gear/rider_gear.glb`,YB=[`head`,`glove`,`boot`];function XB(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r of e)for(let e=0;e<r.position.length;e+=3)for(let i=0;i<3;i++)t[i]=Math.min(t[i],r.position[e+i]),n[i]=Math.max(n[i],r.position[e+i]);return{min:t,max:n}}var ZB=(e,t,n)=>Math.abs(e-t)<=n;function QB(e){let t=XB(e.head),n=XB(e.head.filter(e=>e.look===`lens`)),r=XB(e.head.filter(e=>e.look===`skin`)),i=XB(e.glove),a=XB(e.boot);if(!(n.min[2]<-.13&&n.max[2]<0)||!ZB(t.max[1],.21,.02))throw Error(`helmet does not fit the head`);if(!(r.min[2]>n.min[2]&&r.min[2]<-.11)||!ZB(r.min[1],-.089,.01))throw Error(`face does not fit the helmet`);if(!ZB(i.max[2],.1,.012)||!ZB(i.min[2],-.135,.02)||!(i.max[0]>.04))throw Error(`glove does not fit the hand`);if(!ZB(a.min[1],-.145,.004)||!ZB(a.min[2],-.203,.006)||!ZB(a.max[2],.167,.008))throw Error(`boot does not fit the binding`)}async function $B(){try{let e={high:{head:[],glove:[],boot:[]},low:{head:[],glove:[],boot:[]}};for(let t of await Rc(JB)){let n=t.group===`hi`?e.high:t.group===`lo`?e.low:null,r=t.label.split(`-`)[0];n&&YB.includes(r)&&n[r].push({look:t.look,position:t.position,normal:t.normal,index:t.index})}for(let t of[e.high,e.low]){if(YB.some(e=>!t[e].length))throw Error(`parts missing in the file`);QB(t)}return e}catch(e){return console.warn(`Rider gear model not loaded, keeping the built-in one:`,e?.message??e),null}}var eV=-22,tV=32,nV=-.14;function rV(e){D(e,e.lightIdx+1)}function iV(e){xe(e),re(e,e.camModeIdx+1)}function aV(e){let{physics:t}=e;t.state.grounded&&!t.state.crashed&&t.toggleSwitch(e.simTime,!1)&&(e.audio.playPop(.45),e.ui.toast(t.state.isSwitch?`Спиной вперёд`:`Обычная стойка`,1.8))}function oV(e){e.settings.avalanches?(xe(e),e.physics.triggerAvalanche(eV,tV)&&e.ui.toast(`Сошла лавина: уходи вбок!`,3.2)):e.ui.toast(`Лавины выключены в настройках`,2.4)}function sV(e,t,n=!1){e.settings.avalanches=!!t,e.physics&&e.physics.setAvalanchesEnabled(e.settings.avalanches),!e.settings.avalanches&&e.particles&&e.particles.clearAvalanchePuffs(),k(e),ne(e.settings),n&&e.ui.toast(e.settings.avalanches?`Лавины включены`:`Лавины выключены`,2)}function cV(e){e.fly.active||e.replay.active?xe(e):e.physics.state.crashed?e.physics.standUpHere():e.game.target?j(e,e.game.target):ze(e,e.zoneIdx)}function lV(e){e.physics.lookYawOff=0,e.physics.lookPitchOff=nV,e.ui.toast(`Взгляд по центру`,1.4)}function uV(e){let t=e.audio.toggleMute();e.ui.setMuted(!t),t&&e.settings.volume<=.01&&(e.settings.volume=e.audio.volume),k(e)}var dV=30,fV=8e6,pV=[{mime:`video/mp4;codecs=avc1`,ext:`mp4`},{mime:`video/webm;codecs=vp9`,ext:`webm`},{mime:`video/webm;codecs=vp8`,ext:`webm`},{mime:`video/webm`,ext:`webm`}];function mV(e){return typeof window.MediaRecorder!=`function`||typeof e.captureStream!=`function`?null:pV.find(e=>window.MediaRecorder.isTypeSupported(e.mime))||null}function hV(e,t){let n=null,r=null,i=[],a=!1,o=()=>{r?.getTracks().forEach(e=>e.stop()),r=null,n=null,i=[]};return{get active(){return n!==null},start(s){r=e.captureStream(dV),i=[],a=!1,n=new window.MediaRecorder(r,{mimeType:t.mime,videoBitsPerSecond:fV}),n.ondataavailable=e=>{e.data.size&&i.push(e.data)},n.onstop=()=>{let e=a&&i.length?new Blob(i,{type:t.mime.split(`;`)[0]}):null;o(),e&&s(e)},n.start()},finish(){n&&(a=!0,n.stop())},cancel(){n&&(a=!1,n.stop())}}}var gV={fov:50,aheadM:12.5,sideM:14,aimBehindM:4.5,aimUpM:1,snowGapM:3.8,aboveRiderM:5.6,propGapM:4.2},_V={minRate:.25,sideM:.35,riseM:.15,kickSide:3.8,kickUp:2.2,sizeBase:1.35,sizePerRate:.85,life:1.65,alpha:.62,expand:2.1},vV=64,yV=[`x`,`y`,`z`,`terrainY`,`yaw`,`edgeAngle`,`crouch`,`foreAft`,`slipAngle`,`turnLead`,`shiftyAngle`,`landImpact`,`grabbing`,`speed`,`grounded`,`crashed`,`isSwitch`,`slopeDeg`,`sprayRate`],bV=[`polePlantL`,`polePlantR`,`skatePhase`,`skatePush`,`insideUnweight`,`scissorSpread`,`bowWave`,`fallAngleDeg`],xV=new Map(Object.values(un).map(e=>[e.id,e])),SV={normal:new q(0,1,0),quat:new W,surface:un.POWDER};function CV(e){yV.forEach(t=>{SV[t]=e[t]}),bV.forEach(t=>{SV[t]=e[t]||0}),SV.normal.set(e.nx,e.ny,e.nz),SV.quat.set(e.qx,e.qy,e.qz,e.qw),SV.surface=xV.get(e.surfId)??un.POWDER,SV.edgeDeg=e.edgeDeg??e.edgeAngle*vV,SV.stanceMode=e.stanceMode||(e.grounded?`GLIDE`:`AIR`)}var wV=e=>({fx:Math.sin(e),fz:-Math.cos(e),rx:Math.cos(e),rz:Math.sin(e)});function TV(e,t){let{rx:n,rz:r}=wV(t.yaw),i=t.edgeAngle>=0?-1:1;e.emitPuff(t.x+n*i*_V.sideM,t.y+_V.riseM,t.z+r*i*_V.sideM,n*i*_V.kickSide,_V.kickUp,r*i*_V.kickSide,_V.sizeBase+t.sprayRate*_V.sizePerRate,_V.life,_V.alpha,_V.expand,0)}function EV(e,t){let{camera:n,terrainData:r}=e,{fx:i,fz:a,rx:o,rz:s}=wV(t.yaw),c=t.edgeAngle>=0?1:-1,l=t.x+i*gV.aheadM+o*c*gV.sideM,u=t.z+a*gV.aheadM+s*c*gV.sideM,d=Math.max(r.sampleHeight(l,u)+gV.snowGapM,t.y+gV.aboveRiderM);n.position.set(l,d,u),n.lookAt(t.x-i*gV.aimBehindM,t.y+gV.aimUpM,t.z-a*gV.aimBehindM),x(e,n,gV.propGapM,!0),n.fov=gV.fov,n.updateProjectionMatrix()}function DV(e,t){let n=e.physics.replayFrames;if(n.length===0)return null;let{replay:r}=e;if(t>0){let e=r.cursor+t*30;r.cursor=e>=n.length?0:e}let i=n.length-1,a=Math.min(i,Math.floor(r.cursor)),o=n[a];return CV(o),t>0&&o.grounded&&o.sprayRate>_V.minRate&&TV(e.particles,o),EV(e,o),{state:SV,progress:i>0?a/i:0}}var OV=15;function kV(e){let t=new Date,n=e=>String(e).padStart(2,`0`);return`${I.id}-${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}.${e}`}function AV(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}function jV(e){let t=mV(e.canvas),n=t?hV(e.canvas,t):null,r=0,i=0,a=()=>{n.finish(),e.ui.toast(`Клип сохранён в загрузки`,3)},o={supported:!!n,get recording(){return!!n?.active},get secondsLeft(){return Math.max(0,Math.ceil((r-performance.now())/1e3))},start(a=OV){if(!n||n.active||!e.replay.active)return!1;let o=e.physics.replayFrames.length,s=Math.min(a,o/30);return e.replay.cursor=Math.max(0,o-s*30),i=e.replay.cursor,r=performance.now()+s*1e3,n.start(e=>AV(e,kV(t.ext))),!0},cancel(){n?.active&&(n.cancel(),e.ui.toast(`Запись клипа прервана`,2.4))},toggle(){n?.active?o.cancel():o.start()},tick(){if(!n?.active)return;let t=e.replay.cursor<i;i=e.replay.cursor,(t||performance.now()>=r)&&a()}};return o}var MV=`(pointer: coarse) and (hover: none)`,NV=3,PV=14,FV=2.2,IV=.75,LV=.6,RV=()=>window.matchMedia(MV).matches,zV=()=>typeof window.navigator.vibrate==`function`;function BV(e){if(zV())try{window.navigator.vibrate(e)}catch{}}function VV(){let e=-1/0;return{land(e){e<FV||BV(Math.round(Math.min(60,14+e*5)))},tree(t,n){t<IV||n-e<LV||(e=n,BV(12))},crash:()=>BV([70,50,110]),finish:()=>BV([30,60,30,60,90]),tap:()=>BV(10)}}function HV(e,t){let n=e*Math.PI/180,r=t*Math.PI/180,i=-Math.cos(n)*Math.sin(r),a=Math.sin(n),o=((window.screen.orientation&&window.screen.orientation.angle)??window.orientation??0)*(Math.PI/180);return{x:i*Math.cos(o)-a*Math.sin(o),y:a*Math.cos(o)+i*Math.sin(o)}}function UV(e){let t=null,n=0,r=!1,i=0,a=e=>{if(e.beta===null||e.gamma===null)return;let n=HV(e.beta,e.gamma);t=Math.atan2(-n.x,n.y)*180/Math.PI};return{get on(){return r},async enable(){let e=window.DeviceOrientationEvent;if(!e)return`unsupported`;if(typeof e.requestPermission==`function`){let t=`denied`;try{t=await e.requestPermission()}catch{t=`denied`}if(t!==`granted`)return`denied`}return window.addEventListener(`deviceorientation`,a),r=!0,t=null,`on`},disable(){window.removeEventListener(`deviceorientation`,a),r=!1,i=0,e.tiltSteer=0},recenter(){t!==null&&(n=t)},update(a){if(!r||t===null){e.tiltSteer=0;return}let o=t-n;o=Math.sign(o)*Math.max(0,Math.abs(o)-NV),i=Math.max(-1,Math.min(1,o/23)),e.tiltSteer+=(i-e.tiltSteer)*Math.min(1,a*PV)}}}var WV={denied:`Нет доступа к наклону: разреши «Движение и ориентация» для сайта`,unsupported:`Этот браузер не сообщает наклон телефона`};async function GV(e){let{settings:t,tilt:n}=e;if(!n)return;if(t.tilt){t.tilt=!1,n.disable(),e.ui.toast(`Руль наклоном выключен`,2);return}let r=await n.enable();r===`on`?(t.tilt=!0,setTimeout(()=>n.recenter(),250),e.ui.toast(`Руль наклоном: держи телефон ровно, поворачивай как руль`,3)):e.ui.toast(WV[r],3.2)}function KV(e){let{settings:t,tilt:n}=e;n&&t.tilt&&RV()&&(n.on?n.recenter():n.enable().then(e=>{e===`on`&&setTimeout(()=>n.recenter(),250)}))}var qV=[.0024,.002],JV=[.0032,.0025],YV=220,XV=160,ZV=.009,QV=0,$V=1,eH=2,tH=150;function nH(e,t,n){e.fly.active?e.fly.cam.look(t,n):e.physics.addHeadLookDelta(t,n)}function rH(e){let{canvas:t}=e;try{if(!t.requestPointerLock||document.pointerLockElement===t)return;let e=t.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function iH(e){e.lastX=null,e.lastY=null}function aH(e,t,n,r){let{pointer:i}=e;if(t.target!==e.canvas)i.overCanvas=!1,iH(i);else{if(i.overCanvas=!0,i.normX=t.clientX/Math.max(1,window.innerWidth)*2-1,i.lastX!==null&&i.lastY!==null){let a=t.clientX-i.lastX,o=t.clientY-i.lastY;Math.abs(a)<XV&&Math.abs(o)<XV&&nH(e,a*JV[0]*n,o*JV[1]*n*r)}i.lastX=t.clientX,i.lastY=t.clientY}}function oH(e,t){if(e.gearUI.isOpen()){t.buttons&1&&t.target===e.canvas&&(e.lockerOrbit+=t.movementX*ZV);return}if(!e.started||e.replay.active||e.frozen||e.userPaused||e.studioEditing)return;let n=e.settings.lookSens,r=e.settings.invertY?1:-1;if(e.pointer.locked){let i=Math.abs(t.movementX)<YV?t.movementX:0,a=Math.abs(t.movementY)<YV?t.movementY:0;nH(e,i*qV[0]*n,a*qV[1]*n*r)}else aH(e,t,n,r)}function sH(e,t){if(!e.studioEditing){if(t.button===eH)e.physics.grabHeld=!0;else if(t.button===$V)lV(e),t.preventDefault();else if(t.button===QV&&t.target===e.canvas){if(e.gearUI.isOpen()||e.userPaused)return;e.audio.unlock(),De(e),e.fly.active&&e.pointer.locked?i(e):rH(e)}}}function cH(e){let t=!1;window.setInterval(()=>{let n=e.started&&!e.userPaused&&!e.pointer.locked&&!e.replay.active&&!e.studioEditing&&!e.gearUI?.isOpen?.();n!==t&&(t=n,document.body.classList.toggle(`ride-cursor`,n))},tH)}function lH(e){let{canvas:t,pointer:n}=e;cH(e),document.addEventListener(`pointerlockchange`,()=>{let r=n.locked;n.locked=document.pointerLockElement===t,iH(n),e.ui.setPointerLock(n.locked),r&&!n.locked&&Be(e)}),window.addEventListener(`mousemove`,t=>oH(e,t)),t.addEventListener(`pointerleave`,()=>{n.overCanvas=!1,iH(n)}),window.addEventListener(`mousedown`,t=>sH(e,t)),window.addEventListener(`mouseup`,t=>{t.button===eH&&(e.physics.grabHeld=!1),t.button===$V&&(e.physics.freeLookHeld=!1)}),t.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`wheel`,t=>{e.fly.active&&!e.studioEditing&&(t.preventDefault(),e.fly.cam.adjustSpeed(t.deltaY))},{passive:!1})}function uH(e){let{settings:t}=e,r=()=>{k(e),ne(t)};return{setQuality:t=>n(e,t),setFrameCap:t=>Ue(e,t),setVolume:n=>{e.audio.unlock(),t.volume=ke(n/100),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),r()},setLookSens:e=>{t.lookSens=v(e/100),r()},toggleInvertY:()=>{t.invertY=!t.invertY,r()},toggleMotionBlur:()=>{t.motionBlur=!t.motionBlur,r()},toggleSmoothCarve:()=>{t.smoothCarve=!t.smoothCarve,e.physics.smoothCarve=t.smoothCarve,r()},toggleAvalanches:()=>sV(e,!t.avalanches,!0),toggleTilt:()=>GV(e).then(r),resetSettings:()=>{Object.assign(t,f),e.physics.smoothCarve=t.smoothCarve,sV(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(!1),n(e,t.quality),r()}}}var dH=()=>window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,fH=(e,t)=>()=>{M(e,!1),t()};function pH(t){return{pause:()=>M(t,!0),openSettings:()=>a(t,!0),openGuide:()=>M(t,!0,`guide`),resume:()=>{M(t,!1),t.started&&dH()&&rH(t),Px(),KV(t)},respawn:fH(t,()=>t.game.target?j(t,t.game.target):ze(t,t.zoneIdx)),openGear:fH(t,()=>{t.liftRide||t.gearUI.open()}),openMap:fH(t,()=>{t.liftRide||t.gearUI.open(`map`)}),useLift:fH(t,()=>{t.liftRide||e(t)}),toggleFly:fH(t,()=>Le(t)),toggleReplay:fH(t,()=>N(t)),releaseAvalanche:fH(t,()=>oV(t))}}async function mH(e,t){let n=e.game.challengeLink(t);if(!n)e.ui.toast(`Сначала проедь трассу, чтобы был призрак`,2.6);else try{await navigator.clipboard.writeText(n),e.ui.toast(`Ссылка на вызов скопирована`,2.6)}catch{window.prompt(`Скопируй ссылку на вызов`,n)}}function hH(t){return{...uH(t),...pH(t),startRun:()=>{t.audio.unlock(),Px(),KV(t),dH()&&rH(t),RV()&&!t.started?Ne(t):me(t)},rideCourse:e=>{let n=t.game.byId.get(e);n&&(M(t,!1),j(t,n),Px(),dH()&&rH(t))},shareChallenge:e=>mH(t,e),toggleClip:()=>t.clip.toggle(),previewZone:e=>ze(t,e),pickZone:e=>{ze(t,e),se(t)},openGearFromStart:()=>t.gearUI.open(),boardLift:()=>e(t),toggleMute:()=>uV(t),setLightIdx:e=>D(t,e),setCameraIdx:e=>re(t,e),cycleCamera:()=>iV(t),cycleLight:()=>rV(t),resetRun:()=>cV(t),recenterHead:()=>lV(t)}}var{clamp:gH,smoothstep:_H,degToRad:vH}=Ht,yH=[45,110,240,480,860,1450,2250,3250,4450,5800],bH=6300,xH=23900,SH=5e3,CH=.02,wH=-.028,TH=-.022,EH=.036,DH=14,OH=.9,kH=.95,AH=.14,jH={visibility:.15,power:.35},MH=1.45,NH=.18,PH=.12,FH=.16,IH=10,LH=.18,RH=.55,zH=.08,BH=.5,VH={rate:18,limit:.042,rollLimit:.025,gain:.55,rollGain:.35,teleport:.35,minDt:.004},HH=.0085,UH=5e-4,WH=1.5,GH=.15,KH=[.5,.56],qH=new q,JH={forward:new q,right:new q,up:new q},YH={forward:new q,up:new q},XH=(e,t,n)=>e+(t-e)*Math.min(1,n);function ZH(){return{exposure:.72,hasPrevCam:!1,prevCamQuat:new W,angVel:new rt(0,0),rollVel:0,sunVis:0,godRayVis:0,sunUV:new rt(.5,.8),horizonUV:new rt(.5,.55)}}function QH(e,t,n,r,i){if(!e||i.y<=CH)return 0;let a=1/0,o=Math.max(Math.abs(t),Math.abs(r))>bH?xH:bH;for(let s of yH){let c=t+i.x*s,l=r+i.z*s;if(Math.abs(c)>o||Math.abs(l)>o)break;if(a=Math.min(a,(n+i.y*s-e.sampleHeight(c,l))/s),a<wH)return 0}return _H(Math.min(a,1e9),TH,EH)}function $H(e,t,n,r){let i=n.id===`storm`,{camera:a,keyLight:o,terrainData:s}=e,c=i?jH.visibility:QH(s,t.x,t.y+1.1,t.z,r),l=i?0:QH(s,a.position.x,a.position.y+.2,a.position.z,r),u=t.y+OH;o.target.position.set(t.x,u,t.z),o.target.updateMatrixWorld(),o.position.set(t.x,u,t.z).addScaledVector(r,DH);let d=i?jH.power:AH+.86*c;return o.intensity=n.sunIntensity*kH*d,{atRider:c,atCamera:l}}function eU(e,t,n,r,i){let a=e.optics,o=JH.forward.dot(t),s=0;return a.godRayVis=0,!r&&o>zH&&(qH.copy(e.camera.position).addScaledVector(t,SH).project(e.camera),a.sunUV.set(qH.x*.5+.5,qH.y*.5+.5),a.godRayVis=_H(o,zH,BH),o>LH&&n.atCamera>.01&&(s=n.atCamera*_H(o,LH,RH))),a.sunVis=e.frozen?s:XH(a.sunVis,s,i*IH),o}function tU(e,t,n,r,i,a,o){let s=e.optics,c=Math.max(0,a)*i.atCamera,l=(1-Math.max(0,t.normal.dot(r))*i.atRider)*FH,u=n.exposure*(1-c*NH-s.sunVis*PH+l);s.exposure=e.frozen?u:XH(s.exposure,u,o*MH)}function nU(e,t){let n=e.optics;if(n.hasPrevCam&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.liftRide&&t>UH){YH.forward.set(0,0,-1).applyQuaternion(n.prevCamQuat),YH.up.set(0,1,0).applyQuaternion(n.prevCamQuat);let r=YH.forward.dot(JH.right),i=YH.forward.dot(JH.up);if(Math.hypot(r,i)<VH.teleport){let a=HH/Math.max(VH.minDt,t),o=1/Math.tan(vH(e.camera.fov*.5)),s=Math.min(1,t*VH.rate),c=o*a*VH.gain;n.angVel.x+=(gH(r*c,-VH.limit,VH.limit)-n.angVel.x)*s,n.angVel.y+=(gH(i*c,-VH.limit,VH.limit)-n.angVel.y)*s;let l=YH.up.dot(JH.right)*a*VH.rollGain;n.rollVel+=(gH(l,-VH.rollLimit,VH.rollLimit)-n.rollVel)*s}else n.angVel.set(0,0),n.rollVel=0}else(e.frozen||e.liftRide)&&(n.angVel.set(0,0),n.rollVel=0);n.prevCamQuat.copy(e.camera.quaternion),n.hasPrevCam=!0}function rU(e,t){let{horizonUV:n}=e.optics;if(t.speed>WH){qH.set(t.vx/t.speed,t.vy/t.speed,t.vz/t.speed);let r=qH.dot(JH.forward);if(Math.abs(r)>GH){qH.multiplyScalar(r>=0?SH:-5e3).add(e.camera.position).project(e.camera),n.set(gH(qH.x*.5+.5,-.35,1.35),gH(qH.y*.5+.5,-.25,1.25));return}}n.set(KH[0],KH[1])}function iU(e,t,n,r,i,a){let o=e.camera.quaternion;JH.forward.set(0,0,-1).applyQuaternion(o),JH.right.set(1,0,0).applyQuaternion(o),JH.up.set(0,1,0).applyQuaternion(o),tU(e,t,n,r,i,eU(e,r,i,n.id===`storm`,a),a),nU(e,a),rU(e,t)}var aU=.85,oU=.6,sU=.16,cU=6,lU=.38,uU=7.2,dU=8,fU=.85,pU=14,mU=0,hU=1,gU={size:1.8,life:2.4,alpha:.42,expand:1.8},_U={size:1.4,life:1.6,alpha:.6,expand:2},vU={count:26,spread:6.2,sizeMin:1,sizeMax:2.6,life:1.9,alpha:.56,expand:2.1},yU={count:12,spread:3.2,sizeMin:.65,sizeMax:1.35,life:1.05,alpha:.54,expand:1.8},bU={reach:.5,radius:1.35,depth:1,berm:1,glint:.5},xU={reach:.2,radius:.8,depth:.9,berm:.85,glint:.3},SU={reach:.24,depth:.95,berm:.92,glint:.6},CU=e=>(Math.random()-.5)*e;function wU(e,t,n,r,i,a,o,s,c=mU){e.particles.emitPuff(t,n,r,i,a,o,s.size,s.life,s.alpha,s.expand,c)}function TU(e,t,n,r,i){e.particles.emitBurst(t,n,r,i.count,i.spread,i.sizeMin,i.sizeMax,i.life,i.alpha,i.expand,mU)}function EU(e,t){e.lensWet=Math.min(aU,e.lensWet+t)}function DU(e,t){if(e.particles.emitCarveRoosterTail(t),!t.sluff||Math.random()>=lU)return;let n=Math.hypot(t.slopeX,t.slopeZ)||1;wU(e,t.x,t.y+.18,t.z,t.slopeX/n*uU,-1,t.slopeZ/n*uU,gU)}function OU(e,t){let n=t.powder,r=n?.56:.34;e.audio.playPolePlant(t.side,t.strength,n),e.trackBuffer.stampPoleDimple(t.x,t.z,n?.15:.11,r),TU(e,t.x,t.y+.06,t.z,{count:n?5:3,spread:1.15+t.strength*.75,sizeMin:.18,sizeMax:.36,life:.55+t.strength*.25,alpha:r,expand:.65})}function kU(e,t){let n=6.2+t.strength*5.4,r=-t.dirZ,i=t.dirX;for(let a=0;a<2;a++){let o=CU(.65),s=t.dirX*n+CU(.9),c=t.dirZ*n+CU(.9),l=.42+t.strength*.42,u=1.35+Math.random()*.55;wU(e,t.x+r*o,t.y+.05+a*.04,t.z+i*o,s,-.65,c,{size:l,life:u,alpha:.36+t.strength*.22,expand:.72})}}function AU(e,t,n,r=0){e.trackBuffer.stampCapsule(t.x-n.reach,t.z-r,t.x+n.reach,t.z+r,n.radius,n.depth,n.berm,n.glint,0)}function jU(e,t){e.audio.playImpact(Math.min(1,t.impact/pU),t.powder,!1),AU(e,t,{...SU,radius:.48+Math.min(.85,t.impact*.055)}),TU(e,t.x,t.y+.2,t.z,{count:Math.min(22,8+Math.round(t.impact*1.2)),spread:3.8+t.impact*.35,sizeMin:.85,sizeMax:2,life:1.5,alpha:.5,expand:1.9}),t.powder&&t.impact>cU&&EU(e,sU),e.haptics?.land(t.impact)}function MU(e,t){e.audio.playImpact(1,!0,!0),AU(e,t,bU,bU.reach),TU(e,t.x,t.y+.25,t.z,vU),e.lensWet=oU,e.haptics?.crash()}function NU(e,t){AU(e,t,xU);let n=CU(4),r=CU(4);wU(e,t.x,t.y+.2,t.z,n,2,r,_U)}function PU(e){e.audio.playAvalancheCrack();let t=e.physics.avalanche;for(let n=-8;n<=dU;n++){let r=n/dU*t.width*fU,i=t.originX-t.dirZ*r,a=t.originZ+t.dirX*r,o=e.terrainData.sampleHeight(i,a),s=t.dirX*10+CU(3),c=2.8+Math.random()*2.8,l=t.dirZ*10+CU(3),u=3.4+Math.random()*2.8;wU(e,i,o+1.2,a,s,c,l,{size:u,life:2.8,alpha:.78,expand:2.6},hU)}}var FU={track:(e,t)=>e.trackBuffer.stampTwinSkis(t.lA,t.lB,t.rA,t.rB,t.radius,t.depth,t.berm,t.iceGlint,t.skew),spray:DU,polePlant:OU,treeWhoosh:(e,t)=>{e.audio.playTreeWhoosh(t.pan,t.closeness,t.speed),e.haptics?.tree(t.closeness,e.simTime)},bootCreak:(e,t)=>e.audio.playBootCreak(t.strength),sluffStream:kU,pop:(e,t)=>{e.audio.playPop(t.charge),TU(e,t.x,t.y+.1,t.z,yU)},land:jU,crash:MU,crashTrail:NU,avalancheStart:PU};function IU(e){let t=e.physics.events;for(let n of t)FU[n.type]?.(e,n);t.length=0}function LU(e){e.simTime+=F,e.physics.step(F,e.simTime),IU(e),e.game.onStep()}var RU=56,zU=.68,BU=.032,VU=1.5,HU=90,UU=.02,WU=3530913,GU=16734799,KU=1e3,qU=1.5,JU=15,YU=12;function XU(){let e=new Tt(new Float32Array(336),3);e.setUsage(pt);let t=[];for(let e=0;e<RU;e++){let n=e*2,r=n+1,i=(e+1)%RU*2,a=i+1;t.push(n,i,r,r,i,a)}let n=new Ut;n.setAttribute(`position`,e),n.setIndex(t);let r=b(new Wt({color:WU,side:2,fog:!1,transparent:!0,blending:0,depthTest:!1,depthWrite:!1})),i=new Et(n,r);return i.name=`fly_aim`,i.frustumCulled=!1,i.renderOrder=KU,i.visible=!1,i}function ZU(e){let{scene:t,terrainData:n,fly:r}=e,i=XU();t.add(i);let a=new q,o=!1,s=1/0,c=1/0,l=0,u=e=>{let t=i.geometry.attributes.position;for(let r=0;r<RU;r++){let i=r/RU*Math.PI*2,o=Math.cos(i),s=Math.sin(i);for(let i=0;i<2;i++){let c=i===0?e*zU:e,l=a.x+o*c,u=a.z+s*c;t.setXYZ(r*2+i,l,n.sampleHeight(l,u),u)}}t.needsUpdate=!0,s=a.x,c=a.z,l=e};return{update(){if(o=!!r.cam.aimPoint(a),i.visible=o,!o)return;let t=e.camera.position.distanceTo(a),n=Ht.clamp(t*BU,VU,HU);(Math.hypot(a.x-s,a.z-c)>n*UU||Math.abs(n-l)>n*UU)&&u(n),i.material.color.setHex(r.cam.canLandAt(a.x,a.z)?WU:GU)},hide(){o=!1,i.visible=!1},get hasPoint(){return o},freeSpot(e,t){if(!o)return null;if(!e.touches(a.x,a.z,t))return{x:a.x,z:a.z};for(let n=qU;n<=JU;n+=qU)for(let r=0;r<YU;r++){let i=r/YU*Math.PI*2,o=a.x+Math.cos(i)*n,s=a.z+Math.sin(i)*n;if(!e.touches(o,s,t))return{x:o,z:s}}return null}}}var{clamp:QU}=Ht,$U=.08,eW=.8,tW=1.15,nW=5e-4,rW=.85,iW=.28,aW=.22,oW=3.05,sW=44,cW=48,lW=22,uW=68,dW={alpenglow:.92,afternoon:.8,morning:.65},fW=4.2,pW=2,mW=new q,hW={state:null,focus:new rt,thirdPerson:!1,replayProgress:0},gW={now:0,state:null,replayProgress:0,altitude:null,speedKmh:null};function _W(e,t){let n=e.physics.state,r=t.id===`storm`?.65:n.y>2900?.24:.08;if(Math.random()>=r)return;let i=Math.random()*Math.PI*2,a=16+Math.random()*48,o=n.x+Math.cos(i)*a,s=n.z+Math.sin(i)*a,c=e.terrainData.sampleTerrain(o,s);c.curv>.54&&c.rawY>2400&&e.particles.emitPuff(o,c.y+.35,s,5.5+Math.random()*4.5,.4+Math.random()*1.1,2.2+Math.random()*2.5,2.4+Math.random()*3.2,2.7,.28,1.4,2)}function vW(e,t,n){let{physics:r,pointer:i,clock:a}=e;if(!i.locked&&i.overCanvas&&Math.abs(i.normX)>eW){let e=(Math.abs(i.normX)-eW)/.19999999999999996;r.addHeadLookDelta(Math.sign(i.normX)*e*tW*t,0)}for(e.tilt?.update(t),a.physAccum=Math.min($U,a.physAccum+t);a.physAccum>=F;)LU(e),a.physAccum-=F;e.trackBuffer.recenterIfNeeded(r.state.x,r.state.z,n.id===`storm`?nW:0),e.particles.emitAvalancheWave(r.avalanche,e.terrainData,t),_W(e,n)}function yW(e,t){let n=e.physics.state.faceShotIntensity;e.lensWet=n>.4?Math.min(rW,e.lensWet+t*n*.25):Math.max(0,e.lensWet-t*iW)}function bW(e,t,n){let{camera:r}=e;hW.thirdPerson=!0,e.frozen||(e.lockerOrbit+=n*aW);let i=t.yaw+e.lockerOrbit,a=t.x+Math.sin(i)*oW,o=t.z-Math.cos(i)*oW;r.position.set(a,Math.max(e.terrainData.sampleHeight(a,o)+.55,t.y+1.28),o),r.lookAt(t.x,t.y+.88,t.z),r.fov=sW;let s=window.innerWidth>640,c=s?Math.min(250,window.innerWidth*.2):0,l=s?0:window.innerHeight*.26;c||l?r.setViewOffset(window.innerWidth,window.innerHeight,-c,l,window.innerWidth,window.innerHeight):r.updateProjectionMatrix()}function xW(e,t){let{camera:n}=e;hW.thirdPerson=!0;let r=Math.sin(t.yaw),i=-Math.cos(t.yaw),a=Math.cos(t.yaw),o=Math.sin(t.yaw),s=e.inspectView===`body_back`,c=t.x+(s?-r*2.15+a*1.15:r*2.05+a*1.32),l=t.z+(s?-i*2.15+o*1.15:i*2.05+o*1.32);n.position.set(c,Math.max(e.terrainData.sampleHeight(c,l)+.65,t.y+(s?1.55:1.32)),l),n.lookAt(t.x+r*.08,t.y+.96,t.z+i*.08),n.fov=cW,n.updateProjectionMatrix()}function SW(e,t,n){let{fly:r,physics:i}=e;r.analog.fore=i.touchFore+i.gamepadFore,r.analog.strafe=i.touchSteer+i.gamepadSteer,r.analog.lift=r.padLift+ +!!i.jumpHeld-+!!i.touchPoleHeld,r.cam.update(n&&!e.frozen?t:0,r.keys,r.analog),r.aim??=ZU(e),r.aim.update(),r.cam.focusPoint(hW.focus),hW.thirdPerson=!0}function CW(e,t,n){let r=e.physics.state;if(hW.state=r,hW.thirdPerson=!1,hW.replayProgress=0,hW.focus.set(r.x,r.z),e.fly.active)SW(e,t,n);else if(e.replay.active){let n=DV(e,e.frozen?0:t);n&&(hW.state=n.state,hW.replayProgress=n.progress,hW.focus.set(n.state.x,n.state.z),hW.thirdPerson=!0)}else e.liftRide?ye(e,hW,t):e.inspectView===`locker`?bW(e,r,t):e.inspectView&&xW(e,r);e.fly.active||e.replay.active||e.inspectView||e.liftRide||(ee[e.camModeIdx]===`third`?(hW.thirdPerson=!0,te(e,r,n?t:0)):_e(e,t)),e.camera.updateMatrixWorld(!0)}function wW(e){let{camera:t,audio:n}=e;!e.fly.active&&!e.liftRide?n.setListener():(t.getWorldDirection(mW),n.setListener(t.position.x,t.position.y,t.position.z,Math.atan2(mW.x,-mW.z)))}function TW(e,t,n,r,i,a){let{camera:o}=e;e.skySys.update(o.position,t,n,r),e.terrainSys.update(o.position,hW.focus,t,n,r,e.trackBuffer,e.physics.avalanche),e.propsSys.update(o.position,t,n,r),e.npcSkiers&&e.npcSkiers.update(o,r,hW.state,e.inspectView?7:1.1,n,e.quality.tier),e.particles.update(a&&!e.frozen?i:0,o.position,window.innerHeight*e.dpr,o.fov,t,n,e.simTime),wW(e),e.audio.update(e.physics.state,t,e.physics.avalanche,i)}function EW(e,t,n,r){let{optics:i,physics:a,quality:o,settings:s}=e,c=a.state,l=t.id===`storm`,u=hW.state.speed*3.6,d=e.fly.active||e.replay.active||e.inspectView,f=RV();e.post.render(e.scene,e.camera,{exposure:i.exposure,bloomStrength:l?.1:t.id===`alpenglow`?.34:.27,skipBloom:o.skipBloom,skipGodRays:o.skipGodRays,disableMotionBlur:!s.motionBlur||o.forceSharp||f,barrel:(r===`gopro`||r===`chesty`)&&n?.055:0,speedFactor:d?0:QU((u-lW)/uW,0,1.15),angVel:i.angVel,rollVel:i.rollVel,horizonUV:i.horizonUV,sunUV:i.sunUV,sunVis:l?0:i.sunVis,godRayVis:i.godRayVis,godRayStrength:l?0:dW[t.id]??.42,sunColor:t.sunColor,faceShot:n?c.faceShotIntensity:0,lensWet:n?e.lensWet:0,breath:n?QU((c.breathing-.15)*(1-u/20),0,1):0,stormStreaks:l?.88:0,time:e.frozen?fW:e.simTime})}function DW(e){let{camera:t,liftRide:n,fly:r}=e;gW.now=e.simTime,gW.state=hW.state,gW.replayProgress=hW.replayProgress,gW.altitude=null,gW.speedKmh=null,n&&n.stand<.5&&(gW.altitude=t.position.y-pW),r.active&&(gW.altitude=t.position.y,gW.speedKmh=r.cam.speed*3.6),e.ui.update(gW),T(e);let i=e.physics.state,a=n||r.active?t.position:i,o=e.started&&e.hudMode===0&&!e.replay.active&&!e.gearUI.isOpen();e.minimap.update(a.x,a.z,r.active?r.cam.yaw:i.yaw,o,n?n.lift.idx:-1)}function OW(e,t,n=!0){let r=le[e.lightIdx],i=de(r);e.touchHold&&(e.liftRide||e.fly.active||e.replay.active)&&fe(e,!0),n&&e.started&&!e.touchHold&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.inspectView&&!e.liftRide?(vW(e,t,r),yW(e,t)):n&&!e.frozen&&(e.simTime+=t,e.started&&!e.touchHold&&e.game.cancelRun()),CW(e,t,n),e.game.updateGhost();let a=$H(e,hW.state,r,i),o=e.frozen?e.simTime||fW:e.simTime,s=ee[e.camModeIdx],c=!hW.thirdPerson&&!e.fly.active&&!e.replay.active;e.skiRig.update(hW.state,e.frozen?.016:t,hW.thirdPerson,o,i,r.id===`storm`,e.physics.lookYawOff,a.atRider,r.id===`alpenglow`,s===`chesty`&&c,r),iU(e,hW.state,r,i,a,t),TW(e,r,i,o,t,n),EW(e,r,c,s),e.clip.tick(),DW(e)}var{clamp:kW,degToRad:AW}=Ht,jW=64,MW=6.5;function NW(e,t){if(t!==`body_close`&&t!==`body_back`)return;e.inspectView=t;let n=e.physics.state;n.edgeAngle=.22,n.edgeDeg=n.edgeAngle*jW,n.polePlantR=.35,n.crouch=.18,n.speed=MW,n.vx=Math.sin(n.yaw)*MW,n.vz=-Math.cos(n.yaw)*MW}function PW(e,t){let{physics:n,terrainData:r,trackBuffer:i}=e,a=n.state,o=a.x+Math.sin(a.yaw)*t,s=a.z-Math.cos(a.yaw)*t,c=r.sampleTerrain(o,s);a.x=o,a.z=s,a.y=c.y,a.terrainY=c.y,a.surface=c.surface,a.slopeDeg=c.slopeDeg,a.normal.set(c.nx,c.ny,c.nz),n._smoothNormal.set(c.nx,c.ny,c.nz),i.reset(o,s)}function FW(e){let{params:t,physics:n}=e,r=t.has(`fwdOff`);r&&PW(e,parseFloat(t.get(`fwdOff`))||0),t.has(`yawAdd`)&&(n.state.yaw+=AW(parseFloat(t.get(`yawAdd`))||0)),(r||t.has(`yawAdd`))&&n._updateGroundedQuaternion()}function IW(e){let{params:t,physics:n}=e,r=n.state;if(t.has(`edge`)){let e=kW(parseFloat(t.get(`edge`))||0,-1,1);r.edgeAngle=e,r.edgeDeg=e*jW,r.insideUnweight=e*.72,r.stanceMode=Math.abs(e)>.25?`CARVE`:`GLIDE`}t.has(`foreAft`)&&(r.foreAft=kW(parseFloat(t.get(`foreAft`))||0,-1,1)),t.get(`breath`)&&(r.breathing=parseFloat(t.get(`breath`)))}function LW(e){let{params:t,physics:n}=e;FW(e),IW(e),t.has(`lookYaw`)&&(n.lookYawOff=AW(parseFloat(t.get(`lookYaw`)))),t.has(`lookPitch`)&&(n.lookPitchOff=AW(parseFloat(t.get(`lookPitch`))))}var{clamp:RW,radToDeg:zW,degToRad:BW}=Ht,VW=(e,t)=>+e.toFixed(t),HW=new q;function UW(e){return HW.set(0,0,-1).applyQuaternion(e.quaternion),{camYawDeg:VW(zW(Math.atan2(HW.x,-HW.z)),1),camPitchDeg:VW(zW(Math.asin(RW(HW.y,-1,1))),1)}}function WW(e){return{x:e.x,y:e.y,z:e.z,speedKmh:VW(e.speed*3.6,1),slopeDeg:VW(e.slopeDeg,1),edgeDeg:VW(e.edgeDeg||0,1),fallAngleDeg:VW(e.fallAngleDeg||0,1),uphillEdge:e.uphillEdge||0,slipAngleDeg:VW(zW(e.slipAngle||0),1),sideslip:VW(e.sideslip||0,3),washOut:VW(e.washOut||0,3),carveLoadG:VW(e.carveLoadG||1,2),stanceMode:e.stanceMode||`GLIDE`,surface:e.surface.id,grounded:e.grounded,isSwitch:e.isSwitch,crashed:e.crashed,airTime:VW(e.airTime,2),peakAirHeight:VW(e.peakAirHeight,2),faceShot:VW(e.faceShotIntensity,3),sprayRate:VW(e.sprayRate,2),landImpact:VW(e.landImpact,3),crouch:VW(e.crouch,3),skiYawDeg:VW(zW(e.yaw),1)}}function GW(e){return e?{lift:e.lift.name,phase:e.phase,stand:VW(e.stand,2),progress:VW(e.progress||0,3)}:null}function KW(e){let{physics:t,camera:n,settings:r,quality:i}=e;return{...WW(t.state),...UW(n),skiDiag:e.skiRig?{...e.skiRig.lastDiag}:null,avyActive:t.avalanche.active,avyFront:VW(t.avalanche.frontDist,1),avalanchesEnabled:r.avalanches,lensWet:VW(e.lensWet,3),replayFrames:t.replayFrames.length,flyActive:e.fly.active,replayActive:e.replay.active,paused:e.userPaused,headSteerEnabled:t.headSteerEnabled,pointerLocked:e.pointer.locked,lookYawDeg:VW(zW(t.lookYawOff),1),camPos:[VW(n.position.x,3),VW(n.position.y,3),VW(n.position.z,3)],landDisp:VW(t._landDisp,4),switchSpinRemDeg:VW(zW(t._switchSpinRem),1),msaaSamples:e.post.msaaSamples,qualityMode:r.quality,activeTier:i.tier,dpr:VW(e.dpr,2),motionBlur:r.motionBlur,smoothCarve:r.smoothCarve,started:e.started,touchHold:e.touchHold,zone:e.terrainData.meta.dropZones[e.zoneIdx].id,resort:I.id,gear:{...e.gear},liftRide:GW(e.liftRide),light:le[e.lightIdx].id,cam:ee[e.camModeIdx],props:e.propsSys.stats,fps:Math.round(e.clock.fps),ready:!0}}function qW(e,t,n,r=null){let{physics:i,terrainData:a,trackBuffer:o}=e,s=a.sampleTerrain(t,n),c=i.state;c.x=t,c.z=n,c.y=s.y,c.terrainY=s.y,c.vx=0,c.vy=0,c.vz=0,c.speed=0,c.grounded=!0,c.crashed=!1,c.isSwitch=!1,c.edgeAngle=0,c.edgeDeg=0,c.slipAngle=0,c.sideslip=0,c.washOut=0,c.prevLeftSki=null,c.prevRightSki=null,c.surface=s.surface,c.slopeDeg=s.slopeDeg,c.normal.set(s.nx,s.ny,s.nz),i._smoothNormal.set(s.nx,s.ny,s.nz),r!==null&&(c.yaw=BW(r)),i._updateGroundedQuaternion(),o.reset(t,n)}function JW(e,t,n=[]){let{physics:r}=e;r.keys.clear(),n.forEach(e=>r.keys.add(e));let i=Math.round(t/F);for(let t=0;t<i;t++)LU(e);r.keys.clear()}function YW(e,t,n=[],r=null){if(!e.fly.active)return;r&&e.fly.cam.look(r[0],r[1]);let i=new Set(n),a={fore:0,strafe:0,lift:0};for(let n=0;n<t;n+=1/60)e.fly.cam.update(1/60,i,a)}function XW(e,t){for(let n=0;n<t&&e.liftRide;n+=.05)e.simTime+=.05,OW(e,.016,!1);return e.liftRide?VW(e.liftRide.progress||0,3):`arrived`}function ZW(e){let{physics:t,terrainData:n,propsSys:r}=e;return{setZone:t=>{let r=n.meta.dropZones.findIndex(e=>e.id===t);r>=0&&ze(e,r)},setPosition:(t,n,r)=>qW(e,t,n,r),setLight:t=>{let n=le.findIndex(e=>e.id===t);n>=0&&D(e,n)},setCam:t=>{let n=ee.indexOf(t);n>=0&&re(e,n)},setLook:(e,n)=>{t.lookYawOff=BW(e),t.lookPitchOff=BW(n),t.clampLookOffsets()},moveHead:(e,n=0)=>t.addHeadLookDelta(BW(e),BW(n)),lifts:()=>r.resort?r.resort.lifts.map(e=>({idx:e.idx,name:e.name,base:e.base,top:e.top,exit:e.exit})):[],pistes:()=>n.meta.resort?n.meta.resort.pistes:[],sampleTerrain:(e,t)=>{let r=n.sampleTerrain(e,t);return{y:r.y,slopeDeg:r.slopeDeg,surface:r.surface.id}}}}function QW(e){let{physics:t}=e;return{standUp:()=>t.standUpHere(),crashNow:()=>VT(t,`impact:9`,t.state.y,9,e.simTime),polePush:(n=0)=>t.triggerPoleStroke(n,e.simTime,1),stepSeconds:(t,n)=>JW(e,t,n),triggerAvalanche:()=>t.triggerAvalanche(-22,30),setAvalanches:t=>sV(e,!!t,!1),toggleSwitch:(n=!1)=>t.toggleSwitch(e.simTime,n),triggerJump:(e=.85)=>{t.state.popCharge=e,t.prevJumpHeld=!0,t.keys.delete(`Space`)},setGear:t=>{Object.assign(e.gear,t),d(e.gear),je(e)},startLift:t=>o(e,t),finishLift:()=>c(e),advanceLift:t=>XW(e,t),enableTilt:()=>e.tilt?e.tilt.enable():`unsupported`,recenterTilt:()=>e.tilt?.recenter(),tiltSteer:()=>VW(t.tiltSteer||0,3)}}function $W(e){let{game:t}=e;return{courses:()=>t.courses.map(e=>({id:e.id,name:e.name,secret:e.secret,length:Math.round(e.length),drop:Math.round(e.drop),gates:e.gates.length})),axis:e=>t.byId.get(e)?.axis.points.map(e=>[e[0],e[1]])??null,gates:e=>t.byId.get(e)?.gates.map(e=>({x:e.x,z:e.z,half:e.half}))??null,ride:n=>{let r=t.byId.get(n);r&&j(e,r)},state:()=>t.debugState(),leaveCourse:()=>{t.cancelRun(),t.forgetTarget()},previewFinish:(e,n,r=null)=>t.previewFinish(e,n,r),challengeLink:e=>t.challengeLink(e),recordClip:t=>e.clip.start(t),clipState:()=>({supported:e.clip.supported,recording:e.clip.recording})}}function eG(e){let{quality:t}=e;return{getState:()=>KW(e),toggleFly:(t=null)=>Le(e,t),landFly:()=>ue(e),stepFly:(t,n,r)=>YW(e,t,n,r),flyAtTopSpeed:()=>e.fly.cam.adjustSpeed(-1e5),toggleReplay:()=>N(e),setHud:t=>Ve(e,t),setQuality:t=>n(e,t),tweak:({lod:n=null,fast:r=null,low:i=null,shadows:a=null,blur:o=null,native:s=null,sharpen:c=void 0,level:l=null}={})=>{l!==null&&t.phoneLevel!=null&&(t.phoneLevel=l,t.governor.level=l,t.governor.tier=t.governor.ladder[l].tier,t.governor.hold(performance.now(),1e9),h(e,t.governor.tier)),o!==null&&(e.settings.motionBlur=!!o),(s!==null||c!==void 0)&&(s!==null&&(t.nativeOutput=!!s),c!==void 0&&(t.sharpenOverride=c),h(e,t.tier)),n!==null&&e.propsSys&&(e.propsSys.stats.render.forest.lodScale=n),r!==null&&(t.skipGodRays=!!r,t.skipBloom=!!r),i!==null&&L(!!i),a!==null&&(e.keyLight.castShadow=!!a)},setFrameCap:t=>Ue(e,t),getFrameStats:()=>({drawn:e.clock.framesDrawn,cap:t.pacer.cap,scale:t.renderScale,tier:t.tier,dpr:VW(e.dpr,3),simTime:VW(e.simTime,4),weakRenderer:t.weak,cpuMs:VW(e.clock.cpuMs,2),level:t.phoneLevel??null,out:e.canvas.width,log:t.governor&&t.governor.log?t.governor.log.slice():null,floor:t.governor?t.governor.floor??null:null,refreshMs:VW(t.pacer.period,3),stride:t.pacer.stride,rate:VW(t.pacer.rate,2)}),toggleSettings:(t=null)=>a(e,t),setPaused:(t=!0,n=`menu`)=>M(e,!!t,n),runDemo:t=>NW(e,t),renderOnce:()=>OW(e,.016,!1),game:$W(e),openLocker:(t=null)=>e.gearUI.open(t),closeLocker:()=>e.gearUI.close()}}function tG(e){let t={...eG(e),...ZW(e),...QW(e)};window.__SKISIM__=t,window.__CHAMONIX_SIM__=t}var nG=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),rG=new Set([`KeyW`,`ArrowUp`,`Space`,`Enter`,`KeyF`,`KeyQ`,`KeyE`]),iG=new Set([`Space`,`KeyK`]),aG={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Digit5:4,Digit6:5},oG={KeyT:rV,KeyC:iV,KeyV:e=>Le(e),KeyP:e=>N(e),KeyL:lV,KeyG:oV,KeyX:aV,Escape:e=>{e.replay.active||e.inspectView?xe(e):e.started&&M(e,!0)},KeyO:e=>a(e),KeyR:cV,KeyM:uV,KeyH:e=>Fe(e,e.hudMode+1)},sG={KeyV:e=>Le(e,!1),Escape:e=>Le(e,!1),Enter:ue,KeyF:i,KeyT:rV,KeyH:e=>Fe(e,e.hudMode+1),KeyM:uV};function cG(e,t){let n=sG[t.code];n?t.repeat||n(e):e.fly.keys.add(t.code)}function lG(e,t){t.code===`KeyB`&&e.replay.active?t.repeat||e.clip.toggle():t.code in aG?ze(e,aG[t.code]):oG[t.code]&&oG[t.code](e)}function uG(t,n){if(nG.has(n.code)&&n.preventDefault(),t.audio.unlock(),t.userPaused)n.repeat||n.code!==`Escape`&&n.code!==`KeyO`||M(t,!1);else if(t.gearUI.isOpen())(n.code===`Escape`||n.code===`KeyI`)&&t.gearUI.close();else if(n.code===`KeyN`)n.repeat||t.minimap.toggle();else if(t.liftRide){if(n.repeat)return;n.code===`Escape`?M(t,!0):iG.has(n.code)&&c(t)}else n.code===`KeyI`?t.gearUI.open():n.code===`KeyK`?n.repeat||e(t):(!t.started&&rG.has(n.code)&&me(t),t.fly.active?cG(t,n):(t.physics.keys.add(n.code),lG(t,n)))}function dG(e){window.addEventListener(`keydown`,t=>uG(e,t)),window.addEventListener(`keyup`,t=>{e.physics.keys.delete(t.code),e.fly.keys.delete(t.code)}),window.addEventListener(`blur`,()=>e.fly.keys.clear())}var fG={A:0,B:1,X:2,Y:3,L1:4,R1:5,L2:6,R2:7,SELECT:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15},pG=.35,mG=.25,hG=.08,gG=2.5,_G=1.9,vG={lx:.1,ly:.12,rx:.13,ry:.13},yG=[`lx`,`ly`,`rx`,`ry`],bG=.45,xG=.55,SG=[[fG.DOWN,e=>Le(e)],[fG.A,e=>{e.fly.active&&ce(e)}],[fG.Y,iV],[fG.X,aV],[fG.UP,rV],[fG.LEFT,e=>ze(e,e.zoneIdx-1)],[fG.RIGHT,e=>ze(e,e.zoneIdx+1)],[fG.SELECT,cV]],CG=new Set;function wG(){try{return[...navigator.getGamepads?.()??[]].find(e=>e?.connected)??null}catch{return null}}function TG(){let e=wG();return e?(e.id||`Контроллер`).split(`(`)[0].trim().slice(0,24):null}function EG(e,t){let n=Math.abs(e);if(n<=t)return 0;let r=(n-t)/(1-t);return Math.sign(e)*(r*bG+r**3*xG)}function DG(e){Object.assign(e,{gamepadSteer:0,gamepadFore:0,gamepadBrake:0,gamepadCork:0,gamepadJump:!1,gamepadGrab:!1})}function OG(e){let t={};yG.forEach((n,r)=>{t[n]=EG(e.axes[r]||0,vG[n])});let n=t=>e.buttons[t]?.value??0,r=t=>!!e.buttons[t]&&(e.buttons[t].pressed||e.buttons[t].value>pG),i=e=>{let t=r(e),n=t&&!CG.has(e);return t?CG.add(e):CG.delete(e),n};return{...t,level:n,isDown:r,pressedNow:i}}function kG(e,t,n){let{physics:r,settings:i,fly:a}=e,{level:o,isDown:s,lx:c,ly:l,rx:u,ry:d}=t,f=o(fG.L2);if(a.padLift=o(fG.R2)-f,r.gamepadSteer=c,r.gamepadFore=-l,r.gamepadBrake=f>hG?f:0,r.gamepadJump=s(fG.A)||o(fG.R2)>pG,r.gamepadGrab=s(fG.B),r.gamepadCork=Number(s(fG.R1))-Number(s(fG.L1)),!u&&!d||!e.started||e.replay.active||e.frozen)return;let p=u*gG*i.lookSens*n,m=d*_G*i.lookSens*(i.invertY?1:-1)*n;a.active?a.cam.look(p,m):r.addHeadLookDelta(p,m)}function AG(e,t){if(e.liftRide||e.gearUI?.isOpen()||!e.physics)return;let n=wG();if(!n){DG(e.physics);return}let r=OG(n);if(r.pressedNow(fG.START)&&e.started&&M(e,!e.userPaused),e.userPaused)return;let i=Math.abs(r.lx)>mG||Math.abs(r.ly)>mG||r.isDown(fG.A)||r.isDown(fG.R2);!e.started&&i&&(e.audio.unlock(),me(e)),kG(e,r,t);for(let[t,n]of SG)r.pressedNow(t)&&n(e)}var jG=`skisim-run`;function MG(e){let t=null,n=!1,r=()=>e.started&&!e.userPaused&&!document.hidden;return{sync:()=>{let e=window.navigator;e.wakeLock&&typeof e.wakeLock.request==`function`&&(r()&&!t&&!n?(n=!0,e.wakeLock.request(`screen`).then(e=>{t=e,t.addEventListener(`release`,()=>{t=null})},()=>{}).finally(()=>{n=!1})):!r()&&t&&(t.release().catch(()=>{}),t=null))}}}function NG(e){let t=!1,n=()=>{!t&&e.started&&(t=!0,window.history.pushState({[jG]:!0},``))};return window.addEventListener(`popstate`,()=>{t&&(t=!1,e.started&&!e.userPaused&&M(e,!0),n())}),{arm:n}}function PG(e){if(!RV())return;let t=MG(e),n=NG(e);document.addEventListener(`visibilitychange`,()=>{document.hidden&&e.started&&!e.userPaused&&M(e,!0),t.sync()}),window.setInterval(()=>{n.arm(),t.sync()},1e3)}var FG=85,IG=.0042,LG=.0034,RG=90,zG=.08,BG=[`pointerup`,`pointercancel`,`pointerleave`],VG=e=>Math.min(1,Math.max(-1,e));function HG(){return{id:null,x:0,y:0,get free(){return this.id===null},grab(e){this.id=e.identifier,this.x=e.clientX,this.y=e.clientY},owns(e){return e.identifier===this.id},release(){this.id=null}}}function UG(e){let{canvas:t,physics:n}=e,r=HG(),i=HG();t.addEventListener(`touchstart`,t=>{e.audio.unlock(),e.started?fe(e):me(e);let n=window.innerWidth*.5;for(let e of t.changedTouches)e.clientX<n&&r.free?r.grab(e):e.clientX>=n&&i.free&&i.grab(e)},{passive:!0}),t.addEventListener(`touchmove`,t=>{let{lookSens:a,invertY:o}=e.settings;for(let s of t.changedTouches)r.owns(s)?(n.touchSteer=VG((s.clientX-r.x)/FG),n.touchFore=VG(-(s.clientY-r.y)/FG),n.touchBrake=+(n.touchFore<-.6)):i.owns(s)&&(nH(e,(s.clientX-i.x)*IG*a,(s.clientY-i.y)*LG*a*(o?1:-1)),i.x=s.clientX,i.y=s.clientY)},{passive:!0});let a=e=>{for(let t of e.changedTouches)r.owns(t)?(r.release(),n.touchSteer=0,n.touchFore=0,n.touchBrake=0):i.owns(t)&&i.release()};t.addEventListener(`touchend`,a,{passive:!0}),t.addEventListener(`touchcancel`,a,{passive:!0})}function WG(e,t,n,r=null,i=!0){t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),e.audio.unlock(),De(e),i&&fe(e),n()}),r&&BG.forEach(e=>t.addEventListener(e,r))}function GG(e,t){WG(e,t,()=>{e.physics.touchPoleHeld=!0,t.classList.add(`active`),e.fly.active||e.physics.triggerPoleStroke(0,e.simTime,1)},()=>{e.physics.touchPoleHeld=!1,t.classList.remove(`active`)})}function KG(e,t){WG(e,t,()=>e.fly.active?ce(e):aV(e))}function qG(e,t){let{physics:n}=e,r=null,i=()=>{clearTimeout(r),r=null};WG(e,t,()=>{i(),n.jumpHeld=!0,t.classList.add(`active`)},()=>{t.classList.remove(`active`),!n.jumpHeld||n.state.popCharge>=zG?n.jumpHeld=!1:(i(),r=setTimeout(()=>{n.jumpHeld=!1,r=null},RG))})}function JG(e,t){WG(e,t,()=>{e.physics.touchBrakeHeld=!0,t.classList.add(`active`)},()=>{e.physics.touchBrakeHeld=!1,t.classList.remove(`active`)})}function YG(e){e.haptics=VV(),e.tilt=UV(e.physics),UG(e),PG(e),Ix(e,()=>M(e,!0));let{pole:t,stance:n,brake:r,jump:i,liftExit:a,pause:o,restart:s}=e.ui.touchButtons();r&&JG(e,r);let l=(t,n)=>t&&t.addEventListener(`click`,t=>{t.stopPropagation(),e.haptics.tap(),n()});l(o,()=>M(e,!0)),l(s,()=>cV(e)),a&&WG(e,a,()=>{e.haptics.tap(),c(e)}),t&&GG(e,t),n&&KG(e,n),i&&qG(e,i)}var XG=.05,ZG=.001,QG=.4,$G=.53;function eK(e,t){let{clock:n,quality:r}=e;n.fpsFrames++,n.fpsAccum+=t,n.fpsAccum<QG||(n.fps=n.fpsFrames/n.fpsAccum,n.fpsFrames=0,n.fpsAccum=0,e.ui.setFpsLow(n.fps<(r.pacer.cap?r.pacer.rate:60)*$G))}function tK(e,t,n){let{quality:r,settings:i}=e,a=i.quality===`auto`&&!r.forceSharp&&!e.captureMode&&!e.frozen&&e.started&&!e.clip.recording,o=performance.now();if(a&&r.gpuTimer.begin(),OW(e,n,!0),e.clock.cpuMs+=(performance.now()-o-e.clock.cpuMs)*.05,a){r.gpuTimer.end(),r.pacer.cap&&(r.governor.rate=r.pacer.rate);let n=r.governor.sample(t,performance.now()-o,r.gpuTimer.poll());n&&u(e,n)}e.clock.framesDrawn++}function nK(e){let{clock:t,quality:n}=e,r=i=>{if(document.hidden){t.rafParked=!0;return}if(requestAnimationFrame(r),!n.pacer.shouldDraw(i))return;if(e.gpuLost){t.lastNow=i;return}let a=Math.max(ZG,(i-t.lastNow)/1e3),o=Math.min(XG,a);t.lastNow=i,AG(e,o),eK(e,a),e.userPaused?e.pauseRedraw&&(e.pauseRedraw=!1,OW(e,.016,!1)):tK(e,i,o)};document.addEventListener(`visibilitychange`,()=>{document.hidden?(e.clip.cancel(),e.audio.ctx?.suspend().catch(()=>{})):(t.lastNow=performance.now(),n.pacer.reset(),n.governor.hold(t.lastNow),e.userPaused||e.audio.ctx?.resume().catch(()=>{}),t.rafParked&&(t.rafParked=!1,requestAnimationFrame(r)))}),requestAnimationFrame(r)}var rK=4e3,iK=64,aK=1536,oK=1800,sK=2600;function cK(e){let{scene:t,renderer:n,terrainData:r}=e;e.trackBuffer=new qL(n,iK,aK),e.terrainSys=WB(r,e.trackBuffer),t.add(e.terrainSys.group),e.skySys=TL(r),t.add(e.skySys.skyMesh),t.add(e.skySys.valleyCloudMesh),e.propsSys=nb(r),t.add(e.propsSys.group),e.particles=new Jw(r.textures.powderPuff,oK,sK),e.particles.addRidgeSnowBanners(r.meta.peaks),t.add(e.particles.group);let i=Object.create(r);i.sampleHeight=(t,n)=>e.liftTransfer?e.liftTransfer.surfaceHeight(t,n):r.sampleHeight(t,n),e.skiRig=DI(i),e.fly.cam=kx(e.camera,r),t.add(e.skiRig.group),e.physics=new e.PhysicsClass(r,e.propsSys.colliders,e.propsSys.kickers),e.gear=O(e.params);let{propsSys:a,physics:o}=e;a.resort&&(e.liftTransfer=Oc({terrainData:r,resort:a.resort,physics:o,colliders:a.colliders,markWorldOpaque:b}),e.npcSkiers=ow({terrainData:r,resort:a.resort,colliders:a.colliders,colliderGrid:o.colliderGrid,markWorldOpaque:b}),t.add(e.npcSkiers.group)),je(e),e.game=Hz(e,()=>je(e)),e.clip=jV(e)}function lK(e,t){let n=e.game.byId.get(t.id);if(e.gearUI.close(),n){j(e,n);return}let r=t.points,i=Math.min(r.length-2,2),a=Math.atan2(r[i+1][0]-r[i][0],-(r[i+1][1]-r[i][1]));se(e),e.liftRide&&c(e),Ce(e,r[i][0],r[i][1],a,t.name||`Трасса`)}function uK(e){e.gearUI=Gx({gear:e.gear,resort:e.terrainData.meta.resort,onChange:()=>{d(e.gear),je(e)},onOpen:()=>ae(e,!0),onClose:()=>ae(e,!1),onRide:t=>o(e,t),onPiste:t=>lK(e,t),isPisteHidden:t=>e.game.isSecretHidden(t.id)}),e.minimap=vS(e.terrainData,e.game.mapProgress()),e.game.subscribe(()=>e.minimap.setProgress(e.game.mapProgress())),e.terrainData.meta.resort&&e.ui.setResort(e.terrainData.meta.resort)}function dK(e){let{settings:t,physics:r}=e;e.audio=new ux,e.terrainData.meta.resort&&e.audio.setResort(e.terrainData.meta.resort),_(t,e.params),r.smoothCarve=t.smoothCarve,sV(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),e.post=new Hj(e.renderer,Math.round(window.innerWidth*e.dpr),Math.round(window.innerHeight*e.dpr)),y(e),n(e,t.quality),e.params.get(`settings`)===`1`&&a(e,!0),e.ui.setGamepad(TG())}function fK(e){let{terrainData:t}=e,n=e.propsSys.resort?.lifts??[],r=[];for(let e of I.liftTopZones??[]){let i=n.find(t=>t.name===e.lift)?.exit;if(!i)continue;let a=t.sampleTerrain(i.x,i.z);r.push({id:e.id,name:e.name,subtitle:i.piste?`Выход с канатки ${e.lift} на трассу «${i.piste}»`:`Выход с канатки ${e.lift}`,x:i.x,z:i.z,yaw:i.yaw,elev:t.sampleHeight(i.x,i.z),slopeDeg:Math.round(Math.acos(Math.min(1,Math.abs(a.ny)))*1800/Math.PI)/10})}t.meta.dropZones.unshift(...r)}function pK(e){let{params:t,terrainData:n}=e,r=n.meta.dropZones.findIndex(e=>e.id===(t.get(`zone`)??I.startZone));r>=0&&(e.zoneIdx=r);let i=le.findIndex(e=>e.id===t.get(`light`));i>=0&&(e.lightIdx=i);let a=ee.indexOf(t.get(`cam`));a>=0&&(e.camModeIdx=a),D(e,e.lightIdx),re(e,e.camModeIdx),ze(e,e.zoneIdx),Fe(e,e.hudMode);let o=t.get(`demo`);o&&NW(e,o),LW(e),mK(e)}function mK(e){let{hash:t}=window.location;if(!t)return;if(!e.game.timed){t.startsWith(`#vyzov=`)&&window.history.replaceState(null,``,window.location.pathname+window.location.search);return}let n=e.game.acceptChallenge(t);n?(j(e,n.course),e.ui.toast(`Вызов: обгони ${kz(n.ms)}`,4)):t.startsWith(`#vyzov=`)&&e.ui.toast(`Ссылка на вызов повреждена`,3.2)}function hK(e){window.addEventListener(`resize`,()=>{let t=window.innerWidth,n=window.innerHeight;e.renderer.setSize(t,n,!1),e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.post.resize(Math.round(t*e.dpr),Math.round(n*e.dpr)),e.pauseRedraw=!0,k(e)}),window.addEventListener(`hashchange`,()=>{window.location.hash.startsWith(`#vyzov=`)&&window.location.reload()}),window.addEventListener(`gamepadconnected`,()=>{e.ui.setGamepad(TG()),e.ui.toast(`Геймпад подключён: стики ведут и смотрят`,2.8)}),window.addEventListener(`gamepaddisconnected`,()=>e.ui.setGamepad(TG()))}async function gK(e){let t=R();t.optics=ZH(),t.ui=e(t),C(t);let n=[qB(),Uc(),$B()];try{t.ui.setLoading(`Загружаем рельеф, трассы и канатки ${I.nameOf}...`),t.terrainData=await new Mi().load(`./assets`,I.id),await Zm(),t.sceneDoc=t.params.get(`scene`)===`off`?Ae(I.id):V(I.id),vu(t.sceneDoc),t.PhysicsClass=await Sj(t.params),t.controls=hH(t);let[e,r,i]=await Promise.all(n.map(e=>zc(e,rK)));OP(e),Wc(r),DN(i),cK(t),fK(t),t.ui.buildZoneMenu(t.terrainData.meta.dropZones),uK(t),dK(t),pK(t),t.started&&t.ui.hideStart(),t.ui.hideLoader(),tG(t),t.ui.bind(t.controls),dG(t),lH(t),YG(t),hK(t),ie(t),nK(t),(t.params.get(`editor`)===`1`||t.studio)&&Lc(()=>import(`./editor-CTeG_-b1.js`).then(e=>e.openEditor(t)),__vite__mapDeps([3,4,1,5]),import.meta.url).catch(e=>console.error(`__EDITOR_ERROR__`,e))}catch(e){console.error(`__BOOT_ERROR__`,e),t.ui.bootFailed(e.message)}}var _K={powder:`Целина`,packed:`Плотный снег`,crust:`Наст`,ice:`Лёд`,granite:`Камни`,corn:`Весенний снег`,groomed:`Вельвет`},vK={GLIDE:`Скольжение`,CARVE:`Карвинг`,FLAT:`Плоская лыжа`,POLE:`Толчок`,SKID:`Занос`,HOLD:`Стоп`,SLIP:`Боковое`,UPHILL:`В гору`,AIR:`В воздухе`},yK={morning:`Утро`,noon:`Полдень`,afternoon:`День`,alpenglow:`Закат`,storm:`Метель`},bK={gopro:`На шлеме`,chesty:`На груди`,clean:`Из глаз`,third:`Сзади`},xK={auto:`Авто`,high:`Высокое`,med:`Среднее`,low:`Низкое`},SK=[`высокое`,`среднее`,`низкое`],CK={STOMPED:`Чисто`,SKETCHY:`На грани`,WIPEOUT:`Падение`,SWITCH:`Свитч`,"TO SWITCH":`в свитч`,BACKFLIP:`Сальто назад`,"DOUBLE BACKFLIP":`Двойное сальто назад`,FRONTFLIP:`Сальто вперёд`,"DOUBLE FRONTFLIP":`Двойное сальто вперёд`,"MUTE GRAB":`Захват`,"CLIFF DROP":`Прыжок со скалы`},wK={TREE:`дерево`,ROCK:`камень`,BUILDING:`здание`,AFRAME:`домик`,CAPSULE:`капсула`,DOME:`купол`,GROOMER:`ратрак`,LOG:`бревно`,SHED:`сарай`,SIDING:`стена`,YURT:`юрта`,PYLON:`опора`},TK=e=>String(e).replace(`.`,`,`),EK={over_rotated:`Перекрут при приземлении`,inverted:`Приземление вверх ногами`,avalanche:`Накрыла лавина`},DK={clean:`Чисто`,sketchy:`На грани`,switch:`Свитч`,to_switch:`в свитч`,grab:`Захват`,drop:`Прыжок`,flip_back_1:`Сальто назад`,flip_back_2:`Двойное сальто назад`,flip_front_1:`Сальто вперёд`,flip_front_2:`Двойное сальто вперёд`};function OK(e){if(EK[e])return EK[e];let[t,n]=e.split(`:`);return t===`impact`?`Жёсткий удар, ${n} м/с`:t===`edge`?`Зацеп кантом, ${n}°`:t===`struck`?`Столкновение: ${wK[n.toUpperCase()]||`препятствие`}`:`Падение`}function kK(e){if(DK[e])return DK[e];let[t,n]=e.split(`_`);return t===`cork`?`Корк ${n}°`:t===`spin`?`${n}°`:e}var AK=e=>e===e.toLowerCase();function jK(e){if(!e)return`Падение`;if(AK(e))return OK(e);if(e===`OVER-ROTATED LANDING`)return`Перекрут при приземлении`;if(e===`INVERTED IMPACT`)return`Приземление вверх ногами`;if(e===`ENGULFED BY SLAB AVALANCHE`)return`Накрыла лавина`;let t=e.match(/^FLAT IMPACT \((\d+) m\/s\)/);if(t)return`Жёсткий удар, ${t[1]} м/с`;let n=e.match(/^CAUGHT EDGE \((\d+)°/);if(n)return`Зацеп кантом, ${n[1]}°`;let r=e.match(/^STRUCK (.+)$/);return r?`Столкновение: ${wK[r[1]]||`препятствие`}`:`Падение`}function MK(e){if(CK[e])return CK[e];let t=e.match(/^CORK (\d+)$/);return t?`Корк ${t[1]}°`:e}function NK(e){let t=e.split(`|`);if(t[0]===`wipeout`)return`Падение · ${OK(t.slice(1).join(`|`))}`;let n=t[t.length-1].startsWith(`air:`)?t.pop().slice(4):null,r=t.map(kK);return n?`${r.join(` · `)} · ${TK(n)} м`:r.join(` · `)}function PK(e){if(AK(e))return NK(e);if(e.startsWith(`WIPEOUT · `))return`Падение · ${jK(e.slice(10))}`;let t=e.match(/\(([\d.]+)m AIR\)$/),n=(t?e.slice(0,t.index).trim():e).split(` · `).map(MK);return t?`${n.join(` · `)} · ${TK(t[1])} м`:n.join(` · `)}function FK(e){return e>=1e3?`${TK((e/1e3).toFixed(1))} км`:`${Math.round(e)} м`}var IK=3.6,LK=.16,RK=`WASD летишь · Пробел и Q выше и ниже · Shift быстрее · F или клик телепорт в метку · Enter сесть · V выйти`,zK=`Слева летишь, справа смотришь · «Сесть» переносит в метку`;function BK(e,t){let n=H(`b`),r=H(`span`),i=H(`i`),a=H(`div`,{class:`plate-track`},i),o=H(`div`,{class:`plate ${e}`,role:t,hidden:!0},n,r,a),s=!1;return{node:o,title:Ee(n),sub:Ee(r),fill:ge(i,`transform`),setTrack(e){a.hidden=!e},show(e){e!==s&&(s=e,o.hidden=!e)}}}function VK(){let e=BK(`plate-danger`,`alert`),t=BK(`plate-danger`,`status`),n=BK(`plate-mode`,`status`),r=BK(`plate-ride`,`status`),i=H(`div`,{class:`toast`,role:`status`,hidden:!0}),a=H(`div`,{class:`air-badge`,hidden:!0}),o=H(`span`),s=Me({class:`btn clip-btn`,hidden:!0},H(`kbd`,{class:`only-keys`,text:`B`}),o);n.node.append(s);let c=Ee(o),l=Te(s,`is-recording`),u=H(`div`,{id:`alerts`},e.node,r.node,n.node,t.node,a,i);e.setTrack(!1),t.setTrack(!1),e.title(`Лавина`);let d=Ee(i),f=Ee(a),p=Te(i,`is-trick`),m=``,h=-1/0,g=window.matchMedia(`(pointer: coarse)`),_=(e,t)=>{let{fly:r,replay:i,physics:a}=e;if(n.show(r.active||i.active),r.active)n.title(e.flyHint?.title??`Полёт над картой`),n.sub(e.flyHint?.sub??(g.matches?zK:RK)),n.setTrack(!1);else if(i.active){let e=Math.round(a.replayFrames.length/30);n.title(`Повтор спуска`),n.sub(`${e} с записи · P или Esc выйти`),n.setTrack(!0),n.fill(`scaleX(${t.replayProgress.toFixed(3)})`)}let o=i.active&&e.clip.supported;s.hidden===o&&(s.hidden=!o),o&&(l(e.clip.recording),c(e.clip.recording?`Запись · ${e.clip.secondsLeft} с`:`Клип 15 с`))},v=(t,n)=>{let{avalanche:r,state:i}=t.physics,a=r.active&&!n;if(e.show(a),!a)return;let o=(i.x-r.originX)*r.dirX+(i.z-r.originZ)*r.dirZ,s=Math.max(0,Math.round(o-r.frontDist));e.sub(`${Math.round(r.speed*3.6)} км/ч · ${s>0?`${s} м за спиной`:`накрывает: уходи вбок`}`)},y=(e,t)=>{let n=!t&&!e.grounded&&e.airTime>LK&&!e.crashed;if(a.hidden=!n,!n)return;let r=Math.round(Math.abs(e.airYaw)*180/Math.PI),i=[`${e.airTime.toFixed(1).replace(`.`,`,`)} с`,`${e.peakAirHeight.toFixed(1).replace(`.`,`,`)} м`];r>=30&&i.push(`${r}°`),e.grabbing&&i.push(`захват`),f(i.join(` · `))},b=(e,t)=>{let n=t-e.lastTrickTime,r=m&&t<h,a=e.lastTrickText&&n>=0&&n<IK&&!e.crashed;i.hidden=!(r||a),r?(d(m),p(!1)):a&&(d(PK(e.lastTrickText)),p(!0))};return{root:u,toast(e,t,n){m=e,h=n+t,d(e),p(!1),i.hidden=!1},showRide(e,t){r.title(e),r.sub(t),r.fill(`scaleX(0)`),r.show(!0)},setRideLabel:e=>r.sub(e),setRideProgress:e=>r.fill(`scaleX(${Math.min(1,e).toFixed(3)})`),hideRide:()=>r.show(!1),bindClip(e){s.addEventListener(`click`,e)},bindCrash(e){t.node.classList.add(`is-action`),t.node.addEventListener(`click`,e)},update(e,n){let{physics:r,fly:i,replay:a}=e,o=r.state,s=i.active||a.active;_(e,n),v(e,s),y(o,s),b(o,n.now);let c=!s&&o.crashed;t.show(c),c&&(t.title(jK(o.crashReason)),t.sub(g.matches?`Нажми, чтобы встать`:`R или клик, чтобы встать`))}}}var HK=`© OpenStreetMap · Copernicus Sentinel-2 · ESA WorldCover · SRTM`,UK=[`Contains modified Copernicus Sentinel data 2026`,`© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, CC BY 4.0`];function WK(e){return[e?.attribution,...UK].filter(Boolean).join(` · `)}function GK(){let e=H(`span`,{class:`credits-full`,hidden:!0}),t=Me({class:`credits-line`,text:HK,title:`Источники данных`,"aria-expanded":`false`,onclick:()=>{e.hidden=!e.hidden,t.setAttribute(`aria-expanded`,String(!e.hidden))}});return{root:H(`footer`,{id:`credits`,role:`contentinfo`,"aria-label":`Источники данных`},e,t),setResort(t){e.textContent=WK(t)}}}var KK=[`С`,`СВ`,`В`,`ЮВ`,`Ю`,`ЮЗ`,`З`,`СЗ`],qK=2,JK=180,YK=34,XK=14,ZK=.62,QK=new Zt,$K=e=>Math.atan2(Math.sin(e),Math.cos(e));function eq(){let e=H(`b`),t=H(`span`),n=H(`div`,{class:`horizon-peak`},H(`i`),e,t),r=``;return{node:n,show(i,a,o){n.style.left=`${i.toFixed(1)}%`;let s=`${a.name}|${Math.round(o/100)}`;s!==r&&(r=s,e.textContent=a.name,t.textContent=`${a.altLabel.replace(`m`,` м`)} · ${FK(o)}`),n.hidden=!1},hide(){n.hidden=!0}}}function tq(){let e=KK.map((e,t)=>({bearing:t/KK.length*Math.PI*2,node:H(`span`,{class:t%2?`horizon-mark`:`horizon-mark major`,text:e})})),t=Array.from({length:qK},eq);return{root:H(`div`,{id:`horizon`,"aria-hidden":`true`},e.map(e=>e.node),t.map(e=>e.node)),update(n,r){let i=-QK.setFromQuaternion(n.quaternion,`YXZ`).y,a=Math.atan(Math.tan(Ht.degToRad(n.fov*.5))*n.aspect)*ZK;for(let t of e){let e=$K(t.bearing-i),n=Math.abs(e)<a;t.node.hidden=!n,n&&(t.node.style.left=`${(50+e/a*50).toFixed(1)}%`)}let o=[];for(let e of r||[]){let t=e.x-n.position.x,r=e.z-n.position.z,s=Math.hypot(t,r);if(s<JK)continue;let c=50+$K(Math.atan2(t,-r)-i)/a*50;c>XK&&c<86&&o.push({peak:e,dist:s,pct:c})}o.sort((e,t)=>t.peak.elev-e.peak.elev);let s=[];for(let e of o){if(s.length===qK)break;s.some(t=>Math.abs(t.pct-e.pct)<YK)||s.push(e)}t.forEach((e,t)=>s[t]?e.show(s[t].pct,s[t].peak,s[t].dist):e.hide())}}}var nq=4,rq=1.5,iq=2300,aq=3050;function oq(e){let t=H(`b`,{text:`–`});return{node:H(`div`,{class:`stat`},H(`span`,{text:e}),t),write:Ee(t)}}function sq(){let e=B(`path`,{d:`M12 4l4 9h-3v7h-2v-7H8z`,class:`dial-arrow`});return{svg:B(`svg`,{viewBox:`0 0 24 24`,class:`fall-dial`,role:`img`,"aria-label":`Линия падения склона`},B(`circle`,{cx:12,cy:12,r:11,class:`dial-ring`}),e),arrow:e}}function cq(){let e=H(`span`,{class:`speed-value`,text:`00`}),t=H(`i`),n=H(`i`),r=H(`div`,{class:`jump-meter`,"aria-hidden":`true`},n),i=oq(`Высота`),a=oq(`Уклон`),o=oq(`Кант`),s=oq(`Спуск`),c=H(`span`,{class:`tag tag-surface`}),l=H(`span`,{class:`tag`}),u=H(`span`,{class:`tag tag-switch`,text:`Свитч`,hidden:!0}),d=sq(),f=H(`div`,{id:`instrument`,"data-map-anchor":!0},r,H(`div`,{class:`height-rail`,title:`Положение на склоне`},t),H(`div`,{class:`instrument-body`},H(`div`,{class:`speed`},e,H(`span`,{class:`speed-unit`,text:`км/ч`})),H(`div`,{class:`stats`},i.node,a.node,o.node,s.node),H(`div`,{class:`tags`},c,l,u)),d.svg),p=Ee(e),m=Ee(c),h=Ee(l),g=ge(t,`bottom`),_=ge(n,`transform`),v=ge(d.arrow,`transform`),y=ge(d.arrow,`opacity`),b=e=>{c.dataset.surface!==e&&(c.dataset.surface=e)},x=Te(r,`on`),S=iq,C=aq,w=null,T=e=>{let t=Math.round(e||0);o.write(Math.abs(t)<nq?`ровно`:`${Math.abs(t)}° ${t>0?`П`:`Л`}`)};return{root:f,setRange(e){let t=e.lifts.flatMap(e=>[e.baseElev,e.topElev]);S=Math.min(...t),C=Math.max(...t)},updateJump(e,t){x(t),t&&_(`scaleX(${e.toFixed(2)})`)},update(e,t){let n=e.state,r=e.altitude??n.y;p(String(Math.round(e.speedKmh??n.speed*3.6)).padStart(2,`0`)),i.write(`${Math.round(r)} м`),a.write(`${Math.round(n.slopeDeg)}°`),T(n.edgeDeg),s.write(`${Math.round(t.state.verticalDropped)} м`);let o=Math.min(1,Math.max(0,(r-S)/Math.max(1,C-S)));g(`${(o*100).toFixed(0)}%`);let c=n.grounded?n.surface.id:`air`;b(c),m(n.grounded?_K[c]||n.surface.id:`В воздухе`),h(vK[n.grounded?n.stanceMode||`GLIDE`:`AIR`]||``),!!n.isSwitch!==w&&(w=!!n.isSwitch,u.hidden=!w);let l=n.slopeDeg<rq;y(l?`0.25`:`1`),v(`rotate(${l?0:Math.round(n.fallAngleDeg||0)}deg)`)}}}var lq={novice:[`Зелёная`,`#2f9e44`],easy:[`Синяя`,`#1c64d8`],intermediate:[`Красная`,`#d9262e`],advanced:[`Чёрная`,`#15181d`],freeride:[`Фрирайд`,`#f08c00`]},uq={ski:`на лыжах`,board:`на сноуборде`};function dq(e,t,n){let r=t.discipline(),i=t.records.bestMs(e.id,r),[a,o]=lq[e.difficulty]||lq.easy,s=H(`i`,{class:`course-swatch`,title:a});s.style.background=o;let c=Me({class:`course-open`,onclick:()=>n.ride(e.id),"aria-label":`${e.name}, ${a}, на старт`},s,H(`span`,{class:`course-name`},H(`b`,{text:e.name}),H(`small`,{text:`${Math.round(e.length)} м · перепад ${Math.round(e.drop)} м`})),H(`span`,{class:`course-best${i===null?` is-empty`:``}`,text:i===null?`–`:kz(i)})),l=i===null?null:Me({class:`course-share`,title:`Скопировать ссылку-вызов`,"aria-label":`Вызвать друга на трассу ${e.name}`,text:`Вызов`,onclick:()=>n.share(e.id)});return H(`div`,{class:`course-row${t.records.isDone(e.id)?` is-done`:``}`},c,l)}function fq(){let e=H(`p`,{class:`courses-summary`}),t=H(`div`,{class:`course-rows`}),n=H(`div`,{class:`course-list`},e,t),r=null,i=null,a=()=>{if(!r)return;let n=r.records.counts();e.textContent=`Пройдено ${n.done} из ${n.total} · тропы ${n.foundSecrets} из ${n.totalSecrets} · время ${uq[r.discipline()]}`;let a=r.courses.filter(e=>!e.secret||r.records.isFound(e.id));t.replaceChildren(...a.map(e=>dq(e,r,i)))};return{root:n,refresh:a,bind(e,t){r=e,i={ride:e=>t.rideCourse(e),share:e=>t.shareChallenge(e)},r.subscribe(()=>{n.isConnected&&a()})}}}var pq={gear:`M6 3l12 18M18 3L6 21M4 7l3-2M17 19l3-2M20 7l-3-2M7 19l-3-2`,lift:`M2 6l20-3M12 4.5V10M7 10h10l1 6H6zM6 16v3h12v-3`,map:`M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14`,fly:`M12 3l2 7 7 3-7 1-2 7-2-7-7-1 7-3z`,replay:`M4 5v6h6M5 11a8 8 0 1 1 1 6`,pause:`M8 5v14M16 5v14`,play:`M7 4l13 8-13 8z`,start:`M3 20l6-10 4 5 3-4 5 9zM9 10V4l5 2-5 2`,sliders:`M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4`,avalanche:`M3 19l7-13 3 5 2-2 6 10zM8 19l3-4 3 4`,keys:`M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8`,close:`M6 6l12 12M18 6L6 18`,sound:`M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6`,help:`M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 17h.01`};function mq(e){return B(`svg`,{viewBox:`0 0 24 24`,class:`ico`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},B(`path`,{d:pq[e]}))}function hq(){let e=e=>B(`path`,{d:e,fill:`none`,stroke:`var(--felt)`,"stroke-width":`3.2`,"stroke-linecap":`round`});return B(`svg`,{viewBox:`0 0 64 64`,class:`brand-mark`,"aria-hidden":`true`},B(`path`,{d:`M12 50L32 14l20 36z`,fill:`var(--snow)`}),B(`path`,{d:`M32 14l-7 13 5-2 3 5 5-1z`,fill:`var(--lake)`}),e(`M12 50C4 50 3 38 11 37c5-.6 7 6 2.5 7.6`),e(`M52 50c8 0 9-12 1-13-5-.6-7 6-2.500 7.600`))}var gq=`#0f1c22`,_q=`#243940`,vq=`#f2f5f2`,yq=`#b3c5c7`,bq=`#83989c`,xq=`#35bdb3`,Sq=`#f2b64c`,Cq=`#e9eef0`,wq=`#f7f9fa`,Tq=`#22323a`,Eq=`./guide/game.jpg`,Dq=`./icons/icon-180.png`,Oq=(e,t,n)=>`<svg viewBox="0 0 ${e} ${t}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="var(--font)">${n}</svg>`,kq=(e,t,n,r,i=6)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}" fill="none" stroke="${Sq}" stroke-width="2.4"/>`,Aq=(e,t,n)=>`<circle cx="${t}" cy="${n}" r="8" fill="${Sq}"/><text x="${t}" y="${n+3.6}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${gq}">${e}</text>`,jq=(e,t,n,r=6.4,i=Tq,a=500,o=`start`)=>`<text x="${e}" y="${t}" font-size="${r}" font-weight="${a}" fill="${i}" text-anchor="${o}">${n}</text>`,Mq=(e,t,n,r)=>`<g transform="translate(${e} ${t}) scale(${n})" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9H6v11h12V9h-2M12 3v12M8.5 6.5 12 3l3.5 3.5"/></g>`,Nq=(e,t,n,r)=>`<g transform="translate(${e} ${t}) scale(${n})" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></g>`;function Pq(e,t){return`<defs><clipPath id="${e}"><rect x="9" y="8" width="82" height="164" rx="9"/></clipPath></defs><rect x="4" y="2" width="92" height="176" rx="14" fill="${_q}" stroke="${bq}" stroke-width="1"/><g clip-path="url(#${e})"><rect x="9" y="8" width="82" height="164" fill="${Cq}"/>${t}</g>`}function Fq(e,t=``){return`<defs><clipPath id="${e}"><rect x="10" y="6" width="180" height="98" rx="9"/></clipPath></defs><rect x="3" y="1" width="194" height="108" rx="14" fill="${_q}" stroke="${bq}" stroke-width="1"/><g clip-path="url(#${e})"><image href="${Eq}" x="4" y="6" width="192" height="108" preserveAspectRatio="xMidYMid slice"/>${t}</g>`}var Iq=()=>`<image href="${Eq}" x="-40" y="22" width="180" height="101" preserveAspectRatio="xMidYMid slice"/><rect x="9" y="8" width="82" height="12" fill="${Cq}"/>`+jq(50,16.5,`Каракол · симулятор`,5.2,bq,600,`middle`);function Lq(){let e=`<rect x="9" y="136" width="82" height="36" fill="${wq}"/><rect x="15" y="140" width="70" height="11" rx="5.5" fill="#dfe5e8"/>${jq(50,147.5,`danielphp01.github.io`,5,Tq,500,`middle`)}`+jq(17,165,`‹`,10,bq)+jq(31,165,`›`,10,bq)+Mq(43,155,.62,`#1a73e8`)+`<g fill="none" stroke="${bq}" stroke-width="1.3"><path d="M62 158h6v7h-6z"/><rect x="76" y="157" width="7" height="7" rx="1"/></g>`;return Oq(100,180,Pq(`g-ios1`,Iq()+e)+kq(40.5,152.5,19,19)+Aq(1,64,146))}function Rq(){let e=[[`Скопировать`,!1],[`Добавить закладку`,!1],[`На экран «Домой»`,!0],[`Найти на странице`,!1]].map(([e,t],n)=>{let r=104+n*15;return`<rect x="13" y="${r}" width="74" height="13" rx="3" fill="${t?`#e3f5f3`:`#ffffff`}"/>`+jq(17,r+8.6,e,5.6,Tq,t?700:500)+(t?Nq(76,r+2,.38,Tq):``)}).join(``),t=`<rect x="9" y="70" width="82" height="102" rx="7" fill="${wq}"/><rect x="13" y="76" width="74" height="22" rx="4" fill="#ffffff"/><image href="${Dq}" x="16" y="79" width="16" height="16"/>${jq(36,86,`Каракол`,6,Tq,700)}${jq(36,93,`github.io`,5,bq)}`+e;return Oq(100,180,Pq(`g-ios2`,Iq()+`<rect x="9" y="8" width="82" height="164" fill="rgba(0,0,0,0.25)"/>`+t)+kq(11.5,132.5,77,16,4)+Aq(2,86,128))}function zq(){return Oq(100,180,Pq(`g-ios3`,`<rect x="9" y="8" width="82" height="164" fill="${wq}"/>`+jq(14,22,`Отмена`,5.2,`#1a73e8`)+jq(86,22,`Добавить`,5.6,`#1a73e8`,700,`end`)+jq(50,31,`На экран «Домой»`,5.4,Tq,700,`middle`)+`<rect x="13" y="37" width="74" height="29" rx="4" fill="#ffffff"/><image href="${Dq}" x="17" y="41" width="20" height="20"/>`+jq(42,50,`Каракол`,6.4,Tq,700)+jq(42,58,`github.io`,5,bq)+`<rect x="13" y="72" width="74" height="16" rx="4" fill="#ffffff"/>${jq(17,82,`Как веб-приложение`,5.2,Tq)}<rect x="72" y="76" width="12" height="7" rx="3.5" fill="#34c759"/><circle cx="80.5" cy="79.5" r="2.8" fill="#ffffff"/>`)+kq(61,15,29,10,4)+Aq(3,54,13))}function Bq(){let e=[];for(let t=0;t<4;t+=1)for(let n=0;n<4;n+=1)(t!==1||n!==1)&&e.push(`<rect x="${15+n*19}" y="${30+t*24}" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.28)"/>`);return Oq(100,180,Pq(`g-ios4`,`<rect x="9" y="8" width="82" height="164" fill="#2c4c5c"/><rect x="9" y="90" width="82" height="82" fill="#3b6678"/>`+e.join(``)+`<image href="${Dq}" x="34" y="54" width="13" height="13"/>${jq(40.5,73,`Каракол`,4.6,vq,700,`middle`)}<rect x="15" y="150" width="70" height="17" rx="6" fill="rgba(255,255,255,0.22)"/>`)+kq(30,50,21,26,5)+Aq(4,58,50))}function Vq(){return Oq(100,100,`<rect x="10" y="10" width="80" height="80" rx="20" fill="${_q}"/><g fill="none" stroke="${vq}" stroke-width="4" stroke-linecap="round"><path d="M50 26a24 24 0 1 1-21 12.5"/><path d="M27 30l2 9 9-2"/></g><rect x="41" y="47" width="18" height="15" rx="3" fill="${vq}"/><path d="M44 47v-4a6 6 0 0 1 12 0v4" fill="none" stroke="${vq}" stroke-width="3.2"/><path d="M18 82L82 18" stroke="${Sq}" stroke-width="5" stroke-linecap="round"/>`)}function Hq(){return Oq(200,110,Fq(`g-tg`,`<rect x="16" y="11" width="26" height="9" rx="4.5" fill="rgba(15,28,34,0.55)"/>${jq(29,17.4,`Закрыть`,5,vq,600,`middle`)}<rect x="160" y="11" width="22" height="9" rx="4.5" fill="rgba(15,28,34,0.55)"/>${jq(171,17.6,`• • •`,5,vq,700,`middle`)}`))}function Uq(){return Oq(200,110,Fq(`g-full`))}function Wq(){let e=`<rect x="34" y="24" width="55" height="70" rx="4" fill="#ffffff" stroke="#d0d7db" stroke-width="0.6"/>`+[[`Новая вкладка`,!1],[`Закладки`,!1],[`Добавить на главный экран`,!0],[`Настройки`,!1]].map(([e,t],n)=>{let r=28+n*16;return`<rect x="36" y="${r}" width="51" height="13" rx="2" fill="${t?`#e3f5f3`:`#ffffff`}"/>`+jq(39,r+8.2,e,t?4.6:5.2,Tq,t?700:500)}).join(``);return Oq(100,180,Pq(`g-and`,`<image href="${Eq}" x="-40" y="22" width="180" height="101" preserveAspectRatio="xMidYMid slice"/><rect x="9" y="8" width="82" height="14" fill="${wq}"/><rect x="13" y="10.5" width="62" height="9" rx="4.5" fill="#dfe5e8"/>`+jq(44,16.6,`github.io`,4.8,Tq,500,`middle`)+`<g fill="${Tq}"><circle cx="84" cy="12" r="1"/><circle cx="84" cy="15" r="1"/><circle cx="84" cy="18" r="1"/></g>`+e)+kq(78.5,8.5,11,13,3)+Aq(1,70,6)+kq(34.5,59.5,54,15,3)+Aq(2,24,67))}function Gq(){return Oq(200,118,`<defs><clipPath id="g-pc"><rect x="22" y="6" width="156" height="84" rx="2"/></clipPath></defs><rect x="17" y="1" width="166" height="94" rx="6" fill="${_q}" stroke="${bq}" stroke-width="1"/><g clip-path="url(#g-pc)"><image href="${Eq}" x="22" y="6" width="156" height="88" preserveAspectRatio="xMidYMid slice"/></g><path d="M88 95h24l4 7H84z" fill="${_q}"/>`+[[`A`,54],[`D`,70],[`W`,86],[`Пробел`,102],[`Esc`,140]].map(([e,t])=>{let n=e.length>1?30:13;return`<rect x="${t}" y="104" width="${n}" height="12" rx="2.5" fill="${_q}" stroke="${yq}" stroke-width="0.8"/>${jq(t+n/2,112.4,e,6,vq,700,`middle`)}`}).join(``)+`<rect x="20" y="102" width="14" height="15" rx="7" fill="none" stroke="${yq}" stroke-width="1.2"/><path d="M27 102v6" stroke="${xq}" stroke-width="1.6"/>`)}var Kq=`https://danielphp01.github.io/skisim-play/`,qq=`https://t.me/AuthMovie_bot/play`,Jq=[[`iphone`,`iPhone`],[`android`,`Android`],[`computer`,`Компьютер`]],Yq=()=>Kq+p,Xq=()=>I.id===`karakol`?qq:`${qq}?startapp=${I.id}`;function Zq(){return Nx()?`iphone`:/Android/i.test(window.navigator.userAgent)?`android`:`computer`}var Qq=(e,t=`wide`)=>{let n=H(`div`,{class:`guide-art ${t}`,"aria-hidden":`true`});return n.innerHTML=e,n},$q=(...e)=>H(`p`,null,...e),eJ=e=>H(`b`,{text:e});function tJ({title:e,recommended:t=!1,art:n=null,kind:r=`wide`,body:i=[],steps:a=null,actions:o=[]}){let s=o.length?H(`div`,{class:`guide-actions`},o):null,c=n?[H(`div`,{class:`guide-row`},Qq(n,r),H(`div`,{class:`guide-text`},...i,s))]:[...i,s];return H(`section`,{class:t?`guide-card recommended`:`guide-card`},t?H(`span`,{class:`guide-badge`,text:`Рекомендуем`}):null,H(`h3`,{text:e}),...c,a?H(`ol`,{class:`guide-steps`},a.map(([e,t],n)=>H(`li`,{class:`guide-step`},Qq(e,`portrait`),H(`span`,{class:`guide-num`,text:String(n+1)}),H(`span`,null,...t)))):null)}var nJ=(e,t,n=!1)=>H(`a`,{class:n?`btn btn-primary guide-link`:`btn guide-link`,href:t,target:`_blank`,rel:`noopener`,text:e});function rJ(e){return Me({class:`btn guide-link`,text:`Поделиться игрой`,onclick:async()=>{let t=Yq();try{if(window.navigator.share){await window.navigator.share({title:`${I.name} · горнолыжный симулятор`,url:t});return}await window.navigator.clipboard.writeText(t),e.textContent=`Ссылка скопирована: ${t}`}catch{e.textContent=`Ссылка на игру: ${t}`}}})}var iJ=()=>Ie()?H(`p`,{class:`guide-done`,text:`Вы уже играете в Telegram — лучший способ на телефоне.`}):Mx()?H(`p`,{class:`guide-done`,text:`Вы уже открыли игру с иконки — без панелей браузера.`}):null;function aJ(){return[iJ(),tJ({title:`Telegram — в один тап`,recommended:!0,art:Hq(),body:[$q(`Откройте ссылку в Telegram: игра сразу на `,eJ(`весь экран`),` и боком, без панелей Safari. Ничего устанавливать не нужно.`)],actions:[nJ(`Открыть в Telegram`,Xq(),!0)]}),tJ({title:`Safari — значок на экране «Домой»`,body:[$q(`Safari не даёт сайту весь экран, а с иконки игра открывается как приложение, без адресной строки.`)],steps:[[Lq(),[eJ(`«Поделиться»`),` внизу — квадрат со стрелкой. Не видно — сначала «•••».`]],[Rq(),[`Выберите `,eJ(`«На экран „Домой“»`),`. Пролистайте список, если его нет сверху.`]],[zq(),[`Нажмите `,eJ(`«Добавить»`),`. «Как веб-приложение» оставьте включённым.`]],[Bq(),[`Открывайте игру с иконки `,eJ(`«Каракол»`),`.`]]]}),tJ({title:`Если игра не поворачивается боком`,art:Vq(),kind:`icon`,body:[$q(`Выключите `,eJ(`блокировку поворота`),`: свайп вниз от правого верхнего угла, значок замка со стрелкой. Держите телефон горизонтально.`)]})]}function oJ(){return[iJ(),tJ({title:`Chrome — сразу на весь экран`,recommended:!0,art:Uq(),body:[$q(`Нажмите `,eJ(`«На склон»`),`: игра сама развернётся на весь экран и повернётся боком.`)]}),tJ({title:`Значок на главном экране`,body:[$q(`Чтобы открывать игру как приложение:`)],steps:[[Wq(),[eJ(`⋮`),` справа вверху, затем `,eJ(`«Добавить на главный экран»`),` или `,eJ(`«Установить приложение»`),`.`]]]}),tJ({title:`Или в Telegram`,art:Hq(),body:[$q(`Та же игра внутри Telegram, на весь экран.`)],actions:[nJ(`Открыть в Telegram`,Xq())]}),tJ({title:`Если игра не поворачивается`,body:[$q(`Включите `,eJ(`автоповорот`),` в шторке уведомлений и держите телефон горизонтально.`)]})]}function sJ(){return[tJ({title:`Браузер: Chrome, Edge, Safari или Firefox`,recommended:!0,art:Gq(),body:[$q(eJ(`Кликните по картинке`),` — мышь станет взглядом. `,eJ(`Esc`),` — пауза и курсор.`),$q(eJ(`F11`),` — весь экран (на Mac: `,eJ(`Ctrl + Cmd + F`),`).`),$q(eJ(`A D`),` повороты · `,eJ(`W`),` толчок · `,eJ(`Пробел`),` прыжок · `,eJ(`Shift`),` тормоз. Все клавиши — во вкладке «Клавиши».`),$q(`Геймпад тоже работает: подключите его, и стики поведут лыжи и взгляд.`)]}),tJ({title:`Telegram на компьютере`,body:[$q(`Игра откроется и там, но мышь Telegram не отдаёт: чтобы обернуться, подведите курсор к краю окна. Для точного управления лучше браузер.`)],actions:[nJ(`Открыть в Telegram`,Xq())]})]}var cJ={iphone:aJ,android:oJ,computer:sJ};function lJ(){let e=new Map,t=H(`div`,{class:`guide-body`}),n=H(`p`,{class:`set-note guide-share-note`}),r=Zq(),i=n=>{r=n;for(let[t,r]of e)r.classList.toggle(`active`,t===n),r.setAttribute(`aria-pressed`,String(t===n));t.replaceChildren(...cJ[n]().filter(Boolean))},a=H(`div`,{class:`segments guide-devices`,role:`group`,"aria-label":`Устройство`},Jq.map(([t,n])=>{let r=Me({class:`seg`,text:n,onclick:()=>i(t)});return e.set(t,r),r})),o=H(`div`,{class:`guide`},a,t,H(`section`,{class:`guide-card guide-share`},H(`h3`,{text:`Позвать друзей`}),$q(`Ссылка на сайт открывается на любом устройстве: `,eJ(Kq.replace(`https://`,``))),H(`div`,{class:`guide-actions`},rJ(n),nJ(`Ссылка для Telegram`,Xq())),n));return i(r),{root:o,refresh:()=>i(Zq())}}var uJ=[`auto`,`high`,`med`,`low`],dJ=[60,30];function fJ(e,t,n){let r=t.map(e=>Me({class:`seg`,"aria-pressed":`false`,text:e.text,onclick:()=>n(e.value)}));return{node:H(`div`,{class:`set-row`},H(`span`,{class:`set-label`,text:e}),H(`div`,{class:`segments`,role:`group`,"aria-label":e},r)),set(e){r.forEach((n,r)=>{let i=t[r].value===e;n.classList.toggle(`active`,i),n.setAttribute(`aria-pressed`,String(i))})}}}function pJ(e,t){let n=Me({class:`switch`,role:`switch`,"aria-checked":`false`,"aria-label":e,onclick:t},H(`i`));return{node:H(`div`,{class:`set-row set-row-inline`},H(`span`,{class:`set-label`,text:e}),n),set(e){n.classList.toggle(`on`,e),n.setAttribute(`aria-checked`,String(e))}}}function mJ(e,t,n,r,i){let a=H(`input`,{type:`range`,min:t,max:n,step:r,"aria-label":e}),o=H(`output`,{class:`set-value`});a.addEventListener(`input`,()=>i(parseInt(a.value,10)));let s=Ee(o);return{node:H(`label`,{class:`set-row`},H(`span`,{class:`set-label`},e,o),a),set(e,t){document.activeElement!==a&&(a.value=String(e)),s(t)}}}var hJ=(e,...t)=>H(`section`,{class:`set-group`},H(`h3`,{text:e}),t);function gJ(e){let t=e.msaa>0?`${e.msaa}× MSAA`:`FXAA`,n=e.fastOptics?`упрощённые эффекты`:`лучи и свечение`;return`${e.quality===`auto`?`сейчас ${SK[e.tier]} · `:``}${e.renderW}×${e.renderH} · ${t} · ${n}`}function _J(){let e=null,t=(t,...n)=>e&&e[t](...n),n=fJ(`Качество графики`,uJ.map(e=>({value:e,text:xK[e]})),e=>t(`setQuality`,e)),r=H(`p`,{class:`set-note`}),i=fJ(`Лимит кадров`,dJ.map(e=>({value:e,text:`${e} к/с`})),e=>t(`setFrameCap`,e)),a=pJ(`Смаз в движении`,()=>t(`toggleMotionBlur`)),o=fJ(`Время суток`,le.map((e,t)=>({value:t,text:yK[e.id]||e.id})),e=>t(`setLightIdx`,e)),s=fJ(`Камера`,ee.map((e,t)=>({value:t,text:bK[e]})),e=>t(`setCameraIdx`,e)),c=pJ(`Звук`,()=>t(`toggleMute`)),l=mJ(`Громкость`,0,100,1,e=>t(`setVolume`,e)),u=mJ(`Чувствительность взгляда`,40,220,5,e=>t(`setLookSens`,e)),d=pJ(`Инверсия по вертикали`,()=>t(`toggleInvertY`)),f=pJ(`Плавный карвинг`,()=>t(`toggleSmoothCarve`)),p=pJ(`Лавины`,()=>t(`toggleAvalanches`)),m=pJ(`Руль наклоном телефона`,()=>t(`toggleTilt`));m.node.classList.add(`touch-only-row`);let h=H(`p`,{class:`set-note`,text:`Геймпад не подключён`}),g=Me({class:`btn btn-quiet`,text:`Сбросить настройки`,onclick:()=>t(`resetSettings`)}),_=Ee(r),v=Ee(h);return{root:H(`div`,{class:`settings`},hJ(`Графика`,n.node,r,i.node,a.node),hJ(`Вид`,o.node,s.node),hJ(`Звук`,c.node,l.node),hJ(`Управление`,m.node,u.node,d.node,f.node,h),hJ(`Гора`,p.node,g)),bind(t){e=t},sync(e){n.set(e.quality),_(gJ(e)),i.set(e.frameCap),a.set(e.motionBlur),l.set(Math.round(e.volume*100),`${Math.round(e.volume*100)}%`),u.set(Math.round(e.lookSens*100),`${e.lookSens.toFixed(1).replace(`.`,`,`)}×`),d.set(e.invertY),f.set(e.smoothCarve),p.set(e.avalanches),m.set(e.tilt)},setMuted:e=>c.set(!e),setLight:e=>o.set(e),setCamera:e=>s.set(e),setGamepad:e=>v(e?`Геймпад: ${e}`:`Геймпад не подключён`)}}var vJ=[{icon:`start`,text:`На старт`,run:`respawn`,key:`R`},{icon:`gear`,text:`Снаряжение`,run:`openGear`,key:`I`},{icon:`map`,text:`Трассы`,run:`openMap`},{icon:`lift`,text:`Канатка`,run:`useLift`,key:`K`},{icon:`fly`,text:`Полёт`,run:`toggleFly`,key:`V`},{icon:`replay`,text:`Повтор`,run:`toggleReplay`,key:`P`},{icon:`avalanche`,text:`Лавина`,run:`releaseAvalanche`,key:`G`}],yJ=[[`На лыжах`,[[`A D`,`повороты`],[`W`,`толчок, стойка вперёд`],[`S`,`вес назад`],[`Shift`,`торможение`],[`Q E`,`попеременный толчок`],[`F`,`группировка`]]],[`В воздухе`,[[`Пробел`,`прыжок, удерживай для силы`],[`W S`,`сальто`],[`Q E`,`вращение`],[`F`,`захват лыжи`],[`X`,`стойка спиной вперёд`]]],[`Взгляд`,[[`Мышь`,`смотреть`],[`Клик`,`захватить курсор`],[`L`,`взгляд по центру`],[`C`,`камера`],[`H`,`скрыть приборы`]]],[`Курорт`,[[`1–6`,`точки старта`],[`K`,`канатка`],[`I`,`снаряжение`],[`N`,`мини-карта`],[`V`,`полёт`],[`P`,`повтор`],[`B`,`клип в повторе`]]],[`Мир`,[[`T`,`время суток`],[`G`,`лавина`],[`M`,`звук`],[`O`,`настройки`],[`R`,`встать, на старт`],[`Esc`,`пауза`]]]];function bJ(){return H(`div`,{class:`keys-list`},yJ.map(([e,t])=>H(`section`,{class:`set-group`},H(`h3`,{text:e}),H(`dl`,null,t.map(([e,t])=>[H(`dt`,null,e.split(` `).map(e=>H(`kbd`,{text:e}))),H(`dd`,{text:t})])))))}function xJ(){let e=_J(),t=bJ(),n=fq(),r=lJ(),i=H(`p`,{class:`menu-place`}),a=Me({class:`btn btn-primary menu-resume`},mq(`play`),H(`span`,{text:`Продолжить`}),H(`kbd`,{class:`only-keys`,text:`Esc`})),o=vJ.map(e=>({...e,node:Me({class:`menu-action`},mq(e.icon),H(`span`,{text:e.text}),e.key?H(`kbd`,{class:`only-keys`,text:e.key}):null)})),s=Me({class:`menu-tab`,role:`tab`},mq(`sliders`),H(`span`,{text:`Настройки`})),c=Me({class:`menu-tab only-keys`,role:`tab`},mq(`keys`),H(`span`,{text:`Клавиши`})),l=Me({class:`menu-tab`,role:`tab`},mq(`help`),H(`span`,{text:`Как играть`})),u=Me({class:`menu-tab`,role:`tab`},mq(`map`),H(`span`,{text:`Трассы`})),d=H(`div`,{class:`menu-panel`,role:`tabpanel`},e.root),f=Me({class:`menu-close`,"aria-label":`Закрыть`,title:`Закрыть (Esc)`},mq(`close`)),p=H(`div`,{class:`menu-card`},H(`div`,{class:`menu-side`},H(`header`,{class:`menu-head`},H(`h2`,{text:`Пауза`}),i),a,H(`div`,{class:`menu-actions`},o.map(e=>e.node))),H(`div`,{class:`menu-main`},H(`div`,{class:`menu-tabs`,role:`tablist`},s,c,l,null),d),f),m=H(`div`,{id:`pauseMenu`,role:`dialog`,"aria-modal":`true`,"aria-label":`Пауза`,hidden:!0},p),h=Ee(i),g=i=>{let a=[[s,e.root,`settings`],[c,t,`keys`],[l,r.root,`guide`]],[,o]=a.find(e=>e[2]===i)||a[0];for(let[e,t]of a)e.classList.toggle(`active`,t===o),e.setAttribute(`aria-selected`,String(t===o));o===n.root&&n.refresh(),o===r.root&&r.refresh(),d.replaceChildren(o),d.scrollTop=0};g(`settings`),s.addEventListener(`click`,()=>g(`settings`)),c.addEventListener(`click`,()=>g(`keys`)),l.addEventListener(`click`,()=>g(`guide`)),u.addEventListener(`click`,()=>g(`courses`));for(let e of[`mousedown`,`pointerdown`,`wheel`,`touchstart`])m.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return{root:m,settings:e,courses:n,setPlace:h,bind(t){e.bind(t),a.addEventListener(`click`,()=>t.resume()),f.addEventListener(`click`,()=>t.resume());for(let e of o)e.node.addEventListener(`click`,()=>t[e.run]());m.addEventListener(`click`,e=>{e.target===m&&t.resume()})},setOpen(e,t){m.hidden=!e,e&&g(t)}}}function SJ(e){if(e.versus!==null){let t=e.ms-e.versus;return t<0?`Вызов выигран · ${Az(t)} с`:`Вызов не взят · ${Az(t)} с`}return e.previous===null?`Первый результат на этой трассе`:e.improved?`Новый рекорд · ${Az(e.ms-e.previous)} с`:e.ms===e.previous?`Ровно в рекорд`:`${Az(e.ms-e.previous)} с к рекорду ${kz(e.previous)}`}function CJ(e,t){return e.versus===null?e.best===null?t?`Рекорда пока нет`:`Время пойдёт на линии старта`:`Рекорд ${kz(e.best)}`:`Вызов: обгони ${kz(e.versus)}`}function wJ(){let e=H(`b`,{class:`run-name`}),t=H(`span`,{class:`run-time`}),n=H(`span`,{class:`run-note`}),r=H(`i`),i=H(`div`,{class:`plate plate-run`,role:`timer`,hidden:!0},H(`div`,{class:`run-row`},e,t),n,H(`div`,{class:`plate-track`},r)),a=H(`span`,{class:`run-note`}),o=H(`b`,{class:`finish-time`}),s=H(`span`,{class:`finish-note`}),c=Me({class:`btn finish-btn`},H(`kbd`,{class:`only-keys`,text:`R`}),H(`span`,{text:`Ещё раз`})),l=Me({class:`btn finish-btn`},H(`span`,{text:`Вызвать друга`})),u=H(`div`,{class:`plate plate-finish`,role:`status`,hidden:!0},a,o,s,H(`div`,{class:`finish-actions`},c,l)),d=Ee(e),f=Ee(t),p=Ee(n),m=ge(r,`transform`),h=Te(u,`is-record`),g=null,_=e=>{e!==g&&(g=e,u.hidden=!e,e&&(a.textContent=`Финиш · ${e.course.name}`,o.textContent=kz(e.ms),s.textContent=SJ(e),h(e.improved)))};return{nodes:[i,u],bind(e){c.addEventListener(`click`,()=>e.resetRun()),l.addEventListener(`click`,()=>{g&&e.shareChallenge(g.course.id)})},update(e){let t=e.active?e:e.armed;i.hidden=!t,_(e.finish),t&&(d(t.course.name),f(kz(e.active?e.ms:0)),p(CJ(t,e.active)),m(`scaleX(${e.active?e.progress.toFixed(3):0})`))}}}var TJ=-24e3,EJ=24e3,DJ=9e3,OJ=150,kJ=14,AJ=1200,jJ=200,MJ=2600,NJ=3,PJ=.16;function FJ(e){let t=new Float32Array(OJ);for(let n=0;n<OJ;n++){let r=EJ-48e3*n/149,i=0;for(let t=0;t<kJ;t++){let n=DJ+14500*t/13;i=Math.max(i,e.sampleHeight(r,n))}t[n]=i}return t}function IJ(e){let t=[],n=e.filter(e=>e.x>TJ&&e.x<EJ&&e.z>DJ).sort((e,t)=>t.elev-e.elev);for(let e of n){let n=(EJ-e.x)/48e3;if(!(n<.08||n>.92||t.some(e=>Math.abs(e.at-n)<PJ))&&(t.push({at:n,peak:e}),t.length===NJ))break}return t}function LJ(e,t){let n=e.at*AJ,r=t(e.at*149),i=e.at>.75?`end`:`start`,a=B(`text`,{x:n+(i===`end`?-7:7),y:r-12,"text-anchor":i,class:`ridge-label`});return a.textContent=`${e.peak.name} ${e.peak.altLabel.replace(`m`,` м`)}`,B(`g`,{},B(`path`,{d:`M${n} ${r-3}V${r-16}`,class:`ridge-tick`}),a)}function RJ(e){let t=FJ(e),n=Math.max(...t),r=154/Math.max(1,n-MJ),i=e=>jJ-Math.max(0,e-MJ)*r,a=e=>i(t[Math.round(e)]),o=``;for(let e=0;e<OJ;e++)o+=`${e?`L`:`M`}${(e/149*AJ).toFixed(1)} ${i(t[e]).toFixed(1)}`;let s=IJ(e.meta.peaks||[]).map(e=>LJ(e,a));return B(`svg`,{class:`ridge`,viewBox:`0 0 ${AJ} ${jJ}`,preserveAspectRatio:`xMidYMax slice`,"aria-hidden":`true`},B(`path`,{d:`${o}L${AJ} ${jJ}L0 ${jJ}Z`,class:`ridge-fill`}),B(`path`,{d:o,class:`ridge-line`}),...s)}var zJ=e=>{let t=e%10;return e%100>=11&&e%100<=14?`канаток`:t===1?`канатка`:t>=2&&t<=4?`канатки`:`канаток`};function BJ(e){let t=e.lifts.map(e=>e.baseElev),n=e.lifts.map(e=>e.topElev);return`${Math.round(Math.min(...t))}–${Math.round(Math.max(...n))} м`}function VJ(){return H(`div`,{class:`start-resorts`,role:`group`,"aria-label":`Курорт`},m.map(({id:e,name:t})=>Me({class:e===I.id?`resort-pick active`:`resort-pick`,"aria-pressed":String(e===I.id),text:t,onclick:()=>{e!==I.id&&window.location.assign(z(e))}})))}function HJ(){let e=Nx()&&!Mx()&&!Ie();return Me({class:e?`start-install start-guide`:`start-guide`},mq(`help`),H(`span`,null,e?[H(`b`,{text:`Во весь экран на iPhone: `}),`через Telegram или значок «Домой» — как?`]:[H(`b`,{text:`Как играть лучше`}),` на телефоне и компьютере`]))}var UJ=(e,t)=>H(`div`,{class:`start-fact`},H(`b`,{text:e}),H(`span`,{text:t}));function WJ(){let e=H(`p`,{class:`start-place`,text:`Терскей Ала-Тоо, Кыргызстан`}),t=H(`div`,{class:`start-facts`}),n=H(`div`,{class:`start-zones`,role:`radiogroup`,"aria-label":`Откуда начать спуск`}),r=H(`div`,{class:`start-ridge`}),i=H(`p`,{class:`start-credits`}),a=Me({class:`btn btn-primary start-go`},mq(`start`),H(`span`,{text:`На склон`}),H(`kbd`,{class:`only-keys`,text:`Enter`})),o=Me({class:`btn`},mq(`gear`),H(`span`,{text:`Снаряжение`})),s=Me({class:`btn`},mq(`sliders`),H(`span`,{text:`Настройки`})),c=HJ(),l=H(`p`,{class:`start-hint`},H(`span`,{class:`only-keys`,text:`A и D ведут лыжи · W толкает палками · Пробел прыжок · Esc пауза`}),H(`span`,{class:`only-touch`,text:`Левая половина экрана ведёт, правая смотрит`})),u=H(`section`,{id:`startScreen`,"aria-label":`Начало игры`},r,H(`div`,{class:`start-column`},H(`div`,{class:`start-brand`},hq(),H(`span`,{text:`Горнолыжный симулятор`}),VJ()),H(`h1`,{class:`start-title`,text:I.name}),e,t,H(`h2`,{class:`start-label`,text:`Откуда начнём`}),n,H(`div`,{class:`start-actions`},a,o,s),l,c,i)),d=[],f=Ee(e);return{root:u,buildZones(e,t){n.replaceChildren(),d.length=0,e.forEach((e,r)=>{let i=Me({class:`zone-card`,role:`radio`,"aria-checked":`false`,onclick:()=>t(r)},H(`span`,{class:`zone-key`,text:String(r+1)}),H(`span`,{class:`zone-name`,text:e.name.replace(` — вершина`,``)}),H(`span`,{class:`zone-meta`,text:`${Math.round(e.elev)} м · ${e.slopeDeg}°`}));d.push(i),n.append(i)})},setActiveZone(e){d.forEach((t,n)=>{t.classList.toggle(`active`,n===e),t.setAttribute(`aria-checked`,String(n===e))})},setResort(e,n){f(e.region),t.replaceChildren(UJ(String(e.lifts.length),zJ(e.lifts.length)),UJ(String(e.pistes.filter(e=>e.groomed).length),`участков трасс`),UJ(BJ(e),`высота`)),r.replaceChildren(RJ(n)),i.textContent=WK(e)},bind(e){a.addEventListener(`click`,()=>e.startRun()),o.addEventListener(`click`,()=>e.openGearFromStart()),s.addEventListener(`click`,()=>e.openSettings()),c.addEventListener(`click`,()=>e.openGuide())},hide(){u.classList.add(`is-hidden`)},setSuppressed(e){u.style.visibility=e?`hidden`:``}}}var GJ=[{id:`btnGear`,icon:`gear`,label:`Снаряжение`,key:`I`,run:`openGear`},{id:`btnLift`,icon:`lift`,label:`Канатки`,key:`K`,run:`useLift`},{id:`btnMinimap`,icon:`map`,label:`Карта`,key:`N`},{id:`btnFly`,icon:`fly`,label:`Полёт`,key:`V`,run:`toggleFly`,desktop:!0},{id:`btnReplay`,icon:`replay`,label:`Повтор`,key:`P`,run:`toggleReplay`,desktop:!0}];function KJ(){let e=H(`span`,{class:`place-name`,text:I.name}),t=Me({class:`place-btn`,"aria-haspopup":`true`,"aria-expanded":`false`,title:`Выбрать точку старта`},H(`i`,{class:`place-dot`}),e),n=H(`div`,{class:`place-menu`,role:`menu`}),r=H(`div`,{id:`place`},t,n),i={},a=H(`div`,{class:`tool-group`});for(let e of GJ)i[e.id]=Me({id:e.id,class:e.desktop?`tool only-wide`:`tool`,title:`${e.label} (${e.key})`,"aria-label":e.label},mq(e.icon),H(`span`,{class:`tool-text`,text:e.label})),a.append(i[e.id]);let o=Me({id:`btnPause`,class:`tool tool-pause`,title:`Пауза (Esc)`,"aria-label":`Пауза`},mq(`pause`));a.append(o);let s=H(`div`,{id:`topBar`},r,a),c=e=>{r.classList.toggle(`open`,e),t.setAttribute(`aria-expanded`,String(e))},l=Ee(e),u=Te(i.btnFly,`active`),d=Te(i.btnReplay,`active`),f=[];return{root:s,setZoneLabel:l,setFly:u,setReplay:d,buildZones(e,t){n.replaceChildren(),f.length=0,e.forEach((e,r)=>{let i=Me({class:`place-item`,role:`menuitem`,onclick:()=>{c(!1),t(r)}},H(`kbd`,{text:String(r+1)}),H(`span`,{text:e.name}),H(`small`,{text:`${Math.round(e.elev)} м`}));f.push(i),n.append(i)})},setActiveZone(e){f.forEach((t,n)=>t.classList.toggle(`active`,n===e))},bind(e){t.addEventListener(`click`,e=>{e.stopPropagation(),c(!r.classList.contains(`open`))}),document.addEventListener(`click`,e=>{r.contains(e.target)||c(!1)});for(let t of GJ)t.run&&i[t.id].addEventListener(`click`,()=>e[t.run]());o.addEventListener(`click`,()=>e.pause())}}}var qJ=1.2,JJ=9,YJ=`(pointer: coarse) and (hover: none)`;function XJ(){let e=(e,t,n)=>H(`div`,{class:`coach-zone ${e}`},H(`b`,{text:t}),...n.map(e=>H(`span`,{text:e}))),t=H(`div`,{id:`touchCoach`,hidden:!0,"aria-live":`polite`},e(`coach-steer`,`Веди пальцем здесь`,[`← → поворот`,`↑ разгон · ↓ тормоз`]),e(`coach-look`,`Смотри вокруг`,[`проведи пальцем по экрану`]),H(`div`,{class:`coach-buttons`},H(`span`,{text:`Тормоз · Прыжок (держи и отпусти)`}),H(`i`)),H(`div`,{class:`coach-go`},H(`b`,{text:`Коснись экрана — поехали`}),H(`span`,{text:`лыжник ждёт на старте`}))),n=0,r=null,i=!1,a=()=>{clearTimeout(r),r=null,t.classList.add(`is-gone`),window.removeEventListener(`touchstart`,o,!0)},o=()=>{if(i)return;let e=(performance.now()-n)/1e3;clearTimeout(r),r=setTimeout(a,Math.max(0,qJ-e)*1e3+600)};return{root:t,show(){window.matchMedia(YJ).matches&&!n&&(n=performance.now(),t.hidden=!1,i||(r=setTimeout(a,JJ*1e3)),window.addEventListener(`touchstart`,o,{capture:!0,passive:!0}))},setWaiting(e){e!==i&&(i=e,t.classList.toggle(`is-waiting`,e),e?(clearTimeout(r),r=null):n&&!t.classList.contains(`is-gone`)&&o())}}}function ZJ(){return H(`div`,{id:`turnPlate`,role:`alert`},H(`div`,{class:`turn-phone`,"aria-hidden":`true`},H(`i`)),H(`b`,{text:`Поверни телефон`}),H(`span`,{text:`Каракол играется только горизонтально`}))}var QJ=80,$J=.04,eY=14,tY=[[`A D`,`повороты`],[`W`,`толчок`],[`Пробел`,`прыжок`],[`Shift`,`тормоз`],[`K`,`канатка`],[`Esc`,`меню`]],nY={pole:[`Толчок`,`Вниз`],stance:[`Стойка`,`Сесть`],jump:[`Прыжок`,`Вверх`],brake:[`Тормоз`]};function rY(){let e=Me({id:`btnTouchPole`,class:`touch-btn`,text:nY.pole[0]}),t=Me({id:`btnTouchSwitch`,class:`touch-btn`,text:nY.stance[0]}),n=Me({id:`btnTouchBrake`,class:`touch-btn touch-brake`,text:nY.brake[0]}),r=Me({id:`btnTouchPop`,class:`touch-btn touch-jump`,text:nY.jump[0]}),i=Me({id:`btnTouchLiftExit`,class:`touch-btn touch-lift-exit`,"aria-label":`Пропустить подъём: сразу на верхнюю станцию`},H(`span`,{text:`Пропустить`}),H(`small`,{text:`сразу наверх`})),a=H(`div`,{id:`touchPad`,role:`group`,"aria-label":`Кнопки управления`},e,t,n,r,i),o=Me({id:`btnTouchPause`,class:`touch-btn touch-icon`,"aria-label":`Пауза и меню`},mq(`pause`)),s=Me({id:`btnTouchRestart`,class:`touch-btn touch-icon`,"aria-label":`Встать или снова на старт`},mq(`start`));return{root:a,left:H(`div`,{id:`touchLeft`,role:`group`,"aria-label":`Меню`},o,s),buttons:{pole:e,stance:t,brake:n,jump:r,liftExit:i,pause:o,restart:s},setRide(e){a.classList.toggle(`is-ride`,e)},setFly(n){e.textContent=nY.pole[+!!n],t.textContent=nY.stance[+!!n],r.textContent=nY.jump[+!!n]}}}function iY(){let e=H(`span`),t=Me({id:`liftPrompt`,hidden:!0},H(`kbd`,{class:`only-keys`,text:`K`}),e),n=Ee(e),r=!1;return{root:t,set(e){n(e),!!e!==r&&(r=!!e,t.hidden=!r)}}}function aY(){let e=H(`h2`),t=H(`p`),n=H(`div`,{id:`fatal`,role:`alert`,hidden:!0},H(`div`,{class:`fatal-card`},e,t));return{root:n,show(r,i){e.textContent=r,t.textContent=i,n.hidden=!1,document.getElementById(`bootScreen`)?.classList.add(`is-hidden`)},hide(){n.hidden=!0}}}var oY=()=>H(`div`,{id:`keyHints`},tY.map(([e,t])=>H(`span`,null,e.split(` `).map(e=>H(`kbd`,{text:e})),t)));function sY(e){let t=Math.max(0,Math.floor(e));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function cY(e){let t=WJ(),n=KJ(),r=tq(),i=VK(),a=cq(),o=wJ();i.root.prepend(...o.nodes);let s=iY(),c=rY(),l=xJ(),u=GK(),d=aY(),f=oY(),p=H(`div`,{id:`fpsWarn`,hidden:!0}),m=H(`div`,{id:`recordPill`,hidden:!0}),h=XJ(),g=H(`div`,{id:`hud`,class:e.started?``:`at-start`},n.root,r.root,i.root,a.root,s.root,f,c.root,c.left,p,h.root),_=Ee(p),v=Ee(m);document.getElementById(`ui`).append(g,m,t.root,l.root,u.root,d.root,ZJ()),e.started&&(t.root.hidden=!0);let y=document.getElementById(`bootMessage`),b=-1/0,x=null,S=t=>{a.update(t,e.physics),i.update(e,t),o.update(e.game.readout()),r.update(e.camera,e.terrainData.meta.peaks),f.classList.toggle(`faded`,t.now>eY),p.hidden||_(`${Math.round(e.clock.fps)} к/с`)};return{fatal:d.show,hideFatal:d.hide,setLoading(e){y.textContent=e},bootFailed(e){y.textContent=`Не удалось загрузить игру: ${e}`},hideLoader(){let t=document.getElementById(`bootScreen`);e.started?t.hidden=!0:t.classList.add(`is-hidden`)},buildZoneMenu(r){n.buildZones(r,t=>e.controls.pickZone(t)),t.buildZones(r,t=>e.controls.previewZone(t))},setResort(n){t.setResort(n,e.terrainData),a.setRange(n),u.setResort(n)},hideStart(){g.classList.remove(`at-start`),t.hide(),h.show()},setTouchHold(e){g.classList.toggle(`is-waiting`,e),h.setWaiting(e)},setLockerOpen(e){g.style.visibility=e?`hidden`:``,t.setSuppressed(e)},setZoneLabel(e){n.setZoneLabel(e),l.setPlace(e)},setActiveZone(e){n.setActiveZone(e),t.setActiveZone(e)},setLightLabel(e){l.settings.setLight(le.indexOf(e))},setCamLabel(e){l.settings.setCamera(ee.indexOf(e))},setFlyActive(e){n.setFly(e),c.setFly(e)},setReplayActive:n.setReplay,setHudMode(e){g.classList.toggle(`is-hidden`,e!==0),m.hidden=e!==1},toast(t,n){i.toast(t,n,e.simTime)},setMuted:l.settings.setMuted,setGamepad:l.settings.setGamepad,setPaused(e,t){l.setOpen(e,t),document.body.classList.toggle(`is-paused`,e)},syncSettings:l.settings.sync,showRide(e,t){i.showRide(e,t),c.setRide(!0),g.classList.add(`is-ride`)},updateRide(e,t){i.setRideLabel(e),i.setRideProgress(t)},setRideLabel:i.setRideLabel,hideRide(){i.hideRide(),c.setRide(!1),g.classList.remove(`is-ride`)},setLiftPrompt:s.set,setPointerLock(e){document.body.classList.toggle(`pointer-locked`,e)},setFpsLow(e){p.hidden=!e},notifyQuality(t,n,r){i.toast(`Авто-качество: ${SK[t]} (${n}×${r})`,2.6,e.simTime)},touchButtons:()=>c.buttons,bind(r){x=r,t.bind(x),n.bind(x),l.bind(x),i.bindCrash(x.resetRun),o.bind(x),i.bindClip(x.toggleClip),l.courses.bind(e.game,x),s.root.addEventListener(`click`,()=>x.boardLift())},update(t){if(e.hudMode===0){let t=e.physics.state,n=e.fly.active||e.replay.active;a.updateJump(t.popCharge,!n&&t.popCharge>$J&&t.grounded)}let n=performance.now();n-b<QJ||(b=n,e.hudMode===0?S(t):e.hudMode===1&&v(`Съёмка ${sY(t.now)} · ${Math.round(t.altitude??t.state.y)} м`))}}}He()||(oe(),gK(cY));