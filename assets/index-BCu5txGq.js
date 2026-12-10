const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-CqL-bXTG.js","./dom-BnTiNxuV.js","./editor-BlNU1C6S.css"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,$t as n,A as r,An as i,At as a,B as o,Bn as s,Bt as c,C as l,Cn as u,Ct as d,D as f,Dn as p,Dt as m,E as h,En as g,Et as _,F as v,Fn as y,Ft as b,Gn as x,Gt as S,H as C,Hn as w,Ht as T,I as E,In as D,It as O,J as k,Jn as A,Jt as j,K as M,Kn as N,Kt as P,L as F,Lt as I,M as L,Mt as ee,N as R,Nn as z,Nt as te,O as B,On as ne,Ot as re,P as ie,Pn as ae,Pt as oe,Q as se,Qn as ce,Qt as le,R as ue,Rn as V,Rt as de,S as fe,Sn as pe,St as me,T as H,Tn as he,Tt as ge,U as _e,Un as U,Ut as ve,V as ye,Vn as be,Vt as xe,W as Se,Wn as Ce,Wt as we,X as Te,Xn as Ee,Xt as De,Y as Oe,Yn as ke,Yt as Ae,Z as je,Zn as Me,Zt as Ne,_ as Pe,_t as Fe,a as Ie,an as Le,ar as Re,b as ze,bn as Be,bt as Ve,c as He,cn as Ue,d as We,dn as Ge,en as Ke,er as qe,f as Je,fn as Ye,ft as W,g as Xe,gn as Ze,gt as Qe,h as $e,hn as et,ht as tt,i as nt,in as rt,ir as it,j as at,jn as ot,jt as st,k as ct,kn as lt,kt as ut,l as dt,ln as ft,m as pt,mn as mt,mt as ht,n as gt,nr as G,o as _t,on as vt,or as K,ot as yt,p as bt,pn as xt,pt as St,q as Ct,qn as wt,qt as Tt,r as q,rn as Et,rr as Dt,s as Ot,sn as kt,sr as At,st as jt,t as Mt,tn as Nt,tr as Pt,u as Ft,un as It,v as Lt,vt as Rt,w as zt,wn as Bt,wt as Vt,x as Ht,xn as Ut,xt as Wt,y as Gt,yt as Kt,z as qt,zn as Jt,zt as Yt}from"./dom-BnTiNxuV.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.title=`${K.name} · горнолыжный симулятор`,document.querySelector(`main`)?.setAttribute(`aria-label`,`Горнолыжный симулятор ${K.name}`),document.getElementById(`viewport`)?.setAttribute(`aria-label`,`Вид на склоны ${K.nameOf}`);var Xt=document.querySelector(`.boot-title`);Xt&&(Xt.textContent=K.name);var J=6400,Y=24e3,Zt=5e3,Qt=23500,$t=6010,en=6380,tn={POWDER:{id:`powder`,label:`Пухляк`,grip:.86,baseDrag:.0155,sinkDepth:.25,chatter:.08,sprayMult:1.35},PACKED:{id:`packed`,label:`Плотный снег`,grip:.96,baseDrag:.0085,sinkDepth:.09,chatter:.24,sprayMult:.72},CRUST:{id:`crust`,label:`Наст`,grip:.76,baseDrag:.0068,sinkDepth:.05,chatter:.56,sprayMult:.42},ICE:{id:`ice`,label:`Лёд`,grip:.42,baseDrag:.0038,sinkDepth:.015,chatter:.95,sprayMult:.16},GRANITE:{id:`granite`,label:`Скала`,grip:.28,baseDrag:.024,sinkDepth:0,chatter:1.25,sprayMult:.06},CORN:{id:`corn`,label:`Весенний снег`,grip:.92,baseDrag:.0105,sinkDepth:.08,chatter:.18,sprayMult:.6},GROOMED:{id:`groomed`,label:`Ратрак`,grip:1,baseDrag:.0058,sinkDepth:.012,chatter:.1,sprayMult:.34}},nn=e=>Math.min(1,Math.max(0,e));function rn(e,t,n,r){let i=Math.sin(e*.047+t*.029)*Math.cos(e*.023-t*.051),a=Math.sin(e*.115-t*.088+1.3)*Math.cos(e*.072+t*.131-.7),o=Math.sin(e*.24+t*.195-2.1)*Math.sin(e*.18-t*.27+.5),s=Math.sin((e*.74+t*.67)*.082+i*1.4)*.68,c=nn((n-.08)/.45),l=nn((n-.78)/.45),u=(.55+.45*r)*(.45+.55*c)*(1-l*.45),d=l*(Math.abs(a)*1.65+o*.55);return(i*1.35+s*.85+a*.42+o*.14)*u+d}function an(e,t,n){let r=e+Math.sin(e*.0061+t*.0043)*34,i=t+Math.cos(e*.0038-t*.0069)*34,a=Math.sin(r*.0137+i*.0211+.4)*Math.cos(r*.0193-i*.0119-1.1),o=Math.sin(r*.0331-i*.0259+2.2)*Math.cos(r*.0247+i*.0373-.6),s=Math.sin(r*.0727+i*.0541+1.7)*Math.sin(r*.0599-i*.0833+.9),c=.55-Math.sqrt(o*o+.02);return(a*2.4+c*2.2+s*.55)*(.4+.6*nn(n/.55))}function on(e,t,n){if(n<=.72)return 0;let r=nn((n-.72)/.55);return(1-Math.abs(Math.sin(e*.019+t*.014)*Math.cos(e*.012-t*.023))-.5)*4.5*r}var sn=.5,cn=e=>e<0?0:e>1?1:e,ln=new Float64Array(4),un=new Float64Array(4),dn=new Float64Array(4),fn=new Float64Array(4);function pn(e,t,n){let r=e*e,i=r*e;t[0]=-.5*i+r-.5*e,t[1]=1.5*i-2.5*r+1,t[2]=-1.5*i+2*r+.5*e,t[3]=.5*i-.5*r,n[0]=-1.5*r+2*e-.5,n[1]=4.5*r-5*e,n[2]=-4.5*r+4*e+.5,n[3]=1.5*r-e}var mn=class{constructor(e,t){this.elev=e,this.size=t,this.cell=2*Y/(t-1),this.gradX=0,this.gradZ=0}cubicHeight(e,t){let n=this.size,r=n-1,i=this.elev,a=cn((e+Y)/(2*Y))*r,o=cn((t+Y)/(2*Y))*r,s=Math.min(Math.floor(a),n-2),c=Math.min(Math.floor(o),n-2);pn(a-s,ln,un),pn(o-c,dn,fn);let l=0,u=0,d=0;for(let e=0;e<4;e++){let t=Math.max(0,Math.min(r,c+e-1))*n,a=0,o=0;for(let e=0;e<4;e++){let n=i[t+Math.max(0,Math.min(r,s+e-1))];a+=n*ln[e],o+=n*un[e]}l+=a*dn[e],d+=a*fn[e],u+=o*dn[e]}return this.gradX=u/this.cell,this.gradZ=d/this.cell,l}heightAt(e,t){let n=this.cubicHeight(e,t),r=Math.hypot(this.gradX,this.gradZ);return n+rn(e,t,r,sn)+on(e,t,r)+an(e,t,r)}},hn=14.4,gn=.04,_n=.3,vn=.18,yn=.55,bn=2750,xn=3050,Sn=.5,Cn=1.64,wn=1700,Tn=1780,En=3050,Dn=3150,On=.016,kn=.16,An={0:[3,8],1:[20,32],2:[26,36],3:[10,22]},jn={0:[.88,.22],1:[.6,.16],2:[.54,.14],3:[.49,.14]},Mn=18,Nn=.35,Pn=8,Fn=16;function In(e,t,n,r,i){return(Math.min(511,Math.round(e*Pn))|Math.min(127,Math.round(t*Fn))<<9|n<<16|Math.min(63,r)<<18|i<<24)>>>0}var Ln=e=>(e&511)/Pn,Rn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},zn=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Bn(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=zn(n,r),l=zn(n+1,r),u=zn(n,r+1),d=zn(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function Vn(e){return e<kn?0:e<.23?3:e<.39?2:1}function Hn(e,t,n,r){return gn*(1+_n*(Bn((e+311)*.0052,(t-173)*.0052)-.5)*2)*Rn(vn,yn,n)*(1-Sn*Rn(bn,xn,r))}var Un=e=>.62+Math.max(0,e-16)*.032,Wn=e=>1-.46*Rn(2520,2840,e),Gn=(e,t)=>.82+.36*Bn(e*On,t*On);function Kn(e,t,n,r){let i=An[e],a=i[0]+(i[1]-i[0])*t;return e===0?a:a*n*r}function qn(e,t,n,r){let i=jn[e];return t/hn*(i[0]+n*i[1])*r}function Jn(e,t,n,r,i,a){let o=t/i*a;return Math.max(Nn,n*Math.min(1,e/Mn))+o*r}var Yn=Math.ceil(2*Y/256),Xn=16,Zn=gn*1.3*Xn,Qn=.88,$n=40,er=Qt-500,tr=Qt+200,nr=230,rr=77,ir=2654435761,ar=e=>e===6?0:256>>e+1,or=e=>e===6?4:256>>e,sr=(e,t)=>Math.imul(e^t,ir)>>>26;function cr(e,t,n){let r=Math.imul(e,461845907)^Math.imul(t,3432918353)^n;return r^=r>>>15,r=Math.imul(r,2246822519),r^=r>>>13,r=Math.imul(r,3266489917),(r^r>>>16)>>>0}function lr(e,t){let n=t*t,r=new Uint8Array(n);for(let t=0,i=0;t<n;t++,i+=4)r[t]=e[i+2]>=nr&&e[i]<rr?0:e[i+1];return r}function ur(e,t){let n=new Uint8Array(Yn*Yn),r=Math.floor(vn*255),i=2*Y/t/256;for(let a=0,o=0;a<t;a++){let s=Math.min(Yn-1,Math.floor(a*i))*Yn;for(let c=0;c<t;c++,o++){if(e[o]<r)continue;let t=Math.floor(c*i),l=Math.min(Yn-1,Math.floor((c+1)*i)),u=Math.min(Yn-1,Math.floor((a+1)*i))*Yn;n[s+t]=1,n[s+l]=1,n[u+t]=1,n[u+l]=1}}return n}var dr=class{constructor({cover:e,width:t,stride:n,elev:r,elevSize:i,rMax:a,trunk:o}){this.cover=e,this.width=t,this.stride=n,this.surface=new mn(r,i),this.rMax=a,this.trunk=o,this.capacity=0,this.grow(1024)}grow(e){this.capacity=e,this.floats=new Float32Array(e*4),this.words=new Uint32Array(this.floats.buffer),this.grounds=new Float32Array(e),this.slopes=new Int8Array(e*2)}_texel(e){let{cover:t,stride:n}=this;if(n===1)return t[e];let r=e*4;return t[r+2]>=nr&&t[r]<rr?0:t[r+1]}shareAt(e,t){let n=this.width,r=Math.max(0,Math.min(n-1.001,(e+Y)/(2*Y)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+Y)/(2*Y)*n-.5)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*n+a,u=l+n;return((this._texel(l)*(1-s)+this._texel(l+1)*s)*(1-c)+(this._texel(u)*(1-s)+this._texel(u+1)*s)*c)/255}_plantSite(e,t,n,r,i){let a=cr(e,t,1374496523),o=-Y+(e+.12/2+Qn*(a&65535)/65536)*4,s=-Y+(t+.12/2+Qn*(a>>>16)/65536)*4,c=Math.max(Math.abs(o),Math.abs(s));if(c<6375||c>=tr)return i;let l=cr(e,t,795749139),u=(l&65535)/65536;if(u>=Zn)return i;let d=this.shareAt(o,s);if(d<.18)return i;let{surface:f}=this,p=f.heightAt(o,s);if(p<1700||p>=3150)return i;let m=f.gradX,h=f.gradZ,g=m*m+h*h;if(g>1.64||u>=Hn(o,s,d,p)*Xn*Rn(1700,1780,p)*(1-Rn(3050,3150,p))*(1-Rn(er,tr,c)))return i;let _=cr(e,t,2050858049),v=Vn((l>>>16&255)/256),y=this.rMax[v],b=Kn(v,(_&4095)/4096,Wn(p),Gn(o,s)),x=qn(v,b,(l>>>24)/256,y),S=Math.sqrt(g),C=Jn(b,x,Un(180/Math.PI*Math.atan(S)),S,y,this.trunk[v]);i>=this.capacity&&this._enlarge();let w=i*4;return this.floats[w]=o,this.floats[w+1]=p-C,this.floats[w+2]=s,this.words[w+3]=In(b,x,v,_>>>12&63,n+Math.floor((_>>>18)/16384*r)),this.grounds[i]=p,this.slopes[i*2]=Math.max(-127,Math.min(127,Math.round(m*$n))),this.slopes[i*2+1]=Math.max(-127,Math.min(127,Math.round(h*$n))),i+1}_enlarge(){let{floats:e,grounds:t,slopes:n,capacity:r}=this;this.grow(r*2),this.floats.set(e),this.grounds.set(t),this.slopes.set(n)}plantLayer(e,t,n,r,i){let a=i===6,o=(i&1)==1,s=1<<(i>>1),c=ar(i),l=or(i)-c,u=Math.ceil(e/s),d=Math.ceil(n/s),f=Math.ceil(r/s),p=0;for(let e=Math.ceil(t/s);e<f;e++)if(!o||e&1)for(let t=u;t<d;t++)(o?!(t&1):!a&&!(t+e&1))||(p=this._plantSite(t*s,e*s,c,l,p));return p}plantTileLayer(e,t,n){let r=e*64,i=t*64,a=this.plantLayer(r,i,r+64,i+64,n),o=new Uint32Array(a*4),s=new Float32Array(a),c=new Int8Array(a*2),l=new Uint32Array(257);for(let e=0;e<a;e++)l[(this.words[e*4+3]>>>24)+1]++;for(let e=0;e<256;e++)l[e+1]+=l[e];let u=new Uint32Array(this.floats.buffer),d=1/0,f=-1/0;for(let e=0;e<a;e++){let t=l[this.words[e*4+3]>>>24]++;o[t*4]=u[e*4],o[t*4+1]=u[e*4+1],o[t*4+2]=u[e*4+2],o[t*4+3]=u[e*4+3],s[t]=this.grounds[e],c[t*2]=this.slopes[e*2],c[t*2+1]=this.slopes[e*2+1];let n=this.floats[e*4+1];n<d&&(d=n);let r=n+(this.words[e*4+3]&511)/8;r>f&&(f=r)}return{layer:n,n:a,records:o,grounds:s,slopes:c,y0:d,y1:f}}},fr=16,pr=fr*4,mr=Math.ceil(2*Y/pr),hr=256,gr=5,_r=256,vr=512,yr=.3,br=.022,xr=.95,Sr=.73,Cr=class{constructor({cover:e,width:t,elev:n,elevSize:r,rMax:i,trunk:a}){this.planter=new dr({cover:e,width:t,stride:4,elev:n,elevSize:r,rMax:i,trunk:a}),this.cells=new Map,this.lastKey=-1,this.lastCell=null,this.ownScan=new Int32Array(vr),this.tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}_plant(e){let t=Math.floor(e/mr),n=(e-t*mr)*fr,r=t*fr,{planter:i}=this,a=new Float32Array(160),o=0;for(let e=0;e<7;e++){let t=i.plantLayer(n,r,n+fr,r+fr,e);if(o+t>a.length/gr){let e=new Float32Array((o+t)*gr);e.set(a),a=e}for(let e=0;e<t;e++,o++){let t=(i.words[e*4+3]&511)/8;a[o*gr]=i.floats[e*4],a[o*gr+1]=i.floats[e*4+1],a[o*gr+2]=i.floats[e*4+2],a[o*gr+3]=Math.min(xr,yr+t*br),a[o*gr+4]=t*Sr}}return{data:a,n:o}}_cell(e){if(e===this.lastKey)return this.lastCell;let{cells:t}=this,n=t.get(e);return n?t.delete(e):(n=this._plant(e),t.size>=_r&&t.delete(t.keys().next().value)),t.set(e,n),this.lastKey=e,this.lastCell=n,n}seek(e,t,n,r,i){if(Math.max(Math.abs(e),Math.abs(t))+n<6375)return 0;let a=e=>Math.max(0,Math.min(mr-1,Math.floor((e+Y)/pr))),o=a(e-n),s=a(e+n),c=a(t+n),l=0;for(let u=a(t-n);u<=c;u++)for(let a=o;a<=s;a++){let o=u*mr+a,s=this._cell(o);for(let a=0;a<s.n&&l<i.length;a++){let c=a*gr,u=o*hr+a;u<=r||Math.abs(s.data[c]-e)<=n&&Math.abs(s.data[c+2]-t)<=n&&(i[l++]=u)}}return l}read(e,t=this.tree){let n=Math.floor(e/hr),r=e-n*hr,{data:i}=this._cell(n),a=r*gr;return t.x=i[a],t.y=i[a+1],t.z=i[a+2],t.r=i[a+3],t.h=i[a+4],t.kind=`tree`,t}touches(e,t,n){let r=n+xr,i=this.seek(e,t,r,-1,this.ownScan);for(let r=0;r<i;r++){let i=this.read(this.ownScan[r]);if(Math.hypot(e-i.x,t-i.z)<i.r+n)return!0}return!1}};function wr(e,t,n){let r=!1,i=1/0;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a];c>n!=u>n&&t<s+(n-c)/(u-c)*(l-s)&&(r=!r);let d=l-s,f=u-c,p=Math.max(0,Math.min(1,((t-s)*d+(n-c)*f)/Math.max(1e-9,d*d+f*f)));i=Math.min(i,(t-s-d*p)**2+(n-c-f*p)**2)}return(r?-1:1)*Math.sqrt(i)}function Tr({points:e}){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{points:e,x0:Math.min(...t),x1:Math.max(...t),z0:Math.min(...n),z1:Math.max(...n)}}function Er(e){let t=e.map(Tr);return(e,n,r)=>t.some(t=>e>t.x0-r&&e<t.x1+r&&n>t.z0-r&&n<t.z1+r&&wr(t.points,e,n)<r)}function Dr(e,t,n,r,i){let a=2*n/(t-1),o=e=>(e+n)/a;for(let s of r.map(Tr)){let r=Math.max(0,Math.floor(o(s.x0-i))),c=Math.min(t-1,Math.ceil(o(s.x1+i))),l=Math.max(0,Math.floor(o(s.z0-i))),u=Math.min(t-1,Math.ceil(o(s.z1+i)));for(let o=l;o<=u;o++){let l=-n+o*a;for(let u=r;u<=c;u++){let r=wr(s.points,-n+u*a,l);r<i&&r<e[o*t+u]&&(e[o*t+u]=r)}}}}var Or=70,kr=90,Ar=25,jr=8,Mr=1.15;async function Nr(){try{let e=await fetch(K.runWidthsUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);return(await e.json()).widths}catch(e){return console.error(`Run widths failed to load, runs keep their baked width`,e),null}}var Pr=await Nr(),Fr=e=>!!Pr&&Pr[String(e.id)]/2<=2;function Ir(e){let t=[];if(!Pr)return t;for(let n of e){let e=Pr[String(n.id)];if(!n.groomed||!e)continue;let r=0;for(let i=0;i+1<n.points.length;i++){let[a,o]=n.points[i],[s,c]=n.points[i+1],l=Math.hypot(s-a,c-o);t.push({ax:a,az:o,bx:s,bz:c,len:l,along:r,half:e/2,phaseA:n.id%17,phaseB:n.id%5}),r+=l}}return t}function Lr(e,t,n){let r=e.bx-e.ax,i=e.bz-e.az;return Math.max(0,Math.min(1,((t-e.ax)*r+(n-e.az)*i)/Math.max(1e-6,r*r+i*i)))}function Rr(e,t){let n=e.along+e.len*t;return e.half*(1+.1*Math.sin(n*.019+e.phaseA)+.05*Math.sin(n*.047+e.phaseB))}function zr(e,t){let n=[];for(let t of e.lifts){let e=t.points;for(let{x:t,z:r}of[e[0],e[e.length-1]])n.push({x:t,z:r,r:Or})}for(let e of t)n.push({x:e.x,z:e.z,r:kr});return n}function Br(e,t,n,r,i,a){let o=Ir(i.pistes);if(!o.length)return e;let s=2*n/(t-1),c=e=>-n+e*s,l=new Float32Array(t*t).fill(r/2);for(let e of o){let r=e.half*Mr+jr,i=Math.max(0,Math.floor((Math.min(e.ax,e.bx)-r+n)/s)),a=Math.min(t-1,Math.ceil((Math.max(e.ax,e.bx)+r+n)/s)),o=Math.max(0,Math.floor((Math.min(e.az,e.bz)-r+n)/s)),u=Math.min(t-1,Math.ceil((Math.max(e.az,e.bz)+r+n)/s));for(let n=o;n<=u;n++){let o=c(n);for(let s=i;s<=a;s++){let i=c(s),a=Lr(e,i,o),u=Math.hypot(i-(e.ax+(e.bx-e.ax)*a),o-(e.az+(e.bz-e.az)*a));if(u>r)continue;let d=u-Rr(e,a);d<l[n*t+s]&&(l[n*t+s]=d)}}}Dr(l,t,n,i.pisteAreas??[],jr);let u=zr(i,a);for(let n=0;n<t;n++){let i=c(n);for(let a=0;a<t;a++){let o=n*t+a,s=((e[o*4]*256+e[o*4+1])/65535-.5)*r;if(s>=jr||l[o]<=s)continue;let d=c(a),f=1;for(let e of u){let t=d-e.x,n=i-e.z,r=e.r+Ar;if(t*t+n*n>=r*r)continue;let a=Math.max(0,(Math.hypot(t,n)-e.r)/Ar);f=Math.min(f,a*a*(3-2*a))}let p=s+(l[o]-s)*f,m=Math.round((Math.min(r/2,p)/r+.5)*65535);e[o*4]=m>>8,e[o*4+1]=m&255}}return e}var Vr=128,Hr=65535;function Ur(e,t,n){let r=Math.min(e,t),i=Math.max(e,t);return n>=i?r:n<=r?i:e+t-n}function Wr(e,t,n,r){let i=new Int32Array(t*n),a=r||[],o=0;for(let r=0,s=0;r<n;r++)for(let n=0;n<t;n++,s++){let c=0;c=r===0?n===0?0:i[s-1]:n===0?i[s-t]:Ur(i[s-1],i[s-t],i[s-t-1]);let l;o<a.length&&a[o]===s?(l=a[o+1],o+=2):l=e[s*4]-Vr,i[s]=c+l}return i}function Gr(e,t,n,r,i,a){let o=Wr(e,n,r,a),s=new Uint8Array(n*r*4);for(let e=0,n=0;e<o.length;e++,n+=4){let r=Math.max(0,Math.min(Hr,o[e]*i));s[n]=r>>8,s[n+1]=r&255,s[n+2]=t[n],s[n+3]=255}return{data:s,width:n,height:r}}var Kr=(e,t,n)=>(e*256+t)/Hr*n,qr=8;function Jr(e){return new Promise((t,n)=>{let r=new Image;e.startsWith(`data:`)||(r.crossOrigin=`anonymous`),r.onload=()=>t(r),r.onerror=()=>n(Error(`Failed to load ${e.slice(0,64)}`)),r.src=e})}async function Yr(e){let t=await Jr(e),n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.drawImage(t,0,0),{data:r.getImageData(0,0,t.width,t.height).data,width:t.width,height:t.height}}async function Xr(e,t=!1){let n=new A(await Jr(e));return n.wrapS=Jt,n.wrapT=Jt,n.minFilter=Ut,n.magFilter=Be,n.anisotropy=qr,n.colorSpace=t?s:``,n.needsUpdate=!0,n}function Zr(e,r,i,a=Be){let o=new n(e,r,i,ae,t);return o.minFilter=a,o.magFilter=a,o.wrapS=Tt,o.wrapT=Tt,o.generateMipmaps=!1,o.flipY=!1,o.colorSpace=``,o.needsUpdate=!0,o}function Qr(e){let t=Zr(new Uint8Array(e.data),e.width,e.height);return t.minFilter=Ut,t.generateMipmaps=!0,t.anisotropy=qr,t}async function $r(e){try{let t=await fetch(`${e}/far_meta.json`);if(!t.ok)return null;let n=await t.json(),[r,i]=await Promise.all([Yr(`${e}/${n.res}`),Xr(`${e}/${n.color}`,!0)]),a=Gr(r.data,r.data,r.width,r.height,n.step,n.esc),o=new Float32Array(n.size*n.size);for(let e=0;e<o.length;e++)o[e]=Kr(a.data[e*4],a.data[e*4+1],n.maxElev);return i.wrapS=Tt,i.wrapT=Tt,i.flipY=!1,i.needsUpdate=!0,{halfSpan:n.halfSpan,size:n.size,height:o,color:i}}catch{return null}}var ei=2,ti=6;function ni(e,t,r){let i=new Uint16Array(t*t*2),a=Ke.toHalfFloat;for(let n=0,o=0;n<t;n++){let s=Math.max(n-1,0),c=Math.min(n+1,t-1),l=(c-s)*r;for(let u=0;u<t;u++){let d=Math.max(u-1,0),f=Math.min(u+1,t-1);i[o++]=a((e[n*t+f]-e[n*t+d])/((f-d)*r)),i[o++]=a((e[c*t+u]-e[s*t+u])/l)}}let o=new n(i,t,t,D,Ue);return o.minFilter=Be,o.magFilter=Be,o.wrapS=Tt,o.wrapT=Tt,o.generateMipmaps=!1,o.flipY=!1,o.colorSpace=``,o.needsUpdate=!0,o}function ri(e,n,r){let i=new Uint8Array(r*r*8);i.set(e,0),i.set(n,r*r*4);let a=new le(i,r,r,2);return a.format=ae,a.type=t,a.minFilter=Be,a.magFilter=Be,a.wrapS=Tt,a.wrapT=Tt,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=``,a.needsUpdate=!0,a}function ii(e,t){let n=new Uint8Array(e);for(let e=0;e<n.length;e+=4)n[e+3]=t[e+2];return n}function ai(e,t,n,r,i,a,o){let s=2*n/(t-1),c=e=>(e+n)/s,l=Math.max(0,Math.floor(c(Math.min(r,a)-ti))),u=Math.min(t-1,Math.ceil(c(Math.max(r,a)+ti))),d=Math.max(0,Math.floor(c(Math.min(i,o)-ti))),f=Math.min(t-1,Math.ceil(c(Math.max(i,o)+ti))),p=a-r,m=o-i,h=Math.max(1e-6,p*p+m*m);for(let a=d;a<=f;a++){let o=-n+a*s;for(let c=l;c<=u;c++){let l=-n+c*s,u=Math.max(0,Math.min(1,((l-r)*p+(o-i)*m)/h)),d=Math.hypot(l-(r+p*u),o-(i+m*u));if(d>=ti)continue;let f=Math.max(0,(d-ei)/4),g=Math.round(255*(1-f*f*(3-2*f))),_=(a*t+c)*4+2;g>e[_]&&(e[_]=g)}}}function oi(e,t,n,r){for(let t=2;t<e.length;t+=4)e[t]=0;for(let i of r)if(Fr(i))for(let r=0;r+1<i.points.length;r++){let[a,o]=i.points[r],[s,c]=i.points[r+1];ai(e,t,n,a,o,s,c)}return e}var si=30,ci=20,li=e=>e<0?0:e>1?1:e,ui=(e,t,n)=>{let r=li((n-e)/(t-e));return r*r*(3-2*r)};function di(e,t){let n=Math.max(Math.abs(e),Math.abs(t));return n<=6010?0:n>=6380?1:ui($t,en,n)}var fi=(e,t,n)=>{let r=new Uint8Array(n);for(let i=0;i<n;i++)r[i]=e[i*4+t];return r},pi=class extends mn{constructor({elev:e,size:t,dem:n,aux1:r,aux2:i},a){super(e,t);let o=t*t;this.ao=fi(n,2,o),this.powder=fi(r,0,o),this.curv=fi(i,2,o),this.cover=a}_texel(e,t,n,r){let i=Math.max(0,Math.min(t-1.001,(n+Y)/(2*Y)*t-.5)),a=Math.max(0,Math.min(t-1.001,(r+Y)/(2*Y)*t-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return((e[u]*(1-c)+e[u+1]*c)*(1-l)+(e[d]*(1-c)+e[d+1]*c)*l)/255}blendFactsInto(e,t,n,r){return r.ao+=(this._texel(this.ao,this.size,e,t)-r.ao)*n,r.powder+=(this._texel(this.powder,this.size,e,t)-r.powder)*n,r.curv+=(this._texel(this.curv,this.size,e,t)-r.curv)*n,r}_bareEvidence(e,t){let{data:n,width:r}=this.cover,i=Math.max(0,Math.min(r-1.001,(e+Y)/(2*Y)*r-.5)),a=Math.max(0,Math.min(r-1.001,(t+Y)/(2*Y)*r-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(s*r+o)*4,d=u+r*4;return(((n[u]*(1-c)+n[u+4]*c)*(1-l)+(n[d]*(1-c)+n[d+4]*c)*l)/255-.5)*2}isBare(e,t,n,r,i){if(!this.cover)return!1;let a=ui(2350,3250,i),o=.5*(32-a*4.2+43.5-a*3.5),s=this._bareEvidence(e,t),c=K.winterSnowM;return c&&s>0&&(s*=ui(c[0],c[1],i)),n+s*si+(r-.5)*ci>=o}},mi=8,hi=1.1,gi={data:new Uint8Array([128,0,128,255]),width:1,height:1},_i=(e,t,n,r,i)=>(e[t]*(1-r)+e[t+1]*r)*(1-i)+(e[n]*(1-r)+e[n+1]*r)*i,vi={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1},yi={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1};async function bi(e){let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status} loading ${e}`);return t.json()}async function xi(e,t,n){let[r,i,a,o]=await Promise.all([Yr(`${t}/${e.res}`),Yr(`${t}/${e.ao}`),Yr(`${t}/${n}_aux1.webp`),Yr(`${t}/${n}_aux2.webp`)]);return{dem:Gr(r.data,i.data,r.width,r.height,e.step,e.esc),aux1:a.data,aux2:o.data,size:r.width}}async function Si(e,t){let n=(t,n=!1)=>Xr(`${e}/${t}.webp`,n),r=(e,n=!1)=>Xr(`${t}/${e}.webp`,n).catch(()=>null),[i,a,o,s,c,l,u,d,f]=await Promise.all([n(`granite_albedo`,!0),n(`granite_normal`),n(`snow_normal`),n(`snow_cavity`),n(`ice_normal`),n(`powder_puff`),n(`spruce_bough`,!0),r(`cliff_albedo`,!0),r(`cliff_normal`)]);for(let e of[l,u])e.wrapS=Tt,e.wrapT=Tt;return{graniteAlbedo:i,graniteNormal:a,snowNormal:o,snowCavity:s,iceNormal:c,powderPuff:l,spruceBough:u,cliffAlbedo:d||i,cliffNormal:f||a}}function Ci(e,t,n,r,i,a){return e?tn.GROOMED:t>48||t>43&&n>.62?tn.GRANITE:t>37.5&&n>.58&&i>2350?tn.ICE:n>.63&&r<.42?tn.CRUST:i<1850&&a>.25?tn.CORN:r>.48&&i>1950?tn.POWDER:tn.PACKED}var wi=class{constructor(){this.meta=null,this.coreSize=1024,this.outerSize=512,this.coreElev=null,this.coreAO=null,this.corePowder=null,this.coreCurv=null,this.coreRelief=null,this.outerElev=null,this.pisteSdf=null,this.pisteSize=0,this.pisteHalf=0,this.hasSatellite=!1,this.far=null,this.textures={}}async load(e=`./assets`,t=`karakol`){let n=`${e}/${t}`,[r,i]=await Promise.all([bi(`${n}/${t}_meta.json`),bi(`${n}/dem_packed.json`)]),[a,o,s,c,l,u]=await Promise.all([xi(i.core_dem,n,`core`),xi(i.outer_dem,n,`outer`),Si(e,n),Yr(`${n}/sat_core.webp`).catch(()=>null),Yr(`${n}/sat_outer.webp`).catch(()=>null),$r(n)]);this.meta=r,this.far=u,this.hasSatellite=!!(c&&l),this.coreSize=a.size,this.outerSize=o.size,this._readCoreGrids(a),this._readOuterGrid(o);let d=r.resort?await this._readPistes(r,n,a.aux1):null;return this.textures={...s,...this._gridTextures(a,o),satCore:Qr(this.hasSatellite?c:gi),satOuter:Qr(this.hasSatellite?l:gi),pisteMap:d},this.outerGround=new pi({elev:this.outerElev,size:o.size,dem:o.dem.data,aux1:o.aux1,aux2:o.aux2},this.hasSatellite?this.textures.satOuter.image:null),this}_readCoreGrids({dem:e,aux1:t,aux2:n,size:r}){let i=r*r;this.coreElev=new Float32Array(i),this.coreAO=new Float32Array(i),this.corePowder=new Float32Array(i),this.coreCurv=new Float32Array(i);for(let r=0,a=0;r<i;r++,a+=4)this.coreElev[r]=Kr(e.data[a],e.data[a+1],Zt),this.coreAO[r]=e.data[a+2]/255,this.corePowder[r]=t[a]/255,this.coreCurv[r]=n[a+2]/255}_readOuterGrid({dem:e,size:t}){this.outerElev=new Float32Array(t*t);for(let t=0,n=0;t<this.outerElev.length;t++,n+=4)this.outerElev[t]=Kr(e.data[n],e.data[n+1],Zt)}async _readPistes(e,t,n){let{resort:r}=e,[i,a]=await Promise.all([Yr(`${t}/${r.groom}`),Yr(`${t}/${r.pisteMap.file}`)]),o=this.coreSize*this.coreSize;this.coreRelief=new Float32Array(o);for(let e=0;e<o;e++)n[e*4+3]=i.data[e*4],this.coreRelief[e]=i.data[e*4]/255;let s=a.width,c=r.pisteMap.sdfRange;this.pisteSize=s,this.pisteHalf=r.pisteMap.halfSpan,this.pisteSdf=new Float32Array(s*s);for(let e=0;e<this.pisteSdf.length;e++)this.pisteSdf[e]=((a.data[e*4]*256+a.data[e*4+1])/65535-.5)*c;let l=Br(new Uint8Array(a.data),s,this.pisteHalf,c,r,e.dropZones);return oi(l,s,this.pisteHalf,r.pistes),Zr(l,s,s,p)}_gridTextures(e,t){let n=e.size,r=t.size;return{coreDem:Zr(e.dem.data,n,n,p),coreAux1:Zr(new Uint8Array(e.aux1),n,n),coreAux2:Zr(ii(e.aux2,e.dem.data),n,n),coreGrad:ni(this.coreElev,n,2*J/(n-1)),outerDem:Zr(t.dem.data,r,r,p),outerFacts:ri(t.aux1,ii(t.aux2,t.dem.data),r),outerGrad:ni(this.outerElev,r,2*Y/(r-1))}}sampleRawDEM(e,t){return this._rawInto(e,t,{elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1})}_elevOnly(e,t){let n=this.coreSize,r=(e+J)/(2*J)*(n-1),i=(t+J)/(2*J)*(n-1);if(r>=0&&r<=n-1&&i>=0&&i<=n-1){let e=Math.min(n-2,Math.max(0,Math.floor(r))),t=Math.min(n-2,Math.max(0,Math.floor(i)));return _i(this.coreElev,t*n+e,(t+1)*n+e,r-e,i-t)}return this._outerElevAt(e,t)}_outerElevAt(e,t){let n=this.outerSize,r=Math.min(n-1.001,Math.max(0,(e+Y)/(2*Y)*(n-1))),i=Math.min(n-1.001,Math.max(0,(t+Y)/(2*Y)*(n-1))),a=Math.floor(r),o=Math.floor(i);return _i(this.outerElev,o*n+a,(o+1)*n+a,r-a,i-o)}_groomReliefAt(e,t){if(!this.coreRelief)return 1;let n=this.coreSize,r=Math.max(0,Math.min(n-1.001,(e+J)/(2*J)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+J)/(2*J)*n-.5)),a=Math.floor(r),o=Math.floor(i);return _i(this.coreRelief,o*n+a,(o+1)*n+a,r-a,i-o)}_rawInto(e,t,n){let r=this.coreSize,i=(e+J)/(2*J)*(r-1),a=(t+J)/(2*J)*(r-1);if(i>=0&&i<=r-1&&a>=0&&a<=r-1){let o=Math.min(r-2,Math.max(0,Math.floor(i))),s=Math.min(r-2,Math.max(0,Math.floor(a))),c=i-o,l=a-s,u=s*r+o,d=(s+1)*r+o;return n.elev=_i(this.coreElev,u,d,c,l),n.ao=_i(this.coreAO,u,d,c,l),n.powder=_i(this.corePowder,u,d,c,l),n.curv=_i(this.coreCurv,u,d,c,l),n.relief=this._groomReliefAt(e,t),n.inCore=!0,n}return n.elev=this._outerElevAt(e,t),this.outerGround.blendFactsInto(e,t,1,n),n.relief=1,n.inCore=!1,n}samplePisteSdf(e,t){if(!this.pisteSdf)return 1/0;let n=this.pisteSize,r=(e+this.pisteHalf)/(2*this.pisteHalf)*(n-1),i=(t+this.pisteHalf)/(2*this.pisteHalf)*(n-1);if(r<0||i<0||r>n-1||i>n-1)return 1/0;let a=Math.min(n-2,Math.floor(r)),o=Math.min(n-2,Math.floor(i));return _i(this.pisteSdf,o*n+a,(o+1)*n+a,r-a,i-o)}_rawSlope(e,t){let n=mi,r=(this._elevOnly(e+n,t)-this._elevOnly(e-n,t))/16,i=(this._elevOnly(e,t+n)-this._elevOnly(e,t-n))/16;return Math.hypot(r,i)}sampleCoreHeight(e,t){let n=this._rawInto(e,t,vi);if(!n.inCore)return n.elev;let r=this._rawSlope(e,t);return n.elev+(rn(e,t,r,n.powder)+on(e,t,r))*n.relief}sampleHeight(e,t){let n=di(e,t);if(n>=1)return this.outerGround.heightAt(e,t);let r=this.sampleCoreHeight(e,t);return n>0?r+(this.outerGround.heightAt(e,t)-r)*n:r}sampleTerrain(e,t){return this.sampleTerrainInto(e,t,{})}sampleTerrainInto(e,t,n){let r=this._rawInto(e,t,yi),i=this.sampleHeight(e,t),a=di(e,t);a>0&&r.inCore&&this.outerGround.blendFactsInto(e,t,a,r);let{elev:o,ao:s,powder:c,curv:l}=r,u=hi,d=(this.sampleHeight(e+u,t)-this.sampleHeight(e-u,t))/(2*u),f=(this.sampleHeight(e,t+u)-this.sampleHeight(e,t-u))/(2*u),p=1/Math.sqrt(d*d+1+f*f),m=-d*p,h=p,g=-f*p,_=Math.acos(Math.min(1,Math.max(0,h))),v=_*180/Math.PI,y=a>.5&&this.outerGround.isBare(e,t,v,l,i)?tn.GRANITE:Ci(this.samplePisteSdf(e,t)<0,v,l,c,i,g);return n.y=i,n.rawY=o,n.nx=m,n.ny=h,n.nz=g,n.gx=d,n.gz=f,n.slopeRad=_,n.slopeDeg=v,n.ao=s,n.powder=c,n.curv=l,n.surface=y,n}},Ti=.25;function Ei(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Di=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Oi=class{constructor(e){this.heightRef=e,this.pos=[],this.norm=[],this.uv=[],this.mat=[],this.idx=[],this.padId=0}vert(e,t,n,r,i,a){let o=Math.hypot(t[0],t[1],t[2])||1;return this.pos.push(e[0],e[1],e[2]),this.norm.push(t[0]/o,t[1]/o,t[2]/o),this.uv.push(n,r),this.mat.push(i,a,Math.min(1,Math.max(0,e[1]/this.heightRef))),this.pos.length/3-1}tri(e,t,n){let r=this.pos,i=this.norm,a=r[t*3]-r[e*3],o=r[t*3+1]-r[e*3+1],s=r[t*3+2]-r[e*3+2],c=r[n*3]-r[e*3],l=r[n*3+1]-r[e*3+1],u=r[n*3+2]-r[e*3+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=i[e*3]+i[t*3]+i[n*3],h=i[e*3+1]+i[t*3+1]+i[n*3+1],g=i[e*3+2]+i[t*3+2]+i[n*3+2];d*m+f*h+p*g<0?this.idx.push(e,n,t):this.idx.push(e,t,n)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}build(){let e=new T;return e.setAttribute(`position`,new rt(this.pos,3)),e.setAttribute(`normal`,new rt(this.norm,3)),e.setAttribute(`uv`,new rt(this.uv,2)),e.setAttribute(`aMat`,new rt(this.mat,3)),e.setIndex(this.idx),e}};function ki(e,t,n,{r0:r,r1:i,sides:a,type:o,ao:s,cap:c=!1}){let l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u=Math.hypot(l[0],l[1],l[2])||1,d=[l[0]/u,l[1]/u,l[2]/u],f=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],p=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],m=Math.hypot(p[0],p[1],p[2])||1,h=[p[0]/m,p[1]/m,p[2]/m],g=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]],_=(t,n,r)=>{let i=[];for(let c=0;c<=a;c++){let l=c/a*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=[h[0]*u+g[0]*d,h[1]*u+g[1]*d,h[2]*u+g[2]*d];i.push(e.vert([t[0]+f[0]*n,t[1]+f[1]*n,t[2]+f[2]*n],f,c/a*Math.max(1,n*6),r,o,s))}return i},v=_(t,r,0),y=_(n,i,u*.42);for(let t=0;t<a;t++)e.quad(v[t],y[t],y[t+1],v[t+1]);if(c&&i>.01){let t=e.vert(n,d,.25,.25,o,s*1.25),r=[];for(let t=0;t<=a;t++){let c=t/a*Math.PI*2,l=Math.cos(c),u=Math.sin(c);r.push(e.vert([n[0]+(h[0]*l+g[0]*u)*i,n[1]+(h[1]*l+g[1]*u)*i,n[2]+(h[2]*l+g[2]*u)*i],d,.25+l*.2,.25+u*.2,o,s*1.1))}for(let n=0;n<a;n++)e.tri(t,r[n],r[n+1])}}var Ai=e=>(e&1)*.5,ji=e=>e<2?.5:0,Mi=.4,Ni=1,Pi=5,Fi=.62,Ii=.64,Li=.82,Ri=.34,zi=.8;function Bi(e,t){let n=e.len*t,r=e.y+e.rise*t-e.droop*t**1.7+e.tipUp*t**4;return[e.ox+e.dx*n,r,e.oz+e.dz*n]}function Vi(e,t){let n=Bi(e,Math.max(0,t-.04)),r=Bi(e,Math.min(1,t+.04)),i=r[0]-n[0],a=r[1]-n[1],o=r[2]-n[2],s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=[-e.dz,0,e.dx],l=c[1]*o-c[2]*a,u=c[2]*i-c[0]*o,d=c[0]*a-c[1]*i;return u<0&&(l=-l,u=-u,d=-d),{tangent:[i,a,o],side:c,up:[l,u,d]}}var Hi=(e,t,n,r,i)=>[e[0]+t[0]*n+r[0]*i,e[1]+t[1]*n+r[1]*i,e[2]+t[2]*n+r[2]*i],Ui=(e,t,n,r)=>[e[0]*t+n[0]*r,e[1]*t+n[1]*r,e[2]*t+n[2]*r];function Wi(e,t,n,r,i,a,o,s){let c=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],l=Math.hypot(c[0],c[1],c[2])||1,u=[c[0]/l,c[1]/l,c[2]/l],d=i*Ii*.5,f=Ai(a),p=ji(a),m=[t[0]+n[0]*i,t[1]+n[1]*i-s*i,t[2]+n[2]*i],h=(t,n,i)=>[e.vert(Hi(t,u,-d,r,-d*.34),Ui(r,.86,u,-.5),f+.01,n,1,o*i*.9),e.vert(Hi(t,u,0,r,d*.08),r,f+.25,n,1,o*i),e.vert(Hi(t,u,d,r,-d*.34),Ui(r,.86,u,.5),f+.49,n,1,o*i*.9)],g=h(t,p+.015,.82),_=h(m,p+.485,1);e.quad(g[0],_[0],_[1],g[1]),e.quad(g[1],_[1],_[2],g[2])}function Gi(e,t,n,r=1){let i=Math.max(Ni,Math.min(Pi,Math.round(t.len/Mi*r))),a=Math.min(1,.52+t.len*.38)*t.sprig,o=+(t.len<.85);for(let r=0;r<i;r++){let s=(r+.62)/(i+.18),c=Bi(t,s),{tangent:l,side:u,up:d}=Vi(t,s),f=t.aoBase+(t.aoTip-t.aoBase)*s**.8,p=Fi*a*(1.12-.52*s)*(.88+n()*.26);for(let t of[-1,1]){let r=Li*(.9+n()*.22),i=Ui(l,Math.cos(r),u,t*Math.sin(r));i[1]-=.1+n()*.1,Wi(e,c,i,d,p,o,f,.12+n()*.1)}}let s=Bi(t,.86),c=Vi(t,.95);Wi(e,s,c.tangent,c.up,Fi*a*.86,1,t.aoTip,.14)}function Ki(e,t,n,r){let i=Ai(n),a=ji(n),o=[];for(let n=0;n<=r;n++){let s=n/r,c=Bi(t,s),{side:l,up:u}=Vi(t,s),d=t.w*(.7+.3*Math.sin(Math.PI*Math.min(1,s*1.08))),f=t.aoBase+(t.aoTip-t.aoBase)*s**.8,p=a+.5*(.03+s*.94);o.push([e.vert(Hi(c,l,-d,u,-d*t.sag),Ui(u,.84,l,-.54),i+.01,p,1,f*.92),e.vert(Hi(c,l,0,u,d*.1),u,i+.25,p,1,f),e.vert(Hi(c,l,d,u,-d*t.sag),Ui(u,.84,l,.54),i+.49,p,1,f*.92)])}for(let t=0;t<r;t++)e.quad(o[t][0],o[t+1][0],o[t+1][1],o[t][1]),e.quad(o[t][1],o[t+1][1],o[t+1][2],o[t][2])}function qi(e,t,n,r){for(let i=0;i<r;i++){let a=.34+(i+n())/r*.62,o=Bi(t,a),{side:s}=Vi(t,a),c=n()<.5?-1:1,l=[o[0]+s[0]*c*t.w*.16,o[1]+.02,o[2]+s[2]*c*t.w*.16],u=t.dx*.22+s[0]*c*.18,d=t.dz*.22+s[2]*c*.18,f=Math.hypot(u,1,d),p=(t.aoBase+(t.aoTip-t.aoBase)*a)*.84,m=Math.min(zi,t.hang*(.72+n()*.4));Wi(e,l,[u/f,-1/f,d/f],[t.dx,.18,t.dz],m,1,p,.02)}}function Ji(e,t,n){let r=Ai(2),i=ji(2),a=[],o=[];for(let s=0;s<=n;s++){let c=s/n,l=.28+c*.72,u=Bi(t,l),{side:d,up:f}=Vi(t,l),p=t.hang*(.74+.26*Math.sin(c*Math.PI)),m=Ui(d,.82,f,.32),h=(t.aoBase+(t.aoTip-t.aoBase)*l)*.86,g=r+.02+c*.46;a.push(e.vert([u[0],u[1]+.03,u[2]],m,g,i+.485,1,h)),o.push(e.vert([u[0]+t.dx*p*.1,u[1]-p,u[2]+t.dz*p*.1],m,g,i+.05,1,h*.72))}for(let t=0;t<n;t++)e.quad(o[t],o[t+1],a[t+1],a[t])}function Yi(e,t,n,r,i){e.padId+=1;let a=e.padId*2,o=[];for(let s=0;s<=1;s++){let c=n+(r-n)*s,l=Bi(t,c),{side:u,up:d}=Vi(t,c),f=.84+.16*s;o.push([e.vert(Hi(l,u,-i,d,-i*t.sag*.6+.05),Ui(d,.72,u,-.7),a,s,2,f*.92),e.vert(Hi(l,u,0,d,i*.1+t.snow+.04),d,a+.5,s,2,f),e.vert(Hi(l,u,i,d,-i*t.sag*.6+.05),Ui(d,.72,u,.7),a+1,s,2,f*.92)])}e.quad(o[0][0],o[1][0],o[1][1],o[0][1]),e.quad(o[0][1],o[1][1],o[1][2],o[0][2])}function Xi(e,t,n){let r=t.len>1.1?2:1,i=.74/r;for(let a=0;a<r;a++){let r=.12+a*i+n()*i*.16,o=Math.min(Ri,t.w*(.3+n()*.14));Yi(e,t,r,r+i*(.66+n()*.24),o)}}var Zi=-2.4,Qi=-.25,$i=14.65,ea=3.725,ta=2.399963,na=3.15,ra=.74,ia=.46,aa=1.12,oa=.7,sa=[{seed:4101,rMax:3.3,power:.94,step:.92,gap:.03,crownBase:.12,tipFloor:.06,trunk:.24,droopK:.46,riseK:1.7,whorl:[5.2,2.4],sprig:1.3,density:.8,curtain:.12,snowChance:.34,midTiers:10},{seed:5233,rMax:1.94,power:.62,step:.54,gap:.06,crownBase:1.15,tipFloor:.85,trunk:.34,droopK:1,riseK:1,whorl:[4.3,1.5],sprig:1,density:1,curtain:.72,snowChance:.42,midTiers:15},{seed:6427,rMax:2.62,power:.56,step:.6,gap:.2,crownBase:2.2,tipFloor:1.05,trunk:.47,droopK:1.45,riseK:.7,whorl:[4.4,1.6],sprig:.84,density:1.3,curtain:.86,snowChance:.38,midTiers:14},{seed:7919,rMax:1.15,snag:!0,trunk:.56,shadowRadius:.8}];function ca(e,t){let n=.84+.16*Di(0,.16,e),r=Math.max(0,1-e)**+t.power,i=.72+.28*Di(1,.8,e);return t.rMax*n*r*i}function la(e,t){let n=Math.min(1,Math.max(0,(e-Zi)/(hn-Zi))),r=Math.sin(n*Math.PI);return[r*t.crookX,r*t.crookZ]}function ua(e,t,{sides:n,segments:r,radius:i,topY:a=hn*.985,taper:o=.965,type:s=0}){let c=[];for(let l=0;l<=r;l++){let u=l/r,d=Zi+(a-Zi)*u,[f,p]=la(d,t),m=1+.34*Di(.27,.13,u),h=i*(1-u*o)**1.1*m,g=[];for(let t=0;t<=n;t++){let r=t/n*Math.PI*2,i=Math.cos(r),a=Math.sin(r);g.push(e.vert([f+i*h,d,p+a*h],[i,.12,a],t/n*2,d*.42,s,.2+.16*u))}c.push(g)}for(let t=0;t<r;t++)for(let r=0;r<n;r++)e.quad(c[t][r],c[t+1][r],c[t+1][r+1],c[t][r+1])}function da(e,t,n){let r=Ai(3),i=ji(3),a=hn+.2,o=a-n,[s,c]=la(o,t);for(let t of[.4,.4+Math.PI/2]){let l=Math.cos(t)*n*.36,u=Math.sin(t)*n*.36,d=[-Math.sin(t),.2,Math.cos(t)],f=e.vert([s-l,o,c-u],d,r+.02,i+.03,1,.9),p=e.vert([s+l,o,c+u],d,r+.48,i+.03,1,.9),m=e.vert([s+l,a,c+u],d,r+.48,i+.47,1,1),h=e.vert([s-l,a,c-u],d,r+.02,i+.47,1,1);e.quad(f,p,m,h)}}function fa(e,t,n,r,i,a,o,s,c=.26){let[l,u]=la(r,n),d=Math.max(c,ca(i,t)*o),f=.3+.3*(1-i)*(t.droopK>1.2?1.5:1),p=d*(.05+.34*i*i)*t.riseK,m=Math.min(d*f*t.droopK*(.82+e()*.36),Math.max(0,r+p-t.tipFloor));return{y:r,ox:l,oz:u,dx:Math.cos(a),dz:Math.sin(a),len:d,w:(.2+d*.42)*s,rise:p,droop:m,tipUp:d*(.05+e()*.08),sag:.3+e()*.14,hang:(.26+d*.42)*(.82+e()*.36)*Math.min(1.35,t.droopK),aoBase:.26+i*.26,aoTip:1,snow:0,sprig:t.sprig}}function pa(e,t,n,r,i,a){let o=hn*(.7+r()*.12);ua(e,n,{sides:a,segments:a>5?8:3,radius:t.trunk,topY:o,taper:.7,type:Ti});let[s,c]=la(o,n),l=t.trunk*.3**1.1;ki(e,[s,o-.05,c],[s+.12,o+.85,c-.08],{r0:l,r1:.012,sides:Math.max(3,a-2),type:Ti,ao:.5});let u=r()*Math.PI*2;for(let a=0;a<i;a++){let s=(a+r())/i,c=1.1+(o-1.5)*s;u+=ta+(r()-.5)*.5;let[l,d]=la(c,n),f=(.18+r()*.56)*(1.05-s*.55),p=Math.cos(u),m=Math.sin(u),h=t.trunk*(1-(c-Zi)/(o-Zi)*.7)*.86,g=.03+f*.045;ki(e,[l+p*h,c,d+m*h],[l+p*(h+f),c-f*(.12+r()*.34),d+m*(h+f)],{r0:g,r1:g*.28,sides:3,type:Ti,ao:.46+r()*.2})}}function ma(e,t){let n=Ei(e.seed),r=new Oi(hn);if(e.snag)return pa(r,e,t,n,30,12),r.build();ua(r,t,{sides:12,segments:10,radius:e.trunk});let i=hn-.5,a=e.crownBase,o=n()*Math.PI*2;for(;a<i;){let s=(a-e.crownBase)/(i-e.crownBase);o+=ta;let c=Math.max(3,Math.round(e.whorl[0]-s*e.whorl[1]));for(let i=0;i<c;i++){if(s>.14&&n()<e.gap)continue;let l=o+i/c*Math.PI*2+(n()-.5)*.7,u=fa(n,e,t,a+(n()-.5)*.22,s,l,.76+n()*.36,.94+n()*.2);Gi(r,u,n,e.density),s<.84&&n()<e.curtain&&qi(r,u,n,u.len>1?2:1),n()<e.snowChance-s*.08&&(u.snow=(.05+u.len*.055)*(.78+n()*.5),Xi(r,u,n))}if(s<.9){let i=o+1.1+(n()-.5)*.6,c=fa(n,e,t,a+(n()-.5)*.2,s,i,.44+n()*.18,.86);c.aoBase=.14,c.aoTip=.48,c.sprig=e.sprig*.8,Gi(r,c,n,oa)}a+=e.step*(1-s*.42)*(.86+n()*.28)}return da(r,t,1.75),r.build()}function ha(e,t){let n=Ei(e.seed+1),r=new Oi(hn);if(e.snag)return pa(r,e,t,Ei(e.seed),10,5),r.build();ua(r,t,{sides:5,segments:3,radius:e.trunk});let i=n()*Math.PI*2;for(let a=0;a<e.midTiers;a++){let o=a/(e.midTiers-1),s=e.crownBase+.05+(hn-.5-e.crownBase)*o**+ra;i+=ta;let c=o>.72?4:6;for(let a=0;a<c;a++){if(o>.14&&n()<e.gap*.7)continue;let l=i+a/c*Math.PI*2+(n()-.5)*.4,u=fa(n,e,t,s+(n()-.5)*.18,o,l,.92+n()*.2,aa,ia);Ki(r,u,+(u.len<.85),1),o<.8&&n()<e.curtain&&Ji(r,u,1)}if(o<.88)for(let a=0;a<2;a++){let c=fa(n,e,t,s,o,i+.9+a*Math.PI,.5,1);c.aoBase=.14,c.aoTip=.48,Ki(r,c,1,1)}}return da(r,t,1.9),r.build()}var ga=e=>sa[e].shadowRadius??na;function _a(e){let t=sa[e],n=Ei(t.seed^24380),r={crookX:(n()-.5)*.26,crookZ:(n()-.5)*.26};return{near:ma(t,r),mid:ha(t,r),rMax:t.rMax,shadowRadius:ga(e),trunkRadius:t.trunk}}function va(){let e=new T;return e.setAttribute(`position`,new rt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setAttribute(`uv`,new rt([0,0,1,0,1,1,0,1],2)),e.setIndex([0,1,2,0,2,3]),e}var ya=Math.round(2*J/16),ba=20261123,xa=17e5,Sa=25,Ca=450,wa=3.6,Ta=8,Ea=.12,Da=40;function Oa(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ka(e){let t=e.outerSize,n=e.outerElev,r=(e,r)=>{let i=Math.min(t-1.001,Math.max(0,(e+Y)/(2*Y)*(t-1))),a=Math.min(t-1.001,Math.max(0,(r+Y)/(2*Y)*(t-1))),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return(n[u]*(1-c)+n[u+1]*c)*(1-l)+(n[d]*(1-c)+n[d+1]*c)*l};return(t,n)=>{let i=e.sampleCoreHeight(t,n),a=Math.max(Math.abs(t),Math.abs(n));return a<=6400-Ca?i:i+(r(t,n)-i)*Rn(J-Ca,J-20,a)}}var Aa=(e,t)=>(Math.floor(t/5)*(ya/5)+Math.floor(e/5))*5*5+t%5*5+e%5,ja=Aa;function Ma(e,t,n,r,i,a,o,s){let c=e=>Math.min(ya-1,Math.max(0,Math.floor((e+J)/16))),l=new Uint32Array(ya*ya+1),u=new Uint32Array(e);for(let n=0;n<e;n++)u[n]=Aa(c(t[n]),c(r[n])),l[u[n]+1]++;for(let e=0;e<ya*ya;e++)l[e+1]+=l[e];let d=l.slice(),f=new Uint32Array(e);for(let t=0;t<e;t++)f[d[u[t]]++]=t;let p=new ArrayBuffer(e*16),m=new Float32Array(p),h=new Uint32Array(p),g=new Float32Array(e),_=new Int8Array(e*2);for(let e=0;e<ya*ya;e++){let c=l[e],u=l[e+1],d=u-c;for(let e=u-1;e>c;e--){let t=c+Math.floor(s()*(e-c+1)),n=f[e];f[e]=f[t],f[t]=n}let p=s();for(let e=c;e<u;e++){let s=f[e],l=e*4;m[l]=t[s],m[l+1]=n[s],m[l+2]=r[s],g[e]=a[s],_[e*2]=o[s*2],_[e*2+1]=o[s*2+1],h[l+3]=(i[s]|Math.min(255,Math.floor((e-c+p)/d*256))<<24)>>>0}}return{count:e,floats:m,words:h,cellStart:l,grounds:g,slopes:_}}function Na({terrainData:e,mask:t,ground:n,stride:r,count:i,isClear:a,isFarFromResort:o}){let s=performance.now(),c=Oa(ba),l=t.size,u=2*J/l,d=u*u,f=ka(e),p=new Uint16Array(l*l);for(let e=0;e<i;e++){let t=Math.floor((n[e*r]+J)/u),i=Math.floor((n[e*r+2]+J)/u);t>=0&&i>=0&&t<l&&i<l&&p[i*l+t]++}let m=new Float32Array((l+1)*(l+1)).fill(NaN),h=(e,t)=>{let n=t*(l+1)+e;return Number.isNaN(m[n])&&(m[n]=f(-J+e*u,-J+t*u)),m[n]},g=(e,t,n)=>{let r=wa+n*Math.SQRT2+1;return o(e,t,r)&&a(e,t,r)},_=Math.ceil(l/Ta),v=new Int8Array(_*_),y=(e,t)=>{let n=Math.floor(e/Ta),r=Math.floor(t/Ta),i=r*_+n;if(!v[i]){let e=Ta*u;v[i]=g(-6400+(n+.5)*e,-6400+(r+.5)*e,e/2)?1:-1}return v[i]>0},b=new Float32Array(xa),x=new Float32Array(xa),S=new Float32Array(xa),C=new Uint32Array(xa),w=new Float32Array(xa),T=new Int8Array(xa*2),E=J-Sa,D=0;for(let n=0;n<l&&D<xa;n++){let r=-J+n*u;if(!(Math.abs(r+u/2)>E))for(let i=0;i<l&&D<xa;i++){let o=t.data[n*l+i]/255;if(o<.18)continue;let s=-J+i*u;if(Math.abs(s+u/2)>E)continue;let m=h(i,n),_=h(i+1,n),v=h(i,n+1),O=h(i+1,n+1),k=(_+O-m-v)/(2*u),A=(v+O-m-_)/(2*u),j=k*k+A*A;if(j>1.64)continue;let M=(m+_+v+O)/4,N=Hn(s,r,o,M)*d-p[n*l+i];if(N<=0)continue;let P=Math.floor(N);if(c()<N-P&&P++,!P)continue;let F=Un(180/Math.PI*Math.atan(Math.sqrt(j))),I=Wn(M),L=Gn(s,r),ee=Math.ceil(Math.sqrt(P)),R=Math.abs(f(s+u/2,r+u/2)-M)>Ea,z=Math.sqrt(j),te=Math.max(-127,Math.min(127,Math.round(k*Da))),B=Math.max(-127,Math.min(127,Math.round(A*Da))),ne=y(i,n)||g(s+u/2,r+u/2,u/2);for(let t=0;t<P&&D<xa;t++){let n=(t%ee+c())/ee,i=(Math.floor(t/ee)+c())/ee,o=s+n*u,l=r+i*u,d=c(),p=c(),h=c(),g=c();if(!ne&&!a(o,l,3.6))continue;let y=Vn(d),{rMax:E,trunk:k}=sa[y],A=Kn(y,p,I,L),j=qn(y,A,h,E),M=Math.max(Math.abs(o),Math.abs(l))>J-Ca,N=R?f(o,l):(m*(1-n)+_*n)*(1-i)+(v*(1-n)+O*n)*i,P=M?e.sampleHeight(o,l):N,re=Jn(A,j,F,z,E,k);b[D]=o,S[D]=l,x[D]=P-re,w[D]=P,T[D*2]=te,T[D*2+1]=B,C[D]=In(A,j,y,Math.floor(g*64),0),D++}}}let O=Ma(D,b,x,S,C,w,T,c);return O.placeMs=Math.round(performance.now()-s),O}var Pa=16,Fa=9.8,Ia=1.5,La=.01,Ra=ya*16/2,za=9.81,Ba=9,Va=.3,Ha=.022,Ua=.95,Wa=.73,Ga=class{constructor(){this.ground=null,this.stride=1,this.treeCount=0,this.plainTrees=0,this.stand=null,this.far=null,this.objects=[],this._tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}setTrees(e,t,n){this.ground=e,this.treeCount=t,this.plainTrees=t,this.stride=n}setStand(e){this.stand=e,this.treeCount=this.plainTrees+(e?e.count:0)}setFar(e){this.far=e}get length(){return this.treeCount+this.objects.length}push(...e){return this.objects.push(...e),this.length}readTree(e,t=this._tree){if(e>=this.plainTrees){let n=(e-this.plainTrees)*4,r=Ln(this.stand.words[n+3]);return t.x=this.stand.floats[n],t.y=this.stand.floats[n+1],t.z=this.stand.floats[n+2],t.r=Math.min(Ua,Va+r*Ha),t.h=r*Wa,t}let n=e*this.stride,r=this.ground;return t.x=r[n],t.y=r[n+1],t.z=r[n+2],t.r=.75*(r[n+6]/3.15),t.h=10.5*(r[n+7]/12.6),t}at(e){if(e<this.treeCount)return this.readTree(e);let t=e-this.treeCount;return t<this.objects.length?this.objects[t]:this.far.read(t-this.objects.length)}some(e){for(let t=0;t<this.length;t=t+1===this.plainTrees?this.treeCount:t+1)if(e(this.at(t)))return!0;return!1}filter(e){let t=[];for(let n=0;n<this.length;n=n+1===this.plainTrees?this.treeCount:n+1){let r=this.at(n);e(r)&&t.push(n<this.treeCount?{...r}:r)}return t}touches(e,t,n){let r=r=>Math.hypot(e-r.x,t-r.z)<r.r+n;if(this.some(r)||this.far&&this.far.touches(e,t,n))return!0;if(!this.stand)return!1;let i=n+Ua,a=e=>Math.floor((e+Ra)*.0625),o=Math.max(0,a(e-i)),s=Math.min(ya-1,a(e+i)),c=Math.max(0,a(t-i)),l=Math.min(ya-1,a(t+i));for(let e=c;e<=l;e++)for(let t=o;t<=s;t++){let n=ja(t,e),i=this.stand.cellStart[n+1];for(let e=this.stand.cellStart[n];e<i;e++)if(r(this.readTree(this.plainTrees+e)))return!0}return!1}},Ka=class{constructor(e){let t=e;t instanceof Ga||(t=new Ga,t.objects=e),this.list=t,this.treeCount=t.treeCount,this.plainTrees=t.plainTrees,this.stand=t.stand,this._rangeStart=new Uint32Array(Ba),this._rangeEnd=new Uint32Array(Ba),this._rangeN=0,this._range=0,this._standAt=0,this._farBase=0,this._farScan=t.far?new Int32Array(512):null,this._farN=0,this._farAt=0;let n=t.length,r=e=>{for(let t=0;t<this.plainTrees;t++)e(t);for(let t=this.treeCount;t<n;t++)e(t)},i=e=>(e.kind===`tree`?Math.max(Fa,e.r+Ia):e.r+Ia)+La,a=1/0,o=1/0,s=-1/0,c=-1/0;r(e=>{let n=t.at(e),r=i(n);n.x-r<a&&(a=n.x-r),n.x+r>s&&(s=n.x+r),n.z-r<o&&(o=n.z-r),n.z+r>c&&(c=n.z+r)}),this.originX=n?a:0,this.originZ=n?o:0,this.invCell=1/Pa,this.nx=n?Math.floor((s-a)*this.invCell)+1:0,this.nz=n?Math.floor((c-o)*this.invCell)+1:0;let l=new Uint32Array(this.nx*this.nz+1),u=(e,t)=>{let n=i(e),r=Math.floor((e.x-n-this.originX)*this.invCell),a=Math.min(this.nx-1,Math.floor((e.x+n-this.originX)*this.invCell)),o=Math.floor((e.z-n-this.originZ)*this.invCell),s=Math.min(this.nz-1,Math.floor((e.z+n-this.originZ)*this.invCell));for(let e=Math.max(0,o);e<=s;e++)for(let n=Math.max(0,r);n<=a;n++)t(e*this.nx+n)};r(e=>u(t.at(e),e=>{l[e+1]++}));for(let e=0;e<this.nx*this.nz;e++)l[e+1]+=l[e];let d=new Int32Array(l[this.nx*this.nz]),f=l.slice();r(e=>u(t.at(e),t=>{d[f[t]++]=e})),this.cellStart=l,this.items=d,this._cursor=0,this._end=0,this._farBase=n}seek(e,t,n=-1){this._seekStand(e,t,n),this._seekFar(e,t,n);let r=Math.floor((e-this.originX)*this.invCell),i=Math.floor((t-this.originZ)*this.invCell);if(!(r>=0&&r<this.nx&&i>=0&&i<this.nz)){this._cursor=0,this._end=0;return}let a=i*this.nx+r,o=this.cellStart[a+1],s=this.cellStart[a],c=o;for(;s<c;){let e=s+c>>>1;this.items[e]<=n?s=e+1:c=e}this._cursor=s,this._end=o}_seekFar(e,t,n){this._farN=0,this._farAt=0,this._farScan&&n!==this.treeCount-1&&(this._farN=this.list.far.seek(e,t,za,n-this._farBase,this._farScan))}_seekStand(e,t,n){if(this._rangeN=0,this._range=0,!this.stand||n>=this.treeCount-1)return;let r=Math.max(0,n+1-this.plainTrees),i=1/16,a=Math.max(0,Math.floor((e-za+Ra)*i)),o=Math.min(ya-1,Math.floor((e+za+Ra)*i)),s=Math.max(0,Math.floor((t-za+Ra)*i)),c=Math.min(ya-1,Math.floor((t+za+Ra)*i)),l=this.stand.cellStart,u=this._rangeStart,d=this._rangeEnd;for(let e=s;e<=c;e++)for(let t=a;t<=o;t++){let n=ja(t,e),i=Math.max(l[n],r),a=l[n+1];if(i>=a)continue;let o=this._rangeN++;for(;o>0&&u[o-1]>i;)u[o]=u[o-1],d[o]=d[o-1],o--;u[o]=i,d[o]=a}this._rangeN&&(this._standAt=u[0])}next(){if(this._cursor<this._end&&this.items[this._cursor]<this.plainTrees)return this.items[this._cursor++];for(;this._range<this._rangeN;){if(this._standAt<this._rangeEnd[this._range])return this.plainTrees+this._standAt++;++this._range<this._rangeN&&(this._standAt=this._rangeStart[this._range])}return this._cursor<this._end?this.items[this._cursor++]:this._farAt<this._farN?this._farBase+this._farScan[this._farAt++]:-1}at(e){return e>=this._farBase?this.list.far.read(e-this._farBase):this.list.at(e)}},qa=20261123,Ja=48e3,Ya=1.7,Xa=.45,Za=6.5,Qa=.45,$a=.095,eo=2.6,to=1.4,no=.42,ro=[-1,-.5,.5,1],io=[1.35,.8,0,.8,1.35],ao=8,oo=[[4,.42],[0,.16],[1,.13],[3,.05],[2,.06]],so=[[0,.48],[1,.36],[4,.16]],co=[[4,.58],[2,.22],[3,.2]],lo=[[.7,1.35],[.6,1.5],[.72,1.28],[.7,1.3],[.75,1.25]];function uo(e,t){let n=0;for(let[r,i]of e)if(n+=i,t<n)return r;return-1}function fo({terrainData:e,pistes:t,isClear:n,ground:r,stride:i,count:a,edge:o}){let s=Ei(qa),c=new Float32Array(Ja*7),l=new Uint8Array(Ja),u=0,d=(e,t,r,i,a)=>{if(!n(t,r,Xa))return!1;if(e===2){let e=Math.cos(i)*eo*a,o=Math.sin(i)*eo*a;for(let i of ro)if(!n(t+e*i,r-o*i,Xa))return!1;return!0}let o=io[e]*a;for(let e=0;e<ao;e++){let i=e/ao*Math.PI*2;if(!n(t+Math.cos(i)*o,r+Math.sin(i)*o,Xa))return!1}return!0},f=(t,n,r,i)=>{if(u>=Ja||t<0)return;let[a,o]=lo[t],f=a+s()*(o-a);if(!d(t,n,r,i,f))return;let p=e.sampleHeight(n,r),m=0;if(t===2){let t=eo*f,a=Math.cos(i),o=Math.sin(i),s=e.sampleHeight(n+a*t,r-o*t)-e.sampleHeight(n-a*t,r+o*t);m=Math.max(-.42,Math.min(no,Math.atan2(s,2*t)))}let h=u*7;c[h]=n,c[h+1]=p,c[h+2]=r,c[h+3]=i,c[h+4]=f,c[h+5]=m,c[h+6]=s(),l[u++]=t};for(let e of t){if(!Fr(e))continue;let t=0;for(let n=0;n+1<e.points.length;n++){let[r,i]=e.points[n],[a,o]=e.points[n+1],c=Math.hypot(a-r,o-i);if(c<.001)continue;let l=(a-r)/c,u=(o-i)/c,d=Math.atan2(-u,l);for(let e=t;e<c;e+=Ya)for(let t of[-1,1]){let n=uo(oo,s()),a=s(),o=2.4+(n===2?to:0)+a*a*Za,c=(s()-.5)*Ya;f(n,r+l*(e+c)-u*t*o,i+u*(e+c)+l*t*o,n===2?d+(s()-.5)*.7:s()*Math.PI*2)}t=Math.max(0,t+Math.ceil((c-t)/Ya)*Ya-c)}}let p=(e,t,n,i)=>{let a=s()*Math.PI*2,o=n+s()*(i-n);f(t,r[e]+Math.cos(a)*o,r[e+2]+Math.sin(a)*o,s()*Math.PI*2)};for(let e=0;e<a;e++){let t=e*i,n=s();o[e]>Qa&&n<$a?p(t,uo(so,s()),2.2,6.5):n>.973&&p(t,uo(co,s()),1.2,5)}return{count:u,data:c.slice(0,u*7),types:l.slice(0,u)}}var po=5.6,mo=10,ho=34,go=3.6,_o=3,vo=8,yo=.5,bo=64,xo=2,So=K.localLandmarks?[[-635.33,-567.75]]:[],Co=.02;function wo(e){return e.map(e=>({x:e.x,z:e.z,kx:e.kx,kz:e.kz,from:-(po*e.sc+mo),to:ho,half:go*e.sc+_o}))}function To(e){let t=Math.ceil(2*J/bo),n=e=>Math.min(t-1,Math.max(0,Math.floor((e+J)/bo))),r=new Uint8Array(t*t);for(let i of e){let e=Math.hypot(Math.max(-i.from,i.to),i.half)+vo;for(let a=n(i.z-e);a<=n(i.z+e);a++)for(let o=n(i.x-e);o<=n(i.x+e);o++)r[a*t+o]=1}return(i,a,o)=>{if(!r[n(a)*t+n(i)])return!1;for(let t of e){let e=i-t.x,n=a-t.z,r=e*t.kx+n*t.kz,s=Math.abs(n*t.kx-e*t.kz),c=Math.max(t.from-r,r-t.to,0),l=Math.max(s-t.half,0);if(c*c+l*l<o*o)return!0}return!1}}function Eo(e,t,n,r){let i=n[0]*t;for(let a=0;a<n.length;a++){let o=(n[a]+1)*t,s=(a+1<n.length?n[a+1]:r)*t;e.copyWithin(i,o,s),i+=s-o}return e.slice(0,i)}function Do(e,t){let{floats:n,words:r,count:i}=e,a=[];for(let e=0;e<i;e++){let i=e*4;t(n[i],n[i+2],(r[i+3]>>>9&127)/16)&&a.push(e)}if(!a.length)return e;let o=Eo(n,4,a,i),s=e.cellStart.slice(),c=0;for(let e=0;e<=ya*ya;e++){for(;c<a.length&&a[c]<s[e];)c++;s[e]-=c}return{...e,count:i-a.length,floats:o,words:new Uint32Array(o.buffer),cellStart:s,grounds:Eo(e.grounds,1,a,i),slopes:Eo(e.slopes,2,a,i)}}function Oo(e,t){let n=[];for(let r=0;r<e.count;r++){let i=r*7;t(e.data[i],e.data[i+2],yo)&&n.push(r)}return n.length?{count:e.count-n.length,data:Eo(e.data,7,n,e.count),types:Eo(e.types,1,n,e.count)}:e}function ko(e,t,n){let{count:r,ground:i}=e,a=[];for(let e=0;e<r;e++){let r=e*t;n(i[r],i[r+2],i[r+6])&&a.push(e)}if(!a.length)return e;let o=new Set(a),s=0,c=new Int32Array(r);for(let e=0;e<r;e++)o.has(e)&&s++,c[e]=s;return{...e,count:r-a.length,matrices:Eo(e.matrices,16,a,r),tints:Eo(e.tints,1,a,r),ground:Eo(i,t,a,r),looks:Eo(e.looks,1,a,r),heroTrees:e.heroTrees.filter(e=>!o.has(e.index)).map(e=>({...e,index:e.index-c[e.index]}))}}function Ao(e,t,n){return ko({...e,stand:e.stand?Do(e.stand,n):null,understory:Oo(e.understory,n)},t,n)}function jo(e,t,n){let r=[];for(let e of n)for(let t=0;t+1<e.points.length;t++){let n=e.points[t],i=e.points[t+1],a=Math.hypot(i.x-n.x,i.z-n.z);a>1e-6&&r.push({x:n.x,z:n.z,kx:(i.x-n.x)/a,kz:(i.z-n.z)/a,from:0,to:a,half:0})}let i=To(r),a=wa+xo;return ko(e.stand?{...e,stand:Do(e.stand,(e,t)=>i(e,t,a))}:e,t,(e,t)=>So.some(([n,r])=>Math.hypot(e-n,t-r)<Co))}var Mo=2048,No=384,Po=64,Fo=24e3,Io=12,Lo=2304,Ro=20,zo=4096,Bo=140,Vo=.55,Ho=420,Uo=520,Wo=760,Go=350,Ko=1.5,qo=256*Math.SQRT1_2,Jo=350,Yo=1700,Xo=250,Zo=180,Qo=e=>e*e*(3-2*e);function $o(e,t,n){let r=t/Math.max(e,1),i=Math.min(1,r*Math.sqrt(r)),a=Math.min(1,Math.max(0,(e-Jo)/550));return i*(1+(n-1)*Qo(a))}var es=class{constructor(e){this.size=e,this.used=0,this.starts=[0],this.ends=[e]}alloc(e){for(let t=0;t<this.starts.length;t++){if(this.ends[t]-this.starts[t]<e)continue;let n=this.starts[t];return this.starts[t]+=e,this.starts[t]===this.ends[t]&&(this.starts.splice(t,1),this.ends.splice(t,1)),this.used+=e,n}return-1}free(e,t){let n=0,r=this.starts.length;for(;n<r;){let t=n+r>>1;this.starts[t]<e?n=t+1:r=t}let i=n>0&&this.ends[n-1]===e,a=n<this.starts.length&&this.starts[n]===e+t;i&&a?(this.ends[n-1]=this.ends[n],this.starts.splice(n,1),this.ends.splice(n,1)):i?this.ends[n-1]=e+t:a?this.starts[n]=e:(this.starts.splice(n,0,e),this.ends.splice(n,0,e+t)),this.used-=t}},ts=class{constructor({terrainData:e,rMax:t,trunk:n}){this.terrainData=e,this.rMax=t,this.trunk=n,this.tiles=[],this.byKey=new Map,this.occupied=null,this.worker=null,this.mainPlanter=null,this.jumpPlanter=null,this.inFlight=0,this.queue=new Float64Array(zo),this.queueMasks=new Uint8Array(Yn*Yn),this.queueN=0,this.queueAt=0,this.uploads=[],this.uploadAt=0,this.gl=null,this.texture=new A,this.pool=null,this.rows=0,this.scanFrames=Ro,this.scan={x:1/0,z:1/0},this.last={x:0,z:0,t:0,speed:0},this.changed=!1,this.started=!1,this.stats={tiles:0,trees:0,poolShare:0,planted:0,planMs:0,waiting:0}}setJumpPlanter(e){this.jumpPlanter=e}prepare(e,t){if(this.gl)return;let n=e.getContext();this.gl=n,this.renderer=e,this.rows=t?Po:No,this.pool=new es(this.rows*Mo),this._createTexture(),e.domElement.addEventListener(`webglcontextrestored`,()=>{this._createTexture(),this._forgetAll()}),setTimeout(()=>this._start(),0)}_createTexture(){let{gl:e,renderer:t}=this,n=e.createTexture();t.state.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32UI,Mo,this.rows),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let r=t.properties.get(this.texture);r.__webglTexture=n,r.__webglInit=!0}_forgetAll(){for(let e of this.tiles)e.layers.fill(null);this.tiles.length=0,this.byKey.clear(),this.uploads.length=0,this.uploadAt=0,this.pool=new es(this.rows*Mo),this.scanFrames=Ro,this.changed=!0}_start(){if(this.started)return;this.started=!0;let{terrainData:e,rMax:t,trunk:n}=this,r=e.hasSatellite?e.textures.satOuter.image:null;if(!r)return;let i={width:r.width,elevSize:e.outerSize,rMax:t,trunk:n};try{let t=new Worker(new URL(new URL(`far_worker-CWpwZwTG.js`,import.meta.url).href,``+import.meta.url),{type:`module`});t.onmessage=({data:e})=>this._onWorker(e),t.onerror=e=>{console.warn(`Far forest worker failed, planting on the main thread`,e.message),t.terminate(),this.worker=null,this.inFlight=0;for(let e of this.tiles)e.pending=0;this._startOnMain(r,i)};let n=r.data.slice(),a=e.outerElev.slice();t.postMessage({type:`init`,...i,cover:n,elev:a},[n.buffer,a.buffer]),this.worker=t}catch(e){console.warn(`Far forest worker unavailable, planting on the main thread`,e),this._startOnMain(r,i)}}_startOnMain(e,t){let n=lr(e.data,e.width);this.mainPlanter=new dr({...t,cover:n,stride:1,elev:this.terrainData.outerElev}),this.occupied=ur(n,e.width),this.scanFrames=Ro}_onWorker(e){if(e.type===`ready`){this.occupied=e.occupied,this.scanFrames=Ro;return}this.inFlight--,this.stats.planMs+=e.ms;let t=this.byKey.get(e.key);t&&this._receive(t,e.layers),this._pump()}_receive(e,t){for(let n of t){e.pending&=~(1<<n.layer),this.stats.planted+=n.n;let t=e.layers[n.layer];if(t){t.words=n.records,t.floats=new Float32Array(n.records.buffer),t.grounds=n.grounds,t.slopes=n.slopes;continue}if(n.n===0){e.layers[n.layer]={start:0,n:0,ready:!0,words:n.records,floats:null,grounds:n.grounds,slopes:n.slopes};continue}let r=this._allocate(n.n,e,n.layer);if(r<0)continue;let i={start:r,n:n.n,ready:!1,words:n.records,floats:new Float32Array(n.records.buffer),grounds:n.grounds,slopes:n.slopes};e.layers[n.layer]=i,e.y0=Math.min(e.y0,n.y0),e.y1=Math.max(e.y1,n.y1),this.uploads.push({tile:e,layer:i})}}_allocate(e,t,n){let r=this.pool.alloc(e),i=this._score(t.d,n);for(let t=0;r<0&&t<16;t++){let t=null,n=-1,a=i;for(let e of this.tiles)for(let r=0;r<7;r++){let i=e.layers[r];if(!i||!i.n)continue;let o=this._score(e.d,r);o>a&&(t=e,n=r,a=o)}if(!t)return-1;this._dropLayer(t,n),r=this.pool.alloc(e)}return r}_score(e,t){return e+(6-t)*Go}_dropLayer(e,t){let n=e.layers[t];n&&(n.n&&this.pool.free(n.start,n.n),n.n=0,n.ready=!1,e.layers[t]=null,this.changed=!0)}_tile(e,t,n){let r=this.byKey.get(n);return r||(r={key:n,tx:e,tz:t,x:-Y+(e+.5)*256,z:-Y+(t+.5)*256,y0:1/0,y1:-1/0,d:0,pending:0,layers:Array(7).fill(null)},this.byKey.set(n,r),this.tiles.push(r)),r}_scan(e,t,n,r,i){let{occupied:a}=this,o=Bo+Math.min(n,Yo)*Vo,s=r.farEnd+r.farFade+o,c=e=>Math.floor((e+Y)/256),l=Math.max(0,c(e-s)),u=Math.min(Yn-1,c(e+s)),d=Math.max(0,c(t-s)),f=Math.min(Yn-1,c(t+s)),p=0;for(let n=this.tiles.length-1;n>=0;n--){let a=this.tiles[n],c=a.x-e,l=a.z-t;a.d=Math.max(0,Math.sqrt(c*c+l*l)-qo);let u=$o(Math.max(0,a.d-o-Ho),r.keepR,i),d=!1;for(let e=0;e<7;e++){let t=a.layers[e];t&&(a.d>s+Ho||u*256<=ar(e)?this._dropLayer(a,e):(d=!0,a.d>Wo&&t.ready&&t.floats&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)))}!d&&!a.pending&&(this.byKey.delete(a.key),this.tiles[n]=this.tiles[this.tiles.length-1],this.tiles.pop())}for(let n=d;n<=f;n++){let c=-Y+(n+.5)*256;for(let d=l;d<=u;d++){let l=n*Yn+d;if(this.queueMasks[l]=0,!a[l])continue;let u=-Y+(d+.5)*256;if(Math.max(Math.abs(u),Math.abs(c))+128<6375)continue;let f=Math.max(0,Math.sqrt((u-e)*(u-e)+(c-t)*(c-t))-qo);if(f>s)continue;let m=$o(Math.max(0,f-o),r.keepR,i),h=this.byKey.get(l),g=f<Uo+o,_=0,v=1/0;for(let e=6;e>=0&&!(m*256<=ar(e));e--){if(h&&h.pending&1<<e)continue;let t=h&&h.layers[e];(!t||g&&!t.words)&&(_|=1<<e,v=Math.min(v,this._score(f,e)))}!_||p>=zo||(this.queueMasks[l]=_,this.queue[p++]=Math.floor(v+4096)*67108864+l)}}this.queue.subarray(0,p).sort(),this.queueN=p,this.queueAt=0}_next(){for(;this.queueAt<this.queueN;){let e=this.queue[this.queueAt++]%67108864,t=this.queueMasks[e];if(!t)continue;this.queueMasks[e]=0;let n=Math.floor(e/Yn),r=e-n*Yn,i=this._tile(r,n,e);i.d=Math.max(0,Math.hypot(i.x-this.last.x,i.z-this.last.z)-qo);let a=[];for(let e=6;e>=0;e--)!(t&1<<e)||i.pending&1<<e||(i.pending|=1<<e,a.push(e));if(a.length)return{tile:i,layers:a}}return null}_pump(){if(this.worker)for(;this.inFlight<Io;){let e=this._next();if(!e)return;this.inFlight++,this.worker.postMessage({type:`plant`,key:e.tile.key,tx:e.tile.tx,tz:e.tile.tz,layers:e.layers})}}_plantOnMain(){let e=performance.now();for(;performance.now()-e<Ko;){let e=this._next();if(!e)return;this._receive(e.tile,e.layers.map(t=>this.mainPlanter.plantTileLayer(e.tile.tx,e.tile.tz,t)))}}_bindForUpload(){let{gl:e,renderer:t}=this;t.state.bindTexture(e.TEXTURE_2D,t.properties.get(this.texture).__webglTexture),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4)}_uploadLayer(e,t){let{gl:n}=this,r=t.start,i=0,a=t.n;for(;a>0;){let e=r%Mo,o=Math.min(a,Mo-e);n.texSubImage2D(n.TEXTURE_2D,0,e,Math.floor(r/Mo),o,1,n.RGBA_INTEGER,n.UNSIGNED_INT,t.words,i*4),r+=o,i+=o,a-=o}t.ready=!0,this.changed=!0,e.d>=Uo&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)}_upload(){if(this.uploadAt>=this.uploads.length)return;this._bindForUpload();let e=Fo;for(;this.uploadAt<this.uploads.length&&e>0;){let{tile:t,layer:n}=this.uploads[this.uploadAt++];n.n&&!n.ready&&(this._uploadLayer(t,n),e-=n.n)}this.uploadAt>=this.uploads.length&&(this.uploads.length=0,this.uploadAt=0)}_plantAround(e,t){if(!this.jumpPlanter)return;let n=e=>Math.max(0,Math.min(Yn-1,Math.floor((e+Y)/256))),r=n(e+Zo),i=n(t+Zo);this._bindForUpload();for(let a=n(t-Zo);a<=i;a++)for(let i=n(e-Zo);i<=r;i++){let n=a*Yn+i,r=-Y+(i+.5)*256,o=-Y+(a+.5)*256;if(!this.occupied[n]||Math.max(Math.abs(r),Math.abs(o))+128<6375)continue;let s=this._tile(i,a,n);s.d=Math.max(0,Math.sqrt((s.x-e)**2+(s.z-t)**2)-qo);let c=[];for(let e=6;e>=0;e--){let t=s.layers[e];t&&t.words||c.push(this.jumpPlanter.plantTileLayer(i,a,e))}let l=this.uploads.length;this._receive(s,c);for(let e=l;e<this.uploads.length;e++)this._uploadLayer(s,this.uploads[e].layer)}}update(e,t,n,r){if(!this.gl||!this.occupied)return;let i=performance.now(),a=this.last,o=Math.max(1,i-a.t)/1e3,s=Math.hypot(e-a.x,t-a.z);s>Xo&&this._plantAround(e,t);let c=s/o>Yo*1.5?a.speed:s/o;a.speed+=(c-a.speed)*Math.min(1,o*4),a.x=e,a.z=t,a.t=i;let l=e-this.scan.x,u=t-this.scan.z;(l*l+u*u>=Lo||++this.scanFrames>=Ro)&&(this.scan.x=e,this.scan.z=t,this.scanFrames=0,this._scan(e,t,a.speed,n,r)),this.worker?this._pump():this.mainPlanter&&this._plantOnMain(),this._upload();let d=this.stats;d.tiles=this.tiles.length,d.trees=this.pool.used,d.poolShare=+(this.pool.used/this.pool.size).toFixed(3),d.waiting=this.queueN-this.queueAt+this.inFlight}},ns=9,rs=2.399963,is=e=>({ox:0,oz:0,rise:0,droop:0,tipUp:.03,sag:.34,hang:.2,aoBase:.32,aoTip:1,snow:0,sprig:.6,...e});function as(e,t,{count:n,radius:r,height:i,ao:a,size:o}){for(let s=0;s<n;s++){let c=.04+(s+.5)/n*.92,l=Math.sqrt(1-c*c),u=s*rs+t()*.4,d=Math.cos(u),f=Math.sin(u),p=[d*l,c,f*l],m=[d*c,-l,f*c],h=o*(.86+t()*.3);Wi(e,[d*l*r-m[0]*h*.42,c*i+.12-m[1]*h*.42,f*l*r-m[2]*h*.42],m,p,h,t()<.5?0:1,a*(.85+t()*.15),.05)}}function os(){let e=Ei(8101),t=new Oi(ns);as(t,e,{count:14,radius:.44,height:.48,ao:.6,size:.42}),as(t,e,{count:34,radius:.9,height:.76,ao:.92,size:.46});for(let n=0;n<3;n++){let r=n*rs+e();Xi(t,is({y:.8-e()*.1,ox:Math.cos(r)*.08,oz:Math.sin(r)*.08,dx:Math.cos(r),dz:Math.sin(r),len:.62,w:.46,snow:.05,droop:.2}),e)}return t.build()}function ss(){let e=Ei(8209),t=new Oi(ns);ki(t,[0,-.1,0],[0,1.66,0],{r0:.04,r1:.006,sides:4,type:0,ao:.5});let n=e()*Math.PI*2;for(let r=0;r<6;r++){let i=r/5;n+=rs;let a=i>.7?4:5;for(let r=0;r<a;r++){let o=n+r/a*Math.PI*2+(e()-.5)*.5,s=Math.cos(o),c=Math.sin(o),l=.22+e()*.1,u=Math.hypot(1,l);Wi(t,[s*.02,.14+i*1.32,c*.02],[s/u,-l/u,c/u],[-.25*s,1,-.25*c],(.66-i*.42)*(.88+e()*.26),e()<.5?0:1,.8+i*.2,.2)}}return Wi(t,[0,1.3,0],[0,1,0],[1,0,.3],.46,1,1,0),t.build()}function cs(){let e=Ei(8317),t=new Oi(ns);ki(t,[-2.6,.12,0],[.2,.13,.05],{r0:.27,r1:.21,sides:10,type:Ti,ao:.62}),ki(t,[.2,.13,.05],[2.6,.07,-.03],{r0:.21,r1:.15,sides:10,type:Ti,ao:.62,cap:!0}),ki(t,[-2.59,.12,0],[-2.61,.12,0],{r0:.27,r1:.27,sides:10,type:Ti,ao:.62,cap:!0});for(let n=0;n<4;n++){let r=-1.9+n*1.2+e()*.4,i=n%2?1:-1,a=.32+e()*.42;ki(t,[r,.2,i*.16],[r+a*.45,.28+e()*.2,i*(.2+a)],{r0:.045,r1:.012,sides:3,type:Ti,ao:.55})}return Xi(t,is({y:.38,ox:-2.3,dx:1,dz:0,len:4.5,w:.62,snow:.075,rise:-.15}),e),t.build()}function ls(){let e=Ei(8423),t=new Oi(ns);ki(t,[0,-.22,0],[.03,.46,.02],{r0:.42,r1:.29,sides:8,type:0,ao:.5,cap:!0});for(let n=0;n<5;n++){let r=n/5*Math.PI*2+e()*.5,i=Math.cos(r),a=Math.sin(r);ki(t,[i*.26,.1,a*.26],[i*(.62+e()*.26),-.14,a*(.62+e()*.26)],{r0:.11,r1:.03,sides:4,type:0,ao:.46})}return Xi(t,is({y:.49,ox:-.22,dx:1,dz:.1,len:.46,w:.46,snow:.05}),e),t.build()}function us(){let e=Ei(8527),t=new Oi(ns);for(let n=0;n<9;n++){let n=(e()-.5)*2.2,r=(e()-.5)*2.2,i=e()*Math.PI*2,a=.16+e()*e()*.52;ki(t,[n,.02,r],[n+Math.cos(i)*a,.015+e()*.04,r+Math.sin(i)*a],{r0:.012+e()*.014,r1:.005,sides:3,type:Ti,ao:.86+e()*.14})}for(let n=0;n<4;n++){let n=(e()-.5)*2,r=(e()-.5)*2,i=e()*Math.PI*2,a=Math.cos(i)*.05,o=Math.sin(i)*.05,s=[n+a,.05,r+o];ki(t,[n,.04,r],s,{r0:.01,r1:.03,sides:4,type:0,ao:.82}),ki(t,s,[n+a*2.6,.05,r+o*2.6],{r0:.03,r1:.004,sides:4,type:0,ao:.9})}return t.build()}function ds(){return[os(),ss(),cs(),ls(),us()]}var fs=32,ps=3,ms=16,hs=.995,gs=18,_s=[100,95,135,110,72],vs=[1.5,1.8,3.2,1,1.9],ys=[900,700,260,240,1100],bs=class{constructor(e,t,n,r){this.capacity=n,this.triangles=e.index.count/3,this.matrixSlots=[],this.instSlots=[];for(let e=0;e<ps;e++){let e=new It(new Float32Array(n*16),16),t=new It(new Float32Array(n*3),3);e.setUsage(Nt),t.setUsage(Nt),this.matrixSlots.push(e),this.instSlots.push(t)}this.slot=0,this.n=0,this.geometry=e,this.mesh=new xt(e,t,n),this.mesh.instanceMatrix=this.matrixSlots[0],e.setAttribute(`aInst`,this.instSlots[0]),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,r.add(this.mesh)}begin(){this.n=0;let e=(this.slot+1)%ps;this.m=this.matrixSlots[e].array,this.a=this.instSlots[e].array}push(e,t,n,r,i,a,o,s){if(this.n>=this.capacity)return;let c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),d=Math.sin(a),f=this.n*16,p=this.m;p[f]=c*u*i,p[f+1]=d*i,p[f+2]=-l*u*i,p[f+3]=0,p[f+4]=-c*d*i,p[f+5]=u*i,p[f+6]=l*d*i,p[f+7]=0,p[f+8]=l*i,p[f+9]=0,p[f+10]=c*i,p[f+11]=0,p[f+12]=e,p[f+13]=t,p[f+14]=n,p[f+15]=1;let m=this.n*3;this.a[m]=o,this.a[m+1]=s,this.a[m+2]=0,this.n++}end(){this.slot=(this.slot+1)%ps;let e=this.matrixSlots[this.slot],t=this.instSlots[this.slot];return this.n>0&&(e.clearUpdateRanges(),e.addUpdateRange(0,this.n*16),e.needsUpdate=!0,t.clearUpdateRanges(),t.addUpdateRange(0,this.n*3),t.needsUpdate=!0),this.mesh.instanceMatrix=e,this.geometry.attributes.aInst=t,this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n*this.triangles}};function xs({records:e,material:t,coreHalf:n}){let r=new kt,i={total:e.count,drawn:0,triangles:0},a=ds().map((e,n)=>new bs(e,t,ys[n],r)),o=Math.ceil(2*n/fs),s=e=>Math.max(0,Math.min(o-1,Math.floor((e+n)/fs))),c=new Int32Array(o*o+1),l=new Int32Array(e.count);for(let t=0;t<e.count;t++){let n=t*7;l[t]=s(e.data[n+2])*o+s(e.data[n]),c[l[t]+1]++}for(let e=1;e<c.length;e++)c[e]+=c[e-1];let d=c.slice(),f=new Float32Array(e.data.length),p=new Uint8Array(e.count);for(let t=0;t<e.count;t++){let n=d[l[t]]++;f.set(e.data.subarray(t*7,(t+1)*7),n*7),p[n]=e.types[t]}let m=Math.max(..._s),h=new u,g=new vt,_=new N,v={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},y=!1;function x(e,t,n,r){h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g.setFromProjectionMatrix(h);for(let e of a)e.begin();let l=s(t-m),u=s(t+m),d=s(r-m),v=s(r+m);for(let e=d;e<=v;e++)for(let i=l;i<=u;i++){let s=c[e*o+i+1];for(let l=c[e*o+i];l<s;l++){let e=l*7,i=p[l],o=f[e]-t,s=f[e+1]-n,c=f[e+2]-r,u=_s[i],d=o*o+s*s+c*c;if(d>u*u||(_.center.set(f[e],f[e+1],f[e+2]),_.radius=vs[i]*f[e+4]+6,!g.intersectsSphere(_)))continue;let m=Math.min(1,(u-Math.sqrt(d))/gs);a[i].push(f[e],f[e+1],f[e+2],f[e+3],f[e+4],f[e+5],f[e+6],Math.max(m,.001))}}let y=0,b=0;for(let e of a)b+=e.end(),y+=e.n;i.drawn=y,i.triangles=b}function S(e){let t=b();if(r.visible=!t,t){y=!0;return}let n=e.matrixWorld.elements,i=n[12],a=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=i-v.x,d=a-v.y,f=o-v.z;u*u+d*d+f*f<ms&&s*v.fx+c*v.fy+l*v.fz>hs&&!y||(y=!1,Object.assign(v,{x:i,y:a,z:o,fx:s,fy:c,fz:l}),x(e,i,a,o))}return{group:r,stats:i,update:S}}var Ss=2.72,Cs=.54,ws=K.plainStructures?.stopRangeM??[7,15],Ts=K.plainStructures?.stopRangeM??[7,16],Es=36,Ds=.24,Os=.62,ks=1.6,As=1.8,js=2.6,Ms=.16,Ns=3.2,Ps=.6,Fs=.65,Is=5,Ls=2.75,Rs=.8,zs=5.5,Bs=11,Vs=8,Hs=2,Us=4,{clamp:Ws}=pe,Gs=e=>e*e*(3-2*e),Ks=(e,t,n)=>Gs(Ws((e-t)/(n-t),0,1)),qs=(e,t)=>(e%t+t)%t,Js=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ys=(e,t)=>Math.atan2(e,-t);function Xs(e){let t=new S(e.map(e=>new G(e.x,0,e.z)),!1,`centripetal`),n=t.getSpacedPoints(Math.max(16,Math.ceil(t.getLength()/1.5))),r=t.getLength()/(n.length-1);return{points:n,step:r,length:r*(n.length-1)}}function Zs(e,t,n){let r=Ws(t/e.step,0,e.points.length-1.001),i=Math.floor(r),a=e.points[i],o=e.points[i+1],s=r-i;return n.x=a.x+(o.x-a.x)*s,n.z=a.z+(o.z-a.z)*s,n.yaw=Ys(o.x-a.x,o.z-a.z),n}function Qs(e,t,n){let r=n.x-t.x,i=n.z-t.z,a=Ws(((e.x-t.x)*r+(e.z-t.z)*i)/Math.max(1e-6,r*r+i*i),0,1);return Math.hypot(e.x-(t.x+r*a),e.z-(t.z+i*a))}function $s(e,t,n){let{exit:r}=e,i=Math.sin(r.yaw),a=-Math.cos(r.yaw),o=[{x:n.x,z:n.z},{x:t.p.x+t.dir.x*t.length*.5,z:t.p.z+t.dir.y*t.length*.5},t.end];if(Math.hypot(r.x-t.end.x,r.z-t.end.z)>26){o.push({x:t.end.x+t.dir.x*7,z:t.end.z+t.dir.y*7});let e=Ns+Math.max(t.rise,1)/Os+5;Qs(t.p,t.end,r)<e&&o.push({x:t.p.x-t.f.x*(e+7),z:t.p.z-t.f.y*(e+7)}),o.push({x:r.x-i*10,z:r.z-a*10})}return o.push({x:r.x,z:r.z}),o}function ec({terrainData:e,resort:t,colliders:n}){let r=(t,n,r)=>{let i=new G,a=n,o=1/0;for(let s=n;s<=r;s+=.5){t.loop.at(s,i);let n=i.y-Ss-Cs-e.sampleHeight(i.x,i.z);n<o&&(o=n,a=s)}return a},i=(t,n,r)=>{for(let i=1;i<=Es;i+=.5)if(r-Ds*i<=e.sampleHeight(t.x+n.x*i,t.z+n.y*i))return i;return Es},a=(e,t,r,a,o,s)=>{let c=n.filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<50),l=null,u=1/0;for(let n of[0,.4,-.4,.8,-.8]){let d=Math.cos(n),f=Math.sin(n),p=new Pt(r.x*d-r.y*f,r.x*f+r.y*d);if((o?1:-1)*p.dot(t)>.5)continue;let m=i(e,p,a),h=0;for(let t=1.5;t<=m+8;t+=1.5){let n=e.x+p.x*t,r=e.z+p.y*t;c.some(e=>Math.hypot(e.x-n,e.z-r)<e.r+1.3)&&h++}let g=s?new Pt(s.x-e.x,s.z-e.z).normalize().dot(p):1,_=m+h*30+Math.abs(n)*1.5+(1-g)*5;_<u&&(u=_,l={dir:p,length:m})}return l},o=(t,n,r,i)=>{let o=t.loop.at(n,new G),s=t.loop.at(n+1.2,new G),c=new Pt(s.x-o.x,s.z-o.z).normalize(),l=new Pt(-c.y,c.x),u=l.x*(o.x-r.x)+l.y*(o.z-r.z)>=0?1:-1,d=l.clone().multiplyScalar(u),f=o.y-Ss-Cs,p=f-e.sampleHeight(o.x,o.z),{dir:m,length:h}=a(o,c,d,f,i,i?t.exit:null),g=new Pt(-m.y,m.x),_={x:o.x+m.x*h,z:o.z+m.y*h},v=t.seats===1?0:-t.seats*.29+.29;return{s:n,p:o,f:c,dir:m,across:g,outward:d,end:_,length:h,rise:p,deckY:f,stand:{x:o.x+l.x*v+c.x*.12,z:o.z+l.y*v+c.y*.12}}},s=new Map;for(let e of t.lifts){let t=e.loop.upLength;s.set(e,{board:o(e,r(e,ws[0],ws[1]),e.base,!1),unload:o(e,r(e,t-Ts[1],t-Ts[0]),e.top,!0)})}return s}function tc(e){let t=[];for(let[n,{board:r,unload:i}]of e){for(let e of[r,i])t.push({x:e.p.x,z:e.p.z,kx:e.dir.x,kz:e.dir.y,from:-4.2,to:e.length+Vs,half:4.2});let{points:e}=Xs($s(n,i,i.stand));for(let n=0;n+Us<e.length;n+=Us){let r=e[n],i=e[n+Us],a=Math.hypot(i.x-r.x,i.z-r.z);a<.001||t.push({x:r.x,z:r.z,kx:(i.x-r.x)/a,kz:(i.z-r.z)/a,from:0,to:a,half:Hs})}}return t}function nc({terrainData:e,resort:t,physics:n,colliders:r,markWorldOpaque:i}){let a=i(new g({color:new j(1.62,1.67,1.76),roughness:.84,metalness:0,normalMap:e.textures.snowNormal,normalScale:new Pt(.3,.3)})),o=e=>{let{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,deckY:u,stand:d}=e,f=0,p=(e,t)=>{let r=e-n.x,o=t-n.z,s=r*i.x+o*i.y,l=r*a.x+o*a.y,d=s<=-1?0:s>=1?s:(s+1)*(s+1)/4,p=s<-4.2?-4.2-s:s>c?s-c:0,m=Math.max(0,Math.abs(l)-Ns);f=Math.sqrt(p*p+m*m);let h=f<ks?f*f/(2*ks):f-ks/2,g=Ms*Ks(f,.8,3.2)*Math.sin(e*.53+t*.21)*Math.cos(t*.47-e*.17);return u-Ds*d-Os*h+g};return{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,profile:p,height:(e,t,n)=>{let r=p(e,t),i=Math.max(.04,As*Ks(f,0,js)),a=r-n;if(a<=-i)return n;if(a>=i)return r;let o=(i-Math.abs(a))/i;return Math.max(n,r)+o*o*i/4},stand:d,yaw:Ys(r.x,r.y)}},s=t=>{let n=Math.max(t.rise,1)/Os+ks/2+As+1,r=-4.2-n,i=t.length+n,o=Ns+n,s=Math.ceil((i-r)/.9),c=Math.ceil(2*o/.9),l=[],u=[],d=[],f=[];for(let n=0;n<=c;n++){let a=-o+2*o*n/c;for(let n=0;n<=s;n++){let o=r+(i-r)*n/s,c=t.p.x+t.dir.x*o+t.across.x*a,d=t.p.z+t.dir.y*o+t.across.y*a,p=e.sampleHeight(c,d),m=t.height(c,d,p),h=1-Ks(m-p,.015,.14);l.push(c,m+.03-h*.4,d),u.push(c/3.5,d/3.5);let g=.55,_=t.height(c+g,d,e.sampleHeight(c+g,d))-t.height(c-g,d,e.sampleHeight(c-g,d)),v=t.height(c,d+g,e.sampleHeight(c,d+g))-t.height(c,d-g,e.sampleHeight(c,d-g)),y=1/Math.hypot(_,2*g,v);f.push(-_*y,2*g*y,-v*y)}}for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*(s+1)+t,r=n+1,i=n+s+1,a=i+1;d.push(n,i,r,r,i,a)}let p=new T;p.setAttribute(`position`,new rt(l,3)),p.setAttribute(`uv`,new rt(u,2)),p.setIndex(d),p.computeVertexNormals(),p.attributes.normal.getY(Math.floor((c+1)*(s+1)*.5))<0&&p.setIndex(d.slice().reverse()),p.setAttribute(`normal`,new rt(f,3));let m=new Bt(p,a);return m.receiveShadow=!0,m},c=t.liftPlan||ec({terrainData:e,resort:t,colliders:r}),l=new Map;for(let e of t.lifts){let n=c.get(e),r=o(n.board),i=o(n.unload);t.group.add(s(r),s(i)),i.route=t=>$s(e,i,t),e.rideFrom=r.s,e.rideTo=i.s,l.set(e,{board:r,unload:i})}t.liftSites=l;let u=null,d=(t,n)=>{let r=e.sampleHeight(t,n);return u&&(r=u.board.height(t,n,r),r=u.unload.height(t,n,r)),r},f=(e,t,r,i,a)=>{let o=n.state,s=d(e,t),c=.6,l=(d(e+c,t)-d(e-c,t))/(2*c),u=(d(e,t+c)-d(e,t-c))/(2*c);o.x=e,o.y=s,o.z=t,o.terrainY=s,o.yaw=r,o.vx=Math.sin(r)*i,o.vy=0,o.vz=-Math.cos(r)*i,o.speed=i,o.grounded=!0,o.crouch=a,o.edgeAngle=0,o.edgeDeg=0,o.sprayRate=0,o.slopeDeg=pe.radToDeg(Math.atan(Math.hypot(l,u))),o.normal.set(-l*.6,1,-u*.6).normalize(),n._smoothNormal.copy(o.normal),n._updateGroundedQuaternion()},p=(e,t)=>qs(t*(e.loop.length/e.chairCount)+e.phase,e.loop.length),m=new G,h=new G,_=e=>{let t=e.lift,n=p(t,e.chair);t.loop.at(n,m),t.loop.at(n+1.2,h);let r=Math.hypot(h.x-m.x,h.z-m.z)||1,i=(h.x-m.x)/r,a=(h.z-m.z)/r,o=t.seats===1?0:-t.seats*.29+.29;return{x:m.x-a*o+i*.12,z:m.z+i*o+a*.12,yaw:Ys(i,a)}},v=(e,t)=>{let r=n.state,i={x:r.x,z:r.z},a=[i];return Qs(e.base,i,t.end)<6.5&&a.push({x:e.base.x+t.outward.x*11,z:e.base.z+t.outward.y*11}),Math.hypot(i.x-t.end.x,i.z-t.end.z)>3&&a.push(t.end),a.push(t.stand),Xs(a)},y=(e,t)=>Xs($s(e,t,n.state)),b={x:0,z:0,yaw:0};return{surfaceHeight:d,begin(e){let r=e.speed,i=t.startRide(e),a=e.speed;e.speed=r,e.playerChair=-1,u=l.get(e);let o=v(e,u.board);return Object.assign(i,{phase:`approach`,label:`Подъезжаем к посадке`,stand:1,time:null,t:0,chair:-1,normalSpeed:r,fullSpeed:a,path:o,travelled:0,approachTime:Ws(o.length/7,1.4,3.6),yaw:n.state.yaw,head:0,camYaw:0,prevGap:1/0,v:0,vMax:0,done:!1})},end(e){t.endRide(e),u=null},update(e,t){e.time===null&&(e.time=t);let r=Ws(t-e.time,0,.1);e.time=t;let{lift:i}=e,a=l.get(i);if(e.phase===`approach`){e.t+=r;let t=Ws(e.t/e.approachTime,0,1),n=Gs(t)*e.path.length,o=r>0?(n-e.travelled)/r:0;e.travelled=n,Zs(e.path,n,b);let s=Ks(t,.62,1),c=b.yaw+Js(a.board.yaw-b.yaw)*s;if(e.yaw+=Js(c-e.yaw)*Math.min(1,r*8),f(b.x,b.z,e.yaw,o,.15),t>=1){let t=-1,n=1/0;for(let e=0;e<i.chairCount;e++){let r=qs(a.board.s-p(i,e),i.loop.length);r>=Is&&r<n&&(n=r,t=e)}e.chair=t,e.prevGap=n,i.playerChair=t,e.phase=`wait`,e.label=`Кресло подходит`}}else if(e.phase===`wait`){let t=qs(a.board.s-p(i,e.chair),i.loop.length),o=t<.05||t>e.prevGap+1;e.prevGap=t,i.speed=Ws(t*1.5,e.normalSpeed,14),e.head=Math.min(1,e.head+r*2.6);let s=e.head*Ks(t,1.6,4.4);e.yaw=a.board.yaw,e.camYaw=s*Ls,n.lookYawOff=0,n.lookPitchOff=-.08+s*.2,f(a.board.stand.x,a.board.stand.z,e.yaw,0,.15+.5*(1-Ks(t,.2,2.6))),o&&(i.speed=e.normalSpeed,e.phase=`sit`,e.label=`Садимся`,e.t=0)}else if(e.phase===`sit`){e.t+=r;let t=Ws(e.t/Ps,0,1);e.stand=1-Gs(t),e.camYaw*=Math.max(0,1-r*9),n.lookPitchOff+=(-.08-n.lookPitchOff)*Math.min(1,r*9);let a=_(e);f(a.x,a.z,a.yaw,e.normalSpeed,.65+.2*t),t>=1&&(e.camYaw=0,e.phase=`ride`,e.label=`${Math.round(i.baseElev)} → ${Math.round(i.topElev)} м · Пробел — сразу наверх`)}else if(e.phase===`ride`){let t=p(i,e.chair);i.speed=Math.max(e.normalSpeed,Math.min(e.fullSpeed,e.normalSpeed+Rs*Math.max(0,t-a.board.s),e.normalSpeed+Rs*Math.max(0,a.unload.s-t))),t>=a.unload.s&&t<i.loop.upLength&&(i.speed=e.normalSpeed,e.phase=`rise`,e.label=`Выход с кресла`,e.t=0)}else if(e.phase===`rise`){e.t+=r;let t=Ws(e.t/Fs,0,1);e.stand=Gs(t);let n=_(e);f(n.x,n.z,n.yaw,e.normalSpeed,.65-.45*t),e.yaw=n.yaw,t>=1&&(e.stand=1,e.path=y(i,a.unload),e.travelled=0,e.v=e.normalSpeed,e.vMax=Ws(e.path.length/4.2,7,20),e.phase=`descend`)}else if(e.phase===`descend`){let t=e.path.length-e.travelled,n=Math.min(e.vMax,Bs+t*.5);e.v=Math.min(n,e.v+zs*r),e.travelled+=e.v*r,Zs(e.path,e.travelled,b),e.yaw+=Js(b.yaw-e.yaw)*Math.min(1,r*7),f(b.x,b.z,e.yaw,e.v,.2),e.travelled>=e.path.length&&(e.done=!0)}}}}function rc(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new T,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ic(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ic(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function ic(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new xe(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var ac=new G;function oc(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ac.copy(t),ac[r]=0,ac.normalize();let l=.5*o/(o+s),u=1-ac.angleTo(e)/c;return Math.sign(ac[n])===1?u*l:s/(o+s)+l+l*(1-u)}var sc=class extends c{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new G,s=new G,c=new G(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new G,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=oc(p,s,`z`,`y`,i,n),d[a+1]=1-oc(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-oc(p,s,`z`,`y`,i,n),d[a+1]=1-oc(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-oc(p,s,`x`,`z`,i,e),d[a+1]=oc(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-oc(p,s,`x`,`z`,i,e),d[a+1]=1-oc(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-oc(p,s,`x`,`y`,i,e),d[a+1]=1-oc(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=oc(p,s,`x`,`y`,i,e),d[a+1]=1-oc(p,s,`y`,`x`,i,t)}}},cc=4,lc=3.05,uc=.55,dc=1.62,fc=3.7,pc=2.2,mc=1.05,hc=1.02,gc=1.15,_c=3.4,vc=3.7,yc=.75,bc=.25,xc=5.2,Sc=3.3,Cc=[{x:-21,w:11.1,columns:[-3.7,0,3.7]},{x:0,w:14.8,columns:[-5.6,-1.9,1.9,5.6]},{x:21,w:11.1,columns:[-3.7,0,3.7]}],wc=16184298,Tc=14867144,Ec=6175266,Dc=2240575,Oc=9395248,kc=3113561,Ac=12033150,jc=new j(.22,1.05,.6),Mc=new j(1.8,1.55,1.22),Nc=new j(2.1,2,1.85);function Pc(e,t,n,r,i,a=0){for(let o=a;o<cc;o++)o>=i?Ic(e,t,o,n,r):Fc(e,t,e.plinthTop+dc+o*lc,n,r)}function Fc(e,t,n,r,i){let{box:a,PBR:o}=e.kit,{L0:s,L1:c}=e,l=i?1.9:1.3,u=[o.glass[0],o.glass[1],e.glow()];s.flat.push(a(l+.22,1.74,.07,t,n,r+.03,Ec,o.paint)),s.flat.push(a(l,1.52,.05,t,n,r+.07,Dc,u)),s.flat.push(a(.06,1.52,.05,t,n,r+.1,Ec,o.paint)),s.flat.push(a(l+.42,.07,.24,t,n-.9,r+.11,Tc,o.paint)),c.flat.push(a(l+.16,1.66,.06,t,n,r+.04,4602159,u))}function Ic(e,t,n,r,i){let{box:a,PBR:o,SNOW:s}=e.kit,{L0:c,L1:l}=e,u=e.plinthTop+n*lc+.04,d=i?3.05:2.75,f=r+mc,p=r+mc/2,m=u+hc,h=[o.glass[0],o.glass[1],e.glow()];c.flat.push(a(1.1,2.26,.07,t-.42,u+1.13,r+.03,Ec,o.paint)),c.flat.push(a(.9,2.08,.05,t-.42,u+1.12,r+.07,Dc,h)),c.flat.push(a(.92,1.46,.07,t+.62,u+1.42,r+.03,Ec,o.paint)),c.flat.push(a(.74,1.28,.05,t+.62,u+1.42,r+.07,Dc,h)),c.flat.push(a(d,.13,1.1,t,u-.07,p,Tc,o.paint)),c.flat.push(a(d-.12,.09,.9500000000000001,t,u+.045,p,s,o.snow)),c.flat.push(a(d,.07,.08,t,m,f,Oc,o.fabric)),c.flat.push(a(d,.05,.06,t,u+.14,f,Oc,o.fabric)),c.flat.push(a(d-.1,.04,.09,t,m+.06,f,s,o.snow));for(let e of[-1,1]){let n=t+e*(d-.06)/2;c.flat.push(a(.07,hc,.07,n,u+hc/2,f,Oc,o.fabric)),c.flat.push(a(.06,.06,mc,n,m,p,Oc,o.fabric))}let g=i?11:9;for(let e=1;e<g;e++)c.flat.push(a(.045,.88,.035,t-d/2+e*d/g,u+hc/2+.07,f,Oc,o.fabric));l.flat.push(a(d,.13,mc,t,u-.07,p,Tc,o.fabric)),l.flat.push(a(d,hc,.05,t,u+hc/2,f,Oc,o.fabric)),l.flat.push(a(1.7,2.1,.05,t,u+1.1,r+.04,4602159,h))}function Lc(e,t,n){let{box:r,PBR:i}=e.kit;for(let a=1;a<=cc;a++)e.L0.flat.push(r(t,.09,.08,0,e.plinthTop+a*lc-.03,n+.04,Tc,i.paint));e.L0.flat.push(r(t+.12,.14,.16,0,e.plinthTop+.06,n+.06,Tc,i.paint))}function Rc(e,t,n){for(let r=-e.w/2+pc;r<=e.w/2-pc+.01;r+=fc){if(n&&Cc.some(e=>Math.abs(r-e.x)<e.w/2+1))continue;let i=Math.round((r+e.w/2)/fc);Pc(e,r,t,!1,i%2?1:cc)}}function zc(e){let{box:t,tbox:n,flatOf:r,PBR:i}=e.kit,{L0:a,L1:o,L2:s,w:c,d:l,plinthTop:u,wallTop:d,rng:f}=e,p=(u+d)/2;a.concrete.push(n(`concrete`,c+.3,u,l+.3,0,u/2,0,Mc,0,0,0,f()*2,f())),a.flat.push(t(c,d-u,l,0,p,0,wc,i.paint)),o.flat.push(t(c+.2,u,l+.2,0,u/2,0,r(`concrete`,Mc),i.fabric)),o.flat.push(t(c,d-u,l,0,p,0,wc,i.fabric)),s.flat.push(t(c+.2,u,l+.2,0,u/2,0,Ac,i.fabric)),s.flat.push(t(c,d-u,l,0,p,0,wc,i.fabric));for(let e of[-1,1])for(let n=0;n<cc;n++)s.flat.push(t(c-2.4,1.25,.06,0,u+dc+n*lc,e*(l/2+.04),5660779,i.fabric));for(let n of[-1,1]){let r=n*(c/2+.03);for(let e=1;e<=cc;e++)a.flat.push(t(.08,.09,l,n*(c/2+.04),u+e*lc-.03,0,Tc,i.paint));for(let e of[-1,1])a.flat.push(t(.1,d-u,.34,n*(c/2+.04),p,e*(l/2-.15),Tc,i.paint));for(let s=0;s<cc;s++)for(let c of[-4.4,0,4.4]){let l=u+dc+s*lc;a.flat.push(t(.07,1.72,1.5,r,l,c,Ec,i.paint)),a.flat.push(t(.05,1.5,1.26,r+n*.035,l,c,Dc,[i.glass[0],i.glass[1],e.glow()])),o.flat.push(t(.06,1.6,1.4,r,l,c,4602159,[i.glass[0],i.glass[1],e.glow()]))}}}function Bc(e){let{box:t,tbox:n,surf:r,cyl:i,snowSlab:a,roofPrism:o,PBR:s,SNOW:c}=e.kit,{L0:l,L1:u,L2:d,w:f,d:p,wallTop:m,rng:h}=e,g=p/2+yc,_=f/2+yc,v=Math.atan2(vc,g),y=Math.hypot(g,vc);for(let e of[-1,1]){l.iron.push(n(`iron`,_*2,.1,y,0,m+vc/2,e*g/2,jc,e*v,0,0,h()*2));let i=a(_*2-.5,y*.62,.3,h);i.rotateX(e*v);let o=y*.1;i.translate(0,m+vc/2+Math.cos(v)*.1+Math.sin(v)*o,e*(g/2+Math.sin(v)*.1-Math.cos(v)*o)),l.flat.push(r(i,c,s.snow)),u.flat.push(t(_*2-.6,.07,y*.58,0,m+vc/2+.22,e*(g/2-.2),c,s.snow,e*v)),l.flat.push(t(_*2+.08,.32,.1,0,m-.08,e*g,kc,s.paint)),l.flat.push(t(_*2,.05,g-p/2,0,m-.2,e*(p/2+(g-p/2)/2),Tc,s.paint))}l.flat.push(t(_*2-.2,.16,.42,0,m+vc+.06,0,kc,s.paint)),u.flat.push(o(g,_,3.75,m,kc,s.paint)),d.flat.push(o(g,_,vc,m,kc,s.fabric));for(let e of[-27,-10.5,10.5,27]){let n=m+vc*.72;l.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,Ac,s.fabric)),l.flat.push(t(1.04,.1,.76,e,n+1.84,-2.1,3881530,s.dark)),l.flat.push(i(.4,.5,.2,e,n+1.98,-2.1,c,s.snow,`y`,8)),u.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,Ac,s.fabric))}for(let t of[-1,1]){let n=t*(f/2+.01),i=()=>r(t>0?e.kit.triGeo([n,m,-p/2],[n,m+vc*.96,0],[n,m,p/2]):e.kit.triGeo([n,m,-p/2],[n,m,p/2],[n,m+vc*.96,0]),wc,s.paint);l.flat.push(i()),u.flat.push(i())}}function Vc(e,t){let{box:n,bar:r,surf:i,triGeo:a,snowSlab:o,roofPrism:s,PBR:c,SNOW:l,V:u}=e.kit,{L0:d,L1:f,d:p,plinthTop:m,wallTop:h,rng:g}=e,_=(m+h)/2,v=p/2+gc,y=h+.05,b=t.w/2+.45,x=()=>{let e=s(b,4.75/2,_c,y,kc,c.paint);return e.rotateY(Math.PI/2),e.translate(t.x,0,p/2+-2.45/2+.25),e};d.flat.push(x()),f.flat.push(x()),d.flat.push(n(t.w,h-m,gc,t.x,_,p/2+gc/2,wc,c.paint)),f.flat.push(n(t.w,h-m,gc,t.x,_,p/2+gc/2,wc,c.fabric));let S=v+bc+.02,C=_c*((t.w/2+.2)/b)-.08,[w,T,E]=[[t.x-t.w/2-.2,y,S],[t.x+t.w/2+.2,y,S],[t.x,y+C,S]];d.flat.push(i(a(w,T,E),wc,c.paint)),f.flat.push(i(a(w,T,E),wc,c.fabric));let D=Math.atan2(_c,b),O=Math.hypot(b,_c);for(let e of[-1,1]){d.flat.push(r(u(t.x+e*b,y-.04,S+.1),u(t.x,y+_c,S+.1),.13,kc,c.paint,5));let n=o(4.25,O*.8,.24,g);n.rotateX(e*D),n.rotateY(Math.PI/2),n.translate(t.x+e*b/2,y+_c/2+.1,p/2+-2.45/2+.25),d.flat.push(i(n,l,c.snow))}let k=t.x===0;for(let n of t.columns)Pc(e,t.x+n,v,k,1,+!!k);d.flat.push(n(t.w+.1,.09,.08,t.x,h-.28,v+.04,Tc,c.paint));for(let e=1;e<cc;e++)d.flat.push(n(t.w,.08,.07,t.x,m+e*lc-.03,v+.04,Tc,c.paint));for(let e of[-1,1])d.flat.push(n(.34,h-m,.1,t.x+e*(t.w-.3)/2,_,v+.05,Tc,c.paint));if(k&&e.signUv){let n=()=>e.kit.atlasQuad(4.2,2.1,e.signUv,t.x,y+1.12,S+.05);d.atlas.push(n()),f.atlas.push(n())}else k||(d.flat.push(n(1.7,.86,.07,t.x,y+1.05,S+.03,Ec,c.paint)),d.flat.push(n(1.5,.68,.05,t.x,y+1.05,S+.07,Dc,[c.glass[0],c.glass[1],.5])))}function Hc(e){let{box:t,cyl:n,ball:r,bar:i,tbox:a,surf:o,triGeo:s,roofPrism:c,snowSlab:l,atlasQuad:u,PBR:d,SNOW:f,V:p}=e.kit,{L0:m,L1:h,d:g,plinthTop:_,rng:v}=e,y=g/2+gc,b=g/2+xc,x=_+.1,S=_+Sc;m.concrete.push(a(`concrete`,12.3,x,b-y+.2,0,x/2,(b+y)/2,Mc,0,0,0,v(),v())),h.flat.push(t(12.3,x,b-y,0,x/2,(b+y)/2,Ac,d.fabric));for(let e of[-3.9,0,3.9]){let n=e===0?2.5:1.9;m.flat.push(t(n+.26,2.72,.09,e,x+1.36,y+.05,6961954,d.paint)),m.flat.push(t(n,2.48,.05,e,x+1.3,y+.11,Dc,[d.glass[0],d.glass[1],.9])),e===0&&m.flat.push(t(.07,2.48,.07,e,x+1.3,y+.15,6961954,d.paint))}h.flat.push(t(9.6,2.5,.06,0,x+1.3,y+.05,4602159,[d.glass[0],d.glass[1],.9]));let C=b-.55;for(let e of[-5.4,-2.1,2.1,5.4])m.flat.push(n(.2,.25,3,e,x+3/2,C,wc,d.paint,`y`,12)),m.flat.push(t(.68,.16,.68,e,x+.08,C,Tc,d.paint)),m.flat.push(t(.64,.14,.64,e,S-.28,C,Tc,d.paint)),h.flat.push(t(.42,3.0999999999999996,.42,e,x+3.0999999999999996/2,C,wc,d.fabric));for(let e of[-3.75,3.75])m.flat.push(n(.015,.015,.34,e,S-.42,C,2369324,d.dark,`y`,5)),m.flat.push(r(.14,e,S-.66,C,16773577,[.3,0,1.1],1,1.15,1,8,6));m.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,Tc,d.paint)),h.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,Tc,d.fabric));let w=()=>{let e=c(6.75,(b-y+1)/2,2.4,S,kc,d.paint);return e.rotateY(Math.PI/2),e.translate(0,0,(b+y)/2),e};m.flat.push(w()),h.flat.push(w());let T=b+.52,[E,D,O]=[[-6.3,S,T],[6.3,S,T],[0,S+2.3,T]];m.flat.push(o(s(E,D,O),wc,d.paint)),h.flat.push(o(s(E,D,O),wc,d.fabric));let k=Math.atan2(2.4,6.75),A=Math.hypot(6.75,2.4);for(let e of[-1,1]){m.flat.push(i(p(e*6.75,S-.05,T+.08),p(0,S+2.4,T+.08),.14,kc,d.paint,5));let t=l(b-y+.4,A*.8,.2,v);t.rotateX(e*k),t.rotateY(Math.PI/2),t.translate(e*6.75/2,S+1.3,(b+y)/2),m.flat.push(o(t,f,d.snow))}e.signUv&&(m.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03)),h.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03))),Uc(e,x,b)}function Uc(e,t,n){let{tbox:r,box:i,addSkiRack:a,PBR:o}=e.kit,{L0:s,ground:c,rng:l}=e,u=Math.min(t-.15,c(0,n+1.2)),d=Math.max(1,Math.min(12,Math.round((t-u)/.18)));for(let e=0;e<d;e++){let i=t-(e+1)*(t-u)/d,a=i-u+.4;s.concrete.push(r(`concrete`,8+e*.3,a,.36,0,i-a/2,n+.18+e*.34,Nc,0,0,0,l(),l()))}let f=d*.34,p=t-u;e.L1.flat.push(i(8.6,.2,Math.hypot(f,p),0,(t+u)/2-.1,n+f/2,12433064,o.fabric,Math.atan2(p,f))),a(e.kit,s.flat,-7.9,u,n+.9,0,l),a(e.kit,s.flat,7.9,u,n+.9,0,l)}function Wc(e,t){let{w:n,d:r,ground:i,rng:a,signUv:o,faceLocal:s}=t,c=()=>e.newParts(),[l,d,f]=[c(),c(),c()],p=s[1]>=0?1:-1,m=(e,t)=>i(p*e,p*t),h=0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])h=Math.max(h,m(e*n/2,t*r/2));let g=h+uc,_={kit:e,L0:l,L1:d,L2:f,w:n,d:r,ground:m,rng:a,signUv:o,plinthTop:g,wallTop:g+cc*lc,glow:()=>a()<.62?.5+a()*.45:.015};zc(_),Bc(_),Lc(_,n,r/2),Rc(_,r/2,!0);for(let e of Cc)Vc(_,e);Hc(_);let v=[_.L0,_.L1];_.L0=c(),_.L1=c(),Lc(_,n,r/2),Rc(_,r/2,!1);let y=new u().makeRotationY(Math.PI);e.transformParts(_.L0,y),e.transformParts(_.L1,y);for(let e of Object.keys(l))v[0][e].push(..._.L0[e]);for(let e of Object.keys(d))v[1][e].push(..._.L1[e]);let b=[l,d,f];if(p<0)for(let t of b)e.transformParts(t,y);return b}function Gc(e,t){let n=(t[1]>=0?1:-1)*(e.d/2+8.8/2),r=Math.cos(e.angle),i=Math.sin(e.angle);return{x:e.x-n*i,z:e.z+n*r,w:12.6,d:8.8,angle:e.angle}}function Kc(e,t,n){let r=t[1]>=0?1:-1,i=Math.cos(e.angle),a=Math.sin(e.angle),o=(t,n)=>({x:e.x+r*(t*i-n*a),z:e.z+r*(t*a+n*i)}),s=-1/0;for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let i=o(t*e.w/2,r*e.d/2);s=Math.max(s,n(i.x,i.z))}let c=s+uc,l=e.d/2+xc,u=Math.atan2(-r*a,-r*i),d=[];for(let[e,t]of[[-3.2,.9],[3.1,1.2],[-1.1,1.8],[.9,2.6],[5.4,2.2],[-5.6,2.9]]){let n=o(e,l+2.6+t);d.push({x:n.x,z:n.z,y:null,yaw:u+e*.12,group:`door`})}for(let[e,t]of[[-3.3,-2.1],[2.9,-2.4],[.6,-1.5]]){let n=o(e,l+t);d.push({x:n.x,z:n.z,y:c+.1,yaw:u+e*.2,group:`porch`})}return[[-25.3,2],[-17,3],[-5.6,2],[1.9,3],[17,1],[25,3]].forEach(([t,n],r)=>{let i=(Math.abs(t)<8||Math.abs(Math.abs(t)-21)<6?gc:0)+e.d/2+mc*.55,a=o(t+(r%2?.5:-.5),i);d.push({x:a.x,z:a.z,y:c+n*lc+.04,yaw:u,group:`balcony`})}),d}var qc=new j(1.5,.075,.085),Jc=new j(.86,.055,.075),Yc=14246443,Xc=1857200,Zc=new j(.8,1.02,1),Qc=3881530,$c=2369324,el=new j(2.5,2.25,1.4),tl=new j(3.5,1.72,.48),nl=new j(2.7,1.5,.62),rl={siding:{trim:15328466,outer:15987438,frame:16316660,snow:.38,tint:el,roofFar:!0},shed:{trim:6253164,outer:4015176,frame:13225680,snow:.3,roofFar:!0,tint:new j(1.25,1.3,1.28)},log:{trim:9065510,outer:3810325,frame:5913124,snow:.72,tint:tl,roofFar:!1,porch:!0,plinth:7829626}},il=[[`КАРАКОЛ`,`#c8222a`,!0],[`РЕСТОРАН`,`#7a3b12`],[`КАПРИЗ`,`#1f5a3e`],[`КАФЕ`,`#7a3b12`],[`ПРОКАТ`,`#1c5fb8`],[`СПОРТТОВАРЫ`,`#2b5f8a`],[`ПАНОРАМА`,`#1f3a5f`]],al=[{x:-753.3,z:-1103.1,kind:`aframe`,main:!0,roof:qc,sign:`КАРАКОЛ`,sub:`РЕСТОРАН`,faceTo:[-742,-1077]},{x:-740.6,z:-1024.6,kind:`siding`,levels:3,roof:Jc,dormers:!0,awning:!0},{x:-770.2,z:-1110.8,kind:`siding`,levels:2,roof:qc},{x:-731,z:-1094.1,kind:`siding`,levels:1,roof:qc,sign:`ПРОКАТ`,rack:!0},{x:-742,z:-1077.3,kind:`siding`,levels:1,roof:qc},{x:-732.3,z:-1005.6,kind:`siding`,levels:1,roof:Jc},{x:-736.4,z:-1133.3,kind:`siding`,levels:1,roof:qc},{x:-712.7,z:-1141.4,kind:`siding`,levels:1,roof:qc},{x:-702.5,z:-1095.4,kind:`siding`,levels:1,roof:qc},{x:-769.9,z:-969.6,kind:`aframe`,roof:qc},{x:-767.5,z:-942.9,kind:`aframe`,roof:Xc},{x:-697.8,z:-1003.2,kind:`shed`,roof:Zc,sign:`СПОРТТОВАРЫ`},{x:-347.7,z:180.5,kind:`siding`,levels:1,roof:Yc,sign:`КАФЕ`,rack:!0},{x:-369.9,z:177.3,kind:`shed`,roof:Zc}];function ol(e){let t=K.localLandmarks?al.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<1.5):null;if(t)return t;let n=e.name||``;return n.includes(`Капсула`)?{kind:`capsule`}:n.includes(`Юрта`)?{kind:`yurt`}:n.includes(`Купол`)?{kind:`dome`}:n.includes(`A-frame`)?{kind:`aframe`,roof:Qc,honey:!0}:n.includes(`Барнхаус`)?{kind:`log`,levels:2,roof:Qc}:/^\d/.test(n)?{kind:`log`,roof:Qc,rack:n.includes(`Ресторан`)}:null}var sl=K.localLandmarks?{kapriz:{x:-557.46,z:-748.63,w:66.23,d:16.87,angle:-.87,faceTo:[-600,-790]},kaprizTerrace:{x:-595.1,z:-727,w:12,d:6,yaw:2.356},midCafeTerrace:{x:-343.5,z:187.8,w:9,d:5.5,yaw:.785},rental:{x:-1254.37,z:-1188.71,w:7.05,d:2.98,angle:-1.92},topDeck:{x:327.7,z:939.3,w:15,d:8,yaw:0}}:{},cl={x:-1468.6,z:-1066.3,approach:[-1426.9,-1069.5]},ll=[-1338.3,-1126.3],ul=[[-1262,-1050.7],[-1274.2,-1078],[-1272.6,-1137.8],[-1299.1,-1188.5],[-1328.5,-1142.9],[-1336.3,-1128.3],[-1336.9,-1123.9],[-1340.8,-1124.9],[-1335.6,-1112.5],[-1342.4,-1112.2],[-1341.8,-1095.1],[-1334.9,-1095.2],[-1335.1,-1103.2],[-1342.2,-1103.3],[-1325.6,-1072.5],[-1363,-1060.8],[-1426.9,-1069.5],[-1393.7,-1062.6]];function dl(e,t){let{box:n,PBR:r,SNOW:i}=e;t.push(n(1.7,.06,.42,0,.46,0,8015658,r.fabric)),t.push(n(1.7,.3,.05,0,.78,-.2,8015658,r.fabric)),t.push(n(1.55,.05,.34,0,.51,0,i,r.snow));for(let e of[-.7,.7])t.push(n(.08,.46,.4,e,.23,0,5191200,r.fabric)),t.push(n(.07,.62,.05,e,.62,-.2,5191200,r.fabric))}function fl(e,t){for(let n of Object.keys(t))e[n].push(...t[n])}function pl(e,t){let n=new u().makeRotationY(Math.PI/2);for(let r of t)e.transformParts(r,n)}function ml(e,t,n,r,i,a,o){let{box:s,PBR:c}=e,l=[s(.09,1.25,.09,-1.15,.62,0,7031339,c.fabric),s(.09,1.25,.09,1.15,.62,0,7031339,c.fabric),s(2.45,.08,.1,0,1.18,0,9069112,c.fabric),s(2.45,.06,.08,0,.32,.26,9069112,c.fabric)],d=[14231086,1860824,15856629,15908884,2106670,3120708];for(let e=0;e<6;e++){let t=d[Math.floor(o()*d.length)],n=-.95+e*.38;l.push(s(.075,1.68,.025,n,.84,.17,t,c.plastic,-.17)),l.push(s(.075,1.68,.025,n+.1,.84,.17,t,c.plastic,-.17))}let f=new u().compose(new G(n,r,i),new z().setFromAxisAngle(new G(0,1,0),a),new G(1,1,1));for(let e of l)e.applyMatrix4(f),t.push(e)}function hl(e,t,n,r,i,a,o,s,c,l){let{surf:u,triGeo:d,PBR:f}=e,p=e=>a*(1-(e-i)/o),m=p(r)+.03,h=p(r+c),g=[n-s,r,m],_=[n+s,r,m],v=[n,r+c,m],y=[n,r+c,h];t.push(u(d(g,_,v),16053230,f.paint));let b=.72,x=n,S=r+c/3,C=e=>[x+(e[0]-x)*b,S+(e[1]-S)*b,m+.03];t.push(u(d(C(g),C(_),C(v)),2240575,[f.glass[0],f.glass[1],.6])),t.push(u(d(g,v,y),l,f.paint)),t.push(u(d(_,y,v),l,f.paint))}var gl={K:[[0,0,0,1],[0,.45,.8,1],[.25,.6,.85,0]],A:[[0,0,.45,1],[.45,1,.9,0],[.18,.38,.72,.38]],R:[[0,0,0,1],[0,1,.65,1],[.65,1,.78,.75],[.78,.75,.65,.5],[.65,.5,0,.5],[.3,.5,.82,0]],O:[[.2,0,.65,0],[.65,0,.85,.25],[.85,.25,.85,.75],[.85,.75,.65,1],[.65,1,.2,1],[.2,1,0,.75],[0,.75,0,.25],[0,.25,.2,0]],L:[[0,1,0,0],[0,0,.7,0]],S:[[.75,.85,.6,1],[.6,1,.15,1],[.15,1,0,.82],[0,.82,.15,.55],[.15,.55,.6,.45],[.6,.45,.78,.2],[.78,.2,.6,0],[.6,0,.15,0],[.15,0,0,.15]],I:[[.1,0,.1,1]]},_l={K:.95,A:1,R:.95,O:1,L:.8,S:.9,I:.32," ":.42};function vl(e,t){return[...e].reduce((e,n)=>e+(_l[n]??.9)*t,0)}function yl(e,t,n,r,i,a,o,s){let{box:c,PBR:l}=e,u=r-vl(n,o)/2,d=o*.17;for(let e of n){for(let[n,r,f,p]of gl[e]??[]){let e=u+n*o,m=i+r*o,h=u+f*o,g=i+p*o,_=Math.hypot(h-e,g-m)+d*.8;t.push(c(_,d,.16,(e+h)/2,(m+g)/2,a,s,l.paint,0,0,Math.atan2(g-m,h-e)))}u+=(_l[e]??.9)*o}}function bl(e,t){let{box:n,tbox:r,surf:i,cyl:a,triGeo:o,snowSlab:s,atlasQuad:c,newParts:l,flatOf:d,addWindow:f,roofPrism:p,PBR:m,SNOW:h,TILE:g}=e,{w:_,d:v,fullH:y,wallH:b,roof:x,main:S,rng:C,signUv:w,subUv:T,faceLocal:E,honey:D}=t,O=l(),k=l(),A=l(),j=_>=v,M=j?_:v,N=j?v:_,P=(j?E[1]:E[0])>=0?1:-1,F=Math.max(.45,y-b+.3),I=S?2.5:.75,L=F+I,ee=N/2,R=ee+(S?.85:.42),z=M/2+.32,te=S?Math.min(12.6,R*2.25):Math.min(8.8,R*1.72),B=L+te,ne=Math.atan2(te,R),re=Math.hypot(R,te),ie=Math.cos(ne),ae=Math.sin(ne),oe=(e,t=0)=>({y:L+te*e+ie*t,z:R*(1-e)+ae*t}),se=D?tl:el,ce=d(`wood`,se),le=d(`iron`,x),ue=D?rl.log:rl.siding;O.concrete.push(r(`concrete`,M+.2,F,N+.2,0,F/2,0,13620187,0,0,0,C()*2,C())),O.wood.push(r(`wood`,M,I,N,0,F+I/2,0,se,0,0,0,C()*3,C()*3)),k.flat.push(n(M+.1,L,N+.1,0,L/2,0,ce,m.fabric)),A.flat.push(n(M,L,N,0,L/2,0,ce,m.fabric));for(let e of[-1,1]){O.iron.push(r(`iron`,z*2,.1,re,0,L+te/2,e*R/2,x,e*ne,0,0,C()*2)),O.flat.push(n(z*2+.05,.14,.09,0,L-.03,e*R,15790057,m.paint));let t=s(z*2-.3,re*(S?.15:.3),.26,C);t.rotateX(e*ne);let a=oe(S?.085:.16,.08);t.translate(0,a.y,e*a.z),O.flat.push(i(t,h,m.snow));for(let t of[-1,1])O.flat.push(n(.1,.2,re+.05,t*z,L+te/2+ie*.02,e*R/2+e*ae*.02,S?15790057:x,m.paint,e*ne))}O.flat.push(n(z*2,.14,.34,0,B+.06,0,S?10951715:x,m.paint)),k.flat.push(p(R,z,te+.05,L,le,m.paint)),A.flat.push(p(R,z,te,L,le,m.fabric));let V=1/g.wood;for(let e of[-1,1]){let t=e*(M/2+.01),n=[[[t,L,-R],[t,L,R],[t,B,0]],[[t,F,-ee],[t,F,ee],[t,L,R]],[[t,F,-ee],[t,L,R],[t,L,-R]]];for(let[t,r,a]of n)O.wood.push(i(e>0?o(t,a,r,V):o(t,r,a,V),se)),k.flat.push(i(e>0?o(t,a,r):o(t,r,a),ce,m.fabric));let r=e*(M/2+.03),a=e*Math.PI/2,s=()=>C()<.7?.55+C()*.4:.015,c=(e,t,n=1.1,i=1.25)=>f(O,k,null,n,i,r,e,t,a,s(),ue.outer,ue.frame);if(S){for(let e of[-2.4,2.4])c(F+1.45,e);for(let e of[-2.1,2.1])c(L+1.6,e);c(L+4.7,0),c(L+7.6,0,.9,1.05)}else c(L+1.5,0,1.5,1.2),c(L+4.05,0,1,1.05)}if(S){let r=Math.atan2(R-ee,I),i=Math.hypot(I,R-ee);for(let e of[-1,1]){let t=F+I/2,a=e*(ee+(R-ee)/2+.03);O.flat.push(n(M-1.1,i-.3,.05,0,t,a,2240575,[m.glass[0],m.glass[1],.7],e*r)),k.flat.push(n(M-1.1,i-.3,.05,0,t,a,2240575,[m.glass[0],m.glass[1],.7],e*r));for(let o=-M/2+.55;o<=M/2-.5;o+=1.72)O.flat.push(n(.1,i,.12,o,t,a+e*.03,16053230,m.paint,e*r));O.flat.push(n(M-1,.1,.16,0,F+.14,e*(ee+.08),16053230,m.paint))}let o=Math.max(3,Math.floor(M/6.5));for(let t of[-1,1]){let n=l();for(let t=0;t<o;t++)hl(e,n.flat,-M/2+(t+.5)/o*M,L+te*.14,L,R,te,1.05,2.3,le);t<0&&e.transformParts(n,new u().makeRotationY(Math.PI)),fl(O,n)}let s=(e,t,r,i,a)=>{let o=oe((r+i)/2,.075);return n(t-e,.03,(i-r)*re,(e+t)/2,o.y,P*o.z,a,m.paint,P*ne)},d=P>0?-z+.05:M*.08,f=P>0?-M*.08:z-.05;for(let e of[O,k,A])e.flat.push(s(d,f,.67,.985,16119282)),e.flat.push(s(d,f,.36,.67,2250677));if(w){let e=Math.min(13,M*.34),t=(P>0?1:-1)*M*.24,n=oe(.66,.1),r=()=>{let r=c(e,e/2,w,0,0,0);return r.rotateX(ne-Math.PI/2),r.translate(P>0?t:-t,n.y,n.z),P<0&&r.rotateY(Math.PI),r};O.atlas.push(r()),k.atlas.push(r())}let p=l(),h=R+.05;p.flat.push(n(2.3,2.3,.1,0,F+1.15,h,16053230,m.paint)),p.flat.push(n(1.9,2.1,.06,0,F+1.07,h+.07,2240575,[m.glass[0],m.glass[1],.85])),p.flat.push(n(.07,2.1,.08,0,F+1.07,h+.1,16053230,m.paint)),p.flat.push(n(3.3,.1,1.6,0,F+2.5,h+.65,15790057,m.paint,.12)),p.flat.push(a(.05,.05,2.5,-1.5,F+1.25,h+1.3,14276559,m.paint,`y`,6)),p.flat.push(a(.05,.05,2.5,1.5,F+1.25,h+1.3,14276559,m.paint,`y`,6)),T&&p.atlas.push(c(2.9,1.45,T,0,F+3.2,h+.09)),ml(e,p.flat,5.2,Math.max(0,t.localGround(P*5.2,P*(h+1.2))),h+1.2,0,C),ml(e,p.flat,-5.2,Math.max(0,t.localGround(-P*5.2,P*(h+1.2))),h+1.2,0,C),P<0&&e.transformParts(p,new u().makeRotationY(Math.PI)),fl(O,p)}else{let e=M/2+.06;O.flat.push(n(.06,2.05,1.05,e,F+1.03,1.55,8014888,m.paint)),O.flat.push(n(1.1,.09,2,e+.46,F+2.3,1.55,15526367,m.paint))}let de=[O,k,A];return j||pl(e,de),de}function xl(e,{w:t,d:n,fullH:r,wallH:i,rng:a}){let{surf:o,box:s,tbox:c,newParts:l,flatOf:u,addWindow:d,PBR:f,SNOW:p}=e,m=l(),h=l(),g=l(),_=t>=n,v=_?t:n,y=(_?n:t)/2,b=Math.max(.35,r-i+.2),x=(e,t,n,r,i,a)=>{let s=new De(e,e,t,16,1,!0,n,r);return s.rotateZ(Math.PI/2),s.translate(0,b,0),o(s,i,a)},S=(e,t,n)=>{let r=new P(y-.02,16,0,Math.PI);return r.rotateY(e*Math.PI/2),r.translate(e*v/2,b,0),o(r,t,n)};m.concrete.push(c(`concrete`,v+.1,b,y*2+.1,0,b/2,0,9409174,0,0,0,a(),a())),m.flat.push(x(y,v+.16,0,Math.PI,7023400,f.paint)),m.flat.push(x(y+.1,v*.86,Math.PI*.2,Math.PI*.6,p,f.snow)),h.flat.push(x(y,v,0,Math.PI,7023400,f.fabric)),g.flat.push(s(v,b+y*.85,y*1.7,0,(b+y*.85)/2,0,7023400,f.fabric));let C=u(`wood`,tl);for(let e of[-1,1])m.flat.push(S(e,C,f.fabric)),h.flat.push(S(e,C,f.fabric)),m.flat.push(s(.05,1.95,.9,e*(v/2+.03),b+.98,-.75,3023128,f.paint)),d(m,h,null,.85,.55,e*(v/2+.04),b+1.5,.85,e*Math.PI/2,a()<.7?.8:.02,rl.log.outer,rl.log.frame);let w=[m,h,g];return _||pl(e,w),w}function Sl(e,{w:t,d:n,fullH:r,wallH:i}){let{cyl:a,box:o,surf:s,newParts:c,PBR:l,SNOW:u}=e,d=c(),f=c(),p=c(),m=Math.min(t,n)/2-.05,h=Math.max(.2,r-i+.12),g=15525592;d.flat.push(a(m+.06,m+.1,h,0,h/2,0,8350291,l.fabric,`y`,18)),d.flat.push(a(m,m,1.9,0,h+.95,0,g,l.fabric,`y`,18)),d.flat.push(a(m+.02,m+.02,.28,0,h+1.72,0,11741229,l.fabric,`y`,18)),d.flat.push(a(m+.03,m+.03,.07,0,h+1.5,0,14725690,l.fabric,`y`,18));let _=new Ae(m+.14,1.65,18,1,!0);_.translate(0,h+1.9+.82,0),d.flat.push(s(_,u,l.snow)),d.flat.push(a(.48,.5,.2,0,h+3.6,0,7031339,l.fabric,`y`,10)),d.flat.push(o(.95,1.65,.1,0,h+.82,m+.02,11023660,l.paint)),f.flat.push(a(m,m,h+1.9,0,(h+1.9)/2,0,g,l.fabric,`y`,10));let v=new Ae(m+.14,1.65,10);return v.translate(0,h+2.72,0),f.flat.push(s(v,u,l.snow)),p.flat.push(a(m,m,h+2.6,0,(h+2.6)/2,0,g,l.fabric,`y`,6)),[d,f,p]}function Cl(e,{w:t,d:n,fullH:r,wallH:i}){let{surf:a,cyl:o,box:s,newParts:c,PBR:l,SNOW:u}=e,d=c(),f=c(),p=c(),m=Math.min(t,n)/2-.05,h=Math.max(.3,r-i+.18),g=(e,t,n,r)=>{let i=new wt(m,e,t,0,Math.PI*2,0,Math.PI/2);return i.translate(0,h,0),a(i,n,r)};d.flat.push(o(m+.08,m+.12,h,0,h/2,0,7632763,l.fabric,`y`,18)),d.flat.push(g(16,6,14474971,l.fabric));let _=new wt(m+.07,16,3,0,Math.PI*2,0,Math.PI*.2);return _.translate(0,h,0),d.flat.push(a(_,u,l.snow)),d.flat.push(s(1,1.9,.12,0,h+.95,m-.1,4861210,l.paint)),d.flat.push(s(1.6,1,.1,0,h+2.45,m*.72,2240575,[l.glass[0],l.glass[1],.75],-.7)),f.flat.push(g(10,4,14474971,l.fabric)),p.flat.push(o(m*.7,m,h+m*.9,0,(h+m*.9)/2,0,14474971,l.fabric,`y`,6)),[d,f,p]}function wl(e,t){let{box:n,tbox:r,cyl:i,bar:a,softBox:o,newParts:s,flatOf:c,PBR:l,SNOW:d,V:f}=e,{w:p,d:m,ground:h,rng:g,open:_=`s`,tables:v=3,umbrellas:y=0,awning:b=!1,letters:x=``}=t,S=s(),C=s(),w=s(),T=-1/0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])T=Math.max(T,h(e*p/2,t*m/2));let E=T+.32,D=c(`wood`,nl);S.wood.push(r(`wood`,p,.14,m,0,E-.07,0,nl,0,0,0,g(),g(),!0)),C.flat.push(n(p,.16,m,0,E-.08,0,D,l.fabric)),w.flat.push(n(p,.2,m,0,E-.1,0,D,l.fabric));for(let e=-p/2+.2;e<=p/2-.19;e+=(p-.4)/Math.max(2,Math.round(p/3)))for(let t of[-m/2+.2,m/2-.2]){let r=h(e,t)-.25,i=E-.12-r;S.flat.push(n(.2,i,.2,e,r+i/2,t,6178352,l.fabric))}let O=1.05,k=(e,t,r,i)=>{let o=Math.hypot(r-e,i-t),s=Math.max(1,Math.round(o/1.7)),c=t=>e+(r-e)*t,u=e=>t+(i-t)*e;for(let e=0;e<=s;e++)S.flat.push(n(.06,O,.06,c(e/s),E+O/2,u(e/s),$c,l.dark));let d=-Math.atan2(i-t,r-e),p=(e+r)/2,m=(t+i)/2;for(let e of[E+O,E+.12])S.flat.push(n(o,.05,.05,p,e,m,$c,l.dark,0,d));for(let e=0;e<s;e++){let t=f(c(e/s),E+.14,u(e/s)),n=f(c((e+1)/s),E+O-.03,u((e+1)/s)),r=f(c(e/s),E+O-.03,u(e/s)),i=f(c((e+1)/s),E+.14,u((e+1)/s));S.flat.push(a(t,n,.018,$c,l.dark,4)),S.flat.push(a(r,i,.018,$c,l.dark,4))}C.flat.push(n(o,.07,.07,p,E+O,m,$c,l.dark,0,d))},A=p/2-.05,j=m/2-.05;_!==`n`&&k(-A,-j,A,-j),_!==`s`&&k(-A,j,A,j),_!==`e`&&k(A,-j,A,j),_!==`w`&&k(-A,-j,-A,j);let M=e=>-p/2+(e+.5)/v*p;for(let e=0;e<v;e++){let t=M(e),r=(e%2?.45:-.45)*(m/2-1.2);S.flat.push(n(1.7,.07,.78,t,E+.76,r,8015658,l.fabric)),S.flat.push(o(1.56,.05,.64,.02,t,E+.815,r,d,l.snow));for(let e of[-.62,.62])S.flat.push(n(.08,.74,.62,t+e,E+.37,r,6176546,l.fabric));for(let e of[-.68,.68]){S.flat.push(n(1.7,.06,.28,t,E+.44,r+e,8015658,l.fabric)),S.flat.push(n(1.5,.04,.22,t,E+.48,r+e,d,l.snow));for(let i of[-.62,.62])S.flat.push(n(.07,.42,.22,t+i,E+.21,r+e,6176546,l.fabric))}if(e<y){let n=e%2?15854816:13115946;S.flat.push(i(.035,.035,2.5,t,E+1.25,r,14276559,l.steel,`y`,6)),S.flat.push(i(.03,1.5,.52,t,E+2.32,r,n,l.fabric,`y`,8)),S.flat.push(i(.03,1.1,.3,t,E+2.5,r,d,l.snow,`y`,8)),C.flat.push(i(.03,1.5,.52,t,E+2.32,r,n,l.fabric,`y`,6))}}if(b){let e=E+2.65;S.iron.push(r(`iron`,p-.4,.07,m*.62,0,e,-m*.2,15854816,.11)),C.flat.push(n(p-.4,.08,m*.62,0,e,-m*.2,15328470,l.fabric,.11)),S.flat.push(n(p-.5,.1,m*.56,0,e+.1,-m*.2,d,l.snow,.11));for(let e=-p/2+.4;e<=p/2-.39;e+=(p-.8)/3)S.flat.push(n(.11,2.5,.11,e,E+1.25,m*.07,7230008,l.fabric))}if(x){let t=j-.32,n=s();yl(e,n.flat,x,0,E+.03,0,1.15,12002079);let r=new u().makeRotationY(Math.PI);e.transformParts(n,r),e.transformParts(n,new u().makeTranslation(0,0,t)),fl(S,n)}return[S,C,w]}function Tl(e,t,n,{doorX:r,doorZ:i,doorBase:a,depth:o,ground:s,roofHex:c,rng:l}){let{box:u,tbox:d,surf:f,bar:p,triGeo:m,snowSlab:h,flatOf:g,roofPrism:_,PBR:v,SNOW:y,V:b}=e,x=4.7,S=2.55,C=i+o,w=g(`wood`,tl);t.wood.push(d(`wood`,x,.13,o+.1,r,a-.06,i+o/2,nl,0,0,0,l(),l(),!0)),n.flat.push(u(x,.14,o,r,a-.07,i+o/2,w,v.fabric));for(let e of[-1,1]){let c=r+e*(x/2-.1),l=Math.min(a-.2,s(c,C))-.2;t.flat.push(u(.2,a+S-l,.2,c,(a+S+l)/2,C-.1,w,v.fabric)),t.flat.push(u(.2,S,.2,c,a+S/2,i+.12,w,v.fabric)),n.flat.push(u(.2,S,.2,c,a+S/2,C-.1,w,v.fabric));let d=r+e*1.05,f=a+.08,m=a+.98,h=C-.08;t.flat.push(u(Math.abs(c-d),.09,.09,(c+d)/2,m,h,w,v.fabric)),t.flat.push(p(b(d,f,h),b(c,m,h),.04,w,v.fabric,4)),t.flat.push(p(b(d,m,h),b(c,f,h),.04,w,v.fabric,4)),t.flat.push(u(.09,.09,o-.2,c,m,i+o/2,w,v.fabric)),t.flat.push(p(b(c,f,i+.2),b(c,m,C-.2),.04,w,v.fabric,4)),t.flat.push(p(b(c,m,i+.2),b(c,f,C-.2),.04,w,v.fabric,4))}let T=a+S,E=1.15,D=2.77,O=g(`iron`,c),k=()=>{let e=_(D,(o+.75)/2,E,T,O,v.paint);return e.rotateY(Math.PI/2),e.translate(r,0,i+(o+.75)/2-.2),e};t.flat.push(k()),n.flat.push(k());let A=[r-x/2,T,C+.02],j=[r+x/2,T,C+.02],M=[r,T+E-.05,C+.02];t.flat.push(f(m(A,j,M),w,v.fabric)),n.flat.push(f(m(A,j,M),w,v.fabric));let N=Math.atan2(E,D),P=Math.hypot(D,E);for(let e of[-1,1]){let n=h(o+.55,P*.86,.22,l);n.rotateX(e*N),n.rotateY(Math.PI/2),n.translate(r+e*D/2,T+E/2+.07,i+(o+.75)/2-.2),t.flat.push(f(n,y,v.snow))}}var El=null;function Dl(e){El=e||null}var Ol=e=>(El?.objects||[]).filter(t=>t.kind===e),kl=()=>Ol(`house`),Al=()=>Ol(`tree`),jl=()=>Ol(`lift`);function Ml(e){return Math.imul(e^1540483477,2654435761)>>>0||1}var Nl=.35,Pl=.6,Fl=.55,Il=1.8,Ll=.55,Rl=.1,zl=.5,Bl=1.1,Vl=.9;function Hl({x:e,z:t,w:n,d:r,angle:i}){let a=Math.cos(i),o=Math.sin(i),s=(n,r,i)=>({x:e+n*a-r*o,z:t+n*o+r*a,r:i}),c=Math.max(n,r),l=Math.min(n,r)/2,u=n>=r,d=c/2-l,f=[],p=Math.max(1,Math.ceil(d*2/(l*Pl)));for(let e=0;e<=p;e++){let t=d===0?0:-d+e*2*d/p;f.push(u?s(t,0,l+Nl):s(0,t,l+Nl))}let m=Math.min(Il,l*Fl),h=n/2-m*.8,g=r/2-m*.8;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(s(e*h,t*g,m));return Ul(f,n,r,s),f}function Ul(e,t,n,r){let i=t=>e.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<e.r+Ll-Rl),a=(t,n,a,o)=>{i(r(t,n,0))||e.push(r(t+a*Vl,n+o*Vl,Bl))};for(let e=-t/2;e<=t/2;e+=zl)a(e,-n/2,0,1),a(e,n/2,0,-1);for(let e=-n/2;e<=n/2;e+=zl)a(-t/2,e,1,0),a(t/2,e,-1,0)}function Wl(e,t,n,r,i){let a=Hl(n),o=-1/0;for(let e of a)o=Math.max(o,t(e.x,e.z));for(let t of a)e.push({x:t.x,y:o,z:t.z,r:t.r,h:i,kind:r});return a.length}function Gl(e,t,n){let r=0;for(let i of n){let n=Math.max(4,i.w),a=Math.max(4,i.d),o=2.9*Math.min(3,Math.max(1,i.levels||1)),s=Math.min(4.2,Math.min(n,a)*.42);r+=Wl(e,t,{x:i.x,z:i.z,w:n,d:a,angle:i.angle},`building part`,o+s)}return r}var Kl=5,ql=4,Jl=.2,Yl=.11,Xl=4,Zl=2200,Ql=1.55,$l=.8,eu=.2,tu=210,nu=1.5,ru=175,iu=.9,au=30,ou=56,su=6,cu=4,lu=48;function uu(e){let t=e.points;t[0][2]<t[t.length-1][2]&&(t=t.slice().reverse());let n=[],r=0;for(let e=0;e+1<t.length;e++){let[i,a]=t[e],[o,s]=t[e+1],c=Math.hypot(o-i,s-a);if(c<.001)continue;let l=r;for(;l<c;){let e=l/c;n.push({x:i+(o-i)*e,z:a+(s-a)*e,tx:(o-i)/c,tz:(s-a)/c}),l+=Kl}r=l-c}return n}function du(e){let t=new Map,n=(e,t)=>(e+4096)*8192+t+4096;for(let r of Ir(e)){let e=r.half+4,i=Math.floor((Math.min(r.ax,r.bx)-e)/lu),a=Math.floor((Math.max(r.ax,r.bx)+e)/lu),o=Math.floor((Math.min(r.az,r.bz)-e)/lu),s=Math.floor((Math.max(r.az,r.bz)+e)/lu);for(let e=i;e<=a;e++)for(let i=o;i<=s;i++){let a=n(e,i);t.has(a)||t.set(a,[]),t.get(a).push(r)}}return(e,r,i)=>{let a=t.get(n(Math.floor(e/lu),Math.floor(r/lu)));if(!a)return!1;for(let t of a){let n=t.bx-t.ax,a=t.bz-t.az,o=Math.max(0,Math.min(1,((e-t.ax)*n+(r-t.az)*a)/Math.max(1e-6,n*n+a*a)));if(Math.hypot(e-(t.ax+n*o),r-(t.az+a*o))<t.half+i)return!0}return!1}}function fu(e,t,n,r){let{surf:i,cyl:a,box:o,bar:s,newParts:c,PBR:l,V:u}=e,d=c(),f=c(),p=[],m=[],h=0;for(let e=0;e+1<r.length;e++){let[n,i]=[r[e],r[e+1]],c=t(n.x,n.z)+.04,g=t(i.x,i.z)+.04,_=Math.hypot(i.x-n.x,i.z-n.z);p.push(n.x,c,n.z,i.x,g,i.z,i.x,g+Ql,i.z,n.x,c,n.z,i.x,g+Ql,i.z,n.x,c+Ql,n.z);let[v,y,b]=[h/eu,(h+_)/eu,Ql/eu];m.push(v,0,y,0,y,b,v,0,y,b,v,b),h+=_,d.flat.push(a(.024,.03,1.8,n.x,c+Ql/2+.005,n.z,13183530,l.plastic,`y`,6)),d.flat.push(s(u(n.x,c+Ql,n.z),u(i.x,g+Ql,i.z),.012,13183530,l.plastic,4)),f.flat.push(o(.05,Ql,.05,n.x,c+Ql/2,n.z,13183530,l.plastic)),f.flat.push(s(u(n.x,c+Ql,n.z),u(i.x,g+Ql,i.z),.03,14231086,l.plastic,3))}let g=new T;g.setAttribute(`position`,new rt(p,3)),g.setAttribute(`uv`,new rt(m,2)),g.computeVertexNormals(),d.net.push(i(g,16777215,l.fabric));let _=r[r.length>>1];return n.add(_.x,t(_.x,_.z),_.z,[d,f,c()]),h}function pu(e,t,n){let{kit:r,groundAt:i,decorChunks:a,isClear:o,budget:s}=e,c=null,l=()=>{c&&c.length>=Xl&&s.net>0&&(s.net-=fu(r,i,a,c)),c=null},u=0;for(let e=ql;e+ql<t.length;e++){let r=t[e-ql],i=t[e+ql],a=r.tx*i.tz-r.tz*i.tx,s=Math.atan2(a,r.tx*i.tx+r.tz*i.tz),d=c?Yl:Jl,f=-Math.sign(s);if((Math.abs(s)<d||c&&f!==u)&&(l(),Math.abs(s)<Jl))continue;let p=t[e],m=n+$l,h=p.x-p.tz*f*m,g=p.z+p.tx*f*m;o(h,g,.3)?(u=f,(c??=[]).push({x:h,z:g})):l()}l()}function mu(e,t,n,r,i){let{kit:a,groundAt:o,decorChunks:s}=e,{box:c,cyl:l,atlasQuad:d,newParts:f,transformParts:p,PBR:m,SNOW:h,V:g}=a,_=r+nu,v=t.x-t.tz*n*_,y=t.z+t.tx*n*_;if(!e.isClear(v,y,.5))return!1;let b=o(v,y),x=f(),S=f();x.flat.push(l(.035,.045,1.9,0,.95,-.03,8818326,m.galv,`y`,6)),x.flat.push(c(.98,.52,.04,0,1.78,-.03,3422784,m.dark)),x.flat.push(c(.92,.05,.08,0,2.06,-.03,h,m.snow)),x.atlas.push(d(.9,.45,i,0,1.78,0)),S.flat.push(c(.07,1.9,.07,0,.95,-.03,8818326,m.galv)),S.atlas.push(d(.9,.45,i,0,1.78,0));let C=Math.atan2(-t.tx,-t.tz),w=new u().compose(g(v,b,y),new z().setFromAxisAngle(g(0,1,0),C),g(1,1,1));return p(x,w),p(S,w),s.add(v,b,y,[x,S,f()]),!0}function hu(e){let{cyl:t,box:n,bar:r,surf:i,newParts:a,PBR:o,V:s}=e,c=a(),l=a(),[d,f,p]=[15908884,2501168,8818326];c.flat.push(t(.055,.075,2.5,0,1.25,0,p,o.galv,`y`,8));for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.5;c.flat.push(r(s(0,1.05,0),s(Math.cos(t)*.95,-.06,Math.sin(t)*.95),.032,p,o.galv,5)),c.flat.push(n(.2,.05,.2,Math.cos(t)*.95,-.03,Math.sin(t)*.95,f,o.dark))}l.flat.push(n(.11,2.5,.11,0,1.25,0,p,o.galv));let m=a(),h=a();m.flat.push(t(.54,.54,.86,0,0,0,d,o.plastic,`z`,18)),m.flat.push(t(.47,.47,.02,0,0,-.44,f,o.dark,`z`,16)),m.flat.push(t(.47,.47,.02,0,0,.44,4869975,o.dark,`z`,16)),m.flat.push(i(new Ee(.55,.035,5,18).translate(0,0,-.43),14231086,o.plastic));for(let e=0;e<4;e++)m.flat.push(n(.92,.024,.02,0,0,-.46,7041143,o.steel,0,0,e*Math.PI/4));m.flat.push(t(.12,.12,.3,0,0,-.5,3422271,o.dark,`z`,8)),m.flat.push(n(.5,.34,.5,0,-.62,.1,3883080,o.dark)),h.flat.push(t(.54,.54,.86,0,0,0,d,o.plastic,`z`,8)),h.flat.push(t(.45,.45,.02,0,0,-.44,f,o.dark,`z`,8));let g=new u().compose(s(0,2.82,0),new z().setFromEuler(new Et(.42,0,0)),s(1,1,1));return e.transformParts(m,g),e.transformParts(h,g),c.flat.push(...m.flat),l.flat.push(...h.flat),[c,l,a()]}function gu(e,t,n,r){let{kit:i,groundAt:a,chunks:o,colliders:s,lifts:c,rng:l}=e,d=r+iu,f=t.x-t.tz*n*d,p=t.z+t.tx*n*d;if(!e.isClear(f,p,.4))return!1;for(let e of c)if(Math.hypot(e.base.x-f,e.base.z-p)<ou||Math.hypot(e.top.x-f,e.top.z-p)<ou)return!1;let m=a(f,p),h=Math.atan2(t.tz*n,-t.tx*n)+(l()-.5)*.5,g=hu(i),_=new u().compose(i.V(f,m,p),new z().setFromAxisAngle(i.V(0,1,0),h),i.V(1,1,1));return g.forEach(e=>i.transformParts(e,_)),o.add(f,m,p,g),s.push({x:f,y:m,z:p,r:.55,h:3.4,kind:`snow gun`}),!0}function _u(e){let{resort:t,rng:n,markerUv:r,distanceToLift:i}=e;if(!Pr)return{netMetres:0,markers:0,guns:0};let a=du(t.pistes),o=(t,n,r)=>a(t,n,r)||i(t,n)<su||e.inCorridor(t,n)?!1:!e.blockers.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+cu),s={net:Zl},c={...e,isClear:o,budget:s},l=0,u=0,d=t.pistes.filter(e=>e.groomed&&!Fr(e)&&Pr[String(e.id)]).sort((e,t)=>t.length-e.length);for(let e of d){let t=uu(e);if(t.length<10)continue;let i=Pr[String(e.id)]/2;pu(c,t,i);let a=e.name?r(e):null;if(a){let e=Math.round(tu/Kl);for(let n=Math.round(e*.4);n<t.length;n+=e)mu(c,t[n],n%2?1:-1,i,a)&&l++}if(e.length>260){let e=Math.round(ru/Kl);for(let r=Math.round(e*.5+n()*e*.5);r<t.length&&u<au;r+=e)gu(c,t[r],n()<.5?1:-1,i)&&u++}}return{netMetres:Math.round(Zl-s.net),markers:l,guns:u}}var vu=9.6,yu=[-2.6,2.6],bu=1.3,xu=1.6,Su=6,Cu=9,wu=14;function Tu(e,t,n,r){let{kit:i,chunks:a,groundAt:o,rng:s,spots:c}=e,{box:l,newParts:d,PBR:f}=i,p=d(),m=d(),h=o(t,n);ml(i,p.flat,t,h,n,r,s);let g=l(2.45,1.2,.16,0,.62,.08,7031339,f.fabric);g.applyMatrix4(new u().compose(new G(t,h,n),new z().setFromAxisAngle(new G(0,1,0),r),new G(1,1,1))),m.flat.push(g),a.add(t,h,n,[p,m,d()]),c.push({x:t,z:n,r:xu})}function Eu(e,t,n){for(let r of t){if(!r.isBase)continue;let t=Math.cos(r.yaw),i=Math.sin(r.yaw);for(let a of yu){let o=r.p.x+vu*t+a*i,s=r.p.z-vu*i+a*t;n(o,s)||Tu(e,o,s,r.yaw-Math.PI/2)}}}function Du(e,t){for(let n of t){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);for(let i of[-1,1]){let a=i*(n.w/2-1.6),o=-n.d/2-bu;Tu(e,n.x+a*t-o*r,n.z+a*r+o*t,-n.yaw+Math.PI)}}}function Ou(e,t){for(let n=0;n<Cu;n++){let r=n*Su,i=n===0?1:wu;for(let n=0;n<i;n++){let a=n/i*Math.PI*2,o=e[0]+Math.cos(a)*r,s=e[1]+Math.sin(a)*r;if(t(o,s))return[o,s]}}return null}var ku=8357259,Au=3817285,ju=13028304,Mu=2373709,Nu={radius:2.25,height:3,skirt:.75,band:.3,gap:.3},Pu={legX:1.7,legZ:-4.4},Fu=3.3,Iu=3.4,Lu=22,Ru=2.1,zu=5.2,Bu=2.3,Vu={w:2.7,d:2.7,h:2.3,legs:1.15,shedLegs:.28},Hu=4.75,Uu=9.05,Wu=[14146006,13225424,12035469,15000024,10463149],Gu=[6120553,7436156,5204826,8014390],Ku=.22,qu=1.6,Ju=3.6,Yu=e=>Number.parseInt(e.slice(1),16),Xu=(e,t)=>e[Math.floor(t*e.length)],Zu=e=>new j(e).multiplyScalar(Bu);function Qu(e,t,n,r){let{radius:i,height:a,skirt:o,band:s,gap:c}=Nu,l=t+c,u=[new Pt(i,0),new Pt(i,o)];for(let e=1;e<=r;e++){let t=e/r*(Math.PI/2),n=e===r?0:i*Math.cos(t)**.75;u.push(new Pt(n,o+(a-o)*Math.sin(t)))}let d=new Ze(u,n);return d.translate(0,l,0),[e.surf(d,ju,e.PBR.galv),e.cyl(i+.02,i+.02,s,0,l+s/2,0,Au,e.PBR.dark,`y`,n),e.cyl(i,i,.04,0,l,0,Au,e.PBR.dark,`y`,n)]}function $u(e,t,n,r){let{box:i,bar:a,tbox:o,PBR:s,V:c}=e,[l,u,d]=t,{legX:f,legZ:p}=Pu,m=n+Nu.gap+.42,h=-p+.9,g=p/2+.2;for(let e of[-1,1]){let t=e*f,n=r(t,p),h=n-.3;l.concrete.push(o(`concrete`,.95,.7,.95,t,n+.05,p,14870254)),l.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,ku,s.steel)),l.flat.push(a(c(t,m-.5,p),c(t,r(t,p-1.7)+.1,p-1.7),.09,ku,s.steel,8)),u.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,ku,s.steel)),d.flat.push(i(.4,m-h,.4,t,(m+h)/2,p,ku,s.steel))}let _=(r(-f,p)+r(f,p))/2+1.6;l.flat.push(i(f*2,.2,.2,0,_,p,ku,s.steel)),l.flat.push(i(f*2+.34,.46,.46,0,m,p,ku,s.steel)),l.flat.push(i(.9,.46,h,0,m,g,ku,s.steel)),l.flat.push(i(1,.6,1,0,n+.25,0,Au,s.steel)),l.flat.push(...Qu(e,n,32,10)),u.flat.push(i(f*2+.34,.46,.46,0,m,p,ku,s.steel)),u.flat.push(i(.9,.46,h,0,m,g,ku,s.steel)),u.flat.push(...Qu(e,n,18,5)),d.flat.push(i(f*2+.34,.5,.5,0,m,p,ku,s.steel)),d.flat.push(i(.9,.5,h,0,m,g,ku,s.steel)),d.flat.push(...Qu(e,n,10,3))}function ed(e,t,{cabX:n,color:r,roof:i,shed:a,nameUv:o,ground:s}){let{box:c,tbox:l,atlasQuad:u,flatOf:d,PBR:f}=e,[p,m,h]=t,g=Vu.w+(a?.5:0),_=Vu.d+(a?.3:0),v=Vu.h,y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[n+e*g/2,t*_/2]),b=y.map(([e,t])=>s(e,t)),x=Math.max(...b)+(a?Vu.shedLegs:Vu.legs),S=x+v/2,C=x+v+.14,w=-Math.sign(n),T=-w*.12,E=a?d(`iron`,r):r;y.forEach(([e,t],n)=>{let r=b[n]-.25;p.flat.push(c(.14,x-r,.14,e,(x+r)/2,t,ku,f.steel)),m.flat.push(c(.16,x-r,.16,e,(x+r)/2,t,ku,f.steel))}),p.flat.push(c(g+.16,.12,_+.16,n,x-.04,0,Au,f.dark)),a?p.iron.push(l(`iron`,g,v,_,n,S,0,Zu(r))):p.flat.push(c(g,v,_,n,S,0,r,f.paint));let D=[f.glass[0],f.glass[1],.8],O=n+w*(g/2+.02);p.flat.push(c(.05,1.08,_-.56,O,x+1.42,0,Au,f.dark)),p.flat.push(c(.06,.94,_-.72,O+w*.012,x+1.42,0,Mu,D)),p.flat.push(c(.05,1.9,.86,n-w*(g/2+.02),x+.97,.4,Au,f.paint)),p.flat.push(c(g+.5,.1,_+.5,n,C,0,i,f.paint,0,0,T)),o&&(p.flat.push(c(2.3,.56,.05,n,x+v-.42,_/2+.02,Au,f.dark)),p.atlas.push(u(2.2,.49,o,n,x+v-.42,_/2+.05))),m.flat.push(c(g,v,_,n,S,0,E,f.fabric)),m.flat.push(c(.05,.94,_-.72,O,x+1.42,0,Mu,D)),m.flat.push(c(g+.5,.14,_+.5,n,C,0,i,f.paint,0,0,T));let k=Math.min(...b)-.1;h.flat.push(c(g,x+v-k,_,n,(x+v+k)/2,0,E,f.fabric)),h.flat.push(c(g+.4,.2,_+.4,n,C,0,i,f.paint))}function td(e,t,n,{side:r,boardUv:i,ground:a}){if(!i)return;let{box:o,atlasQuad:s,PBR:c}=e,l=r*Hu;for(let e of[-.62,.62]){let n=a(l+e,9)-.15;t.flat.push(o(.07,3.5-n,.07,l+e,(3.5+n)/2,9,Au,c.dark))}t.flat.push(o(1.62,.78,.05,l,3.16,Uu,Au,c.dark)),t.atlas.push(s(1.5,.67,i,l,3.16,9.082)),n.atlas.push(s(1.5,.67,i,l,3.16,9.082))}var nd=()=>[[-Pu.legX,Pu.legZ],[Pu.legX,Pu.legZ]];function rd(e,t,n,r,i){let a=Math.hypot(t.x-e.x,t.z-e.z),o=(t.x-e.x)/a,s=(t.z-e.z)/a,c=Math.min(1.8,a*.011),l=r(e.x,e.z),u=Fu+i;for(let t=-3.4;t<=Math.min(Lu,a*.8);t+=1){let d=Math.max(0,t)/a;for(let a of[-3.4,-2.1,0,Ru,Iu]){let f=r(e.x+o*t-s*a,e.z+s*t+o*a);u=Math.max(u,(f+Fu+i+c*4*d*(1-d)-n*d)/(1-d)-l)}}return u}function id(e,t,n,r,i,a){let o=Math.hypot(n.x-e.x,n.z-e.z),s=(n.x-e.x)/o,c=(n.z-e.z)/o,l=Math.min(1.8,o*.011);for(let n=1;n<o;n+=2){let u=n/o,d=t+(r-t)*u-l*4*u*(1-u);for(let t of[-2.1,0,Ru])if(d-i(e.x+s*n-c*t,e.z+c*n+s*t)<a)return!1}return!0}function ad(e,t,n,r){let i=e.length-1;for(let[a,o,s]of[[0,1,2],[i,i-1,i-2]]){let i=e[a],c=e[o],l=e[s],u=n(c.x,c.z),d=n(l.x,l.z)+t[s],f=t[o];for(let e=zu;e<t[o];e+=.2)if(id(c,u+e,l,d,n,4.2)){f=e;break}t[o]=f,t[a]=Math.min(t[a],rd(i,c,u+f,n,r))}}function od(e,t){let n=[e.newParts(),e.newParts(),e.newParts()];return $u(e,n,t.ropeY,t.ground),ed(e,n,{...t,color:Yu(t.color),roof:Yu(t.roof)}),td(e,n[0],n[1],t),n}function sd(e,{w:t,d:n,wallH:r,fullH:i,rng:a,signUv:o,localGround:s}){let{box:c,tbox:l,roofPrism:u,atlasQuad:d,flatOf:f,newParts:p,PBR:m,SNOW:h}=e,g=p(),_=p(),v=p(),y=Xu(Wu,a()),b=Xu(Gu,a()),x=f(`iron`,y),S=Math.max(.35,i-r+.2),C=i-S,w=S+C/2;g.concrete.push(l(`concrete`,t+.12,S,n+.12,0,S/2,0,13620187)),g.iron.push(l(`iron`,t,C,n,0,w,0,Zu(y),0,0,0,a()*2,a()*2)),_.flat.push(c(t,i,n,0,i/2,0,x,m.fabric)),v.flat.push(c(t,i,n,0,i/2,0,x,m.fabric));let T=t>=n,E=T?n:t,D=T?t:n,O=Math.min(qu,E*Ku),k=E/2+.3,A=D/2+.3,j=e=>T?e:e.rotateY(Math.PI/2);g.flat.push(j(u(k,A,O,i,b,m.paint))),g.flat.push(j(u(k*.62,A*.97,O*.62,i+O*.38+.06,h,m.snow))),_.flat.push(j(u(k,A,O,i,b,m.paint))),v.flat.push(j(u(k,A,O,i,b,m.paint)));let M=s(0,n/2)>=s(0,-n/2)?1:-1,N=[m.glass[0],m.glass[1],.55],P=Math.max(1,Math.floor(t/Ju)),F=Math.floor(P/2);for(let e=0;e<P;e++){let r=-t/2+(e+.5)/P*t;e===F?g.flat.push(c(.92,2,.05,r,S+1,M*(n/2+.02),Au,m.paint)):g.flat.push(c(1.1,.9,.05,r,S+1.45,M*(n/2+.02),Mu,N))}if(o){let e=Math.min(i-.45,S+2.5),t=M*(n/2+.05);g.flat.push(c(2.3,.56,.05,0,e,M*(n/2+.025),Au,m.dark)),g.atlas.push(d(2.2,.49,o,0,e,t,M>0?0:Math.PI))}return[g,_,v]}var cd=.9,ld=.12,ud=.55,dd={w:.08,h:.32},fd={w:1.5,h:.55,d:1.1},pd=2500909,md=10134443,hd=8357259,gd=[2,8,24],_d=new G(0,1,0);function vd(e,t,n,r,i,a,o){let s=t.distanceTo(n),l=new c(r,i,s),d=new u().lookAt(n,t,_d);return d.setPosition((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2),l.applyMatrix4(d),e.surf(l,a,o)}function yd(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=Math.hypot(o,s),l=Math.max(1,Math.round(c/n)),u=-s/c,d=o/c,f=[];for(let t=0;t<=l;t++){let n=e[0]+o*t/l+u*i,c=e[1]+s*t/l+d*i;f.push(new G(n,a(n,c)+r,c))}return f}function bd(e,t,n,r,i,a,o){for(let s=0;s+1<n.length;s++)t.push(vd(e,n[s],n[s+1],r,i,a,o))}function xd(e,t,n){let{PBR:r}=e,i=[e.newParts(),e.newParts(),e.newParts()];return i.forEach((i,a)=>{let o=gd[a];if(bd(e,i.flat,yd(t.from,t.to,o,ld/2,0,n),cd,ld,pd,r.rubber),a===2)return;for(let a of[-.55,ud])bd(e,i.flat,yd(t.from,t.to,o,dd.h/2,a,n),dd.w,dd.h,md,r.steel);let s=t.to[0]-t.from[0],l=t.to[1]-t.from[1],u=Math.hypot(s,l);for(let[a,o]of[[t.from,-1],[t.to,1]]){let t=a[0]+s/u*o*(fd.d/2),d=a[1]+l/u*o*(fd.d/2),f=n(t,d)+fd.h/2,p=new c(fd.w,fd.h,fd.d);p.rotateY(Math.atan2(s,l)),p.translate(t,f,d),i.flat.push(e.surf(p,hd,r.steel))}}),i}var Sd=2.9,Cd=1.25,wd=4.2,Td=17,Ed=2.6,Dd=.34,Od=.08,kd=[-722,-1050],Ad=9,jd=12,Md=6,Nd=34,Pd=2.4,Fd=30,Id=5.4,Ld=5.9,Rd={novice:3120708,easy:1860824,intermediate:14231086,advanced:1382429,freeride:15764480},zd={novice:`ЗЕЛЁНАЯ`,easy:`СИНЯЯ`,intermediate:`КРАСНАЯ`,advanced:`ЧЁРНАЯ`,freeride:`ФРИРАЙД`},Bd=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096],Vd=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202],Hd=`./assets/resort/`,Ud={wood:1.35,iron:2.7,concrete:2.7},Wd={wood:[.6,.58,.53],iron:[.35,.35,.32],concrete:[.55,.52,.44]},Gd={wood:`planks`,iron:`iron`,concrete:`concrete`},X={paint:[.6,.08,0],steel:[.46,.3,0],dark:[.62,.18,0],galv:[.38,.38,0],rubber:[.92,0,0],snow:[.84,0,0],plastic:[.42,0,0],fabric:[.88,0,0],glass:[.1,.12,0],lens:[.24,.3,0]},Kd=16054267,qd=2.6,Jd=2.3,Yd=130,Xd=150,Zd=280,Qd=1700,$d=900,ef=95;function tf(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Z=(e,t,n)=>new G(e,t,n);function nf(e,t,n=X.paint,r=0){let i=e.index?e.toNonIndexed():e,a=t&&t.isColor?t:new j(t),o=i.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o);for(let e=0;e<o;e++)s[e*3]=a.r,s[e*3+1]=a.g,s[e*3+2]=a.b,c[e*3]=n[0],c[e*3+1]=n[1],c[e*3+2]=n[2],l[e]=r;return i.setAttribute(`color`,new xe(s,3)),i.setAttribute(`aPbr`,new xe(c,3)),i.setAttribute(`aMask`,new xe(l,1)),i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute(`uv`,new xe(new Float32Array(o*2),2)),i}function rf(e,t){let n=Wd[e],r=new j().setRGB(n[0],n[1],n[2],s).multiply(new j(t));return e===`iron`?r.multiplyScalar(Jd):r}var af=(e,t,n,r)=>((t||n||r)&&e.applyMatrix4(new u().makeRotationFromEuler(new Et(t,n,r))),e);function Q(e,t,n,r,i,a,o,s=X.paint,l=0,u=0,d=0,f=0){let p=af(new c(e,t,n),l,u,d);return p.translate(r,i,a),nf(p,o,s,f)}function of(e,t,n,r,i,a,o,s,c=X.paint,l=0,u=0){let d=af(new sc(e,t,n,1,Math.min(r,e/2,t/2,n/2)),l,0,0);return d.translate(i,a,o),nf(d,s,c,u)}function sf(e,t,n,r,i,a,o,s=X.paint,c=`y`,l=10,u=0,d=!1){let f=new De(e,t,n,l,1,d);return c===`x`&&f.rotateZ(Math.PI/2),c===`z`&&f.rotateX(Math.PI/2),f.translate(r,i,a),nf(f,o,s,u)}function cf(e,t,n,r,i=X.steel,a=6,o=0){let s=new G().subVectors(t,e),c=s.length(),l=new De(n,n,c,a);return l.applyQuaternion(new z().setFromUnitVectors(new G(0,1,0),s.normalize())),l.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),nf(l,r,i,o)}function lf(e,t,n,r,i,a=X.plastic,o=1,s=1,c=1,l=10,u=7,d=0){let f=new wt(e,l,u);return f.scale(o,s,c),f.translate(t,n,r),nf(f,i,a,d)}function uf(e,t,n,r,i,a,o,s,l=0,u=0,d=0,f=0,p=0,m=!1){let h=new c(t,n,r),g=h.attributes.uv,_=Ud[e],v=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t,r=g.getX(n)*v[e][0]/_+f,i=g.getY(n)*v[e][1]/_+p;m&&(e===2||e===3)?g.setXY(n,i,r):g.setXY(n,r,i)}return af(h,l,u,d),h.translate(i,a,o),nf(h,s,X.paint)}function df(e,t,n,r=0){let i=new T;return i.setAttribute(`position`,new rt([...e,...t,...n],3)),r&&i.setAttribute(`uv`,new rt([e[2]*r,e[1]*r,t[2]*r,t[1]*r,n[2]*r,n[1]*r],2)),i.computeVertexNormals(),i}function ff(e,t,n,r,i,a=X.snow){let o=[-t,r,-e],s=[t,r,-e],c=[t,r,e],l=[-t,r,e],u=[-t,r+n,0],d=[t,r+n,0],f=[l,c,d,l,d,u,s,o,u,s,u,d,c,s,d,o,l,u,o,s,c,o,c,l],p=new T;return p.setAttribute(`position`,new rt(f.flat(),3)),p.computeVertexNormals(),nf(p,i,a)}function pf(e,t,n,r){let i=Math.max(3,Math.min(14,Math.ceil(e/1.4))),a=Math.max(3,Math.min(6,Math.ceil(t/1.1))),o=[],s=[],c=(e,t)=>{let n=Math.max(0,Math.min(1,t/e));return n*n*(3-2*n)};for(let s=0;s<=a;s++)for(let l=0;l<=i;l++){let u=l/i,d=s/a,f=c(.42,Math.min(u,1-u)*e)*c(.3,Math.min(d,1-d)*t);o.push((u-.5)*e,n*f*(.8+r()*.32)-.02,(d-.5)*t)}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+1,a=n+i+1,o=a+1;s.push(n,a,r,r,a,o)}let l=new T;return l.setAttribute(`position`,new rt(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function mf(e,t,n,r,a,o,s=0){let c=new i(e,t),l=c.attributes.uv;for(let e=0;e<l.count;e++)l.setXY(e,n[0]+l.getX(e)*n[2],n[1]+l.getY(e)*n[3]);return s&&c.rotateY(s),c.translate(r,a,o),nf(c,16777215,X.plastic)}var hf=()=>({flat:[],wood:[],iron:[],concrete:[],atlas:[],net:[],banner:[]});function gf(e,t){for(let n of Object.values(e))for(let e of n)e.applyMatrix4(t);return e}function _f(e){let t={value:0},r={value:1},i=(t,n,r)=>{e(t);let i=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{i(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\nreflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * ${qd.toFixed(2)};`),r&&r(e)},t.customProgramCacheKey=()=>`karakol_resort_${n}_v1`,t},a=e=>{e.uniforms.uGlow=t,e.uniforms.uDay=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute vec3 aPbr;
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
        }`)},o=i(new g({vertexColors:!0}),`flat`,a),c=i(new g({vertexColors:!0}),`rope`,e=>{a(e),e.vertexShader=e.vertexShader.replace(`vPbr = aPbr;`,`vPbr = aPbr;
      #ifdef USE_INSTANCING
        float ropeDist = length((modelViewMatrix * instanceMatrix * vec4(position, 1.0)).xyz);
      #else
        float ropeDist = length((modelViewMatrix * vec4(position, 1.0)).xyz);
      #endif
      transformed += normal * clamp(ropeDist * 0.00036 - 0.03, 0.0, 0.11);`)}),l=i(new g({vertexColors:!0}),`tinted`,e=>{a(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute float aMask;
attribute vec3 aTintA;
attribute vec3 aTintB;
#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        if (aMask > 1.5) vColor.rgb *= aTintB;
        else if (aMask > 0.5) vColor.rgb *= aTintA;`)}),u=(e,t,r,i)=>{let a=new n(new Uint8Array([e,t,r,255]),1,1);return a.wrapS=Jt,a.wrapT=Jt,i&&(a.colorSpace=s),a.needsUpdate=!0,a},d=new ke,f=(e,t,n)=>{let r=Wd[e],a=i(new g({vertexColors:!0,roughness:t,metalness:n,map:u(r[0]*255,r[1]*255,r[2]*255,!0),normalMap:u(128,128,255,!1),normalScale:new Pt(.9,.9)}),`textured`,null);e===`iron`&&a.color.setScalar(Jd);let o=(t,n,r)=>d.load(`${Hd}${Gd[e]}_${n}.webp`,e=>{e.wrapS=Jt,e.wrapT=Jt,e.anisotropy=8,r&&(e.colorSpace=s),a[t].dispose(),a[t]=e});return o(`map`,`albedo`,!0),o(`normalMap`,`normal`,!1),a};return{glow:t,day:r,flat:o,rope:c,tinted:l,net:i(new g({map:(()=>{let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.strokeStyle=`#d9262e`,t.lineWidth=9,t.beginPath();for(let e=-128;e<=256;e+=64)t.moveTo(e,0),t.lineTo(e+128,128),t.moveTo(e+128,0),t.lineTo(e,128);t.stroke();let n=new ve(e);return n.colorSpace=s,n.wrapS=Jt,n.wrapT=Jt,n.anisotropy=4,n})(),alphaTest:.42,side:2,roughness:.8}),`net`,null),wood:f(`wood`,.82,0),iron:f(`iron`,.52,.22),concrete:f(`concrete`,.9,0),atlas:i(new g({roughness:.55}),`atlas`,null),banner:i(new g({roughness:.6}),`banner`,null)}}var vf=class{constructor(e){this.cell=e,this.cells=new Map,this.lods=[]}setDetailScale(e){for(let t of this.lods)for(let n of t.levels)n.baseDistance??=n.distance,n.distance=n.baseDistance*e}add(e,t,n,r){let i=`${Math.floor(e/this.cell)}:${Math.floor(n/this.cell)}`,a=this.cells.get(i);a||(a={sx:0,sy:0,sz:0,n:0,levels:[hf(),hf(),hf()]},this.cells.set(i,a)),a.sx+=e,a.sy+=t,a.sz+=n,a.n+=1,r.forEach((e,t)=>{for(let n of Object.keys(e))a.levels[t][n].push(...e[n])})}build(e,t){let n=0;for(let r of this.cells.values()){let i=r.sx/r.n,a=r.sy/r.n,o=r.sz/r.n,s=new et;s.position.set(i,a,o);let c=10,l=r.levels.map(e=>{let r=new kt;for(let s of Object.keys(e)){if(!e[s].length)continue;let l=rc(e[s]);for(let t of e[s])t.dispose();l.translate(-i,-a,-o),l.computeBoundingSphere(),c=Math.max(c,l.boundingSphere.center.length()+l.boundingSphere.radius),r.add(new Bt(l,t[s])),n+=1}return r});s.addLevel(l[0],0,.06),s.addLevel(l[1],130+c*.9,.06),s.addLevel(l[2],520+c,.06),e.add(s),this.lods.push(s)}return this.cells.clear(),n}},yf=class extends ne{constructor(e){super(),this.isLOD=!0,this.autoUpdate=!0,this.onCull=e}update(e){this.onCull(e)}},bf=class{constructor(e,t,n,r,i,a=!1){let o=t;this.tintA=null,this.tintB=null,a&&(this.tintA=new It(new Float32Array(r*3),3).setUsage(Nt),this.tintB=new It(new Float32Array(r*3),3).setUsage(Nt),o.setAttribute(`aTintA`,this.tintA),o.setAttribute(`aTintB`,this.tintB)),this.mesh=new xt(o,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Nt),this.mesh.count=0,this.mesh.visible=!1,this.capacity=r,this.n=0,e.add(this.mesh)}begin(){this.n=0}get full(){return this.n>=this.capacity}push(e,t,n){let r=this.n++;this.mesh.instanceMatrix.array.set(e,r*16),t&&(this.tintA.array[r*3]=t.r,this.tintA.array[r*3+1]=t.g,this.tintA.array[r*3+2]=t.b),n&&(this.tintB.array[r*3]=n.r,this.tintB.array[r*3+1]=n.g,this.tintB.array[r*3+2]=n.b)}end(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,!this.n)return;let t=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0};t(e.instanceMatrix,16),this.tintA&&(t(this.tintA,3),t(this.tintB,3))}},xf=class{constructor(e,t,n,r,i=24){this.items=t,this.levels=n.map((n,i)=>({max:n.max,pool:new bf(e,n.geo,n.mat,Math.max(1,n.capacity??t.length),`${r}_lod${i}`,!!n.tints)})),this.groups=[];for(let e=0;e<t.length;e+=i){let n=t.slice(e,e+i),r=new Yt;for(let e of n)r.expandByPoint(Z(e.x,e.y,e.z));let a=r.getBoundingSphere(new N),o=n.reduce((e,t)=>Math.max(e,t.r),0);this.groups.push({run:n,x:a.center.x,y:a.center.y,z:a.center.z,r:a.radius+o})}}update(e,t,n=null){for(let e of this.levels)e.pool.begin();let r=this.levels[this.levels.length-1];for(let i of this.groups)if(t(i.x,i.y,i.z,i.r))for(let a of i.run){if(n&&n(a)||!t(a.x,a.y,a.z,a.r))continue;let i=(a.x-e.x)**2+(a.y-e.y)**2+(a.z-e.z)**2;if(!(i>r.max*r.max)){for(let e of this.levels)if(i<=e.max*e.max&&!e.pool.full){e.pool.push(a.m,a.tint,a.tint);break}}}for(let e of this.levels)e.pool.end()}};function Sf(e,t=null){let n=t?.frame??2896443,r=t?.seat??(e===3?13116459:1920916),i=t?.hanger??(e===3?16106001:15761434),a=13028564,o=e*.29,s=o+.09,c=[];c.push(Q(.13,.15,.46,0,.03,0,2237996,X.dark)),c.push(cf(Z(0,0,0),Z(.2,-.14,0),.036,n,X.dark)),c.push(Q(.11,.17,.2,.2,-.17,0,2237996,X.dark));let l=new S([Z(.2,-.2,.01),Z(.2+(s-.2)*.45,-.62,.08),Z(s-.02,-1.25,.2),Z(s,-1.95,.3),Z(s,-2.55,.35),Z(s-.07,-2.82,.36),Z(s-.28,-2.9,.35),Z(0,-2.92,.35),Z(-s+.28,-2.9,.35),Z(-s+.07,-2.82,.36),Z(-s,-2.55,.35),Z(-s,-2.22,.345),Z(-s+.04,-2.13,.34)],!1,`catmullrom`,.35);c.push(nf(new Me(l,56,.042,9,!1),i,X.paint)),c.push(lf(.05,-s+.04,-2.13,.34,i,X.paint,1,1,1,8,5));for(let e of[-o*.55,o*.55])c.push(cf(Z(e,-2.76,.3),Z(e,-2.9,.35),.024,n,X.steel,6));c.push(sf(.034,.034,o*2+.1,0,-2.13,.34,n,X.steel,`x`,8)),c.push(sf(.03,.03,o*2+.06,0,-2.76,.28,n,X.steel,`x`,8)),c.push(sf(.026,.026,o*2+.06,0,-2.77,-.22,n,X.steel,`x`,8));for(let e of[-1,1]){let t=e*o;c.push(cf(Z(t,-2.13,.34),Z(t,-2.7,.33),.026,n,X.steel,7)),c.push(cf(Z(t,-2.7,.33),Z(t,-2.76,.26),.026,n,X.steel,7)),c.push(cf(Z(t,-2.76,.26),Z(t,-2.77,-.22),.026,n,X.steel,7)),c.push(cf(Z(t+e*.03,-2.17,.33),Z(t+e*.03,-2.24,-.37),.017,a,X.galv,12)),c.push(lf(.032,t+e*.03,-2.17,.33,n,X.dark,1,1,1,7,5)),c.push(lf(.0215,t+e*.03,-2.24,-.37,a,X.galv,1,1,1,14,10)),c.push(cf(Z(t+e*.03,-2.181,.25),Z(t+e*.03,-2.215,-.09),.026,1382429,X.rubber,12))}c.push(sf(.018,.018,o*2+.06,0,-2.24,-.37,a,X.galv,`x`,14));let u=e===3?[-o/3,o/3]:[0];for(let e of u)c.push(cf(Z(e,-2.24,-.37),Z(e,-3.28,-.44),.015,a,X.galv,12));c.push(sf(.02,.02,o*2-.04,0,-3.3,-.44,a,X.galv,`x`,8));for(let t=0;t<e;t++){let n=e===1?0:-o+o*2*(t+.5)/e,i=o*2/e-.035;c.push(of(i,.07,.5,.03,n,-2.72,.035,r,X.fabric)),c.push(of(i,.48,.07,.03,n,-2.43,.315,r,X.fabric,-.1)),c.push(Q(.2,.05,.11,n,-3.3,-.44,1382429,X.rubber))}c.push(Q(.34,.15,.012,0,-2.3,.372,15856629,X.plastic,-.1));let d=[Q(.1,.14,.34,.04,0,0,2237996,X.dark),cf(Z(.16,-.12,0),Z(s-.02,-1.25,.2),.05,i,X.paint,4),cf(Z(s-.02,-1.25,.2),Z(s,-2.55,.35),.05,i,X.paint,4),cf(Z(s,-2.55,.35),Z(s-.14,-2.88,.35),.05,i,X.paint,4),cf(Z(s-.14,-2.88,.35),Z(-s+.14,-2.88,.35),.05,i,X.paint,4),cf(Z(-s+.14,-2.88,.35),Z(-s,-2.55,.35),.05,i,X.paint,4),cf(Z(-s,-2.55,.35),Z(-s,-2.13,.34),.05,i,X.paint,4),Q(o*2+.08,.05,.06,0,-2.13,.34,n,X.steel),Q(o*2,.07,.52,0,-2.72,.04,r,X.fabric),Q(o*2,.5,.08,0,-2.44,.31,r,X.fabric,-.1),Q(o*2+.05,.03,.03,0,-2.24,-.37,a,X.galv),Q(o*2,.03,.07,0,-3.3,-.44,n,X.steel)];for(let e of[-1,1])d.push(Q(.035,.62,.035,e*o,-2.43,.33,n,X.steel)),d.push(Q(.026,.026,.72,e*(o+.03),-2.2,-.02,a,X.galv));d.push(Q(.022,1.05,.022,0,-2.76,-.4,a,X.galv));let f=[cf(Z(.16,-.1,0),Z(s,-1.3,.2),.07,i,X.paint,3),cf(Z(s,-1.3,.2),Z(s,-2.85,.35),.07,i,X.paint,3),Q(o*2,.07,.5,0,-2.72,.04,r,X.fabric),Q(o*2,.52,.08,0,-2.44,.31,r,X.fabric)];return[rc(c),rc(d),rc(f)]}var Cf=[`ski_helmet`,`ski_beanie`,`board`,`kid`];function wf(e){let t=[15320744,14265734,12881768][e===`kid`?0:e===`board`?2:1],n=e===`board`?3817287:1777188,r=[],i=new we(.19,.3,3,10);if(i.scale(1.08,1,.82),i.rotateX(-.08),i.translate(0,-2.34,.15),r.push(nf(i,16777215,X.fabric,1)),r.push(lf(.13,-.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(lf(.13,.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(sf(.085,.11,.09,0,-2.05,.13,16777215,X.fabric,`y`,10,1)),r.push(lf(.2,0,-2.6,.09,16777215,X.fabric,1.04,.62,1,10,6,2)),r.push(lf(.112,0,-1.91,.1,t,X.fabric,.92,1.08,1,10,7)),e===`ski_beanie`){let e=new wt(.128,10,5,0,Math.PI*2,0,Math.PI*.52);e.rotateX(.5),e.translate(0,-1.875,.115),r.push(nf(e,16777215,X.fabric,1));let t=new De(.126,.13,.05,10);t.rotateX(.5),t.translate(0,-1.872,.112),r.push(nf(t,15856629,X.fabric)),r.push(lf(.04,0,-1.76,.17,15856629,X.fabric,1,1,1,6,4))}else{let t=new wt(.142,12,6,0,Math.PI*2,0,Math.PI*.6);t.scale(1,.96,1.1),t.rotateX(.62),t.translate(0,-1.875,.125),r.push(nf(t,e===`board`?3120708:e===`kid`?15908884:15330543,X.plastic)),r.push(Q(.03,.012,.16,0,-1.75,.16,1777188,X.plastic,.62))}r.push(of(.205,.085,.05,.022,0,-1.895,-.012,1316636,X.plastic)),r.push(of(.175,.06,.02,.009,0,-1.895,-.04,e===`ski_beanie`?1871832:e===`board`?3129201:15764480,X.lens)),r.push(sf(.117,.117,.035,0,-1.895,.1,1316636,X.fabric,`y`,10,0,!0)),r.push(sf(.09,.098,.07,0,-2,.08,2831426,X.fabric,`y`,9));for(let t of[-1,1]){let i=Z(t*.215,-2.17,.14),a=Z(t*.3,-2.42,.02),o=Z(t*.26,-2.25,-.32);r.push(cf(i,a,.066,16777215,X.fabric,7,1)),r.push(cf(a,o,.056,16777215,X.fabric,7,1)),r.push(lf(.066,a.x,a.y,a.z,16777215,X.fabric,1,1,1,7,4,1)),r.push(lf(.062,o.x,o.y-.005,o.z-.02,1513758,X.fabric,1,.85,1.25,7,5));let s=Z(t*.105,-2.63,.05),c=Z(t*.12,-2.64,-.33),l=Z(t*.125,-3.1,-.42);if(r.push(cf(s,c,.09,16777215,X.fabric,8,2)),r.push(lf(.092,c.x,c.y,c.z,16777215,X.fabric,1,1,1,8,5,2)),r.push(cf(c,l,.076,16777215,X.fabric,8,2)),r.push(of(.125,.2,.2,.04,t*.125,-3.16,-.43,n,X.plastic)),r.push(of(.12,.075,.33,.03,t*.125,-3.255,-.49,n,X.plastic)),r.push(Q(.128,.018,.04,t*.125,-3.15,-.43,11384253,X.galv)),e!==`board`){let n=e===`kid`?1860824:14231086;r.push(Q(.085,.022,1.3,t*.125,-3.305,-.58,n,X.plastic)),r.push(Q(.08,.018,.26,t*.125,-3.272,-1.34,n,X.plastic,.42)),r.push(Q(.08,.018,.14,t*.125,-3.285,.13,n,X.plastic,-.3)),r.push(Q(.095,.05,.3,t*.125,-3.285,-.49,2830392,X.dark)),r.push(cf(Z(t*.33,-2.22,-.33),Z(t*.37,-3.32,.12),.009,11384253,X.galv,5)),r.push(sf(.05,.05,.012,t*.365,-3.2,.07,1382429,X.rubber,`y`,7))}}if(e===`board`){let e=new sc(.29,.022,1.52,1,.01);e.rotateX(-.12),e.rotateY(.14),e.translate(.02,-3.325,-.62),r.push(nf(e,7358696,X.plastic)),r.push(Q(.27,.03,.09,.02,-3.3,-.3,1316636,X.dark)),r.push(Q(.27,.03,.09,0,-3.34,-.86,1316636,X.dark))}e===`ski_beanie`&&(r.push(of(.31,.42,.16,.05,0,-2.3,.33,2831426,X.fabric)),r.push(of(.24,.16,.05,.02,0,-2.38,.42,15227148,X.fabric)));let a=rc(r);return e===`kid`&&(a.translate(0,2.685,-.05),a.scale(.8,.8,.8),a.translate(0,-2.685,.05)),a}function Tf(e){let t=[],n=new we(.2,.32,1,6);n.scale(1.05,1,.82),n.translate(0,-2.33,.14),t.push(nf(n,16777215,X.fabric,1)),t.push(lf(.14,0,-1.89,.1,e?3120708:15330543,X.plastic,1,1,1.05,7,4)),t.push(Q(.2,.07,.05,0,-1.9,-.035,15764480,X.lens));for(let n of[-1,1])t.push(cf(Z(n*.22,-2.17,.14),Z(n*.27,-2.28,-.3),.06,16777215,X.fabric,4,1)),t.push(cf(Z(n*.11,-2.63,.05),Z(n*.12,-2.64,-.33),.09,16777215,X.fabric,4,2)),t.push(cf(Z(n*.12,-2.64,-.33),Z(n*.125,-3.14,-.42),.075,16777215,X.fabric,4,2)),t.push(Q(.12,.16,.3,n*.125,-3.21,-.47,1777188,X.plastic)),e||t.push(Q(.085,.022,1.55,n*.125,-3.305,-.62,14231086,X.plastic));return e&&t.push(Q(.29,.024,1.5,.02,-3.32,-.62,7358696,X.plastic,-.12,.14)),rc(t)}function Ef(){return rc([Q(.4,.62,.34,0,-2.34,.14,16777215,X.fabric,0,0,0,1),Q(.22,.24,.24,0,-1.92,.1,2106668,X.plastic),Q(.34,.16,.48,0,-2.66,-.12,16777215,X.fabric,0,0,0,2),Q(.3,.56,.14,0,-3,-.38,16777215,X.fabric,0,0,0,2)])}function Df(e=13183530){let t=wd*.5,n=(e,n)=>{let r=new Ee(t,.12,n,e);return r.rotateX(Math.PI/2),r},r=[nf(n(48,8),e,X.paint)],i=new Ee(t,.062,6,48);i.rotateX(Math.PI/2),i.scale(1.016,1.5,1.016),r.push(nf(i,1382429,X.rubber)),r.push(sf(.46,.46,.5,0,0,0,2830392,X.dark,`y`,18)),r.push(sf(.3,.3,.72,0,0,0,8818326,X.steel,`y`,14));for(let t=0;t<8;t++){let n=t/8*Math.PI*2,i=Math.cos(n),a=Math.sin(n);r.push(cf(Z(i*.4,.12,a*.4),Z(i*2.02,.03,a*2.02),.05,e,X.paint,6)),r.push(cf(Z(i*.4,-.12,a*.4),Z(i*2.02,-.03,a*2.02),.05,e,X.paint,6))}let a=[nf(n(20,4),e,X.paint),sf(.42,.42,.5,0,0,0,2830392,X.dark,`y`,8)];for(let n=0;n<4;n++){let r=n/4*Math.PI;a.push(cf(Z(Math.cos(r)*-2.1,0,Math.sin(r)*-2.1),Z(Math.cos(r)*t,0,Math.sin(r)*t),.06,e,X.paint,3))}return[rc(r),rc(a)]}function Of(e,t,n,r=!1,i=!1){let a=9146518,o=2830392,s=[];s.push(sf(r?.6:.98,r?.62:1.08,.7,0,-.1,0,10328720,X.fabric,`y`,16)),s.push(sf(.58,.6,.06,0,.27,0,o,X.dark,`y`,16));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;s.push(sf(.03,.03,.1,Math.cos(t)*.5,.32,Math.sin(t)*.5,11384253,X.galv,`y`,6))}i||(s.push(sf(.6,.62,2.3,0,1.4,0,15227148,X.fabric,`y`,16)),s.push(sf(.612,.622,.3,0,2,0,15856629,X.fabric,`y`,16)),s.push(sf(.612,.622,.3,0,.9,0,15856629,X.fabric,`y`,16)));let c=e+.46,l=e=>.42-.15*e/c;s.push(sf(l(c),l(0),c,0,c/2,0,a,X.steel,`y`,14));for(let e=5.5;e<c-1;e+=5.5)s.push(sf(l(e)+.045,l(e)+.045,.05,0,e,0,o,X.dark,`y`,14));let d=.42;if(!i){for(let e of[-1,1]){s.push(Q(.035,c-1.1,.035,e*.17,1.1+(c-1.1)/2,d,11384253,X.galv));for(let t=3;t<c;t+=3)s.push(Q(.03,.03,.21999999999999997,e*.17,t,.31,o,X.dark))}for(let e=2.6;e<c-.2;e+=.32)s.push(Q(.34,.018,.022,0,e,d,11384253,X.galv))}let f=new u().makeTranslation(0,e,0),p=[],m=4.32;p.push(Q(m,.3,.34,0,.62,0,a,X.steel)),p.push(Q(4.36,.03,.38,0,.785,0,o,X.dark)),p.push(Q(.62,.72,.52,0,.28,0,a,X.steel));for(let e of[-1,1])p.push(cf(Z(e*.28,-.02,0),Z(e*1.15,.47,0),.05,a,X.steel,6));if(!i){p.push(Q(4.220000000000001,.03,.46,0,.42,.42,8818326,X.galv));for(let e=-1.9;e<=1.91;e+=.95)p.push(Q(.025,.72,.025,e,.78,.64,15908884,X.paint)),p.push(Q(.025,.025,.28,e,.42,.28,o,X.dark));p.push(Q(4.220000000000001,.025,.025,0,1.13,.64,15908884,X.paint)),p.push(Q(4.220000000000001,.02,.02,0,.8,.64,15908884,X.paint))}p.push(of(m*(.7+n()*.25),.09,.3,.04,(n()-.5)*.3,.84,0,Kd,X.snow));let h=.17;for(let e of[-1,1]){let n=e*wd*.5,r=[];r.push(Q(.05,.1,2.2,n-e*.09,-.19,0,4870750,X.steel)),r.push(Q(.05,.1,2.2,n+e*.09,-.19,0,4870750,X.steel)),r.push(sf(.05,.05,.26,n,-.19,0,o,X.dark,`x`,8));for(let e of[-.84,-.28,.28,.84])r.push(sf(h,h,.075,n,-.185,e,1382429,X.rubber,`x`,14)),r.push(sf(h*.68,h*.68,.095,n,-.185,e,11384253,X.galv,`x`,10)),r.push(sf(.028,.028,.24,n,-.185,e,o,X.dark,`x`,6));let i=new u().makeRotationX(-t);for(let e of r)e.translate(-n,0,0),e.applyMatrix4(i),e.translate(n,0,0),p.push(e);p.push(Q(.09,.9,.16,n-e*.17,.2,0,a,X.steel)),p.push(Q(.26,.09,.16,n-e*.08,-.2,0,a,X.steel))}for(let e of p)e.applyMatrix4(f),s.push(e);return rc(s)}function kf(){let e=new De(.28,.42,1,7,1,!0);return e.translate(0,.5,0),rc([nf(e,9146518,X.steel)])}function Af(){let e=[Q(4.32,.32,.36,0,.62,0,9146518,X.steel),Q(.6,.72,.5,0,.28,0,9146518,X.steel),Q(wd*.8,.09,.3,0,.82,0,Kd,X.snow)];for(let t of[-1,1])e.push(Q(.2,.26,2.1,t*wd*.5,-.17,0,2830392,X.dark)),e.push(Q(.09,.8,.16,t*(wd*.5-.17),.2,0,9146518,X.steel));return rc(e)}function jf(e,t,n,r,i,a,o){let s=hf(),c=hf(),l=hf(),u=e?1859512:13183530,d=5660781,f=2830392,p=15908884,m=(e,t,n,r)=>Math.min(o(e-n,t-r),o(e+n,t-r),o(e+n,t+r),o(e-n,t+r),o(e,t)),h=m(0,0,.58,1.7)-.3,g=.65-h;s.concrete.push(uf(`concrete`,1.16,g,3.4,0,h+g/2,0,14870254)),s.flat.push(sf(.46,.56,4.55,0,2.875,0,d,X.steel,`y`,16));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push(cf(Z(e*.4,.62,t*1.45),Z(e*.28,2.9,t*.38),.075,d,X.steel,8)),s.flat.push(Q(.3,.05,.34,e*.4,.66,t*1.45,f,X.dark));for(let e=1.7;e<4.8;e+=1.4)s.flat.push(sf(.56,.56,.05,0,e,0,4541784,X.dark,`y`,16));s.flat.push(sf(.34,.34,1.3,0,5.82,0,8818326,X.steel,`y`,14));let _=6.82;s.iron.push(uf(`iron`,3.3,1.34,5,0,_,0,u,0,0,0,a()*2)),s.flat.push(Q(3.42,.09,5.12,0,6.140000000000001,0,f,X.dark)),s.flat.push(Q(3.42,.09,5.12,0,7.5,0,f,X.dark));for(let e of[-1,1]){s.flat.push(Q(.03,.5,1.4,e*1.665,_,1.1,1780797,X.dark));for(let t=0;t<5;t++)s.flat.push(Q(.035,.04,1.3,e*1.672,6.640000000000001+t*.09,1.1,8818326,X.galv))}let v=3.95,y=[-3.4,4.3];for(let e of[-1,1]){for(let t of y){let n=o(e*v,t),r=7.5;s.concrete.push(uf(`concrete`,.62,.5,.62,e*v,n+.02,t,14870254)),s.flat.push(Q(.24,r-n+.1,.24,e*v,(r+n-.1)/2,t,d,X.steel)),s.flat.push(cf(Z(e*v,6.75,t),Z(e*1.65,7.45,t),.07,d,X.steel,6))}s.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}for(let e of y)s.flat.push(Q(v*2,.26,.2,0,7.5,e,d,X.steel));let b=4.5,x=.24,S=10.6,C=.45,w=7.640000000000001,T=Math.tan(x)*b,E=b/Math.cos(x);for(let e of[-1,1]){let t=e*b/2,n=w+T/2;s.iron.push(uf(`iron`,E,.1,S,t,n,C,u,0,0,-e*x,0,0,!0)),s.flat.push(Q(.1,.34,10.66,e*4.52,7.580000000000001,C,f,X.dark));let r=pf(E*.96,10.4,.36,a);r.rotateZ(-e*x),r.translate(t-e*.02+Math.sin(e*x)*.05,n+.06,C),s.flat.push(nf(r,Kd,X.snow)),c.flat.push(Q(E,.14,S,t,n,C,rf(`iron`,u),X.paint,0,0,-e*x)),c.flat.push(Q(E*.96,.16,10.4,t,n+.11,C,Kd,X.snow,0,0,-e*x)),l.flat.push(Q(E,.3,S,t,n+.05,C,Kd,X.snow,0,0,-e*x))}s.flat.push(of(.6,.2,10.299999999999999,.08,0,w+T+.09,C,Kd,X.snow));for(let e of[-1,1]){let t=C+e*S/2;s.flat.push(Q(9.2,.3,.09,0,7.61,t,f,X.dark));let n=rf(`iron`,u),r=[-4.5,w,t],i=[b,w,t],a=[0,w+T,t],o=e>0?df(r,i,a):df(i,r,a);s.flat.push(nf(o,n,X.paint)),c.flat.push(nf(o.clone(),n,X.paint));for(let e of[-1,1])s.flat.push(Q(E+.1,.2,.09,e*b/2,w+T/2+.03,t,u,X.paint,0,0,-e*x))}let D=r.get(`lift:${i}`);D&&(s.flat.push(Q(4.5,1.12,.1,0,7.76,5.779999999999999,f,X.dark)),s.atlas.push(mf(4.3,.96,D,0,7.76,5.84)),c.atlas.push(mf(4.3,.96,D,0,7.76,5.84)));let O=t*v,k=[.6,3.2,5.8,8.4,11,13.6];k.forEach((e,t)=>{let n=o(O,e);if(s.flat.push(Q(.05,1.2,.05,O,n+.5,e,p,X.paint)),!t)return;let r=k[t-1],i=o(O,r);s.flat.push(cf(Z(O,i+1.06,r),Z(O,n+1.06,e),.026,p,X.paint,6)),s.flat.push(cf(Z(O,i+.6,r),Z(O,n+.6,e),.018,p,X.paint,5)),c.flat.push(cf(Z(O,i+1.06,r),Z(O,n+1.06,e),.04,p,X.paint,3))});let A=r.get(e?`ПОСАДКА`:`ВЫСАДКА`);if(A){let e=t*4.75;for(let t of[-.62,.62]){let n=o(e+t,9)-.15;s.flat.push(Q(.07,3.5-n,.07,e+t,(3.5+n)/2,9,f,X.dark))}s.flat.push(Q(1.62,.78,.05,e,3.16,9.05,f,X.dark)),s.atlas.push(mf(1.5,.67,A,e,3.16,9.082)),c.atlas.push(mf(1.5,.67,A,e,3.16,9.082))}s.flat.push(Q(.2,.46,.14,t*v,3.2,y[1]+.2,1316636,X.dark)),s.flat.push(lf(.05,t*v,3.34,y[1]+.28,14231086,X.plastic,1,1,1,6,4)),s.flat.push(nf(new wt(.05,6,4).translate(t*v,3.16,y[1]+.28),3120708,[.15,0,.8]));let j=2.8,M=3.3,N=2.42,P=-Math.sign(n),F=e?13149564:11832936,I=m(n,0,1.5,1.75)-.25;s.concrete.push(uf(`concrete`,3,.35-I,3.5,n,(.35+I)/2,0,14475496)),s.wood.push(uf(`wood`,j,N,M,n,1.53,0,F,0,0,0,a()*2,a()));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push(Q(.14,N,.14,n+e*j/2,1.53,t*M/2,6047280,X.fabric));let L=(e,t,n,r,i,a,o)=>Q(e,t,n,r,i,a,2373709,[X.glass[0],X.glass[1],o]),ee=n+P*1.4149999999999998;s.flat.push(Q(.05,1.28,2.62,ee,1.82,0,2830392,X.dark)),s.flat.push(L(.06,1.12,2.46,ee+P*.012,1.82,0,.9));for(let e of[-.82,0,.82])s.flat.push(Q(.075,1.12,.05,ee+P*.018,1.82,e,2830392,X.dark));s.flat.push(Q(.2,.05,2.74,ee+P*.06,1.15,0,15330543,X.paint)),s.flat.push(Q(1.3,.92,.05,n,1.9,1.67,2830392,X.dark)),s.flat.push(L(1.16,.8,.06,n,1.9,1.68,.7)),s.flat.push(Q(.05,1.95,.92,n-P*1.4149999999999998,1.3,.5,4008991,X.paint)),s.flat.push(lf(.035,n-P*1.45,1.3,.2,11384253,X.galv,1,1,1,6,4));let R=-P*.17;s.iron.push(uf(`iron`,3.5,.08,4,n,2.9799999999999995,0,u,0,0,R,0,0,!0));let z=pf(3.3499999999999996,3.8499999999999996,.3,a);z.rotateZ(R),z.translate(n,3.0299999999999994,0),s.flat.push(nf(z,Kd,X.snow)),s.flat.push(sf(.075,.075,1.25,n-P*.7,3.4299999999999997,-.8,4804695,X.steel,`y`,8)),s.flat.push(sf(.13,.09,.09,n-P*.7,4.06,-.8,3422784,X.steel,`y`,8)),c.flat.push(Q(1.16,.65-h,3.2,0,(.65+h)/2,0,rf(`concrete`,14870254),X.fabric)),c.flat.push(sf(.48,.56,4.9,0,2.75,0,d,X.steel,`y`,8)),c.flat.push(Q(3.3,1.34,5,0,_,0,rf(`iron`,u),X.paint));for(let e of[-1,1]){for(let t of y){let n=o(e*v,t)-.1;c.flat.push(Q(.24,7.5-n,.24,e*v,(7.5+n)/2,t,d,X.steel))}c.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}c.flat.push(Q(j,2.7399999999999998-I,M,n,(2.7399999999999998+I)/2,0,rf(`wood`,F),X.fabric)),c.flat.push(L(.05,1.12,2.46,ee,1.82,0,.9)),c.flat.push(Q(3.5,.26,4,n,3.0199999999999996,0,Kd,X.snow,0,0,R)),l.flat.push(Q(1,6-h,1,0,(6+h)/2,0,d,X.steel)),l.flat.push(Q(3.3,1.3,5,0,_,0,rf(`iron`,u),X.paint));for(let e of[-1,1]){let t=m(e*v,.45,.15,4)-.1;l.flat.push(Q(.3,7.5-t,8,e*v,(7.5+t)/2,.45,4870750,X.steel))}return l.flat.push(Q(j,2.87-I,M,n,(2.87+I)/2,0,rf(`wood`,F),X.fabric)),l.flat.push(Q(3.3,.3,3.8,n,3.0799999999999996,0,Kd,X.snow)),[s,c,l]}function Mf(){let e=14231086,t=2040617,n=8818326,r=hf(),i=hf(),a=hf(),o=r.flat;o.push(of(2.56,.86,3.5,.12,0,1.2,-.15,e,X.paint)),o.push(of(2.3,.5,1.3,.1,0,1.82,1.02,e,X.paint));for(let e=0;e<6;e++)o.push(Q(1.7,.025,.06,0,2.08,.62+e*.16,2830392,X.dark));o.push(Q(2.58,.07,3.54,0,.92,-.15,15856629,X.paint)),o.push(of(2.08,1.14,1.82,.14,0,2.2,-.62,e,X.paint));let s=[X.glass[0],X.glass[1],.1];o.push(Q(1.86,.66,.05,0,2.34,-1.53,1780797,s,-.14));for(let e of[-1,1])o.push(Q(.05,.62,1.46,e*1.03,2.34,-.62,1780797,s));o.push(Q(1.8,.56,.05,0,2.34,.3,1780797,s)),o.push(Q(.05,.66,.05,0,2.34,-1.54,t,X.dark)),o.push(of(2.14,.08,1.9,.03,0,2.8,-.62,t,X.dark)),o.push(of(1.86,.14,1.66,.06,0,2.9,-.62,Kd,X.snow)),o.push(Q(1.5,.08,.12,0,2.98,-1.32,t,X.dark));for(let e of[-.56,-.19,.19,.56])o.push(Q(.26,.11,.05,e,2.98,-1.39,16774358,[.15,0,.5]));o.push(sf(.09,.11,.16,.7,3.06,.05,16755021,[.15,0,.7],`y`,10));for(let e of[-1,1]){let n=e*1.54;o.push(of(.92,.84,4.3,.34,n,.43,-.05,t,X.rubber));for(let e=-2.1;e<=2.05;e+=.26)o.push(Q(.96,.05,.07,n,.015,e,3422784,X.dark));for(let e=-1.9;e<=1.91;e+=.27)o.push(Q(.96,.045,.07,n,.86,e,3422784,X.dark));for(let t of[-1.62,-.82,-.02,.78,1.58])o.push(sf(.3,.3,.05,n+e*.47,.42,t,4804695,X.steel,`x`,14));o.push(Q(.18,.08,3.6,e*1.32,.98,-.1,15856629,X.paint))}o.push(Q(4.36,.78,.09,0,.62,-2.72,15330543,X.steel,.16)),o.push(Q(4.4,.08,.3,0,.26,-2.78,8818326,X.galv)),o.push(Q(4.36,.06,.16,0,1.03,-2.62,15764480,X.paint)),o.push(of(4.1,.12,.24,.05,0,1.1,-2.6,Kd,X.snow));for(let e of[-1,1])o.push(cf(Z(e*.9,.78,-1.75),Z(e*1.15,.72,-2.62),.075,n,X.steel,8)),o.push(cf(Z(e*.55,1.42,-1.7),Z(e*.8,1,-2.6),.05,13554906,X.galv,8));o.push(sf(.34,.34,3.5,0,.42,2.72,3422784,X.dark,`x`,14)),o.push(Q(3.6,.3,.75,0,.72,2.7,e,X.paint)),o.push(Q(3.72,.06,.85,0,.9,2.7,15856629,X.paint)),o.push(Q(3.56,.03,.7,0,.14,3.2,8818326,X.galv,-.12)),o.push(cf(Z(0,.9,1.62),Z(0,.85,2.4),.09,n,X.steel,8));let c=i.flat;c.push(Q(2.56,.86,3.5,0,1.2,-.15,e,X.paint)),c.push(Q(2.3,.5,1.3,0,1.82,1.02,e,X.paint)),c.push(Q(2.08,1.14,1.82,0,2.2,-.62,e,X.paint)),c.push(Q(2.12,.62,1.86,0,2.34,-.62,1780797,s)),c.push(Q(1.9,.18,1.7,0,2.86,-.62,Kd,X.snow)),c.push(Q(4.36,.78,.1,0,.62,-2.72,15330543,X.steel,.16)),c.push(Q(3.6,.62,.9,0,.56,2.72,3422784,X.dark));for(let e of[-1,1])c.push(Q(.92,.84,4.3,e*1.54,.43,-.05,t,X.rubber));return a.flat.push(Q(3.9,1.3,4.3,0,.75,-.05,e,X.paint)),a.flat.push(Q(2.08,1,1.8,0,2.2,-.6,8006190,X.paint)),a.flat.push(Q(4.3,.8,.12,0,.62,-2.7,15330543,X.steel)),[r,i,a]}function Nf(e,t,n,r,i,a,o,s,c,l,d=4008991,f=15196628){let p=new u().compose(Z(a,o,s),new z().setFromAxisAngle(Z(0,1,0),c),Z(1,1,1)),m=[X.glass[0],X.glass[1],l],h=(e,t)=>{t.applyMatrix4(p),e.push(t)};h(e.flat,Q(r+.16,i+.16,.05,0,0,.01,d,X.paint)),h(e.flat,Q(r,i,.05,0,0,.035,2240575,m)),h(e.flat,Q(r+.1,.07,.07,0,i/2+.01,.06,f,X.paint)),h(e.flat,Q(r+.1,.07,.07,0,-i/2-.01,.06,f,X.paint)),h(e.flat,Q(.07,i,.07,-r/2-.01,0,.06,f,X.paint)),h(e.flat,Q(.07,i,.07,r/2+.01,0,.06,f,X.paint)),h(e.flat,Q(.045,i,.05,0,0,.065,f,X.paint)),h(e.flat,Q(r,.04,.05,0,i*.14,.065,f,X.paint)),h(e.flat,Q(r+.3,.05,.2,0,-i/2-.07,.1,14209733,X.paint)),h(e.flat,of(r+.24,.07,.17,.03,0,-i/2-.015,.11,Kd,X.snow)),h(t.flat,Q(r+.16,i+.16,.05,0,0,.01,f,X.paint)),h(t.flat,Q(r,i,.05,0,0,.04,2240575,m)),n&&h(n.flat,Q(r,i,.05,0,0,.03,2240575,m))}function Pf({w:e,d:t,wallH:n,fullH:r,rise:i,levels:a,style:o,tint:s,roofTint:c,rng:l,signUv:d,localGround:f,look:p=null,dormers:m=!1,awning:h=!1,rack:g=!1}){let _=hf(),v=hf(),y=hf(),b=o===`iron`?`iron`:`wood`,x=rf(b,s),S=Math.max(.55,r-n+.42),C=r-S,w=S+C/2,T=p?.trim??4863268,E=p?.plinth??13620187,D=p?.outer??4008991,O=p?.frame??15196628;_.concrete.push(uf(`concrete`,e+.18,S,t+.18,0,S/2,0,E,0,0,0,l()*2,l())),_[b].push(uf(b,e,C,t,0,w,0,s,0,0,0,l()*3,l()*3)),v.flat.push(Q(e+.1,S,t+.1,0,S/2,0,rf(`concrete`,E),X.fabric)),v.flat.push(Q(e,C,t,0,w,0,x,X.fabric)),y.flat.push(Q(e,r,t,0,r/2,0,x,X.fabric));for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])_.flat.push(Q(.2,C,.2,n*e/2,w,r*t/2,T,X.fabric));_.flat.push(Q(e+.1,.14,t+.1,0,r-.07,0,T,X.fabric)),_.flat.push(Q(e+.06,.07,t+.06,0,S+.02,0,T,X.fabric));for(let i=1;i<a;i++)_.flat.push(Q(e+.08,.09,t+.08,0,r-n+i*2.9,0,T,X.fabric));let k=Math.max(1,Math.floor(e/3.2)),A=Math.floor(k/2),j=f(0,t/2)>=f(0,-t/2)?1:-1,M=-e/2+(A+.5)/k*e,N=e>=t,P=N?t:e,F=N?e:t,I=P/2+.55,L=F/2+.45,ee=Math.atan2(i,I),R=Math.hypot(I,i),z=hf(),te=hf(),B=hf(),ne=p?.snow??.9,re=p?.roofFar?rf(`iron`,c):Kd,ie=p?.roofFar?X.paint:X.snow;for(let e of[-1,1]){let t=e*ee,n=e*I/2,a=r+i/2,o=Math.cos(ee),s=e*Math.sin(ee);z.iron.push(uf(`iron`,L*2,.09,R,0,a+o*.05,n+s*.05,c,t,0,0,l()*2));let u=pf(L*2-.2,R*ne,.3+l()*.14,l);u.rotateX(t);let d=(.98-ne)/2*R;u.translate(0,a+o*.1+Math.sin(ee)*d,n+s*.1-e*Math.cos(ee)*d),z.flat.push(nf(u,Kd,X.snow)),z.flat.push(Q(L*2+.06,.2,.07,0,r-.06,e*I,T,X.fabric)),z.flat.push(sf(.065,.065,L*2,0,r-.05,e*(I+.08),8818326,X.galv,`x`,6));for(let e of[-1,1])z.flat.push(Q(.09,.22,R+.05,e*L,a+o*.01,n+s*.01,T,X.fabric,t));z.flat.push(Q(L*2,.04,.6,0,r-.01,e*(I-.3),7034688,X.fabric));let f=Math.floor(L*1.1);for(let t=0;t<f;t++){if(l()>.55)continue;let t=.16+l()*.34,n=new Ae(.028+l()*.02,t,4);n.rotateX(Math.PI);let i=(l()-.5)*L*1.9;N&&e===j&&Math.abs(i-M)<2.3||(n.translate(i,r-.12-t/2,e*(I+.09)),z.flat.push(nf(n,14675707,[.18,.05,0])))}}z.flat.push(of(L*2-.15,.2,.52,.08,0,r+i+.1,0,Kd,X.snow)),te.flat.push(ff(I,L,i+.16,r+.04,re,ie)),te.flat.push(Q(L*2+.05,.16,I*2+.05,0,r-.05,0,rf(`iron`,c),X.paint)),B.flat.push(ff(I,L,i+.1,r,re,ie));let ae=1/Ud.wood,oe=F/2,se=P/2;for(let e of[-1,1]){let t=e*oe,n=[t,r,-se],a=[t,r,se],o=[t,r+i,0],c=e>0?df(n,o,a,ae):df(n,a,o,ae);z.wood.push(nf(c,s)),te.flat.push(nf(e>0?df(n,o,a):df(n,a,o),x,X.fabric))}let ce=(l()<.5?-1:1)*F*(.16+l()*.16),le=(l()<.5?-1:1)*Math.min(.8,P*.12),ue=r+i*(1-Math.abs(le)/I)-.3,V=1.25+l()*.4;if(o===`iron`?(z.flat.push(sf(.11,.11,V,ce,ue+V/2,le,4804695,X.steel,`y`,8)),z.flat.push(sf(.2,.13,.12,ce,ue+V+.04,le,3422784,X.steel,`y`,8))):(z.concrete.push(uf(`concrete`,.62,V,.62,ce,ue+V/2,le,11048070)),z.flat.push(Q(.74,.07,.74,ce,ue+V+.02,le,7300186,X.fabric)),z.flat.push(sf(.11,.11,.22,ce,ue+V+.15,le,3817287,X.steel,`y`,8)),z.flat.push(of(.56,.08,.56,.03,ce,ue+V+.09,le,Kd,X.snow))),te.flat.push(Q(.6,V,.6,ce,ue+V/2,le,rf(`concrete`,11048070),X.fabric)),m){let e=rf(`iron`,c),t=Math.max(2,Math.floor(F/3.4));for(let n of[-1,1]){let a=hf();for(let n=0;n<t;n++)hl(Ff,a.flat,-F/2+(n+.5)/t*F,r+i*.12,r,I,i,.82,i*.56,e);n<0&&gf(a,new u().makeRotationY(Math.PI)),z.flat.push(...a.flat)}}if(!N){let e=new u().makeRotationY(Math.PI/2);gf(z,e),gf(te,e),gf(B,e)}for(let e of Object.keys(z))_[e].push(...z[e]);for(let e of Object.keys(te))v[e].push(...te[e]);for(let e of Object.keys(B))y[e].push(...B[e]);let de=e=>r-n+1.55+e*2.9,fe=()=>l()<.72?.55+l()*.45:.015;for(let n=0;n<k;n++){let r=-e/2+(n+.5)/k*e;for(let e of[-1,1])for(let i=0;i<a;i++)(e!==j||i!==0||n!==A)&&Nf(_,v,y,1.12,1.26,r,de(i),e*(t/2+.005),e>0?0:Math.PI,fe(),D,O)}let pe=Math.floor(t/4);for(let n=0;n<pe;n++){let r=-t/2+(n+.5)/pe*t;for(let t of[-1,1])for(let n=0;n<a;n++)Nf(_,v,null,.95,1.1,t*(e/2+.005),de(n),r,t*Math.PI/2,fe(),D,O)}if(h){let i=e>=t,a=i?e:t,o=(i?t:e)/2,s=r-n+2.9+.12;for(let e of[-1,1]){let t=uf(`iron`,a+.5,.07,1.25,0,s,e*(o+.5),c,e*.42),n=Q(a+.55,.09,.06,0,s-.27,e*(o+1.08),15790057,X.paint),r=Q(a+.5,.08,1.25,0,s,e*(o+.5),rf(`iron`,c),X.paint,e*.42);if(!i){let e=new u().makeRotationY(Math.PI/2);t.applyMatrix4(e),n.applyMatrix4(e),r.applyMatrix4(e)}_.iron.push(t),_.flat.push(n),v.flat.push(r)}}let me=(e,t,n)=>{S-f(e,t)>1.45&&Nf(_,v,null,.86,.46,e,S-.56,t,n,l()<.4?.5:.015)};for(let n=0;n<k;n++){let r=-e/2+(n+.5)/k*e;me(r,t/2+.095,0),me(r,-t/2-.095,Math.PI)}for(let n=0;n<pe;n++){let r=-t/2+(n+.5)/pe*t;me(e/2+.095,r,Math.PI/2),me(-e/2-.095,r,-Math.PI/2)}let H=hf(),he=hf(),ge=M*j,_e=S,U=t/2;H.flat.push(Q(1.32,2.2,.06,ge,_e+1.1,U+.02,15196628,X.paint)),H.flat.push(Q(1.12,2.08,.07,ge,_e+1.05,U+.04,5911328,X.paint)),H.flat.push(Q(.7,.62,.02,ge,_e+1.56,U+.08,2240575,[X.glass[0],X.glass[1],.85])),H.flat.push(lf(.05,ge+.42,_e+1.02,U+.1,13554906,X.galv,1,1,1,6,4));let ve=p?.porch?2.1:0,ye=Math.min(_e-.08,f(M,j*(t/2+1+ve))),be=_e-ye,xe=Math.max(1,Math.min(16,Math.round(be/.19))),Se=be/xe;for(let e=0;e<xe;e++){let t=_e-e*Se,n=t-ye+.35;H.concrete.push(uf(`concrete`,1.9,n,.34,ge,t-n/2,U+ve+.2+e*.3,14870254))}let Ce=U+ve+.2+xe*.3;if(xe>3)for(let e of[-1,1]){let t=ge+e*.92;H.flat.push(cf(Z(t,_e+.95,U+ve+.15),Z(t,ye+.95,Ce),.024,3422784,X.steel,6)),H.flat.push(Q(.04,.96,.04,t,ye+.48,Ce,3422784,X.steel))}let we=_e+2.5;if(p?.porch)Tl(Ff,H,he,{doorX:ge,doorZ:U,doorBase:_e,depth:ve,ground:(e,t)=>f(j*e,j*t),roofHex:c,rng:l});else{H.iron.push(uf(`iron`,2.5,.07,1.7,ge,we,U+.78,c,.2));let e=pf(2.36,1.56,.24,l);e.rotateX(.2),e.translate(ge,we+.05,U+.78),H.flat.push(nf(e,Kd,X.snow));let n=Math.min(_e,f(M,j*(t/2+1.45)))-.1;for(let e of[-1,1])H.flat.push(Q(.13,we-n,.13,ge+e*1.08,(we+n)/2,U+1.45,6047280,X.fabric))}if(H.flat.push(Q(.16,.26,.12,ge+.86,_e+2.12,U+.08,2830392,X.dark)),H.flat.push(Q(.1,.17,.03,ge+.86,_e+2.12,U+.15,16769709,[.15,0,1])),he.flat.push(Q(1.2,2.1,.08,ge,_e+1.05,U+.03,5911328,X.paint)),p?.porch||he.flat.push(Q(2.5,.2,1.6,ge,we,U+.75,Kd,X.snow,.2)),he.flat.push(Q(1.9,be+.2,xe*.3,ge,_e-(be+.2)/2,U+ve+.05+xe*.3/2,rf(`concrete`,14870254),X.fabric)),d){let t=p?.porch?Math.min(2.3,e*.4):Math.min(3.4,e*.5),n=p?.porch?_e+2.86:Math.min(we+.62,r-.42),i=U+ve+(p?.porch?.12:.05);H.flat.push(Q(t+.16,.86,.09,ge,n,i,4008991,X.fabric)),H.atlas.push(mf(t,.72,d,ge,n,i+.055)),he.atlas.push(mf(t,.72,d,ge,n,i+.05))}if(g){let e=ge+(ge>0?-3.3:3.3),n=Math.max(0,f(j*e,j*(t/2+1.1)));ml(Ff,H.flat,e,n,U+1.1,0,l)}if(j<0){let e=new u().makeRotationY(Math.PI);gf(H,e),gf(he,e)}for(let e of Object.keys(H))_[e].push(...H[e]);for(let e of Object.keys(he))v[e].push(...he[e]);return[_,v,y]}var Ff={box:Q,softBox:of,cyl:sf,bar:cf,ball:lf,tbox:uf,surf:nf,triGeo:df,roofPrism:ff,snowSlab:pf,atlasQuad:mf,newParts:hf,transformParts:gf,flatOf:rf,addWindow:Nf,addSkiRack:ml,PBR:X,SNOW:Kd,V:Z,TILE:Ud},If=e=>`#${e.toString(16).padStart(6,`0`)}`;function Lf(e,t,n,r,i=`bold`){let a=r;do e.font=`${i} ${a}px system-ui, -apple-system, 'Segoe UI', sans-serif`,a-=2;while(e.measureText(t).width>n&&a>12)}function Rf(e,t,n,r,i,a,o){let s=If(Rd[t.difficulty]??Rd.easy);e.fillStyle=`#f8f9fa`,e.fillRect(r,i,a,o),e.fillStyle=s,e.fillRect(r,i,132,o),e.fillRect(r,i+o-10,a,10),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(r+66,i+80,50,0,Math.PI*2),e.fill(),e.fillStyle=s,e.font=`bold 62px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+66,i+83),e.fillStyle=`#ffffff`,e.font=`bold 19px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(zd[t.difficulty]??`ТРАССА`,r+66,i+158),e.fillStyle=`#14181f`,Lf(e,t.name,a-156,46),e.fillText(t.name,r+258,i+70),e.fillStyle=`#495057`,e.font=`26px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(`${Math.round(t.length)} м · −${Math.round(t.drop)} м`,r+258,i+134)}function zf(e,t,n,r,i,a,o){e.fillStyle=If(Rd[t.difficulty]??Rd.easy),e.fillRect(r,i,a,o),e.fillStyle=`#ffffff`,e.font=`bold 124px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+96,i+o/2+6),Lf(e,t.name.toUpperCase(),a-200,40),e.fillText(t.name.toUpperCase(),r+268,i+o/2+2)}function Bf(e,t,n){let r=[...il,[`ПОСАДКА`,`#1c64d8`],[`ВЫСАДКА`,`#d9262e`]],i=e.slice(0,48),a=i.length*2+t.length+r.length+n.length,o=Math.ceil(a/4),c=document.createElement(`canvas`);c.width=1536,c.height=o*192;let l=c.getContext(`2d`),u=new Map,d=0,f=e=>{let t=d++,n=t%4*384,r=Math.floor(t/4)*192;return u.set(e,[t%4/4+.5/c.width,1-(Math.floor(t/4)+1)/o+.5/c.height,1/4-1/c.width,1/o-1/c.height]),[n,r]};l.textAlign=`center`,l.textBaseline=`middle`,i.forEach((e,t)=>{let[n,r]=f(e);Rf(l,e,t+1,n,r,384,192);let[i,a]=f(`marker:${e.name}`);zf(l,e,t+1,i,a,384,192)});for(let e of t){let[t,n]=f(`lift:${e.id}`);l.fillStyle=`#12263f`,l.fillRect(t,n,384,192),l.fillStyle=`#f2c014`,l.fillRect(t,n,384,9),l.fillRect(t,n+192-9,384,9),l.fillStyle=`#ffffff`,Lf(l,e.name.toUpperCase(),354,44),l.fillText(e.name.toUpperCase(),t+192,n+74),l.fillStyle=`#ffd98a`,l.font=`bold 32px system-ui, -apple-system, 'Segoe UI', sans-serif`,l.fillText(`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м`,t+192,n+138)}for(let[e,t,n]of r){let[r,i]=f(e);l.fillStyle=t,l.fillRect(r,i,384,192),n||(l.strokeStyle=`rgba(255,255,255,0.85)`,l.lineWidth=6,l.strokeRect(r+10,i+10,364,172)),l.fillStyle=`#ffffff`,Lf(l,e,328,74),l.fillText(e,r+192,i+96+3)}for(let e of n){let[t,n]=f(`house:${e}`);l.fillStyle=`#1f3a5f`,l.fillRect(t,n,384,192),l.strokeStyle=`#e9ecef`,l.lineWidth=8,l.strokeRect(t+12,n+12,360,168),l.fillStyle=`#ffffff`,Lf(l,e,324,82),l.fillText(e,t+192,n+96+3)}let p=new ve(c);return p.colorSpace=s,p.anisotropy=8,{tex:p,uvs:u}}function Vf(){let e=document.createElement(`canvas`);e.width=2048,e.height=384;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,384);n.addColorStop(0,`#d32f2f`),n.addColorStop(1,`#a51d1d`),t.fillStyle=n,t.fillRect(0,0,2048,384),t.fillStyle=`rgba(255,255,255,0.1)`,t.beginPath(),t.moveTo(0,384);for(let[e,n]of[[0,300],[180,190],[310,262],[520,110],[700,240],[860,170],[1040,268],[1230,120],[1420,250],[1600,150],[1790,262],[1920,200],[2048,280]])t.lineTo(e,n);t.lineTo(2048,384),t.closePath(),t.fill(),t.fillStyle=`#f2c014`,t.fillRect(0,0,2048,18),t.fillRect(0,366,2048,18),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`rgba(70,8,8,0.55)`,t.font=`900 208px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillText(K.name.toUpperCase(),1030,158),t.fillStyle=`#ffffff`,t.fillText(K.name.toUpperCase(),1024,150),t.font=`600 48px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillStyle=`#ffe9b0`,t.fillText(K.bannerLine,1024,316);let r=new ve(e);return r.colorSpace=s,r.anisotropy=8,r}var Hf=class{constructor(e,t){let n=.5,r=[],i=new G,a=(e,t,n,r)=>{let i=new G().lerpVectors(e,t,n);return i.y-=r*4*n*(1-n),i};for(let t=0;t<e.length-1;t++){let n=e[t],i=e[t+1],o=Math.hypot(i.x-n.x,i.z-n.z),s=Math.min(1.8,o*.011),c=Math.max(3,Math.ceil(o/4));for(let e=0;e<c;e++)r.push(a(n,i,e/c,s))}r.push(e[e.length-1].clone()),this.centerline=r;let o=(e,t)=>e.map((n,r)=>{let a=e[Math.max(0,r-2)],o=e[Math.min(e.length-1,r+2)];return i.set(o.x-a.x,0,o.z-a.z).normalize(),new G(n.x-i.z*t*wd*.5,n.y,n.z+i.x*t*wd*.5)}),s=o(r,1),c=o(r,-1).reverse();this.upLine=s,this.downLine=c;let l=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new G(e.x+Math.cos(n)*wd*.5,e.y,e.z+Math.sin(n)*wd*.5))}return r},u=l(r[r.length-1],s[s.length-1],c[0]),d=l(r[0],c[c.length-1],s[0]),f=[...s,...u,...c,...d,s[0].clone()],p=0,m=[0];for(let e=1;e<f.length;e++)p+=f[e].distanceTo(f[e-1]),m.push(p);let h=0;for(let e=1;e<s.length;e++)h+=s[e].distanceTo(s[e-1]);this.length=p,this.upLength=h,this.ds=n,this.count=Math.floor(p/n),this.samples=new Float32Array(this.count*3);let g=0;for(let e=0;e<this.count;e++){let t=e*n;for(;g<m.length-2&&m[g+1]<t;)g++;let r=(t-m[g])/Math.max(1e-6,m[g+1]-m[g]);this.samples[e*3]=f[g].x+(f[g+1].x-f[g].x)*r,this.samples[e*3+1]=f[g].y+(f[g+1].y-f[g].y)*r,this.samples[e*3+2]=f[g].z+(f[g+1].z-f[g].z)*r}}at(e,t){let n=(e%this.length+this.length)%this.length/this.ds,r=Math.floor(n)%this.count,i=(r+1)%this.count,a=n-Math.floor(n),o=this.samples;return t.set(o[r*3]+(o[i*3]-o[r*3])*a,o[r*3+1]+(o[i*3+1]-o[r*3+1])*a,o[r*3+2]+(o[i*3+2]-o[r*3+2])*a),t}};function Uf(e,{markWorldOpaque:t,colliders:n,shadows:r}){let i=e.meta.resort,a=new kt;a.name=`karakol_resort`;let o=tf(2344),s=tf(90417),c=new ne,l=_f(t),d=new vf(240),f=(t,n)=>e.sampleHeight(t,n),p=(t,n,i,a,s,c,l=o)=>{let u=e.sampleTerrain(t,n);r.push({x:t,y:u.y,z:n,nx:u.nx,ny:u.ny,nz:u.nz,radius:i,height:a,opacity:s,kind:c,seed:l()})},m=[],h=[],g=[],_=i.lifts.map((t,r)=>{let a=t.points,s=t.authored?tf(Ml(t.id)):o,c=a.map((e,t)=>t===0||t===a.length-1?Id:7.6+s()*2.8),l=e=>f(a[e].x,a[e].z)+c[e];for(let e=0;e<6;e++)for(let e=0;e<a.length-1;e++){let t=a[e],n=a[e+1],r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.min(1.8,r*.011),o=0,s=l(e),u=l(e+1);for(let e=1;e<14;e++){let r=e/14,a=s+(u-s)*r-i*4*r*(1-r),c=f(t.x+(n.x-t.x)*r,t.z+(n.z-t.z)*r);o=Math.max(o,c+Ld-a)}o>0&&(e>0&&(c[e]=Math.min(24,c[e]+o*.7)),e+1<a.length-1&&(c[e+1]=Math.min(24,c[e+1]+o*.7)))}K.plainStructures&&ad(a,c,f,K.plainStructures.boardingClearM);let u=a.map((e,t)=>new G(e.x,l(t),e.z)),d=new Hf(u);for(let e=1;e<a.length-1;e++){let t=a[e-1],r=a[e+1],i=Math.atan2(r.x-t.x,r.z-t.z),o=f(a[e].x,a[e].z),c=Math.atan2(u[e+1].y-u[e-1].y,Math.hypot(r.x-t.x,r.z-t.z));m.push({x:a[e].x,z:a[e].z,gy:o,h:u[e].y-o,yaw:i,pitch:c,near:!1,mesh:null}),n.push({x:a[e].x,y:o,z:a[e].z,r:.62,h:u[e].y-o,kind:`lift tower`}),p(a[e].x,a[e].z,1.2,u[e].y-o,.62,3,s)}let _=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new G(e.x+Math.cos(n)*wd*.5,e.y,e.z+Math.sin(n)*wd*.5))}return r},v=d.centerline;h.push([...d.upLine,..._(v[v.length-1],d.upLine[d.upLine.length-1],d.downLine[0]),...d.downLine,..._(v[0],d.downLine[d.downLine.length-1],d.upLine[0]),d.upLine[0]]);let y=(e,t)=>new Pt(t.x-e.x,t.z-e.z).normalize(),b=y(a[0],a[1]),x=y(a[a.length-2],a[a.length-1]),S=(e,r,i)=>{let a=f(e.x,e.z),o=Math.atan2(r.x,r.y),l=new ne;l.position.set(e.x,i?u[0].y:u[u.length-1].y,e.z),g.push({p:e,gy:a,yaw:o,isBase:i,liftId:t.id,wheel:l,ropeY:c[i?0:c.length-1]+.1}),n.push({x:e.x,y:a,z:e.z,r:3.2,h:7,kind:`lift station`});let d=e.x+Math.cos(o)*5.6,m=e.z-Math.sin(o)*5.6;if(n.push({x:d,y:a,z:m,r:2.2,h:3.2,kind:`lift station`}),K.plainStructures){let t=i?o:o+Math.PI;for(let[r,i]of nd()){let a=e.x+r*Math.cos(t)+i*Math.sin(t),o=e.z-r*Math.sin(t)+i*Math.cos(t);n.push({x:a,y:f(a,o),z:o,r:.45,h:6,kind:`lift station`})}}return p(e.x,e.z,5.8,6.5,.62,1,s),l},C=S(a[0],b,!0),w=S(a[a.length-1],x,!1),T=a[a.length-1],E=null,D=1/0;for(let e of i.pistes)if(e.groomed)for(let t=0;t<e.points.length-3;t++){let n=e.points[t],r=Math.hypot(n[0]-T.x,n[1]-T.z);if(r<52||r>190)continue;let i=e.points[Math.min(e.points.length-1,t+2)],a=Math.hypot(i[0]-n[0],i[1]-n[1]),o=(n[2]-i[2])/Math.max(1,a);if(o<.09||o>.42)continue;let s=r+t*2;s<D&&(D=s,E={x:n[0],z:n[1],yaw:Math.atan2(i[0]-n[0],-(i[1]-n[1])),piste:e.name})}if(!E){let t=T.x-x.x*16,n=T.z-x.y*16,r=e.sampleTerrain(t,n);E={x:t,z:n,yaw:Math.atan2(-r.gx,r.gz),piste:``}}return{idx:r,id:t.id,name:t.name,seats:t.seats||2,length:t.length,baseElev:t.baseElev,topElev:t.topElev,base:{x:a[0].x,y:f(a[0].x,a[0].z),z:a[0].z,dirX:b.x,dirZ:b.y},top:{x:T.x,y:f(T.x,T.z),z:T.z},exit:E,loop:d,phase:s()*Nd,ownRand:t.authored?s:null,speed:Pd,chairCount:Math.floor(d.length/Nd),baseWheel:C,topWheel:w,playerChair:-1}}),v=()=>{},y=new yf(e=>v(e));y.name=`resort_instances`,a.add(y);let b=e=>m.map(t=>(e(t),c.updateMatrix(),{x:t.x,y:t.gy+t.h/2,z:t.z,r:t.h/2+3.2,m:c.matrix.elements.slice(),tower:t})),x=new xf(y,b(e=>{c.position.set(e.x,e.gy-.5,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,e.h+.96,1)}),[{geo:kf(),mat:l.flat,max:2600}],`resort_tower_shaft`,8),S=new xf(y,b(e=>{c.position.set(e.x,e.gy+e.h,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,1,1)}),[{geo:Af(),mat:l.flat,max:2600}],`resort_tower_head`,8);m.forEach((e,t)=>{e.seed=5300+t});let C=e=>(e.mesh||(e.mesh=new Bt(Of(e.h,e.pitch,tf(e.seed),se(e.x,e.z,1.1),!!K.plainStructures),l.flat),e.mesh.position.set(e.x,e.gy,e.z),e.mesh.rotation.y=e.yaw,e.mesh.updateMatrix(),e.mesh.matrixAutoUpdate=!1,y.add(e.mesh),e.mesh.updateWorldMatrix(!0,!1)),e.mesh),w=new G(0,1,0),T=new G,E=[];for(let e of h)for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];T.subVectors(r,n);let i=T.length();i<1e-4||(c.position.copy(n).addScaledVector(T,.5),c.quaternion.setFromUnitVectors(w,T.normalize()),c.scale.set(1,i+.02,1),c.updateMatrix(),E.push({x:c.position.x,y:c.position.y,z:c.position.z,r:i/2+.4,m:c.matrix.elements.slice()}))}c.quaternion.identity(),c.scale.set(1,1,1);let D=e=>nf(new De(.03,.03,1,e,1,!0),2369582,X.dark),O=new xf(y,E,[{geo:D(6),mat:l.rope,max:Yd,capacity:Math.min(E.length,420)},{geo:D(3),mat:l.rope,max:3200}],`resort_rope`,18),k=new Map,A=[],M=[],N=[...new Set(_.map(e=>e.seats))];for(let e of N){let t=_.filter(t=>t.seats===e).reduce((e,t)=>e+t.chairCount,0),[n,r,i]=Sf(e,K.plainStructures?.chair);k.set(e,[new bf(y,n,l.flat,Math.min(t,16),`resort_chair${e}_lod0`),new bf(y,r,l.flat,Math.min(t,90),`resort_chair${e}_lod1`),new bf(y,i,l.flat,t,`resort_chair${e}_lod2`)])}for(let e of _)for(let t=0;t<e.chairCount;t++){let n={lift:e,i:t,riders:[]};A.push(n);let r=e.seats*.29,i=e.ownRand||o;for(let a=0;a<e.seats;a++){if(i()>.34)continue;let o=e.seats===1?0:-r+r*2*(a+.5)/e.seats,s={lift:e,chair:t,sx:o,color:Bd[Math.floor(i()*Bd.length)]};M.push(s),n.riders.push(s)}}let P=tf(3301);for(let e of A){let{lift:t}=e,n=t.seats*.29;for(let r=0;r<t.seats;r++){let i=t.seats===1?0:-n+n*2*(r+.5)/t.seats,a=t.ownRand||P;if(e.riders.some(e=>Math.abs(e.sx-i)<.01)||a()>Dd)continue;let o={lift:t,chair:e.i,sx:i,extra:!0,color:Bd[Math.floor(a()*Bd.length)]};M.push(o),e.riders.push(o)}}for(let e of _)e.chairSlots=A.filter(t=>t.lift===e);for(let e of M){let t=e.lift.ownRand||s,n=t();e.variant=n<.42?0:n<.68?1:n<.88?2:3,e.jacket=new j(e.color),e.pants=new j(Vd[Math.floor(t()*Vd.length)])}let F=Math.max(1,M.length),I=Cf.map(e=>new bf(y,wf(e),l.tinted,Math.min(F,12),`resort_rider_${e}_lod0`,!0)),L=[!1,!0].map(e=>new bf(y,Tf(e),l.tinted,Math.min(F,120),`resort_rider_${e?`board`:`ski`}_lod1`,!0)),ee=new bf(y,Ef(),l.tinted,F,`resort_rider_lod2`,!0),[R,te]=Df(K.plainStructures?.wheelRim),B=new bf(y,R,l.flat,_.length*2,`resort_wheel_lod0`),re=new bf(y,te,l.flat,_.length*2,`resort_wheel_lod1`),ie=new G,ae=new G,oe=(e,t,n,r)=>{let i=t*(e.loop.length/e.chairCount)+e.phase;e.loop.at(i,ie),e.loop.at(i+1.2,ae);let a=Math.atan2(-(ae.x-ie.x),-(ae.z-ie.z)),o=Math.sin(n*.9+t*1.7)*.022;return r.position.copy(ie),r.rotation.set(o,a,Math.sin(n*.63+t)*.016,`YXZ`),i};function se(e,t,n=.2){return g.some(r=>{let i=r.isBase?r.yaw:r.yaw+Math.PI,a=e-r.p.x,o=t-r.p.z,s=a*Math.cos(i)-o*Math.sin(i),c=a*Math.sin(i)+o*Math.cos(i),l=(r.isBase?-1:1)*wd*.5;return c>=-n&&c<=14+n&&Math.abs(s-l)<=1.5+n})}let ce=[],le=new Set;i.pistes.forEach(e=>{e.name&&!le.has(e.name)&&e.points.length>4&&(le.add(e.name),ce.push(e)),e.points.length>=3&&o()});let ue=e=>(e||``).replace(/^[\d\s|]+/,``).trim(),V=Bf(ce,_,[...new Set(i.buildings.map(e=>ue(e.name)).filter(Boolean))]);l.atlas.map=V.tex;let de=[],fe=[];for(let t of ce){let n=V.uvs.get(t);if(!n)continue;let r=t.points[1],i=t.points[3],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1,o=(i[0]-r[0])/a,s=(i[1]-r[1])/a,c=r[0],l=r[1];for(let n=3;n<36&&(c=r[0]-s*n,l=r[1]+o*n,!((!t.groomed||e.samplePisteSdf(c,l)>1.2)&&!se(c,l,1)));n+=1.5);let d=f(c,l),p=Math.atan2(-o,-s),m=Math.sin(p),h=Math.cos(p);de.push(mf(1.7,.85,n,c+m*.035,d+2.05,l+h*.035,p)),de.push(mf(1.7,.85,n,c-m*.035,d+2.05,l-h*.035,p+Math.PI));let g=[Q(1.78,.93,.06,0,2.05,0,3422784,X.dark),of(1.72,.07,.11,.03,0,2.54,0,Kd,X.snow),sf(.04,.05,2.5,-.62,.95,-.05,8818326,X.galv,`y`,8),sf(.04,.05,2.5,.62,.95,-.05,8818326,X.galv,`y`,8),sf(.16,.18,.1,-.62,-.02,-.05,3422784,X.dark,`y`,8),sf(.16,.18,.1,.62,-.02,-.05,3422784,X.dark,`y`,8)],_=new u().compose(Z(c,d,l),new z().setFromAxisAngle(w,p),Z(1,1,1));for(let e of g)e.applyMatrix4(_),fe.push(e)}de.length&&(a.add(new Bt(rc(de),l.atlas)),a.add(new Bt(rc(fe),l.flat)));for(let e of g){let t=(e.isBase?1:-1)*5.6,n=e.isBase?-1:1,r=e.isBase?e.yaw:e.yaw+Math.PI,a=Math.cos(r),o=Math.sin(r),c=(t,n)=>f(e.p.x+t*a+n*o,e.p.z-t*o+n*a)-(e.gy-.1),l=K.plainStructures,p=i.lifts.find(t=>t.id===e.liftId),m=l?od(Ff,{side:n,cabX:t,ropeY:e.ropeY,color:p.color,roof:l.boothRoofs[p.name]??`#8d9195`,shed:l.shedLifts.includes(p.name),nameUv:V.uvs.get(`lift:${e.liftId}`),boardUv:V.uvs.get(e.isBase?`ПОСАДКА`:`ВЫСАДКА`),ground:c}):jf(e.isBase,n,t,V.uvs,e.liftId,s,c),h=new u().compose(Z(e.p.x,e.gy-.1,e.p.z),new z().setFromAxisAngle(w,e.isBase?e.yaw:e.yaw+Math.PI),Z(1,1,1));m.forEach(e=>gf(e,h)),d.add(e.p.x,e.gy,e.p.z,m)}let pe=[10251071,9067059,11566154,8081196,13218447,14275269],me=[13736546,12419664,14725754,11696712,15785152,16183782],H=[9213856,5210015,10112320,6586474],he=[9386546,3499598,4281194,7370108];for(let e of i.buildings){let t=Math.max(4,e.w),r=Math.max(4,e.d),i=Math.min(K.plainStructures?.maxLevels??3,Math.max(1,e.levels||1)),a=2.9*i,c=Math.cos(e.angle),l=Math.sin(e.angle),m=1/0;for(let[n,i]of[[-t/2,-r/2],[t/2,-r/2],[t/2,r/2],[-t/2,r/2]])m=Math.min(m,f(e.x+n*c-i*l,e.z+n*l+i*c));let h=m-.25,g=f(e.x,e.z),_=a+Math.max(0,g-h),v=new u().compose(new G(e.x,h,e.z),new z().setFromAxisAngle(w,-e.angle),new G(1,1,1)),y=Math.floor(o()*pe.length),b=Math.min(4.2,(t>=r?r:t)*.42),x=Math.max(t,r)>Math.min(t,r)*2.6||s()<.14,S=ue(e.name),C=x?H[Math.floor(s()*H.length)]:me[y],T=he[Math.floor(s()*he.length)],E=tf(Math.floor(s()*1e9)),D=(t,n)=>f(e.x+t*c-n*l,e.z+t*l+n*c)-h,O=ol(e),k=O?rl[O.kind]??null:null,A=O?.levels??i,j=2.9*A,M=j+(_-a),N=O?.sign??null,P=N?V.uvs.get(N):S?V.uvs.get(`house:${S}`):null,F={w:t,d:r,fullH:M,wallH:j,rng:E},I;if(K.plainStructures)I=sd(Ff,{w:t,d:r,wallH:j,fullH:M,rng:E,signUv:P,localGround:D});else if(O?.kind===`aframe`){let t=O.faceTo??[e.x+c,e.z+l],n=t[0]-e.x,r=t[1]-e.z;I=bl(Ff,{...F,roof:O.roof,main:!!O.main,honey:!!O.honey,signUv:P,subUv:O.sub?V.uvs.get(O.sub):null,faceLocal:[n*c+r*l,-n*l+r*c],localGround:D})}else I=O?.kind===`capsule`?xl(Ff,F):O?.kind===`yurt`?Sl(Ff,F):O?.kind===`dome`?Cl(Ff,F):Pf({w:t,d:r,wallH:j,fullH:M,rise:b,levels:A,style:O?O.kind===`shed`?`iron`:`wood`:x?`iron`:`wood`,tint:k?.tint??(O?.kind===`shed`?9213856:C),roofTint:O?.roof??T,rng:E,signUv:P,localGround:D,look:k,dormers:!!O?.dormers,awning:!!O?.awning,rack:!!O?.rack});if(I.forEach(e=>gf(e,v)),d.add(e.x,h,e.z,I),n.push({x:e.x,y:g,z:e.z,r:Math.min(t,r)*.5+.4,h:a+b,kind:`building`}),Math.max(t,r)>Math.min(t,r)*1.6){let i=(Math.max(t,r)-Math.min(t,r))*.5,o=t>=r?c:-l,s=t>=r?l:c;for(let c of[-1,1])n.push({x:e.x+o*i*c,y:g,z:e.z+s*i*c,r:Math.min(t,r)*.5+.4,h:a+b,kind:`building`})}p(e.x,e.z,Math.max(t,r)*.6,a+b,.62,1)}let ge=tf(61803),_e=(t,n,i,a)=>{let o=t.angle??t.yaw,s=Math.cos(o),c=Math.sin(o),l=1/0;for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=e*t.w/2,i=n*t.d/2;l=Math.min(l,f(t.x+r*s-i*c,t.z+r*c+i*s))}let p=l-.25,m=a((e,n)=>f(t.x+e*s-n*c,t.z+e*c+n*s)-p,s,c),h=new u().compose(Z(t.x,p,t.z),new z().setFromAxisAngle(w,-o),Z(1,1,1));m.forEach(e=>gf(e,h)),d.add(t.x,p,t.z,m);let g=e.sampleTerrain(t.x,t.z);r.push({x:t.x,y:g.y,z:t.z,nx:g.nx,ny:g.ny,nz:g.nz,radius:n,height:i,opacity:.62,kind:1,seed:ge()})};if(K.localLandmarks){let{kapriz:t,kaprizTerrace:n,midCafeTerrace:r,rental:a,topDeck:o}=sl,s=[(t.faceTo[0]-t.x)*Math.cos(t.angle)+(t.faceTo[1]-t.z)*Math.sin(t.angle),-(t.faceTo[0]-t.x)*Math.sin(t.angle)+(t.faceTo[1]-t.z)*Math.cos(t.angle)];_e(t,t.w*.6,17,e=>Wc(Ff,{w:t.w,d:t.d,ground:e,rng:tf(7741),signUv:V.uvs.get(`КАПРИЗ`),faceLocal:s})),_e(n,7,3,e=>wl(Ff,{w:n.w,d:n.d,ground:e,rng:tf(7742),open:`n`,tables:4,umbrellas:2})),_e(r,5,3,e=>wl(Ff,{w:r.w,d:r.d,ground:e,rng:tf(7743),open:`n`,tables:3,awning:!0})),_e(o,8,3,e=>wl(Ff,{w:o.w,d:o.d,ground:e,rng:tf(7744),open:`n`,tables:2,umbrellas:1,letters:`KARAKOL SKI`})),_e(a,4,4,e=>Pf({w:a.w,d:a.d,wallH:2.9,fullH:2.9+Math.max(0,e(0,0)),rise:1.25,levels:1,style:`wood`,tint:rl.log.tint,roofTint:3881530,rng:tf(7745),signUv:V.uvs.get(`ПРОКАТ`),localGround:e,look:{...rl.log,porch:!1},rack:!0}));let c=(e,t,n,r)=>{let i=hf(),a=hf();r(i,a);let o=f(e,t),s=new u().compose(Z(e,o,t),new z().setFromAxisAngle(w,n),Z(1,1,1));gf(i,s),gf(a,s),d.add(e,o,t,[i,a,hf()])},l=(t,n)=>e.samplePisteSdf(t,n)>1.5&&Wf(i,t,n)>8;for(let[e,t]of ul){if(!l(e,t))continue;let[n,r]=Math.hypot(e-ll[0],t-ll[1])<24?ll:[cl.x,cl.z];c(e,t,Math.atan2(n-e,r-t),e=>dl(Ff,e.flat))}let{x:p,z:m,approach:h}=cl;if(l(p,m)){let e=V.uvs.get(`ПАНОРАМА`);c(p,m,Math.atan2(h[0]-p,h[1]-m),(t,n)=>{t.flat.push(Q(.1,2.3,.1,0,1.15,0,6178352,X.fabric)),t.flat.push(Q(1.74,.9,.05,0,2,0,2830392,X.dark));for(let n of[0,Math.PI]){let r=mf(1.6,.8,e,0,2,.035);r.rotateY(n),t.atlas.push(r)}n.flat.push(Q(1.7,.86,.06,0,2,0,2046559,X.fabric))})}}for(let e of kl()){let t={x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},n=Sd*e.levels;_e(t,Math.max(e.w,e.d)*.6,n+Cd,t=>{let r=n+Math.max(0,t(0,0)),i=tf(Ml(e.id));return K.plainStructures?sd(Ff,{w:e.w,d:e.d,wallH:n,fullH:r,rng:i,signUv:null,localGround:t}):Pf({w:e.w,d:e.d,wallH:n,fullH:r,rise:Cd,levels:e.levels,style:`wood`,tint:rl.log.tint,roofTint:3881530,rng:i,signUv:null,localGround:t,look:{...rl.log,porch:!1}})})}for(let e of K.plainStructures?.carpets??[]){let[t,n]=[(e.from[0]+e.to[0])/2,(e.from[1]+e.to[1])/2];d.add(t,f(t,n),n,xd(Ff,e,f))}let U=_.reduce((e,t)=>t.baseElev<e.baseElev?t:e,_[0]),ve=_.find(e=>e.name.includes(`Школьный`))||U,ye=(t,n)=>e.samplePisteSdf(t,n)>Ad&&Wf(i,t,n)>jd&&i.buildings.every(e=>Math.hypot(t-e.x,n-e.z)>Math.max(e.w,e.d)*.7+Md),be=(e,t)=>K.localLandmarks?[e,t]:Ou([e,t],ye),xe=be(ve.base.x+ve.base.dirX*34-ve.base.dirZ*16,ve.base.z+ve.base.dirZ*34+ve.base.dirX*16);if(xe){let[e,t]=xe,r=f(e,t),i=Math.atan2(ve.base.dirX,ve.base.dirZ),o=Math.cos(i),s=-Math.sin(i),c=hf(),p=hf(),m=hf(),h=3883596,g=new u().compose(Z(e,r,t),new z().setFromAxisAngle(w,i),Z(1,1,1));for(let i of[-1,1]){let a=e+o*i*6.2,l=t+s*i*6.2,u=f(a,l),d=u-r;c.flat.push(sf(.15,.19,6.5,i*6.2,d+2.95,0,h,X.steel,`y`,12)),c.concrete.push(uf(`concrete`,.9,.5,.9,i*6.2,d+.1,0,14870254)),c.flat.push(sf(.2,.2,.06,i*6.2,d+3.1,0,2237996,X.dark,`y`,12)),c.flat.push(sf(.2,.2,.06,i*6.2,d+5.9,0,2237996,X.dark,`y`,12)),c.flat.push(lf(.2,i*6.2,d+6.24,0,Kd,X.snow,1,.65,1,10,6)),p.flat.push(sf(.17,.19,6.5,i*6.2,d+2.95,0,h,X.steel,`y`,6)),m.flat.push(Q(.34,6.5,.34,i*6.2,d+2.95,0,h,X.steel)),n.push({x:a,y:u,z:l,r:.34,h:6,kind:`gate post`})}for(let e of[3.82,6.18])c.flat.push(Q(12.24,.1,.1,0,e,0,h,X.steel)),p.flat.push(Q(12.24,.1,.1,0,e,0,h,X.steel));c.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),p.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),m.flat.push(Q(12.1,2.3,.1,0,5,0,11543845,X.paint)),c.flat.push(of(11.6,.1,.16,.04,0,6.27,0,Kd,X.snow));for(let e of[c,p,m])gf(e,g);d.add(e,r,t,[c,p,m]),l.banner.map=Vf();let _=[0,Math.PI].map(e=>{let t=mf(12,2.25,[0,0,1,1],0,5,.035);return t.rotateY(e),t.applyMatrix4(g),t});a.add(new Bt(rc(_),l.banner))}if([[ve.base.x-ve.base.dirZ*22-ve.base.dirX*10,ve.base.z+ve.base.dirX*22-ve.base.dirZ*10,.5],[U.base.x+U.base.dirZ*20-U.base.dirX*8,U.base.z-U.base.dirX*20-U.base.dirZ*8,2.3]].forEach(([e,t,r])=>{let i=be(e,t);if(!i)return;let[a,o]=i,s=f(a,o),c=new u().compose(Z(a,s-.04,o),new z().setFromAxisAngle(w,r),Z(1,1,1)),l=Mf();l.forEach(e=>gf(e,c)),d.add(a,s,o,l),n.push({x:a,y:s,z:o,r:2.3,h:3,kind:`groomer`}),p(a,o,2.6,3,.62,1)}),Gl(n,f,i.buildings),K.localLandmarks){let{kapriz:e,kaprizTerrace:t,midCafeTerrace:r,rental:i,topDeck:a}=sl,o=e.faceTo[0]-e.x,s=e.faceTo[1]-e.z,c=[o*Math.cos(e.angle)+s*Math.sin(e.angle),-o*Math.sin(e.angle)+s*Math.cos(e.angle)];Wl(n,f,e,`hotel`,Td),Wl(n,f,Gc(e,c),`hotel`,6),Wl(n,f,i,`building part`,4.2);for(let e of[t,r,a])Wl(n,f,{x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},`terrace`,Ed)}let Se=[...i.buildings.map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2})),...Object.values(sl).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2}))],Ce=new vf(240),we=_u({kit:Ff,resort:K.runFurniture?i:{...i,pistes:[]},lifts:_,chunks:d,decorChunks:Ce,colliders:n,groundAt:f,blockers:Se,rng:tf(52711),inCorridor:(e,t)=>se(e,t,1),distanceToLift:(e,t)=>Wf(i,e,t),markerUv:e=>V.uvs.get(`marker:${e.name}`)??null}),Te=[];{let t={kit:Ff,chunks:Ce,groundAt:f,rng:tf(52712),spots:Te};Eu(t,g,(e,t)=>se(e,t,1)),K.localLandmarks&&Du(t,[sl.kaprizTerrace,sl.midCafeTerrace,sl.topDeck]);let a=Ou(K.localLandmarks?kd:[U.base.x-U.base.dirZ*30,U.base.z+U.base.dirX*30],(t,n)=>e.samplePisteSdf(t,n)<2.5||Wf(i,t,n)<14||_.some(e=>Math.hypot(e.base.x-t,e.base.z-n)<56)||Se.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+4)?!1:e.sampleTerrain(t,n).ny>.97);if(a){let[t,i]=a,o=e.sampleTerrain(t,i),s=new u().compose(Z(t,o.y-.04,i),new z().setFromAxisAngle(w,1.1),Z(1,1,1)),c=Mf();c.forEach(e=>gf(e,s)),d.add(t,o.y,i,c),n.push({x:t,y:o.y,z:i,r:2.3,h:3,kind:`parked groomer`}),r.push({x:t,y:o.y,z:i,nx:o.nx,ny:o.ny,nz:o.nz,radius:2.6,height:3,opacity:.62,kind:1,seed:.37}),Te.push({x:t,z:i,r:3.4})}}d.build(a,l);let Ee=new kt;Ee.name=`resort_decor`,a.add(Ee),Ce.build(Ee,l);let Oe=new vt,ke=new u,Ae=new G,je=new G(1/0,0,0),Me=new G,Ne=new G,Pe=new G,Fe=new G,Ie=Oe.planes,Le=(e,t,n,r)=>{for(let i=0;i<6;i++){let a=Ie[i];if(a.normal.x*e+a.normal.y*t+a.normal.z*n+a.constant<-r)return!1}return!0},Re=(e,t,n,r)=>Le(e,t,n,r+5+.045*Math.hypot(e-Ae.x,t-Ae.y,n-Ae.z)),ze=e=>e.tower.near,Be=new ne,Ve=new Float32Array(16),He=new ne,Ue=0,We=0,Ge=!0,Ke=0,qe=e=>{if(e===Ke)return;Ke=e;let t=e>=2;Ee.visible=!t,Ge=!t,d.setDetailScale(t?Od:1)},Je=!1,Ye=()=>{let e=0;Je=!1;for(let t of m)t.near=Math.hypot(t.x-Ae.x,t.gy+t.h*.5-Ae.y,t.z-Ae.z)<Xd,t.near&&!t.mesh&&e++>0&&(t.near=!1,Je=!0),t.near?C(t).visible=Re(t.x,t.gy+t.h*.5,t.z,t.h*.5+4):t.mesh&&(t.mesh.visible=!1);x.update(Ae,Re,ze),S.update(Ae,Re,ze),O.update(Ae,Re)},W=()=>{for(let e of k.values())for(let t of e)t.begin();for(let e of I)e.begin();for(let e of L)e.begin();ee.begin();for(let e of A){let t=e.lift,n=t.playerChair===e.i,r=oe(t,e.i,Ue,Be),{x:i,y:a,z:o}=Be.position,s=(i-Ae.x)**2+(a-1.7-Ae.y)**2+(o-Ae.z)**2;if(!n&&(s>Qd*Qd||!Le(i,a-1.7,o,3.4)))continue;Be.updateMatrix();let c=Be.matrix.elements,[l,u,d]=k.get(t.seats);if(((n||s<2116)&&!l.full?l:s<Zd*Zd&&!u.full?u:d).push(c),n||!e.riders.length||s>$d*$d)continue;let f=(r%t.loop.length+t.loop.length)%t.loop.length;if(f<(t.rideTo??t.loop.upLength-3)&&f>(t.rideFrom??2))for(let t of e.riders){if(t.extra&&!Ge)continue;Ve.set(c),Ve[12]+=c[0]*t.sx,Ve[13]+=c[1]*t.sx,Ve[14]+=c[2]*t.sx;let e=ee;s<1600&&!I[t.variant].full?e=I[t.variant]:s<52900&&!L[+(t.variant===2)].full&&(e=L[+(t.variant===2)]),e.push(Ve,t.jacket,t.pants)}}for(let e of k.values())for(let t of e)t.end();for(let e of I)e.end();for(let e of L)e.end();ee.end(),B.begin(),re.begin();for(let e of g){let t=e.wheel;Le(t.position.x,t.position.y,t.position.z,3)&&(He.position.copy(t.position),He.rotation.set(0,t.rotation.y,0),He.updateMatrix(),(t.position.distanceTo(Ae)<ef?B:re).push(He.matrix.elements))}B.end(),re.end()};v=e=>{ke.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Oe.setFromProjectionMatrix(ke),Ae.setFromMatrixPosition(e.matrixWorld);let t=e.matrixWorld.elements;Me.set(-t[8],-t[9],-t[10]).normalize(),Pe.set(t[4],t[5],t[6]).normalize(),(Je||Ae.distanceToSquared(je)>1.5||Me.dot(Ne)<.99985||Pe.dot(Fe)<.99985||e.fov!==We)&&(je.copy(Ae),Ne.copy(Me),Fe.copy(Pe),We=e.fov,Ye()),W()};let Xe=null,Ze=(e,t=0)=>{let n=Xe===null?0:Math.min(.1,Math.max(0,e-Xe));Xe=e,Ue=e;for(let e of _){e.phase=(e.phase+e.speed*n)%e.loop.length;let t=e.speed*n/(wd*.5);e.baseWheel.rotation.y-=t,e.topWheel.rotation.y-=t}l.glow.value=.05+t*3.4,l.day.value=1-Math.min(1,t)*.92};return Ze(0),{furniture:we,furnitureSpots:Te,setDetailTier:qe,group:a,lifts:_,update:Ze,nearestLiftBase:(e,t)=>{let n=null,r=1/0;for(let i of _){let a=Math.hypot(i.base.x-e,i.base.z-t);a<r&&(r=a,n=i)}return{lift:n,dist:r}},startRide:e=>{let t=0,n=1/0,r=e.loop.length/e.chairCount;for(let i=0;i<e.chairCount;i++){let a=((i*r+e.phase)%e.loop.length+e.loop.length)%e.loop.length,o=a<e.loop.upLength*.5?a:1/0;o<n&&(n=o,t=i)}return e.playerChair=t,e.speed=Math.max(Pd,e.loop.upLength/Fd),{lift:e,chair:t}},ridePose:(e,t,n)=>{let r=(oe(e.lift,e.chair,t,n)%e.lift.loop.length+e.lift.loop.length)%e.lift.loop.length;return n.updateMatrix(),e.seatX=e.lift.seats===1?0:-e.lift.seats*.29+e.lift.seats*.58/(e.lift.seats*2),r/e.lift.loop.upLength},endRide:e=>{e.lift.playerChair=-1,e.lift.speed=Pd},distanceToLiftLine:(e,t)=>{let n=1/0;for(let r of i.lifts)for(let i=0;i<r.points.length-1;i++){let a=r.points[i],o=r.points[i+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((e-a.x)*s+(t-a.z)*c)/Math.max(1e-6,s*s+c*c)));n=Math.min(n,Math.hypot(e-(a.x+s*l),t-(a.z+c*l)))}return n},stats:{lifts:_.length,towers:m.length,chairs:A.length,riders:M.length,signs:ce.length,buildings:i.buildings.length}}}function Wf(e,t,n){let r=1/0;for(let i of e.lifts)for(let e=0;e<i.points.length-1;e++){let a=i.points[e],o=i.points[e+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((t-a.x)*s+(n-a.z)*c)/Math.max(1e-6,s*s+c*c)));r=Math.min(r,Math.hypot(t-(a.x+s*l),n-(a.z+c*l)))}return r}var Gf=64,Kf=8,qf=1.5,Jf=2.5,Yf=1.2,Xf=4,Zf=70,Qf=9,$f=.5,ep=5,tp=8,np=40,rp=(e,t)=>(e+32768)*65536+(t+32768);function ip(e){let t=Ir(e.pistes);for(let n of t)n.underLift=n.half<=2&&Wf(e,n.ax,n.az)<Qf&&Wf(e,n.bx,n.bz)<Qf;let n=new Map;return t.forEach((e,t)=>{let r=e.half*Mr+Kf,i=Math.floor((Math.min(e.ax,e.bx)-r)/Gf),a=Math.floor((Math.max(e.ax,e.bx)+r)/Gf),o=Math.floor((Math.min(e.az,e.bz)-r)/Gf),s=Math.floor((Math.max(e.az,e.bz)+r)/Gf);for(let e=o;e<=s;e++)for(let r=i;r<=a;r++){let i=rp(r,e);n.has(i)||n.set(i,[]),n.get(i).push(t)}}),{segments:t,cells:n}}function ap(){let e=[];if(!sl.kapriz)return e;for(let t of Object.values(sl)){let n=t.angle??t.yaw,r=t===sl.kapriz?tp:ep;e.push({x:t.x,z:t.z,c:Math.cos(n),s:Math.sin(n),hw:t.w/2+r,hd:t.d/2+r})}let t=sl.kapriz,n=Math.cos(t.angle),r=Math.sin(t.angle),i=(t.faceTo[0]-t.x)*-r+(t.faceTo[1]-t.z)*n>=0?1:-1,a=t.d/2+np/2;return e.push({x:t.x-r*i*a,z:t.z+n*i*a,c:n,s:r,hw:t.w/2+tp,hd:np/2}),e}function op(e,t){let n=e.meta.resort;if(!n)return t;let r=sp(e,t,n);if(!n.pisteAreas?.length)return r;let i=Er(n.pisteAreas);return(e,t,n)=>!i(e,t,Math.min(n,qf))&&r(e,t,n)}function sp(e,t,n){let r=ap(),i=(e,t,n)=>r.some(r=>{let i=e-r.x,a=t-r.z;return Math.abs(i*r.c+a*r.s)<r.hw+n&&Math.abs(-i*r.s+a*r.c)<r.hd+n});if(!Pr)return(e,n,r)=>!i(e,n,r)&&t(e,n,r);let{segments:a,cells:o}=ip(n),s=zr(n,e.meta.dropZones),c=n.lifts.flatMap(e=>[e.points[0],e.points[e.points.length-1]]),l=(e,t,r)=>n.buildings.every(n=>Math.hypot(e-n.x,t-n.z)>=Math.max(n.w,n.d)*.7+r),u=(e,t,r)=>{let i=c.some(n=>Math.hypot(e-n.x,t-n.z)<Zf);return Wf(n,e,t)>=r+(i?Xf:Yf)},d=(e,t,n)=>{let r=o.get(rp(Math.floor(e/Gf),Math.floor(t/Gf)));if(!r)return!0;for(let i of r){let r=a[i],o=Lr(r,e,t),s=e-(r.ax+(r.bx-r.ax)*o),c=t-(r.az+(r.bz-r.az)*o),l=r.underLift?$f:r.half<=2?Jf:qf,u=Rr(r,o)+Math.min(n,l);if(s*s+c*c<u*u)return!1}return!0};return(t,n,r)=>{if(i(t,n,r)||!l(t,n,r)||!u(t,n,r))return!1;if(e.samplePisteSdf(t,n)>=r)return!0;for(let e of s)if(Math.hypot(t-e.x,n-e.z)<e.r)return!1;return d(t,n,r)}}var cp=3,lp=null;function up(e){lp=e}var dp=new u,fp=new vt,pp=new Float64Array(24);function mp(e){dp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),fp.setFromProjectionMatrix(dp);for(let e=0;e<6;e++){let t=fp.planes[e];pp[e*4]=t.normal.x,pp[e*4+1]=t.normal.y,pp[e*4+2]=t.normal.z,pp[e*4+3]=t.constant}}function hp(e,t,n,r){let i=pp;for(let a=0;a<24;a+=4)if(i[a]*e+i[a+1]*t+i[a+2]*n+i[a+3]<-r)return!1;return!0}var gp=class{constructor(e,t){this.itemSize=e,this.slots=[];for(let n=0;n<cp;n++){let n=Math.max(1,t)*e,r=lp&&lp(n)||new Float32Array(n),i=new It(r,e);i.setUsage(Nt),this.slots.push(i)}this.index=0,this.shownCount=0}get current(){return this.slots[this.index]}get write(){return this.slots[(this.index+1)%cp].array}commit(e){let t=this.slots[(this.index+1)%cp],n=this.slots[this.index].array,r=e*this.itemSize,i=e===this.shownCount;if(i){let e=t.array;for(let t=0;t<r;t++)if(e[t]!==n[t]){i=!1;break}}return!i&&(this.index=(this.index+1)%cp,this.shownCount=e,e>0&&(t.clearUpdateRanges(),t.addUpdateRange(0,r),t.needsUpdate=!0),!0)}},_p=class{constructor(e,t,n,r){this.capacity=Math.max(1,n),this.mesh=new xt(e,t,this.capacity),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,this.matrixRing=new gp(16,this.capacity),this.instRing=new gp(3,this.capacity),this.mesh.instanceMatrix=this.matrixRing.current,e.setAttribute(`aInst`,this.instRing.current),this.geometry=e,this.triangles=(e.index?e.index.count:e.attributes.position.count)/3,this.n=0,this.matrices=null,this.inst=null,r.add(this.mesh)}begin(){this.n=0,this.matrices=this.matrixRing.write,this.inst=this.instRing.write}push(e,t,n,r,i){if(this.n>=this.capacity)return;let a=this.n*16,o=t*16,s=this.matrices;for(let t=0;t<16;t++)s[a+t]=e[o+t];let c=this.n*3,l=this.inst;l[c]=n,l[c+1]=r,l[c+2]=i,this.n++}end(){let{mesh:e,n:t}=this;return this.matrixRing.commit(t)&&(e.instanceMatrix=this.matrixRing.current),this.instRing.commit(t)&&(this.geometry.attributes.aInst=this.instRing.current),e.count=t,e.visible=t>0,t*this.triangles}},vp=`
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
`,yp=e=>`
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
    float toOuter = smoothstep(${$t.toFixed(1)}, ${en.toFixed(1)}, max(abs(xz.x), abs(xz.y)));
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
`,bp=`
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

  float ign(vec2 p) {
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

${vp}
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
`,xp=`
  float padHeight(vec2 uv, float seed) {
    vec2 p = uv * 2.0 - 1.0;
    float r = dot(p * vec2(1.0, 0.92), p * vec2(1.0, 0.92));
    float n = fNoise(uv * vec2(4.0, 6.5) + seed) * 0.62 + fNoise(uv * vec2(10.0, 15.0) + seed * 1.7) * 0.38;
    return 1.0 - r - (1.0 - n) * 1.02;
  }
`,Sp=`
  vec3 deadWood(vec3 bark, float type) {
    float grey = dot(bark, vec3(0.33));
    return mix(bark, vec3(grey) * vec3(1.62, 1.56, 1.48), clamp(type * 4.0, 0.0, 1.0));
  }
`,Cp=`
  // Keeps thin needles from dissolving in lower mip levels.
  float needleCutoff(vec2 uv) {
    vec2 dx = dFdx(uv * 1024.0);
    vec2 dy = dFdy(uv * 1024.0);
    float mip = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 1e-6));
    return 0.46 / (1.0 + 0.34 * max(mip, 0.0));
  }
`,wp=e=>`
  attribute vec3 aMat;
  attribute vec3 aInst;
  varying vec2 vUv;
  varying vec3 vMat;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vCrownN;
  varying float vFade;
  varying float vTint;
  ${yp(e)}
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
`,Tp=`
  #define NEAR_NEEDLE_GONE_M 0.7
  #define NEAR_NEEDLE_FULL_M 2.2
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
  ${bp}
  ${xp}
  ${Cp}
  ${Sp}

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
    float dn = ign(gl_FragCoord.xy);
    if (vFade > 0.0 ? dn >= vFade : dn < -vFade) discard;

    float type = vMat.x;
    // Needles right at the lens dissolve, so a rider standing against a trunk sees out of the crown instead of a
    // screen of boughs. Bark stays: the trunk is what stopped the rider.
    if (type > 0.5 && dn >= smoothstep(NEAR_NEEDLE_GONE_M, NEAR_NEEDLE_FULL_M, distance(vWorldPos, cameraPosition))) discard;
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
      float layerAO = 1.0;
      #if defined(SPRUCE_NEAR) && !defined(SPRUCE_LOW)
        vec3 nt = texture2D(uNeedleNormal, vUv).xyz;
        layerAO = mix(0.62, 1.0, nt.z);
        N = perturb(N, vWorldPos, vUv, nt.xy * 2.0 - 1.0, 0.62);
      #endif
      #if defined(SPRUCE_LOW)
        float grain = 0.5;
      #elif defined(SPRUCE_NEAR)
        float grain = fNoise(mod(vWorldPos.xz, 64.0) * 6.1 + vWorldPos.y * 3.7);
      #else
        float grain = fNoise(mod(vWorldPos.xz, 64.0) * 2.6 + vWorldPos.y * 0.7);
      #endif
      float snow = smoothstep(0.54, 0.90, N.y + (grain - 0.5) * 0.52) * uCardSnow * smoothstep(0.34, 0.8, ao + 0.2);
      if (vUv.x < 0.5 && vUv.y < 0.5) snow = 0.0;
      // Snow is light and uneven: some trees carry a little, others almost none.
      snow *= mix(0.2, 1.0, fract(vTint * 7.31));
      #if defined(SPRUCE_NEAR) && !defined(SPRUCE_LOW)
        // Up close, snow on needles is separate flecks; an even veil would turn boughs grey.
        snow *= 3.2 * smoothstep(0.52, 0.70, grain);
      #endif
      #if !defined(SPRUCE_NEAR) && !defined(SPRUCE_LOW)
        // Clumps keep dark needles showing when the mid mesh is seen from above.
        snow *= smoothstep(0.36, 0.62, fNoise(mod(vWorldPos.xz, 64.0) * 1.35 + vWorldPos.y * 0.9));
      #endif
      col = shadeSpruce(alb, vec3(0.86, 0.90, 0.95), N, crownN, ao * layerAO, snow, vWorldPos, 1.0);
    } else {
      float id = floor(vUv.x * 0.5);
      vec2 puv = vec2(vUv.x - id * 2.0, vUv.y);
      float seed = fract(id * 0.61803) * 37.0;
      float h = padHeight(puv, seed);
      if (h < 0.0 || fract(id * 0.61803 + vTint * 3.7) > mix(0.22, 0.95, fract(vTint * 7.31))) discard;
      #ifdef SPRUCE_LOW
        vec3 sN = N;
        float cav = 0.6;
      #else
        float e = 0.035;
        vec2 grad = vec2(padHeight(puv + vec2(e, 0.0), seed) - h, padHeight(puv + vec2(0.0, e), seed) - h) / e;
        vec3 sN = perturb(N, vWorldPos, puv, -grad, 0.42);
        float cav = texture2D(uSnowCavity, mod(vWorldPos.xz, 32.0) * 0.34).r;
      #endif
      vec3 snowAlb = mix(vec3(0.78, 0.83, 0.90), vec3(0.92, 0.94, 0.98), cav * 0.5 + clamp(h, 0.0, 1.0) * 0.4);
      col = shadeSpruce(snowAlb, snowAlb, sN, crownN, ao * mix(0.72, 1.0, smoothstep(0.0, 0.36, h)), 1.0, vWorldPos, 1.0);
    }
    gl_FragColor = vec4(applyAtmosphere(col, vWorldPos), 0.55);
  }
`,Ep=`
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
`,Dp=e=>`
  #ifdef SPRUCE_INDEXED
    ${Ep}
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
  ${yp(e)}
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
`,Op=`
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
  ${bp}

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
`,kp=`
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
`,Ap=`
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
  ${xp}
  ${Cp}
  ${Sp}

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
`;function jp({sharedUniforms:e,terrainTextures:t,textures:n,coreHalf:r,lodRanges:i}){let a={...e,uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2},uOuterFacts:{value:t.outerFacts}},o=e=>new w({defines:e?{SPRUCE_NEAR:1}:{},uniforms:{...a,uSnowCavity:{value:t.snowCavity},uNeedleAlbedo:{value:n.needleAlbedo},uNeedleNormal:{value:n.needleNormal},uBarkAlbedo:{value:n.barkAlbedo},uBarkNormal:{value:n.barkNormal},uCardSnow:{value:e?.2:.52}},side:2,vertexShader:wp(r),fragmentShader:Tp}),s=new w({uniforms:{...a,uImpHalfW:{value:ea},uImpY0:{value:Qi},uImpY1:{value:$i},uLodScale:{value:1},uMidEnd:{value:i.midEnd},uMidFade:{value:i.midFade},uFarEnd:{value:i.farEnd},uFarFade:{value:i.farFade},uImpAlbedo:{value:null},uImpNormal:{value:null}},side:2,vertexShader:Dp(r),fragmentShader:Op}),c=new w({uniforms:{uNeedleAlbedo:{value:n.needleAlbedo},uBarkAlbedo:{value:n.barkAlbedo},uBakeMode:{value:0},uCardSnow:{value:.18}},side:2,blending:0,vertexShader:kp,fragmentShader:Ap}),l=o(!0),u=o(!1),d=new w({defines:{SPRUCE_INDEXED:1},uniforms:{...s.uniforms,uTreeXf:{value:null},uTreeInst:{value:null},uDensity:{value:1}},side:2,vertexShader:Dp(r),fragmentShader:Op}),f=new w({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1},uniforms:{...s.uniforms,uStandRecords:{value:null},uStandRMax:{value:[1,1,1,1]},uStandSteep:{value:0},uStandBoost:{value:0},uDensity:{value:1},uMidEnd:{value:i.midEnd},uMidFade:{value:i.midFade},uFarEnd:{value:i.farEnd},uFarFade:{value:i.farFade}},side:2,vertexShader:Dp(r),fragmentShader:Op}),p=e=>{let t=new w({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1,STAND_FAR:1},uniforms:{...f.uniforms,uStandRecords:{value:e}},side:2,vertexShader:Dp(r),fragmentShader:Op});return O(t,`SPRUCE_LOW`),t};for(let e of[l,u,s,d,f])O(e,`SPRUCE_LOW`);return{near:l,mid:u,impostor:s,impostorIndexed:d,standImpostor:f,farImpostor:p,bake:c}}var Mp=new URL(`spruce_kernel-BFtD-pay.wasm`,import.meta.url).href,Np=65536,Pp=41943040,Fp=4,Ip=32,Lp=512,Rp=64,zp=256,Bp=320,Vp={cellStart:0,centers:1,render:2,inst:3,variant:4,ground:5,sparse:6,sparseN:7,stride:8,grid:9,chunks:10,batches:11,cellRecs:12,cellRecsN:13,groundMin:14,horizon:15,rayDirs:16,rays:17,raySteps:18,order:19,flags:20,occluderGrid:21,standRecords:22,standCells:23,standBlocks:24,standBlocksN:25,standOrder:26,standYaw:27,standGrid:28,standKeys:29,standGrounds:30,standSlopes:31},Hp={coreHalf:0,cell:1,nearEnd:2,nearFade:3,midEnd:4,midFade:5,shadowDense:6,shadowSparse:7,cx:9,cy:10,cz:11,scale:12,planes:13,density:37,movePad:38,turnPad:39,farEnd:40,farFade:41,keepFrom:42,keepTo:43,keepAmount:44,occluderCell:45,standMeshEnd:46,standMeshFade:47,standImpEnd:48,standImpFade:49,standKeepR:50,standDensity:51,standConeSplit:52,standRMax:53,standSteep:57,standBoost:58},Up=null;async function Wp(){try{if(typeof WebAssembly!=`object`||new URLSearchParams(window.location.search).get(`wasm`)===`0`)return;let e=await fetch(Mp);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await e.arrayBuffer();if(!WebAssembly.validate(t))return;Up=await WebAssembly.compile(t)}catch(e){console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e)}}var Gp=class{constructor(e,t,n,r,i){this.x=e.exports,this.memory=t,this.top=n,this.limit=r,this.arenaTop=r,this.arenaEnd=i,this.ints=new Int32Array(t.buffer,this.reserve(128),32),this.floats64=new Float64Array(t.buffer,this.reserve(512),64),this.table=null,this.ringFloats=this.ringFloats.bind(this)}reserve(e){let t=this.top+15&-16;if(t+e>this.limit)throw Error(`spruce kernel memory layout overflow`);return this.top=t+e,t}floats(e){return new Float32Array(this.memory.buffer,this.reserve(e*4),e)}int32s(e){return new Int32Array(this.memory.buffer,this.reserve(e*4),e)}bytes(e){return new Uint8Array(this.memory.buffer,this.reserve(e),e)}ringFloats(e){let t=this.arenaTop+15&-16;return t+e*4>this.arenaEnd?null:(this.arenaTop=t+e*4,new Float32Array(this.memory.buffer,t,e))}owns(e){return e.buffer===this.memory.buffer}bind(e){let{ints:t,floats64:n}=this;t[Vp.cellStart]=e.cellStart.byteOffset,t[Vp.centers]=e.centers.byteOffset,t[Vp.render]=e.render.byteOffset,t[Vp.inst]=e.inst.byteOffset,t[Vp.variant]=e.variantOf.byteOffset,t[Vp.ground]=e.ground.byteOffset,t[Vp.sparse]=e.sparse.byteOffset,t[Vp.sparseN]=e.sparse.length,t[Vp.stride]=e.stride,t[Vp.grid]=e.grid,t[Vp.chunks]=e.chunks,this.table=this.int32s(e.variants*2*Fp),t[Vp.batches]=this.table.byteOffset,n[Hp.coreHalf]=e.coreHalf,n[Hp.cell]=e.cell,n[Hp.nearEnd]=e.nearEnd,n[Hp.nearFade]=e.nearFade,n[Hp.midEnd]=e.midEnd,n[Hp.midFade]=e.midFade,n[Hp.shadowDense]=e.shadowDense,n[Hp.shadowSparse]=e.shadowSparse,n[Hp.density]=1,t[Vp.cellRecs]=this.reserve(e.cells*Ip),t[Vp.order]=this.reserve(e.cells*3*4),t[Vp.cellRecsN]=this.x.forest_build_cells(t.byteOffset,n.byteOffset)}setOccluders(e,t,n){let r=Bp,i=2*n/r,a=this.floats(r*r);a.fill(1/0);let o=2*n/(t-1)/i;for(let n=0;n<t;n++){let i=Math.min(319,Math.floor(n*o));for(let s=0;s<t;s++){let c=i*r+Math.min(319,Math.floor(s*o)),l=e[n*t+s];l<a[c]&&(a[c]=l)}}let s=this.floats(Lp*2);for(let e=0;e<Lp;e++){let t=e/Lp*Math.PI*2;s[e*2]=Math.cos(t),s[e*2+1]=Math.sin(t)}let{ints:c}=this;c[Vp.groundMin]=a.byteOffset,c[Vp.rayDirs]=s.byteOffset,c[Vp.horizon]=this.reserve(Lp*zp*4),c[Vp.rays]=Lp,c[Vp.raySteps]=zp,c[Vp.occluderGrid]=r,this.floats64[Hp.occluderCell]=i}setImpostorProfile(e,t,n,r,i){let a=this.floats64;a[Hp.farEnd]=e.farEnd,a[Hp.farFade]=e.farFade,a[Hp.keepFrom]=e.keepFrom,a[Hp.keepTo]=e.keepTo,a[Hp.keepAmount]=e.keepAmount,a[Hp.density]=t,a[Hp.movePad]=r,a[Hp.turnPad]=i,this.ints[Vp.flags]=n}adoptStand(e,t,n,r){let i=Math.max(1,Math.ceil(e.count/t)),a=this.reserve(i*t*16);new Uint8Array(this.memory.buffer,a,e.count*16).set(new Uint8Array(e.floats.buffer,0,e.count*16)),e.floats=new Float32Array(this.memory.buffer,a,i*t*4),e.words=new Uint32Array(this.memory.buffer,a,i*t*4);let o=new Uint32Array(this.memory.buffer,this.reserve(e.cellStart.length*4),e.cellStart.length);o.set(e.cellStart),e.cellStart=o,e.rows=i;let s=new Float32Array(this.memory.buffer,this.reserve(e.count*4),e.count);s.set(e.grounds),e.grounds=s;let c=new Int8Array(this.memory.buffer,this.reserve(e.count*2),e.count*2);c.set(e.slopes),e.slopes=c;let l=n*n,{ints:u,floats64:d}=this,f=this.floats(128);for(let e=0;e<Rp;e++){let t=e/Rp*Math.PI*2;f[e*2]=Math.cos(t),f[e*2+1]=Math.sin(t)}u[Vp.standRecords]=a,u[Vp.standCells]=o.byteOffset,u[Vp.standBlocks]=this.reserve(l*Ip),u[Vp.standKeys]=this.reserve(l*4),u[Vp.standOrder]=this.reserve(l*12),u[Vp.standYaw]=f.byteOffset,u[Vp.standGrid]=n,u[Vp.standGrounds]=s.byteOffset,u[Vp.standSlopes]=c.byteOffset,d.set(r,Hp.standRMax),this.standCounts=this.int32s(3),u[Vp.standBlocksN]=this.x.forest_stand_blocks(u.byteOffset,d.byteOffset),this.hasStand=!0}setStandProfile(e,t,n=e.steep){let r=this.floats64;r[Hp.standMeshEnd]=e.meshEnd,r[Hp.standMeshFade]=e.meshFade,r[Hp.standImpEnd]=e.impEnd,r[Hp.standImpFade]=e.impFade,r[Hp.standKeepR]=e.keepR,r[Hp.standDensity]=t,r[Hp.standConeSplit]=e.coneSplit,r[Hp.standSteep]=n,r[Hp.standBoost]=e.steepBoost,r[Hp.farEnd]=e.farEnd,r[Hp.farFade]=e.farFade}setCullPads(e,t,n){this.ints[Vp.flags]=e,this.floats64[Hp.movePad]=t,this.floats64[Hp.turnPad]=n}standLists(e,t,n){return this.x.forest_stand_lists(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,e.length,t.byteOffset,t.length,n.byteOffset,n.length,this.standCounts.byteOffset),this.standCounts}updateHorizon(){this.x.forest_horizon(this.ints.byteOffset,this.floats64.byteOffset)}impostors(e,t){return this.x.forest_impostors(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t)}setCamera(e,t,n,r,i){let a=this.floats64;a[Hp.cx]=e,a[Hp.cy]=t,a[Hp.cz]=n,a[Hp.scale]=r,a.set(i,Hp.planes)}cullMeshes(e,t){let n=this.table;for(let r=0;r<e.length;r++)this.writeRecord(n,r*2*Fp,e[r]),this.writeRecord(n,(r*2+1)*Fp,t[r]);let r=this.x.forest_cull(this.ints.byteOffset,this.floats64.byteOffset);for(let r=0;r<e.length;r++)e[r].plainN=n[r*2*Fp+3],t[r].plainN=n[(r*2+1)*Fp+3];this.hasStand&&(r+=this.x.forest_stand_meshes(this.ints.byteOffset,this.floats64.byteOffset));for(let r=0;r<e.length;r++)e[r].n=n[r*2*Fp+3],t[r].n=n[(r*2+1)*Fp+3];return r}writeRecord(e,t,n){e[t]=n.matrices.byteOffset,e[t+1]=n.inst.byteOffset,e[t+2]=n.capacity,e[t+3]=0}shadows(e,t,n,r,i,a){let o=[this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t.byteOffset,n.byteOffset,r.byteOffset],s=this.x.forest_shadows(...o,i,a);return this.hasStand?this.x.forest_stand_shadows(...o,s,a):s}};function Kp({count:e,stride:t,cells:n,standCount:r=0,standCells:i=0,standBlocks:a=0,standRowTrees:o=1}){try{if(!Up)return null;let s=(e+512)*80,c=n*48+Bp*Bp*4+Lp*258*4,l=(r+o)*16+r*6+i*4+a*48+512,u=s+e*(28+t*4+1+4)+c+l+131072,d=1048576+u,f=Math.ceil((d+Pp)/Np),p=new WebAssembly.Memory({initial:f,maximum:f}),m=new WebAssembly.Instance(Up,{env:{memory:p}}),h=m.exports.__heap_base.value;return new Gp(m,p,h,Math.ceil((h+u)/16)*16,f*Np)}catch(e){return console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e),null}}var qp=.123,Jp={high:11e4,low:12e3},Yp=1.15,Xp=.15,Zp=.97,Qp=1.012,$p=.8,em=7,tm=16,nm=25;function rm(e,t,r){let i=new n(e,t,r,ae,Le);return i.minFilter=p,i.magFilter=p,i.generateMipmaps=!1,i.needsUpdate=!0,i}var im=class{constructor({kernel:e,render:t,inst:n,count:r,rows:i,material:a,quad:o,parent:s}){this.kernel=e,this.capacity=r,this.flags=em,this.useBudget=!0,this.density=1,this.n=0,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.horizonAt={x:1/0,y:0,z:0},this.forceRefresh=!1;let c=e.floats(i*512*4);for(let e=0;e<r;e++)c[e*4]=n[e*3],c[e*4+1]=n[e*3+1],c[e*4+2]=n[e*3+2];a.uniforms.uTreeXf.value=rm(t,2048,i),a.uniforms.uTreeInst.value=rm(c,512,i),this.uDensity=a.uniforms.uDensity,this.ring=new gp(1,r);let l=new Ge;l.setIndex(o.index),l.setAttribute(`position`,o.attributes.position),l.setAttribute(`uv`,o.attributes.uv),l.setAttribute(`aTree`,this.ring.current),l.instanceCount=0,this.geometry=l,this.mesh=new Bt(l,a),this.mesh.frustumCulled=!1,this.mesh.visible=!1,s.add(this.mesh)}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}update(e,t,n,r,i,a,o){this.rebuilt=!1;let{kernel:s}=this,c=this.horizonAt,l=t-c.x,u=n-c.y,d=r-c.z,f=l*l+u*u+d*d,p=!a&&f>=tm;if(!this.isStale(e,t,n,r,i,a))return p&&this.rebuildHorizon(t,n,r,i,o),this.mesh.visible=this.n>0,this.n;!a&&f>=nm&&this.rebuildHorizon(t,n,r,i,o),this.rebuilt=!0;let m=e.matrixWorld.elements,h=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-m[8],fy:-m[9],fz:-m[10],scale:i,p0:h[0],p5:h[5],low:a}),s.setCamera(t,n,r,i,pp);let g=a?this.flags&-3:this.flags,_=this.ring.write,v=e=>(s.setImpostorProfile(o,e,g,15,qp),s.impostors(_,this.capacity)),y=a?Jp.low:Jp.high,b=this.useBudget?this.density:1,x=v(b);for(;this.useBudget&&x>y*1.5&&b>Xp;)b=Math.max(Xp,b*$p),x=v(b);return this.uDensity.value=b,this.useBudget?(this.density=x>y?Math.max(Xp,b*Zp):x<y*.8?Math.min(1,b*Qp):b,this.forceRefresh=x>y*Yp):this.forceRefresh=!1,this.ring.commit(x)&&(this.geometry.attributes.aTree=this.ring.current),this.geometry.instanceCount=x,this.mesh.visible=x>0,this.n=x,x}rebuildHorizon(e,t,n,r,i){this.kernel.setCamera(e,t,n,r,pp),this.kernel.setImpostorProfile(i,this.density,this.flags,15,qp),this.kernel.updateHorizon(),Object.assign(this.horizonAt,{x:e,y:t,z:n})}hide(){this.mesh.visible=!1,this.last.x=1/0,this.horizonAt.x=1/0}setOptions({flags:e=this.flags,budget:t=this.useBudget}){this.flags=e,this.useBudget=t,this.density=1,this.last.x=1/0,this.horizonAt.x=1/0}},am=e=>`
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
  ${yp(e)}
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
`,om=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vTint;
  varying float vHeight;
  ${bp}

  void main() {
    vec3 N = normalize(vWorldNormal);
    float ao = mix(0.26, 1.0, smoothstep(0.0, 0.9, vHeight));
    vec3 albedo = vec3(0.046, 0.076, 0.050) * needleTint(vTint) * (0.85 + 0.3 * vHeight);
    float snow = smoothstep(0.45, 0.92, N.y) * mix(0.015, 0.10, fract(vTint * 7.31)) * smoothstep(0.2, 0.6, vHeight);
    vec3 col = shadeSpruce(albedo, vec3(0.88, 0.91, 0.96), N, N, ao, snow, vWorldPos, 1.0);
    gl_FragColor = vec4(applyAtmosphere(col, vWorldPos), 0.55);
  }
`;function sm(e,t){let n=[],r=[],i=[],a=e=>{let n=t[e],r=t[e+1]||[1,0];return(n[1]-r[1])/Math.max(r[0]-n[0],.001)};t.forEach(([i,o],s)=>{let c=a(Math.min(s,t.length-1));for(let t=0;t<e;t++){let a=(t+s*.5)/e*Math.PI*2,l=new G(Math.cos(a),c*.32+.22,Math.sin(a)).normalize();n.push(Math.cos(a)*o,i,Math.sin(a)*o),r.push(l.x,l.y,l.z)}});let o=n.length/3;n.push(0,1,0),r.push(0,1,0);for(let n=0;n+1<t.length;n++)for(let t=0;t<e;t++){let r=n*e+t,a=n*e+(t+1)%e,o=(n+1)*e+t,s=(n+1)*e+(t+1)%e;i.push(r,o,a,a,o,s)}let s=(t.length-1)*e;for(let t=0;t<e;t++)i.push(s+t,o,s+(t+1)%e);let c=new Ge;return c.setAttribute(`position`,new rt(n,3)),c.setAttribute(`normal`,new rt(r,3)),c.setIndex(i),c}function cm(e,t){let n=new w({uniforms:{...e,uStandRecords:{value:null},uKeepR:{value:1},uDensity:{value:1},uConeFrom:{value:0},uMeshEnd:{value:0},uMeshFade:{value:1},uStandSteep:{value:0},uStandBoost:{value:0}},vertexShader:am(t),fragmentShader:om});return O(n,`SPRUCE_LOW`),n}function lm(e,t,n){let r=new w({defines:{STAND_FAR:1},uniforms:{...e.uniforms,uStandRecords:{value:t}},vertexShader:am(n),fragmentShader:om});return O(r,`SPRUCE_LOW`),r}var um=2048,dm=ya/5,fm={high:{meshEnd:62,meshFade:12,steep:.62,steepTris:3e5,steepBoost:.4,impEnd:300,impFade:50,keepR:1250,coneSplit:1100,farEnd:6500,farFade:900,budget:21e4},weak:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:0,impEnd:70,impFade:20,keepR:110,coneSplit:0,farEnd:6500,farFade:900,budget:6e3},low:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:1.8,impEnd:160,impFade:30,keepR:520,coneSplit:0,farEnd:6500,farFade:900,budget:6e4}},pm=40,mm=4e4,hm=11e4,gm=3e5,_m=1.15,vm=.12,ym=.97,bm=1.012,xm=.8,Sm=.05,Cm=.01,wm=.08,Tm=[[.05,.94],[.5,.54]],Em=[[.04,1]];function Dm(e,t){let r=new n(e,um,t,y,qe);return r.internalFormat=`RGBA32UI`,r.minFilter=p,r.magFilter=p,r.generateMipmaps=!1,r.needsUpdate=!0,r}function Om(e,t,n,r,i,a){e.setAttribute(r,n.current),e.instanceCount=0;let o=new Bt(e,t);return o.frustumCulled=!1,o.visible=!1,o.renderOrder=a,i.add(o),o}var km=class{constructor({kernel:e,stand:t,billboardMaterial:n,siteUniforms:r,quad:i,coreHalf:a,rMax:o,parent:s}){this.kernel=e,this.stand=t,this.rMax=o,this.matrix=new Float32Array(16),this.density=1,this.weak=!1,this.steepWanted=1,this.steepShare=1,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.forceRefresh=!1,this.counts={billboards:0,near:0,far:0},this.usedDensity=1,this.otherTrees=0;let c=t.rows||Math.max(1,Math.ceil(t.count/2048)),l=t.words;l.length<c*2048*4&&(l=new Uint32Array(c*um*4),l.set(t.words));let u=Dm(l,c);this.coneMaterial=cm(r,a),this.coneMaterial.uniforms.uStandRecords.value=u,this.billboardMaterial=n,n.uniforms.uStandRecords.value=u,n.uniforms.uStandRMax.value=o;let d=new Ge;d.setIndex(i.index),d.setAttribute(`position`,i.attributes.position),d.setAttribute(`uv`,i.attributes.uv),this.lists=[{key:`billboards`,ring:new gp(1,mm),attribute:`aTree`,geometry:d,material:n,order:0},{key:`near`,ring:new gp(1,hm),attribute:`aStand`,geometry:sm(6,Tm),material:this.coneMaterial,order:-1},{key:`far`,ring:new gp(1,gm),attribute:`aStand`,geometry:sm(4,Em),material:this.coneMaterial,order:-1}];for(let e of this.lists)e.mesh=Om(e.geometry,e.material,e.ring,e.attribute,s,e.order);this.blocks=null}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}applyProfile(e,t,n,r){let i=this.coneMaterial.uniforms,a=this.billboardMaterial.uniforms;i.uKeepR.value=e.keepR,i.uDensity.value=t,i.uConeFrom.value=n?-40:e.impEnd-pm,i.uMeshEnd.value=n&&this.weak?-e.meshFade:e.meshEnd,i.uMeshFade.value=e.meshFade,i.uStandSteep.value=n?0:r,i.uStandBoost.value=n?0:e.steepBoost,a.uStandSteep.value=r,a.uStandBoost.value=e.steepBoost,a.uMidEnd.value=e.meshEnd,a.uMidFade.value=e.meshFade,a.uFarEnd.value=e.impEnd,a.uFarFade.value=e.impFade,a.uDensity.value=t}update(e,t,n,r,i,a,o,s){let c=a?this.weak?fm.weak:fm.low:fm.high;this.profile=c,o&&this.kernel.setStandProfile(c,this.density,c.steep*this.steepShare),Math.abs(this.steepWanted-this.steepShare)>wm&&(this.forceRefresh=!0);let l=this.isStale(e,t,n,r,i,a);if(l&&s&&this.last.x!==1/0&&(this.forceRefresh=!0),!l||s&&this.last.x!==1/0){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],low:a});let[f,p,m]=this.lists.map(e=>e.ring.write);this.steepShare=this.steepWanted;let h=c.steep*this.steepShare,g=e=>(this.applyProfile(c,e,!o,h),o?(this.kernel.setCamera(t,n,r,i,pp),this.kernel.setStandProfile(c,e,h),this.kernel.setCullPads(a?1:3,15,qp),this.kernel.standLists(f,p,m)):(this.blocks=this.blocks||Am(this.stand),jm(this.stand,this.blocks,p,m,t,n,r,c,e))),_=e=>e[0]+e[1]+e[2],v=this.density,y=g(v);for(;(_(y)>c.budget*1.5||y[1]>=hm||y[2]>=gm)&&v>vm;)v=Math.max(vm,v*xm),y=g(v);this.usedDensity=v;let b=_(y)+this.otherTrees,x=y[0]>=mm||y[1]>=hm||y[2]>=gm;return this.density=b>c.budget||x?Math.max(vm,v*ym):b<c.budget*.8?Math.min(1,v*bm):v,this.forceRefresh=(b>c.budget*_m||x)&&v>vm,this.lists.forEach((e,t)=>{let n=y[t];e.ring.commit(n)&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=n,e.mesh.visible=n>0,this.counts[e.key]=n}),b}pushMeshesWithoutKernel(e,t,n,r,i,a,o,s){if(this.weak||!this.profile)return 0;let{floats:c,words:l,cellStart:u}=this.stand,{meshEnd:d,meshFade:f}=this.profile,p=d+f,m=p/a,h=this.matrix,g=ya*16/2,_=e=>Math.min(ya-1,Math.max(0,Math.floor((e+g)/16))),v=_(n+m),y=_(i+m),b=0;for(let g=_(i-m);g<=y;g++)for(let y=_(n-m);y<=v;y++){let m=ja(y,g),_=u[m+1];for(let g=u[m];g<_;g++){let u=g*4,m=c[u],_=c[u+1],v=c[u+2],y=l[u+3],x=(y&511)/8,S=_+x*.5,C=Math.hypot(m-n,S-r,v-i)*a;if(C>=p)continue;let w=(y>>>9&127)/16;if(!hp(m,S,v,x*.6+w*1.45+.6))continue;let T=y>>>16&3,E=w/this.rMax[T],D=x/hn,O=(Math.imul(g,41)&63)*(Math.PI/32),k=Math.cos(O),A=Math.sin(O);h[0]=k*E,h[2]=-A*E,h[5]=D,h[8]=A*E,h[10]=k*E,h[12]=m,h[13]=_,h[14]=v,h[15]=1;let j=(y>>>18&63)/63;if(C<o+s&&e[T].push(h,0,j,C<=o?1:1-(C-o)/s,T),C>=o){let e=1;C<o+s?e=-(1-(C-o)/s):C>d&&(e=1-(C-d)/f),t[T].push(h,0,j,e,T)}b++}}return b}noteMeshTriangles(e){let t=this.profile?this.profile.steepTris:0;e>t?this.steepWanted=Math.max(0,this.steepWanted-Sm):e<t*.75&&(this.steepWanted=Math.min(1,this.steepWanted+Cm))}total(){return this.counts.billboards+this.counts.near+this.counts.far}};function Am(e){let t=[],n=dm;for(let r=0;r<n*n;r++){let n=e.cellStart[r*25],i=e.cellStart[(r+1)*25];if(i<=n)continue;let a=1/0,o=-1/0,s=1/0,c=-1/0,l=1/0,u=-1/0;for(let t=n;t<i;t++){let n=e.floats[t*4],r=e.floats[t*4+1],i=e.floats[t*4+2];a=Math.min(a,n),o=Math.max(o,n),s=Math.min(s,r),c=Math.max(c,r+36),l=Math.min(l,i),u=Math.max(u,i)}t.push({a:n,b:i,x:(a+o)/2,y:(s+c)/2,z:(l+u)/2,r:.5*Math.hypot(o-a,c-s,u-l)+24})}return t}function jm(e,t,n,r,i,a,o,s,c){let l=0,u=0;for(let d of t){let t=Math.hypot(d.x-i,d.y-a,d.z-o);if(t-d.r>s.farEnd+s.farFade||!hp(d.x,d.y,d.z,d.r+t*.123+15))continue;let f=Math.max(1,t-d.r-15),p=s.keepR/f,m=Math.min(1,Math.max(0,(f-350)/550)),h=Math.min(1,p*Math.sqrt(p))*(1+(c-1)*m*m*(3-2*m)),g=t<s.coneSplit;for(let t=d.a;t<d.b;t++)(e.words[t*4+3]>>>24)/256>h||(g&&l<n.length?n[l++]=t:!g&&u<r.length&&(r[u++]=t))}return[0,l,u]}var Mm=24e3,Nm=8e4,Pm=22e4,Fm=40,Im=.5,Lm=80,Rm=40,zm=24,Bm=.03,Vm=420,Hm=10,Um=12,Wm=64,Gm=128,Km=128,qm=[[.05,.94],[.5,.54]],Jm=[[.04,1]],Ym=e=>Math.min(1,Math.max(0,(e-.35)/.35)),Xm=class{constructor({tiles:e,coneMaterial:t,billboardMaterial:n,quad:r,rMax:i,parent:a}){this.tiles=e,this.elev=e.terrainData.outerElev,this.elevSize=e.terrainData.outerSize,this.rMax=i,this.matrix=new Float32Array(16),this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,density:0,low:!1},this.counts={billboards:0,near:0,far:0},this.order=new Uint32Array(8192),this.bucketOf=new Uint8Array(8192),this.sorted=new Uint32Array(8192),this.bucketCounts=new Uint32Array(129);let o=new Ge;o.setIndex(r.index),o.setAttribute(`position`,r.attributes.position),o.setAttribute(`uv`,r.attributes.uv);let s=(e,t,n,r,i,o)=>{let s=new gp(1,t);r.setAttribute(n,s.current),r.instanceCount=0;let c=new Bt(r,i);return c.frustumCulled=!1,c.visible=!1,c.renderOrder=o,a.add(c),{key:e,cap:t,ring:s,attribute:n,geometry:r,mesh:c}};this.lists=[s(`billboards`,Mm,`aTree`,o,n,0),s(`near`,Nm,`aStand`,sm(6,qm),t,-1),s(`far`,Pm,`aStand`,sm(4,Jm),t,-1)]}_isStale(e,t,n,r,i,a,o){let s=this.last,c=e.matrixWorld.elements,l=e.projectionMatrix.elements,u=t-s.x,d=n-s.y,f=r-s.z;return this.tiles.changed||u*u+d*d+f*f>=100||a!==s.low||Math.abs(i-s.scale)>s.scale*.04||Math.abs(l[0]-s.p0)>s.p0*.015||Math.abs(l[5]-s.p5)>s.p5*.015||Math.abs(o-s.density)>.02||-c[8]*s.fx-c[9]*s.fy-c[10]*s.fz<.9962}update(e,t,n,r,i,a,o,s,c,l){if(!this._isStale(e,t,n,r,i,a,s)){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],density:s,low:a}),this.tiles.changed=!1;let f=this._fill(t,n,r,i,o,s,c,l);return this.lists.forEach((e,t)=>{e.ring.commit(f[t])&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=f[t],e.mesh.visible=f[t]>0,this.counts[e.key]=f[t]}),f[0]+f[1]+f[2]}_lowestGround(e,t){let n=this.elevSize,r=this.elev,i=(n-1)/(2*Y),a=Math.max(0,Math.min(n-2,Math.floor((e+Y)*i))),o=Math.max(0,Math.min(n-2,Math.floor((t+Y)*i)))*n+a,s=o+n;return Math.min(r[o],r[o+1],r[s],r[s+1])}_lineBlocked(e,t,n,r,i,a){for(let o=1;o<=Hm;o++){let s=o/11;if(this._lowestGround(e+(r-e)*s,n+(a-n)*s)-Um>t+(i-t)*s)return!0}return!1}_behindRidge(e,t,n,r){let i=e.y1+zm;return this._lineBlocked(t,n,r,e.x-Km,i,e.z-Km)&&this._lineBlocked(t,n,r,e.x+Km,i,e.z-Km)&&this._lineBlocked(t,n,r,e.x-Km,i,e.z+Km)&&this._lineBlocked(t,n,r,e.x+Km,i,e.z+Km)}_visibleTiles(e,t,n,r){let{tiles:i}=this.tiles;i.length>this.order.length&&(this.order=new Uint32Array(i.length*2),this.bucketOf=new Uint8Array(i.length*2),this.sorted=new Uint32Array(i.length*2));let{order:a,bucketOf:o,sorted:s,bucketCounts:c}=this;c.fill(0);let l=0;for(let s=0;s<i.length;s++){let u=i[s];if(u.y1<u.y0)continue;let d=(u.y0+u.y1)/2,f=(u.y1-u.y0)/2,p=Math.sqrt(2*Km*Km+f*f)+zm,m=u.x-e,h=d-t,g=u.z-n,_=Math.sqrt(m*m+h*h+g*g);if(u.viewD=_,u.viewR=p,_-p>r||!hp(u.x,d,u.z,p+_*.123+15)||_-p>Vm&&this._behindRidge(u,e,t,n))continue;let v=Math.min(127,Math.floor(_/Wm));a[l]=s,o[l]=v,c[v+1]++,l++}for(let e=1;e<=Gm;e++)c[e]+=c[e-1];for(let e=0;e<l;e++)s[c[o[e]]++]=a[e];return l}_fill(e,t,n,r,i,a,o,s){let c=i.farEnd+i.farFade+15,[l,u,d]=this.lists.map(e=>e.ring.write),f=s?-40:i.impEnd,p=s?0:i.steepBoost,m=s?0:o,h=f+i.impFade+15,g=f*(1+p)+i.impFade+15,_=this._visibleTiles(e,t,n,c),{tiles:v}=this.tiles,y=0,b=0,x=0;for(let o=0;o<_;o++){let _=v[this.sorted[o]],S=_.viewD,C=_.viewR,w=Math.max(0,S-C-15),T=(_.y0+_.y1)/2-t,E=(Math.abs(T)+C+15)/Math.max(S-C-15,1)>.35?g:h,D=S<i.coneSplit,O=w>E&&w*r*(1-m)>i.meshEnd;for(let o=6;o>=0;o--){let h=_.layers[o];if(!h||!h.ready||!h.n)continue;let g=ar(o)/256;if(O||!h.floats){let e=$o(w,i.keepR,a);if(e<=g)continue;let t=or(o)/256,n=Math.min(h.n,Math.ceil(h.n*((e-g)/(t-g)+Bm))),r=h.start+n;if(D)for(let e=h.start;e<r&&b<u.length;e++)u[b++]=e;else for(let e=h.start;e<r&&x<d.length;e++)d[x++]=e;continue}let{floats:v,words:S}=h;for(let o=0;o<h.n;o++){let g=o*4,_=S[g+3],C=(_&511)*.125,w=v[g],T=v[g+2],E=v[g+1]+C*.5,D=w-e,O=E-t,k=T-n,A=Math.sqrt(D*D+O*O+k*k);if(A>c)continue;let j=(_>>>9&127)*.0625*4;if(!hp(w,E,T,C*.75+j+A*.123+15))continue;let M=A+30;if(M*(1-m*Ym(Math.max(0,Math.abs(O)-30)/Math.max(M,1)))*r<i.meshEnd)continue;let N=Math.max(0,Math.abs(O)-15)/Math.max(A+15,1),P=(Math.abs(O)+15)/Math.max(A-15,1),F=h.start+o;!s&&A<=f*(1+p*Ym(P))+i.impFade+15&&y<l.length&&(l[y++]=F),A>=f*(1+p*Ym(N))-Fm-15&&(_>>>24)/256<=$o(Math.max(0,A-15),i.keepR,a)&&(A<i.coneSplit?b<u.length&&(u[b++]=F):x<d.length&&(d[x++]=F))}}}return[y,b,x]}pushMeshes(e,t,n,r,i,a,o,s,c,l,u){if(u||!c)return 0;let{meshEnd:d,meshFade:f}=c,p=d+f,m=p/(a*(1-l)),h=this.matrix,g=0;for(let c of this.tiles.tiles)if(!(Math.max(Math.abs(c.x-n),Math.abs(c.z-i))-Km>m))for(let u=0;u<7;u++){let _=c.layers[u];if(!_||!_.ready||!_.floats)continue;let{floats:v,words:y}=_;for(let c=0;c<_.n;c++){let u=c*4,_=y[u+3],b=v[u],x=v[u+1],S=v[u+2],C=(_&511)*.125,w=x+C*.5,T=b-n,E=w-r,D=S-i,O=T*T+E*E+D*D;if(O>m*m)continue;let k=Math.sqrt(O),A=Ym(Math.abs(E)/Math.max(k,1)),j=k*(1-l*A)*a;if(j>=p)continue;let M=(_>>>9&127)*.0625;if(!hp(b,w,S,C*.6+M*1.45+.6))continue;let N=k*a/(1-(l>0?Im:0)*A),P=_>>>16&3,F=M/this.rMax[P],I=C/hn,L=sr(y[u],y[u+2])*(Math.PI/32),ee=Math.cos(L),R=Math.sin(L);h[0]=ee*F,h[2]=-R*F,h[5]=I,h[8]=R*F,h[10]=ee*F,h[12]=b,h[13]=x,h[14]=S,h[15]=1;let z=(_>>>18&63)/63;if(N<o+s&&e[P].push(h,0,z,N<=o?1:1-(N-o)/s,P),N>=o){let e=1;N<o+s?e=-(1-(N-o)/s):j>d&&(e=1-(j-d)/f),t[P].push(h,0,z,e,P)}g++}}return g}writeShadows(e,t,n,r,i,a,o,s,c){let l=i;for(let i of this.tiles.tiles)if(!(Math.max(Math.abs(i.x-o),Math.abs(i.z-c))-Km>Lm))for(let u=0;u<7;u++){let d=i.layers[u];if(!d||!d.ready||!d.floats||!d.grounds)continue;let{floats:f,words:p,grounds:m,slopes:h}=d;for(let i=0;i<d.n;i++){if(l>=a)return l;let u=f[i*4],d=f[i*4+2],g=p[i*4+3],_=m[i],v=u-o,y=_-s,b=d-c,x=v*v+y*y+b*b;if(x>6400)continue;let S=g>>>16&3,C=(g>>>9&127)*.0625,w=(g&511)*.125,T=3.15*C/this.rMax[S],E=12.6*w/hn;if(!hp(u,_,d,T*1.6+Math.min(E*1.75,22)+2))continue;let D=Math.sqrt(x),O=h[i*2]/Rm,k=h[i*2+1]/Rm,A=1/Math.sqrt(O*O+1+k*k);e[l*3]=u,e[l*3+1]=_,e[l*3+2]=d,t[l*3]=-O*A,t[l*3+1]=A,t[l*3+2]=-k*A,n[l*4]=T,n[l*4+1]=E,n[l*4+2]=.85*(D<Lm*.75?1:(Lm-D)/(Lm*.25)),n[l*4+3]=0,r[l]=(g>>>18&63)/63,l++}}return l}total(){return this.counts.billboards+this.counts.near+this.counts.far}},Zm=16,Qm=3,$m=.86,eh=.34,th=[2,6],nh=[13,25],rh=[22,33],ih=[10,24],ah=[[.88,.22],[.6,.16],[.54,.14],[.7,.2]],oh=.016,sh=1.12,ch=3,lh=.66,uh=.66,dh=18,fh=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function ph(e,t){let n=e*oh,r=t*oh,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=fh(i,a),d=fh(i+1,a),f=fh(i,a+1),p=fh(i+1,a+1);return(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l}function mh(e,t,n,r){let i=Math.ceil(2*r/Zm),a=new Uint8Array(i*i),o=e=>Math.max(0,Math.min(i-1,Math.floor((e+r)/Zm)));for(let r=0;r<n;r++)a[o(e[r*t+2])*i+o(e[r*t])]=1;let s=new Int32Array((i+1)*(i+1));for(let e=0;e<i;e++){let t=0;for(let n=0;n<i;n++)t+=a[e*i+n],s[(e+1)*(i+1)+n+1]=s[e*(i+1)+n+1]+t}let c=(e,t,n,r)=>{let a=Math.max(0,e),o=Math.min(i,t),c=Math.max(0,n),l=Math.min(i,r);return o<=a||l<=c?0:(s[l*(i+1)+o]-s[c*(i+1)+o]-s[l*(i+1)+a]+s[c*(i+1)+a])/((t-e)*(r-n))},l=Qm,u=new Float32Array(n);for(let r=0;r<n;r++){let n=o(e[r*t]),i=o(e[r*t+2]),a=Math.min(c(n-l,n,i-l,i+l+1),c(n+1,n+l+1,i-l,i+l+1),c(n-l,n+l+1,i-l,i),c(n-l,n+l+1,i+1,i+l+1));u[r]=Di($m,eh,a)}return u}function hh(e,t,n,r){let i=.12+.4*t+.08*n,a=r?.11+.04*n:0,o=.15*(1-t)*(1-.75*n);return e<i?0:e<i+a?3:e<i+a+o?2:1}var gh=(e,t)=>e[0]+(e[1]-e[0])*t;function _h(e,t,n){return e===0?gh(th,t**1.25):e===2?gh(rh,t):e===3?gh(ih,t):gh(nh,.62*t+.38*n)}function vh({matrices:e,ground:t,stride:n,count:r,coreHalf:i,keepAdult:a}){let o=mh(t,n,r,i),s=new Uint8Array(r),c=new Set(a);for(let i=0;i<r;i++){let r=i*n,a=i*16,l=t[r],u=t[r+1],d=t[r+2],f=t[r+8],p=fh(f*917.3+i*.013,l*.37),m=fh(f*411.9-i*.007,d*.53),h=fh(d*.71+f*53.1,l*.29+i*.003),g=o[i],_=Di(2520,2840,u),v=.75*(t[r+6]/3.15),y=c.has(i)?1:hh(p,g,_,v<=lh);s[i]=y;let b=1-.46*_,x=ph(l,d),S=.82+.36*x,C=y===0?_h(y,m,x):_h(y,m,x)*b*S,w=Math.max(C,v*ch),T=sa[y].rMax,E=ah[y][0]+h*ah[y][1],D=w/hn,O=D*E;O=y===3?Math.max(O*.7,v*uh/sa[y].trunk):Math.max(O,v*sh/T);let k=Math.hypot(e[a],e[a+1],e[a+2]),A=Math.hypot(e[a+4],e[a+5],e[a+6]),j=O/k,M=D/A;for(let t of[0,1,2])e[a+t]*=j,e[a+4+t]*=M,e[a+8+t]*=j;let N=u-e[a+13];e[a+13]=u-N*Math.min(1,w/dh)}return{looks:s,edge:o}}var yh=36e4,bh=5900,xh=20261122,Sh=.03,Ch=.022,wh=.012,Th=1400;async function Eh(){try{let e=await fetch(K.forestMaskUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await createImageBitmap(await e.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),n=new OffscreenCanvas(t.width,t.height).getContext(`2d`,{willReadFrequently:!0});n.drawImage(t,0,0);let r=n.getImageData(0,0,t.width,t.height).data,i=new Uint8Array(t.width*t.height);for(let e=0;e<i.length;e++)i[e]=r[e*4];let a=t.width;return t.close(),{size:a,data:i}}catch(e){return console.error(`Forest mask failed to load, falling back to elevation and aspect only`,e),null}}var Dh=await Eh();function Oh(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var kh=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Ah(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function jh(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Ah(n,r),l=Ah(n+1,r),u=Ah(n,r+1),d=Ah(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function Mh(e,t){let n=2*J/t,r=new Float32Array(t*t).fill(1e6);for(let i of e)for(let e=0;e+1<i.points.length;e++){let[a,o]=i.points[e],[s,c]=i.points[e+1],l=Math.max(1,Math.ceil(Math.hypot(s-a,c-o)/(n*.5)));for(let e=0;e<=l;e++){let i=e/l,u=Math.floor((a+(s-a)*i+J)/n),d=Math.floor((o+(c-o)*i+J)/n);u>=0&&d>=0&&u<t&&d<t&&(r[d*t+u]=0)}}let i=n,a=n*Math.SQRT2;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let o=e*t+n,s=r[o];n>0&&(s=Math.min(s,r[o-1]+i)),e>0&&(s=Math.min(s,r[o-t]+i),n>0&&(s=Math.min(s,r[o-t-1]+a)),n+1<t&&(s=Math.min(s,r[o-t+1]+a))),r[o]=s}for(let e=t-1;e>=0;e--)for(let n=t-1;n>=0;n--){let o=e*t+n,s=r[o];n+1<t&&(s=Math.min(s,r[o+1]+i)),e+1<t&&(s=Math.min(s,r[o+t]+i),n+1<t&&(s=Math.min(s,r[o+t+1]+a)),n>0&&(s=Math.min(s,r[o+t-1]+a))),r[o]=s}return{field:r,n:t,cell:n}}function Nh(e){return e<55?Sh:e<170?Sh+-.008*((e-55)/115):e<Th?Ch+-.009999999999999998*((e-170)/1230):wh}function Ph(e,t,n=t,r=null){let i=Oh(xh),a=e.meta.resort?e.meta.resort.pistes:[],o=(e.meta.resort?.pisteAreas??[]).map(e=>({points:[...e.points,e.points[0]]})),s=Mh([...a,...o],512),c=Dh?Dh.size:1024,l=2*J/c,u=l*l,d=e.coreElev,f=e.coreSize,p=2*J/(f-1),m=(e,t)=>s.field[Math.floor((t+J)/s.cell)*s.n+Math.floor((e+J)/s.cell)],h=new Uint32Array((c+1)*(c+1));if(Dh)for(let e=0;e<c;e++){let t=0;for(let n=0;n<c;n++)t+=Dh.data[e*c+n],h[(e+1)*(c+1)+n+1]=h[e*(c+1)+n+1]+t}let g=(e,t,n)=>{let r=Math.max(0,e-n),i=Math.min(c,e+n+1),a=Math.max(0,t-n),o=Math.min(c,t+n+1);return(h[o*(c+1)+i]-h[a*(c+1)+i]-h[o*(c+1)+r]+h[a*(c+1)+r])/((i-r)*(o-a)*255)},_=new Float32Array(c*c),v=new Float32Array(c*c),y=0,b=0;for(let e=0;e<c;e++){let t=-J+(e+.5)*l;if(Math.abs(t)>bh)continue;let n=Math.min(f-2,Math.max(1,Math.round((t+J)/p)));for(let r=0;r<c;r++){let i=-J+(r+.5)*l;if(Math.abs(i)>bh)continue;let a=Math.min(f-2,Math.max(1,Math.round((i+J)/p))),o=n*f+a,s=d[o];if(s<1750||s>2985)continue;let h=(d[o+1]-d[o-1])/(2*p),x=(d[o+f]-d[o-f])/(2*p),S=h*h+x*x;if(S>.76)continue;let C=kh(.06,.42,-x/Math.sqrt(1+S)),w=m(i,t),T;Dh?(T=kh(.12,.62,Dh.data[e*c+r]/255),!K.bareSlopes&&w<45&&s<2800&&(T=Math.max(T,kh(.08,.4,g(r,e,3))*(1-kh(25,45,w)*.6)))):T=(1-C)*(1-kh(2500,2800,s));let E=1-.93*kh(2540,2900,s),D=kh(.46,.72,jh(i*.0068+3.1,t*.0068-1.7)),O=kh(2480,2760,s),k=1-O+O*D*2.3,A=T*E*k*(1-.74*C),j=(K.bareSlopes?0:42e-5)*(1-T)*(1-C)*kh(.6,.8,jh(i*.011-5.3,t*.011+2.2))*(1-kh(2820,2950,s)),M=u*Math.max(0,Nh(w)-wh)*A,N=u*(wh*A+j);_[e*c+r]=M,v[e*c+r]=N,y+=M,b+=N}}let x=Math.min(1,Math.max(0,yh*.97-y)/Math.max(1,b)),S=new Float32Array(yh*16),C=new Float32Array(yh),w=new Float32Array(yh*10),T=[],E=new ne,D=0;for(let n=0;n<c&&D<yh;n++)for(let r=0;r<c&&D<yh;r++){let a=n*c+r,o=_[a]+v[a]*x;if(o<=0)continue;let s=Math.floor(o);if(i()<o-s&&s++,!s)continue;let u=Math.ceil(Math.sqrt(s));for(let a=0;a<s&&D<yh;a++){let s=-J+(r+(a%u+i())/u)*l,c=-J+(n+(Math.floor(a/u)+i())/u)*l,d=i(),f=i(),p=i()*Math.PI*2,h=i(),g=(i()-.5)*.03,_=(i()-.5)*.03,v=i(),y=e.sampleTerrain(s,c);if(y.slopeDeg>41)continue;let b=pe.clamp((2980-y.rawY)/560,.56,1.3),x=(.82+d*.46)*b**.55,O=(.92+f*f*.92)*b;if(!t(s,c,2.4+1.5*x))continue;let k=.62+Math.max(0,y.slopeDeg-16)*.032,A=y.y-k*x;E.position.set(s,A,c),E.rotation.set(g,p,_),E.scale.set(x,O,x),E.updateMatrix(),E.matrix.toArray(S,D*16),C[D]=h;let j=m(s,c),M=D*10;w[M]=s,w[M+1]=y.y,w[M+2]=c,w[M+3]=y.nx,w[M+4]=y.ny,w[M+5]=y.nz,w[M+6]=3.15*x,w[M+7]=12.6*O,w[M+8]=v,w[M+9]=+(o<.16),j<62&&T.length<130&&T.push({index:D,x:s,y:A,z:c,sc:x,hScale:O,yaw:p,tint:h}),D++}}let O=S.slice(0,D*16),k=w.slice(0,D*10),{looks:A,edge:j}=vh({matrices:O,ground:k,stride:10,count:D,coreHalf:J,keepAdult:T.map(e=>e.index)});for(let e of T){let t=e.index*16;e.y=O[t+13],e.sc=Math.hypot(O[t],O[t+1],O[t+2]),e.hScale=Math.hypot(O[t+4],O[t+5],O[t+6])}let M=fo({terrainData:e,pistes:a,isClear:t,ground:k,stride:10,count:D,edge:j}),N=Dh?Na({terrainData:e,mask:Dh,ground:k,stride:10,count:D,isClear:t,isFarFromResort:n}):null,P={count:D,stand:N,matrices:O,tints:C.slice(0,D),ground:k,looks:A,understory:M,heroTrees:T};return r?Ao(P,10,r):P}var Fh=46,Ih=14,Lh=135,Rh=3400,zh=30,Bh=6500,Vh=900,Hh=1050,Uh=250,Wh=12e3,Gh=36,Kh=.9986,qh=8,Jh=.056,Yh=1024,Xh=80,Zh=160,Qh=10,$h=85e4,eg=56e4,tg=165,ng=760,rg=1.3;function ig(e,t,n){let r=new ke,i,a=new Promise(e=>{i=e}),o=r.load(`./assets/spruce/${e}`,()=>i(!0),void 0,t=>{console.error(`Failed to load spruce texture ${e}`,t),i(!1)});return o.wrapS=Jt,o.wrapT=Jt,o.colorSpace=t?s:``,o.minFilter=Ut,o.magFilter=Be,o.anisotropy=n,{tex:o,ready:a}}function ag({matrices:e,tints:t,ground:n,looks:r,stand:i=null,farTiles:a=null,sharedUniforms:o,terrainTextures:s,coreHalf:c,elevation:l=null,elevationSize:u=0}){let d=t.length,f=new kt;f.visible=!1;let p={needleAlbedo:ig(`needles_albedo.webp`,!0,4),needleNormal:ig(`needles_normal.webp`,!1,2),barkAlbedo:ig(`bark_albedo.webp`,!0,4),barkNormal:ig(`bark_normal.webp`,!1,2)},m={};for(let e in p)m[e]=p[e].tex;let h=!1;Promise.all(Object.values(p).map(e=>e.ready)).then(e=>{h=e.every(Boolean)});let g=jp({sharedUniforms:o,terrainTextures:s,textures:m,coreHalf:c,lodRanges:{midEnd:Lh,midFade:zh,farEnd:Bh,farFade:Vh}}),_=sa.map((e,t)=>_a(t)),v=e=>Math.min(159,Math.max(0,Math.floor((e+c)/Xh))),y=(e,t)=>((t>>4)*Qh+(e>>4))*256+(t&15)*16+(e&15),x=25601,S=Kp({count:d,stride:10,cells:x,standCount:i?i.count:0,standCells:i?i.cellStart.length:0,standBlocks:dm*dm,standRowTrees:um}),C=e=>S?S.floats(e):new Float32Array(e),w=e=>S?S.int32s(e):new Int32Array(e),E=w(x),D=new Int32Array(d);for(let t=0;t<d;t++)D[t]=y(v(e[t*16+12]),v(e[t*16+14])),E[D[t]+1]++;for(let e=1;e<E.length;e++)E[e]+=E[e-1];let O=E.slice(),k=new Int32Array(d);for(let e=0;e<d;e++)k[O[D[e]]++]=e;let A=Math.max(1,Math.ceil(d/512)),M=C((S?A*512:d)*16),N=C(d*3+12),P=C((d+4)*4),F=C(d*10),I=S?S.bytes(d):new Uint8Array(d),L=new Int32Array(_.length),ee=0;for(let i=0;i<d;i++){let a=k[i];M.set(e.subarray(a*16,a*16+16),i*16),F.set(n.subarray(a*10,(a+1)*10),i*10);let o=r[a];I[i]=o,L[o]++,N[i*3]=t[a],N[i*3+1]=a*.61803398875%1,N[i*3+2]=o;let s=i*16,c=Math.hypot(M[s],M[s+1],M[s+2]),l=Math.hypot(M[s+4],M[s+5],M[s+6]),u=.5*l*hn;F[i*10+6]=_[o].shadowRadius*c,F[i*10+7]=12.6*l,F[i*10+8]=F[i*10+8]%1+Math.round(_[o].trunkRadius*rg*c*100),P[i*4]=M[s+12]+M[s+4]*hn*.5,P[i*4+1]=M[s+13]+M[s+5]*hn*.5,P[i*4+2]=M[s+14]+M[s+6]*hn*.5,P[i*4+3]=Math.hypot(u,_[o].rMax*c*1.45)+.6,F[i*10+9]>.5&&ee++}let R=w(ee);for(let e=0,t=0;e<d;e++)F[e*10+9]>.5&&(R[t++]=e);up(S?S.ringFloats:null);let z=_.map((e,t)=>new _p(e.near,g.near,Math.min(L[t],500),f)),te=_.map((e,t)=>new _p(e.mid,g.mid,Math.min(L[t],Rh),f)),B=S;if(S){S.bind({cellStart:E,centers:P,render:M,inst:N,variantOf:I,ground:F,sparse:R,stride:10,grid:Zh,chunks:Qh,variants:_.length,coreHalf:c,cell:Xh,nearEnd:Fh,nearFade:Ih,midEnd:Lh,midFade:zh,shadowDense:tg,shadowSparse:ng,cells:x}),l&&S.setOccluders(l,u,c);let e=e=>e.matrixRing.slots.every(e=>S.owns(e.array))&&e.instRing.slots.every(e=>S.owns(e.array));z.every(e)&&te.every(e)||(B=null)}let ne=va(),re=[];for(let e=0;e<100;e++){let t=E[e*256],n=E[(e+1)*256];if(n<=t)continue;let r=new T;r.setIndex(ne.index),r.setAttribute(`position`,ne.attributes.position),r.setAttribute(`uv`,ne.attributes.uv),r.setAttribute(`aInst`,new It(N.subarray(t*3,n*3),3));let i=new xt(r,g.impostor,0);i.instanceMatrix=new It(M.subarray(t*16,n*16),16),i.count=n-t,i.frustumCulled=!1;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0;for(let e=t;e<n;e++){let t=P[e*4+3]*2.2;a=Math.min(a,P[e*4]-t),c=Math.max(c,P[e*4]+t),o=Math.min(o,P[e*4+1]-t),l=Math.max(l,P[e*4+1]+t),s=Math.min(s,P[e*4+2]-t),u=Math.max(u,P[e*4+2]+t)}f.add(i),re.push({mesh:i,n:n-t,x:(a+c)/2,y:(o+l)/2,z:(s+u)/2,r:.5*Math.hypot(c-a,l-o,u-s)})}let ie=B?new im({kernel:S,render:M,inst:N,count:d,rows:A,material:g.impostorIndexed,quad:ne,parent:f}):null,ae=sa.map(e=>e.rMax);i&&B&&B.adoptStand(i,um,dm,ae);let se=i?new km({kernel:B,stand:i,billboardMaterial:g.standImpostor,siteUniforms:g.impostor.uniforms,quad:ne,coreHalf:c,rMax:ae,parent:f}):null,ce=a&&se?new Xm({tiles:a,coneMaterial:lm(se.coneMaterial,a.texture,c),billboardMaterial:g.farImpostor(a.texture),quad:ne,rMax:ae,parent:f}):null,le={farEnd:Bh,farFade:Vh,keepFrom:1500,keepTo:4200,keepAmount:.7},ue={farEnd:Hh,farFade:Uh,keepFrom:220,keepTo:1e3,keepAmount:.65},V=null,de={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0},fe=1;function pe(e,t,n,r){V.n=0;let i=1308,a=v(e-i),o=v(e+i),s=v(n-i),l=v(n+i);for(let u=s;u<=l;u++){let s=-c+(u+.5)*Xh,l=Math.max(0,Math.abs(s-n)-Xh*.5);for(let s=a;s<=o;s++){let a=-c+(s+.5)*Xh,o=Math.max(0,Math.abs(a-e)-Xh*.5);if(o*o+l*l>i*i)continue;let d=y(s,u),f=E[d+1];for(let a=E[d];a<f;a++){let o=a*4,s=P[o],c=P[o+1],l=P[o+2],u=s-e,d=c-t,f=l-n,p=u*u+d*d+f*f;if(p>i*i)continue;let m=Math.sqrt(p),h=Math.min(1,Math.max(0,(m-qh-220)/780));if(N[a*3+1]>(1-.65*h*h*(3-2*h))*fe)continue;let g=Math.abs(d)/Math.max(m,1);m*(1-.62*(g<=.35?0:Math.min(1,(g-.35)/.35)))*r<Lh-qh*r||hp(s,c,l,P[o+3]*1.8+m*Jh)&&V.push(M,a,N[a*3],N[a*3+1],N[a*3+2])}}}return V.n}function me(e,t,n,r,i){if(!V){let e=new T;e.setIndex(ne.index),e.setAttribute(`position`,ne.attributes.position),e.setAttribute(`uv`,ne.attributes.uv),V=new _p(e,g.impostor,Math.min(d,Wh),f)}let a=e.matrixWorld.elements,o=-a[8],s=-a[9],c=-a[10],l=t-de.x,u=n-de.y,p=r-de.z;if(l*l+u*u+p*p<Gh&&i===de.scale&&o*de.fx+s*de.fy+c*de.fz>Kh)return V.n;Object.assign(de,{x:t,y:n,z:r,fx:o,fy:s,fz:c,scale:i}),V.begin();let m=pe(t,n,r,i);for(let e=0;e<4&&m>=V.capacity;e++)fe*=.82,m=pe(t,n,r,i);return m<V.capacity*.7&&fe<1&&(fe=Math.min(1,fe*1.04)),V.end(),V.n}let H=!1,he=null,ge=!1;function _e(e){let t=performance.now();ge||(ge=!0,e.domElement.addEventListener(`webglcontextrestored`,()=>{H=!1})),he&&he.forEach(e=>e.dispose());let n=new it(Yh,Yh,{depthBuffer:!0,magFilter:Be,minFilter:Ut,generateMipmaps:!0}),r=n.clone(),i=new be,a=($i-Qi)*.5,o=new lt(-ea,ea,a,-a,.1,40),s=(Qi+$i)*.5,c=e.getRenderTarget(),l=e.autoClear,u=new j;e.getClearColor(u);let d=e.getClearAlpha();e.autoClear=!1,e.setClearColor(0,0);let p=Yh/8,m=Yh/_.length;[n,r].forEach((t,n)=>{g.bake.uniforms.uBakeMode.value=n,t.scissorTest=!1,t.viewport.set(0,0,Yh,Yh),e.setRenderTarget(t),e.clear(!0,!0,!1),t.scissorTest=!0,_.forEach((n,r)=>{let a=new Bt(n.near,g.bake);a.frustumCulled=!1,i.add(a);for(let n=0;n<8;n++){let a=n/8*Math.PI*2;o.position.set(Math.sin(a)*20,s,Math.cos(a)*20),o.lookAt(0,s,0),o.updateMatrixWorld(),t.viewport.set(n*p,r*m,p,m),t.scissor.set(n*p,r*m,p,m),e.setRenderTarget(t),e.render(i,o)}i.remove(a)}),t.scissorTest=!1,t.viewport.set(0,0,Yh,Yh)}),e.setRenderTarget(c),e.autoClear=l,e.setClearColor(u,d),g.impostor.uniforms.uImpAlbedo.value=n.texture,g.impostor.uniforms.uImpNormal.value=r.texture,he=[n,r],H=!0,f.visible=!0,U.bakeMs=+(performance.now()-t).toFixed(1)}let U={ready:!1,near:0,mid:0,impostor:0,visible:0,triangles:0,lodScale:1,autoScale:1,bakeMs:0};function ve(e){if(!H)return;let t=e.matrixWorld.elements[12],n=e.matrixWorld.elements[13],r=e.matrixWorld.elements[14],i=U.lodScale*U.autoScale,o=g.impostor.uniforms;o.uLodScale.value=i;let s=b();o.uFarEnd.value=s?Hh:Bh,o.uFarFade.value=s?Uh:Vh;let c=!!(B&&ie),l=0,u=o.uFarEnd.value+o.uFarFade.value;for(let e=0;e<re.length;e++){let i=re[e],a=u+i.r,o=i.x-t,d=i.y-n,f=i.z-r,p=!c&&!s&&o*o+d*d+f*f<a*a&&hp(i.x,i.y,i.z,i.r);i.mesh.visible=p,p&&(l+=i.n)}c?l=ie.update(e,t,n,r,i,s,s?ue:le):ie&&ie.hide(),s&&!c?l=me(e,t,n,r,i):V&&(V.mesh.visible=!1,de.x=1/0),se&&(U.stand=se.update(e,t,n,r,i,s,!!B,!!(c&&ie.rebuilt)));let d=B&&se?se.profile.steep*se.steepShare:0;if(ce){let{profile:o,usedDensity:c}=se;a.update(t,r,o,c),U.far=ce.update(e,t,n,r,i,s,o,c,d,!B),se.otherTrees=U.far}for(let e of z)e.begin();for(let e of te)e.begin();let f;if(B)B.setCamera(t,n,r,i,pp),f=B.cullMeshes(z,te);else{f=ye(t,n,r,i);for(let e of z)e.plainN=e.n;for(let e of te)e.plainN=e.n;se&&(f+=se.pushMeshesWithoutKernel(z,te,t,n,r,i,Fh,Ih))}ce&&(f+=ce.pushMeshes(z,te,t,n,r,i,Fh,Ih,se.profile,d,se.weak&&!B));let p=0,m=0,h=0,_=0,v=0;for(let e of[z,te])for(let t of e)_+=t.plainN*t.triangles,v+=(t.n-t.plainN)*t.triangles;for(let e of z)p+=e.end(),m+=e.n;for(let e of te)p+=e.end(),h+=e.n;se&&B&&se.noteMeshTriangles(v),_>$h?U.autoScale=Math.min(2.6,U.autoScale*1.06):_<eg&&U.autoScale>1&&(U.autoScale=Math.max(1,U.autoScale*.985)),U.ready=!0,U.near=m,U.mid=h,U.impostor=l,U.visible=f,U.triangles=p+l*2}function ye(e,t,n,r){let i=165/r,a=i*i,o=i/.38,s=o*o,l=v(e-o),u=v(e+o),d=v(n-o),f=v(n+o),p=0;for(let i=d;i<=f;i++){let o=-c+(i+.5)*Xh,d=Math.max(0,Math.abs(o-n)-Xh*.5-4);for(let o=l;o<=u;o++){let l=-c+(o+.5)*Xh,u=Math.max(0,Math.abs(l-e)-Xh*.5-4);if(u*u+d*d>s)continue;let f=y(o,i),m=E[f+1];for(let i=E[f];i<m;i++){let o=i*4,c=P[o],l=P[o+1],u=P[o+2],d=c-e,f=l-t,m=u-n,h=d*d+f*f+m*m;if(h>s||h>a&&f*f<.1225*h||!hp(c,l,u,P[o+3]))continue;let g=Math.sqrt(h),_=Math.abs(f)/Math.max(g,1),v=g*(1-.62*(_<=.35?0:Math.min(1,(_-.35)/.35)))*r;if(v>=165)continue;p++;let y=I[i],b=N[i*3];if(v<60){let e=v<=Fh?1:1-(v-Fh)/Ih;z[y].push(M,i,b,e,y)}if(v>=Fh){let e=1;v<60?e=-(1-(v-Fh)/Ih):v>Lh&&(e=1-(v-Lh)/zh),te[y].push(M,i,b,e,y)}}}}return p}let xe=(e,t,n,r,i,a,o)=>{let s=e*10,c=F;n[o*3]=c[s],n[o*3+1]=c[s+1],n[o*3+2]=c[s+2],r[o*3]=c[s+3],r[o*3+1]=c[s+4],r[o*3+2]=c[s+5],i[o*4]=c[s+6],i[o*4+1]=c[s+7],i[o*4+2]=.85*t,i[o*4+3]=0,a[o]=c[s+8]},Se=e=>{let t=e*10;return F[t+6]*1.6+Math.min(F[t+7]*1.75,22)+2};function Ce(e,t,n,r,i,a,o,s,c){if(B&&B.owns(e)&&B.owns(t)&&B.owns(n)&&B.owns(r)){B.setCamera(o,s,c,U.lodScale*U.autoScale,pp);let l=B.shadows(e,t,n,r,i,a);return ce?ce.writeShadows(e,t,n,r,l,a,o,s,c):l}let l=i,u=F,d=v(o-tg),f=v(o+tg),p=v(c-tg),m=v(c+tg);for(let i=p;i<=m;i++)for(let p=d;p<=f;p++){let d=y(p,i),f=E[d+1];for(let i=E[d];i<f&&l<a;i++){let a=i*10;if(u[a+9]>.5)continue;let d=u[a]-o,f=u[a+1]-s,p=u[a+2]-c,m=d*d+f*f+p*p;if(m>27225||!hp(u[a],u[a+1],u[a+2],Se(i)))continue;let h=Math.sqrt(m);xe(i,h<tg*.75?1:(tg-h)/(tg*.25),e,t,n,r,l++)}}for(let i=0;i<R.length&&l<a;i++){let a=R[i],d=a*10,f=u[d]-o,p=u[d+1]-s,m=u[d+2]-c,h=f*f+p*p+m*m;if(h>ng*ng||!hp(u[d],u[d+1],u[d+2],Se(a)))continue;let g=Math.sqrt(h);xe(a,g<ng*.75?1:(ng-g)/(ng*.25),e,t,n,r,l++)}return ce?ce.writeShadows(e,t,n,r,l,a,o,s,c):l}return U.kernel=B?`wasm`:`js`,a&&(U.farTiles=a.stats),{group:f,stats:U,materials:g,prepare(e){se&&(se.weak=oe(e.getContext())),ce&&a.prepare(e,se.weak),!H&&h&&_e(e)},cull:ve,writeShadows:Ce}}var og=`
const float FLOOR_SUN_BLOCK = 0.84; // a closed spruce canopy lets through about a sixth of the direct sun
const vec3 FLOOR_SKY = vec3(0.58, 0.60, 0.64); // crowns hide part of the sky and the bounce from open snow
`,sg=`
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
`,cg=1;function lg(){let e=new URLSearchParams(window.location.search).get(`forestfloor`);return e===null?cg:Number(e===`1`)}var ug=`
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
`,dg=`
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

${ug}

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
`,fg=`
const float CORE_HALF = ${J.toFixed(1)};
const float OUTER_HALF = ${Y.toFixed(1)};
const float MAX_ELEV = ${Zt.toFixed(1)};
const float CORE_BLEND_START = ${$t.toFixed(1)};
const float CORE_BLEND_END = ${en.toFixed(1)};
const float OUTER_CELL_M = ${(2*Y/176).toFixed(6)};

float outerShare(vec2 p) { return smoothstep(CORE_BLEND_START, CORE_BLEND_END, max(abs(p.x), abs(p.y))); }
`,pg=`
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
`,mg=`
float fixedVertexHeight(vec2 wxz) {
  float h = gridHeight(uOuterDem, uOuterSize, wxz, OUTER_HALF);
  // Tucked under the core's rim so the two meshes never fight for depth.
  float edgeDist = max(abs(wxz.x), abs(wxz.y));
  if (edgeDist < CORE_HALF + 80.0) h -= (1.0 - smoothstep(CORE_HALF - 380.0, CORE_HALF + 80.0, edgeDist)) * 22.0;
  return h;
}
`,hg=`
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
`,gg=`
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
`,_g=120,vg=2,yg=36,bg=.9995,xg=32,Sg=12.6,Cg=22,wg=e=>e<0?0:e>1?1:e;function Tg({matrices:e,ground:r,stride:i,looks:a,count:o,coreHalf:s}){let c=Math.ceil(2*s/xg),l=e=>Math.max(0,Math.min(c-1,Math.floor((e+s)/xg))),u=new Int32Array(c*c+1),d=new Int32Array(o);for(let t=0;t<o;t++)d[t]=l(e[t*16+14])*c+l(e[t*16+12]),u[d[t]+1]++;for(let e=1;e<u.length;e++)u[e]+=u[e-1];let f=u.slice(),p=new Int32Array(o);for(let e=0;e<o;e++)p[f[d[e]]++]=e;let m=new Float32Array(14400),h=new Float32Array(14400),g=new Uint8Array(28800),_=new n(g,_g,_g,D,t);_.magFilter=Be,_.minFilter=Be,_.wrapS=Tt,_.wrapT=Tt;let v=new G(0,0,1/240),y={x:1/0,z:0,sx:0,sy:0,sz:0};function b(t,n,o,s,c,l,u){let d=t*16,f=t*i,p=e[d+12],g=e[d+14],_=ga(a[t])*Math.hypot(e[d],e[d+1],e[d+2]),v=Sg*Math.hypot(e[d+4],e[d+5],e[d+6]),y=r[f+4],b=Math.max(.26,r[f+3]*n.x+y*n.y+r[f+5]*n.z),x=v*Math.max(.35,y)/b*o,S=Math.max(_*.6,Math.min(x,v*1.75,Cg)),C=_*1.2,w=S+_*.85,T=_*1.2+S*.06,E=Math.abs(s)*Math.max(C,w)+Math.abs(c)*T,D=Math.abs(c)*Math.max(C,w)+Math.abs(s)*T,O=Math.max(0,Math.floor((p-E-l)/vg)),k=Math.min(119,Math.ceil((p+E-l)/vg)),A=Math.max(0,Math.floor((g-D-u)/vg)),j=Math.min(119,Math.ceil((g+D-u)/vg));for(let e=A;e<=j;e++){let t=u+(e+.5)*vg-g;for(let n=O;n<=k;n++){let r=l+(n+.5)*vg-p,i=r*s+t*c,a=Math.abs(-r*c+t*s),o=a*a+i*i,u=_*1.1;if(o<u*u){let t=1-Math.sqrt(o)/u;h[e*_g+n]+=t*t*.84}if(i>-_*.3&&i<w){let t=wg(i/S),r=_*(.68-.58*t)+_*(.14+t*.26)*.3,o=_*(.14+t*.26)+.2,s=wg((r+o-a)/(2*o));m[e*_g+n]+=s*wg(1.2-t*.28)*wg((w-i)/(_*.85+.4))}}}}function x(e,t,n){let r=e-y.x,i=t-y.z,a=n.x*y.sx+n.y*y.sy+n.z*y.sz>bg;if(r*r+i*i<yg&&a)return;Object.assign(y,{x:e,z:t,sx:n.x,sy:n.y,sz:n.z});let o=Math.round(e/vg)*vg,s=Math.round(t/vg)*vg,d=o-120,f=s-120;m.fill(0),h.fill(0);let x=Math.hypot(n.x,n.z),S=x>.001?-n.x/x:1,C=x>.001?-n.z/x:0,w=l(d-28),T=l(d+240+28),E=l(f-28),D=l(f+240+28);for(let e=E;e<=D;e++)for(let t=w;t<=T;t++){let r=u[e*c+t+1];for(let i=u[e*c+t];i<r;i++)b(p[i],n,x,S,C,d,f)}for(let e=0;e<14400;e++)g[e*2]=Math.min(255,Math.round(m[e]/6*255)),g[e*2+1]=Math.min(255,Math.round(h[e]/6*255));v.x=o,v.y=s,_.needsUpdate=!0}return{texture:_,area:v,update:x}}var Eg=`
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
  ${fg}
  ${pg}
  ${mg}
  ${hg}
  ${og}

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
`,Dg=`
  uniform float uFogDensity;
  uniform sampler2D uCrowding;
  uniform vec3 uCrowdArea;
  uniform sampler2D uSatCore, uSatOuter, uPisteTex;
  uniform float uForestFloor, uPisteHalf, uPisteSize, uPisteRange;
  const float CORE_HALF = ${J.toFixed(1)};
  const float OUTER_HALF = ${Y.toFixed(1)};
  ${og}
  ${sg}
  ${ug}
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
`;function Og({uniforms:e,terrainData:t,crowding:n,crowdArea:r}){let i=new w({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-2.8,polygonOffsetUnits:-2.8,uniforms:{...e,uCoreDem:{value:t.textures.coreDem},uCoreAux1:{value:t.textures.coreAux1},uCoreAux2:{value:t.textures.coreAux2},uCoreSize:{value:t.coreSize},uOuterDem:{value:t.textures.outerDem},uOuterFacts:{value:t.textures.outerFacts},uOuterSize:{value:t.outerSize},uCrowding:{value:n},uCrowdArea:{value:r},uSatCore:{value:t.textures.satCore},uSatOuter:{value:t.textures.satOuter},uForestFloor:{value:lg()},uPisteTex:{value:t.textures.pisteMap},uPisteHalf:{value:t.pisteHalf||1},uPisteSize:{value:t.pisteSize||1},uPisteRange:{value:t.meta.resort?t.meta.resort.pisteMap.sdfRange:48}},vertexShader:Eg,fragmentShader:Dg});return O(i,`SHADOW_LOW`),i}var kg=2200,Ag=2600,jg=22,Mg=4,Ng=10;function Pg({items:e,forest:t,trees:n,uniforms:r,terrainData:a,coreHalf:o}){let s=e.length,c=new Float32Array(s*3),l=new Float32Array(s*3),u=new Float32Array(s*4),d=new Float32Array(s);e.forEach((e,t)=>{c.set([e.x,e.y,e.z],t*3),l.set([e.nx,e.ny,e.nz],t*3),u.set([e.radius,e.height,e.opacity,e.kind??0],t*4),d[t]=e.seed??.5});let f=new i(1,1,Mg,Ng);f.rotateX(-Math.PI/2);let p=new Ge;p.index=f.index,p.attributes.position=f.attributes.position,p.attributes.uv=f.attributes.uv;let m=s+kg,h={aOrigin:new gp(3,m),aNormal:new gp(3,m),aMeta:new gp(4,m),aSeed:new gp(1,m)};for(let e in h)p.setAttribute(e,h[e].current);p.instanceCount=0;let g=Tg({...n,coreHalf:o}),_=Og({uniforms:r,terrainData:a,crowding:g.texture,crowdArea:g.area}),v=new Bt(p,_);v.frustumCulled=!1,v.renderOrder=1;function y(e,n,i){b()||g.update(e,i,r.uSunDir.value);let a=h.aOrigin.write,o=h.aNormal.write,f=h.aMeta.write,_=h.aSeed.write,y=0;for(let t=0;t<s;t++){let r=c[t*3],s=c[t*3+1],p=c[t*3+2],m=u[t*4]*1.6+Math.min(u[t*4+1]*1.75,jg)+2,h=r-e,g=s-n,v=p-i,b=Ag+m;h*h+g*g+v*v>b*b||!hp(r,s,p,m)||(a[y*3]=r,a[y*3+1]=s,a[y*3+2]=p,o[y*3]=l[t*3],o[y*3+1]=l[t*3+1],o[y*3+2]=l[t*3+2],f[y*4]=u[t*4],f[y*4+1]=u[t*4+1],f[y*4+2]=u[t*4+2],f[y*4+3]=u[t*4+3],_[y]=d[t],y++)}y=t.writeShadows(a,o,f,_,y,m,e,n,i),p.instanceCount=y,v.visible=y>0;for(let e in h)h[e].commit(y)&&(p.attributes[e]=h[e].current);return y}return{mesh:v,update:y}}var Fg=-5.6,Ig=3.1,Lg=.42,Rg=9,zg=15,Bg=1.08,Vg=.16,Hg=2.75,Ug=.9,Wg=[-6,Fg,-3.8,-2.2,-.8,.5,1.5,2.3,2.84,3,Ig,3.24,3.38,3.52,4.6,6.4,Rg,10.8,12.6,14,zg,15.4],Gg=[-1.3,-1.12,-.92,-.7,-.35,0,.35,.7,.92,1.12,1.3],Kg=1.35,qg=.028,Jg=.34,Yg=new j(1316636),Xg=new j(15886862),Zg=[[-3.2,.5],[.6,.45],[2.9,.4],[6.2,.4],[9.6,.42],[13.6,.5]],Qg=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function $g(e){return e<=Fg?0:e<Ig?Bg*((e-Fg)/8.7)**1.75:e<3.52?Bg+-.92*Qg(0,1,(e-Ig)/Lg):e<Rg?Vg:e<zg?Vg*(1-(e-Rg)/6)**1.5:0}var e_=e=>Hg+-.5*Qg(Ig,4.3,e);function t_(e,t,n,r){let i=t(n,r)-.1,a=(t,i,a,o)=>{let s=e.pos.length/3;for(let s of[t,i])for(let[t,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.pos.push(n+t*a,s,r+i*a),e.prop.push(1,1,.5),e.kick.push(99,0),e.tint.push(o.r,o.g,o.b);for(let t=0;t<4;t++){let n=(t+1)%4;e.idx.push(s+t,s+4+t,s+n,s+n,s+4+t,s+4+n)}e.idx.push(s+4,s+6,s+5,s+4,s+7,s+6)};a(i,i+Kg-Jg,qg,Yg),a(i+Kg-Jg,i+Kg,qg*1.25,Xg)}function n_(e,t,n){let r=-t.kz,i=t.kx,a=e.pos.length/3;for(let a of Wg){let o=e_(a),s=$g(a),c=a===Wg[0]||a===Wg[Wg.length-1];for(let l of Gg){let u=l*o,d=t.x+(t.kx*a+r*u)*t.sc,f=t.z+(t.kz*a+i*u)*t.sc,p=Math.abs(l)>=1.3||c,m=s*(1-Qg(.72,1.12,Math.abs(l)))*t.sc*Ug;e.pos.push(d,n(d,f)+(p?-.25:m+.02),f),e.prop.push(0,.84+.16*Math.min(1,s/Bg),.5),e.kick.push(a,u),e.tint.push(0,0,0)}}let o=Gg.length;for(let t=0;t+1<Wg.length;t++)for(let n=0;n+1<o;n++){let r=a+t*o+n,i=r+1,s=r+o,c=s+1;e.idx.push(r,i,s,i,c,s)}for(let[a,o]of Zg)for(let s of[-1,1]){let c=s*(e_(a)*1.02+o);t_(e,n,t.x+(t.kx*a+r*c)*t.sc,t.z+(t.kz*a+i*c)*t.sc)}}function r_(e,t){let n={pos:[],prop:[],kick:[],tint:[],idx:[]},r=(e,n)=>t.sampleHeight(e,n);for(let t of e)n_(n,t,r);let i=new T;return i.setAttribute(`position`,new rt(n.pos,3)),i.setAttribute(`aProp`,new rt(n.prop,3)),i.setAttribute(`aKick`,new rt(n.kick,2)),i.setAttribute(`aTint`,new rt(n.tint,3)),i.setIndex(n.idx),i.computeVertexNormals(),i}var i_=`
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

${vp}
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
`,a_=`
  vec3 instanceNormal(vec3 n) {
    vec3 c0 = instanceMatrix[0].xyz, c1 = instanceMatrix[1].xyz, c2 = instanceMatrix[2].xyz;
    return normalize(mat3(c0 / max(1e-5, dot(c0, c0)), c1 / max(1e-5, dot(c1, c1)), c2 / max(1e-5, dot(c2, c2))) * n);
  }
`,o_=`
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
`,s_=`
  uniform sampler2D uSnowNormal;
  uniform sampler2D uSnowCavity;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vProp;
  varying vec2 vKick;
  varying vec3 vTint;
  ${i_}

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
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${ee.toFixed(2)});
  }
`;function c_(e,t){let n=new w({uniforms:{...e,uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},side:2,vertexShader:o_,fragmentShader:s_});return O(n,`PROP_LOW`),n}var l_=[{along:135,across:14,sc:1.05},{along:280,across:-24,sc:1.25},{along:460,across:28,sc:1.35},{along:680,across:-36,sc:1.4},{along:940,across:18,sc:1.3}],u_=5800,d_=11,f_=41,p_=8,m_=.08;function h_({terrainData:e,isClear:t,kickers:n}){let r=[];for(let i of e.meta.dropZones){let a=Math.sin(i.yaw),o=-Math.cos(i.yaw),s=Math.cos(i.yaw),c=Math.sin(i.yaw);for(let{along:l,across:u,sc:d}of l_){let f=i.x+a*l+s*u,p=i.z+o*l+c*u;if(Math.abs(f)>u_||Math.abs(p)>u_)continue;let m=e.sampleTerrain(f,p);if(m.slopeDeg>f_||m.slopeDeg<d_||!t(f,p,p_))continue;let h=Math.hypot(m.gx,m.gz),g=h>m_?-m.gx/h:a,_=h>m_?-m.gz/h:o;r.push({x:f,z:p,kx:g,kz:_,sc:d}),n.push({x:f,y:m.y,z:p,fwdX:g,fwdZ:_,radius:4.8*d,rampSlope:.21+.035*d,boost:2.8+.8*d,width:4*d})}}return r}function g_(e,t,n){let r=new Bt(r_(e,n),c_(t,n.textures));return r.frustumCulled=!1,r}var __={alpenglow:1,morning:.18};function v_(){return{uSunDir:{value:new G(.4,.5,.5)},uSunElev:{value:.36},uSunColor:{value:new j(1,.94,.85)},uSunIntensity:{value:2.15},uShadowSky:{value:new j(.32,.48,.78)},uShadowFill:{value:.64},uGroundBounce:{value:new j(.46,.56,.74)},uSSSColor:{value:new j(.14,.48,.9)},uCloudShadowStrength:{value:.44},uValleyCloudAlt:{value:1480},uValleyCloudDensity:{value:.68},uHorizonBlend:{value:new Dt(0,0,1,0)},uFogColor:{value:new j(.42,.57,.78)},uFogDensity:{value:46e-6},uCamPos:{value:new G},uStorm:{value:0},uTime:{value:0},uTwilight:{value:0}}}function y_(e,t,n,r,i){let a=__[n.id]??0;return e.uCamPos.value.copy(t),e.uSunDir.value.copy(r),e.uSunElev.value=Math.asin(pe.clamp(r.y,-1,1)),e.uSunColor.value.copy(n.sunColor),e.uSunIntensity.value=n.sunIntensity,e.uShadowSky.value.copy(n.shadowSkyColor),e.uShadowFill.value=n.shadowFillStrength,e.uGroundBounce.value.copy(n.groundBounceColor),e.uSSSColor.value.copy(n.sssColor),e.uCloudShadowStrength.value=n.cloudShadowStrength,e.uValleyCloudAlt.value=n.valleyCloudAlt,e.uValleyCloudDensity.value=n.valleyCloudDensity,e.uHorizonBlend.value.set(...n.horizonBlend),e.uFogColor.value.copy(n.fogColor),e.uFogDensity.value=n.fogDensity,e.uStorm.value=+(n.id===`storm`),e.uTime.value=i,e.uTwilight.value=a,a}var b_=[[32,22],[14,10],[7,5]],x_=.9,S_=.74,C_=.98,w_=[{cuts:9,cutBase:.52,roundness:.58,parts:[[0,0,0,1.24,1.02,.9,0,0],[.98,-.24,.36,.66,.54,.58,.72,17],[-.86,-.32,-.3,.52,.42,.48,-.95,41]]},{cuts:9,cutBase:.5,roundness:.6,parts:[[0,0,0,1.46,1,.98,.3,3],[-.34,.3,.1,.92,.46,.7,.5,29],[1.18,-.32,-.34,.46,.36,.56,-.4,53]]},{cuts:11,cutBase:.46,roundness:.46,parts:[[0,.06,0,1.02,1.08,.96,.2,7],[.82,-.08,.2,.62,.84,.74,-.34,23],[-.78,-.36,.52,.48,.38,.44,1.2,61]]}],T_=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function E_(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t,n)=>e+(t-e)*n,p=(e,t,n)=>T_(r+e,i+t,a+n);return f(f(f(p(0,0,0),p(1,0,0),l),f(p(0,1,0),p(1,1,0),l),u),f(f(p(0,0,1),p(1,0,1),l),f(p(0,1,1),p(1,1,1),l),u),d)}function D_(e,t,n){let r=[];for(let i=0;i<t;i++){let t=T_(e,i,1.3)*Math.PI*2,a=T_(e,i,2.7)*1.5-.55,o=Math.sqrt(Math.max(.02,1-Math.min(.98,a*a))),s=Math.hypot(o,a);r.push([Math.cos(t)*o/s,a/s,Math.sin(t)*o/s,n+T_(e,i,4.1)*.3])}return r}function O_(e,t,n,r,i,a){let o=2.5,s=(Math.abs(e)**o+Math.abs(t)**o+Math.abs(n)**o+1e-4)**(1/o),c=e+(e/s-e)*r,l=t+(t/s-t)*r,u=n+(n/s-n)*r;for(let[e,t,n,r]of i){let i=c*e+l*t+u*n-r;i>0&&(c-=e*i*.96,l-=t*i*.96,u-=n*i*.96)}let d=a*.37,f=E_(c*1.7+d,l*1.7-d,u*1.7+d*.5)-.5,p=1-Math.abs(E_(c*3.9-d,l*5.2+d,u*3.9)*2-1),m=E_(c*9+d,l*9,u*9-d)-.5,h=1+f*.14+(p-.5)*.07+m*.03,g=t<0?1-t*.4:1-t*.14;return[c*h*g,l*h,u*h*g]}function k_(e){e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let e=0;e<t.count;e++){let i=`${Math.round(t.getX(e)*500)},${Math.round(t.getY(e)*500)},${Math.round(t.getZ(e)*500)}`;r.has(i)||r.set(i,{x:0,y:0,z:0,ids:[]});let a=r.get(i);a.x+=n.getX(e),a.y+=n.getY(e),a.z+=n.getZ(e),a.ids.push(e)}for(let e of r.values()){let t=Math.hypot(e.x,e.y,e.z)||1;for(let r of e.ids)n.setXYZ(r,e.x/t,e.y/t,e.z/t)}}function A_(e,t,n,r,i,a,o){let[s,c,l,u,d,f,p,m]=t,h=i+m,g=D_(h,r.cuts,r.cutBase),_=new wt(1,a,o),v=_.attributes.position,y=Math.cos(p),b=Math.sin(p);for(let e=0;e<v.count;e++){let t=v.getY(e),[i,a,o]=O_(v.getX(e),t,v.getZ(e),r.roundness,g,h),p=i*u,m=o*f;if(n){let e=x_*(1-pe.smoothstep(Math.abs(a*d+c),S_,C_)),t=Math.hypot(p,m);t>1e-4&&t<e&&(p*=e/t,m*=e/t)}v.setXYZ(e,p*y-m*b+s,a*d+c,p*b+m*y+l)}k_(_);let x=e.pos.length/3,S=_.attributes.normal;for(let t=0;t<v.count;t++){let n=v.getX(t),r=v.getY(t),i=v.getZ(t);e.pos.push(n,r,i),e.nor.push(S.getX(t),S.getY(t),S.getZ(t));let a=Math.hypot(n-s*.5,i-l*.5);e.prop.push(pe.clamp(.48+r*.42+a*.14,.36,1),h)}for(let t=0;t<_.index.count;t++)e.idx.push(x+_.index.getX(t));_.dispose()}function j_(e,t){let n=w_[e],[r,i]=b_[t],a={pos:[],nor:[],prop:[],idx:[]};n.parts.forEach((o,s)=>{(t!==2||s!==2)&&A_(a,o,s===0,n,77+e*13,r,i)});let o=new T;return o.setAttribute(`position`,new rt(a.pos,3)),o.setAttribute(`normal`,new rt(a.nor,3)),o.setAttribute(`aRock`,new rt(a.prop,2)),o.setIndex(a.idx),o}function M_(){let e=new ft(1,1),t=e.attributes.position,n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=.82+E_(r*2.1+3,i*2.1,a*2.1)*.36;t.setXYZ(e,r*o*1.15,i*o*.62,a*o),n[e*2]=.7+Math.max(0,i)*.3,n[e*2+1]=41}return k_(e),e.setAttribute(`aRock`,new xe(n,2)),e}var N_=`
  attribute vec2 aRock;
  attribute vec3 aInst;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocal;
  varying float vCavity;
  varying float vAboveSnow;
  varying float vFade;
  varying float vRockSeed;
  ${a_}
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
`,P_=`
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
  ${i_}

  // The direction the prevailing wind blows from; it packs snow onto the faces that look at it.
  const vec3 WINDWARD = vec3(-0.84, 0.0, -0.54);

  void main() {
    float dn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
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
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${ee.toFixed(2)});
  }
`;function F_(e,t){let n=new w({uniforms:{...e,uGraniteAlbedo:{value:t.graniteAlbedo},uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},vertexShader:N_,fragmentShader:P_});return O(n,`PROP_LOW`),n}var I_=125,L_=800,R_=5900,z_=18,B_=12,V_=70,H_=14,U_=320,W_=40,G_=7e3,K_=2.1,q_=9,J_=120,Y_=22,X_=36,Z_=-9,Q_=e=>e-Math.floor(e);function $_(e,t){let n=e=>Math.round((Math.max(-2,Math.min(2,e))+2)*63.75);return n(e)*256+n(t)}var ev=$_(0,0);function tv({terrainData:e,rand:t,isClear:n,colliders:r,shadows:i}){let a=[];for(let o of e.meta.dropZones){let s=Math.sin(o.yaw),c=-Math.cos(o.yaw),l=Math.cos(o.yaw),u=Math.sin(o.yaw);for(let d=0;d<I_;d++){let d=68+t()*1850,f=(t()-.5)*760;if(d<120&&Math.abs(f)<34)continue;let p=o.x+s*d+l*f,m=o.z+c*d+u*f;if(Math.abs(p)>R_||Math.abs(m)>R_)continue;let h=e.sampleTerrain(p,m);if(h.slopeDeg<z_||!n(p,m,B_))continue;let g=1.6+t()**2*6.2,_=g*(.8+t()*.38),v=g*(.28+Math.max(0,h.slopeDeg-z_)*.01),y=(t()-.5)*.24,b=t()*Math.PI*2,x=(t()-.5)*.24;a.push({x:p,y:h.y-v,z:m,sink:v,slope:$_(h.gx,h.gz),sc:g,sy:_,rx:y,ry:b,rz:x}),a.length<L_&&r.push({x:p,y:h.y,z:m,r:g*.78,h:_*.95,kind:`rock`}),i.push({x:p,y:h.y,z:m,nx:h.nx,ny:h.ny,nz:h.nz,radius:g*.96,height:_*1.15,opacity:.58,kind:1,seed:t()})}}for(let e of a)e.sx=e.sc*(.9+t()*.45),e.sz=e.sc*(.9+t()*.45);return a}function nv(e,t){let n=new Float32Array(e.length*q_*16),r=new ne,i=0;return e.forEach((e,a)=>{for(let o=0;o<q_;o++){let s=e=>Q_(Math.sin(a*12.9898+o*78.233+e*37.719)*43758.5453),c=s(1)*Math.PI*2,l=Math.max(e.sx,e.sz)*(1.05+s(2)*.72),u=e.x+Math.cos(c)*l,d=e.z+Math.sin(c)*l,f=(.045+s(3)**2*.16)*Math.min(1.6,.7+e.sc*.12);r.position.set(u,t.sampleHeight(u,d)+f*.12,d),r.rotation.set(s(4)*.8,s(5)*6.28,s(6)*.8),r.scale.setScalar(f),r.updateMatrix(),r.matrix.toArray(n,i*16),i++}}),n}function rv({rocks:e,group:t,uniforms:n,terrainData:r}){let i=F_(n,r.textures),a=new Float32Array(e.length*16),o=new Float32Array(e.length*4),s=new Uint8Array(e.length),c=new Int32Array(3),l=new ne;e.forEach((e,t)=>{l.position.set(e.x,e.y,e.z),l.rotation.set(e.rx,e.ry,e.rz),l.scale.set(e.sx,e.sy,e.sz),l.updateMatrix(),l.matrix.toArray(a,t*16),o.set([e.x,e.y,e.z,Math.max(e.sx,e.sy,e.sz)*K_],t*4),s[t]=Math.floor(Q_(e.x*.0731+e.z*.0417)*3),c[s[t]]++});let u=[];for(let n=0;n<3;n++){let r=Math.max(1,n===0?e.length:c[n]);u.push([0,1,2].map(e=>new _p(j_(n,e),i,r,t)))}let d=nv(e,r),f=new _p(M_(),i,Math.max(1,Math.min(1400,e.length*q_)),t),p={x:1/0,z:0},m=[0,0,0];function h(e,t,n){f.begin();let r=d.length/16;for(let i=0;i<r;i++){let r=i*16,a=d[r+12]-e,o=d[r+13]-t,s=d[r+14]-n,c=a*a+o*o+s*s;c>14400||f.push(d,i,Z_,Math.max(.001,Math.min(1,(J_-Math.sqrt(c))/Y_)),ev)}f.end()}function g(t,n,r){let i=b();for(let e of u)for(let t of e)t.begin();m.fill(0);for(let c=0;c<e.length;c++){let l=c*4,d=o[l],f=o[l+1],p=o[l+2],h=d-t,g=f-n,_=p-r,v=h*h+g*g+_*_;if(v>G_*G_||!hp(d,f,p,o[l+3]))continue;let y=Math.sqrt(v),b=u[i?0:s[c]];if(y<84&&(b[0].push(a,c,e[c].sink,y<=V_?1:1-(y-V_)/H_,e[c].slope),m[0]++),y>=V_&&y<360){let t=1;y<84?t=-(1-(y-V_)/H_):y>U_&&(t=1-(y-U_)/W_),b[1].push(a,c,e[c].sink,t,e[c].slope),m[1]++}y>=U_&&(b[2].push(a,c,e[c].sink,y<360?-(1-(y-U_)/W_):1,e[c].slope),m[2]++)}for(let e of u)for(let t of e)t.end();if(f.mesh.visible=!i&&f.n>0,!i){let e=t-p.x,i=r-p.z;e*e+i*i>X_&&(p.x=t,p.z=r,h(t,n,r))}return m}return{update:g}}var iv=38,av=.7,ov=1.9,sv=.5,cv=.034,lv=5,uv=.12,dv=260,fv=460,pv=25,mv=.995,hv=.25,gv=6,_v=.12,vv=new j(15886862),yv={novice:new j(3120708),easy:new j(1860824),intermediate:new j(14231086),advanced:new j(1382429)};function bv(e,t,n){let r=[];if(!Pr)return r;for(let i of e){if(!i.groomed||Fr(i)||!Pr[String(i.id)])continue;let e=i.points,a=e[0][2]>=e[e.length-1][2]?1:-1,o=yv[i.difficulty]??yv.easy,s=iv*.5;for(let e of Ir([i])){let i=(e.bx-e.ax)/Math.max(e.len,.001),c=(e.bz-e.az)/Math.max(e.len,.001);for(;s<e.along+e.len;){let l=(s-e.along)/Math.max(e.len,.001),u=Rr(e,l)+av;for(let s of[-1,1]){let d=e.ax+(e.bx-e.ax)*l-c*s*u,f=e.az+(e.bz-e.az)*l+i*s*u;n(d,f,hv)&&r.push({x:d,y:t.sampleHeight(d,f)-uv,z:f,color:o,right:s===a})}s+=iv}}}return r}function xv({pistes:e,terrainData:t,isClear:n}){let r=bv(e,t,n),i=new kt,a=new De(cv,cv*1.25,1.4,lv,1,!0);a.translate(0,1.4/2,0);let o=new De(cv*1.15,cv*1.3,sv,lv,1,!1);o.translate(0,ov-sv/2,0);let s=te(new g({color:16777215,roughness:.5})),c=new xt(a,s,fv),l=new xt(o,s,fv);for(let e of[c,l])e.instanceMatrix.setUsage(Nt),e.setColorAt(0,vv),e.instanceColor.setUsage(Nt),e.frustumCulled=!1,e.count=0,i.add(e);let d=new u,f=new u,p=new vt,m=new N,h={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},_=!1;function v(e,t,n,i){f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p.setFromProjectionMatrix(f);let a=0;for(let e=0;e<r.length&&a<fv;e++){let o=r[e],s=o.x-t,u=o.y-n,f=o.z-i;s*s+u*u+f*f>dv*dv||(m.center.set(o.x,o.y+ov*.5,o.z),m.radius=Math.max(gv,Math.hypot(s,f)*_v),p.intersectsSphere(m)&&(d.makeTranslation(o.x,o.y,o.z),c.setMatrixAt(a,d),l.setMatrixAt(a,d),c.setColorAt(a,o.color),l.setColorAt(a,o.right?vv:o.color),a++))}for(let e of[c,l])e.count=a,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,a*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,a*3),e.instanceColor.needsUpdate=!0}function y(e){let t=b();if(i.visible=!t,t){_=!0;return}let n=e.matrixWorld.elements,r=n[12],a=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=r-h.x,d=a-h.y,f=o-h.z;u*u+d*d+f*f<pv&&s*h.fx+c*h.fy+l*h.fz>mv&&!_||(_=!1,Object.assign(h,{x:r,y:a,z:o,fx:s,fy:c,fz:l}),v(e,r,a,o))}return{group:i,update:y,total:r.length}}var Sv=.25,Cv=.01,wv=.16,Tv=.12;function Ev({matrices:e,ground:t,stride:n,looks:r,count:i}){let a=new Uint8Array(i),o=new Uint8Array(i),s=sa[3].trunk;for(let c=0;c<i;c++){let i=c*16,l=c*n,u=Math.hypot(e[i],e[i+1],e[i+2]),d=Math.hypot(e[i+4],e[i+5],e[i+6]),f=e[i+13]+d*hn,p=Math.max(0,f-t[l+1]),m=.75*(t[l+6]/3.15);r[c]===0?m=Math.min(m,p*wv):r[c]===3&&(m=s*u),a[c]=Math.min(255,Math.round(Math.max(Tv,m)/Cv)),o[c]=Math.min(255,Math.ceil(p/Sv))}return{count:i,radii:a,heights:o,radiusUnit:Cv,heightUnit:Sv}}var Dv=70,Ov=7;function kv(e,t){let[n,r]=[e.base,e.top];t.sampleHeight(n[0],n[1])>t.sampleHeight(r[0],r[1])&&([n,r]=[r,n]);let i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=Math.max(1,Math.round(i/Dv)),o=[];for(let e=0;e<=a;e++){let i=e/a,s=n[0]+(r[0]-n[0])*i,c=n[1]+(r[1]-n[1])*i,l=e===0||e===a?`station`:`pylon`;o.push({x:s,z:c,y:t.sampleHeight(s,c),kind:l})}return{id:e.id,name:e.name,type:`chair_lift`,seats:e.seats,color:e.color||`#2b5ea8`,length:Math.round(i),baseElev:Math.round(o[0].y),topElev:Math.round(o[o.length-1].y),points:o,authored:!0}}function Av(e){let t=e.points[0],n=e.points[e.points.length-1],r=Math.hypot(n.x-t.x,n.z-t.z)||1;return{x:t.x,z:t.z,kx:(n.x-t.x)/r,kz:(n.z-t.z)/r,from:-7,to:r+Ov,half:Ov}}var jv=7,Mv={0:.9,1:.62},Nv=.25,Pv=.45,Fv=1/16,Iv=.45,Lv=1.5,Rv=e=>e-Math.floor(e);function zv(e,t,n,r){if(!t.length)return e;let{count:i}=e,a=i+t.length,o=new Float32Array(a*16);o.set(e.matrices.subarray(0,i*16));let s=new Float32Array(a*r);s.set(e.ground.subarray(0,i*r));let c=new Float32Array(a);c.set(e.tints.subarray(0,i));let l=new Uint8Array(a);l.set(e.looks.subarray(0,i));let u=new ne;return t.forEach((e,t)=>{let a=i+t,d=n.sampleTerrain(e.x,e.z),f=e.h<jv?0:1,p=e.h/hn,m=p*Mv[f];u.position.set(e.x,d.y-Nv,e.z),u.rotation.set(0,Rv(e.id*.6180339)*Math.PI*2,0),u.scale.set(m,p,m),u.updateMatrix(),u.matrix.toArray(o,a*16);let h=Math.min(Lv,Math.max(Iv,e.h*Fv)),g=a*r;s[g]=e.x,s[g+1]=d.y,s[g+2]=e.z,s[g+3]=d.nx,s[g+4]=d.ny,s[g+5]=d.nz,s[g+6]=3.15*h,s[g+7]=e.h,s[g+8]=Rv(e.id*.7548777),s[g+9]=1,c[a]=Pv,l[a]=f}),{...e,count:a,matrices:o,ground:s,tints:c,looks:l}}var Bv=4808,Vv=39233,Hv=1831565813,Uv=4,Wv=3,Gv=4.2;function Kv(e,t){let n=(e,n,r)=>t?Wf(t,e,n)<r+Uv?!1:t.buildings.every(t=>Math.hypot(e-t.x,n-t.z)>=Math.max(t.w,t.d)*.7+r):!0;return{clearOfStructures:n,clearOfResort:(r,i,a)=>t?e.samplePisteSdf(r,i)<a?!1:n(r,i,a):!0}}function qv(e,t){let n=!1;e.addEventListener(`added`,()=>{let r=e.parent;if(n||!r||!r.isScene)return;n=!0;let i=r.onBeforeRender;r.onBeforeRender=function(e,n,r,a){i.call(this,e,n,r,a),t(e,r)}})}function Jv(e){let t=new kt,n=new Ga,r=[],i=[],a=e.meta.resort||null,{clearOfStructures:o,clearOfResort:s}=Kv(e,a),c=v_(),l=Ei(Bv+Math.imul(Vv,Hv)>>>0),u=K.kickers?h_({terrainData:e,isClear:s,kickers:r}):[],d=op(e,s,o),f=Ph(e,d,s,To(wo(u)));n.setTrees(f.ground,f.count,10),n.setStand(f.stand);let p=K.bareSlopes?[]:tv({terrainData:e,rand:l,isClear:s,colliders:n,shadows:i}),m=a?jl().map(t=>kv(t,e)):[];m.length&&a.lifts.push(...m);let h=a?Uf(e,{markWorldOpaque:te,colliders:n,shadows:i}):null;h&&(h.liftPlan=ec({terrainData:e,resort:h,colliders:n}),f=Ao(f,10,To(tc(h.liftPlan))),f=jo(f,10,a.lifts),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let g=kl();(g.length||m.length)&&(f=Ao(f,10,To([...g.map(e=>({x:e.x,z:e.z,kx:Math.cos(e.yaw),kz:Math.sin(e.yaw),from:-e.w/2-Wv,to:e.w/2+Wv,half:e.d/2+Wv})),...m.map(Av)])),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let _=Al();_.length&&(f=zv(f,_,e,10),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let v=f.count,y=f.stand&&e.hasSatellite?new ts({terrainData:e,rMax:sa.map(e=>e.rMax),trunk:sa.map(e=>e.trunk)}):null;if(y){let t=e.textures.satOuter.image,r=new Cr({cover:t.data,width:t.width,elev:e.outerElev,elevSize:e.outerSize,rMax:y.rMax,trunk:y.trunk});n.setFar(r),y.setJumpPlanter(r.planter)}let b=ag({matrices:f.matrices,tints:f.tints,ground:f.ground,looks:f.looks,stand:f.stand,farTiles:y,sharedUniforms:c,terrainTextures:e.textures,coreHalf:J,elevation:e.coreElev,elevationSize:e.coreSize});t.add(b.group);let x=xs({records:f.understory,material:b.materials.near,coreHalf:J});b.group.add(x.group),n.treeShapes=Ev({matrices:f.matrices,ground:f.ground,stride:10,looks:f.looks,count:v});let S=rv({rocks:p,group:t,uniforms:c,terrainData:e});u.length&&t.add(g_(u,c,e)),h&&t.add(h.group);let C=a&&K.runFurniture?xv({pistes:a.pistes,terrainData:e,isClear:d}):null;C&&t.add(C.group);let w=Pg({items:i,forest:b,trees:{matrices:f.matrices,ground:f.ground,stride:10,looks:f.looks,count:v},uniforms:c,terrainData:e,coreHalf:J});t.add(w.mesh);let T={forest:b.stats,understory:x.stats,rocks:[0,0,0],shadows:0,cullMs:0,cullMaxMs:0};qv(t,(e,t)=>{b.prepare(e);let n=performance.now();mp(t),b.cull(t),x.update(t),C&&C.update(t);let r=t.matrixWorld.elements;T.rocks=S.update(r[12],r[13],r[14]),T.shadows=w.update(r[12],r[13],r[14]);let i=performance.now()-n;T.cullMs=i,T.cullMaxMs=Math.max(T.cullMaxMs,i)});for(let t of g)Wl(n,(t,n)=>e.sampleHeight(t,n),{x:t.x,z:t.z,w:t.w,d:t.d,angle:t.yaw},`building part`,Gv*t.levels);return{group:t,colliders:n,kickers:r,resort:h,understoryRecords:null,stats:{trees:n.treeCount,rocks:p.length,kickers:u.length,treeColliders:n.treeCount,shadows:i.length+v,runPoles:C?C.total:0,resort:h?h.stats:null,render:T},update(e,t,n,r=0){let i=y_(c,e,t,n,r);h&&h.update(r,i)}}}var Yv=3,Xv=.08;function Zv(e,t=Yv){let n=Math.floor(e.sampleRate*t),r=Math.floor(e.sampleRate*Xv),i=new Float32Array(n+r),a=0,o=0,s=0;for(let e=0;e<i.length;e++){let t=Math.random()*2-1;a=.997*a+t*.029,o=.985*o+t*.032,s=.95*s+t*.048,i[e]=Math.max(-1,Math.min(1,(a+o+s+t*.16)*1.4))}for(let e=0;e<r;e++){let t=e/r;i[e]=i[e]*t+i[n+e]*(1-t)}let c=e.createBuffer(1,n,e.sampleRate);return c.copyToChannel(i.subarray(0,n),0),c}function Qv(e,t,n,r,i,a){let o=e.createBufferSource();o.buffer=t,o.loop=!0;let s=Math.random()*t.duration,c=e.createBiquadFilter();c.type=r,c.frequency.value=i,c.Q.value=a;let l=e.createStereoPanner(),u=e.createGain();return u.gain.value=1e-4,o.connect(c).connect(l).connect(u).connect(n),o.start(0,s),{source:o,filter:c,panner:l,gain:u}}var $v=1e-4,ey=105,ty=15,ny=18,ry=.15,iy=new Set([`packed`,`corn`,`groomed`]),ay=new Set([`packed`,`corn`,`groomed`,`crust`]),oy=new Set([`ice`,`granite`]);function sy(e,t,n){let r=e===`powder`?t*.44:iy.has(e)?t*.14:$v,i=t*.2;ay.has(e)?i=t*.34:e===`powder`&&(i=t*.12);let a=n*.14;return oy.has(e)?a=t*.4+n*.24:e===`crust`&&(a=t*.15+n*.18),{powder:r,edge:i,chatter:a}}var cy=class{constructor(e,t,n){let r=(r,i,a)=>Qv(e,t,n,r,i,a);this.wind=r(`bandpass`,260,.9),this.windHigh=r(`highpass`,1400,.7),this.powder=r(`lowpass`,620,.7),this.edge=r(`bandpass`,1850,1.4),this.chatter=r(`bandpass`,3600,3.8),this.sluff=r(`bandpass`,920,.8),this.breath=r(`bandpass`,720,1.8),this.avalancheLow=r(`lowpass`,115,1.1),this.avalancheMid=r(`bandpass`,380,.75),this.spray=r(`bandpass`,2400,1.1),this.breathPhase=0}update(e,t,n,r,i){let a=t.speed*3.6;this.updateWind(e,t,a,+(n.id===`storm`)),this.updateSnow(e,t,a),this.updateBreath(e,t,a,i),this.updateAvalanche(e,r);let o=Math.max(t.faceShotIntensity||0,(t.bowWave||0)*.55);this.spray.gain.gain.setTargetAtTime(Math.max($v,o*.19),e,.06),this.spray.filter.frequency.setTargetAtTime(1950+o*1350,e,.06)}updateWind(e,t,n,r){let i=Math.min(1,n/ey),a=(.04+(Math.max(.08,Math.min(.45,(t.y-1600)/3600))+r*.35)*.12+i*i*.42)*(t.grounded?1:1.32);this.wind.filter.frequency.setTargetAtTime(180+i*720+(t.grounded?0:160),e,.08),this.wind.gain.gain.setTargetAtTime(a,e,.08);let o=i*i*(t.grounded?.06:.15)+r*.05;this.windHigh.gain.gain.setTargetAtTime(o,e,.08)}updateSnow(e,t,n){let r=Math.abs(Math.sin(t.slipAngle)),i=t.grounded&&!t.crashed?Math.min(1,t.speed/ty):0,a=Math.min(1,Math.abs(t.edgeAngle)),o=i*(.24+r*1.15+(t.sideslip||0)*.72+a*.42),s=t.surface.id,c=sy(s,o,t.washOut||0),l=Math.max(-.78,Math.min(.78,-t.edgeAngle*.78)),u=t.grounded?.05:.025,d=(t,n,r,i=.05)=>{t.gain.gain.setTargetAtTime(Math.max($v,n),e,u),t.filter.frequency.setTargetAtTime(r,e,.06),t.panner.pan.setTargetAtTime(l,e,i)};d(this.powder,c.powder,380+i*520+r*300),d(this.edge,c.edge,1400+n*16+r*700),d(this.chatter,c.chatter,s===`granite`?2400:3400+n*14),this.sluff.gain.gain.setTargetAtTime(Math.max($v,t.sluffTrigger*.14),e,.25)}updateBreath(e,t,n,r){this.breathPhase+=r*(2.2+t.breathing*1.4);let i=Math.max(0,1-n/ny),a=t.breathing>ry?(t.breathing-ry)*i:0,o=Math.sin(this.breathPhase);this.breath.filter.frequency.setTargetAtTime(o>0?820:520,e,.08);let s=a*Math.abs(o)**1.6*.16;this.breath.gain.gain.setTargetAtTime(Math.max($v,s),e,.08)}updateAvalanche(e,t){let n=t&&t.active?t.proximity:0;this.avalancheLow.gain.gain.setTargetAtTime(Math.max($v,n*.62),e,.16),this.avalancheMid.gain.gain.setTargetAtTime(Math.max($v,n*.36),e,.16),this.avalancheMid.filter.frequency.setTargetAtTime(260+n*380,e,.16)}},ly=(e,t,n)=>Math.max(t,Math.min(n,e)),uy=class{constructor(e,t,n){this.ctx=e,this.noise=t,this.output=n}panned(e){let t=this.ctx.createStereoPanner();return t.pan.value=e,t.connect(this.output),t}noiseHit(e,{type:t,frequency:n,q:r=1,level:i,decay:a,offsetRange:o=1.5,length:s,to:c=this.output}){let l=this.ctx.createBufferSource();l.buffer=this.noise;let u=this.ctx.createBiquadFilter();u.type=t,u.frequency.setValueAtTime(n,e),u.Q.value=r;let d=this.ctx.createGain();return d.gain.setValueAtTime(i,e),d.gain.exponentialRampToValueAtTime(.001,e+a),l.connect(u).connect(d).connect(c),l.start(e,Math.random()*o,s??a+.05),u}toneDrop(e,{type:t=`sine`,from:n,to:r,glide:i,level:a,decay:o,floor:s=.001,out:c=this.output}){let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(r,e+i);let u=this.ctx.createGain();u.gain.setValueAtTime(a,e),u.gain.exponentialRampToValueAtTime(s,e+o),l.connect(u).connect(c),l.start(e),l.stop(e+o+.01)}impact(e,t,n){let r=this.ctx.currentTime;this.toneDrop(r,{from:n?95:t?76:118,to:28,glide:n?.38:.22,level:Math.min(.65,.18+e*.35),decay:n?.42:.25}),this.noiseHit(r,{type:t?`lowpass`:`bandpass`,frequency:t?950:2100,level:Math.min(.55,.14+e*.32),decay:n?.85:.42,length:.9})}pop(e){let t=this.ctx.currentTime;this.noiseHit(t,{type:`bandpass`,frequency:650,level:.14+e*.16,decay:.18,offsetRange:1,length:.2}).frequency.exponentialRampToValueAtTime(1900,t+.14),this.toneDrop(t,{type:`triangle`,from:1950+e*550,to:420,glide:.038,level:.11+e*.1,decay:.042,floor:8e-4})}avalancheCrack(){let e=this.ctx.currentTime;this.toneDrop(e,{from:64,to:22,glide:.95,level:.75,decay:1.15}),this.noiseHit(e,{type:`bandpass`,frequency:280,q:.6,level:.55,decay:1.4,length:1.5})}polePlant(e,t,n){let r=this.ctx.currentTime,i=this.panned(ly(e*.56,-.75,.75));this.noiseHit(r,{type:`bandpass`,frequency:n?720:1650,q:n?1:2.2,level:Math.min(.32,.09+t*.14),decay:.095,offsetRange:1.8,length:.12,to:i}).frequency.exponentialRampToValueAtTime(n?260:620,r+.085),this.toneDrop(r,{type:`triangle`,from:n?640:1480,to:140,glide:.03,level:.04+t*(n?.045:.09),decay:.034,floor:8e-4,out:i})}treeWhoosh(e,t,n){let r=this.ctx.currentTime,i=ly(n/20,.35,1.5),a=ly(.44-i*.16,.18,.46),o=this.ctx.createStereoPanner();o.pan.setValueAtTime(ly(e*.85,-.92,.92),r),o.pan.linearRampToValueAtTime(ly(e*.35,-.92,.92),r+a),o.connect(this.output);let s=this.ctx.createBufferSource();s.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=`bandpass`,c.Q.value=1.65,c.frequency.setValueAtTime(760+i*640,r),c.frequency.exponentialRampToValueAtTime(195,r+a);let l=this.ctx.createGain();l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(Math.min(.42,(.09+t*.26)*i),r+a*.28),l.gain.exponentialRampToValueAtTime(8e-4,r+a),s.connect(c).connect(l).connect(o),s.start(r,Math.random()*1.5,a+.04)}creak(e,{from:t,to:n,glide:r,band:i,q:a,peak:o,attack:s,decay:c,out:l=this.output}){let u=this.ctx.createOscillator();u.type=`sawtooth`,u.frequency.setValueAtTime(t,e),u.frequency.exponentialRampToValueAtTime(n,e+r);let d=this.ctx.createBiquadFilter();d.type=`bandpass`,d.frequency.value=i,d.Q.value=a;let f=this.ctx.createGain();f.gain.setValueAtTime(6e-4,e),f.gain.linearRampToValueAtTime(o,e+s),f.gain.exponentialRampToValueAtTime(6e-4,e+c),u.connect(d).connect(f).connect(l),u.start(e),u.stop(e+c+.02)}bootCreak(e){let t=155+Math.random()*40;this.creak(this.ctx.currentTime,{from:t,to:t*.76,glide:.14,band:460,q:6.5,peak:.032*Math.min(1,e),attack:.04,decay:.16})}distantIceGroan(){let e=48+Math.random()*44;this.creak(this.ctx.currentTime,{from:e,to:e*.52,glide:1.45,band:210+Math.random()*240,q:4.2,peak:.085,attack:.14,decay:1.75,out:this.panned((Math.random()-.5)*1.4)})}},dy=22050,fy=Math.PI*2;function py(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function my(e,t,n=.9){let r=1e-6;for(let e=0;e<t.length;e++)r=Math.max(r,Math.abs(t[e]));let i=n/r;for(let e=0;e<t.length;e++)t[e]*=i;let a=e.createBuffer(1,t.length,dy);return a.copyToChannel(t,0),a}function hy(e,t){let n=e.length-t;for(let r=0;r<t;r++){let i=r/t;e[r]=e[r]*i+e[n+r]*(1-i)}return e.subarray(0,n)}function gy(e,t){let n=Math.exp(-Math.PI*t/dy),r=2*n*Math.cos(fy*e/dy),i=-n*n,a=0,o=0;return e=>{let t=e*(1-n)+r*a+i*o;return o=a,a=t,t}}function _y(e){let t=dy*4,n=new Float32Array(t),r=py(16850),i=[[49,1],[98,.8],[147,.34],[196,.3],[293,.14],[441,.07],[587,.04]],a=i.map(()=>r()*fy),o=Math.floor(dy*.1),s=new Float32Array(90405),c=0;for(let e=0;e<s.length;e++)c+=(r()*2-1-c)*.035,s[e]=c;let l=hy(s,o);for(let e=0;e<t;e++){let t=e/dy,r=0;i.forEach(([e,n],i)=>{r+=n*Math.sin(fy*e*t+a[i])});let o=.86+.14*Math.sin(fy*.5*t);n[e]=r*o*.5+l[e]*1.6}return my(e,n,.8)}var vy=[[730,1090],[530,1840],[270,2290],[570,840],[300,870],[440,1020]];function yy(e,t,n){let r=105+t()*120,i=Math.floor(t()*dy*.5),a=0;for(;i<e.length;){let o=3+Math.floor(t()*7);for(let s=0;s<o&&i<e.length;s++){let o=Math.floor(dy*(.11+t()*.17)),[s,c]=vy[Math.floor(t()*vy.length)],l=gy(s,110),u=gy(c,170),d=1+(t()-.5)*.18;for(let t=0;t<o&&i+t<e.length;t++){let s=t/o;a+=r*(1+(d-1)*s)/dy;let c=a%1*2-1,f=Math.sin(Math.PI*s)**.7;e[i+t]+=(l(c)*1+u(c)*.55)*f*n}i+=o+Math.floor(t()*dy*.05)}i+=Math.floor(dy*(.3+t()*1.1))}}function by(e){let t=dy,n=new Float32Array(220500),r=py(30659);for(let e=0;e<7;e++)yy(n,r,.45+r()*.55);return my(e,hy(n,t),.7)}function xy(e,t,n,r,i,a){let o=Math.max(2,Math.round(dy/n)),s=new Float32Array(o);for(let e=0;e<o;e++)s[e]=a()*2-1;let c=Math.min(e.length-t,Math.floor(dy*i)),l=0;for(let n=0;n<c;n++){let i=n%o,a=s[i];s[i]=(a+l)*.4985,l=a,e[t+n]+=a*r*(1-n/c)}}function Sy(e,t,n){let r=Math.min(e.length-t,Math.floor(dy*.16)),i=0;for(let a=0;a<r;a++){let o=a/r;i+=(46+70*(1-o)**3)/dy,e[t+a]+=Math.sin(fy*i)*(1-o)**2*n}}var Cy=[[0,2,3,2,4,-1,3,2],[0,2,3,4,5,4,3,-1],[3,4,5,4,3,2,0,-1],[2,3,2,0,1,0,-1,-1]],wy=[0,3,2,0],Ty=[0,3,5,7,10,12],Ey=196,Dy=104;function Oy(e){let t=Math.round(dy*60/Dy/2),n=t*8,r=n*Cy.length,i=Math.floor(dy*.5),a=new Float32Array(r+i),o=py(15049),s=(e,t=0)=>Ey*2**(Ty[e]/12+t);return Cy.forEach((e,r)=>{let i=r*n;e.forEach((e,n)=>{e>=0&&xy(a,i+n*t,s(e),.5,.7,o)});let c=wy[r];for(let e of[0,3,6])xy(a,i+e*t,s(c,-2),.8,.5,o);for(let e of[0,4])Sy(a,i+e*t,.7)}),my(e,hy(a,i),.75)}var ky=Object.freeze({drive:{refM:9,maxM:170,level:.34},crowd:{refM:7,maxM:130,level:.3},music:{refM:10,maxM:150,level:.2},clatter:{refM:6,maxM:120,level:.34}}),Ay=7.5,jy=/ресторан|кафе|бар|cafe|restaurant/i;function My(e){return e.filter(e=>e.name&&jy.test(e.name)).map(e=>({x:e.x,z:e.z,music:!0,crowd:.8}))}function Ny(e){let t=[],n=[];for(let r of e?.lifts??[])r.points.filter(e=>e.kind===`station`).forEach((e,n)=>t.push({x:e.x,y:e.y,z:e.z,gain:n===0?1:.55})),r.points.filter(e=>e.kind===`pylon`).forEach((e,t)=>n.push({x:e.x,y:e.y,z:e.z,interval:Ay,phase:t*.37%1}));let{kaprizTerrace:r,midCafeTerrace:i,rental:a,topDeck:o}=sl,s=[...r?[{x:r.x,z:r.z,music:!0,crowd:1},{x:i.x,z:i.z,music:!0,crowd:.8},{x:a.x,z:a.z,music:!1,crowd:.7},{x:o.x,z:o.z,music:!1,crowd:.45}]:[],...My(e?.buildings??[])],c=(e?.lifts??[]).map(e=>e.points[0]).sort((e,t)=>e.y-t.y)[0];return c&&s.push({x:c.x,z:c.z,music:!1,crowd:1}),{drives:t,towers:n,gatherings:s}}function Py(e,t){if(e>=t.maxM)return 0;let n=Math.min(1,t.refM/Math.max(.1,e)),r=e/t.maxM,i=1-r*r*(3-2*r);return t.level*n*i}function Fy(e){return Math.max(520,7800/(1+e/28))}var Iy=2,Ly=2,Ry=1,zy=1e-4,By=.25,Vy=.18,Hy=.9,Uy=.19,Wy=90,Gy=.65,Ky=.6,qy=class{constructor(e,t,n,r){this.ctx=e,this.profile=r,this.site=null,this.source=e.createBufferSource(),this.source.buffer=t,this.source.loop=!0,this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=2e3,this.panner=e.createStereoPanner(),this.gain=e.createGain(),this.gain.gain.value=zy,this.source.connect(this.filter).connect(this.panner).connect(this.gain).connect(n),this.source.start(0,Math.random()*t.duration)}drive(e,t,n,r){if(this.site=t,!t){this.gain.gain.setTargetAtTime(zy,e,Vy);return}let i=t.x-n.x,a=(t.y??n.y)-n.y,o=t.z-n.z,s=Math.sqrt(i*i+a*a+o*o),c=Py(s,this.profile)*(t.weight??1)*r,l=s>.5?(i*n.rightX+o*n.rightZ)/s:0;this.gain.gain.setTargetAtTime(Math.max(zy,c),e,Vy),this.filter.frequency.setTargetAtTime(Fy(s),e,Vy),this.panner.pan.setTargetAtTime(l*Math.min(.85,.35+s/60),e,Vy)}};function Jy(e,t,n,r){let i=[];for(let n of e){let e=(n.x-t.x)**2+(n.z-t.z)**2;e<r*r&&i.push({site:n,d2:e})}return i.sort((e,t)=>e.d2-t.d2),i.slice(0,n).map(e=>e.site)}var Yy=class{constructor(e,t,n,r){this.ctx=e,this.output=e.createGain(),this.output.connect(t),this.noise=n,this.setResort(r);let i=_y(e),a=by(e),o=Oy(e),s=(t,n,r)=>Array.from({length:t},()=>new qy(e,n,this.output,r));this.driveVoices=s(Iy,i,ky.drive),this.crowdVoices=s(Ly,a,ky.crowd),this.musicVoices=s(Ry,o,ky.music),this.retargetIn=0,this.nextClatter=0,this.listener={x:0,y:0,z:0,rightX:1,rightZ:0}}setResort(e){this.sites=Ny(e),this.crowdSites=this.sites.gatherings.map(e=>({...e,weight:e.crowd})),this.musicSites=this.sites.gatherings.filter(e=>e.music),this.driveSites=this.sites.drives.map(e=>({...e,weight:e.gain})),this.retargetIn=0}update(e,t,n,r,i,a,o){let{listener:s}=this;s.x=t,s.y=n,s.z=r,s.rightX=Math.cos(i),s.rightZ=Math.sin(i);let c=(1-Math.min(1,a/Wy)*Gy)*(o?Ky:1);this.retargetIn-=e,this.retargetIn<=0&&(this.retargetIn=By,this.assign(this.driveVoices,this.driveSites,ky.drive.maxM,c),this.assign(this.crowdVoices,this.crowdSites,ky.crowd.maxM,c),this.assign(this.musicVoices,this.musicSites,ky.music.maxM,c)),this.scheduleClatter(c)}assign(e,t,n,r){let i=this.ctx.currentTime,a=Jy(t,this.listener,e.length,n),o=a.filter(t=>!e.some(e=>e.site===t));for(let t of e){let e=a.includes(t.site)?t.site:o.shift()??null;t.drive(i,e,this.listener,r)}}scheduleClatter(e){let t=this.ctx.currentTime;if(t<this.nextClatter)return;let[n]=Jy(this.sites.towers,this.listener,1,ky.clatter.maxM);if(!n){this.nextClatter=t+1;return}let r=n.x-this.listener.x,i=n.z-this.listener.z,a=Math.hypot(r,n.y-this.listener.y,i),o=Py(a,ky.clatter)*e,s=t+(1-(t/n.interval+n.phase)%1)*n.interval;if(o>.002){let e=a>.5?(r*this.listener.rightX+i*this.listener.rightZ)/a:0;this.clack(s,o,e,a),this.clack(s+Uy,o*.7,e,a)}this.nextClatter=s+Math.max(Hy,n.interval*.5)}clack(e,t,n,r){let{ctx:i}=this,a=i.createStereoPanner();a.pan.value=n*.8,a.connect(this.output);let o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.value=Fy(r),o.connect(a);let s=i.createOscillator();s.type=`triangle`,s.frequency.setValueAtTime(240+Math.random()*70,e),s.frequency.exponentialRampToValueAtTime(120,e+.07);let c=i.createGain();c.gain.setValueAtTime(t,e),c.gain.exponentialRampToValueAtTime(4e-4,e+.11),s.connect(c).connect(o),s.start(e),s.stop(e+.12);let l=i.createBufferSource();l.buffer=this.noise;let u=i.createBiquadFilter();u.type=`bandpass`,u.frequency.value=1500,u.Q.value=2.4;let d=i.createGain();d.gain.setValueAtTime(t*.55,e),d.gain.exponentialRampToValueAtTime(4e-4,e+.06),l.connect(u).connect(d).connect(o),l.start(e,Math.random()*2,.08)}},Xy=.68,Zy=.75,Qy=2750,$y=22,eb=12,tb=400,nb=class{constructor(){this.ctx=null,this.enabled=!1,this.muted=!1,this.volume=1,this.master=null,this.bed=null,this.shots=null,this.noise=null,this.resortData=null,this.ambience=null,this.listenerOverride=null,this.ears={x:0,y:0,z:0,yaw:0},this.groanIn=eb}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination),this.noise=Zv(this.ctx),this.bed=new cy(this.ctx,this.noise,this.master),this.shots=new uy(this.ctx,this.noise,this.master),window.requestIdleCallback?window.requestIdleCallback(()=>this.startAmbience(),{timeout:tb}):setTimeout(()=>this.startAmbience(),tb))}setResort(e){this.resortData=e,this.ambience&&this.ambience.setResort(e)}setListener(e,t,n,r){if(e===void 0){this.listenerOverride=null;return}let i=this.ears;i.x=e,i.y=t,i.z=n,i.yaw=r,this.listenerOverride=i}startAmbience(){this.ambience=new Yy(this.ctx,this.master,this.noise,this.resortData)}setMasterLevel(e){let t=this.muted?0:Xy*this.volume;this.master.gain.setTargetAtTime(t,this.ctx.currentTime,e)}resumeContext(){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}unlock(){this.init(),this.ctx&&(this.resumeContext(),this.enabled=!0,this.muted||this.setMasterLevel(.15))}setVolume(e){this.volume=Math.max(0,Math.min(1,Number(e)||0)),this.muted=this.volume===0,this.ctx&&(this.volume>0&&this.resumeContext(),this.setMasterLevel(.06))}toggleMute(){return this.init(),this.ctx?(this.resumeContext(),this.enabled=!0,this.muted=!this.muted,!this.muted&&this.volume<=.01&&(this.volume=Zy),this.setMasterLevel(.1),!this.muted):!1}get audible(){return!!this.ctx&&this.enabled&&!this.muted}playImpact(e=.6,t=!0,n=!1){this.audible&&this.shots.impact(e,t,n)}playPop(e=.5){this.audible&&this.shots.pop(e)}playAvalancheCrack(){this.audible&&this.shots.avalancheCrack()}playPolePlant(e=1,t=.7,n=!0){this.audible&&this.shots.polePlant(e,t,n)}playTreeWhoosh(e=.7,t=.7,n=18){this.audible&&this.shots.treeWhoosh(e,t,n)}playBootCreak(e=.5){this.audible&&this.shots.bootCreak(e)}update(e,t,n=null,r=.016){if(this.audible&&(this.bed.update(this.ctx.currentTime,e,t,n,r),this.updateDistantIce(e,n,r),this.ambience)){let n=this.listenerOverride??e;this.ambience.update(r,n.x,n.y,n.z,n.yaw,e.speed*3.6,t.id===`storm`)}}updateDistantIce(e,t,n){if(this.groanIn-=n,this.groanIn>0)return;this.groanIn=11+Math.random()*14;let r=e.speed*3.6<$y&&!(t&&t.active);e.y>Qy&&r&&this.shots.distantIceGroan()}},rb=3,ib=7500,ab=8,ob=400,sb=4,cb=.09,lb=72,ub=5,db=1.52,fb=12e3,pb=260,mb=2,hb=90,gb=.01,_b=.6,vb=7,yb=(e,t,n)=>e.has(t)||e.has(n)?1:0,bb=e=>Math.max(-1,Math.min(1,e));function xb(e,t){let n=new G,r=new G,i=new G,a=new G,o=new G,s=new Et(0,0,0,`YXZ`),c=0,l=0,u=70,d=(e,t)=>Math.abs(e)<=23500&&Math.abs(t)<=23500,f=()=>{s.set(l,-c,0),e.quaternion.setFromEuler(s),e.position.copy(n);let r=n.y-t.sampleHeight(n.x,n.z),i=pe.clamp(r*.04,cb,4);(e.fov!==lb||Math.abs(e.near-i)>e.near*.05)&&(e.fov=lb,e.near=i,e.updateProjectionMatrix())};return{enter(){a.set(0,0,-1).applyQuaternion(e.quaternion),c=Math.atan2(a.x,-a.z),l=-.22,n.copy(e.position),n.y=Math.max(n.y,t.sampleHeight(n.x,n.z)+35),r.set(0,0,0),f()},exit(){e.near=cb,e.fov=86,e.updateProjectionMatrix()},pose(){return{x:n.x,y:n.y,z:n.z,yaw:c,pitch:l}},setPose(e){n.set(e.x,Math.max(e.y,t.sampleHeight(e.x,e.z)+rb),e.z),c=e.yaw,l=pe.clamp(e.pitch,-1.52,db),r.set(0,0,0),f()},look(e,t){c+=e,l=pe.clamp(l+t,-1.52,db)},adjustSpeed(e){u=pe.clamp(u*Math.exp(-e*.0015),ab,ob)},update(e,s,d){let p=bb(yb(s,`KeyW`,`ArrowUp`)-yb(s,`KeyS`,`ArrowDown`)+d.fore),m=bb(yb(s,`KeyD`,`ArrowRight`)-yb(s,`KeyA`,`ArrowLeft`)+d.strafe),h=bb(yb(s,`Space`,`KeyE`)-yb(s,`KeyQ`,`ControlLeft`)+d.lift),g=u*(yb(s,`ShiftLeft`,`ShiftRight`)?sb:1),_=Math.cos(l);if(a.set(Math.sin(c)*_,Math.sin(l),-Math.cos(c)*_),o.set(Math.cos(c),0,Math.sin(c)),i.set(0,0,0).addScaledVector(a,p).addScaledVector(o,m),i.y+=h,i.lengthSq()>1&&i.normalize(),i.multiplyScalar(g),e>0){r.lerp(i,1-Math.exp(-e*ub)),n.addScaledVector(r,e),n.x=pe.clamp(n.x,-Qt,Qt),n.z=pe.clamp(n.z,-Qt,Qt);let a=t.sampleHeight(n.x,n.z)+rb;n.y<a&&(n.y=a,r.y=Math.max(0,r.y)),n.y>ib&&(n.y=ib,r.y=Math.min(0,r.y))}f()},focusPoint(e){return e.set(n.x+Math.sin(c)*45,n.z-Math.cos(c)*45)},canLandAt:d,spotAt(e,n){if(!d(e,n))return null;let r=t.sampleTerrain(e,n);return{x:e,z:n,yaw:r.slopeDeg>3&&Math.hypot(r.gx,r.gz)>.001?Math.atan2(-r.gx,r.gz):c}},landingSpot(){return this.spotAt(n.x,n.z)},aimPoint(e){let r=Math.cos(l),i=Math.sin(c)*r,a=Math.sin(l),o=-Math.cos(c)*r,s=e=>n.y+a*e-t.sampleHeight(n.x+i*e,n.z+o*e),u=0,d=mb;for(let r=0;r<pb&&d<fb;r++){let r=s(d);if(r<=0){let r=u,a=d;for(let e=0;e<vb;e++){let e=(r+a)/2;s(e)>0?r=e:a=e}let c=n.x+i*a,l=n.z+o*a;return e.set(c,t.sampleHeight(c,l),l),!0}u=d,d+=pe.clamp(r*_b,mb+d*gb,hb)}return!1},get speed(){return r.length()},get yaw(){return c}}}var Sb=`(pointer: coarse) and (hover: none)`,Cb=()=>window.matchMedia(Sb).matches;function wb(){return window.navigator.standalone===!0||window.matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches}function Tb(){let e=window.navigator.userAgent;return/iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&window.navigator.maxTouchPoints>1}function Eb(){if(!Cb()||wb()||document.fullscreenElement)return;let e=document.documentElement;document.fullscreenEnabled&&typeof e.requestFullscreen==`function`&&e.requestFullscreen({navigationUI:`hide`}).then(Db,()=>{})}function Db(){let e=window.screen.orientation;e&&typeof e.lock==`function`&&e.lock(`landscape`).catch(()=>{})}function Ob(e,t){let n=window.matchMedia(`${Sb} and (orientation: portrait)`);n.addEventListener(`change`,()=>{n.matches&&e.started&&!e.userPaused&&t()})}var kb=`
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
`,Ab=[[`ski`,`Лыжи`],[`board`,`Сноуборд`],[`jacket`,`Куртка`],[`pants`,`Штаны`],[`gloves`,`Перчатки`],[`helmet`,`Шлем`],[`goggles`,`Маска`],[`poles`,`Палки`],[`map`,`Трассы`]],jb={jacket:Vt,pants:ge,gloves:Wt,helmet:d,goggles:me,poles:_},Mb={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},Nb={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},Pb=e=>e.rgb?`rgb(${e.rgb.join(`,`)})`:`#${e.hex.toString(16).padStart(6,`0`)}`,Fb=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r};function Ib(e){let t=Fb(`div`,`lk-stats`),n=[[`Скорость`,1/e.glide,.92,1.18],[`Сцепление`,e.grip,.85,1.2],[`Поворот`,e.turn,.78,1.34],[`Целина`,e.float,.68,1.52],[`Прыжок`,e.pop,.88,1.34]];for(let[e,r,i,a]of n){let n=Fb(`div`,`lk-stat`);n.append(Fb(`span`,``,e));let o=Fb(`div`,`lk-bar`),s=document.createElement(`i`);s.style.width=`${Math.round(18+(r-i)/(a-i)*82)}%`,o.append(s),n.append(o),t.append(n)}return t}function Lb({gear:e,resort:t,onChange:n,onOpen:r,onClose:i,onRide:a,onPiste:o,isPisteHidden:s=()=>!1}){let c=document.createElement(`style`);c.textContent=kb,document.head.append(c);let l=Fb(`div`);l.id=`locker`,l.setAttribute(`role`,`dialog`),l.setAttribute(`aria-label`,`Снаряжение`);let u=Fb(`div`);u.id=`lockerPanel`;let d=Fb(`div`,`lk-head`),f=Fb(`div`),p=Fb(`div`,`lk-title`,`СНАРЯЖЕНИЕ`),h=Fb(`div`,`lk-sub`);f.append(p,h);let g=Fb(`button`,`lk-close`,`×`);g.type=`button`,g.title=`Закрыть (I / Esc)`,g.setAttribute(`aria-label`,`Закрыть`),d.append(f,g);let _=Fb(`div`,`lk-tabs`);_.setAttribute(`role`,`tablist`);let v=Fb(`div`,`lk-body`),y=Fb(`button`,`lk-go`,`На склон`);y.type=`button`,u.append(d,_,v,y),l.append(u),document.body.append(l);let b=e.discipline===`board`?`board`:`ski`,x=!1,S=new Map,C=()=>{let t=re(e);h.textContent=`${e.discipline===`board`?`Сноуборд`:`Лыжи`}: ${t.name} · ${t.lengthCm} см`},w=(t,r)=>{let i=t===`ski`==(e.discipline===`ski`);for(let a of r){let r=Fb(`button`,`lk-card${i&&e[t]===a.id?` sel`:``}`);r.type=`button`;let o=Fb(`div`,`lk-card-top`),s=Fb(`span`,`lk-deck`),c=a.art||{base:`#d9dee6`,accent:`#e64e24`};s.style.background=`linear-gradient(90deg, ${c.base} 0 58%, ${c.accent} 58% 74%, ${c.base} 74%)`;let l=Fb(`div`);l.append(Fb(`div`,`lk-name`,a.name),Fb(`div`,`lk-type`,`${a.type} · ${a.lengthCm} см · талия ${a.waistMm} мм`)),o.append(s,l),r.append(o,Fb(`div`,`lk-desc`,a.desc),Ib(a.mods)),r.addEventListener(`click`,()=>{e[t]=a.id,e.discipline=t,n(),D()}),v.append(r)}},T=t=>{t===`poles`&&e.discipline===`board`&&v.append(Fb(`div`,`lk-note`,`На сноуборде палки не нужны. Цвет применится, когда вернёшься на лыжи.`));let r=Fb(`div`,`lk-swatches`);for(let i of jb[t]){let a=Fb(`button`,`lk-swatch${e[t]===i.id?` sel`:``}`);a.type=`button`;let o=Fb(`span`,`lk-dot`);o.style.background=Pb(i),a.append(o,document.createTextNode(i.name)),a.addEventListener(`click`,()=>{e[t]=i.id,n(),D()}),r.append(a)}v.append(r)},E=()=>{let e=t.pisteAreas??[],n=[...t.pistes.flatMap(e=>e.points.map(e=>[e[0],e[1]])),...e.flatMap(e=>e.points),...t.lifts.flatMap(e=>e.points.map(e=>[e.x,e.z]))],r=n.map(e=>e[0]),i=n.map(e=>e[1]),c=Math.min(...r)-70,l=Math.min(...i)-70,u=Math.max(...r)-c+70,d=Math.max(...i)-l+70,f=`http://www.w3.org/2000/svg`,p=document.createElementNS(f,`svg`);p.id=`lockerMap`,p.setAttribute(`viewBox`,`${c} ${l} ${u} ${d}`),p.style.aspectRatio=`${u} / ${d}`,p.setAttribute(`role`,`img`),p.setAttribute(`aria-label`,`Карта трасс и подъёмников ${K.nameOf}`);for(let t of e){let e=document.createElementNS(f,`polygon`);e.setAttribute(`points`,t.points.map(e=>`${e[0]},${e[1]}`).join(` `)),e.setAttribute(`fill`,Mb[t.difficulty]||Mb.easy),e.setAttribute(`fill-opacity`,`0.3`),e.setAttribute(`pointer-events`,`none`),p.append(e)}for(let e of t.pistes){if(s(e))continue;let t=document.createElementNS(f,`polyline`);t.setAttribute(`class`,`pst`),t.setAttribute(`points`,e.points.map(e=>`${e[0]},${e[1]}`).join(` `)),t.setAttribute(`stroke`,Mb[e.difficulty]||Mb.easy),t.setAttribute(`stroke-width`,e.groomed?20:11),e.groomed||t.setAttribute(`stroke-dasharray`,`26 22`);let n=document.createElementNS(f,`title`);n.textContent=`${e.name||`Трасса`} · ${Nb[e.difficulty]||``} · ${Math.round(e.length)} м`,t.append(n),t.addEventListener(`click`,()=>o(e)),p.append(t)}t.lifts.forEach((e,t)=>{let n=document.createElementNS(f,`polyline`);n.setAttribute(`class`,`lft`),n.setAttribute(`points`,e.points.map(e=>`${e.x},${e.z}`).join(` `));let r=document.createElementNS(f,`title`);r.textContent=`${e.name} · ${Math.round(e.baseElev)}→${Math.round(e.topElev)} м`,n.append(r),n.addEventListener(`click`,()=>a(t)),p.append(n)}),v.append(p);let m=Fb(`div`,`lk-legend`);for(let e of[`novice`,`easy`,`intermediate`,`advanced`,`freeride`]){let t=Fb(`span`),n=document.createElement(`i`);n.style.background=Mb[e],t.append(n,document.createTextNode(Nb[e])),m.append(t)}v.append(m,Fb(`div`,`lk-note`,`Нажми на трассу, чтобы встать на её старт, или на линию канатки, чтобы подняться.`)),v.append(Fb(`div`,`lk-h`,`КАНАТНЫЕ ДОРОГИ`)),t.lifts.forEach((e,t)=>{let n=Fb(`div`,`lk-row`),r=Fb(`div`);r.append(Fb(`b`,``,e.name),Fb(`span`,``,`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м · ${Math.round(e.length)} м · ${e.seats}-местная`));let i=Fb(`button`,`lk-mini`,`Подняться`);i.type=`button`,i.addEventListener(`click`,()=>a(t)),n.append(r,i),v.append(n)})};function D(){C();for(let[e,t]of S)t.classList.toggle(`active`,e===b),t.setAttribute(`aria-selected`,e===b?`true`:`false`);v.replaceChildren(),b===`ski`?w(`ski`,m):b===`board`?w(`board`,Ve):b===`map`?E():T(b),v.scrollTop=0}for(let[e,t]of Ab){let n=Fb(`button`,`lk-tab`,t);n.type=`button`,n.setAttribute(`role`,`tab`),n.addEventListener(`click`,()=>{b=e,D()}),S.set(e,n),_.append(n)}let O=()=>{x&&(x=!1,l.classList.remove(`open`),i())},k=(e=null)=>{e&&(b=e),x||(x=!0,l.classList.add(`open`),r()),D()};g.addEventListener(`click`,O),y.addEventListener(`click`,()=>{Eb(),O()});for(let e of[`pointerdown`,`mousedown`,`click`,`wheel`,`touchstart`])u.addEventListener(e,e=>e.stopPropagation());return{open:k,close:O,isOpen:()=>x,toggle:()=>x?O():k()}}var Rb=`skisim_minimap_v1`,zb=1e3/15,Bb=2,Vb=2048,Hb=[{radius:320,contour:20,majorEvery:5,gridStep:1,piste:3.4,freeride:2,lift:2,station:3.6},{radius:900,contour:50,majorEvery:5,gridStep:2,piste:2.2,freeride:1.3,lift:1.4,station:2.6}],Ub={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},Wb=`#d9472f`,Gb=`#8d9fb4`,Kb=`#35bdb3`,qb=`rgba(255,255,255,0.86)`,Jb=`66`,Yb=`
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
`,Xb=(e,t,n)=>Math.min(n,Math.max(t,e)),Zb=e=>Math.atan2(Math.sin(e),Math.cos(e));function Qb(){let e={visible:!0,mode:`north`,zoom:0};try{let t=window.localStorage&&window.localStorage.getItem(Rb);if(t){let n=JSON.parse(t);typeof n.visible==`boolean`&&(e.visible=n.visible),(n.mode===`north`||n.mode===`course`)&&(e.mode=n.mode),(n.zoom===0||n.zoom===1)&&(e.zoom=n.zoom)}}catch{}return e}function $b(e){try{window.localStorage&&window.localStorage.setItem(Rb,JSON.stringify(e))}catch{}}var ex={willReadFrequently:!0},tx={alpha:!1,willReadFrequently:!0},nx=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n};function rx(e,t,n=J){let r=nx(t,t),i=r.getContext(`2d`,ex),a=i.createImageData(t,t),o=a.data,s=1.7/(2*(2*n/(t-1))),c=Math.hypot(.55,.68,.48),l=-.55/c,u=.68/c,d=-.48/c;for(let n=0;n<t;n++){let r=n>0?-t:0,i=n<t-1?t:0;for(let a=0;a<t;a++){let c=n*t+a,f=(e[c+ +(a<t-1)]-e[c-+(a>0)])*s,p=(e[c+i]-e[c+r])*s,m=Xb(.64+((-f*l+u-p*d)/Math.sqrt(f*f+1+p*p)-u)*1.3,0,1),h=c*4;o[h]=92+156*m,o[h+1]=112+138*m,o[h+2]=140+113*m,o[h+3]=255}}return i.putImageData(a,0,0),r}var ix=[null,[3,2],[2,1],[3,1],[0,1],null,[0,2],[3,0],[3,0],[0,2],null,[0,1],[3,1],[2,1],[3,2],null];function ax(e,t,n,r){let i=2*J/(t-1),a=r.gridStep,o=Xb(Math.floor((n.x0+J)/i),a,t-1-a),s=Xb(Math.floor((n.z0+J)/i),a,t-1-a),c=Xb(Math.ceil((n.x1+J)/i),a,t-1-a),l=Xb(Math.ceil((n.z1+J)/i),a,t-1-a),u=Math.floor((c-o)/a)+1,d=Math.floor((l-s)/a)+1,f=new Float32Array(u*d);for(let n=0;n<d;n++){let r=s+n*a;for(let i=0;i<u;i++){let s=o+i*a,c=0;for(let n=-a;n<=a;n++)for(let i=-a;i<=a;i++)c+=e[(r+n)*t+s+i];f[n*u+i]=c/((2*a+1)*(2*a+1))}}let p=new Path2D,m=new Path2D,h=i*a,g=-J+o*i,_=-J+s*i,v=[0,0,0,0],y=[0,0,0,0],b=(e,t,n)=>{e.moveTo(v[t],y[t]),e.lineTo(v[n],y[n])};for(let e=0;e<d-1;e++)for(let t=0;t<u-1;t++){let n=e*u+t,i=f[n],a=f[n+1],o=f[n+u],s=f[n+u+1],c=Math.min(i,a,s,o),l=Math.floor(Math.max(i,a,s,o)/r.contour);for(let n=Math.ceil(c/r.contour);n<=l;n++){let c=n*r.contour,l=(i>=c?8:0)|(a>=c?4:0)|(s>=c?2:0)|o>=c;if(l===0||l===15)continue;let u=g+t*h,d=_+e*h,f=(e,t)=>e===t?.5:Xb((c-e)/(t-e),0,1);v[0]=u+f(i,a)*h,y[0]=d,v[1]=u+h,y[1]=d+f(a,s)*h,v[2]=u+f(o,s)*h,y[2]=d+h,v[3]=u,y[3]=d+f(i,o)*h;let x=n%r.majorEvery===0?m:p;if(l===5||l===10){let e=(i+a+s+o)/4>=c;l===5===e?(b(x,3,0),b(x,2,1)):(b(x,0,1),b(x,3,2))}else{let e=ix[l];b(x,e[0],e[1])}}}return{minor:p,major:m}}function ox(e,t,n,r,i,a,o,s){let c=o.radius*1.3,l={x0:Math.max(-J,a.x0-c),z0:Math.max(-J,a.z0-c),x1:Math.min(J,a.x1+c),z1:Math.min(J,a.z1+c)},u=l.x1-l.x0,d=l.z1-l.z0,f=Math.min(s/(2*o.radius),Vb/Math.max(u,d)),p=nx(Math.ceil(u*f),Math.ceil(d*f)),m=p.getContext(`2d`,tx),h=(n-1)/(2*J);m.imageSmoothingEnabled=!0,m.imageSmoothingQuality=`high`,m.drawImage(e,(l.x0+J)*h,(l.z0+J)*h,u*h,d*h,0,0,u*f,d*f),m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f),m.lineCap=`round`,m.lineJoin=`round`;let g=ax(t,n,l,o);m.strokeStyle=`rgba(46,68,100,0.40)`,m.lineWidth=.8/f,m.stroke(g.minor),m.strokeStyle=`rgba(34,54,84,0.78)`,m.lineWidth=1.3/f,m.stroke(g.major),m.fillStyle=`#39414f`;for(let e of r.buildings){let t=Math.max(e.w,2.2/f),n=Math.max(e.d,2.2/f),r=Math.cos(e.angle),i=Math.sin(e.angle);m.setTransform(f*r,f*i,-f*i,f*r,(e.x-l.x0)*f,(e.z-l.z0)*f),m.fillRect(-t/2,-n/2,t,n)}m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f);for(let e of i.areas)m.fillStyle=e.fill,m.fill(e.path);let _=[...i.pistes].sort((e,t)=>Number(e.groomed)-Number(t.groomed));m.strokeStyle=`rgba(255,255,255,0.86)`;for(let e of _)m.lineWidth=((e.groomed?o.piste:o.freeride)+1.8)/f,m.stroke(e.path);for(let e of _)m.strokeStyle=e.color,m.lineWidth=(e.groomed?o.piste:o.freeride)/f,m.setLineDash(e.groomed?[]:[7/f,5/f]),m.stroke(e.path);m.setLineDash([]);for(let e of i.lifts){m.strokeStyle=`rgba(255,255,255,0.9)`,m.lineWidth=(o.lift+1.6)/f,m.stroke(e.path),m.strokeStyle=`#14181f`,m.lineWidth=o.lift/f,m.setLineDash([6/f,3.5/f]),m.stroke(e.path),m.setLineDash([]);for(let t of e.stations)m.beginPath(),m.arc(t.x,t.z,o.station/f,0,Math.PI*2),m.fillStyle=`#14181f`,m.fill(),m.strokeStyle=`#ffffff`,m.lineWidth=1.2/f,m.stroke()}return{canvas:p,k:f,x0:l.x0,z0:l.z0,x1:l.x1,z1:l.z1}}function sx(e){let t=e.replace(/\s*подъ[её]мник\s*/i,` `).trim();return t?t[0].toUpperCase()+t.slice(1):e}function cx(e){return e<100?`${Math.round(e/5)*5} м`:e<1e3?`${Math.round(e/10)*10} м`:`${(e/1e3).toFixed(1).replace(`.`,`,`)} км`}var lx={update(){},toggle(){},setMode(){},setZoom(){},redraw(){},setProgress(){},isVisible:()=>!1,stats:()=>null};function ux(e,t=null){let n=e.meta&&e.meta.resort,r=document.getElementById(`hud`);if(!n||!r||!e.coreElev)return lx;let i=performance.now(),a=Qb(),o=Xb(window.devicePixelRatio||1,1,Bb),s=o*(window.matchMedia(`(pointer: coarse), (hover: none), (max-width: 1080px)`).matches?140:184),c=n.pistes.map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),{id:e.id,path:t,groomed:!!e.groomed,color:Ub[e.difficulty]||Ub.easy}}),l=(n.pisteAreas??[]).map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),{path:t,fill:`${Ub[e.difficulty]||Ub.easy}${Jb}`}}),u=n.lifts.map(e=>{let t=new Path2D;e.points.forEach((e,n)=>n?t.lineTo(e.x,e.z):t.moveTo(e.x,e.z));let n=e.points[0],r=e.points[e.points.length-1];return{path:t,base:n,top:r,name:e.name,short:sx(e.name),stations:e.points.filter(e=>e.kind===`station`),bearing:Math.atan2(r.x-n.x,-(r.z-n.z))}}),d={x0:1/0,z0:1/0,x1:-1/0,z1:-1/0},f=(e,t)=>{d.x0=Math.min(d.x0,e),d.x1=Math.max(d.x1,e),d.z0=Math.min(d.z0,t),d.z1=Math.max(d.z1,t)};n.pistes.forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),(n.pisteAreas??[]).forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),n.lifts.forEach(e=>e.points.forEach(e=>f(e.x,e.z))),n.buildings.forEach(e=>f(e.x,e.z));let p=e.coreSize,m=rx(e.coreElev,p),h=new Set(t?.hidden||[]),g={pistes:c.filter(e=>!h.has(e.id)),lifts:u,areas:l},_=Hb.map(t=>ox(m,e.coreElev,p,n,g,d,t,s)),v=nx(512,512),y=v.getContext(`2d`,tx);y.imageSmoothingQuality=`high`,y.drawImage(m,0,0,512,512);let b=rx(e.outerElev,e.outerSize,Y);m.width=0,m.height=0;let x=performance.now()-i,S=document.createElement(`style`);S.textContent=Yb,document.head.append(S);let C=document.createElement(`div`);C.id=`minimap`,C.setAttribute(`role`,`group`),C.setAttribute(`aria-label`,`Мини-карта курорта`);let w=document.createElement(`canvas`);w.setAttribute(`role`,`img`),w.setAttribute(`aria-label`,`Карта трасс и канаток вокруг игрока`);let T=w.getContext(`2d`,{alpha:!1}),E=e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`mm-btn ${e}`,t},D=E(`mm-mode`),O=E(`mm-zoom`),k=document.createElement(`div`);k.className=`mm-cap`;let A=document.createElement(`span`);A.className=`mm-name`;let j=document.createElement(`span`);j.className=`mm-dist`,k.append(A,j);let M=document.createElement(`div`);M.className=`mm-progress`,C.append(w,D,O,M,k),r.append(C);let N=document.getElementById(`btnMinimap`),P=(e,t,n,r)=>{let i=Math.ceil(e*o),a=nx(i,i),s=a.getContext(`2d`,ex);return s.setTransform(o,0,0,o,i/2,i/2),s.lineJoin=`round`,s.lineWidth=r,s.strokeStyle=`#ffffff`,s.stroke(t),s.fillStyle=n,s.fill(t),a},F=new Path2D;F.arc(0,0,4.5,0,Math.PI*2);let I=P(28,new Path2D(`M0 -10 L7 8 L0 4.4 L-7 8 Z`),`#d6336c`,2.4),L=P(18,new Path2D(`M0 -8 L4.6 4.5 L0 2.2 L-4.6 4.5 Z`),Wb,1.6),ee=P(14,F,Wb,1.6),R=(e,t,n,r)=>{let i=Math.cos(r),a=Math.sin(r);T.setTransform(i,a,-a,i,t,n),T.drawImage(e,-e.width/2,-e.height/2)},z=Math.ceil(16*o),te=nx(z,z);{let e=te.getContext(`2d`,ex);e.scale(o,o),e.fillStyle=`rgba(8,14,26,0.78)`,e.beginPath(),e.arc(8,8,7.5,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.font=`700 10px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`С`,8,8.5)}let B=!1,ne=!0;w.addEventListener(`contextrestored`,()=>{ne=!0});let re=!0,ie=!1,ae=-1/0,oe=0,se=0,ce=0,le=0,ue=0,V=0,de=0,fe=-1,pe=``,me=``,H=-1,he=0,ge=0,_e=0,U=0,ve=()=>{D.textContent=a.mode===`north`?`С↑`:`↻`,D.title=a.mode===`north`?`Север вверху. Нажми: по движению`:`По движению. Нажми: север вверху`,D.setAttribute(`aria-label`,D.title),O.textContent=a.zoom===0?`−`:`+`,O.title=a.zoom===0?`Отдалить карту`:`Приблизить карту`,O.setAttribute(`aria-label`,O.title),N&&(N.classList.toggle(`active`,a.visible),N.setAttribute(`aria-pressed`,a.visible?`true`:`false`))},ye=()=>{re=!1;let e=document.querySelector(`[data-map-anchor]`);if(e){let t=e.getBoundingClientRect();C.style.setProperty(`--mm-above`,`${Math.max(0,Math.ceil(window.innerHeight-t.top+8))}px`)}let t=Math.max(2,Math.round(w.clientWidth*o));w.width!==t&&(w.width=t,w.height=t,T.imageSmoothingEnabled=!0)},be=e=>{if(!ie)le=fe>=0?u[fe].bearing:de;else{let t=ue-se,n=V-ce,r=Math.hypot(t,n);if(r>Math.max(20,90*e))le=fe>=0?u[fe].bearing:de;else{let i=de;fe>=0?i=u[fe].bearing:r>1.3*e&&(i=Math.atan2(t,-n)),le=Zb(le+Zb(i-le)*(1-Math.exp(-e*10)))}}ie=!0,se=ue,ce=V},xe=()=>{if(fe>=0){H=fe;let e=u[fe].top;he=Math.hypot(e.x-ue,e.z-V)}else{let e=-1,t=1/0;for(let n=0;n<u.length;n++){let r=u[n].base.x-ue,i=u[n].base.z-V,a=r*r+i*i;a<t&&(t=a,e=n)}H=e,he=Math.sqrt(t)}let e=H>=0?u[H].short:``,t=H>=0?`${fe>=0?`↑ `:``}${cx(he)}`:``;e!==pe&&(pe=e,A.textContent=e,A.title=H>=0?u[H].name:``),t!==me&&(me=t,j.textContent=t)},Se=()=>{re&&ye();let e=w.width,t=w.height,n=Hb[a.zoom],r=_[a.zoom],i=e/(2*n.radius),s=a.mode===`course`?-le:0,c=Math.cos(s),l=Math.sin(s),d=i*c,f=i*l,p=e/2,m=a.mode===`course`?t*.64:t/2,h=p-d*ue+f*V,g=m-f*ue-d*V,y=Math.hypot(e/2,Math.max(m,t-m))/i,x=ue-y,S=ue+y,C=V-y,E=V+y;T.setTransform(d,f,-f,d,h,g),(x<r.x0||S>r.x1||C<r.z0||E>r.z1)&&(T.fillStyle=Gb,T.setTransform(1,0,0,1,0,0),T.fillRect(0,0,e,t),T.setTransform(d,f,-f,d,h,g),T.drawImage(b,-Y,-Y,2*Y,2*Y),T.drawImage(v,-J,-J,2*J,2*J));let D=Math.max(0,Math.floor((x-r.x0)*r.k)),O=Math.max(0,Math.floor((C-r.z0)*r.k)),k=Math.min(r.canvas.width,Math.ceil((S-r.x0)*r.k)),A=Math.min(r.canvas.height,Math.ceil((E-r.z0)*r.k));k>D&&A>O&&T.drawImage(r.canvas,D,O,k-D,A-O,r.x0+D/r.k,r.z0+O/r.k,(k-D)/r.k,(A-O)/r.k);let j=H>=0?u[H]:null;if(j){T.lineCap=`butt`,T.lineJoin=`miter`,T.strokeStyle=Wb,T.lineWidth=3*o/i,T.stroke(j.path);let n=fe>=0?j.top:j.base,r=d*n.x-f*n.z+h,a=f*n.x+d*n.z+g,s=r-e/2,c=a-t/2,l=e/2-11*o,u=Math.hypot(s,c);u>l?R(L,e/2+s/u*l,t/2+c/u*l,Math.atan2(s,-c)):R(ee,r,a,0)}if(T.setTransform(1,0,0,1,0,0),a.mode===`course`){let n=e/2-11*o;T.drawImage(te,e/2+Math.sin(s)*n-z/2,t/2-Math.cos(s)*n-z/2)}R(I,p,m,a.mode===`course`?0:le),T.setTransform(1,0,0,1,0,0)},Ce=e=>{let t=performance.now(),n=Xb((e-oe)/1e3,.001,.25);oe=e,ae=e,ne=!1,be(n),xe(),Se();let r=performance.now()-t;ge++,_e+=r,r>U&&(U=r)},we=e=>{e!==B&&(B=e,C.style.display=e?`block`:`none`,e&&(re=!0,ne=!0,ie=!1))},Te=(e,t,n,r,i=-1)=>{let o=r&&a.visible;if(we(o),!o)return;ue=e,V=t,de=n,i!==fe&&(fe=i<u.length?i:-1,ne=!0);let s=performance.now();if(!(!ne&&s-ae<zb)){if(!ne&&ie&&e===se&&t===ce){let e=fe>=0?u[fe].bearing:n;if(Math.abs(Zb(e-le))<.003){ae=s;return}}Ce(s)}},Ee=(e,t)=>{_.forEach((n,r)=>{let i=n.canvas.getContext(`2d`),a=e.groomed?Hb[r].piste:Hb[r].freeride;i.setTransform(n.k,0,0,n.k,-n.x0*n.k,-n.z0*n.k),i.lineCap=`round`,i.lineJoin=`round`,i.setLineDash([]),i.strokeStyle=t?Kb:qb,i.lineWidth=(a+(t?3.4:1.8))/n.k,i.stroke(e.path),i.strokeStyle=e.color,i.lineWidth=a/n.k,i.setLineDash(e.groomed?[]:[7/n.k,5/n.k]),i.stroke(e.path),i.setLineDash([])})},De=new Set,Oe=e=>{for(let t of c){let n=e.hidden.has(t.id),r=e.done.has(t.id),i=h.has(t.id)&&!n;i&&h.delete(t.id),!n&&(i||r&&!De.has(t.id))&&Ee(t,r),r&&De.add(t.id)}if(M.hidden=!e.counts,!e.counts){ne=!0;return}let{done:t,total:n,foundSecrets:r,totalSecrets:i}=e.counts;if(M.textContent=`${t} из ${n}`,r>0){let e=document.createElement(`span`);e.textContent=` · тропы ${r}/${i}`,M.append(e)}M.title=`Пройдено трасс: ${t} из ${n}. Найдено троп: ${r} из ${i}`,ne=!0},ke=()=>{$b(a),ve(),ne=!0},Ae=()=>{a.visible=!a.visible,ke(),a.visible||we(!1)},je=e=>{(e===`north`||e===`course`)&&(a.mode=e,ke())},Me=e=>{(e===0||e===1)&&(a.zoom=e,ke())},Ne=(e,t)=>{for(let t of[`pointerdown`,`mousedown`,`touchstart`])e.addEventListener(t,e=>e.stopPropagation(),{passive:!0});e.addEventListener(`click`,n=>{n.stopPropagation(),t(),e.blur()})};Ne(D,()=>je(a.mode===`north`?`course`:`north`)),Ne(O,()=>Me(+(a.zoom===0))),N&&Ne(N,Ae),window.addEventListener(`resize`,()=>{re=!0,ne=!0});let Pe=document.querySelector(`[data-map-anchor]`);Pe&&typeof ResizeObserver==`function`&&new ResizeObserver(()=>{re=!0,ne=!0}).observe(Pe),ve(),t&&Oe(t);let Fe={update:Te,setProgress:Oe,toggle:Ae,setMode:je,setZoom:Me,isVisible:()=>a.visible,redraw:()=>{B&&Ce(performance.now())},stats:()=>({bakeMs:+x.toFixed(1),redraws:ge,avgMs:ge?+(_e/ge).toFixed(4):0,maxMs:+U.toFixed(3),shown:B,mode:a.mode,zoom:a.zoom,heading:+(le*180/Math.PI).toFixed(1),nearest:H>=0?u[H].name:null,nearestDist:+he.toFixed(1),caption:`${pe} · ${me}`,progress:M.textContent,hiddenRuns:h.size,layers:_.map(e=>[e.canvas.width,e.canvas.height])}),resetStats:()=>{ge=0,_e=0,U=0}};return window.__SKI_MINIMAP__=Fe,Fe}var dx=1,fx=2,px=3,mx=4,hx=1.1,gx=.8,_x=3.2,vx=3.5,yx=4.6,bx=.9,xx=44,Sx=3.5,Cx=1.6,wx=7.8,Tx=1.9,Ex=180,Dx=2.6,Ox=25,kx=16,Ax=.7,jx=4,Mx=(e,t)=>(e%t+t)%t;function Nx(e,t){let n=Xs(e.filter((t,n)=>n===0||Math.hypot(t.x-e[n-1].x,t.z-e[n-1].z)>.6)),r=n.points.length,i={n:r,step:n.step,length:n.length,x:new Float32Array(r),y:new Float32Array(r),z:new Float32Array(r),nx:new Float32Array(r),ny:new Float32Array(r),nz:new Float32Array(r),yaw:new Float32Array(r)};for(let e=0;e<r;e++){let a=n.points[e],o=n.points[Math.min(r-1,e+1)],s=n.points[Math.max(0,e-1)],c=(t(a.x+Ax,a.z)-t(a.x-Ax,a.z))/(2*Ax),l=(t(a.x,a.z+Ax)-t(a.x,a.z-Ax))/(2*Ax),u=1/Math.sqrt(c*c+1+l*l);i.x[e]=a.x,i.y[e]=t(a.x,a.z),i.z[e]=a.z,i.nx[e]=-c*u,i.ny[e]=u,i.nz[e]=-l*u,i.yaw[e]=Math.atan2(o.x-s.x,-(o.z-s.z))}return i}function Px(e,t){let n=null,r=18;for(let i of e){if(!i.groomed)continue;let e=i.points[0][2]>=i.points[i.points.length-1][2]?i.points:i.points.slice().reverse();for(let i=0;i<e.length-2;i++){let a=Math.hypot(e[i][0]-t.x,e[i][1]-t.z);a<r&&(r=a,n={pts:e,k:i})}}let i=[];if(!n)return i;let a=0;for(let e=n.k+1;e<n.pts.length&&a<Ex;e++)a+=Math.hypot(n.pts[e][0]-n.pts[e-1][0],n.pts[e][1]-n.pts[e-1][1]),(e%3==0||a>=Ex)&&i.push({x:n.pts[e][0],z:n.pts[e][1]});return i}function Fx(e,t){let n=[],r=-t.f.y,i=t.f.x;for(let a=0;a<Math.min(e.seats,jx);a++){let o=e.seats===1?0:-e.seats*.29+.29+a*.58;n.push({x:t.p.x+r*o+t.f.x*.12,z:t.p.z+i*o+t.f.y*.12})}return n}function Ix({terrainData:e,resort:t,lines:n,arrays:r,count:i,rng:a}){let{X:o,Y:s,Z:c,YAW:l,NX:u,NY:d,NZ:f,TINT:p}=r,m=new Uint8Array(i),h=new Float32Array(i),g=new Float32Array(i),_=new Float32Array(i),v=new Float32Array(i),y=new Float32Array(i),b=new Int8Array(i),x=new Float32Array(i),S=new Float32Array(i),C=new Float32Array(i),w=[];for(let r of n){let{lift:n,spots:i,members:o}=r,s=t.liftSites.get(n);if(!s||!n.chairSlots)continue;let{board:c,unload:l}=s,u=i.length,d=new Float32Array(u),f=new Float32Array(u*3);i.forEach((t,n)=>{let r=e.sampleTerrain(t.x,t.z);d[n]=r.y,f[n*3]=r.nx*.5,f[n*3+1]=r.ny*.5+.5,f[n*3+2]=r.nz*.5});let p=(t,n)=>c.height(t,n,e.sampleHeight(t,n)),h=(t,n)=>l.height(t,n,e.sampleHeight(t,n)),g=i[0],_=Fx(n,c).map(e=>Nx(Math.hypot(g.x-c.end.x,g.z-c.end.z)>3?[g,c.end,e]:[g,e],p)),v=l.route({x:l.stand.x,z:l.stand.z});v.push(...Px(e.meta.resort.pistes,n.exit));let x=Nx(v,h),S=i[u-1],C=u>1?S.x-i[u-2].x:-n.base.dirX,T=u>1?S.z-i[u-2].z:-n.base.dirZ,E=Math.hypot(C,T)||1,D={lift:n,board:c,unload:l,spots:i,spotY:d,spotN:f,size:u,boardTracks:_,exitTrack:x,arriveTrack:Nx([{x:S.x+C/E*xx,z:S.z+T/E*xx},{x:S.x+C/E*xx*.45,z:S.z+T/E*xx*.45},S],(t,n)=>e.sampleHeight(t,n)),faceYaw:Math.atan2(-C/E,T/E),order:new Int16Array(u),lineN:0,incoming:0,cooldown:0,pool:new Int16Array(o.length),poolN:0,waiting:new Int16Array(jx),waitN:0,waitChair:-1,boardChair:0,unloadChair:0};o.forEach((e,t)=>{y[e]=a()*Math.PI*2,b[e]=w.length,t<u?(D.order[D.lineN++]=e,m[e]=dx):(D.pool[D.poolN++]=e,m[e]=0)}),D.boardChair=Mx(Math.floor((c.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),D.unloadChair=Mx(Math.floor((l.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),w.push(D)}let T=new Float64Array(3),E=(e,t)=>{m[t]=0,e.pool[e.poolN++]=t},D=(e,t)=>{let n=e.lift.chairSlots[t].riders.length;e.waitChair=t,e.waitN=0;let r=Math.min(n,e.lineN,jx,e.boardTracks.length);for(let t=0;t<r;t++){let n=e.order[t];m[n]=fx,_[n]=0,x[n]=o[n],S[n]=s[n],C[n]=c[n],e.waiting[e.waitN++]=n}for(let t=r;t<e.lineN;t++)e.order[t-r]=e.order[t];e.lineN-=r},O=(e,t)=>{if(t===e.waitChair&&t===e.lift.playerChair)e.waitChair=Mx(t-1,e.lift.chairCount);else{if(t===e.waitChair){let n=e.lift.chairSlots[t].riders;for(let t=0;t<e.waitN;t++){let r=e.waiting[t],i=n[t];if(i){let e=r*9;i.jacket.r=p[e],i.jacket.g=p[e+1],i.jacket.b=p[e+2],i.pants.r=p[e+3],i.pants.g=p[e+4],i.pants.b=p[e+5]}E(e,r)}e.waitN=0}e.waitN===0&&D(e,Mx(t-1,e.lift.chairCount))}},k=(e,t)=>{if(t===e.lift.playerChair)return;let n=e.lift.chairSlots[t].riders;for(let t=0;t<n.length&&e.poolN>0;t++){let r=e.pool[--e.poolN],i=r*9;p[i]=n[t].jacket.r,p[i+1]=n[t].jacket.g,p[i+2]=n[t].jacket.b,p[i+3]=n[t].pants.r,p[i+4]=n[t].pants.g,p[i+5]=n[t].pants.b,m[r]=px,_[r]=-t*1.4,v[r]=Cx}},A=(e,t)=>{let n=T[2],r=Math.min(Math.max(T[1]/t.step,0),t.n-1.001),i=r|0,a=r-i,p=t.yaw[i],m=Math.cos(p),h=Math.sin(p),g=t.nx[i],_=t.ny[i],v=t.nz[i];o[e]=t.x[i]+(t.x[i+1]-t.x[i])*a+m*n,c[e]=t.z[i]+(t.z[i+1]-t.z[i])*a+h*n,s[e]=t.y[i]+(t.y[i+1]-t.y[i])*a-(g*m+v*h)/_*n,l[e]=p,u[e]=g*.6,d[e]=_*.6+.4,f[e]=v*.6},j=e=>{let t=T[0];for(let n=0;n<e.lineN;n++){let r=e.order[n],i=e.spots[n].x,a=e.spots[n].z,p=i-o[r],m=a-c[r],v=Math.sqrt(p*p+m*m),y=hx*t,b=v>.03;if(b){let t=Math.min(1,y/v);o[r]+=p*t,c[r]+=m*t,s[r]+=(e.spotY[n]-s[r])*t}l[r]+=Math.atan2(Math.sin(e.faceYaw-l[r]),Math.cos(e.faceYaw-l[r]))*Math.min(1,t*3),u[r]=e.spotN[n*3],d[r]=e.spotN[n*3+1],f[r]=e.spotN[n*3+2],h[r]=b?.14:.05,g[r]=b?.34*Math.sin(_[r]):0,b&&(_[r]+=t*6)}},M=e=>{let t=T[0],n=e.lift,r=n.loop.length/n.chairCount,i=n.loop.length,a=((e.board.s-(e.waitChair*r+n.phase))%i+i)%i,u=Math.max(.4,a/Math.max(.5,n.speed));for(let n=0;n<e.waitN;n++){let r=e.waiting[n],i=e.boardTracks[Math.min(n,e.boardTracks.length-1)],a=i.length-_[r],d=Math.min(Math.max(a/u,gx),_x);a>.02&&(_[r]=Math.min(i.length,_[r]+d*t)),T[1]=_[r],T[2]=0,A(r,i);let f=1-Math.min(_[r]/vx,1);f>0&&(o[r]+=(x[r]-o[r])*f,s[r]+=(S[r]-s[r])*f,c[r]+=(C[r]-c[r])*f),a<=.02&&(l[r]=e.board.yaw),h[r]=a>.02?.16:.12+.34*Math.max(1-u/1.6,0),g[r]=a>.02?.36*Math.sin(_[r]*2.2):0}},N=(e,t)=>{let n=T[0];if(m[t]===px){let r=e.exitTrack;if(v[t]=Math.min(wx,v[t]+Tx*n),_[t]+=v[t]*n,_[t]>=r.length-.1){E(e,t);return}let i=Math.max(0,_[t]),a=Math.min(Math.max((i-e.unload.length-kx)/22,0),1),o=y[t]+i*Math.PI*2/Ox;T[1]=i,T[2]=Dx*a*Math.sin(o),A(t,r),l[t]+=a*.42*Math.cos(o),h[t]=.2+.16*a*Math.abs(Math.sin(o)),g[t]=a*.6*Math.cos(o)}else if(m[t]===mx){let r=e.arriveTrack,i=r.length-_[t],a=Math.min(Math.max(i*.34,bx),yx);_[t]+=a*n,T[1]=_[t],T[2]=0,A(t,r),h[t]=.2,g[t]=.2*Math.sin(_[t]*.7),_[t]>=r.length-.05&&(e.incoming--,e.order[e.lineN++]=t,m[t]=dx,_[t]=y[t])}};return{mode:m,crouch:h,swing:g,step:e=>{T[0]=e;for(let e=0;e<w.length;e++){let t=w[e],n=t.lift,r=n.loop.length/n.chairCount,i=Mx(Math.floor((t.board.s-n.phase)/r),n.chairCount);for(let e=0;t.boardChair!==i&&e<6;e++)O(t,t.boardChair),t.boardChair=Mx(t.boardChair-1,n.chairCount);t.boardChair=i;let o=Mx(Math.floor((t.unload.s-n.phase)/r),n.chairCount);for(let e=0;t.unloadChair!==o&&e<6;e++)k(t,t.unloadChair),t.unloadChair=Mx(t.unloadChair-1,n.chairCount);if(t.unloadChair=o,t.cooldown-=T[0],t.cooldown<=0&&t.poolN>0&&t.lineN+t.incoming<t.size){let e=t.pool[--t.poolN];m[e]=mx,_[e]=0,t.incoming++,t.cooldown=Sx+a()*3}j(t),M(t)}for(let e=0;e<i;e++)(m[e]===px||m[e]===mx)&&N(w[b[e]],e)},stats:()=>{let e={line:0,boarding:0,exiting:0,arriving:0,hidden:0};for(let t of w)e.line+=t.lineN,e.boarding+=t.waitN,e.hidden+=t.poolN;for(let t=0;t<i;t++)m[t]===px?e.exiting++:m[t]===mx&&e.arriving++;return e}}}var Lx=61027,Rx=2.5,zx=7,Bx=-7.5,Vx=2.5,Hx=6,Ux=.5,Wx=Math.round(12/Ux)+1,Gx=40,Kx=4.2,qx=1.5,Jx=190,Yx=7,Xx=14,Zx=8,Qx=9,$x=34,eS=6,tS=18,nS=3,rS=[11,22],iS=[2,20],aS=8,oS=[20,13,8],sS=[30,24,16],cS=[130,105,130],lS=[560,340,0],uS=[130,70,36],dS=[78,50,26],fS=[450,450,260],pS=96,mS=4,hS={nearSki:36,nearBoard:14,midSki:100,midBoard:40,far:230,shadow:180},gS=15,_S={novice:0,easy:1,intermediate:2,advanced:3,freeride:4},vS=[1.7,1.4,1,.5,.08],yS=[1,2,3],bS=[[1.8,4.2],[4.5,9.5],[8.5,15.5]],xS=[[1.4,2.6],[2.4,3.8],[3.4,5.2]],SS=[[13,19],[22,32],[34,48]],CS=[.12,.48,.82],wS=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096,2106670,3899041,9060348],TS=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202,13225686],ES=[15330543,1382429,14231086,1860824,15908884,4804695,3120708],DS=[15908884,15092096,1226886,15227148,5090295],OS=14692657;function kS(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var AS=(e,t,n)=>e<t?t:e>n?n:e,jS=[.88,0],MS=[.42,0],NS=[.4,.45];function PS(e,t,n,r,i=jS){let a=e.index?e.toNonIndexed():e;a.deleteAttribute(`uv`);let o=new j(t),s=a.attributes.position.count,c=new Float32Array(s*3),l=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*3]=o.r,c[e*3+1]=o.g,c[e*3+2]=o.b,l[e*4]=r,l[e*4+1]=n,l[e*4+2]=i[0],l[e*4+3]=i[1];return a.setAttribute(`color`,new xe(c,3)),a.setAttribute(`aRig`,new xe(l,4)),a}var FS=new G(0,1,0),IS=new G,LS=new z;function RS(e,t,n,r,i,a,o,s,c,l){IS.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]);let u=IS.length(),d=new De(r,n,u,i,a,!1);return LS.setFromUnitVectors(FS,IS.normalize()),d.applyQuaternion(LS),d.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),PS(d,o,s,c,l)}function zS(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=new wt(e,s,c);return p.scale(i,a,o),p.translate(t,n,r),PS(p,l,u,d,f)}function BS(e,t,n,r,i,a,o,s,l,u,d=0){let f=new c(e,t,n);return d&&f.rotateX(d),f.translate(r,i,a),PS(f,o,s,l,u)}function VS(e,t){let n=e===0,r=n?8:4,i=[],a=t?.27:.12,o=t?.24:.12,s=t?.14:.11,l=new we(.19,.34,n?3:1,r+2);if(l.scale(1.1,1,.8),l.translate(0,1.23,0),i.push(PS(l,16777215,1,1)),i.push(zS(.185,0,.96,0,1.05,.72,.9,r+1,n?5:3,16777215,2,1)),i.push(RS([0,1.47,0],[0,1.55,-.01],.09,.075,r,1,2831426,0,1)),i.push(zS(.105,0,1.635,-.01,.94,1.08,1,n?10:6,n?7:4,14859676,0,2)),n){let e=new wt(.128,12,6,0,Math.PI*2,0,Math.PI*.58);e.scale(1,.98,1.1),e.rotateX(-.22),e.translate(0,1.655,0),i.push(PS(e,16777215,3,2,MS)),i.push(BS(.19,.07,.05,0,1.635,-.1,1316636,0,2,MS)),i.push(BS(.16,.048,.02,0,1.635,-.128,15764480,0,2,NS))}else i.push(zS(.125,0,1.665,0,1,.85,1.08,6,3,16777215,3,2,MS)),i.push(BS(.17,.06,.04,0,1.63,-.1,1316636,0,2,MS));for(let e of[-1,1]){let c=e<0?3:4,l=e<0?5:6,u=e<0?7:8,d=[e*.235,1.42,0],f=[e*.3,1.17,t?0:-.05],p=[e*(t?.36:.31),.98,t?-.08:-.25];i.push(RS(d,f,.066,.058,r,1,16777215,1,c)),i.push(RS(f,p,.056,.048,r,1,16777215,1,c)),n&&i.push(zS(.066,d[0],d[1],0,1,1,1,7,4,16777215,1,c)),i.push(zS(.055,p[0],p[1],p[2],1,.9,1.2,n?7:4,n?4:2,1513758,0,c));let m=[e*s,.92,0],h=[e*o,.53,-.02],g=[e*a,.15,0];if(i.push(RS(m,h,.095,.075,r,n?3:2,16777215,2,l)),i.push(RS(h,g,.075,.06,r,n?3:2,16777215,2,l)),i.push(BS(.12,.17,.2,e*a,.13,0,1777188,0,u,MS)),i.push(BS(.115,.07,.31,e*a,.07,-.04,1777188,0,u,MS)),!t){let t=u+.5;i.push(BS(.085,.022,1.45,e*a,.024,-.05,14231086,0,t,MS)),i.push(BS(.075,.018,.24,e*a,.05,-.88,14231086,0,t,MS,.42)),n&&i.push(BS(.095,.04,.3,e*a,.05,-.04,2830392,0,t,NS));let r=c+.5;if(i.push(RS(p,[e*.37,.05,.2],.011,.011,n?5:3,1,11384253,0,r,NS)),n){let t=new De(.048,.048,.012,7);t.translate(e*.366,.13,.17),i.push(PS(t,1382429,0,r))}}}if(t){i.push(BS(1.3,.024,.28,0,.026,0,7358696,0,0,MS));for(let e of[-1,1]){let t=new c(.18,.018,.24);t.rotateZ(e*.34),t.translate(e*.72,.052,0),i.push(PS(t,7358696,0,0,MS)),i.push(BS(.15,.035,.25,e*a,.05,0,1316636,0,0,MS))}}let u=rc(i);for(let e of i)e.dispose();return u}function HS(){let e=[RS([0,.03,0],[0,.9,0],.17,.17,4,1,16777215,2,0),RS([0,.9,0],[0,1.5,0],.23,.2,4,1,16777215,1,0),zS(.13,0,1.65,0,1,1,1,4,2,16777215,3,0,MS)],t=rc(e);for(let t of e)t.dispose();return t}var US=`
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
`;function WS(e){let t=new g({vertexColors:!0});e(t);let n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`${US}\n#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vNpcPbr = aRig.zw;
        if (aRig.y > 2.5) vColor.rgb *= iTintC;
        else if (aRig.y > 1.5) vColor.rgb *= iTintB.rgb;
        else if (aRig.y > 0.5) vColor.rgb *= iTintA.rgb;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
objectNormal = npcRig(objectNormal, 0.0);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = npcRig(transformed, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`varying vec2 vNpcPbr;
#include <common>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vNpcPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vNpcPbr.y;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * 2.6;`)},t.customProgramCacheKey=()=>`karakol_npc_figure_v1`,t}function GS(){return new w({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        gl_FragColor = vec4(0.03, 0.05, 0.1, (1.0 - smoothstep(0.12, 1.0, d)) * 0.36);
      }`})}var KS=class{constructor(e,t,n,r,i){this.capacity=r,this.n=0,this.data=new Float32Array(r*gS),this.buffer=new Ye(this.data,gS).setUsage(Nt),t.setAttribute(`iPose`,new mt(this.buffer,4,0)),t.setAttribute(`iTintA`,new mt(this.buffer,4,4)),t.setAttribute(`iTintB`,new mt(this.buffer,4,8)),t.setAttribute(`iTintC`,new mt(this.buffer,3,12)),this.mesh=new xt(t,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.instanceMatrix.setUsage(Nt),this.mesh.count=0,this.mesh.visible=!1,e.add(this.mesh)}end(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.needsUpdate=!0,this.buffer.needsUpdate=!0)}};function qS(e,t,n,r){let i=n.objects||[],a=(e.meta.resort.buildings||[]).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)*.5+1})),o=[],s=[];t.lifts.forEach((t,n)=>{let r=e.meta.resort.lifts[n].points,i=r[r.length-2],a=r[r.length-1],c=Math.hypot(a.x-i.x,a.z-i.z)||1;o.push({x:t.base.x,z:t.base.z,turn:Math.atan2(t.base.dirX,t.base.dirZ),ropeX:-2.1}),o.push({x:a.x,z:a.z,turn:Math.atan2((a.x-i.x)/c,(a.z-i.z)/c)+Math.PI,ropeX:Kx*.5}),s.push({x:t.base.x,z:t.base.z},{x:a.x,z:a.z})});let c=new Set,l=(e,t)=>(e+32768)*65536+(t+32768),u=e.textures.snowNormal;for(let n of t.group.children){if(!n.isMesh||!n.geometry.index||!u||n.material.normalMap!==u)continue;let t=n.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n),i=t.getZ(n);if(t.getY(n)<=e.sampleHeight(r,i))continue;let a=Math.floor(r/qx),o=Math.floor(i/qx);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)c.add(l(a+e,o+t))}}let d=(e,t)=>c.has(l(Math.floor(e/qx),Math.floor(t/qx))),f=(e,t)=>{for(let n of o){let r=e-n.x,i=t-n.z,a=Math.cos(n.turn),o=Math.sin(n.turn),s=r*a-i*o,c=r*o+i*a;if(c>=-1&&c<=15&&Math.abs(s-n.ropeX)<=2.2)return!0}return!1};return{objects:i,buildings:a,inMound:d,inCorridor:f,nearLiftEnd:(e,t,n)=>s.some(r=>Math.abs(r.x-e)<n&&Math.abs(r.z-t)<n),isFree:(e,n)=>{if(d(e,n)||f(e,n))return!1;for(let t of a)if(Math.hypot(t.x-e,t.z-n)<t.r)return!1;for(let r of t.furnitureSpots??[])if(Math.hypot(r.x-e,r.z-n)<r.r)return!1;for(let t of i)if(Math.hypot(t.x-e,t.z-n)<t.r+.8)return!1;if(r){r.seek(e,n);for(let t=r.next();t>=0&&t<r.treeCount;t=r.next()){let i=r.at(t);if(Math.hypot(i.x-e,i.z-n)<i.r+.6)return!1}}return!0},moundCells:c.size}}function JS(e,t,n,r,i){let a=e.points;a[0][2]<a[a.length-1][2]&&(a=a.slice().reverse());let o=0;for(let e=1;e<a.length;e++)o+=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);if(o<Gx)return null;let s=Math.floor(o/Rx)+1,c=new Float32Array(s),l=new Float32Array(s),u=0,d=0;for(let e=0;e<s;e++){let t=e*Rx;for(;u<a.length-2;){let e=Math.hypot(a[u+1][0]-a[u][0],a[u+1][1]-a[u][1]);if(d+e>=t)break;d+=e,u++}let n=a[u],r=a[u+1],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1,o=AS((t-d)/i,0,1);c[e]=n[0]+(r[0]-n[0])*o,l[e]=n[1]+(r[1]-n[1])*o}for(let e=0;e<3;e++){let e=c[0],t=l[0];for(let n=1;n<s-1;n++){let r=c[n],i=l[n];c[n]=(e+2*r+c[n+1])/4,l[n]=(t+2*i+l[n+1])/4,e=r,t=i}}let f=new Float32Array(s),p=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-1),n=Math.min(s-1,e+1),r=c[n]-c[t],i=l[n]-l[t],a=Math.hypot(r,i)||1;f[e]=r/a,p[e]=i/a}let m=new Float32Array(s*zx);for(let e=0;e<s;e++)for(let t=0;t<zx;t++){let r=Bx+t*Vx;m[e*zx+t]=n.sampleHeight(c[e]-p[e]*r,l[e]+f[e]*r)}let h=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-2),n=Math.min(s-1,e+2);h[e]=(m[t*zx+3]-m[n*zx+3])/Math.max(Rx,(n-t)*Rx)}let g=1/0,_=-1/0,v=1/0,y=-1/0;for(let e=0;e<s;e++)g=Math.min(g,c[e]),_=Math.max(_,c[e]),v=Math.min(v,l[e]),y=Math.max(y,l[e]);let b=(e,t)=>e.x>g-t&&e.x<_+t&&e.z>v-t&&e.z<y+t,x=r.objects.filter(e=>b(e,e.r+Hx+2)),S=r.buildings.filter(e=>b(e,e.r+Hx+2)),C=new Float32Array(s),w=new Float32Array(s),T=new Uint8Array(Wx);for(let e=0;e<s;e++){T.fill(0);let t=c[e],n=l[e],a=-p[e],o=f[e],s=(r,i,s)=>{let c=r-t,l=i-n,u=c*f[e]+l*p[e];if(Math.abs(u)>=s)return;let d=c*a+l*o,m=Math.sqrt(s*s-u*u),h=Math.max(0,Math.ceil((d-m+Hx)/Ux)),g=Math.min(24,Math.floor((d+m+Hx)/Ux));for(let e=h;e<=g;e++)T[e]=1};if(i){i.seek(t,n);for(let e=i.next();e>=0&&e<i.treeCount;e=i.next()){let t=i.at(e);s(t.x,t.z,t.r+.75)}}for(let e of x)s(e.x,e.z,e.r+.9);for(let e of S)s(e.x,e.z,e.r);if(r.nearLiftEnd(t,n,60))for(let e=0;e<Wx;e++){let i=-6+e*Ux,s=t+a*i,c=n+o*i;(r.inMound(s,c)||r.inCorridor(s,c))&&(T[e]=1)}let u=-1,d=-1,m=-1/0;for(let e=0;e<Wx;e++){if(T[e])continue;let t=e;for(;t+1<Wx&&!T[t+1];)t++;let n=(e+t)*.5*Ux-Hx,r=(t-e)*Ux-Math.abs(n)*.35;r>m&&(m=r,u=e,d=t),e=t}C[e]=u<0?0:-6+u*Ux,w[e]=u<0?0:-6+d*Ux}let E=new Float32Array(s),D=new Float32Array(s);for(let e=0;e<s;e++){let t=-1/0,n=1/0;for(let r=Math.max(0,e-2);r<=Math.min(s-1,e+2);r++)t=Math.max(t,C[r]),n=Math.min(n,w[r]);t>n&&(t=n=(t+n)*.5),E[e]=(t+n)*.5,D[e]=Math.max(0,(n-t)*.5-.3)}for(let e=0;e<2;e++)for(let e=1;e<s-1;e++)E[e]=(E[e-1]+E[e]+E[e+1])/3,D[e]=Math.min(D[e],(D[e-1]+D[e]+D[e+1])/3);let O=new Uint8Array(s);for(let e=0;e<s;e++){let t=-p[e],n=f[e];if(r.nearLiftEnd(c[e],l[e],60)){let i=i=>r.inMound(c[e]+t*i,l[e]+n*i)||r.inCorridor(c[e]+t*i,l[e]+n*i);for(;D[e]>0&&(i(E[e]-D[e])||i(E[e]+D[e]));)D[e]=Math.max(0,D[e]-.25);i(E[e])&&(O[e]=1)}!O[e]&&D[e]<.6&&!r.isFree(c[e]+t*E[e],l[e]+n*E[e])&&(O[e]=1)}let k=0,A=0,j=-1;for(let e=0;e<=s;e++)e<s&&!O[e]?j<0&&(j=e):j>=0&&(e-j>A&&(A=e-j,k=j),j=-1);if((A-1)*Rx<Gx)return null;let M=(e,t=1)=>e.slice(k*t,(k+A)*t);return{index:t,n:A,length:(A-1)*Rx,cls:_S[e.difficulty]??1,cx:M(c),cz:M(l),tx:M(f),tz:M(p),heights:M(m,zx),slope:M(h),mid:M(E),half:M(D),links:[]}}function YS(e){for(let t of e){let n=t.cx[t.n-1],r=t.cz[t.n-1];for(let i of e){if(t===i)continue;let e=-1,a=256;for(let t=0;t<i.n;t++){let o=(i.cx[t]-n)**2+(i.cz[t]-r)**2;o<a&&(a=o,e=t)}e<0||(i.n-1-e)*Rx<Gx||t.tx[t.n-1]*i.tx[e]+t.tz[t.n-1]*i.tz[e]<-.1||t.links.push({to:i,s:e*Rx})}}}function XS(e,t,n,r,i){let{x:a,z:o,dirX:s,dirZ:c}=e.base,l=e=>e[0]+(e[1]-e[0])*i();for(let e of[-1,1])for(let u=0;u<nS;u++)for(let u=0;u<8;u++){let u=l(iS),d=e*l(rS),f=a+s*u-c*d,p=o+c*u+s*d;if(!t.isFree(f,p)||!n(f,p))continue;let m=3+Math.floor(i()*3),h=aS+Math.floor(i()*12);for(let e=0;e<m;e++){let n=e/m*Math.PI*2+i()*.5,a=.9+i()*.5,o=f+Math.cos(n)*a,s=p+Math.sin(n)*a;t.isFree(o,s)&&r(o,s,Math.atan2(f-o,-(p-s))+(i()-.5)*.6,{keep:h,hideGear:0})}break}}function ZS(e,t,n){let{kapriz:r,kaprizTerrace:i,midCafeTerrace:a,topDeck:o}=sl,s=(t,n)=>e.sampleHeight(t,n),c=r.faceTo[0]-r.x,l=r.faceTo[1]-r.z,u=Kc(r,[c*Math.cos(r.angle)+l*Math.sin(r.angle),-c*Math.sin(r.angle)+l*Math.cos(r.angle)],s);u.forEach((e,r)=>{let i={keep:aS+Math.floor(r/u.length*12),hideGear:e.group===`door`?0:1};e.y!==null&&(i.y=e.y),t(e.x,e.z,e.yaw+(n()-.5)*.7,i)});for(let e of[i,a,o]){let r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=-1/0;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])a=Math.max(a,s(e.x+t*e.w*r/2-n*e.d*i/2,e.z+t*e.w*i/2+n*e.d*r/2));for(let o=0;o<eS;o++){let s=(n()-.5)*(e.w-1.6),c=(n()-.5)*(e.d-1.6);t(e.x+s*r-c*i,e.z+s*i+c*r,n()*Math.PI*2,{y:a+.32,hideGear:1,keep:aS+Math.floor(o/eS*12),nx:0,ny:1,nz:0})}}}function QS({terrainData:e,resort:t,colliders:n,colliderGrid:r,markWorldOpaque:a}){let o=performance.now(),s=kS(Lx),c=(e,t)=>e+(t-e)*s(),l=e=>e[Math.floor(s()*e.length)],d=new kt;d.name=`npc_skiers`;let f=qS(e,t,n,r),p=[];e.meta.resort.pistes.forEach((t,n)=>{if(Fr(t))return;let i=JS(t,n,e,f,r);i&&p.push(i)}),YS(p);let m=[0,1,2].map(e=>{let t=p.filter(t=>t.cls<=yS[e]),n=new Float32Array(t.length),r=0;return t.forEach((e,t)=>{r+=e.length*vS[e.cls],n[t]=r}),{list:t,cumulative:n,sum:r}}),h=p.filter(e=>e.cls===4),g=(e,t=0)=>{if(t&&h.length)return h[Math.floor(s()*h.length)];let n=m[e],r=s()*n.sum;for(let e=0;e<n.list.length;e++)if(r<=n.cumulative[e])return n.list[e];return n.list[n.list.length-1]},_=[],v=(e,t,n,r)=>(e.jacket=new j(t),e.pants=new j(n),e.helmet=new j(r),e),y=(e,t)=>v({level:e,board:t?s()<.7?1:2:0,scale:c(.93,1.09),speed:c(bS[e][0],bS[e][1]),amp:c(xS[e][0],xS[e][1]),wave:c(SS[e][0],SS[e][1]),leader:-1,behind:0,keep:Math.floor(s()*20)},l(wS),l(TS),l(ES));for(let e=0;e<Jx;e++){let t=s(),n=+(e<Yx),r=n?2:t<.26?0:t<.72?1:2,i=y(r,r>0?s()<.3:s()<.08);i.free=n,_.push(i)}for(let e=0;e<Xx;e++){let t=y(0,!1),n=e%3!=2;n&&t.jacket.set(OS),t.speed=c(2.2,3.6),t.amp=c(1.6,2.6),t.wave=c(15,20),t.train=0;let r=_.length;_.push(t);let i=3+Math.floor(s()*3);for(let e=1;e<=i;e++){let i=y(0,!1);n&&(i.jacket.set(l(DS)),i.scale=c(.6,.76)),i.leader=r,i.behind=e*c(2.8,3.4),i.amp=t.amp,i.wave=t.wave,i.keep=t.keep,_.push(i)}t.train=i}let b=_.length,x=[],S=(t,n,r,i)=>{let a=e.sampleTerrain(t,n),o=y(1,s()<.22);return Object.assign(o,{x:t,z:n,y:a.y,yaw:r,nx:a.nx*.5,ny:a.ny*.5+.5,nz:a.nz*.5,queue:-1,hideGear:0},i),x.push(o),o},C=(t,n)=>e.sampleTerrain(t,n).ny>.92,w=0,T=[];for(let e of t.lifts){let{x:t,z:n,dirX:r,dirZ:i}=e.base,a=-i,o=r,l=null;for(let e of[8,11,14,17]){for(let s of[5.5,-5.5,8,-8,2.5,-2.5]){for(let c of[0,.35,-.35,.7,-.7]){let u=t-r*e+a*s,d=n-i*e+o*s,p=Math.cos(c),m=Math.sin(c),h=-r*p- -i*m,g=-r*m+-i*p,_=[];for(let e=0;e<Zx;e++){let t=u+h*e*1.9,n=d+g*e*1.9;if(!f.isFree(t,n)||!C(t,n))break;_.push({x:t,z:n})}if((!l||_.length>l.line.length)&&(l={line:_,ux:h,uz:g}),_.length===Zx)break}if(l&&l.line.length===Zx)break}if(l&&l.line.length===Zx)break}if(!l||l.line.length<3)continue;let u=Math.atan2(-l.ux,l.uz),d=l.line.length,p={lift:e,spots:l.line,members:[]};T.push(p),l.line.forEach((e,t)=>{let n=c(-.24,.24),r=c(-.2,.2),i=e.x+a*n+l.ux*r,s=e.z+o*n+l.uz*r;f.isFree(i,s)||(i=e.x,s=e.z),S(i,s,u+c(-.14,.14),{queue:t,keep:Math.floor(t/d*20)}),p.members.push(b+x.length-1)});let m=l.line[d-1];for(let e=0;e<Qx;e++)S(m.x,m.z,u,{keep:aS+Math.floor(s()*12)}),p.members.push(b+x.length-1);w++}let E=[];for(let t of e.meta.resort.buildings)/Ресторан|Юрта|A-frame|Барнхаус|Капсула|Купол|Администрация/.test(t.name||``)&&E.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+2.5});for(let e of t.lifts)E.push({x:e.base.x,z:e.base.z,r:15});for(let t of e.meta.resort.buildings)Math.hypot(t.x+745,t.z+1075)<95&&t.w*t.d>90&&E.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+3});let D=0;for(let e=0;D<$x&&e<136;e++){let t=E[e%E.length];for(let e=0;e<10;e++){let e=s()*Math.PI*2,n=t.r+c(.5,6),r=t.x+Math.cos(e)*n,i=t.z+Math.sin(e)*n;if(!f.isFree(r,i)||!C(r,i))continue;let a=2+Math.floor(s()*4),o=[];for(let e=0;e<a;e++){let t=e/a*Math.PI*2+c(-.25,.25),n=c(.85,1.3),s=r+Math.cos(t)*n,l=i+Math.sin(t)*n;f.isFree(s,l)&&o.push({x:s,z:l})}if(o.length<2)continue;let l=+(s()<.6),u=D<tS?Math.floor(s()*20):aS+Math.floor(s()*12);for(let e of o)S(e.x,e.z,Math.atan2(r-e.x,-(i-e.z))+c(-.3,.3),{hideGear:l,keep:u});D++;break}}for(let e of t.lifts)XS(e,f,C,S,s);sl.kapriz&&ZS(e,S,s),_.push(...x);let O=_.length,k=new Int16Array(O),A=new Int16Array(O).fill(-1),M=new Int16Array(O).fill(-1),N=new Int16Array(O).fill(-2),P=new Int16Array(O),F=new Uint8Array(O),I=new Uint8Array(O),L=new Uint8Array(O),ee=new Uint8Array(O),R=new Uint8Array(O),z=new Uint8Array(O),te=new Uint8Array(O),B=new Float32Array(O),ne=new Float32Array(O),re=new Float32Array(O),ie=new Float32Array(O),ae=new Float32Array(O),oe=new Float32Array(O),se=new Float32Array(O),ce=new Float32Array(O),le=new Float32Array(O),ue=new Float32Array(O),V=new Float32Array(O),de=new Float32Array(O),fe=new Float32Array(O),pe=new Float32Array(O),me=new Float32Array(O),H=new Float32Array(O),he=new Float32Array(O),ge=new Float32Array(O),_e=new Float32Array(O),U=new Float32Array(O),ve=new Float32Array(O),ye=new Float32Array(O),be=new Float32Array(O*9),xe=new Map(p.map((e,t)=>[e,t])),Se=(e,t,n=-1)=>{let r=ue[e+F[e]]+4;k[e]=xe.get(t),A[e]=-1,N[e]=-2,ne[e]=0,B[e]=n>=0?Math.max(n,Math.min(r,t.length*.4)):c(Math.min(r,t.length*.4),Math.max(r+1,t.length-10)),ie[e]=s()*200,ae[e]=oe[e]*.7,R[e]=0,M[e]=-1,de[e]=0,fe[e]=0,pe[e]=0;for(let t=1;t<=F[e];t++)M[e+t]=-1,de[e+t]=0,fe[e+t]=0,pe[e+t]=0};_.forEach((e,t)=>{P[t]=e.leader>=0?e.leader:t,F[t]=e.train||0,I[t]=e.level,L[t]=e.board,ee[t]=e.keep,z[t]=e.free||0,me[t]=e.scale,oe[t]=e.speed,se[t]=e.amp,ce[t]=Math.PI*2/e.wave,ue[t]=e.behind,le[t]=s()*Math.PI*2,e.leader>=0&&(le[t]=le[e.leader]),be.set([e.jacket.r,e.jacket.g,e.jacket.b,e.pants.r,e.pants.g,e.pants.b,e.helmet.r,e.helmet.g,e.helmet.b],t*9),t>=b&&(H[t]=e.x,he[t]=e.y,ge[t]=e.z,_e[t]=e.yaw,U[t]=e.nx,ve[t]=e.ny,ye[t]=e.nz,te[t]=e.hideGear)});for(let e=0;e<b;e++)P[e]===e&&Se(e,g(I[e],z[e]));let Ce=new Uint8Array(O);for(let e of T)for(let t of e.members)Ce[t]=1;let we=t.liftSites?Ix({terrainData:e,resort:t,lines:T,arrays:{X:H,Y:he,Z:ge,YAW:_e,NX:U,NY:ve,NZ:ye,TINT:be},count:O,rng:kS(61028)}):null,Te=1/0,Ee=1/0,De=-1/0,Oe=-1/0;for(let e of p)for(let t=0;t<e.n;t+=mS)Te=Math.min(Te,e.cx[t]),De=Math.max(De,e.cx[t]),Ee=Math.min(Ee,e.cz[t]),Oe=Math.max(Oe,e.cz[t]);let ke=Math.floor((De-Te)/pS)+1,Ae=Math.floor((Oe-Ee)/pS)+1,je=new Uint32Array(ke*Ae+1),Me=(e,t)=>Math.floor((t-Ee)/pS)*ke+Math.floor((e-Te)/pS);for(let e of p)for(let t=0;t<e.n;t+=mS)je[Me(e.cx[t],e.cz[t])+1]++;for(let e=0;e<ke*Ae;e++)je[e+1]+=je[e];let Ne=new Int32Array(je[ke*Ae]),Pe=je.slice();p.forEach((e,t)=>{for(let n=0;n<e.n;n+=mS)Ne[Pe[Me(e.cx[n],e.cz[n])]++]=t*65536+n});let Fe=WS(a),Ie={nearSki:new KS(d,VS(0,!1),Fe,hS.nearSki,`npc_ski_lod0`),nearBoard:new KS(d,VS(0,!0),Fe,hS.nearBoard,`npc_board_lod0`),midSki:new KS(d,VS(1,!1),Fe,hS.midSki,`npc_ski_lod1`),midBoard:new KS(d,VS(1,!0),Fe,hS.midBoard,`npc_board_lod1`),far:new KS(d,HS(),Fe,hS.far,`npc_lod2`)},Le=Object.values(Ie),Re=new i(1,1);Re.rotateX(-Math.PI/2);let ze=new xt(Re,GS(),hS.shadow);ze.name=`npc_contact_shadows`,ze.frustumCulled=!1,ze.instanceMatrix.setUsage(Nt),ze.count=0,ze.visible=!1,ze.renderOrder=1,d.add(ze);let Be=0,Ve=new u,He=new vt,Ue=new Float64Array(24),We=20,Ge=30,Ke=130,qe=560,Je=130,Ye={camX:.5,camY:.5,camZ:.5,sunX:.5,sunZ:.5,shadowLen:2.5,viewScale:400.5,lastTime:-1.5},W=new Float64Array(20),Xe=0,Ze=0,Qe=null,$e=null,et=(e,t,n,r)=>{for(let i=0;i<24;i+=4)if(Ue[i]*e+Ue[i+1]*t+Ue[i+2]*n+Ue[i+3]<-r)return!1;return!0},tt=()=>{let e=W[0],t=W[1],n=W[2];for(let r=0;r<24;r+=4)if(Ue[r]*e+Ue[r+1]*t+Ue[r+2]*n+Ue[r+3]<-1.6)return!1;return!0},nt=(e,t,n)=>{let r=(e-Ye.camX)**2+(t-Ye.camY)**2+(n-Ye.camZ)**2;return r>48400||r>900&&!et(e,t,n,3)},rt=(e,t,n)=>n?e===4:e<=yS[t],it=(e,t,n)=>{let r=0;for(let i=0;i<e.links.length;i++)rt(e.links[i].to.cls,t,n)&&r++;if(!r)return-1;let i=Math.floor(s()*r);for(let r=0;r<e.links.length;r++)if(rt(e.links[r].to.cls,t,n)&&i--===0)return r;return-1},at=e=>{for(let t=0;t<b;t++){if(P[t]!==t||ee[t]>=We)continue;let n=p[k[t]];if(R[t]){let e=t+F[t],n=!0;for(let r=t;r<=e&&n;r++)n=nt(H[r],he[r],ge[r]);if(n){let e=g(I[t],z[t]),n=e.cx[e.n>>1],r=e.cz[e.n>>1],i=e.heights[(e.n>>1)*zx+3];nt(n,i,r)&&Se(t,e)}continue}let r=Math.min(Math.max(B[t]/Rx,0),n.n-1.001),i=r|0,a=n.slope[i]+(n.slope[i+1]-n.slope[i])*(r-i),o=n.length-B[t];o<26&&N[t]===-2&&(N[t]=it(n,I[t],z[t]));let s=bS[I[t]],c=Math.min(Math.max(oe[t]*(.55+1.5*Math.max(0,a)),s[0]*.8),s[1]*1.1);N[t]===-1&&(c=Math.min(c,Math.max(0,o-.5)*.5)),ae[t]+=Math.min(Math.max(c-ae[t],-2.6*e),1.3*e);let l=Math.min(se[t],n.half[i]),u=le[t]+ie[t]*ce[t],d=l*ce[t]*Math.cos(u),f=ae[t]*e/Math.sqrt(1+d*d);if(B[t]+=f,ie[t]+=f,B[t]>=n.length-.25){if(N[t]>=0){let e=n.links[N[t]],r=B[t]-n.length;A[t]=k[t],re[t]=n.length,k[t]=xe.get(e.to),ne[t]=e.s,B[t]=e.s+Math.max(0,r),N[t]=-2}else B[t]=n.length-.25,ae[t]=0,R[t]=1}else N[t]===-1&&ae[t]<.12&&o<3&&(ae[t]=0,R[t]=1)}},ot=0,st=0,ct=()=>{if(st>=dS[Ze])return;let e=fS[Ze];for(let t=0;t<8;t++){ot=(ot+1)%b;let t=ot;if(P[t]!==t||ee[t]>=We||(H[t]-Ye.camX)**2+(ge[t]-Ye.camZ)**2<(e+230)**2)continue;let n=s()*Math.PI*2,r=90+s()*(e-110),i=Ye.camX+Math.cos(n)*r,a=Ye.camZ+Math.sin(n)*r;if(i<Te||i>=De+pS||a<Ee||a>=Oe+pS)continue;let o=Math.floor((i-Te)/pS);if(o>=ke)continue;let c=Math.floor((a-Ee)/pS)*ke+o;if(c<0||c>=ke*Ae)continue;let l=je[c],u=je[c+1]-l;if(!u)continue;let d=Ne[l+Math.floor(s()*u)],f=p[d>>>16],m=d&65535;if(!rt(f.cls,I[t],z[t])||(f.n-1-m)*Rx<24)continue;let h=f.cx[m],g=f.cz[m],_=f.heights[m*zx+3];if(!((h-Ye.camX)**2+(g-Ye.camZ)**2<6400||!nt(h,_,g))){Se(t,f,m*Rx);return}}},lt=(e,t)=>{let n=W[0],r=W[1],i=W[2],a=W[3],o=W[4],s=W[5],c=W[6],l=W[7],u=W[8],d=W[9],f=W[10],p=W[11],m=W[12],h=W[13],g=W[14],_=W[15],v=W[16],y=W[17],b=W[18],x=e.n++,S=e.mesh.instanceMatrix.array,C=x*16;S[C]=a*m,S[C+1]=o*m,S[C+2]=s*m,S[C+3]=0,S[C+4]=c*m,S[C+5]=l*m,S[C+6]=u*m,S[C+7]=0,S[C+8]=d*m,S[C+9]=f*m,S[C+10]=p*m,S[C+11]=0,S[C+12]=n,S[C+13]=r,S[C+14]=i,S[C+15]=1;let w=e.data,T=x*gS,E=t*9;w[T]=h,w[T+1]=g,w[T+2]=_,w[T+3]=v,w[T+4]=be[E],w[T+5]=be[E+1],w[T+6]=be[E+2],w[T+7]=y,w[T+8]=be[E+3],w[T+9]=be[E+4],w[T+10]=be[E+5],w[T+11]=b,w[T+12]=be[E+6],w[T+13]=be[E+7],w[T+14]=be[E+8],Xe++},ut=e=>{let t=W[19],n=Math.min(Math.max(1.9*t/(.46*Ye.viewScale),1),6),r=Math.min(Math.max(Math.sqrt(n),1),2.1),i=e.mesh.instanceMatrix.array,a=(e.n-1)*16;for(let e=0;e<3;e++)i[a+e]*=n,i[a+4+e]*=r,i[a+8+e]*=n},dt=e=>{let t=W[19];if(t<Ge){let t=e?Ie.nearBoard:Ie.nearSki;if(t.n<t.capacity)return t}if(t<Ke){let t=e?Ie.midBoard:Ie.midSki;if(t.n<t.capacity)return t}return t<qe&&Ie.far.n<Ie.far.capacity?Ie.far:null},ft=()=>{if(Be>=hS.shadow)return;let e=W[0],t=W[1],n=W[2],r=W[6],i=W[7],a=W[8],o=W[12],s=Math.max(.3,i),c=-(r*Ye.sunX+a*Ye.sunZ)/s,l=-Ye.sunZ,u=Ye.sunX,d=-(r*l+a*u)/s,f=Ye.shadowLen*o,p=.72*o,m=ze.instanceMatrix.array,h=Be++*16;m[h]=Ye.sunX*f,m[h+1]=c*f,m[h+2]=Ye.sunZ*f,m[h+3]=0,m[h+4]=r,m[h+5]=i,m[h+6]=a,m[h+7]=0,m[h+8]=l*p,m[h+9]=d*p,m[h+10]=u*p,m[h+11]=0,m[h+12]=e+Ye.sunX*f*.36,m[h+13]=t+c*f*.36+.035,m[h+14]=n+Ye.sunZ*f*.36,m[h+15]=1},pt=(e,t,n)=>{let r=Math.max(0,1-e*2),i=t?t.x:1e9,a=t?t.z:1e9,o=0,s=fS[Ze];for(let c=0;c<b;c++){if(ee[c]>=We)continue;let l=P[c],u=k[l],d=B[l];l!==c&&(d-=ue[c],d<ne[l]&&A[l]>=0&&(d=re[l]-(ne[l]-d),u=A[l]),d<0&&(d=0));let f=p[u],m=Math.min(Math.max(d/Rx,0),f.n-1.001),h=m|0,g=m-h,_=f.cx[h]+(f.cx[h+1]-f.cx[h])*g,v=f.cz[h]+(f.cz[h+1]-f.cz[h])*g,y=f.tx[h]+(f.tx[h+1]-f.tx[h])*g,b=f.tz[h]+(f.tz[h+1]-f.tz[h])*g,x=f.mid[h]+(f.mid[h+1]-f.mid[h])*g,S=f.half[h]+(f.half[h+1]-f.half[h])*g,C=Math.min(se[c],S),w=l===c?ie[c]:ie[l]-ue[c],T=le[c]+w*ce[c],E=Math.sin(T),D=Math.cos(T),O=-b,j=y,N=x+C*E,F=i-_,z=a-v,te=0;if(F*F+z*z<100){let e=F*O+z*j,t=F-O*N,n=z-j*N,r=Math.sqrt(t*t+n*n);r<7&&(te=(N>=e?1:-1)*(7-r)*.55)}V[c]+=(te-V[c])*Math.min(1,e*3),N=Math.min(Math.max(N+V[c],x-S),x+S);let oe=_+O*N,_e=v+j*N,U=M[c]!==u&&M[c]>=0;M[c]!==u&&(M[c]>=0&&(de[c]=Math.min(Math.max(H[c]-oe,-24),24),fe[c]=Math.min(Math.max(ge[c]-_e,-24),24)),M[c]=u),de[c]*=r,fe[c]*=r,oe+=de[c],_e+=fe[c],H[c]=oe,ge[c]=_e;let ve=Math.min(Math.max((N-Bx)/Vx,0),5.9990000000000006),ye=ve|0,be=ve-ye,xe=f.heights,Se=xe[h*zx+ye],Ce=xe[h*zx+ye+1],we=xe[(h+1)*zx+ye],Te=xe[(h+1)*zx+ye+1],Ee=(Se+(Ce-Se)*be)*(1-g)+(we+(Te-we)*be)*g;U&&(pe[c]=Math.min(Math.max(he[c]-Ee,-6),6)),pe[c]*=r,Ee+=pe[c],he[c]=Ee;let De=oe-Ye.camX,Oe=Ee+.9-Ye.camY,ke=_e-Ye.camZ;De*De+ke*ke<s*s&&o++;let Ae=De*De+Oe*Oe+ke*ke,je=qe>0?qe:Ke;if(Ae>je*je||Ae<.81||(W[0]=oe,W[1]=Ee+.9,W[2]=_e,!tt())||t&&(oe-i)**2+(_e-a)**2<n*n)continue;let Me=Math.sqrt(Ae),Ne=L[c]>0;W[19]=Me;let Pe=dt(Ne);if(!Pe)continue;let Fe=(we-Se+(Te-Ce)*be-(we-Se)*be)/Rx,Le=(Ce-Se+(Te-we-Ce+Se)*g)/Vx,Re=y*Fe+O*Le,ze=b*Fe+j*Le,Be=1/Math.sqrt(Re*Re+1+ze*ze),Ve=-Re*Be,He=Be,Ue=-ze*Be,Ge=R[l]===1,Xe=Ge?0:C*ce[c]*D,Ze=Ge?0:-C*ce[c]*ce[c]*E,Qe=y+O*Xe,$e=b+j*Xe,et=Math.sqrt(Qe*Qe+$e*$e)||1;Qe/=et,$e/=et;let nt=-(Ve*Qe+Ue*$e)/He,rt=1/Math.sqrt(Qe*Qe+nt*nt+$e*$e),it=Qe*rt,at=nt*rt,ot=$e*rt,st=at*Ue-ot*He,ct=ot*Ve-it*Ue,pt=it*He-at*Ve,mt=ae[l],ht=Ze/(1+Xe*Xe)**1.5,gt=CS[I[c]],G=Math.min(Math.max(Math.atan(mt*mt*ht/9.81),-gt),gt),_t=Math.cos(G),vt=Math.sin(G),K=Ve*_t+st*vt,yt=He*_t+ct*vt,bt=Ue*_t+pt*vt,xt=st*_t-Ve*vt,St=ct*_t-He*vt,Ct=pt*_t-Ue*vt,wt=I[c],Tt=Math.abs(E),q=Ge?.06:Ne?.36+.2*Tt:wt===0?.24:wt===1?.25+.16*Tt:.36+.3*Tt,Et=Ne?G*.2:-G*.42,Dt=Ge?0:wt===0?.12:D*.75,Ot=!Ne&&wt===0?Ge?.35:1:0,kt=me[c];if(W[0]=oe,W[1]=Ee,W[2]=_e,W[6]=K,W[7]=yt,W[8]=bt,W[12]=kt,W[13]=q,W[14]=Et,W[18]=0,Ne){let e=L[c]===1?-1:1;W[3]=it*e,W[4]=at*e,W[5]=ot*e,W[9]=xt*e,W[10]=St*e,W[11]=Ct*e,W[15]=Dt*.3,W[16]=0,W[17]=e<0?1.2:-1.2}else W[3]=xt,W[4]=St,W[5]=Ct,W[9]=-it,W[10]=-at,W[11]=-ot,W[15]=Dt,W[16]=Ot,W[17]=Math.min(Math.max(Xe*.45,-.5),.5);lt(Pe,c),Pe===Ie.far&&ut(Pe),Me<Je&&(W[6]=Ve,W[7]=He,W[8]=Ue,ft())}st=o},mt=(e,t,n)=>{let r=t?t.x:1e9,i=t?t.z:1e9,a=qe>0?qe:Ke;for(let o=b;o<O;o++){if(ee[o]>=We)continue;let s=Ce[o]===1&&we!==null;if(s&&we.mode[o]===0)continue;let c=H[o],l=he[o],u=ge[o],d=c-Ye.camX,f=l+.9-Ye.camY,p=u-Ye.camZ,m=d*d+f*f+p*p;if(m>a*a||m<.81||(W[0]=c,W[1]=l+.9,W[2]=u,!tt())||t&&(c-r)**2+(u-i)**2<n*n)continue;let h=Math.sqrt(m),g=L[o]>0;W[19]=h;let _=dt(g);if(!_)continue;let v=le[o],y=_e[o],b=Math.sin(y),x=-Math.cos(y),S=U[o],C=ve[o],w=ye[o],T=1/Math.sqrt(S*S+C*C+w*w),E=S*T,D=C*T,O=w*T,k=-(E*b+O*x)/D,A=1/Math.sqrt(b*b+k*k+x*x);b*=A;let j=k*A;x*=A;let M=j*O-x*D,N=x*E-b*O,P=b*D-j*E,F=s?we.crouch[o]:.04+.03*Math.sin(e*.7+v),I=.14*Math.sin(e*.31+v*2.1),R=s?we.swing[o]:.07*Math.sin(e*.9+v*1.3),z=.5*Math.sin(e*.23+v*3.1);if(W[0]=c,W[1]=l,W[2]=u,W[6]=E,W[7]=D,W[8]=O,W[12]=me[o],W[13]=F,W[14]=I,W[15]=R,W[16]=0,g){let e=L[o]===1?-1:1;W[3]=b*e,W[4]=j*e,W[5]=x*e,W[9]=M*e,W[10]=N*e,W[11]=P*e,W[17]=z+(e<0?.9:-.9),W[18]=0}else W[3]=M,W[4]=N,W[5]=P,W[9]=-b,W[10]=-j,W[11]=-x,W[17]=z,W[18]=te[o];lt(_,o),_===Ie.far&&ut(_),h<Je&&ft()}},ht=e=>{let n=Math.min(Math.max(e|0,0),2);Ze=n,t.setDetailTier&&t.setDetailTier(n),We=oS[n],Ge=sS[n],Ke=cS[n],qe=lS[n],Je=uS[n]},gt=(e,t,n,r=1.1,i=null,a=0)=>{let o=Ye.lastTime<0?0:Math.min(Math.max(t-Ye.lastTime,0),.1);Ye.lastTime=t,Qe=e,$e=n,ht(a),Ve.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),He.setFromProjectionMatrix(Ve);for(let e=0;e<6;e++){let t=He.planes[e];Ue[e*4]=t.normal.x,Ue[e*4+1]=t.normal.y,Ue[e*4+2]=t.normal.z,Ue[e*4+3]=t.constant}let s=e.matrixWorld.elements;if(Ye.camX=s[12],Ye.camY=s[13],Ye.camZ=s[14],Ye.viewScale=.5*window.innerHeight*e.projectionMatrix.elements[5],i){let e=Math.sqrt(i.x*i.x+i.z*i.z)||1;Ye.sunX=-i.x/e,Ye.sunZ=-i.z/e,Ye.shadowLen=1.15+Math.min(3.2,1.05/Math.max(.16,i.y))}for(let e=0;e<Le.length;e++)Le[e].n=0;Be=0,Xe=0,o>0&&at(o),o>0&&we&&we.step(o),pt(o,n,r),mt(t,n,r),o>0&&ct();for(let e=0;e<Le.length;e++)Le[e].end();ze.count=Be,ze.visible=Be>0,Be&&(ze.instanceMatrix.needsUpdate=!0)},G=(e,t,n,r=We)=>{let i=0;for(let a=0;a<O;a++)ee[a]<r&&(H[a]-e)**2+(ge[a]-t)**2<n*n&&i++;return i},_t=e=>{for(let t=0;t<e;t+=1/30)at(1/30)},K=(e=400)=>{for(let t=0;t<e;t++)gt(Qe,Math.max(0,Ye.lastTime)+1/30,$e,1.1,null,Ze)},yt=(e=300)=>{let t=performance.now();return K(e),(performance.now()-t)/e},bt=Math.round(performance.now()-o);return{group:d,update:gt,advance:_t,settle:K,bench:yt,people:()=>Array.from({length:b},(e,t)=>({i:t,x:H[t],y:he[t],z:ge[t],level:I[t],cls:p[k[P[t]]].cls,board:L[t],keep:ee[t],lead:P[t],v:ae[P[t]]})),countWithin:G,stats:()=>({total:O,bakeMs:bt,moundCells:f.moundCells,narrowStations:p.reduce((e,t)=>e+t.half.reduce((e,t)=>e+ +(t<.5),0),0),stations:p.reduce((e,t)=>e+t.n,0),moving:b,standing:O-b,queues:w,groups:D,trains:Xx,ribbons:p.length,drawn:Xe,lod:Le.map(e=>e.n),shadows:Be,triangles:Le.map(e=>e.mesh.geometry.attributes.position.count/3|0),crowd:we?we.stats():null}),spots:()=>x.map(e=>({x:e.x,z:e.z,queue:e.queue})),isFree:(e,t)=>f.isFree(e,t),inBoardingZone:(e,t)=>f.inMound(e,t)||f.inCorridor(e,t)}}var $S=Object.freeze({transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});function eC(e){let t=e>>>0;return()=>{t=t+2654435769>>>0;let e=t;return e=Math.imul(e^e>>>16,569420461),e=Math.imul(e^e>>>15,1935289751),((e^e>>>15)>>>0)/4294967296}}var tC=1/5.2,nC=1.38,rC=.25,iC=1.85,aC=1.35,oC=2.3,sC=1.4,cC=.45,lC=.72,uC=.45,dC=`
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
`,fC=`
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
`,pC=e=>Math.sin(Math.min(1,e/tC)*Math.PI*.5)*(1-e)**nC,mC=class{constructor(e,t){this.capacity=t,this.cursor=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.size=new Float32Array(t),this.expand=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t).fill(-1),this.rot=new Float32Array(t),this.peakAlpha=new Float32Array(t),this.opacity=new Float32Array(t),this.kind=new Float32Array(t),this.wasLive=!1;let n=new T,r=(e,t,r)=>{let i=new xe(t,r);i.setUsage(Nt),n.setAttribute(e,i)};r(`position`,this.pos,3),r(`aSize`,this.size,1),r(`aAlpha`,this.opacity,1),r(`aRot`,this.rot,1),r(`aKind`,this.kind,1),this.uniforms={uMap:{value:e},uSunDir:{value:new G(0,1,0)},uSunColor:{value:new j(1,1,1)},uShadowColor:{value:new j(.32,.5,.78)},uFocalScale:{value:650},uStorm:{value:0}};let i=new w({...$S,depthTest:!0,uniforms:this.uniforms,vertexShader:dC,fragmentShader:fC});this.mesh=new ot(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}emit(e,t,n,r,i,a,o,s,c,l,u){let d=this.cursor;this.cursor=(d+1)%this.capacity;let f=d*3;this.pos[f]=e,this.pos[f+1]=t,this.pos[f+2]=n,this.vel[f]=r,this.vel[f+1]=i,this.vel[f+2]=a,this.size[d]=o,this.expand[d]=l,this.age[d]=0,this.life[d]=s,this.rot[d]=Math.random()*Math.PI*2,this.peakAlpha[d]=c,this.opacity[d]=c*.25,this.kind[d]=u}clearKind(e){for(let t=0;t<this.capacity;t++)this.kind[t]===e&&(this.life[t]=-1,this.opacity[t]=0);this.mesh.geometry.attributes.aAlpha.needsUpdate=!0}advanceSlot(e,t,n,r){this.age[e]+=t;let i=this.age[e]/this.life[e];if(i>=1){this.life[e]=-1,this.opacity[e]=0;return}let a=this.kind[e]>.5,o=e*3,s=Math.exp(-t*(a?aC:iC)),c=(1-s)*uC;this.vel[o]=this.vel[o]*s+n*c,this.vel[o+1]=this.vel[o+1]*s-(a?sC:oC)*t,this.vel[o+2]=this.vel[o+2]*s+r*c,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.size[e]+=t*this.expand[e]*(.55+(1-i)*.85),this.rot[e]+=t*(a?lC:cC)*(e%2?1:-1),this.opacity[e]=pC(i)*this.peakAlpha[e]}simulate(e,t,n){let r=!1;for(let i=0;i<this.capacity;i++)if(this.life[i]<=0)this.opacity[i]=0;else if(e>0)this.advanceSlot(i,e,t,n),r||=this.life[i]>0;else{let e=Math.min(.99,this.age[i]/Math.max(.001,this.life[i])),t=Math.max(rC*tC,e);this.opacity[i]=Math.sin(Math.min(1,t/tC)*Math.PI*.5)*(1-e)**nC*this.peakAlpha[i],r=!0}if(r||this.wasLive){let{position:e,aSize:t,aAlpha:n,aRot:r,aKind:i}=this.mesh.geometry.attributes;e.needsUpdate=!0,t.needsUpdate=!0,n.needsUpdate=!0,r.needsUpdate=!0,i.needsUpdate=!0}this.wasLive=r}},hC=44,gC=26,_C=44,vC=49734321,yC=[4.2,-1.5,1.8],bC=[16.5,-5.4,7.8],xC=`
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

  const vec3 BOX = vec3(${hC}.0, ${gC}.0, ${_C}.0);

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
`,SC=`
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
`;function CC(e){let t=eC(vC),n=new Float32Array(e*3),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=(t()-.5)*hC,n[i*3+1]=(t()-.5)*gC,n[i*3+2]=(t()-.5)*_C,r[i]=t();let i=new T;i.setAttribute(`position`,new xe(n,3)),i.setAttribute(`aSeed`,new xe(r,1));let a={uTime:{value:0},uRate:{value:.12},uStorm:{value:0},uWind:{value:new G(...yC)},uSunDir:{value:new G(0,1,0)},uSunColor:{value:new j(1,1,1)},uFocalScale:{value:650}},o=new w({...$S,uniforms:a,vertexShader:xC,fragmentShader:SC}),s=new ot(i,o);return s.frustumCulled=!1,s.renderOrder=6,{mesh:s,update:(e,t,n,r,i)=>{a.uTime.value=e,a.uRate.value=t.snowfallRate,a.uStorm.value=+!!i,a.uSunDir.value.copy(n),a.uSunColor.value.copy(t.sunColor),a.uFocalScale.value=r,a.uWind.value.fromArray(i?bC:yC)}}}var wC=3650,TC=new G(.86,.04,.51).normalize(),EC=2,DC=128,OC=7999973,kC=`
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
`,AC=`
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
`;function jC(){let e=eC(OC),r=new Uint8Array(32768),i=e=>e*e*(3-2*e),a=t=>{let n=new Float32Array(16384);for(let[t,r]of[[6,.55],[13,.3],[27,.15]]){let a=Float32Array.from({length:t*t},()=>e());for(let e=0;e<DC;e++){let o=e/DC*t,s=Math.floor(o),c=i(o-s);for(let o=0;o<DC;o++){let l=o/DC*t,u=Math.floor(l),d=i(l-u),f=(e,n)=>a[n%t*t+e%t],p=f(u,s)+(f(u+1,s)-f(u,s))*d,m=f(u,s+1)+(f(u+1,s+1)-f(u,s+1))*d;n[e*DC+o]+=(p+(m-p)*c)*r}}}for(let e=0;e<n.length;e++)r[e*2+t]=Math.round(Math.min(1,n[e])*255)};a(0),a(1);let o=new n(r,DC,DC,D,t);return o.wrapS=o.wrapT=Jt,o.minFilter=Ut,o.magFilter=Be,o.generateMipmaps=!0,o.needsUpdate=!0,o}function MC(e){return e>4400?1150:e>4e3?880:620}function NC(e){let t=(e||[]).filter(e=>e.elev>=wC);if(!t.length)return null;let n={uNoise:{value:jC()},uTime:{value:0},uSunDir:{value:new G(0,1,0)},uSunColor:{value:new j(1,1,1)},uShadowColor:{value:new j(.32,.5,.78)},uFogColor:{value:new j},uFogDensity:{value:0},uStorm:{value:0}},r=new w({...$S,side:2,uniforms:n,vertexShader:kC,fragmentShader:AC}),a=new i(1,1,6,1);a.translate(.5,0,0);let o=new xt(a,r,t.length*EC);o.frustumCulled=!1,o.renderOrder=4;let s=new ne,c=-Math.atan2(TC.z,TC.x);return t.forEach((e,t)=>{let n=MC(e.elev);for(let r=0;r<EC;r++)s.position.set(e.x,e.elev+15+r*18,e.z),s.scale.set(n,n*.32,1),s.rotation.set(r?.24:-.1,c+(r?.34:0),.04),s.updateMatrix(),o.setMatrixAt(t*EC+r,s.matrix)}),o.instanceMatrix.needsUpdate=!0,{mesh:o,update:(e,t,r,i)=>{n.uTime.value=e,n.uSunDir.value.copy(r),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor),n.uFogDensity.value=t.fogDensity,n.uStorm.value=+!!i}}}var PC={x:3.4,z:1.5},FC={x:9.5,z:4.2},IC=18,LC=.72,RC=e=>(Math.random()-.5)*e,zC=(e,t)=>e+Math.random()*(t-e),BC=class{constructor(e,t=1800,n=2600){this.group=new kt,this.maxPuffs=t,this.puffs=new mC(e,t),this.pos=this.puffs.pos,this.life=this.puffs.life,this.age=this.puffs.age,this.opacity=this.puffs.opacity,this.group.add(this.puffs.mesh),this.snowfall=CC(n),this.group.add(this.snowfall.mesh),this.banners=null,this.avalancheBacklog=0}get cursor(){return this.puffs.cursor}addRidgeSnowBanners(e){this.banners=NC(e),this.banners&&this.group.add(this.banners.mesh)}emitPuff(e,t,n,r,i,a,o=1.2,s=1.9,c=.65,l=1.75,u=0){this.puffs.emit(e,t,n,r,i,a,o,s,c,l,u)}emitBurst(e,t,n,r,i,a,o,s,c=.72,l=2,u=0){for(let d=0;d<r;d++){let r=Math.random()*Math.PI*2,d=zC(.3,1)*i;this.emitPuff(e+RC(1.1),t+Math.random()*.45,n+RC(1.1),Math.cos(r)*d,.35+Math.random()*Math.min(2.2,i*.3),Math.sin(r)*d,zC(a,o),s*zC(.72,1.27),c,l,u)}}emitCarveRoosterTail(e){let t=Math.min(2.2,e.rate),n=t>1.25?2:1;for(let r=0;r<n;r++)this.emitPuff(e.x+RC(.42),e.y+zC(.08,.26),e.z+RC(.42),e.vx+RC(1.8),e.vy*.62+Math.random()*.45,e.vz+RC(1.8),zC(.55,1.1)*(.76+.32*t),zC(.95,1.67),.3+Math.min(.2,t*.1),zC(.82,1.17),0)}emitAvalancheWave(e,t,n){if(!e||!e.active||e.strength<.05)return;this.avalancheBacklog+=n*(38+e.speed*1.5);let r=Math.min(IC,Math.floor(this.avalancheBacklog));if(!(r<=0)){this.avalancheBacklog-=r;for(let n=0;n<r;n++)this.emitAvalanchePuff(e,t,Math.random()<LC)}}emitAvalanchePuff(e,t,n){let r=n?e.frontDist-Math.random()*10:Math.max(2,e.frontDist-8-Math.random()*Math.min(e.frontDist,42)),i=RC(2)*e.width*(n?.92:.78),a=e.originX+e.dirX*r-e.dirZ*i,o=e.originZ+e.dirZ*r+e.dirX*i,s=t.sampleHeight(a,o),c=e.speed*(n?.75:.35);this.emitPuff(a,s+(n?zC(1.4,4):zC(1,3.2)),o,e.dirX*c+RC(4.5),(n?3.2:1.4)+Math.random()*3.8,e.dirZ*c+RC(4.5),n?zC(4.2,9.4):zC(3.4,7.8),n?zC(2.2,3.8):zC(2.6,4.2),(n?.84:.62)*e.strength,n?3.2:2.1,1)}clearAvalanchePuffs(){this.puffs.clearKind(1),this.avalancheBacklog=0}update(e,t,n,r,i,a,o){let s=n*.5/Math.tan(pe.degToRad(r*.5)),c=i.id===`storm`,l=this.puffs.uniforms;l.uFocalScale.value=s,l.uSunDir.value.copy(a),l.uSunColor.value.copy(i.sunColor),l.uShadowColor.value.copy(i.shadowSkyColor),l.uStorm.value=+!!c;let u=c?FC:PC;this.puffs.simulate(e,u.x,u.z),this.snowfall.update(o,i,a,s,c),this.banners&&this.banners.update(o,i,a,c)}},VC=9.81,HC=Math.PI/180,UC=.93,WC=64*HC,GC=(e,t)=>Math.sqrt(e*e+t*t),KC=(e,t,n)=>Math.sqrt(e*e+t*t+n*n),qC=(e,t,n)=>e<t?t:e>n?n:e;function JC(e,t,n){let r=qC((e-t)/(n-t),0,1);return r*r*(3-2*r)}var YC=(e,t,n,r)=>e+(t-e)*Math.min(1,n*r);function XC(e){return Math.atan2(Math.sin(e),Math.cos(e))}var ZC=e=>.5*UC*e/82,QC=42,$C=6,ew=2.7,tw=.05,nw=-22,rw=30,iw=-18,aw=32,ow={min:10,max:29,base:9,perDeg:.65,fromDeg:10,rate:1.4},sw={base:16.5,perDeg:.45,fromDeg:20,maxBonus:10,front:4,proximity:.65,shake:.72},cw=54,lw=.55,uw=28,dw=920,fw=.16,pw=135,mw={edge:.72,width:.85,behind:5,reach:3.5,tail:42,buried:3,clear:6.5,age:1.4};function hw(){return{active:!1,strength:0,originX:0,originZ:0,dirX:0,dirZ:1,frontDist:0,width:28,speed:20,age:0,maxDist:dw,proximity:0,engulfed:!1,cooldown:0}}function gw(e){e.active=!1,e.strength=0,e.frontDist=0,e.age=0,e.proximity=0,e.engulfed=!1,e.cooldown=0}function _w(e,t=nw,n=rw,r=!1){if(!e.avalanchesEnabled&&!r)return!1;let i=e.state,a=e.terrainData.sampleTerrainInto(i.x,i.z,e.slabSample),o=-a.gx,s=-a.gz,c=GC(o,s);c>.04?(o/=c,s/=c):(o=Math.sin(i.yaw),s=-Math.cos(i.yaw));let l=e.avalanche;l.active=!0,l.strength=1,l.originX=i.x+o*t,l.originZ=i.z+s*t,l.dirX=o,l.dirZ=s,l.frontDist=sw.front,l.width=n,l.speed=sw.base+qC((a.slopeDeg-sw.fromDeg)*sw.perDeg,0,sw.maxBonus),l.age=0,l.proximity=sw.proximity,l.engulfed=!1,l.cooldown=QC,e.slabStress=0,i.camShake=Math.max(i.camShake,sw.shake);let u=e.pool.emit(`avalancheStart`);return u.x=l.originX,u.y=e.terrainData.sampleHeight(l.originX,l.originZ),u.z=l.originZ,u.width=l.width,!0}var vw=e=>e.avalanchesEnabled&&!e.avalanche.active&&e.avalanche.cooldown<=0;function yw(e,t){vw(e)&&(e.slabStress+=t*1.05,e.slabStress>=$C&&_w(e,nw,rw))}function bw(e){vw(e)&&(e.slabStress+=ew,e.slabStress>=$C&&_w(e,iw,aw))}function xw(e,t,n){let r=t.originX+t.dirX*t.frontDist,i=t.originZ+t.dirZ*t.frontDist,a=e.terrainData.sampleTerrainInto(r,i,e.slabSample),o=qC(ow.base+Math.max(0,a.slopeDeg-ow.fromDeg)*ow.perDeg,ow.min,ow.max);t.speed=YC(t.speed,o,ow.rate,n),t.frontDist+=t.speed*n,t.width=Math.min(cw,t.width+n*lw)}function Sw(e,t){let n=e.avalanche,r=e.state;if(e.slabStress=Math.max(0,e.slabStress-t*tw),n.cooldown>0&&(n.cooldown=Math.max(0,n.cooldown-t)),!n.active)return n.proximity=0,!1;if(n.age+=t,xw(e,n,t),(n.age>uw||n.frontDist>n.maxDist)&&(n.strength=Math.max(0,n.strength-t*fw),n.strength<=.01))return n.active=!1,n.proximity=0,!1;let i=r.x-n.originX,a=r.z-n.originZ,o=i*n.dirX+a*n.dirZ,s=a*n.dirX-i*n.dirZ;n.proximity=qC(1-GC(o-n.frontDist,Math.max(0,Math.abs(s)-n.width*mw.edge))/pw,0,1)*n.strength,n.proximity>.25&&(r.camShake=Math.max(r.camShake,n.proximity*.36));let c=Math.abs(s)<n.width*mw.width&&o>mw.behind,l=n.frontDist>=o-mw.reach&&n.frontDist<=o+mw.tail;return!c||!l||r.y-r.terrainY>=mw.clear||r.crashed||n.age<=mw.age||(r.faceShotIntensity=Math.min(1,r.faceShotIntensity+t*3.8),n.frontDist<o+mw.buried||n.engulfed)?!1:(n.engulfed=!0,!0)}var Cw=8,ww=.55,Tw=.45,Ew=2.15,Dw=.35,Ow={x:4.8,y:2.6,z:5.2,fullSpeedMs:6},kw=.15,Aw={afterS:2.35,belowMs:2.2},jw=new z,Mw=new Et;function Nw(e,t,n,r,i){let a=e.state;a.crashed=!0,a.crashTimer=0,a.crashReason=t,a.lastLandingQuality=`wipeout`,a.lastTrickText=`wipeout|${t}`,a.lastTrickTime=i,a.faceShotIntensity=.72,a.camShake=1,a.vx*=ww,a.vz*=ww,a.vy=0;let o=e.pool.emit(`crash`);o.x=a.x,o.y=n,o.z=a.z,o.impact=Math.max(Cw,r),o.reason=t}function Pw(e,t){let n=e.state;n.crashTimer+=t;let r=VC*n.normal.y*Tw;n.vx+=n.normal.x*r*t,n.vz+=n.normal.z*r*t;let i=Math.exp(-t*Ew);n.vx*=i,n.vz*=i,n.x+=n.vx*t,n.z+=n.vz*t;let a=e.terrainData.sampleHeight(n.x,n.z);n.y=a+Dw,n.speed=GC(n.vx,n.vz);let o=Math.min(1,n.speed/Ow.fullSpeedMs);if(Mw.set(t*Ow.x*o,t*Ow.y*o,t*Ow.z*o),n.quat.multiply(jw.setFromEuler(Mw)),n.sprayRate=o*1.4,o>kw){let t=e.pool.emit(`crashTrail`);t.x=n.x,t.y=a,t.z=n.z,t.speed=n.speed}n.crashTimer>Aw.afterS&&n.speed<Aw.belowMs&&e.standUpHere()}var Fw=7.2,Iw=new u,Lw=new z;function Rw(e,t){let n=Math.sin(e),r=-Math.cos(e),i=n*t.x+r*t.z,a=n-i*t.x,o=-i*t.y,s=r-i*t.z,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c;let l=o*t.z-s*t.y,u=s*t.x-a*t.z,d=a*t.y-o*t.x,f=1/Math.sqrt(l*l+u*u+d*d);l*=f,u*=f,d*=f;let p=Iw.elements;p[0]=l,p[1]=u,p[2]=d,p[4]=u*s-d*o,p[5]=d*a-l*s,p[6]=l*o-u*a,p[8]=-a,p[9]=-o,p[10]=-s}function zw(e,t=0){let n=e.state;Rw(n.yaw,e._smoothNormal),e.landingBlend>.001&&t>0?(Lw.setFromRotationMatrix(Iw),e.landingBlend=Math.max(0,e.landingBlend-t*Fw),n.quat.copy(e.landingFromQuat).slerp(Lw,1-e.landingBlend*e.landingBlend)):n.quat.setFromRotationMatrix(Iw)}var Bw={groomed:{glide:.032,side:.17,edge:1,carve:1.5,stop:1,plow:.42,soak:0,pole:1.04},packed:{glide:.038,side:.19,edge:.95,carve:1.42,stop:.94,plow:.4,soak:0,pole:1.04},corn:{glide:.046,side:.22,edge:.88,carve:1.28,stop:.88,plow:.42,soak:4e-4,pole:1},crust:{glide:.032,side:.15,edge:.68,carve:.9,stop:.64,plow:.3,soak:0,pole:.96},ice:{glide:.02,side:.08,edge:.42,carve:.56,stop:.39,plow:.17,soak:0,pole:.6},powder:{glide:.06,side:.26,edge:.74,carve:1,stop:.84,plow:.5,soak:.0013,pole:.86},granite:{glide:.13,side:.3,edge:.3,carve:.4,stop:.42,plow:.3,soak:0,pole:.6}},Vw=e=>e===`packed`||e===`corn`||e===`groomed`,Hw=180/Math.PI,Uw={impact:21.5,tilt:58,cross:68},Ww={impact:16.5,tilt:48,cross:54},Gw={impact:13,tilt:48,cross:54},Kw={impact:13,tilt:38,cross:42},qw=8,Jw={seconds:.42,heightM:.72,crossSpeedMs:11},Yw={tilt:.65,impact:.72,cross:.72},Xw={sketchy:.72,clean:.96,powder:.9},Zw=9.5,Qw=32,$w=.5,eT=3,tT=-.35,nT=Math.PI*1.65,rT=Math.PI*.85,iT=1.25,aT=.18,oT=new G,sT=new G,cT=new G,lT=new G,uT=new G,dT=e=>e===`powder`?Uw:Vw(e)?Ww:e===`crust`?Gw:Kw;function fT(e,t){let n=e.state;t.impact=Math.max(0,-(n.vx*oT.x+n.vy*oT.y+n.vz*oT.z)),sT.set(0,1,0).applyQuaternion(n.quat),cT.set(0,0,-1).applyQuaternion(n.quat),t.upAlign=sT.dot(oT),t.tiltDeg=Math.acos(qC(t.upAlign,-1,1))*Hw,lT.set(n.vx,n.vy,n.vz).addScaledVector(oT,-(n.vx*oT.x+n.vy*oT.y+n.vz*oT.z)),t.planeSpeed=lT.length(),t.crossDeg=0,t.travelDot=1,t.planeSpeed<=eT||(lT.normalize(),uT.copy(cT).addScaledVector(oT,-cT.dot(oT)),uT.length()<=.1||(uT.normalize(),t.travelDot=uT.dot(lT),t.crossDeg=Math.acos(qC(Math.abs(t.travelDot),0,1))*Hw))}function pT(e,t,n){return e.impact>t.impact?`impact:${e.impact.toFixed(0)}`:e.crossDeg>n?`edge:${e.crossDeg.toFixed(0)}`:e.upAlign<0?`inverted`:`over_rotated`}function mT(e,t,n,r){let i=e.state,a=e.suspension,o=r?Xw.sketchy:n.id===`powder`?Xw.powder:Xw.clean;i.vx*=o,i.vz*=o,i.camShake=r?.85:Math.min(.55,t.impact*.04);let s=i.vx*oT.x+i.vy*oT.y+i.vz*oT.z;i.vx-=s*oT.x,i.vy-=s*oT.y,i.vz-=s*oT.z;let c=n.id===`powder`?.88:n.id===`ice`?1.12:1.02,l=i.edgeAngle>=0?1:-1;a.vel+=Math.min(4.4,(1.25+Math.min(3.3,t.impact*.36))*c),a.pitchVel-=Math.min(2.6,(.55+t.impact*.19)*c),a.rollVel+=r?l*Math.min(2.4,t.impact*.16):-l*Math.min(.45,t.impact*.03),e.scissorTarget=(r?.86:Math.min(.6,t.impact*.05))*l,n.id===`powder`&&(i.bowWave=Math.min(1,Math.max(i.bowWave,t.impact*.085))),i.faceShotIntensity=Math.min(.65,i.faceShotIntensity+(n.id===`powder`?Math.min(.38,t.impact*.03):.06))}function hT(e,t,n,r){let i=[t];n&&i.push(`switch`);let a=Math.round(Math.abs(e.airPitch)/nT),o=Math.round(Math.abs(e.airYaw)/rT)*180;return a>=1&&i.push(`flip_${e.airPitch>0?`back`:`front`}_${Math.min(a,2)}`),Math.abs(e.airRoll)>iT&&o>=360?i.push(`cork_${o}`):o>=180&&i.push(`spin_${o}`),e.grabDuration>aT&&i.push(`grab`),r&&!n&&i.push(`to_switch`),i.length===1&&i.push(`drop`),i.push(`air:${e.peakAirHeight.toFixed(1)}`),i.join(`|`)}var gT={impact:0,upAlign:1,tiltDeg:0,planeSpeed:0,crossDeg:0,travelDot:1};function _T(e,t,n,r){let i=e.state;i.y=t.y,i.grounded=!0,oT.set(t.nx,t.ny,t.nz),fT(e,gT);let a=gT,o=t.surface,s=dT(o.id),c=s.cross+(e.gear.isBoard?qw:0),l=i.airTime>Jw.seconds&&i.peakAirHeight>Jw.heightM;if(a.tiltDeg>s.tilt||a.impact>s.impact||l&&a.crossDeg>c&&a.planeSpeed>Jw.crossSpeedMs){Nw(e,pT(a,s,c),t.y,a.impact,n);return}let u=i.isSwitch,d=a.travelDot<tT;i.isSwitch=d;let f=a.tiltDeg>s.tilt*Yw.tilt||a.impact>s.impact*Yw.impact||a.crossDeg>c*Yw.cross;i.lastLandingQuality=f?`sketchy`:`clean`,mT(e,a,o,f),t.slopeDeg>Qw&&t.powder>$w&&a.impact>Zw&&bw(e),l&&(i.lastTrickText=hT(i,i.lastLandingQuality,u,d),i.lastTrickTime=n);let p=e.pool.emit(`land`);p.x=i.x,p.y=t.y,p.z=i.z,p.impact=a.impact,p.powder=o.id===`powder`,p.sketchy=f,i.angPitch=0,i.angYaw=0,i.angRoll=0,e.clampLookOffsets(e.camMode),e.landingFromQuat.copy(i.quat),e.landingBlend=1,zw(e,r)}var vT=.045,yT=1.24,bT=.32,xT=.85,ST={spin:6.2,flip:5.4,cork:4.6},CT={spin:11.5,flip:10.2,cork:9.5},wT={spin:2.2,flip:3.2,cork:2.6},TT=.05,ET=1.25,DT=.25,OT=new z,kT=new Et(0,0,0,`YXZ`),AT=new G;function jT(e,t){e.stanceMode=`AIR`,e.sideslip=0,e.washOut=0,e.carveLoadG=0,e.sprayRate=0,e.bowWave=Math.max(0,e.bowWave-t*6),e.polePlantL=Math.max(0,e.polePlantL-t*4.5),e.polePlantR=Math.max(0,e.polePlantR-t*4.5),e.skatePush=Math.max(0,e.skatePush-t*5),e.insideUnweight*=Math.exp(-t*4)}function MT(e,t,n,r,i,a){return Math.abs(t)>TT?qC(e+t*n*a,-r,r):e*Math.exp(-a*i)}function NT(e,t,n){let r=e.state,i=t.grab?yT:1;e.airPitchHoldMask&&t.fore<=.15&&(e.airPitchHoldMask=!1);let a=e.airPitchHoldMask&&t.fore>0?0:t.fore,o=qC(t.steer,-1.25,ET);r.angYaw=MT(r.angYaw,o,CT.spin*i,ST.spin*i,wT.spin,n),r.angPitch=MT(r.angPitch,-a,CT.flip*i,ST.flip*i,wT.flip,n),r.angRoll=MT(r.angRoll,t.cork,CT.cork*i,ST.cork*i,wT.cork,n),r.airYaw+=r.angYaw*n,r.airPitch+=r.angPitch*n,r.airRoll+=r.angRoll*n,kT.set(r.angPitch*n,-r.angYaw*n,-r.angRoll*n,`YXZ`),OT.setFromEuler(kT),r.quat.multiply(OT).normalize(),e.airBodyQuat.multiply(OT).normalize(),r.bodyQuat.copy(e.airBodyQuat),AT.set(0,0,-1).applyQuaternion(r.quat),GC(AT.x,AT.z)>DT&&(r.yaw=Math.atan2(AT.x,-AT.z))}function PT(e,t,n,r){let i=e.state;i.airTime+=r,jT(i,r),i.vy-=VC*r;let a=Math.exp(-r*vT);i.vx*=a,i.vz*=a,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r,i.speed=KC(i.vx,i.vy,i.vz);let o=e.terrainData.sampleTerrainInto(i.x,i.z,e.airSample);i.terrainY=o.y,i.normal.set(o.nx,o.ny,o.nz),i.peakAirHeight=Math.max(i.peakAirHeight,i.y-o.y),t.grab&&(i.grabDuration+=r),i.crouch=YC(i.crouch,t.grab?xT:bT,9,r),NT(e,t,r),i.y<=o.y&&_T(e,o,n,r)}var FT=.55,IT=9,LT=9.8,RT=1.5,zT=1.35,BT=.55,VT={reach:9.5,behind:-2.2,ahead:3.5,panM:5.5,minClose:.12,repeatS:1.8,gapS:.14},HT=16;function UT(){return{trees:new Int32Array(HT).fill(-1),times:new Float64Array(HT),next:0,nextTime:0}}function WT(e){e.trees.fill(-1),e.times.fill(0),e.next=0,e.nextTime=0}function GT(e,t,n){for(let r=0;r<HT;r++)if(e.trees[r]===t&&n-e.times[r]<=VT.repeatS)return!0;return!1}function KT(e,t,n,r,i,a,o){let s=e.state,c=e.whoosh;if(o<c.nextTime)return;let l=n.x-s.x,u=n.z-s.z,d=l*i+u*a;if(d<=VT.behind||d>=VT.ahead||GT(c,t,o))return;c.nextTime=o+VT.gapS,c.trees[c.next]=t,c.times[c.next]=o,c.next=(c.next+1)%HT;let f=s.yaw+e.lookYawOff,p=e.pool.emit(`treeWhoosh`);p.pan=qC((l*Math.cos(f)+u*Math.sin(f))/VT.panM,-1,1),p.closeness=qC(1-r/VT.reach,VT.minClose,1),p.speed=s.speed}function qT(e,t,n,r,i,a,o){let s=e.state,c=r/n,l=i/n;s.x=t.x+c*a,s.z=t.z+l*a;let u=s.vx*c+s.vz*l;return u<-10.5?(Nw(e,`struck:${t.kind}`,e.terrainData.sampleHeight(s.x,s.z),-u,o),!0):(u<0&&(s.vx-=c*u*zT,s.vz-=l*u*zT,s.camShake=Math.max(s.camShake,BT)),!1)}function JT(e,t){let n=e.state;if(n.crashed)return;let r=n.speed>IT,i=r?1/Math.max(.1,GC(n.vx,n.vz)):0,a=n.vx*i,o=n.vz*i,s=e.colliderGrid,c=e.colliders.treeShapes??null;s.seek(n.x,n.z);for(let i=s.next();i>=0;i=s.next()){let l=s.at(i),u=l.kind===`tree`,d=u&&c!==null&&i<c.count,f=d?c.radii[i]*c.radiusUnit:l.r,p=d?c.heights[i]*c.heightUnit:l.h,m=r&&u?LT:f+RT,h=n.x-l.x;if(Math.abs(h)>m)continue;let g=n.z-l.z;if(Math.abs(g)>m||n.y>l.y+p)continue;let _=GC(h,g),v=f+FT;if(_<v&&_>.001){if(qT(e,l,_,h,g,v,t))return;s.seek(n.x,n.z,i)}else r&&u&&_<VT.reach&&KT(e,i,l,_,a,o,t)}}var YT=64,XT=class{constructor(e){this.queue=e,this.records=[],this.used=0;for(let e=0;e<YT;e++)this.records.push({type:``})}emit(e){this.queue.length===0&&(this.used=0),this.used===this.records.length&&this.records.push({type:``});let t=this.records[this.used++];return t.type=e,this.queue.push(t),t}},ZT=12,QT=2.5,$T={isBoard:!1,sidecutM:17,leanLowRad:24*HC,leanHighRad:54*HC,rollRate:7,releaseRate:5,brakeRollRate:9.5,pivotLow:1.5,pivotHigh:.16,uprightCdA:.78,tuckCdA:.4,baseFriction:1,stopGrip:1,stopPivotRate:3.4,stopCrossRad:78*HC,canPlow:!0,tipPressure:.14,tailPressure:.2},eE={isBoard:!0,sidecutM:8,leanLowRad:26*HC,toeLeanRad:56*HC,heelLeanRad:46*HC,rollRate:6,releaseRate:4.2,brakeRollRate:8,pivotLow:2.1,pivotHigh:.24,uprightCdA:.86,tuckCdA:.62,baseFriction:1.08,stopGrip:.8,stopPivotRate:4.4,stopCrossRad:88*HC,canPlow:!1,tipPressure:.08,tailPressure:.12},tE=e=>e.isBoard?eE:$T;function nE(e,t){return e.isBoard?t===1?e.toeLeanRad:e.heelLeanRad:e.leanHighRad}function rE(e,t,n){let r=JC(n,QT,ZT);return e.leanLowRad+(nE(e,t)-e.leanLowRad)*r}function iE(e,t,n){let r=JC(t,.2,.62)*qC(n,0,1);return ZC(e.uprightCdA+(e.tuckCdA-e.uprightCdA)*r)}function aE(e,t,n){let r=t>=0?1-t*e.tipPressure:1-t*e.tailPressure;return e.sidecutM*r/n}var oE=.16,sE=.18;function cE(){return{nx:0,ny:1,nz:0,fx:0,fy:0,fz:-1,rx:1,ry:0,rz:0,gtx:0,gty:0,gtz:0,normalAccel:VC,slopeAccel:0,sinSlope:0,hasSlope:!1,gFwd:0,gLat:0,sinFall:0,cosFall:1,fallAngle:0,uphillSign:0}}function lE(e,t){e.nx=t.nx,e.ny=t.ny,e.nz=t.nz;let n=VC*t.ny;e.gtx=n*t.nx,e.gty=n*t.ny-VC,e.gtz=n*t.nz,e.normalAccel=Math.max(.5,n),e.slopeAccel=Math.sqrt(e.gtx*e.gtx+e.gty*e.gty+e.gtz*e.gtz),e.sinSlope=Math.min(1,e.slopeAccel/VC),e.hasSlope=e.slopeAccel>oE}function uE(e,t){let n=Math.sin(t),r=-Math.cos(t),i=n*e.nx+r*e.nz,a=n-i*e.nx,o=-i*e.ny,s=r-i*e.nz,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c,e.fx=a,e.fy=o,e.fz=s,e.rx=o*e.nz-s*e.ny,e.ry=s*e.nx-a*e.nz,e.rz=a*e.ny-o*e.nx,e.gFwd=e.gtx*a+e.gty*o+e.gtz*s,e.gLat=e.gtx*e.rx+e.gty*e.ry+e.gtz*e.rz,e.hasSlope?(e.fallAngle=Math.atan2(e.gLat,e.gFwd),e.sinFall=e.gLat/e.slopeAccel,e.cosFall=e.gFwd/e.slopeAccel):(e.fallAngle=0,e.sinFall=0,e.cosFall=1),e.uphillSign=Math.abs(e.gLat)>sE?-Math.sign(e.gLat):0}var dE=.04,fE=.1,pE=3*HC,mE=12*HC,hE=16*HC,gE=.85,_E=40*HC,vE=.12,yE=.6,bE=3,xE=46*HC,SE=16*HC,CE=7,wE=.38,TE=16,EE=3.8,DE=5,OE=.2,kE=.9,AE=36,jE=1.2,ME=6.5,NE=.46,PE=5.5,FE=22,IE=.5,LE=4,RE=.05,zE=.3,BE=2,VE=.8,HE=3,UE=8,WE=3,GE=2;function KE(e,t,n){return Math.abs(n)>fE?e.brakeSide=Math.sign(n):e.brakeSide===0&&(e.brakeSide=t.uphillSign||Math.sign(e.state.edgeAngle)||1),e.brakeSide}function qE(e,t,n,r,i,a,o){let s=e.state;a?e.wasBraking||(e.plowLatched=t.canPlow&&i<CE&&n.sinSlope<wE):e.plowLatched=!1,Math.abs(r)>fE&&(e.plowLatched=!1),s.plow=YC(s.plow,+!!e.plowLatched,8,o)}function JE(e,t,n,r,i,a){let o=e.state;if(a&&!e.plowLatched)return KE(e,n,r)*Math.min(WC,xE+n.sinSlope*SE);if(a)return 0;if(Math.abs(r)>dE)return r*rE(t,Math.sign(r),i);let s=n.hasSlope?-n.sinFall*Math.min(hE,n.sinSlope*gE):0,c=i>bE?-Math.sign(o.slipAngle)*_E*JC(Math.abs(o.slipAngle),vE,yE):0,l=Math.abs(c)>Math.abs(s)?c:s;return e.holdEdge=l/WC,l}function YE(e,t,n,r,i,a){let o=e.state,s=qC(r.steer,-1,1),c=r.brake>0;c||(e.brakeSide=0),qE(e,t,n,s,i,c,a),e.holdEdge=0;let l=JE(e,t,n,s,i,c)/WC,u=o.edgeAngle;o.edgeAngle=YC(u,l,c?t.brakeRollRate:Math.abs(l)<Math.abs(u)?t.releaseRate:t.rollRate+Math.min(2.4,i*.1),a),u*o.edgeAngle<0&&i>DE&&(e.rebound=Math.min(1,i/TE)),e.rebound=Math.max(0,e.rebound-a*EE),o.edgeDeg=o.edgeAngle*64;let d=Math.abs(o.edgeAngle)>=.08;o.uphillEdge=!n.hasSlope||!d?0:Math.sign(o.edgeAngle)===n.uphillSign?1:-1,o.boardEdge=t.isBoard&&d?Math.sign(o.edgeAngle)*1:0,e.wasBraking=c}function XE(e,t,n,r,i){let a=e.state,o=a.edgeAngle-e.holdEdge,s=Math.abs(o)*WC;if(s<pE)return a.carveRadiusM=0,e.washTarget=0,0;let c=JC(s,pE,mE)/(aE(t,a.foreAft,e.gear.turn)*Math.cos(s)),l=Math.max(1,i*i),u=n.normalAccel*Math.tan(s),d=Math.min(c,u/l),f=n.normalAccel*r.carve*e.gear.grip*(1-e.rebound*.25),p=d*l;return e.washTarget=p>f&&i>5?qC((p-f)/Math.max(3.5,f),0,1):0,p>f&&(d=f/l),d*=1-JC(Math.abs(a.slipAngle),OE,kE)*.6,a.carveRadiusM=d>1e-4?1/d:0,d*Math.sign(o)}function ZE(e,t,n,r,i){let a=e.state;if(r.brake<=0||e.plowLatched||i<=VE)return 0;let o=e.brakeSide||1,s=qC(-o*a.slipAngle/t.stopCrossRad,0,1),c=o*t.stopPivotRate*(1-s*s),l=n.hasSlope?qC(XC(n.fallAngle+o*Math.PI/2)*GE,-1,1)*t.stopPivotRate:0,u=1-JC(i,WE,UE);return(c+(l-c)*u)*Math.min(1,i/HE)}function QE(e,t,n,r){let i=e.state;if(!t.hasSlope||n.brake>0||e.switchSpin.left>RE)return 0;let a=1-JC(Math.abs(i.edgeAngle),.12,.52),o=JC(i.slopeDeg,PE,FE),s=JC(r,IE,LE);return(i.isSwitch?-t.sinFall:t.sinFall)*t.sinSlope*a*o*s*NE}function $E(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=e.vy*t.nz-e.vz*t.ny,o=e.vz*t.nx-e.vx*t.nz,s=e.vx*t.ny-e.vy*t.nx;e.vx=e.vx*r+a*i,e.vy=e.vy*r+o*i,e.vz=e.vz*r+s*i}function eD(e,t,n,r,i,a,o){let s=e.state,c=s.vx*n.fx+s.vy*n.fy+s.vz*n.fz,l=s.isSwitch?0:JC(-c,zE,BE),u=qC(c,-36,AE)*XE(e,t,n,i,a)*(1-l);e.carveAccel=Math.abs(c*u),$E(s,n,u*o);let d=qC(r.steer,-1,1),f=Math.max(l,1-JC(a,jE,ME)),p=e.switchSpin.left>RE?0:d*(t.pivotHigh+(t.pivotLow-t.pivotHigh)*f);s.yaw+=(u+p+ZE(e,t,n,r,a)+QE(e,n,r,a))*o,uE(n,s.yaw),tD(e,n,o)}function tD(e,t,n){let r=e.state,i=Math.sqrt(t.normalAccel*t.normalAccel+e.carveAccel*e.carveAccel);r.carveLoadG=YC(r.carveLoadG,qC(i/VC,.65,2.8),8,n)}var nD={impulse:1.8,seconds:.28,cooldown:.44,capMs:8},rD={impulse:1.28,seconds:.22,cooldown:.21,capMs:7.4},iD={impulse:.85,seconds:.3,cooldown:.62,capMs:2.8},aD=2.25,oD=7.6,sD=5,cD=.14,lD={min:.14,max:1.05,bonus:1.15},uD=.16,dD=.032,fD=9.4,pD=.24,mD=2.2,hD=.08,gD=.78,_D=-.044,vD=-.022,yD={speedMs:1.4,maxAccel:5,margin:.7},bD={side:.44,ahead:.46,singleSide:.48,singleAhead:.52};function xD(){return{timer:0,seconds:.28,impulse:0,side:0,cooldown:0,lastHand:0,lastTime:-99,prevQ:!1,prevE:!1,prevF:!1,prevAuto:!1,prevSin:0,active:!1}}function SD(e){e.timer=0,e.impulse=0,e.side=0,e.cooldown=0,e.lastHand=0,e.lastTime=-99,e.prevQ=!1,e.prevE=!1,e.prevF=!1,e.prevAuto=!1,e.prevSin=0,e.active=!1}function CD(e,t,n,r,i,a,o){let s=e.state,c=s.x+t.rx*n+t.fx*r,l=s.z+t.rz*n+t.fz*r,u=e.pool.emit(`polePlant`);u.side=i,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=a,u.powder=o}function wD(e,t,n,r,i){let a=e.state;a.poleStrokePulse=1,n===0?(a.polePlantL=Math.max(a.polePlantL,.95),a.polePlantR=Math.max(a.polePlantR,.95),a.skatePush=Math.max(a.skatePush,.85),CD(e,t,-bD.side,bD.ahead,-.42,.56*r,i),CD(e,t,bD.side,bD.ahead,.42,.56*r,i)):(n<0?a.polePlantL=1:a.polePlantR=1,CD(e,t,n*bD.singleSide,bD.singleAhead,n*.72,.62*r,i))}function TD(e,t,n,r=1){let i=e.state;if(!i.grounded||i.crashed)return!1;let a=e.poling,o=e.gear.isBoard,s=o?iD:t===0?nD:rD;if(a.cooldown>0&&(t===0||o)||t!==0&&a.cooldown>uD&&a.lastHand===t)return!1;let c=e.terrainData.sampleTerrainInto(i.x,i.z,e.strokeSample),l=e.strokeFrame;lE(l,c),uE(l,i.yaw);let u=i.isSwitch?-1:1,d=(i.vx*l.fx+i.vy*l.fy+i.vz*l.fz)*u;if(d>=s.capMs)return!1;let f=Bw[c.surface.id],p=qC(1-Math.max(0,d)/s.capMs,hD,1),m=n-a.lastTime,h=t!==0&&a.lastHand!==0&&a.lastHand!==t&&m>lD.min&&m<lD.max;return a.impulse=s.impulse*f.pole*(h?lD.bonus:1)*r*p**+gD,a.seconds=s.seconds,a.timer=s.seconds,a.side=o?0:t,a.cooldown=s.cooldown,a.lastHand=t,a.lastTime=n,o||wD(e,l,t,r,c.surface.id===`powder`),!0}function ED(e,t,n,r){let i=e.poling,a=t.poleL&&!i.prevQ,o=t.poleR&&!i.prevE,s=t.poleF&&!i.prevF;i.prevQ=t.poleL,i.prevE=t.poleR,i.prevF=t.poleF,e.gear.isBoard||t.brake>0||t.jump||(s||t.poleF&&i.cooldown<=0&&n<7.8?TD(e,0,r,1.06):a||t.poleL&&!t.poleR&&i.cooldown<=0&&n<7.2?TD(e,-1,r,1):(o||t.poleR&&!t.poleL&&i.cooldown<=0&&n<7.2)&&TD(e,1,r,1))}function DD(e,t,n,r,i,a){let o=e.state,s=e.poling,c=(o.vx*t.fx+o.vy*t.fy+o.vz*t.fz)*(o.isSwitch?-1:1),l=e.gear.isBoard?iD.capMs:t.gFwd<aD?oD:sD,u=n.fore>cD&&n.brake<=0&&!n.jump&&c<l;if(u){o.skatePush=Math.min(1,o.skatePush+a*5.8),s.prevAuto||(o.skatePhase=.18,TD(e,0,i,.96*n.fore)),o.skatePhase+=a*(fD+Math.min(mD,r*pD));let t=Math.sin(o.skatePhase);s.prevSin<=0&&t>0&&s.cooldown<=0&&TD(e,0,i,.96*n.fore),s.prevSin=t}else s.timer>0&&s.side===0?(o.skatePush=Math.min(1,o.skatePush+a*6.5),o.skatePhase+=a*10.2,s.prevSin=Math.sin(o.skatePhase)):(o.skatePush=Math.max(0,o.skatePush-a*4.8),s.prevSin=0);return s.prevAuto=u,u}function OD(e,t){let n=e.isSwitch?-1:1,r=-t.gFwd*n;if(r<=0)return 0;let i=(e.vx*t.fx+e.vy*t.fy+e.vz*t.fz)*n;if(i>=yD.speedMs)return 0;let a=1-Math.max(0,i)/yD.speedMs;return n*Math.min(yD.maxAccel,r+yD.margin)*a}function kD(e,t,n,r,i,a){let o=e.state,s=e.poling;s.cooldown>0&&(s.cooldown=Math.max(0,s.cooldown-a)),o.poleStrokePulse=Math.max(0,o.poleStrokePulse-a*2.8),ED(e,n,r,i);let c=DD(e,t,n,r,i,a),l=0,u=0;if(s.timer>0){let e=1-s.timer/Math.max(.05,s.seconds),t=Math.sin(e*Math.PI)*(Math.PI/2);l=(o.isSwitch?-1:1)*(s.impulse/Math.max(.05,s.seconds))*t,s.side!==0&&(o.yaw-=s.side*dD*(t/Math.max(.05,s.seconds))*a),u=(s.side===0?_D:vD)*Math.sin(e*Math.PI),s.timer=Math.max(0,s.timer-a)}return e.suspension.poleBob=YC(e.suspension.poleBob,u,18,a),s.active=c||s.timer>0,c&&!e.gear.isBoard?l+OD(o,t):l}var AD=11.5,jD=2.5,MD={base:18,perRate:16},ND={rate:.16,speed:2.8},PD=.35,FD={min:.14,max:6},ID={slopeDeg:27,spray:.4,speed:5,base:4.5,perSpray:5,span:16},LD={slopeDeg:32,powder:.5,spray:1.45,speed:13},RD={spray:1.35,speed:13.5,limit:.55,gain:.42};function zD(e){return e.fxSeed=Math.imul(e.fxSeed,1664525)+1013904223>>>0,e.fxSeed/4294967296}function BD(e,t,n){let r=e.state,i=Math.abs(Math.sin(r.slipAngle));r.sprayRate=qC(r.speed*(i*1.45+Math.abs(r.edgeAngle)*.55+r.sideslip*.65+(t.brake>0?1.15:0))/AD*r.surface.sprayMult,0,jD);let a=0;return r.surface.id===`powder`?a=qC(qC((r.speed-4.8)/13,0,1)*(.44+.5*Math.abs(r.edgeAngle)+.52*i+Math.max(0,r.foreAft)*.25),0,1):n&&t.brake>0&&r.speed>7&&(a=qC((r.speed-7)/18,0,.35)),a}function VD(e,t,n){let r=e.state,i=r.slopeDeg>ID.slopeDeg&&r.surface.id===`powder`&&r.sprayRate>ID.spray&&r.speed>ID.speed,a=GC(t.gx,t.gz);if(!i||a<=.15){i||(e.sluffAccum=0);return}if(e.sluffAccum+=n*(ID.base+r.sprayRate*ID.perSpray*Math.min(1.5,(r.slopeDeg-24)/ID.span)),e.sluffAccum<1)return;e.sluffAccum=Math.min(2,e.sluffAccum-1);let o=-t.gx/a,s=-t.gz/a,c=(zD(e)-.5)*2.2,l=.8+zD(e)*1.4,u=r.x-s*c+o*l,d=r.z+o*c+s*l,f=e.pool.emit(`sluffStream`);f.x=u,f.y=e.terrainData.sampleHeight(u,d)+.08,f.z=d,f.dirX=o,f.dirZ=s,f.slopeDeg=r.slopeDeg,f.strength=qC((r.slopeDeg-26)/18+r.sprayRate*.35,.25,1)}function HD(e,t,n){let r=e.state;if(r.sprayRate<=ND.rate||r.speed<=ND.speed){e.sprayAccum=0;return}if(e.sprayAccum+=n*(MD.base+r.sprayRate*MD.perRate),e.sprayAccum<1)return;e.sprayAccum=Math.min(2,e.sprayAccum-1);let i=Math.cos(r.yaw),a=Math.sin(r.yaw),o=r.edgeAngle>=0?-1:1,s=1.8+r.sprayRate*2.6,c=e.pool.emit(`spray`);c.x=r.x+i*o*.35-Math.sin(r.yaw)*.45,c.y=r.y+.08,c.z=r.z+a*o*.35+Math.cos(r.yaw)*.45,c.vx=r.vx*.28+i*o*s,c.vy=.72+r.sprayRate*1.05,c.vz=r.vz*.28+a*o*s,c.rate=r.sprayRate,c.sluff=r.sluffTrigger>.3,c.slopeX=-t.gx,c.slopeZ=-t.gz}function UD(){return{left:[[0,0],[0,0]],right:[[0,0],[0,0]]}}var WD=(e,t)=>t===e[0]?e[1]:e[0];function GD(e,t){let n=e.state,r=n.surface;if(r.sinkDepth<=.01||n.speed<=PD)return;let i=e.gear.trackSep,a=Math.cos(n.yaw),o=Math.sin(n.yaw),s=n.x-a*i,c=n.z-o*i,l=n.x+a*i,u=n.z+o*i,d=e.trackBuffers;if(!n.prevLeftSki||!n.prevRightSki){n.prevLeftSki=d.left[0],n.prevRightSki=d.right[0],n.prevLeftSki[0]=s,n.prevLeftSki[1]=c,n.prevRightSki[0]=l,n.prevRightSki[1]=u;return}let f=GC(s-n.prevLeftSki[0],c-n.prevLeftSki[1]);if(f<=FD.min||f>=FD.max)return;let p=Math.abs(Math.sin(n.slipAngle)),m=t.brake>0,h=qC(r.sinkDepth*3.15*(.48+.52*Math.min(1,n.speed/12)+Math.abs(n.edgeAngle)*.32),.14,.94),g=WD(d.left,n.prevLeftSki),_=WD(d.right,n.prevRightSki);g[0]=s,g[1]=c,_[0]=l,_[1]=u;let v=e.pool.emit(`track`);v.lA=n.prevLeftSki,v.lB=g,v.rA=n.prevRightSki,v.rB=_,v.radius=(.088+p*.036+(m?.068:0))*e.gear.trackWidth,v.depth=h,v.berm=qC(h*(.62+p*.68+(m?.5:0)),.18,.96),v.skew=Math.sign(n.edgeAngle||n.slipAngle||1)*Math.min(1,Math.abs(n.slipAngle)*1.6),v.iceGlint=r.id===`powder`?.45:.88,n.prevLeftSki=g,n.prevRightSki=_}function KD(e,t,n,r,i){let a=e.state;a.bowWave=YC(a.bowWave,BD(e,n,r),6.5,i),a.sprayRate>RD.spray&&a.surface.id===`powder`&&a.speed>RD.speed&&(a.faceShotIntensity=Math.min(RD.limit,a.faceShotIntensity+i*(a.sprayRate-1.25)*RD.gain)),a.slopeDeg>33&&a.sprayRate>.52&&a.surface.id===`powder`&&(a.sluffTrigger=Math.min(1,a.sluffTrigger+i*1.25)),VD(e,t,i),a.slopeDeg>LD.slopeDeg&&t.powder>LD.powder&&a.sprayRate>LD.spray&&a.speed>LD.speed&&yw(e,i),GD(e,n),HD(e,t,i)}var qD=.42,JD=.55,YD=.1,XD=.8,ZD=.4,QD=.75,$D=.1,eO=.42,tO=.6,nO=9,rO=.34,iO=.28,aO=2,oO=.5,sO=.18,cO=.45,lO=6.5,uO=-5.8,dO=2.2,fO=2.4,pO=1.8,mO=.05,hO=.12,gO=.55,_O=10,vO=4.2,yO=7;function bO(e,t){let n=e.vx*t.nx+e.vy*t.ny+e.vz*t.nz;e.vx-=n*t.nx,e.vy-=n*t.ny,e.vz-=n*t.nz}function xO(e,t,n,r){let i=e.state;e.switchSpin.left>mO||r<=fO||(i.isSwitch&&t>dO?i.isSwitch=!1:!i.isSwitch&&t<uO&&Math.abs(n)<pO&&(i.isSwitch=!0))}function SO(e,t,n,r,i){let a=e.state,o=Math.sign(Math.abs(i)>YD?i:t.gLat),s=Math.max(0,-a.edgeAngle*o)*WC;e.edgeBite=s;let c=Math.sin(Math.min(s,Math.PI/2))**+XD,l=1+Math.min(JD,Math.max(0,a.carveLoadG-1)*qD),u=n.side+n.edge*c*e.gear.grip;if(r.brake>0&&!e.plowLatched){let t=n.stop*e.gear.grip*e.model.stopGrip*(ZD+QD*c);u=Math.max(u,t)}return t.normalAccel*l*u*(1-e.rebound*.25)}function CO(e,t,n,r){let i=e.state,a=i.surface.id===`powder`,o=a?e.gear.float:1,s=n.glide*e.gear.glide*e.model.baseFriction/o;if(a){let e=qC(r/nO,0,1);s*=1+rO*(1-e)-Math.max(0,-i.foreAft)*iO}s*=1+oO*Math.exp(-r/aO);let c=1+Math.max(0,i.carveLoadG-1)*qD,l=n.soak/o*r*r*(1-Math.max(0,-i.foreAft)*.35),u=i.plow*n.plow*t.normalAccel*(.6+.4*Math.min(1,r/yO));return s*t.normalAccel*c+l+u+e.carveAccel*$D}function wO(e,t,n){let r=e.state;if(r.surface.id!==`powder`||r.isSwitch||r.foreAft<=gO||r.pitchContact<=hO||t<=_O)return 0;let i=Math.min(1,(r.pitchContact-hO)*3)*(r.foreAft-.45);return r.faceShotIntensity=Math.min(.42,r.faceShotIntensity+i*n*.55),r.camShake=Math.max(r.camShake,i*.3),i*vO}function TO(e,t,n,r){let i=e.state;i.washOut=YC(i.washOut,e.washTarget,10,r);let a=Math.max(0,Math.abs(t)-.65)/5.5;i.sideslip=YC(i.sideslip,qC(a*(.5+.5*Math.sin(Math.abs(n))),0,1),8,r)}function EO(e,t,n,r){(e.surface.id===`ice`||e.surface.id===`crust`)&&(Math.abs(e.rollContact)>.32&&Math.abs(t)>.42&&n>10||e.washOut>.25||Math.abs(r)>3.5)&&(e.camShake=Math.max(e.camShake,Math.min(.45,.16+e.washOut*.3)))}function DO(e,t,n,r,i,a){let o=e.state;o.vx+=(t.gtx+t.fx*i)*a,o.vy+=(t.gty+t.fy*i)*a,o.vz+=(t.gtz+t.fz*i)*a,bO(o,t);let s=o.vx*t.fx+o.vy*t.fy+o.vz*t.fz,c=o.vx*t.rx+o.vy*t.ry+o.vz*t.rz,l=GC(s,c);xO(e,s,c,l),o.slipAngle=l>.55?Math.atan2(c,Math.max(.28,Math.abs(s))):0;let u=SO(e,t,r,n,c);c-=Math.sign(c)*Math.min(Math.abs(c),u*a),EO(o,o.slipAngle,l,c),TO(e,c,o.slipAngle,a);let d=1-Math.min(1,Math.abs(o.slipAngle)/tO),f=n.brake>0&&!e.plowLatched?t.normalAccel*r.stop*e.gear.grip*e.model.stopGrip*eO*d:0,p=CO(e,t,r,l)+f+wO(e,l,a);s-=Math.sign(s)*Math.min(Math.abs(s),p*a);let m=Math.max(0,1-iE(e.model,o.crouch,o.foreAft)*l*a);s*=m,c*=m,GC(s,c)<(n.brake>0?cO:sO)&&!e.poling.active&&Math.abs(t.gFwd)<p+(n.brake>0?u:0)&&(s=0),o.slopeDeg<lO&&Math.abs(c)<.08&&Math.abs(t.gLat)<u*.9&&(c=0),o.vx=t.fx*s+t.rx*c,o.vy=t.fy*s+t.ry*c,o.vz=t.fz*s+t.rz*c,o.speed=GC(s,c),e.cleanCarve=(1-JC(Math.abs(o.slipAngle),.18,.72))*JC(Math.abs(o.edgeAngle),.1,.42)}var OO=7.5,kO=1.6,AO=1.2,jO=.35,MO=.24,NO=4.8,PO=[1.8,5.6],FO=1.1,IO=.14,LO=13,RO=15,zO=.04,BO=1.4,VO=1.65,HO=.85,UO=6,WO=18,GO=.35,KO=.8,qO=.9,JO=.035,YO=.35;function XO(e,t,n){let r=e.state;if(e.kickerCooldown>0||r.speed<=OO)return null;let i=e.kickers;for(let e=0;e<i.length;e++){let a=i[e],o=t-a.x;if(Math.abs(o)>a.radius)continue;let s=n-a.z;if(Math.abs(s)>a.radius)continue;let c=o*a.fwdX+s*a.fwdZ,l=Math.abs(s*a.fwdX-o*a.fwdZ),u=(r.vx*a.fwdX+r.vz*a.fwdZ)/Math.max(.1,GC(r.vx,r.vz));if(c>AO&&c<a.radius&&l<a.width&&u>jO)return a}return null}function ZO(e,t,n,r,i){let a=1/(KC(t,n,r)||1);e.vx+=t*a*i,e.vy+=n*a*i,e.vz+=r*a*i}function QO(e,t){let n=e.state,r=e.pool.emit(`pop`);r.x=n.x,r.y=n.y,r.z=n.z,r.charge=t}function $O(e,t,n,r){let i=e.state;e.kickerCooldown=kO;let a=Math.min(NO,i.speed*(n.rampSlope||MO)),o=i.popCharge*FO*e.gear.pop;ZO(i,t.nx*.55,t.ny*.78+.22,t.nz*.55,qC(a+o,PO[0],PO[1])),i.angYaw=r.steer*1.3,i.angPitch=r.fore<-.2?r.fore*1.4:0,QO(e,Math.max(.6,i.popCharge))}function ek(e,t,n){let r=e.state,i=r.surface.id,a=i===`powder`?KO:i===`corn`?qO:1,o=qC((r.speed-UO)/WO,0,1)*GO*r.popCharge,s=((BO+VO*r.popCharge**+HO)*a+o)*e.gear.pop;ZO(r,t.nx*.82,t.ny*.82+.18,t.nz*.82,s),r.angYaw=n.steer*(1.1+1.9*r.popCharge),r.angPitch=n.fore<-.2?n.fore*(1.2+1.8*r.popCharge):0,QO(e,r.popCharge),e.suspension.vel=Math.min(0,e.suspension.vel)-YO}function tk(e,t){let n=e.state;n.grounded=!1,n.stanceMode=`AIR`,n.airTime=0,n.launchY=n.y,n.peakAirHeight=0,n.airPitch=0,n.airYaw=0,n.airRoll=0,n.angPitch=0,n.angYaw=0,n.angRoll=0,n.grabDuration=0,n.prevLeftSki=null,n.prevRightSki=null,e.poling.timer=0,e.airBodyQuat.setFromAxisAngle(e.upAxis,-n.yaw),n.bodyQuat.copy(e.airBodyQuat),e.airPitchHoldMask=t.fore>.2,e.landingBlend=0}function nk(e,t,n,r,i,a,o){let s=e.state,c=XO(e,r,i),l=!n.jump&&e.prevJumpHeld&&s.popCharge>zO,u=s.y+s.vy*o,d=u-a>IO&&GC(s.vx,s.vz)>LO&&s.slopeDeg>RO;return!l&&!d&&!c?!1:(tk(e,n),c?$O(e,t,c,n):l?ek(e,t,n):s.angYaw=n.steer*.55,s.popCharge=0,s.x=r,s.z=i,s.y=Math.max(u,a+JO),!0)}var rk=180/Math.PI,ik=2.2,ak={jump:.92,pole:.24,tuck:.62,brake:.36,rest:.12,landShare:.36},ok={maxSpeed:1.3,minDelta:.0045,gap:.52,scale:75},sk={minSpeed:4,gap:.44,maxSkate:.25,minEdge:.28,reachSide:.56,reachAhead:.65},ck={from:.8,to:4.8,steer:.15,rate:11.5,decay:12,mask:.25},lk={tip:.96,tail:.86,side:.28,minSpeed:10},uk=.2;function dk(e,t,n){let r=e.state;r.foreAft=YC(r.foreAft,t.fore,8,n),t.jump&&(r.popCharge=Math.min(1,r.popCharge+n*ik));let i=ak.rest;t.jump?i=ak.jump:e.poling.active?i=ak.pole:t.fore>uk?i=ak.tuck:t.brake>0&&(i=ak.brake);let a=Math.max(i,r.landImpact*ak.landShare),o=a<r.crouch&&(e.suspension.vel>.05||r.landImpact>.14);r.crouch=YC(r.crouch,a,o?2.2:11,n)}function fk(e,t,n){let r=e.state;e.creakCooldown>0&&(e.creakCooldown=Math.max(0,e.creakCooldown-n));let i=Math.abs(r.crouch-e.prevCrouch);t<ok.maxSpeed&&i>ok.minDelta&&e.creakCooldown<=0&&(e.pool.emit(`bootCreak`).strength=Math.min(1,i*ok.scale),e.creakCooldown=ok.gap),e.prevCrouch=r.crouch}function pk(e,t,n,r,i){let a=e.state;a.polePlantL=Math.max(0,a.polePlantL-i*3),a.polePlantR=Math.max(0,a.polePlantR-i*3),e.plantCooldown>0&&(e.plantCooldown=Math.max(0,e.plantCooldown-i));let o=qC(n.steer,-1,1);if(Math.abs(a.edgeAngle)<.08&&Math.abs(o)<.1&&(e.plantSide=0),e.gear.isBoard||r<=sk.minSpeed||n.brake>0||a.skatePush>=sk.maxSkate||e.poling.timer>0||Math.abs(o)<=sk.minEdge)return;let s=Math.sign(o);if(s===e.plantSide||e.plantCooldown>0)return;s>0?a.polePlantR=1:a.polePlantL=1,e.plantSide=s,e.plantCooldown=sk.gap;let c=a.x+t.rx*s*sk.reachSide+t.fx*sk.reachAhead,l=a.z+t.rz*s*sk.reachSide+t.fz*sk.reachAhead,u=e.pool.emit(`polePlant`);u.side=s,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=Math.min(1,.45+r/22),u.powder=a.surface.id===`powder`}function mk(e,t,n,r){let i=e.state,a=Math.min(1,Math.abs(i.edgeAngle));i.turnLead=YC(i.turnLead,Math.sign(i.edgeAngle)*a,7.5,r),i.insideUnweight=YC(i.insideUnweight,qC(i.edgeAngle*Math.min(1,.25+n/12),-1,1),10,r),e.scissorTarget*=Math.exp(-r*2.6),i.scissorSpread=YC(i.scissorSpread,e.scissorTarget,14,r);let o=1-JC(n,ck.from,ck.to);o>ck.mask&&Math.abs(t.steer)>ck.steer?(e.stepPhase+=r*ck.rate,i.stepBounce=Math.abs(Math.sin(e.stepPhase))*o):i.stepBounce*=Math.exp(-r*ck.decay)}function hk(e,t){let n=e.state;if(n.pitchContact=0,n.rollContact=0,t<=lk.minSpeed)return;let r=n.surface.id,i=Math.sin(n.yaw),a=-Math.cos(n.yaw);if(r===`powder`&&n.foreAft>.5)n.pitchContact=(e.terrainData.sampleHeight(n.x+i*lk.tip,n.z+a*lk.tip)-e.terrainData.sampleHeight(n.x-i*lk.tail,n.z-a*lk.tail))/(lk.tip+lk.tail);else if(r===`ice`||r===`crust`){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);n.rollContact=(e.terrainData.sampleHeight(n.x+t*lk.side,n.z+r*lk.side)-e.terrainData.sampleHeight(n.x-t*lk.side,n.z-r*lk.side))/(2*lk.side)}}function gk(e,t,n){let r=e.state;if(e.poling.active)return`POLE`;if(n.brake>0)return r.speed>1.2?`SKID`:`HOLD`;let i=r.isSwitch?-t.cosFall:t.cosFall;return t.hasSlope&&r.slopeDeg>3.5&&i<-.25&&r.speed>.6?`UPHILL`:r.washOut>.28||r.sideslip>.26&&e.edgeBite<.35?`SLIP`:e.cleanCarve>.32&&Math.abs(r.edgeAngle)>.26&&r.speed>4?`CARVE`:Math.abs(r.slipAngle)>.34&&r.speed>3.5?`SKID`:r.slopeDeg<4.5&&r.speed<.8?`FLAT`:`GLIDE`}function _k(e,t,n,r,i){let a=e.state,o=e.frame,s=tE(e.gear);e.model=s,lE(o,n),uE(o,a.yaw),a.fallAngleDeg=o.fallAngle*rk;let c=KC(a.vx,a.vy,a.vz);hk(e,c);let l=kD(e,o,t,c,r,i);dk(e,t,i),fk(e,c,i),YE(e,s,o,t,c,i),mk(e,t,c,i),pk(e,o,t,c,i);let u=Bw[n.surface.id];eD(e,s,o,t,u,c,i),DO(e,o,t,u,l,i),a.stanceMode=gk(e,o,t);let d=a.x+a.vx*i,f=a.z+a.vz*i,p=e.terrainData.sampleHeight(d,f);nk(e,o,t,d,f,p,i)||(a.x=d,a.z=f,a.y=p,KD(e,n,t,Vw(n.surface.id),i),zw(e,i))}var vk={yaw:82*HC,minPitch:-38*HC,maxPitch:46*HC},yk={yaw:58*HC,minPitch:-42*HC,maxPitch:42*HC},bk=118*HC,xk=72*HC;function Sk(e,t){let n=t===`chesty`?yk:vk,r=t!==`chesty`&&e.isSwitch&&e.grounded?bk:n.yaw;return{maxYaw:e.grounded?r:Math.min(r,xk),minPitch:n.minPitch,maxPitch:n.maxPitch}}function Ck(e,t){let n=Sk(e.state,t);e.lookYawOff=qC(XC(e.lookYawOff),-n.maxYaw,n.maxYaw),e.lookPitchOff=qC(e.lookPitchOff,n.minPitch,n.maxPitch)}function wk(e,t,n){if(e.state.crashed)return;let r=Sk(e.state,e.camMode);e.lookYawOff=qC(e.lookYawOff+t,-r.maxYaw,r.maxYaw),e.lookPitchOff=qC(e.lookPitchOff+n,r.minPitch,r.maxPitch)}var Tk=1.35,Ek=6.2,Dk=9.5,Ok=.005,kk=.5;function Ak(){return{steer:0,fore:0,cork:0,brake:0,jump:!1,grab:!1,poleL:!1,poleR:!1,poleF:!1}}var jk=(e,t,n)=>e.has(t)||e.has(n)?1:0;function Mk(e,t){let n=jk(e.keys,`KeyD`,`ArrowRight`)-jk(e.keys,`KeyA`,`ArrowLeft`);return e.smoothCarve?(e.smoothKeySteer=YC(e.smoothKeySteer,n,n===0?Dk:Ek,t),n===0&&Math.abs(e.smoothKeySteer)<Ok&&(e.smoothKeySteer=0),e.smoothKeySteer):(e.smoothKeySteer=n,n)}function Nk(e,t,n){let{keys:r}=e,i=(e.touchSteer||0)+(e.tiltSteer||0);n.steer=qC(Mk(e,t)+e.mouseSteer+(e.gamepadSteer||0)+i,-1.35,Tk),n.fore=qC(jk(r,`KeyW`,`ArrowUp`)-jk(r,`KeyS`,`ArrowDown`)+(e.gamepadFore||0)+(e.touchFore||0),-1,1),n.cork=qC(+!!r.has(`KeyE`)-!!r.has(`KeyQ`)+(e.gamepadCork||0),-1,1),n.brake=Math.min(1,Math.max(jk(r,`ShiftLeft`,`ShiftRight`),e.gamepadBrake||0,e.touchBrake||0,+!!e.touchBrakeHeld)),n.jump=r.has(`Space`)||e.jumpHeld||!!e.gamepadJump,n.grab=r.has(`KeyF`)||e.grabHeld||!!e.gamepadGrab,n.poleL=r.has(`KeyQ`)||e.gamepadCork<-.5,n.poleR=r.has(`KeyE`)||e.gamepadCork>kk,n.poleF=n.grab||e.touchPoleHeld}var Pk=30,Fk=3600,Ik=`x.y.z.terrainY.yaw.edgeAngle.crouch.foreAft.slipAngle.turnLead.shiftyAngle.landImpact.grabbing.speed.grounded.crashed.isSwitch.slopeDeg.sprayRate.polePlantL.polePlantR.skatePhase.skatePush.insideUnweight.scissorSpread.bowWave.edgeDeg.fallAngleDeg.stanceMode`.split(`.`),Lk=.5;function Rk(){let e={t:Lk,nx:Lk,ny:Lk,nz:Lk,qx:Lk,qy:Lk,qz:Lk,qw:Lk,surfId:``};for(let t=0;t<Ik.length;t++)e[Ik[t]]=Lk;return e}var zk=class{constructor(e){this.frames=e,this.spare=Array.from({length:Fk},Rk),this.accum=0}reset(){for(let e=0;e<this.frames.length;e++)this.spare.push(this.frames[e]);this.frames.length=0,this.accum=0}takeFrame(){let{frames:e}=this;if(e.length<Fk){let t=this.spare.pop();return e.push(t),t}let t=e[0];return e.copyWithin(0,1),e[3599]=t,t}write(e,t){let n=this.takeFrame();n.t=t;for(let t=0;t<Ik.length;t++)n[Ik[t]]=e[Ik[t]];n.nx=e.normal.x,n.ny=e.normal.y,n.nz=e.normal.z,n.qx=e.quat.x,n.qy=e.quat.y,n.qz=e.quat.z,n.qw=e.quat.w,n.surfId=e.surface.id}tick(e,t,n){this.accum+=n,this.accum<1/Pk||(this.accum-=1/Pk,this.write(e,t))}},Bk=5,Vk=.025;function Hk(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:0,yaw:0,edgeAngle:0,edgeDeg:0,crouch:0,popCharge:0,foreAft:0,slipAngle:0,turnLead:0,shiftyAngle:0,isSwitch:!1,grounded:!0,crashed:!1,crashTimer:0,crashReason:``,grabbing:!1,airTime:0,peakAirHeight:0,launchY:0,airPitch:0,airYaw:0,airRoll:0,angPitch:0,angYaw:0,angRoll:0,grabDuration:0,surface:tn.POWDER,slopeDeg:0,terrainY:0,normal:new G(0,1,0),quat:new z,bodyQuat:new z,prevLeftSki:null,prevRightSki:null,rollContact:0,pitchContact:0,startElev:0,verticalDropped:0,maxSpeedKmh:0,lastTrickText:``,lastTrickTime:-99,lastLandingQuality:``,faceShotIntensity:0,camShake:0,landImpact:0,sluffTrigger:0,sprayRate:0,breathing:0,polePlantL:0,polePlantR:0,skatePhase:0,skatePush:0,insideUnweight:0,scissorSpread:0,bowWave:0,fallAngleDeg:0,uphillEdge:0,sideslip:0,washOut:0,carveLoadG:1,stanceMode:`FLAT`,poleStrokePulse:0,stepBounce:0,plow:0,boardEdge:0,carveRadiusM:0}}function Uk(e){e.isSwitch=!1,e.edgeAngle=0,e.edgeDeg=0,e.crouch=0,e.polePlantL=0,e.polePlantR=0,e.skatePush=0,e.insideUnweight=0,e.scissorSpread=0,e.bowWave=0,e.sideslip=0,e.washOut=0,e.carveLoadG=1,e.poleStrokePulse=0,e.stepBounce=0,e.landImpact=0,e.plow=0,e.boardEdge=0,e.carveRadiusM=0,e.angPitch=0,e.angYaw=0,e.angRoll=0,e.airPitch=0,e.airYaw=0,e.airRoll=0,e.prevLeftSki=null,e.prevRightSki=null}function Wk(e,t,n,r,i){Uk(e),e.x=n,e.z=r,e.y=t.y,e.terrainY=t.y,e.yaw=i,e.vx=0,e.vy=0,e.vz=0,e.speed=0,e.popCharge=0,e.foreAft=0,e.slipAngle=0,e.turnLead=0,e.shiftyAngle=0,e.grounded=!0,e.crashed=!1,e.crashTimer=0,e.crashReason=``,e.grabbing=!1,e.airTime=0,e.peakAirHeight=0,e.grabDuration=0,e.surface=t.surface,e.slopeDeg=t.slopeDeg,e.normal.set(t.nx,t.ny,t.nz),e.startElev=t.y,e.verticalDropped=0,e.maxSpeedKmh=0,e.faceShotIntensity=0,e.camShake=0,e.sluffTrigger=0,e.sprayRate=0,e.breathing=0,e.skatePhase=0,e.uphillEdge=0,e.lastTrickText=``,e.rollContact=0,e.pitchContact=0,e.stanceMode=t.slopeDeg<Bk?`FLAT`:`GLIDE`,e.fallAngleDeg=GC(t.gx,t.gz)>Vk?pe.radToDeg(XC(Math.atan2(-t.gx,t.gz)-i)):0}var Gk={stiffness:29,damping:9.2,min:-.05,max:.44},Kk={stiffness:36,damping:10.4,min:-.26,max:.14},qk={stiffness:42,damping:10,min:-.24,max:.24},Jk=.28,Yk=4e-4,Xk=.002;function Zk(){return{disp:0,vel:0,pitch:0,pitchVel:0,roll:0,rollVel:0,poleBob:0}}function Qk(e){e.disp=0,e.vel=0,e.pitch=0,e.pitchVel=0,e.roll=0,e.rollVel=0,e.poleBob=0}function $k(e,t){return e.vel+=(-Gk.stiffness*e.disp-Gk.damping*e.vel)*t,e.disp=qC(e.disp+e.vel*t,Gk.min,Gk.max),Math.abs(e.disp)<Yk&&Math.abs(e.vel)<Xk&&(e.disp=0,e.vel=0),e.pitchVel+=(-Kk.stiffness*e.pitch-Kk.damping*e.pitchVel)*t,e.pitch=qC(e.pitch+e.pitchVel*t,Kk.min,Kk.max),e.rollVel+=(-qk.stiffness*e.roll-qk.damping*e.rollVel)*t,e.roll=qC(e.roll+e.rollVel*t,qk.min,qk.max),qC(Math.max(0,e.disp)/Jk,0,1)}var eA=-.14,tA=Qt,nA=-.25,rA=16,iA={face:2.4,shake:3.2,sluff:1.5},aA={minRate:7.2,share:13.5,lookDecay:12,hopDecay:3.85,rest:5e-4},oA=.45,sA={hardKmh:32,up:.16,down:.055},cA=.1,lA=.08,uA=5369127,dA=.25,fA=()=>({y:0,rawY:0,nx:0,ny:1,nz:0,gx:0,gz:0,slopeRad:0,slopeDeg:0,ao:0,powder:0,curv:0,surface:null}),pA=class{constructor(e,t=[],n=[]){this.terrainData=e,this.colliders=t,this.colliderGrid=new Ka(t),this.kickers=n,this.gear={isBoard:!1,grip:1,glide:1,float:1,turn:1,pop:1,trackSep:.31,trackWidth:1},this.model=$T,this.state=Hk(),this.avalanche=hw(),this.avalanchesEnabled=!0,this.events=[],this.pool=new XT(this.events),this.replayFrames=[],this.recorder=new zk(this.replayFrames),this.camMode=`gopro`,this.lookYawOff=0,this.lookPitchOff=0,this.cameraCut=!0,this.initInputs(),this.initWorkspace(),this.resetInternals()}initInputs(){this.keys=new Set,this.mouseSteer=0,this.gamepadSteer=0,this.gamepadFore=0,this.gamepadBrake=0,this.gamepadCork=0,this.gamepadJump=!1,this.gamepadGrab=!1,this.touchSteer=0,this.touchFore=0,this.smoothCarve=!1,this.smoothKeySteer=0,this.headSteerEnabled=!1,this.freeLookHeld=!1,this.grabHeld=!1,this.touchPoleHeld=!1,this.jumpHeld=!1,this.prevJumpHeld=!1,this.input=Ak()}initWorkspace(){this.frame=cE(),this.strokeFrame=cE(),this.sample=fA(),this.airSample=fA(),this.strokeSample=fA(),this.slabSample=fA(),this.suspension=Zk(),this.poling=xD(),this.switchSpin={left:0,dir:1,hop:0},this.whoosh=UT(),this.trackBuffers=UD(),this._smoothNormal=new G(0,1,0),this.airBodyQuat=new z,this.landingFromQuat=new z,this.upAxis=new G(0,1,0)}resetInternals(){this.rebound=0,this.holdEdge=0,this.brakeSide=0,this.wasBraking=!1,this.plowLatched=!1,this.washTarget=0,this.carveAccel=0,this.edgeBite=0,this.cleanCarve=0,this.scissorTarget=0,this.stepPhase=0,this.prevCrouch=0,this.creakCooldown=0,this.plantCooldown=0,this.plantSide=0,this.kickerCooldown=0,this.sprayAccum=0,this.sluffAccum=0,this.slabStress=0,this.airPitchHoldMask=!1,this.landingBlend=0,this.smoothKeySteer=0,this.fxSeed=uA,this.switchSpin.left=0,this.switchSpin.dir=1,this.switchSpin.hop=0,Qk(this.suspension),SD(this.poling),WT(this.whoosh)}get _landDisp(){return this.suspension.disp}get _switchSpinRem(){return this.switchSpin.left}_updateGroundedQuaternion(e=0){zw(this,e)}spawn(e){let t=this.terrainData.sampleTerrain(e.x,e.z),n=this.state;Wk(n,t,e.x,e.z,e.yaw),this._smoothNormal.set(t.nx,t.ny,t.nz),this.lookYawOff=0,this.lookPitchOff=eA,this.resetInternals(),this.airBodyQuat.setFromAxisAngle(this.upAxis,-n.yaw),n.bodyQuat.copy(this.airBodyQuat),zw(this),gw(this.avalanche),this.recorder.reset(),this.events.length=0,this.cameraCut=!0}resetAvalanche(){gw(this.avalanche)}setAvalanchesEnabled(e){if(this.avalanchesEnabled=!!e,!this.avalanchesEnabled){if(this.avalanche.active){this.state.camShake=0;for(let e=this.events.length-1;e>=0;e--)this.events[e].type===`avalancheStart`&&this.events.splice(e,1)}gw(this.avalanche)}}triggerAvalanche(e=-22,t=30,n=!1){return _w(this,e,t,n)}triggerPoleStroke(e=0,t=0,n=1){return TD(this,e,t,n)}standUpHere(){let e=this.state,t=this.terrainData.sampleTerrain(e.x,e.z);e.y=t.y,e.vx*=cA,e.vy=0,e.vz*=cA,e.crashed=!1,e.crashTimer=0,e.grounded=!0,Uk(e),this.rebound=0,this.scissorTarget=0,this.landingBlend=0,this.switchSpin.left=0,this.switchSpin.hop=0,this.poling.timer=0,this.poling.impulse=0,Qk(this.suspension),GC(t.gx,t.gz)>lA&&(e.yaw=Math.atan2(-t.gx,t.gz)),this.lookYawOff=0,this.lookPitchOff=eA,zw(this),this.cameraCut=!0}toggleSwitch(e=0,t=!1){let n=this.state;if(!n.grounded||n.crashed)return!1;n.isSwitch=!n.isSwitch;let r=this.switchSpin;if(t){let e=r.left>.001?r.dir*r.left:0;return n.yaw=XC(n.yaw+Math.PI-e),r.left=0,r.hop=0,this.lookYawOff=0,this.landingBlend=0,this.cameraCut=!0,zw(this),!0}return r.left>.01?(r.left=Math.PI-r.left,r.dir=-r.dir):(r.left=Math.PI,r.dir=Math.abs(n.edgeAngle)>.08?Math.sign(n.edgeAngle):1),r.hop=1,this.suspension.vel=Math.max(this.suspension.vel,oA),!0}getLookBounds(e=this.camMode){return Sk(this.state,e)}setCamMode(e){this.camMode=e||`gopro`,Ck(this,this.camMode)}clampLookOffsets(e=this.camMode){Ck(this,e)}addHeadLookDelta(e,t){wk(this,e,t)}stepSwitchSpin(e){let t=this.state,n=this.switchSpin;if(n.left>aA.rest&&t.grounded&&!t.crashed){let r=Math.min(n.left,Math.max(e*aA.minRate,n.left*Math.min(1,e*aA.share)));t.yaw=XC(t.yaw+n.dir*r),n.left=Math.max(0,n.left-r),this.lookYawOff*=Math.exp(-e*aA.lookDecay)}else(!t.grounded||t.crashed)&&(n.left=0);n.hop>0&&(n.hop=Math.max(0,n.hop-e*aA.hopDecay))}sampleUnderRider(e){let t=this.state,n=this.terrainData.sampleTerrainInto(t.x,t.z,this.sample);return t.terrainY=n.y,t.surface=n.surface,t.slopeDeg=n.slopeDeg,t.normal.set(n.nx,n.ny,n.nz),this._smoothNormal.lerp(t.normal,Math.min(1,e*rA)).normalize(),n}decayEffects(e){let t=this.state;t.faceShotIntensity=Math.max(0,t.faceShotIntensity-e*iA.face),t.camShake=Math.max(0,t.camShake-e*iA.shake),t.sluffTrigger=Math.max(0,t.sluffTrigger-e*iA.sluff),t.landImpact=$k(this.suspension,e)}keepOnMap(){let e=this.state;Math.abs(e.x)<=tA&&Math.abs(e.z)<=tA||(e.x=qC(e.x,-tA,tA),e.z=qC(e.z,-tA,tA),e.vx*=nA,e.vz*=nA)}updateRunStats(e){let t=this.state;t.verticalDropped=Math.max(t.verticalDropped,t.startElev-t.y);let n=t.speed*3.6;n>t.maxSpeedKmh&&(t.maxSpeedKmh=n),t.breathing=n>sA.hardKmh?Math.min(1,t.breathing+e*sA.up):Math.max(0,t.breathing-e*sA.down)}step(e,t){let n=this.state,r=this.input;Nk(this,e,r),n.grabbing=r.grab,this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-e));let i=this.sampleUnderRider(e);Sw(this,e)&&Nw(this,`avalanche`,i.y,18,t),this.decayEffects(e),this.stepSwitchSpin(e),n.crashed?(Pw(this,e),this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump):(this.keepOnMap(),n.grounded?_k(this,r,i,t,e):PT(this,r,t,e),JT(this,t),this.updateRunStats(e),(n.speed>dA||!n.grounded||this.replayFrames.length>0)&&this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump)}};async function mA(){return pA}var hA=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,gA=new i(2,2),_A=new lt(-1,1,1,-1,0,1),vA=class{constructor({uniforms:e,fragmentShader:t}){this.uniforms=e,this.material=new w({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:hA,fragmentShader:t});let n=new Bt(gA,this.material);n.frustumCulled=!1,this.scene=new be,this.scene.add(n)}draw(e,t){e.setRenderTarget(t),e.render(this.scene,_A)}};function yA(e,t,n){let r=e.getContext(),i=Math.min(t,e.capabilities.maxSamples||0);if(i<=0)return 0;let a=r.createFramebuffer(),o=r.createRenderbuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.bindRenderbuffer(r.RENDERBUFFER,o);try{r.renderbufferStorageMultisample(r.RENDERBUFFER,i,n?r.RGBA16F:r.RGBA8,4,4),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,o),(r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE||r.getError()!==r.NO_ERROR)&&(i=0)}catch{i=0}return r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindRenderbuffer(r.RENDERBUFFER,null),r.deleteRenderbuffer(o),r.deleteFramebuffer(a),i}var bA=1.18,xA=2.2,SA=1.8,CA=`
  const float KERNEL_CENTER = 0.227027;
  const float KERNEL[4] = float[4](0.1945946, 0.1216216, 0.054054, 0.016216);
`,wA=`
  uniform sampler2D uScene;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${CA}

  vec3 highlight(vec2 uv) {
    vec3 c = texture2D(uScene, clamp(uv, 0.0, 1.0)).rgb;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    return c * max(0.0, lum - ${bA}) / (lum + 0.001);
  }

  void main() {
    vec3 sum = highlight(vUv) * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (highlight(vUv + offset) + highlight(vUv - offset)) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,TA=`
  uniform sampler2D uSource;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${CA}

  void main() {
    vec3 sum = texture2D(uSource, vUv).rgb * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (texture2D(uSource, clamp(vUv + offset, 0.0, 1.0)).rgb
        + texture2D(uSource, clamp(vUv - offset, 0.0, 1.0)).rgb) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,EA=class{constructor(e,t,n){let r=Math.max(1,e>>1),i=Math.max(1,t>>1);this.extractTarget=new it(r,i,n),this.blurTarget=new it(r,i,n),this.extract=new vA({uniforms:{uScene:{value:null},uStep:{value:new Pt}},fragmentShader:wA}),this.blur=new vA({uniforms:{uSource:{value:this.extractTarget.texture},uStep:{value:new Pt}},fragmentShader:TA}),this.setSteps(e,i)}get texture(){return this.blurTarget.texture}setSteps(e,t){this.extract.uniforms.uStep.value.set(xA/e,0),this.blur.uniforms.uStep.value.set(0,SA/t)}resize(e,t){let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.extractTarget.setSize(n,r),this.blurTarget.setSize(n,r),this.setSteps(e,r)}render(e,t){this.extract.uniforms.uScene.value=t,this.extract.draw(e,this.extractTarget),this.blur.uniforms.uSource.value=this.extractTarget.texture,this.blur.draw(e,this.blurTarget)}},DA=`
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
`;function OA(e,t){let n=new vA({uniforms:{uScene:{value:null},uBloom:{value:null},uShafts:{value:null},uHasShafts:{value:0},uSharpen:{value:0},uEdgeAA:{value:1},uTexel:{value:new Pt(1/e,1/t)},uExposure:{value:.72},uBloomStrength:{value:.24},uBarrel:{value:.055},uSpeedFactor:{value:0},uAngVel:{value:new Pt},uRollVel:{value:0},uHorizonUV:{value:new Pt(.5,.55)},uSunUV:{value:new Pt(.5,.8)},uSunVis:{value:0},uSunColor:{value:new j(1,1,1)},uFaceShot:{value:0},uLensWet:{value:0},uBreath:{value:0},uStormStreaks:{value:0},uAspect:{value:e/t},uTime:{value:0}},fragmentShader:DA});return O(n.material,`POST_LOW`),n}var kA=22,AA=`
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
    vec2 stride = toSun * (0.94 / float(${kA}));
    vec2 at = vUv + stride * marchJitter(gl_FragCoord.xy);
    vec3 warmSun = mix(uSunColor, vec3(1.0, 0.74, 0.36), 0.32);
    vec3 gathered = vec3(0.0);
    float weight = 1.0;
    for (int i = 0; i < ${kA}; i++) {
      gathered += skyEmission(at, scale, warmSun) * weight;
      weight *= 0.942;
      at += stride;
    }
    float falloff = exp(-sunDistance * 1.12) * (1.0 - smoothstep(0.04, 1.24, sunDistance));
    gl_FragColor = vec4(gathered / float(${kA}) * uIntensity * onScreen * falloff, 1.0);
  }
`,jA=class{constructor(e,t,n){this.target=new it(Math.max(1,e>>1),Math.max(1,t>>1),n),this.pass=new vA({uniforms:{uScene:{value:null},uSunUV:{value:new Pt(.5,.8)},uSunColor:{value:new j(1,1,1)},uIntensity:{value:0},uAspect:{value:e/t}},fragmentShader:AA})}get texture(){return this.target.texture}resize(e,t){this.target.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.pass.uniforms.uAspect.value=e/t}render(e,t,n,r,i,a){let o=this.pass.uniforms;o.uScene.value=t,n&&o.uSunUV.value.set(n.x,n.y),r&&o.uSunColor.value.copy(r),o.uIntensity.value=i*a,this.pass.draw(e,this.target)}},MA=4,NA=.22,PA=.55,FA=.055,IA=.005,LA=class{constructor(e,n,r){this.renderer=e,this.width=Math.max(1,n),this.height=Math.max(1,r);let i=e.getContext();this.isHDR=!!(i.getExtension(`EXT_color_buffer_float`)||i.getExtension(`EXT_color_buffer_half_float`)),this.rtType=this.isHDR?Ue:t,this.maxHardwareSamples=yA(e,MA,this.isHDR),this.msaaSamples=this.maxHardwareSamples,this.sharpen=0,this.edgeAA=1;let a={type:this.rtType,format:ae,minFilter:Be,magFilter:Be,depthBuffer:!1,stencilBuffer:!1};this.sceneRT=new it(this.width,this.height,{...a,depthBuffer:!0,samples:this.msaaSamples}),this.bloom=new EA(this.width,this.height,a),this.shafts=new jA(this.width,this.height,a),this.composite=OA(this.width,this.height)}setMSAA(e){let t=Math.max(0,Math.min(this.maxHardwareSamples,e|0));t!==this.msaaSamples&&(this.msaaSamples=t,this.sceneRT.samples=t,this.sceneRT.dispose())}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.sceneRT.setSize(this.width,this.height),this.bloom.resize(this.width,this.height),this.shafts.resize(this.width,this.height);let n=this.composite.uniforms;n.uTexel.value.set(1/this.width,1/this.height),n.uAspect.value=this.width/this.height}render(e,t,n){let{renderer:r}=this;r.setRenderTarget(this.sceneRT),r.render(e,t);let i=n.bloomStrength??NA,a=!n.skipBloom&&i>IA;a&&this.bloom.render(r,this.sceneRT.texture);let o=n.godRayVis??0,s=n.godRayStrength??PA,c=!n.skipGodRays&&o>IA&&s>IA;c&&this.shafts.render(r,this.sceneRT.texture,n.sunUV,n.sunColor,o,s),this.applyCompositeUniforms(n,a?i:0,c),this.composite.draw(r,null)}applyCompositeUniforms(e,t,n){let r=this.composite.uniforms;r.uScene.value=this.sceneRT.texture,r.uBloom.value=this.bloom.texture,r.uShafts.value=this.shafts.texture,r.uHasShafts.value=+!!n,r.uSharpen.value=this.sharpen,r.uEdgeAA.value=this.edgeAA,r.uExposure.value=e.exposure,r.uBloomStrength.value=t,r.uBarrel.value=e.barrel??FA;let i=!e.disableMotionBlur;r.uSpeedFactor.value=i?e.speedFactor??0:0,i&&e.angVel?r.uAngVel.value.set(e.angVel.x,e.angVel.y):r.uAngVel.value.set(0,0),r.uRollVel.value=i?e.rollVel??0:0,e.horizonUV?r.uHorizonUV.value.set(e.horizonUV.x,e.horizonUV.y):r.uHorizonUV.value.set(.5,.55),e.sunUV&&r.uSunUV.value.set(e.sunUV.x,e.sunUV.y),e.sunColor&&r.uSunColor.value.copy(e.sunColor),r.uSunVis.value=e.sunVis??0,r.uFaceShot.value=e.faceShot??0,r.uLensWet.value=e.lensWet??0,r.uBreath.value=e.breath??0,r.uStormStreaks.value=e.stormStreaks??0,r.uTime.value=e.time??0}},RA=1024,zA=5,BA=256,VA=6,HA=32,UA={torso:[0,0,.5,.5],sleeveL:[.5,0,.75,.5],sleeveR:[.75,0,1,.5],legL:[0,.5,.25,1],legR:[.25,.5,.5,1],hips:[.5,.5,1,.75],hood:[.5,.75,1,1]};function WA(e,t){let n=t[0]*RA,r=(t[2]-t[0])*RA,i=(t[3]-t[1])*RA,a=RA-t[3]*RA;return{x:n,y:a,w:r,h:i,u:e=>n+e*r,v:e=>a+(1-e)*i}}var GA=(e,t,n,r,i)=>{e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};function KA(e,t,n,r,i,a,o,s,c){e.lineCap=`round`;for(let l=3;l>=1;l--)e.strokeStyle=`rgba(255,255,255,${c*.26/l})`,e.lineWidth=s*l,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(r,i,a,o),e.stroke();e.strokeStyle=`rgba(0,0,0,${c*.3})`,e.lineWidth=s*.6,e.beginPath(),e.moveTo(t+s,n+s),e.quadraticCurveTo(r+s,i+s,a+s,o+s),e.stroke()}function qA(e,t,n,r,i,a,o=2.4){e.strokeStyle=`rgba(0,0,255,0.8)`,e.lineWidth=o,GA(e,n,r,i,a),t.strokeStyle=`rgba(0,0,0,0.75)`,t.lineWidth=o+1,GA(t,n,r,i,a);let s=Math.hypot(i-n,a-r)||1,c=(a-r)/s*zA,l=-(i-n)/s*zA;t.setLineDash([4,3]),t.strokeStyle=`rgba(255,255,255,0.8)`,t.lineWidth=1.6,GA(t,n+c,r+l,i+c,a+l),t.setLineDash([]),e.setLineDash([4,3]),e.strokeStyle=`rgba(0,0,255,0.3)`,e.lineWidth=1.2,GA(e,n+c,r+l,i+c,a+l),e.setLineDash([])}function JA(e,t,n,r,i,a,o,s){let c=n,l=r;for(let u=1;u<=14;u++){let d=u/14,f=(1-d)*(1-d)*n+2*d*(1-d)*i+d*d*o,p=(1-d)*(1-d)*r+2*d*(1-d)*a+d*d*s;qA(e,t,c,l,f,p,2),c=f,l=p}}function YA(e,t,n,r,i){e.fillStyle=`rgb(255,255,0)`,e.fillRect(t,n,r,i)}function XA(e,t){let n=WA(e,UA.torso);YA(e,n.x,n.v(.86),n.w,n.v(1)-n.v(.86)+40),qA(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86)),qA(e,t,n.x,n.v(.09),n.x+n.w,n.v(.09),3);for(let r of[.25,.75])qA(e,t,n.u(r),n.v(0),n.u(r),n.v(.86));let r=n.u(.5);e.fillStyle=`rgba(0,255,190,1)`,e.fillRect(r-5,n.v(1),10,n.h),t.fillStyle=`rgb(180,180,180)`,t.fillRect(r-9,n.v(1),18,n.h);for(let e=n.v(1);e<n.v(0);e+=5)t.fillStyle=`rgb(90,90,90)`,t.fillRect(r-3,e,6,2);qA(e,t,r-15,n.v(1),r-15,n.v(0));for(let[r,i,a,o]of[[.385,.68,62,-.3],[.615,.68,62,.3],[.36,.28,92,.55],[.64,.28,92,-.55]]){let s=n.u(r),c=n.v(i),l=Math.sin(o)*a,u=Math.cos(o)*a;e.strokeStyle=`rgba(0,255,190,1)`,e.lineWidth=6,GA(e,s-l/2,c-u/2,s+l/2,c+u/2),t.strokeStyle=`rgb(210,210,210)`,t.lineWidth=11,GA(t,s-l/2,c-u/2,s+l/2,c+u/2)}e.fillStyle=`rgb(255,255,0)`,e.fillRect(n.u(0),n.v(.645),n.u(.09)-n.u(0),12),e.fillRect(n.u(.91),n.v(.645),n.u(1)-n.u(.91),12),JA(e,t,n.u(.02),n.v(.74),n.u(.14),n.v(.68),n.u(.235),n.v(.8)),JA(e,t,n.u(.98),n.v(.74),n.u(.86),n.v(.68),n.u(.765),n.v(.8));for(let[r,i]of[[.19,.17],[.31,.33],[.69,.67],[.81,.83]])JA(e,t,n.u(r),n.v(.8),n.u((r+i)/2+(r<.5?.012:-.012)),n.v(.42),n.u(i),n.v(.09));JA(e,t,n.u(.36),n.v(.86),n.u(.42),n.v(.76),n.u(.47),n.v(.74)),JA(e,t,n.u(.64),n.v(.86),n.u(.58),n.v(.76),n.u(.53),n.v(.74));for(let e=0;e<16;e++){let r=e/16+.02;KA(t,n.u(r),n.v(.42+e%3*.03),n.u(r+.03),n.v(.33),n.u(r+.015),n.v(.2),5,.75)}for(let e of[.2,.3,.7,.8])KA(t,n.u(e),n.v(.78),n.u(e+(e<.5?.05:-.05)),n.v(.7),n.u(e+(e<.5?.09:-.09)),n.v(.56),6,.8)}function ZA(e,t,n){let r=WA(e,n);qA(e,t,r.x,r.v(.84),r.x+r.w,r.v(.84)),qA(e,t,r.u(.5),r.v(.84),r.u(.5),r.v(0)),YA(e,r.x,r.v(.075),r.w,r.v(0)-r.v(.075)),qA(e,t,r.x,r.v(.075),r.x+r.w,r.v(.075));for(let n of[.47,.52,.57])JA(e,t,r.u(.28),r.v(n),r.u(.14),r.v(n+.012),r.u(.02),r.v(n-.008));qA(e,t,r.u(.3),r.v(.84),r.u(.42),r.v(.6));for(let e=0;e<5;e++){let n=.4+e*.045;KA(t,r.u(.08),r.v(n),r.u(.5),r.v(n+.05-e*.015),r.u(.92),r.v(n-.015),5,.95)}for(let e=0;e<3;e++)KA(t,r.u(.2),r.v(.74-e*.05),r.u(.5),r.v(.7-e*.05),r.u(.8),r.v(.76-e*.05),4,.5)}function QA(e,t,n,r){let i=WA(e,n),a=r?.75:.25;qA(e,t,i.u(a),i.v(1),i.u(a),i.v(0)),qA(e,t,i.u(r?.25:.75),i.v(.95),i.u(r?.25:.75),i.v(0));let o=i.u(a)-40,s=i.v(.82);t.strokeStyle=`rgb(205,205,205)`,t.lineWidth=4,t.strokeRect(o,s,80,92),t.fillStyle=`rgb(190,190,190)`,t.fillRect(o-3,s-3,86,22),e.strokeStyle=`rgba(0,0,255,0.7)`,e.lineWidth=2,e.strokeRect(o,s,80,92),e.strokeRect(o-3,s-3,86,22);let c=i.u(r?0:.5);e.strokeStyle=`rgba(0,0,255,0.65)`,e.lineWidth=2.5,e.beginPath(),e.ellipse(c+(r?i.w*.5:0),i.v(.46),i.w*.24,i.h*.1,0,0,Math.PI*2),e.stroke(),YA(e,i.x,i.v(.075),i.w,i.v(0)-i.v(.075)),qA(e,t,i.x,i.v(.075),i.x+i.w,i.v(.075));for(let n of[.56,.6,.35,.31])JA(e,t,i.u(.34),i.v(n),i.u(.5),i.v(n+(n>.45?-.018:.018)),i.u(.66),i.v(n));JA(e,t,i.u(.02),i.v(.9),i.u(.14),i.v(.86),i.u(.3),i.v(.94));for(let e=0;e<6;e++){let n=.36+e*.045;KA(t,i.u(.1),i.v(n),i.u(.5),i.v(n+.04-e*.012),i.u(.9),i.v(n-.02),5,.85)}for(let e=0;e<5;e++)KA(t,i.u(.08+e*.2),i.v(.2),i.u(.14+e*.2),i.v(.14),i.u(.05+e*.2),i.v(.08),5,.65)}function $A(e,t){let n=WA(e,UA.hips);qA(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86),3);for(let e=.04;e<1;e+=.125)t.fillStyle=`rgb(200,200,200)`,t.fillRect(n.u(e),n.v(1),10,n.v(.86)-n.v(1));for(let e=0;e<12;e++){let r=e/12+.03;KA(t,n.u(r),n.v(.5),n.u(r+.02),n.v(.3),n.u(r-.01),n.v(.05),5,.6)}}function ej(e,t){let n=WA(e,UA.hood);YA(e,n.x,n.v(1),n.w,n.v(.8)-n.v(1)),qA(e,t,n.x,n.v(.8),n.x+n.w,n.v(.8));for(let e=0;e<7;e++)KA(t,n.u(.06+e*.13),n.v(.7),n.u(.1+e*.13),n.v(.4),n.u(.03+e*.13),n.v(.08),7,.8)}function tj(e){e.globalAlpha=.09,e.fillStyle=`#000`;for(let t=0;t<RA;t+=10)e.fillRect(t,0,1.5,RA),e.fillRect(0,t,RA,1.5);e.globalAlpha=1}function nj(e){let t=document.createElement(`canvas`);t.width=t.height=BA;let n=t.getContext(`2d`),r=n.createImageData(BA,BA),i=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};for(let e=0;e<BA;e++)for(let t=0;t<BA;t++){let n=.5+.5*Math.sin((t+e)/VA*Math.PI*2),a=t%HA<2||e%HA<2,o=a?1:.28+n*.34+i(t,e)*.1,s=a?.78:.42+n*.2+i(e,t)*.14,c=(e*BA+t)*4;r.data[c]=o*255,r.data[c+1]=s*255,r.data[c+2]=0,r.data[c+3]=255}n.putImageData(r,0,0);let a=new ve(t);return a.colorSpace=``,a.wrapS=a.wrapT=Jt,a.anisotropy=e,a}function rj(e=4){let t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=t.height=RA,n.width=n.height=RA;let r=t.getContext(`2d`),i=n.getContext(`2d`);r.fillStyle=`rgb(255,0,0)`,r.fillRect(0,0,RA,RA),i.fillStyle=`rgb(128,128,128)`,i.fillRect(0,0,RA,RA),tj(i),XA(r,i),ZA(r,i,UA.sleeveL),ZA(r,i,UA.sleeveR),QA(r,i,UA.legL,!1),QA(r,i,UA.legR,!0),$A(r,i),ej(r,i);let a=t=>{let n=new ve(t);return n.colorSpace=``,n.anisotropy=e,n.generateMipmaps=!0,n.minFilter=Ut,n};return{mask:a(t),height:a(n),weave:nj(e)}}var ij={FIXED:0,JACKET:1,PANTS:2,GLOVES:3,HELMET:4,LENS:5,POLE:6},aj={NONE:0,HEAD:1,CHEST:2,LEAD_ARM:3,UPPER_ARM:4},oj={fabric:[.82,.02],shell:[.46,.04],plastic:[.38,.03],rubber:[.86,0],leather:[.6,.02],metal:[.3,.8],lens:[.07,.78]},sj=new G,cj=new j,lj=class{constructor(){this.position=[],this.uv=[],this.color=[],this.pbr=[],this.slot=[],this.hide=[],this.skinIndex=[],this.skinWeight=[],this.index=[],this.count=0,this.style={color:16777215,finish:oj.fabric,slot:ij.FIXED,hide:aj.NONE},this.skin=()=>[0,1],this.matrix=null}paint(e){return this.style={...this.style,...e},this}bind(e){return this.skin=typeof e==`number`?()=>[e,1]:e,this}transform(e){return this.matrix=e,this}vertex(e,t,n,r=.5,i=.5){sj.set(e,t,n),this.matrix&&sj.applyMatrix4(this.matrix),this.position.push(sj.x,sj.y,sj.z),this.uv.push(r,i),cj.set(this.style.slot===ij.FIXED?this.style.color:16777215),this.color.push(cj.r,cj.g,cj.b),this.pbr.push(this.style.finish[0],this.style.finish[1]),this.slot.push(this.style.slot),this.hide.push(this.style.hide);let a=this.skin(sj.x,sj.y,sj.z),o=a.length>2?a[2]:a[0],s=a.length>2?a[3]:0;return this.skinIndex.push(a[0],o,0,0),this.skinWeight.push(a[1],s,0,0),this.count++}quad(e,t,n,r){this.index.push(e,t,r,t,n,r)}tube(e,{seg:t=12,capStart:n=!1,capEnd:r=!1,uvRect:i=null}={}){let a=this.count,o=e.length;for(let n=0;n<o;n++){let r=e[n],a=n/(o-1);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2,o=Math.cos(n),s=Math.sin(n),c=r.bulge?1+r.bulge(n):1,l=o*r.rx*c,u=s*r.rz*c,d=e/t;this.vertex(r.c[0]+r.ax[0]*l+r.az[0]*u,r.c[1]+r.ax[1]*l+r.az[1]*u,r.c[2]+r.ax[2]*l+r.az[2]*u,i?i[0]+(i[2]-i[0])*d:d,i?i[1]+(i[3]-i[1])*a:a)}}for(let e=0;e<o-1;e++)for(let n=0;n<t;n++){let r=a+e*(t+1)+n;this.quad(r,r+1,r+t+2,r+t+1)}return n&&this.cap(e[0],a,t,!0,i),r&&this.cap(e[o-1],a+(o-1)*(t+1),t,!1,i),this}cap(e,t,n,r,i){let a=i?(i[0]+i[2])/2:.5,o=i?r?i[1]:i[3]:.5,s=this.vertex(e.c[0],e.c[1],e.c[2],a,o);for(let e=0;e<n;e++)r?this.index.push(s,t+e+1,t+e):this.index.push(s,t+e,t+e+1)}sweep(e,t,n,r){let i=Math.abs(t[1])>.9?[1,0,0]:[0,1,0],a=new G(...t).normalize(),o=new G(...i).cross(a).normalize(),s=new G().crossVectors(a,o).normalize(),c=n.map(([t,n,r,i=0,c=0])=>({c:[e[0]+a.x*t+o.x*i+s.x*c,e[1]+a.y*t+o.y*i+s.y*c,e[2]+a.z*t+o.z*i+s.z*c],ax:o.toArray(),az:s.toArray(),rx:n,rz:r}));return this.tube(c,r)}block(e,t,n,r,i,a,o=0,s=0,l=0){let u=new c(e,t,n);return(o||s||l)&&u.rotateX(o).rotateY(s).rotateZ(l),u.translate(r,i,a),this.addGeometry(u),u.dispose(),this}addGeometry(e){let t=e.attributes.position,n=e.attributes.uv,r=this.count;for(let e=0;e<t.count;e++)this.vertex(t.getX(e),t.getY(e),t.getZ(e),n?n.getX(e):.5,n?n.getY(e):.5);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(r+e.index.getX(t));else for(let e=0;e<t.count;e++)this.index.push(r+e);return this}toGeometry(){let e=new T;return e.setAttribute(`position`,new rt(this.position,3)),e.setAttribute(`uv`,new rt(this.uv,2)),e.setAttribute(`color`,new rt(this.color,3)),e.setAttribute(`aPbr`,new rt(this.pbr,2)),e.setAttribute(`aSlot`,new rt(this.slot,1)),e.setAttribute(`aHide`,new rt(this.hide,1)),e.setAttribute(`skinIndex`,new ce(this.skinIndex,4)),e.setAttribute(`skinWeight`,new rt(this.skinWeight,4)),e.setIndex(this.index),e.computeVertexNormals(),uj(e),e}};function uj(e){let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let n=0;n<t.count;n++){let i=`${Math.round(t.getX(n)*2e4)}:${Math.round(t.getY(n)*2e4)}:${Math.round(t.getZ(n)*2e4)}:${e.attributes.aSlot.getX(n)}`;r.has(i)||r.set(i,[]),r.get(i).push(n)}for(let e of r.values()){if(e.length!==2)continue;let[t,r]=e,i=n.getX(t)+n.getX(r),a=n.getY(t)+n.getY(r),o=n.getZ(t)+n.getZ(r),s=Math.hypot(i,a,o)||1;s<1.5||(n.setXYZ(t,i/s,a/s,o/s),n.setXYZ(r,i/s,a/s,o/s))}}var dj=.192,fj=.27,pj=.05,mj=.028,hj=.145,gj=.044,_j=.086,vj=.078,yj=1.6,bj=2.6,xj=.012,Sj=e=>e<0?0:e>1?1:e;function Cj({waist:e,tip:t,tail:n,tipAt:r,tailAt:i,bootAt:a,tailCut:o=0}){return s=>{let c=Sj(s);if(c>=r){let e=(c-r)/(1-r);return Math.max(xj,t*(1-e**+bj)**.42)}if(c<=i){let e=(i-c)/i,t=Math.max(xj,n*o);return t+(n-t)*(1-e**+bj)**.42}return c>=a?e+(t-e)*((c-a)/(r-a))**+yj:e+(n-e)*((a-c)/(a-i))**+yj}}function wj({tipRise:e,tailRise:t,tipStart:n,tailStart:r,camber:i}){return a=>{let o=Sj(a);return(o>n?((o-n)/(1-n))**2.2*e:0)+(o<r?((r-o)/r)**2.1*t:0)+Math.sin(o*Math.PI)*i}}var Tj={allmountain:{tip:1.38,tail:1.22,tipAt:.85,tailAt:.12,bootAt:.44,tipRise:.09,tailRise:.04,tipStart:.74,tailStart:.16,camber:.007,tailCut:.2},carver:{tip:1.72,tail:1.5,tipAt:.88,tailAt:.08,bootAt:.44,tipRise:.06,tailRise:.018,tipStart:.82,tailStart:.09,camber:.011,tailCut:.55},racer:{tip:1.6,tail:1.38,tipAt:.9,tailAt:.05,bootAt:.43,tipRise:.055,tailRise:.012,tipStart:.85,tailStart:.06,camber:.013,tailCut:.82},freeride:{tip:1.2,tail:1.1,tipAt:.8,tailAt:.16,bootAt:.45,tipRise:.13,tailRise:.07,tipStart:.62,tailStart:.24,camber:.003,tailCut:.2},park:{tip:1.32,tail:1.3,tipAt:.84,tailAt:.16,bootAt:.48,tipRise:.095,tailRise:.088,tipStart:.74,tailStart:.26,camber:.005,tailCut:.2}},Ej={freestyle:{nose:1.17,tail:1.17,noseAt:.87,tailAt:.13,rise:.062,tailRise:.062,camber:.004},allround:{nose:1.19,tail:1.15,noseAt:.88,tailAt:.12,rise:.07,tailRise:.05,camber:.006},carve:{nose:1.14,tail:1.11,noseAt:.9,tailAt:.09,rise:.052,tailRise:.03,camber:.009},powder:{nose:1.26,tail:1.06,noseAt:.84,tailAt:.09,rise:.11,tailRise:.028,camber:.002}};function Dj(e,t,n){return{length:t,bootAt:n,halfWidth:Cj(e),rise:wj(e),thickness:e=>.005+.015*Math.max(0,Math.sin(Sj(e)*Math.PI))**.8}}function Oj(e){let t=Tj[e.id]??Tj.allmountain,n=e.waistMm/2e3;return Dj({...t,waist:n,tip:n*t.tip,tail:n*t.tail},e.lengthCm/100,t.bootAt)}function kj(e){let t=Ej[e.id]??Ej.allround,n=e.waistMm/2e3*1.04;return Dj({waist:n,tip:n*t.nose,tail:n*t.tail,tipAt:t.noseAt,tailAt:t.tailAt,bootAt:.5,tipRise:t.rise,tailRise:t.tailRise,tipStart:t.noseAt-.03,tailStart:t.tailAt+.03,camber:t.camber,tailCut:.35},e.lengthCm/100,.5)}Cj({waist:gj,tip:_j,tail:vj,tipAt:.84,tailAt:.14,bootAt:.44,tailCut:.23});var $={PELVIS:0,SPINE:1,CHEST:2,NECK:3,HEAD:4,UPPER_ARM_L:5,FOREARM_L:6,HAND_L:7,UPPER_ARM_R:8,FOREARM_R:9,HAND_R:10,THIGH_L:11,SHIN_L:12,FOOT_L:13,THIGH_R:14,SHIN_R:15,FOOT_R:16},Aj=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15],jj=.295,Mj=.265,Nj=new G(.56,-.81,-.16).normalize(),Pj=new G(.5,-.83,-.25).normalize(),Fj=e=>new G(e*.205,1.495,.012),Ij=e=>Fj(e).add(new G(e*Nj.x,Nj.y,Nj.z).multiplyScalar(jj)),Lj=e=>Ij(e).add(new G(e*Pj.x,Pj.y,Pj.z).multiplyScalar(Mj)),Rj=(()=>{let e=Array(17);e[$.PELVIS]=new G(0,1.02,0),e[$.SPINE]=new G(0,1.145,.004),e[$.CHEST]=new G(0,1.31,.012),e[$.NECK]=new G(0,1.565,.012),e[$.HEAD]=new G(0,1.64,-.006);for(let[t,n]of[[-1,$.UPPER_ARM_L],[1,$.UPPER_ARM_R]])e[n]=Fj(t),e[n+1]=Ij(t),e[n+2]=Lj(t);for(let[t,n]of[[-1,$.THIGH_L],[1,$.THIGH_R]])e[n]=new G(t*.098,.985,0),e[n+1]=new G(t*.102,.56,-.012),e[n+2]=new G(t*.104,hj,0);return e})(),zj={thigh:Rj[$.THIGH_L].distanceTo(Rj[$.SHIN_L]),shin:Rj[$.SHIN_L].distanceTo(Rj[$.FOOT_L]),upperArm:jj,forearm:Mj};function Bj(e){let t=Rj.map((e,t)=>{let n=new de;return n.name=Object.keys($)[t],n});return t.forEach((n,r)=>{let i=Aj[r];i<0?(n.position.copy(Rj[r]),e.add(n)):(n.position.copy(Rj[r]).sub(Rj[i]),t[i].add(n))}),e.updateMatrixWorld(!0),{bones:t,skeleton:new Ce(t),parent:Aj}}var Vj=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Hj=(e,t,n)=>n<=.001?[e,1]:n>=.999?[t,1]:[e,1-n,t,n];function Uj(e,t){return t>1.545?Hj($.CHEST,$.NECK,Vj(1.56,1.61,t)):t>1.25?Hj($.SPINE,$.CHEST,Vj(1.25,1.37,t)):Hj($.PELVIS,$.SPINE,Vj(1.06,1.19,t))}function Wj(e,t){return t>1?Hj($.PELVIS,$.SPINE,Vj(1.09,1.2,t)):Hj($.PELVIS,e<0?$.THIGH_L:$.THIGH_R,1-Vj(.86,.99,t))}function Gj(e){let t=e<0?$.THIGH_L:$.THIGH_R;return(e,n)=>n>.78?Hj($.PELVIS,t,1-Vj(.9,1.01,n)):n>.3?Hj(t+1,t,Vj(.5,.63,n)):Hj(t+2,t+1,Vj(.15,.26,n))}var Kj=new G,qj=new G,Jj=(e,t,n,r,i)=>(qj.subVectors(t,e),Kj.set(n,r,i).sub(e),Kj.dot(qj)/qj.lengthSq());function Yj(e){let t=e<0?$.UPPER_ARM_L:$.UPPER_ARM_R,n=Rj[t],r=Rj[t+1],i=Rj[t+2];return(e,a,o)=>{let s=Jj(n,r,e,a,o);if(s<.55)return Hj($.CHEST,t,Vj(-.14,.22,s));let c=Jj(r,i,e,a,o);return Hj(t,t+1,Vj(-.14,.14,c))}}var Xj=[0,1,0],Zj=[[.905,.2,.166],[.925,.204,.17],[.97,.196,.165],[1.02,.186,.156],[1.07,.175,.144],[1.12,.168,.128],[1.17,.172,.128],[1.23,.184,.134],[1.29,.198,.142],[1.35,.21,.15],[1.41,.226,.154],[1.455,.234,.15],[1.495,.224,.14],[1.525,.186,.124],[1.55,.134,.106],[1.57,.094,.092]],Qj=[[1.555,.096,.094],[1.585,.088,.09],[1.62,.084,.088],[1.66,.086,.09],[1.682,.082,.086]],$j=[[-.075,.016,.02],[-.055,.044,.05],[-.025,.062,.068],[.015,.074,.08],[.06,.079,.082],[.11,.073,.077],[.17,.067,.07],[.22,.064,.067]],eM=[[0,.064,.067],[.03,.066,.066],[.07,.061,.062],[.12,.057,.058],[.17,.053,.054],[.215,.05,.05],[.235,.056,.056],[.265,.058,.057],[.272,.05,.05]],tM=[[.845,.11,.11],[.875,.154,.122],[.91,.17,.132],[.96,.172,.13],[1,.16,.12],[1.04,.142,.104]],nM=[[.94,.066,.07],[.915,.088,.096],[.88,.098,.11],[.84,.098,.11],[.76,.09,.1],[.68,.082,.092],[.62,.078,.088],[.6,.079,.088],[.585,.08,.088],[.57,.08,.088],[.55,.079,.086],[.53,.077,.083],[.51,.074,.08],[.46,.074,.082],[.4,.074,.082],[.34,.077,.086],[.29,.082,.094],[.265,.085,.099],[.24,.088,.104],[.22,.091,.108],[.2,.094,.112],[.17,.097,.118],[.155,.09,.11]];function rM(e,t,n){let r=0;for(let[n,i,a]of t){let t=(e-n)/i;r+=a*Math.exp(-t*t)}if(r<.004)return;let i=n*1.9;return e=>r*(Math.sin(3*e+i)*.7+Math.sin(5*e-i*1.4)*.3)}var iM=[[.575,.075,.075],[.24,.06,.05],[.93,.05,.03]],aM=[[1.15,.07,.03]],oM=[[.2,.05,.05]],sM=[[.05,.05,.065],[.2,.035,.035]];function cM(e,t){return new G().subVectors(Rj[t],Rj[e]).normalize().toArray()}function lM(e,t,n){let r=t<0?$.UPPER_ARM_L:$.UPPER_ARM_R,i=t<0?UA.sleeveL:UA.sleeveR;e.bind(Yj(t));let a=cM(r,r+1),o=cM(r+1,r+2),s=Rj[r+1],c=Rj[r],l=$j.length+eM.length,u=(e,t,n,r,i)=>{let a=new G(...t),o=new G(0,1,0).cross(a).normalize(),s=new G().crossVectors(a,o).normalize();return n.map(([t,n,c],u)=>({bulge:rM(t,i,r+u),c:[e.x+a.x*t,e.y+a.y*t,e.z+a.z*t],ax:o.toArray(),az:s.toArray(),rx:n,rz:c,v:(r+u)/(l-1)}))},d=i[3]+(i[1]-i[3])*($j.length/l),f=e.style.hide;e.paint({hide:aj.UPPER_ARM}),e.tube([...u(c,a,$j,0,oM),...u(s,o,eM.slice(0,2),$j.length,sM)],{seg:n,capStart:!0,uvRect:[i[0],i[3],i[2],d]}),e.paint({hide:f}),e.tube(u(s,o,eM,$j.length,sM),{seg:n,capStart:!0,capEnd:!0,uvRect:[i[0],d,i[2],i[1]]})}function uM(e,t){let n=t.torso;e.paint({slot:ij.JACKET,finish:oj.shell,hide:aj.CHEST}).bind((e,t)=>Uj(e,t));let r=Zj.map(([e,t,n],r)=>({c:[0,e,.004],ax:[0,0,1],az:[1,0,0],rx:n,rz:t,bulge:rM(e,aM,r)}));e.tube(r,{seg:n,capStart:!0,uvRect:UA.torso}),e.paint({hide:aj.HEAD}),e.sweep([0,0,.012],Xj,Qj,{seg:Math.max(10,n-8),capEnd:!0,uvRect:[.52,.76,.98,.8]});let i=[],a=t.low?5:9;for(let e=0;e<=a;e++){let t=-1.15+e/a*2.3,n=.055*Math.cos(t*.68)**.6+.012;i.push({c:[Math.sin(t)*.118,1.565+Math.cos(t)*.012,.012+Math.cos(t)*.105],ax:[Math.cos(t),0,-Math.sin(t)],az:[0,1,0],rx:n*.9,rz:n})}e.tube(i,{seg:t.low?6:10,capStart:!0,capEnd:!0,uvRect:UA.hood}),e.paint({hide:aj.LEAD_ARM}),lM(e,-1,t.limb),e.paint({hide:aj.NONE}),lM(e,1,t.limb)}function dM(e,t){e.paint({slot:ij.PANTS,finish:oj.fabric,hide:aj.NONE}).bind((e,t)=>Wj(e,t)),e.sweep([0,0,.002],Xj,tM,{seg:t.torso,capStart:!0,capEnd:!0,uvRect:UA.hips});for(let n of[-1,1]){let r=Rj[n<0?$.THIGH_L:$.THIGH_R],i=Rj[n<0?$.FOOT_L:$.FOOT_R],a=r.y-i.y,o=nM.map(([e,t,o],s)=>{let c=(r.y-e)/a;return{bulge:rM(e,iM,s+(n>0?5:0)),c:[r.x+(i.x-r.x)*c,e,r.z+(i.z-r.z)*c+(e<.3?.012:0)],ax:[0,0,1],az:[-1,0,0],rx:o,rz:t}});e.bind(Gj(n));let s=n<0?UA.legL:UA.legR;e.tube(o,{seg:t.limb,capStart:!0,uvRect:[s[0],s[3],s[2],s[1]]})}}var fM=1.22,pM=.075,mM=e=>new u().makeTranslation(e.x,e.y,e.z);function hM(e,t){let n=t.low?10:18;e.paint({slot:ij.FIXED,color:2106412,finish:oj.fabric}),e.sweep([0,0,-.012],[0,1,0],[[-.075,.066,.07],[-.03,.074,.08],[0,.08,.09,0,.004],[.03,.082,.094,0,.008],[.055,.08,.094,0,.008],[.075,.07,.085]],{seg:n,capEnd:!0}),e.paint({color:14463892,finish:oj.leather}),e.sweep([0,.052,-.058],[0,1,0],[[0,.03,.034],[.016,.022,.03],[.03,.012,.016]],{seg:8,capEnd:!0})}function gM(e,t){let n=t.low?14:28,r=t.low?8:16;e.paint({slot:ij.HELMET,finish:oj.plastic});let i=new wt(.128,n,r,0,Math.PI*2,0,Math.PI*.6);i.scale(.98,1,1.14),i.rotateX(-.12),i.translate(0,.082,.006),e.addGeometry(i),i.dispose(),e.paint({slot:ij.FIXED,color:1514016,finish:oj.rubber});let a=new Ee(.121,.007,5,n);a.rotateX(Math.PI/2-.12),a.scale(.98,1,1.14),a.translate(0,.043,.012),e.addGeometry(a),a.dispose();for(let n of[-1,1]){let r=new wt(.052,t.low?6:10,t.low?5:8);r.scale(.38,1.1,.92),r.translate(n*.116,.01,.016),e.addGeometry(r),r.dispose()}if(!t.low){e.paint({color:921620,finish:oj.rubber});for(let t of[-1,0,1])for(let n of[0,1]){let r=.03+n*.066;e.block(.014,.008,.044,t*(.05-n*.008),.205-n*.012-Math.abs(t)*.012,r-.035,.18+n*.26,0,-t*.34)}}}function _M(e,t){let n=t.low?10:20,r=[0,.05,-.116];e.paint({slot:ij.FIXED,color:1316637,finish:oj.rubber});let i=new Ee(.131,.019,4,t.low?10:20,Math.PI);i.rotateX(Math.PI/2-.05),i.scale(.98,.46,1.16),i.translate(0,.06,.012),e.addGeometry(i),i.dispose();let a=new wt(.128,n,8,Math.PI*1.17,Math.PI*.66,Math.PI*.33,Math.PI*.32);a.scale(1.02,1,1.14),a.translate(0,.052,.012),e.addGeometry(a),a.dispose(),e.paint({slot:ij.LENS,finish:oj.lens});let o=new wt(.131,n,8,Math.PI*1.2,Math.PI*.6,Math.PI*.36,Math.PI*.26);o.scale(1.02,1,1.14),o.translate(r[0],.052,.012),e.addGeometry(o),o.dispose()}function vM(e,t){e.paint({hide:aj.HEAD}).bind($.HEAD).transform(mM(Rj[$.HEAD])),hM(e,t),gM(e,t),_M(e,t),e.transform(null).paint({hide:aj.NONE})}function yM(e,t,n,r){let i=t<0?$.HAND_L:$.HAND_R,a=n.low?6:12;e.bind(i).transform(mM(Rj[i])),e.paint({slot:ij.GLOVES,finish:oj.leather,hide:r?aj.LEAD_ARM:aj.NONE}),e.sweep([0,0,.09],[0,0,-1],[[0,.06,.062],[.03,.058,.06],[.06,.05,.053],[.09,.043,.047]],{seg:a,capStart:!0}),e.paint({slot:ij.FIXED,color:1382172,finish:oj.rubber}),e.sweep([0,0,.018],[0,0,-1],[[0,.046,.05],[.016,.045,.049]],{seg:a}),e.paint({slot:ij.GLOVES,finish:oj.leather}),e.sweep([0,0,.004],[0,0,-1],[[0,.04,.044],[.035,.042,.05,t*.006],[.07,.042,.053,t*.012],[.1,.036,.052,t*.016],[.122,.024,.044,t*.016]],{seg:a,capEnd:!0});let o=n.low?2:4,s=.092/o;for(let r=0;r<o;r++){let i=.034-s*(r+.5)*(n.low?1:.98)-(n.low?0:.01),a=[],o=n.low?4:7;for(let e=0;e<=o;e++){let n=-.35*Math.PI+e/o*Math.PI*1.3;a.push(new G(t*Math.cos(n)*.04,i,-.075+Math.sin(n)*-.042))}let c=new S(a),l=new Me(c,n.low?5:10,n.low?.024:.0135,n.low?4:6,!1);e.addGeometry(l),l.dispose()}let c=new S([new G(-t*.036,.028,-.03),new G(-t*.052,.038,-.07),new G(-t*.03,.04,-.112),new G(t*.012,.03,-.12)]),l=new Me(c,n.low?4:8,.0155,n.low?4:6,!1);e.addGeometry(l),l.dispose(),n.low||(e.paint({slot:ij.FIXED,color:2106154,finish:oj.rubber}),e.block(.016,.076,.03,t*.05,-.006,-.1,0,t*.5),e.block(.014,.05,.05,t*.05,0,-.03)),e.transform(null).paint({hide:aj.NONE})}function bM(e,t,n){yM(e,-1,t,n),yM(e,1,t,!1)}function xM(e){let t=e<0?$.FOOT_L:$.FOOT_R;return{bone:t,matrix:mM(Rj[t])}}function SM(e,t,n){let r=t.map(([e,t,n,r])=>({c:[0,t,e],ax:[0,1,0],az:[1,0,0],rx:r,rz:n}));e.tube(r,{seg:n,capStart:!0,capEnd:!0})}function CM(e,t,n){let{bone:r,matrix:i}=xM(t),a=n.low?8:14,o=-hj;if(e.bind(r).transform(i),e.paint({slot:ij.FIXED,color:1777188,finish:oj.rubber}),e.block(.104,.024,.318,0,o+.012,-.015),e.block(.094,.015,.05,0,o+.008,-.178),e.block(.094,.015,.05,0,o+.008,.142),e.paint({color:2764600,finish:oj.plastic}),SM(e,[[.145,o+.05,.03,.028],[.12,o+.062,.05,.05],[.07,o+.078,.058,.064],[0,o+.085,.06,.07],[-.055,o+.07,.058,.056],[-.11,o+.055,.056,.044],[-.16,o+.048,.048,.034],[-.186,o+.044,.024,.02]],a),e.paint({color:3422789,finish:oj.plastic}),e.sweep([0,o+.1,.018],new G(0,1,-.19).normalize().toArray(),[[0,.061,.078],[.07,.062,.076],[.14,.06,.07],[.195,.062,.073],[.2,.05,.06]],{seg:a,capEnd:!0}),n.low)e.transform(null);else{for(let[n,r,i]of[[.078,-.078,.07],[.098,-.02,.074],[.16,-.043,.09],[.222,-.058,.09]])e.paint({color:13225686,finish:oj.metal}),e.block(i,.012,.018,t*.016,o+n,r-.038,.26,t*.1,0),e.paint({color:14231086,finish:oj.plastic}),e.block(.018,.014,.034,t*(i/2+.012),o+n,r-.035,.2);e.paint({color:1316379,finish:oj.rubber}),e.sweep([0,o+.285,.002],[0,1,0],[[0,.066,.078],[.03,.065,.077]],{seg:a}),e.transform(null)}}function wM(e,t,n){let{bone:r,matrix:i}=xM(t),a=n.low?8:14,o=-hj;if(e.bind(r).transform(i),e.paint({slot:ij.FIXED,color:1513758,finish:oj.rubber}),e.block(.112,.03,.31,0,o+.015,-.02),e.paint({color:3817289,finish:oj.fabric}),SM(e,[[.135,o+.062,.03,.03],[.11,o+.074,.056,.058],[.05,o+.092,.062,.074],[-.01,o+.094,.06,.07],[-.08,o+.072,.058,.05],[-.14,o+.06,.056,.04],[-.18,o+.056,.04,.03]],a),e.paint({color:4936029,finish:oj.fabric}),e.sweep([0,o+.1,.016],new G(0,1,-.1).normalize().toArray(),[[0,.06,.076],[.08,.06,.072],[.17,.06,.07],[.205,.064,.074],[.215,.05,.06]],{seg:a,capEnd:!0}),!n.low){e.paint({color:15264494,finish:oj.fabric});for(let t=0;t<5;t++)e.block(.076,.006,.01,0,o+.12+t*.03,-.052-t*.004,.1)}e.transform(null)}function TM(e,t,n){let r=n?wM:CM;r(e,-1,t),r(e,1,t)}function EM(e,t){let n=t.low?4:8;for(let r of[-1,1]){let i=r<0?$.HAND_L:$.HAND_R,a=Rj[i].clone().add(new G(0,0,-.075));e.bind(i).transform(mM(a)),e.paint({slot:ij.FIXED,color:1843239,finish:oj.rubber}),e.sweep([0,.07,0],[0,-1,0],[[0,.028,.028],[.018,.024,.024],[.13,.019,.019],[.17,.023,.023],[.18,.012,.012]],{seg:n,capStart:!0}),e.paint({slot:ij.POLE,finish:[.28,.5]}),e.sweep([0,-.1,0],[0,-1,0],[[0,.0098,.0098],[fM*.36,.0088,.0088]],{seg:n}),e.paint({slot:ij.FIXED,color:2106412,finish:[.3,.55]}),e.sweep([0,-.1-fM*.36,0],[0,-1,0],[[0,.0088,.0088],[fM*.64-.1,.0052,.0052]],{seg:n});let o=-1.13;e.paint({color:1184792,finish:oj.rubber}),e.sweep([0,o,0],[0,1,0],[[-.002,.008,.008],[.004,.046,.046],[.012,.042,.042],[.02,.009,.009]],{seg:t.low?6:12,capStart:!0,capEnd:!0}),e.paint({color:12568013,finish:oj.metal}),e.sweep([0,o,0],[0,-1,0],[[0,.0048,.0048],[.09,8e-4,8e-4]],{seg:4,capEnd:!0}),e.transform(null)}}var DM=fM,OM=7,kM=.3,AM=new j(.035,.04,.05),jM=9,MM=.0016,NM=.62,PM={uFillGround:{value:new j(.68,.78,.94)},uFillSky:{value:new j(.5,.62,.86)},uFillRim:{value:new j(.86,.92,1)},uFillAmount:{value:.3},uFrost:{value:0}},FM=`
uniform vec3 uFillGround;
uniform vec3 uFillSky;
uniform vec3 uFillRim;
uniform float uFillAmount;
uniform float uFrost;
`,IM=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 viewDir = normalize(vViewPosition);
  float upness = dot(normal, worldUp);
  float facing = max(0.0, dot(normal, viewDir));
  vec3 hemi = mix(uFillGround, uFillSky, upness * 0.5 + 0.5);
  reflectedLight.indirectDiffuse += hemi * uFillAmount * 1.9 * diffuseColor.rgb;
  reflectedLight.indirectSpecular += uFillRim * uFillAmount * pow(1.0 - facing, 3.2) * (0.16 + 0.5 * diffuseColor.rgb);
}
`,LM=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  float frost = smoothstep(0.35, 0.9, dot(normal, worldUp)) * uFrost;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uFillRim * 0.85, clamp(frost, 0.0, 0.3));
}
`;function RM(e){for(let t of Object.keys(PM))e.uniforms[t]=PM[t]}function zM(e){let t=Array.from({length:OM},()=>new j(1,1,1)),n=new Dt(0,0,0,0),r=new g({map:e.mask,bumpMap:e.height,bumpScale:1.6,vertexColors:!0,roughness:1,metalness:1});return r.onBeforeCompile=r=>{RM(r),r.uniforms.uPalette={value:t},r.uniforms.uHidden={value:n},r.uniforms.uWeave={value:e.weave},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        ${FM}
        uniform vec3 uPalette[${OM}];
        uniform sampler2D uWeave;
        varying vec2 vRiderPbr;
        varying float vRiderSlot;`).replace(`#include <map_fragment>`,`
        int riderSlot = int(vRiderSlot + 0.5);
        if (riderSlot == 1 || riderSlot == 2) {
          vec3 mask = texture2D(map, vMapUv).rgb;
          vec3 cloth = uPalette[riderSlot];
          vec3 trimColor = mix(vec3(${AM.r}, ${AM.g}, ${AM.b}), cloth, ${kM.toFixed(2)});
          diffuseColor.rgb = mix(cloth, trimColor, mask.g) * (1.0 - 0.58 * mask.b * (1.0 - mask.g));
          #ifndef RIDER_LOW
          // Valleys of the painted folds stay darker, and each thread catches a little light of its own.
          float foldHeight = texture2D(bumpMap, vBumpMapUv).r;
          diffuseColor.rgb *= 1.0 + (foldHeight - 0.5) * ${NM.toFixed(2)};
          diffuseColor.rgb *= 0.86 + 0.3 * texture2D(uWeave, vMapUv * ${jM.toFixed(1)}).g;
          #endif
        } else if (riderSlot > 0) {
          diffuseColor.rgb = uPalette[riderSlot];
        }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vRiderPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vRiderPbr.y;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        #ifndef RIDER_LOW
        if (riderSlot == 1 || riderSlot == 2) {
          float thread = texture2D(uWeave, vMapUv * ${jM.toFixed(1)}).r;
          normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(thread), dFdy(thread)) * ${MM}, faceDirection);
        }
        #endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${IM}`).replace(`#include <dithering_fragment>`,`${LM}
        #include <dithering_fragment>
        gl_FragColor.a = 0.0;`)},r.customProgramCacheKey=()=>`rider_body_v2`,{mat:r,palette:t,hidden:n,setLow:t=>{let n=t?null:e.height;r.bumpMap!==n&&(r.bumpMap=n,r.defines=r.defines||{},t?r.defines.RIDER_LOW=1:delete r.defines.RIDER_LOW,r.needsUpdate=!0)}}}function BM(e){let t={uFlex:{value:0},uChatter:{value:0},uBend:{value:0},uSink:{value:0},uRoll:{value:0},uFlow:{value:0},uSnowLit:{value:new j(1,1.04,1.12)},uSnowShade:{value:new j(.32,.45,.68)}},n=new g({map:e,vertexColors:!0,roughness:1,metalness:1});return n.transparent=!0,n.blending=5,n.blendEquation=100,n.blendSrc=204,n.blendDst=205,n.blendEquationAlpha=100,n.blendSrcAlpha=200,n.blendDstAlpha=205,n.onBeforeCompile=e=>{RM(e),Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        ${FM}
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
        #endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vDeck.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vDeck.z;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${IM}`).replace(`#include <dithering_fragment>`,`${LM}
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
        gl_FragColor.a = deckAlpha;`)},n.customProgramCacheKey=()=>`rider_deck_v1`,{mat:n,uniforms:t}}var VM={high:{torso:30,limb:16,low:!1},low:{torso:14,limb:8,low:!0}};function HM(e,t){let n=new lj;return dM(n,t),uM(n,t),vM(n,t),bM(n,t,e),TM(n,t,e),e||EM(n,t),n.toGeometry()}function UM(e){let t=Bj(e),{mat:n,palette:r,hidden:i,setLow:a}=zM(rj()),o=new Map,s=(e,t)=>{let n=`${e?`board`:`ski`}:${t}`;return o.has(n)||o.set(n,HM(e,VM[t])),o.get(n)},c=new x(s(!1,`high`),n);return c.name=`rider_body`,c.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0,e.add(c),c.bind(t.skeleton),{mesh:c,rig:t,palette:r,hidden:i,use:(e,t)=>{let n=s(e,t);c.geometry!==n&&(c.geometry=n)},setLow:a}}var WM=[160,1024],GM=[256,1024];function KM(e,t,n,r,i){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,i),a.addColorStop(.11,r),a.addColorStop(.9,r),a.addColorStop(1,i),e.fillStyle=a,e.fillRect(0,0,t,n)}function qM(e,t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.moveTo(0,n+r);for(let a=0;a<=7;a++){let o=a/7*t,s=(Math.sin(i+a*2.4)*.5+.5)*r;e.lineTo(o,n-s+(a%2?r*.4:0))}e.lineTo(t,n+r*2.4),e.lineTo(0,n+r*2.4),e.fill()}var JM={mountains(e,t,n,r){e.globalAlpha=.9,qM(e,t,n*.3,44,1.2,r.accent),e.globalAlpha=.55,qM(e,t,n*.36,34,3.1,`#ffffff`),e.globalAlpha=1,qM(e,t,n*.74,30,2.2,r.accent),e.fillStyle=r.base,e.fillRect(0,n*.8,t,7)},chevrons(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=11;for(let r=0;r<7;r++){let i=n*.1+r*34;e.beginPath(),e.moveTo(0,i+30),e.lineTo(t/2,i),e.lineTo(t,i+30),e.stroke()}e.fillStyle=r.accent,e.fillRect(t*.46,n*.42,t*.08,n*.46)},race(e,t,n,r){e.fillStyle=r.accent,e.fillRect(t*.14,0,t*.1,n),e.fillRect(t*.76,0,t*.1,n),e.fillRect(0,n*.84,t,26),e.fillRect(0,n*.12,t,16),e.fillStyle=r.text,e.font=`bold 54px system-ui, sans-serif`,e.textAlign=`center`,e.fillText(`GS`,t/2,n*.84-16)},contours(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=3;for(let r=0;r<14;r++){let i=18+r*18;e.globalAlpha=.9-r*.045,e.beginPath(),e.ellipse(t*.55,n*.72,i*.62,i*1.5,.25,0,Math.PI*2),e.stroke()}e.globalAlpha=1,e.fillStyle=r.accent,e.beginPath(),e.moveTo(t/2,n*.04),e.lineTo(t*.86,n*.13),e.lineTo(t*.14,n*.13),e.fill()},blocks(e,t,n,r){let i=[r.accent,`#ffffff`,r.accent];for(let r=0;r<12;r++){e.fillStyle=i[r%3],e.globalAlpha=r%3==1?.75:1;let a=r*n/12;e.beginPath(),e.moveTo(r%2?0:t,a),e.lineTo(r%2?t*.74:t*.26,a+26),e.lineTo(r%2?0:t,a+58),e.fill()}e.globalAlpha=1},rosettes(e,t,n,r){e.fillStyle=r.accent;for(let i=0;i<46;i++){let a=i*47.3%1*t+i%2*8,o=i*.0217%1*n;e.beginPath(),e.ellipse(a,o,13,18,i,0,Math.PI*1.6),e.lineWidth=7,e.strokeStyle=r.accent,e.stroke()}},sun(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=7;let i=n*.62;for(let n of[34,62,92])e.beginPath(),e.arc(t/2,i,n,0,Math.PI*2),e.stroke();for(let n=0;n<24;n++){let r=n/24*Math.PI*2;e.beginPath(),e.moveTo(t/2+Math.cos(r)*98,i+Math.sin(r)*98),e.lineTo(t/2+Math.cos(r)*150,i+Math.sin(r)*150),e.stroke()}},slash(e,t,n,r){e.fillStyle=r.accent;for(let r=0;r<5;r++)e.beginPath(),e.moveTo(0,n*.5+r*44),e.lineTo(t,n*.3+r*44),e.lineTo(t,n*.3+r*44+16+r*3),e.lineTo(0,n*.5+r*44+16+r*3),e.fill()},wave(e,t,n,r){e.strokeStyle=r.accent;for(let r=0;r<6;r++){e.lineWidth=10-r,e.beginPath();for(let i=0;i<=n;i+=16){let n=t/2+Math.sin(i*.012+r*.5)*(40+r*14);i===0?e.moveTo(n,i):e.lineTo(n,i)}e.stroke()}}},YM={allmountain:`mountains`,carver:`chevrons`,racer:`race`,freeride:`contours`,park:`blocks`,freestyle:`rosettes`,allround:`sun`,carve:`slash`,powder:`wave`};function XM(e,t,n,r){e.save(),e.translate(t*.5,n*.4),e.rotate(-Math.PI/2),e.fillStyle=r.art.text,e.textAlign=`center`,e.textBaseline=`middle`;let i=Math.round(t*.3),a=r.name.toUpperCase();do e.font=`800 ${i}px system-ui, -apple-system, sans-serif`,i-=2;while(e.measureText(a).width>n*.36&&i>12);e.shadowColor=`rgba(0,0,0,0.45)`,e.shadowBlur=5,e.fillText(a,0,0),e.restore()}var ZM=new Map;function QM(e,t){if(ZM.has(e.id))return ZM.get(e.id);let[n,r]=t?GM:WM,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);KM(a,n,r,e.art.base,e.art.accent),(JM[YM[e.id]]??JM.mountains)(a,n,r,e.art),XM(a,n,r,e);let o=new ve(i);return o.colorSpace=s,o.anisotropy=8,ZM.set(e.id,o),o}var $M=[-.985,-.88,-.6,-.22,.22,.6,.88,.985],eN=[.56,.84,.97,1,1,.97,.84,.56],tN=.0022,nN=[.26,.82],rN=[.42,.05],iN=[.3,.05],aN=[.4,.05],oN=[.3,.75],sN={left:-Math.PI/2+.26,right:-Math.PI/2-.1},cN=class{constructor(){this.pos=[],this.uv=[],this.color=[],this.deck=[],this.index=[],this.count=0}point(e,t,n,r,i,a,o,s){this.pos.push(e,t,n),this.uv.push(r,i);let c=lN.set(a);return this.color.push(c.r,c.g,c.b),this.deck.push(o,s[0],s[1]),this.count++}strip(e,t,n,r,i){let a=this.count,o=0;e.forEach((e,a)=>{let s=t(e,a);o=s.length;for(let[t,a,o]of s)this.point(t,a,e.z,o,e.t,n,r,i)});for(let t=0;t+1<e.length;t++)for(let e=0;e+1<o;e++){let n=a+t*o+e;this.index.push(n,n+1,n+o,n+1,n+o+1,n+o)}}geometry(e,t,n,r,i){t&&e.applyMatrix4(t);let a=e.attributes.position,o=this.count;for(let e=0;e<a.count;e++)this.point(a.getX(e),a.getY(e),a.getZ(e),.5,i,n,0,r);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(o+e.index.getX(t));else for(let e=0;e<a.count;e++)this.index.push(o+e);e.dispose()}box(e,t,n,r,i,a,o,s,l,u=0,d=0){let f=new c(e,t,n);u&&f.rotateX(u),d&&f.rotateY(d),f.translate(r,i,a),this.geometry(f,null,o,s,l)}build(){let e=new T;return e.setAttribute(`position`,new rt(this.pos,3)),e.setAttribute(`uv`,new rt(this.uv,2)),e.setAttribute(`color`,new rt(this.color,3)),e.setAttribute(`aDeck`,new rt(this.deck,3)),e.setIndex(this.index),e.computeVertexNormals(),e}},lN=new j;function uN(e,t){let n=[];for(let r=0;r<=t;r++){let i=r/t,a=.5-.5*Math.cos(i*Math.PI),o=i*.45+a*.55;n.push({t:o,z:(e.bootAt-o)*e.length,hw:e.halfWidth(o),y:e.rise(o),th:e.thickness(o)})}return n}function dN(e,t,n,r){let i=uN(t,n);e.strip(i,e=>$M.map((t,n)=>[t*e.hw,e.y+e.th*eN[n],(t+1)/2]),16777215,1,[.34,.08]),e.strip(i,e=>[[-e.hw,e.y+tN,0],[-e.hw*.985,e.y+e.th*.56,0]],r,0,rN),e.strip(i,e=>[[e.hw*.985,e.y+e.th*.56,1],[e.hw,e.y+tN,1]],r,0,rN),e.strip(i,e=>[[-e.hw,e.y,0],[-e.hw,e.y+tN,0]],13028564,0,nN),e.strip(i,e=>[[e.hw,e.y+tN,1],[e.hw,e.y,1]],13028564,0,nN),e.strip(i,e=>[[e.hw,e.y,1],[-e.hw,e.y,0]],1382430,0,iN)}function fN(e,t,n){let r=t.bootAt,i=t.rise(r)+t.thickness(r),a=2303790,o=14231086;if(e.box(.066,.012,.56,0,i+.006,0,3159357,aN,r),e.box(.082,.03,.074,0,i+.027,-.2,a,aN,r),e.box(.1,.022,.03,0,i+.056,-.176,3817289,aN,r),e.box(.05,.014,.036,0,i+.072,-.21,o,aN,r,-.22),e.box(.08,.034,.082,0,i+.029,.196,a,aN,r),e.box(.074,.03,.05,0,i+.064,.196,3817289,aN,r,.2),e.box(.026,.012,.09,0,i+.085,.222,o,aN,r,.5),!n){e.box(.012,.012,.03,.044,i+.018,-.226,13028564,oN,r),e.box(.012,.012,.03,-.044,i+.018,-.226,13028564,oN,r);for(let t of[-1,1])e.box(.006,.006,.13,t*.052,i+.024,.16,11449532,oN,r,-.16),e.box(.018,.012,.042,t*.056,i+.014,.102,1316379,aN,r,-.16)}}function pN(e,t){let n=new cN;return dN(n,e,t?26:64,2106411),fN(n,e,t),n.build()}function mN(e,t,n,r,i){let a=.5,o=t.rise(a)+t.thickness(a),s=new u().compose(new G(0,o,n),new z().setFromAxisAngle(new G(0,1,0),r),new G(1,1,1)),l=1777188,d=(t,n,r,i,o,l,u,d,f=0)=>{let p=new c(t,n,r);f&&p.rotateX(f),p.translate(i,o,l),e.geometry(p,s,u,d,a)},f=new De(.075,.08,.012,i?10:20);if(f.translate(0,.006,0),e.geometry(f,s,3817289,aN,a),d(.128,.012,.3,0,.016,-.015,l,aN),d(.012,.075,.1,-.064,.058,.09,l,aN),d(.012,.075,.1,.064,.058,.09,l,aN),d(.128,.06,.012,0,.05,.142,l,aN),d(.11,.21,.012,0,.17,.156,2830135,aN,.16),!i){d(.13,.03,.06,0,.11,-.03,14231086,aN,.34),d(.128,.022,.05,0,.066,-.13,2369326,aN,-.5);for(let e of[-1,1])d(.01,.018,.018,e*.07,.05,-.03,13028564,oN)}}function hN(e,t){let n=new cN;return dN(n,e,t?28:72,1777188),mN(n,e,-fj,sN.left,t),mN(n,e,fj,sN.right,t),n.build()}var gN=10,_N=24,vN=3.8,yN=2.6,bN=38,xN=1.98,SN=28,CN=2.8,wN=16,TN=.95,EN=.012,DN=38,ON=e=>{e.blendEquationAlpha=100,e.blendSrcAlpha=200,e.blendDstAlpha=201};function kN(e){return e.blending=5,e.blendEquation=100,e.blendSrc=208,e.blendDst=200,ON(e),e}function AN(){let e=new i(1,1,gN,_N);e.rotateX(-Math.PI/2);let t=e.attributes.uv;for(let e=0,n=0;e<=_N;e++)for(let r=0;r<=gN;r++,n++)t.setXY(n,r/gN,e/_N);let n={uTint:{value:new j(.18,.29,.5)},uStrength:{value:.9}},r=kN(new U({color:16777215,opacity:1,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4}));r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vSheetUv;
void main() {
  vSheetUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`uniform float opacity;`,`uniform float opacity;
uniform vec3 uTint;
uniform float uStrength;
varying vec2 vSheetUv;`).replace(`gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );`,`
        float sideFade = smoothstep(0.0, 0.14, vSheetUv.x) * (1.0 - smoothstep(0.86, 1.0, vSheetUv.x));
        float endFade = smoothstep(0.0, 0.06, vSheetUv.y) * (1.0 - smoothstep(0.88, 1.0, vSheetUv.y));
        float shade = clamp((1.0 - getShadowMask()) * uStrength * sideFade * endFade, 0.0, 1.0);
        gl_FragColor = vec4(mix(vec3(1.0), uTint, shade), 1.0);`)},r.customProgramCacheKey=()=>`rider_sun_sheet_v1`;let a=new Bt(e,r);return a.receiveShadow=!0,a.frustumCulled=!1,a.renderOrder=1,{mesh:a,geo:e,uniforms:n}}function jN(e){let t=new Float32Array(34*e*3),n=new Float32Array(34*e),r=new Float32Array(34*e),i=[];for(let t=0;t<e;t++){let e=t*34;for(let t=0;t<wN;t++){let n=e+t*2;i.push(n,n+2,n+1,n+1,n+2,n+3)}for(let t=0;t<=wN;t++)n[e+t*2]=-1,n[e+t*2+1]=1,r[e+t*2]=r[e+t*2+1]=Math.min(1,Math.min(t,wN-t)/2.5)}let a=new T;a.setAttribute(`position`,new xe(t,3).setUsage(Nt)),a.setAttribute(`aAcross`,new xe(n,1)),a.setAttribute(`aEnd`,new xe(r,1)),a.setIndex(i);let o={uTint:{value:new j(.22,.32,.52)},uOpacity:{value:.8}},s=kN(new w({uniforms:o,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`attribute float aAcross; attribute float aEnd; varying float vAcross; varying float vEnd;
      void main() { vAcross = aAcross; vEnd = aEnd; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uTint; uniform float uOpacity; varying float vAcross; varying float vEnd;
      void main() {
        float k = (1.0 - smoothstep(0.25, 1.0, abs(vAcross))) * vEnd * uOpacity;
        gl_FragColor = vec4(mix(vec3(1.0), uTint, k), 1.0);
      }`})),c=new Bt(a,s);return c.frustumCulled=!1,c.renderOrder=2,{mesh:c,pos:t,geo:a,uniforms:o}}function MN(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,`rgba(16,26,48,0.9)`),n.addColorStop(.5,`rgba(16,26,48,0.42)`),n.addColorStop(1,`rgba(16,26,48,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new he({map:new ve(e),transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205});ON(r);let a=new i(2.6,3.6).rotateX(-Math.PI/2),o=new Bt(a,r);return o.renderOrder=2,o.frustumCulled=!1,{mesh:o,mat:r}}function NN(){let e=new i(.46,.34,8,4);e.translate(0,.17,0),e.rotateX(-.5);let t={uTime:{value:0},uAmount:{value:0},uLit:{value:new j(.95,.98,1.05)},uShade:{value:new j(.3,.44,.66)}},n=new w({uniforms:t,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,vertexShader:`uniform float uTime; varying vec2 vUv;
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
      }`});ON(n);let r=new Bt(e,n);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=3,{mesh:r,uniforms:t}}function PN(e,t){let n=AN(),r=jN(2),i=MN();e.add(n.mesh,r.mesh,i.mesh);let a=new G,o=new G,s=new G,c=new G,l=new G,d=new u,f=(e,r,i,a,o)=>{let s=Math.hypot(r.x,r.z),c=s>.05?-r.x/s:0,l=s>.05?-r.z/s:1,u=l,d=-c,f=r.y/Math.max(.05,s),p=SN;for(let n=1;n<=SN;n++)if(e.y+xN-n*f<=t.sampleHeight(e.x+c*n,e.z+l*n)){p=n;break}let m=yN+Math.max(9,Math.min(bN,p*1.32+5)),h=n.geo.attributes.position,g=0;for(let n=0;n<=_N;n++){let r=n/_N,i=-2.6+(.52*r+.48*r*r)*m,a=e.x+c*i,o=e.z+l*i,s=.032+Math.max(0,i)*.004;for(let e=0;e<=gN;e++,g++){let n=(e/gN*2-1)*vN,r=a+u*n,i=o+d*n;h.setXYZ(g,r,t.sampleHeight(r,i)+s,i)}}h.needsUpdate=!0,n.uniforms.uStrength.value=.9*a*Math.max(0,1-o/CN),n.uniforms.uTint.value.setRGB(i?.16:.18,i?.23:.29,i?.48:.5)},p=(e,n,i,a,o,s,c,l)=>{let u=Math.max(.28,c.y),d=-c.x/u,f=-c.z/u,p=Math.hypot(d,f);p>2.4&&(d*=2.4/p,f*=2.4/p);let m=r.pos,h=Math.hypot(i.right.x,i.right.z)||1,g=i.right.x/h,_=i.right.z/h,v=e*17*6;for(let e=0;e<=wN;e++){let r=e/wN,c=(r-a.bootAt)*a.length-s,u=Math.max(.008,l+a.rise(r)),p=n.x+i.right.x*o+i.fwd.x*c+d*u*.85,h=n.z+i.right.z*o+i.fwd.z*c+f*u*.85,y=a.halfWidth(r)+.036+u*.34;for(let e of[-1,1]){let n=p+g*y*e,r=h+_*y*e;m[v++]=n,m[v++]=t.sampleHeight(n,r)+EN,m[v++]=r}}},m=(e,t,n,r,u)=>{a.copy(e.normal).normalize();let f=Math.max(.24,t.y),p=Math.min(18,n/f*.65);i.mesh.position.set(e.x-t.x*p,e.terrainY+.1+Math.min(.35,n*.015),e.z-t.z*p),o.set(-t.x,0,-t.z),o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),s.copy(o).addScaledVector(a,-o.dot(a)).normalize(),c.crossVectors(s,a).normalize(),l.crossVectors(c,s).normalize(),d.makeBasis(c,l,s),i.mesh.quaternion.setFromRotationMatrix(d);let m=1+n*.14;i.mesh.scale.set(m*1.05,1,m*(r?1:Math.min(2.6,1+.65/f)));let h=!e.grounded||u?.85:.48;i.mat.opacity=Math.max(.16,1-n/32)*h*(r?.36:.72)};return{update:(e,t,a,o,{isStorm:s,isAlpenglow:c,sunVis:l,thirdPerson:u})=>{let d=Math.max(0,e.y-e.terrainY),h=!e.crashed&&!s&&l>.08&&d<CN;n.mesh.visible=h,h&&f(e,o,c,l,d);let g=!e.crashed&&d<TN;if(r.mesh.visible=g,g){for(let n=0;n<a.length;n++){let r=a[n];p(n,e,t,r.shape,r.lat,r.lead,o,d)}r.geo.setDrawRange(0,a.length*wN*6),r.geo.attributes.position.needsUpdate=!0;let n=Math.max(0,1-d/TN);r.uniforms.uOpacity.value=(s?.56:h?.68:.88)*n,s?r.uniforms.uTint.value.setRGB(.5,.55,.62):c?r.uniforms.uTint.value.setRGB(.2,.25,.48):r.uniforms.uTint.value.setRGB(.22,.32,.52)}let _=!e.crashed&&d<DN&&(!e.grounded&&d>.45||u&&(s||l<=.15));i.mesh.visible=_,_&&m(e,o,d,s,u)},hide:()=>{n.mesh.visible=!1,r.mesh.visible=!1,i.mesh.visible=!1}}}var FN=.9,IN=.02,LN=.028,RN=new G(0,1,0);function zN(){let{mat:e,uniforms:t}=BM(null),n=new Bt(new T,e);n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1;let r=NN();return n.add(r.mesh),{mesh:n,uniforms:t,bow:r}}function BN(e){let t=new kt;e.add(t);let n=zN(),r=zN(),i=zN();i.bow.mesh.removeFromParent(),t.add(n.mesh,r.mesh,i.mesh);let a=new Map,o=new Map,s=(e,t)=>(o.has(e.id)||o.set(e.id,t?kj(e):Oj(e)),o.get(e.id)),c=(e,t,n)=>{let r=`${e.id}:${n?`low`:`high`}`;if(!a.has(r)){let i=s(e,t);a.set(r,t?hN(i,n):pN(i,n))}return a.get(r)},l={isBoard:!1,model:null,low:!1,shape:null},u={left:new G,right:new G},d=new z,f=new z,p=()=>{let{model:e,isBoard:t,low:a}=l;if(!e)return;let o=s(e,t);l.shape=o;let p=QM(e,t);n.mesh.visible=!t,r.mesh.visible=!t,i.mesh.visible=t;for(let o of t?[i]:[n,r])o.mesh.geometry=c(e,t,a),o.mesh.material.map!==p&&(o.mesh.material.map=p,o.mesh.material.needsUpdate=!0);let m=o.rise(o.bootAt)+o.thickness(o.bootAt);if(t){let e=m+mj+hj;u.left.set(0,e,-fj),u.right.set(0,e,fj),d.setFromAxisAngle(RN,sN.left),f.setFromAxisAngle(RN,sN.right)}else{let e=m+pj+hj;u.left.set(0,e,0),u.right.set(0,e,0),d.identity(),f.identity()}for(let e of[n,r])e.bow.mesh.position.set(0,o.rise(FN)+.01,(o.bootAt-FN)*o.length)},h=(e,t)=>{l.model=e,l.isBoard=t,p()};return h(m[0],!1),{pivot:t,left:n,right:r,board:i,state:l,anchors:u,yawL:d,yawR:f,setModel:h,setLow:e=>{l.low!==e&&(l.low=e,p())},feetMeshes:()=>l.isBoard?[i.mesh,i.mesh]:[n.mesh,r.mesh],halfGap:()=>l.isBoard?0:dj,cushion:e=>e?IN:LN}}var VN=.998,HN=new G,UN=new G,WN=new G,GN=new u,KN=new G,qN=new G,JN=new G,YN=new G,XN=new z,ZN=new z;function QN(e,t,n){return UN.copy(t).negate().normalize(),WN.copy(n).negate().addScaledVector(UN,n.dot(UN)),WN.lengthSq()<1e-6&&WN.set(UN.y,-UN.x,.3),WN.addScaledVector(UN,-WN.dot(UN)).normalize(),HN.crossVectors(UN,WN),GN.makeBasis(HN,UN,WN),e.setFromRotationMatrix(GN)}var $N=(e,t)=>new G().subVectors(Rj[t],Rj[e]).normalize();function eP(e,t,n){return QN(new z,$N(e,t),n).invert()}function tP(e){let{bones:t,parent:n}=e,r=t.map(()=>new G),i=t.map(()=>new z),a=t.map((e,t)=>n[t]<0?new G:new G().subVectors(Rj[t],Rj[n[t]])),o=new G(0,0,-1),s=new G(-.35,0,1),c=new G(.35,0,1),l={[$.THIGH_L]:eP($.THIGH_L,$.SHIN_L,o),[$.SHIN_L]:eP($.SHIN_L,$.FOOT_L,o),[$.THIGH_R]:eP($.THIGH_R,$.SHIN_R,o),[$.SHIN_R]:eP($.SHIN_R,$.FOOT_R,o),[$.UPPER_ARM_L]:eP($.UPPER_ARM_L,$.FOREARM_L,s),[$.FOREARM_L]:eP($.FOREARM_L,$.HAND_L,s),[$.UPPER_ARM_R]:eP($.UPPER_ARM_R,$.FOREARM_R,c),[$.FOREARM_R]:eP($.FOREARM_R,$.HAND_R,c)},u=(e,t)=>{let o=n[e];i[e].copy(i[o]).multiply(t),r[e].copy(a[e]).applyQuaternion(i[o]).add(r[o])},d=e=>{let t=n[e];r[e].copy(a[e]).applyQuaternion(i[t]).add(r[t])},f=(e,t,n)=>{QN(i[e],t,n).multiply(l[e])},p=(e,t,n,i,a,o,s)=>{d(e);let c=r[e];KN.subVectors(i,c);let l=KN.length()||1e-4,u=Math.min(Math.max(l,Math.abs(o-s)+.02),(o+s)*VN);KN.multiplyScalar(1/l);let p=(o*o-s*s+u*u)/(2*u),m=Math.sqrt(Math.max(0,o*o-p*p));qN.copy(a).addScaledVector(KN,-a.dot(KN)),qN.lengthSq()<1e-6&&qN.set(0,0,-1).addScaledVector(KN,KN.z),qN.normalize(),JN.copy(c).addScaledVector(KN,p).addScaledVector(qN,m),r[t].copy(JN),r[n].copy(c).addScaledVector(KN,u),YN.subVectors(JN,c).normalize(),f(e,YN,qN),YN.subVectors(r[n],JN).normalize(),f(t,YN,qN)};return{P:r,Q:i,chain:u,solveLeg:(e,t,n,r)=>{p(e,e+1,e+2,t,r,zj.thigh,zj.shin),i[e+2].copy(n)},solveArm:(e,t,n,r)=>{p(e,e+1,e+2,t,r,zj.upperArm,zj.forearm),i[e+2].copy(n)},commit:()=>{t[$.PELVIS].position.copy(r[$.PELVIS]),t[$.PELVIS].quaternion.copy(i[$.PELVIS]);for(let e=1;e<t.length;e++)ZN.copy(i[n[e]]).invert(),XN.copy(ZN).multiply(i[e]),t[e].quaternion.copy(XN)}}}var nP=-1.22,rP={tall:.83,deep:.47},iP=Rj[$.PELVIS].y-Rj[$.THIGH_L].y,aP=.03,oP=.1,sP=.7,cP=(e,t,n)=>e<t?t:e>n?n:e,lP=(e,t,n)=>e+(t-e)*n,uP=(e,t,n)=>{let r=cP((n-e)/(t-e),0,1);return r*r*(3-2*r)},dP=new Et(0,0,0,`YXZ`),fP=new z,pP=new z,mP=new z,hP=new z,gP=new G,_P=new G,vP=new G,yP=new G,bP=new G,xP=new G,SP=new G,CP=new G,wP=new G,TP=new G,EP=new z,DP=new G;function OP(){return{isBoard:!1,firstPerson:!1,chesty:!1,crouch:0,impact:0,edge:0,fore:0,slip:0,lookYaw:0,time:0,speed:0,air:0,grab:0,brake:0,crash:0,seat:0,plantL:0,plantR:0,skatePush:0,skateReach:0,skateDrive:0,ankleL:new G,ankleR:new G,footQL:new z,footQR:new z,grabPoint:new G,groundUnder:()=>-1/0}}function kP(e){let{P:t,Q:n,chain:r,solveLeg:i,solveArm:a,commit:o}=e,s=new G,c={flex:0,tuck:0,pelvisX:0,pelvisY:0,pelvisYaw:0,pelvisRoll:0,spineX:0,spineY:0,spineZ:0,chestX:0,chestY:0,chestZ:0,headX:0,headY:0,headZ:0},l=e=>{let t=Math.abs(e.edge),n=uP(.62,.96,e.crouch),r=cP(.17+e.crouch*.52+e.impact*.42+t*.16+e.brake*.14+e.skateDrive*e.skatePush*.12,0,.96),i=(e.ankleL.x+e.ankleR.x)*.5,a=(e.ankleL.y+e.ankleR.y)*.5,o=(e.ankleL.z+e.ankleR.z)*.5,l=lP(rP.tall,rP.deep,r);s.set(i+e.edge*.21,a+l+iP,o+.06+r*.15+e.brake*.05+e.fore*-.05),c.pelvisX=-.14-r*.36-n*.22,c.pelvisYaw=-e.edge*.12-e.slip*.12,c.pelvisRoll=-e.edge*.32,c.spineX=-.1-r*.14-e.skatePush*e.skateDrive*.16-n*.16,c.spineY=-e.edge*.1,c.spineZ=e.edge*.18,c.chestX=-.13-r*.16-e.fore*.08-n*.18,c.chestY=-e.edge*.2+(e.plantL-e.plantR)*.14,c.chestZ=e.edge*.2;let u=c.pelvisX+c.spineX+c.chestX;c.headX=-u*.86+.02,c.headY=-(c.pelvisYaw+c.spineY+c.chestY)*.7,c.headZ=-(c.pelvisRoll+c.spineZ+c.chestZ)*.8,c.flex=r,c.tuck=n},u=e=>{let t=Math.max(0,e.edge),n=Math.max(0,-e.edge),r=cP(.24+e.crouch*.5+e.impact*.42+n*.26+t*.12,0,.96),i=(e.ankleL.y+e.ankleR.y)*.5,a=lP(rP.tall-.02,rP.deep,r),o=t*.2-n*.25;s.set(Math.cos(nP+Math.PI/2)*o+(e.ankleL.x+e.ankleR.x)*.5,i+a+iP,-Math.sin(nP+Math.PI/2)*o+(e.ankleL.z+e.ankleR.z)*.5),c.pelvisX=-.14-r*.2-t*.18+n*.14,c.pelvisYaw=-1.08,c.pelvisRoll=0,c.spineX=-.08-r*.12-t*.1,c.spineY=.14,c.spineZ=0,c.chestX=-.08-r*.14+n*.06,c.chestY=.18-e.edge*.1,c.chestZ=-e.edge*.08;let l=c.pelvisYaw+c.spineY+c.chestY;c.headY=cP(-l*.92,-1.25,1.25),c.headX=-(c.pelvisX+c.spineX+c.chestX)*.7,c.headZ=0,c.flex=r,c.tuck=0},d=e=>{e.crash>.001&&f(e),e.seat>.001&&p(e),e.firstPerson&&(s.z+=oP*(1-e.seat)),t[$.PELVIS].copy(s),n[$.PELVIS].setFromEuler(dP.set(c.pelvisX,c.pelvisYaw,c.pelvisRoll)),fP.setFromEuler(dP.set(c.spineX,c.spineY,c.spineZ)),r($.SPINE,fP),pP.setFromEuler(dP.set(c.chestX,c.chestY,c.chestZ)),r($.CHEST,pP),mP.setFromEuler(dP.set(c.headX*.4,c.headY*.35,c.headZ*.4)),r($.NECK,mP),hP.setFromEuler(dP.set(c.headX*.6,c.headY*.65,c.headZ*.6)),r($.HEAD,hP)},f=e=>{let t=e.crash;s.y=lP(s.y,Math.min(e.ankleL.y,e.ankleR.y)+.14,t),s.z=lP(s.z,s.z+.32,t),c.pelvisX=lP(c.pelvisX,.78,t),c.spineX=lP(c.spineX,.3,t),c.chestX=lP(c.chestX,.2,t),c.pelvisRoll=lP(c.pelvisRoll,.3,t),c.chestZ=lP(c.chestZ,-.2,t),c.headX=lP(c.headX,-.28,t)},p=e=>{let t=e.seat;s.lerp(W,t),c.pelvisX=lP(c.pelvisX,.2,t),c.pelvisYaw=lP(c.pelvisYaw,0,t),c.pelvisRoll*=1-t,c.spineX=lP(c.spineX,-.04,t),c.spineY*=1-t,c.spineZ*=1-t,c.chestX=lP(c.chestX,-.1,t),c.chestY*=1-t,c.chestZ*=1-t,c.headX=lP(c.headX,.02,t),c.headY=lP(c.headY,0,t),c.headZ*=1-t},m=e=>{let n=t[$.PELVIS];if(e.isBoard){let e=-Math.sin(nP),t=-Math.cos(nP);bP.set(e,.08,t-.28),xP.set(e,.08,t+.22)}else{let t=e.edge*.55;bP.set(t+.03*(n.x-e.ankleL.x),.15,-1),xP.set(t-.03*(e.ankleR.x-n.x),.15,-1)}e.seat>.001&&(bP.lerp(DP.set(0,1,-1),e.seat),xP.lerp(DP.set(0,1,-1),e.seat)),i($.THIGH_L,e.ankleL,e.footQL,bP),i($.THIGH_R,e.ankleR,e.footQR,xP)},h=(e,t,n)=>{DP.copy(t).addScaledVector(n,DM);let r=e.groundUnder(DP)+aP;if(DP.y>=r)return;let i=cP((r-t.y)/DM,-.999,.6),a=Math.hypot(n.x,n.z)||1,o=Math.sqrt(1-i*i)/a;n.set(n.x*o,i,n.z*o)},g=(e,n,r,i)=>{let a=t[$.PELVIS],{flex:o,tuck:s}=c,l=n.chesty?.62:n.firstPerson?.36:.44,u=n.chesty?.37:n.firstPerson?.42:.33,d=n.chesty?-.24:n.firstPerson?-.16:.06,f=n.impact*.09,p=Math.sin(n.time*3.1)*.016*Math.min(1,n.speed/12),m=a.x*.75+r*(u+f-o*.02)-n.edge*.05,h=a.y+d-o*.04-f*.6+i*.1+n.skatePush*(n.skateReach*.16-n.skateDrive*.09)+r*p,g=a.z-l-o*.08-i*.16-n.skatePush*n.skateReach*.26;e.set(lP(m,a.x+r*.2,s),lP(h,a.y+.1,s),lP(g,a.z-.52,s)),_(e,n,r)},_=(e,t,n)=>{if(!t.chesty)return;let r=cP(n*t.lookYaw/sP,0,1);e.z+=r*.72,e.y-=r*.12,e.x+=n*r*.2},v=(e,t,n,r)=>{let{tuck:i}=c;e.set(n*.2,-.88,.42),e.lerp(DP.set(n*.22,-.92,-.32),cP(r,0,1)),i>0&&e.lerp(DP.set(n*.1,-.2,.97),i),t.skatePush>.01&&e.lerp(DP.set(n*.14,-.74,t.skateReach>0?.25:.7),t.skatePush),t.air>.01&&e.lerp(DP.set(n*.34,-.62,.7),t.air),e.normalize()},y=e=>{if(g(SP,e,-1,e.plantL),g(CP,e,1,e.plantR),v(gP,e,-1,e.plantL),v(_P,e,1,e.plantR),e.grab>.02&&e.air>.05){let t=e.grab*e.air;CP.lerp(e.grabPoint,t),_P.lerp(DP.set(.5,.1,.86),t).normalize()}},b=e=>{let{flex:n}=c,r=t[$.PELVIS],i=Math.cos(nP),a=Math.sin(nP),o=(e,t,n,o)=>e.set(r.x+t*i-n*a,r.y+o,r.z-t*a-n*i),s=Math.sin(e.time*2.2)*.014;o(SP,-.46-n*.04,.26,.12-n*.06+e.edge*.05+s),o(CP,.4,.2,.02-n*.05-e.edge*.05-s),e.firstPerson&&(SP.set(r.x-.32,r.y-.08+s,r.z-.46),CP.set(r.x+.42,r.y-.14-s,r.z+.06),_(SP,e,-1),_(CP,e,1)),gP.set(.1,-.86,.5).normalize(),_P.set(.1,-.86,.5).normalize(),e.air>.01&&(SP.y+=e.air*.1,CP.y+=e.air*.14),e.grab>.02&&e.air>.05&&CP.lerp(e.grabPoint,e.grab*e.air)},x=e=>{if(e.seat<=.001)return;let n=t[$.PELVIS];SP.lerp(DP.set(n.x-.24,n.y+.03,n.z-.42),e.seat),CP.lerp(DP.set(n.x+.24,n.y+.03,n.z-.42),e.seat),gP.lerp(DP.set(-.14,-.86,-.48),e.seat).normalize(),_P.lerp(DP.set(.14,-.86,-.48),e.seat).normalize()},S=(e,n,r,i)=>{let o=t[$.CHEST];DP.subVectors(r,o).setY(0),DP.lengthSq()<1e-4&&DP.set(0,0,-1),QN(EP,i,DP),TP.set(0,0,pM).applyQuaternion(EP),wP.copy(r).add(TP);let s=n<0?vP:yP;s.set(n*.82,-.26,.5),a(e,wP,EP,s)};return{solve:e=>{e.isBoard?u(e):l(e),d(e),m(e),e.isBoard?b(e):y(e),x(e),e.isBoard||(h(e,SP,gP),h(e,CP,_P)),S($.UPPER_ARM_L,-1,SP,gP),S($.UPPER_ARM_R,1,CP,_P),o()}}}var AP=[.06,.18,.44,.64,.82,.96],jP=[.06,.18,.32,.44,.64,.82,.96],MP=1,NP=4,PP=2,FP=.44,IP=.48,LP=-.38,RP=.085,zP=.015,BP=new G,VP=(e,t)=>{if(e>.56){let n=(e-.56)/.44;return n*n*t}if(e<.24){let n=(.24-e)/.24;return n*n*t*.35}return 0};function HP(e){let t=new Float64Array(AP.length),n={right:new G,up:new G,fwd:new G,x:0,y:0,z:0,upY:1},r=e=>{n.right.set(1,0,0).applyQuaternion(e.quat),n.up.set(0,1,0).applyQuaternion(e.quat),n.fwd.set(0,0,-1).applyQuaternion(e.quat),n.x=e.x,n.y=e.y,n.z=e.z,n.upY=Math.max(.32,n.up.y)},i=(r,i,a,o)=>{let{right:s,fwd:c}=n,l=Math.cos(o),u=o<-.015?1:o>zP?-1:0;for(let o=0;o<AP.length;o++){let d=AP[o],f=-((r.bootAt-d)*r.length+a),p=n.x+s.x*i+c.x*f,m=n.y+s.y*i+c.y*f,h=n.z+s.z*i+c.z*f,g=e.sampleHeight(p,h)-m,_=r.halfWidth(d);if(u!==0){let t=u*_*l;g=Math.max(g,e.sampleHeight(p+s.x*t,h+s.z*t)-(m+s.y*t))}else g=Math.max(g,e.sampleHeight(p-s.x*_,h-s.z*_)-(m-s.y*_)),g=Math.max(g,e.sampleHeight(p+s.x*_,h+s.z*_)-(m+s.y*_));t[o]=g*n.upY}},a=(e,n)=>{let r=(AP[NP]-AP[MP])*e.length;n.pitch=Math.max(-.44,Math.min(FP,Math.atan2(t[NP]-t[MP],r)));let i=Math.max(0,.5*(t[NP]+t[MP])-t[PP]);n.concave=Math.min(RP,i*1.05)},o=(e,n,r,i,a)=>{let o=Math.cos(n),s=Math.abs(Math.sin(n)),c=Math.sin(a.pitch),l=Math.cos(a.pitch),u=-1/0;for(let n=0;n<AP.length;n++){let a=AP[n],d=(e.bootAt-a)*e.length,f=e.rise(a)+VP(a,r),p=(-e.halfWidth(a)*s+f*o)*l-d*c;u=Math.max(u,t[n]+i-p)}a.lift=Math.max(LP,Math.min(IP,u))},s=(t,n,r)=>{let i=1/0;for(let a=0;a<jP.length;a++){let o=jP[a],s=(n.bootAt-o)*n.length,c=n.halfWidth(o),l=n.rise(o)+VP(o,r);for(let n=-1;n<=1;n++){BP.set(n*c,l,s).applyMatrix4(t.matrixWorld);let r=BP.y-e.sampleHeight(BP.x,BP.z);r<i&&(i=r)}}return i};return{frame:n,setFrame:r,fit:(e,t,n,r,s,c,l)=>{i(e,t,n,r),a(e,l),o(e,r,s,c,l)},settle:(e,t,r,i)=>{let a=i/n.upY;for(let i=0;i<2;i++){let i=s(e,t,r);if(a-i<=.001)return i;e.position.y+=Math.min(.45,(a-i)*n.upY),e.updateMatrixWorld(!0)}return s(e,t,r)}}}var UP=3.5,WP=.45,GP=3.5,KP=[.77,.825,.9],qP=7,JP=7,YP=new G(0,1,0),XP=pe.clamp,ZP=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-r*n));function QP(e,t){e.setRGB(t[0]/255,t[1]/255,t[2]/255,s)}function $P(e=null){let t=new kt,n=new kt,r=new kt;t.add(n,r);let i=UM(r),a=BN(n),o=e?HP(e):null,s=e?PN(t,e):null,c=kP(tP(i.rig)),l=OP(),d={minClearLCm:0,minClearRCm:0,minVertLCm:0,minVertRCm:0,powSinkL:0,powSinkR:0,concaveFlexL:0,concaveFlexR:0,dyL:0,dyR:0,dpLDeg:0,dpRDeg:0,surface:`powder`},f={pitch:0,concave:0,lift:0},p={pitch:0,concave:0,lift:0},m={air:0,grab:0,flexL:0,flexR:0,sinkL:0,sinkR:0,dust:0,crash:0,brake:0,flow:0},h={amount:0,position:new G,quaternion:new z,firstPerson:!0},g={x:NaN,z:NaN},_=new z,v=new z,y=!1,x=new u,S=new z,C=new G,w=new z,T=new j(1,1,1),E=new j(.32,.45,.68),D=new j,O=new j,k=new j,A=new G(.4,.5,.5),M={shape:null,lat:0,lead:0},N={shape:null,lat:0,lead:0},P=[M,N],F=[M],I=null;l.groundUnder=t=>!I||!I.grounded||!e||h.amount>0?-1/0:(C.copy(t).applyMatrix4(r.matrixWorld),e.sampleHeight(C.x,C.z)-I.y);let L=e=>{let t=e.discipline===`board`;a.setModel(re(e),t),i.use(t,a.state.low?`low`:`high`);let{palette:n}=i;QP(n[ij.JACKET],ut(`jacket`,e.jacket).rgb),QP(n[ij.PANTS],ut(`pants`,e.pants).rgb),QP(n[ij.GLOVES],ut(`gloves`,e.gloves).rgb),n[ij.HELMET].setHex(ut(`helmet`,e.helmet).hex),n[ij.LENS].setHex(ut(`goggles`,e.goggles).hex),n[ij.POLE].setHex(ut(`poles`,e.poles).hex)},ee=(e,t,n,r,i,a)=>{if(!n)return;let o=e.normal,s=o.x*t.x+o.y*t.y+o.z*t.z,c=Math.max(0,s)*.86+Math.max(0,(s+.06)/1.06)*.14,l=XP(.42+.58*o.y,.16,1),u=r?.3:a;k.copy(n.groundBounceColor).multiplyScalar(.64),D.copy(k).lerp(n.shadowSkyColor,l).multiplyScalar(n.shadowFillStrength*.84),O.copy(n.sunColor).multiplyScalar(n.sunIntensity*c*u),T.setRGB((D.r+O.r)*KP[0],(D.g+O.g)*KP[1],(D.b+O.b)*KP[2]),E.setRGB((D.r*.9+O.r*.52)*KP[0],(D.g*.9+O.g*.52)*KP[1],(D.b*.9+O.b*.52)*KP[2]);let d=r?.3:.24+.24*a;PM.uFillAmount.value=i?d*(.48+.38*a):d,PM.uFillGround.value.copy(n.groundBounceColor).lerp(n.sunColor,r?.12:.42),PM.uFillSky.value.copy(n.shadowSkyColor),PM.uFillRim.value.copy(n.shadowSkyColor).lerp(n.sunColor,r?.22:.48)},R=(e,t,n,r,i)=>{if(!e.grounded||e.crashed)return 0;let a=Math.abs(e.edgeAngle),o=Math.abs(Math.sin(e.slipAngle||0));if(n)return XP((a*.26+o*.24)*Math.min(1,e.speed/8),0,.28);if(!t)return 0;let s=e.foreAft||0;return XP(.62-XP((e.speed-5)/16,0,1)*.25-Math.max(0,-s)*.24+Math.max(0,s)*.18+(e.landImpact||0)*.3+a*.14+o*.16+i*(e.insideUnweight||0)*.14+XP(r*3.5,0,.2),.22,.94)},te=(e,t,n,r,i,a)=>{let o=e.uniforms;o.uFlex.value=t,o.uBend.value=t*.35,o.uChatter.value=n,o.uSink.value=r,o.uRoll.value=i,o.uFlow.value=m.flow,o.uSnowLit.value.copy(T),o.uSnowShade.value.copy(E),e.mesh.material.depthWrite=r<.02,e.mesh.castShadow=a},B=(e,t,n,r)=>{let i=t.grounded&&!t.crashed&&t.speed>GP&&n>.035;e.bow.mesh.visible=i,i&&(e.bow.uniforms.uTime.value=r,e.bow.uniforms.uAmount.value=XP(n,0,1.15),e.bow.uniforms.uLit.value.copy(T),e.bow.uniforms.uShade.value.copy(E))},ne=(e,t,r,i)=>{let s=a.state.isBoard,{shape:c}=a.state,l=e.edgeAngle,u=s?0:e.insideUnweight||0,g=s?0:e.scissorSpread||0,_=-l*(l>0?.96:.86),v=s?_:-l*(l<0?.96:.86),y=a.halfGap(),b=e.surface?e.surface.id:`powder`,x=b===`powder`,S=b===`corn`,C=m.air*(.12+m.grab*.4);a.pivot.position.set(0,m.air*(-e.crouch*.14+C),-m.air*m.grab*.22),a.pivot.rotation.set(m.air*(m.grab*.42+e.foreAft*.18),m.air*(m.grab*.46+e.shiftyAngle),0);let w=s?0:e.turnLead*.09+g*.11,T=s?0:-e.turnLead*.09-g*.11;h.amount===0&&(f.pitch=p.pitch=f.concave=p.concave=f.lift=p.lift=0);let E=e.grounded&&o&&h.amount===0;if(o&&o.setFrame(e),E){let e=a.cushion(x);o.fit(c,-y,w,_,m.flexL,e,f),s?Object.assign(p,f):o.fit(c,y,T,v,m.flexR,e,p)}let D=e.grounded?e.landImpact*.095+Math.abs(l)*.036+Math.min(.03,e.speed*.0011):m.grab*.026,O=e.grounded?1+XP(u*.38,-.3,.42):1,k=e.grounded?1-XP(u*.38,-.42,.3):1,A=i?1:Math.min(1,t*16);m.flexL+=(D*O+f.concave-m.flexL)*A,m.flexR+=(D*k+p.concave-m.flexR)*A;let j=e.grounded?.01*e.surface.chatter*Math.min(1,e.speed/16):0,P=e.grounded?.004*e.surface.chatter*Math.min(1,e.speed/18):0,F=e.grounded&&u<0?-u:0,I=e.grounded&&u>0?u:0,L=(e,t,n,i,a,o,s,c)=>{e.mesh.rotation.set(i+s*.045,0,a),e.mesh.position.set(t,n+s*.036+Math.sin(r*c)*P,o)};s?L(a.board,0,(f.lift+p.lift)*.5+Math.abs(Math.sin(_))*.015,(f.pitch+p.pitch)*.5,_,0,0,72):(L(a.left,-y,f.lift,f.pitch,_,w,F,75),L(a.right,y,p.lift,p.pitch,v,T,I,69)),h.amount>0&&St(a,h.amount),n.updateMatrixWorld(!0);let ee=0,z=0;if(E){let e=a.cushion(x);s?ee=z=o.settle(a.board.mesh,c,m.flexL,e):(ee=o.settle(a.left.mesh,c,m.flexL,e),z=o.settle(a.right.mesh,c,m.flexR,e))}let ne=i?1:1-Math.exp(-t*(e.grounded?8.5:5.5));m.sinkL+=((h.amount>0?0:R(e,x,S,f.concave,1))-m.sinkL)*ne,m.sinkR+=((h.amount>0?0:R(e,x,S,p.concave,-1))-m.sinkR)*ne;let re=t=>!(e.grounded&&t>.25);if(s)te(a.board,m.flexL,Math.sin(r*72)*j,m.sinkL*.8,-_/.96,re(m.sinkL));else{te(a.left,m.flexL,Math.sin(r*72)*j*(.85+.3*O),m.sinkL,-_/.96,re(m.sinkL)),te(a.right,m.flexR,Math.sin(r*67+2.1)*j*(.85+.3*k),m.sinkR,-v/.96,re(m.sinkR));let t=h.amount>0?0:e.bowWave||0;B(a.left,e,t*(l>.08?1.08:l<-.08?.44:.92),r),B(a.right,e,t*(l<-.08?1.08:l>.08?.44:.92),r)}let ie=o?o.frame.upY:1;d.minClearLCm=+(ee*ie*100).toFixed(2),d.minClearRCm=+(z*ie*100).toFixed(2),d.minVertLCm=+(ee*100).toFixed(2),d.minVertRCm=+(z*100).toFixed(2),d.powSinkL=+m.sinkL.toFixed(3),d.powSinkR=+m.sinkR.toFixed(3),d.concaveFlexL=+(f.concave*100).toFixed(2),d.concaveFlexR=+(p.concave*100).toFixed(2);let ae=s?a.board.mesh:a.left.mesh,oe=s?a.board.mesh:a.right.mesh;d.dyL=+(ae.position.y*100).toFixed(2),d.dyR=+(oe.position.y*100).toFixed(2),d.dpLDeg=+pe.radToDeg(f.pitch).toFixed(1),d.dpRDeg=+pe.radToDeg(p.pitch).toFixed(1),d.surface=b,M.shape=N.shape=c,M.lat=-y,N.lat=y,M.lead=w,N.lead=T},ie=(e,t,n,i,o,s,u)=>{let d=a.state.isBoard;r.position.set(e.x,e.y,e.z),e.grounded?_.setFromAxisAngle(YP,-e.yaw):_.copy(e.bodyQuat||e.quat),!y||i?(v.copy(_),y=!0):v.slerp(_,1-Math.exp(-t*(e.grounded?m.air>.02?14:28:26))),r.quaternion.copy(v),h.amount>0&&(r.position.lerp(h.position,h.amount),r.quaternion.slerp(h.quaternion,h.amount)),r.updateMatrixWorld(!0),x.copy(r.matrixWorld).invert(),S.copy(r.quaternion).invert();let[f,p]=a.feetMeshes();l.ankleL.copy(a.anchors.left).applyMatrix4(f.matrixWorld).applyMatrix4(x),l.ankleR.copy(a.anchors.right).applyMatrix4(p.matrixWorld).applyMatrix4(x),f.getWorldQuaternion(w),l.footQL.copy(S).multiply(w).multiply(a.yawL),p.getWorldQuaternion(w),l.footQR.copy(S).multiply(w).multiply(a.yawR);let g=e.stanceMode;m.brake=ZP(m.brake,+(g===`SKID`||g===`HOLD`),JP,t),m.crash=i&&!e.crashed?0:ZP(m.crash,+!!e.crashed,qP,t),l.isBoard=d,l.firstPerson=o,l.chesty=s,l.crouch=e.crouch,l.impact=e.landImpact||0,l.edge=e.edgeAngle,l.fore=e.foreAft||0,l.slip=XP(e.slipAngle||0,-1,1),l.lookYaw=u,l.time=n,l.speed=e.speed,l.air=m.air,l.grab=m.grab,l.brake=m.brake,l.crash=m.crash,l.seat=h.amount,l.plantL=e.grounded?Math.sin(Math.min(1,e.polePlantL||0)*Math.PI):0,l.plantR=e.grounded?Math.sin(Math.min(1,e.polePlantR||0)*Math.PI):0;let b=e.skatePhase||0;if(l.skatePush=e.grounded?Math.max(e.skatePush||0,(e.poleStrokePulse||0)*.65):0,l.skateReach=Math.cos(b),l.skateDrive=Math.max(0,Math.sin(b)),m.grab>.02){let e=d?a.board.mesh:a.right.mesh;l.grabPoint.set(d?.1:-.04,.08,d?.05:-.36).applyMatrix4(e.matrixWorld).applyMatrix4(x)}c.solve(l)};return{group:t,applyGear:L,lastDiag:d,setSeated(e,t=null){h.amount=XP(e,0,1),t&&(h.position.copy(t.position),h.quaternion.copy(t.quaternion),h.firstPerson=t.firstPerson)},update(e,t,c,l,u=A,d=!1,f=0,p=1,_=!1,v=!1,y=null){I=e,n.position.set(e.x,e.y,e.z),n.quaternion.copy(e.quat),h.amount>0&&(n.position.lerp(h.position,h.amount),n.quaternion.slerp(h.quaternion,h.amount));let x=b();a.setLow(x),i.setLow(x),i.use(a.state.isBoard,x?`low`:`high`);let S=Number.isNaN(g.x)||Math.hypot(e.x-g.x,e.z-g.z)>UP||t>=WP;g.x=e.x,g.z=e.z,e.grounded&&!e.crashed&&(m.flow+=e.speed*t);let C=e.surface?e.surface.id:`powder`;e.grounded&&C===`powder`&&e.speed>5?m.dust=Math.min(.18,m.dust+t*(.06+Math.abs(e.slipAngle)*.16)):m.dust=Math.max(0,m.dust-t*(e.grounded?.08:.25)),PM.uFrost.value=XP(m.dust*2.1+(m.sinkL+m.sinkR)*.21,0,.72),ee(e,u,y,d,_,p);let w=+!e.grounded;m.air=S?w:ZP(m.air,w,e.grounded?14:18,t),m.grab+=((e.grabbing&&!e.grounded?1:0)-m.grab)*Math.min(1,t*14),ne(e,t,l,S);let T=!e.crashed||c;if(r.visible=T,T){let{hidden:n}=i,r=h.amount>.5,o=r?h.firstPerson:!c,s=v&&!r;n.x=+!!o,n.y=+!!s,n.z=a.state.isBoard&&s?1:0,n.w=o&&(s||r||a.state.isBoard)?1:0,ie(e,t,l,S,o,s,f)}if(s&&h.amount>0)s.hide();else if(s){let t=a.state.isBoard?F:P;s.update(e,o.frame,t,u,{isStorm:d,isAlpenglow:_,sunVis:p,thirdPerson:c})}h.amount=0}}}function eF(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function tF(e,t,n){let r=new Float32Array(t*t*t*3);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=t/e,o=0;for(let n=0;n<e;n++){let s=(n+.5)*a,c=Math.floor(s);for(let n=0;n<e;n++){let l=(n+.5)*a,u=Math.floor(l);for(let n=0;n<e;n++){let e=(n+.5)*a,d=Math.floor(e),f=9;for(let n=-1;n<=1;n++){let i=(c+n+t)%t;for(let a=-1;a<=1;a++){let o=(u+a+t)%t;for(let p=-1;p<=1;p++){let m=(d+p+t)%t,h=((i*t+o)*t+m)*3,g=d+p+r[h]-e,_=u+a+r[h+1]-l,v=c+n+r[h+2]-s,y=g*g+_*_+v*v;y<f&&(f=y)}}}i[o++]=1-Math.min(1,Math.sqrt(f))}}}return i}function nF(e,t,n){let r=new Float32Array(t*t*t);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=e=>e*e*(3-2*e),o=(e,n,i)=>r[(i%t*t+n%t)*t+e%t],s=0;for(let n=0;n<e;n++){let r=n/e*t,c=Math.floor(r),l=a(r-c);for(let n=0;n<e;n++){let r=n/e*t,u=Math.floor(r),d=a(r-u);for(let n=0;n<e;n++){let r=n/e*t,f=Math.floor(r),p=a(r-f),m=o(f,u,c)*(1-p)+o(f+1,u,c)*p,h=o(f,u+1,c)*(1-p)+o(f+1,u+1,c)*p,g=o(f,u,c+1)*(1-p)+o(f+1,u,c+1)*p,_=o(f,u+1,c+1)*(1-p)+o(f+1,u+1,c+1)*p;i[s++]=(m*(1-d)+h*d)*(1-l)+(g*(1-d)+_*d)*l}}}return i}function rF(e,t,n,r){let i=1/0,a=-1/0;for(let t=0;t<e.length;t++)e[t]<i&&(i=e[t]),e[t]>a&&(a=e[t]);let o=255/Math.max(1e-6,a-i);for(let a=0;a<e.length;a++)t[a*r+n]=Math.round((e[a]-i)*o)}function iF(e=48){let n=eF(5357735),r=tF(e,3,n),i=tF(e,6,n),a=tF(e,12,n),o=tF(e,9,n),s=tF(e,18,n),c=nF(e,4,n),l=nF(e,8,n),u=nF(e,16,n),d=new Float32Array(e*e*e),f=new Float32Array(e*e*e);for(let e=0;e<d.length;e++){let t=r[e]*.625+i[e]*.25+a[e]*.125,n=c[e]*.57+l[e]*.29+u[e]*.14;d[e]=n-(t-1)>0?(n-(t-1)*.92)*t:0,f[e]=o[e]*.66+s[e]*.34}let p=new Uint8Array(e*e*e*2);rF(d,p,0,2),rF(f,p,1,2);let m=new Ne(p,e,e,e);return m.format=D,m.type=t,m.minFilter=Ut,m.magFilter=Be,m.wrapS=m.wrapT=m.wrapR=Jt,m.generateMipmaps=!0,m.unpackAlignment=1,m.needsUpdate=!0,m}function aF(e=256){let r=eF(2850325),i=e=>{let t=new Float32Array(e*e);for(let e=0;e<t.length;e++)t[e]=r();return{g:t,p:e}},a=[4,8,16,32,64].map(i),o=[4,8,16,32,64].map(i),s=e=>e*e*(3-2*e),c=({g:e,p:t},n,r)=>{let i=(n%1+1)%1*t,a=(r%1+1)%1*t,o=Math.floor(i),c=Math.floor(a),l=s(i-o),u=s(a-c),d=e[c*t+o],f=e[c*t+(o+1)%t],p=e[(c+1)%t*t+o],m=e[(c+1)%t*t+(o+1)%t];return(d*(1-l)+f*l)*(1-u)+(p*(1-l)+m*l)*u},l=(e,t,n)=>{let r=0,i=.52;for(let a of e)r+=c(a,t,n)*i,i*=.5;return r},u=new Float32Array(e*e),d=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=n/e,i=t/e,s=l(o,r+.31,i+.77)-.5,c=l(o,r+.63,i+.12)-.5;u[t*e+n]=l(a,r+s*.16,i+c*.16),d[t*e+n]=l(o,r-c*.09,i+s*.09)}let f=new Uint8Array(e*e*2);rF(u,f,0,2),rF(d,f,1,2);let p=new n(f,e,e,D,t);return p.minFilter=Ut,p.magFilter=Be,p.wrapS=p.wrapT=Jt,p.generateMipmaps=!0,p.anisotropy=4,p.unpackAlignment=1,p.needsUpdate=!0,p}var oF=`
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
        return a * 0.60 + b * 0.40 + (ridgeBias(xz) - basinBias(xz)) * 0.20 * ${K.localLandmarks?`1.0`:`0.0`} - resortBias(xz) * 0.15 - 0.05;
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
`,sF=`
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
`,cF=3,lF=640,uF=64,dF=100,fF=4,pF=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,mF=`
  uniform sampler2D uSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec2 o = uTexel * 0.5;
    gl_FragColor = (texture2D(uSrc, vUv + o) + texture2D(uSrc, vUv - o)
      + texture2D(uSrc, vUv + vec2(o.x, -o.y)) + texture2D(uSrc, vUv + vec2(-o.x, o.y))) * 0.25;
  }
`,hF=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,gF=`
  uniform float uNdcZ;
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, uNdcZ, 1.0);
  }
`,_F=`
  uniform sampler2D uCloudTex;
  uniform vec2 uCloudTexel;
  varying vec2 vUv;
  ${sF}
  void main() {
    vec4 quick = texture2D(uCloudTex, vUv);
    if (quick.a > 0.975 && quick.g < 0.02) discard;
    // Bicubic filtering matters only at cloud edges; one tap is enough inside.
    gl_FragColor = (quick.a > 0.86 || quick.a < 0.10) ? quick : bicubicClouds(vUv);
  }
`,vF=[`uSunDir`,`uCamPos`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uCloudCov`,`uStorm`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uOverlayOn`,`uSpan`,`uHasHeight`,`uHeightTex`,`uWindA`,`uWindB`,`uNoise2D`,`uNoise3D`],yF=(e,t,n)=>new w({depthTest:!1,depthWrite:!1,blending:0,uniforms:e,vertexShader:t,fragmentShader:n});function bF(e,t){let n=new w({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:204,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uCloudTex:t.uCloudTex,uCloudTexel:t.uCloudTexel,uNdcZ:{value:.99}},vertexShader:gF,fragmentShader:_F}),r=new Bt(e,n);return r.frustumCulled=!1,r.renderOrder=2.5,r.visible=!1,r}function xF(e,t){let n=new it(4,4,{type:Ue,format:ae,minFilter:Be,magFilter:Be,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),r=n.clone();e.uCloudTex.value=r.texture;let a={uInvProj:{value:new u},uCamWorld:{value:new u}};for(let t of vF)a[t]=e[t];let o=yF(a,hF,oF),s=yF({uSrc:{value:n.texture},uTexel:e.uCloudTexel},pF,mF),c=new i(2,2),l=e=>{let t=new Bt(c,e);t.frustumCulled=!1;let n=new be;return n.add(t),n},d=l(o),f=l(s),p=new lt(-1,1,1,-1,0,1),m=bF(c,e);t.add(m);let h=null,g=null,_=new Pt,v=new u,y=new G;t.onBeforeRender=(e,n,r)=>{h=e,r.isPerspectiveCamera&&y.setFromMatrixPosition(r.matrixWorld).distanceToSquared(t.position)<fF&&(g=r)};let b=()=>{h.getDrawingBufferSize(_);let t=Math.max(uF,Math.min(lF,Math.ceil(_.x/cF))),i=Math.max(uF,Math.round(t*_.y/Math.max(1,_.x)));(n.width!==t||n.height!==i)&&(n.setSize(t,i),r.setSize(t,i)),e.uCloudTexel.value.set(1/t,1/i)},x=()=>{g.updateMatrixWorld(),a.uInvProj.value.copy(g.projectionMatrixInverse),a.uCamWorld.value.copy(g.matrixWorld),v.extractRotation(g.matrixWorldInverse.copy(g.matrixWorld).invert()),e.uCloudVP.value.multiplyMatrices(g.projectionMatrix,v);let t=g.projectionMatrix.elements;m.material.uniforms.uNdcZ.value=(t[10]*-100+t[14])/dF};return{overlay:m,render:()=>{if(!h||!g)return;b(),x();let t=h.getRenderTarget(),i=h.autoClear;h.autoClear=!1,h.setRenderTarget(n),h.render(d,p),h.setRenderTarget(r),h.render(f,p),h.setRenderTarget(t),h.autoClear=i,e.uHasClouds.value=1}}}var SF=`
      uniform vec3 uSunDir, uSunColor, uHorizon, uFogColor, uLowColor;
      uniform vec3 uCloudSun, uCloudAmbHi, uCamPos, uFarGround, uMistColor;
      uniform float uSunAz, uCirrus, uStorm, uStarVis, uHasClouds, uOverlayOn, uAltMix, uDip, uFogDensity, uMistAmt;
      uniform vec2 uWindC, uCloudTexel;
      uniform mat4 uCloudVP;
      uniform sampler2D uRayLut, uMieLut, uRayLutHi, uMieLutHi, uNoise2D, uCloudTex;
      varying vec3 vRayDir;
${vp}

      const float PI = 3.14159265;
      const float EARTH_R = 6360000.0;
      const float DIP_LO = ${Kt(Rt).toFixed(6)};
      const float DIP_HI = ${Kt(Qe).toFixed(6)};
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

      ${sF}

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
          float hg0 = max(uCamPos.y - ${Fe.toFixed(1)}, 1.0);
          float disc = max(d.y * d.y - 2.0 * hg0 / EARTH_R, 0.0);
          float tg = EARTH_R * (-d.y - sqrt(disc));
          float gf = aerialHaze(tg, uCamPos.y, ${Fe.toFixed(1)}, uFogDensity, HAZE_MAX);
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
`;function CF(e,t=192){let r=e?.meta?.outerHalfSpan;if(!r||typeof e.sampleRawDEM!=`function`)return null;let i=new Uint16Array(t*t);for(let n=0;n<t;n++){let a=-r+2*r*(n+.5)/t;for(let o=0;o<t;o++){let s=-r+2*r*(o+.5)/t;i[n*t+o]=Ke.toHalfFloat(e.sampleRawDEM(s,a).elev)}}let a=new n(i,t,t,V,Ue);return a.minFilter=a.magFilter=Be,a.wrapS=a.wrapT=Tt,a.unpackAlignment=2,a.needsUpdate=!0,{tex:a,span:r}}function wF(e,t){let n=eF(7999973),r=new Float32Array(4096);for(let e=0;e<r.length;e++)r[e]=n();let i=e=>e*e*(3-2*e),a=e=>(e%64+64)%64,o=(e,t)=>{let n=Math.floor(e),o=Math.floor(t),s=i(e-n),c=i(t-o),l=(e,t)=>r[a(t)*64+a(e)];return(l(n,o)*(1-s)+l(n+1,o)*s)*(1-c)+(l(n,o+1)*(1-s)+l(n+1,o+1)*s)*c},s=(e,t)=>{let n=0,r=.56,i=e,a=t;for(let e=0;e<4;e++){n+=(1-Math.abs(2*o(i,a)-1))*r,r*=.5;let e=i*1.62-a*1.18+3.1;a=i*1.18+a*1.62-1.7,i=e}return n},c=pe.smoothstep,l=25921,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l),p=new Float32Array(l);for(let n=0,r=0;n<=160;n++){let i=-4e4+n*500;for(let n=0;n<=160;n++,r++){let a=-4e4+n*500,l=Math.max(Math.abs(a)-t,Math.abs(i)-t,0),d=e.sampleRawDEM(Math.max(-t+1,Math.min(t-1,a)),Math.max(-t+1,Math.min(t-1,i))).elev,m=c(i+.46*a+3e3,-6e3,4e3),h=c(-i,3e4,4e4)*350,g=d+(1650+o(a/5200,i/5200)*130+h+m*(1350+2050*s(a/9e3,i/9e3))-d)*c(l,0,7e3),_=0;if(a<-23e3){let e=-17800-.18*(a+23800),t=-22700+.42*(a+23800);_=c(Math.min(i-t,e-i),-300,500),g+=(Fe-g)*_}p[r]=g-(l<1?25:0),f[r]=_*c(l,0,9e3),u[r*3]=a,u[r*3+1]=p[r],u[r*3+2]=i}}let m=(e,t)=>p[Math.max(0,Math.min(160,t))*161+Math.max(0,Math.min(160,e))];for(let e=0,t=0;e<=160;e++)for(let n=0;n<=160;n++,t++){let r=(m(n+1,e)-m(n-1,e))/1e3,i=(m(n,e+1)-m(n,e-1))/1e3,a=1/Math.sqrt(r*r+i*i+1);d[t*3]=-r*a,d[t*3+1]=a,d[t*3+2]=-i*a}let h=t-350,g=[];for(let e=0;e<160;e++)for(let t=0;t<160;t++){let n=-4e4+t*500,r=-4e4+e*500;if(n>=-h&&n+500<=h&&r>=-h&&r+500<=h)continue;let i=e*161+t,a=i+1,o=i+160+1,s=o+1;g.push(i,o,a,a,o,s)}let _=new T;_.setAttribute(`position`,new xe(u,3)),_.setAttribute(`normal`,new xe(d,3)),_.setAttribute(`aLake`,new xe(f,1)),_.setIndex(new xe(new Uint16Array(g),1));let v={uSunDir:{value:new G(.4,.5,.5)},uSunColor:{value:new j(1,1,1)},uShadow:{value:new j(.3,.45,.75)},uBounce:{value:new j(.4,.5,.7)},uFog:{value:new j(.42,.57,.7)},uZenith:{value:new j(.03,.06,.15)},uCamPos:{value:new G},uSunI:{value:2},uFill:{value:.6},uFogD:{value:46e-6},uAlt:{value:1900},uDens:{value:.4},uTwilight:{value:0},uStorm:{value:0}},y=new w({uniforms:v,vertexShader:`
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
    `}),b=new Bt(_,y);return b.frustumCulled=!1,{mesh:b,uniforms:v}}var TF=52e3,EF=24e3,DF=4500,OF=6e3,kF=`
  varying vec3 vLayerPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vLayerPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,AF=`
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
`,jF=e=>e-Math.floor(e);function MF(e,t){let n={uSunDir:{value:new G(0,1,0)},uSunColor:{value:new j},uShadowColor:{value:new j},uFogColor:{value:new j},uCamPos:{value:new G},uDensity:{value:0},uTwilight:{value:0},uAlt:{value:0},uLandmarks:{value:+!!K.localLandmarks},uSpan:{value:e?e.span:EF},uHeightTex:{value:e?e.tex:null},uNoise2D:{value:t},uWindA:{value:new Pt},uWindB:{value:new Pt}},r=new w({...$S,side:2,uniforms:n,vertexShader:kF,fragmentShader:AF}),a=new i(TF,TF);a.rotateX(-Math.PI/2);let o=new Bt(a,r);return o.renderOrder=2,o.visible=!!e,{mesh:o,update:(e,t,i,a,s)=>{o.position.y=t.valleyCloudAlt,n.uSunDir.value.copy(i),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor);let c=1-pe.smoothstep(e.y,DF,OF);n.uDensity.value=t.valleyCloudDensity*c,r.visible=c>.001,n.uAlt.value=t.valleyCloudAlt,n.uTwilight.value=a,n.uCamPos.value.copy(e),n.uWindA.value.set(jF(s*26e-5),jF(s*11e-5)),n.uWindB.value.set(jF(s*-47e-5),jF(s*19e-5))}}}var NF=42e3,PF=[48,32],FF=50,IF=64,LF=24e3,RF=3e3,zF=[.3,.4,.6],BF={alpenglow:1,morning:.18},VF=`
  varying vec3 vRayDir;
  void main() {
    vRayDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,HF=new j,UF=new j,WF=e=>e-Math.floor(e);function GF(){let e=new n(new Uint16Array(16384),IF,IF,ae,Ue);return e.minFilter=e.magFilter=Be,e.wrapS=e.wrapT=Tt,e}function KF(e,t,n,r){let i=e=>({value:e}),a={uRayLut:i(r.ray),uMieLut:i(r.mie),uRayLutHi:i(r.rayHigh),uMieLutHi:i(r.mieHigh),uNoise2D:i(t),uNoise3D:i(n),uHeightTex:i(e?e.tex:null),uHasHeight:i(+!!e),uSpan:i(e?e.span:LF),uCloudTex:i(null),uCloudVP:i(new u),uCloudTexel:i(new Pt(1/640,1/480)),uSunDir:i(new G(0,1,0)),uCamPos:i(new G)};for(let e of[`uSunColor`,`uHorizon`,`uFogColor`,`uLowColor`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uFarGround`,`uMistColor`])a[e]=i(new j);for(let e of[`uWindA`,`uWindB`,`uWindC`])a[e]=i(new Pt);for(let e of[`uSunAz`,`uCloudCov`,`uCirrus`,`uStorm`,`uStarVis`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uAltMix`,`uDip`,`uFogDensity`,`uMistAmt`,`uHasClouds`,`uOverlayOn`])a[e]=i(0);return a}function qF(e,t,n,r,i,a){e.uSunDir.value.copy(r),e.uSunAz.value=Math.atan2(r.x,-r.z),e.uSunColor.value.copy(n.sunColor),e.uHorizon.value.copy(n.skyHorizon),e.uFogColor.value.copy(n.fogColor),e.uCamPos.value.copy(t),e.uStorm.value=i,e.uCloudCov.value=i?.8:.3+n.cloudCoverage*.62,e.uCirrus.value=n.cirrusAmount,e.uStarVis.value=n.starVisibility,e.uCuBase.value=n.cloudBase,e.uCuTop.value=n.cloudTop,e.uDeckBase.value=n.deckBase,e.uDeckTop.value=n.deckTop,e.uDeckCov.value=n.deckCoverage,e.uAltMix.value=pe.smoothstep(t.y,RF,Qe),e.uDip.value=Kt(t.y),e.uFogDensity.value=n.fogDensity,e.uWindA.value.set(WF(a*31e-5),WF(a*12e-5)),e.uWindB.value.set(WF(a*53e-5),WF(a*-21e-5)),e.uWindC.value.set(WF(a*17e-5),WF(a*6e-5))}function JF(e,t,n,r,i){let a=t.sunColor,o=HF.copy(t.shadowSkyColor).multiplyScalar(1.15).lerp(UF.setRGB(.94*(.55+.45*a.r),.96*(.55+.45*a.g),.99*(.55+.45*a.b)),.62);e.uLowColor.value.copy(t.fogColor).lerp(o,.55*t.valleyCloudDensity+.3),e.uMistColor.value.copy(o),e.uMistAmt.value=Math.min(.9,t.valleyCloudDensity*.82*(1-.44*i)),e.uFarGround.value.copy(a).multiplyScalar(t.sunIntensity*Math.max(0,n.y)*(r?.45:1)).add(UF.copy(t.shadowSkyColor).multiplyScalar(t.shadowFillStrength*.85)).multiplyScalar(.92)}function YF(e,t,n){let r=pe.smoothstep(t.elDeg,-5,1);if(e.uCloudSun.value.copy(t.sunColor).multiplyScalar(t.sunIntensity*(n?.16:.98)*r),n){e.uCloudAmbHi.value.copy(t.skyHorizon).multiplyScalar(1.02),e.uCloudAmbLo.value.copy(t.skyHorizon).multiplyScalar(.6);return}let i=t.atmo?t.atmo.ambient:zF;e.uCloudAmbHi.value.setRGB(i[0],i[1],i[2]).multiplyScalar(1.35).lerp(t.skyHorizon,.34),e.uCloudAmbLo.value.copy(e.uCloudAmbHi.value).multiplyScalar(.62).lerp(t.groundBounceColor,.26)}function XF(e,t,n,r,i,a){let o=e.uniforms;e.mesh.position.y=-n.valleyCloudAlt,o.uSunDir.value.copy(r),o.uSunColor.value.copy(n.sunColor),o.uShadow.value.copy(n.shadowSkyColor),o.uBounce.value.copy(n.groundBounceColor),o.uFog.value.copy(n.fogColor),o.uZenith.value.copy(n.skyZenith),o.uCamPos.value.copy(t),o.uSunI.value=n.sunIntensity,o.uFill.value=n.shadowFillStrength,o.uFogD.value=n.fogDensity,o.uAlt.value=n.valleyCloudAlt,o.uDens.value=n.valleyCloudDensity,o.uTwilight.value=a,o.uStorm.value=i}function ZF(e=null){let t={ray:GF(),mie:GF(),rayHigh:GF(),mieHigh:GF()},n=aF(),r=CF(e),i=KF(r,n,iF(),t),a=new Bt(new wt(NF,PF[0],PF[1]),new w({side:1,depthWrite:!1,depthTest:!0,uniforms:i,vertexShader:VF,fragmentShader:SF}));a.frustumCulled=!1,a.renderOrder=FF;let o=xF(i,a),s=MF(r,n),c=r&&(K.localLandmarks||!e.far)?wF(e,r.span):null;c&&s.mesh.add(c.mesh);let l=null,u=e=>{if(e&&e!==l){t.ray.image.data=e.rayData,t.mie.image.data=e.mieData,t.rayHigh.image.data=e.rayDataHi,t.mieHigh.image.data=e.mieDataHi;for(let e of Object.values(t))e.needsUpdate=!0;l=e}};return{skyMesh:a,valleyCloudMesh:s.mesh,update(e,t,n,r){a.position.copy(e),u(t.atmo);let l=+(t.id===`storm`),d=BF[t.id]??0;qF(i,e,t,n,l,r),o.overlay.visible=e.y>Math.min(i.uDeckBase.value,i.uCuBase.value),i.uOverlayOn.value=+!!o.overlay.visible,JF(i,t,n,l,d),YF(i,t,l),s.update(e,t,n,d,r),c&&XF(c,e,t,n,l,d),o.render()}}}var QF=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,$F=.00145,eI=.0018,tI=1.45,nI=3,rI=`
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

    float feather = max(uRadius * 0.48, ${$F});
    float trench = (1.0 - smoothstep(max(0.0, uRadius - feather * 0.75), uRadius + feather, dist)) * uDepth;

    float bermWidth = max(uRadius * 0.72, ${eI});
    float bermT = (dist - (uRadius + feather * ${tI})) / bermWidth;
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
`,iI=`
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
`,aI=`
  uniform sampler2D uPrev;
  varying vec2 vUv;
  void main() { gl_FragColor = texture2D(uPrev, vUv); }
`;function oI(e,t,n){let r=new w({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:QF,fragmentShader:e}),i=new Bt(n,r);i.frustumCulled=!1;let a=new be;return a.add(i),{scene:a,uniforms:t}}function sI(e){let t=Math.max(e*.48,$F),n=Math.max(e*.72,eI);return e+t*tI+n*nI}function cI(){let e=new i(2,2);return{stamp:oI(rI,{uPrev:{value:null},uSegA0:{value:new Pt},uSegA1:{value:new Pt},uSegB0:{value:new Pt},uSegB1:{value:new Pt},uTwin:{value:0},uRadius:{value:.002},uDepth:{value:.85},uBerm:{value:.72},uGlint:{value:.65},uBermSkew:{value:0}},e),scroll:oI(iI,{uPrev:{value:null},uShift:{value:new Pt},uFade:{value:0}},e),copy:oI(aI,{uPrev:{value:null}},e),camera:new lt(-1,1,1,-1,0,1)}}var lI=7,uI=48,dI=.36,fI=.42,pI=1.4,mI=.5,hI=1e-5,gI=.02,_I={minFilter:Be,magFilter:Be,format:ae,type:t,depthBuffer:!1,stencilBuffer:!1},vI=class{constructor(e,t,n){this.span=e,this.res=t,this.recenterM=n,this.originX=0,this.originZ=0,this.front=new it(t,t,_I),this.back=new it(t,t,_I)}clear(e,t,n){this.originX=t,this.originZ=n;for(let t of[this.front,this.back])t.scissorTest=!1,e.setRenderTarget(t),e.clear(!0,!1,!1)}toUv(e,t,n){return n.set((e-this.originX)/this.span+.5,(t-this.originZ)/this.span+.5)}follow(e,t,n,r,i){let a=n-this.originX,o=r-this.originZ,s=i>hI;if(Math.hypot(a,o)<this.recenterM&&!s)return;let c=this.span/this.res,l=Math.round(a/c)*c,u=Math.round(o/c)*c;if(l===0&&u===0&&!s)return;this.originX+=l,this.originZ+=u;let{scene:d,uniforms:f}=t.scroll;f.uPrev.value=this.front.texture,f.uShift.value.set(l/this.span,u/this.span),f.uFade.value=i,this.back.scissorTest=!1,e.setRenderTarget(this.back),e.render(d,t.camera),[this.front,this.back]=[this.back,this.front]}stamp(e,t,n,r){let i=this.pixelBox(n,sI(r));if(!i)return;let{stamp:a,copy:o,camera:s}=t;a.uniforms.uPrev.value=this.front.texture,this.back.scissor.set(i.x,i.y,i.w,i.h),this.back.scissorTest=!0,e.setRenderTarget(this.back),e.render(a.scene,s),o.uniforms.uPrev.value=this.back.texture,this.front.scissor.set(i.x,i.y,i.w,i.h),this.front.scissorTest=!0,e.setRenderTarget(this.front),e.render(o.scene,s),this.front.scissorTest=!1,this.back.scissorTest=!1}pixelBox(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),i=Math.max(i,t.x),r=Math.min(r,t.y),a=Math.max(a,t.y);let o=Math.max(0,Math.floor((n-t)*this.res)-1),s=Math.max(0,Math.floor((r-t)*this.res)-1),c=Math.min(this.res,Math.ceil((i+t)*this.res)+1),l=Math.min(this.res,Math.ceil((a+t)*this.res)+1);return c<=o||l<=s?null:{x:o,y:s,w:c-o,h:l-s}}},yI=class{constructor(e,t=64,n=1536,r=360,i=1024){this.renderer=e,this.worldSpan=t,this.res=n,this.macroSpan=r,this.macroRes=i,this.initialized=!1,this.near=new vI(t,n,lI),this.macro=new vI(r,i,uI),this.passes=cI()}get texture(){return this.near.front.texture}get macroTexture(){return this.macro.front.texture}get originX(){return this.near.originX}get originZ(){return this.near.originZ}get macroOriginX(){return this.macro.originX}get macroOriginZ(){return this.macro.originZ}reset(e,t){this.initialized=!0;let n=this.renderer.getRenderTarget();this.renderer.setClearColor(0,0),this.near.clear(this.renderer,e,t),this.macro.clear(this.renderer,e,t),this.renderer.setRenderTarget(n)}recenterIfNeeded(e,t,n=0){if(!this.initialized){this.reset(e,t);return}let r=this.renderer.getRenderTarget();this.near.follow(this.renderer,this.passes,e,t,n),this.macro.follow(this.renderer,this.passes,e,t,n*mI),this.renderer.setRenderTarget(r)}stampTwinSkis(e,t,n,r,i,a,o,s=.65,c=0){if(!this.initialized)return;let l=Math.max(i*pI,dI);this.drawStamp(this.near,[e,t,n,r],i,a,o,s,c),this.drawStamp(this.macro,[e,t,n,r],l,a,o*.92,s*.85,c)}stampPoleDimple(e,t,n=.14,r=.58){this.initialized&&this.stampCapsule(e,t,e+gI,t+gI,n,r,r*.72,.25,0,!1)}stampCapsule(e,t,n,r,i,a,o,s=.6,c=0,l=!0){if(!this.initialized)return;let u=[[e,t],[n,r]];if(this.drawStamp(this.near,u,i,a,o,s,c),l){let e=Math.max(i,fI);this.drawStamp(this.macro,u,e,a,o*.85,s,c)}}drawStamp(e,t,n,r,i,a,o){let s=this.passes.stamp.uniforms,c=[s.uSegA0.value,s.uSegA1.value,s.uSegB0.value,s.uSegB1.value];t.forEach((t,n)=>e.toUv(t[0],t[1],c[n])),s.uTwin.value=+(t.length===4);let l=n/e.span;s.uRadius.value=Math.max(l,5e-4),s.uDepth.value=r,s.uBerm.value=i,s.uGlint.value=a,s.uBermSkew.value=o;let u=this.renderer.getRenderTarget();e.stamp(this.renderer,this.passes,c.slice(0,t.length),s.uRadius.value),this.renderer.setRenderTarget(u)}},bI=150,xI=24,SI=.2,CI=5,wI=3,TI=6,EI=10,DI=.08,OI=45,kI=8,AI=6,jI=22,MI=7,NI={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},PI=`Лесная тропа`;function FI(e){let t=new Float32Array(e.length);for(let n=1;n<e.length;n++)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return{points:e,arcs:t,length:t[t.length-1]}}function II(e,t){let{points:n,arcs:r}=e,i=Math.max(0,Math.min(e.length,t)),a=0;for(;a<r.length-2&&r[a+1]<i;)a++;let o=Math.max(1e-6,r[a+1]-r[a]),s=(i-r[a])/o;return{x:n[a][0]+(n[a+1][0]-n[a][0])*s,z:n[a][1]+(n[a+1][1]-n[a][1])*s}}function LI(e,t,n){let r=II(e,t),i=II(e,t-MI),a=II(e,t+MI),o=a.x-i.x,s=a.z-i.z,c=Math.max(1e-6,Math.hypot(o,s));return{x:r.x,z:r.z,tx:o/c,tz:s/c,half:n,arc:t}}function RI(e){let t=Pr?Pr[String(e.id)]:void 0;return t?Math.max(kI,t/2+AI):jI}function zI(e,t){let n=Math.min(xI,e.length*SI),r=e.length-Math.min(EI,e.length*DI),i=Math.max(1,Math.round((r-n)/OI)),a=[];for(let o=0;o<=i;o++)a.push(LI(e,n+(r-n)*o/i,t));return a}function BI(e,t){let n=II(e,t),r=II(e,t+MI);return{x:n.x,z:n.z,yaw:Math.atan2(r.x-n.x,-(r.z-n.z))}}function VI(e,t){let n=e.gates[0].arc-TI;for(let r=CI;r<=n;r+=wI){let n=BI(e.axis,r);if(t(n.x,n.z))return n}return e.spawn}function HI(e,t){return e.name?e.name:t?PI:NI[e.difficulty]||`Трасса`}function UI(e){let t=new Map;for(let n of e)t.has(n.label)||t.set(n.label,[]),t.get(n.label).push(n);for(let[e,n]of t)n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id),n.forEach((t,r)=>{t.name=n.length>1?`${e} ${r+1}`:e})}function WI(e,t=0){let n=[];for(let r of e.pistes){let e=FI(r.points);if(!r.name&&e.length<bI||t&&r.points[0][2]-r.points[r.points.length-1][2]<t)continue;let i=Fr(r),a=RI(r);n.push({id:r.id,piste:r,label:HI(r,i),name:``,difficulty:r.difficulty,secret:i,length:e.length,drop:r.points[0][2]-r.points[r.points.length-1][2],topElev:r.points[0][2],axis:e,half:a,gates:zI(e,a),spawn:BI(e,Math.min(CI,e.length*.04))})}return UI(n),n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id)}var GI=3e3,KI=1,qI=20,JI=10,YI=25,XI=256,ZI=90,QI=2,$I=20,eL=1e3,tL=2e4,nL=Math.PI*2,rL=(e,t,n)=>Math.min(n,Math.max(t,e)),iL=e=>e<<1^e>>31,aL=e=>e>>>1^-(e&1);function oL(e){let t=new Uint8Array(e),n=0;return{varint(e){let r=e>>>0;for(;r>127;)t[n++]=r&127|128,r>>>=7;t[n++]=r},signed(e){this.varint(iL(e))},done:()=>t.slice(0,n)}}function sL(e){let t=0;return{varint(){let n=0;for(let r=0;r<35;r+=7){if(t>=e.length)throw RangeError(`ghost: truncated`);let i=e[t++];if(n|=(i&127)<<r,i<128)return n>>>0}throw RangeError(`ghost: bad number`)},signed(){return aL(this.varint())},atEnd:()=>t===e.length,get offset(){return t}}}var cL=e=>((e+XI/2)%XI+XI)%XI-XI/2;function lL(e){let t=oL(32+e.count*5*5);t.varint(KI),t.varint(e.hz),t.varint(Math.round(rL(e.leadMs,0,eL))),t.varint(e.count);let n=0,r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<e.count;l++){let u=l*5,d=Math.round(e.data[u]*qI),f=Math.round(e.data[u+1]*qI),p=Math.round(rL(e.data[u+2],0,YI)*JI),m=Math.round(e.data[u+3]/nL*XI),h=Math.round(rL(e.data[u+4],-90,ZI));t.signed(d-n-i),t.signed(f-r-a),t.signed(p-o),t.signed(cL(m-s)),t.signed(h-c),i=d-n,a=f-r,n=d,r=f,o=p,s=m,c=h}return t.done()}function uL(e){if(!e||e.length>24e3)return null;try{let t=sL(e);if(t.varint()!==KI)return null;let n=t.varint(),r=t.varint(),i=t.varint();if(n<QI||n>$I||r>eL||i<2||i>3e3)return null;let a=new Float32Array(i*5),o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i;e++){c+=t.signed(),l+=t.signed(),o+=c,s+=l,u+=t.signed(),d+=t.signed(),f+=t.signed();let n=e*5;if(a[n]=o/qI,a[n+1]=s/qI,a[n+2]=u/JI,a[n+3]=d/XI*nL,a[n+4]=f,Math.abs(a[n])>tL||Math.abs(a[n+1])>tL||a[n+2]<0||a[n+2]>YI||Math.abs(f)>ZI)return null}return t.atEnd()?{hz:n,leadMs:r,count:i,data:a}:null}catch{return null}}function dL(e){let t=``;for(let n=0;n<e.length;n+=4096)t+=String.fromCharCode(...e.subarray(n,n+4096));return btoa(t).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replace(/=+$/,``)}function fL(e){if(typeof e!=`string`||!/^[A-Za-z0-9_-]*$/.test(e))return null;try{let t=atob(e.replaceAll(`-`,`+`).replaceAll(`_`,`/`)),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}catch{return null}}function pL(e,t){return(e?.courses||[]).map(e=>({id:e.id,name:e.name,difficulty:e.difficulty,authored:!0,points:e.points.map(([e,n])=>[e,n,t.sampleHeight(e,n)])}))}function mL(e,t){return WI({pistes:pL(e,t)},0)}var hL=4,gL=2.5,_L=.045,vL=.8,yL=.55,bL=1.5,xL=new j(`#1fae9f`),SL=new j(`#e0432b`);function CL(){let e=new De(_L,_L,gL,6).toNonIndexed();e.translate(0,gL/2,0);let t=new c(vL,yL,.02).toNonIndexed();t.translate(vL/2,gL-yL/2,0);for(let n of[e,t])n.deleteAttribute(`uv`);let n=rc([e,t]);return e.dispose(),t.dispose(),n}function wL(e){let t=te(new he({color:16777215})),n=new xt(CL(),t,hL);n.name=`course_gates`,n.frustumCulled=!1,n.visible=!1,n.count=0,n.setColorAt(0,xL);let r=new u,i=new G,a=new z,o=new G(1,1,1),s=new G(0,1,0),c=null,l=0,d=(t,c,u)=>{let d=Math.max(1,t.half-bL),f=t.x-t.tz*c*d,p=t.z+t.tx*c*d;i.set(f,e.sampleHeight(f,p)-.05,p),a.setFromAxisAngle(s,Math.atan2(-t.tz,t.tx)+(c>0?Math.PI:0)),n.setMatrixAt(l,r.compose(i,a,o)),n.setColorAt(l,u),l++},f=(e,t)=>{d(e,1,t),d(e,-1,t)};return{mesh:n,show(e){e!==c&&(c=e,l=0,e&&(f(e.gates[0],xL),f(e.gates[e.gates.length-1],SL)),n.count=l,n.visible=l>0,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))},hide(){n.visible=!1,c=null}}}var TL=new j(.32,.95,.88),EL=.82,DL=1.6,OL=5,kL=.55,AL=.9,jL=Math.PI/180,ML=new G(0,1,0);function NL(e,t,n,r,i,a,o){let s=new G(e,t,n),c=new G(r,i,a).clone().sub(s),l=new we(o,c.length(),2,7);return l.applyQuaternion(new z().setFromUnitVectors(ML,c.clone().normalize())),l.translate((e+r)/2,(t+i)/2,(n+a)/2),l}function PL(e,t,n){let r=new c(e,.035,t);return r.translate(n,.03,-.06),r}function FL(e){return[e(1),e(-1)]}function IL(){let e=new wt(.135,10,8);return e.translate(0,1.58,-.13),[e,NL(0,.96,.02,0,1.36,-.08,.17),...FL(e=>NL(e*.14,.09,.02,e*.14,.52,-.14,.075)),...FL(e=>NL(e*.14,.52,-.14,e*.11,.94,.03,.095)),...FL(e=>NL(e*.26,1.34,-.07,e*.34,1.06,-.2,.06)),...FL(e=>NL(e*.34,1.06,-.2,e*.31,.98,-.46,.05))]}function LL(e){let t=e?[PL(.27,1.56,0)]:[PL(.09,1.72,.14),PL(.09,1.72,-.14),...FL(e=>NL(e*.31,.98,-.46,e*.36,.06,-.3,.012))],n=[...IL(),...t].map(e=>e.index?e.toNonIndexed():e);for(let e of n)e.deleteAttribute(`uv`);let r=rc(n);return n.forEach(e=>e.dispose()),r}function RL(){return new w({...$S,uniforms:{uColor:{value:TL},uOpacity:{value:EL}},vertexShader:`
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
      }`})}function zL(e){let t=new kt;t.name=`ghost_rider`,t.visible=!1,t.rotation.order=`YXZ`;let n={ski:LL(!1),board:LL(!0)},r=RL(),i=new he({colorWrite:!1}),a=new Bt(n.ski,i),o=new Bt(n.ski,r);return a.renderOrder=20,o.renderOrder=21,a.frustumCulled=!1,o.frustumCulled=!1,t.add(a,o),{group:t,get visible(){return t.visible},hide(){t.visible=!1},show(i,s,c){let l=n[s]||n.ski;o.geometry!==l&&(o.geometry=l,a.geometry=l);let u=e.sampleHeight(i.x,i.z),d=Math.sin(i.yaw)*AL,f=-Math.cos(i.yaw)*AL,p=e.sampleHeight(i.x+d,i.z+f),m=e.sampleHeight(i.x-d,i.z-f);t.position.set(i.x,u+i.height,i.z),t.rotation.set(Math.atan2(p-m,AL*2),-i.yaw,-i.edge*jL*kL);let h=pe.smoothstep(t.position.distanceTo(c),DL,OL);r.uniforms.uOpacity.value=EL*h,t.visible=h>.01}}}var BL=`skisim_ghost_v1_`,VL=`skisim_ghost_index_v1`,HL=125e4,UL=(e,t)=>`${BL}${e}_${t}`;function WL(){try{let e=JSON.parse(window.localStorage?.getItem(VL)||`{}`);return e&&typeof e==`object`?e:{}}catch{return{}}}function GL(){let e=WL(),t=()=>{try{window.localStorage?.setItem(VL,JSON.stringify(e))}catch{}},n=()=>Object.values(e).reduce((e,t)=>e+(t?.size||0),0),r=t=>{let n=null;for(let[r,i]of Object.entries(e))r!==t&&(!n||i.at<e[n].at)&&(n=r);if(!n)return!1;try{window.localStorage?.removeItem(n)}catch{}return delete e[n],!0};return{save(i,a,o){let s=UL(i,a),c=dL(lL(o));for(delete e[s];n()+c.length>HL&&r(s););for(;;)try{window.localStorage?.setItem(s,c);break}catch{if(!r(s))return t(),0}return e[s]={size:c.length,at:Date.now()},t(),c.length},load(e,t){try{let n=window.localStorage?.getItem(UL(e,t));return n?uL(fL(n)):null}catch{return null}},size:(t,n)=>e[UL(t,n)]?.size??0,usedChars:n}}function KL(){let e=GI,t=new Float32Array(e*5),n=new Float64Array(e),r=0;return{get total(){return r},push(i,a,o,s,c,l){let u=r%e,d=u*5;t[d]=a,t[d+1]=o,t[d+2]=s,t[d+3]=c,t[d+4]=l,n[u]=i,r++},cut(i,a){let o=r-i;if(o<2||o>e)return null;let s=new Float32Array(o*5);for(let n=0;n<o;n++){let r=(i+n)%e*5;s.set(t.subarray(r,r+5),n*5)}return{hz:15,leadMs:Math.max(0,(n[i%e]-a)*1e3),count:o,data:s}}}}var qL=`skisim_progress_v1${K.storageSuffix}`,JL=1e3,YL=36e5,XL=[`ski`,`board`],ZL=e=>Number.isInteger(e)&&e>=JL&&e<=YL;function QL(){try{let e=window.localStorage?.getItem(qL);return e?JSON.parse(e):null}catch{return null}}function $L(e,t){let n={best:{},done:new Set,found:new Set};if(!e||typeof e!=`object`)return n;for(let[r,i]of Object.entries(e.best||{})){if(!t.has(Number(r))||!i||typeof i!=`object`)continue;let e={};for(let t of XL)ZL(i[t])&&(e[t]=i[t]);Object.keys(e).length&&(n.best[r]=e)}for(let r of Array.isArray(e.done)?e.done:[])t.has(r)&&n.done.add(r);for(let r of Array.isArray(e.found)?e.found:[])t.has(r)&&n.found.add(r);return n}function eR(e){let t=$L(QL(),new Set(e.map(e=>e.id))),n=()=>{try{window.localStorage?.setItem(qL,JSON.stringify({best:t.best,done:[...t.done],found:[...t.found]}))}catch{}};return{bestMs:(e,n)=>t.best[e]?.[n]??null,isDone:e=>t.done.has(e),isFound:e=>t.found.has(e),submit(e,r,i){let a=t.best[e]?.[r]??null,o=ZL(i)&&(a===null||i<a);return o&&(t.best[e]={...t.best[e],[r]:i}),t.done.add(e),t.found.add(e),n(),{previous:a,improved:o}},markFound(e){return!t.found.has(e)&&(t.found.add(e),n(),!0)},counts(){let n=e.filter(e=>!e.secret&&!e.piste?.authored),r=e.filter(e=>e.secret&&!e.piste?.authored);return{done:n.filter(e=>t.done.has(e.id)).length,total:n.length,foundSecrets:r.filter(e=>t.found.has(e.id)).length,totalSecrets:r.length}}}}function tR(e){let t=Math.round(e/10),n=Math.floor(t/6e3),r=Math.floor(t/100)%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)},${String(t%100).padStart(2,`0`)}`}function nR(e){let t=Math.round(Math.abs(e)/10),n=`${Math.floor(t/100)},${String(t%100).padStart(2,`0`)}`;return`${e<0?`−`:`+`}${n}`}var rR=8,iR=25,aR=60,oR=8,sR=`missed`,cR=`stopped`,lR=`discipline`;function uR(e,t,n,r,i){let a=(t-e.x)*e.tx+(n-e.z)*e.tz,o=(r-e.x)*e.tx+(i-e.z)*e.tz;if(!(a<0&&o>=0))return-1;let s=-a/(o-a),c=t+(r-t)*s-e.x,l=n+(i-n)*s-e.z;return Math.abs(c*-e.tz+l*e.tx)<=e.half?s:-1}function dR(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.max(0,Math.min(1,((n-e.x)*i+(r-e.z)*a)/Math.max(1e-6,i*i+a*a)));return Math.hypot(n-e.x-i*o,r-e.z-a*o)}function fR(e){let t=[],n=[],r=!1,i=0,a=0,o=0,s=(e,r)=>{let[i]=t.splice(e,1);n.push({type:`abort`,attempt:i,reason:r})},c=(e,r,c,l,u)=>{let d=t[e],{gates:f}=d.course;if(d.discipline!==u)return s(e,lR);let p=uR(f[d.next],i,a,r,c);if(p>=0)d.next++,d.lastGateT=l,d.next===f.length&&(t.splice(e,1),n.push({type:`finish`,attempt:d,seconds:o+(l-o)*p-d.t0}));else{if(d.next+1<f.length&&uR(f[d.next+1],i,a,r,c)>=0)return s(e,sR);if(dR(f[d.next-1],f[d.next],r,c)>d.course.half+iR)return s(e,`off`);if(l-d.lastGateT>aR)return s(e,cR)}},l=(r,s,c,l)=>{for(let u of e){if(t.length>=rR)return;let e=uR(u.gates[0],i,a,r,s);if(e<0||t.some(e=>e.course===u))continue;let d={course:u,discipline:l,t0:o+(c-o)*e,next:1,lastGateT:c};t.push(d),n.push({type:`start`,attempt:d})}};return{events:n,attempts:t,sample(e,n,s,u){if(r&&Math.hypot(e-i,n-a)>oR&&this.cancelAll(`off`),r){for(let r=t.length-1;r>=0;r--)c(r,e,n,s,u);l(e,n,s,u)}r=!0,i=e,a=n,o=s},cancelAll(e){for(let n=t.length-1;n>=0;n--)s(n,e);r=!1},leading(){let e=null;for(let n of t){let t=(n.next-1)/(n.course.gates.length-1),r=e?(e.next-1)/(e.course.gates.length-1):-1;(t>r||t===r&&n.course.length>e.course.length)&&(e=n)}return e}}}var pR=1.5;function mR(e,t){let n=e.terrainData.meta.resort,r=[...n?WI(n,K.minCourseDropM):[],...mL(e.sceneDoc,e.terrainData)],i=new Map(r.map(e=>[e.id,e])),a=eR(r),o=fR(r);KL();let s=GL(),c=zL(e.terrainData),l={x:0,z:0,height:0,yaw:0,edge:0,done:!1},u=wL(e.terrainData);e.scene.add(c.group,u.mesh);let d=new Set,f=null,p=null,m=()=>e.gear.discipline===`board`?`board`:`ski`,h=()=>{p&&(Object.assign(e.gear,p.ownGear),p=null,t(),window.location.hash.startsWith(`#vyzov=`)&&window.history.replaceState(null,``,window.location.pathname+window.location.search))},g=(t,n)=>{let r=e.physics.colliderGrid;r.seek(t,n);for(let e=r.next();e>=0;e=r.next()){let i=r.at(e);if(Math.hypot(t-i.x,n-i.z)<i.r+pR)return!1}return!0};return{courses:r,timed:!1,records:a,byId:i,discipline:m,subscribe:e=>d.add(e),get target(){return f},setTarget(e){p&&p.course!==e&&h(),f=e},spawnFor:e=>VI(e,g),get challenge(){return p},endChallenge:h,acceptChallenge(e){return null},challengeLink(e){return null},onStep(){},cancelRun(){o.cancelAll(null),o.events.length=0},isSecretHidden:e=>!1,mapProgress(){return{hidden:new Set,done:new Set,counts:null}},updateGhost(){u.hide(),c.hide()},forgetTarget(){f=null,h()},readout(){return{active:!1,finish:null,armed:null}},previewFinish(t,n,r){i.get(t),m(),e.simTime},debugState(){let e=o.leading();return{attempts:o.attempts.map(e=>({id:e.course.id,next:e.next,gates:e.course.gates.length})),leading:e?e.course.id:null,target:f?f.id:null,finishCount:0,lastFinish:null,challenge:p?{id:p.course.id,ms:p.ms,discipline:p.discipline,samples:p.ghost.count}:null,ghost:{visible:c.visible,samples:e?.ghost?.count??0,atX:c.visible?+l.x.toFixed(2):null,atZ:c.visible?+l.z.toFixed(2):null,storedChars:s.usedChars(),thisCourseChars:0},counts:a.counts()}}}}var hR=2,gR=420;function _R(e,t){let n=new Float32Array((e+1)*(e+1)*3);for(let r=0,i=0;r<=e;r++)for(let a=0;a<=e;a++)n[i++]=t(a),n[i++]=0,n[i++]=t(r);return n}function vR(e,t){let n=[],r=e+1;for(let i=0;i<e;i++)for(let a=0;a<e;a++){if(!t(a,i))continue;let e=i*r+a,o=e+r;n.push(e,o,e+1,e+1,o,o+1)}return n}function yR(e,t){let n=new T;return n.setAttribute(`position`,new xe(e,3)),n.setIndex(t),n}function bR(e,t){let n=e/2,r=e/4-hR;return yR(_R(e,e=>e-n),vR(e,(e,i)=>!t||Math.abs(e-n+.5)>=r||Math.abs(i-n+.5)>=r))}function xR(e,t){let n=2*Y/e,r=J-gR-n,i=e=>-Y+(e+.5)*n,a=(e,t)=>Math.abs(i(e))>=r||Math.abs(i(t))>=r;return yR(_R(e,e=>-Y+e*n),vR(e,(e,n)=>t(a(e,n))))}function SR(e){return xR(e,e=>e)}function CR(e){return xR(e,e=>!e)}var wR=720,TR=96,ER=18e3,DR=.985,OR=7/6*6371e3,kR=22e3;function AR(e){let t=e.size,n=2*e.halfSpan/(t-1),r=e.height;return(i,a)=>{let o=Math.min(t-1.001,Math.max(0,(i+e.halfSpan)/n)),s=Math.min(t-1.001,Math.max(0,(a+e.halfSpan)/n)),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*t+c,p=f+t;return(r[f]*(1-u)+r[f+1]*u)*(1-d)+(r[p]*(1-u)+r[p+1]*u)*d}}function jR(){let e=new Uint32Array(wR*TR*6),t=0;for(let n=95;n>=0;n--)for(let r=0;r<wR;r++){let i=n*721+r,a=i+1,o=i+wR+1,s=o+1;e[t++]=i,e[t++]=a,e[t++]=o,e[t++]=o,e[t++]=a,e[t++]=s}return e}function MR(e){let t=AR(e),n=e.halfSpan*DR,r=2*e.halfSpan/(e.size-1),i=69937,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2);for(let i=0,c=0;i<=TR;i++){let l=ER*(n/ER)**+(i/TR),u=Math.max(0,l-kR)**2/(2*OR),d=Math.max(500,l*.01);for(let n=0;n<=wR;n++,c++){let i=n/wR*Math.PI*2,f=l*Math.cos(i),p=l*Math.sin(i);a.set([f,t(f,p)-u,p],c*3);let m=(t(f+d,p)-t(f-d,p))/(2*d),h=(t(f,p+d)-t(f,p-d))/(2*d),g=1/Math.sqrt(m*m+1+h*h);o.set([-m*g,g,-h*g],c*3),s.set([((f+e.halfSpan)/r+.5)/e.size,((p+e.halfSpan)/r+.5)/e.size],c*2)}}let c=new T;return c.setAttribute(`position`,new xe(a,3)),c.setAttribute(`farNormal`,new xe(o,3)),c.setAttribute(`farUv`,new xe(s,2)),c.setIndex(new xe(jR(),1)),c}var NR=`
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
`,PR=`
  precision highp float;
  uniform sampler2D uFarColor;
  uniform vec3 uCamPos, uSunDir, uSunColor, uShadowSkyColor, uFogColor, uSkyHorizon;
  uniform float uSunIntensity, uShadowFillStrength, uFogDensity, uStorm;
  varying vec2 vFarUv;
  varying vec3 vFarN;
  varying vec3 vFarPos;
${vp}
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
    float fog = aerialHaze(hazeDist, uCamPos.y, max(vFarPos.y, ${Fe.toFixed(1)}), uFogDensity, 0.90);
    float sunScatter = pow(max(0.0, dot(-toCam / dist, sunDir)), 4.0) * (1.0 - uStorm * 0.9);
    col = mix(col, mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter), fog);
    col = mix(col, uSkyHorizon, smoothstep(150000.0, 232000.0, length(vFarPos.xz)));
    gl_FragColor = vec4(col, 0.55); // world mask for post-processing
  }
`;function FR(e,t){let n=new w({depthWrite:!1,depthTest:!0,uniforms:{uFarColor:{value:e.color},uCamPos:t.uCamPos,uSunDir:t.uSunDir,uSunColor:t.uSunColor,uSunIntensity:t.uSunIntensity,uShadowSkyColor:t.uShadowSkyColor,uShadowFillStrength:t.uShadowFillStrength,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uSkyHorizon:t.uSkyHorizon,uStorm:t.uStorm},vertexShader:NR,fragmentShader:PR}),r=new Bt(MR(e),n);return r.frustumCulled=!1,r.renderOrder=.5,r}var IR=Math.atan(Math.sqrt(Cn))*180/Math.PI,LR=`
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
  float band = smoothstep(${wn.toFixed(1)}, ${Tn.toFixed(1)}, y)
    * (1.0 - smoothstep(${En.toFixed(1)}, ${Dn.toFixed(1)}, y))
    * (1.0 - smoothstep(${(IR-1).toFixed(1)}, ${(IR+1).toFixed(1)}, slopeDeg));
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
`,RR=`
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
`,zR=`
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
`,BR=256,VR=4,HR=2,UR=3,WR=.19,GR=5370206,KR=6/BR;function qR(e,t,n,r){for(let i=0;i<BR;i++){let a=i*r,o=0;for(let t=-2;t<=HR;t++)o+=e[a+(t+BR)%BR*n];for(let r=0;r<BR;r++)t[a+r*n]=o/5,o+=e[a+(r+HR+1)%BR*n]-e[a+(r-HR+BR)%BR*n]}}function JR(e){let t=new Float32Array(BR*BR),n=new Float32Array(BR*BR);for(let n=0;n<t.length;n++)t[n]=e();for(let e=0;e<UR;e++)qR(t,n,1,BR),qR(n,t,BR,1);let r=0;for(let e of t)r+=e;r/=t.length;let i=0;for(let e of t)i+=(e-r)**2;let a=WR/Math.sqrt(i/t.length);for(let e=0;e<t.length;e++)t[e]=Math.max(0,Math.min(1,.5+(t[e]-r)*a));return n=null,t}function YR(){let e=GR,r=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),i=new Uint8Array(BR*BR*VR);for(let e=0;e<VR;e++){let t=JR(r);for(let n=0;n<t.length;n++)i[n*VR+e]=Math.round(t[n]*255)}let a=new n(i,BR,BR,ae,t);return a.wrapS=Jt,a.wrapT=Jt,a.minFilter=Ut,a.magFilter=Be,a.generateMipmaps=!0,a.anisotropy=4,a.colorSpace=``,a.needsUpdate=!0,a}var XR=K.winterSnowM?`c.rockEvidence = max(c.rockEvidence, 0.0) * smoothstep(${K.winterSnowM[0].toFixed(1)}, ${K.winterSnowM[1].toFixed(1)}, vWorldPos.y) + min(c.rockEvidence, 0.0);`:``,ZR=[`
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
`,fg,`
vec4 noise4(vec2 p) { return texture2D(uNoise, p * ${KR.toFixed(7)}); }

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
`,gg,`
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
  ${XR}
  c.rawForest = sat.g * uSatOn;
  c.forestFade = uSatOn * smoothstep(480.0, 1150.0, vDist);
  c.forest = sat.g * c.forestFade;
  c.tone = clamp(sat.b / SAT_TONE_MAX, 0.0, 1.0);
  c.water = uSatOn * smoothstep(0.92, 0.98, sat.b) * (1.0 - smoothstep(0.10, 0.30, sat.r));
  c.grass = c.reach * smoothstep(0.24, 0.62, c.tone) * (1.0 - smoothstep(40.0, 54.0, site.slopeDeg));
  return c;
}
`,dg,`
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
`,zR,og,sg,LR,vp,RR,`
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
`),QR=`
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
${fg}
${pg}
${mg}
${hg}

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
`,$R=`
precision highp float;
uniform sampler2D uOuterDem;
uniform float uOuterSize;
uniform vec3 uCamPos;
varying vec3 vWorldPos;
varying float vDist;
${fg}
${pg}
${mg}

void main() {
  vec2 wxz = position.xz;
  vWorldPos = vec3(wxz.x, fixedVertexHeight(wxz), wxz.y);
  vDist = length(vWorldPos - uCamPos);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorldPos, 1.0);
}
`,ez=64,tz=.45,nz=11,rz=1.25,iz=55,az=48,oz=2.5,sz=30;function cz(e,t){let n=e.textures,r=e=>({value:e});return{uCoreDem:r(n.coreDem),uCoreAux1:r(n.coreAux1),uCoreAux2:r(n.coreAux2),uCoreGrad:r(n.coreGrad),uOuterDem:r(n.outerDem),uOuterFacts:r(n.outerFacts),uOuterGrad:r(n.outerGrad),uCoreSize:r(e.coreSize),uOuterSize:r(e.outerSize),uRingWindow:r(new G),uRingReach:r(new Dt),uCamRelative:r(0),uRockAlbedo:r(n.cliffAlbedo),uRockNormal:r(n.cliffNormal),uSnowNormal:r(n.snowNormal),uSnowCavity:r(n.snowCavity),uNoise:r(YR()),uSatCore:r(n.satCore),uSatOuter:r(n.satOuter),uSatOn:r(+!!e.hasSatellite),uForestFloor:r(lg()),uFarOn:r(+!!e.far),uSkyHorizon:r(new j(.56,.72,.9)),uPisteTex:r(n.pisteMap),uPisteHalf:r(e.pisteHalf||1),uPisteSize:r(e.pisteSize||1),uPisteRange:r(e.meta.resort?e.meta.resort.pisteMap.sdfRange:az),uTrackTex:r(t.texture),uTrackOrigin:r(new Pt),uTrackSpan:r(t.worldSpan),uTrackRes:r(t.res),uMacroTrackTex:r(t.macroTexture),uMacroTrackOrigin:r(new Pt),uMacroTrackSpan:r(t.macroSpan),uMacroTrackRes:r(t.macroRes),uAvyActive:r(0),uAvyOrigin:r(new Pt),uAvyDir:r(new Pt(0,1)),uAvyFront:r(0),uAvyWidth:r(26),uSunDir:r(new G(.4,.5,.5)),uSunElev:r(.52),uSunColor:r(new j),uSunIntensity:r(1),uShadowSkyColor:r(new j),uShadowFillStrength:r(.7),uGroundBounceColor:r(new j),uSSSColor:r(new j),uFogColor:r(new j),uFogDensity:r(5e-5),uValleyCloudAlt:r(1460),uValleyCloudDensity:r(.6),uCloudShadowStrength:r(.3),uSparkleIntensity:r(2),uHorizonBlend:r(new Dt(0,0,1,0)),uTime:r(0),uCamPos:r(new G),uStorm:r(0),uTwilight:r(0)}}function lz(e,t){let n=tz*2**e,r=new w({uniforms:{...t,uSnapCenter:{value:new Pt},uCamToCenter:{value:new Pt},uGridStep:{value:n},uGridHalf:{value:ez*.5},uLevel:{value:e},uChildCenter:{value:new Pt},uChildHalf:{value:-1}},vertexShader:QR,fragmentShader:ZR});O(r,`TERRAIN_LOW`);let i=new Bt(bR(ez,e>0),r);return i.frustumCulled=!1,{mesh:i,material:r,cell:n}}function uz(e){let t=new w({defines:{TERRAIN_OUTER:1},uniforms:{...e,uChildCenter:{value:new Pt},uChildHalf:{value:J-iz}},vertexShader:$R,fragmentShader:ZR});O(t,`TERRAIN_LOW`);let n=new Bt(SR(176),t);n.frustumCulled=!1;let r=new Bt(CR(176),t);return r.frustumCulled=!1,r.visible=!1,{mesh:n,plug:r}}function dz(e,t,n){e.uSunDir.value.copy(n),e.uSunElev.value=Math.asin(pe.clamp(n.y,-1,1)),e.uSunColor.value.copy(t.sunColor),e.uSunIntensity.value=t.sunIntensity,e.uShadowSkyColor.value.copy(t.shadowSkyColor),e.uShadowFillStrength.value=t.shadowFillStrength,e.uGroundBounceColor.value.copy(t.groundBounceColor),e.uSSSColor.value.copy(t.sssColor),e.uFogColor.value.copy(t.fogColor),e.uFogDensity.value=t.fogDensity,e.uSkyHorizon.value.copy(t.skyHorizon),e.uValleyCloudAlt.value=t.valleyCloudAlt,e.uValleyCloudDensity.value=t.valleyCloudDensity,e.uCloudShadowStrength.value=t.cloudShadowStrength,e.uSparkleIntensity.value=t.sparkleIntensity,e.uHorizonBlend.value.set(...t.horizonBlend),e.uStorm.value=+(t.id===`storm`),e.uTwilight.value=t.id===`alpenglow`?1:t.id===`morning`?.18:0}function fz(e,t){e.uTrackTex.value=t.texture,e.uTrackOrigin.value.set(t.originX,t.originZ),e.uTrackSpan.value=t.worldSpan,e.uTrackRes.value=t.res,e.uMacroTrackTex.value=t.macroTexture,e.uMacroTrackOrigin.value.set(t.macroOriginX,t.macroOriginZ),e.uMacroTrackSpan.value=t.macroSpan,e.uMacroTrackRes.value=t.macroRes}function pz(e,t){!t||!t.active?e.uAvyActive.value=0:(e.uAvyActive.value=t.strength,e.uAvyOrigin.value.set(t.originX,t.originZ),e.uAvyDir.value.set(t.dirX,t.dirZ),e.uAvyFront.value=t.frontDist,e.uAvyWidth.value=t.width)}function mz(e,t,n){for(let r=0;r<e.length;r++){let i=e[r],a=i.cell*2,o=i.material.uniforms.uSnapCenter.value;if(o.set(Math.round(t.x/a)*a,Math.round(t.y/a)*a),i.material.uniforms.uCamToCenter.value.set(o.x-n.x,o.y-n.z),r===0)continue;let s=e[r-1];i.material.uniforms.uChildCenter.value.copy(s.material.uniforms.uSnapCenter.value),i.material.uniforms.uChildHalf.value=ez*.5*s.cell-s.cell*rz}}function hz(e,t,n,r){let i=t[8].cell;e.uRingWindow.value.set(n.x,n.y,(ez*.5-oz)*i),e.uCamRelative.value=+(Math.max(Math.abs(r.x),Math.abs(r.z))>6400);let a=t[t.length-1],o=a.material.uniforms.uSnapCenter.value,s=ez*.5*a.cell-sz;return e.uRingReach.value.set(o.x-s,o.y-s,o.x+s,o.y+s),Math.abs(o.x)+6400>s||Math.abs(o.y)+6400>s}function gz(e,t){let n=cz(e,t),r=new kt,i=[];for(let e=0;e<nz;e++){let t=lz(e,n);r.add(t.mesh),i.push(t)}let a=uz(n);return r.add(a.mesh,a.plug),e.far&&r.add(FR(e.far,n)),{group:r,sharedUniforms:n,update(e,t,r,o,s,c,l=null){n.uCamPos.value.copy(e),n.uTime.value=s,dz(n,r,o),fz(n,c),pz(n,l),mz(i,t,e),a.plug.visible=hz(n,i,t,e)}}}var _z=-22,vz=32,yz=-.14;function bz(e){F(e,e.lightIdx+1)}function xz(e){Je(e),ze(e,e.camModeIdx+1)}function Sz(e){let{physics:t}=e;t.state.grounded&&!t.state.crashed&&t.toggleSwitch(e.simTime,!1)&&(e.audio.playPop(.45),e.ui.toast(t.state.isSwitch?`Спиной вперёд`:`Обычная стойка`,1.8))}function Cz(e){e.settings.avalanches?(Je(e),e.physics.triggerAvalanche(_z,vz)&&e.ui.toast(`Сошла лавина: уходи вбок!`,3.2)):e.ui.toast(`Лавины выключены в настройках`,2.4)}function wz(e,t,n=!1){e.settings.avalanches=!!t,e.physics&&e.physics.setAvalanchesEnabled(e.settings.avalanches),!e.settings.avalanches&&e.particles&&e.particles.clearAvalanchePuffs(),ye(e),se(e.settings),n&&e.ui.toast(e.settings.avalanches?`Лавины включены`:`Лавины выключены`,2)}function Tz(e){e.fly.active||e.replay.active?Je(e):e.physics.state.crashed?e.physics.standUpHere():e.game.target?H(e,e.game.target):zt(e,e.zoneIdx)}function Ez(e){e.physics.lookYawOff=0,e.physics.lookPitchOff=yz,e.ui.toast(`Взгляд по центру`,1.4)}function Dz(e){let t=e.audio.toggleMute();e.ui.setMuted(!t),t&&e.settings.volume<=.01&&(e.settings.volume=e.audio.volume),ye(e)}var Oz=30,kz=8e6,Az=[{mime:`video/mp4;codecs=avc1`,ext:`mp4`},{mime:`video/webm;codecs=vp9`,ext:`webm`},{mime:`video/webm;codecs=vp8`,ext:`webm`},{mime:`video/webm`,ext:`webm`}];function jz(e){return typeof window.MediaRecorder!=`function`||typeof e.captureStream!=`function`?null:Az.find(e=>window.MediaRecorder.isTypeSupported(e.mime))||null}function Mz(e,t){let n=null,r=null,i=[],a=!1,o=()=>{r?.getTracks().forEach(e=>e.stop()),r=null,n=null,i=[]};return{get active(){return n!==null},start(s){r=e.captureStream(Oz),i=[],a=!1,n=new window.MediaRecorder(r,{mimeType:t.mime,videoBitsPerSecond:kz}),n.ondataavailable=e=>{e.data.size&&i.push(e.data)},n.onstop=()=>{let e=a&&i.length?new Blob(i,{type:t.mime.split(`;`)[0]}):null;o(),e&&s(e)},n.start()},finish(){n&&(a=!0,n.stop())},cancel(){n&&(a=!1,n.stop())}}}var Nz={fov:50,aheadM:12.5,sideM:14,aimBehindM:4.5,aimUpM:1,snowGapM:3.8,aboveRiderM:5.6,propGapM:4.2},Pz={minRate:.25,sideM:.35,riseM:.15,kickSide:3.8,kickUp:2.2,sizeBase:1.35,sizePerRate:.85,life:1.65,alpha:.62,expand:2.1},Fz=64,Iz=[`x`,`y`,`z`,`terrainY`,`yaw`,`edgeAngle`,`crouch`,`foreAft`,`slipAngle`,`turnLead`,`shiftyAngle`,`landImpact`,`grabbing`,`speed`,`grounded`,`crashed`,`isSwitch`,`slopeDeg`,`sprayRate`],Lz=[`polePlantL`,`polePlantR`,`skatePhase`,`skatePush`,`insideUnweight`,`scissorSpread`,`bowWave`,`fallAngleDeg`],Rz=new Map(Object.values(tn).map(e=>[e.id,e])),zz={normal:new G(0,1,0),quat:new z,surface:tn.POWDER};function Bz(e){Iz.forEach(t=>{zz[t]=e[t]}),Lz.forEach(t=>{zz[t]=e[t]||0}),zz.normal.set(e.nx,e.ny,e.nz),zz.quat.set(e.qx,e.qy,e.qz,e.qw),zz.surface=Rz.get(e.surfId)??tn.POWDER,zz.edgeDeg=e.edgeDeg??e.edgeAngle*Fz,zz.stanceMode=e.stanceMode||(e.grounded?`GLIDE`:`AIR`)}var Vz=e=>({fx:Math.sin(e),fz:-Math.cos(e),rx:Math.cos(e),rz:Math.sin(e)});function Hz(e,t){let{rx:n,rz:r}=Vz(t.yaw),i=t.edgeAngle>=0?-1:1;e.emitPuff(t.x+n*i*Pz.sideM,t.y+Pz.riseM,t.z+r*i*Pz.sideM,n*i*Pz.kickSide,Pz.kickUp,r*i*Pz.kickSide,Pz.sizeBase+t.sprayRate*Pz.sizePerRate,Pz.life,Pz.alpha,Pz.expand,0)}function Uz(e,t){let{camera:n,terrainData:r}=e,{fx:i,fz:a,rx:o,rz:s}=Vz(t.yaw),c=t.edgeAngle>=0?1:-1,l=t.x+i*Nz.aheadM+o*c*Nz.sideM,u=t.z+a*Nz.aheadM+s*c*Nz.sideM,d=Math.max(r.sampleHeight(l,u)+Nz.snowGapM,t.y+Nz.aboveRiderM);n.position.set(l,d,u),n.lookAt(t.x-i*Nz.aimBehindM,t.y+Nz.aimUpM,t.z-a*Nz.aimBehindM),v(e,n,Nz.propGapM,!0),n.fov=Nz.fov,n.updateProjectionMatrix()}function Wz(e,t){let n=e.physics.replayFrames;if(n.length===0)return null;let{replay:r}=e;if(t>0){let e=r.cursor+t*30;r.cursor=e>=n.length?0:e}let i=n.length-1,a=Math.min(i,Math.floor(r.cursor)),o=n[a];return Bz(o),t>0&&o.grounded&&o.sprayRate>Pz.minRate&&Hz(e.particles,o),Uz(e,o),{state:zz,progress:i>0?a/i:0}}var Gz=15;function Kz(e){let t=new Date,n=e=>String(e).padStart(2,`0`);return`${K.id}-${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}.${e}`}function qz(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}function Jz(e){let t=jz(e.canvas),n=t?Mz(e.canvas,t):null,r=0,i=0,a=()=>{n.finish(),e.ui.toast(`Клип сохранён в загрузки`,3)},o={supported:!!n,get recording(){return!!n?.active},get secondsLeft(){return Math.max(0,Math.ceil((r-performance.now())/1e3))},start(a=Gz){if(!n||n.active||!e.replay.active)return!1;let o=e.physics.replayFrames.length,s=Math.min(a,o/30);return e.replay.cursor=Math.max(0,o-s*30),i=e.replay.cursor,r=performance.now()+s*1e3,n.start(e=>qz(e,Kz(t.ext))),!0},cancel(){n?.active&&(n.cancel(),e.ui.toast(`Запись клипа прервана`,2.4))},toggle(){n?.active?o.cancel():o.start()},tick(){if(!n?.active)return;let t=e.replay.cursor<i;i=e.replay.cursor,(t||performance.now()>=r)&&a()}};return o}var Yz=`(pointer: coarse) and (hover: none)`,Xz=3,Zz=14,Qz=2.2,$z=.75,eB=.6,tB=()=>window.matchMedia(Yz).matches,nB=()=>typeof window.navigator.vibrate==`function`;function rB(e){if(nB())try{window.navigator.vibrate(e)}catch{}}function iB(){let e=-1/0;return{land(e){e<Qz||rB(Math.round(Math.min(60,14+e*5)))},tree(t,n){t<$z||n-e<eB||(e=n,rB(12))},crash:()=>rB([70,50,110]),finish:()=>rB([30,60,30,60,90]),tap:()=>rB(10)}}function aB(e,t){let n=e*Math.PI/180,r=t*Math.PI/180,i=-Math.cos(n)*Math.sin(r),a=Math.sin(n),o=((window.screen.orientation&&window.screen.orientation.angle)??window.orientation??0)*(Math.PI/180);return{x:i*Math.cos(o)-a*Math.sin(o),y:a*Math.cos(o)+i*Math.sin(o)}}function oB(e){let t=null,n=0,r=!1,i=0,a=e=>{if(e.beta===null||e.gamma===null)return;let n=aB(e.beta,e.gamma);t=Math.atan2(-n.x,n.y)*180/Math.PI};return{get on(){return r},async enable(){let e=window.DeviceOrientationEvent;if(!e)return`unsupported`;if(typeof e.requestPermission==`function`){let t=`denied`;try{t=await e.requestPermission()}catch{t=`denied`}if(t!==`granted`)return`denied`}return window.addEventListener(`deviceorientation`,a),r=!0,t=null,`on`},disable(){window.removeEventListener(`deviceorientation`,a),r=!1,i=0,e.tiltSteer=0},recenter(){t!==null&&(n=t)},update(a){if(!r||t===null){e.tiltSteer=0;return}let o=t-n;o=Math.sign(o)*Math.max(0,Math.abs(o)-Xz),i=Math.max(-1,Math.min(1,o/23)),e.tiltSteer+=(i-e.tiltSteer)*Math.min(1,a*Zz)}}}var sB={denied:`Нет доступа к наклону: разреши «Движение и ориентация» для сайта`,unsupported:`Этот браузер не сообщает наклон телефона`};async function cB(e){let{settings:t,tilt:n}=e;if(!n)return;if(t.tilt){t.tilt=!1,n.disable(),e.ui.toast(`Руль наклоном выключен`,2);return}let r=await n.enable();r===`on`?(t.tilt=!0,setTimeout(()=>n.recenter(),250),e.ui.toast(`Руль наклоном: держи телефон ровно, поворачивай как руль`,3)):e.ui.toast(sB[r],3.2)}function lB(e){let{settings:t,tilt:n}=e;n&&t.tilt&&tB()&&(n.on?n.recenter():n.enable().then(e=>{e===`on`&&setTimeout(()=>n.recenter(),250)}))}var uB=[.0024,.002],dB=[.0032,.0025],fB=220,pB=160,mB=.009,hB=0,gB=1,_B=2;function vB(e,t,n){e.fly.active?e.fly.cam.look(t,n):e.physics.addHeadLookDelta(t,n)}function yB(e){let{canvas:t}=e;try{if(!t.requestPointerLock||document.pointerLockElement===t)return;let e=t.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function bB(e){e.lastX=null,e.lastY=null}function xB(e,t,n,r){let{pointer:i}=e;if(t.target!==e.canvas)i.overCanvas=!1,bB(i);else{if(i.overCanvas=!0,i.normX=t.clientX/Math.max(1,window.innerWidth)*2-1,i.lastX!==null&&i.lastY!==null){let a=t.clientX-i.lastX,o=t.clientY-i.lastY;Math.abs(a)<pB&&Math.abs(o)<pB&&vB(e,a*dB[0]*n,o*dB[1]*n*r)}i.lastX=t.clientX,i.lastY=t.clientY}}function SB(e,t){if(e.gearUI.isOpen()){t.buttons&1&&t.target===e.canvas&&(e.lockerOrbit+=t.movementX*mB);return}if(!e.started||e.replay.active||e.frozen||e.userPaused||e.studioEditing)return;let n=e.settings.lookSens,r=e.settings.invertY?1:-1;if(e.pointer.locked){let i=Math.abs(t.movementX)<fB?t.movementX:0,a=Math.abs(t.movementY)<fB?t.movementY:0;vB(e,i*uB[0]*n,a*uB[1]*n*r)}else xB(e,t,n,r)}function CB(e,t){if(!e.studioEditing){if(t.button===_B)e.physics.grabHeld=!0;else if(t.button===gB)Ez(e),t.preventDefault();else if(t.button===hB&&t.target===e.canvas){if(e.gearUI.isOpen()||e.userPaused)return;e.audio.unlock(),Xe(e),e.fly.active&&e.pointer.locked?h(e):yB(e)}}}function wB(e){let{canvas:t,pointer:n}=e;document.addEventListener(`pointerlockchange`,()=>{let r=n.locked;n.locked=document.pointerLockElement===t,bB(n),e.ui.setPointerLock(n.locked),r&&!n.locked&&Ot(e)}),window.addEventListener(`mousemove`,t=>SB(e,t)),t.addEventListener(`pointerleave`,()=>{n.overCanvas=!1,bB(n)}),window.addEventListener(`mousedown`,t=>CB(e,t)),window.addEventListener(`mouseup`,t=>{t.button===_B&&(e.physics.grabHeld=!1),t.button===gB&&(e.physics.freeLookHeld=!1)}),t.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`wheel`,t=>{e.fly.active&&!e.studioEditing&&(t.preventDefault(),e.fly.cam.adjustSpeed(t.deltaY))},{passive:!1})}function TB(e){let{settings:t}=e,n=()=>{ye(e),se(t)};return{setQuality:t=>_e(e,t),setFrameCap:t=>C(e,t),setVolume:r=>{e.audio.unlock(),t.volume=Te(r/100),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),n()},setLookSens:e=>{t.lookSens=Oe(e/100),n()},toggleInvertY:()=>{t.invertY=!t.invertY,n()},toggleMotionBlur:()=>{t.motionBlur=!t.motionBlur,n()},toggleSmoothCarve:()=>{t.smoothCarve=!t.smoothCarve,e.physics.smoothCarve=t.smoothCarve,n()},toggleAvalanches:()=>wz(e,!t.avalanches,!0),toggleTilt:()=>cB(e).then(n),resetSettings:()=>{Object.assign(t,k),e.physics.smoothCarve=t.smoothCarve,wz(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(!1),_e(e,t.quality),n()}}}var EB=()=>window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,DB=(e,t)=>()=>{He(e,!1),t()};function OB(e){return{pause:()=>He(e,!0),openSettings:()=>dt(e,!0),resume:()=>{He(e,!1),e.started&&EB()&&yB(e),Eb(),lB(e)},respawn:DB(e,()=>e.game.target?H(e,e.game.target):zt(e,e.zoneIdx)),openGear:DB(e,()=>{e.liftRide||e.gearUI.open()}),openMap:DB(e,()=>{e.liftRide||e.gearUI.open(`map`)}),useLift:DB(e,()=>{e.liftRide||R(e)}),toggleFly:DB(e,()=>f(e)),toggleReplay:DB(e,()=>B(e)),releaseAvalanche:DB(e,()=>Cz(e))}}async function kB(e,t){let n=e.game.challengeLink(t);if(!n)e.ui.toast(`Сначала проедь трассу, чтобы был призрак`,2.6);else try{await navigator.clipboard.writeText(n),e.ui.toast(`Ссылка на вызов скопирована`,2.6)}catch{window.prompt(`Скопируй ссылку на вызов`,n)}}function AB(e){return{...TB(e),...OB(e),startRun:()=>{e.audio.unlock(),Eb(),lB(e),EB()&&yB(e),tB()&&!e.started?bt(e):Lt(e)},rideCourse:t=>{let n=e.game.byId.get(t);n&&(He(e,!1),H(e,n),Eb(),EB()&&yB(e))},shareChallenge:t=>kB(e,t),toggleClip:()=>e.clip.toggle(),previewZone:t=>zt(e,t),pickZone:t=>{zt(e,t),We(e)},openGearFromStart:()=>e.gearUI.open(),boardLift:()=>R(e),toggleMute:()=>Dz(e),setLightIdx:t=>F(e,t),setCameraIdx:t=>ze(e,t),cycleCamera:()=>xz(e),cycleLight:()=>bz(e),resetRun:()=>Tz(e),recenterHead:()=>Ez(e)}}var{clamp:jB,smoothstep:MB,degToRad:NB}=pe,PB=[45,110,240,480,860,1450,2250,3250,4450,5800],FB=6300,IB=23900,LB=5e3,RB=.02,zB=-.028,BB=-.022,VB=.036,HB=14,UB=.9,WB=.95,GB=.14,KB={visibility:.15,power:.35},qB=1.45,JB=.18,YB=.12,XB=.16,ZB=10,QB=.18,$B=.55,eV=.08,tV=.5,nV={rate:18,limit:.042,rollLimit:.025,gain:.55,rollGain:.35,teleport:.35,minDt:.004},rV=.0085,iV=5e-4,aV=1.5,oV=.15,sV=[.5,.56],cV=new G,lV={forward:new G,right:new G,up:new G},uV={forward:new G,up:new G},dV=(e,t,n)=>e+(t-e)*Math.min(1,n);function fV(){return{exposure:.72,hasPrevCam:!1,prevCamQuat:new z,angVel:new Pt(0,0),rollVel:0,sunVis:0,godRayVis:0,sunUV:new Pt(.5,.8),horizonUV:new Pt(.5,.55)}}function pV(e,t,n,r,i){if(!e||i.y<=RB)return 0;let a=1/0,o=Math.max(Math.abs(t),Math.abs(r))>FB?IB:FB;for(let s of PB){let c=t+i.x*s,l=r+i.z*s;if(Math.abs(c)>o||Math.abs(l)>o)break;if(a=Math.min(a,(n+i.y*s-e.sampleHeight(c,l))/s),a<zB)return 0}return MB(Math.min(a,1e9),BB,VB)}function mV(e,t,n,r){let i=n.id===`storm`,{camera:a,keyLight:o,terrainData:s}=e,c=i?KB.visibility:pV(s,t.x,t.y+1.1,t.z,r),l=i?0:pV(s,a.position.x,a.position.y+.2,a.position.z,r),u=t.y+UB;o.target.position.set(t.x,u,t.z),o.target.updateMatrixWorld(),o.position.set(t.x,u,t.z).addScaledVector(r,HB);let d=i?KB.power:GB+.86*c;return o.intensity=n.sunIntensity*WB*d,{atRider:c,atCamera:l}}function hV(e,t,n,r,i){let a=e.optics,o=lV.forward.dot(t),s=0;return a.godRayVis=0,!r&&o>eV&&(cV.copy(e.camera.position).addScaledVector(t,LB).project(e.camera),a.sunUV.set(cV.x*.5+.5,cV.y*.5+.5),a.godRayVis=MB(o,eV,tV),o>QB&&n.atCamera>.01&&(s=n.atCamera*MB(o,QB,$B))),a.sunVis=e.frozen?s:dV(a.sunVis,s,i*ZB),o}function gV(e,t,n,r,i,a,o){let s=e.optics,c=Math.max(0,a)*i.atCamera,l=(1-Math.max(0,t.normal.dot(r))*i.atRider)*XB,u=n.exposure*(1-c*JB-s.sunVis*YB+l);s.exposure=e.frozen?u:dV(s.exposure,u,o*qB)}function _V(e,t){let n=e.optics;if(n.hasPrevCam&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.liftRide&&t>iV){uV.forward.set(0,0,-1).applyQuaternion(n.prevCamQuat),uV.up.set(0,1,0).applyQuaternion(n.prevCamQuat);let r=uV.forward.dot(lV.right),i=uV.forward.dot(lV.up);if(Math.hypot(r,i)<nV.teleport){let a=rV/Math.max(nV.minDt,t),o=1/Math.tan(NB(e.camera.fov*.5)),s=Math.min(1,t*nV.rate),c=o*a*nV.gain;n.angVel.x+=(jB(r*c,-nV.limit,nV.limit)-n.angVel.x)*s,n.angVel.y+=(jB(i*c,-nV.limit,nV.limit)-n.angVel.y)*s;let l=uV.up.dot(lV.right)*a*nV.rollGain;n.rollVel+=(jB(l,-nV.rollLimit,nV.rollLimit)-n.rollVel)*s}else n.angVel.set(0,0),n.rollVel=0}else(e.frozen||e.liftRide)&&(n.angVel.set(0,0),n.rollVel=0);n.prevCamQuat.copy(e.camera.quaternion),n.hasPrevCam=!0}function vV(e,t){let{horizonUV:n}=e.optics;if(t.speed>aV){cV.set(t.vx/t.speed,t.vy/t.speed,t.vz/t.speed);let r=cV.dot(lV.forward);if(Math.abs(r)>oV){cV.multiplyScalar(r>=0?LB:-5e3).add(e.camera.position).project(e.camera),n.set(jB(cV.x*.5+.5,-.35,1.35),jB(cV.y*.5+.5,-.25,1.25));return}}n.set(sV[0],sV[1])}function yV(e,t,n,r,i,a){let o=e.camera.quaternion;lV.forward.set(0,0,-1).applyQuaternion(o),lV.right.set(1,0,0).applyQuaternion(o),lV.up.set(0,1,0).applyQuaternion(o),gV(e,t,n,r,i,hV(e,r,i,n.id===`storm`,a),a),_V(e,a),vV(e,t)}var bV=.85,xV=.6,SV=.16,CV=6,wV=.38,TV=7.2,EV=8,DV=.85,OV=14,kV=0,AV=1,jV={size:1.8,life:2.4,alpha:.42,expand:1.8},MV={size:1.4,life:1.6,alpha:.6,expand:2},NV={count:26,spread:6.2,sizeMin:1,sizeMax:2.6,life:1.9,alpha:.56,expand:2.1},PV={count:12,spread:3.2,sizeMin:.65,sizeMax:1.35,life:1.05,alpha:.54,expand:1.8},FV={reach:.5,radius:1.35,depth:1,berm:1,glint:.5},IV={reach:.2,radius:.8,depth:.9,berm:.85,glint:.3},LV={reach:.24,depth:.95,berm:.92,glint:.6},RV=e=>(Math.random()-.5)*e;function zV(e,t,n,r,i,a,o,s,c=kV){e.particles.emitPuff(t,n,r,i,a,o,s.size,s.life,s.alpha,s.expand,c)}function BV(e,t,n,r,i){e.particles.emitBurst(t,n,r,i.count,i.spread,i.sizeMin,i.sizeMax,i.life,i.alpha,i.expand,kV)}function VV(e,t){e.lensWet=Math.min(bV,e.lensWet+t)}function HV(e,t){if(e.particles.emitCarveRoosterTail(t),!t.sluff||Math.random()>=wV)return;let n=Math.hypot(t.slopeX,t.slopeZ)||1;zV(e,t.x,t.y+.18,t.z,t.slopeX/n*TV,-1,t.slopeZ/n*TV,jV)}function UV(e,t){let n=t.powder,r=n?.56:.34;e.audio.playPolePlant(t.side,t.strength,n),e.trackBuffer.stampPoleDimple(t.x,t.z,n?.15:.11,r),BV(e,t.x,t.y+.06,t.z,{count:n?5:3,spread:1.15+t.strength*.75,sizeMin:.18,sizeMax:.36,life:.55+t.strength*.25,alpha:r,expand:.65})}function WV(e,t){let n=6.2+t.strength*5.4,r=-t.dirZ,i=t.dirX;for(let a=0;a<2;a++){let o=RV(.65),s=t.dirX*n+RV(.9),c=t.dirZ*n+RV(.9),l=.42+t.strength*.42,u=1.35+Math.random()*.55;zV(e,t.x+r*o,t.y+.05+a*.04,t.z+i*o,s,-.65,c,{size:l,life:u,alpha:.36+t.strength*.22,expand:.72})}}function GV(e,t,n,r=0){e.trackBuffer.stampCapsule(t.x-n.reach,t.z-r,t.x+n.reach,t.z+r,n.radius,n.depth,n.berm,n.glint,0)}function KV(e,t){e.audio.playImpact(Math.min(1,t.impact/OV),t.powder,!1),GV(e,t,{...LV,radius:.48+Math.min(.85,t.impact*.055)}),BV(e,t.x,t.y+.2,t.z,{count:Math.min(22,8+Math.round(t.impact*1.2)),spread:3.8+t.impact*.35,sizeMin:.85,sizeMax:2,life:1.5,alpha:.5,expand:1.9}),t.powder&&t.impact>CV&&VV(e,SV),e.haptics?.land(t.impact)}function qV(e,t){e.audio.playImpact(1,!0,!0),GV(e,t,FV,FV.reach),BV(e,t.x,t.y+.25,t.z,NV),e.lensWet=xV,e.haptics?.crash()}function JV(e,t){GV(e,t,IV);let n=RV(4),r=RV(4);zV(e,t.x,t.y+.2,t.z,n,2,r,MV)}function YV(e){e.audio.playAvalancheCrack();let t=e.physics.avalanche;for(let n=-8;n<=EV;n++){let r=n/EV*t.width*DV,i=t.originX-t.dirZ*r,a=t.originZ+t.dirX*r,o=e.terrainData.sampleHeight(i,a),s=t.dirX*10+RV(3),c=2.8+Math.random()*2.8,l=t.dirZ*10+RV(3),u=3.4+Math.random()*2.8;zV(e,i,o+1.2,a,s,c,l,{size:u,life:2.8,alpha:.78,expand:2.6},AV)}}var XV={track:(e,t)=>e.trackBuffer.stampTwinSkis(t.lA,t.lB,t.rA,t.rB,t.radius,t.depth,t.berm,t.iceGlint,t.skew),spray:HV,polePlant:UV,treeWhoosh:(e,t)=>{e.audio.playTreeWhoosh(t.pan,t.closeness,t.speed),e.haptics?.tree(t.closeness,e.simTime)},bootCreak:(e,t)=>e.audio.playBootCreak(t.strength),sluffStream:WV,pop:(e,t)=>{e.audio.playPop(t.charge),BV(e,t.x,t.y+.1,t.z,PV)},land:KV,crash:qV,crashTrail:JV,avalancheStart:YV};function ZV(e){let t=e.physics.events;for(let n of t)XV[n.type]?.(e,n);t.length=0}function QV(e){e.simTime+=M,e.physics.step(M,e.simTime),ZV(e),e.game.onStep()}var $V=56,eH=.68,tH=.032,nH=1.5,rH=90,iH=.02,aH=3530913,oH=16734799,sH=1e3,cH=1.5,lH=15,uH=12;function dH(){let e=new xe(new Float32Array(336),3);e.setUsage(Nt);let t=[];for(let e=0;e<$V;e++){let n=e*2,r=n+1,i=(e+1)%$V*2,a=i+1;t.push(n,i,r,r,i,a)}let n=new T;n.setAttribute(`position`,e),n.setIndex(t);let r=te(new he({color:aH,side:2,fog:!1,transparent:!0,blending:0,depthTest:!1,depthWrite:!1})),i=new Bt(n,r);return i.name=`fly_aim`,i.frustumCulled=!1,i.renderOrder=sH,i.visible=!1,i}function fH(e){let{scene:t,terrainData:n,fly:r}=e,i=dH();t.add(i);let a=new G,o=!1,s=1/0,c=1/0,l=0,u=e=>{let t=i.geometry.attributes.position;for(let r=0;r<$V;r++){let i=r/$V*Math.PI*2,o=Math.cos(i),s=Math.sin(i);for(let i=0;i<2;i++){let c=i===0?e*eH:e,l=a.x+o*c,u=a.z+s*c;t.setXYZ(r*2+i,l,n.sampleHeight(l,u),u)}}t.needsUpdate=!0,s=a.x,c=a.z,l=e};return{update(){if(o=!!r.cam.aimPoint(a),i.visible=o,!o)return;let t=e.camera.position.distanceTo(a),n=pe.clamp(t*tH,nH,rH);(Math.hypot(a.x-s,a.z-c)>n*iH||Math.abs(n-l)>n*iH)&&u(n),i.material.color.setHex(r.cam.canLandAt(a.x,a.z)?aH:oH)},hide(){o=!1,i.visible=!1},get hasPoint(){return o},freeSpot(e,t){if(!o)return null;if(!e.touches(a.x,a.z,t))return{x:a.x,z:a.z};for(let n=cH;n<=lH;n+=cH)for(let r=0;r<uH;r++){let i=r/uH*Math.PI*2,o=a.x+Math.cos(i)*n,s=a.z+Math.sin(i)*n;if(!e.touches(o,s,t))return{x:o,z:s}}return null}}}var{clamp:pH}=pe,mH=.08,hH=.8,gH=1.15,_H=5e-4,vH=.85,yH=.28,bH=.22,xH=3.05,SH=44,CH=48,wH=22,TH=68,EH={alpenglow:.92,afternoon:.8,morning:.65},DH=4.2,OH=2,kH=new G,AH={state:null,focus:new Pt,thirdPerson:!1,replayProgress:0},jH={now:0,state:null,replayProgress:0,altitude:null,speedKmh:null};function MH(e,t){let n=e.physics.state,r=t.id===`storm`?.65:n.y>2900?.24:.08;if(Math.random()>=r)return;let i=Math.random()*Math.PI*2,a=16+Math.random()*48,o=n.x+Math.cos(i)*a,s=n.z+Math.sin(i)*a,c=e.terrainData.sampleTerrain(o,s);c.curv>.54&&c.rawY>2400&&e.particles.emitPuff(o,c.y+.35,s,5.5+Math.random()*4.5,.4+Math.random()*1.1,2.2+Math.random()*2.5,2.4+Math.random()*3.2,2.7,.28,1.4,2)}function NH(e,t,n){let{physics:r,pointer:i,clock:a}=e;if(!i.locked&&i.overCanvas&&Math.abs(i.normX)>hH){let e=(Math.abs(i.normX)-hH)/.19999999999999996;r.addHeadLookDelta(Math.sign(i.normX)*e*gH*t,0)}for(e.tilt?.update(t),a.physAccum=Math.min(mH,a.physAccum+t);a.physAccum>=M;)QV(e),a.physAccum-=M;e.trackBuffer.recenterIfNeeded(r.state.x,r.state.z,n.id===`storm`?_H:0),e.particles.emitAvalancheWave(r.avalanche,e.terrainData,t),MH(e,n)}function PH(e,t){let n=e.physics.state.faceShotIntensity;e.lensWet=n>.4?Math.min(vH,e.lensWet+t*n*.25):Math.max(0,e.lensWet-t*yH)}function FH(e,t,n){let{camera:r}=e;AH.thirdPerson=!0,e.frozen||(e.lockerOrbit+=n*bH);let i=t.yaw+e.lockerOrbit,a=t.x+Math.sin(i)*xH,o=t.z-Math.cos(i)*xH;r.position.set(a,Math.max(e.terrainData.sampleHeight(a,o)+.55,t.y+1.28),o),r.lookAt(t.x,t.y+.88,t.z),r.fov=SH;let s=window.innerWidth>640,c=s?Math.min(250,window.innerWidth*.2):0,l=s?0:window.innerHeight*.26;c||l?r.setViewOffset(window.innerWidth,window.innerHeight,-c,l,window.innerWidth,window.innerHeight):r.updateProjectionMatrix()}function IH(e,t){let{camera:n}=e;AH.thirdPerson=!0;let r=Math.sin(t.yaw),i=-Math.cos(t.yaw),a=Math.cos(t.yaw),o=Math.sin(t.yaw),s=e.inspectView===`body_back`,c=t.x+(s?-r*2.15+a*1.15:r*2.05+a*1.32),l=t.z+(s?-i*2.15+o*1.15:i*2.05+o*1.32);n.position.set(c,Math.max(e.terrainData.sampleHeight(c,l)+.65,t.y+(s?1.55:1.32)),l),n.lookAt(t.x+r*.08,t.y+.96,t.z+i*.08),n.fov=CH,n.updateProjectionMatrix()}function LH(e,t,n){let{fly:r,physics:i}=e;r.analog.fore=i.touchFore+i.gamepadFore,r.analog.strafe=i.touchSteer+i.gamepadSteer,r.analog.lift=r.padLift+ +!!i.jumpHeld-+!!i.touchPoleHeld,r.cam.update(n&&!e.frozen?t:0,r.keys,r.analog),r.aim??=fH(e),r.aim.update(),r.cam.focusPoint(AH.focus),AH.thirdPerson=!0}function RH(t,n,r){let i=t.physics.state;if(AH.state=i,AH.thirdPerson=!1,AH.replayProgress=0,AH.focus.set(i.x,i.z),t.fly.active)LH(t,n,r);else if(t.replay.active){let e=Wz(t,t.frozen?0:n);e&&(AH.state=e.state,AH.replayProgress=e.progress,AH.focus.set(e.state.x,e.state.z),AH.thirdPerson=!0)}else t.liftRide?L(t,AH,n):t.inspectView===`locker`?FH(t,i,n):t.inspectView&&IH(t,i);t.fly.active||t.replay.active||t.inspectView||t.liftRide||(Se[t.camModeIdx]===`third`?(AH.thirdPerson=!0,e(t,i,r?n:0)):ie(t,n)),t.camera.updateMatrixWorld(!0)}function zH(e){let{camera:t,audio:n}=e;!e.fly.active&&!e.liftRide?n.setListener():(t.getWorldDirection(kH),n.setListener(t.position.x,t.position.y,t.position.z,Math.atan2(kH.x,-kH.z)))}function BH(e,t,n,r,i,a){let{camera:o}=e;e.skySys.update(o.position,t,n,r),e.terrainSys.update(o.position,AH.focus,t,n,r,e.trackBuffer,e.physics.avalanche),e.propsSys.update(o.position,t,n,r),e.npcSkiers&&e.npcSkiers.update(o,r,AH.state,e.inspectView?7:1.1,n,e.quality.tier),e.particles.update(a&&!e.frozen?i:0,o.position,window.innerHeight*e.dpr,o.fov,t,n,e.simTime),zH(e),e.audio.update(e.physics.state,t,e.physics.avalanche,i)}function VH(e,t,n,r){let{optics:i,physics:a,quality:o,settings:s}=e,c=a.state,l=t.id===`storm`,u=AH.state.speed*3.6,d=e.fly.active||e.replay.active||e.inspectView,f=tB();e.post.render(e.scene,e.camera,{exposure:i.exposure,bloomStrength:l?.1:t.id===`alpenglow`?.34:.27,skipBloom:o.skipBloom,skipGodRays:o.skipGodRays,disableMotionBlur:!s.motionBlur||o.forceSharp||f,barrel:(r===`gopro`||r===`chesty`)&&n?.055:0,speedFactor:d?0:pH((u-wH)/TH,0,1.15),angVel:i.angVel,rollVel:i.rollVel,horizonUV:i.horizonUV,sunUV:i.sunUV,sunVis:l?0:i.sunVis,godRayVis:i.godRayVis,godRayStrength:l?0:EH[t.id]??.42,sunColor:t.sunColor,faceShot:n?c.faceShotIntensity:0,lensWet:n?e.lensWet:0,breath:n?pH((c.breathing-.15)*(1-u/20),0,1):0,stormStreaks:l?.88:0,time:e.frozen?DH:e.simTime})}function HH(e){let{camera:t,liftRide:n,fly:r}=e;jH.now=e.simTime,jH.state=AH.state,jH.replayProgress=AH.replayProgress,jH.altitude=null,jH.speedKmh=null,n&&n.stand<.5&&(jH.altitude=t.position.y-OH),r.active&&(jH.altitude=t.position.y,jH.speedKmh=r.cam.speed*3.6),e.ui.update(jH),at(e);let i=e.physics.state,a=n||r.active?t.position:i,o=e.started&&e.hudMode===0&&!e.replay.active&&!e.gearUI.isOpen();e.minimap.update(a.x,a.z,r.active?r.cam.yaw:i.yaw,o,n?n.lift.idx:-1)}function UH(e,t,n=!0){let r=ht[e.lightIdx],i=tt(r);e.touchHold&&(e.liftRide||e.fly.active||e.replay.active)&&Gt(e,!0),n&&e.started&&!e.touchHold&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.inspectView&&!e.liftRide?(NH(e,t,r),PH(e,t)):n&&!e.frozen&&(e.simTime+=t,e.started&&!e.touchHold&&e.game.cancelRun()),RH(e,t,n),e.game.updateGhost();let a=mV(e,AH.state,r,i),o=e.frozen?e.simTime||DH:e.simTime,s=Se[e.camModeIdx],c=!AH.thirdPerson&&!e.fly.active&&!e.replay.active;e.skiRig.update(AH.state,e.frozen?.016:t,AH.thirdPerson,o,i,r.id===`storm`,e.physics.lookYawOff,a.atRider,r.id===`alpenglow`,s===`chesty`&&c,r),yV(e,AH.state,r,i,a,t),BH(e,r,i,o,t,n),VH(e,r,c,s),e.clip.tick(),HH(e)}var{clamp:WH,degToRad:GH}=pe,KH=64,qH=6.5;function JH(e,t){if(t!==`body_close`&&t!==`body_back`)return;e.inspectView=t;let n=e.physics.state;n.edgeAngle=.22,n.edgeDeg=n.edgeAngle*KH,n.polePlantR=.35,n.crouch=.18,n.speed=qH,n.vx=Math.sin(n.yaw)*qH,n.vz=-Math.cos(n.yaw)*qH}function YH(e,t){let{physics:n,terrainData:r,trackBuffer:i}=e,a=n.state,o=a.x+Math.sin(a.yaw)*t,s=a.z-Math.cos(a.yaw)*t,c=r.sampleTerrain(o,s);a.x=o,a.z=s,a.y=c.y,a.terrainY=c.y,a.surface=c.surface,a.slopeDeg=c.slopeDeg,a.normal.set(c.nx,c.ny,c.nz),n._smoothNormal.set(c.nx,c.ny,c.nz),i.reset(o,s)}function XH(e){let{params:t,physics:n}=e,r=t.has(`fwdOff`);r&&YH(e,parseFloat(t.get(`fwdOff`))||0),t.has(`yawAdd`)&&(n.state.yaw+=GH(parseFloat(t.get(`yawAdd`))||0)),(r||t.has(`yawAdd`))&&n._updateGroundedQuaternion()}function ZH(e){let{params:t,physics:n}=e,r=n.state;if(t.has(`edge`)){let e=WH(parseFloat(t.get(`edge`))||0,-1,1);r.edgeAngle=e,r.edgeDeg=e*KH,r.insideUnweight=e*.72,r.stanceMode=Math.abs(e)>.25?`CARVE`:`GLIDE`}t.has(`foreAft`)&&(r.foreAft=WH(parseFloat(t.get(`foreAft`))||0,-1,1)),t.get(`breath`)&&(r.breathing=parseFloat(t.get(`breath`)))}function QH(e){let{params:t,physics:n}=e;XH(e),ZH(e),t.has(`lookYaw`)&&(n.lookYawOff=GH(parseFloat(t.get(`lookYaw`)))),t.has(`lookPitch`)&&(n.lookPitchOff=GH(parseFloat(t.get(`lookPitch`))))}var{clamp:$H,radToDeg:eU,degToRad:tU}=pe,nU=(e,t)=>+e.toFixed(t),rU=new G;function iU(e){return rU.set(0,0,-1).applyQuaternion(e.quaternion),{camYawDeg:nU(eU(Math.atan2(rU.x,-rU.z)),1),camPitchDeg:nU(eU(Math.asin($H(rU.y,-1,1))),1)}}function aU(e){return{x:e.x,y:e.y,z:e.z,speedKmh:nU(e.speed*3.6,1),slopeDeg:nU(e.slopeDeg,1),edgeDeg:nU(e.edgeDeg||0,1),fallAngleDeg:nU(e.fallAngleDeg||0,1),uphillEdge:e.uphillEdge||0,slipAngleDeg:nU(eU(e.slipAngle||0),1),sideslip:nU(e.sideslip||0,3),washOut:nU(e.washOut||0,3),carveLoadG:nU(e.carveLoadG||1,2),stanceMode:e.stanceMode||`GLIDE`,surface:e.surface.id,grounded:e.grounded,isSwitch:e.isSwitch,crashed:e.crashed,airTime:nU(e.airTime,2),peakAirHeight:nU(e.peakAirHeight,2),faceShot:nU(e.faceShotIntensity,3),sprayRate:nU(e.sprayRate,2),landImpact:nU(e.landImpact,3),crouch:nU(e.crouch,3),skiYawDeg:nU(eU(e.yaw),1)}}function oU(e){return e?{lift:e.lift.name,phase:e.phase,stand:nU(e.stand,2),progress:nU(e.progress||0,3)}:null}function sU(e){let{physics:t,camera:n,settings:r,quality:i}=e;return{...aU(t.state),...iU(n),skiDiag:e.skiRig?{...e.skiRig.lastDiag}:null,avyActive:t.avalanche.active,avyFront:nU(t.avalanche.frontDist,1),avalanchesEnabled:r.avalanches,lensWet:nU(e.lensWet,3),replayFrames:t.replayFrames.length,flyActive:e.fly.active,replayActive:e.replay.active,paused:e.userPaused,headSteerEnabled:t.headSteerEnabled,pointerLocked:e.pointer.locked,lookYawDeg:nU(eU(t.lookYawOff),1),camPos:[nU(n.position.x,3),nU(n.position.y,3),nU(n.position.z,3)],landDisp:nU(t._landDisp,4),switchSpinRemDeg:nU(eU(t._switchSpinRem),1),msaaSamples:e.post.msaaSamples,qualityMode:r.quality,activeTier:i.tier,dpr:nU(e.dpr,2),motionBlur:r.motionBlur,smoothCarve:r.smoothCarve,started:e.started,touchHold:e.touchHold,zone:e.terrainData.meta.dropZones[e.zoneIdx].id,resort:K.id,gear:{...e.gear},liftRide:oU(e.liftRide),light:ht[e.lightIdx].id,cam:Se[e.camModeIdx],props:e.propsSys.stats,fps:Math.round(e.clock.fps),ready:!0}}function cU(e,t,n,r=null){let{physics:i,terrainData:a,trackBuffer:o}=e,s=a.sampleTerrain(t,n),c=i.state;c.x=t,c.z=n,c.y=s.y,c.terrainY=s.y,c.vx=0,c.vy=0,c.vz=0,c.speed=0,c.grounded=!0,c.crashed=!1,c.isSwitch=!1,c.edgeAngle=0,c.edgeDeg=0,c.slipAngle=0,c.sideslip=0,c.washOut=0,c.prevLeftSki=null,c.prevRightSki=null,c.surface=s.surface,c.slopeDeg=s.slopeDeg,c.normal.set(s.nx,s.ny,s.nz),i._smoothNormal.set(s.nx,s.ny,s.nz),r!==null&&(c.yaw=tU(r)),i._updateGroundedQuaternion(),o.reset(t,n)}function lU(e,t,n=[]){let{physics:r}=e;r.keys.clear(),n.forEach(e=>r.keys.add(e));let i=Math.round(t/M);for(let t=0;t<i;t++)QV(e);r.keys.clear()}function uU(e,t,n=[],r=null){if(!e.fly.active)return;r&&e.fly.cam.look(r[0],r[1]);let i=new Set(n),a={fore:0,strafe:0,lift:0};for(let n=0;n<t;n+=1/60)e.fly.cam.update(1/60,i,a)}function dU(e,t){for(let n=0;n<t&&e.liftRide;n+=.05)e.simTime+=.05,UH(e,.016,!1);return e.liftRide?nU(e.liftRide.progress||0,3):`arrived`}function fU(e){let{physics:t,terrainData:n,propsSys:r}=e;return{setZone:t=>{let r=n.meta.dropZones.findIndex(e=>e.id===t);r>=0&&zt(e,r)},setPosition:(t,n,r)=>cU(e,t,n,r),setLight:t=>{let n=ht.findIndex(e=>e.id===t);n>=0&&F(e,n)},setCam:t=>{let n=Se.indexOf(t);n>=0&&ze(e,n)},setLook:(e,n)=>{t.lookYawOff=tU(e),t.lookPitchOff=tU(n),t.clampLookOffsets()},moveHead:(e,n=0)=>t.addHeadLookDelta(tU(e),tU(n)),lifts:()=>r.resort?r.resort.lifts.map(e=>({idx:e.idx,name:e.name,base:e.base,top:e.top,exit:e.exit})):[],pistes:()=>n.meta.resort?n.meta.resort.pistes:[],sampleTerrain:(e,t)=>{let r=n.sampleTerrain(e,t);return{y:r.y,slopeDeg:r.slopeDeg,surface:r.surface.id}}}}function pU(e){let{physics:t}=e;return{standUp:()=>t.standUpHere(),crashNow:()=>Nw(t,`impact:9`,t.state.y,9,e.simTime),polePush:(n=0)=>t.triggerPoleStroke(n,e.simTime,1),stepSeconds:(t,n)=>lU(e,t,n),triggerAvalanche:()=>t.triggerAvalanche(-22,30),setAvalanches:t=>wz(e,!!t,!1),toggleSwitch:(n=!1)=>t.toggleSwitch(e.simTime,n),triggerJump:(e=.85)=>{t.state.popCharge=e,t.prevJumpHeld=!0,t.keys.delete(`Space`)},setGear:t=>{Object.assign(e.gear,t),st(e.gear),Ft(e)},startLift:t=>r(e,t),finishLift:()=>ct(e),advanceLift:t=>dU(e,t),enableTilt:()=>e.tilt?e.tilt.enable():`unsupported`,recenterTilt:()=>e.tilt?.recenter(),tiltSteer:()=>nU(t.tiltSteer||0,3)}}function mU(e){let{game:t}=e;return{courses:()=>t.courses.map(e=>({id:e.id,name:e.name,secret:e.secret,length:Math.round(e.length),drop:Math.round(e.drop),gates:e.gates.length})),axis:e=>t.byId.get(e)?.axis.points.map(e=>[e[0],e[1]])??null,gates:e=>t.byId.get(e)?.gates.map(e=>({x:e.x,z:e.z,half:e.half}))??null,ride:n=>{let r=t.byId.get(n);r&&H(e,r)},state:()=>t.debugState(),leaveCourse:()=>{t.cancelRun(),t.forgetTarget()},previewFinish:(e,n,r=null)=>t.previewFinish(e,n,r),challengeLink:e=>t.challengeLink(e),recordClip:t=>e.clip.start(t),clipState:()=>({supported:e.clip.supported,recording:e.clip.recording})}}function hU(e){let{quality:t}=e;return{getState:()=>sU(e),toggleFly:(t=null)=>f(e,t),landFly:()=>$e(e),stepFly:(t,n,r)=>uU(e,t,n,r),flyAtTopSpeed:()=>e.fly.cam.adjustSpeed(-1e5),toggleReplay:()=>B(e),setHud:t=>fe(e,t),setQuality:t=>_e(e,t),tweak:({lod:n=null,fast:r=null,low:i=null,shadows:a=null,blur:o=null,native:s=null,sharpen:c=void 0,level:l=null}={})=>{l!==null&&t.phoneLevel!=null&&(t.phoneLevel=l,t.governor.level=l,t.governor.tier=t.governor.ladder[l].tier,t.governor.hold(performance.now(),1e9),qt(e,t.governor.tier)),o!==null&&(e.settings.motionBlur=!!o),(s!==null||c!==void 0)&&(s!==null&&(t.nativeOutput=!!s),c!==void 0&&(t.sharpenOverride=c),qt(e,t.tier)),n!==null&&e.propsSys&&(e.propsSys.stats.render.forest.lodScale=n),r!==null&&(t.skipGodRays=!!r,t.skipBloom=!!r),i!==null&&I(!!i),a!==null&&(e.keyLight.castShadow=!!a)},setFrameCap:t=>C(e,t),getFrameStats:()=>({drawn:e.clock.framesDrawn,cap:t.pacer.cap,scale:t.renderScale,tier:t.tier,dpr:nU(e.dpr,3),simTime:nU(e.simTime,4),weakRenderer:t.weak,cpuMs:nU(e.clock.cpuMs,2),level:t.phoneLevel??null,out:e.canvas.width,log:t.governor&&t.governor.log?t.governor.log.slice():null,floor:t.governor?t.governor.floor??null:null}),toggleSettings:(t=null)=>dt(e,t),setPaused:(t=!0,n=`menu`)=>He(e,!!t,n),runDemo:t=>JH(e,t),renderOnce:()=>UH(e,.016,!1),game:mU(e),openLocker:(t=null)=>e.gearUI.open(t),closeLocker:()=>e.gearUI.close()}}function gU(e){let t={...hU(e),...fU(e),...pU(e)};window.__SKISIM__=t,window.__CHAMONIX_SIM__=t}var _U=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),vU=new Set([`KeyW`,`ArrowUp`,`Space`,`Enter`,`KeyF`,`KeyQ`,`KeyE`]),yU=new Set([`Space`,`KeyK`]),bU={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Digit5:4,Digit6:5},xU={KeyT:bz,KeyC:xz,KeyV:e=>f(e),KeyP:e=>B(e),KeyL:Ez,KeyG:Cz,KeyX:Sz,Escape:e=>{e.replay.active||e.inspectView?Je(e):e.started&&He(e,!0)},KeyO:e=>dt(e),KeyR:Tz,KeyM:Dz,KeyH:e=>Ht(e,e.hudMode+1)},SU={KeyV:e=>f(e,!1),Escape:e=>f(e,!1),Enter:$e,KeyF:h,KeyT:bz,KeyH:e=>Ht(e,e.hudMode+1),KeyM:Dz};function CU(e,t){let n=SU[t.code];n?t.repeat||n(e):e.fly.keys.add(t.code)}function wU(e,t){t.code===`KeyB`&&e.replay.active?t.repeat||e.clip.toggle():t.code in bU?zt(e,bU[t.code]):xU[t.code]&&xU[t.code](e)}function TU(e,t){if(_U.has(t.code)&&t.preventDefault(),e.audio.unlock(),e.userPaused)t.repeat||t.code!==`Escape`&&t.code!==`KeyO`||He(e,!1);else if(e.gearUI.isOpen())(t.code===`Escape`||t.code===`KeyI`)&&e.gearUI.close();else if(t.code===`KeyN`)t.repeat||e.minimap.toggle();else if(e.liftRide){if(t.repeat)return;t.code===`Escape`?He(e,!0):yU.has(t.code)&&ct(e)}else t.code===`KeyI`?e.gearUI.open():t.code===`KeyK`?t.repeat||R(e):(!e.started&&vU.has(t.code)&&Lt(e),e.fly.active?CU(e,t):(e.physics.keys.add(t.code),wU(e,t)))}function EU(e){window.addEventListener(`keydown`,t=>TU(e,t)),window.addEventListener(`keyup`,t=>{e.physics.keys.delete(t.code),e.fly.keys.delete(t.code)}),window.addEventListener(`blur`,()=>e.fly.keys.clear())}var DU={A:0,B:1,X:2,Y:3,L1:4,R1:5,L2:6,R2:7,SELECT:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15},OU=.35,kU=.25,AU=.08,jU=2.5,MU=1.9,NU={lx:.1,ly:.12,rx:.13,ry:.13},PU=[`lx`,`ly`,`rx`,`ry`],FU=.45,IU=.55,LU=[[DU.DOWN,e=>f(e)],[DU.A,e=>{e.fly.active&&pt(e)}],[DU.Y,xz],[DU.X,Sz],[DU.UP,bz],[DU.LEFT,e=>zt(e,e.zoneIdx-1)],[DU.RIGHT,e=>zt(e,e.zoneIdx+1)],[DU.SELECT,Tz]],RU=new Set;function zU(){try{return[...navigator.getGamepads?.()??[]].find(e=>e?.connected)??null}catch{return null}}function BU(){let e=zU();return e?(e.id||`Контроллер`).split(`(`)[0].trim().slice(0,24):null}function VU(e,t){let n=Math.abs(e);if(n<=t)return 0;let r=(n-t)/(1-t);return Math.sign(e)*(r*FU+r**3*IU)}function HU(e){Object.assign(e,{gamepadSteer:0,gamepadFore:0,gamepadBrake:0,gamepadCork:0,gamepadJump:!1,gamepadGrab:!1})}function UU(e){let t={};PU.forEach((n,r)=>{t[n]=VU(e.axes[r]||0,NU[n])});let n=t=>e.buttons[t]?.value??0,r=t=>!!e.buttons[t]&&(e.buttons[t].pressed||e.buttons[t].value>OU),i=e=>{let t=r(e),n=t&&!RU.has(e);return t?RU.add(e):RU.delete(e),n};return{...t,level:n,isDown:r,pressedNow:i}}function WU(e,t,n){let{physics:r,settings:i,fly:a}=e,{level:o,isDown:s,lx:c,ly:l,rx:u,ry:d}=t,f=o(DU.L2);if(a.padLift=o(DU.R2)-f,r.gamepadSteer=c,r.gamepadFore=-l,r.gamepadBrake=f>AU?f:0,r.gamepadJump=s(DU.A)||o(DU.R2)>OU,r.gamepadGrab=s(DU.B),r.gamepadCork=Number(s(DU.R1))-Number(s(DU.L1)),!u&&!d||!e.started||e.replay.active||e.frozen)return;let p=u*jU*i.lookSens*n,m=d*MU*i.lookSens*(i.invertY?1:-1)*n;a.active?a.cam.look(p,m):r.addHeadLookDelta(p,m)}function GU(e,t){if(e.liftRide||e.gearUI?.isOpen()||!e.physics)return;let n=zU();if(!n){HU(e.physics);return}let r=UU(n);if(r.pressedNow(DU.START)&&e.started&&He(e,!e.userPaused),e.userPaused)return;let i=Math.abs(r.lx)>kU||Math.abs(r.ly)>kU||r.isDown(DU.A)||r.isDown(DU.R2);!e.started&&i&&(e.audio.unlock(),Lt(e)),WU(e,r,t);for(let[t,n]of LU)r.pressedNow(t)&&n(e)}var KU=`skisim-run`;function qU(e){let t=null,n=!1,r=()=>e.started&&!e.userPaused&&!document.hidden;return{sync:()=>{let e=window.navigator;e.wakeLock&&typeof e.wakeLock.request==`function`&&(r()&&!t&&!n?(n=!0,e.wakeLock.request(`screen`).then(e=>{t=e,t.addEventListener(`release`,()=>{t=null})},()=>{}).finally(()=>{n=!1})):!r()&&t&&(t.release().catch(()=>{}),t=null))}}}function JU(e){let t=!1,n=()=>{!t&&e.started&&(t=!0,window.history.pushState({[KU]:!0},``))};return window.addEventListener(`popstate`,()=>{t&&(t=!1,e.started&&!e.userPaused&&He(e,!0),n())}),{arm:n}}function YU(e){if(!tB())return;let t=qU(e),n=JU(e);document.addEventListener(`visibilitychange`,()=>{document.hidden&&e.started&&!e.userPaused&&He(e,!0),t.sync()}),window.setInterval(()=>{n.arm(),t.sync()},1e3)}var XU=85,ZU=.0042,QU=.0034,$U=90,eW=.08,tW=[`pointerup`,`pointercancel`,`pointerleave`],nW=e=>Math.min(1,Math.max(-1,e));function rW(){return{id:null,x:0,y:0,get free(){return this.id===null},grab(e){this.id=e.identifier,this.x=e.clientX,this.y=e.clientY},owns(e){return e.identifier===this.id},release(){this.id=null}}}function iW(e){let{canvas:t,physics:n}=e,r=rW(),i=rW();t.addEventListener(`touchstart`,t=>{e.audio.unlock(),e.started?Gt(e):Lt(e);let n=window.innerWidth*.5;for(let e of t.changedTouches)e.clientX<n&&r.free?r.grab(e):e.clientX>=n&&i.free&&i.grab(e)},{passive:!0}),t.addEventListener(`touchmove`,t=>{let{lookSens:a,invertY:o}=e.settings;for(let s of t.changedTouches)r.owns(s)?(n.touchSteer=nW((s.clientX-r.x)/XU),n.touchFore=nW(-(s.clientY-r.y)/XU),n.touchBrake=+(n.touchFore<-.6)):i.owns(s)&&(vB(e,(s.clientX-i.x)*ZU*a,(s.clientY-i.y)*QU*a*(o?1:-1)),i.x=s.clientX,i.y=s.clientY)},{passive:!0});let a=e=>{for(let t of e.changedTouches)r.owns(t)?(r.release(),n.touchSteer=0,n.touchFore=0,n.touchBrake=0):i.owns(t)&&i.release()};t.addEventListener(`touchend`,a,{passive:!0}),t.addEventListener(`touchcancel`,a,{passive:!0})}function aW(e,t,n,r=null,i=!0){t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),e.audio.unlock(),Xe(e),i&&Gt(e),n()}),r&&tW.forEach(e=>t.addEventListener(e,r))}function oW(e,t){aW(e,t,()=>{e.physics.touchPoleHeld=!0,t.classList.add(`active`),e.fly.active||e.physics.triggerPoleStroke(0,e.simTime,1)},()=>{e.physics.touchPoleHeld=!1,t.classList.remove(`active`)})}function sW(e,t){aW(e,t,()=>e.fly.active?pt(e):Sz(e))}function cW(e,t){let{physics:n}=e,r=null,i=()=>{clearTimeout(r),r=null};aW(e,t,()=>{i(),n.jumpHeld=!0,t.classList.add(`active`)},()=>{t.classList.remove(`active`),!n.jumpHeld||n.state.popCharge>=eW?n.jumpHeld=!1:(i(),r=setTimeout(()=>{n.jumpHeld=!1,r=null},$U))})}function lW(e,t){aW(e,t,()=>{e.physics.touchBrakeHeld=!0,t.classList.add(`active`)},()=>{e.physics.touchBrakeHeld=!1,t.classList.remove(`active`)})}function uW(e){e.haptics=iB(),e.tilt=oB(e.physics),iW(e),YU(e),Ob(e,()=>He(e,!0));let{pole:t,stance:n,brake:r,jump:i,liftExit:a,pause:o,restart:s}=e.ui.touchButtons();r&&lW(e,r);let c=(t,n)=>t&&t.addEventListener(`click`,t=>{t.stopPropagation(),e.haptics.tap(),n()});c(o,()=>He(e,!0)),c(s,()=>Tz(e)),a&&aW(e,a,()=>{e.haptics.tap(),ct(e)}),t&&oW(e,t),n&&sW(e,n),i&&cW(e,i)}var dW=.05,fW=.001,pW=.4,mW=.53;function hW(e,t){let{clock:n,quality:r}=e;n.fpsFrames++,n.fpsAccum+=t,n.fpsAccum<pW||(n.fps=n.fpsFrames/n.fpsAccum,n.fpsFrames=0,n.fpsAccum=0,e.ui.setFpsLow(n.fps<(r.pacer.cap||60)*mW))}function gW(e,t,n){let{quality:r,settings:i}=e,a=i.quality===`auto`&&!r.forceSharp&&!e.captureMode&&!e.frozen&&e.started&&!e.clip.recording,o=performance.now();if(a&&r.gpuTimer.begin(),UH(e,n,!0),e.clock.cpuMs+=(performance.now()-o-e.clock.cpuMs)*.05,a){r.gpuTimer.end();let n=r.governor.sample(t,performance.now()-o,r.gpuTimer.poll());n&&ue(e,n)}e.clock.framesDrawn++}function _W(e){let{clock:t,quality:n}=e,r=i=>{if(document.hidden){t.rafParked=!0;return}if(requestAnimationFrame(r),!n.pacer.shouldDraw(i))return;if(e.gpuLost){t.lastNow=i;return}let a=Math.max(fW,(i-t.lastNow)/1e3),o=Math.min(dW,a);t.lastNow=i,GU(e,o),hW(e,a),e.userPaused?e.pauseRedraw&&(e.pauseRedraw=!1,UH(e,.016,!1)):gW(e,i,o)};document.addEventListener(`visibilitychange`,()=>{document.hidden?(e.clip.cancel(),e.audio.ctx?.suspend().catch(()=>{})):(t.lastNow=performance.now(),n.pacer.reset(),n.governor.hold(t.lastNow),e.userPaused||e.audio.ctx?.resume().catch(()=>{}),t.rafParked&&(t.rafParked=!1,requestAnimationFrame(r)))}),requestAnimationFrame(r)}var vW=`modulepreload`,yW=function(e,t){return new URL(e,t).href},bW={},xW=function(e){return e.pathname.endsWith(`.css`)},SW=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},CW=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=yW(t,n);let r=s(t),i=xW(r);return SW(bW,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:vW,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},wW=64,TW=1536,EW=1800,DW=2600;function OW(e){let{scene:t,renderer:n,terrainData:r}=e;e.trackBuffer=new yI(n,wW,TW),e.terrainSys=gz(r,e.trackBuffer),t.add(e.terrainSys.group),e.skySys=ZF(r),t.add(e.skySys.skyMesh),t.add(e.skySys.valleyCloudMesh),e.propsSys=Jv(r),t.add(e.propsSys.group),e.particles=new BC(r.textures.powderPuff,EW,DW),e.particles.addRidgeSnowBanners(r.meta.peaks),t.add(e.particles.group);let i=Object.create(r);i.sampleHeight=(t,n)=>e.liftTransfer?e.liftTransfer.surfaceHeight(t,n):r.sampleHeight(t,n),e.skiRig=$P(i),e.fly.cam=xb(e.camera,r),t.add(e.skiRig.group),e.physics=new e.PhysicsClass(r,e.propsSys.colliders,e.propsSys.kickers),e.gear=a(e.params);let{propsSys:o,physics:s}=e;o.resort&&(e.liftTransfer=nc({terrainData:r,resort:o.resort,physics:s,colliders:o.colliders,markWorldOpaque:te}),e.npcSkiers=QS({terrainData:r,resort:o.resort,colliders:o.colliders,colliderGrid:s.colliderGrid,markWorldOpaque:te}),t.add(e.npcSkiers.group)),Ft(e),e.game=mR(e,()=>Ft(e)),e.clip=Jz(e)}function kW(e,t){let n=e.game.byId.get(t.id);if(e.gearUI.close(),n){H(e,n);return}let r=t.points,i=Math.min(r.length-2,2),a=Math.atan2(r[i+1][0]-r[i][0],-(r[i+1][1]-r[i][1]));We(e),e.liftRide&&ct(e),Pe(e,r[i][0],r[i][1],a,t.name||`Трасса`)}function AW(e){e.gearUI=Lb({gear:e.gear,resort:e.terrainData.meta.resort,onChange:()=>{st(e.gear),Ft(e)},onOpen:()=>l(e,!0),onClose:()=>l(e,!1),onRide:t=>r(e,t),onPiste:t=>kW(e,t),isPisteHidden:t=>e.game.isSecretHidden(t.id)}),e.minimap=ux(e.terrainData,e.game.mapProgress()),e.game.subscribe(()=>e.minimap.setProgress(e.game.mapProgress())),e.terrainData.meta.resort&&e.ui.setResort(e.terrainData.meta.resort)}function jW(e){let{settings:t,physics:n}=e;e.audio=new nb,e.terrainData.meta.resort&&e.audio.setResort(e.terrainData.meta.resort),je(t,e.params),n.smoothCarve=t.smoothCarve,wz(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),e.post=new LA(e.renderer,Math.round(window.innerWidth*e.dpr),Math.round(window.innerHeight*e.dpr)),o(e),_e(e,t.quality),e.params.get(`settings`)===`1`&&dt(e,!0),e.ui.setGamepad(BU())}function MW(e){let{terrainData:t}=e,n=e.propsSys.resort?.lifts??[],r=[];for(let e of K.liftTopZones??[]){let i=n.find(t=>t.name===e.lift)?.exit;if(!i)continue;let a=t.sampleTerrain(i.x,i.z);r.push({id:e.id,name:e.name,subtitle:i.piste?`Выход с канатки ${e.lift} на трассу «${i.piste}»`:`Выход с канатки ${e.lift}`,x:i.x,z:i.z,yaw:i.yaw,elev:t.sampleHeight(i.x,i.z),slopeDeg:Math.round(Math.acos(Math.min(1,Math.abs(a.ny)))*1800/Math.PI)/10})}t.meta.dropZones.unshift(...r)}function NW(e){let{params:t,terrainData:n}=e,r=n.meta.dropZones.findIndex(e=>e.id===(t.get(`zone`)??K.startZone));r>=0&&(e.zoneIdx=r);let i=ht.findIndex(e=>e.id===t.get(`light`));i>=0&&(e.lightIdx=i);let a=Se.indexOf(t.get(`cam`));a>=0&&(e.camModeIdx=a),F(e,e.lightIdx),ze(e,e.camModeIdx),zt(e,e.zoneIdx),Ht(e,e.hudMode);let o=t.get(`demo`);o&&JH(e,o),QH(e),PW(e)}function PW(e){let{hash:t}=window.location;if(!t)return;if(!e.game.timed){t.startsWith(`#vyzov=`)&&window.history.replaceState(null,``,window.location.pathname+window.location.search);return}let n=e.game.acceptChallenge(t);n?(H(e,n.course),e.ui.toast(`Вызов: обгони ${tR(n.ms)}`,4)):t.startsWith(`#vyzov=`)&&e.ui.toast(`Ссылка на вызов повреждена`,3.2)}function FW(e){window.addEventListener(`resize`,()=>{let t=window.innerWidth,n=window.innerHeight;e.renderer.setSize(t,n,!1),e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.post.resize(Math.round(t*e.dpr),Math.round(n*e.dpr)),e.pauseRedraw=!0,ye(e)}),window.addEventListener(`hashchange`,()=>{window.location.hash.startsWith(`#vyzov=`)&&window.location.reload()}),window.addEventListener(`gamepadconnected`,()=>{e.ui.setGamepad(BU()),e.ui.toast(`Геймпад подключён: стики ведут и смотрят`,2.8)}),window.addEventListener(`gamepaddisconnected`,()=>e.ui.setGamepad(BU()))}async function IW(e){let t=Ct();t.optics=fV(),t.ui=e(t),E(t);try{t.ui.setLoading(`Загружаем рельеф, трассы и канатки ${K.nameOf}...`),t.terrainData=await new wi().load(`./assets`,K.id),await Wp(),t.sceneDoc=t.params.get(`scene`)===`off`?yt(K.id):jt(K.id),Dl(t.sceneDoc),t.PhysicsClass=await mA(t.params),t.controls=AB(t),OW(t),MW(t),t.ui.buildZoneMenu(t.terrainData.meta.dropZones),AW(t),jW(t),NW(t),t.started&&t.ui.hideStart(),t.ui.hideLoader(),gU(t),t.ui.bind(t.controls),EU(t),wB(t),uW(t),FW(t),_W(t),(t.params.get(`editor`)===`1`||t.studio)&&CW(()=>import(`./editor-CqL-bXTG.js`).then(e=>e.openEditor(t)),__vite__mapDeps([0,1,2]),import.meta.url).catch(e=>console.error(`__EDITOR_ERROR__`,e))}catch(e){console.error(`__BOOT_ERROR__`,e),t.ui.bootFailed(e.message)}}var LW={powder:`Целина`,packed:`Плотный снег`,crust:`Наст`,ice:`Лёд`,granite:`Камни`,corn:`Весенний снег`,groomed:`Вельвет`},RW={GLIDE:`Скольжение`,CARVE:`Карвинг`,FLAT:`Плоская лыжа`,POLE:`Толчок`,SKID:`Занос`,HOLD:`Стоп`,SLIP:`Боковое`,UPHILL:`В гору`,AIR:`В воздухе`},zW={morning:`Утро`,noon:`Полдень`,afternoon:`День`,alpenglow:`Закат`,storm:`Метель`},BW={gopro:`На шлеме`,chesty:`На груди`,clean:`Из глаз`,third:`Сзади`},VW={auto:`Авто`,high:`Высокое`,med:`Среднее`,low:`Низкое`},HW=[`высокое`,`среднее`,`низкое`],UW={STOMPED:`Чисто`,SKETCHY:`На грани`,WIPEOUT:`Падение`,SWITCH:`Свитч`,"TO SWITCH":`в свитч`,BACKFLIP:`Сальто назад`,"DOUBLE BACKFLIP":`Двойное сальто назад`,FRONTFLIP:`Сальто вперёд`,"DOUBLE FRONTFLIP":`Двойное сальто вперёд`,"MUTE GRAB":`Захват`,"CLIFF DROP":`Прыжок со скалы`},WW={TREE:`дерево`,ROCK:`камень`,BUILDING:`здание`,AFRAME:`домик`,CAPSULE:`капсула`,DOME:`купол`,GROOMER:`ратрак`,LOG:`бревно`,SHED:`сарай`,SIDING:`стена`,YURT:`юрта`,PYLON:`опора`},GW=e=>String(e).replace(`.`,`,`),KW={over_rotated:`Перекрут при приземлении`,inverted:`Приземление вверх ногами`,avalanche:`Накрыла лавина`},qW={clean:`Чисто`,sketchy:`На грани`,switch:`Свитч`,to_switch:`в свитч`,grab:`Захват`,drop:`Прыжок`,flip_back_1:`Сальто назад`,flip_back_2:`Двойное сальто назад`,flip_front_1:`Сальто вперёд`,flip_front_2:`Двойное сальто вперёд`};function JW(e){if(KW[e])return KW[e];let[t,n]=e.split(`:`);return t===`impact`?`Жёсткий удар, ${n} м/с`:t===`edge`?`Зацеп кантом, ${n}°`:t===`struck`?`Столкновение: ${WW[n.toUpperCase()]||`препятствие`}`:`Падение`}function YW(e){if(qW[e])return qW[e];let[t,n]=e.split(`_`);return t===`cork`?`Корк ${n}°`:t===`spin`?`${n}°`:e}var XW=e=>e===e.toLowerCase();function ZW(e){if(!e)return`Падение`;if(XW(e))return JW(e);if(e===`OVER-ROTATED LANDING`)return`Перекрут при приземлении`;if(e===`INVERTED IMPACT`)return`Приземление вверх ногами`;if(e===`ENGULFED BY SLAB AVALANCHE`)return`Накрыла лавина`;let t=e.match(/^FLAT IMPACT \((\d+) m\/s\)/);if(t)return`Жёсткий удар, ${t[1]} м/с`;let n=e.match(/^CAUGHT EDGE \((\d+)°/);if(n)return`Зацеп кантом, ${n[1]}°`;let r=e.match(/^STRUCK (.+)$/);return r?`Столкновение: ${WW[r[1]]||`препятствие`}`:`Падение`}function QW(e){if(UW[e])return UW[e];let t=e.match(/^CORK (\d+)$/);return t?`Корк ${t[1]}°`:e}function $W(e){let t=e.split(`|`);if(t[0]===`wipeout`)return`Падение · ${JW(t.slice(1).join(`|`))}`;let n=t[t.length-1].startsWith(`air:`)?t.pop().slice(4):null,r=t.map(YW);return n?`${r.join(` · `)} · ${GW(n)} м`:r.join(` · `)}function eG(e){if(XW(e))return $W(e);if(e.startsWith(`WIPEOUT · `))return`Падение · ${ZW(e.slice(10))}`;let t=e.match(/\(([\d.]+)m AIR\)$/),n=(t?e.slice(0,t.index).trim():e).split(` · `).map(QW);return t?`${n.join(` · `)} · ${GW(t[1])} м`:n.join(` · `)}function tG(e){return e>=1e3?`${GW((e/1e3).toFixed(1))} км`:`${Math.round(e)} м`}var nG=3.6,rG=.16,iG=`WASD летишь · Пробел и Q выше и ниже · Shift быстрее · F или клик телепорт в метку · Enter сесть · V выйти`,aG=`Слева летишь, справа смотришь · «Сесть» переносит в метку`;function oG(e,t){let n=q(`b`),r=q(`span`),i=q(`i`),a=q(`div`,{class:`plate-track`},i),o=q(`div`,{class:`plate ${e}`,role:t,hidden:!0},n,r,a),s=!1;return{node:o,title:_t(n),sub:_t(r),fill:nt(i,`transform`),setTrack(e){a.hidden=!e},show(e){e!==s&&(s=e,o.hidden=!e)}}}function sG(){let e=oG(`plate-danger`,`alert`),t=oG(`plate-danger`,`status`),n=oG(`plate-mode`,`status`),r=oG(`plate-ride`,`status`),i=q(`div`,{class:`toast`,role:`status`,hidden:!0}),a=q(`div`,{class:`air-badge`,hidden:!0}),o=q(`span`),s=Mt({class:`btn clip-btn`,hidden:!0},q(`kbd`,{class:`only-keys`,text:`B`}),o);n.node.append(s);let c=_t(o),l=gt(s,`is-recording`),u=q(`div`,{id:`alerts`},e.node,r.node,n.node,t.node,a,i);e.setTrack(!1),t.setTrack(!1),e.title(`Лавина`);let d=_t(i),f=_t(a),p=gt(i,`is-trick`),m=``,h=-1/0,g=window.matchMedia(`(pointer: coarse)`),_=(e,t)=>{let{fly:r,replay:i,physics:a}=e;if(n.show(r.active||i.active),r.active)n.title(e.flyHint?.title??`Полёт над картой`),n.sub(e.flyHint?.sub??(g.matches?aG:iG)),n.setTrack(!1);else if(i.active){let e=Math.round(a.replayFrames.length/30);n.title(`Повтор спуска`),n.sub(`${e} с записи · P или Esc выйти`),n.setTrack(!0),n.fill(`scaleX(${t.replayProgress.toFixed(3)})`)}let o=i.active&&e.clip.supported;s.hidden===o&&(s.hidden=!o),o&&(l(e.clip.recording),c(e.clip.recording?`Запись · ${e.clip.secondsLeft} с`:`Клип 15 с`))},v=(t,n)=>{let{avalanche:r,state:i}=t.physics,a=r.active&&!n;if(e.show(a),!a)return;let o=(i.x-r.originX)*r.dirX+(i.z-r.originZ)*r.dirZ,s=Math.max(0,Math.round(o-r.frontDist));e.sub(`${Math.round(r.speed*3.6)} км/ч · ${s>0?`${s} м за спиной`:`накрывает: уходи вбок`}`)},y=(e,t)=>{let n=!t&&!e.grounded&&e.airTime>rG&&!e.crashed;if(a.hidden=!n,!n)return;let r=Math.round(Math.abs(e.airYaw)*180/Math.PI),i=[`${e.airTime.toFixed(1).replace(`.`,`,`)} с`,`${e.peakAirHeight.toFixed(1).replace(`.`,`,`)} м`];r>=30&&i.push(`${r}°`),e.grabbing&&i.push(`захват`),f(i.join(` · `))},b=(e,t)=>{let n=t-e.lastTrickTime,r=m&&t<h,a=e.lastTrickText&&n>=0&&n<nG&&!e.crashed;i.hidden=!(r||a),r?(d(m),p(!1)):a&&(d(eG(e.lastTrickText)),p(!0))};return{root:u,toast(e,t,n){m=e,h=n+t,d(e),p(!1),i.hidden=!1},showRide(e,t){r.title(e),r.sub(t),r.fill(`scaleX(0)`),r.show(!0)},setRideLabel:e=>r.sub(e),setRideProgress:e=>r.fill(`scaleX(${Math.min(1,e).toFixed(3)})`),hideRide:()=>r.show(!1),bindClip(e){s.addEventListener(`click`,e)},bindCrash(e){t.node.classList.add(`is-action`),t.node.addEventListener(`click`,e)},update(e,n){let{physics:r,fly:i,replay:a}=e,o=r.state,s=i.active||a.active;_(e,n),v(e,s),y(o,s),b(o,n.now);let c=!s&&o.crashed;t.show(c),c&&(t.title(ZW(o.crashReason)),t.sub(g.matches?`Нажми, чтобы встать`:`R или клик, чтобы встать`))}}}var cG=`© OpenStreetMap · Copernicus Sentinel-2 · ESA WorldCover · SRTM`,lG=[`Contains modified Copernicus Sentinel data 2026`,`© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, CC BY 4.0`];function uG(e){return[e?.attribution,...lG].filter(Boolean).join(` · `)}function dG(){let e=q(`span`,{class:`credits-full`,hidden:!0}),t=Mt({class:`credits-line`,text:cG,title:`Источники данных`,"aria-expanded":`false`,onclick:()=>{e.hidden=!e.hidden,t.setAttribute(`aria-expanded`,String(!e.hidden))}});return{root:q(`footer`,{id:`credits`,role:`contentinfo`,"aria-label":`Источники данных`},e,t),setResort(t){e.textContent=uG(t)}}}var fG=[`С`,`СВ`,`В`,`ЮВ`,`Ю`,`ЮЗ`,`З`,`СЗ`],pG=2,mG=180,hG=34,gG=14,_G=.62,vG=new Et,yG=e=>Math.atan2(Math.sin(e),Math.cos(e));function bG(){let e=q(`b`),t=q(`span`),n=q(`div`,{class:`horizon-peak`},q(`i`),e,t),r=``;return{node:n,show(i,a,o){n.style.left=`${i.toFixed(1)}%`;let s=`${a.name}|${Math.round(o/100)}`;s!==r&&(r=s,e.textContent=a.name,t.textContent=`${a.altLabel.replace(`m`,` м`)} · ${tG(o)}`),n.hidden=!1},hide(){n.hidden=!0}}}function xG(){let e=fG.map((e,t)=>({bearing:t/fG.length*Math.PI*2,node:q(`span`,{class:t%2?`horizon-mark`:`horizon-mark major`,text:e})})),t=Array.from({length:pG},bG);return{root:q(`div`,{id:`horizon`,"aria-hidden":`true`},e.map(e=>e.node),t.map(e=>e.node)),update(n,r){let i=-vG.setFromQuaternion(n.quaternion,`YXZ`).y,a=Math.atan(Math.tan(pe.degToRad(n.fov*.5))*n.aspect)*_G;for(let t of e){let e=yG(t.bearing-i),n=Math.abs(e)<a;t.node.hidden=!n,n&&(t.node.style.left=`${(50+e/a*50).toFixed(1)}%`)}let o=[];for(let e of r||[]){let t=e.x-n.position.x,r=e.z-n.position.z,s=Math.hypot(t,r);if(s<mG)continue;let c=50+yG(Math.atan2(t,-r)-i)/a*50;c>gG&&c<86&&o.push({peak:e,dist:s,pct:c})}o.sort((e,t)=>t.peak.elev-e.peak.elev);let s=[];for(let e of o){if(s.length===pG)break;s.some(t=>Math.abs(t.pct-e.pct)<hG)||s.push(e)}t.forEach((e,t)=>s[t]?e.show(s[t].pct,s[t].peak,s[t].dist):e.hide())}}}var SG=4,CG=1.5,wG=2300,TG=3050;function EG(e){let t=q(`b`,{text:`–`});return{node:q(`div`,{class:`stat`},q(`span`,{text:e}),t),write:_t(t)}}function DG(){let e=Ie(`path`,{d:`M12 4l4 9h-3v7h-2v-7H8z`,class:`dial-arrow`});return{svg:Ie(`svg`,{viewBox:`0 0 24 24`,class:`fall-dial`,role:`img`,"aria-label":`Линия падения склона`},Ie(`circle`,{cx:12,cy:12,r:11,class:`dial-ring`}),e),arrow:e}}function OG(){let e=q(`span`,{class:`speed-value`,text:`00`}),t=q(`i`),n=q(`i`),r=q(`div`,{class:`jump-meter`,"aria-hidden":`true`},n),i=EG(`Высота`),a=EG(`Уклон`),o=EG(`Кант`),s=EG(`Спуск`),c=q(`span`,{class:`tag tag-surface`}),l=q(`span`,{class:`tag`}),u=q(`span`,{class:`tag tag-switch`,text:`Свитч`,hidden:!0}),d=DG(),f=q(`div`,{id:`instrument`,"data-map-anchor":!0},r,q(`div`,{class:`height-rail`,title:`Положение на склоне`},t),q(`div`,{class:`instrument-body`},q(`div`,{class:`speed`},e,q(`span`,{class:`speed-unit`,text:`км/ч`})),q(`div`,{class:`stats`},i.node,a.node,o.node,s.node),q(`div`,{class:`tags`},c,l,u)),d.svg),p=_t(e),m=_t(c),h=_t(l),g=nt(t,`bottom`),_=nt(n,`transform`),v=nt(d.arrow,`transform`),y=nt(d.arrow,`opacity`),b=e=>{c.dataset.surface!==e&&(c.dataset.surface=e)},x=gt(r,`on`),S=wG,C=TG,w=null,T=e=>{let t=Math.round(e||0);o.write(Math.abs(t)<SG?`ровно`:`${Math.abs(t)}° ${t>0?`П`:`Л`}`)};return{root:f,setRange(e){let t=e.lifts.flatMap(e=>[e.baseElev,e.topElev]);S=Math.min(...t),C=Math.max(...t)},updateJump(e,t){x(t),t&&_(`scaleX(${e.toFixed(2)})`)},update(e,t){let n=e.state,r=e.altitude??n.y;p(String(Math.round(e.speedKmh??n.speed*3.6)).padStart(2,`0`)),i.write(`${Math.round(r)} м`),a.write(`${Math.round(n.slopeDeg)}°`),T(n.edgeDeg),s.write(`${Math.round(t.state.verticalDropped)} м`);let o=Math.min(1,Math.max(0,(r-S)/Math.max(1,C-S)));g(`${(o*100).toFixed(0)}%`);let c=n.grounded?n.surface.id:`air`;b(c),m(n.grounded?LW[c]||n.surface.id:`В воздухе`),h(RW[n.grounded?n.stanceMode||`GLIDE`:`AIR`]||``),!!n.isSwitch!==w&&(w=!!n.isSwitch,u.hidden=!w);let l=n.slopeDeg<CG;y(l?`0.25`:`1`),v(`rotate(${l?0:Math.round(n.fallAngleDeg||0)}deg)`)}}}var kG={novice:[`Зелёная`,`#2f9e44`],easy:[`Синяя`,`#1c64d8`],intermediate:[`Красная`,`#d9262e`],advanced:[`Чёрная`,`#15181d`],freeride:[`Фрирайд`,`#f08c00`]},AG={ski:`на лыжах`,board:`на сноуборде`};function jG(e,t,n){let r=t.discipline(),i=t.records.bestMs(e.id,r),[a,o]=kG[e.difficulty]||kG.easy,s=q(`i`,{class:`course-swatch`,title:a});s.style.background=o;let c=Mt({class:`course-open`,onclick:()=>n.ride(e.id),"aria-label":`${e.name}, ${a}, на старт`},s,q(`span`,{class:`course-name`},q(`b`,{text:e.name}),q(`small`,{text:`${Math.round(e.length)} м · перепад ${Math.round(e.drop)} м`})),q(`span`,{class:`course-best${i===null?` is-empty`:``}`,text:i===null?`–`:tR(i)})),l=i===null?null:Mt({class:`course-share`,title:`Скопировать ссылку-вызов`,"aria-label":`Вызвать друга на трассу ${e.name}`,text:`Вызов`,onclick:()=>n.share(e.id)});return q(`div`,{class:`course-row${t.records.isDone(e.id)?` is-done`:``}`},c,l)}function MG(){let e=q(`p`,{class:`courses-summary`}),t=q(`div`,{class:`course-rows`}),n=q(`div`,{class:`course-list`},e,t),r=null,i=null,a=()=>{if(!r)return;let n=r.records.counts();e.textContent=`Пройдено ${n.done} из ${n.total} · тропы ${n.foundSecrets} из ${n.totalSecrets} · время ${AG[r.discipline()]}`;let a=r.courses.filter(e=>!e.secret||r.records.isFound(e.id));t.replaceChildren(...a.map(e=>jG(e,r,i)))};return{root:n,refresh:a,bind(e,t){r=e,i={ride:e=>t.rideCourse(e),share:e=>t.shareChallenge(e)},r.subscribe(()=>{n.isConnected&&a()})}}}var NG={gear:`M6 3l12 18M18 3L6 21M4 7l3-2M17 19l3-2M20 7l-3-2M7 19l-3-2`,lift:`M2 6l20-3M12 4.5V10M7 10h10l1 6H6zM6 16v3h12v-3`,map:`M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14`,fly:`M12 3l2 7 7 3-7 1-2 7-2-7-7-1 7-3z`,replay:`M4 5v6h6M5 11a8 8 0 1 1 1 6`,pause:`M8 5v14M16 5v14`,play:`M7 4l13 8-13 8z`,start:`M3 20l6-10 4 5 3-4 5 9zM9 10V4l5 2-5 2`,sliders:`M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4`,avalanche:`M3 19l7-13 3 5 2-2 6 10zM8 19l3-4 3 4`,keys:`M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8`,close:`M6 6l12 12M18 6L6 18`,sound:`M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6`};function PG(e){return Ie(`svg`,{viewBox:`0 0 24 24`,class:`ico`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},Ie(`path`,{d:NG[e]}))}function FG(){let e=e=>Ie(`path`,{d:e,fill:`none`,stroke:`var(--felt)`,"stroke-width":`3.2`,"stroke-linecap":`round`});return Ie(`svg`,{viewBox:`0 0 64 64`,class:`brand-mark`,"aria-hidden":`true`},Ie(`path`,{d:`M12 50L32 14l20 36z`,fill:`var(--snow)`}),Ie(`path`,{d:`M32 14l-7 13 5-2 3 5 5-1z`,fill:`var(--lake)`}),e(`M12 50C4 50 3 38 11 37c5-.6 7 6 2.5 7.6`),e(`M52 50c8 0 9-12 1-13-5-.6-7 6-2.500 7.600`))}var IG=[`auto`,`high`,`med`,`low`],LG=[60,30];function RG(e,t,n){let r=t.map(e=>Mt({class:`seg`,"aria-pressed":`false`,text:e.text,onclick:()=>n(e.value)}));return{node:q(`div`,{class:`set-row`},q(`span`,{class:`set-label`,text:e}),q(`div`,{class:`segments`,role:`group`,"aria-label":e},r)),set(e){r.forEach((n,r)=>{let i=t[r].value===e;n.classList.toggle(`active`,i),n.setAttribute(`aria-pressed`,String(i))})}}}function zG(e,t){let n=Mt({class:`switch`,role:`switch`,"aria-checked":`false`,"aria-label":e,onclick:t},q(`i`));return{node:q(`div`,{class:`set-row set-row-inline`},q(`span`,{class:`set-label`,text:e}),n),set(e){n.classList.toggle(`on`,e),n.setAttribute(`aria-checked`,String(e))}}}function BG(e,t,n,r,i){let a=q(`input`,{type:`range`,min:t,max:n,step:r,"aria-label":e}),o=q(`output`,{class:`set-value`});a.addEventListener(`input`,()=>i(parseInt(a.value,10)));let s=_t(o);return{node:q(`label`,{class:`set-row`},q(`span`,{class:`set-label`},e,o),a),set(e,t){document.activeElement!==a&&(a.value=String(e)),s(t)}}}var VG=(e,...t)=>q(`section`,{class:`set-group`},q(`h3`,{text:e}),t);function HG(e){let t=e.msaa>0?`${e.msaa}× MSAA`:`FXAA`,n=e.fastOptics?`упрощённые эффекты`:`лучи и свечение`;return`${e.quality===`auto`?`сейчас ${HW[e.tier]} · `:``}${e.renderW}×${e.renderH} · ${t} · ${n}`}function UG(){let e=null,t=(t,...n)=>e&&e[t](...n),n=RG(`Качество графики`,IG.map(e=>({value:e,text:VW[e]})),e=>t(`setQuality`,e)),r=q(`p`,{class:`set-note`}),i=RG(`Лимит кадров`,LG.map(e=>({value:e,text:`${e} к/с`})),e=>t(`setFrameCap`,e)),a=zG(`Смаз в движении`,()=>t(`toggleMotionBlur`)),o=RG(`Время суток`,ht.map((e,t)=>({value:t,text:zW[e.id]||e.id})),e=>t(`setLightIdx`,e)),s=RG(`Камера`,Se.map((e,t)=>({value:t,text:BW[e]})),e=>t(`setCameraIdx`,e)),c=zG(`Звук`,()=>t(`toggleMute`)),l=BG(`Громкость`,0,100,1,e=>t(`setVolume`,e)),u=BG(`Чувствительность взгляда`,40,220,5,e=>t(`setLookSens`,e)),d=zG(`Инверсия по вертикали`,()=>t(`toggleInvertY`)),f=zG(`Плавный карвинг`,()=>t(`toggleSmoothCarve`)),p=zG(`Лавины`,()=>t(`toggleAvalanches`)),m=zG(`Руль наклоном телефона`,()=>t(`toggleTilt`));m.node.classList.add(`touch-only-row`);let h=q(`p`,{class:`set-note`,text:`Геймпад не подключён`}),g=Mt({class:`btn btn-quiet`,text:`Сбросить настройки`,onclick:()=>t(`resetSettings`)}),_=_t(r),v=_t(h);return{root:q(`div`,{class:`settings`},VG(`Графика`,n.node,r,i.node,a.node),VG(`Вид`,o.node,s.node),VG(`Звук`,c.node,l.node),VG(`Управление`,m.node,u.node,d.node,f.node,h),VG(`Гора`,p.node,g)),bind(t){e=t},sync(e){n.set(e.quality),_(HG(e)),i.set(e.frameCap),a.set(e.motionBlur),l.set(Math.round(e.volume*100),`${Math.round(e.volume*100)}%`),u.set(Math.round(e.lookSens*100),`${e.lookSens.toFixed(1).replace(`.`,`,`)}×`),d.set(e.invertY),f.set(e.smoothCarve),p.set(e.avalanches),m.set(e.tilt)},setMuted:e=>c.set(!e),setLight:e=>o.set(e),setCamera:e=>s.set(e),setGamepad:e=>v(e?`Геймпад: ${e}`:`Геймпад не подключён`)}}var WG=[{icon:`start`,text:`На старт`,run:`respawn`,key:`R`},{icon:`gear`,text:`Снаряжение`,run:`openGear`,key:`I`},{icon:`map`,text:`Трассы`,run:`openMap`},{icon:`lift`,text:`Канатка`,run:`useLift`,key:`K`},{icon:`fly`,text:`Полёт`,run:`toggleFly`,key:`V`},{icon:`replay`,text:`Повтор`,run:`toggleReplay`,key:`P`},{icon:`avalanche`,text:`Лавина`,run:`releaseAvalanche`,key:`G`}],GG=[[`На лыжах`,[[`A D`,`повороты`],[`W`,`толчок, стойка вперёд`],[`S`,`вес назад`],[`Shift`,`торможение`],[`Q E`,`попеременный толчок`],[`F`,`группировка`]]],[`В воздухе`,[[`Пробел`,`прыжок, удерживай для силы`],[`W S`,`сальто`],[`Q E`,`вращение`],[`F`,`захват лыжи`],[`X`,`стойка спиной вперёд`]]],[`Взгляд`,[[`Мышь`,`смотреть`],[`Клик`,`захватить курсор`],[`L`,`взгляд по центру`],[`C`,`камера`],[`H`,`скрыть приборы`]]],[`Курорт`,[[`1–6`,`точки старта`],[`K`,`канатка`],[`I`,`снаряжение`],[`N`,`мини-карта`],[`V`,`полёт`],[`P`,`повтор`],[`B`,`клип в повторе`]]],[`Мир`,[[`T`,`время суток`],[`G`,`лавина`],[`M`,`звук`],[`O`,`настройки`],[`R`,`встать, на старт`],[`Esc`,`пауза`]]]];function KG(){return q(`div`,{class:`keys-list`},GG.map(([e,t])=>q(`section`,{class:`set-group`},q(`h3`,{text:e}),q(`dl`,null,t.map(([e,t])=>[q(`dt`,null,e.split(` `).map(e=>q(`kbd`,{text:e}))),q(`dd`,{text:t})])))))}function qG(){let e=UG(),t=KG(),n=MG(),r=q(`p`,{class:`menu-place`}),i=Mt({class:`btn btn-primary menu-resume`},PG(`play`),q(`span`,{text:`Продолжить`}),q(`kbd`,{class:`only-keys`,text:`Esc`})),a=WG.map(e=>({...e,node:Mt({class:`menu-action`},PG(e.icon),q(`span`,{text:e.text}),e.key?q(`kbd`,{class:`only-keys`,text:e.key}):null)})),o=Mt({class:`menu-tab`,role:`tab`},PG(`sliders`),q(`span`,{text:`Настройки`})),s=Mt({class:`menu-tab only-keys`,role:`tab`},PG(`keys`),q(`span`,{text:`Клавиши`})),c=Mt({class:`menu-tab`,role:`tab`},PG(`map`),q(`span`,{text:`Трассы`})),l=q(`div`,{class:`menu-panel`,role:`tabpanel`},e.root),u=Mt({class:`menu-close`,"aria-label":`Закрыть`,title:`Закрыть (Esc)`},PG(`close`)),d=q(`div`,{class:`menu-card`},q(`div`,{class:`menu-side`},q(`header`,{class:`menu-head`},q(`h2`,{text:`Пауза`}),r),i,q(`div`,{class:`menu-actions`},a.map(e=>e.node))),q(`div`,{class:`menu-main`},q(`div`,{class:`menu-tabs`,role:`tablist`},o,s,null),l),u),f=q(`div`,{id:`pauseMenu`,role:`dialog`,"aria-modal":`true`,"aria-label":`Пауза`,hidden:!0},d),p=_t(r),m=r=>{let i=[[o,e.root,`settings`],[s,t,`keys`]],[,a]=i.find(e=>e[2]===r)||i[0];for(let[e,t]of i)e.classList.toggle(`active`,t===a),e.setAttribute(`aria-selected`,String(t===a));a===n.root&&n.refresh(),l.replaceChildren(a),l.scrollTop=0};m(`settings`),o.addEventListener(`click`,()=>m(`settings`)),s.addEventListener(`click`,()=>m(`keys`)),c.addEventListener(`click`,()=>m(`courses`));for(let e of[`mousedown`,`pointerdown`,`wheel`,`touchstart`])f.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return{root:f,settings:e,courses:n,setPlace:p,bind(t){e.bind(t),i.addEventListener(`click`,()=>t.resume()),u.addEventListener(`click`,()=>t.resume());for(let e of a)e.node.addEventListener(`click`,()=>t[e.run]());f.addEventListener(`click`,e=>{e.target===f&&t.resume()})},setOpen(e,t){f.hidden=!e,e&&m(t)}}}function JG(e){if(e.versus!==null){let t=e.ms-e.versus;return t<0?`Вызов выигран · ${nR(t)} с`:`Вызов не взят · ${nR(t)} с`}return e.previous===null?`Первый результат на этой трассе`:e.improved?`Новый рекорд · ${nR(e.ms-e.previous)} с`:e.ms===e.previous?`Ровно в рекорд`:`${nR(e.ms-e.previous)} с к рекорду ${tR(e.previous)}`}function YG(e,t){return e.versus===null?e.best===null?t?`Рекорда пока нет`:`Время пойдёт на линии старта`:`Рекорд ${tR(e.best)}`:`Вызов: обгони ${tR(e.versus)}`}function XG(){let e=q(`b`,{class:`run-name`}),t=q(`span`,{class:`run-time`}),n=q(`span`,{class:`run-note`}),r=q(`i`),i=q(`div`,{class:`plate plate-run`,role:`timer`,hidden:!0},q(`div`,{class:`run-row`},e,t),n,q(`div`,{class:`plate-track`},r)),a=q(`span`,{class:`run-note`}),o=q(`b`,{class:`finish-time`}),s=q(`span`,{class:`finish-note`}),c=Mt({class:`btn finish-btn`},q(`kbd`,{class:`only-keys`,text:`R`}),q(`span`,{text:`Ещё раз`})),l=Mt({class:`btn finish-btn`},q(`span`,{text:`Вызвать друга`})),u=q(`div`,{class:`plate plate-finish`,role:`status`,hidden:!0},a,o,s,q(`div`,{class:`finish-actions`},c,l)),d=_t(e),f=_t(t),p=_t(n),m=nt(r,`transform`),h=gt(u,`is-record`),g=null,_=e=>{e!==g&&(g=e,u.hidden=!e,e&&(a.textContent=`Финиш · ${e.course.name}`,o.textContent=tR(e.ms),s.textContent=JG(e),h(e.improved)))};return{nodes:[i,u],bind(e){c.addEventListener(`click`,()=>e.resetRun()),l.addEventListener(`click`,()=>{g&&e.shareChallenge(g.course.id)})},update(e){let t=e.active?e:e.armed;i.hidden=!t,_(e.finish),t&&(d(t.course.name),f(tR(e.active?e.ms:0)),p(YG(t,e.active)),m(`scaleX(${e.active?e.progress.toFixed(3):0})`))}}}var ZG=-24e3,QG=24e3,$G=9e3,eK=150,tK=14,nK=1200,rK=200,iK=2600,aK=3,oK=.16;function sK(e){let t=new Float32Array(eK);for(let n=0;n<eK;n++){let r=QG-48e3*n/149,i=0;for(let t=0;t<tK;t++){let n=$G+14500*t/13;i=Math.max(i,e.sampleHeight(r,n))}t[n]=i}return t}function cK(e){let t=[],n=e.filter(e=>e.x>ZG&&e.x<QG&&e.z>$G).sort((e,t)=>t.elev-e.elev);for(let e of n){let n=(QG-e.x)/48e3;if(!(n<.08||n>.92||t.some(e=>Math.abs(e.at-n)<oK))&&(t.push({at:n,peak:e}),t.length===aK))break}return t}function lK(e,t){let n=e.at*nK,r=t(e.at*149),i=e.at>.75?`end`:`start`,a=Ie(`text`,{x:n+(i===`end`?-7:7),y:r-12,"text-anchor":i,class:`ridge-label`});return a.textContent=`${e.peak.name} ${e.peak.altLabel.replace(`m`,` м`)}`,Ie(`g`,{},Ie(`path`,{d:`M${n} ${r-3}V${r-16}`,class:`ridge-tick`}),a)}function uK(e){let t=sK(e),n=Math.max(...t),r=154/Math.max(1,n-iK),i=e=>rK-Math.max(0,e-iK)*r,a=e=>i(t[Math.round(e)]),o=``;for(let e=0;e<eK;e++)o+=`${e?`L`:`M`}${(e/149*nK).toFixed(1)} ${i(t[e]).toFixed(1)}`;let s=cK(e.meta.peaks||[]).map(e=>lK(e,a));return Ie(`svg`,{class:`ridge`,viewBox:`0 0 ${nK} ${rK}`,preserveAspectRatio:`xMidYMax slice`,"aria-hidden":`true`},Ie(`path`,{d:`${o}L${nK} ${rK}L0 ${rK}Z`,class:`ridge-fill`}),Ie(`path`,{d:o,class:`ridge-line`}),...s)}var dK=e=>{let t=e%10;return e%100>=11&&e%100<=14?`канаток`:t===1?`канатка`:t>=2&&t<=4?`канатки`:`канаток`};function fK(e){let t=e.lifts.map(e=>e.baseElev),n=e.lifts.map(e=>e.topElev);return`${Math.round(Math.min(...t))}–${Math.round(Math.max(...n))} м`}function pK(){return q(`div`,{class:`start-resorts`,role:`group`,"aria-label":`Курорт`},Re.map(({id:e,name:t})=>Mt({class:e===K.id?`resort-pick active`:`resort-pick`,"aria-pressed":String(e===K.id),text:t,onclick:()=>{e!==K.id&&window.location.assign(At(e))}})))}function mK(){return!Tb()||wb()?null:q(`p`,{class:`start-install`},q(`b`,{text:`Во весь экран: `}),q(`span`,{text:`кнопка «Поделиться», затем «На экран „Домой“». Открывай игру с иконки.`}))}var hK=(e,t)=>q(`div`,{class:`start-fact`},q(`b`,{text:e}),q(`span`,{text:t}));function gK(){let e=q(`p`,{class:`start-place`,text:`Терскей Ала-Тоо, Кыргызстан`}),t=q(`div`,{class:`start-facts`}),n=q(`div`,{class:`start-zones`,role:`radiogroup`,"aria-label":`Откуда начать спуск`}),r=q(`div`,{class:`start-ridge`}),i=q(`p`,{class:`start-credits`}),a=Mt({class:`btn btn-primary start-go`},PG(`start`),q(`span`,{text:`На склон`}),q(`kbd`,{class:`only-keys`,text:`Enter`})),o=Mt({class:`btn`},PG(`gear`),q(`span`,{text:`Снаряжение`})),s=Mt({class:`btn`},PG(`sliders`),q(`span`,{text:`Настройки`})),c=q(`p`,{class:`start-hint`},q(`span`,{class:`only-keys`,text:`A и D ведут лыжи · W толкает палками · Пробел прыжок · Esc пауза`}),q(`span`,{class:`only-touch`,text:`Левая половина экрана ведёт, правая смотрит`})),l=q(`section`,{id:`startScreen`,"aria-label":`Начало игры`},r,q(`div`,{class:`start-column`},q(`div`,{class:`start-brand`},FG(),q(`span`,{text:`Горнолыжный симулятор`}),pK()),q(`h1`,{class:`start-title`,text:K.name}),e,t,q(`h2`,{class:`start-label`,text:`Откуда начнём`}),n,q(`div`,{class:`start-actions`},a,o,s),c,mK(),i)),u=[],d=_t(e);return{root:l,buildZones(e,t){n.replaceChildren(),u.length=0,e.forEach((e,r)=>{let i=Mt({class:`zone-card`,role:`radio`,"aria-checked":`false`,onclick:()=>t(r)},q(`span`,{class:`zone-key`,text:String(r+1)}),q(`span`,{class:`zone-name`,text:e.name.replace(` — вершина`,``)}),q(`span`,{class:`zone-meta`,text:`${Math.round(e.elev)} м · ${e.slopeDeg}°`}));u.push(i),n.append(i)})},setActiveZone(e){u.forEach((t,n)=>{t.classList.toggle(`active`,n===e),t.setAttribute(`aria-checked`,String(n===e))})},setResort(e,n){d(e.region),t.replaceChildren(hK(String(e.lifts.length),dK(e.lifts.length)),hK(String(e.pistes.filter(e=>e.groomed).length),`участков трасс`),hK(fK(e),`высота`)),r.replaceChildren(uK(n)),i.textContent=uG(e)},bind(e){a.addEventListener(`click`,()=>e.startRun()),o.addEventListener(`click`,()=>e.openGearFromStart()),s.addEventListener(`click`,()=>e.openSettings())},hide(){l.classList.add(`is-hidden`)},setSuppressed(e){l.style.visibility=e?`hidden`:``}}}var _K=[{id:`btnGear`,icon:`gear`,label:`Снаряжение`,key:`I`,run:`openGear`},{id:`btnLift`,icon:`lift`,label:`Канатки`,key:`K`,run:`useLift`},{id:`btnMinimap`,icon:`map`,label:`Карта`,key:`N`},{id:`btnFly`,icon:`fly`,label:`Полёт`,key:`V`,run:`toggleFly`,desktop:!0},{id:`btnReplay`,icon:`replay`,label:`Повтор`,key:`P`,run:`toggleReplay`,desktop:!0}];function vK(){let e=q(`span`,{class:`place-name`,text:K.name}),t=Mt({class:`place-btn`,"aria-haspopup":`true`,"aria-expanded":`false`,title:`Выбрать точку старта`},q(`i`,{class:`place-dot`}),e),n=q(`div`,{class:`place-menu`,role:`menu`}),r=q(`div`,{id:`place`},t,n),i={},a=q(`div`,{class:`tool-group`});for(let e of _K)i[e.id]=Mt({id:e.id,class:e.desktop?`tool only-wide`:`tool`,title:`${e.label} (${e.key})`,"aria-label":e.label},PG(e.icon),q(`span`,{class:`tool-text`,text:e.label})),a.append(i[e.id]);let o=Mt({id:`btnPause`,class:`tool tool-pause`,title:`Пауза (Esc)`,"aria-label":`Пауза`},PG(`pause`));a.append(o);let s=q(`div`,{id:`topBar`},r,a),c=e=>{r.classList.toggle(`open`,e),t.setAttribute(`aria-expanded`,String(e))},l=_t(e),u=gt(i.btnFly,`active`),d=gt(i.btnReplay,`active`),f=[];return{root:s,setZoneLabel:l,setFly:u,setReplay:d,buildZones(e,t){n.replaceChildren(),f.length=0,e.forEach((e,r)=>{let i=Mt({class:`place-item`,role:`menuitem`,onclick:()=>{c(!1),t(r)}},q(`kbd`,{text:String(r+1)}),q(`span`,{text:e.name}),q(`small`,{text:`${Math.round(e.elev)} м`}));f.push(i),n.append(i)})},setActiveZone(e){f.forEach((t,n)=>t.classList.toggle(`active`,n===e))},bind(e){t.addEventListener(`click`,e=>{e.stopPropagation(),c(!r.classList.contains(`open`))}),document.addEventListener(`click`,e=>{r.contains(e.target)||c(!1)});for(let t of _K)t.run&&i[t.id].addEventListener(`click`,()=>e[t.run]());o.addEventListener(`click`,()=>e.pause())}}}var yK=1.2,bK=9,xK=`(pointer: coarse) and (hover: none)`;function SK(){let e=(e,t,n)=>q(`div`,{class:`coach-zone ${e}`},q(`b`,{text:t}),...n.map(e=>q(`span`,{text:e}))),t=q(`div`,{id:`touchCoach`,hidden:!0,"aria-live":`polite`},e(`coach-steer`,`Веди пальцем здесь`,[`← → поворот`,`↑ разгон · ↓ тормоз`]),e(`coach-look`,`Смотри вокруг`,[`проведи пальцем по экрану`]),q(`div`,{class:`coach-buttons`},q(`span`,{text:`Тормоз · Прыжок (держи и отпусти)`}),q(`i`)),q(`div`,{class:`coach-go`},q(`b`,{text:`Коснись экрана — поехали`}),q(`span`,{text:`лыжник ждёт на старте`}))),n=0,r=null,i=!1,a=()=>{clearTimeout(r),r=null,t.classList.add(`is-gone`),window.removeEventListener(`touchstart`,o,!0)},o=()=>{if(i)return;let e=(performance.now()-n)/1e3;clearTimeout(r),r=setTimeout(a,Math.max(0,yK-e)*1e3+600)};return{root:t,show(){window.matchMedia(xK).matches&&!n&&(n=performance.now(),t.hidden=!1,i||(r=setTimeout(a,bK*1e3)),window.addEventListener(`touchstart`,o,{capture:!0,passive:!0}))},setWaiting(e){e!==i&&(i=e,t.classList.toggle(`is-waiting`,e),e?(clearTimeout(r),r=null):n&&!t.classList.contains(`is-gone`)&&o())}}}function CK(){return q(`div`,{id:`turnPlate`,role:`alert`},q(`div`,{class:`turn-phone`,"aria-hidden":`true`},q(`i`)),q(`b`,{text:`Поверни телефон`}),q(`span`,{text:`Каракол играется только горизонтально`}))}var wK=80,TK=.04,EK=14,DK=[[`A D`,`повороты`],[`W`,`толчок`],[`Пробел`,`прыжок`],[`Shift`,`тормоз`],[`K`,`канатка`],[`Esc`,`меню`]],OK={pole:[`Толчок`,`Вниз`],stance:[`Стойка`,`Сесть`],jump:[`Прыжок`,`Вверх`],brake:[`Тормоз`]};function kK(){let e=Mt({id:`btnTouchPole`,class:`touch-btn`,text:OK.pole[0]}),t=Mt({id:`btnTouchSwitch`,class:`touch-btn`,text:OK.stance[0]}),n=Mt({id:`btnTouchBrake`,class:`touch-btn touch-brake`,text:OK.brake[0]}),r=Mt({id:`btnTouchPop`,class:`touch-btn touch-jump`,text:OK.jump[0]}),i=Mt({id:`btnTouchLiftExit`,class:`touch-btn touch-lift-exit`,"aria-label":`Пропустить подъём: сразу на верхнюю станцию`},q(`span`,{text:`Пропустить`}),q(`small`,{text:`сразу наверх`})),a=q(`div`,{id:`touchPad`,role:`group`,"aria-label":`Кнопки управления`},e,t,n,r,i),o=Mt({id:`btnTouchPause`,class:`touch-btn touch-icon`,"aria-label":`Пауза и меню`},PG(`pause`)),s=Mt({id:`btnTouchRestart`,class:`touch-btn touch-icon`,"aria-label":`Встать или снова на старт`},PG(`start`));return{root:a,left:q(`div`,{id:`touchLeft`,role:`group`,"aria-label":`Меню`},o,s),buttons:{pole:e,stance:t,brake:n,jump:r,liftExit:i,pause:o,restart:s},setRide(e){a.classList.toggle(`is-ride`,e)},setFly(n){e.textContent=OK.pole[+!!n],t.textContent=OK.stance[+!!n],r.textContent=OK.jump[+!!n]}}}function AK(){let e=q(`span`),t=Mt({id:`liftPrompt`,hidden:!0},q(`kbd`,{class:`only-keys`,text:`K`}),e),n=_t(e),r=!1;return{root:t,set(e){n(e),!!e!==r&&(r=!!e,t.hidden=!r)}}}function jK(){let e=q(`h2`),t=q(`p`),n=q(`div`,{id:`fatal`,role:`alert`,hidden:!0},q(`div`,{class:`fatal-card`},e,t));return{root:n,show(r,i){e.textContent=r,t.textContent=i,n.hidden=!1,document.getElementById(`bootScreen`)?.classList.add(`is-hidden`)},hide(){n.hidden=!0}}}var MK=()=>q(`div`,{id:`keyHints`},DK.map(([e,t])=>q(`span`,null,e.split(` `).map(e=>q(`kbd`,{text:e})),t)));function NK(e){let t=Math.max(0,Math.floor(e));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function PK(e){let t=gK(),n=vK(),r=xG(),i=sG(),a=OG(),o=XG();i.root.prepend(...o.nodes);let s=AK(),c=kK(),l=qG(),u=dG(),d=jK(),f=MK(),p=q(`div`,{id:`fpsWarn`,hidden:!0}),m=q(`div`,{id:`recordPill`,hidden:!0}),h=SK(),g=q(`div`,{id:`hud`,class:e.started?``:`at-start`},n.root,r.root,i.root,a.root,s.root,f,c.root,c.left,p,h.root),_=_t(p),v=_t(m);document.getElementById(`ui`).append(g,m,t.root,l.root,u.root,d.root,CK()),e.started&&(t.root.hidden=!0);let y=document.getElementById(`bootMessage`),b=-1/0,x=null,S=t=>{a.update(t,e.physics),i.update(e,t),o.update(e.game.readout()),r.update(e.camera,e.terrainData.meta.peaks),f.classList.toggle(`faded`,t.now>EK),p.hidden||_(`${Math.round(e.clock.fps)} к/с`)};return{fatal:d.show,hideFatal:d.hide,setLoading(e){y.textContent=e},bootFailed(e){y.textContent=`Не удалось загрузить игру: ${e}`},hideLoader(){let t=document.getElementById(`bootScreen`);e.started?t.hidden=!0:t.classList.add(`is-hidden`)},buildZoneMenu(r){n.buildZones(r,t=>e.controls.pickZone(t)),t.buildZones(r,t=>e.controls.previewZone(t))},setResort(n){t.setResort(n,e.terrainData),a.setRange(n),u.setResort(n)},hideStart(){g.classList.remove(`at-start`),t.hide(),h.show()},setTouchHold(e){g.classList.toggle(`is-waiting`,e),h.setWaiting(e)},setLockerOpen(e){g.style.visibility=e?`hidden`:``,t.setSuppressed(e)},setZoneLabel(e){n.setZoneLabel(e),l.setPlace(e)},setActiveZone(e){n.setActiveZone(e),t.setActiveZone(e)},setLightLabel(e){l.settings.setLight(ht.indexOf(e))},setCamLabel(e){l.settings.setCamera(Se.indexOf(e))},setFlyActive(e){n.setFly(e),c.setFly(e)},setReplayActive:n.setReplay,setHudMode(e){g.classList.toggle(`is-hidden`,e!==0),m.hidden=e!==1},toast(t,n){i.toast(t,n,e.simTime)},setMuted:l.settings.setMuted,setGamepad:l.settings.setGamepad,setPaused(e,t){l.setOpen(e,t),document.body.classList.toggle(`is-paused`,e)},syncSettings:l.settings.sync,showRide(e,t){i.showRide(e,t),c.setRide(!0),g.classList.add(`is-ride`)},updateRide(e,t){i.setRideLabel(e),i.setRideProgress(t)},setRideLabel:i.setRideLabel,hideRide(){i.hideRide(),c.setRide(!1),g.classList.remove(`is-ride`)},setLiftPrompt:s.set,setPointerLock(e){document.body.classList.toggle(`pointer-locked`,e)},setFpsLow(e){p.hidden=!e},notifyQuality(t,n,r){i.toast(`Авто-качество: ${HW[t]} (${n}×${r})`,2.6,e.simTime)},touchButtons:()=>c.buttons,bind(r){x=r,t.bind(x),n.bind(x),l.bind(x),i.bindCrash(x.resetRun),o.bind(x),i.bindClip(x.toggleClip),l.courses.bind(e.game,x),s.root.addEventListener(`click`,()=>x.boardLift())},update(t){if(e.hudMode===0){let t=e.physics.state,n=e.fly.active||e.replay.active;a.updateJump(t.popCharge,!n&&t.popCharge>TK&&t.grounded)}let n=performance.now();n-b<wK||(b=n,e.hudMode===0?S(t):e.hudMode===1&&v(`Съёмка ${NK(t.now)} · ${Math.round(t.altitude??t.state.y)} м`))}}}IW(PK);