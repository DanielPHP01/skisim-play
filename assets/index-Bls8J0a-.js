const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-BBHR6T4Z.js","./dom-BtZZQVZI.js","./editor-BlNU1C6S.css"])))=>i.map(i=>d[i]);
import{$n as e,$t as t,A as n,An as r,At as i,B as a,Bn as o,Bt as s,C as c,Ct as l,D as u,Dn as d,Dt as f,E as p,En as m,Et as h,F as g,Fn as _,Ft as v,G as y,Gn as b,Gt as x,Hn as S,Ht as C,I as w,It as T,J as E,Jn as D,Jt as O,K as k,Kn as A,Kt as j,L as M,Ln as N,Lt as P,M as F,Mn as ee,Mt as I,N as L,Nn as R,Nt as z,O as B,On as te,Ot as V,P as ne,Pn as re,Pt as ie,Qn as ae,Qt as H,R as oe,Rn as se,Rt as ce,S as le,St as ue,T as de,Tn as fe,Tt as pe,U as me,Un as he,Ut as ge,V as _e,Vt as ve,W as ye,Wn as be,Wt as U,X as xe,Xn as Se,Xt as Ce,Y as we,Yn as Te,Yt as Ee,Zn as De,Zt as Oe,_ as ke,_n as Ae,_t as je,a as Me,an as Ne,ar as Pe,b as Fe,bn as Ie,bt as Le,c as Re,cn as ze,cr as Be,d as Ve,dn as He,dr as Ue,dt as We,en as Ge,er as Ke,f as qe,fn as Je,fr as Ye,ft as Xe,g as Ze,gn as Qe,gt as W,h as $e,hn as et,ht as tt,i as nt,in as rt,ir as it,it as at,j as ot,jn as st,jt as ct,k as lt,kn as ut,kt as dt,l as ft,ln as pt,lr as mt,lt as ht,m as gt,mn as _t,mt as vt,n as yt,nn as bt,nr as xt,o as St,or as G,p as Ct,pn as wt,pt as Tt,q as Et,qn as Dt,qt as Ot,r as K,rn as kt,rr as At,rt as jt,s as Mt,sn as Nt,sr as Pt,t as Ft,tn as It,tr as Lt,u as Rt,un as zt,ur as q,ut as Bt,v as Vt,vn as Ht,vt as Ut,w as Wt,wn as Gt,wt as Kt,x as qt,xt as Jt,y as Yt,yn as Xt,yt as Zt,z as Qt,zn as $t,zt as en}from"./dom-BtZZQVZI.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.title=`${q.name} · горнолыжный симулятор`,document.querySelector(`main`)?.setAttribute(`aria-label`,`Горнолыжный симулятор ${q.name}`),document.getElementById(`viewport`)?.setAttribute(`aria-label`,`Вид на склоны ${q.nameOf}`);var tn=document.querySelector(`.boot-title`);tn&&(tn.textContent=q.name);var J=6400,Y=24e3,nn=5e3,rn=23500,an=6010,on=6380,sn={POWDER:{id:`powder`,label:`Пухляк`,grip:.86,baseDrag:.0155,sinkDepth:.25,chatter:.08,sprayMult:1.35},PACKED:{id:`packed`,label:`Плотный снег`,grip:.96,baseDrag:.0085,sinkDepth:.09,chatter:.24,sprayMult:.72},CRUST:{id:`crust`,label:`Наст`,grip:.76,baseDrag:.0068,sinkDepth:.05,chatter:.56,sprayMult:.42},ICE:{id:`ice`,label:`Лёд`,grip:.42,baseDrag:.0038,sinkDepth:.015,chatter:.95,sprayMult:.16},GRANITE:{id:`granite`,label:`Скала`,grip:.28,baseDrag:.024,sinkDepth:0,chatter:1.25,sprayMult:.06},CORN:{id:`corn`,label:`Весенний снег`,grip:.92,baseDrag:.0105,sinkDepth:.08,chatter:.18,sprayMult:.6},GROOMED:{id:`groomed`,label:`Ратрак`,grip:1,baseDrag:.0058,sinkDepth:.012,chatter:.1,sprayMult:.34}},cn=e=>Math.min(1,Math.max(0,e));function ln(e,t,n,r){let i=Math.sin(e*.047+t*.029)*Math.cos(e*.023-t*.051),a=Math.sin(e*.115-t*.088+1.3)*Math.cos(e*.072+t*.131-.7),o=Math.sin(e*.24+t*.195-2.1)*Math.sin(e*.18-t*.27+.5),s=Math.sin((e*.74+t*.67)*.082+i*1.4)*.68,c=cn((n-.08)/.45),l=cn((n-.78)/.45),u=(.55+.45*r)*(.45+.55*c)*(1-l*.45),d=l*(Math.abs(a)*1.65+o*.55);return(i*1.35+s*.85+a*.42+o*.14)*u+d}function un(e,t,n){let r=e+Math.sin(e*.0061+t*.0043)*34,i=t+Math.cos(e*.0038-t*.0069)*34,a=Math.sin(r*.0137+i*.0211+.4)*Math.cos(r*.0193-i*.0119-1.1),o=Math.sin(r*.0331-i*.0259+2.2)*Math.cos(r*.0247+i*.0373-.6),s=Math.sin(r*.0727+i*.0541+1.7)*Math.sin(r*.0599-i*.0833+.9),c=.55-Math.sqrt(o*o+.02);return(a*2.4+c*2.2+s*.55)*(.4+.6*cn(n/.55))}function dn(e,t,n){if(n<=.72)return 0;let r=cn((n-.72)/.55);return(1-Math.abs(Math.sin(e*.019+t*.014)*Math.cos(e*.012-t*.023))-.5)*4.5*r}var fn=.5,pn=e=>e<0?0:e>1?1:e,mn=new Float64Array(4),hn=new Float64Array(4),gn=new Float64Array(4),_n=new Float64Array(4);function vn(e,t,n){let r=e*e,i=r*e;t[0]=-.5*i+r-.5*e,t[1]=1.5*i-2.5*r+1,t[2]=-1.5*i+2*r+.5*e,t[3]=.5*i-.5*r,n[0]=-1.5*r+2*e-.5,n[1]=4.5*r-5*e,n[2]=-4.5*r+4*e+.5,n[3]=1.5*r-e}var yn=class{constructor(e,t){this.elev=e,this.size=t,this.cell=2*Y/(t-1),this.gradX=0,this.gradZ=0}cubicHeight(e,t){let n=this.size,r=n-1,i=this.elev,a=pn((e+Y)/(2*Y))*r,o=pn((t+Y)/(2*Y))*r,s=Math.min(Math.floor(a),n-2),c=Math.min(Math.floor(o),n-2);vn(a-s,mn,hn),vn(o-c,gn,_n);let l=0,u=0,d=0;for(let e=0;e<4;e++){let t=Math.max(0,Math.min(r,c+e-1))*n,a=0,o=0;for(let e=0;e<4;e++){let n=i[t+Math.max(0,Math.min(r,s+e-1))];a+=n*mn[e],o+=n*hn[e]}l+=a*gn[e],d+=a*_n[e],u+=o*gn[e]}return this.gradX=u/this.cell,this.gradZ=d/this.cell,l}heightAt(e,t){let n=this.cubicHeight(e,t),r=Math.hypot(this.gradX,this.gradZ);return n+ln(e,t,r,fn)+dn(e,t,r)+un(e,t,r)}},bn=14.4,xn=.04,Sn=.3,Cn=.18,wn=.55,Tn=2750,En=3050,Dn=.5,On=1.64,kn=1700,An=1780,jn=3050,Mn=3150,Nn=.016,Pn=.16,Fn={0:[3,8],1:[20,32],2:[26,36],3:[10,22]},In={0:[.88,.22],1:[.6,.16],2:[.54,.14],3:[.49,.14]},Ln=18,Rn=.35,zn=8,Bn=16;function Vn(e,t,n,r,i){return(Math.min(511,Math.round(e*zn))|Math.min(127,Math.round(t*Bn))<<9|n<<16|Math.min(63,r)<<18|i<<24)>>>0}var Hn=e=>(e&511)/zn,Un=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Wn=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Gn(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Wn(n,r),l=Wn(n+1,r),u=Wn(n,r+1),d=Wn(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function Kn(e){return e<Pn?0:e<.23?3:e<.39?2:1}function qn(e,t,n,r){return xn*(1+Sn*(Gn((e+311)*.0052,(t-173)*.0052)-.5)*2)*Un(Cn,wn,n)*(1-Dn*Un(Tn,En,r))}var Jn=e=>.62+Math.max(0,e-16)*.032,Yn=e=>1-.46*Un(2520,2840,e),Xn=(e,t)=>.82+.36*Gn(e*Nn,t*Nn);function Zn(e,t,n,r){let i=Fn[e],a=i[0]+(i[1]-i[0])*t;return e===0?a:a*n*r}function Qn(e,t,n,r){let i=In[e];return t/bn*(i[0]+n*i[1])*r}function $n(e,t,n,r,i,a){let o=t/i*a;return Math.max(Rn,n*Math.min(1,e/Ln))+o*r}var er=Math.ceil(2*Y/256),tr=16,nr=xn*1.3*tr,rr=.88,ir=40,ar=rn-500,or=rn+200,sr=230,cr=77,lr=2654435761,ur=e=>e===6?0:256>>e+1,dr=e=>e===6?4:256>>e,fr=(e,t)=>Math.imul(e^t,lr)>>>26;function pr(e,t,n){let r=Math.imul(e,461845907)^Math.imul(t,3432918353)^n;return r^=r>>>15,r=Math.imul(r,2246822519),r^=r>>>13,r=Math.imul(r,3266489917),(r^r>>>16)>>>0}function mr(e,t){let n=t*t,r=new Uint8Array(n);for(let t=0,i=0;t<n;t++,i+=4)r[t]=e[i+2]>=sr&&e[i]<cr?0:e[i+1];return r}function hr(e,t){let n=new Uint8Array(er*er),r=Math.floor(Cn*255),i=2*Y/t/256;for(let a=0,o=0;a<t;a++){let s=Math.min(er-1,Math.floor(a*i))*er;for(let c=0;c<t;c++,o++){if(e[o]<r)continue;let t=Math.floor(c*i),l=Math.min(er-1,Math.floor((c+1)*i)),u=Math.min(er-1,Math.floor((a+1)*i))*er;n[s+t]=1,n[s+l]=1,n[u+t]=1,n[u+l]=1}}return n}var gr=class{constructor({cover:e,width:t,stride:n,elev:r,elevSize:i,rMax:a,trunk:o}){this.cover=e,this.width=t,this.stride=n,this.surface=new yn(r,i),this.rMax=a,this.trunk=o,this.capacity=0,this.grow(1024)}grow(e){this.capacity=e,this.floats=new Float32Array(e*4),this.words=new Uint32Array(this.floats.buffer),this.grounds=new Float32Array(e),this.slopes=new Int8Array(e*2)}_texel(e){let{cover:t,stride:n}=this;if(n===1)return t[e];let r=e*4;return t[r+2]>=sr&&t[r]<cr?0:t[r+1]}shareAt(e,t){let n=this.width,r=Math.max(0,Math.min(n-1.001,(e+Y)/(2*Y)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+Y)/(2*Y)*n-.5)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*n+a,u=l+n;return((this._texel(l)*(1-s)+this._texel(l+1)*s)*(1-c)+(this._texel(u)*(1-s)+this._texel(u+1)*s)*c)/255}_plantSite(e,t,n,r,i){let a=pr(e,t,1374496523),o=-Y+(e+.12/2+rr*(a&65535)/65536)*4,s=-Y+(t+.12/2+rr*(a>>>16)/65536)*4,c=Math.max(Math.abs(o),Math.abs(s));if(c<6375||c>=or)return i;let l=pr(e,t,795749139),u=(l&65535)/65536;if(u>=nr)return i;let d=this.shareAt(o,s);if(d<.18)return i;let{surface:f}=this,p=f.heightAt(o,s);if(p<1700||p>=3150)return i;let m=f.gradX,h=f.gradZ,g=m*m+h*h;if(g>1.64||u>=qn(o,s,d,p)*tr*Un(1700,1780,p)*(1-Un(3050,3150,p))*(1-Un(ar,or,c)))return i;let _=pr(e,t,2050858049),v=Kn((l>>>16&255)/256),y=this.rMax[v],b=Zn(v,(_&4095)/4096,Yn(p),Xn(o,s)),x=Qn(v,b,(l>>>24)/256,y),S=Math.sqrt(g),C=$n(b,x,Jn(180/Math.PI*Math.atan(S)),S,y,this.trunk[v]);i>=this.capacity&&this._enlarge();let w=i*4;return this.floats[w]=o,this.floats[w+1]=p-C,this.floats[w+2]=s,this.words[w+3]=Vn(b,x,v,_>>>12&63,n+Math.floor((_>>>18)/16384*r)),this.grounds[i]=p,this.slopes[i*2]=Math.max(-127,Math.min(127,Math.round(m*ir))),this.slopes[i*2+1]=Math.max(-127,Math.min(127,Math.round(h*ir))),i+1}_enlarge(){let{floats:e,grounds:t,slopes:n,capacity:r}=this;this.grow(r*2),this.floats.set(e),this.grounds.set(t),this.slopes.set(n)}plantLayer(e,t,n,r,i){let a=i===6,o=(i&1)==1,s=1<<(i>>1),c=ur(i),l=dr(i)-c,u=Math.ceil(e/s),d=Math.ceil(n/s),f=Math.ceil(r/s),p=0;for(let e=Math.ceil(t/s);e<f;e++)if(!o||e&1)for(let t=u;t<d;t++)(o?!(t&1):!a&&!(t+e&1))||(p=this._plantSite(t*s,e*s,c,l,p));return p}plantTileLayer(e,t,n){let r=e*64,i=t*64,a=this.plantLayer(r,i,r+64,i+64,n),o=new Uint32Array(a*4),s=new Float32Array(a),c=new Int8Array(a*2),l=new Uint32Array(257);for(let e=0;e<a;e++)l[(this.words[e*4+3]>>>24)+1]++;for(let e=0;e<256;e++)l[e+1]+=l[e];let u=new Uint32Array(this.floats.buffer),d=1/0,f=-1/0;for(let e=0;e<a;e++){let t=l[this.words[e*4+3]>>>24]++;o[t*4]=u[e*4],o[t*4+1]=u[e*4+1],o[t*4+2]=u[e*4+2],o[t*4+3]=u[e*4+3],s[t]=this.grounds[e],c[t*2]=this.slopes[e*2],c[t*2+1]=this.slopes[e*2+1];let n=this.floats[e*4+1];n<d&&(d=n);let r=n+(this.words[e*4+3]&511)/8;r>f&&(f=r)}return{layer:n,n:a,records:o,grounds:s,slopes:c,y0:d,y1:f}}},_r=16,vr=_r*4,yr=Math.ceil(2*Y/vr),br=256,xr=5,Sr=256,Cr=512,wr=.3,Tr=.022,Er=.95,Dr=.73,Or=class{constructor({cover:e,width:t,elev:n,elevSize:r,rMax:i,trunk:a}){this.planter=new gr({cover:e,width:t,stride:4,elev:n,elevSize:r,rMax:i,trunk:a}),this.cells=new Map,this.lastKey=-1,this.lastCell=null,this.ownScan=new Int32Array(Cr),this.tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}_plant(e){let t=Math.floor(e/yr),n=(e-t*yr)*_r,r=t*_r,{planter:i}=this,a=new Float32Array(160),o=0;for(let e=0;e<7;e++){let t=i.plantLayer(n,r,n+_r,r+_r,e);if(o+t>a.length/xr){let e=new Float32Array((o+t)*xr);e.set(a),a=e}for(let e=0;e<t;e++,o++){let t=(i.words[e*4+3]&511)/8;a[o*xr]=i.floats[e*4],a[o*xr+1]=i.floats[e*4+1],a[o*xr+2]=i.floats[e*4+2],a[o*xr+3]=Math.min(Er,wr+t*Tr),a[o*xr+4]=t*Dr}}return{data:a,n:o}}_cell(e){if(e===this.lastKey)return this.lastCell;let{cells:t}=this,n=t.get(e);return n?t.delete(e):(n=this._plant(e),t.size>=Sr&&t.delete(t.keys().next().value)),t.set(e,n),this.lastKey=e,this.lastCell=n,n}seek(e,t,n,r,i){if(Math.max(Math.abs(e),Math.abs(t))+n<6375)return 0;let a=e=>Math.max(0,Math.min(yr-1,Math.floor((e+Y)/vr))),o=a(e-n),s=a(e+n),c=a(t+n),l=0;for(let u=a(t-n);u<=c;u++)for(let a=o;a<=s;a++){let o=u*yr+a,s=this._cell(o);for(let a=0;a<s.n&&l<i.length;a++){let c=a*xr,u=o*br+a;u<=r||Math.abs(s.data[c]-e)<=n&&Math.abs(s.data[c+2]-t)<=n&&(i[l++]=u)}}return l}read(e,t=this.tree){let n=Math.floor(e/br),r=e-n*br,{data:i}=this._cell(n),a=r*xr;return t.x=i[a],t.y=i[a+1],t.z=i[a+2],t.r=i[a+3],t.h=i[a+4],t.kind=`tree`,t}touches(e,t,n){let r=n+Er,i=this.seek(e,t,r,-1,this.ownScan);for(let r=0;r<i;r++){let i=this.read(this.ownScan[r]);if(Math.hypot(e-i.x,t-i.z)<i.r+n)return!0}return!1}};function kr(e,t,n){let r=!1,i=1/0;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a];c>n!=u>n&&t<s+(n-c)/(u-c)*(l-s)&&(r=!r);let d=l-s,f=u-c,p=Math.max(0,Math.min(1,((t-s)*d+(n-c)*f)/Math.max(1e-9,d*d+f*f)));i=Math.min(i,(t-s-d*p)**2+(n-c-f*p)**2)}return(r?-1:1)*Math.sqrt(i)}function Ar({points:e}){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{points:e,x0:Math.min(...t),x1:Math.max(...t),z0:Math.min(...n),z1:Math.max(...n)}}function jr(e){let t=e.map(Ar);return(e,n,r)=>t.some(t=>e>t.x0-r&&e<t.x1+r&&n>t.z0-r&&n<t.z1+r&&kr(t.points,e,n)<r)}function Mr(e,t,n,r,i){let a=2*n/(t-1),o=e=>(e+n)/a;for(let s of r.map(Ar)){let r=Math.max(0,Math.floor(o(s.x0-i))),c=Math.min(t-1,Math.ceil(o(s.x1+i))),l=Math.max(0,Math.floor(o(s.z0-i))),u=Math.min(t-1,Math.ceil(o(s.z1+i)));for(let o=l;o<=u;o++){let l=-n+o*a;for(let u=r;u<=c;u++){let r=kr(s.points,-n+u*a,l);r<i&&r<e[o*t+u]&&(e[o*t+u]=r)}}}}var Nr=70,Pr=90,Fr=25,Ir=8,Lr=1.15;async function Rr(){try{let e=await fetch(q.runWidthsUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);return(await e.json()).widths}catch(e){return console.error(`Run widths failed to load, runs keep their baked width`,e),null}}var zr=await Rr(),Br=e=>!!zr&&zr[String(e.id)]/2<=2;function Vr(e){let t=[];if(!zr)return t;for(let n of e){let e=zr[String(n.id)];if(!n.groomed||!e)continue;let r=0;for(let i=0;i+1<n.points.length;i++){let[a,o]=n.points[i],[s,c]=n.points[i+1],l=Math.hypot(s-a,c-o);t.push({ax:a,az:o,bx:s,bz:c,len:l,along:r,half:e/2,phaseA:n.id%17,phaseB:n.id%5}),r+=l}}return t}function Hr(e,t,n){let r=e.bx-e.ax,i=e.bz-e.az;return Math.max(0,Math.min(1,((t-e.ax)*r+(n-e.az)*i)/Math.max(1e-6,r*r+i*i)))}function Ur(e,t){let n=e.along+e.len*t;return e.half*(1+.1*Math.sin(n*.019+e.phaseA)+.05*Math.sin(n*.047+e.phaseB))}function Wr(e,t){let n=[];for(let t of e.lifts){let e=t.points;for(let{x:t,z:r}of[e[0],e[e.length-1]])n.push({x:t,z:r,r:Nr})}for(let e of t)n.push({x:e.x,z:e.z,r:Pr});return n}function Gr(e,t,n,r,i,a){let o=Vr(i.pistes);if(!o.length)return e;let s=2*n/(t-1),c=e=>-n+e*s,l=new Float32Array(t*t).fill(r/2);for(let e of o){let r=e.half*Lr+Ir,i=Math.max(0,Math.floor((Math.min(e.ax,e.bx)-r+n)/s)),a=Math.min(t-1,Math.ceil((Math.max(e.ax,e.bx)+r+n)/s)),o=Math.max(0,Math.floor((Math.min(e.az,e.bz)-r+n)/s)),u=Math.min(t-1,Math.ceil((Math.max(e.az,e.bz)+r+n)/s));for(let n=o;n<=u;n++){let o=c(n);for(let s=i;s<=a;s++){let i=c(s),a=Hr(e,i,o),u=Math.hypot(i-(e.ax+(e.bx-e.ax)*a),o-(e.az+(e.bz-e.az)*a));if(u>r)continue;let d=u-Ur(e,a);d<l[n*t+s]&&(l[n*t+s]=d)}}}Mr(l,t,n,i.pisteAreas??[],Ir);let u=Wr(i,a);for(let n=0;n<t;n++){let i=c(n);for(let a=0;a<t;a++){let o=n*t+a,s=((e[o*4]*256+e[o*4+1])/65535-.5)*r;if(s>=Ir||l[o]<=s)continue;let d=c(a),f=1;for(let e of u){let t=d-e.x,n=i-e.z,r=e.r+Fr;if(t*t+n*n>=r*r)continue;let a=Math.max(0,(Math.hypot(t,n)-e.r)/Fr);f=Math.min(f,a*a*(3-2*a))}let p=s+(l[o]-s)*f,m=Math.round((Math.min(r/2,p)/r+.5)*65535);e[o*4]=m>>8,e[o*4+1]=m&255}}return e}var Kr=128,qr=65535;function Jr(e,t,n){let r=Math.min(e,t),i=Math.max(e,t);return n>=i?r:n<=r?i:e+t-n}function Yr(e,t,n,r){let i=new Int32Array(t*n),a=r||[],o=0;for(let r=0,s=0;r<n;r++)for(let n=0;n<t;n++,s++){let c=0;c=r===0?n===0?0:i[s-1]:n===0?i[s-t]:Jr(i[s-1],i[s-t],i[s-t-1]);let l;o<a.length&&a[o]===s?(l=a[o+1],o+=2):l=e[s*4]-Kr,i[s]=c+l}return i}function Xr(e,t,n,r,i,a){let o=Yr(e,n,r,a),s=new Uint8Array(n*r*4);for(let e=0,n=0;e<o.length;e++,n+=4){let r=Math.max(0,Math.min(qr,o[e]*i));s[n]=r>>8,s[n+1]=r&255,s[n+2]=t[n],s[n+3]=255}return{data:s,width:n,height:r}}var Zr=(e,t,n)=>(e*256+t)/qr*n,Qr=8;function $r(e){return new Promise((t,n)=>{let r=new Image;e.startsWith(`data:`)||(r.crossOrigin=`anonymous`),r.onload=()=>t(r),r.onerror=()=>n(Error(`Failed to load ${e.slice(0,64)}`)),r.src=e})}async function ei(e){let t=await $r(e),n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.drawImage(t,0,0),{data:r.getImageData(0,0,t.width,t.height).data,width:t.width,height:t.height}}async function ti(e,t=!1){let n=new ae(await $r(e));return n.wrapS=he,n.wrapT=he,n.minFilter=fe,n.magFilter=Gt,n.anisotropy=Qr,n.colorSpace=t?be:``,n.needsUpdate=!0,n}function ni(e,t,n,r=Gt){let i=new kt(e,t,n,se,At);return i.minFilter=r,i.magFilter=r,i.wrapS=Oe,i.wrapT=Oe,i.generateMipmaps=!1,i.flipY=!1,i.colorSpace=``,i.needsUpdate=!0,i}function ri(e){let t=ni(new Uint8Array(e.data),e.width,e.height);return t.minFilter=fe,t.generateMipmaps=!0,t.anisotropy=Qr,t}async function ii(e){try{let t=await fetch(`${e}/far_meta.json`);if(!t.ok)return null;let n=await t.json(),[r,i]=await Promise.all([ei(`${e}/${n.res}`),ti(`${e}/${n.color}`,!0)]),a=Xr(r.data,r.data,r.width,r.height,n.step,n.esc),o=new Float32Array(n.size*n.size);for(let e=0;e<o.length;e++)o[e]=Zr(a.data[e*4],a.data[e*4+1],n.maxElev);return i.wrapS=Oe,i.wrapT=Oe,i.flipY=!1,i.needsUpdate=!0,{halfSpan:n.halfSpan,size:n.size,height:o,color:i}}catch{return null}}var ai=2,oi=6;function si(e,t,n){let r=new Uint16Array(t*t*2),i=rt.toHalfFloat;for(let a=0,o=0;a<t;a++){let s=Math.max(a-1,0),c=Math.min(a+1,t-1),l=(c-s)*n;for(let u=0;u<t;u++){let d=Math.max(u-1,0),f=Math.min(u+1,t-1);r[o++]=i((e[a*t+f]-e[a*t+d])/((f-d)*n)),r[o++]=i((e[c*t+u]-e[s*t+u])/l)}}let a=new kt(r,t,t,o,Je);return a.minFilter=Gt,a.magFilter=Gt,a.wrapS=Oe,a.wrapT=Oe,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=``,a.needsUpdate=!0,a}function ci(e,t,n){let r=new Uint8Array(n*n*8);r.set(e,0),r.set(t,n*n*4);let i=new bt(r,n,n,2);return i.format=se,i.type=At,i.minFilter=Gt,i.magFilter=Gt,i.wrapS=Oe,i.wrapT=Oe,i.generateMipmaps=!1,i.flipY=!1,i.colorSpace=``,i.needsUpdate=!0,i}function li(e,t){let n=new Uint8Array(e);for(let e=0;e<n.length;e+=4)n[e+3]=t[e+2];return n}function ui(e,t,n,r,i,a,o){let s=2*n/(t-1),c=e=>(e+n)/s,l=Math.max(0,Math.floor(c(Math.min(r,a)-oi))),u=Math.min(t-1,Math.ceil(c(Math.max(r,a)+oi))),d=Math.max(0,Math.floor(c(Math.min(i,o)-oi))),f=Math.min(t-1,Math.ceil(c(Math.max(i,o)+oi))),p=a-r,m=o-i,h=Math.max(1e-6,p*p+m*m);for(let a=d;a<=f;a++){let o=-n+a*s;for(let c=l;c<=u;c++){let l=-n+c*s,u=Math.max(0,Math.min(1,((l-r)*p+(o-i)*m)/h)),d=Math.hypot(l-(r+p*u),o-(i+m*u));if(d>=oi)continue;let f=Math.max(0,(d-ai)/4),g=Math.round(255*(1-f*f*(3-2*f))),_=(a*t+c)*4+2;g>e[_]&&(e[_]=g)}}}function di(e,t,n,r){for(let t=2;t<e.length;t+=4)e[t]=0;for(let i of r)if(Br(i))for(let r=0;r+1<i.points.length;r++){let[a,o]=i.points[r],[s,c]=i.points[r+1];ui(e,t,n,a,o,s,c)}return e}var fi=30,pi=20,mi=e=>e<0?0:e>1?1:e,hi=(e,t,n)=>{let r=mi((n-e)/(t-e));return r*r*(3-2*r)};function gi(e,t){let n=Math.max(Math.abs(e),Math.abs(t));return n<=6010?0:n>=6380?1:hi(an,on,n)}var _i=(e,t,n)=>{let r=new Uint8Array(n);for(let i=0;i<n;i++)r[i]=e[i*4+t];return r},vi=class extends yn{constructor({elev:e,size:t,dem:n,aux1:r,aux2:i},a){super(e,t);let o=t*t;this.ao=_i(n,2,o),this.powder=_i(r,0,o),this.curv=_i(i,2,o),this.cover=a}_texel(e,t,n,r){let i=Math.max(0,Math.min(t-1.001,(n+Y)/(2*Y)*t-.5)),a=Math.max(0,Math.min(t-1.001,(r+Y)/(2*Y)*t-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return((e[u]*(1-c)+e[u+1]*c)*(1-l)+(e[d]*(1-c)+e[d+1]*c)*l)/255}blendFactsInto(e,t,n,r){return r.ao+=(this._texel(this.ao,this.size,e,t)-r.ao)*n,r.powder+=(this._texel(this.powder,this.size,e,t)-r.powder)*n,r.curv+=(this._texel(this.curv,this.size,e,t)-r.curv)*n,r}_bareEvidence(e,t){let{data:n,width:r}=this.cover,i=Math.max(0,Math.min(r-1.001,(e+Y)/(2*Y)*r-.5)),a=Math.max(0,Math.min(r-1.001,(t+Y)/(2*Y)*r-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(s*r+o)*4,d=u+r*4;return(((n[u]*(1-c)+n[u+4]*c)*(1-l)+(n[d]*(1-c)+n[d+4]*c)*l)/255-.5)*2}isBare(e,t,n,r,i){if(!this.cover)return!1;let a=hi(2350,3250,i),o=.5*(32-a*4.2+43.5-a*3.5),s=this._bareEvidence(e,t),c=q.winterSnowM;return c&&s>0&&(s*=hi(c[0],c[1],i)),n+s*fi+(r-.5)*pi>=o}},yi=8,bi=1.1,xi={data:new Uint8Array([128,0,128,255]),width:1,height:1},Si=(e,t,n,r,i)=>(e[t]*(1-r)+e[t+1]*r)*(1-i)+(e[n]*(1-r)+e[n+1]*r)*i,Ci={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1},wi={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1};async function Ti(e){let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status} loading ${e}`);return t.json()}async function Ei(e,t,n){let[r,i,a,o]=await Promise.all([ei(`${t}/${e.res}`),ei(`${t}/${e.ao}`),ei(`${t}/${n}_aux1.webp`),ei(`${t}/${n}_aux2.webp`)]);return{dem:Xr(r.data,i.data,r.width,r.height,e.step,e.esc),aux1:a.data,aux2:o.data,size:r.width}}async function Di(e,t){let n=(t,n=!1)=>ti(`${e}/${t}.webp`,n),r=(e,n=!1)=>ti(`${t}/${e}.webp`,n).catch(()=>null),[i,a,o,s,c,l,u,d,f]=await Promise.all([n(`granite_albedo`,!0),n(`granite_normal`),n(`snow_normal`),n(`snow_cavity`),n(`ice_normal`),n(`powder_puff`),n(`spruce_bough`,!0),r(`cliff_albedo`,!0),r(`cliff_normal`)]);for(let e of[l,u])e.wrapS=Oe,e.wrapT=Oe;return{graniteAlbedo:i,graniteNormal:a,snowNormal:o,snowCavity:s,iceNormal:c,powderPuff:l,spruceBough:u,cliffAlbedo:d||i,cliffNormal:f||a}}function Oi(e,t,n,r,i,a){return e?sn.GROOMED:t>48||t>43&&n>.62?sn.GRANITE:t>37.5&&n>.58&&i>2350?sn.ICE:n>.63&&r<.42?sn.CRUST:i<1850&&a>.25?sn.CORN:r>.48&&i>1950?sn.POWDER:sn.PACKED}var ki=class{constructor(){this.meta=null,this.coreSize=1024,this.outerSize=512,this.coreElev=null,this.coreAO=null,this.corePowder=null,this.coreCurv=null,this.coreRelief=null,this.outerElev=null,this.pisteSdf=null,this.pisteSize=0,this.pisteHalf=0,this.hasSatellite=!1,this.far=null,this.textures={}}async load(e=`./assets`,t=`karakol`){let n=`${e}/${t}`,[r,i]=await Promise.all([Ti(`${n}/${t}_meta.json`),Ti(`${n}/dem_packed.json`)]),[a,o,s,c,l,u]=await Promise.all([Ei(i.core_dem,n,`core`),Ei(i.outer_dem,n,`outer`),Di(e,n),ei(`${n}/sat_core.webp`).catch(()=>null),ei(`${n}/sat_outer.webp`).catch(()=>null),ii(n)]);this.meta=r,this.far=u,this.hasSatellite=!!(c&&l),this.coreSize=a.size,this.outerSize=o.size,this._readCoreGrids(a),this._readOuterGrid(o);let d=r.resort?await this._readPistes(r,n,a.aux1):null;return this.textures={...s,...this._gridTextures(a,o),satCore:ri(this.hasSatellite?c:xi),satOuter:ri(this.hasSatellite?l:xi),pisteMap:d},this.outerGround=new vi({elev:this.outerElev,size:o.size,dem:o.dem.data,aux1:o.aux1,aux2:o.aux2},this.hasSatellite?this.textures.satOuter.image:null),this}_readCoreGrids({dem:e,aux1:t,aux2:n,size:r}){let i=r*r;this.coreElev=new Float32Array(i),this.coreAO=new Float32Array(i),this.corePowder=new Float32Array(i),this.coreCurv=new Float32Array(i);for(let r=0,a=0;r<i;r++,a+=4)this.coreElev[r]=Zr(e.data[a],e.data[a+1],nn),this.coreAO[r]=e.data[a+2]/255,this.corePowder[r]=t[a]/255,this.coreCurv[r]=n[a+2]/255}_readOuterGrid({dem:e,size:t}){this.outerElev=new Float32Array(t*t);for(let t=0,n=0;t<this.outerElev.length;t++,n+=4)this.outerElev[t]=Zr(e.data[n],e.data[n+1],nn)}async _readPistes(e,t,n){let{resort:r}=e,[i,a]=await Promise.all([ei(`${t}/${r.groom}`),ei(`${t}/${r.pisteMap.file}`)]),o=this.coreSize*this.coreSize;this.coreRelief=new Float32Array(o);for(let e=0;e<o;e++)n[e*4+3]=i.data[e*4],this.coreRelief[e]=i.data[e*4]/255;let s=a.width,c=r.pisteMap.sdfRange;this.pisteSize=s,this.pisteHalf=r.pisteMap.halfSpan,this.pisteSdf=new Float32Array(s*s);for(let e=0;e<this.pisteSdf.length;e++)this.pisteSdf[e]=((a.data[e*4]*256+a.data[e*4+1])/65535-.5)*c;let l=Gr(new Uint8Array(a.data),s,this.pisteHalf,c,r,e.dropZones);return di(l,s,this.pisteHalf,r.pistes),ni(l,s,s,st)}_gridTextures(e,t){let n=e.size,r=t.size;return{coreDem:ni(e.dem.data,n,n,st),coreAux1:ni(new Uint8Array(e.aux1),n,n),coreAux2:ni(li(e.aux2,e.dem.data),n,n),coreGrad:si(this.coreElev,n,2*J/(n-1)),outerDem:ni(t.dem.data,r,r,st),outerFacts:ci(t.aux1,li(t.aux2,t.dem.data),r),outerGrad:si(this.outerElev,r,2*Y/(r-1))}}sampleRawDEM(e,t){return this._rawInto(e,t,{elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1})}_elevOnly(e,t){let n=this.coreSize,r=(e+J)/(2*J)*(n-1),i=(t+J)/(2*J)*(n-1);if(r>=0&&r<=n-1&&i>=0&&i<=n-1){let e=Math.min(n-2,Math.max(0,Math.floor(r))),t=Math.min(n-2,Math.max(0,Math.floor(i)));return Si(this.coreElev,t*n+e,(t+1)*n+e,r-e,i-t)}return this._outerElevAt(e,t)}_outerElevAt(e,t){let n=this.outerSize,r=Math.min(n-1.001,Math.max(0,(e+Y)/(2*Y)*(n-1))),i=Math.min(n-1.001,Math.max(0,(t+Y)/(2*Y)*(n-1))),a=Math.floor(r),o=Math.floor(i);return Si(this.outerElev,o*n+a,(o+1)*n+a,r-a,i-o)}_groomReliefAt(e,t){if(!this.coreRelief)return 1;let n=this.coreSize,r=Math.max(0,Math.min(n-1.001,(e+J)/(2*J)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+J)/(2*J)*n-.5)),a=Math.floor(r),o=Math.floor(i);return Si(this.coreRelief,o*n+a,(o+1)*n+a,r-a,i-o)}_rawInto(e,t,n){let r=this.coreSize,i=(e+J)/(2*J)*(r-1),a=(t+J)/(2*J)*(r-1);if(i>=0&&i<=r-1&&a>=0&&a<=r-1){let o=Math.min(r-2,Math.max(0,Math.floor(i))),s=Math.min(r-2,Math.max(0,Math.floor(a))),c=i-o,l=a-s,u=s*r+o,d=(s+1)*r+o;return n.elev=Si(this.coreElev,u,d,c,l),n.ao=Si(this.coreAO,u,d,c,l),n.powder=Si(this.corePowder,u,d,c,l),n.curv=Si(this.coreCurv,u,d,c,l),n.relief=this._groomReliefAt(e,t),n.inCore=!0,n}return n.elev=this._outerElevAt(e,t),this.outerGround.blendFactsInto(e,t,1,n),n.relief=1,n.inCore=!1,n}samplePisteSdf(e,t){if(!this.pisteSdf)return 1/0;let n=this.pisteSize,r=(e+this.pisteHalf)/(2*this.pisteHalf)*(n-1),i=(t+this.pisteHalf)/(2*this.pisteHalf)*(n-1);if(r<0||i<0||r>n-1||i>n-1)return 1/0;let a=Math.min(n-2,Math.floor(r)),o=Math.min(n-2,Math.floor(i));return Si(this.pisteSdf,o*n+a,(o+1)*n+a,r-a,i-o)}_rawSlope(e,t){let n=yi,r=(this._elevOnly(e+n,t)-this._elevOnly(e-n,t))/16,i=(this._elevOnly(e,t+n)-this._elevOnly(e,t-n))/16;return Math.hypot(r,i)}sampleCoreHeight(e,t){let n=this._rawInto(e,t,Ci);if(!n.inCore)return n.elev;let r=this._rawSlope(e,t);return n.elev+(ln(e,t,r,n.powder)+dn(e,t,r))*n.relief}sampleHeight(e,t){let n=gi(e,t);if(n>=1)return this.outerGround.heightAt(e,t);let r=this.sampleCoreHeight(e,t);return n>0?r+(this.outerGround.heightAt(e,t)-r)*n:r}sampleTerrain(e,t){return this.sampleTerrainInto(e,t,{})}sampleTerrainInto(e,t,n){let r=this._rawInto(e,t,wi),i=this.sampleHeight(e,t),a=gi(e,t);a>0&&r.inCore&&this.outerGround.blendFactsInto(e,t,a,r);let{elev:o,ao:s,powder:c,curv:l}=r,u=bi,d=(this.sampleHeight(e+u,t)-this.sampleHeight(e-u,t))/(2*u),f=(this.sampleHeight(e,t+u)-this.sampleHeight(e,t-u))/(2*u),p=1/Math.sqrt(d*d+1+f*f),m=-d*p,h=p,g=-f*p,_=Math.acos(Math.min(1,Math.max(0,h))),v=_*180/Math.PI,y=a>.5&&this.outerGround.isBare(e,t,v,l,i)?sn.GRANITE:Oi(this.samplePisteSdf(e,t)<0,v,l,c,i,g);return n.y=i,n.rawY=o,n.nx=m,n.ny=h,n.nz=g,n.gx=d,n.gz=f,n.slopeRad=_,n.slopeDeg=v,n.ao=s,n.powder=c,n.curv=l,n.surface=y,n}},Ai=.25;function ji(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Mi=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Ni=class{constructor(e){this.heightRef=e,this.pos=[],this.norm=[],this.uv=[],this.mat=[],this.idx=[],this.padId=0}vert(e,t,n,r,i,a){let o=Math.hypot(t[0],t[1],t[2])||1;return this.pos.push(e[0],e[1],e[2]),this.norm.push(t[0]/o,t[1]/o,t[2]/o),this.uv.push(n,r),this.mat.push(i,a,Math.min(1,Math.max(0,e[1]/this.heightRef))),this.pos.length/3-1}tri(e,t,n){let r=this.pos,i=this.norm,a=r[t*3]-r[e*3],o=r[t*3+1]-r[e*3+1],s=r[t*3+2]-r[e*3+2],c=r[n*3]-r[e*3],l=r[n*3+1]-r[e*3+1],u=r[n*3+2]-r[e*3+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=i[e*3]+i[t*3]+i[n*3],h=i[e*3+1]+i[t*3+1]+i[n*3+1],g=i[e*3+2]+i[t*3+2]+i[n*3+2];d*m+f*h+p*g<0?this.idx.push(e,n,t):this.idx.push(e,t,n)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}build(){let e=new j;return e.setAttribute(`position`,new ze(this.pos,3)),e.setAttribute(`normal`,new ze(this.norm,3)),e.setAttribute(`uv`,new ze(this.uv,2)),e.setAttribute(`aMat`,new ze(this.mat,3)),e.setIndex(this.idx),e}};function Pi(e,t,n,{r0:r,r1:i,sides:a,type:o,ao:s,cap:c=!1}){let l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u=Math.hypot(l[0],l[1],l[2])||1,d=[l[0]/u,l[1]/u,l[2]/u],f=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],p=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],m=Math.hypot(p[0],p[1],p[2])||1,h=[p[0]/m,p[1]/m,p[2]/m],g=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]],_=(t,n,r)=>{let i=[];for(let c=0;c<=a;c++){let l=c/a*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=[h[0]*u+g[0]*d,h[1]*u+g[1]*d,h[2]*u+g[2]*d];i.push(e.vert([t[0]+f[0]*n,t[1]+f[1]*n,t[2]+f[2]*n],f,c/a*Math.max(1,n*6),r,o,s))}return i},v=_(t,r,0),y=_(n,i,u*.42);for(let t=0;t<a;t++)e.quad(v[t],y[t],y[t+1],v[t+1]);if(c&&i>.01){let t=e.vert(n,d,.25,.25,o,s*1.25),r=[];for(let t=0;t<=a;t++){let c=t/a*Math.PI*2,l=Math.cos(c),u=Math.sin(c);r.push(e.vert([n[0]+(h[0]*l+g[0]*u)*i,n[1]+(h[1]*l+g[1]*u)*i,n[2]+(h[2]*l+g[2]*u)*i],d,.25+l*.2,.25+u*.2,o,s*1.1))}for(let n=0;n<a;n++)e.tri(t,r[n],r[n+1])}}var Fi=e=>(e&1)*.5,Ii=e=>e<2?.5:0,Li=.4,Ri=1,zi=5,Bi=.62,Vi=.64,Hi=.82,Ui=.34,Wi=.8;function Gi(e,t){let n=e.len*t,r=e.y+e.rise*t-e.droop*t**1.7+e.tipUp*t**4;return[e.ox+e.dx*n,r,e.oz+e.dz*n]}function Ki(e,t){let n=Gi(e,Math.max(0,t-.04)),r=Gi(e,Math.min(1,t+.04)),i=r[0]-n[0],a=r[1]-n[1],o=r[2]-n[2],s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=[-e.dz,0,e.dx],l=c[1]*o-c[2]*a,u=c[2]*i-c[0]*o,d=c[0]*a-c[1]*i;return u<0&&(l=-l,u=-u,d=-d),{tangent:[i,a,o],side:c,up:[l,u,d]}}var qi=(e,t,n,r,i)=>[e[0]+t[0]*n+r[0]*i,e[1]+t[1]*n+r[1]*i,e[2]+t[2]*n+r[2]*i],Ji=(e,t,n,r)=>[e[0]*t+n[0]*r,e[1]*t+n[1]*r,e[2]*t+n[2]*r];function Yi(e,t,n,r,i,a,o,s){let c=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],l=Math.hypot(c[0],c[1],c[2])||1,u=[c[0]/l,c[1]/l,c[2]/l],d=i*Vi*.5,f=Fi(a),p=Ii(a),m=[t[0]+n[0]*i,t[1]+n[1]*i-s*i,t[2]+n[2]*i],h=(t,n,i)=>[e.vert(qi(t,u,-d,r,-d*.34),Ji(r,.86,u,-.5),f+.01,n,1,o*i*.9),e.vert(qi(t,u,0,r,d*.08),r,f+.25,n,1,o*i),e.vert(qi(t,u,d,r,-d*.34),Ji(r,.86,u,.5),f+.49,n,1,o*i*.9)],g=h(t,p+.015,.82),_=h(m,p+.485,1);e.quad(g[0],_[0],_[1],g[1]),e.quad(g[1],_[1],_[2],g[2])}function Xi(e,t,n,r=1){let i=Math.max(Ri,Math.min(zi,Math.round(t.len/Li*r))),a=Math.min(1,.52+t.len*.38)*t.sprig,o=+(t.len<.85);for(let r=0;r<i;r++){let s=(r+.62)/(i+.18),c=Gi(t,s),{tangent:l,side:u,up:d}=Ki(t,s),f=t.aoBase+(t.aoTip-t.aoBase)*s**.8,p=Bi*a*(1.12-.52*s)*(.88+n()*.26);for(let t of[-1,1]){let r=Hi*(.9+n()*.22),i=Ji(l,Math.cos(r),u,t*Math.sin(r));i[1]-=.1+n()*.1,Yi(e,c,i,d,p,o,f,.12+n()*.1)}}let s=Gi(t,.86),c=Ki(t,.95);Yi(e,s,c.tangent,c.up,Bi*a*.86,1,t.aoTip,.14)}function Zi(e,t,n,r){let i=Fi(n),a=Ii(n),o=[];for(let n=0;n<=r;n++){let s=n/r,c=Gi(t,s),{side:l,up:u}=Ki(t,s),d=t.w*(.7+.3*Math.sin(Math.PI*Math.min(1,s*1.08))),f=t.aoBase+(t.aoTip-t.aoBase)*s**.8,p=a+.5*(.03+s*.94);o.push([e.vert(qi(c,l,-d,u,-d*t.sag),Ji(u,.84,l,-.54),i+.01,p,1,f*.92),e.vert(qi(c,l,0,u,d*.1),u,i+.25,p,1,f),e.vert(qi(c,l,d,u,-d*t.sag),Ji(u,.84,l,.54),i+.49,p,1,f*.92)])}for(let t=0;t<r;t++)e.quad(o[t][0],o[t+1][0],o[t+1][1],o[t][1]),e.quad(o[t][1],o[t+1][1],o[t+1][2],o[t][2])}function Qi(e,t,n,r){for(let i=0;i<r;i++){let a=.34+(i+n())/r*.62,o=Gi(t,a),{side:s}=Ki(t,a),c=n()<.5?-1:1,l=[o[0]+s[0]*c*t.w*.16,o[1]+.02,o[2]+s[2]*c*t.w*.16],u=t.dx*.22+s[0]*c*.18,d=t.dz*.22+s[2]*c*.18,f=Math.hypot(u,1,d),p=(t.aoBase+(t.aoTip-t.aoBase)*a)*.84,m=Math.min(Wi,t.hang*(.72+n()*.4));Yi(e,l,[u/f,-1/f,d/f],[t.dx,.18,t.dz],m,1,p,.02)}}function $i(e,t,n){let r=Fi(2),i=Ii(2),a=[],o=[];for(let s=0;s<=n;s++){let c=s/n,l=.28+c*.72,u=Gi(t,l),{side:d,up:f}=Ki(t,l),p=t.hang*(.74+.26*Math.sin(c*Math.PI)),m=Ji(d,.82,f,.32),h=(t.aoBase+(t.aoTip-t.aoBase)*l)*.86,g=r+.02+c*.46;a.push(e.vert([u[0],u[1]+.03,u[2]],m,g,i+.485,1,h)),o.push(e.vert([u[0]+t.dx*p*.1,u[1]-p,u[2]+t.dz*p*.1],m,g,i+.05,1,h*.72))}for(let t=0;t<n;t++)e.quad(o[t],o[t+1],a[t+1],a[t])}function ea(e,t,n,r,i){e.padId+=1;let a=e.padId*2,o=[];for(let s=0;s<=1;s++){let c=n+(r-n)*s,l=Gi(t,c),{side:u,up:d}=Ki(t,c),f=.84+.16*s;o.push([e.vert(qi(l,u,-i,d,-i*t.sag*.6+.05),Ji(d,.72,u,-.7),a,s,2,f*.92),e.vert(qi(l,u,0,d,i*.1+t.snow+.04),d,a+.5,s,2,f),e.vert(qi(l,u,i,d,-i*t.sag*.6+.05),Ji(d,.72,u,.7),a+1,s,2,f*.92)])}e.quad(o[0][0],o[1][0],o[1][1],o[0][1]),e.quad(o[0][1],o[1][1],o[1][2],o[0][2])}function ta(e,t,n){let r=t.len>1.1?2:1,i=.74/r;for(let a=0;a<r;a++){let r=.12+a*i+n()*i*.16,o=Math.min(Ui,t.w*(.3+n()*.14));ea(e,t,r,r+i*(.66+n()*.24),o)}}var na=-2.4,ra=-.25,ia=14.65,aa=3.725,oa=2.399963,sa=3.15,ca=.74,la=.46,ua=1.12,da=.7,fa=[{seed:4101,rMax:3.3,power:.94,step:.92,gap:.03,crownBase:.12,tipFloor:.06,trunk:.24,droopK:.46,riseK:1.7,whorl:[5.2,2.4],sprig:1.3,density:.8,curtain:.12,snowChance:.34,midTiers:10},{seed:5233,rMax:1.94,power:.62,step:.54,gap:.06,crownBase:1.15,tipFloor:.85,trunk:.34,droopK:1,riseK:1,whorl:[4.3,1.5],sprig:1,density:1,curtain:.72,snowChance:.42,midTiers:15},{seed:6427,rMax:2.62,power:.56,step:.6,gap:.2,crownBase:2.2,tipFloor:1.05,trunk:.47,droopK:1.45,riseK:.7,whorl:[4.4,1.6],sprig:.84,density:1.3,curtain:.86,snowChance:.38,midTiers:14},{seed:7919,rMax:1.15,snag:!0,trunk:.56,shadowRadius:.8}];function pa(e,t){let n=.84+.16*Mi(0,.16,e),r=Math.max(0,1-e)**+t.power,i=.72+.28*Mi(1,.8,e);return t.rMax*n*r*i}function ma(e,t){let n=Math.min(1,Math.max(0,(e-na)/(bn-na))),r=Math.sin(n*Math.PI);return[r*t.crookX,r*t.crookZ]}function ha(e,t,{sides:n,segments:r,radius:i,topY:a=bn*.985,taper:o=.965,type:s=0}){let c=[];for(let l=0;l<=r;l++){let u=l/r,d=na+(a-na)*u,[f,p]=ma(d,t),m=1+.34*Mi(.27,.13,u),h=i*(1-u*o)**1.1*m,g=[];for(let t=0;t<=n;t++){let r=t/n*Math.PI*2,i=Math.cos(r),a=Math.sin(r);g.push(e.vert([f+i*h,d,p+a*h],[i,.12,a],t/n*2,d*.42,s,.2+.16*u))}c.push(g)}for(let t=0;t<r;t++)for(let r=0;r<n;r++)e.quad(c[t][r],c[t+1][r],c[t+1][r+1],c[t][r+1])}function ga(e,t,n){let r=Fi(3),i=Ii(3),a=bn+.2,o=a-n,[s,c]=ma(o,t);for(let t of[.4,.4+Math.PI/2]){let l=Math.cos(t)*n*.36,u=Math.sin(t)*n*.36,d=[-Math.sin(t),.2,Math.cos(t)],f=e.vert([s-l,o,c-u],d,r+.02,i+.03,1,.9),p=e.vert([s+l,o,c+u],d,r+.48,i+.03,1,.9),m=e.vert([s+l,a,c+u],d,r+.48,i+.47,1,1),h=e.vert([s-l,a,c-u],d,r+.02,i+.47,1,1);e.quad(f,p,m,h)}}function _a(e,t,n,r,i,a,o,s,c=.26){let[l,u]=ma(r,n),d=Math.max(c,pa(i,t)*o),f=.3+.3*(1-i)*(t.droopK>1.2?1.5:1),p=d*(.05+.34*i*i)*t.riseK,m=Math.min(d*f*t.droopK*(.82+e()*.36),Math.max(0,r+p-t.tipFloor));return{y:r,ox:l,oz:u,dx:Math.cos(a),dz:Math.sin(a),len:d,w:(.2+d*.42)*s,rise:p,droop:m,tipUp:d*(.05+e()*.08),sag:.3+e()*.14,hang:(.26+d*.42)*(.82+e()*.36)*Math.min(1.35,t.droopK),aoBase:.26+i*.26,aoTip:1,snow:0,sprig:t.sprig}}function va(e,t,n,r,i,a){let o=bn*(.7+r()*.12);ha(e,n,{sides:a,segments:a>5?8:3,radius:t.trunk,topY:o,taper:.7,type:Ai});let[s,c]=ma(o,n),l=t.trunk*.3**1.1;Pi(e,[s,o-.05,c],[s+.12,o+.85,c-.08],{r0:l,r1:.012,sides:Math.max(3,a-2),type:Ai,ao:.5});let u=r()*Math.PI*2;for(let a=0;a<i;a++){let s=(a+r())/i,c=1.1+(o-1.5)*s;u+=oa+(r()-.5)*.5;let[l,d]=ma(c,n),f=(.18+r()*.56)*(1.05-s*.55),p=Math.cos(u),m=Math.sin(u),h=t.trunk*(1-(c-na)/(o-na)*.7)*.86,g=.03+f*.045;Pi(e,[l+p*h,c,d+m*h],[l+p*(h+f),c-f*(.12+r()*.34),d+m*(h+f)],{r0:g,r1:g*.28,sides:3,type:Ai,ao:.46+r()*.2})}}function ya(e,t){let n=ji(e.seed),r=new Ni(bn);if(e.snag)return va(r,e,t,n,30,12),r.build();ha(r,t,{sides:12,segments:10,radius:e.trunk});let i=bn-.5,a=e.crownBase,o=n()*Math.PI*2;for(;a<i;){let s=(a-e.crownBase)/(i-e.crownBase);o+=oa;let c=Math.max(3,Math.round(e.whorl[0]-s*e.whorl[1]));for(let i=0;i<c;i++){if(s>.14&&n()<e.gap)continue;let l=o+i/c*Math.PI*2+(n()-.5)*.7,u=_a(n,e,t,a+(n()-.5)*.22,s,l,.76+n()*.36,.94+n()*.2);Xi(r,u,n,e.density),s<.84&&n()<e.curtain&&Qi(r,u,n,u.len>1?2:1),n()<e.snowChance-s*.08&&(u.snow=(.05+u.len*.055)*(.78+n()*.5),ta(r,u,n))}if(s<.9){let i=o+1.1+(n()-.5)*.6,c=_a(n,e,t,a+(n()-.5)*.2,s,i,.44+n()*.18,.86);c.aoBase=.14,c.aoTip=.48,c.sprig=e.sprig*.8,Xi(r,c,n,da)}a+=e.step*(1-s*.42)*(.86+n()*.28)}return ga(r,t,1.75),r.build()}function ba(e,t){let n=ji(e.seed+1),r=new Ni(bn);if(e.snag)return va(r,e,t,ji(e.seed),10,5),r.build();ha(r,t,{sides:5,segments:3,radius:e.trunk});let i=n()*Math.PI*2;for(let a=0;a<e.midTiers;a++){let o=a/(e.midTiers-1),s=e.crownBase+.05+(bn-.5-e.crownBase)*o**+ca;i+=oa;let c=o>.72?4:6;for(let a=0;a<c;a++){if(o>.14&&n()<e.gap*.7)continue;let l=i+a/c*Math.PI*2+(n()-.5)*.4,u=_a(n,e,t,s+(n()-.5)*.18,o,l,.92+n()*.2,ua,la);Zi(r,u,+(u.len<.85),1),o<.8&&n()<e.curtain&&$i(r,u,1)}if(o<.88)for(let a=0;a<2;a++){let c=_a(n,e,t,s,o,i+.9+a*Math.PI,.5,1);c.aoBase=.14,c.aoTip=.48,Zi(r,c,1,1)}}return ga(r,t,1.9),r.build()}var xa=e=>fa[e].shadowRadius??sa;function Sa(e){let t=fa[e],n=ji(t.seed^24380),r={crookX:(n()-.5)*.26,crookZ:(n()-.5)*.26};return{near:ya(t,r),mid:ba(t,r),rMax:t.rMax,shadowRadius:xa(e),trunkRadius:t.trunk}}function Ca(){let e=new j;return e.setAttribute(`position`,new ze([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setAttribute(`uv`,new ze([0,0,1,0,1,1,0,1],2)),e.setIndex([0,1,2,0,2,3]),e}var wa=Math.round(2*J/16),Ta=20261123,Ea=17e5,Da=25,Oa=450,ka=3.6,Aa=8,ja=.12,Ma=40;function Na(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pa(e){let t=e.outerSize,n=e.outerElev,r=(e,r)=>{let i=Math.min(t-1.001,Math.max(0,(e+Y)/(2*Y)*(t-1))),a=Math.min(t-1.001,Math.max(0,(r+Y)/(2*Y)*(t-1))),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return(n[u]*(1-c)+n[u+1]*c)*(1-l)+(n[d]*(1-c)+n[d+1]*c)*l};return(t,n)=>{let i=e.sampleCoreHeight(t,n),a=Math.max(Math.abs(t),Math.abs(n));return a<=6400-Oa?i:i+(r(t,n)-i)*Un(J-Oa,J-20,a)}}var Fa=(e,t)=>(Math.floor(t/5)*(wa/5)+Math.floor(e/5))*5*5+t%5*5+e%5,Ia=Fa;function La(e,t,n,r,i,a,o,s){let c=e=>Math.min(wa-1,Math.max(0,Math.floor((e+J)/16))),l=new Uint32Array(wa*wa+1),u=new Uint32Array(e);for(let n=0;n<e;n++)u[n]=Fa(c(t[n]),c(r[n])),l[u[n]+1]++;for(let e=0;e<wa*wa;e++)l[e+1]+=l[e];let d=l.slice(),f=new Uint32Array(e);for(let t=0;t<e;t++)f[d[u[t]]++]=t;let p=new ArrayBuffer(e*16),m=new Float32Array(p),h=new Uint32Array(p),g=new Float32Array(e),_=new Int8Array(e*2);for(let e=0;e<wa*wa;e++){let c=l[e],u=l[e+1],d=u-c;for(let e=u-1;e>c;e--){let t=c+Math.floor(s()*(e-c+1)),n=f[e];f[e]=f[t],f[t]=n}let p=s();for(let e=c;e<u;e++){let s=f[e],l=e*4;m[l]=t[s],m[l+1]=n[s],m[l+2]=r[s],g[e]=a[s],_[e*2]=o[s*2],_[e*2+1]=o[s*2+1],h[l+3]=(i[s]|Math.min(255,Math.floor((e-c+p)/d*256))<<24)>>>0}}return{count:e,floats:m,words:h,cellStart:l,grounds:g,slopes:_}}function Ra({terrainData:e,mask:t,ground:n,stride:r,count:i,isClear:a,isFarFromResort:o}){let s=performance.now(),c=Na(Ta),l=t.size,u=2*J/l,d=u*u,f=Pa(e),p=new Uint16Array(l*l);for(let e=0;e<i;e++){let t=Math.floor((n[e*r]+J)/u),i=Math.floor((n[e*r+2]+J)/u);t>=0&&i>=0&&t<l&&i<l&&p[i*l+t]++}let m=new Float32Array((l+1)*(l+1)).fill(NaN),h=(e,t)=>{let n=t*(l+1)+e;return Number.isNaN(m[n])&&(m[n]=f(-J+e*u,-J+t*u)),m[n]},g=(e,t,n)=>{let r=ka+n*Math.SQRT2+1;return o(e,t,r)&&a(e,t,r)},_=Math.ceil(l/Aa),v=new Int8Array(_*_),y=(e,t)=>{let n=Math.floor(e/Aa),r=Math.floor(t/Aa),i=r*_+n;if(!v[i]){let e=Aa*u;v[i]=g(-6400+(n+.5)*e,-6400+(r+.5)*e,e/2)?1:-1}return v[i]>0},b=new Float32Array(Ea),x=new Float32Array(Ea),S=new Float32Array(Ea),C=new Uint32Array(Ea),w=new Float32Array(Ea),T=new Int8Array(Ea*2),E=J-Da,D=0;for(let n=0;n<l&&D<Ea;n++){let r=-J+n*u;if(!(Math.abs(r+u/2)>E))for(let i=0;i<l&&D<Ea;i++){let o=t.data[n*l+i]/255;if(o<.18)continue;let s=-J+i*u;if(Math.abs(s+u/2)>E)continue;let m=h(i,n),_=h(i+1,n),v=h(i,n+1),O=h(i+1,n+1),k=(_+O-m-v)/(2*u),A=(v+O-m-_)/(2*u),j=k*k+A*A;if(j>1.64)continue;let M=(m+_+v+O)/4,N=qn(s,r,o,M)*d-p[n*l+i];if(N<=0)continue;let P=Math.floor(N);if(c()<N-P&&P++,!P)continue;let F=Jn(180/Math.PI*Math.atan(Math.sqrt(j))),ee=Yn(M),I=Xn(s,r),L=Math.ceil(Math.sqrt(P)),R=Math.abs(f(s+u/2,r+u/2)-M)>ja,z=Math.sqrt(j),B=Math.max(-127,Math.min(127,Math.round(k*Ma))),te=Math.max(-127,Math.min(127,Math.round(A*Ma))),V=y(i,n)||g(s+u/2,r+u/2,u/2);for(let t=0;t<P&&D<Ea;t++){let n=(t%L+c())/L,i=(Math.floor(t/L)+c())/L,o=s+n*u,l=r+i*u,d=c(),p=c(),h=c(),g=c();if(!V&&!a(o,l,3.6))continue;let y=Kn(d),{rMax:E,trunk:k}=fa[y],A=Zn(y,p,ee,I),j=Qn(y,A,h,E),M=Math.max(Math.abs(o),Math.abs(l))>J-Oa,N=R?f(o,l):(m*(1-n)+_*n)*(1-i)+(v*(1-n)+O*n)*i,P=M?e.sampleHeight(o,l):N,ne=$n(A,j,F,z,E,k);b[D]=o,S[D]=l,x[D]=P-ne,w[D]=P,T[D*2]=B,T[D*2+1]=te,C[D]=Vn(A,j,y,Math.floor(g*64),0),D++}}}let O=La(D,b,x,S,C,w,T,c);return O.placeMs=Math.round(performance.now()-s),O}var za=16,Ba=9.8,Va=1.5,Ha=.01,Ua=wa*16/2,Wa=9.81,Ga=9,Ka=.3,qa=.022,Ja=.95,Ya=.73,Xa=class{constructor(){this.ground=null,this.stride=1,this.treeCount=0,this.plainTrees=0,this.stand=null,this.far=null,this.objects=[],this._tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}setTrees(e,t,n){this.ground=e,this.treeCount=t,this.plainTrees=t,this.stride=n}setStand(e){this.stand=e,this.treeCount=this.plainTrees+(e?e.count:0)}setFar(e){this.far=e}get length(){return this.treeCount+this.objects.length}push(...e){return this.objects.push(...e),this.length}readTree(e,t=this._tree){if(e>=this.plainTrees){let n=(e-this.plainTrees)*4,r=Hn(this.stand.words[n+3]);return t.x=this.stand.floats[n],t.y=this.stand.floats[n+1],t.z=this.stand.floats[n+2],t.r=Math.min(Ja,Ka+r*qa),t.h=r*Ya,t}let n=e*this.stride,r=this.ground;return t.x=r[n],t.y=r[n+1],t.z=r[n+2],t.r=.75*(r[n+6]/3.15),t.h=10.5*(r[n+7]/12.6),t}at(e){if(e<this.treeCount)return this.readTree(e);let t=e-this.treeCount;return t<this.objects.length?this.objects[t]:this.far.read(t-this.objects.length)}some(e){for(let t=0;t<this.length;t=t+1===this.plainTrees?this.treeCount:t+1)if(e(this.at(t)))return!0;return!1}filter(e){let t=[];for(let n=0;n<this.length;n=n+1===this.plainTrees?this.treeCount:n+1){let r=this.at(n);e(r)&&t.push(n<this.treeCount?{...r}:r)}return t}touches(e,t,n){let r=r=>Math.hypot(e-r.x,t-r.z)<r.r+n;if(this.some(r)||this.far&&this.far.touches(e,t,n))return!0;if(!this.stand)return!1;let i=n+Ja,a=e=>Math.floor((e+Ua)*.0625),o=Math.max(0,a(e-i)),s=Math.min(wa-1,a(e+i)),c=Math.max(0,a(t-i)),l=Math.min(wa-1,a(t+i));for(let e=c;e<=l;e++)for(let t=o;t<=s;t++){let n=Ia(t,e),i=this.stand.cellStart[n+1];for(let e=this.stand.cellStart[n];e<i;e++)if(r(this.readTree(this.plainTrees+e)))return!0}return!1}},Za=class{constructor(e){let t=e;t instanceof Xa||(t=new Xa,t.objects=e),this.list=t,this.treeCount=t.treeCount,this.plainTrees=t.plainTrees,this.stand=t.stand,this._rangeStart=new Uint32Array(Ga),this._rangeEnd=new Uint32Array(Ga),this._rangeN=0,this._range=0,this._standAt=0,this._farBase=0,this._farScan=t.far?new Int32Array(512):null,this._farN=0,this._farAt=0;let n=t.length,r=e=>{for(let t=0;t<this.plainTrees;t++)e(t);for(let t=this.treeCount;t<n;t++)e(t)},i=e=>(e.kind===`tree`?Math.max(Ba,e.r+Va):e.r+Va)+Ha,a=1/0,o=1/0,s=-1/0,c=-1/0;r(e=>{let n=t.at(e),r=i(n);n.x-r<a&&(a=n.x-r),n.x+r>s&&(s=n.x+r),n.z-r<o&&(o=n.z-r),n.z+r>c&&(c=n.z+r)}),this.originX=n?a:0,this.originZ=n?o:0,this.invCell=1/za,this.nx=n?Math.floor((s-a)*this.invCell)+1:0,this.nz=n?Math.floor((c-o)*this.invCell)+1:0;let l=new Uint32Array(this.nx*this.nz+1),u=(e,t)=>{let n=i(e),r=Math.floor((e.x-n-this.originX)*this.invCell),a=Math.min(this.nx-1,Math.floor((e.x+n-this.originX)*this.invCell)),o=Math.floor((e.z-n-this.originZ)*this.invCell),s=Math.min(this.nz-1,Math.floor((e.z+n-this.originZ)*this.invCell));for(let e=Math.max(0,o);e<=s;e++)for(let n=Math.max(0,r);n<=a;n++)t(e*this.nx+n)};r(e=>u(t.at(e),e=>{l[e+1]++}));for(let e=0;e<this.nx*this.nz;e++)l[e+1]+=l[e];let d=new Int32Array(l[this.nx*this.nz]),f=l.slice();r(e=>u(t.at(e),t=>{d[f[t]++]=e})),this.cellStart=l,this.items=d,this._cursor=0,this._end=0,this._farBase=n}seek(e,t,n=-1){this._seekStand(e,t,n),this._seekFar(e,t,n);let r=Math.floor((e-this.originX)*this.invCell),i=Math.floor((t-this.originZ)*this.invCell);if(!(r>=0&&r<this.nx&&i>=0&&i<this.nz)){this._cursor=0,this._end=0;return}let a=i*this.nx+r,o=this.cellStart[a+1],s=this.cellStart[a],c=o;for(;s<c;){let e=s+c>>>1;this.items[e]<=n?s=e+1:c=e}this._cursor=s,this._end=o}_seekFar(e,t,n){this._farN=0,this._farAt=0,this._farScan&&n!==this.treeCount-1&&(this._farN=this.list.far.seek(e,t,Wa,n-this._farBase,this._farScan))}_seekStand(e,t,n){if(this._rangeN=0,this._range=0,!this.stand||n>=this.treeCount-1)return;let r=Math.max(0,n+1-this.plainTrees),i=1/16,a=Math.max(0,Math.floor((e-Wa+Ua)*i)),o=Math.min(wa-1,Math.floor((e+Wa+Ua)*i)),s=Math.max(0,Math.floor((t-Wa+Ua)*i)),c=Math.min(wa-1,Math.floor((t+Wa+Ua)*i)),l=this.stand.cellStart,u=this._rangeStart,d=this._rangeEnd;for(let e=s;e<=c;e++)for(let t=a;t<=o;t++){let n=Ia(t,e),i=Math.max(l[n],r),a=l[n+1];if(i>=a)continue;let o=this._rangeN++;for(;o>0&&u[o-1]>i;)u[o]=u[o-1],d[o]=d[o-1],o--;u[o]=i,d[o]=a}this._rangeN&&(this._standAt=u[0])}next(){if(this._cursor<this._end&&this.items[this._cursor]<this.plainTrees)return this.items[this._cursor++];for(;this._range<this._rangeN;){if(this._standAt<this._rangeEnd[this._range])return this.plainTrees+this._standAt++;++this._range<this._rangeN&&(this._standAt=this._rangeStart[this._range])}return this._cursor<this._end?this.items[this._cursor++]:this._farAt<this._farN?this._farBase+this._farScan[this._farAt++]:-1}at(e){return e>=this._farBase?this.list.far.read(e-this._farBase):this.list.at(e)}},Qa=20261123,$a=48e3,eo=1.7,to=.45,no=6.5,ro=.45,io=.095,ao=2.6,oo=1.4,so=.42,co=[-1,-.5,.5,1],lo=[1.35,.8,0,.8,1.35],uo=8,fo=[[4,.42],[0,.16],[1,.13],[3,.05],[2,.06]],po=[[0,.48],[1,.36],[4,.16]],mo=[[4,.58],[2,.22],[3,.2]],ho=[[.7,1.35],[.6,1.5],[.72,1.28],[.7,1.3],[.75,1.25]];function go(e,t){let n=0;for(let[r,i]of e)if(n+=i,t<n)return r;return-1}function _o({terrainData:e,pistes:t,isClear:n,ground:r,stride:i,count:a,edge:o}){let s=ji(Qa),c=new Float32Array($a*7),l=new Uint8Array($a),u=0,d=(e,t,r,i,a)=>{if(!n(t,r,to))return!1;if(e===2){let e=Math.cos(i)*ao*a,o=Math.sin(i)*ao*a;for(let i of co)if(!n(t+e*i,r-o*i,to))return!1;return!0}let o=lo[e]*a;for(let e=0;e<uo;e++){let i=e/uo*Math.PI*2;if(!n(t+Math.cos(i)*o,r+Math.sin(i)*o,to))return!1}return!0},f=(t,n,r,i)=>{if(u>=$a||t<0)return;let[a,o]=ho[t],f=a+s()*(o-a);if(!d(t,n,r,i,f))return;let p=e.sampleHeight(n,r),m=0;if(t===2){let t=ao*f,a=Math.cos(i),o=Math.sin(i),s=e.sampleHeight(n+a*t,r-o*t)-e.sampleHeight(n-a*t,r+o*t);m=Math.max(-.42,Math.min(so,Math.atan2(s,2*t)))}let h=u*7;c[h]=n,c[h+1]=p,c[h+2]=r,c[h+3]=i,c[h+4]=f,c[h+5]=m,c[h+6]=s(),l[u++]=t};for(let e of t){if(!Br(e))continue;let t=0;for(let n=0;n+1<e.points.length;n++){let[r,i]=e.points[n],[a,o]=e.points[n+1],c=Math.hypot(a-r,o-i);if(c<.001)continue;let l=(a-r)/c,u=(o-i)/c,d=Math.atan2(-u,l);for(let e=t;e<c;e+=eo)for(let t of[-1,1]){let n=go(fo,s()),a=s(),o=2.4+(n===2?oo:0)+a*a*no,c=(s()-.5)*eo;f(n,r+l*(e+c)-u*t*o,i+u*(e+c)+l*t*o,n===2?d+(s()-.5)*.7:s()*Math.PI*2)}t=Math.max(0,t+Math.ceil((c-t)/eo)*eo-c)}}let p=(e,t,n,i)=>{let a=s()*Math.PI*2,o=n+s()*(i-n);f(t,r[e]+Math.cos(a)*o,r[e+2]+Math.sin(a)*o,s()*Math.PI*2)};for(let e=0;e<a;e++){let t=e*i,n=s();o[e]>ro&&n<io?p(t,go(po,s()),2.2,6.5):n>.973&&p(t,go(mo,s()),1.2,5)}return{count:u,data:c.slice(0,u*7),types:l.slice(0,u)}}var vo=5.6,yo=10,bo=34,xo=3.6,So=3,Co=8,wo=.5,To=64,Eo=2,Do=q.localLandmarks?[[-635.33,-567.75]]:[],Oo=.02;function ko(e){return e.map(e=>({x:e.x,z:e.z,kx:e.kx,kz:e.kz,from:-(vo*e.sc+yo),to:bo,half:xo*e.sc+So}))}function Ao(e){let t=Math.ceil(2*J/To),n=e=>Math.min(t-1,Math.max(0,Math.floor((e+J)/To))),r=new Uint8Array(t*t);for(let i of e){let e=Math.hypot(Math.max(-i.from,i.to),i.half)+Co;for(let a=n(i.z-e);a<=n(i.z+e);a++)for(let o=n(i.x-e);o<=n(i.x+e);o++)r[a*t+o]=1}return(i,a,o)=>{if(!r[n(a)*t+n(i)])return!1;for(let t of e){let e=i-t.x,n=a-t.z,r=e*t.kx+n*t.kz,s=Math.abs(n*t.kx-e*t.kz),c=Math.max(t.from-r,r-t.to,0),l=Math.max(s-t.half,0);if(c*c+l*l<o*o)return!0}return!1}}function jo(e,t,n,r){let i=n[0]*t;for(let a=0;a<n.length;a++){let o=(n[a]+1)*t,s=(a+1<n.length?n[a+1]:r)*t;e.copyWithin(i,o,s),i+=s-o}return e.slice(0,i)}function Mo(e,t){let{floats:n,words:r,count:i}=e,a=[];for(let e=0;e<i;e++){let i=e*4;t(n[i],n[i+2],(r[i+3]>>>9&127)/16)&&a.push(e)}if(!a.length)return e;let o=jo(n,4,a,i),s=e.cellStart.slice(),c=0;for(let e=0;e<=wa*wa;e++){for(;c<a.length&&a[c]<s[e];)c++;s[e]-=c}return{...e,count:i-a.length,floats:o,words:new Uint32Array(o.buffer),cellStart:s,grounds:jo(e.grounds,1,a,i),slopes:jo(e.slopes,2,a,i)}}function No(e,t){let n=[];for(let r=0;r<e.count;r++){let i=r*7;t(e.data[i],e.data[i+2],wo)&&n.push(r)}return n.length?{count:e.count-n.length,data:jo(e.data,7,n,e.count),types:jo(e.types,1,n,e.count)}:e}function Po(e,t,n){let{count:r,ground:i}=e,a=[];for(let e=0;e<r;e++){let r=e*t;n(i[r],i[r+2],i[r+6])&&a.push(e)}if(!a.length)return e;let o=new Set(a),s=0,c=new Int32Array(r);for(let e=0;e<r;e++)o.has(e)&&s++,c[e]=s;return{...e,count:r-a.length,matrices:jo(e.matrices,16,a,r),tints:jo(e.tints,1,a,r),ground:jo(i,t,a,r),looks:jo(e.looks,1,a,r),heroTrees:e.heroTrees.filter(e=>!o.has(e.index)).map(e=>({...e,index:e.index-c[e.index]}))}}function Fo(e,t,n){return Po({...e,stand:e.stand?Mo(e.stand,n):null,understory:No(e.understory,n)},t,n)}function Io(e,t,n){let r=[];for(let e of n)for(let t=0;t+1<e.points.length;t++){let n=e.points[t],i=e.points[t+1],a=Math.hypot(i.x-n.x,i.z-n.z);a>1e-6&&r.push({x:n.x,z:n.z,kx:(i.x-n.x)/a,kz:(i.z-n.z)/a,from:0,to:a,half:0})}let i=Ao(r),a=ka+Eo;return Po(e.stand?{...e,stand:Mo(e.stand,(e,t)=>i(e,t,a))}:e,t,(e,t)=>Do.some(([n,r])=>Math.hypot(e-n,t-r)<Oo))}var Lo=2048,Ro=384,zo=64,Bo=24e3,Vo=12,Ho=2304,Uo=20,Wo=4096,Go=140,Ko=.55,qo=420,Jo=520,Yo=760,Xo=350,Zo=1.5,Qo=256*Math.SQRT1_2,$o=350,es=1700,ts=250,ns=180,rs=e=>e*e*(3-2*e);function is(e,t,n){let r=t/Math.max(e,1),i=Math.min(1,r*Math.sqrt(r)),a=Math.min(1,Math.max(0,(e-$o)/550));return i*(1+(n-1)*rs(a))}var as=class{constructor(e){this.size=e,this.used=0,this.starts=[0],this.ends=[e]}alloc(e){for(let t=0;t<this.starts.length;t++){if(this.ends[t]-this.starts[t]<e)continue;let n=this.starts[t];return this.starts[t]+=e,this.starts[t]===this.ends[t]&&(this.starts.splice(t,1),this.ends.splice(t,1)),this.used+=e,n}return-1}free(e,t){let n=0,r=this.starts.length;for(;n<r;){let t=n+r>>1;this.starts[t]<e?n=t+1:r=t}let i=n>0&&this.ends[n-1]===e,a=n<this.starts.length&&this.starts[n]===e+t;i&&a?(this.ends[n-1]=this.ends[n],this.starts.splice(n,1),this.ends.splice(n,1)):i?this.ends[n-1]=e+t:a?this.starts[n]=e:(this.starts.splice(n,0,e),this.ends.splice(n,0,e+t)),this.used-=t}},os=class{constructor({terrainData:e,rMax:t,trunk:n}){this.terrainData=e,this.rMax=t,this.trunk=n,this.tiles=[],this.byKey=new Map,this.occupied=null,this.worker=null,this.mainPlanter=null,this.jumpPlanter=null,this.inFlight=0,this.queue=new Float64Array(Wo),this.queueMasks=new Uint8Array(er*er),this.queueN=0,this.queueAt=0,this.uploads=[],this.uploadAt=0,this.gl=null,this.texture=new ae,this.pool=null,this.rows=0,this.scanFrames=Uo,this.scan={x:1/0,z:1/0},this.last={x:0,z:0,t:0,speed:0},this.changed=!1,this.started=!1,this.stats={tiles:0,trees:0,poolShare:0,planted:0,planMs:0,waiting:0}}setJumpPlanter(e){this.jumpPlanter=e}prepare(e,t){if(this.gl)return;let n=e.getContext();this.gl=n,this.renderer=e,this.rows=t?zo:Ro,this.pool=new as(this.rows*Lo),this._createTexture(),e.domElement.addEventListener(`webglcontextrestored`,()=>{this._createTexture(),this._forgetAll()}),setTimeout(()=>this._start(),0)}_createTexture(){let{gl:e,renderer:t}=this,n=e.createTexture();t.state.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32UI,Lo,this.rows),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let r=t.properties.get(this.texture);r.__webglTexture=n,r.__webglInit=!0}_forgetAll(){for(let e of this.tiles)e.layers.fill(null);this.tiles.length=0,this.byKey.clear(),this.uploads.length=0,this.uploadAt=0,this.pool=new as(this.rows*Lo),this.scanFrames=Uo,this.changed=!0}_start(){if(this.started)return;this.started=!0;let{terrainData:e,rMax:t,trunk:n}=this,r=e.hasSatellite?e.textures.satOuter.image:null;if(!r)return;let i={width:r.width,elevSize:e.outerSize,rMax:t,trunk:n};try{let t=new Worker(new URL(new URL(`far_worker-CWpwZwTG.js`,import.meta.url).href,``+import.meta.url),{type:`module`});t.onmessage=({data:e})=>this._onWorker(e),t.onerror=e=>{console.warn(`Far forest worker failed, planting on the main thread`,e.message),t.terminate(),this.worker=null,this.inFlight=0;for(let e of this.tiles)e.pending=0;this._startOnMain(r,i)};let n=r.data.slice(),a=e.outerElev.slice();t.postMessage({type:`init`,...i,cover:n,elev:a},[n.buffer,a.buffer]),this.worker=t}catch(e){console.warn(`Far forest worker unavailable, planting on the main thread`,e),this._startOnMain(r,i)}}_startOnMain(e,t){let n=mr(e.data,e.width);this.mainPlanter=new gr({...t,cover:n,stride:1,elev:this.terrainData.outerElev}),this.occupied=hr(n,e.width),this.scanFrames=Uo}_onWorker(e){if(e.type===`ready`){this.occupied=e.occupied,this.scanFrames=Uo;return}this.inFlight--,this.stats.planMs+=e.ms;let t=this.byKey.get(e.key);t&&this._receive(t,e.layers),this._pump()}_receive(e,t){for(let n of t){e.pending&=~(1<<n.layer),this.stats.planted+=n.n;let t=e.layers[n.layer];if(t){t.words=n.records,t.floats=new Float32Array(n.records.buffer),t.grounds=n.grounds,t.slopes=n.slopes;continue}if(n.n===0){e.layers[n.layer]={start:0,n:0,ready:!0,words:n.records,floats:null,grounds:n.grounds,slopes:n.slopes};continue}let r=this._allocate(n.n,e,n.layer);if(r<0)continue;let i={start:r,n:n.n,ready:!1,words:n.records,floats:new Float32Array(n.records.buffer),grounds:n.grounds,slopes:n.slopes};e.layers[n.layer]=i,e.y0=Math.min(e.y0,n.y0),e.y1=Math.max(e.y1,n.y1),this.uploads.push({tile:e,layer:i})}}_allocate(e,t,n){let r=this.pool.alloc(e),i=this._score(t.d,n);for(let t=0;r<0&&t<16;t++){let t=null,n=-1,a=i;for(let e of this.tiles)for(let r=0;r<7;r++){let i=e.layers[r];if(!i||!i.n)continue;let o=this._score(e.d,r);o>a&&(t=e,n=r,a=o)}if(!t)return-1;this._dropLayer(t,n),r=this.pool.alloc(e)}return r}_score(e,t){return e+(6-t)*Xo}_dropLayer(e,t){let n=e.layers[t];n&&(n.n&&this.pool.free(n.start,n.n),n.n=0,n.ready=!1,e.layers[t]=null,this.changed=!0)}_tile(e,t,n){let r=this.byKey.get(n);return r||(r={key:n,tx:e,tz:t,x:-Y+(e+.5)*256,z:-Y+(t+.5)*256,y0:1/0,y1:-1/0,d:0,pending:0,layers:Array(7).fill(null)},this.byKey.set(n,r),this.tiles.push(r)),r}_scan(e,t,n,r,i){let{occupied:a}=this,o=Go+Math.min(n,es)*Ko,s=r.farEnd+r.farFade+o,c=e=>Math.floor((e+Y)/256),l=Math.max(0,c(e-s)),u=Math.min(er-1,c(e+s)),d=Math.max(0,c(t-s)),f=Math.min(er-1,c(t+s)),p=0;for(let n=this.tiles.length-1;n>=0;n--){let a=this.tiles[n],c=a.x-e,l=a.z-t;a.d=Math.max(0,Math.sqrt(c*c+l*l)-Qo);let u=is(Math.max(0,a.d-o-qo),r.keepR,i),d=!1;for(let e=0;e<7;e++){let t=a.layers[e];t&&(a.d>s+qo||u*256<=ur(e)?this._dropLayer(a,e):(d=!0,a.d>Yo&&t.ready&&t.floats&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)))}!d&&!a.pending&&(this.byKey.delete(a.key),this.tiles[n]=this.tiles[this.tiles.length-1],this.tiles.pop())}for(let n=d;n<=f;n++){let c=-Y+(n+.5)*256;for(let d=l;d<=u;d++){let l=n*er+d;if(this.queueMasks[l]=0,!a[l])continue;let u=-Y+(d+.5)*256;if(Math.max(Math.abs(u),Math.abs(c))+128<6375)continue;let f=Math.max(0,Math.sqrt((u-e)*(u-e)+(c-t)*(c-t))-Qo);if(f>s)continue;let m=is(Math.max(0,f-o),r.keepR,i),h=this.byKey.get(l),g=f<Jo+o,_=0,v=1/0;for(let e=6;e>=0&&!(m*256<=ur(e));e--){if(h&&h.pending&1<<e)continue;let t=h&&h.layers[e];(!t||g&&!t.words)&&(_|=1<<e,v=Math.min(v,this._score(f,e)))}!_||p>=Wo||(this.queueMasks[l]=_,this.queue[p++]=Math.floor(v+4096)*67108864+l)}}this.queue.subarray(0,p).sort(),this.queueN=p,this.queueAt=0}_next(){for(;this.queueAt<this.queueN;){let e=this.queue[this.queueAt++]%67108864,t=this.queueMasks[e];if(!t)continue;this.queueMasks[e]=0;let n=Math.floor(e/er),r=e-n*er,i=this._tile(r,n,e);i.d=Math.max(0,Math.hypot(i.x-this.last.x,i.z-this.last.z)-Qo);let a=[];for(let e=6;e>=0;e--)!(t&1<<e)||i.pending&1<<e||(i.pending|=1<<e,a.push(e));if(a.length)return{tile:i,layers:a}}return null}_pump(){if(this.worker)for(;this.inFlight<Vo;){let e=this._next();if(!e)return;this.inFlight++,this.worker.postMessage({type:`plant`,key:e.tile.key,tx:e.tile.tx,tz:e.tile.tz,layers:e.layers})}}_plantOnMain(){let e=performance.now();for(;performance.now()-e<Zo;){let e=this._next();if(!e)return;this._receive(e.tile,e.layers.map(t=>this.mainPlanter.plantTileLayer(e.tile.tx,e.tile.tz,t)))}}_bindForUpload(){let{gl:e,renderer:t}=this;t.state.bindTexture(e.TEXTURE_2D,t.properties.get(this.texture).__webglTexture),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4)}_uploadLayer(e,t){let{gl:n}=this,r=t.start,i=0,a=t.n;for(;a>0;){let e=r%Lo,o=Math.min(a,Lo-e);n.texSubImage2D(n.TEXTURE_2D,0,e,Math.floor(r/Lo),o,1,n.RGBA_INTEGER,n.UNSIGNED_INT,t.words,i*4),r+=o,i+=o,a-=o}t.ready=!0,this.changed=!0,e.d>=Jo&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)}_upload(){if(this.uploadAt>=this.uploads.length)return;this._bindForUpload();let e=Bo;for(;this.uploadAt<this.uploads.length&&e>0;){let{tile:t,layer:n}=this.uploads[this.uploadAt++];n.n&&!n.ready&&(this._uploadLayer(t,n),e-=n.n)}this.uploadAt>=this.uploads.length&&(this.uploads.length=0,this.uploadAt=0)}_plantAround(e,t){if(!this.jumpPlanter)return;let n=e=>Math.max(0,Math.min(er-1,Math.floor((e+Y)/256))),r=n(e+ns),i=n(t+ns);this._bindForUpload();for(let a=n(t-ns);a<=i;a++)for(let i=n(e-ns);i<=r;i++){let n=a*er+i,r=-Y+(i+.5)*256,o=-Y+(a+.5)*256;if(!this.occupied[n]||Math.max(Math.abs(r),Math.abs(o))+128<6375)continue;let s=this._tile(i,a,n);s.d=Math.max(0,Math.sqrt((s.x-e)**2+(s.z-t)**2)-Qo);let c=[];for(let e=6;e>=0;e--){let t=s.layers[e];t&&t.words||c.push(this.jumpPlanter.plantTileLayer(i,a,e))}let l=this.uploads.length;this._receive(s,c);for(let e=l;e<this.uploads.length;e++)this._uploadLayer(s,this.uploads[e].layer)}}update(e,t,n,r){if(!this.gl||!this.occupied)return;let i=performance.now(),a=this.last,o=Math.max(1,i-a.t)/1e3,s=Math.hypot(e-a.x,t-a.z);s>ts&&this._plantAround(e,t);let c=s/o>es*1.5?a.speed:s/o;a.speed+=(c-a.speed)*Math.min(1,o*4),a.x=e,a.z=t,a.t=i;let l=e-this.scan.x,u=t-this.scan.z;(l*l+u*u>=Ho||++this.scanFrames>=Uo)&&(this.scan.x=e,this.scan.z=t,this.scanFrames=0,this._scan(e,t,a.speed,n,r)),this.worker?this._pump():this.mainPlanter&&this._plantOnMain(),this._upload();let d=this.stats;d.tiles=this.tiles.length,d.trees=this.pool.used,d.poolShare=+(this.pool.used/this.pool.size).toFixed(3),d.waiting=this.queueN-this.queueAt+this.inFlight}},ss=9,cs=2.399963,ls=e=>({ox:0,oz:0,rise:0,droop:0,tipUp:.03,sag:.34,hang:.2,aoBase:.32,aoTip:1,snow:0,sprig:.6,...e});function us(e,t,{count:n,radius:r,height:i,ao:a,size:o}){for(let s=0;s<n;s++){let c=.04+(s+.5)/n*.92,l=Math.sqrt(1-c*c),u=s*cs+t()*.4,d=Math.cos(u),f=Math.sin(u),p=[d*l,c,f*l],m=[d*c,-l,f*c],h=o*(.86+t()*.3);Yi(e,[d*l*r-m[0]*h*.42,c*i+.12-m[1]*h*.42,f*l*r-m[2]*h*.42],m,p,h,t()<.5?0:1,a*(.85+t()*.15),.05)}}function ds(){let e=ji(8101),t=new Ni(ss);us(t,e,{count:14,radius:.44,height:.48,ao:.6,size:.42}),us(t,e,{count:34,radius:.9,height:.76,ao:.92,size:.46});for(let n=0;n<3;n++){let r=n*cs+e();ta(t,ls({y:.8-e()*.1,ox:Math.cos(r)*.08,oz:Math.sin(r)*.08,dx:Math.cos(r),dz:Math.sin(r),len:.62,w:.46,snow:.05,droop:.2}),e)}return t.build()}function fs(){let e=ji(8209),t=new Ni(ss);Pi(t,[0,-.1,0],[0,1.66,0],{r0:.04,r1:.006,sides:4,type:0,ao:.5});let n=e()*Math.PI*2;for(let r=0;r<6;r++){let i=r/5;n+=cs;let a=i>.7?4:5;for(let r=0;r<a;r++){let o=n+r/a*Math.PI*2+(e()-.5)*.5,s=Math.cos(o),c=Math.sin(o),l=.22+e()*.1,u=Math.hypot(1,l);Yi(t,[s*.02,.14+i*1.32,c*.02],[s/u,-l/u,c/u],[-.25*s,1,-.25*c],(.66-i*.42)*(.88+e()*.26),e()<.5?0:1,.8+i*.2,.2)}}return Yi(t,[0,1.3,0],[0,1,0],[1,0,.3],.46,1,1,0),t.build()}function ps(){let e=ji(8317),t=new Ni(ss);Pi(t,[-2.6,.12,0],[.2,.13,.05],{r0:.27,r1:.21,sides:10,type:Ai,ao:.62}),Pi(t,[.2,.13,.05],[2.6,.07,-.03],{r0:.21,r1:.15,sides:10,type:Ai,ao:.62,cap:!0}),Pi(t,[-2.59,.12,0],[-2.61,.12,0],{r0:.27,r1:.27,sides:10,type:Ai,ao:.62,cap:!0});for(let n=0;n<4;n++){let r=-1.9+n*1.2+e()*.4,i=n%2?1:-1,a=.32+e()*.42;Pi(t,[r,.2,i*.16],[r+a*.45,.28+e()*.2,i*(.2+a)],{r0:.045,r1:.012,sides:3,type:Ai,ao:.55})}return ta(t,ls({y:.38,ox:-2.3,dx:1,dz:0,len:4.5,w:.62,snow:.075,rise:-.15}),e),t.build()}function ms(){let e=ji(8423),t=new Ni(ss);Pi(t,[0,-.22,0],[.03,.46,.02],{r0:.42,r1:.29,sides:8,type:0,ao:.5,cap:!0});for(let n=0;n<5;n++){let r=n/5*Math.PI*2+e()*.5,i=Math.cos(r),a=Math.sin(r);Pi(t,[i*.26,.1,a*.26],[i*(.62+e()*.26),-.14,a*(.62+e()*.26)],{r0:.11,r1:.03,sides:4,type:0,ao:.46})}return ta(t,ls({y:.49,ox:-.22,dx:1,dz:.1,len:.46,w:.46,snow:.05}),e),t.build()}function hs(){let e=ji(8527),t=new Ni(ss);for(let n=0;n<9;n++){let n=(e()-.5)*2.2,r=(e()-.5)*2.2,i=e()*Math.PI*2,a=.16+e()*e()*.52;Pi(t,[n,.02,r],[n+Math.cos(i)*a,.015+e()*.04,r+Math.sin(i)*a],{r0:.012+e()*.014,r1:.005,sides:3,type:Ai,ao:.86+e()*.14})}for(let n=0;n<4;n++){let n=(e()-.5)*2,r=(e()-.5)*2,i=e()*Math.PI*2,a=Math.cos(i)*.05,o=Math.sin(i)*.05,s=[n+a,.05,r+o];Pi(t,[n,.04,r],s,{r0:.01,r1:.03,sides:4,type:0,ao:.82}),Pi(t,s,[n+a*2.6,.05,r+o*2.6],{r0:.03,r1:.004,sides:4,type:0,ao:.9})}return t.build()}function gs(){return[ds(),fs(),ps(),ms(),hs()]}var _s=32,vs=3,ys=16,bs=.995,xs=18,Ss=[100,95,135,110,72],Cs=[1.5,1.8,3.2,1,1.9],ws=[900,700,260,240,1100],Ts=class{constructor(e,t,n,r){this.capacity=n,this.triangles=e.index.count/3,this.matrixSlots=[],this.instSlots=[];for(let e=0;e<vs;e++){let e=new _t(new Float32Array(n*16),16),t=new _t(new Float32Array(n*3),3);e.setUsage(Ne),t.setUsage(Ne),this.matrixSlots.push(e),this.instSlots.push(t)}this.slot=0,this.n=0,this.geometry=e,this.mesh=new Ae(e,t,n),this.mesh.instanceMatrix=this.matrixSlots[0],e.setAttribute(`aInst`,this.instSlots[0]),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,r.add(this.mesh)}begin(){this.n=0;let e=(this.slot+1)%vs;this.m=this.matrixSlots[e].array,this.a=this.instSlots[e].array}push(e,t,n,r,i,a,o,s){if(this.n>=this.capacity)return;let c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),d=Math.sin(a),f=this.n*16,p=this.m;p[f]=c*u*i,p[f+1]=d*i,p[f+2]=-l*u*i,p[f+3]=0,p[f+4]=-c*d*i,p[f+5]=u*i,p[f+6]=l*d*i,p[f+7]=0,p[f+8]=l*i,p[f+9]=0,p[f+10]=c*i,p[f+11]=0,p[f+12]=e,p[f+13]=t,p[f+14]=n,p[f+15]=1;let m=this.n*3;this.a[m]=o,this.a[m+1]=s,this.a[m+2]=0,this.n++}end(){this.slot=(this.slot+1)%vs;let e=this.matrixSlots[this.slot],t=this.instSlots[this.slot];return this.n>0&&(e.clearUpdateRanges(),e.addUpdateRange(0,this.n*16),e.needsUpdate=!0,t.clearUpdateRanges(),t.addUpdateRange(0,this.n*3),t.needsUpdate=!0),this.mesh.instanceMatrix=e,this.geometry.attributes.aInst=t,this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n*this.triangles}};function Es({records:e,material:t,coreHalf:n}){let r=new He,i={total:e.count,drawn:0,triangles:0},a=gs().map((e,n)=>new Ts(e,t,ws[n],r)),o=Math.ceil(2*n/_s),s=e=>Math.max(0,Math.min(o-1,Math.floor((e+n)/_s))),c=new Int32Array(o*o+1),l=new Int32Array(e.count);for(let t=0;t<e.count;t++){let n=t*7;l[t]=s(e.data[n+2])*o+s(e.data[n]),c[l[t]+1]++}for(let e=1;e<c.length;e++)c[e]+=c[e-1];let u=c.slice(),f=new Float32Array(e.data.length),p=new Uint8Array(e.count);for(let t=0;t<e.count;t++){let n=u[l[t]]++;f.set(e.data.subarray(t*7,(t+1)*7),n*7),p[n]=e.types[t]}let m=Math.max(...Ss),h=new d,g=new zt,_=new Se,v={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},y=!1;function b(e,t,n,r){h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g.setFromProjectionMatrix(h);for(let e of a)e.begin();let l=s(t-m),u=s(t+m),d=s(r-m),v=s(r+m);for(let e=d;e<=v;e++)for(let i=l;i<=u;i++){let s=c[e*o+i+1];for(let l=c[e*o+i];l<s;l++){let e=l*7,i=p[l],o=f[e]-t,s=f[e+1]-n,c=f[e+2]-r,u=Ss[i],d=o*o+s*s+c*c;if(d>u*u||(_.center.set(f[e],f[e+1],f[e+2]),_.radius=Cs[i]*f[e+4]+6,!g.intersectsSphere(_)))continue;let m=Math.min(1,(u-Math.sqrt(d))/xs);a[i].push(f[e],f[e+1],f[e+2],f[e+3],f[e+4],f[e+5],f[e+6],Math.max(m,.001))}}let y=0,b=0;for(let e of a)b+=e.end(),y+=e.n;i.drawn=y,i.triangles=b}function x(e){let t=en();if(r.visible=!t,t){y=!0;return}let n=e.matrixWorld.elements,i=n[12],a=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=i-v.x,d=a-v.y,f=o-v.z;u*u+d*d+f*f<ys&&s*v.fx+c*v.fy+l*v.fz>bs&&!y||(y=!1,Object.assign(v,{x:i,y:a,z:o,fx:s,fy:c,fz:l}),b(e,i,a,o))}return{group:r,stats:i,update:x}}var Ds=2.72,Os=.54,ks=q.plainStructures?.stopRangeM??[7,15],As=q.plainStructures?.stopRangeM??[7,16],js=36,Ms=.24,Ns=.62,Ps=1.6,Fs=1.8,Is=2.6,Ls=.16,Rs=3.2,zs=.6,Bs=.65,Vs=5,Hs=2.75,Us=.8,Ws=5.5,Gs=11,Ks=8,qs=2,Js=4,{clamp:Ys}=m,Xs=e=>e*e*(3-2*e),Zs=(e,t,n)=>Xs(Ys((e-t)/(n-t),0,1)),Qs=(e,t)=>(e%t+t)%t,$s=e=>Math.atan2(Math.sin(e),Math.cos(e)),ec=(e,t)=>Math.atan2(e,-t);function tc(e){let t=new Ee(e.map(e=>new G(e.x,0,e.z)),!1,`centripetal`),n=t.getSpacedPoints(Math.max(16,Math.ceil(t.getLength()/1.5))),r=t.getLength()/(n.length-1);return{points:n,step:r,length:r*(n.length-1)}}function nc(e,t,n){let r=Ys(t/e.step,0,e.points.length-1.001),i=Math.floor(r),a=e.points[i],o=e.points[i+1],s=r-i;return n.x=a.x+(o.x-a.x)*s,n.z=a.z+(o.z-a.z)*s,n.yaw=ec(o.x-a.x,o.z-a.z),n}function rc(e,t,n){let r=n.x-t.x,i=n.z-t.z,a=Ys(((e.x-t.x)*r+(e.z-t.z)*i)/Math.max(1e-6,r*r+i*i),0,1);return Math.hypot(e.x-(t.x+r*a),e.z-(t.z+i*a))}function ic(e,t,n){let{exit:r}=e,i=Math.sin(r.yaw),a=-Math.cos(r.yaw),o=[{x:n.x,z:n.z},{x:t.p.x+t.dir.x*t.length*.5,z:t.p.z+t.dir.y*t.length*.5},t.end];if(Math.hypot(r.x-t.end.x,r.z-t.end.z)>26){o.push({x:t.end.x+t.dir.x*7,z:t.end.z+t.dir.y*7});let e=Rs+Math.max(t.rise,1)/Ns+5;rc(t.p,t.end,r)<e&&o.push({x:t.p.x-t.f.x*(e+7),z:t.p.z-t.f.y*(e+7)}),o.push({x:r.x-i*10,z:r.z-a*10})}return o.push({x:r.x,z:r.z}),o}function ac({terrainData:e,resort:t,colliders:n}){let r=(t,n,r)=>{let i=new G,a=n,o=1/0;for(let s=n;s<=r;s+=.5){t.loop.at(s,i);let n=i.y-Ds-Os-e.sampleHeight(i.x,i.z);n<o&&(o=n,a=s)}return a},i=(t,n,r)=>{for(let i=1;i<=js;i+=.5)if(r-Ms*i<=e.sampleHeight(t.x+n.x*i,t.z+n.y*i))return i;return js},a=(e,t,r,a,o,s)=>{let c=n.filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<50),l=null,u=1/0;for(let n of[0,.4,-.4,.8,-.8]){let d=Math.cos(n),f=Math.sin(n),p=new Pe(r.x*d-r.y*f,r.x*f+r.y*d);if((o?1:-1)*p.dot(t)>.5)continue;let m=i(e,p,a),h=0;for(let t=1.5;t<=m+8;t+=1.5){let n=e.x+p.x*t,r=e.z+p.y*t;c.some(e=>Math.hypot(e.x-n,e.z-r)<e.r+1.3)&&h++}let g=s?new Pe(s.x-e.x,s.z-e.z).normalize().dot(p):1,_=m+h*30+Math.abs(n)*1.5+(1-g)*5;_<u&&(u=_,l={dir:p,length:m})}return l},o=(t,n,r,i)=>{let o=t.loop.at(n,new G),s=t.loop.at(n+1.2,new G),c=new Pe(s.x-o.x,s.z-o.z).normalize(),l=new Pe(-c.y,c.x),u=l.x*(o.x-r.x)+l.y*(o.z-r.z)>=0?1:-1,d=l.clone().multiplyScalar(u),f=o.y-Ds-Os,p=f-e.sampleHeight(o.x,o.z),{dir:m,length:h}=a(o,c,d,f,i,i?t.exit:null),g=new Pe(-m.y,m.x),_={x:o.x+m.x*h,z:o.z+m.y*h},v=t.seats===1?0:-t.seats*.29+.29;return{s:n,p:o,f:c,dir:m,across:g,outward:d,end:_,length:h,rise:p,deckY:f,stand:{x:o.x+l.x*v+c.x*.12,z:o.z+l.y*v+c.y*.12}}},s=new Map;for(let e of t.lifts){let t=e.loop.upLength;s.set(e,{board:o(e,r(e,ks[0],ks[1]),e.base,!1),unload:o(e,r(e,t-As[1],t-As[0]),e.top,!0)})}return s}function oc(e){let t=[];for(let[n,{board:r,unload:i}]of e){for(let e of[r,i])t.push({x:e.p.x,z:e.p.z,kx:e.dir.x,kz:e.dir.y,from:-4.2,to:e.length+Ks,half:4.2});let{points:e}=tc(ic(n,i,i.stand));for(let n=0;n+Js<e.length;n+=Js){let r=e[n],i=e[n+Js],a=Math.hypot(i.x-r.x,i.z-r.z);a<.001||t.push({x:r.x,z:r.z,kx:(i.x-r.x)/a,kz:(i.z-r.z)/a,from:0,to:a,half:qs})}}return t}function sc({terrainData:e,resort:t,physics:n,colliders:i,markWorldOpaque:a}){let o=a(new r({color:new H(1.62,1.67,1.76),roughness:.84,metalness:0,normalMap:e.textures.snowNormal,normalScale:new Pe(.3,.3)})),s=e=>{let{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,deckY:u,stand:d}=e,f=0,p=(e,t)=>{let r=e-n.x,o=t-n.z,s=r*i.x+o*i.y,l=r*a.x+o*a.y,d=s<=-1?0:s>=1?s:(s+1)*(s+1)/4,p=s<-4.2?-4.2-s:s>c?s-c:0,m=Math.max(0,Math.abs(l)-Rs);f=Math.sqrt(p*p+m*m);let h=f<Ps?f*f/(2*Ps):f-Ps/2,g=Ls*Zs(f,.8,3.2)*Math.sin(e*.53+t*.21)*Math.cos(t*.47-e*.17);return u-Ms*d-Ns*h+g};return{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,profile:p,height:(e,t,n)=>{let r=p(e,t),i=Math.max(.04,Fs*Zs(f,0,Is)),a=r-n;if(a<=-i)return n;if(a>=i)return r;let o=(i-Math.abs(a))/i;return Math.max(n,r)+o*o*i/4},stand:d,yaw:ec(r.x,r.y)}},c=t=>{let n=Math.max(t.rise,1)/Ns+Ps/2+Fs+1,r=-4.2-n,i=t.length+n,a=Rs+n,s=Math.ceil((i-r)/.9),c=Math.ceil(2*a/.9),l=[],u=[],d=[],f=[];for(let n=0;n<=c;n++){let o=-a+2*a*n/c;for(let n=0;n<=s;n++){let a=r+(i-r)*n/s,c=t.p.x+t.dir.x*a+t.across.x*o,d=t.p.z+t.dir.y*a+t.across.y*o,p=e.sampleHeight(c,d),m=t.height(c,d,p),h=1-Zs(m-p,.015,.14);l.push(c,m+.03-h*.4,d),u.push(c/3.5,d/3.5);let g=.55,_=t.height(c+g,d,e.sampleHeight(c+g,d))-t.height(c-g,d,e.sampleHeight(c-g,d)),v=t.height(c,d+g,e.sampleHeight(c,d+g))-t.height(c,d-g,e.sampleHeight(c,d-g)),y=1/Math.hypot(_,2*g,v);f.push(-_*y,2*g*y,-v*y)}}for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*(s+1)+t,r=n+1,i=n+s+1,a=i+1;d.push(n,i,r,r,i,a)}let p=new j;p.setAttribute(`position`,new ze(l,3)),p.setAttribute(`uv`,new ze(u,2)),p.setIndex(d),p.computeVertexNormals(),p.attributes.normal.getY(Math.floor((c+1)*(s+1)*.5))<0&&p.setIndex(d.slice().reverse()),p.setAttribute(`normal`,new ze(f,3));let m=new te(p,o);return m.receiveShadow=!0,m},l=t.liftPlan||ac({terrainData:e,resort:t,colliders:i}),u=new Map;for(let e of t.lifts){let n=l.get(e),r=s(n.board),i=s(n.unload);t.group.add(c(r),c(i)),i.route=t=>ic(e,i,t),e.rideFrom=r.s,e.rideTo=i.s,u.set(e,{board:r,unload:i})}t.liftSites=u;let d=null,f=(t,n)=>{let r=e.sampleHeight(t,n);return d&&(r=d.board.height(t,n,r),r=d.unload.height(t,n,r)),r},p=(e,t,r,i,a)=>{let o=n.state,s=f(e,t),c=.6,l=(f(e+c,t)-f(e-c,t))/(2*c),u=(f(e,t+c)-f(e,t-c))/(2*c);o.x=e,o.y=s,o.z=t,o.terrainY=s,o.yaw=r,o.vx=Math.sin(r)*i,o.vy=0,o.vz=-Math.cos(r)*i,o.speed=i,o.grounded=!0,o.crouch=a,o.edgeAngle=0,o.edgeDeg=0,o.sprayRate=0,o.slopeDeg=m.radToDeg(Math.atan(Math.hypot(l,u))),o.normal.set(-l*.6,1,-u*.6).normalize(),n._smoothNormal.copy(o.normal),n._updateGroundedQuaternion()},h=(e,t)=>Qs(t*(e.loop.length/e.chairCount)+e.phase,e.loop.length),g=new G,_=new G,v=e=>{let t=e.lift,n=h(t,e.chair);t.loop.at(n,g),t.loop.at(n+1.2,_);let r=Math.hypot(_.x-g.x,_.z-g.z)||1,i=(_.x-g.x)/r,a=(_.z-g.z)/r,o=t.seats===1?0:-t.seats*.29+.29;return{x:g.x-a*o+i*.12,z:g.z+i*o+a*.12,yaw:ec(i,a)}},y=(e,t)=>{let r=n.state,i={x:r.x,z:r.z},a=[i];return rc(e.base,i,t.end)<6.5&&a.push({x:e.base.x+t.outward.x*11,z:e.base.z+t.outward.y*11}),Math.hypot(i.x-t.end.x,i.z-t.end.z)>3&&a.push(t.end),a.push(t.stand),tc(a)},b=(e,t)=>tc(ic(e,t,n.state)),x={x:0,z:0,yaw:0};return{surfaceHeight:f,begin(e){let r=e.speed,i=t.startRide(e),a=e.speed;e.speed=r,e.playerChair=-1,d=u.get(e);let o=y(e,d.board);return Object.assign(i,{phase:`approach`,label:`Подъезжаем к посадке`,stand:1,time:null,t:0,chair:-1,normalSpeed:r,fullSpeed:a,path:o,travelled:0,approachTime:Ys(o.length/7,1.4,3.6),yaw:n.state.yaw,head:0,camYaw:0,prevGap:1/0,v:0,vMax:0,done:!1})},end(e){t.endRide(e),d=null},update(e,t){e.time===null&&(e.time=t);let r=Ys(t-e.time,0,.1);e.time=t;let{lift:i}=e,a=u.get(i);if(e.phase===`approach`){e.t+=r;let t=Ys(e.t/e.approachTime,0,1),n=Xs(t)*e.path.length,o=r>0?(n-e.travelled)/r:0;e.travelled=n,nc(e.path,n,x);let s=Zs(t,.62,1),c=x.yaw+$s(a.board.yaw-x.yaw)*s;if(e.yaw+=$s(c-e.yaw)*Math.min(1,r*8),p(x.x,x.z,e.yaw,o,.15),t>=1){let t=-1,n=1/0;for(let e=0;e<i.chairCount;e++){let r=Qs(a.board.s-h(i,e),i.loop.length);r>=Vs&&r<n&&(n=r,t=e)}e.chair=t,e.prevGap=n,i.playerChair=t,e.phase=`wait`,e.label=`Кресло подходит`}}else if(e.phase===`wait`){let t=Qs(a.board.s-h(i,e.chair),i.loop.length),o=t<.05||t>e.prevGap+1;e.prevGap=t,i.speed=Ys(t*1.5,e.normalSpeed,14),e.head=Math.min(1,e.head+r*2.6);let s=e.head*Zs(t,1.6,4.4);e.yaw=a.board.yaw,e.camYaw=s*Hs,n.lookYawOff=0,n.lookPitchOff=-.08+s*.2,p(a.board.stand.x,a.board.stand.z,e.yaw,0,.15+.5*(1-Zs(t,.2,2.6))),o&&(i.speed=e.normalSpeed,e.phase=`sit`,e.label=`Садимся`,e.t=0)}else if(e.phase===`sit`){e.t+=r;let t=Ys(e.t/zs,0,1);e.stand=1-Xs(t),e.camYaw*=Math.max(0,1-r*9),n.lookPitchOff+=(-.08-n.lookPitchOff)*Math.min(1,r*9);let a=v(e);p(a.x,a.z,a.yaw,e.normalSpeed,.65+.2*t),t>=1&&(e.camYaw=0,e.phase=`ride`,e.label=`${Math.round(i.baseElev)} → ${Math.round(i.topElev)} м · Пробел — сразу наверх`)}else if(e.phase===`ride`){let t=h(i,e.chair);i.speed=Math.max(e.normalSpeed,Math.min(e.fullSpeed,e.normalSpeed+Us*Math.max(0,t-a.board.s),e.normalSpeed+Us*Math.max(0,a.unload.s-t))),t>=a.unload.s&&t<i.loop.upLength&&(i.speed=e.normalSpeed,e.phase=`rise`,e.label=`Выход с кресла`,e.t=0)}else if(e.phase===`rise`){e.t+=r;let t=Ys(e.t/Bs,0,1);e.stand=Xs(t);let n=v(e);p(n.x,n.z,n.yaw,e.normalSpeed,.65-.45*t),e.yaw=n.yaw,t>=1&&(e.stand=1,e.path=b(i,a.unload),e.travelled=0,e.v=e.normalSpeed,e.vMax=Ys(e.path.length/4.2,7,20),e.phase=`descend`)}else if(e.phase===`descend`){let t=e.path.length-e.travelled,n=Math.min(e.vMax,Gs+t*.5);e.v=Math.min(n,e.v+Ws*r),e.travelled+=e.v*r,nc(e.path,e.travelled,x),e.yaw+=$s(x.yaw-e.yaw)*Math.min(1,r*7),p(x.x,x.z,e.yaw,e.v,.2),e.travelled>=e.path.length&&(e.done=!0)}}}}function cc(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new j,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=lc(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=lc(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function lc(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new x(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var uc=new G;function dc(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;uc.copy(t),uc[r]=0,uc.normalize();let l=.5*o/(o+s),u=1-uc.angleTo(e)/c;return Math.sign(uc[n])===1?u*l:s/(o+s)+l+l*(1-u)}var fc=class extends U{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new G,s=new G,c=new G(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new G,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=dc(p,s,`z`,`y`,i,n),d[a+1]=1-dc(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-dc(p,s,`z`,`y`,i,n),d[a+1]=1-dc(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-dc(p,s,`x`,`z`,i,e),d[a+1]=dc(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-dc(p,s,`x`,`z`,i,e),d[a+1]=1-dc(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-dc(p,s,`x`,`y`,i,e),d[a+1]=1-dc(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=dc(p,s,`x`,`y`,i,e),d[a+1]=1-dc(p,s,`y`,`x`,i,t)}}},pc=4,mc=3.05,hc=.55,gc=1.62,_c=3.7,vc=2.2,yc=1.05,bc=1.02,xc=1.15,Sc=3.4,Cc=3.7,wc=.75,Tc=.25,Ec=5.2,Dc=3.3,Oc=[{x:-21,w:11.1,columns:[-3.7,0,3.7]},{x:0,w:14.8,columns:[-5.6,-1.9,1.9,5.6]},{x:21,w:11.1,columns:[-3.7,0,3.7]}],kc=16184298,Ac=14867144,jc=6175266,Mc=2240575,Nc=9395248,Pc=3113561,Fc=12033150,Ic=new H(.22,1.05,.6),Lc=new H(1.8,1.55,1.22),Rc=new H(2.1,2,1.85);function zc(e,t,n,r,i,a=0){for(let o=a;o<pc;o++)o>=i?Vc(e,t,o,n,r):Bc(e,t,e.plinthTop+gc+o*mc,n,r)}function Bc(e,t,n,r,i){let{box:a,PBR:o}=e.kit,{L0:s,L1:c}=e,l=i?1.9:1.3,u=[o.glass[0],o.glass[1],e.glow()];s.flat.push(a(l+.22,1.74,.07,t,n,r+.03,jc,o.paint)),s.flat.push(a(l,1.52,.05,t,n,r+.07,Mc,u)),s.flat.push(a(.06,1.52,.05,t,n,r+.1,jc,o.paint)),s.flat.push(a(l+.42,.07,.24,t,n-.9,r+.11,Ac,o.paint)),c.flat.push(a(l+.16,1.66,.06,t,n,r+.04,4602159,u))}function Vc(e,t,n,r,i){let{box:a,PBR:o,SNOW:s}=e.kit,{L0:c,L1:l}=e,u=e.plinthTop+n*mc+.04,d=i?3.05:2.75,f=r+yc,p=r+yc/2,m=u+bc,h=[o.glass[0],o.glass[1],e.glow()];c.flat.push(a(1.1,2.26,.07,t-.42,u+1.13,r+.03,jc,o.paint)),c.flat.push(a(.9,2.08,.05,t-.42,u+1.12,r+.07,Mc,h)),c.flat.push(a(.92,1.46,.07,t+.62,u+1.42,r+.03,jc,o.paint)),c.flat.push(a(.74,1.28,.05,t+.62,u+1.42,r+.07,Mc,h)),c.flat.push(a(d,.13,1.1,t,u-.07,p,Ac,o.paint)),c.flat.push(a(d-.12,.09,.9500000000000001,t,u+.045,p,s,o.snow)),c.flat.push(a(d,.07,.08,t,m,f,Nc,o.fabric)),c.flat.push(a(d,.05,.06,t,u+.14,f,Nc,o.fabric)),c.flat.push(a(d-.1,.04,.09,t,m+.06,f,s,o.snow));for(let e of[-1,1]){let n=t+e*(d-.06)/2;c.flat.push(a(.07,bc,.07,n,u+bc/2,f,Nc,o.fabric)),c.flat.push(a(.06,.06,yc,n,m,p,Nc,o.fabric))}let g=i?11:9;for(let e=1;e<g;e++)c.flat.push(a(.045,.88,.035,t-d/2+e*d/g,u+bc/2+.07,f,Nc,o.fabric));l.flat.push(a(d,.13,yc,t,u-.07,p,Ac,o.fabric)),l.flat.push(a(d,bc,.05,t,u+bc/2,f,Nc,o.fabric)),l.flat.push(a(1.7,2.1,.05,t,u+1.1,r+.04,4602159,h))}function Hc(e,t,n){let{box:r,PBR:i}=e.kit;for(let a=1;a<=pc;a++)e.L0.flat.push(r(t,.09,.08,0,e.plinthTop+a*mc-.03,n+.04,Ac,i.paint));e.L0.flat.push(r(t+.12,.14,.16,0,e.plinthTop+.06,n+.06,Ac,i.paint))}function Uc(e,t,n){for(let r=-e.w/2+vc;r<=e.w/2-vc+.01;r+=_c){if(n&&Oc.some(e=>Math.abs(r-e.x)<e.w/2+1))continue;let i=Math.round((r+e.w/2)/_c);zc(e,r,t,!1,i%2?1:pc)}}function Wc(e){let{box:t,tbox:n,flatOf:r,PBR:i}=e.kit,{L0:a,L1:o,L2:s,w:c,d:l,plinthTop:u,wallTop:d,rng:f}=e,p=(u+d)/2;a.concrete.push(n(`concrete`,c+.3,u,l+.3,0,u/2,0,Lc,0,0,0,f()*2,f())),a.flat.push(t(c,d-u,l,0,p,0,kc,i.paint)),o.flat.push(t(c+.2,u,l+.2,0,u/2,0,r(`concrete`,Lc),i.fabric)),o.flat.push(t(c,d-u,l,0,p,0,kc,i.fabric)),s.flat.push(t(c+.2,u,l+.2,0,u/2,0,Fc,i.fabric)),s.flat.push(t(c,d-u,l,0,p,0,kc,i.fabric));for(let e of[-1,1])for(let n=0;n<pc;n++)s.flat.push(t(c-2.4,1.25,.06,0,u+gc+n*mc,e*(l/2+.04),5660779,i.fabric));for(let n of[-1,1]){let r=n*(c/2+.03);for(let e=1;e<=pc;e++)a.flat.push(t(.08,.09,l,n*(c/2+.04),u+e*mc-.03,0,Ac,i.paint));for(let e of[-1,1])a.flat.push(t(.1,d-u,.34,n*(c/2+.04),p,e*(l/2-.15),Ac,i.paint));for(let s=0;s<pc;s++)for(let c of[-4.4,0,4.4]){let l=u+gc+s*mc;a.flat.push(t(.07,1.72,1.5,r,l,c,jc,i.paint)),a.flat.push(t(.05,1.5,1.26,r+n*.035,l,c,Mc,[i.glass[0],i.glass[1],e.glow()])),o.flat.push(t(.06,1.6,1.4,r,l,c,4602159,[i.glass[0],i.glass[1],e.glow()]))}}}function Gc(e){let{box:t,tbox:n,surf:r,cyl:i,snowSlab:a,roofPrism:o,PBR:s,SNOW:c}=e.kit,{L0:l,L1:u,L2:d,w:f,d:p,wallTop:m,rng:h}=e,g=p/2+wc,_=f/2+wc,v=Math.atan2(Cc,g),y=Math.hypot(g,Cc);for(let e of[-1,1]){l.iron.push(n(`iron`,_*2,.1,y,0,m+Cc/2,e*g/2,Ic,e*v,0,0,h()*2));let i=a(_*2-.5,y*.62,.3,h);i.rotateX(e*v);let o=y*.1;i.translate(0,m+Cc/2+Math.cos(v)*.1+Math.sin(v)*o,e*(g/2+Math.sin(v)*.1-Math.cos(v)*o)),l.flat.push(r(i,c,s.snow)),u.flat.push(t(_*2-.6,.07,y*.58,0,m+Cc/2+.22,e*(g/2-.2),c,s.snow,e*v)),l.flat.push(t(_*2+.08,.32,.1,0,m-.08,e*g,Pc,s.paint)),l.flat.push(t(_*2,.05,g-p/2,0,m-.2,e*(p/2+(g-p/2)/2),Ac,s.paint))}l.flat.push(t(_*2-.2,.16,.42,0,m+Cc+.06,0,Pc,s.paint)),u.flat.push(o(g,_,3.75,m,Pc,s.paint)),d.flat.push(o(g,_,Cc,m,Pc,s.fabric));for(let e of[-27,-10.5,10.5,27]){let n=m+Cc*.72;l.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,Fc,s.fabric)),l.flat.push(t(1.04,.1,.76,e,n+1.84,-2.1,3881530,s.dark)),l.flat.push(i(.4,.5,.2,e,n+1.98,-2.1,c,s.snow,`y`,8)),u.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,Fc,s.fabric))}for(let t of[-1,1]){let n=t*(f/2+.01),i=()=>r(t>0?e.kit.triGeo([n,m,-p/2],[n,m+Cc*.96,0],[n,m,p/2]):e.kit.triGeo([n,m,-p/2],[n,m,p/2],[n,m+Cc*.96,0]),kc,s.paint);l.flat.push(i()),u.flat.push(i())}}function Kc(e,t){let{box:n,bar:r,surf:i,triGeo:a,snowSlab:o,roofPrism:s,PBR:c,SNOW:l,V:u}=e.kit,{L0:d,L1:f,d:p,plinthTop:m,wallTop:h,rng:g}=e,_=(m+h)/2,v=p/2+xc,y=h+.05,b=t.w/2+.45,x=()=>{let e=s(b,4.75/2,Sc,y,Pc,c.paint);return e.rotateY(Math.PI/2),e.translate(t.x,0,p/2+-2.45/2+.25),e};d.flat.push(x()),f.flat.push(x()),d.flat.push(n(t.w,h-m,xc,t.x,_,p/2+xc/2,kc,c.paint)),f.flat.push(n(t.w,h-m,xc,t.x,_,p/2+xc/2,kc,c.fabric));let S=v+Tc+.02,C=Sc*((t.w/2+.2)/b)-.08,[w,T,E]=[[t.x-t.w/2-.2,y,S],[t.x+t.w/2+.2,y,S],[t.x,y+C,S]];d.flat.push(i(a(w,T,E),kc,c.paint)),f.flat.push(i(a(w,T,E),kc,c.fabric));let D=Math.atan2(Sc,b),O=Math.hypot(b,Sc);for(let e of[-1,1]){d.flat.push(r(u(t.x+e*b,y-.04,S+.1),u(t.x,y+Sc,S+.1),.13,Pc,c.paint,5));let n=o(4.25,O*.8,.24,g);n.rotateX(e*D),n.rotateY(Math.PI/2),n.translate(t.x+e*b/2,y+Sc/2+.1,p/2+-2.45/2+.25),d.flat.push(i(n,l,c.snow))}let k=t.x===0;for(let n of t.columns)zc(e,t.x+n,v,k,1,+!!k);d.flat.push(n(t.w+.1,.09,.08,t.x,h-.28,v+.04,Ac,c.paint));for(let e=1;e<pc;e++)d.flat.push(n(t.w,.08,.07,t.x,m+e*mc-.03,v+.04,Ac,c.paint));for(let e of[-1,1])d.flat.push(n(.34,h-m,.1,t.x+e*(t.w-.3)/2,_,v+.05,Ac,c.paint));if(k&&e.signUv){let n=()=>e.kit.atlasQuad(4.2,2.1,e.signUv,t.x,y+1.12,S+.05);d.atlas.push(n()),f.atlas.push(n())}else k||(d.flat.push(n(1.7,.86,.07,t.x,y+1.05,S+.03,jc,c.paint)),d.flat.push(n(1.5,.68,.05,t.x,y+1.05,S+.07,Mc,[c.glass[0],c.glass[1],.5])))}function qc(e){let{box:t,cyl:n,ball:r,bar:i,tbox:a,surf:o,triGeo:s,roofPrism:c,snowSlab:l,atlasQuad:u,PBR:d,SNOW:f,V:p}=e.kit,{L0:m,L1:h,d:g,plinthTop:_,rng:v}=e,y=g/2+xc,b=g/2+Ec,x=_+.1,S=_+Dc;m.concrete.push(a(`concrete`,12.3,x,b-y+.2,0,x/2,(b+y)/2,Lc,0,0,0,v(),v())),h.flat.push(t(12.3,x,b-y,0,x/2,(b+y)/2,Fc,d.fabric));for(let e of[-3.9,0,3.9]){let n=e===0?2.5:1.9;m.flat.push(t(n+.26,2.72,.09,e,x+1.36,y+.05,6961954,d.paint)),m.flat.push(t(n,2.48,.05,e,x+1.3,y+.11,Mc,[d.glass[0],d.glass[1],.9])),e===0&&m.flat.push(t(.07,2.48,.07,e,x+1.3,y+.15,6961954,d.paint))}h.flat.push(t(9.6,2.5,.06,0,x+1.3,y+.05,4602159,[d.glass[0],d.glass[1],.9]));let C=b-.55;for(let e of[-5.4,-2.1,2.1,5.4])m.flat.push(n(.2,.25,3,e,x+3/2,C,kc,d.paint,`y`,12)),m.flat.push(t(.68,.16,.68,e,x+.08,C,Ac,d.paint)),m.flat.push(t(.64,.14,.64,e,S-.28,C,Ac,d.paint)),h.flat.push(t(.42,3.0999999999999996,.42,e,x+3.0999999999999996/2,C,kc,d.fabric));for(let e of[-3.75,3.75])m.flat.push(n(.015,.015,.34,e,S-.42,C,2369324,d.dark,`y`,5)),m.flat.push(r(.14,e,S-.66,C,16773577,[.3,0,1.1],1,1.15,1,8,6));m.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,Ac,d.paint)),h.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,Ac,d.fabric));let w=()=>{let e=c(6.75,(b-y+1)/2,2.4,S,Pc,d.paint);return e.rotateY(Math.PI/2),e.translate(0,0,(b+y)/2),e};m.flat.push(w()),h.flat.push(w());let T=b+.52,[E,D,O]=[[-6.3,S,T],[6.3,S,T],[0,S+2.3,T]];m.flat.push(o(s(E,D,O),kc,d.paint)),h.flat.push(o(s(E,D,O),kc,d.fabric));let k=Math.atan2(2.4,6.75),A=Math.hypot(6.75,2.4);for(let e of[-1,1]){m.flat.push(i(p(e*6.75,S-.05,T+.08),p(0,S+2.4,T+.08),.14,Pc,d.paint,5));let t=l(b-y+.4,A*.8,.2,v);t.rotateX(e*k),t.rotateY(Math.PI/2),t.translate(e*6.75/2,S+1.3,(b+y)/2),m.flat.push(o(t,f,d.snow))}e.signUv&&(m.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03)),h.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03))),Jc(e,x,b)}function Jc(e,t,n){let{tbox:r,box:i,addSkiRack:a,PBR:o}=e.kit,{L0:s,ground:c,rng:l}=e,u=Math.min(t-.15,c(0,n+1.2)),d=Math.max(1,Math.min(12,Math.round((t-u)/.18)));for(let e=0;e<d;e++){let i=t-(e+1)*(t-u)/d,a=i-u+.4;s.concrete.push(r(`concrete`,8+e*.3,a,.36,0,i-a/2,n+.18+e*.34,Rc,0,0,0,l(),l()))}let f=d*.34,p=t-u;e.L1.flat.push(i(8.6,.2,Math.hypot(f,p),0,(t+u)/2-.1,n+f/2,12433064,o.fabric,Math.atan2(p,f))),a(e.kit,s.flat,-7.9,u,n+.9,0,l),a(e.kit,s.flat,7.9,u,n+.9,0,l)}function Yc(e,t){let{w:n,d:r,ground:i,rng:a,signUv:o,faceLocal:s}=t,c=()=>e.newParts(),[l,u,f]=[c(),c(),c()],p=s[1]>=0?1:-1,m=(e,t)=>i(p*e,p*t),h=0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])h=Math.max(h,m(e*n/2,t*r/2));let g=h+hc,_={kit:e,L0:l,L1:u,L2:f,w:n,d:r,ground:m,rng:a,signUv:o,plinthTop:g,wallTop:g+pc*mc,glow:()=>a()<.62?.5+a()*.45:.015};Wc(_),Gc(_),Hc(_,n,r/2),Uc(_,r/2,!0);for(let e of Oc)Kc(_,e);qc(_);let v=[_.L0,_.L1];_.L0=c(),_.L1=c(),Hc(_,n,r/2),Uc(_,r/2,!1);let y=new d().makeRotationY(Math.PI);e.transformParts(_.L0,y),e.transformParts(_.L1,y);for(let e of Object.keys(l))v[0][e].push(..._.L0[e]);for(let e of Object.keys(u))v[1][e].push(..._.L1[e]);let b=[l,u,f];if(p<0)for(let t of b)e.transformParts(t,y);return b}function Xc(e,t){let n=(t[1]>=0?1:-1)*(e.d/2+8.8/2),r=Math.cos(e.angle),i=Math.sin(e.angle);return{x:e.x-n*i,z:e.z+n*r,w:12.6,d:8.8,angle:e.angle}}function Zc(e,t,n){let r=t[1]>=0?1:-1,i=Math.cos(e.angle),a=Math.sin(e.angle),o=(t,n)=>({x:e.x+r*(t*i-n*a),z:e.z+r*(t*a+n*i)}),s=-1/0;for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let i=o(t*e.w/2,r*e.d/2);s=Math.max(s,n(i.x,i.z))}let c=s+hc,l=e.d/2+Ec,u=Math.atan2(-r*a,-r*i),d=[];for(let[e,t]of[[-3.2,.9],[3.1,1.2],[-1.1,1.8],[.9,2.6],[5.4,2.2],[-5.6,2.9]]){let n=o(e,l+2.6+t);d.push({x:n.x,z:n.z,y:null,yaw:u+e*.12,group:`door`})}for(let[e,t]of[[-3.3,-2.1],[2.9,-2.4],[.6,-1.5]]){let n=o(e,l+t);d.push({x:n.x,z:n.z,y:c+.1,yaw:u+e*.2,group:`porch`})}return[[-25.3,2],[-17,3],[-5.6,2],[1.9,3],[17,1],[25,3]].forEach(([t,n],r)=>{let i=(Math.abs(t)<8||Math.abs(Math.abs(t)-21)<6?xc:0)+e.d/2+yc*.55,a=o(t+(r%2?.5:-.5),i);d.push({x:a.x,z:a.z,y:c+n*mc+.04,yaw:u,group:`balcony`})}),d}var Qc=new H(1.5,.075,.085),$c=new H(.86,.055,.075),el=14246443,tl=1857200,nl=new H(.8,1.02,1),rl=3881530,il=2369324,al=new H(2.5,2.25,1.4),ol=new H(3.5,1.72,.48),sl=new H(2.7,1.5,.62),cl={siding:{trim:15328466,outer:15987438,frame:16316660,snow:.38,tint:al,roofFar:!0},shed:{trim:6253164,outer:4015176,frame:13225680,snow:.3,roofFar:!0,tint:new H(1.25,1.3,1.28)},log:{trim:9065510,outer:3810325,frame:5913124,snow:.72,tint:ol,roofFar:!1,porch:!0,plinth:7829626}},ll=[[`КАРАКОЛ`,`#c8222a`,!0],[`РЕСТОРАН`,`#7a3b12`],[`КАПРИЗ`,`#1f5a3e`],[`КАФЕ`,`#7a3b12`],[`ПРОКАТ`,`#1c5fb8`],[`СПОРТТОВАРЫ`,`#2b5f8a`],[`ПАНОРАМА`,`#1f3a5f`]],ul=[{x:-753.3,z:-1103.1,kind:`aframe`,main:!0,roof:Qc,sign:`КАРАКОЛ`,sub:`РЕСТОРАН`,faceTo:[-742,-1077]},{x:-740.6,z:-1024.6,kind:`siding`,levels:3,roof:$c,dormers:!0,awning:!0},{x:-770.2,z:-1110.8,kind:`siding`,levels:2,roof:Qc},{x:-731,z:-1094.1,kind:`siding`,levels:1,roof:Qc,sign:`ПРОКАТ`,rack:!0},{x:-742,z:-1077.3,kind:`siding`,levels:1,roof:Qc},{x:-732.3,z:-1005.6,kind:`siding`,levels:1,roof:$c},{x:-736.4,z:-1133.3,kind:`siding`,levels:1,roof:Qc},{x:-712.7,z:-1141.4,kind:`siding`,levels:1,roof:Qc},{x:-702.5,z:-1095.4,kind:`siding`,levels:1,roof:Qc},{x:-769.9,z:-969.6,kind:`aframe`,roof:Qc},{x:-767.5,z:-942.9,kind:`aframe`,roof:tl},{x:-697.8,z:-1003.2,kind:`shed`,roof:nl,sign:`СПОРТТОВАРЫ`},{x:-347.7,z:180.5,kind:`siding`,levels:1,roof:el,sign:`КАФЕ`,rack:!0},{x:-369.9,z:177.3,kind:`shed`,roof:nl}];function dl(e){let t=q.localLandmarks?ul.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<1.5):null;if(t)return t;let n=e.name||``;return n.includes(`Капсула`)?{kind:`capsule`}:n.includes(`Юрта`)?{kind:`yurt`}:n.includes(`Купол`)?{kind:`dome`}:n.includes(`A-frame`)?{kind:`aframe`,roof:rl,honey:!0}:n.includes(`Барнхаус`)?{kind:`log`,levels:2,roof:rl}:/^\d/.test(n)?{kind:`log`,roof:rl,rack:n.includes(`Ресторан`)}:null}var fl=q.localLandmarks?{kapriz:{x:-557.46,z:-748.63,w:66.23,d:16.87,angle:-.87,faceTo:[-600,-790]},kaprizTerrace:{x:-595.1,z:-727,w:12,d:6,yaw:2.356},midCafeTerrace:{x:-343.5,z:187.8,w:9,d:5.5,yaw:.785},rental:{x:-1254.37,z:-1188.71,w:7.05,d:2.98,angle:-1.92},topDeck:{x:327.7,z:939.3,w:15,d:8,yaw:0}}:{},pl={x:-1468.6,z:-1066.3,approach:[-1426.9,-1069.5]},ml=[-1338.3,-1126.3],hl=[[-1262,-1050.7],[-1274.2,-1078],[-1272.6,-1137.8],[-1299.1,-1188.5],[-1328.5,-1142.9],[-1336.3,-1128.3],[-1336.9,-1123.9],[-1340.8,-1124.9],[-1335.6,-1112.5],[-1342.4,-1112.2],[-1341.8,-1095.1],[-1334.9,-1095.2],[-1335.1,-1103.2],[-1342.2,-1103.3],[-1325.6,-1072.5],[-1363,-1060.8],[-1426.9,-1069.5],[-1393.7,-1062.6]];function gl(e,t){let{box:n,PBR:r,SNOW:i}=e;t.push(n(1.7,.06,.42,0,.46,0,8015658,r.fabric)),t.push(n(1.7,.3,.05,0,.78,-.2,8015658,r.fabric)),t.push(n(1.55,.05,.34,0,.51,0,i,r.snow));for(let e of[-.7,.7])t.push(n(.08,.46,.4,e,.23,0,5191200,r.fabric)),t.push(n(.07,.62,.05,e,.62,-.2,5191200,r.fabric))}function _l(e,t){for(let n of Object.keys(t))e[n].push(...t[n])}function vl(e,t){let n=new d().makeRotationY(Math.PI/2);for(let r of t)e.transformParts(r,n)}function yl(e,t,n,r,i,a,o){let{box:s,PBR:c}=e,l=[s(.09,1.25,.09,-1.15,.62,0,7031339,c.fabric),s(.09,1.25,.09,1.15,.62,0,7031339,c.fabric),s(2.45,.08,.1,0,1.18,0,9069112,c.fabric),s(2.45,.06,.08,0,.32,.26,9069112,c.fabric)],u=[14231086,1860824,15856629,15908884,2106670,3120708];for(let e=0;e<6;e++){let t=u[Math.floor(o()*u.length)],n=-.95+e*.38;l.push(s(.075,1.68,.025,n,.84,.17,t,c.plastic,-.17)),l.push(s(.075,1.68,.025,n+.1,.84,.17,t,c.plastic,-.17))}let f=new d().compose(new G(n,r,i),new N().setFromAxisAngle(new G(0,1,0),a),new G(1,1,1));for(let e of l)e.applyMatrix4(f),t.push(e)}function bl(e,t,n,r,i,a,o,s,c,l){let{surf:u,triGeo:d,PBR:f}=e,p=e=>a*(1-(e-i)/o),m=p(r)+.03,h=p(r+c),g=[n-s,r,m],_=[n+s,r,m],v=[n,r+c,m],y=[n,r+c,h];t.push(u(d(g,_,v),16053230,f.paint));let b=.72,x=n,S=r+c/3,C=e=>[x+(e[0]-x)*b,S+(e[1]-S)*b,m+.03];t.push(u(d(C(g),C(_),C(v)),2240575,[f.glass[0],f.glass[1],.6])),t.push(u(d(g,v,y),l,f.paint)),t.push(u(d(_,y,v),l,f.paint))}var xl={K:[[0,0,0,1],[0,.45,.8,1],[.25,.6,.85,0]],A:[[0,0,.45,1],[.45,1,.9,0],[.18,.38,.72,.38]],R:[[0,0,0,1],[0,1,.65,1],[.65,1,.78,.75],[.78,.75,.65,.5],[.65,.5,0,.5],[.3,.5,.82,0]],O:[[.2,0,.65,0],[.65,0,.85,.25],[.85,.25,.85,.75],[.85,.75,.65,1],[.65,1,.2,1],[.2,1,0,.75],[0,.75,0,.25],[0,.25,.2,0]],L:[[0,1,0,0],[0,0,.7,0]],S:[[.75,.85,.6,1],[.6,1,.15,1],[.15,1,0,.82],[0,.82,.15,.55],[.15,.55,.6,.45],[.6,.45,.78,.2],[.78,.2,.6,0],[.6,0,.15,0],[.15,0,0,.15]],I:[[.1,0,.1,1]]},Sl={K:.95,A:1,R:.95,O:1,L:.8,S:.9,I:.32," ":.42};function Cl(e,t){return[...e].reduce((e,n)=>e+(Sl[n]??.9)*t,0)}function wl(e,t,n,r,i,a,o,s){let{box:c,PBR:l}=e,u=r-Cl(n,o)/2,d=o*.17;for(let e of n){for(let[n,r,f,p]of xl[e]??[]){let e=u+n*o,m=i+r*o,h=u+f*o,g=i+p*o,_=Math.hypot(h-e,g-m)+d*.8;t.push(c(_,d,.16,(e+h)/2,(m+g)/2,a,s,l.paint,0,0,Math.atan2(g-m,h-e)))}u+=(Sl[e]??.9)*o}}function Tl(e,t){let{box:n,tbox:r,surf:i,cyl:a,triGeo:o,snowSlab:s,atlasQuad:c,newParts:l,flatOf:u,addWindow:f,roofPrism:p,PBR:m,SNOW:h,TILE:g}=e,{w:_,d:v,fullH:y,wallH:b,roof:x,main:S,rng:C,signUv:w,subUv:T,faceLocal:E,honey:D}=t,O=l(),k=l(),A=l(),j=_>=v,M=j?_:v,N=j?v:_,P=(j?E[1]:E[0])>=0?1:-1,F=Math.max(.45,y-b+.3),ee=S?2.5:.75,I=F+ee,L=N/2,R=L+(S?.85:.42),z=M/2+.32,B=S?Math.min(12.6,R*2.25):Math.min(8.8,R*1.72),te=I+B,V=Math.atan2(B,R),ne=Math.hypot(R,B),re=Math.cos(V),ie=Math.sin(V),ae=(e,t=0)=>({y:I+B*e+re*t,z:R*(1-e)+ie*t}),H=D?ol:al,oe=u(`wood`,H),se=u(`iron`,x),ce=D?cl.log:cl.siding;O.concrete.push(r(`concrete`,M+.2,F,N+.2,0,F/2,0,13620187,0,0,0,C()*2,C())),O.wood.push(r(`wood`,M,ee,N,0,F+ee/2,0,H,0,0,0,C()*3,C()*3)),k.flat.push(n(M+.1,I,N+.1,0,I/2,0,oe,m.fabric)),A.flat.push(n(M,I,N,0,I/2,0,oe,m.fabric));for(let e of[-1,1]){O.iron.push(r(`iron`,z*2,.1,ne,0,I+B/2,e*R/2,x,e*V,0,0,C()*2)),O.flat.push(n(z*2+.05,.14,.09,0,I-.03,e*R,15790057,m.paint));let t=s(z*2-.3,ne*(S?.15:.3),.26,C);t.rotateX(e*V);let a=ae(S?.085:.16,.08);t.translate(0,a.y,e*a.z),O.flat.push(i(t,h,m.snow));for(let t of[-1,1])O.flat.push(n(.1,.2,ne+.05,t*z,I+B/2+re*.02,e*R/2+e*ie*.02,S?15790057:x,m.paint,e*V))}O.flat.push(n(z*2,.14,.34,0,te+.06,0,S?10951715:x,m.paint)),k.flat.push(p(R,z,B+.05,I,se,m.paint)),A.flat.push(p(R,z,B,I,se,m.fabric));let le=1/g.wood;for(let e of[-1,1]){let t=e*(M/2+.01),n=[[[t,I,-R],[t,I,R],[t,te,0]],[[t,F,-L],[t,F,L],[t,I,R]],[[t,F,-L],[t,I,R],[t,I,-R]]];for(let[t,r,a]of n)O.wood.push(i(e>0?o(t,a,r,le):o(t,r,a,le),H)),k.flat.push(i(e>0?o(t,a,r):o(t,r,a),oe,m.fabric));let r=e*(M/2+.03),a=e*Math.PI/2,s=()=>C()<.7?.55+C()*.4:.015,c=(e,t,n=1.1,i=1.25)=>f(O,k,null,n,i,r,e,t,a,s(),ce.outer,ce.frame);if(S){for(let e of[-2.4,2.4])c(F+1.45,e);for(let e of[-2.1,2.1])c(I+1.6,e);c(I+4.7,0),c(I+7.6,0,.9,1.05)}else c(I+1.5,0,1.5,1.2),c(I+4.05,0,1,1.05)}if(S){let r=Math.atan2(R-L,ee),i=Math.hypot(ee,R-L);for(let e of[-1,1]){let t=F+ee/2,a=e*(L+(R-L)/2+.03);O.flat.push(n(M-1.1,i-.3,.05,0,t,a,2240575,[m.glass[0],m.glass[1],.7],e*r)),k.flat.push(n(M-1.1,i-.3,.05,0,t,a,2240575,[m.glass[0],m.glass[1],.7],e*r));for(let o=-M/2+.55;o<=M/2-.5;o+=1.72)O.flat.push(n(.1,i,.12,o,t,a+e*.03,16053230,m.paint,e*r));O.flat.push(n(M-1,.1,.16,0,F+.14,e*(L+.08),16053230,m.paint))}let o=Math.max(3,Math.floor(M/6.5));for(let t of[-1,1]){let n=l();for(let t=0;t<o;t++)bl(e,n.flat,-M/2+(t+.5)/o*M,I+B*.14,I,R,B,1.05,2.3,se);t<0&&e.transformParts(n,new d().makeRotationY(Math.PI)),_l(O,n)}let s=(e,t,r,i,a)=>{let o=ae((r+i)/2,.075);return n(t-e,.03,(i-r)*ne,(e+t)/2,o.y,P*o.z,a,m.paint,P*V)},u=P>0?-z+.05:M*.08,f=P>0?-M*.08:z-.05;for(let e of[O,k,A])e.flat.push(s(u,f,.67,.985,16119282)),e.flat.push(s(u,f,.36,.67,2250677));if(w){let e=Math.min(13,M*.34),t=(P>0?1:-1)*M*.24,n=ae(.66,.1),r=()=>{let r=c(e,e/2,w,0,0,0);return r.rotateX(V-Math.PI/2),r.translate(P>0?t:-t,n.y,n.z),P<0&&r.rotateY(Math.PI),r};O.atlas.push(r()),k.atlas.push(r())}let p=l(),h=R+.05;p.flat.push(n(2.3,2.3,.1,0,F+1.15,h,16053230,m.paint)),p.flat.push(n(1.9,2.1,.06,0,F+1.07,h+.07,2240575,[m.glass[0],m.glass[1],.85])),p.flat.push(n(.07,2.1,.08,0,F+1.07,h+.1,16053230,m.paint)),p.flat.push(n(3.3,.1,1.6,0,F+2.5,h+.65,15790057,m.paint,.12)),p.flat.push(a(.05,.05,2.5,-1.5,F+1.25,h+1.3,14276559,m.paint,`y`,6)),p.flat.push(a(.05,.05,2.5,1.5,F+1.25,h+1.3,14276559,m.paint,`y`,6)),T&&p.atlas.push(c(2.9,1.45,T,0,F+3.2,h+.09)),yl(e,p.flat,5.2,Math.max(0,t.localGround(P*5.2,P*(h+1.2))),h+1.2,0,C),yl(e,p.flat,-5.2,Math.max(0,t.localGround(-P*5.2,P*(h+1.2))),h+1.2,0,C),P<0&&e.transformParts(p,new d().makeRotationY(Math.PI)),_l(O,p)}else{let e=M/2+.06;O.flat.push(n(.06,2.05,1.05,e,F+1.03,1.55,8014888,m.paint)),O.flat.push(n(1.1,.09,2,e+.46,F+2.3,1.55,15526367,m.paint))}let ue=[O,k,A];return j||vl(e,ue),ue}function El(e,{w:t,d:n,fullH:r,wallH:i,rng:a}){let{surf:o,box:s,tbox:c,newParts:l,flatOf:u,addWindow:d,PBR:f,SNOW:p}=e,m=l(),h=l(),g=l(),_=t>=n,v=_?t:n,y=(_?n:t)/2,b=Math.max(.35,r-i+.2),x=(e,t,n,r,i,a)=>{let s=new Ge(e,e,t,16,1,!0,n,r);return s.rotateZ(Math.PI/2),s.translate(0,b,0),o(s,i,a)},S=(e,t,n)=>{let r=new Ce(y-.02,16,0,Math.PI);return r.rotateY(e*Math.PI/2),r.translate(e*v/2,b,0),o(r,t,n)};m.concrete.push(c(`concrete`,v+.1,b,y*2+.1,0,b/2,0,9409174,0,0,0,a(),a())),m.flat.push(x(y,v+.16,0,Math.PI,7023400,f.paint)),m.flat.push(x(y+.1,v*.86,Math.PI*.2,Math.PI*.6,p,f.snow)),h.flat.push(x(y,v,0,Math.PI,7023400,f.fabric)),g.flat.push(s(v,b+y*.85,y*1.7,0,(b+y*.85)/2,0,7023400,f.fabric));let C=u(`wood`,ol);for(let e of[-1,1])m.flat.push(S(e,C,f.fabric)),h.flat.push(S(e,C,f.fabric)),m.flat.push(s(.05,1.95,.9,e*(v/2+.03),b+.98,-.75,3023128,f.paint)),d(m,h,null,.85,.55,e*(v/2+.04),b+1.5,.85,e*Math.PI/2,a()<.7?.8:.02,cl.log.outer,cl.log.frame);let w=[m,h,g];return _||vl(e,w),w}function Dl(e,{w:n,d:r,fullH:i,wallH:a}){let{cyl:o,box:s,surf:c,newParts:l,PBR:u,SNOW:d}=e,f=l(),p=l(),m=l(),h=Math.min(n,r)/2-.05,g=Math.max(.2,i-a+.12),_=15525592;f.flat.push(o(h+.06,h+.1,g,0,g/2,0,8350291,u.fabric,`y`,18)),f.flat.push(o(h,h,1.9,0,g+.95,0,_,u.fabric,`y`,18)),f.flat.push(o(h+.02,h+.02,.28,0,g+1.72,0,11741229,u.fabric,`y`,18)),f.flat.push(o(h+.03,h+.03,.07,0,g+1.5,0,14725690,u.fabric,`y`,18));let v=new t(h+.14,1.65,18,1,!0);v.translate(0,g+1.9+.82,0),f.flat.push(c(v,d,u.snow)),f.flat.push(o(.48,.5,.2,0,g+3.6,0,7031339,u.fabric,`y`,10)),f.flat.push(s(.95,1.65,.1,0,g+.82,h+.02,11023660,u.paint)),p.flat.push(o(h,h,g+1.9,0,(g+1.9)/2,0,_,u.fabric,`y`,10));let y=new t(h+.14,1.65,10);return y.translate(0,g+2.72,0),p.flat.push(c(y,d,u.snow)),m.flat.push(o(h,h,g+2.6,0,(g+2.6)/2,0,_,u.fabric,`y`,6)),[f,p,m]}function Ol(e,{w:t,d:n,fullH:r,wallH:i}){let{surf:a,cyl:o,box:s,newParts:c,PBR:l,SNOW:u}=e,d=c(),f=c(),p=c(),m=Math.min(t,n)/2-.05,h=Math.max(.3,r-i+.18),g=(e,t,n,r)=>{let i=new De(m,e,t,0,Math.PI*2,0,Math.PI/2);return i.translate(0,h,0),a(i,n,r)};d.flat.push(o(m+.08,m+.12,h,0,h/2,0,7632763,l.fabric,`y`,18)),d.flat.push(g(16,6,14474971,l.fabric));let _=new De(m+.07,16,3,0,Math.PI*2,0,Math.PI*.2);return _.translate(0,h,0),d.flat.push(a(_,u,l.snow)),d.flat.push(s(1,1.9,.12,0,h+.95,m-.1,4861210,l.paint)),d.flat.push(s(1.6,1,.1,0,h+2.45,m*.72,2240575,[l.glass[0],l.glass[1],.75],-.7)),f.flat.push(g(10,4,14474971,l.fabric)),p.flat.push(o(m*.7,m,h+m*.9,0,(h+m*.9)/2,0,14474971,l.fabric,`y`,6)),[d,f,p]}function kl(e,t){let{box:n,tbox:r,cyl:i,bar:a,softBox:o,newParts:s,flatOf:c,PBR:l,SNOW:u,V:f}=e,{w:p,d:m,ground:h,rng:g,open:_=`s`,tables:v=3,umbrellas:y=0,awning:b=!1,letters:x=``}=t,S=s(),C=s(),w=s(),T=-1/0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])T=Math.max(T,h(e*p/2,t*m/2));let E=T+.32,D=c(`wood`,sl);S.wood.push(r(`wood`,p,.14,m,0,E-.07,0,sl,0,0,0,g(),g(),!0)),C.flat.push(n(p,.16,m,0,E-.08,0,D,l.fabric)),w.flat.push(n(p,.2,m,0,E-.1,0,D,l.fabric));for(let e=-p/2+.2;e<=p/2-.19;e+=(p-.4)/Math.max(2,Math.round(p/3)))for(let t of[-m/2+.2,m/2-.2]){let r=h(e,t)-.25,i=E-.12-r;S.flat.push(n(.2,i,.2,e,r+i/2,t,6178352,l.fabric))}let O=1.05,k=(e,t,r,i)=>{let o=Math.hypot(r-e,i-t),s=Math.max(1,Math.round(o/1.7)),c=t=>e+(r-e)*t,u=e=>t+(i-t)*e;for(let e=0;e<=s;e++)S.flat.push(n(.06,O,.06,c(e/s),E+O/2,u(e/s),il,l.dark));let d=-Math.atan2(i-t,r-e),p=(e+r)/2,m=(t+i)/2;for(let e of[E+O,E+.12])S.flat.push(n(o,.05,.05,p,e,m,il,l.dark,0,d));for(let e=0;e<s;e++){let t=f(c(e/s),E+.14,u(e/s)),n=f(c((e+1)/s),E+O-.03,u((e+1)/s)),r=f(c(e/s),E+O-.03,u(e/s)),i=f(c((e+1)/s),E+.14,u((e+1)/s));S.flat.push(a(t,n,.018,il,l.dark,4)),S.flat.push(a(r,i,.018,il,l.dark,4))}C.flat.push(n(o,.07,.07,p,E+O,m,il,l.dark,0,d))},A=p/2-.05,j=m/2-.05;_!==`n`&&k(-A,-j,A,-j),_!==`s`&&k(-A,j,A,j),_!==`e`&&k(A,-j,A,j),_!==`w`&&k(-A,-j,-A,j);let M=e=>-p/2+(e+.5)/v*p;for(let e=0;e<v;e++){let t=M(e),r=(e%2?.45:-.45)*(m/2-1.2);S.flat.push(n(1.7,.07,.78,t,E+.76,r,8015658,l.fabric)),S.flat.push(o(1.56,.05,.64,.02,t,E+.815,r,u,l.snow));for(let e of[-.62,.62])S.flat.push(n(.08,.74,.62,t+e,E+.37,r,6176546,l.fabric));for(let e of[-.68,.68]){S.flat.push(n(1.7,.06,.28,t,E+.44,r+e,8015658,l.fabric)),S.flat.push(n(1.5,.04,.22,t,E+.48,r+e,u,l.snow));for(let i of[-.62,.62])S.flat.push(n(.07,.42,.22,t+i,E+.21,r+e,6176546,l.fabric))}if(e<y){let n=e%2?15854816:13115946;S.flat.push(i(.035,.035,2.5,t,E+1.25,r,14276559,l.steel,`y`,6)),S.flat.push(i(.03,1.5,.52,t,E+2.32,r,n,l.fabric,`y`,8)),S.flat.push(i(.03,1.1,.3,t,E+2.5,r,u,l.snow,`y`,8)),C.flat.push(i(.03,1.5,.52,t,E+2.32,r,n,l.fabric,`y`,6))}}if(b){let e=E+2.65;S.iron.push(r(`iron`,p-.4,.07,m*.62,0,e,-m*.2,15854816,.11)),C.flat.push(n(p-.4,.08,m*.62,0,e,-m*.2,15328470,l.fabric,.11)),S.flat.push(n(p-.5,.1,m*.56,0,e+.1,-m*.2,u,l.snow,.11));for(let e=-p/2+.4;e<=p/2-.39;e+=(p-.8)/3)S.flat.push(n(.11,2.5,.11,e,E+1.25,m*.07,7230008,l.fabric))}if(x){let t=j-.32,n=s();wl(e,n.flat,x,0,E+.03,0,1.15,12002079);let r=new d().makeRotationY(Math.PI);e.transformParts(n,r),e.transformParts(n,new d().makeTranslation(0,0,t)),_l(S,n)}return[S,C,w]}function Al(e,t,n,{doorX:r,doorZ:i,doorBase:a,depth:o,ground:s,roofHex:c,rng:l}){let{box:u,tbox:d,surf:f,bar:p,triGeo:m,snowSlab:h,flatOf:g,roofPrism:_,PBR:v,SNOW:y,V:b}=e,x=4.7,S=2.55,C=i+o,w=g(`wood`,ol);t.wood.push(d(`wood`,x,.13,o+.1,r,a-.06,i+o/2,sl,0,0,0,l(),l(),!0)),n.flat.push(u(x,.14,o,r,a-.07,i+o/2,w,v.fabric));for(let e of[-1,1]){let c=r+e*(x/2-.1),l=Math.min(a-.2,s(c,C))-.2;t.flat.push(u(.2,a+S-l,.2,c,(a+S+l)/2,C-.1,w,v.fabric)),t.flat.push(u(.2,S,.2,c,a+S/2,i+.12,w,v.fabric)),n.flat.push(u(.2,S,.2,c,a+S/2,C-.1,w,v.fabric));let d=r+e*1.05,f=a+.08,m=a+.98,h=C-.08;t.flat.push(u(Math.abs(c-d),.09,.09,(c+d)/2,m,h,w,v.fabric)),t.flat.push(p(b(d,f,h),b(c,m,h),.04,w,v.fabric,4)),t.flat.push(p(b(d,m,h),b(c,f,h),.04,w,v.fabric,4)),t.flat.push(u(.09,.09,o-.2,c,m,i+o/2,w,v.fabric)),t.flat.push(p(b(c,f,i+.2),b(c,m,C-.2),.04,w,v.fabric,4)),t.flat.push(p(b(c,m,i+.2),b(c,f,C-.2),.04,w,v.fabric,4))}let T=a+S,E=1.15,D=2.77,O=g(`iron`,c),k=()=>{let e=_(D,(o+.75)/2,E,T,O,v.paint);return e.rotateY(Math.PI/2),e.translate(r,0,i+(o+.75)/2-.2),e};t.flat.push(k()),n.flat.push(k());let A=[r-x/2,T,C+.02],j=[r+x/2,T,C+.02],M=[r,T+E-.05,C+.02];t.flat.push(f(m(A,j,M),w,v.fabric)),n.flat.push(f(m(A,j,M),w,v.fabric));let N=Math.atan2(E,D),P=Math.hypot(D,E);for(let e of[-1,1]){let n=h(o+.55,P*.86,.22,l);n.rotateX(e*N),n.rotateY(Math.PI/2),n.translate(r+e*D/2,T+E/2+.07,i+(o+.75)/2-.2),t.flat.push(f(n,y,v.snow))}}var jl=null;function Ml(e){jl=e||null}var Nl=e=>(jl?.objects||[]).filter(t=>t.kind===e),Pl=()=>Nl(`house`),Fl=()=>Nl(`tree`),Il=()=>Nl(`lift`);function Ll(e){return Math.imul(e^1540483477,2654435761)>>>0||1}var Rl=.35,zl=.6,Bl=.55,Vl=1.8,Hl=.55,Ul=.1,Wl=.5,Gl=1.1,Kl=.9;function ql({x:e,z:t,w:n,d:r,angle:i}){let a=Math.cos(i),o=Math.sin(i),s=(n,r,i)=>({x:e+n*a-r*o,z:t+n*o+r*a,r:i}),c=Math.max(n,r),l=Math.min(n,r)/2,u=n>=r,d=c/2-l,f=[],p=Math.max(1,Math.ceil(d*2/(l*zl)));for(let e=0;e<=p;e++){let t=d===0?0:-d+e*2*d/p;f.push(u?s(t,0,l+Rl):s(0,t,l+Rl))}let m=Math.min(Vl,l*Bl),h=n/2-m*.8,g=r/2-m*.8;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(s(e*h,t*g,m));return Jl(f,n,r,s),f}function Jl(e,t,n,r){let i=t=>e.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<e.r+Hl-Ul),a=(t,n,a,o)=>{i(r(t,n,0))||e.push(r(t+a*Kl,n+o*Kl,Gl))};for(let e=-t/2;e<=t/2;e+=Wl)a(e,-n/2,0,1),a(e,n/2,0,-1);for(let e=-n/2;e<=n/2;e+=Wl)a(-t/2,e,1,0),a(t/2,e,-1,0)}function Yl(e,t,n,r,i){let a=ql(n),o=-1/0;for(let e of a)o=Math.max(o,t(e.x,e.z));for(let t of a)e.push({x:t.x,y:o,z:t.z,r:t.r,h:i,kind:r});return a.length}function Xl(e,t,n){let r=0;for(let i of n){let n=Math.max(4,i.w),a=Math.max(4,i.d),o=2.9*Math.min(3,Math.max(1,i.levels||1)),s=Math.min(4.2,Math.min(n,a)*.42);r+=Yl(e,t,{x:i.x,z:i.z,w:n,d:a,angle:i.angle},`building part`,o+s)}return r}var Zl=5,Ql=4,$l=.2,eu=.11,tu=4,nu=2200,ru=1.55,iu=.8,au=.2,ou=210,su=1.5,cu=175,lu=.9,uu=30,du=56,fu=6,pu=4,mu=48;function hu(e){let t=e.points;t[0][2]<t[t.length-1][2]&&(t=t.slice().reverse());let n=[],r=0;for(let e=0;e+1<t.length;e++){let[i,a]=t[e],[o,s]=t[e+1],c=Math.hypot(o-i,s-a);if(c<.001)continue;let l=r;for(;l<c;){let e=l/c;n.push({x:i+(o-i)*e,z:a+(s-a)*e,tx:(o-i)/c,tz:(s-a)/c}),l+=Zl}r=l-c}return n}function gu(e){let t=new Map,n=(e,t)=>(e+4096)*8192+t+4096;for(let r of Vr(e)){let e=r.half+4,i=Math.floor((Math.min(r.ax,r.bx)-e)/mu),a=Math.floor((Math.max(r.ax,r.bx)+e)/mu),o=Math.floor((Math.min(r.az,r.bz)-e)/mu),s=Math.floor((Math.max(r.az,r.bz)+e)/mu);for(let e=i;e<=a;e++)for(let i=o;i<=s;i++){let a=n(e,i);t.has(a)||t.set(a,[]),t.get(a).push(r)}}return(e,r,i)=>{let a=t.get(n(Math.floor(e/mu),Math.floor(r/mu)));if(!a)return!1;for(let t of a){let n=t.bx-t.ax,a=t.bz-t.az,o=Math.max(0,Math.min(1,((e-t.ax)*n+(r-t.az)*a)/Math.max(1e-6,n*n+a*a)));if(Math.hypot(e-(t.ax+n*o),r-(t.az+a*o))<t.half+i)return!0}return!1}}function _u(e,t,n,r){let{surf:i,cyl:a,box:o,bar:s,newParts:c,PBR:l,V:u}=e,d=c(),f=c(),p=[],m=[],h=0;for(let e=0;e+1<r.length;e++){let[n,i]=[r[e],r[e+1]],c=t(n.x,n.z)+.04,g=t(i.x,i.z)+.04,_=Math.hypot(i.x-n.x,i.z-n.z);p.push(n.x,c,n.z,i.x,g,i.z,i.x,g+ru,i.z,n.x,c,n.z,i.x,g+ru,i.z,n.x,c+ru,n.z);let[v,y,b]=[h/au,(h+_)/au,ru/au];m.push(v,0,y,0,y,b,v,0,y,b,v,b),h+=_,d.flat.push(a(.024,.03,1.8,n.x,c+ru/2+.005,n.z,13183530,l.plastic,`y`,6)),d.flat.push(s(u(n.x,c+ru,n.z),u(i.x,g+ru,i.z),.012,13183530,l.plastic,4)),f.flat.push(o(.05,ru,.05,n.x,c+ru/2,n.z,13183530,l.plastic)),f.flat.push(s(u(n.x,c+ru,n.z),u(i.x,g+ru,i.z),.03,14231086,l.plastic,3))}let g=new j;g.setAttribute(`position`,new ze(p,3)),g.setAttribute(`uv`,new ze(m,2)),g.computeVertexNormals(),d.net.push(i(g,16777215,l.fabric));let _=r[r.length>>1];return n.add(_.x,t(_.x,_.z),_.z,[d,f,c()]),h}function vu(e,t,n){let{kit:r,groundAt:i,decorChunks:a,isClear:o,budget:s}=e,c=null,l=()=>{c&&c.length>=tu&&s.net>0&&(s.net-=_u(r,i,a,c)),c=null},u=0;for(let e=Ql;e+Ql<t.length;e++){let r=t[e-Ql],i=t[e+Ql],a=r.tx*i.tz-r.tz*i.tx,s=Math.atan2(a,r.tx*i.tx+r.tz*i.tz),d=c?eu:$l,f=-Math.sign(s);if((Math.abs(s)<d||c&&f!==u)&&(l(),Math.abs(s)<$l))continue;let p=t[e],m=n+iu,h=p.x-p.tz*f*m,g=p.z+p.tx*f*m;o(h,g,.3)?(u=f,(c??=[]).push({x:h,z:g})):l()}l()}function yu(e,t,n,r,i){let{kit:a,groundAt:o,decorChunks:s}=e,{box:c,cyl:l,atlasQuad:u,newParts:f,transformParts:p,PBR:m,SNOW:h,V:g}=a,_=r+su,v=t.x-t.tz*n*_,y=t.z+t.tx*n*_;if(!e.isClear(v,y,.5))return!1;let b=o(v,y),x=f(),S=f();x.flat.push(l(.035,.045,1.9,0,.95,-.03,8818326,m.galv,`y`,6)),x.flat.push(c(.98,.52,.04,0,1.78,-.03,3422784,m.dark)),x.flat.push(c(.92,.05,.08,0,2.06,-.03,h,m.snow)),x.atlas.push(u(.9,.45,i,0,1.78,0)),S.flat.push(c(.07,1.9,.07,0,.95,-.03,8818326,m.galv)),S.atlas.push(u(.9,.45,i,0,1.78,0));let C=Math.atan2(-t.tx,-t.tz),w=new d().compose(g(v,b,y),new N().setFromAxisAngle(g(0,1,0),C),g(1,1,1));return p(x,w),p(S,w),s.add(v,b,y,[x,S,f()]),!0}function bu(e){let{cyl:t,box:n,bar:r,surf:i,newParts:a,PBR:o,V:s}=e,c=a(),l=a(),[u,f,p]=[15908884,2501168,8818326];c.flat.push(t(.055,.075,2.5,0,1.25,0,p,o.galv,`y`,8));for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.5;c.flat.push(r(s(0,1.05,0),s(Math.cos(t)*.95,-.06,Math.sin(t)*.95),.032,p,o.galv,5)),c.flat.push(n(.2,.05,.2,Math.cos(t)*.95,-.03,Math.sin(t)*.95,f,o.dark))}l.flat.push(n(.11,2.5,.11,0,1.25,0,p,o.galv));let m=a(),h=a();m.flat.push(t(.54,.54,.86,0,0,0,u,o.plastic,`z`,18)),m.flat.push(t(.47,.47,.02,0,0,-.44,f,o.dark,`z`,16)),m.flat.push(t(.47,.47,.02,0,0,.44,4869975,o.dark,`z`,16)),m.flat.push(i(new Ke(.55,.035,5,18).translate(0,0,-.43),14231086,o.plastic));for(let e=0;e<4;e++)m.flat.push(n(.92,.024,.02,0,0,-.46,7041143,o.steel,0,0,e*Math.PI/4));m.flat.push(t(.12,.12,.3,0,0,-.5,3422271,o.dark,`z`,8)),m.flat.push(n(.5,.34,.5,0,-.62,.1,3883080,o.dark)),h.flat.push(t(.54,.54,.86,0,0,0,u,o.plastic,`z`,8)),h.flat.push(t(.45,.45,.02,0,0,-.44,f,o.dark,`z`,8));let g=new d().compose(s(0,2.82,0),new N().setFromEuler(new Nt(.42,0,0)),s(1,1,1));return e.transformParts(m,g),e.transformParts(h,g),c.flat.push(...m.flat),l.flat.push(...h.flat),[c,l,a()]}function xu(e,t,n,r){let{kit:i,groundAt:a,chunks:o,colliders:s,lifts:c,rng:l}=e,u=r+lu,f=t.x-t.tz*n*u,p=t.z+t.tx*n*u;if(!e.isClear(f,p,.4))return!1;for(let e of c)if(Math.hypot(e.base.x-f,e.base.z-p)<du||Math.hypot(e.top.x-f,e.top.z-p)<du)return!1;let m=a(f,p),h=Math.atan2(t.tz*n,-t.tx*n)+(l()-.5)*.5,g=bu(i),_=new d().compose(i.V(f,m,p),new N().setFromAxisAngle(i.V(0,1,0),h),i.V(1,1,1));return g.forEach(e=>i.transformParts(e,_)),o.add(f,m,p,g),s.push({x:f,y:m,z:p,r:.55,h:3.4,kind:`snow gun`}),!0}function Su(e){let{resort:t,rng:n,markerUv:r,distanceToLift:i}=e;if(!zr)return{netMetres:0,markers:0,guns:0};let a=gu(t.pistes),o=(t,n,r)=>a(t,n,r)||i(t,n)<fu||e.inCorridor(t,n)?!1:!e.blockers.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+pu),s={net:nu},c={...e,isClear:o,budget:s},l=0,u=0,d=t.pistes.filter(e=>e.groomed&&!Br(e)&&zr[String(e.id)]).sort((e,t)=>t.length-e.length);for(let e of d){let t=hu(e);if(t.length<10)continue;let i=zr[String(e.id)]/2;vu(c,t,i);let a=e.name?r(e):null;if(a){let e=Math.round(ou/Zl);for(let n=Math.round(e*.4);n<t.length;n+=e)yu(c,t[n],n%2?1:-1,i,a)&&l++}if(e.length>260){let e=Math.round(cu/Zl);for(let r=Math.round(e*.5+n()*e*.5);r<t.length&&u<uu;r+=e)xu(c,t[r],n()<.5?1:-1,i)&&u++}}return{netMetres:Math.round(nu-s.net),markers:l,guns:u}}var Cu=9.6,wu=[-2.6,2.6],Tu=1.3,Eu=1.6,Du=6,Ou=9,ku=14;function Au(e,t,n,r){let{kit:i,chunks:a,groundAt:o,rng:s,spots:c}=e,{box:l,newParts:u,PBR:f}=i,p=u(),m=u(),h=o(t,n);yl(i,p.flat,t,h,n,r,s);let g=l(2.45,1.2,.16,0,.62,.08,7031339,f.fabric);g.applyMatrix4(new d().compose(new G(t,h,n),new N().setFromAxisAngle(new G(0,1,0),r),new G(1,1,1))),m.flat.push(g),a.add(t,h,n,[p,m,u()]),c.push({x:t,z:n,r:Eu})}function ju(e,t,n){for(let r of t){if(!r.isBase)continue;let t=Math.cos(r.yaw),i=Math.sin(r.yaw);for(let a of wu){let o=r.p.x+Cu*t+a*i,s=r.p.z-Cu*i+a*t;n(o,s)||Au(e,o,s,r.yaw-Math.PI/2)}}}function Mu(e,t){for(let n of t){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);for(let i of[-1,1]){let a=i*(n.w/2-1.6),o=-n.d/2-Tu;Au(e,n.x+a*t-o*r,n.z+a*r+o*t,-n.yaw+Math.PI)}}}function Nu(e,t){for(let n=0;n<Ou;n++){let r=n*Du,i=n===0?1:ku;for(let n=0;n<i;n++){let a=n/i*Math.PI*2,o=e[0]+Math.cos(a)*r,s=e[1]+Math.sin(a)*r;if(t(o,s))return[o,s]}}return null}var Pu=8357259,Fu=3817285,Iu=13028304,Lu=2373709,Ru={radius:2.25,height:3,skirt:.75,band:.3,gap:.3},zu={legX:1.7,legZ:-4.4},Bu=3.3,Vu=3.4,Hu=22,Uu=2.1,Wu=5.2,Gu=2.3,Ku={w:2.7,d:2.7,h:2.3,legs:1.15,shedLegs:.28},qu=4.75,Ju=9.05,Yu=[14146006,13225424,12035469,15000024,10463149],Xu=[6120553,7436156,5204826,8014390],Zu=.22,Qu=1.6,$u=3.6,ed=e=>Number.parseInt(e.slice(1),16),td=(e,t)=>e[Math.floor(t*e.length)],nd=e=>new H(e).multiplyScalar(Gu);function rd(e,t,n,r){let{radius:i,height:a,skirt:o,band:s,gap:c}=Ru,l=t+c,u=[new Pe(i,0),new Pe(i,o)];for(let e=1;e<=r;e++){let t=e/r*(Math.PI/2),n=e===r?0:i*Math.cos(t)**.75;u.push(new Pe(n,o+(a-o)*Math.sin(t)))}let d=new Ie(u,n);return d.translate(0,l,0),[e.surf(d,Iu,e.PBR.galv),e.cyl(i+.02,i+.02,s,0,l+s/2,0,Fu,e.PBR.dark,`y`,n),e.cyl(i,i,.04,0,l,0,Fu,e.PBR.dark,`y`,n)]}function id(e,t,n,r){let{box:i,bar:a,tbox:o,PBR:s,V:c}=e,[l,u,d]=t,{legX:f,legZ:p}=zu,m=n+Ru.gap+.42,h=-p+.9,g=p/2+.2;for(let e of[-1,1]){let t=e*f,n=r(t,p),h=n-.3;l.concrete.push(o(`concrete`,.95,.7,.95,t,n+.05,p,14870254)),l.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,Pu,s.steel)),l.flat.push(a(c(t,m-.5,p),c(t,r(t,p-1.7)+.1,p-1.7),.09,Pu,s.steel,8)),u.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,Pu,s.steel)),d.flat.push(i(.4,m-h,.4,t,(m+h)/2,p,Pu,s.steel))}let _=(r(-f,p)+r(f,p))/2+1.6;l.flat.push(i(f*2,.2,.2,0,_,p,Pu,s.steel)),l.flat.push(i(f*2+.34,.46,.46,0,m,p,Pu,s.steel)),l.flat.push(i(.9,.46,h,0,m,g,Pu,s.steel)),l.flat.push(i(1,.6,1,0,n+.25,0,Fu,s.steel)),l.flat.push(...rd(e,n,32,10)),u.flat.push(i(f*2+.34,.46,.46,0,m,p,Pu,s.steel)),u.flat.push(i(.9,.46,h,0,m,g,Pu,s.steel)),u.flat.push(...rd(e,n,18,5)),d.flat.push(i(f*2+.34,.5,.5,0,m,p,Pu,s.steel)),d.flat.push(i(.9,.5,h,0,m,g,Pu,s.steel)),d.flat.push(...rd(e,n,10,3))}function ad(e,t,{cabX:n,color:r,roof:i,shed:a,nameUv:o,ground:s}){let{box:c,tbox:l,atlasQuad:u,flatOf:d,PBR:f}=e,[p,m,h]=t,g=Ku.w+(a?.5:0),_=Ku.d+(a?.3:0),v=Ku.h,y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[n+e*g/2,t*_/2]),b=y.map(([e,t])=>s(e,t)),x=Math.max(...b)+(a?Ku.shedLegs:Ku.legs),S=x+v/2,C=x+v+.14,w=-Math.sign(n),T=-w*.12,E=a?d(`iron`,r):r;y.forEach(([e,t],n)=>{let r=b[n]-.25;p.flat.push(c(.14,x-r,.14,e,(x+r)/2,t,Pu,f.steel)),m.flat.push(c(.16,x-r,.16,e,(x+r)/2,t,Pu,f.steel))}),p.flat.push(c(g+.16,.12,_+.16,n,x-.04,0,Fu,f.dark)),a?p.iron.push(l(`iron`,g,v,_,n,S,0,nd(r))):p.flat.push(c(g,v,_,n,S,0,r,f.paint));let D=[f.glass[0],f.glass[1],.8],O=n+w*(g/2+.02);p.flat.push(c(.05,1.08,_-.56,O,x+1.42,0,Fu,f.dark)),p.flat.push(c(.06,.94,_-.72,O+w*.012,x+1.42,0,Lu,D)),p.flat.push(c(.05,1.9,.86,n-w*(g/2+.02),x+.97,.4,Fu,f.paint)),p.flat.push(c(g+.5,.1,_+.5,n,C,0,i,f.paint,0,0,T)),o&&(p.flat.push(c(2.3,.56,.05,n,x+v-.42,_/2+.02,Fu,f.dark)),p.atlas.push(u(2.2,.49,o,n,x+v-.42,_/2+.05))),m.flat.push(c(g,v,_,n,S,0,E,f.fabric)),m.flat.push(c(.05,.94,_-.72,O,x+1.42,0,Lu,D)),m.flat.push(c(g+.5,.14,_+.5,n,C,0,i,f.paint,0,0,T));let k=Math.min(...b)-.1;h.flat.push(c(g,x+v-k,_,n,(x+v+k)/2,0,E,f.fabric)),h.flat.push(c(g+.4,.2,_+.4,n,C,0,i,f.paint))}function od(e,t,n,{side:r,boardUv:i,ground:a}){if(!i)return;let{box:o,atlasQuad:s,PBR:c}=e,l=r*qu;for(let e of[-.62,.62]){let n=a(l+e,9)-.15;t.flat.push(o(.07,3.5-n,.07,l+e,(3.5+n)/2,9,Fu,c.dark))}t.flat.push(o(1.62,.78,.05,l,3.16,Ju,Fu,c.dark)),t.atlas.push(s(1.5,.67,i,l,3.16,9.082)),n.atlas.push(s(1.5,.67,i,l,3.16,9.082))}var sd=()=>[[-zu.legX,zu.legZ],[zu.legX,zu.legZ]];function cd(e,t,n,r,i){let a=Math.hypot(t.x-e.x,t.z-e.z),o=(t.x-e.x)/a,s=(t.z-e.z)/a,c=Math.min(1.8,a*.011),l=r(e.x,e.z),u=Bu+i;for(let t=-3.4;t<=Math.min(Hu,a*.8);t+=1){let d=Math.max(0,t)/a;for(let a of[-3.4,-2.1,0,Uu,Vu]){let f=r(e.x+o*t-s*a,e.z+s*t+o*a);u=Math.max(u,(f+Bu+i+c*4*d*(1-d)-n*d)/(1-d)-l)}}return u}function ld(e,t,n,r,i,a){let o=Math.hypot(n.x-e.x,n.z-e.z),s=(n.x-e.x)/o,c=(n.z-e.z)/o,l=Math.min(1.8,o*.011);for(let n=1;n<o;n+=2){let u=n/o,d=t+(r-t)*u-l*4*u*(1-u);for(let t of[-2.1,0,Uu])if(d-i(e.x+s*n-c*t,e.z+c*n+s*t)<a)return!1}return!0}function ud(e,t,n,r){let i=e.length-1;for(let[a,o,s]of[[0,1,2],[i,i-1,i-2]]){let i=e[a],c=e[o],l=e[s],u=n(c.x,c.z),d=n(l.x,l.z)+t[s],f=t[o];for(let e=Wu;e<t[o];e+=.2)if(ld(c,u+e,l,d,n,4.2)){f=e;break}t[o]=f,t[a]=Math.min(t[a],cd(i,c,u+f,n,r))}}function dd(e,t){let n=[e.newParts(),e.newParts(),e.newParts()];return id(e,n,t.ropeY,t.ground),ad(e,n,{...t,color:ed(t.color),roof:ed(t.roof)}),od(e,n[0],n[1],t),n}function fd(e,{w:t,d:n,wallH:r,fullH:i,rng:a,signUv:o,localGround:s}){let{box:c,tbox:l,roofPrism:u,atlasQuad:d,flatOf:f,newParts:p,PBR:m,SNOW:h}=e,g=p(),_=p(),v=p(),y=td(Yu,a()),b=td(Xu,a()),x=f(`iron`,y),S=Math.max(.35,i-r+.2),C=i-S,w=S+C/2;g.concrete.push(l(`concrete`,t+.12,S,n+.12,0,S/2,0,13620187)),g.iron.push(l(`iron`,t,C,n,0,w,0,nd(y),0,0,0,a()*2,a()*2)),_.flat.push(c(t,i,n,0,i/2,0,x,m.fabric)),v.flat.push(c(t,i,n,0,i/2,0,x,m.fabric));let T=t>=n,E=T?n:t,D=T?t:n,O=Math.min(Qu,E*Zu),k=E/2+.3,A=D/2+.3,j=e=>T?e:e.rotateY(Math.PI/2);g.flat.push(j(u(k,A,O,i,b,m.paint))),g.flat.push(j(u(k*.62,A*.97,O*.62,i+O*.38+.06,h,m.snow))),_.flat.push(j(u(k,A,O,i,b,m.paint))),v.flat.push(j(u(k,A,O,i,b,m.paint)));let M=s(0,n/2)>=s(0,-n/2)?1:-1,N=[m.glass[0],m.glass[1],.55],P=Math.max(1,Math.floor(t/$u)),F=Math.floor(P/2);for(let e=0;e<P;e++){let r=-t/2+(e+.5)/P*t;e===F?g.flat.push(c(.92,2,.05,r,S+1,M*(n/2+.02),Fu,m.paint)):g.flat.push(c(1.1,.9,.05,r,S+1.45,M*(n/2+.02),Lu,N))}if(o){let e=Math.min(i-.45,S+2.5),t=M*(n/2+.05);g.flat.push(c(2.3,.56,.05,0,e,M*(n/2+.025),Fu,m.dark)),g.atlas.push(d(2.2,.49,o,0,e,t,M>0?0:Math.PI))}return[g,_,v]}var pd=.9,md=.12,hd=.55,gd={w:.08,h:.32},_d={w:1.5,h:.55,d:1.1},vd=2500909,yd=10134443,bd=8357259,xd=[2,8,24],Sd=new G(0,1,0);function Cd(e,t,n,r,i,a,o){let s=t.distanceTo(n),c=new U(r,i,s),l=new d().lookAt(n,t,Sd);return l.setPosition((t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2),c.applyMatrix4(l),e.surf(c,a,o)}function wd(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=Math.hypot(o,s),l=Math.max(1,Math.round(c/n)),u=-s/c,d=o/c,f=[];for(let t=0;t<=l;t++){let n=e[0]+o*t/l+u*i,c=e[1]+s*t/l+d*i;f.push(new G(n,a(n,c)+r,c))}return f}function Td(e,t,n,r,i,a,o){for(let s=0;s+1<n.length;s++)t.push(Cd(e,n[s],n[s+1],r,i,a,o))}function Ed(e,t,n){let{PBR:r}=e,i=[e.newParts(),e.newParts(),e.newParts()];return i.forEach((i,a)=>{let o=xd[a];if(Td(e,i.flat,wd(t.from,t.to,o,md/2,0,n),pd,md,vd,r.rubber),a===2)return;for(let a of[-.55,hd])Td(e,i.flat,wd(t.from,t.to,o,gd.h/2,a,n),gd.w,gd.h,yd,r.steel);let s=t.to[0]-t.from[0],c=t.to[1]-t.from[1],l=Math.hypot(s,c);for(let[a,o]of[[t.from,-1],[t.to,1]]){let t=a[0]+s/l*o*(_d.d/2),u=a[1]+c/l*o*(_d.d/2),d=n(t,u)+_d.h/2,f=new U(_d.w,_d.h,_d.d);f.rotateY(Math.atan2(s,c)),f.translate(t,d,u),i.flat.push(e.surf(f,bd,r.steel))}}),i}var Dd=2.9,Od=1.25,kd=4.2,Ad=17,jd=2.6,Md=.34,Nd=.08,Pd=[-722,-1050],Fd=9,Id=12,Ld=6,Rd=34,zd=2.4,Bd=30,Vd=5.4,Hd=5.9,Ud={novice:3120708,easy:1860824,intermediate:14231086,advanced:1382429,freeride:15764480},Wd={novice:`ЗЕЛЁНАЯ`,easy:`СИНЯЯ`,intermediate:`КРАСНАЯ`,advanced:`ЧЁРНАЯ`,freeride:`ФРИРАЙД`},Gd=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096],Kd=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202],qd=`./assets/resort/`,Jd={wood:1.35,iron:2.7,concrete:2.7},Yd={wood:[.6,.58,.53],iron:[.35,.35,.32],concrete:[.55,.52,.44]},Xd={wood:`planks`,iron:`iron`,concrete:`concrete`},X={paint:[.6,.08,0],steel:[.46,.3,0],dark:[.62,.18,0],galv:[.38,.38,0],rubber:[.92,0,0],snow:[.84,0,0],plastic:[.42,0,0],fabric:[.88,0,0],glass:[.1,.12,0],lens:[.24,.3,0]},Zd=16054267,Qd=2.6,$d=2.3,ef=130,tf=150,nf=280,rf=1700,af=900,of=95;function sf(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Z=(e,t,n)=>new G(e,t,n);function cf(e,t,n=X.paint,r=0){let i=e.index?e.toNonIndexed():e,a=t&&t.isColor?t:new H(t),o=i.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o);for(let e=0;e<o;e++)s[e*3]=a.r,s[e*3+1]=a.g,s[e*3+2]=a.b,c[e*3]=n[0],c[e*3+1]=n[1],c[e*3+2]=n[2],l[e]=r;return i.setAttribute(`color`,new x(s,3)),i.setAttribute(`aPbr`,new x(c,3)),i.setAttribute(`aMask`,new x(l,1)),i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute(`uv`,new x(new Float32Array(o*2),2)),i}function lf(e,t){let n=Yd[e],r=new H().setRGB(n[0],n[1],n[2],be).multiply(new H(t));return e===`iron`?r.multiplyScalar($d):r}var uf=(e,t,n,r)=>((t||n||r)&&e.applyMatrix4(new d().makeRotationFromEuler(new Nt(t,n,r))),e);function Q(e,t,n,r,i,a,o,s=X.paint,c=0,l=0,u=0,d=0){let f=uf(new U(e,t,n),c,l,u);return f.translate(r,i,a),cf(f,o,s,d)}function df(e,t,n,r,i,a,o,s,c=X.paint,l=0,u=0){let d=uf(new fc(e,t,n,1,Math.min(r,e/2,t/2,n/2)),l,0,0);return d.translate(i,a,o),cf(d,s,c,u)}function ff(e,t,n,r,i,a,o,s=X.paint,c=`y`,l=10,u=0,d=!1){let f=new Ge(e,t,n,l,1,d);return c===`x`&&f.rotateZ(Math.PI/2),c===`z`&&f.rotateX(Math.PI/2),f.translate(r,i,a),cf(f,o,s,u)}function pf(e,t,n,r,i=X.steel,a=6,o=0){let s=new G().subVectors(t,e),c=s.length(),l=new Ge(n,n,c,a);return l.applyQuaternion(new N().setFromUnitVectors(new G(0,1,0),s.normalize())),l.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),cf(l,r,i,o)}function mf(e,t,n,r,i,a=X.plastic,o=1,s=1,c=1,l=10,u=7,d=0){let f=new De(e,l,u);return f.scale(o,s,c),f.translate(t,n,r),cf(f,i,a,d)}function hf(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=0,f=0,p=!1){let m=new U(t,n,r),h=m.attributes.uv,g=Jd[e],_=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t,r=h.getX(n)*_[e][0]/g+d,i=h.getY(n)*_[e][1]/g+f;p&&(e===2||e===3)?h.setXY(n,i,r):h.setXY(n,r,i)}return uf(m,c,l,u),m.translate(i,a,o),cf(m,s,X.paint)}function gf(e,t,n,r=0){let i=new j;return i.setAttribute(`position`,new ze([...e,...t,...n],3)),r&&i.setAttribute(`uv`,new ze([e[2]*r,e[1]*r,t[2]*r,t[1]*r,n[2]*r,n[1]*r],2)),i.computeVertexNormals(),i}function _f(e,t,n,r,i,a=X.snow){let o=[-t,r,-e],s=[t,r,-e],c=[t,r,e],l=[-t,r,e],u=[-t,r+n,0],d=[t,r+n,0],f=[l,c,d,l,d,u,s,o,u,s,u,d,c,s,d,o,l,u,o,s,c,o,c,l],p=new j;return p.setAttribute(`position`,new ze(f.flat(),3)),p.computeVertexNormals(),cf(p,i,a)}function vf(e,t,n,r){let i=Math.max(3,Math.min(14,Math.ceil(e/1.4))),a=Math.max(3,Math.min(6,Math.ceil(t/1.1))),o=[],s=[],c=(e,t)=>{let n=Math.max(0,Math.min(1,t/e));return n*n*(3-2*n)};for(let s=0;s<=a;s++)for(let l=0;l<=i;l++){let u=l/i,d=s/a,f=c(.42,Math.min(u,1-u)*e)*c(.3,Math.min(d,1-d)*t);o.push((u-.5)*e,n*f*(.8+r()*.32)-.02,(d-.5)*t)}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+1,a=n+i+1,o=a+1;s.push(n,a,r,r,a,o)}let l=new j;return l.setAttribute(`position`,new ze(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function yf(e,t,n,r,i,a,o=0){let s=new re(e,t),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,n[0]+c.getX(e)*n[2],n[1]+c.getY(e)*n[3]);return o&&s.rotateY(o),s.translate(r,i,a),cf(s,16777215,X.plastic)}var bf=()=>({flat:[],wood:[],iron:[],concrete:[],atlas:[],net:[],banner:[]});function xf(e,t){for(let n of Object.values(e))for(let e of n)e.applyMatrix4(t);return e}function Sf(t){let n={value:0},i={value:1},a=(e,n,r)=>{t(e);let i=e.onBeforeCompile;return e.onBeforeCompile=(e,t)=>{i(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\nreflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * ${Qd.toFixed(2)};`),r&&r(e)},e.customProgramCacheKey=()=>`karakol_resort_${n}_v1`,e},o=e=>{e.uniforms.uGlow=n,e.uniforms.uDay=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute vec3 aPbr;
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
        }`)},s=a(new r({vertexColors:!0}),`flat`,o),c=a(new r({vertexColors:!0}),`rope`,e=>{o(e),e.vertexShader=e.vertexShader.replace(`vPbr = aPbr;`,`vPbr = aPbr;
      #ifdef USE_INSTANCING
        float ropeDist = length((modelViewMatrix * instanceMatrix * vec4(position, 1.0)).xyz);
      #else
        float ropeDist = length((modelViewMatrix * vec4(position, 1.0)).xyz);
      #endif
      transformed += normal * clamp(ropeDist * 0.00036 - 0.03, 0.0, 0.11);`)}),l=a(new r({vertexColors:!0}),`tinted`,e=>{o(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute float aMask;
attribute vec3 aTintA;
attribute vec3 aTintB;
#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        if (aMask > 1.5) vColor.rgb *= aTintB;
        else if (aMask > 0.5) vColor.rgb *= aTintA;`)}),u=(e,t,n,r)=>{let i=new kt(new Uint8Array([e,t,n,255]),1,1);return i.wrapS=he,i.wrapT=he,r&&(i.colorSpace=be),i.needsUpdate=!0,i},d=new e,f=(e,t,n)=>{let i=Yd[e],o=a(new r({vertexColors:!0,roughness:t,metalness:n,map:u(i[0]*255,i[1]*255,i[2]*255,!0),normalMap:u(128,128,255,!1),normalScale:new Pe(.9,.9)}),`textured`,null);e===`iron`&&o.color.setScalar($d);let s=(t,n,r)=>d.load(`${qd}${Xd[e]}_${n}.webp`,e=>{e.wrapS=he,e.wrapT=he,e.anisotropy=8,r&&(e.colorSpace=be),o[t].dispose(),o[t]=e});return s(`map`,`albedo`,!0),s(`normalMap`,`normal`,!1),o};return{glow:n,day:i,flat:s,rope:c,tinted:l,net:a(new r({map:(()=>{let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.strokeStyle=`#d9262e`,t.lineWidth=9,t.beginPath();for(let e=-128;e<=256;e+=64)t.moveTo(e,0),t.lineTo(e+128,128),t.moveTo(e+128,0),t.lineTo(e,128);t.stroke();let n=new Ot(e);return n.colorSpace=be,n.wrapS=he,n.wrapT=he,n.anisotropy=4,n})(),alphaTest:.42,side:2,roughness:.8}),`net`,null),wood:f(`wood`,.82,0),iron:f(`iron`,.52,.22),concrete:f(`concrete`,.9,0),atlas:a(new r({roughness:.55}),`atlas`,null),banner:a(new r({roughness:.6}),`banner`,null)}}var Cf=class{constructor(e){this.cell=e,this.cells=new Map,this.lods=[]}setDetailScale(e){for(let t of this.lods)for(let n of t.levels)n.baseDistance??=n.distance,n.distance=n.baseDistance*e}add(e,t,n,r){let i=`${Math.floor(e/this.cell)}:${Math.floor(n/this.cell)}`,a=this.cells.get(i);a||(a={sx:0,sy:0,sz:0,n:0,levels:[bf(),bf(),bf()]},this.cells.set(i,a)),a.sx+=e,a.sy+=t,a.sz+=n,a.n+=1,r.forEach((e,t)=>{for(let n of Object.keys(e))a.levels[t][n].push(...e[n])})}build(e,t){let n=0;for(let r of this.cells.values()){let i=r.sx/r.n,a=r.sy/r.n,o=r.sz/r.n,s=new Xt;s.position.set(i,a,o);let c=10,l=r.levels.map(e=>{let r=new He;for(let s of Object.keys(e)){if(!e[s].length)continue;let l=cc(e[s]);for(let t of e[s])t.dispose();l.translate(-i,-a,-o),l.computeBoundingSphere(),c=Math.max(c,l.boundingSphere.center.length()+l.boundingSphere.radius),r.add(new te(l,t[s])),n+=1}return r});s.addLevel(l[0],0,.06),s.addLevel(l[1],130+c*.9,.06),s.addLevel(l[2],520+c,.06),e.add(s),this.lods.push(s)}return this.cells.clear(),n}},wf=class extends ee{constructor(e){super(),this.isLOD=!0,this.autoUpdate=!0,this.onCull=e}update(e){this.onCull(e)}},Tf=class{constructor(e,t,n,r,i,a=!1){let o=t;this.tintA=null,this.tintB=null,a&&(this.tintA=new _t(new Float32Array(r*3),3).setUsage(Ne),this.tintB=new _t(new Float32Array(r*3),3).setUsage(Ne),o.setAttribute(`aTintA`,this.tintA),o.setAttribute(`aTintB`,this.tintB)),this.mesh=new Ae(o,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ne),this.mesh.count=0,this.mesh.visible=!1,this.capacity=r,this.n=0,e.add(this.mesh)}begin(){this.n=0}get full(){return this.n>=this.capacity}push(e,t,n){let r=this.n++;this.mesh.instanceMatrix.array.set(e,r*16),t&&(this.tintA.array[r*3]=t.r,this.tintA.array[r*3+1]=t.g,this.tintA.array[r*3+2]=t.b),n&&(this.tintB.array[r*3]=n.r,this.tintB.array[r*3+1]=n.g,this.tintB.array[r*3+2]=n.b)}end(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,!this.n)return;let t=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0};t(e.instanceMatrix,16),this.tintA&&(t(this.tintA,3),t(this.tintB,3))}},Ef=class{constructor(e,t,n,r,i=24){this.items=t,this.levels=n.map((n,i)=>({max:n.max,pool:new Tf(e,n.geo,n.mat,Math.max(1,n.capacity??t.length),`${r}_lod${i}`,!!n.tints)})),this.groups=[];for(let e=0;e<t.length;e+=i){let n=t.slice(e,e+i),r=new ge;for(let e of n)r.expandByPoint(Z(e.x,e.y,e.z));let a=r.getBoundingSphere(new Se),o=n.reduce((e,t)=>Math.max(e,t.r),0);this.groups.push({run:n,x:a.center.x,y:a.center.y,z:a.center.z,r:a.radius+o})}}update(e,t,n=null){for(let e of this.levels)e.pool.begin();let r=this.levels[this.levels.length-1];for(let i of this.groups)if(t(i.x,i.y,i.z,i.r))for(let a of i.run){if(n&&n(a)||!t(a.x,a.y,a.z,a.r))continue;let i=(a.x-e.x)**2+(a.y-e.y)**2+(a.z-e.z)**2;if(!(i>r.max*r.max)){for(let e of this.levels)if(i<=e.max*e.max&&!e.pool.full){e.pool.push(a.m,a.tint,a.tint);break}}}for(let e of this.levels)e.pool.end()}};function Df(e,t=null){let n=t?.frame??2896443,r=t?.seat??(e===3?13116459:1920916),i=t?.hanger??(e===3?16106001:15761434),a=13028564,o=e*.29,s=o+.09,c=[];c.push(Q(.13,.15,.46,0,.03,0,2237996,X.dark)),c.push(pf(Z(0,0,0),Z(.2,-.14,0),.036,n,X.dark)),c.push(Q(.11,.17,.2,.2,-.17,0,2237996,X.dark));let l=new Ee([Z(.2,-.2,.01),Z(.2+(s-.2)*.45,-.62,.08),Z(s-.02,-1.25,.2),Z(s,-1.95,.3),Z(s,-2.55,.35),Z(s-.07,-2.82,.36),Z(s-.28,-2.9,.35),Z(0,-2.92,.35),Z(-s+.28,-2.9,.35),Z(-s+.07,-2.82,.36),Z(-s,-2.55,.35),Z(-s,-2.22,.345),Z(-s+.04,-2.13,.34)],!1,`catmullrom`,.35);c.push(cf(new Lt(l,56,.042,9,!1),i,X.paint)),c.push(mf(.05,-s+.04,-2.13,.34,i,X.paint,1,1,1,8,5));for(let e of[-o*.55,o*.55])c.push(pf(Z(e,-2.76,.3),Z(e,-2.9,.35),.024,n,X.steel,6));c.push(ff(.034,.034,o*2+.1,0,-2.13,.34,n,X.steel,`x`,8)),c.push(ff(.03,.03,o*2+.06,0,-2.76,.28,n,X.steel,`x`,8)),c.push(ff(.026,.026,o*2+.06,0,-2.77,-.22,n,X.steel,`x`,8));for(let e of[-1,1]){let t=e*o;c.push(pf(Z(t,-2.13,.34),Z(t,-2.7,.33),.026,n,X.steel,7)),c.push(pf(Z(t,-2.7,.33),Z(t,-2.76,.26),.026,n,X.steel,7)),c.push(pf(Z(t,-2.76,.26),Z(t,-2.77,-.22),.026,n,X.steel,7)),c.push(pf(Z(t+e*.03,-2.17,.33),Z(t+e*.03,-2.24,-.37),.017,a,X.galv,12)),c.push(mf(.032,t+e*.03,-2.17,.33,n,X.dark,1,1,1,7,5)),c.push(mf(.0215,t+e*.03,-2.24,-.37,a,X.galv,1,1,1,14,10)),c.push(pf(Z(t+e*.03,-2.181,.25),Z(t+e*.03,-2.215,-.09),.026,1382429,X.rubber,12))}c.push(ff(.018,.018,o*2+.06,0,-2.24,-.37,a,X.galv,`x`,14));let u=e===3?[-o/3,o/3]:[0];for(let e of u)c.push(pf(Z(e,-2.24,-.37),Z(e,-3.28,-.44),.015,a,X.galv,12));c.push(ff(.02,.02,o*2-.04,0,-3.3,-.44,a,X.galv,`x`,8));for(let t=0;t<e;t++){let n=e===1?0:-o+o*2*(t+.5)/e,i=o*2/e-.035;c.push(df(i,.07,.5,.03,n,-2.72,.035,r,X.fabric)),c.push(df(i,.48,.07,.03,n,-2.43,.315,r,X.fabric,-.1)),c.push(Q(.2,.05,.11,n,-3.3,-.44,1382429,X.rubber))}c.push(Q(.34,.15,.012,0,-2.3,.372,15856629,X.plastic,-.1));let d=[Q(.1,.14,.34,.04,0,0,2237996,X.dark),pf(Z(.16,-.12,0),Z(s-.02,-1.25,.2),.05,i,X.paint,4),pf(Z(s-.02,-1.25,.2),Z(s,-2.55,.35),.05,i,X.paint,4),pf(Z(s,-2.55,.35),Z(s-.14,-2.88,.35),.05,i,X.paint,4),pf(Z(s-.14,-2.88,.35),Z(-s+.14,-2.88,.35),.05,i,X.paint,4),pf(Z(-s+.14,-2.88,.35),Z(-s,-2.55,.35),.05,i,X.paint,4),pf(Z(-s,-2.55,.35),Z(-s,-2.13,.34),.05,i,X.paint,4),Q(o*2+.08,.05,.06,0,-2.13,.34,n,X.steel),Q(o*2,.07,.52,0,-2.72,.04,r,X.fabric),Q(o*2,.5,.08,0,-2.44,.31,r,X.fabric,-.1),Q(o*2+.05,.03,.03,0,-2.24,-.37,a,X.galv),Q(o*2,.03,.07,0,-3.3,-.44,n,X.steel)];for(let e of[-1,1])d.push(Q(.035,.62,.035,e*o,-2.43,.33,n,X.steel)),d.push(Q(.026,.026,.72,e*(o+.03),-2.2,-.02,a,X.galv));d.push(Q(.022,1.05,.022,0,-2.76,-.4,a,X.galv));let f=[pf(Z(.16,-.1,0),Z(s,-1.3,.2),.07,i,X.paint,3),pf(Z(s,-1.3,.2),Z(s,-2.85,.35),.07,i,X.paint,3),Q(o*2,.07,.5,0,-2.72,.04,r,X.fabric),Q(o*2,.52,.08,0,-2.44,.31,r,X.fabric)];return[cc(c),cc(d),cc(f)]}var Of=[`ski_helmet`,`ski_beanie`,`board`,`kid`];function kf(e){let t=[15320744,14265734,12881768][e===`kid`?0:e===`board`?2:1],n=e===`board`?3817287:1777188,r=[],i=new O(.19,.3,3,10);if(i.scale(1.08,1,.82),i.rotateX(-.08),i.translate(0,-2.34,.15),r.push(cf(i,16777215,X.fabric,1)),r.push(mf(.13,-.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(mf(.13,.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(ff(.085,.11,.09,0,-2.05,.13,16777215,X.fabric,`y`,10,1)),r.push(mf(.2,0,-2.6,.09,16777215,X.fabric,1.04,.62,1,10,6,2)),r.push(mf(.112,0,-1.91,.1,t,X.fabric,.92,1.08,1,10,7)),e===`ski_beanie`){let e=new De(.128,10,5,0,Math.PI*2,0,Math.PI*.52);e.rotateX(.5),e.translate(0,-1.875,.115),r.push(cf(e,16777215,X.fabric,1));let t=new Ge(.126,.13,.05,10);t.rotateX(.5),t.translate(0,-1.872,.112),r.push(cf(t,15856629,X.fabric)),r.push(mf(.04,0,-1.76,.17,15856629,X.fabric,1,1,1,6,4))}else{let t=new De(.142,12,6,0,Math.PI*2,0,Math.PI*.6);t.scale(1,.96,1.1),t.rotateX(.62),t.translate(0,-1.875,.125),r.push(cf(t,e===`board`?3120708:e===`kid`?15908884:15330543,X.plastic)),r.push(Q(.03,.012,.16,0,-1.75,.16,1777188,X.plastic,.62))}r.push(df(.205,.085,.05,.022,0,-1.895,-.012,1316636,X.plastic)),r.push(df(.175,.06,.02,.009,0,-1.895,-.04,e===`ski_beanie`?1871832:e===`board`?3129201:15764480,X.lens)),r.push(ff(.117,.117,.035,0,-1.895,.1,1316636,X.fabric,`y`,10,0,!0)),r.push(ff(.09,.098,.07,0,-2,.08,2831426,X.fabric,`y`,9));for(let t of[-1,1]){let i=Z(t*.215,-2.17,.14),a=Z(t*.3,-2.42,.02),o=Z(t*.26,-2.25,-.32);r.push(pf(i,a,.066,16777215,X.fabric,7,1)),r.push(pf(a,o,.056,16777215,X.fabric,7,1)),r.push(mf(.066,a.x,a.y,a.z,16777215,X.fabric,1,1,1,7,4,1)),r.push(mf(.062,o.x,o.y-.005,o.z-.02,1513758,X.fabric,1,.85,1.25,7,5));let s=Z(t*.105,-2.63,.05),c=Z(t*.12,-2.64,-.33),l=Z(t*.125,-3.1,-.42);if(r.push(pf(s,c,.09,16777215,X.fabric,8,2)),r.push(mf(.092,c.x,c.y,c.z,16777215,X.fabric,1,1,1,8,5,2)),r.push(pf(c,l,.076,16777215,X.fabric,8,2)),r.push(df(.125,.2,.2,.04,t*.125,-3.16,-.43,n,X.plastic)),r.push(df(.12,.075,.33,.03,t*.125,-3.255,-.49,n,X.plastic)),r.push(Q(.128,.018,.04,t*.125,-3.15,-.43,11384253,X.galv)),e!==`board`){let n=e===`kid`?1860824:14231086;r.push(Q(.085,.022,1.3,t*.125,-3.305,-.58,n,X.plastic)),r.push(Q(.08,.018,.26,t*.125,-3.272,-1.34,n,X.plastic,.42)),r.push(Q(.08,.018,.14,t*.125,-3.285,.13,n,X.plastic,-.3)),r.push(Q(.095,.05,.3,t*.125,-3.285,-.49,2830392,X.dark)),r.push(pf(Z(t*.33,-2.22,-.33),Z(t*.37,-3.32,.12),.009,11384253,X.galv,5)),r.push(ff(.05,.05,.012,t*.365,-3.2,.07,1382429,X.rubber,`y`,7))}}if(e===`board`){let e=new fc(.29,.022,1.52,1,.01);e.rotateX(-.12),e.rotateY(.14),e.translate(.02,-3.325,-.62),r.push(cf(e,7358696,X.plastic)),r.push(Q(.27,.03,.09,.02,-3.3,-.3,1316636,X.dark)),r.push(Q(.27,.03,.09,0,-3.34,-.86,1316636,X.dark))}e===`ski_beanie`&&(r.push(df(.31,.42,.16,.05,0,-2.3,.33,2831426,X.fabric)),r.push(df(.24,.16,.05,.02,0,-2.38,.42,15227148,X.fabric)));let a=cc(r);return e===`kid`&&(a.translate(0,2.685,-.05),a.scale(.8,.8,.8),a.translate(0,-2.685,.05)),a}function Af(e){let t=[],n=new O(.2,.32,1,6);n.scale(1.05,1,.82),n.translate(0,-2.33,.14),t.push(cf(n,16777215,X.fabric,1)),t.push(mf(.14,0,-1.89,.1,e?3120708:15330543,X.plastic,1,1,1.05,7,4)),t.push(Q(.2,.07,.05,0,-1.9,-.035,15764480,X.lens));for(let n of[-1,1])t.push(pf(Z(n*.22,-2.17,.14),Z(n*.27,-2.28,-.3),.06,16777215,X.fabric,4,1)),t.push(pf(Z(n*.11,-2.63,.05),Z(n*.12,-2.64,-.33),.09,16777215,X.fabric,4,2)),t.push(pf(Z(n*.12,-2.64,-.33),Z(n*.125,-3.14,-.42),.075,16777215,X.fabric,4,2)),t.push(Q(.12,.16,.3,n*.125,-3.21,-.47,1777188,X.plastic)),e||t.push(Q(.085,.022,1.55,n*.125,-3.305,-.62,14231086,X.plastic));return e&&t.push(Q(.29,.024,1.5,.02,-3.32,-.62,7358696,X.plastic,-.12,.14)),cc(t)}function jf(){return cc([Q(.4,.62,.34,0,-2.34,.14,16777215,X.fabric,0,0,0,1),Q(.22,.24,.24,0,-1.92,.1,2106668,X.plastic),Q(.34,.16,.48,0,-2.66,-.12,16777215,X.fabric,0,0,0,2),Q(.3,.56,.14,0,-3,-.38,16777215,X.fabric,0,0,0,2)])}function Mf(e=13183530){let t=kd*.5,n=(e,n)=>{let r=new Ke(t,.12,n,e);return r.rotateX(Math.PI/2),r},r=[cf(n(48,8),e,X.paint)],i=new Ke(t,.062,6,48);i.rotateX(Math.PI/2),i.scale(1.016,1.5,1.016),r.push(cf(i,1382429,X.rubber)),r.push(ff(.46,.46,.5,0,0,0,2830392,X.dark,`y`,18)),r.push(ff(.3,.3,.72,0,0,0,8818326,X.steel,`y`,14));for(let t=0;t<8;t++){let n=t/8*Math.PI*2,i=Math.cos(n),a=Math.sin(n);r.push(pf(Z(i*.4,.12,a*.4),Z(i*2.02,.03,a*2.02),.05,e,X.paint,6)),r.push(pf(Z(i*.4,-.12,a*.4),Z(i*2.02,-.03,a*2.02),.05,e,X.paint,6))}let a=[cf(n(20,4),e,X.paint),ff(.42,.42,.5,0,0,0,2830392,X.dark,`y`,8)];for(let n=0;n<4;n++){let r=n/4*Math.PI;a.push(pf(Z(Math.cos(r)*-2.1,0,Math.sin(r)*-2.1),Z(Math.cos(r)*t,0,Math.sin(r)*t),.06,e,X.paint,3))}return[cc(r),cc(a)]}function Nf(e,t,n,r=!1,i=!1){let a=9146518,o=2830392,s=[];s.push(ff(r?.6:.98,r?.62:1.08,.7,0,-.1,0,10328720,X.fabric,`y`,16)),s.push(ff(.58,.6,.06,0,.27,0,o,X.dark,`y`,16));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;s.push(ff(.03,.03,.1,Math.cos(t)*.5,.32,Math.sin(t)*.5,11384253,X.galv,`y`,6))}i||(s.push(ff(.6,.62,2.3,0,1.4,0,15227148,X.fabric,`y`,16)),s.push(ff(.612,.622,.3,0,2,0,15856629,X.fabric,`y`,16)),s.push(ff(.612,.622,.3,0,.9,0,15856629,X.fabric,`y`,16)));let c=e+.46,l=e=>.42-.15*e/c;s.push(ff(l(c),l(0),c,0,c/2,0,a,X.steel,`y`,14));for(let e=5.5;e<c-1;e+=5.5)s.push(ff(l(e)+.045,l(e)+.045,.05,0,e,0,o,X.dark,`y`,14));let u=.42;if(!i){for(let e of[-1,1]){s.push(Q(.035,c-1.1,.035,e*.17,1.1+(c-1.1)/2,u,11384253,X.galv));for(let t=3;t<c;t+=3)s.push(Q(.03,.03,.21999999999999997,e*.17,t,.31,o,X.dark))}for(let e=2.6;e<c-.2;e+=.32)s.push(Q(.34,.018,.022,0,e,u,11384253,X.galv))}let f=new d().makeTranslation(0,e,0),p=[],m=4.32;p.push(Q(m,.3,.34,0,.62,0,a,X.steel)),p.push(Q(4.36,.03,.38,0,.785,0,o,X.dark)),p.push(Q(.62,.72,.52,0,.28,0,a,X.steel));for(let e of[-1,1])p.push(pf(Z(e*.28,-.02,0),Z(e*1.15,.47,0),.05,a,X.steel,6));if(!i){p.push(Q(4.220000000000001,.03,.46,0,.42,.42,8818326,X.galv));for(let e=-1.9;e<=1.91;e+=.95)p.push(Q(.025,.72,.025,e,.78,.64,15908884,X.paint)),p.push(Q(.025,.025,.28,e,.42,.28,o,X.dark));p.push(Q(4.220000000000001,.025,.025,0,1.13,.64,15908884,X.paint)),p.push(Q(4.220000000000001,.02,.02,0,.8,.64,15908884,X.paint))}p.push(df(m*(.7+n()*.25),.09,.3,.04,(n()-.5)*.3,.84,0,Zd,X.snow));let h=.17;for(let e of[-1,1]){let n=e*kd*.5,r=[];r.push(Q(.05,.1,2.2,n-e*.09,-.19,0,4870750,X.steel)),r.push(Q(.05,.1,2.2,n+e*.09,-.19,0,4870750,X.steel)),r.push(ff(.05,.05,.26,n,-.19,0,o,X.dark,`x`,8));for(let e of[-.84,-.28,.28,.84])r.push(ff(h,h,.075,n,-.185,e,1382429,X.rubber,`x`,14)),r.push(ff(h*.68,h*.68,.095,n,-.185,e,11384253,X.galv,`x`,10)),r.push(ff(.028,.028,.24,n,-.185,e,o,X.dark,`x`,6));let i=new d().makeRotationX(-t);for(let e of r)e.translate(-n,0,0),e.applyMatrix4(i),e.translate(n,0,0),p.push(e);p.push(Q(.09,.9,.16,n-e*.17,.2,0,a,X.steel)),p.push(Q(.26,.09,.16,n-e*.08,-.2,0,a,X.steel))}for(let e of p)e.applyMatrix4(f),s.push(e);return cc(s)}function Pf(){let e=new Ge(.28,.42,1,7,1,!0);return e.translate(0,.5,0),cc([cf(e,9146518,X.steel)])}function Ff(){let e=[Q(4.32,.32,.36,0,.62,0,9146518,X.steel),Q(.6,.72,.5,0,.28,0,9146518,X.steel),Q(kd*.8,.09,.3,0,.82,0,Zd,X.snow)];for(let t of[-1,1])e.push(Q(.2,.26,2.1,t*kd*.5,-.17,0,2830392,X.dark)),e.push(Q(.09,.8,.16,t*(kd*.5-.17),.2,0,9146518,X.steel));return cc(e)}function If(e,t,n,r,i,a,o){let s=bf(),c=bf(),l=bf(),u=e?1859512:13183530,d=5660781,f=2830392,p=15908884,m=(e,t,n,r)=>Math.min(o(e-n,t-r),o(e+n,t-r),o(e+n,t+r),o(e-n,t+r),o(e,t)),h=m(0,0,.58,1.7)-.3,g=.65-h;s.concrete.push(hf(`concrete`,1.16,g,3.4,0,h+g/2,0,14870254)),s.flat.push(ff(.46,.56,4.55,0,2.875,0,d,X.steel,`y`,16));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push(pf(Z(e*.4,.62,t*1.45),Z(e*.28,2.9,t*.38),.075,d,X.steel,8)),s.flat.push(Q(.3,.05,.34,e*.4,.66,t*1.45,f,X.dark));for(let e=1.7;e<4.8;e+=1.4)s.flat.push(ff(.56,.56,.05,0,e,0,4541784,X.dark,`y`,16));s.flat.push(ff(.34,.34,1.3,0,5.82,0,8818326,X.steel,`y`,14));let _=6.82;s.iron.push(hf(`iron`,3.3,1.34,5,0,_,0,u,0,0,0,a()*2)),s.flat.push(Q(3.42,.09,5.12,0,6.140000000000001,0,f,X.dark)),s.flat.push(Q(3.42,.09,5.12,0,7.5,0,f,X.dark));for(let e of[-1,1]){s.flat.push(Q(.03,.5,1.4,e*1.665,_,1.1,1780797,X.dark));for(let t=0;t<5;t++)s.flat.push(Q(.035,.04,1.3,e*1.672,6.640000000000001+t*.09,1.1,8818326,X.galv))}let v=3.95,y=[-3.4,4.3];for(let e of[-1,1]){for(let t of y){let n=o(e*v,t),r=7.5;s.concrete.push(hf(`concrete`,.62,.5,.62,e*v,n+.02,t,14870254)),s.flat.push(Q(.24,r-n+.1,.24,e*v,(r+n-.1)/2,t,d,X.steel)),s.flat.push(pf(Z(e*v,6.75,t),Z(e*1.65,7.45,t),.07,d,X.steel,6))}s.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}for(let e of y)s.flat.push(Q(v*2,.26,.2,0,7.5,e,d,X.steel));let b=4.5,x=.24,S=10.6,C=.45,w=7.640000000000001,T=Math.tan(x)*b,E=b/Math.cos(x);for(let e of[-1,1]){let t=e*b/2,n=w+T/2;s.iron.push(hf(`iron`,E,.1,S,t,n,C,u,0,0,-e*x,0,0,!0)),s.flat.push(Q(.1,.34,10.66,e*4.52,7.580000000000001,C,f,X.dark));let r=vf(E*.96,10.4,.36,a);r.rotateZ(-e*x),r.translate(t-e*.02+Math.sin(e*x)*.05,n+.06,C),s.flat.push(cf(r,Zd,X.snow)),c.flat.push(Q(E,.14,S,t,n,C,lf(`iron`,u),X.paint,0,0,-e*x)),c.flat.push(Q(E*.96,.16,10.4,t,n+.11,C,Zd,X.snow,0,0,-e*x)),l.flat.push(Q(E,.3,S,t,n+.05,C,Zd,X.snow,0,0,-e*x))}s.flat.push(df(.6,.2,10.299999999999999,.08,0,w+T+.09,C,Zd,X.snow));for(let e of[-1,1]){let t=C+e*S/2;s.flat.push(Q(9.2,.3,.09,0,7.61,t,f,X.dark));let n=lf(`iron`,u),r=[-4.5,w,t],i=[b,w,t],a=[0,w+T,t],o=e>0?gf(r,i,a):gf(i,r,a);s.flat.push(cf(o,n,X.paint)),c.flat.push(cf(o.clone(),n,X.paint));for(let e of[-1,1])s.flat.push(Q(E+.1,.2,.09,e*b/2,w+T/2+.03,t,u,X.paint,0,0,-e*x))}let D=r.get(`lift:${i}`);D&&(s.flat.push(Q(4.5,1.12,.1,0,7.76,5.779999999999999,f,X.dark)),s.atlas.push(yf(4.3,.96,D,0,7.76,5.84)),c.atlas.push(yf(4.3,.96,D,0,7.76,5.84)));let O=t*v,k=[.6,3.2,5.8,8.4,11,13.6];k.forEach((e,t)=>{let n=o(O,e);if(s.flat.push(Q(.05,1.2,.05,O,n+.5,e,p,X.paint)),!t)return;let r=k[t-1],i=o(O,r);s.flat.push(pf(Z(O,i+1.06,r),Z(O,n+1.06,e),.026,p,X.paint,6)),s.flat.push(pf(Z(O,i+.6,r),Z(O,n+.6,e),.018,p,X.paint,5)),c.flat.push(pf(Z(O,i+1.06,r),Z(O,n+1.06,e),.04,p,X.paint,3))});let A=r.get(e?`ПОСАДКА`:`ВЫСАДКА`);if(A){let e=t*4.75;for(let t of[-.62,.62]){let n=o(e+t,9)-.15;s.flat.push(Q(.07,3.5-n,.07,e+t,(3.5+n)/2,9,f,X.dark))}s.flat.push(Q(1.62,.78,.05,e,3.16,9.05,f,X.dark)),s.atlas.push(yf(1.5,.67,A,e,3.16,9.082)),c.atlas.push(yf(1.5,.67,A,e,3.16,9.082))}s.flat.push(Q(.2,.46,.14,t*v,3.2,y[1]+.2,1316636,X.dark)),s.flat.push(mf(.05,t*v,3.34,y[1]+.28,14231086,X.plastic,1,1,1,6,4)),s.flat.push(cf(new De(.05,6,4).translate(t*v,3.16,y[1]+.28),3120708,[.15,0,.8]));let j=2.8,M=3.3,N=2.42,P=-Math.sign(n),F=e?13149564:11832936,ee=m(n,0,1.5,1.75)-.25;s.concrete.push(hf(`concrete`,3,.35-ee,3.5,n,(.35+ee)/2,0,14475496)),s.wood.push(hf(`wood`,j,N,M,n,1.53,0,F,0,0,0,a()*2,a()));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push(Q(.14,N,.14,n+e*j/2,1.53,t*M/2,6047280,X.fabric));let I=(e,t,n,r,i,a,o)=>Q(e,t,n,r,i,a,2373709,[X.glass[0],X.glass[1],o]),L=n+P*1.4149999999999998;s.flat.push(Q(.05,1.28,2.62,L,1.82,0,2830392,X.dark)),s.flat.push(I(.06,1.12,2.46,L+P*.012,1.82,0,.9));for(let e of[-.82,0,.82])s.flat.push(Q(.075,1.12,.05,L+P*.018,1.82,e,2830392,X.dark));s.flat.push(Q(.2,.05,2.74,L+P*.06,1.15,0,15330543,X.paint)),s.flat.push(Q(1.3,.92,.05,n,1.9,1.67,2830392,X.dark)),s.flat.push(I(1.16,.8,.06,n,1.9,1.68,.7)),s.flat.push(Q(.05,1.95,.92,n-P*1.4149999999999998,1.3,.5,4008991,X.paint)),s.flat.push(mf(.035,n-P*1.45,1.3,.2,11384253,X.galv,1,1,1,6,4));let R=-P*.17;s.iron.push(hf(`iron`,3.5,.08,4,n,2.9799999999999995,0,u,0,0,R,0,0,!0));let z=vf(3.3499999999999996,3.8499999999999996,.3,a);z.rotateZ(R),z.translate(n,3.0299999999999994,0),s.flat.push(cf(z,Zd,X.snow)),s.flat.push(ff(.075,.075,1.25,n-P*.7,3.4299999999999997,-.8,4804695,X.steel,`y`,8)),s.flat.push(ff(.13,.09,.09,n-P*.7,4.06,-.8,3422784,X.steel,`y`,8)),c.flat.push(Q(1.16,.65-h,3.2,0,(.65+h)/2,0,lf(`concrete`,14870254),X.fabric)),c.flat.push(ff(.48,.56,4.9,0,2.75,0,d,X.steel,`y`,8)),c.flat.push(Q(3.3,1.34,5,0,_,0,lf(`iron`,u),X.paint));for(let e of[-1,1]){for(let t of y){let n=o(e*v,t)-.1;c.flat.push(Q(.24,7.5-n,.24,e*v,(7.5+n)/2,t,d,X.steel))}c.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}c.flat.push(Q(j,2.7399999999999998-ee,M,n,(2.7399999999999998+ee)/2,0,lf(`wood`,F),X.fabric)),c.flat.push(I(.05,1.12,2.46,L,1.82,0,.9)),c.flat.push(Q(3.5,.26,4,n,3.0199999999999996,0,Zd,X.snow,0,0,R)),l.flat.push(Q(1,6-h,1,0,(6+h)/2,0,d,X.steel)),l.flat.push(Q(3.3,1.3,5,0,_,0,lf(`iron`,u),X.paint));for(let e of[-1,1]){let t=m(e*v,.45,.15,4)-.1;l.flat.push(Q(.3,7.5-t,8,e*v,(7.5+t)/2,.45,4870750,X.steel))}return l.flat.push(Q(j,2.87-ee,M,n,(2.87+ee)/2,0,lf(`wood`,F),X.fabric)),l.flat.push(Q(3.3,.3,3.8,n,3.0799999999999996,0,Zd,X.snow)),[s,c,l]}function Lf(){let e=14231086,t=2040617,n=8818326,r=bf(),i=bf(),a=bf(),o=r.flat;o.push(df(2.56,.86,3.5,.12,0,1.2,-.15,e,X.paint)),o.push(df(2.3,.5,1.3,.1,0,1.82,1.02,e,X.paint));for(let e=0;e<6;e++)o.push(Q(1.7,.025,.06,0,2.08,.62+e*.16,2830392,X.dark));o.push(Q(2.58,.07,3.54,0,.92,-.15,15856629,X.paint)),o.push(df(2.08,1.14,1.82,.14,0,2.2,-.62,e,X.paint));let s=[X.glass[0],X.glass[1],.1];o.push(Q(1.86,.66,.05,0,2.34,-1.53,1780797,s,-.14));for(let e of[-1,1])o.push(Q(.05,.62,1.46,e*1.03,2.34,-.62,1780797,s));o.push(Q(1.8,.56,.05,0,2.34,.3,1780797,s)),o.push(Q(.05,.66,.05,0,2.34,-1.54,t,X.dark)),o.push(df(2.14,.08,1.9,.03,0,2.8,-.62,t,X.dark)),o.push(df(1.86,.14,1.66,.06,0,2.9,-.62,Zd,X.snow)),o.push(Q(1.5,.08,.12,0,2.98,-1.32,t,X.dark));for(let e of[-.56,-.19,.19,.56])o.push(Q(.26,.11,.05,e,2.98,-1.39,16774358,[.15,0,.5]));o.push(ff(.09,.11,.16,.7,3.06,.05,16755021,[.15,0,.7],`y`,10));for(let e of[-1,1]){let n=e*1.54;o.push(df(.92,.84,4.3,.34,n,.43,-.05,t,X.rubber));for(let e=-2.1;e<=2.05;e+=.26)o.push(Q(.96,.05,.07,n,.015,e,3422784,X.dark));for(let e=-1.9;e<=1.91;e+=.27)o.push(Q(.96,.045,.07,n,.86,e,3422784,X.dark));for(let t of[-1.62,-.82,-.02,.78,1.58])o.push(ff(.3,.3,.05,n+e*.47,.42,t,4804695,X.steel,`x`,14));o.push(Q(.18,.08,3.6,e*1.32,.98,-.1,15856629,X.paint))}o.push(Q(4.36,.78,.09,0,.62,-2.72,15330543,X.steel,.16)),o.push(Q(4.4,.08,.3,0,.26,-2.78,8818326,X.galv)),o.push(Q(4.36,.06,.16,0,1.03,-2.62,15764480,X.paint)),o.push(df(4.1,.12,.24,.05,0,1.1,-2.6,Zd,X.snow));for(let e of[-1,1])o.push(pf(Z(e*.9,.78,-1.75),Z(e*1.15,.72,-2.62),.075,n,X.steel,8)),o.push(pf(Z(e*.55,1.42,-1.7),Z(e*.8,1,-2.6),.05,13554906,X.galv,8));o.push(ff(.34,.34,3.5,0,.42,2.72,3422784,X.dark,`x`,14)),o.push(Q(3.6,.3,.75,0,.72,2.7,e,X.paint)),o.push(Q(3.72,.06,.85,0,.9,2.7,15856629,X.paint)),o.push(Q(3.56,.03,.7,0,.14,3.2,8818326,X.galv,-.12)),o.push(pf(Z(0,.9,1.62),Z(0,.85,2.4),.09,n,X.steel,8));let c=i.flat;c.push(Q(2.56,.86,3.5,0,1.2,-.15,e,X.paint)),c.push(Q(2.3,.5,1.3,0,1.82,1.02,e,X.paint)),c.push(Q(2.08,1.14,1.82,0,2.2,-.62,e,X.paint)),c.push(Q(2.12,.62,1.86,0,2.34,-.62,1780797,s)),c.push(Q(1.9,.18,1.7,0,2.86,-.62,Zd,X.snow)),c.push(Q(4.36,.78,.1,0,.62,-2.72,15330543,X.steel,.16)),c.push(Q(3.6,.62,.9,0,.56,2.72,3422784,X.dark));for(let e of[-1,1])c.push(Q(.92,.84,4.3,e*1.54,.43,-.05,t,X.rubber));return a.flat.push(Q(3.9,1.3,4.3,0,.75,-.05,e,X.paint)),a.flat.push(Q(2.08,1,1.8,0,2.2,-.6,8006190,X.paint)),a.flat.push(Q(4.3,.8,.12,0,.62,-2.7,15330543,X.steel)),[r,i,a]}function Rf(e,t,n,r,i,a,o,s,c,l,u=4008991,f=15196628){let p=new d().compose(Z(a,o,s),new N().setFromAxisAngle(Z(0,1,0),c),Z(1,1,1)),m=[X.glass[0],X.glass[1],l],h=(e,t)=>{t.applyMatrix4(p),e.push(t)};h(e.flat,Q(r+.16,i+.16,.05,0,0,.01,u,X.paint)),h(e.flat,Q(r,i,.05,0,0,.035,2240575,m)),h(e.flat,Q(r+.1,.07,.07,0,i/2+.01,.06,f,X.paint)),h(e.flat,Q(r+.1,.07,.07,0,-i/2-.01,.06,f,X.paint)),h(e.flat,Q(.07,i,.07,-r/2-.01,0,.06,f,X.paint)),h(e.flat,Q(.07,i,.07,r/2+.01,0,.06,f,X.paint)),h(e.flat,Q(.045,i,.05,0,0,.065,f,X.paint)),h(e.flat,Q(r,.04,.05,0,i*.14,.065,f,X.paint)),h(e.flat,Q(r+.3,.05,.2,0,-i/2-.07,.1,14209733,X.paint)),h(e.flat,df(r+.24,.07,.17,.03,0,-i/2-.015,.11,Zd,X.snow)),h(t.flat,Q(r+.16,i+.16,.05,0,0,.01,f,X.paint)),h(t.flat,Q(r,i,.05,0,0,.04,2240575,m)),n&&h(n.flat,Q(r,i,.05,0,0,.03,2240575,m))}function zf({w:e,d:n,wallH:r,fullH:i,rise:a,levels:o,style:s,tint:c,roofTint:l,rng:u,signUv:f,localGround:p,look:m=null,dormers:h=!1,awning:g=!1,rack:_=!1}){let v=bf(),y=bf(),b=bf(),x=s===`iron`?`iron`:`wood`,S=lf(x,c),C=Math.max(.55,i-r+.42),w=i-C,T=C+w/2,E=m?.trim??4863268,D=m?.plinth??13620187,O=m?.outer??4008991,k=m?.frame??15196628;v.concrete.push(hf(`concrete`,e+.18,C,n+.18,0,C/2,0,D,0,0,0,u()*2,u())),v[x].push(hf(x,e,w,n,0,T,0,c,0,0,0,u()*3,u()*3)),y.flat.push(Q(e+.1,C,n+.1,0,C/2,0,lf(`concrete`,D),X.fabric)),y.flat.push(Q(e,w,n,0,T,0,S,X.fabric)),b.flat.push(Q(e,i,n,0,i/2,0,S,X.fabric));for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.flat.push(Q(.2,w,.2,t*e/2,T,r*n/2,E,X.fabric));v.flat.push(Q(e+.1,.14,n+.1,0,i-.07,0,E,X.fabric)),v.flat.push(Q(e+.06,.07,n+.06,0,C+.02,0,E,X.fabric));for(let t=1;t<o;t++)v.flat.push(Q(e+.08,.09,n+.08,0,i-r+t*2.9,0,E,X.fabric));let A=Math.max(1,Math.floor(e/3.2)),j=Math.floor(A/2),M=p(0,n/2)>=p(0,-n/2)?1:-1,N=-e/2+(j+.5)/A*e,P=e>=n,F=P?n:e,ee=P?e:n,I=F/2+.55,L=ee/2+.45,R=Math.atan2(a,I),z=Math.hypot(I,a),B=bf(),te=bf(),V=bf(),ne=m?.snow??.9,re=m?.roofFar?lf(`iron`,l):Zd,ie=m?.roofFar?X.paint:X.snow;for(let e of[-1,1]){let n=e*R,r=e*I/2,o=i+a/2,s=Math.cos(R),c=e*Math.sin(R);B.iron.push(hf(`iron`,L*2,.09,z,0,o+s*.05,r+c*.05,l,n,0,0,u()*2));let d=vf(L*2-.2,z*ne,.3+u()*.14,u);d.rotateX(n);let f=(.98-ne)/2*z;d.translate(0,o+s*.1+Math.sin(R)*f,r+c*.1-e*Math.cos(R)*f),B.flat.push(cf(d,Zd,X.snow)),B.flat.push(Q(L*2+.06,.2,.07,0,i-.06,e*I,E,X.fabric)),B.flat.push(ff(.065,.065,L*2,0,i-.05,e*(I+.08),8818326,X.galv,`x`,6));for(let e of[-1,1])B.flat.push(Q(.09,.22,z+.05,e*L,o+s*.01,r+c*.01,E,X.fabric,n));B.flat.push(Q(L*2,.04,.6,0,i-.01,e*(I-.3),7034688,X.fabric));let p=Math.floor(L*1.1);for(let n=0;n<p;n++){if(u()>.55)continue;let n=.16+u()*.34,r=new t(.028+u()*.02,n,4);r.rotateX(Math.PI);let a=(u()-.5)*L*1.9;P&&e===M&&Math.abs(a-N)<2.3||(r.translate(a,i-.12-n/2,e*(I+.09)),B.flat.push(cf(r,14675707,[.18,.05,0])))}}B.flat.push(df(L*2-.15,.2,.52,.08,0,i+a+.1,0,Zd,X.snow)),te.flat.push(_f(I,L,a+.16,i+.04,re,ie)),te.flat.push(Q(L*2+.05,.16,I*2+.05,0,i-.05,0,lf(`iron`,l),X.paint)),V.flat.push(_f(I,L,a+.1,i,re,ie));let ae=1/Jd.wood,H=ee/2,oe=F/2;for(let e of[-1,1]){let t=e*H,n=[t,i,-oe],r=[t,i,oe],o=[t,i+a,0],s=e>0?gf(n,o,r,ae):gf(n,r,o,ae);B.wood.push(cf(s,c)),te.flat.push(cf(e>0?gf(n,o,r):gf(n,r,o),S,X.fabric))}let se=(u()<.5?-1:1)*ee*(.16+u()*.16),ce=(u()<.5?-1:1)*Math.min(.8,F*.12),le=i+a*(1-Math.abs(ce)/I)-.3,ue=1.25+u()*.4;if(s===`iron`?(B.flat.push(ff(.11,.11,ue,se,le+ue/2,ce,4804695,X.steel,`y`,8)),B.flat.push(ff(.2,.13,.12,se,le+ue+.04,ce,3422784,X.steel,`y`,8))):(B.concrete.push(hf(`concrete`,.62,ue,.62,se,le+ue/2,ce,11048070)),B.flat.push(Q(.74,.07,.74,se,le+ue+.02,ce,7300186,X.fabric)),B.flat.push(ff(.11,.11,.22,se,le+ue+.15,ce,3817287,X.steel,`y`,8)),B.flat.push(df(.56,.08,.56,.03,se,le+ue+.09,ce,Zd,X.snow))),te.flat.push(Q(.6,ue,.6,se,le+ue/2,ce,lf(`concrete`,11048070),X.fabric)),h){let e=lf(`iron`,l),t=Math.max(2,Math.floor(ee/3.4));for(let n of[-1,1]){let r=bf();for(let n=0;n<t;n++)bl(Bf,r.flat,-ee/2+(n+.5)/t*ee,i+a*.12,i,I,a,.82,a*.56,e);n<0&&xf(r,new d().makeRotationY(Math.PI)),B.flat.push(...r.flat)}}if(!P){let e=new d().makeRotationY(Math.PI/2);xf(B,e),xf(te,e),xf(V,e)}for(let e of Object.keys(B))v[e].push(...B[e]);for(let e of Object.keys(te))y[e].push(...te[e]);for(let e of Object.keys(V))b[e].push(...V[e]);let de=e=>i-r+1.55+e*2.9,fe=()=>u()<.72?.55+u()*.45:.015;for(let t=0;t<A;t++){let r=-e/2+(t+.5)/A*e;for(let e of[-1,1])for(let i=0;i<o;i++)(e!==M||i!==0||t!==j)&&Rf(v,y,b,1.12,1.26,r,de(i),e*(n/2+.005),e>0?0:Math.PI,fe(),O,k)}let pe=Math.floor(n/4);for(let t=0;t<pe;t++){let r=-n/2+(t+.5)/pe*n;for(let t of[-1,1])for(let n=0;n<o;n++)Rf(v,y,null,.95,1.1,t*(e/2+.005),de(n),r,t*Math.PI/2,fe(),O,k)}if(g){let t=e>=n,a=t?e:n,o=(t?n:e)/2,s=i-r+2.9+.12;for(let e of[-1,1]){let n=hf(`iron`,a+.5,.07,1.25,0,s,e*(o+.5),l,e*.42),r=Q(a+.55,.09,.06,0,s-.27,e*(o+1.08),15790057,X.paint),i=Q(a+.5,.08,1.25,0,s,e*(o+.5),lf(`iron`,l),X.paint,e*.42);if(!t){let e=new d().makeRotationY(Math.PI/2);n.applyMatrix4(e),r.applyMatrix4(e),i.applyMatrix4(e)}v.iron.push(n),v.flat.push(r),y.flat.push(i)}}let me=(e,t,n)=>{C-p(e,t)>1.45&&Rf(v,y,null,.86,.46,e,C-.56,t,n,u()<.4?.5:.015)};for(let t=0;t<A;t++){let r=-e/2+(t+.5)/A*e;me(r,n/2+.095,0),me(r,-n/2-.095,Math.PI)}for(let t=0;t<pe;t++){let r=-n/2+(t+.5)/pe*n;me(e/2+.095,r,Math.PI/2),me(-e/2-.095,r,-Math.PI/2)}let he=bf(),ge=bf(),_e=N*M,ve=C,ye=n/2;he.flat.push(Q(1.32,2.2,.06,_e,ve+1.1,ye+.02,15196628,X.paint)),he.flat.push(Q(1.12,2.08,.07,_e,ve+1.05,ye+.04,5911328,X.paint)),he.flat.push(Q(.7,.62,.02,_e,ve+1.56,ye+.08,2240575,[X.glass[0],X.glass[1],.85])),he.flat.push(mf(.05,_e+.42,ve+1.02,ye+.1,13554906,X.galv,1,1,1,6,4));let be=m?.porch?2.1:0,U=Math.min(ve-.08,p(N,M*(n/2+1+be))),xe=ve-U,Se=Math.max(1,Math.min(16,Math.round(xe/.19))),Ce=xe/Se;for(let e=0;e<Se;e++){let t=ve-e*Ce,n=t-U+.35;he.concrete.push(hf(`concrete`,1.9,n,.34,_e,t-n/2,ye+be+.2+e*.3,14870254))}let we=ye+be+.2+Se*.3;if(Se>3)for(let e of[-1,1]){let t=_e+e*.92;he.flat.push(pf(Z(t,ve+.95,ye+be+.15),Z(t,U+.95,we),.024,3422784,X.steel,6)),he.flat.push(Q(.04,.96,.04,t,U+.48,we,3422784,X.steel))}let Te=ve+2.5;if(m?.porch)Al(Bf,he,ge,{doorX:_e,doorZ:ye,doorBase:ve,depth:be,ground:(e,t)=>p(M*e,M*t),roofHex:l,rng:u});else{he.iron.push(hf(`iron`,2.5,.07,1.7,_e,Te,ye+.78,l,.2));let e=vf(2.36,1.56,.24,u);e.rotateX(.2),e.translate(_e,Te+.05,ye+.78),he.flat.push(cf(e,Zd,X.snow));let t=Math.min(ve,p(N,M*(n/2+1.45)))-.1;for(let e of[-1,1])he.flat.push(Q(.13,Te-t,.13,_e+e*1.08,(Te+t)/2,ye+1.45,6047280,X.fabric))}if(he.flat.push(Q(.16,.26,.12,_e+.86,ve+2.12,ye+.08,2830392,X.dark)),he.flat.push(Q(.1,.17,.03,_e+.86,ve+2.12,ye+.15,16769709,[.15,0,1])),ge.flat.push(Q(1.2,2.1,.08,_e,ve+1.05,ye+.03,5911328,X.paint)),m?.porch||ge.flat.push(Q(2.5,.2,1.6,_e,Te,ye+.75,Zd,X.snow,.2)),ge.flat.push(Q(1.9,xe+.2,Se*.3,_e,ve-(xe+.2)/2,ye+be+.05+Se*.3/2,lf(`concrete`,14870254),X.fabric)),f){let t=m?.porch?Math.min(2.3,e*.4):Math.min(3.4,e*.5),n=m?.porch?ve+2.86:Math.min(Te+.62,i-.42),r=ye+be+(m?.porch?.12:.05);he.flat.push(Q(t+.16,.86,.09,_e,n,r,4008991,X.fabric)),he.atlas.push(yf(t,.72,f,_e,n,r+.055)),ge.atlas.push(yf(t,.72,f,_e,n,r+.05))}if(_){let e=_e+(_e>0?-3.3:3.3),t=Math.max(0,p(M*e,M*(n/2+1.1)));yl(Bf,he.flat,e,t,ye+1.1,0,u)}if(M<0){let e=new d().makeRotationY(Math.PI);xf(he,e),xf(ge,e)}for(let e of Object.keys(he))v[e].push(...he[e]);for(let e of Object.keys(ge))y[e].push(...ge[e]);return[v,y,b]}var Bf={box:Q,softBox:df,cyl:ff,bar:pf,ball:mf,tbox:hf,surf:cf,triGeo:gf,roofPrism:_f,snowSlab:vf,atlasQuad:yf,newParts:bf,transformParts:xf,flatOf:lf,addWindow:Rf,addSkiRack:yl,PBR:X,SNOW:Zd,V:Z,TILE:Jd},Vf=e=>`#${e.toString(16).padStart(6,`0`)}`;function Hf(e,t,n,r,i=`bold`){let a=r;do e.font=`${i} ${a}px system-ui, -apple-system, 'Segoe UI', sans-serif`,a-=2;while(e.measureText(t).width>n&&a>12)}function Uf(e,t,n,r,i,a,o){let s=Vf(Ud[t.difficulty]??Ud.easy);e.fillStyle=`#f8f9fa`,e.fillRect(r,i,a,o),e.fillStyle=s,e.fillRect(r,i,132,o),e.fillRect(r,i+o-10,a,10),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(r+66,i+80,50,0,Math.PI*2),e.fill(),e.fillStyle=s,e.font=`bold 62px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+66,i+83),e.fillStyle=`#ffffff`,e.font=`bold 19px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(Wd[t.difficulty]??`ТРАССА`,r+66,i+158),e.fillStyle=`#14181f`,Hf(e,t.name,a-156,46),e.fillText(t.name,r+258,i+70),e.fillStyle=`#495057`,e.font=`26px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(`${Math.round(t.length)} м · −${Math.round(t.drop)} м`,r+258,i+134)}function Wf(e,t,n,r,i,a,o){e.fillStyle=Vf(Ud[t.difficulty]??Ud.easy),e.fillRect(r,i,a,o),e.fillStyle=`#ffffff`,e.font=`bold 124px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+96,i+o/2+6),Hf(e,t.name.toUpperCase(),a-200,40),e.fillText(t.name.toUpperCase(),r+268,i+o/2+2)}function Gf(e,t,n){let r=[...ll,[`ПОСАДКА`,`#1c64d8`],[`ВЫСАДКА`,`#d9262e`]],i=e.slice(0,48),a=i.length*2+t.length+r.length+n.length,o=Math.ceil(a/4),s=document.createElement(`canvas`);s.width=1536,s.height=o*192;let c=s.getContext(`2d`),l=new Map,u=0,d=e=>{let t=u++,n=t%4*384,r=Math.floor(t/4)*192;return l.set(e,[t%4/4+.5/s.width,1-(Math.floor(t/4)+1)/o+.5/s.height,1/4-1/s.width,1/o-1/s.height]),[n,r]};c.textAlign=`center`,c.textBaseline=`middle`,i.forEach((e,t)=>{let[n,r]=d(e);Uf(c,e,t+1,n,r,384,192);let[i,a]=d(`marker:${e.name}`);Wf(c,e,t+1,i,a,384,192)});for(let e of t){let[t,n]=d(`lift:${e.id}`);c.fillStyle=`#12263f`,c.fillRect(t,n,384,192),c.fillStyle=`#f2c014`,c.fillRect(t,n,384,9),c.fillRect(t,n+192-9,384,9),c.fillStyle=`#ffffff`,Hf(c,e.name.toUpperCase(),354,44),c.fillText(e.name.toUpperCase(),t+192,n+74),c.fillStyle=`#ffd98a`,c.font=`bold 32px system-ui, -apple-system, 'Segoe UI', sans-serif`,c.fillText(`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м`,t+192,n+138)}for(let[e,t,n]of r){let[r,i]=d(e);c.fillStyle=t,c.fillRect(r,i,384,192),n||(c.strokeStyle=`rgba(255,255,255,0.85)`,c.lineWidth=6,c.strokeRect(r+10,i+10,364,172)),c.fillStyle=`#ffffff`,Hf(c,e,328,74),c.fillText(e,r+192,i+96+3)}for(let e of n){let[t,n]=d(`house:${e}`);c.fillStyle=`#1f3a5f`,c.fillRect(t,n,384,192),c.strokeStyle=`#e9ecef`,c.lineWidth=8,c.strokeRect(t+12,n+12,360,168),c.fillStyle=`#ffffff`,Hf(c,e,324,82),c.fillText(e,t+192,n+96+3)}let f=new Ot(s);return f.colorSpace=be,f.anisotropy=8,{tex:f,uvs:l}}function Kf(){let e=document.createElement(`canvas`);e.width=2048,e.height=384;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,384);n.addColorStop(0,`#d32f2f`),n.addColorStop(1,`#a51d1d`),t.fillStyle=n,t.fillRect(0,0,2048,384),t.fillStyle=`rgba(255,255,255,0.1)`,t.beginPath(),t.moveTo(0,384);for(let[e,n]of[[0,300],[180,190],[310,262],[520,110],[700,240],[860,170],[1040,268],[1230,120],[1420,250],[1600,150],[1790,262],[1920,200],[2048,280]])t.lineTo(e,n);t.lineTo(2048,384),t.closePath(),t.fill(),t.fillStyle=`#f2c014`,t.fillRect(0,0,2048,18),t.fillRect(0,366,2048,18),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`rgba(70,8,8,0.55)`,t.font=`900 208px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillText(q.name.toUpperCase(),1030,158),t.fillStyle=`#ffffff`,t.fillText(q.name.toUpperCase(),1024,150),t.font=`600 48px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillStyle=`#ffe9b0`,t.fillText(q.bannerLine,1024,316);let r=new Ot(e);return r.colorSpace=be,r.anisotropy=8,r}var qf=class{constructor(e,t){let n=.5,r=[],i=new G,a=(e,t,n,r)=>{let i=new G().lerpVectors(e,t,n);return i.y-=r*4*n*(1-n),i};for(let t=0;t<e.length-1;t++){let n=e[t],i=e[t+1],o=Math.hypot(i.x-n.x,i.z-n.z),s=Math.min(1.8,o*.011),c=Math.max(3,Math.ceil(o/4));for(let e=0;e<c;e++)r.push(a(n,i,e/c,s))}r.push(e[e.length-1].clone()),this.centerline=r;let o=(e,t)=>e.map((n,r)=>{let a=e[Math.max(0,r-2)],o=e[Math.min(e.length-1,r+2)];return i.set(o.x-a.x,0,o.z-a.z).normalize(),new G(n.x-i.z*t*kd*.5,n.y,n.z+i.x*t*kd*.5)}),s=o(r,1),c=o(r,-1).reverse();this.upLine=s,this.downLine=c;let l=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new G(e.x+Math.cos(n)*kd*.5,e.y,e.z+Math.sin(n)*kd*.5))}return r},u=l(r[r.length-1],s[s.length-1],c[0]),d=l(r[0],c[c.length-1],s[0]),f=[...s,...u,...c,...d,s[0].clone()],p=0,m=[0];for(let e=1;e<f.length;e++)p+=f[e].distanceTo(f[e-1]),m.push(p);let h=0;for(let e=1;e<s.length;e++)h+=s[e].distanceTo(s[e-1]);this.length=p,this.upLength=h,this.ds=n,this.count=Math.floor(p/n),this.samples=new Float32Array(this.count*3);let g=0;for(let e=0;e<this.count;e++){let t=e*n;for(;g<m.length-2&&m[g+1]<t;)g++;let r=(t-m[g])/Math.max(1e-6,m[g+1]-m[g]);this.samples[e*3]=f[g].x+(f[g+1].x-f[g].x)*r,this.samples[e*3+1]=f[g].y+(f[g+1].y-f[g].y)*r,this.samples[e*3+2]=f[g].z+(f[g+1].z-f[g].z)*r}}at(e,t){let n=(e%this.length+this.length)%this.length/this.ds,r=Math.floor(n)%this.count,i=(r+1)%this.count,a=n-Math.floor(n),o=this.samples;return t.set(o[r*3]+(o[i*3]-o[r*3])*a,o[r*3+1]+(o[i*3+1]-o[r*3+1])*a,o[r*3+2]+(o[i*3+2]-o[r*3+2])*a),t}};function Jf(e,{markWorldOpaque:t,colliders:n,shadows:r}){let i=e.meta.resort,a=new He;a.name=`karakol_resort`;let o=sf(2344),s=sf(90417),c=new ee,l=Sf(t),u=new Cf(240),f=(t,n)=>e.sampleHeight(t,n),p=(t,n,i,a,s,c,l=o)=>{let u=e.sampleTerrain(t,n);r.push({x:t,y:u.y,z:n,nx:u.nx,ny:u.ny,nz:u.nz,radius:i,height:a,opacity:s,kind:c,seed:l()})},m=[],h=[],g=[],_=i.lifts.map((t,r)=>{let a=t.points,s=t.authored?sf(Ll(t.id)):o,c=a.map((e,t)=>t===0||t===a.length-1?Vd:7.6+s()*2.8),l=e=>f(a[e].x,a[e].z)+c[e];for(let e=0;e<6;e++)for(let e=0;e<a.length-1;e++){let t=a[e],n=a[e+1],r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.min(1.8,r*.011),o=0,s=l(e),u=l(e+1);for(let e=1;e<14;e++){let r=e/14,a=s+(u-s)*r-i*4*r*(1-r),c=f(t.x+(n.x-t.x)*r,t.z+(n.z-t.z)*r);o=Math.max(o,c+Hd-a)}o>0&&(e>0&&(c[e]=Math.min(24,c[e]+o*.7)),e+1<a.length-1&&(c[e+1]=Math.min(24,c[e+1]+o*.7)))}q.plainStructures&&ud(a,c,f,q.plainStructures.boardingClearM);let u=a.map((e,t)=>new G(e.x,l(t),e.z)),d=new qf(u);for(let e=1;e<a.length-1;e++){let t=a[e-1],r=a[e+1],i=Math.atan2(r.x-t.x,r.z-t.z),o=f(a[e].x,a[e].z),c=Math.atan2(u[e+1].y-u[e-1].y,Math.hypot(r.x-t.x,r.z-t.z));m.push({x:a[e].x,z:a[e].z,gy:o,h:u[e].y-o,yaw:i,pitch:c,near:!1,mesh:null}),n.push({x:a[e].x,y:o,z:a[e].z,r:.62,h:u[e].y-o,kind:`lift tower`}),p(a[e].x,a[e].z,1.2,u[e].y-o,.62,3,s)}let _=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new G(e.x+Math.cos(n)*kd*.5,e.y,e.z+Math.sin(n)*kd*.5))}return r},v=d.centerline;h.push([...d.upLine,..._(v[v.length-1],d.upLine[d.upLine.length-1],d.downLine[0]),...d.downLine,..._(v[0],d.downLine[d.downLine.length-1],d.upLine[0]),d.upLine[0]]);let y=(e,t)=>new Pe(t.x-e.x,t.z-e.z).normalize(),b=y(a[0],a[1]),x=y(a[a.length-2],a[a.length-1]),S=(e,r,i)=>{let a=f(e.x,e.z),o=Math.atan2(r.x,r.y),l=new ee;l.position.set(e.x,i?u[0].y:u[u.length-1].y,e.z),g.push({p:e,gy:a,yaw:o,isBase:i,liftId:t.id,wheel:l,ropeY:c[i?0:c.length-1]+.1}),n.push({x:e.x,y:a,z:e.z,r:3.2,h:7,kind:`lift station`});let d=e.x+Math.cos(o)*5.6,m=e.z-Math.sin(o)*5.6;if(n.push({x:d,y:a,z:m,r:2.2,h:3.2,kind:`lift station`}),q.plainStructures){let t=i?o:o+Math.PI;for(let[r,i]of sd()){let a=e.x+r*Math.cos(t)+i*Math.sin(t),o=e.z-r*Math.sin(t)+i*Math.cos(t);n.push({x:a,y:f(a,o),z:o,r:.45,h:6,kind:`lift station`})}}return p(e.x,e.z,5.8,6.5,.62,1,s),l},C=S(a[0],b,!0),w=S(a[a.length-1],x,!1),T=a[a.length-1],E=null,D=1/0;for(let e of i.pistes)if(e.groomed)for(let t=0;t<e.points.length-3;t++){let n=e.points[t],r=Math.hypot(n[0]-T.x,n[1]-T.z);if(r<52||r>190)continue;let i=e.points[Math.min(e.points.length-1,t+2)],a=Math.hypot(i[0]-n[0],i[1]-n[1]),o=(n[2]-i[2])/Math.max(1,a);if(o<.09||o>.42)continue;let s=r+t*2;s<D&&(D=s,E={x:n[0],z:n[1],yaw:Math.atan2(i[0]-n[0],-(i[1]-n[1])),piste:e.name})}if(!E){let t=T.x-x.x*16,n=T.z-x.y*16,r=e.sampleTerrain(t,n);E={x:t,z:n,yaw:Math.atan2(-r.gx,r.gz),piste:``}}return{idx:r,id:t.id,name:t.name,seats:t.seats||2,length:t.length,baseElev:t.baseElev,topElev:t.topElev,base:{x:a[0].x,y:f(a[0].x,a[0].z),z:a[0].z,dirX:b.x,dirZ:b.y},top:{x:T.x,y:f(T.x,T.z),z:T.z},exit:E,loop:d,phase:s()*Rd,ownRand:t.authored?s:null,speed:zd,chairCount:Math.floor(d.length/Rd),baseWheel:C,topWheel:w,playerChair:-1}}),v=()=>{},y=new wf(e=>v(e));y.name=`resort_instances`,a.add(y);let b=e=>m.map(t=>(e(t),c.updateMatrix(),{x:t.x,y:t.gy+t.h/2,z:t.z,r:t.h/2+3.2,m:c.matrix.elements.slice(),tower:t})),x=new Ef(y,b(e=>{c.position.set(e.x,e.gy-.5,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,e.h+.96,1)}),[{geo:Pf(),mat:l.flat,max:2600}],`resort_tower_shaft`,8),S=new Ef(y,b(e=>{c.position.set(e.x,e.gy+e.h,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,1,1)}),[{geo:Ff(),mat:l.flat,max:2600}],`resort_tower_head`,8);m.forEach((e,t)=>{e.seed=5300+t});let C=e=>(e.mesh||(e.mesh=new te(Nf(e.h,e.pitch,sf(e.seed),oe(e.x,e.z,1.1),!!q.plainStructures),l.flat),e.mesh.position.set(e.x,e.gy,e.z),e.mesh.rotation.y=e.yaw,e.mesh.updateMatrix(),e.mesh.matrixAutoUpdate=!1,y.add(e.mesh),e.mesh.updateWorldMatrix(!0,!1)),e.mesh),w=new G(0,1,0),T=new G,E=[];for(let e of h)for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];T.subVectors(r,n);let i=T.length();i<1e-4||(c.position.copy(n).addScaledVector(T,.5),c.quaternion.setFromUnitVectors(w,T.normalize()),c.scale.set(1,i+.02,1),c.updateMatrix(),E.push({x:c.position.x,y:c.position.y,z:c.position.z,r:i/2+.4,m:c.matrix.elements.slice()}))}c.quaternion.identity(),c.scale.set(1,1,1);let D=e=>cf(new Ge(.03,.03,1,e,1,!0),2369582,X.dark),O=new Ef(y,E,[{geo:D(6),mat:l.rope,max:ef,capacity:Math.min(E.length,420)},{geo:D(3),mat:l.rope,max:3200}],`resort_rope`,18),k=new Map,A=[],j=[],M=[...new Set(_.map(e=>e.seats))];for(let e of M){let t=_.filter(t=>t.seats===e).reduce((e,t)=>e+t.chairCount,0),[n,r,i]=Df(e,q.plainStructures?.chair);k.set(e,[new Tf(y,n,l.flat,Math.min(t,16),`resort_chair${e}_lod0`),new Tf(y,r,l.flat,Math.min(t,90),`resort_chair${e}_lod1`),new Tf(y,i,l.flat,t,`resort_chair${e}_lod2`)])}for(let e of _)for(let t=0;t<e.chairCount;t++){let n={lift:e,i:t,riders:[]};A.push(n);let r=e.seats*.29,i=e.ownRand||o;for(let a=0;a<e.seats;a++){if(i()>.34)continue;let o=e.seats===1?0:-r+r*2*(a+.5)/e.seats,s={lift:e,chair:t,sx:o,color:Gd[Math.floor(i()*Gd.length)]};j.push(s),n.riders.push(s)}}let P=sf(3301);for(let e of A){let{lift:t}=e,n=t.seats*.29;for(let r=0;r<t.seats;r++){let i=t.seats===1?0:-n+n*2*(r+.5)/t.seats,a=t.ownRand||P;if(e.riders.some(e=>Math.abs(e.sx-i)<.01)||a()>Md)continue;let o={lift:t,chair:e.i,sx:i,extra:!0,color:Gd[Math.floor(a()*Gd.length)]};j.push(o),e.riders.push(o)}}for(let e of _)e.chairSlots=A.filter(t=>t.lift===e);for(let e of j){let t=e.lift.ownRand||s,n=t();e.variant=n<.42?0:n<.68?1:n<.88?2:3,e.jacket=new H(e.color),e.pants=new H(Kd[Math.floor(t()*Kd.length)])}let F=Math.max(1,j.length),I=Of.map(e=>new Tf(y,kf(e),l.tinted,Math.min(F,12),`resort_rider_${e}_lod0`,!0)),L=[!1,!0].map(e=>new Tf(y,Af(e),l.tinted,Math.min(F,120),`resort_rider_${e?`board`:`ski`}_lod1`,!0)),R=new Tf(y,jf(),l.tinted,F,`resort_rider_lod2`,!0),[z,B]=Mf(q.plainStructures?.wheelRim),V=new Tf(y,z,l.flat,_.length*2,`resort_wheel_lod0`),ne=new Tf(y,B,l.flat,_.length*2,`resort_wheel_lod1`),re=new G,ie=new G,ae=(e,t,n,r)=>{let i=t*(e.loop.length/e.chairCount)+e.phase;e.loop.at(i,re),e.loop.at(i+1.2,ie);let a=Math.atan2(-(ie.x-re.x),-(ie.z-re.z)),o=Math.sin(n*.9+t*1.7)*.022;return r.position.copy(re),r.rotation.set(o,a,Math.sin(n*.63+t)*.016,`YXZ`),i};function oe(e,t,n=.2){return g.some(r=>{let i=r.isBase?r.yaw:r.yaw+Math.PI,a=e-r.p.x,o=t-r.p.z,s=a*Math.cos(i)-o*Math.sin(i),c=a*Math.sin(i)+o*Math.cos(i),l=(r.isBase?-1:1)*kd*.5;return c>=-n&&c<=14+n&&Math.abs(s-l)<=1.5+n})}let se=[],ce=new Set;i.pistes.forEach(e=>{e.name&&!ce.has(e.name)&&e.points.length>4&&(ce.add(e.name),se.push(e)),e.points.length>=3&&o()});let le=e=>(e||``).replace(/^[\d\s|]+/,``).trim(),ue=Gf(se,_,[...new Set(i.buildings.map(e=>le(e.name)).filter(Boolean))]);l.atlas.map=ue.tex;let de=[],fe=[];for(let t of se){let n=ue.uvs.get(t);if(!n)continue;let r=t.points[1],i=t.points[3],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1,o=(i[0]-r[0])/a,s=(i[1]-r[1])/a,c=r[0],l=r[1];for(let n=3;n<36&&(c=r[0]-s*n,l=r[1]+o*n,!((!t.groomed||e.samplePisteSdf(c,l)>1.2)&&!oe(c,l,1)));n+=1.5);let u=f(c,l),p=Math.atan2(-o,-s),m=Math.sin(p),h=Math.cos(p);de.push(yf(1.7,.85,n,c+m*.035,u+2.05,l+h*.035,p)),de.push(yf(1.7,.85,n,c-m*.035,u+2.05,l-h*.035,p+Math.PI));let g=[Q(1.78,.93,.06,0,2.05,0,3422784,X.dark),df(1.72,.07,.11,.03,0,2.54,0,Zd,X.snow),ff(.04,.05,2.5,-.62,.95,-.05,8818326,X.galv,`y`,8),ff(.04,.05,2.5,.62,.95,-.05,8818326,X.galv,`y`,8),ff(.16,.18,.1,-.62,-.02,-.05,3422784,X.dark,`y`,8),ff(.16,.18,.1,.62,-.02,-.05,3422784,X.dark,`y`,8)],_=new d().compose(Z(c,u,l),new N().setFromAxisAngle(w,p),Z(1,1,1));for(let e of g)e.applyMatrix4(_),fe.push(e)}de.length&&(a.add(new te(cc(de),l.atlas)),a.add(new te(cc(fe),l.flat)));for(let e of g){let t=(e.isBase?1:-1)*5.6,n=e.isBase?-1:1,r=e.isBase?e.yaw:e.yaw+Math.PI,a=Math.cos(r),o=Math.sin(r),c=(t,n)=>f(e.p.x+t*a+n*o,e.p.z-t*o+n*a)-(e.gy-.1),l=q.plainStructures,p=i.lifts.find(t=>t.id===e.liftId),m=l?dd(Bf,{side:n,cabX:t,ropeY:e.ropeY,color:p.color,roof:l.boothRoofs[p.name]??`#8d9195`,shed:l.shedLifts.includes(p.name),nameUv:ue.uvs.get(`lift:${e.liftId}`),boardUv:ue.uvs.get(e.isBase?`ПОСАДКА`:`ВЫСАДКА`),ground:c}):If(e.isBase,n,t,ue.uvs,e.liftId,s,c),h=new d().compose(Z(e.p.x,e.gy-.1,e.p.z),new N().setFromAxisAngle(w,e.isBase?e.yaw:e.yaw+Math.PI),Z(1,1,1));m.forEach(e=>xf(e,h)),u.add(e.p.x,e.gy,e.p.z,m)}let pe=[10251071,9067059,11566154,8081196,13218447,14275269],me=[13736546,12419664,14725754,11696712,15785152,16183782],he=[9213856,5210015,10112320,6586474],ge=[9386546,3499598,4281194,7370108];for(let e of i.buildings){let t=Math.max(4,e.w),r=Math.max(4,e.d),i=Math.min(q.plainStructures?.maxLevels??3,Math.max(1,e.levels||1)),a=2.9*i,c=Math.cos(e.angle),l=Math.sin(e.angle),m=1/0;for(let[n,i]of[[-t/2,-r/2],[t/2,-r/2],[t/2,r/2],[-t/2,r/2]])m=Math.min(m,f(e.x+n*c-i*l,e.z+n*l+i*c));let h=m-.25,g=f(e.x,e.z),_=a+Math.max(0,g-h),v=new d().compose(new G(e.x,h,e.z),new N().setFromAxisAngle(w,-e.angle),new G(1,1,1)),y=Math.floor(o()*pe.length),b=Math.min(4.2,(t>=r?r:t)*.42),x=Math.max(t,r)>Math.min(t,r)*2.6||s()<.14,S=le(e.name),C=x?he[Math.floor(s()*he.length)]:me[y],T=ge[Math.floor(s()*ge.length)],E=sf(Math.floor(s()*1e9)),D=(t,n)=>f(e.x+t*c-n*l,e.z+t*l+n*c)-h,O=dl(e),k=O?cl[O.kind]??null:null,A=O?.levels??i,j=2.9*A,M=j+(_-a),P=O?.sign??null,F=P?ue.uvs.get(P):S?ue.uvs.get(`house:${S}`):null,ee={w:t,d:r,fullH:M,wallH:j,rng:E},I;if(q.plainStructures)I=fd(Bf,{w:t,d:r,wallH:j,fullH:M,rng:E,signUv:F,localGround:D});else if(O?.kind===`aframe`){let t=O.faceTo??[e.x+c,e.z+l],n=t[0]-e.x,r=t[1]-e.z;I=Tl(Bf,{...ee,roof:O.roof,main:!!O.main,honey:!!O.honey,signUv:F,subUv:O.sub?ue.uvs.get(O.sub):null,faceLocal:[n*c+r*l,-n*l+r*c],localGround:D})}else I=O?.kind===`capsule`?El(Bf,ee):O?.kind===`yurt`?Dl(Bf,ee):O?.kind===`dome`?Ol(Bf,ee):zf({w:t,d:r,wallH:j,fullH:M,rise:b,levels:A,style:O?O.kind===`shed`?`iron`:`wood`:x?`iron`:`wood`,tint:k?.tint??(O?.kind===`shed`?9213856:C),roofTint:O?.roof??T,rng:E,signUv:F,localGround:D,look:k,dormers:!!O?.dormers,awning:!!O?.awning,rack:!!O?.rack});if(I.forEach(e=>xf(e,v)),u.add(e.x,h,e.z,I),n.push({x:e.x,y:g,z:e.z,r:Math.min(t,r)*.5+.4,h:a+b,kind:`building`}),Math.max(t,r)>Math.min(t,r)*1.6){let i=(Math.max(t,r)-Math.min(t,r))*.5,o=t>=r?c:-l,s=t>=r?l:c;for(let c of[-1,1])n.push({x:e.x+o*i*c,y:g,z:e.z+s*i*c,r:Math.min(t,r)*.5+.4,h:a+b,kind:`building`})}p(e.x,e.z,Math.max(t,r)*.6,a+b,.62,1)}let _e=sf(61803),ve=(t,n,i,a)=>{let o=t.angle??t.yaw,s=Math.cos(o),c=Math.sin(o),l=1/0;for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=e*t.w/2,i=n*t.d/2;l=Math.min(l,f(t.x+r*s-i*c,t.z+r*c+i*s))}let p=l-.25,m=a((e,n)=>f(t.x+e*s-n*c,t.z+e*c+n*s)-p,s,c),h=new d().compose(Z(t.x,p,t.z),new N().setFromAxisAngle(w,-o),Z(1,1,1));m.forEach(e=>xf(e,h)),u.add(t.x,p,t.z,m);let g=e.sampleTerrain(t.x,t.z);r.push({x:t.x,y:g.y,z:t.z,nx:g.nx,ny:g.ny,nz:g.nz,radius:n,height:i,opacity:.62,kind:1,seed:_e()})};if(q.localLandmarks){let{kapriz:t,kaprizTerrace:n,midCafeTerrace:r,rental:a,topDeck:o}=fl,s=[(t.faceTo[0]-t.x)*Math.cos(t.angle)+(t.faceTo[1]-t.z)*Math.sin(t.angle),-(t.faceTo[0]-t.x)*Math.sin(t.angle)+(t.faceTo[1]-t.z)*Math.cos(t.angle)];ve(t,t.w*.6,17,e=>Yc(Bf,{w:t.w,d:t.d,ground:e,rng:sf(7741),signUv:ue.uvs.get(`КАПРИЗ`),faceLocal:s})),ve(n,7,3,e=>kl(Bf,{w:n.w,d:n.d,ground:e,rng:sf(7742),open:`n`,tables:4,umbrellas:2})),ve(r,5,3,e=>kl(Bf,{w:r.w,d:r.d,ground:e,rng:sf(7743),open:`n`,tables:3,awning:!0})),ve(o,8,3,e=>kl(Bf,{w:o.w,d:o.d,ground:e,rng:sf(7744),open:`n`,tables:2,umbrellas:1,letters:`KARAKOL SKI`})),ve(a,4,4,e=>zf({w:a.w,d:a.d,wallH:2.9,fullH:2.9+Math.max(0,e(0,0)),rise:1.25,levels:1,style:`wood`,tint:cl.log.tint,roofTint:3881530,rng:sf(7745),signUv:ue.uvs.get(`ПРОКАТ`),localGround:e,look:{...cl.log,porch:!1},rack:!0}));let c=(e,t,n,r)=>{let i=bf(),a=bf();r(i,a);let o=f(e,t),s=new d().compose(Z(e,o,t),new N().setFromAxisAngle(w,n),Z(1,1,1));xf(i,s),xf(a,s),u.add(e,o,t,[i,a,bf()])},l=(t,n)=>e.samplePisteSdf(t,n)>1.5&&Yf(i,t,n)>8;for(let[e,t]of hl){if(!l(e,t))continue;let[n,r]=Math.hypot(e-ml[0],t-ml[1])<24?ml:[pl.x,pl.z];c(e,t,Math.atan2(n-e,r-t),e=>gl(Bf,e.flat))}let{x:p,z:m,approach:h}=pl;if(l(p,m)){let e=ue.uvs.get(`ПАНОРАМА`);c(p,m,Math.atan2(h[0]-p,h[1]-m),(t,n)=>{t.flat.push(Q(.1,2.3,.1,0,1.15,0,6178352,X.fabric)),t.flat.push(Q(1.74,.9,.05,0,2,0,2830392,X.dark));for(let n of[0,Math.PI]){let r=yf(1.6,.8,e,0,2,.035);r.rotateY(n),t.atlas.push(r)}n.flat.push(Q(1.7,.86,.06,0,2,0,2046559,X.fabric))})}}for(let e of Pl()){let t={x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},n=Dd*e.levels;ve(t,Math.max(e.w,e.d)*.6,n+Od,t=>{let r=n+Math.max(0,t(0,0)),i=sf(Ll(e.id));return q.plainStructures?fd(Bf,{w:e.w,d:e.d,wallH:n,fullH:r,rng:i,signUv:null,localGround:t}):zf({w:e.w,d:e.d,wallH:n,fullH:r,rise:Od,levels:e.levels,style:`wood`,tint:cl.log.tint,roofTint:3881530,rng:i,signUv:null,localGround:t,look:{...cl.log,porch:!1}})})}for(let e of q.plainStructures?.carpets??[]){let[t,n]=[(e.from[0]+e.to[0])/2,(e.from[1]+e.to[1])/2];u.add(t,f(t,n),n,Ed(Bf,e,f))}let ye=_.reduce((e,t)=>t.baseElev<e.baseElev?t:e,_[0]),be=_.find(e=>e.name.includes(`Школьный`))||ye,U=(t,n)=>e.samplePisteSdf(t,n)>Fd&&Yf(i,t,n)>Id&&i.buildings.every(e=>Math.hypot(t-e.x,n-e.z)>Math.max(e.w,e.d)*.7+Ld),xe=(e,t)=>q.localLandmarks?[e,t]:Nu([e,t],U),Se=xe(be.base.x+be.base.dirX*34-be.base.dirZ*16,be.base.z+be.base.dirZ*34+be.base.dirX*16);if(Se){let[e,t]=Se,r=f(e,t),i=Math.atan2(be.base.dirX,be.base.dirZ),o=Math.cos(i),s=-Math.sin(i),c=bf(),p=bf(),m=bf(),h=3883596,g=new d().compose(Z(e,r,t),new N().setFromAxisAngle(w,i),Z(1,1,1));for(let i of[-1,1]){let a=e+o*i*6.2,l=t+s*i*6.2,u=f(a,l),d=u-r;c.flat.push(ff(.15,.19,6.5,i*6.2,d+2.95,0,h,X.steel,`y`,12)),c.concrete.push(hf(`concrete`,.9,.5,.9,i*6.2,d+.1,0,14870254)),c.flat.push(ff(.2,.2,.06,i*6.2,d+3.1,0,2237996,X.dark,`y`,12)),c.flat.push(ff(.2,.2,.06,i*6.2,d+5.9,0,2237996,X.dark,`y`,12)),c.flat.push(mf(.2,i*6.2,d+6.24,0,Zd,X.snow,1,.65,1,10,6)),p.flat.push(ff(.17,.19,6.5,i*6.2,d+2.95,0,h,X.steel,`y`,6)),m.flat.push(Q(.34,6.5,.34,i*6.2,d+2.95,0,h,X.steel)),n.push({x:a,y:u,z:l,r:.34,h:6,kind:`gate post`})}for(let e of[3.82,6.18])c.flat.push(Q(12.24,.1,.1,0,e,0,h,X.steel)),p.flat.push(Q(12.24,.1,.1,0,e,0,h,X.steel));c.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),p.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),m.flat.push(Q(12.1,2.3,.1,0,5,0,11543845,X.paint)),c.flat.push(df(11.6,.1,.16,.04,0,6.27,0,Zd,X.snow));for(let e of[c,p,m])xf(e,g);u.add(e,r,t,[c,p,m]),l.banner.map=Kf();let _=[0,Math.PI].map(e=>{let t=yf(12,2.25,[0,0,1,1],0,5,.035);return t.rotateY(e),t.applyMatrix4(g),t});a.add(new te(cc(_),l.banner))}if([[be.base.x-be.base.dirZ*22-be.base.dirX*10,be.base.z+be.base.dirX*22-be.base.dirZ*10,.5],[ye.base.x+ye.base.dirZ*20-ye.base.dirX*8,ye.base.z-ye.base.dirX*20-ye.base.dirZ*8,2.3]].forEach(([e,t,r])=>{let i=xe(e,t);if(!i)return;let[a,o]=i,s=f(a,o),c=new d().compose(Z(a,s-.04,o),new N().setFromAxisAngle(w,r),Z(1,1,1)),l=Lf();l.forEach(e=>xf(e,c)),u.add(a,s,o,l),n.push({x:a,y:s,z:o,r:2.3,h:3,kind:`groomer`}),p(a,o,2.6,3,.62,1)}),Xl(n,f,i.buildings),q.localLandmarks){let{kapriz:e,kaprizTerrace:t,midCafeTerrace:r,rental:i,topDeck:a}=fl,o=e.faceTo[0]-e.x,s=e.faceTo[1]-e.z,c=[o*Math.cos(e.angle)+s*Math.sin(e.angle),-o*Math.sin(e.angle)+s*Math.cos(e.angle)];Yl(n,f,e,`hotel`,Ad),Yl(n,f,Xc(e,c),`hotel`,6),Yl(n,f,i,`building part`,4.2);for(let e of[t,r,a])Yl(n,f,{x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},`terrace`,jd)}let Ce=[...i.buildings.map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2})),...Object.values(fl).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2}))],we=new Cf(240),Te=Su({kit:Bf,resort:q.runFurniture?i:{...i,pistes:[]},lifts:_,chunks:u,decorChunks:we,colliders:n,groundAt:f,blockers:Ce,rng:sf(52711),inCorridor:(e,t)=>oe(e,t,1),distanceToLift:(e,t)=>Yf(i,e,t),markerUv:e=>ue.uvs.get(`marker:${e.name}`)??null}),Ee=[];{let t={kit:Bf,chunks:we,groundAt:f,rng:sf(52712),spots:Ee};ju(t,g,(e,t)=>oe(e,t,1)),q.localLandmarks&&Mu(t,[fl.kaprizTerrace,fl.midCafeTerrace,fl.topDeck]);let a=Nu(q.localLandmarks?Pd:[ye.base.x-ye.base.dirZ*30,ye.base.z+ye.base.dirX*30],(t,n)=>e.samplePisteSdf(t,n)<2.5||Yf(i,t,n)<14||_.some(e=>Math.hypot(e.base.x-t,e.base.z-n)<56)||Ce.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+4)?!1:e.sampleTerrain(t,n).ny>.97);if(a){let[t,i]=a,o=e.sampleTerrain(t,i),s=new d().compose(Z(t,o.y-.04,i),new N().setFromAxisAngle(w,1.1),Z(1,1,1)),c=Lf();c.forEach(e=>xf(e,s)),u.add(t,o.y,i,c),n.push({x:t,y:o.y,z:i,r:2.3,h:3,kind:`parked groomer`}),r.push({x:t,y:o.y,z:i,nx:o.nx,ny:o.ny,nz:o.nz,radius:2.6,height:3,opacity:.62,kind:1,seed:.37}),Ee.push({x:t,z:i,r:3.4})}}u.build(a,l);let De=new He;De.name=`resort_decor`,a.add(De),we.build(De,l);let Oe=new zt,ke=new d,Ae=new G,je=new G(1/0,0,0),Me=new G,Ne=new G,Fe=new G,Ie=new G,Le=Oe.planes,Re=(e,t,n,r)=>{for(let i=0;i<6;i++){let a=Le[i];if(a.normal.x*e+a.normal.y*t+a.normal.z*n+a.constant<-r)return!1}return!0},ze=(e,t,n,r)=>Re(e,t,n,r+5+.045*Math.hypot(e-Ae.x,t-Ae.y,n-Ae.z)),Be=e=>e.tower.near,Ve=new ee,Ue=new Float32Array(16),We=new ee,Ke=0,qe=0,Je=!0,Ye=0,Xe=e=>{if(e===Ye)return;Ye=e;let t=e>=2;De.visible=!t,Je=!t,u.setDetailScale(t?Nd:1)},Ze=!1,Qe=()=>{let e=0;Ze=!1;for(let t of m)t.near=Math.hypot(t.x-Ae.x,t.gy+t.h*.5-Ae.y,t.z-Ae.z)<tf,t.near&&!t.mesh&&e++>0&&(t.near=!1,Ze=!0),t.near?C(t).visible=ze(t.x,t.gy+t.h*.5,t.z,t.h*.5+4):t.mesh&&(t.mesh.visible=!1);x.update(Ae,ze,Be),S.update(Ae,ze,Be),O.update(Ae,ze)},W=()=>{for(let e of k.values())for(let t of e)t.begin();for(let e of I)e.begin();for(let e of L)e.begin();R.begin();for(let e of A){let t=e.lift,n=t.playerChair===e.i,r=ae(t,e.i,Ke,Ve),{x:i,y:a,z:o}=Ve.position,s=(i-Ae.x)**2+(a-1.7-Ae.y)**2+(o-Ae.z)**2;if(!n&&(s>rf*rf||!Re(i,a-1.7,o,3.4)))continue;Ve.updateMatrix();let c=Ve.matrix.elements,[l,u,d]=k.get(t.seats);if(((n||s<2116)&&!l.full?l:s<nf*nf&&!u.full?u:d).push(c),n||!e.riders.length||s>af*af)continue;let f=(r%t.loop.length+t.loop.length)%t.loop.length;if(f<(t.rideTo??t.loop.upLength-3)&&f>(t.rideFrom??2))for(let t of e.riders){if(t.extra&&!Je)continue;Ue.set(c),Ue[12]+=c[0]*t.sx,Ue[13]+=c[1]*t.sx,Ue[14]+=c[2]*t.sx;let e=R;s<1600&&!I[t.variant].full?e=I[t.variant]:s<52900&&!L[+(t.variant===2)].full&&(e=L[+(t.variant===2)]),e.push(Ue,t.jacket,t.pants)}}for(let e of k.values())for(let t of e)t.end();for(let e of I)e.end();for(let e of L)e.end();R.end(),V.begin(),ne.begin();for(let e of g){let t=e.wheel;Re(t.position.x,t.position.y,t.position.z,3)&&(We.position.copy(t.position),We.rotation.set(0,t.rotation.y,0),We.updateMatrix(),(t.position.distanceTo(Ae)<of?V:ne).push(We.matrix.elements))}V.end(),ne.end()};v=e=>{ke.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Oe.setFromProjectionMatrix(ke),Ae.setFromMatrixPosition(e.matrixWorld);let t=e.matrixWorld.elements;Me.set(-t[8],-t[9],-t[10]).normalize(),Fe.set(t[4],t[5],t[6]).normalize(),(Ze||Ae.distanceToSquared(je)>1.5||Me.dot(Ne)<.99985||Fe.dot(Ie)<.99985||e.fov!==qe)&&(je.copy(Ae),Ne.copy(Me),Ie.copy(Fe),qe=e.fov,Qe()),W()};let $e=null,et=(e,t=0)=>{let n=$e===null?0:Math.min(.1,Math.max(0,e-$e));$e=e,Ke=e;for(let e of _){e.phase=(e.phase+e.speed*n)%e.loop.length;let t=e.speed*n/(kd*.5);e.baseWheel.rotation.y-=t,e.topWheel.rotation.y-=t}l.glow.value=.05+t*3.4,l.day.value=1-Math.min(1,t)*.92};return et(0),{furniture:Te,furnitureSpots:Ee,setDetailTier:Xe,group:a,lifts:_,update:et,nearestLiftBase:(e,t)=>{let n=null,r=1/0;for(let i of _){let a=Math.hypot(i.base.x-e,i.base.z-t);a<r&&(r=a,n=i)}return{lift:n,dist:r}},startRide:e=>{let t=0,n=1/0,r=e.loop.length/e.chairCount;for(let i=0;i<e.chairCount;i++){let a=((i*r+e.phase)%e.loop.length+e.loop.length)%e.loop.length,o=a<e.loop.upLength*.5?a:1/0;o<n&&(n=o,t=i)}return e.playerChair=t,e.speed=Math.max(zd,e.loop.upLength/Bd),{lift:e,chair:t}},ridePose:(e,t,n)=>{let r=(ae(e.lift,e.chair,t,n)%e.lift.loop.length+e.lift.loop.length)%e.lift.loop.length;return n.updateMatrix(),e.seatX=e.lift.seats===1?0:-e.lift.seats*.29+e.lift.seats*.58/(e.lift.seats*2),r/e.lift.loop.upLength},endRide:e=>{e.lift.playerChair=-1,e.lift.speed=zd},distanceToLiftLine:(e,t)=>{let n=1/0;for(let r of i.lifts)for(let i=0;i<r.points.length-1;i++){let a=r.points[i],o=r.points[i+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((e-a.x)*s+(t-a.z)*c)/Math.max(1e-6,s*s+c*c)));n=Math.min(n,Math.hypot(e-(a.x+s*l),t-(a.z+c*l)))}return n},stats:{lifts:_.length,towers:m.length,chairs:A.length,riders:j.length,signs:se.length,buildings:i.buildings.length}}}function Yf(e,t,n){let r=1/0;for(let i of e.lifts)for(let e=0;e<i.points.length-1;e++){let a=i.points[e],o=i.points[e+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((t-a.x)*s+(n-a.z)*c)/Math.max(1e-6,s*s+c*c)));r=Math.min(r,Math.hypot(t-(a.x+s*l),n-(a.z+c*l)))}return r}var Xf=64,Zf=8,Qf=1.5,$f=2.5,ep=1.2,tp=4,np=70,rp=9,ip=.5,ap=5,op=8,sp=40,cp=(e,t)=>(e+32768)*65536+(t+32768);function lp(e){let t=Vr(e.pistes);for(let n of t)n.underLift=n.half<=2&&Yf(e,n.ax,n.az)<rp&&Yf(e,n.bx,n.bz)<rp;let n=new Map;return t.forEach((e,t)=>{let r=e.half*Lr+Zf,i=Math.floor((Math.min(e.ax,e.bx)-r)/Xf),a=Math.floor((Math.max(e.ax,e.bx)+r)/Xf),o=Math.floor((Math.min(e.az,e.bz)-r)/Xf),s=Math.floor((Math.max(e.az,e.bz)+r)/Xf);for(let e=o;e<=s;e++)for(let r=i;r<=a;r++){let i=cp(r,e);n.has(i)||n.set(i,[]),n.get(i).push(t)}}),{segments:t,cells:n}}function up(){let e=[];if(!fl.kapriz)return e;for(let t of Object.values(fl)){let n=t.angle??t.yaw,r=t===fl.kapriz?op:ap;e.push({x:t.x,z:t.z,c:Math.cos(n),s:Math.sin(n),hw:t.w/2+r,hd:t.d/2+r})}let t=fl.kapriz,n=Math.cos(t.angle),r=Math.sin(t.angle),i=(t.faceTo[0]-t.x)*-r+(t.faceTo[1]-t.z)*n>=0?1:-1,a=t.d/2+sp/2;return e.push({x:t.x-r*i*a,z:t.z+n*i*a,c:n,s:r,hw:t.w/2+op,hd:sp/2}),e}function dp(e,t){let n=e.meta.resort;if(!n)return t;let r=fp(e,t,n);if(!n.pisteAreas?.length)return r;let i=jr(n.pisteAreas);return(e,t,n)=>!i(e,t,Math.min(n,Qf))&&r(e,t,n)}function fp(e,t,n){let r=up(),i=(e,t,n)=>r.some(r=>{let i=e-r.x,a=t-r.z;return Math.abs(i*r.c+a*r.s)<r.hw+n&&Math.abs(-i*r.s+a*r.c)<r.hd+n});if(!zr)return(e,n,r)=>!i(e,n,r)&&t(e,n,r);let{segments:a,cells:o}=lp(n),s=Wr(n,e.meta.dropZones),c=n.lifts.flatMap(e=>[e.points[0],e.points[e.points.length-1]]),l=(e,t,r)=>n.buildings.every(n=>Math.hypot(e-n.x,t-n.z)>=Math.max(n.w,n.d)*.7+r),u=(e,t,r)=>{let i=c.some(n=>Math.hypot(e-n.x,t-n.z)<np);return Yf(n,e,t)>=r+(i?tp:ep)},d=(e,t,n)=>{let r=o.get(cp(Math.floor(e/Xf),Math.floor(t/Xf)));if(!r)return!0;for(let i of r){let r=a[i],o=Hr(r,e,t),s=e-(r.ax+(r.bx-r.ax)*o),c=t-(r.az+(r.bz-r.az)*o),l=r.underLift?ip:r.half<=2?$f:Qf,u=Ur(r,o)+Math.min(n,l);if(s*s+c*c<u*u)return!1}return!0};return(t,n,r)=>{if(i(t,n,r)||!l(t,n,r)||!u(t,n,r))return!1;if(e.samplePisteSdf(t,n)>=r)return!0;for(let e of s)if(Math.hypot(t-e.x,n-e.z)<e.r)return!1;return d(t,n,r)}}var pp=3,mp=null;function hp(e){mp=e}var gp=new d,_p=new zt,vp=new Float64Array(24);function yp(e){gp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_p.setFromProjectionMatrix(gp);for(let e=0;e<6;e++){let t=_p.planes[e];vp[e*4]=t.normal.x,vp[e*4+1]=t.normal.y,vp[e*4+2]=t.normal.z,vp[e*4+3]=t.constant}}function bp(e,t,n,r){let i=vp;for(let a=0;a<24;a+=4)if(i[a]*e+i[a+1]*t+i[a+2]*n+i[a+3]<-r)return!1;return!0}var xp=class{constructor(e,t){this.itemSize=e,this.slots=[];for(let n=0;n<pp;n++){let n=Math.max(1,t)*e,r=mp&&mp(n)||new Float32Array(n),i=new _t(r,e);i.setUsage(Ne),this.slots.push(i)}this.index=0,this.shownCount=0}get current(){return this.slots[this.index]}get write(){return this.slots[(this.index+1)%pp].array}commit(e){let t=this.slots[(this.index+1)%pp],n=this.slots[this.index].array,r=e*this.itemSize,i=e===this.shownCount;if(i){let e=t.array;for(let t=0;t<r;t++)if(e[t]!==n[t]){i=!1;break}}return!i&&(this.index=(this.index+1)%pp,this.shownCount=e,e>0&&(t.clearUpdateRanges(),t.addUpdateRange(0,r),t.needsUpdate=!0),!0)}},Sp=class{constructor(e,t,n,r){this.capacity=Math.max(1,n),this.mesh=new Ae(e,t,this.capacity),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,this.matrixRing=new xp(16,this.capacity),this.instRing=new xp(3,this.capacity),this.mesh.instanceMatrix=this.matrixRing.current,e.setAttribute(`aInst`,this.instRing.current),this.geometry=e,this.triangles=(e.index?e.index.count:e.attributes.position.count)/3,this.n=0,this.matrices=null,this.inst=null,r.add(this.mesh)}begin(){this.n=0,this.matrices=this.matrixRing.write,this.inst=this.instRing.write}push(e,t,n,r,i){if(this.n>=this.capacity)return;let a=this.n*16,o=t*16,s=this.matrices;for(let t=0;t<16;t++)s[a+t]=e[o+t];let c=this.n*3,l=this.inst;l[c]=n,l[c+1]=r,l[c+2]=i,this.n++}end(){let{mesh:e,n:t}=this;return this.matrixRing.commit(t)&&(e.instanceMatrix=this.matrixRing.current),this.instRing.commit(t)&&(this.geometry.attributes.aInst=this.instRing.current),e.count=t,e.visible=t>0,t*this.triangles}},Cp=`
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
`,wp=e=>`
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
    float toOuter = smoothstep(${an.toFixed(1)}, ${on.toFixed(1)}, max(abs(xz.x), abs(xz.y)));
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
`,Tp=`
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

${Cp}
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
`,Ep=`
  float padHeight(vec2 uv, float seed) {
    vec2 p = uv * 2.0 - 1.0;
    float r = dot(p * vec2(1.0, 0.92), p * vec2(1.0, 0.92));
    float n = fNoise(uv * vec2(4.0, 6.5) + seed) * 0.62 + fNoise(uv * vec2(10.0, 15.0) + seed * 1.7) * 0.38;
    return 1.0 - r - (1.0 - n) * 1.02;
  }
`,Dp=`
  vec3 deadWood(vec3 bark, float type) {
    float grey = dot(bark, vec3(0.33));
    return mix(bark, vec3(grey) * vec3(1.62, 1.56, 1.48), clamp(type * 4.0, 0.0, 1.0));
  }
`,Op=`
  // Keeps thin needles from dissolving in lower mip levels.
  float needleCutoff(vec2 uv) {
    vec2 dx = dFdx(uv * 1024.0);
    vec2 dy = dFdy(uv * 1024.0);
    float mip = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 1e-6));
    return 0.46 / (1.0 + 0.34 * max(mip, 0.0));
  }
`,kp=e=>`
  attribute vec3 aMat;
  attribute vec3 aInst;
  varying vec2 vUv;
  varying vec3 vMat;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vCrownN;
  varying float vFade;
  varying float vTint;
  ${wp(e)}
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
`,Ap=`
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
  ${Tp}
  ${Ep}
  ${Op}
  ${Dp}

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
`,jp=`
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
`,Mp=e=>`
  #ifdef SPRUCE_INDEXED
    ${jp}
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
  ${wp(e)}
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
`,Np=`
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
  ${Tp}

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
`,Pp=`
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
`,Fp=`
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
  ${Ep}
  ${Op}
  ${Dp}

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
`;function Ip({sharedUniforms:e,terrainTextures:t,textures:n,coreHalf:r,lodRanges:i}){let a={...e,uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2},uOuterFacts:{value:t.outerFacts}},o=e=>new A({defines:e?{SPRUCE_NEAR:1}:{},uniforms:{...a,uSnowCavity:{value:t.snowCavity},uNeedleAlbedo:{value:n.needleAlbedo},uNeedleNormal:{value:n.needleNormal},uBarkAlbedo:{value:n.barkAlbedo},uBarkNormal:{value:n.barkNormal},uCardSnow:{value:e?.2:.52}},side:2,vertexShader:kp(r),fragmentShader:Ap}),c=new A({uniforms:{...a,uImpHalfW:{value:aa},uImpY0:{value:ra},uImpY1:{value:ia},uLodScale:{value:1},uMidEnd:{value:i.midEnd},uMidFade:{value:i.midFade},uFarEnd:{value:i.farEnd},uFarFade:{value:i.farFade},uImpAlbedo:{value:null},uImpNormal:{value:null}},side:2,vertexShader:Mp(r),fragmentShader:Np}),l=new A({uniforms:{uNeedleAlbedo:{value:n.needleAlbedo},uBarkAlbedo:{value:n.barkAlbedo},uBakeMode:{value:0},uCardSnow:{value:.18}},side:2,blending:0,vertexShader:Pp,fragmentShader:Fp}),u=o(!0),d=o(!1),f=new A({defines:{SPRUCE_INDEXED:1},uniforms:{...c.uniforms,uTreeXf:{value:null},uTreeInst:{value:null},uDensity:{value:1}},side:2,vertexShader:Mp(r),fragmentShader:Np}),p=new A({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1},uniforms:{...c.uniforms,uStandRecords:{value:null},uStandRMax:{value:[1,1,1,1]},uStandSteep:{value:0},uStandBoost:{value:0},uDensity:{value:1},uMidEnd:{value:i.midEnd},uMidFade:{value:i.midFade},uFarEnd:{value:i.farEnd},uFarFade:{value:i.farFade}},side:2,vertexShader:Mp(r),fragmentShader:Np}),m=e=>{let t=new A({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1,STAND_FAR:1},uniforms:{...p.uniforms,uStandRecords:{value:e}},side:2,vertexShader:Mp(r),fragmentShader:Np});return s(t,`SPRUCE_LOW`),t};for(let e of[u,d,c,f,p])s(e,`SPRUCE_LOW`);return{near:u,mid:d,impostor:c,impostorIndexed:f,standImpostor:p,farImpostor:m,bake:l}}var Lp=new URL(`spruce_kernel-BFtD-pay.wasm`,import.meta.url).href,Rp=65536,zp=41943040,Bp=4,Vp=32,Hp=512,Up=64,Wp=256,Gp=320,Kp={cellStart:0,centers:1,render:2,inst:3,variant:4,ground:5,sparse:6,sparseN:7,stride:8,grid:9,chunks:10,batches:11,cellRecs:12,cellRecsN:13,groundMin:14,horizon:15,rayDirs:16,rays:17,raySteps:18,order:19,flags:20,occluderGrid:21,standRecords:22,standCells:23,standBlocks:24,standBlocksN:25,standOrder:26,standYaw:27,standGrid:28,standKeys:29,standGrounds:30,standSlopes:31},qp={coreHalf:0,cell:1,nearEnd:2,nearFade:3,midEnd:4,midFade:5,shadowDense:6,shadowSparse:7,cx:9,cy:10,cz:11,scale:12,planes:13,density:37,movePad:38,turnPad:39,farEnd:40,farFade:41,keepFrom:42,keepTo:43,keepAmount:44,occluderCell:45,standMeshEnd:46,standMeshFade:47,standImpEnd:48,standImpFade:49,standKeepR:50,standDensity:51,standConeSplit:52,standRMax:53,standSteep:57,standBoost:58},Jp=null;async function Yp(){try{if(typeof WebAssembly!=`object`||new URLSearchParams(window.location.search).get(`wasm`)===`0`)return;let e=await fetch(Lp);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await e.arrayBuffer();if(!WebAssembly.validate(t))return;Jp=await WebAssembly.compile(t)}catch(e){console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e)}}var Xp=class{constructor(e,t,n,r,i){this.x=e.exports,this.memory=t,this.top=n,this.limit=r,this.arenaTop=r,this.arenaEnd=i,this.ints=new Int32Array(t.buffer,this.reserve(128),32),this.floats64=new Float64Array(t.buffer,this.reserve(512),64),this.table=null,this.ringFloats=this.ringFloats.bind(this)}reserve(e){let t=this.top+15&-16;if(t+e>this.limit)throw Error(`spruce kernel memory layout overflow`);return this.top=t+e,t}floats(e){return new Float32Array(this.memory.buffer,this.reserve(e*4),e)}int32s(e){return new Int32Array(this.memory.buffer,this.reserve(e*4),e)}bytes(e){return new Uint8Array(this.memory.buffer,this.reserve(e),e)}ringFloats(e){let t=this.arenaTop+15&-16;return t+e*4>this.arenaEnd?null:(this.arenaTop=t+e*4,new Float32Array(this.memory.buffer,t,e))}owns(e){return e.buffer===this.memory.buffer}bind(e){let{ints:t,floats64:n}=this;t[Kp.cellStart]=e.cellStart.byteOffset,t[Kp.centers]=e.centers.byteOffset,t[Kp.render]=e.render.byteOffset,t[Kp.inst]=e.inst.byteOffset,t[Kp.variant]=e.variantOf.byteOffset,t[Kp.ground]=e.ground.byteOffset,t[Kp.sparse]=e.sparse.byteOffset,t[Kp.sparseN]=e.sparse.length,t[Kp.stride]=e.stride,t[Kp.grid]=e.grid,t[Kp.chunks]=e.chunks,this.table=this.int32s(e.variants*2*Bp),t[Kp.batches]=this.table.byteOffset,n[qp.coreHalf]=e.coreHalf,n[qp.cell]=e.cell,n[qp.nearEnd]=e.nearEnd,n[qp.nearFade]=e.nearFade,n[qp.midEnd]=e.midEnd,n[qp.midFade]=e.midFade,n[qp.shadowDense]=e.shadowDense,n[qp.shadowSparse]=e.shadowSparse,n[qp.density]=1,t[Kp.cellRecs]=this.reserve(e.cells*Vp),t[Kp.order]=this.reserve(e.cells*3*4),t[Kp.cellRecsN]=this.x.forest_build_cells(t.byteOffset,n.byteOffset)}setOccluders(e,t,n){let r=Gp,i=2*n/r,a=this.floats(r*r);a.fill(1/0);let o=2*n/(t-1)/i;for(let n=0;n<t;n++){let i=Math.min(319,Math.floor(n*o));for(let s=0;s<t;s++){let c=i*r+Math.min(319,Math.floor(s*o)),l=e[n*t+s];l<a[c]&&(a[c]=l)}}let s=this.floats(Hp*2);for(let e=0;e<Hp;e++){let t=e/Hp*Math.PI*2;s[e*2]=Math.cos(t),s[e*2+1]=Math.sin(t)}let{ints:c}=this;c[Kp.groundMin]=a.byteOffset,c[Kp.rayDirs]=s.byteOffset,c[Kp.horizon]=this.reserve(Hp*Wp*4),c[Kp.rays]=Hp,c[Kp.raySteps]=Wp,c[Kp.occluderGrid]=r,this.floats64[qp.occluderCell]=i}setImpostorProfile(e,t,n,r,i){let a=this.floats64;a[qp.farEnd]=e.farEnd,a[qp.farFade]=e.farFade,a[qp.keepFrom]=e.keepFrom,a[qp.keepTo]=e.keepTo,a[qp.keepAmount]=e.keepAmount,a[qp.density]=t,a[qp.movePad]=r,a[qp.turnPad]=i,this.ints[Kp.flags]=n}adoptStand(e,t,n,r){let i=Math.max(1,Math.ceil(e.count/t)),a=this.reserve(i*t*16);new Uint8Array(this.memory.buffer,a,e.count*16).set(new Uint8Array(e.floats.buffer,0,e.count*16)),e.floats=new Float32Array(this.memory.buffer,a,i*t*4),e.words=new Uint32Array(this.memory.buffer,a,i*t*4);let o=new Uint32Array(this.memory.buffer,this.reserve(e.cellStart.length*4),e.cellStart.length);o.set(e.cellStart),e.cellStart=o,e.rows=i;let s=new Float32Array(this.memory.buffer,this.reserve(e.count*4),e.count);s.set(e.grounds),e.grounds=s;let c=new Int8Array(this.memory.buffer,this.reserve(e.count*2),e.count*2);c.set(e.slopes),e.slopes=c;let l=n*n,{ints:u,floats64:d}=this,f=this.floats(128);for(let e=0;e<Up;e++){let t=e/Up*Math.PI*2;f[e*2]=Math.cos(t),f[e*2+1]=Math.sin(t)}u[Kp.standRecords]=a,u[Kp.standCells]=o.byteOffset,u[Kp.standBlocks]=this.reserve(l*Vp),u[Kp.standKeys]=this.reserve(l*4),u[Kp.standOrder]=this.reserve(l*12),u[Kp.standYaw]=f.byteOffset,u[Kp.standGrid]=n,u[Kp.standGrounds]=s.byteOffset,u[Kp.standSlopes]=c.byteOffset,d.set(r,qp.standRMax),this.standCounts=this.int32s(3),u[Kp.standBlocksN]=this.x.forest_stand_blocks(u.byteOffset,d.byteOffset),this.hasStand=!0}setStandProfile(e,t,n=e.steep){let r=this.floats64;r[qp.standMeshEnd]=e.meshEnd,r[qp.standMeshFade]=e.meshFade,r[qp.standImpEnd]=e.impEnd,r[qp.standImpFade]=e.impFade,r[qp.standKeepR]=e.keepR,r[qp.standDensity]=t,r[qp.standConeSplit]=e.coneSplit,r[qp.standSteep]=n,r[qp.standBoost]=e.steepBoost,r[qp.farEnd]=e.farEnd,r[qp.farFade]=e.farFade}setCullPads(e,t,n){this.ints[Kp.flags]=e,this.floats64[qp.movePad]=t,this.floats64[qp.turnPad]=n}standLists(e,t,n){return this.x.forest_stand_lists(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,e.length,t.byteOffset,t.length,n.byteOffset,n.length,this.standCounts.byteOffset),this.standCounts}updateHorizon(){this.x.forest_horizon(this.ints.byteOffset,this.floats64.byteOffset)}impostors(e,t){return this.x.forest_impostors(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t)}setCamera(e,t,n,r,i){let a=this.floats64;a[qp.cx]=e,a[qp.cy]=t,a[qp.cz]=n,a[qp.scale]=r,a.set(i,qp.planes)}cullMeshes(e,t){let n=this.table;for(let r=0;r<e.length;r++)this.writeRecord(n,r*2*Bp,e[r]),this.writeRecord(n,(r*2+1)*Bp,t[r]);let r=this.x.forest_cull(this.ints.byteOffset,this.floats64.byteOffset);for(let r=0;r<e.length;r++)e[r].plainN=n[r*2*Bp+3],t[r].plainN=n[(r*2+1)*Bp+3];this.hasStand&&(r+=this.x.forest_stand_meshes(this.ints.byteOffset,this.floats64.byteOffset));for(let r=0;r<e.length;r++)e[r].n=n[r*2*Bp+3],t[r].n=n[(r*2+1)*Bp+3];return r}writeRecord(e,t,n){e[t]=n.matrices.byteOffset,e[t+1]=n.inst.byteOffset,e[t+2]=n.capacity,e[t+3]=0}shadows(e,t,n,r,i,a){let o=[this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t.byteOffset,n.byteOffset,r.byteOffset],s=this.x.forest_shadows(...o,i,a);return this.hasStand?this.x.forest_stand_shadows(...o,s,a):s}};function Zp({count:e,stride:t,cells:n,standCount:r=0,standCells:i=0,standBlocks:a=0,standRowTrees:o=1}){try{if(!Jp)return null;let s=(e+512)*80,c=n*48+Gp*Gp*4+Hp*258*4,l=(r+o)*16+r*6+i*4+a*48+512,u=s+e*(28+t*4+1+4)+c+l+131072,d=1048576+u,f=Math.ceil((d+zp)/Rp),p=new WebAssembly.Memory({initial:f,maximum:f}),m=new WebAssembly.Instance(Jp,{env:{memory:p}}),h=m.exports.__heap_base.value;return new Xp(m,p,h,Math.ceil((h+u)/16)*16,f*Rp)}catch(e){return console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e),null}}var Qp=.123,$p={high:11e4,low:12e3},em=1.15,tm=.15,nm=.97,rm=1.012,im=.8,am=7,om=16,sm=25;function cm(e,t,n){let r=new kt(e,t,n,se,pt);return r.minFilter=st,r.magFilter=st,r.generateMipmaps=!1,r.needsUpdate=!0,r}var lm=class{constructor({kernel:e,render:t,inst:n,count:r,rows:i,material:a,quad:o,parent:s}){this.kernel=e,this.capacity=r,this.flags=am,this.useBudget=!0,this.density=1,this.n=0,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.horizonAt={x:1/0,y:0,z:0},this.forceRefresh=!1;let c=e.floats(i*512*4);for(let e=0;e<r;e++)c[e*4]=n[e*3],c[e*4+1]=n[e*3+1],c[e*4+2]=n[e*3+2];a.uniforms.uTreeXf.value=cm(t,2048,i),a.uniforms.uTreeInst.value=cm(c,512,i),this.uDensity=a.uniforms.uDensity,this.ring=new xp(1,r);let l=new et;l.setIndex(o.index),l.setAttribute(`position`,o.attributes.position),l.setAttribute(`uv`,o.attributes.uv),l.setAttribute(`aTree`,this.ring.current),l.instanceCount=0,this.geometry=l,this.mesh=new te(l,a),this.mesh.frustumCulled=!1,this.mesh.visible=!1,s.add(this.mesh)}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}update(e,t,n,r,i,a,o){this.rebuilt=!1;let{kernel:s}=this,c=this.horizonAt,l=t-c.x,u=n-c.y,d=r-c.z,f=l*l+u*u+d*d,p=!a&&f>=om;if(!this.isStale(e,t,n,r,i,a))return p&&this.rebuildHorizon(t,n,r,i,o),this.mesh.visible=this.n>0,this.n;!a&&f>=sm&&this.rebuildHorizon(t,n,r,i,o),this.rebuilt=!0;let m=e.matrixWorld.elements,h=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-m[8],fy:-m[9],fz:-m[10],scale:i,p0:h[0],p5:h[5],low:a}),s.setCamera(t,n,r,i,vp);let g=a?this.flags&-3:this.flags,_=this.ring.write,v=e=>(s.setImpostorProfile(o,e,g,15,Qp),s.impostors(_,this.capacity)),y=a?$p.low:$p.high,b=this.useBudget?this.density:1,x=v(b);for(;this.useBudget&&x>y*1.5&&b>tm;)b=Math.max(tm,b*im),x=v(b);return this.uDensity.value=b,this.useBudget?(this.density=x>y?Math.max(tm,b*nm):x<y*.8?Math.min(1,b*rm):b,this.forceRefresh=x>y*em):this.forceRefresh=!1,this.ring.commit(x)&&(this.geometry.attributes.aTree=this.ring.current),this.geometry.instanceCount=x,this.mesh.visible=x>0,this.n=x,x}rebuildHorizon(e,t,n,r,i){this.kernel.setCamera(e,t,n,r,vp),this.kernel.setImpostorProfile(i,this.density,this.flags,15,Qp),this.kernel.updateHorizon(),Object.assign(this.horizonAt,{x:e,y:t,z:n})}hide(){this.mesh.visible=!1,this.last.x=1/0,this.horizonAt.x=1/0}setOptions({flags:e=this.flags,budget:t=this.useBudget}){this.flags=e,this.useBudget=t,this.density=1,this.last.x=1/0,this.horizonAt.x=1/0}},um=e=>`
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
  ${wp(e)}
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
`,dm=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vTint;
  varying float vHeight;
  ${Tp}

  void main() {
    vec3 N = normalize(vWorldNormal);
    float ao = mix(0.26, 1.0, smoothstep(0.0, 0.9, vHeight));
    vec3 albedo = vec3(0.046, 0.076, 0.050) * needleTint(vTint) * (0.85 + 0.3 * vHeight);
    float snow = smoothstep(0.45, 0.92, N.y) * mix(0.015, 0.10, fract(vTint * 7.31)) * smoothstep(0.2, 0.6, vHeight);
    vec3 col = shadeSpruce(albedo, vec3(0.88, 0.91, 0.96), N, N, ao, snow, vWorldPos, 1.0);
    gl_FragColor = vec4(applyAtmosphere(col, vWorldPos), 0.55);
  }
`;function fm(e,t){let n=[],r=[],i=[],a=e=>{let n=t[e],r=t[e+1]||[1,0];return(n[1]-r[1])/Math.max(r[0]-n[0],.001)};t.forEach(([i,o],s)=>{let c=a(Math.min(s,t.length-1));for(let t=0;t<e;t++){let a=(t+s*.5)/e*Math.PI*2,l=new G(Math.cos(a),c*.32+.22,Math.sin(a)).normalize();n.push(Math.cos(a)*o,i,Math.sin(a)*o),r.push(l.x,l.y,l.z)}});let o=n.length/3;n.push(0,1,0),r.push(0,1,0);for(let n=0;n+1<t.length;n++)for(let t=0;t<e;t++){let r=n*e+t,a=n*e+(t+1)%e,o=(n+1)*e+t,s=(n+1)*e+(t+1)%e;i.push(r,o,a,a,o,s)}let s=(t.length-1)*e;for(let t=0;t<e;t++)i.push(s+t,o,s+(t+1)%e);let c=new et;return c.setAttribute(`position`,new ze(n,3)),c.setAttribute(`normal`,new ze(r,3)),c.setIndex(i),c}function pm(e,t){let n=new A({uniforms:{...e,uStandRecords:{value:null},uKeepR:{value:1},uDensity:{value:1},uConeFrom:{value:0},uMeshEnd:{value:0},uMeshFade:{value:1},uStandSteep:{value:0},uStandBoost:{value:0}},vertexShader:um(t),fragmentShader:dm});return s(n,`SPRUCE_LOW`),n}function mm(e,t,n){let r=new A({defines:{STAND_FAR:1},uniforms:{...e.uniforms,uStandRecords:{value:t}},vertexShader:um(n),fragmentShader:dm});return s(r,`SPRUCE_LOW`),r}var hm=2048,gm=wa/5,_m={high:{meshEnd:62,meshFade:12,steep:.62,steepTris:3e5,steepBoost:.4,impEnd:300,impFade:50,keepR:1250,coneSplit:1100,farEnd:6500,farFade:900,budget:21e4},weak:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:0,impEnd:70,impFade:20,keepR:110,coneSplit:0,farEnd:6500,farFade:900,budget:6e3},low:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:1.8,impEnd:160,impFade:30,keepR:520,coneSplit:0,farEnd:6500,farFade:900,budget:6e4}},vm=40,ym=4e4,bm=11e4,xm=3e5,Sm=1.15,Cm=.12,wm=.97,Tm=1.012,Em=.8,Dm=.05,Om=.01,km=.08,Am=[[.05,.94],[.5,.54]],jm=[[.04,1]];function Mm(e,t){let n=new kt(e,hm,t,$t,it);return n.internalFormat=`RGBA32UI`,n.minFilter=st,n.magFilter=st,n.generateMipmaps=!1,n.needsUpdate=!0,n}function Nm(e,t,n,r,i,a){e.setAttribute(r,n.current),e.instanceCount=0;let o=new te(e,t);return o.frustumCulled=!1,o.visible=!1,o.renderOrder=a,i.add(o),o}var Pm=class{constructor({kernel:e,stand:t,billboardMaterial:n,siteUniforms:r,quad:i,coreHalf:a,rMax:o,parent:s}){this.kernel=e,this.stand=t,this.rMax=o,this.matrix=new Float32Array(16),this.density=1,this.weak=!1,this.steepWanted=1,this.steepShare=1,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.forceRefresh=!1,this.counts={billboards:0,near:0,far:0},this.usedDensity=1,this.otherTrees=0;let c=t.rows||Math.max(1,Math.ceil(t.count/2048)),l=t.words;l.length<c*2048*4&&(l=new Uint32Array(c*hm*4),l.set(t.words));let u=Mm(l,c);this.coneMaterial=pm(r,a),this.coneMaterial.uniforms.uStandRecords.value=u,this.billboardMaterial=n,n.uniforms.uStandRecords.value=u,n.uniforms.uStandRMax.value=o;let d=new et;d.setIndex(i.index),d.setAttribute(`position`,i.attributes.position),d.setAttribute(`uv`,i.attributes.uv),this.lists=[{key:`billboards`,ring:new xp(1,ym),attribute:`aTree`,geometry:d,material:n,order:0},{key:`near`,ring:new xp(1,bm),attribute:`aStand`,geometry:fm(6,Am),material:this.coneMaterial,order:-1},{key:`far`,ring:new xp(1,xm),attribute:`aStand`,geometry:fm(4,jm),material:this.coneMaterial,order:-1}];for(let e of this.lists)e.mesh=Nm(e.geometry,e.material,e.ring,e.attribute,s,e.order);this.blocks=null}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}applyProfile(e,t,n,r){let i=this.coneMaterial.uniforms,a=this.billboardMaterial.uniforms;i.uKeepR.value=e.keepR,i.uDensity.value=t,i.uConeFrom.value=n?-40:e.impEnd-vm,i.uMeshEnd.value=n&&this.weak?-e.meshFade:e.meshEnd,i.uMeshFade.value=e.meshFade,i.uStandSteep.value=n?0:r,i.uStandBoost.value=n?0:e.steepBoost,a.uStandSteep.value=r,a.uStandBoost.value=e.steepBoost,a.uMidEnd.value=e.meshEnd,a.uMidFade.value=e.meshFade,a.uFarEnd.value=e.impEnd,a.uFarFade.value=e.impFade,a.uDensity.value=t}update(e,t,n,r,i,a,o,s){let c=a?this.weak?_m.weak:_m.low:_m.high;this.profile=c,o&&this.kernel.setStandProfile(c,this.density,c.steep*this.steepShare),Math.abs(this.steepWanted-this.steepShare)>km&&(this.forceRefresh=!0);let l=this.isStale(e,t,n,r,i,a);if(l&&s&&this.last.x!==1/0&&(this.forceRefresh=!0),!l||s&&this.last.x!==1/0){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],low:a});let[f,p,m]=this.lists.map(e=>e.ring.write);this.steepShare=this.steepWanted;let h=c.steep*this.steepShare,g=e=>(this.applyProfile(c,e,!o,h),o?(this.kernel.setCamera(t,n,r,i,vp),this.kernel.setStandProfile(c,e,h),this.kernel.setCullPads(a?1:3,15,Qp),this.kernel.standLists(f,p,m)):(this.blocks=this.blocks||Fm(this.stand),Im(this.stand,this.blocks,p,m,t,n,r,c,e))),_=e=>e[0]+e[1]+e[2],v=this.density,y=g(v);for(;(_(y)>c.budget*1.5||y[1]>=bm||y[2]>=xm)&&v>Cm;)v=Math.max(Cm,v*Em),y=g(v);this.usedDensity=v;let b=_(y)+this.otherTrees,x=y[0]>=ym||y[1]>=bm||y[2]>=xm;return this.density=b>c.budget||x?Math.max(Cm,v*wm):b<c.budget*.8?Math.min(1,v*Tm):v,this.forceRefresh=(b>c.budget*Sm||x)&&v>Cm,this.lists.forEach((e,t)=>{let n=y[t];e.ring.commit(n)&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=n,e.mesh.visible=n>0,this.counts[e.key]=n}),b}pushMeshesWithoutKernel(e,t,n,r,i,a,o,s){if(this.weak||!this.profile)return 0;let{floats:c,words:l,cellStart:u}=this.stand,{meshEnd:d,meshFade:f}=this.profile,p=d+f,m=p/a,h=this.matrix,g=wa*16/2,_=e=>Math.min(wa-1,Math.max(0,Math.floor((e+g)/16))),v=_(n+m),y=_(i+m),b=0;for(let g=_(i-m);g<=y;g++)for(let y=_(n-m);y<=v;y++){let m=Ia(y,g),_=u[m+1];for(let g=u[m];g<_;g++){let u=g*4,m=c[u],_=c[u+1],v=c[u+2],y=l[u+3],x=(y&511)/8,S=_+x*.5,C=Math.hypot(m-n,S-r,v-i)*a;if(C>=p)continue;let w=(y>>>9&127)/16;if(!bp(m,S,v,x*.6+w*1.45+.6))continue;let T=y>>>16&3,E=w/this.rMax[T],D=x/bn,O=(Math.imul(g,41)&63)*(Math.PI/32),k=Math.cos(O),A=Math.sin(O);h[0]=k*E,h[2]=-A*E,h[5]=D,h[8]=A*E,h[10]=k*E,h[12]=m,h[13]=_,h[14]=v,h[15]=1;let j=(y>>>18&63)/63;if(C<o+s&&e[T].push(h,0,j,C<=o?1:1-(C-o)/s,T),C>=o){let e=1;C<o+s?e=-(1-(C-o)/s):C>d&&(e=1-(C-d)/f),t[T].push(h,0,j,e,T)}b++}}return b}noteMeshTriangles(e){let t=this.profile?this.profile.steepTris:0;e>t?this.steepWanted=Math.max(0,this.steepWanted-Dm):e<t*.75&&(this.steepWanted=Math.min(1,this.steepWanted+Om))}total(){return this.counts.billboards+this.counts.near+this.counts.far}};function Fm(e){let t=[],n=gm;for(let r=0;r<n*n;r++){let n=e.cellStart[r*25],i=e.cellStart[(r+1)*25];if(i<=n)continue;let a=1/0,o=-1/0,s=1/0,c=-1/0,l=1/0,u=-1/0;for(let t=n;t<i;t++){let n=e.floats[t*4],r=e.floats[t*4+1],i=e.floats[t*4+2];a=Math.min(a,n),o=Math.max(o,n),s=Math.min(s,r),c=Math.max(c,r+36),l=Math.min(l,i),u=Math.max(u,i)}t.push({a:n,b:i,x:(a+o)/2,y:(s+c)/2,z:(l+u)/2,r:.5*Math.hypot(o-a,c-s,u-l)+24})}return t}function Im(e,t,n,r,i,a,o,s,c){let l=0,u=0;for(let d of t){let t=Math.hypot(d.x-i,d.y-a,d.z-o);if(t-d.r>s.farEnd+s.farFade||!bp(d.x,d.y,d.z,d.r+t*.123+15))continue;let f=Math.max(1,t-d.r-15),p=s.keepR/f,m=Math.min(1,Math.max(0,(f-350)/550)),h=Math.min(1,p*Math.sqrt(p))*(1+(c-1)*m*m*(3-2*m)),g=t<s.coneSplit;for(let t=d.a;t<d.b;t++)(e.words[t*4+3]>>>24)/256>h||(g&&l<n.length?n[l++]=t:!g&&u<r.length&&(r[u++]=t))}return[0,l,u]}var Lm=24e3,Rm=8e4,zm=22e4,Bm=40,Vm=.5,Hm=80,Um=40,Wm=24,Gm=.03,Km=420,qm=10,Jm=12,Ym=64,Xm=128,Zm=128,Qm=[[.05,.94],[.5,.54]],$m=[[.04,1]],eh=e=>Math.min(1,Math.max(0,(e-.35)/.35)),th=class{constructor({tiles:e,coneMaterial:t,billboardMaterial:n,quad:r,rMax:i,parent:a}){this.tiles=e,this.elev=e.terrainData.outerElev,this.elevSize=e.terrainData.outerSize,this.rMax=i,this.matrix=new Float32Array(16),this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,density:0,low:!1},this.counts={billboards:0,near:0,far:0},this.order=new Uint32Array(8192),this.bucketOf=new Uint8Array(8192),this.sorted=new Uint32Array(8192),this.bucketCounts=new Uint32Array(129);let o=new et;o.setIndex(r.index),o.setAttribute(`position`,r.attributes.position),o.setAttribute(`uv`,r.attributes.uv);let s=(e,t,n,r,i,o)=>{let s=new xp(1,t);r.setAttribute(n,s.current),r.instanceCount=0;let c=new te(r,i);return c.frustumCulled=!1,c.visible=!1,c.renderOrder=o,a.add(c),{key:e,cap:t,ring:s,attribute:n,geometry:r,mesh:c}};this.lists=[s(`billboards`,Lm,`aTree`,o,n,0),s(`near`,Rm,`aStand`,fm(6,Qm),t,-1),s(`far`,zm,`aStand`,fm(4,$m),t,-1)]}_isStale(e,t,n,r,i,a,o){let s=this.last,c=e.matrixWorld.elements,l=e.projectionMatrix.elements,u=t-s.x,d=n-s.y,f=r-s.z;return this.tiles.changed||u*u+d*d+f*f>=100||a!==s.low||Math.abs(i-s.scale)>s.scale*.04||Math.abs(l[0]-s.p0)>s.p0*.015||Math.abs(l[5]-s.p5)>s.p5*.015||Math.abs(o-s.density)>.02||-c[8]*s.fx-c[9]*s.fy-c[10]*s.fz<.9962}update(e,t,n,r,i,a,o,s,c,l){if(!this._isStale(e,t,n,r,i,a,s)){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],density:s,low:a}),this.tiles.changed=!1;let f=this._fill(t,n,r,i,o,s,c,l);return this.lists.forEach((e,t)=>{e.ring.commit(f[t])&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=f[t],e.mesh.visible=f[t]>0,this.counts[e.key]=f[t]}),f[0]+f[1]+f[2]}_lowestGround(e,t){let n=this.elevSize,r=this.elev,i=(n-1)/(2*Y),a=Math.max(0,Math.min(n-2,Math.floor((e+Y)*i))),o=Math.max(0,Math.min(n-2,Math.floor((t+Y)*i)))*n+a,s=o+n;return Math.min(r[o],r[o+1],r[s],r[s+1])}_lineBlocked(e,t,n,r,i,a){for(let o=1;o<=qm;o++){let s=o/11;if(this._lowestGround(e+(r-e)*s,n+(a-n)*s)-Jm>t+(i-t)*s)return!0}return!1}_behindRidge(e,t,n,r){let i=e.y1+Wm;return this._lineBlocked(t,n,r,e.x-Zm,i,e.z-Zm)&&this._lineBlocked(t,n,r,e.x+Zm,i,e.z-Zm)&&this._lineBlocked(t,n,r,e.x-Zm,i,e.z+Zm)&&this._lineBlocked(t,n,r,e.x+Zm,i,e.z+Zm)}_visibleTiles(e,t,n,r){let{tiles:i}=this.tiles;i.length>this.order.length&&(this.order=new Uint32Array(i.length*2),this.bucketOf=new Uint8Array(i.length*2),this.sorted=new Uint32Array(i.length*2));let{order:a,bucketOf:o,sorted:s,bucketCounts:c}=this;c.fill(0);let l=0;for(let s=0;s<i.length;s++){let u=i[s];if(u.y1<u.y0)continue;let d=(u.y0+u.y1)/2,f=(u.y1-u.y0)/2,p=Math.sqrt(2*Zm*Zm+f*f)+Wm,m=u.x-e,h=d-t,g=u.z-n,_=Math.sqrt(m*m+h*h+g*g);if(u.viewD=_,u.viewR=p,_-p>r||!bp(u.x,d,u.z,p+_*.123+15)||_-p>Km&&this._behindRidge(u,e,t,n))continue;let v=Math.min(127,Math.floor(_/Ym));a[l]=s,o[l]=v,c[v+1]++,l++}for(let e=1;e<=Xm;e++)c[e]+=c[e-1];for(let e=0;e<l;e++)s[c[o[e]]++]=a[e];return l}_fill(e,t,n,r,i,a,o,s){let c=i.farEnd+i.farFade+15,[l,u,d]=this.lists.map(e=>e.ring.write),f=s?-40:i.impEnd,p=s?0:i.steepBoost,m=s?0:o,h=f+i.impFade+15,g=f*(1+p)+i.impFade+15,_=this._visibleTiles(e,t,n,c),{tiles:v}=this.tiles,y=0,b=0,x=0;for(let o=0;o<_;o++){let _=v[this.sorted[o]],S=_.viewD,C=_.viewR,w=Math.max(0,S-C-15),T=(_.y0+_.y1)/2-t,E=(Math.abs(T)+C+15)/Math.max(S-C-15,1)>.35?g:h,D=S<i.coneSplit,O=w>E&&w*r*(1-m)>i.meshEnd;for(let o=6;o>=0;o--){let h=_.layers[o];if(!h||!h.ready||!h.n)continue;let g=ur(o)/256;if(O||!h.floats){let e=is(w,i.keepR,a);if(e<=g)continue;let t=dr(o)/256,n=Math.min(h.n,Math.ceil(h.n*((e-g)/(t-g)+Gm))),r=h.start+n;if(D)for(let e=h.start;e<r&&b<u.length;e++)u[b++]=e;else for(let e=h.start;e<r&&x<d.length;e++)d[x++]=e;continue}let{floats:v,words:S}=h;for(let o=0;o<h.n;o++){let g=o*4,_=S[g+3],C=(_&511)*.125,w=v[g],T=v[g+2],E=v[g+1]+C*.5,D=w-e,O=E-t,k=T-n,A=Math.sqrt(D*D+O*O+k*k);if(A>c)continue;let j=(_>>>9&127)*.0625*4;if(!bp(w,E,T,C*.75+j+A*.123+15))continue;let M=A+30;if(M*(1-m*eh(Math.max(0,Math.abs(O)-30)/Math.max(M,1)))*r<i.meshEnd)continue;let N=Math.max(0,Math.abs(O)-15)/Math.max(A+15,1),P=(Math.abs(O)+15)/Math.max(A-15,1),F=h.start+o;!s&&A<=f*(1+p*eh(P))+i.impFade+15&&y<l.length&&(l[y++]=F),A>=f*(1+p*eh(N))-Bm-15&&(_>>>24)/256<=is(Math.max(0,A-15),i.keepR,a)&&(A<i.coneSplit?b<u.length&&(u[b++]=F):x<d.length&&(d[x++]=F))}}}return[y,b,x]}pushMeshes(e,t,n,r,i,a,o,s,c,l,u){if(u||!c)return 0;let{meshEnd:d,meshFade:f}=c,p=d+f,m=p/(a*(1-l)),h=this.matrix,g=0;for(let c of this.tiles.tiles)if(!(Math.max(Math.abs(c.x-n),Math.abs(c.z-i))-Zm>m))for(let u=0;u<7;u++){let _=c.layers[u];if(!_||!_.ready||!_.floats)continue;let{floats:v,words:y}=_;for(let c=0;c<_.n;c++){let u=c*4,_=y[u+3],b=v[u],x=v[u+1],S=v[u+2],C=(_&511)*.125,w=x+C*.5,T=b-n,E=w-r,D=S-i,O=T*T+E*E+D*D;if(O>m*m)continue;let k=Math.sqrt(O),A=eh(Math.abs(E)/Math.max(k,1)),j=k*(1-l*A)*a;if(j>=p)continue;let M=(_>>>9&127)*.0625;if(!bp(b,w,S,C*.6+M*1.45+.6))continue;let N=k*a/(1-(l>0?Vm:0)*A),P=_>>>16&3,F=M/this.rMax[P],ee=C/bn,I=fr(y[u],y[u+2])*(Math.PI/32),L=Math.cos(I),R=Math.sin(I);h[0]=L*F,h[2]=-R*F,h[5]=ee,h[8]=R*F,h[10]=L*F,h[12]=b,h[13]=x,h[14]=S,h[15]=1;let z=(_>>>18&63)/63;if(N<o+s&&e[P].push(h,0,z,N<=o?1:1-(N-o)/s,P),N>=o){let e=1;N<o+s?e=-(1-(N-o)/s):j>d&&(e=1-(j-d)/f),t[P].push(h,0,z,e,P)}g++}}return g}writeShadows(e,t,n,r,i,a,o,s,c){let l=i;for(let i of this.tiles.tiles)if(!(Math.max(Math.abs(i.x-o),Math.abs(i.z-c))-Zm>Hm))for(let u=0;u<7;u++){let d=i.layers[u];if(!d||!d.ready||!d.floats||!d.grounds)continue;let{floats:f,words:p,grounds:m,slopes:h}=d;for(let i=0;i<d.n;i++){if(l>=a)return l;let u=f[i*4],d=f[i*4+2],g=p[i*4+3],_=m[i],v=u-o,y=_-s,b=d-c,x=v*v+y*y+b*b;if(x>6400)continue;let S=g>>>16&3,C=(g>>>9&127)*.0625,w=(g&511)*.125,T=3.15*C/this.rMax[S],E=12.6*w/bn;if(!bp(u,_,d,T*1.6+Math.min(E*1.75,22)+2))continue;let D=Math.sqrt(x),O=h[i*2]/Um,k=h[i*2+1]/Um,A=1/Math.sqrt(O*O+1+k*k);e[l*3]=u,e[l*3+1]=_,e[l*3+2]=d,t[l*3]=-O*A,t[l*3+1]=A,t[l*3+2]=-k*A,n[l*4]=T,n[l*4+1]=E,n[l*4+2]=.85*(D<Hm*.75?1:(Hm-D)/(Hm*.25)),n[l*4+3]=0,r[l]=(g>>>18&63)/63,l++}}return l}total(){return this.counts.billboards+this.counts.near+this.counts.far}},nh=16,rh=3,ih=.86,ah=.34,oh=[2,6],sh=[13,25],ch=[22,33],lh=[10,24],uh=[[.88,.22],[.6,.16],[.54,.14],[.7,.2]],dh=.016,fh=1.12,ph=3,mh=.66,hh=.66,gh=18,_h=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function vh(e,t){let n=e*dh,r=t*dh,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=_h(i,a),d=_h(i+1,a),f=_h(i,a+1),p=_h(i+1,a+1);return(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l}function yh(e,t,n,r){let i=Math.ceil(2*r/nh),a=new Uint8Array(i*i),o=e=>Math.max(0,Math.min(i-1,Math.floor((e+r)/nh)));for(let r=0;r<n;r++)a[o(e[r*t+2])*i+o(e[r*t])]=1;let s=new Int32Array((i+1)*(i+1));for(let e=0;e<i;e++){let t=0;for(let n=0;n<i;n++)t+=a[e*i+n],s[(e+1)*(i+1)+n+1]=s[e*(i+1)+n+1]+t}let c=(e,t,n,r)=>{let a=Math.max(0,e),o=Math.min(i,t),c=Math.max(0,n),l=Math.min(i,r);return o<=a||l<=c?0:(s[l*(i+1)+o]-s[c*(i+1)+o]-s[l*(i+1)+a]+s[c*(i+1)+a])/((t-e)*(r-n))},l=rh,u=new Float32Array(n);for(let r=0;r<n;r++){let n=o(e[r*t]),i=o(e[r*t+2]),a=Math.min(c(n-l,n,i-l,i+l+1),c(n+1,n+l+1,i-l,i+l+1),c(n-l,n+l+1,i-l,i),c(n-l,n+l+1,i+1,i+l+1));u[r]=Mi(ih,ah,a)}return u}function bh(e,t,n,r){let i=.12+.4*t+.08*n,a=r?.11+.04*n:0,o=.15*(1-t)*(1-.75*n);return e<i?0:e<i+a?3:e<i+a+o?2:1}var xh=(e,t)=>e[0]+(e[1]-e[0])*t;function Sh(e,t,n){return e===0?xh(oh,t**1.25):e===2?xh(ch,t):e===3?xh(lh,t):xh(sh,.62*t+.38*n)}function Ch({matrices:e,ground:t,stride:n,count:r,coreHalf:i,keepAdult:a}){let o=yh(t,n,r,i),s=new Uint8Array(r),c=new Set(a);for(let i=0;i<r;i++){let r=i*n,a=i*16,l=t[r],u=t[r+1],d=t[r+2],f=t[r+8],p=_h(f*917.3+i*.013,l*.37),m=_h(f*411.9-i*.007,d*.53),h=_h(d*.71+f*53.1,l*.29+i*.003),g=o[i],_=Mi(2520,2840,u),v=.75*(t[r+6]/3.15),y=c.has(i)?1:bh(p,g,_,v<=mh);s[i]=y;let b=1-.46*_,x=vh(l,d),S=.82+.36*x,C=y===0?Sh(y,m,x):Sh(y,m,x)*b*S,w=Math.max(C,v*ph),T=fa[y].rMax,E=uh[y][0]+h*uh[y][1],D=w/bn,O=D*E;O=y===3?Math.max(O*.7,v*hh/fa[y].trunk):Math.max(O,v*fh/T);let k=Math.hypot(e[a],e[a+1],e[a+2]),A=Math.hypot(e[a+4],e[a+5],e[a+6]),j=O/k,M=D/A;for(let t of[0,1,2])e[a+t]*=j,e[a+4+t]*=M,e[a+8+t]*=j;let N=u-e[a+13];e[a+13]=u-N*Math.min(1,w/gh)}return{looks:s,edge:o}}var wh=36e4,Th=5900,Eh=20261122,Dh=.03,Oh=.022,kh=.012,Ah=1400;async function jh(){try{let e=await fetch(q.forestMaskUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await createImageBitmap(await e.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),n=new OffscreenCanvas(t.width,t.height).getContext(`2d`,{willReadFrequently:!0});n.drawImage(t,0,0);let r=n.getImageData(0,0,t.width,t.height).data,i=new Uint8Array(t.width*t.height);for(let e=0;e<i.length;e++)i[e]=r[e*4];let a=t.width;return t.close(),{size:a,data:i}}catch(e){return console.error(`Forest mask failed to load, falling back to elevation and aspect only`,e),null}}var Mh=await jh();function Nh(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ph=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Fh(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Ih(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Fh(n,r),l=Fh(n+1,r),u=Fh(n,r+1),d=Fh(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function Lh(e,t){let n=2*J/t,r=new Float32Array(t*t).fill(1e6);for(let i of e)for(let e=0;e+1<i.points.length;e++){let[a,o]=i.points[e],[s,c]=i.points[e+1],l=Math.max(1,Math.ceil(Math.hypot(s-a,c-o)/(n*.5)));for(let e=0;e<=l;e++){let i=e/l,u=Math.floor((a+(s-a)*i+J)/n),d=Math.floor((o+(c-o)*i+J)/n);u>=0&&d>=0&&u<t&&d<t&&(r[d*t+u]=0)}}let i=n,a=n*Math.SQRT2;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let o=e*t+n,s=r[o];n>0&&(s=Math.min(s,r[o-1]+i)),e>0&&(s=Math.min(s,r[o-t]+i),n>0&&(s=Math.min(s,r[o-t-1]+a)),n+1<t&&(s=Math.min(s,r[o-t+1]+a))),r[o]=s}for(let e=t-1;e>=0;e--)for(let n=t-1;n>=0;n--){let o=e*t+n,s=r[o];n+1<t&&(s=Math.min(s,r[o+1]+i)),e+1<t&&(s=Math.min(s,r[o+t]+i),n+1<t&&(s=Math.min(s,r[o+t+1]+a)),n>0&&(s=Math.min(s,r[o+t-1]+a))),r[o]=s}return{field:r,n:t,cell:n}}function Rh(e){return e<55?Dh:e<170?Dh+-.008*((e-55)/115):e<Ah?Oh+-.009999999999999998*((e-170)/1230):kh}function zh(e,t,n=t,r=null){let i=Nh(Eh),a=e.meta.resort?e.meta.resort.pistes:[],o=(e.meta.resort?.pisteAreas??[]).map(e=>({points:[...e.points,e.points[0]]})),s=Lh([...a,...o],512),c=Mh?Mh.size:1024,l=2*J/c,u=l*l,d=e.coreElev,f=e.coreSize,p=2*J/(f-1),h=(e,t)=>s.field[Math.floor((t+J)/s.cell)*s.n+Math.floor((e+J)/s.cell)],g=new Uint32Array((c+1)*(c+1));if(Mh)for(let e=0;e<c;e++){let t=0;for(let n=0;n<c;n++)t+=Mh.data[e*c+n],g[(e+1)*(c+1)+n+1]=g[e*(c+1)+n+1]+t}let _=(e,t,n)=>{let r=Math.max(0,e-n),i=Math.min(c,e+n+1),a=Math.max(0,t-n),o=Math.min(c,t+n+1);return(g[o*(c+1)+i]-g[a*(c+1)+i]-g[o*(c+1)+r]+g[a*(c+1)+r])/((i-r)*(o-a)*255)},v=new Float32Array(c*c),y=new Float32Array(c*c),b=0,x=0;for(let e=0;e<c;e++){let t=-J+(e+.5)*l;if(Math.abs(t)>Th)continue;let n=Math.min(f-2,Math.max(1,Math.round((t+J)/p)));for(let r=0;r<c;r++){let i=-J+(r+.5)*l;if(Math.abs(i)>Th)continue;let a=Math.min(f-2,Math.max(1,Math.round((i+J)/p))),o=n*f+a,s=d[o];if(s<1750||s>2985)continue;let m=(d[o+1]-d[o-1])/(2*p),g=(d[o+f]-d[o-f])/(2*p),S=m*m+g*g;if(S>.76)continue;let C=Ph(.06,.42,-g/Math.sqrt(1+S)),w=h(i,t),T;Mh?(T=Ph(.12,.62,Mh.data[e*c+r]/255),!q.bareSlopes&&w<45&&s<2800&&(T=Math.max(T,Ph(.08,.4,_(r,e,3))*(1-Ph(25,45,w)*.6)))):T=(1-C)*(1-Ph(2500,2800,s));let E=1-.93*Ph(2540,2900,s),D=Ph(.46,.72,Ih(i*.0068+3.1,t*.0068-1.7)),O=Ph(2480,2760,s),k=1-O+O*D*2.3,A=T*E*k*(1-.74*C),j=(q.bareSlopes?0:42e-5)*(1-T)*(1-C)*Ph(.6,.8,Ih(i*.011-5.3,t*.011+2.2))*(1-Ph(2820,2950,s)),M=u*Math.max(0,Rh(w)-kh)*A,N=u*(kh*A+j);v[e*c+r]=M,y[e*c+r]=N,b+=M,x+=N}}let S=Math.min(1,Math.max(0,wh*.97-b)/Math.max(1,x)),C=new Float32Array(wh*16),w=new Float32Array(wh),T=new Float32Array(wh*10),E=[],D=new ee,O=0;for(let n=0;n<c&&O<wh;n++)for(let r=0;r<c&&O<wh;r++){let a=n*c+r,o=v[a]+y[a]*S;if(o<=0)continue;let s=Math.floor(o);if(i()<o-s&&s++,!s)continue;let u=Math.ceil(Math.sqrt(s));for(let a=0;a<s&&O<wh;a++){let s=-J+(r+(a%u+i())/u)*l,c=-J+(n+(Math.floor(a/u)+i())/u)*l,d=i(),f=i(),p=i()*Math.PI*2,g=i(),_=(i()-.5)*.03,v=(i()-.5)*.03,y=i(),b=e.sampleTerrain(s,c);if(b.slopeDeg>41)continue;let x=m.clamp((2980-b.rawY)/560,.56,1.3),S=(.82+d*.46)*x**.55,k=(.92+f*f*.92)*x;if(!t(s,c,2.4+1.5*S))continue;let A=.62+Math.max(0,b.slopeDeg-16)*.032,j=b.y-A*S;D.position.set(s,j,c),D.rotation.set(_,p,v),D.scale.set(S,k,S),D.updateMatrix(),D.matrix.toArray(C,O*16),w[O]=g;let M=h(s,c),N=O*10;T[N]=s,T[N+1]=b.y,T[N+2]=c,T[N+3]=b.nx,T[N+4]=b.ny,T[N+5]=b.nz,T[N+6]=3.15*S,T[N+7]=12.6*k,T[N+8]=y,T[N+9]=+(o<.16),M<62&&E.length<130&&E.push({index:O,x:s,y:j,z:c,sc:S,hScale:k,yaw:p,tint:g}),O++}}let k=C.slice(0,O*16),A=T.slice(0,O*10),{looks:j,edge:M}=Ch({matrices:k,ground:A,stride:10,count:O,coreHalf:J,keepAdult:E.map(e=>e.index)});for(let e of E){let t=e.index*16;e.y=k[t+13],e.sc=Math.hypot(k[t],k[t+1],k[t+2]),e.hScale=Math.hypot(k[t+4],k[t+5],k[t+6])}let N=_o({terrainData:e,pistes:a,isClear:t,ground:A,stride:10,count:O,edge:M}),P=Mh?Ra({terrainData:e,mask:Mh,ground:A,stride:10,count:O,isClear:t,isFarFromResort:n}):null,F={count:O,stand:P,matrices:k,tints:w.slice(0,O),ground:A,looks:j,understory:N,heroTrees:E};return r?Fo(F,10,r):F}var Bh=46,Vh=14,Hh=135,Uh=3400,Wh=30,Gh=6500,Kh=900,qh=1050,Jh=250,Yh=12e3,Xh=36,Zh=.9986,Qh=8,$h=.056,eg=1024,tg=80,ng=160,rg=10,ig=85e4,ag=56e4,og=165,sg=760,cg=1.3;function lg(t,n,r){let i=new e,a,o=new Promise(e=>{a=e}),s=i.load(`./assets/spruce/${t}`,()=>a(!0),void 0,e=>{console.error(`Failed to load spruce texture ${t}`,e),a(!1)});return s.wrapS=he,s.wrapT=he,s.colorSpace=n?be:``,s.minFilter=fe,s.magFilter=Gt,s.anisotropy=r,{tex:s,ready:o}}function ug({matrices:e,tints:t,ground:n,looks:r,stand:i=null,farTiles:a=null,sharedUniforms:o,terrainTextures:s,coreHalf:c,elevation:l=null,elevationSize:u=0}){let d=t.length,f=new He;f.visible=!1;let p={needleAlbedo:lg(`needles_albedo.webp`,!0,4),needleNormal:lg(`needles_normal.webp`,!1,2),barkAlbedo:lg(`bark_albedo.webp`,!0,4),barkNormal:lg(`bark_normal.webp`,!1,2)},m={};for(let e in p)m[e]=p[e].tex;let h=!1;Promise.all(Object.values(p).map(e=>e.ready)).then(e=>{h=e.every(Boolean)});let g=Ip({sharedUniforms:o,terrainTextures:s,textures:m,coreHalf:c,lodRanges:{midEnd:Hh,midFade:Wh,farEnd:Gh,farFade:Kh}}),_=fa.map((e,t)=>Sa(t)),v=e=>Math.min(159,Math.max(0,Math.floor((e+c)/tg))),y=(e,t)=>((t>>4)*rg+(e>>4))*256+(t&15)*16+(e&15),x=25601,S=Zp({count:d,stride:10,cells:x,standCount:i?i.count:0,standCells:i?i.cellStart.length:0,standBlocks:gm*gm,standRowTrees:hm}),C=e=>S?S.floats(e):new Float32Array(e),w=e=>S?S.int32s(e):new Int32Array(e),T=w(x),E=new Int32Array(d);for(let t=0;t<d;t++)E[t]=y(v(e[t*16+12]),v(e[t*16+14])),T[E[t]+1]++;for(let e=1;e<T.length;e++)T[e]+=T[e-1];let D=T.slice(),O=new Int32Array(d);for(let e=0;e<d;e++)O[D[E[e]]++]=e;let k=Math.max(1,Math.ceil(d/512)),A=C((S?k*512:d)*16),M=C(d*3+12),N=C((d+4)*4),P=C(d*10),F=S?S.bytes(d):new Uint8Array(d),ee=new Int32Array(_.length),I=0;for(let i=0;i<d;i++){let a=O[i];A.set(e.subarray(a*16,a*16+16),i*16),P.set(n.subarray(a*10,(a+1)*10),i*10);let o=r[a];F[i]=o,ee[o]++,M[i*3]=t[a],M[i*3+1]=a*.61803398875%1,M[i*3+2]=o;let s=i*16,c=Math.hypot(A[s],A[s+1],A[s+2]),l=Math.hypot(A[s+4],A[s+5],A[s+6]),u=.5*l*bn;P[i*10+6]=_[o].shadowRadius*c,P[i*10+7]=12.6*l,P[i*10+8]=P[i*10+8]%1+Math.round(_[o].trunkRadius*cg*c*100),N[i*4]=A[s+12]+A[s+4]*bn*.5,N[i*4+1]=A[s+13]+A[s+5]*bn*.5,N[i*4+2]=A[s+14]+A[s+6]*bn*.5,N[i*4+3]=Math.hypot(u,_[o].rMax*c*1.45)+.6,P[i*10+9]>.5&&I++}let L=w(I);for(let e=0,t=0;e<d;e++)P[e*10+9]>.5&&(L[t++]=e);hp(S?S.ringFloats:null);let z=_.map((e,t)=>new Sp(e.near,g.near,Math.min(ee[t],500),f)),B=_.map((e,t)=>new Sp(e.mid,g.mid,Math.min(ee[t],Uh),f)),V=S;if(S){S.bind({cellStart:T,centers:N,render:A,inst:M,variantOf:F,ground:P,sparse:L,stride:10,grid:ng,chunks:rg,variants:_.length,coreHalf:c,cell:tg,nearEnd:Bh,nearFade:Vh,midEnd:Hh,midFade:Wh,shadowDense:og,shadowSparse:sg,cells:x}),l&&S.setOccluders(l,u,c);let e=e=>e.matrixRing.slots.every(e=>S.owns(e.array))&&e.instRing.slots.every(e=>S.owns(e.array));z.every(e)&&B.every(e)||(V=null)}let ne=Ca(),re=[];for(let e=0;e<100;e++){let t=T[e*256],n=T[(e+1)*256];if(n<=t)continue;let r=new j;r.setIndex(ne.index),r.setAttribute(`position`,ne.attributes.position),r.setAttribute(`uv`,ne.attributes.uv),r.setAttribute(`aInst`,new _t(M.subarray(t*3,n*3),3));let i=new Ae(r,g.impostor,0);i.instanceMatrix=new _t(A.subarray(t*16,n*16),16),i.count=n-t,i.frustumCulled=!1;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0;for(let e=t;e<n;e++){let t=N[e*4+3]*2.2;a=Math.min(a,N[e*4]-t),c=Math.max(c,N[e*4]+t),o=Math.min(o,N[e*4+1]-t),l=Math.max(l,N[e*4+1]+t),s=Math.min(s,N[e*4+2]-t),u=Math.max(u,N[e*4+2]+t)}f.add(i),re.push({mesh:i,n:n-t,x:(a+c)/2,y:(o+l)/2,z:(s+u)/2,r:.5*Math.hypot(c-a,l-o,u-s)})}let ie=V?new lm({kernel:S,render:A,inst:M,count:d,rows:k,material:g.impostorIndexed,quad:ne,parent:f}):null,ae=fa.map(e=>e.rMax);i&&V&&V.adoptStand(i,hm,gm,ae);let oe=i?new Pm({kernel:V,stand:i,billboardMaterial:g.standImpostor,siteUniforms:g.impostor.uniforms,quad:ne,coreHalf:c,rMax:ae,parent:f}):null,se=a&&oe?new th({tiles:a,coneMaterial:mm(oe.coneMaterial,a.texture,c),billboardMaterial:g.farImpostor(a.texture),quad:ne,rMax:ae,parent:f}):null,le={farEnd:Gh,farFade:Kh,keepFrom:1500,keepTo:4200,keepAmount:.7},ue={farEnd:qh,farFade:Jh,keepFrom:220,keepTo:1e3,keepAmount:.65},de=null,pe={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0},me=1;function he(e,t,n,r){de.n=0;let i=1308,a=v(e-i),o=v(e+i),s=v(n-i),l=v(n+i);for(let u=s;u<=l;u++){let s=-c+(u+.5)*tg,l=Math.max(0,Math.abs(s-n)-tg*.5);for(let s=a;s<=o;s++){let a=-c+(s+.5)*tg,o=Math.max(0,Math.abs(a-e)-tg*.5);if(o*o+l*l>i*i)continue;let d=y(s,u),f=T[d+1];for(let a=T[d];a<f;a++){let o=a*4,s=N[o],c=N[o+1],l=N[o+2],u=s-e,d=c-t,f=l-n,p=u*u+d*d+f*f;if(p>i*i)continue;let m=Math.sqrt(p),h=Math.min(1,Math.max(0,(m-Qh-220)/780));if(M[a*3+1]>(1-.65*h*h*(3-2*h))*me)continue;let g=Math.abs(d)/Math.max(m,1);m*(1-.62*(g<=.35?0:Math.min(1,(g-.35)/.35)))*r<Hh-Qh*r||bp(s,c,l,N[o+3]*1.8+m*$h)&&de.push(A,a,M[a*3],M[a*3+1],M[a*3+2])}}}return de.n}function ge(e,t,n,r,i){if(!de){let e=new j;e.setIndex(ne.index),e.setAttribute(`position`,ne.attributes.position),e.setAttribute(`uv`,ne.attributes.uv),de=new Sp(e,g.impostor,Math.min(d,Yh),f)}let a=e.matrixWorld.elements,o=-a[8],s=-a[9],c=-a[10],l=t-pe.x,u=n-pe.y,p=r-pe.z;if(l*l+u*u+p*p<Xh&&i===pe.scale&&o*pe.fx+s*pe.fy+c*pe.fz>Zh)return de.n;Object.assign(pe,{x:t,y:n,z:r,fx:o,fy:s,fz:c,scale:i}),de.begin();let m=he(t,n,r,i);for(let e=0;e<4&&m>=de.capacity;e++)me*=.82,m=he(t,n,r,i);return m<de.capacity*.7&&me<1&&(me=Math.min(1,me*1.04)),de.end(),de.n}let _e=!1,ve=null,ye=!1;function be(e){let t=performance.now();ye||(ye=!0,e.domElement.addEventListener(`webglcontextrestored`,()=>{_e=!1})),ve&&ve.forEach(e=>e.dispose());let n=new Be(eg,eg,{depthBuffer:!0,magFilter:Gt,minFilter:fe,generateMipmaps:!0}),r=n.clone(),i=new b,a=(ia-ra)*.5,o=new R(-aa,aa,a,-a,.1,40),s=(ra+ia)*.5,c=e.getRenderTarget(),l=e.autoClear,u=new H;e.getClearColor(u);let d=e.getClearAlpha();e.autoClear=!1,e.setClearColor(0,0);let p=eg/8,m=eg/_.length;[n,r].forEach((t,n)=>{g.bake.uniforms.uBakeMode.value=n,t.scissorTest=!1,t.viewport.set(0,0,eg,eg),e.setRenderTarget(t),e.clear(!0,!0,!1),t.scissorTest=!0,_.forEach((n,r)=>{let a=new te(n.near,g.bake);a.frustumCulled=!1,i.add(a);for(let n=0;n<8;n++){let a=n/8*Math.PI*2;o.position.set(Math.sin(a)*20,s,Math.cos(a)*20),o.lookAt(0,s,0),o.updateMatrixWorld(),t.viewport.set(n*p,r*m,p,m),t.scissor.set(n*p,r*m,p,m),e.setRenderTarget(t),e.render(i,o)}i.remove(a)}),t.scissorTest=!1,t.viewport.set(0,0,eg,eg)}),e.setRenderTarget(c),e.autoClear=l,e.setClearColor(u,d),g.impostor.uniforms.uImpAlbedo.value=n.texture,g.impostor.uniforms.uImpNormal.value=r.texture,ve=[n,r],_e=!0,f.visible=!0,U.bakeMs=+(performance.now()-t).toFixed(1)}let U={ready:!1,near:0,mid:0,impostor:0,visible:0,triangles:0,lodScale:1,autoScale:1,bakeMs:0};function xe(e){if(!_e)return;let t=e.matrixWorld.elements[12],n=e.matrixWorld.elements[13],r=e.matrixWorld.elements[14],i=U.lodScale*U.autoScale,o=g.impostor.uniforms;o.uLodScale.value=i;let s=en();o.uFarEnd.value=s?qh:Gh,o.uFarFade.value=s?Jh:Kh;let c=!!(V&&ie),l=0,u=o.uFarEnd.value+o.uFarFade.value;for(let e=0;e<re.length;e++){let i=re[e],a=u+i.r,o=i.x-t,d=i.y-n,f=i.z-r,p=!c&&!s&&o*o+d*d+f*f<a*a&&bp(i.x,i.y,i.z,i.r);i.mesh.visible=p,p&&(l+=i.n)}c?l=ie.update(e,t,n,r,i,s,s?ue:le):ie&&ie.hide(),s&&!c?l=ge(e,t,n,r,i):de&&(de.mesh.visible=!1,pe.x=1/0),oe&&(U.stand=oe.update(e,t,n,r,i,s,!!V,!!(c&&ie.rebuilt)));let d=V&&oe?oe.profile.steep*oe.steepShare:0;if(se){let{profile:o,usedDensity:c}=oe;a.update(t,r,o,c),U.far=se.update(e,t,n,r,i,s,o,c,d,!V),oe.otherTrees=U.far}for(let e of z)e.begin();for(let e of B)e.begin();let f;if(V)V.setCamera(t,n,r,i,vp),f=V.cullMeshes(z,B);else{f=Se(t,n,r,i);for(let e of z)e.plainN=e.n;for(let e of B)e.plainN=e.n;oe&&(f+=oe.pushMeshesWithoutKernel(z,B,t,n,r,i,Bh,Vh))}se&&(f+=se.pushMeshes(z,B,t,n,r,i,Bh,Vh,oe.profile,d,oe.weak&&!V));let p=0,m=0,h=0,_=0,v=0;for(let e of[z,B])for(let t of e)_+=t.plainN*t.triangles,v+=(t.n-t.plainN)*t.triangles;for(let e of z)p+=e.end(),m+=e.n;for(let e of B)p+=e.end(),h+=e.n;oe&&V&&oe.noteMeshTriangles(v),_>ig?U.autoScale=Math.min(2.6,U.autoScale*1.06):_<ag&&U.autoScale>1&&(U.autoScale=Math.max(1,U.autoScale*.985)),U.ready=!0,U.near=m,U.mid=h,U.impostor=l,U.visible=f,U.triangles=p+l*2}function Se(e,t,n,r){let i=165/r,a=i*i,o=i/.38,s=o*o,l=v(e-o),u=v(e+o),d=v(n-o),f=v(n+o),p=0;for(let i=d;i<=f;i++){let o=-c+(i+.5)*tg,d=Math.max(0,Math.abs(o-n)-tg*.5-4);for(let o=l;o<=u;o++){let l=-c+(o+.5)*tg,u=Math.max(0,Math.abs(l-e)-tg*.5-4);if(u*u+d*d>s)continue;let f=y(o,i),m=T[f+1];for(let i=T[f];i<m;i++){let o=i*4,c=N[o],l=N[o+1],u=N[o+2],d=c-e,f=l-t,m=u-n,h=d*d+f*f+m*m;if(h>s||h>a&&f*f<.1225*h||!bp(c,l,u,N[o+3]))continue;let g=Math.sqrt(h),_=Math.abs(f)/Math.max(g,1),v=g*(1-.62*(_<=.35?0:Math.min(1,(_-.35)/.35)))*r;if(v>=165)continue;p++;let y=F[i],b=M[i*3];if(v<60){let e=v<=Bh?1:1-(v-Bh)/Vh;z[y].push(A,i,b,e,y)}if(v>=Bh){let e=1;v<60?e=-(1-(v-Bh)/Vh):v>Hh&&(e=1-(v-Hh)/Wh),B[y].push(A,i,b,e,y)}}}}return p}let Ce=(e,t,n,r,i,a,o)=>{let s=e*10,c=P;n[o*3]=c[s],n[o*3+1]=c[s+1],n[o*3+2]=c[s+2],r[o*3]=c[s+3],r[o*3+1]=c[s+4],r[o*3+2]=c[s+5],i[o*4]=c[s+6],i[o*4+1]=c[s+7],i[o*4+2]=.85*t,i[o*4+3]=0,a[o]=c[s+8]},we=e=>{let t=e*10;return P[t+6]*1.6+Math.min(P[t+7]*1.75,22)+2};function Te(e,t,n,r,i,a,o,s,c){if(V&&V.owns(e)&&V.owns(t)&&V.owns(n)&&V.owns(r)){V.setCamera(o,s,c,U.lodScale*U.autoScale,vp);let l=V.shadows(e,t,n,r,i,a);return se?se.writeShadows(e,t,n,r,l,a,o,s,c):l}let l=i,u=P,d=v(o-og),f=v(o+og),p=v(c-og),m=v(c+og);for(let i=p;i<=m;i++)for(let p=d;p<=f;p++){let d=y(p,i),f=T[d+1];for(let i=T[d];i<f&&l<a;i++){let a=i*10;if(u[a+9]>.5)continue;let d=u[a]-o,f=u[a+1]-s,p=u[a+2]-c,m=d*d+f*f+p*p;if(m>27225||!bp(u[a],u[a+1],u[a+2],we(i)))continue;let h=Math.sqrt(m);Ce(i,h<og*.75?1:(og-h)/(og*.25),e,t,n,r,l++)}}for(let i=0;i<L.length&&l<a;i++){let a=L[i],d=a*10,f=u[d]-o,p=u[d+1]-s,m=u[d+2]-c,h=f*f+p*p+m*m;if(h>sg*sg||!bp(u[d],u[d+1],u[d+2],we(a)))continue;let g=Math.sqrt(h);Ce(a,g<sg*.75?1:(sg-g)/(sg*.25),e,t,n,r,l++)}return se?se.writeShadows(e,t,n,r,l,a,o,s,c):l}return U.kernel=V?`wasm`:`js`,a&&(U.farTiles=a.stats),{group:f,stats:U,materials:g,prepare(e){oe&&(oe.weak=ce(e.getContext())),se&&a.prepare(e,oe.weak),!_e&&h&&be(e)},cull:xe,writeShadows:Te}}var dg=`
const float FLOOR_SUN_BLOCK = 0.84; // a closed spruce canopy lets through about a sixth of the direct sun
const vec3 FLOOR_SKY = vec3(0.58, 0.60, 0.64); // crowns hide part of the sky and the bounce from open snow
`,fg=`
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
`,pg=1;function mg(){let e=new URLSearchParams(window.location.search).get(`forestfloor`);return e===null?pg:Number(e===`1`)}var hg=`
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
`,gg=`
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

${hg}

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
`,_g=`
const float CORE_HALF = ${J.toFixed(1)};
const float OUTER_HALF = ${Y.toFixed(1)};
const float MAX_ELEV = ${nn.toFixed(1)};
const float CORE_BLEND_START = ${an.toFixed(1)};
const float CORE_BLEND_END = ${on.toFixed(1)};
const float OUTER_CELL_M = ${(2*Y/176).toFixed(6)};

float outerShare(vec2 p) { return smoothstep(CORE_BLEND_START, CORE_BLEND_END, max(abs(p.x), abs(p.y))); }
`,vg=`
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
`,yg=`
float fixedVertexHeight(vec2 wxz) {
  float h = gridHeight(uOuterDem, uOuterSize, wxz, OUTER_HALF);
  // Tucked under the core's rim so the two meshes never fight for depth.
  float edgeDist = max(abs(wxz.x), abs(wxz.y));
  if (edgeDist < CORE_HALF + 80.0) h -= (1.0 - smoothstep(CORE_HALF - 380.0, CORE_HALF + 80.0, edgeDist)) * 22.0;
  return h;
}
`,bg=`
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
`,xg=`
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
`,Sg=120,Cg=2,wg=36,Tg=.9995,Eg=32,Dg=12.6,Og=22,kg=e=>e<0?0:e>1?1:e;function Ag({matrices:e,ground:t,stride:n,looks:r,count:i,coreHalf:a}){let s=Math.ceil(2*a/Eg),c=e=>Math.max(0,Math.min(s-1,Math.floor((e+a)/Eg))),l=new Int32Array(s*s+1),u=new Int32Array(i);for(let t=0;t<i;t++)u[t]=c(e[t*16+14])*s+c(e[t*16+12]),l[u[t]+1]++;for(let e=1;e<l.length;e++)l[e]+=l[e-1];let d=l.slice(),f=new Int32Array(i);for(let e=0;e<i;e++)f[d[u[e]]++]=e;let p=new Float32Array(14400),m=new Float32Array(14400),h=new Uint8Array(28800),g=new kt(h,Sg,Sg,o,At);g.magFilter=Gt,g.minFilter=Gt,g.wrapS=Oe,g.wrapT=Oe;let _=new G(0,0,1/240),v={x:1/0,z:0,sx:0,sy:0,sz:0};function y(i,a,o,s,c,l,u){let d=i*16,f=i*n,h=e[d+12],g=e[d+14],_=xa(r[i])*Math.hypot(e[d],e[d+1],e[d+2]),v=Dg*Math.hypot(e[d+4],e[d+5],e[d+6]),y=t[f+4],b=Math.max(.26,t[f+3]*a.x+y*a.y+t[f+5]*a.z),x=v*Math.max(.35,y)/b*o,S=Math.max(_*.6,Math.min(x,v*1.75,Og)),C=_*1.2,w=S+_*.85,T=_*1.2+S*.06,E=Math.abs(s)*Math.max(C,w)+Math.abs(c)*T,D=Math.abs(c)*Math.max(C,w)+Math.abs(s)*T,O=Math.max(0,Math.floor((h-E-l)/Cg)),k=Math.min(119,Math.ceil((h+E-l)/Cg)),A=Math.max(0,Math.floor((g-D-u)/Cg)),j=Math.min(119,Math.ceil((g+D-u)/Cg));for(let e=A;e<=j;e++){let t=u+(e+.5)*Cg-g;for(let n=O;n<=k;n++){let r=l+(n+.5)*Cg-h,i=r*s+t*c,a=Math.abs(-r*c+t*s),o=a*a+i*i,u=_*1.1;if(o<u*u){let t=1-Math.sqrt(o)/u;m[e*Sg+n]+=t*t*.84}if(i>-_*.3&&i<w){let t=kg(i/S),r=_*(.68-.58*t)+_*(.14+t*.26)*.3,o=_*(.14+t*.26)+.2,s=kg((r+o-a)/(2*o));p[e*Sg+n]+=s*kg(1.2-t*.28)*kg((w-i)/(_*.85+.4))}}}}function b(e,t,n){let r=e-v.x,i=t-v.z,a=n.x*v.sx+n.y*v.sy+n.z*v.sz>Tg;if(r*r+i*i<wg&&a)return;Object.assign(v,{x:e,z:t,sx:n.x,sy:n.y,sz:n.z});let o=Math.round(e/Cg)*Cg,u=Math.round(t/Cg)*Cg,d=o-120,b=u-120;p.fill(0),m.fill(0);let x=Math.hypot(n.x,n.z),S=x>.001?-n.x/x:1,C=x>.001?-n.z/x:0,w=c(d-28),T=c(d+240+28),E=c(b-28),D=c(b+240+28);for(let e=E;e<=D;e++)for(let t=w;t<=T;t++){let r=l[e*s+t+1];for(let i=l[e*s+t];i<r;i++)y(f[i],n,x,S,C,d,b)}for(let e=0;e<14400;e++)h[e*2]=Math.min(255,Math.round(p[e]/6*255)),h[e*2+1]=Math.min(255,Math.round(m[e]/6*255));_.x=o,_.y=u,g.needsUpdate=!0}return{texture:g,area:_,update:b}}var jg=`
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
  ${_g}
  ${vg}
  ${yg}
  ${bg}
  ${dg}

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
`,Mg=`
  uniform float uFogDensity;
  uniform sampler2D uCrowding;
  uniform vec3 uCrowdArea;
  uniform sampler2D uSatCore, uSatOuter, uPisteTex;
  uniform float uForestFloor, uPisteHalf, uPisteSize, uPisteRange;
  const float CORE_HALF = ${J.toFixed(1)};
  const float OUTER_HALF = ${Y.toFixed(1)};
  ${dg}
  ${fg}
  ${hg}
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
`;function Ng({uniforms:e,terrainData:t,crowding:n,crowdArea:r}){let i=new A({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-2.8,polygonOffsetUnits:-2.8,uniforms:{...e,uCoreDem:{value:t.textures.coreDem},uCoreAux1:{value:t.textures.coreAux1},uCoreAux2:{value:t.textures.coreAux2},uCoreSize:{value:t.coreSize},uOuterDem:{value:t.textures.outerDem},uOuterFacts:{value:t.textures.outerFacts},uOuterSize:{value:t.outerSize},uCrowding:{value:n},uCrowdArea:{value:r},uSatCore:{value:t.textures.satCore},uSatOuter:{value:t.textures.satOuter},uForestFloor:{value:mg()},uPisteTex:{value:t.textures.pisteMap},uPisteHalf:{value:t.pisteHalf||1},uPisteSize:{value:t.pisteSize||1},uPisteRange:{value:t.meta.resort?t.meta.resort.pisteMap.sdfRange:48}},vertexShader:jg,fragmentShader:Mg});return s(i,`SHADOW_LOW`),i}var Pg=2200,Fg=2600,Ig=22,Lg=4,Rg=10;function zg({items:e,forest:t,trees:n,uniforms:r,terrainData:i,coreHalf:a}){let o=e.length,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*4),u=new Float32Array(o);e.forEach((e,t)=>{s.set([e.x,e.y,e.z],t*3),c.set([e.nx,e.ny,e.nz],t*3),l.set([e.radius,e.height,e.opacity,e.kind??0],t*4),u[t]=e.seed??.5});let d=new re(1,1,Lg,Rg);d.rotateX(-Math.PI/2);let f=new et;f.index=d.index,f.attributes.position=d.attributes.position,f.attributes.uv=d.attributes.uv;let p=o+Pg,m={aOrigin:new xp(3,p),aNormal:new xp(3,p),aMeta:new xp(4,p),aSeed:new xp(1,p)};for(let e in m)f.setAttribute(e,m[e].current);f.instanceCount=0;let h=Ag({...n,coreHalf:a}),g=Ng({uniforms:r,terrainData:i,crowding:h.texture,crowdArea:h.area}),_=new te(f,g);_.frustumCulled=!1,_.renderOrder=1;function v(e,n,i){en()||h.update(e,i,r.uSunDir.value);let a=m.aOrigin.write,d=m.aNormal.write,g=m.aMeta.write,v=m.aSeed.write,y=0;for(let t=0;t<o;t++){let r=s[t*3],o=s[t*3+1],f=s[t*3+2],p=l[t*4]*1.6+Math.min(l[t*4+1]*1.75,Ig)+2,m=r-e,h=o-n,_=f-i,b=Fg+p;m*m+h*h+_*_>b*b||!bp(r,o,f,p)||(a[y*3]=r,a[y*3+1]=o,a[y*3+2]=f,d[y*3]=c[t*3],d[y*3+1]=c[t*3+1],d[y*3+2]=c[t*3+2],g[y*4]=l[t*4],g[y*4+1]=l[t*4+1],g[y*4+2]=l[t*4+2],g[y*4+3]=l[t*4+3],v[y]=u[t],y++)}y=t.writeShadows(a,d,g,v,y,p,e,n,i),f.instanceCount=y,_.visible=y>0;for(let e in m)m[e].commit(y)&&(f.attributes[e]=m[e].current);return y}return{mesh:_,update:v}}var Bg=-5.6,Vg=3.1,Hg=.42,Ug=9,Wg=15,Gg=1.08,Kg=.16,qg=2.75,Jg=.9,Yg=[-6,Bg,-3.8,-2.2,-.8,.5,1.5,2.3,2.84,3,Vg,3.24,3.38,3.52,4.6,6.4,Ug,10.8,12.6,14,Wg,15.4],Xg=[-1.3,-1.12,-.92,-.7,-.35,0,.35,.7,.92,1.12,1.3],Zg=1.35,Qg=.028,$g=.34,e_=new H(1316636),t_=new H(15886862),n_=[[-3.2,.5],[.6,.45],[2.9,.4],[6.2,.4],[9.6,.42],[13.6,.5]],r_=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function i_(e){return e<=Bg?0:e<Vg?Gg*((e-Bg)/8.7)**1.75:e<3.52?Gg+-.92*r_(0,1,(e-Vg)/Hg):e<Ug?Kg:e<Wg?Kg*(1-(e-Ug)/6)**1.5:0}var a_=e=>qg+-.5*r_(Vg,4.3,e);function o_(e,t,n,r){let i=t(n,r)-.1,a=(t,i,a,o)=>{let s=e.pos.length/3;for(let s of[t,i])for(let[t,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.pos.push(n+t*a,s,r+i*a),e.prop.push(1,1,.5),e.kick.push(99,0),e.tint.push(o.r,o.g,o.b);for(let t=0;t<4;t++){let n=(t+1)%4;e.idx.push(s+t,s+4+t,s+n,s+n,s+4+t,s+4+n)}e.idx.push(s+4,s+6,s+5,s+4,s+7,s+6)};a(i,i+Zg-$g,Qg,e_),a(i+Zg-$g,i+Zg,Qg*1.25,t_)}function s_(e,t,n){let r=-t.kz,i=t.kx,a=e.pos.length/3;for(let a of Yg){let o=a_(a),s=i_(a),c=a===Yg[0]||a===Yg[Yg.length-1];for(let l of Xg){let u=l*o,d=t.x+(t.kx*a+r*u)*t.sc,f=t.z+(t.kz*a+i*u)*t.sc,p=Math.abs(l)>=1.3||c,m=s*(1-r_(.72,1.12,Math.abs(l)))*t.sc*Jg;e.pos.push(d,n(d,f)+(p?-.25:m+.02),f),e.prop.push(0,.84+.16*Math.min(1,s/Gg),.5),e.kick.push(a,u),e.tint.push(0,0,0)}}let o=Xg.length;for(let t=0;t+1<Yg.length;t++)for(let n=0;n+1<o;n++){let r=a+t*o+n,i=r+1,s=r+o,c=s+1;e.idx.push(r,i,s,i,c,s)}for(let[a,o]of n_)for(let s of[-1,1]){let c=s*(a_(a)*1.02+o);o_(e,n,t.x+(t.kx*a+r*c)*t.sc,t.z+(t.kz*a+i*c)*t.sc)}}function c_(e,t){let n={pos:[],prop:[],kick:[],tint:[],idx:[]},r=(e,n)=>t.sampleHeight(e,n);for(let t of e)s_(n,t,r);let i=new j;return i.setAttribute(`position`,new ze(n.pos,3)),i.setAttribute(`aProp`,new ze(n.prop,3)),i.setAttribute(`aKick`,new ze(n.kick,2)),i.setAttribute(`aTint`,new ze(n.tint,3)),i.setIndex(n.idx),i.computeVertexNormals(),i}var l_=`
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

${Cp}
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
`,u_=`
  vec3 instanceNormal(vec3 n) {
    vec3 c0 = instanceMatrix[0].xyz, c1 = instanceMatrix[1].xyz, c2 = instanceMatrix[2].xyz;
    return normalize(mat3(c0 / max(1e-5, dot(c0, c0)), c1 / max(1e-5, dot(c1, c1)), c2 / max(1e-5, dot(c2, c2))) * n);
  }
`,d_=`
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
`,f_=`
  uniform sampler2D uSnowNormal;
  uniform sampler2D uSnowCavity;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vProp;
  varying vec2 vKick;
  varying vec3 vTint;
  ${l_}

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
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${T.toFixed(2)});
  }
`;function p_(e,t){let n=new A({uniforms:{...e,uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},side:2,vertexShader:d_,fragmentShader:f_});return s(n,`PROP_LOW`),n}var m_=[{along:135,across:14,sc:1.05},{along:280,across:-24,sc:1.25},{along:460,across:28,sc:1.35},{along:680,across:-36,sc:1.4},{along:940,across:18,sc:1.3}],h_=5800,g_=11,__=41,v_=8,y_=.08;function b_({terrainData:e,isClear:t,kickers:n}){let r=[];for(let i of e.meta.dropZones){let a=Math.sin(i.yaw),o=-Math.cos(i.yaw),s=Math.cos(i.yaw),c=Math.sin(i.yaw);for(let{along:l,across:u,sc:d}of m_){let f=i.x+a*l+s*u,p=i.z+o*l+c*u;if(Math.abs(f)>h_||Math.abs(p)>h_)continue;let m=e.sampleTerrain(f,p);if(m.slopeDeg>__||m.slopeDeg<g_||!t(f,p,v_))continue;let h=Math.hypot(m.gx,m.gz),g=h>y_?-m.gx/h:a,_=h>y_?-m.gz/h:o;r.push({x:f,z:p,kx:g,kz:_,sc:d}),n.push({x:f,y:m.y,z:p,fwdX:g,fwdZ:_,radius:4.8*d,rampSlope:.21+.035*d,boost:2.8+.8*d,width:4*d})}}return r}function x_(e,t,n){let r=new te(c_(e,n),p_(t,n.textures));return r.frustumCulled=!1,r}var S_={alpenglow:1,morning:.18};function C_(){return{uSunDir:{value:new G(.4,.5,.5)},uSunElev:{value:.36},uSunColor:{value:new H(1,.94,.85)},uSunIntensity:{value:2.15},uShadowSky:{value:new H(.32,.48,.78)},uShadowFill:{value:.64},uGroundBounce:{value:new H(.46,.56,.74)},uSSSColor:{value:new H(.14,.48,.9)},uCloudShadowStrength:{value:.44},uValleyCloudAlt:{value:1480},uValleyCloudDensity:{value:.68},uHorizonBlend:{value:new Pt(0,0,1,0)},uFogColor:{value:new H(.42,.57,.78)},uFogDensity:{value:46e-6},uCamPos:{value:new G},uStorm:{value:0},uTime:{value:0},uTwilight:{value:0}}}function w_(e,t,n,r,i){let a=S_[n.id]??0;return e.uCamPos.value.copy(t),e.uSunDir.value.copy(r),e.uSunElev.value=Math.asin(m.clamp(r.y,-1,1)),e.uSunColor.value.copy(n.sunColor),e.uSunIntensity.value=n.sunIntensity,e.uShadowSky.value.copy(n.shadowSkyColor),e.uShadowFill.value=n.shadowFillStrength,e.uGroundBounce.value.copy(n.groundBounceColor),e.uSSSColor.value.copy(n.sssColor),e.uCloudShadowStrength.value=n.cloudShadowStrength,e.uValleyCloudAlt.value=n.valleyCloudAlt,e.uValleyCloudDensity.value=n.valleyCloudDensity,e.uHorizonBlend.value.set(...n.horizonBlend),e.uFogColor.value.copy(n.fogColor),e.uFogDensity.value=n.fogDensity,e.uStorm.value=+(n.id===`storm`),e.uTime.value=i,e.uTwilight.value=a,a}var T_=[[32,22],[14,10],[7,5]],E_=.9,D_=.74,O_=.98,k_=[{cuts:9,cutBase:.52,roundness:.58,parts:[[0,0,0,1.24,1.02,.9,0,0],[.98,-.24,.36,.66,.54,.58,.72,17],[-.86,-.32,-.3,.52,.42,.48,-.95,41]]},{cuts:9,cutBase:.5,roundness:.6,parts:[[0,0,0,1.46,1,.98,.3,3],[-.34,.3,.1,.92,.46,.7,.5,29],[1.18,-.32,-.34,.46,.36,.56,-.4,53]]},{cuts:11,cutBase:.46,roundness:.46,parts:[[0,.06,0,1.02,1.08,.96,.2,7],[.82,-.08,.2,.62,.84,.74,-.34,23],[-.78,-.36,.52,.48,.38,.44,1.2,61]]}],A_=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function j_(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t,n)=>e+(t-e)*n,p=(e,t,n)=>A_(r+e,i+t,a+n);return f(f(f(p(0,0,0),p(1,0,0),l),f(p(0,1,0),p(1,1,0),l),u),f(f(p(0,0,1),p(1,0,1),l),f(p(0,1,1),p(1,1,1),l),u),d)}function M_(e,t,n){let r=[];for(let i=0;i<t;i++){let t=A_(e,i,1.3)*Math.PI*2,a=A_(e,i,2.7)*1.5-.55,o=Math.sqrt(Math.max(.02,1-Math.min(.98,a*a))),s=Math.hypot(o,a);r.push([Math.cos(t)*o/s,a/s,Math.sin(t)*o/s,n+A_(e,i,4.1)*.3])}return r}function N_(e,t,n,r,i,a){let o=2.5,s=(Math.abs(e)**o+Math.abs(t)**o+Math.abs(n)**o+1e-4)**(1/o),c=e+(e/s-e)*r,l=t+(t/s-t)*r,u=n+(n/s-n)*r;for(let[e,t,n,r]of i){let i=c*e+l*t+u*n-r;i>0&&(c-=e*i*.96,l-=t*i*.96,u-=n*i*.96)}let d=a*.37,f=j_(c*1.7+d,l*1.7-d,u*1.7+d*.5)-.5,p=1-Math.abs(j_(c*3.9-d,l*5.2+d,u*3.9)*2-1),m=j_(c*9+d,l*9,u*9-d)-.5,h=1+f*.14+(p-.5)*.07+m*.03,g=t<0?1-t*.4:1-t*.14;return[c*h*g,l*h,u*h*g]}function P_(e){e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let e=0;e<t.count;e++){let i=`${Math.round(t.getX(e)*500)},${Math.round(t.getY(e)*500)},${Math.round(t.getZ(e)*500)}`;r.has(i)||r.set(i,{x:0,y:0,z:0,ids:[]});let a=r.get(i);a.x+=n.getX(e),a.y+=n.getY(e),a.z+=n.getZ(e),a.ids.push(e)}for(let e of r.values()){let t=Math.hypot(e.x,e.y,e.z)||1;for(let r of e.ids)n.setXYZ(r,e.x/t,e.y/t,e.z/t)}}function F_(e,t,n,r,i,a,o){let[s,c,l,u,d,f,p,h]=t,g=i+h,_=M_(g,r.cuts,r.cutBase),v=new De(1,a,o),y=v.attributes.position,b=Math.cos(p),x=Math.sin(p);for(let e=0;e<y.count;e++){let t=y.getY(e),[i,a,o]=N_(y.getX(e),t,y.getZ(e),r.roundness,_,g),p=i*u,h=o*f;if(n){let e=E_*(1-m.smoothstep(Math.abs(a*d+c),D_,O_)),t=Math.hypot(p,h);t>1e-4&&t<e&&(p*=e/t,h*=e/t)}y.setXYZ(e,p*b-h*x+s,a*d+c,p*x+h*b+l)}P_(v);let S=e.pos.length/3,C=v.attributes.normal;for(let t=0;t<y.count;t++){let n=y.getX(t),r=y.getY(t),i=y.getZ(t);e.pos.push(n,r,i),e.nor.push(C.getX(t),C.getY(t),C.getZ(t));let a=Math.hypot(n-s*.5,i-l*.5);e.prop.push(m.clamp(.48+r*.42+a*.14,.36,1),g)}for(let t=0;t<v.index.count;t++)e.idx.push(S+v.index.getX(t));v.dispose()}function I_(e,t){let n=k_[e],[r,i]=T_[t],a={pos:[],nor:[],prop:[],idx:[]};n.parts.forEach((o,s)=>{(t!==2||s!==2)&&F_(a,o,s===0,n,77+e*13,r,i)});let o=new j;return o.setAttribute(`position`,new ze(a.pos,3)),o.setAttribute(`normal`,new ze(a.nor,3)),o.setAttribute(`aRock`,new ze(a.prop,2)),o.setIndex(a.idx),o}function L_(){let e=new wt(1,1),t=e.attributes.position,n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=.82+j_(r*2.1+3,i*2.1,a*2.1)*.36;t.setXYZ(e,r*o*1.15,i*o*.62,a*o),n[e*2]=.7+Math.max(0,i)*.3,n[e*2+1]=41}return P_(e),e.setAttribute(`aRock`,new x(n,2)),e}var R_=`
  attribute vec2 aRock;
  attribute vec3 aInst;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocal;
  varying float vCavity;
  varying float vAboveSnow;
  varying float vFade;
  varying float vRockSeed;
  ${u_}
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
`,z_=`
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
  ${l_}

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
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${T.toFixed(2)});
  }
`;function B_(e,t){let n=new A({uniforms:{...e,uGraniteAlbedo:{value:t.graniteAlbedo},uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},vertexShader:R_,fragmentShader:z_});return s(n,`PROP_LOW`),n}var V_=125,H_=800,U_=5900,W_=18,G_=12,K_=70,q_=14,J_=320,Y_=40,X_=7e3,Z_=2.1,Q_=9,$_=120,ev=22,tv=36,nv=-9,rv=e=>e-Math.floor(e);function iv(e,t){let n=e=>Math.round((Math.max(-2,Math.min(2,e))+2)*63.75);return n(e)*256+n(t)}var av=iv(0,0);function ov({terrainData:e,rand:t,isClear:n,colliders:r,shadows:i}){let a=[];for(let o of e.meta.dropZones){let s=Math.sin(o.yaw),c=-Math.cos(o.yaw),l=Math.cos(o.yaw),u=Math.sin(o.yaw);for(let d=0;d<V_;d++){let d=68+t()*1850,f=(t()-.5)*760;if(d<120&&Math.abs(f)<34)continue;let p=o.x+s*d+l*f,m=o.z+c*d+u*f;if(Math.abs(p)>U_||Math.abs(m)>U_)continue;let h=e.sampleTerrain(p,m);if(h.slopeDeg<W_||!n(p,m,G_))continue;let g=1.6+t()**2*6.2,_=g*(.8+t()*.38),v=g*(.28+Math.max(0,h.slopeDeg-W_)*.01),y=(t()-.5)*.24,b=t()*Math.PI*2,x=(t()-.5)*.24;a.push({x:p,y:h.y-v,z:m,sink:v,slope:iv(h.gx,h.gz),sc:g,sy:_,rx:y,ry:b,rz:x}),a.length<H_&&r.push({x:p,y:h.y,z:m,r:g*.78,h:_*.95,kind:`rock`}),i.push({x:p,y:h.y,z:m,nx:h.nx,ny:h.ny,nz:h.nz,radius:g*.96,height:_*1.15,opacity:.58,kind:1,seed:t()})}}for(let e of a)e.sx=e.sc*(.9+t()*.45),e.sz=e.sc*(.9+t()*.45);return a}function sv(e,t){let n=new Float32Array(e.length*Q_*16),r=new ee,i=0;return e.forEach((e,a)=>{for(let o=0;o<Q_;o++){let s=e=>rv(Math.sin(a*12.9898+o*78.233+e*37.719)*43758.5453),c=s(1)*Math.PI*2,l=Math.max(e.sx,e.sz)*(1.05+s(2)*.72),u=e.x+Math.cos(c)*l,d=e.z+Math.sin(c)*l,f=(.045+s(3)**2*.16)*Math.min(1.6,.7+e.sc*.12);r.position.set(u,t.sampleHeight(u,d)+f*.12,d),r.rotation.set(s(4)*.8,s(5)*6.28,s(6)*.8),r.scale.setScalar(f),r.updateMatrix(),r.matrix.toArray(n,i*16),i++}}),n}function cv({rocks:e,group:t,uniforms:n,terrainData:r}){let i=B_(n,r.textures),a=new Float32Array(e.length*16),o=new Float32Array(e.length*4),s=new Uint8Array(e.length),c=new Int32Array(3),l=new ee;e.forEach((e,t)=>{l.position.set(e.x,e.y,e.z),l.rotation.set(e.rx,e.ry,e.rz),l.scale.set(e.sx,e.sy,e.sz),l.updateMatrix(),l.matrix.toArray(a,t*16),o.set([e.x,e.y,e.z,Math.max(e.sx,e.sy,e.sz)*Z_],t*4),s[t]=Math.floor(rv(e.x*.0731+e.z*.0417)*3),c[s[t]]++});let u=[];for(let n=0;n<3;n++){let r=Math.max(1,n===0?e.length:c[n]);u.push([0,1,2].map(e=>new Sp(I_(n,e),i,r,t)))}let d=sv(e,r),f=new Sp(L_(),i,Math.max(1,Math.min(1400,e.length*Q_)),t),p={x:1/0,z:0},m=[0,0,0];function h(e,t,n){f.begin();let r=d.length/16;for(let i=0;i<r;i++){let r=i*16,a=d[r+12]-e,o=d[r+13]-t,s=d[r+14]-n,c=a*a+o*o+s*s;c>14400||f.push(d,i,nv,Math.max(.001,Math.min(1,($_-Math.sqrt(c))/ev)),av)}f.end()}function g(t,n,r){let i=en();for(let e of u)for(let t of e)t.begin();m.fill(0);for(let c=0;c<e.length;c++){let l=c*4,d=o[l],f=o[l+1],p=o[l+2],h=d-t,g=f-n,_=p-r,v=h*h+g*g+_*_;if(v>X_*X_||!bp(d,f,p,o[l+3]))continue;let y=Math.sqrt(v),b=u[i?0:s[c]];if(y<84&&(b[0].push(a,c,e[c].sink,y<=K_?1:1-(y-K_)/q_,e[c].slope),m[0]++),y>=K_&&y<360){let t=1;y<84?t=-(1-(y-K_)/q_):y>J_&&(t=1-(y-J_)/Y_),b[1].push(a,c,e[c].sink,t,e[c].slope),m[1]++}y>=J_&&(b[2].push(a,c,e[c].sink,y<360?-(1-(y-J_)/Y_):1,e[c].slope),m[2]++)}for(let e of u)for(let t of e)t.end();if(f.mesh.visible=!i&&f.n>0,!i){let e=t-p.x,i=r-p.z;e*e+i*i>tv&&(p.x=t,p.z=r,h(t,n,r))}return m}return{update:g}}var lv=38,uv=.7,dv=1.9,fv=.5,pv=.034,mv=5,hv=.12,gv=260,_v=460,vv=25,yv=.995,bv=.25,xv=6,Sv=.12,Cv=new H(15886862),wv={novice:new H(3120708),easy:new H(1860824),intermediate:new H(14231086),advanced:new H(1382429)};function Tv(e,t,n){let r=[];if(!zr)return r;for(let i of e){if(!i.groomed||Br(i)||!zr[String(i.id)])continue;let e=i.points,a=e[0][2]>=e[e.length-1][2]?1:-1,o=wv[i.difficulty]??wv.easy,s=lv*.5;for(let e of Vr([i])){let i=(e.bx-e.ax)/Math.max(e.len,.001),c=(e.bz-e.az)/Math.max(e.len,.001);for(;s<e.along+e.len;){let l=(s-e.along)/Math.max(e.len,.001),u=Ur(e,l)+uv;for(let s of[-1,1]){let d=e.ax+(e.bx-e.ax)*l-c*s*u,f=e.az+(e.bz-e.az)*l+i*s*u;n(d,f,bv)&&r.push({x:d,y:t.sampleHeight(d,f)-hv,z:f,color:o,right:s===a})}s+=lv}}}return r}function Ev({pistes:e,terrainData:t,isClear:n}){let i=Tv(e,t,n),a=new He,o=new Ge(pv,pv*1.25,1.4,mv,1,!0);o.translate(0,1.4/2,0);let s=new Ge(pv*1.15,pv*1.3,fv,mv,1,!1);s.translate(0,dv-fv/2,0);let c=P(new r({color:16777215,roughness:.5})),l=new Ae(o,c,_v),u=new Ae(s,c,_v);for(let e of[l,u])e.instanceMatrix.setUsage(Ne),e.setColorAt(0,Cv),e.instanceColor.setUsage(Ne),e.frustumCulled=!1,e.count=0,a.add(e);let f=new d,p=new d,m=new zt,h=new Se,g={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},_=!1;function v(e,t,n,r){p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),m.setFromProjectionMatrix(p);let a=0;for(let e=0;e<i.length&&a<_v;e++){let o=i[e],s=o.x-t,c=o.y-n,d=o.z-r;s*s+c*c+d*d>gv*gv||(h.center.set(o.x,o.y+dv*.5,o.z),h.radius=Math.max(xv,Math.hypot(s,d)*Sv),m.intersectsSphere(h)&&(f.makeTranslation(o.x,o.y,o.z),l.setMatrixAt(a,f),u.setMatrixAt(a,f),l.setColorAt(a,o.color),u.setColorAt(a,o.right?Cv:o.color),a++))}for(let e of[l,u])e.count=a,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,a*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,a*3),e.instanceColor.needsUpdate=!0}function y(e){let t=en();if(a.visible=!t,t){_=!0;return}let n=e.matrixWorld.elements,r=n[12],i=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=r-g.x,d=i-g.y,f=o-g.z;u*u+d*d+f*f<vv&&s*g.fx+c*g.fy+l*g.fz>yv&&!_||(_=!1,Object.assign(g,{x:r,y:i,z:o,fx:s,fy:c,fz:l}),v(e,r,i,o))}return{group:a,update:y,total:i.length}}var Dv=.25,Ov=.01,kv=.16,Av=.12;function jv({matrices:e,ground:t,stride:n,looks:r,count:i}){let a=new Uint8Array(i),o=new Uint8Array(i),s=fa[3].trunk;for(let c=0;c<i;c++){let i=c*16,l=c*n,u=Math.hypot(e[i],e[i+1],e[i+2]),d=Math.hypot(e[i+4],e[i+5],e[i+6]),f=e[i+13]+d*bn,p=Math.max(0,f-t[l+1]),m=.75*(t[l+6]/3.15);r[c]===0?m=Math.min(m,p*kv):r[c]===3&&(m=s*u),a[c]=Math.min(255,Math.round(Math.max(Av,m)/Ov)),o[c]=Math.min(255,Math.ceil(p/Dv))}return{count:i,radii:a,heights:o,radiusUnit:Ov,heightUnit:Dv}}var Mv=70,Nv=7;function Pv(e,t){let[n,r]=[e.base,e.top];t.sampleHeight(n[0],n[1])>t.sampleHeight(r[0],r[1])&&([n,r]=[r,n]);let i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=Math.max(1,Math.round(i/Mv)),o=[];for(let e=0;e<=a;e++){let i=e/a,s=n[0]+(r[0]-n[0])*i,c=n[1]+(r[1]-n[1])*i,l=e===0||e===a?`station`:`pylon`;o.push({x:s,z:c,y:t.sampleHeight(s,c),kind:l})}return{id:e.id,name:e.name,type:`chair_lift`,seats:e.seats,color:e.color||`#2b5ea8`,length:Math.round(i),baseElev:Math.round(o[0].y),topElev:Math.round(o[o.length-1].y),points:o,authored:!0}}function Fv(e){let t=e.points[0],n=e.points[e.points.length-1],r=Math.hypot(n.x-t.x,n.z-t.z)||1;return{x:t.x,z:t.z,kx:(n.x-t.x)/r,kz:(n.z-t.z)/r,from:-7,to:r+Nv,half:Nv}}var Iv=7,Lv={0:.9,1:.62},Rv=.25,zv=.45,Bv=1/16,Vv=.45,Hv=1.5,Uv=e=>e-Math.floor(e);function Wv(e,t,n,r){if(!t.length)return e;let{count:i}=e,a=i+t.length,o=new Float32Array(a*16);o.set(e.matrices.subarray(0,i*16));let s=new Float32Array(a*r);s.set(e.ground.subarray(0,i*r));let c=new Float32Array(a);c.set(e.tints.subarray(0,i));let l=new Uint8Array(a);l.set(e.looks.subarray(0,i));let u=new ee;return t.forEach((e,t)=>{let a=i+t,d=n.sampleTerrain(e.x,e.z),f=e.h<Iv?0:1,p=e.h/bn,m=p*Lv[f];u.position.set(e.x,d.y-Rv,e.z),u.rotation.set(0,Uv(e.id*.6180339)*Math.PI*2,0),u.scale.set(m,p,m),u.updateMatrix(),u.matrix.toArray(o,a*16);let h=Math.min(Hv,Math.max(Vv,e.h*Bv)),g=a*r;s[g]=e.x,s[g+1]=d.y,s[g+2]=e.z,s[g+3]=d.nx,s[g+4]=d.ny,s[g+5]=d.nz,s[g+6]=3.15*h,s[g+7]=e.h,s[g+8]=Uv(e.id*.7548777),s[g+9]=1,c[a]=zv,l[a]=f}),{...e,count:a,matrices:o,ground:s,tints:c,looks:l}}var Gv=4808,Kv=39233,qv=1831565813,Jv=4,Yv=3,Xv=4.2;function Zv(e,t){let n=(e,n,r)=>t?Yf(t,e,n)<r+Jv?!1:t.buildings.every(t=>Math.hypot(e-t.x,n-t.z)>=Math.max(t.w,t.d)*.7+r):!0;return{clearOfStructures:n,clearOfResort:(r,i,a)=>t?e.samplePisteSdf(r,i)<a?!1:n(r,i,a):!0}}function Qv(e,t){let n=!1;e.addEventListener(`added`,()=>{let r=e.parent;if(n||!r||!r.isScene)return;n=!0;let i=r.onBeforeRender;r.onBeforeRender=function(e,n,r,a){i.call(this,e,n,r,a),t(e,r)}})}function $v(e){let t=new He,n=new Xa,r=[],i=[],a=e.meta.resort||null,{clearOfStructures:o,clearOfResort:s}=Zv(e,a),c=C_(),l=ji(Gv+Math.imul(Kv,qv)>>>0),u=q.kickers?b_({terrainData:e,isClear:s,kickers:r}):[],d=dp(e,s,o),f=zh(e,d,s,Ao(ko(u)));n.setTrees(f.ground,f.count,10),n.setStand(f.stand);let p=q.bareSlopes?[]:ov({terrainData:e,rand:l,isClear:s,colliders:n,shadows:i}),m=a?Il().map(t=>Pv(t,e)):[];m.length&&a.lifts.push(...m);let h=a?Jf(e,{markWorldOpaque:P,colliders:n,shadows:i}):null;h&&(h.liftPlan=ac({terrainData:e,resort:h,colliders:n}),f=Fo(f,10,Ao(oc(h.liftPlan))),f=Io(f,10,a.lifts),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let g=Pl();(g.length||m.length)&&(f=Fo(f,10,Ao([...g.map(e=>({x:e.x,z:e.z,kx:Math.cos(e.yaw),kz:Math.sin(e.yaw),from:-e.w/2-Yv,to:e.w/2+Yv,half:e.d/2+Yv})),...m.map(Fv)])),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let _=Fl();_.length&&(f=Wv(f,_,e,10),n.setTrees(f.ground,f.count,10),n.setStand(f.stand));let v=f.count,y=f.stand&&e.hasSatellite?new os({terrainData:e,rMax:fa.map(e=>e.rMax),trunk:fa.map(e=>e.trunk)}):null;if(y){let t=e.textures.satOuter.image,r=new Or({cover:t.data,width:t.width,elev:e.outerElev,elevSize:e.outerSize,rMax:y.rMax,trunk:y.trunk});n.setFar(r),y.setJumpPlanter(r.planter)}let b=ug({matrices:f.matrices,tints:f.tints,ground:f.ground,looks:f.looks,stand:f.stand,farTiles:y,sharedUniforms:c,terrainTextures:e.textures,coreHalf:J,elevation:e.coreElev,elevationSize:e.coreSize});t.add(b.group);let x=Es({records:f.understory,material:b.materials.near,coreHalf:J});b.group.add(x.group),n.treeShapes=jv({matrices:f.matrices,ground:f.ground,stride:10,looks:f.looks,count:v});let S=cv({rocks:p,group:t,uniforms:c,terrainData:e});u.length&&t.add(x_(u,c,e)),h&&t.add(h.group);let C=a&&q.runFurniture?Ev({pistes:a.pistes,terrainData:e,isClear:d}):null;C&&t.add(C.group);let w=zg({items:i,forest:b,trees:{matrices:f.matrices,ground:f.ground,stride:10,looks:f.looks,count:v},uniforms:c,terrainData:e,coreHalf:J});t.add(w.mesh);let T={forest:b.stats,understory:x.stats,rocks:[0,0,0],shadows:0,cullMs:0,cullMaxMs:0};Qv(t,(e,t)=>{b.prepare(e);let n=performance.now();yp(t),b.cull(t),x.update(t),C&&C.update(t);let r=t.matrixWorld.elements;T.rocks=S.update(r[12],r[13],r[14]),T.shadows=w.update(r[12],r[13],r[14]);let i=performance.now()-n;T.cullMs=i,T.cullMaxMs=Math.max(T.cullMaxMs,i)});for(let t of g)Yl(n,(t,n)=>e.sampleHeight(t,n),{x:t.x,z:t.z,w:t.w,d:t.d,angle:t.yaw},`building part`,Xv*t.levels);return{group:t,colliders:n,kickers:r,resort:h,understoryRecords:null,stats:{trees:n.treeCount,rocks:p.length,kickers:u.length,treeColliders:n.treeCount,shadows:i.length+v,runPoles:C?C.total:0,resort:h?h.stats:null,render:T},update(e,t,n,r=0){let i=w_(c,e,t,n,r);h&&h.update(r,i)}}}var ey=3,ty=.08;function ny(e,t=ey){let n=Math.floor(e.sampleRate*t),r=Math.floor(e.sampleRate*ty),i=new Float32Array(n+r),a=0,o=0,s=0;for(let e=0;e<i.length;e++){let t=Math.random()*2-1;a=.997*a+t*.029,o=.985*o+t*.032,s=.95*s+t*.048,i[e]=Math.max(-1,Math.min(1,(a+o+s+t*.16)*1.4))}for(let e=0;e<r;e++){let t=e/r;i[e]=i[e]*t+i[n+e]*(1-t)}let c=e.createBuffer(1,n,e.sampleRate);return c.copyToChannel(i.subarray(0,n),0),c}function ry(e,t,n,r,i,a){let o=e.createBufferSource();o.buffer=t,o.loop=!0;let s=Math.random()*t.duration,c=e.createBiquadFilter();c.type=r,c.frequency.value=i,c.Q.value=a;let l=e.createStereoPanner(),u=e.createGain();return u.gain.value=1e-4,o.connect(c).connect(l).connect(u).connect(n),o.start(0,s),{source:o,filter:c,panner:l,gain:u}}var iy=1e-4,ay=105,oy=15,sy=18,cy=.15,ly=new Set([`packed`,`corn`,`groomed`]),uy=new Set([`packed`,`corn`,`groomed`,`crust`]),dy=new Set([`ice`,`granite`]);function fy(e,t,n){let r=e===`powder`?t*.44:ly.has(e)?t*.14:iy,i=t*.2;uy.has(e)?i=t*.34:e===`powder`&&(i=t*.12);let a=n*.14;return dy.has(e)?a=t*.4+n*.24:e===`crust`&&(a=t*.15+n*.18),{powder:r,edge:i,chatter:a}}var py=class{constructor(e,t,n){let r=(r,i,a)=>ry(e,t,n,r,i,a);this.wind=r(`bandpass`,260,.9),this.windHigh=r(`highpass`,1400,.7),this.powder=r(`lowpass`,620,.7),this.edge=r(`bandpass`,1850,1.4),this.chatter=r(`bandpass`,3600,3.8),this.sluff=r(`bandpass`,920,.8),this.breath=r(`bandpass`,720,1.8),this.avalancheLow=r(`lowpass`,115,1.1),this.avalancheMid=r(`bandpass`,380,.75),this.spray=r(`bandpass`,2400,1.1),this.breathPhase=0}update(e,t,n,r,i){let a=t.speed*3.6;this.updateWind(e,t,a,+(n.id===`storm`)),this.updateSnow(e,t,a),this.updateBreath(e,t,a,i),this.updateAvalanche(e,r);let o=Math.max(t.faceShotIntensity||0,(t.bowWave||0)*.55);this.spray.gain.gain.setTargetAtTime(Math.max(iy,o*.19),e,.06),this.spray.filter.frequency.setTargetAtTime(1950+o*1350,e,.06)}updateWind(e,t,n,r){let i=Math.min(1,n/ay),a=(.04+(Math.max(.08,Math.min(.45,(t.y-1600)/3600))+r*.35)*.12+i*i*.42)*(t.grounded?1:1.32);this.wind.filter.frequency.setTargetAtTime(180+i*720+(t.grounded?0:160),e,.08),this.wind.gain.gain.setTargetAtTime(a,e,.08);let o=i*i*(t.grounded?.06:.15)+r*.05;this.windHigh.gain.gain.setTargetAtTime(o,e,.08)}updateSnow(e,t,n){let r=Math.abs(Math.sin(t.slipAngle)),i=t.grounded&&!t.crashed?Math.min(1,t.speed/oy):0,a=Math.min(1,Math.abs(t.edgeAngle)),o=i*(.24+r*1.15+(t.sideslip||0)*.72+a*.42),s=t.surface.id,c=fy(s,o,t.washOut||0),l=Math.max(-.78,Math.min(.78,-t.edgeAngle*.78)),u=t.grounded?.05:.025,d=(t,n,r,i=.05)=>{t.gain.gain.setTargetAtTime(Math.max(iy,n),e,u),t.filter.frequency.setTargetAtTime(r,e,.06),t.panner.pan.setTargetAtTime(l,e,i)};d(this.powder,c.powder,380+i*520+r*300),d(this.edge,c.edge,1400+n*16+r*700),d(this.chatter,c.chatter,s===`granite`?2400:3400+n*14),this.sluff.gain.gain.setTargetAtTime(Math.max(iy,t.sluffTrigger*.14),e,.25)}updateBreath(e,t,n,r){this.breathPhase+=r*(2.2+t.breathing*1.4);let i=Math.max(0,1-n/sy),a=t.breathing>cy?(t.breathing-cy)*i:0,o=Math.sin(this.breathPhase);this.breath.filter.frequency.setTargetAtTime(o>0?820:520,e,.08);let s=a*Math.abs(o)**1.6*.16;this.breath.gain.gain.setTargetAtTime(Math.max(iy,s),e,.08)}updateAvalanche(e,t){let n=t&&t.active?t.proximity:0;this.avalancheLow.gain.gain.setTargetAtTime(Math.max(iy,n*.62),e,.16),this.avalancheMid.gain.gain.setTargetAtTime(Math.max(iy,n*.36),e,.16),this.avalancheMid.filter.frequency.setTargetAtTime(260+n*380,e,.16)}},my=(e,t,n)=>Math.max(t,Math.min(n,e)),hy=class{constructor(e,t,n){this.ctx=e,this.noise=t,this.output=n}panned(e){let t=this.ctx.createStereoPanner();return t.pan.value=e,t.connect(this.output),t}noiseHit(e,{type:t,frequency:n,q:r=1,level:i,decay:a,offsetRange:o=1.5,length:s,to:c=this.output}){let l=this.ctx.createBufferSource();l.buffer=this.noise;let u=this.ctx.createBiquadFilter();u.type=t,u.frequency.setValueAtTime(n,e),u.Q.value=r;let d=this.ctx.createGain();return d.gain.setValueAtTime(i,e),d.gain.exponentialRampToValueAtTime(.001,e+a),l.connect(u).connect(d).connect(c),l.start(e,Math.random()*o,s??a+.05),u}toneDrop(e,{type:t=`sine`,from:n,to:r,glide:i,level:a,decay:o,floor:s=.001,out:c=this.output}){let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(r,e+i);let u=this.ctx.createGain();u.gain.setValueAtTime(a,e),u.gain.exponentialRampToValueAtTime(s,e+o),l.connect(u).connect(c),l.start(e),l.stop(e+o+.01)}impact(e,t,n){let r=this.ctx.currentTime;this.toneDrop(r,{from:n?95:t?76:118,to:28,glide:n?.38:.22,level:Math.min(.65,.18+e*.35),decay:n?.42:.25}),this.noiseHit(r,{type:t?`lowpass`:`bandpass`,frequency:t?950:2100,level:Math.min(.55,.14+e*.32),decay:n?.85:.42,length:.9})}pop(e){let t=this.ctx.currentTime;this.noiseHit(t,{type:`bandpass`,frequency:650,level:.14+e*.16,decay:.18,offsetRange:1,length:.2}).frequency.exponentialRampToValueAtTime(1900,t+.14),this.toneDrop(t,{type:`triangle`,from:1950+e*550,to:420,glide:.038,level:.11+e*.1,decay:.042,floor:8e-4})}avalancheCrack(){let e=this.ctx.currentTime;this.toneDrop(e,{from:64,to:22,glide:.95,level:.75,decay:1.15}),this.noiseHit(e,{type:`bandpass`,frequency:280,q:.6,level:.55,decay:1.4,length:1.5})}polePlant(e,t,n){let r=this.ctx.currentTime,i=this.panned(my(e*.56,-.75,.75));this.noiseHit(r,{type:`bandpass`,frequency:n?720:1650,q:n?1:2.2,level:Math.min(.32,.09+t*.14),decay:.095,offsetRange:1.8,length:.12,to:i}).frequency.exponentialRampToValueAtTime(n?260:620,r+.085),this.toneDrop(r,{type:`triangle`,from:n?640:1480,to:140,glide:.03,level:.04+t*(n?.045:.09),decay:.034,floor:8e-4,out:i})}treeWhoosh(e,t,n){let r=this.ctx.currentTime,i=my(n/20,.35,1.5),a=my(.44-i*.16,.18,.46),o=this.ctx.createStereoPanner();o.pan.setValueAtTime(my(e*.85,-.92,.92),r),o.pan.linearRampToValueAtTime(my(e*.35,-.92,.92),r+a),o.connect(this.output);let s=this.ctx.createBufferSource();s.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=`bandpass`,c.Q.value=1.65,c.frequency.setValueAtTime(760+i*640,r),c.frequency.exponentialRampToValueAtTime(195,r+a);let l=this.ctx.createGain();l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(Math.min(.42,(.09+t*.26)*i),r+a*.28),l.gain.exponentialRampToValueAtTime(8e-4,r+a),s.connect(c).connect(l).connect(o),s.start(r,Math.random()*1.5,a+.04)}creak(e,{from:t,to:n,glide:r,band:i,q:a,peak:o,attack:s,decay:c,out:l=this.output}){let u=this.ctx.createOscillator();u.type=`sawtooth`,u.frequency.setValueAtTime(t,e),u.frequency.exponentialRampToValueAtTime(n,e+r);let d=this.ctx.createBiquadFilter();d.type=`bandpass`,d.frequency.value=i,d.Q.value=a;let f=this.ctx.createGain();f.gain.setValueAtTime(6e-4,e),f.gain.linearRampToValueAtTime(o,e+s),f.gain.exponentialRampToValueAtTime(6e-4,e+c),u.connect(d).connect(f).connect(l),u.start(e),u.stop(e+c+.02)}bootCreak(e){let t=155+Math.random()*40;this.creak(this.ctx.currentTime,{from:t,to:t*.76,glide:.14,band:460,q:6.5,peak:.032*Math.min(1,e),attack:.04,decay:.16})}distantIceGroan(){let e=48+Math.random()*44;this.creak(this.ctx.currentTime,{from:e,to:e*.52,glide:1.45,band:210+Math.random()*240,q:4.2,peak:.085,attack:.14,decay:1.75,out:this.panned((Math.random()-.5)*1.4)})}},gy=22050,_y=Math.PI*2;function vy(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function yy(e,t,n=.9){let r=1e-6;for(let e=0;e<t.length;e++)r=Math.max(r,Math.abs(t[e]));let i=n/r;for(let e=0;e<t.length;e++)t[e]*=i;let a=e.createBuffer(1,t.length,gy);return a.copyToChannel(t,0),a}function by(e,t){let n=e.length-t;for(let r=0;r<t;r++){let i=r/t;e[r]=e[r]*i+e[n+r]*(1-i)}return e.subarray(0,n)}function xy(e,t){let n=Math.exp(-Math.PI*t/gy),r=2*n*Math.cos(_y*e/gy),i=-n*n,a=0,o=0;return e=>{let t=e*(1-n)+r*a+i*o;return o=a,a=t,t}}function Sy(e){let t=gy*4,n=new Float32Array(t),r=vy(16850),i=[[49,1],[98,.8],[147,.34],[196,.3],[293,.14],[441,.07],[587,.04]],a=i.map(()=>r()*_y),o=Math.floor(gy*.1),s=new Float32Array(90405),c=0;for(let e=0;e<s.length;e++)c+=(r()*2-1-c)*.035,s[e]=c;let l=by(s,o);for(let e=0;e<t;e++){let t=e/gy,r=0;i.forEach(([e,n],i)=>{r+=n*Math.sin(_y*e*t+a[i])});let o=.86+.14*Math.sin(_y*.5*t);n[e]=r*o*.5+l[e]*1.6}return yy(e,n,.8)}var Cy=[[730,1090],[530,1840],[270,2290],[570,840],[300,870],[440,1020]];function wy(e,t,n){let r=105+t()*120,i=Math.floor(t()*gy*.5),a=0;for(;i<e.length;){let o=3+Math.floor(t()*7);for(let s=0;s<o&&i<e.length;s++){let o=Math.floor(gy*(.11+t()*.17)),[s,c]=Cy[Math.floor(t()*Cy.length)],l=xy(s,110),u=xy(c,170),d=1+(t()-.5)*.18;for(let t=0;t<o&&i+t<e.length;t++){let s=t/o;a+=r*(1+(d-1)*s)/gy;let c=a%1*2-1,f=Math.sin(Math.PI*s)**.7;e[i+t]+=(l(c)*1+u(c)*.55)*f*n}i+=o+Math.floor(t()*gy*.05)}i+=Math.floor(gy*(.3+t()*1.1))}}function Ty(e){let t=gy,n=new Float32Array(220500),r=vy(30659);for(let e=0;e<7;e++)wy(n,r,.45+r()*.55);return yy(e,by(n,t),.7)}function Ey(e,t,n,r,i,a){let o=Math.max(2,Math.round(gy/n)),s=new Float32Array(o);for(let e=0;e<o;e++)s[e]=a()*2-1;let c=Math.min(e.length-t,Math.floor(gy*i)),l=0;for(let n=0;n<c;n++){let i=n%o,a=s[i];s[i]=(a+l)*.4985,l=a,e[t+n]+=a*r*(1-n/c)}}function Dy(e,t,n){let r=Math.min(e.length-t,Math.floor(gy*.16)),i=0;for(let a=0;a<r;a++){let o=a/r;i+=(46+70*(1-o)**3)/gy,e[t+a]+=Math.sin(_y*i)*(1-o)**2*n}}var Oy=[[0,2,3,2,4,-1,3,2],[0,2,3,4,5,4,3,-1],[3,4,5,4,3,2,0,-1],[2,3,2,0,1,0,-1,-1]],ky=[0,3,2,0],Ay=[0,3,5,7,10,12],jy=196,My=104;function Ny(e){let t=Math.round(gy*60/My/2),n=t*8,r=n*Oy.length,i=Math.floor(gy*.5),a=new Float32Array(r+i),o=vy(15049),s=(e,t=0)=>jy*2**(Ay[e]/12+t);return Oy.forEach((e,r)=>{let i=r*n;e.forEach((e,n)=>{e>=0&&Ey(a,i+n*t,s(e),.5,.7,o)});let c=ky[r];for(let e of[0,3,6])Ey(a,i+e*t,s(c,-2),.8,.5,o);for(let e of[0,4])Dy(a,i+e*t,.7)}),yy(e,by(a,i),.75)}var Py=Object.freeze({drive:{refM:9,maxM:170,level:.34},crowd:{refM:7,maxM:130,level:.3},music:{refM:10,maxM:150,level:.2},clatter:{refM:6,maxM:120,level:.34}}),Fy=7.5,Iy=/ресторан|кафе|бар|cafe|restaurant/i;function Ly(e){return e.filter(e=>e.name&&Iy.test(e.name)).map(e=>({x:e.x,z:e.z,music:!0,crowd:.8}))}function Ry(e){let t=[],n=[];for(let r of e?.lifts??[])r.points.filter(e=>e.kind===`station`).forEach((e,n)=>t.push({x:e.x,y:e.y,z:e.z,gain:n===0?1:.55})),r.points.filter(e=>e.kind===`pylon`).forEach((e,t)=>n.push({x:e.x,y:e.y,z:e.z,interval:Fy,phase:t*.37%1}));let{kaprizTerrace:r,midCafeTerrace:i,rental:a,topDeck:o}=fl,s=[...r?[{x:r.x,z:r.z,music:!0,crowd:1},{x:i.x,z:i.z,music:!0,crowd:.8},{x:a.x,z:a.z,music:!1,crowd:.7},{x:o.x,z:o.z,music:!1,crowd:.45}]:[],...Ly(e?.buildings??[])],c=(e?.lifts??[]).map(e=>e.points[0]).sort((e,t)=>e.y-t.y)[0];return c&&s.push({x:c.x,z:c.z,music:!1,crowd:1}),{drives:t,towers:n,gatherings:s}}function zy(e,t){if(e>=t.maxM)return 0;let n=Math.min(1,t.refM/Math.max(.1,e)),r=e/t.maxM,i=1-r*r*(3-2*r);return t.level*n*i}function By(e){return Math.max(520,7800/(1+e/28))}var Vy=2,Hy=2,Uy=1,Wy=1e-4,Gy=.25,Ky=.18,qy=.9,Jy=.19,Yy=90,Xy=.65,Zy=.6,Qy=class{constructor(e,t,n,r){this.ctx=e,this.profile=r,this.site=null,this.source=e.createBufferSource(),this.source.buffer=t,this.source.loop=!0,this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=2e3,this.panner=e.createStereoPanner(),this.gain=e.createGain(),this.gain.gain.value=Wy,this.source.connect(this.filter).connect(this.panner).connect(this.gain).connect(n),this.source.start(0,Math.random()*t.duration)}drive(e,t,n,r){if(this.site=t,!t){this.gain.gain.setTargetAtTime(Wy,e,Ky);return}let i=t.x-n.x,a=(t.y??n.y)-n.y,o=t.z-n.z,s=Math.sqrt(i*i+a*a+o*o),c=zy(s,this.profile)*(t.weight??1)*r,l=s>.5?(i*n.rightX+o*n.rightZ)/s:0;this.gain.gain.setTargetAtTime(Math.max(Wy,c),e,Ky),this.filter.frequency.setTargetAtTime(By(s),e,Ky),this.panner.pan.setTargetAtTime(l*Math.min(.85,.35+s/60),e,Ky)}};function $y(e,t,n,r){let i=[];for(let n of e){let e=(n.x-t.x)**2+(n.z-t.z)**2;e<r*r&&i.push({site:n,d2:e})}return i.sort((e,t)=>e.d2-t.d2),i.slice(0,n).map(e=>e.site)}var eb=class{constructor(e,t,n,r){this.ctx=e,this.output=e.createGain(),this.output.connect(t),this.noise=n,this.setResort(r);let i=Sy(e),a=Ty(e),o=Ny(e),s=(t,n,r)=>Array.from({length:t},()=>new Qy(e,n,this.output,r));this.driveVoices=s(Vy,i,Py.drive),this.crowdVoices=s(Hy,a,Py.crowd),this.musicVoices=s(Uy,o,Py.music),this.retargetIn=0,this.nextClatter=0,this.listener={x:0,y:0,z:0,rightX:1,rightZ:0}}setResort(e){this.sites=Ry(e),this.crowdSites=this.sites.gatherings.map(e=>({...e,weight:e.crowd})),this.musicSites=this.sites.gatherings.filter(e=>e.music),this.driveSites=this.sites.drives.map(e=>({...e,weight:e.gain})),this.retargetIn=0}update(e,t,n,r,i,a,o){let{listener:s}=this;s.x=t,s.y=n,s.z=r,s.rightX=Math.cos(i),s.rightZ=Math.sin(i);let c=(1-Math.min(1,a/Yy)*Xy)*(o?Zy:1);this.retargetIn-=e,this.retargetIn<=0&&(this.retargetIn=Gy,this.assign(this.driveVoices,this.driveSites,Py.drive.maxM,c),this.assign(this.crowdVoices,this.crowdSites,Py.crowd.maxM,c),this.assign(this.musicVoices,this.musicSites,Py.music.maxM,c)),this.scheduleClatter(c)}assign(e,t,n,r){let i=this.ctx.currentTime,a=$y(t,this.listener,e.length,n),o=a.filter(t=>!e.some(e=>e.site===t));for(let t of e){let e=a.includes(t.site)?t.site:o.shift()??null;t.drive(i,e,this.listener,r)}}scheduleClatter(e){let t=this.ctx.currentTime;if(t<this.nextClatter)return;let[n]=$y(this.sites.towers,this.listener,1,Py.clatter.maxM);if(!n){this.nextClatter=t+1;return}let r=n.x-this.listener.x,i=n.z-this.listener.z,a=Math.hypot(r,n.y-this.listener.y,i),o=zy(a,Py.clatter)*e,s=t+(1-(t/n.interval+n.phase)%1)*n.interval;if(o>.002){let e=a>.5?(r*this.listener.rightX+i*this.listener.rightZ)/a:0;this.clack(s,o,e,a),this.clack(s+Jy,o*.7,e,a)}this.nextClatter=s+Math.max(qy,n.interval*.5)}clack(e,t,n,r){let{ctx:i}=this,a=i.createStereoPanner();a.pan.value=n*.8,a.connect(this.output);let o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.value=By(r),o.connect(a);let s=i.createOscillator();s.type=`triangle`,s.frequency.setValueAtTime(240+Math.random()*70,e),s.frequency.exponentialRampToValueAtTime(120,e+.07);let c=i.createGain();c.gain.setValueAtTime(t,e),c.gain.exponentialRampToValueAtTime(4e-4,e+.11),s.connect(c).connect(o),s.start(e),s.stop(e+.12);let l=i.createBufferSource();l.buffer=this.noise;let u=i.createBiquadFilter();u.type=`bandpass`,u.frequency.value=1500,u.Q.value=2.4;let d=i.createGain();d.gain.setValueAtTime(t*.55,e),d.gain.exponentialRampToValueAtTime(4e-4,e+.06),l.connect(u).connect(d).connect(o),l.start(e,Math.random()*2,.08)}},tb=.68,nb=.75,rb=2750,ib=22,ab=12,ob=400,sb=class{constructor(){this.ctx=null,this.enabled=!1,this.muted=!1,this.volume=1,this.master=null,this.bed=null,this.shots=null,this.noise=null,this.resortData=null,this.ambience=null,this.listenerOverride=null,this.ears={x:0,y:0,z:0,yaw:0},this.groanIn=ab}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination),this.noise=ny(this.ctx),this.bed=new py(this.ctx,this.noise,this.master),this.shots=new hy(this.ctx,this.noise,this.master),window.requestIdleCallback?window.requestIdleCallback(()=>this.startAmbience(),{timeout:ob}):setTimeout(()=>this.startAmbience(),ob))}setResort(e){this.resortData=e,this.ambience&&this.ambience.setResort(e)}setListener(e,t,n,r){if(e===void 0){this.listenerOverride=null;return}let i=this.ears;i.x=e,i.y=t,i.z=n,i.yaw=r,this.listenerOverride=i}startAmbience(){this.ambience=new eb(this.ctx,this.master,this.noise,this.resortData)}setMasterLevel(e){let t=this.muted?0:tb*this.volume;this.master.gain.setTargetAtTime(t,this.ctx.currentTime,e)}resumeContext(){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}unlock(){this.init(),this.ctx&&(this.resumeContext(),this.enabled=!0,this.muted||this.setMasterLevel(.15))}setVolume(e){this.volume=Math.max(0,Math.min(1,Number(e)||0)),this.muted=this.volume===0,this.ctx&&(this.volume>0&&this.resumeContext(),this.setMasterLevel(.06))}toggleMute(){return this.init(),this.ctx?(this.resumeContext(),this.enabled=!0,this.muted=!this.muted,!this.muted&&this.volume<=.01&&(this.volume=nb),this.setMasterLevel(.1),!this.muted):!1}get audible(){return!!this.ctx&&this.enabled&&!this.muted}playImpact(e=.6,t=!0,n=!1){this.audible&&this.shots.impact(e,t,n)}playPop(e=.5){this.audible&&this.shots.pop(e)}playAvalancheCrack(){this.audible&&this.shots.avalancheCrack()}playPolePlant(e=1,t=.7,n=!0){this.audible&&this.shots.polePlant(e,t,n)}playTreeWhoosh(e=.7,t=.7,n=18){this.audible&&this.shots.treeWhoosh(e,t,n)}playBootCreak(e=.5){this.audible&&this.shots.bootCreak(e)}update(e,t,n=null,r=.016){if(this.audible&&(this.bed.update(this.ctx.currentTime,e,t,n,r),this.updateDistantIce(e,n,r),this.ambience)){let n=this.listenerOverride??e;this.ambience.update(r,n.x,n.y,n.z,n.yaw,e.speed*3.6,t.id===`storm`)}}updateDistantIce(e,t,n){if(this.groanIn-=n,this.groanIn>0)return;this.groanIn=11+Math.random()*14;let r=e.speed*3.6<ib&&!(t&&t.active);e.y>rb&&r&&this.shots.distantIceGroan()}},cb=3,lb=7500,ub=8,db=400,fb=4,pb=.09,mb=72,hb=5,gb=1.52,_b=12e3,vb=260,yb=2,bb=90,xb=.01,Sb=.6,Cb=7,wb=(e,t,n)=>e.has(t)||e.has(n)?1:0,Tb=e=>Math.max(-1,Math.min(1,e));function Eb(e,t){let n=new G,r=new G,i=new G,a=new G,o=new G,s=new Nt(0,0,0,`YXZ`),c=0,l=0,u=70,d=(e,t)=>Math.abs(e)<=23500&&Math.abs(t)<=23500,f=()=>{s.set(l,-c,0),e.quaternion.setFromEuler(s),e.position.copy(n);let r=n.y-t.sampleHeight(n.x,n.z),i=m.clamp(r*.04,pb,4);(e.fov!==mb||Math.abs(e.near-i)>e.near*.05)&&(e.fov=mb,e.near=i,e.updateProjectionMatrix())};return{enter(){a.set(0,0,-1).applyQuaternion(e.quaternion),c=Math.atan2(a.x,-a.z),l=-.22,n.copy(e.position),n.y=Math.max(n.y,t.sampleHeight(n.x,n.z)+35),r.set(0,0,0),f()},exit(){e.near=pb,e.fov=86,e.updateProjectionMatrix()},pose(){return{x:n.x,y:n.y,z:n.z,yaw:c,pitch:l}},setPose(e){n.set(e.x,Math.max(e.y,t.sampleHeight(e.x,e.z)+cb),e.z),c=e.yaw,l=m.clamp(e.pitch,-1.52,gb),r.set(0,0,0),f()},look(e,t){c+=e,l=m.clamp(l+t,-1.52,gb)},adjustSpeed(e){u=m.clamp(u*Math.exp(-e*.0015),ub,db)},update(e,s,d){let p=Tb(wb(s,`KeyW`,`ArrowUp`)-wb(s,`KeyS`,`ArrowDown`)+d.fore),h=Tb(wb(s,`KeyD`,`ArrowRight`)-wb(s,`KeyA`,`ArrowLeft`)+d.strafe),g=Tb(wb(s,`Space`,`KeyE`)-wb(s,`KeyQ`,`ControlLeft`)+d.lift),_=u*(wb(s,`ShiftLeft`,`ShiftRight`)?fb:1),v=Math.cos(l);if(a.set(Math.sin(c)*v,Math.sin(l),-Math.cos(c)*v),o.set(Math.cos(c),0,Math.sin(c)),i.set(0,0,0).addScaledVector(a,p).addScaledVector(o,h),i.y+=g,i.lengthSq()>1&&i.normalize(),i.multiplyScalar(_),e>0){r.lerp(i,1-Math.exp(-e*hb)),n.addScaledVector(r,e),n.x=m.clamp(n.x,-rn,rn),n.z=m.clamp(n.z,-rn,rn);let a=t.sampleHeight(n.x,n.z)+cb;n.y<a&&(n.y=a,r.y=Math.max(0,r.y)),n.y>lb&&(n.y=lb,r.y=Math.min(0,r.y))}f()},focusPoint(e){return e.set(n.x+Math.sin(c)*45,n.z-Math.cos(c)*45)},canLandAt:d,spotAt(e,n){if(!d(e,n))return null;let r=t.sampleTerrain(e,n);return{x:e,z:n,yaw:r.slopeDeg>3&&Math.hypot(r.gx,r.gz)>.001?Math.atan2(-r.gx,r.gz):c}},landingSpot(){return this.spotAt(n.x,n.z)},aimPoint(e){let r=Math.cos(l),i=Math.sin(c)*r,a=Math.sin(l),o=-Math.cos(c)*r,s=e=>n.y+a*e-t.sampleHeight(n.x+i*e,n.z+o*e),u=0,d=yb;for(let r=0;r<vb&&d<_b;r++){let r=s(d);if(r<=0){let r=u,a=d;for(let e=0;e<Cb;e++){let e=(r+a)/2;s(e)>0?r=e:a=e}let c=n.x+i*a,l=n.z+o*a;return e.set(c,t.sampleHeight(c,l),l),!0}u=d,d+=m.clamp(r*Sb,yb+d*xb,bb)}return!1},get speed(){return r.length()},get yaw(){return c}}}var Db=`(pointer: coarse) and (hover: none)`,Ob=()=>window.matchMedia(Db).matches;function kb(){return window.navigator.standalone===!0||window.matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches}function Ab(){let e=window.navigator.userAgent;return/iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&window.navigator.maxTouchPoints>1}function jb(){if(!Ob()||kb()||Ut()||document.fullscreenElement)return;let e=document.documentElement;document.fullscreenEnabled&&typeof e.requestFullscreen==`function`&&e.requestFullscreen({navigationUI:`hide`}).then(Mb,()=>{})}function Mb(){let e=window.screen.orientation;e&&typeof e.lock==`function`&&e.lock(`landscape`).catch(()=>{})}function Nb(e,t){let n=window.matchMedia(`${Db} and (orientation: portrait)`);n.addEventListener(`change`,()=>{n.matches&&e.started&&!e.userPaused&&t()})}var Pb=`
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
`,Fb=[[`ski`,`Лыжи`],[`board`,`Сноуборд`],[`jacket`,`Куртка`],[`pants`,`Штаны`],[`gloves`,`Перчатки`],[`helmet`,`Шлем`],[`goggles`,`Маска`],[`poles`,`Палки`],[`map`,`Трассы`]],Ib={jacket:V,pants:dt,gloves:pe,helmet:f,goggles:h,poles:i},Lb={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},Rb={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},zb=e=>e.rgb?`rgb(${e.rgb.join(`,`)})`:`#${e.hex.toString(16).padStart(6,`0`)}`,Bb=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r};function Vb(e){let t=Bb(`div`,`lk-stats`),n=[[`Скорость`,1/e.glide,.92,1.18],[`Сцепление`,e.grip,.85,1.2],[`Поворот`,e.turn,.78,1.34],[`Целина`,e.float,.68,1.52],[`Прыжок`,e.pop,.88,1.34]];for(let[e,r,i,a]of n){let n=Bb(`div`,`lk-stat`);n.append(Bb(`span`,``,e));let o=Bb(`div`,`lk-bar`),s=document.createElement(`i`);s.style.width=`${Math.round(18+(r-i)/(a-i)*82)}%`,o.append(s),n.append(o),t.append(n)}return t}function Hb({gear:e,resort:t,onChange:n,onOpen:r,onClose:i,onRide:a,onPiste:o,isPisteHidden:s=()=>!1}){let c=document.createElement(`style`);c.textContent=Pb,document.head.append(c);let l=Bb(`div`);l.id=`locker`,l.setAttribute(`role`,`dialog`),l.setAttribute(`aria-label`,`Снаряжение`);let u=Bb(`div`);u.id=`lockerPanel`;let d=Bb(`div`,`lk-head`),f=Bb(`div`),p=Bb(`div`,`lk-title`,`СНАРЯЖЕНИЕ`),m=Bb(`div`,`lk-sub`);f.append(p,m);let h=Bb(`button`,`lk-close`,`×`);h.type=`button`,h.title=`Закрыть (I / Esc)`,h.setAttribute(`aria-label`,`Закрыть`),d.append(f,h);let g=Bb(`div`,`lk-tabs`);g.setAttribute(`role`,`tablist`);let _=Bb(`div`,`lk-body`),v=Bb(`button`,`lk-go`,`На склон`);v.type=`button`,u.append(d,g,_,v),l.append(u),document.body.append(l);let y=e.discipline===`board`?`board`:`ski`,b=!1,x=new Map,S=()=>{let t=I(e);m.textContent=`${e.discipline===`board`?`Сноуборд`:`Лыжи`}: ${t.name} · ${t.lengthCm} см`},C=(t,r)=>{let i=t===`ski`==(e.discipline===`ski`);for(let a of r){let r=Bb(`button`,`lk-card${i&&e[t]===a.id?` sel`:``}`);r.type=`button`;let o=Bb(`div`,`lk-card-top`),s=Bb(`span`,`lk-deck`),c=a.art||{base:`#d9dee6`,accent:`#e64e24`};s.style.background=`linear-gradient(90deg, ${c.base} 0 58%, ${c.accent} 58% 74%, ${c.base} 74%)`;let l=Bb(`div`);l.append(Bb(`div`,`lk-name`,a.name),Bb(`div`,`lk-type`,`${a.type} · ${a.lengthCm} см · талия ${a.waistMm} мм`)),o.append(s,l),r.append(o,Bb(`div`,`lk-desc`,a.desc),Vb(a.mods)),r.addEventListener(`click`,()=>{e[t]=a.id,e.discipline=t,n(),E()}),_.append(r)}},w=t=>{t===`poles`&&e.discipline===`board`&&_.append(Bb(`div`,`lk-note`,`На сноуборде палки не нужны. Цвет применится, когда вернёшься на лыжи.`));let r=Bb(`div`,`lk-swatches`);for(let i of Ib[t]){let a=Bb(`button`,`lk-swatch${e[t]===i.id?` sel`:``}`);a.type=`button`;let o=Bb(`span`,`lk-dot`);o.style.background=zb(i),a.append(o,document.createTextNode(i.name)),a.addEventListener(`click`,()=>{e[t]=i.id,n(),E()}),r.append(a)}_.append(r)},T=()=>{let e=t.pisteAreas??[],n=[...t.pistes.flatMap(e=>e.points.map(e=>[e[0],e[1]])),...e.flatMap(e=>e.points),...t.lifts.flatMap(e=>e.points.map(e=>[e.x,e.z]))],r=n.map(e=>e[0]),i=n.map(e=>e[1]),c=Math.min(...r)-70,l=Math.min(...i)-70,u=Math.max(...r)-c+70,d=Math.max(...i)-l+70,f=`http://www.w3.org/2000/svg`,p=document.createElementNS(f,`svg`);p.id=`lockerMap`,p.setAttribute(`viewBox`,`${c} ${l} ${u} ${d}`),p.style.aspectRatio=`${u} / ${d}`,p.setAttribute(`role`,`img`),p.setAttribute(`aria-label`,`Карта трасс и подъёмников ${q.nameOf}`);for(let t of e){let e=document.createElementNS(f,`polygon`);e.setAttribute(`points`,t.points.map(e=>`${e[0]},${e[1]}`).join(` `)),e.setAttribute(`fill`,Lb[t.difficulty]||Lb.easy),e.setAttribute(`fill-opacity`,`0.3`),e.setAttribute(`pointer-events`,`none`),p.append(e)}for(let e of t.pistes){if(s(e))continue;let t=document.createElementNS(f,`polyline`);t.setAttribute(`class`,`pst`),t.setAttribute(`points`,e.points.map(e=>`${e[0]},${e[1]}`).join(` `)),t.setAttribute(`stroke`,Lb[e.difficulty]||Lb.easy),t.setAttribute(`stroke-width`,e.groomed?20:11),e.groomed||t.setAttribute(`stroke-dasharray`,`26 22`);let n=document.createElementNS(f,`title`);n.textContent=`${e.name||`Трасса`} · ${Rb[e.difficulty]||``} · ${Math.round(e.length)} м`,t.append(n),t.addEventListener(`click`,()=>o(e)),p.append(t)}t.lifts.forEach((e,t)=>{let n=document.createElementNS(f,`polyline`);n.setAttribute(`class`,`lft`),n.setAttribute(`points`,e.points.map(e=>`${e.x},${e.z}`).join(` `));let r=document.createElementNS(f,`title`);r.textContent=`${e.name} · ${Math.round(e.baseElev)}→${Math.round(e.topElev)} м`,n.append(r),n.addEventListener(`click`,()=>a(t)),p.append(n)}),_.append(p);let m=Bb(`div`,`lk-legend`);for(let e of[`novice`,`easy`,`intermediate`,`advanced`,`freeride`]){let t=Bb(`span`),n=document.createElement(`i`);n.style.background=Lb[e],t.append(n,document.createTextNode(Rb[e])),m.append(t)}_.append(m,Bb(`div`,`lk-note`,`Нажми на трассу, чтобы встать на её старт, или на линию канатки, чтобы подняться.`)),_.append(Bb(`div`,`lk-h`,`КАНАТНЫЕ ДОРОГИ`)),t.lifts.forEach((e,t)=>{let n=Bb(`div`,`lk-row`),r=Bb(`div`);r.append(Bb(`b`,``,e.name),Bb(`span`,``,`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м · ${Math.round(e.length)} м · ${e.seats}-местная`));let i=Bb(`button`,`lk-mini`,`Подняться`);i.type=`button`,i.addEventListener(`click`,()=>a(t)),n.append(r,i),_.append(n)})};function E(){S();for(let[e,t]of x)t.classList.toggle(`active`,e===y),t.setAttribute(`aria-selected`,e===y?`true`:`false`);_.replaceChildren(),y===`ski`?C(`ski`,ct):y===`board`?C(`board`,Kt):y===`map`?T():w(y),_.scrollTop=0}for(let[e,t]of Fb){let n=Bb(`button`,`lk-tab`,t);n.type=`button`,n.setAttribute(`role`,`tab`),n.addEventListener(`click`,()=>{y=e,E()}),x.set(e,n),g.append(n)}let D=()=>{b&&(b=!1,l.classList.remove(`open`),i())},O=(e=null)=>{e&&(y=e),b||(b=!0,l.classList.add(`open`),r()),E()};h.addEventListener(`click`,D),v.addEventListener(`click`,()=>{jb(),D()});for(let e of[`pointerdown`,`mousedown`,`click`,`wheel`,`touchstart`])u.addEventListener(e,e=>e.stopPropagation());return{open:O,close:D,isOpen:()=>b,toggle:()=>b?D():O()}}var Ub=`skisim_minimap_v1`,Wb=1e3/15,Gb=2,Kb=2048,qb=[{radius:320,contour:20,majorEvery:5,gridStep:1,piste:3.4,freeride:2,lift:2,station:3.6},{radius:900,contour:50,majorEvery:5,gridStep:2,piste:2.2,freeride:1.3,lift:1.4,station:2.6}],Jb={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},Yb=`#d9472f`,Xb=`#8d9fb4`,Zb=`#35bdb3`,Qb=`rgba(255,255,255,0.86)`,$b=`66`,ex=`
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
`,tx=(e,t,n)=>Math.min(n,Math.max(t,e)),nx=e=>Math.atan2(Math.sin(e),Math.cos(e));function rx(){let e={visible:!0,mode:`north`,zoom:0};try{let t=window.localStorage&&window.localStorage.getItem(Ub);if(t){let n=JSON.parse(t);typeof n.visible==`boolean`&&(e.visible=n.visible),(n.mode===`north`||n.mode===`course`)&&(e.mode=n.mode),(n.zoom===0||n.zoom===1)&&(e.zoom=n.zoom)}}catch{}return e}function ix(e){try{window.localStorage&&window.localStorage.setItem(Ub,JSON.stringify(e))}catch{}}var ax={willReadFrequently:!0},ox={alpha:!1,willReadFrequently:!0},sx=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n};function cx(e,t,n=J){let r=sx(t,t),i=r.getContext(`2d`,ax),a=i.createImageData(t,t),o=a.data,s=1.7/(2*(2*n/(t-1))),c=Math.hypot(.55,.68,.48),l=-.55/c,u=.68/c,d=-.48/c;for(let n=0;n<t;n++){let r=n>0?-t:0,i=n<t-1?t:0;for(let a=0;a<t;a++){let c=n*t+a,f=(e[c+ +(a<t-1)]-e[c-+(a>0)])*s,p=(e[c+i]-e[c+r])*s,m=tx(.64+((-f*l+u-p*d)/Math.sqrt(f*f+1+p*p)-u)*1.3,0,1),h=c*4;o[h]=92+156*m,o[h+1]=112+138*m,o[h+2]=140+113*m,o[h+3]=255}}return i.putImageData(a,0,0),r}var lx=[null,[3,2],[2,1],[3,1],[0,1],null,[0,2],[3,0],[3,0],[0,2],null,[0,1],[3,1],[2,1],[3,2],null];function ux(e,t,n,r){let i=2*J/(t-1),a=r.gridStep,o=tx(Math.floor((n.x0+J)/i),a,t-1-a),s=tx(Math.floor((n.z0+J)/i),a,t-1-a),c=tx(Math.ceil((n.x1+J)/i),a,t-1-a),l=tx(Math.ceil((n.z1+J)/i),a,t-1-a),u=Math.floor((c-o)/a)+1,d=Math.floor((l-s)/a)+1,f=new Float32Array(u*d);for(let n=0;n<d;n++){let r=s+n*a;for(let i=0;i<u;i++){let s=o+i*a,c=0;for(let n=-a;n<=a;n++)for(let i=-a;i<=a;i++)c+=e[(r+n)*t+s+i];f[n*u+i]=c/((2*a+1)*(2*a+1))}}let p=new Path2D,m=new Path2D,h=i*a,g=-J+o*i,_=-J+s*i,v=[0,0,0,0],y=[0,0,0,0],b=(e,t,n)=>{e.moveTo(v[t],y[t]),e.lineTo(v[n],y[n])};for(let e=0;e<d-1;e++)for(let t=0;t<u-1;t++){let n=e*u+t,i=f[n],a=f[n+1],o=f[n+u],s=f[n+u+1],c=Math.min(i,a,s,o),l=Math.floor(Math.max(i,a,s,o)/r.contour);for(let n=Math.ceil(c/r.contour);n<=l;n++){let c=n*r.contour,l=(i>=c?8:0)|(a>=c?4:0)|(s>=c?2:0)|o>=c;if(l===0||l===15)continue;let u=g+t*h,d=_+e*h,f=(e,t)=>e===t?.5:tx((c-e)/(t-e),0,1);v[0]=u+f(i,a)*h,y[0]=d,v[1]=u+h,y[1]=d+f(a,s)*h,v[2]=u+f(o,s)*h,y[2]=d+h,v[3]=u,y[3]=d+f(i,o)*h;let x=n%r.majorEvery===0?m:p;if(l===5||l===10){let e=(i+a+s+o)/4>=c;l===5===e?(b(x,3,0),b(x,2,1)):(b(x,0,1),b(x,3,2))}else{let e=lx[l];b(x,e[0],e[1])}}}return{minor:p,major:m}}function dx(e,t,n,r,i,a,o,s){let c=o.radius*1.3,l={x0:Math.max(-J,a.x0-c),z0:Math.max(-J,a.z0-c),x1:Math.min(J,a.x1+c),z1:Math.min(J,a.z1+c)},u=l.x1-l.x0,d=l.z1-l.z0,f=Math.min(s/(2*o.radius),Kb/Math.max(u,d)),p=sx(Math.ceil(u*f),Math.ceil(d*f)),m=p.getContext(`2d`,ox),h=(n-1)/(2*J);m.imageSmoothingEnabled=!0,m.imageSmoothingQuality=`high`,m.drawImage(e,(l.x0+J)*h,(l.z0+J)*h,u*h,d*h,0,0,u*f,d*f),m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f),m.lineCap=`round`,m.lineJoin=`round`;let g=ux(t,n,l,o);m.strokeStyle=`rgba(46,68,100,0.40)`,m.lineWidth=.8/f,m.stroke(g.minor),m.strokeStyle=`rgba(34,54,84,0.78)`,m.lineWidth=1.3/f,m.stroke(g.major),m.fillStyle=`#39414f`;for(let e of r.buildings){let t=Math.max(e.w,2.2/f),n=Math.max(e.d,2.2/f),r=Math.cos(e.angle),i=Math.sin(e.angle);m.setTransform(f*r,f*i,-f*i,f*r,(e.x-l.x0)*f,(e.z-l.z0)*f),m.fillRect(-t/2,-n/2,t,n)}m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f);for(let e of i.areas)m.fillStyle=e.fill,m.fill(e.path);let _=[...i.pistes].sort((e,t)=>Number(e.groomed)-Number(t.groomed));m.strokeStyle=`rgba(255,255,255,0.86)`;for(let e of _)m.lineWidth=((e.groomed?o.piste:o.freeride)+1.8)/f,m.stroke(e.path);for(let e of _)m.strokeStyle=e.color,m.lineWidth=(e.groomed?o.piste:o.freeride)/f,m.setLineDash(e.groomed?[]:[7/f,5/f]),m.stroke(e.path);m.setLineDash([]);for(let e of i.lifts){m.strokeStyle=`rgba(255,255,255,0.9)`,m.lineWidth=(o.lift+1.6)/f,m.stroke(e.path),m.strokeStyle=`#14181f`,m.lineWidth=o.lift/f,m.setLineDash([6/f,3.5/f]),m.stroke(e.path),m.setLineDash([]);for(let t of e.stations)m.beginPath(),m.arc(t.x,t.z,o.station/f,0,Math.PI*2),m.fillStyle=`#14181f`,m.fill(),m.strokeStyle=`#ffffff`,m.lineWidth=1.2/f,m.stroke()}return{canvas:p,k:f,x0:l.x0,z0:l.z0,x1:l.x1,z1:l.z1}}function fx(e){let t=e.replace(/\s*подъ[её]мник\s*/i,` `).trim();return t?t[0].toUpperCase()+t.slice(1):e}function px(e){return e<100?`${Math.round(e/5)*5} м`:e<1e3?`${Math.round(e/10)*10} м`:`${(e/1e3).toFixed(1).replace(`.`,`,`)} км`}var mx={update(){},toggle(){},setMode(){},setZoom(){},redraw(){},setProgress(){},isVisible:()=>!1,stats:()=>null};function hx(e,t=null){let n=e.meta&&e.meta.resort,r=document.getElementById(`hud`);if(!n||!r||!e.coreElev)return mx;let i=performance.now(),a=rx(),o=tx(window.devicePixelRatio||1,1,Gb),s=o*(window.matchMedia(`(pointer: coarse), (hover: none), (max-width: 1080px)`).matches?140:184),c=n.pistes.map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),{id:e.id,path:t,groomed:!!e.groomed,color:Jb[e.difficulty]||Jb.easy}}),l=(n.pisteAreas??[]).map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),{path:t,fill:`${Jb[e.difficulty]||Jb.easy}${$b}`}}),u=n.lifts.map(e=>{let t=new Path2D;e.points.forEach((e,n)=>n?t.lineTo(e.x,e.z):t.moveTo(e.x,e.z));let n=e.points[0],r=e.points[e.points.length-1];return{path:t,base:n,top:r,name:e.name,short:fx(e.name),stations:e.points.filter(e=>e.kind===`station`),bearing:Math.atan2(r.x-n.x,-(r.z-n.z))}}),d={x0:1/0,z0:1/0,x1:-1/0,z1:-1/0},f=(e,t)=>{d.x0=Math.min(d.x0,e),d.x1=Math.max(d.x1,e),d.z0=Math.min(d.z0,t),d.z1=Math.max(d.z1,t)};n.pistes.forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),(n.pisteAreas??[]).forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),n.lifts.forEach(e=>e.points.forEach(e=>f(e.x,e.z))),n.buildings.forEach(e=>f(e.x,e.z));let p=e.coreSize,m=cx(e.coreElev,p),h=new Set(t?.hidden||[]),g={pistes:c.filter(e=>!h.has(e.id)),lifts:u,areas:l},_=qb.map(t=>dx(m,e.coreElev,p,n,g,d,t,s)),v=sx(512,512),y=v.getContext(`2d`,ox);y.imageSmoothingQuality=`high`,y.drawImage(m,0,0,512,512);let b=cx(e.outerElev,e.outerSize,Y);m.width=0,m.height=0;let x=performance.now()-i,S=document.createElement(`style`);S.textContent=ex,document.head.append(S);let C=document.createElement(`div`);C.id=`minimap`,C.setAttribute(`role`,`group`),C.setAttribute(`aria-label`,`Мини-карта курорта`);let w=document.createElement(`canvas`);w.setAttribute(`role`,`img`),w.setAttribute(`aria-label`,`Карта трасс и канаток вокруг игрока`);let T=w.getContext(`2d`,{alpha:!1}),E=e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`mm-btn ${e}`,t},D=E(`mm-mode`),O=E(`mm-zoom`),k=document.createElement(`div`);k.className=`mm-cap`;let A=document.createElement(`span`);A.className=`mm-name`;let j=document.createElement(`span`);j.className=`mm-dist`,k.append(A,j);let M=document.createElement(`div`);M.className=`mm-progress`,C.append(w,D,O,M,k),r.append(C);let N=document.getElementById(`btnMinimap`),P=(e,t,n,r)=>{let i=Math.ceil(e*o),a=sx(i,i),s=a.getContext(`2d`,ax);return s.setTransform(o,0,0,o,i/2,i/2),s.lineJoin=`round`,s.lineWidth=r,s.strokeStyle=`#ffffff`,s.stroke(t),s.fillStyle=n,s.fill(t),a},F=new Path2D;F.arc(0,0,4.5,0,Math.PI*2);let ee=P(28,new Path2D(`M0 -10 L7 8 L0 4.4 L-7 8 Z`),`#d6336c`,2.4),I=P(18,new Path2D(`M0 -8 L4.6 4.5 L0 2.2 L-4.6 4.5 Z`),Yb,1.6),L=P(14,F,Yb,1.6),R=(e,t,n,r)=>{let i=Math.cos(r),a=Math.sin(r);T.setTransform(i,a,-a,i,t,n),T.drawImage(e,-e.width/2,-e.height/2)},z=Math.ceil(16*o),B=sx(z,z);{let e=B.getContext(`2d`,ax);e.scale(o,o),e.fillStyle=`rgba(8,14,26,0.78)`,e.beginPath(),e.arc(8,8,7.5,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.font=`700 10px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`С`,8,8.5)}let te=!1,V=!0;w.addEventListener(`contextrestored`,()=>{V=!0});let ne=!0,re=!1,ie=-1/0,ae=0,H=0,oe=0,se=0,ce=0,le=0,ue=0,de=-1,fe=``,pe=``,me=-1,he=0,ge=0,_e=0,ve=0,ye=()=>{D.textContent=a.mode===`north`?`С↑`:`↻`,D.title=a.mode===`north`?`Север вверху. Нажми: по движению`:`По движению. Нажми: север вверху`,D.setAttribute(`aria-label`,D.title),O.textContent=a.zoom===0?`−`:`+`,O.title=a.zoom===0?`Отдалить карту`:`Приблизить карту`,O.setAttribute(`aria-label`,O.title),N&&(N.classList.toggle(`active`,a.visible),N.setAttribute(`aria-pressed`,a.visible?`true`:`false`))},be=()=>{ne=!1;let e=document.querySelector(`[data-map-anchor]`);if(e){let t=e.getBoundingClientRect();C.style.setProperty(`--mm-above`,`${Math.max(0,Math.ceil(window.innerHeight-t.top+8))}px`)}let t=Math.max(2,Math.round(w.clientWidth*o));w.width!==t&&(w.width=t,w.height=t,T.imageSmoothingEnabled=!0)},U=e=>{if(!re)se=de>=0?u[de].bearing:ue;else{let t=ce-H,n=le-oe,r=Math.hypot(t,n);if(r>Math.max(20,90*e))se=de>=0?u[de].bearing:ue;else{let i=ue;de>=0?i=u[de].bearing:r>1.3*e&&(i=Math.atan2(t,-n)),se=nx(se+nx(i-se)*(1-Math.exp(-e*10)))}}re=!0,H=ce,oe=le},xe=()=>{if(de>=0){me=de;let e=u[de].top;he=Math.hypot(e.x-ce,e.z-le)}else{let e=-1,t=1/0;for(let n=0;n<u.length;n++){let r=u[n].base.x-ce,i=u[n].base.z-le,a=r*r+i*i;a<t&&(t=a,e=n)}me=e,he=Math.sqrt(t)}let e=me>=0?u[me].short:``,t=me>=0?`${de>=0?`↑ `:``}${px(he)}`:``;e!==fe&&(fe=e,A.textContent=e,A.title=me>=0?u[me].name:``),t!==pe&&(pe=t,j.textContent=t)},Se=()=>{ne&&be();let e=w.width,t=w.height,n=qb[a.zoom],r=_[a.zoom],i=e/(2*n.radius),s=a.mode===`course`?-se:0,c=Math.cos(s),l=Math.sin(s),d=i*c,f=i*l,p=e/2,m=a.mode===`course`?t*.64:t/2,h=p-d*ce+f*le,g=m-f*ce-d*le,y=Math.hypot(e/2,Math.max(m,t-m))/i,x=ce-y,S=ce+y,C=le-y,E=le+y;T.setTransform(d,f,-f,d,h,g),(x<r.x0||S>r.x1||C<r.z0||E>r.z1)&&(T.fillStyle=Xb,T.setTransform(1,0,0,1,0,0),T.fillRect(0,0,e,t),T.setTransform(d,f,-f,d,h,g),T.drawImage(b,-Y,-Y,2*Y,2*Y),T.drawImage(v,-J,-J,2*J,2*J));let D=Math.max(0,Math.floor((x-r.x0)*r.k)),O=Math.max(0,Math.floor((C-r.z0)*r.k)),k=Math.min(r.canvas.width,Math.ceil((S-r.x0)*r.k)),A=Math.min(r.canvas.height,Math.ceil((E-r.z0)*r.k));k>D&&A>O&&T.drawImage(r.canvas,D,O,k-D,A-O,r.x0+D/r.k,r.z0+O/r.k,(k-D)/r.k,(A-O)/r.k);let j=me>=0?u[me]:null;if(j){T.lineCap=`butt`,T.lineJoin=`miter`,T.strokeStyle=Yb,T.lineWidth=3*o/i,T.stroke(j.path);let n=de>=0?j.top:j.base,r=d*n.x-f*n.z+h,a=f*n.x+d*n.z+g,s=r-e/2,c=a-t/2,l=e/2-11*o,u=Math.hypot(s,c);u>l?R(I,e/2+s/u*l,t/2+c/u*l,Math.atan2(s,-c)):R(L,r,a,0)}if(T.setTransform(1,0,0,1,0,0),a.mode===`course`){let n=e/2-11*o;T.drawImage(B,e/2+Math.sin(s)*n-z/2,t/2-Math.cos(s)*n-z/2)}R(ee,p,m,a.mode===`course`?0:se),T.setTransform(1,0,0,1,0,0)},Ce=e=>{let t=performance.now(),n=tx((e-ae)/1e3,.001,.25);ae=e,ie=e,V=!1,U(n),xe(),Se();let r=performance.now()-t;ge++,_e+=r,r>ve&&(ve=r)},we=e=>{e!==te&&(te=e,C.style.display=e?`block`:`none`,e&&(ne=!0,V=!0,re=!1))},Te=(e,t,n,r,i=-1)=>{let o=r&&a.visible;if(we(o),!o)return;ce=e,le=t,ue=n,i!==de&&(de=i<u.length?i:-1,V=!0);let s=performance.now();if(!(!V&&s-ie<Wb)){if(!V&&re&&e===H&&t===oe){let e=de>=0?u[de].bearing:n;if(Math.abs(nx(e-se))<.003){ie=s;return}}Ce(s)}},Ee=(e,t)=>{_.forEach((n,r)=>{let i=n.canvas.getContext(`2d`),a=e.groomed?qb[r].piste:qb[r].freeride;i.setTransform(n.k,0,0,n.k,-n.x0*n.k,-n.z0*n.k),i.lineCap=`round`,i.lineJoin=`round`,i.setLineDash([]),i.strokeStyle=t?Zb:Qb,i.lineWidth=(a+(t?3.4:1.8))/n.k,i.stroke(e.path),i.strokeStyle=e.color,i.lineWidth=a/n.k,i.setLineDash(e.groomed?[]:[7/n.k,5/n.k]),i.stroke(e.path),i.setLineDash([])})},De=new Set,Oe=e=>{for(let t of c){let n=e.hidden.has(t.id),r=e.done.has(t.id),i=h.has(t.id)&&!n;i&&h.delete(t.id),!n&&(i||r&&!De.has(t.id))&&Ee(t,r),r&&De.add(t.id)}if(M.hidden=!e.counts,!e.counts){V=!0;return}let{done:t,total:n,foundSecrets:r,totalSecrets:i}=e.counts;if(M.textContent=`${t} из ${n}`,r>0){let e=document.createElement(`span`);e.textContent=` · тропы ${r}/${i}`,M.append(e)}M.title=`Пройдено трасс: ${t} из ${n}. Найдено троп: ${r} из ${i}`,V=!0},ke=()=>{ix(a),ye(),V=!0},Ae=()=>{a.visible=!a.visible,ke(),a.visible||we(!1)},je=e=>{(e===`north`||e===`course`)&&(a.mode=e,ke())},Me=e=>{(e===0||e===1)&&(a.zoom=e,ke())},Ne=(e,t)=>{for(let t of[`pointerdown`,`mousedown`,`touchstart`])e.addEventListener(t,e=>e.stopPropagation(),{passive:!0});e.addEventListener(`click`,n=>{n.stopPropagation(),t(),e.blur()})};Ne(D,()=>je(a.mode===`north`?`course`:`north`)),Ne(O,()=>Me(+(a.zoom===0))),N&&Ne(N,Ae),window.addEventListener(`resize`,()=>{ne=!0,V=!0});let Pe=document.querySelector(`[data-map-anchor]`);Pe&&typeof ResizeObserver==`function`&&new ResizeObserver(()=>{ne=!0,V=!0}).observe(Pe),ye(),t&&Oe(t);let Fe={update:Te,setProgress:Oe,toggle:Ae,setMode:je,setZoom:Me,isVisible:()=>a.visible,redraw:()=>{te&&Ce(performance.now())},stats:()=>({bakeMs:+x.toFixed(1),redraws:ge,avgMs:ge?+(_e/ge).toFixed(4):0,maxMs:+ve.toFixed(3),shown:te,mode:a.mode,zoom:a.zoom,heading:+(se*180/Math.PI).toFixed(1),nearest:me>=0?u[me].name:null,nearestDist:+he.toFixed(1),caption:`${fe} · ${pe}`,progress:M.textContent,hiddenRuns:h.size,layers:_.map(e=>[e.canvas.width,e.canvas.height])}),resetStats:()=>{ge=0,_e=0,ve=0}};return window.__SKI_MINIMAP__=Fe,Fe}var gx=1,_x=2,vx=3,yx=4,bx=1.1,xx=.8,Sx=3.2,Cx=3.5,wx=4.6,Tx=.9,Ex=44,Dx=3.5,Ox=1.6,kx=7.8,Ax=1.9,jx=180,Mx=2.6,Nx=25,Px=16,Fx=.7,Ix=4,Lx=(e,t)=>(e%t+t)%t;function Rx(e,t){let n=tc(e.filter((t,n)=>n===0||Math.hypot(t.x-e[n-1].x,t.z-e[n-1].z)>.6)),r=n.points.length,i={n:r,step:n.step,length:n.length,x:new Float32Array(r),y:new Float32Array(r),z:new Float32Array(r),nx:new Float32Array(r),ny:new Float32Array(r),nz:new Float32Array(r),yaw:new Float32Array(r)};for(let e=0;e<r;e++){let a=n.points[e],o=n.points[Math.min(r-1,e+1)],s=n.points[Math.max(0,e-1)],c=(t(a.x+Fx,a.z)-t(a.x-Fx,a.z))/(2*Fx),l=(t(a.x,a.z+Fx)-t(a.x,a.z-Fx))/(2*Fx),u=1/Math.sqrt(c*c+1+l*l);i.x[e]=a.x,i.y[e]=t(a.x,a.z),i.z[e]=a.z,i.nx[e]=-c*u,i.ny[e]=u,i.nz[e]=-l*u,i.yaw[e]=Math.atan2(o.x-s.x,-(o.z-s.z))}return i}function zx(e,t){let n=null,r=18;for(let i of e){if(!i.groomed)continue;let e=i.points[0][2]>=i.points[i.points.length-1][2]?i.points:i.points.slice().reverse();for(let i=0;i<e.length-2;i++){let a=Math.hypot(e[i][0]-t.x,e[i][1]-t.z);a<r&&(r=a,n={pts:e,k:i})}}let i=[];if(!n)return i;let a=0;for(let e=n.k+1;e<n.pts.length&&a<jx;e++)a+=Math.hypot(n.pts[e][0]-n.pts[e-1][0],n.pts[e][1]-n.pts[e-1][1]),(e%3==0||a>=jx)&&i.push({x:n.pts[e][0],z:n.pts[e][1]});return i}function Bx(e,t){let n=[],r=-t.f.y,i=t.f.x;for(let a=0;a<Math.min(e.seats,Ix);a++){let o=e.seats===1?0:-e.seats*.29+.29+a*.58;n.push({x:t.p.x+r*o+t.f.x*.12,z:t.p.z+i*o+t.f.y*.12})}return n}function Vx({terrainData:e,resort:t,lines:n,arrays:r,count:i,rng:a}){let{X:o,Y:s,Z:c,YAW:l,NX:u,NY:d,NZ:f,TINT:p}=r,m=new Uint8Array(i),h=new Float32Array(i),g=new Float32Array(i),_=new Float32Array(i),v=new Float32Array(i),y=new Float32Array(i),b=new Int8Array(i),x=new Float32Array(i),S=new Float32Array(i),C=new Float32Array(i),w=[];for(let r of n){let{lift:n,spots:i,members:o}=r,s=t.liftSites.get(n);if(!s||!n.chairSlots)continue;let{board:c,unload:l}=s,u=i.length,d=new Float32Array(u),f=new Float32Array(u*3);i.forEach((t,n)=>{let r=e.sampleTerrain(t.x,t.z);d[n]=r.y,f[n*3]=r.nx*.5,f[n*3+1]=r.ny*.5+.5,f[n*3+2]=r.nz*.5});let p=(t,n)=>c.height(t,n,e.sampleHeight(t,n)),h=(t,n)=>l.height(t,n,e.sampleHeight(t,n)),g=i[0],_=Bx(n,c).map(e=>Rx(Math.hypot(g.x-c.end.x,g.z-c.end.z)>3?[g,c.end,e]:[g,e],p)),v=l.route({x:l.stand.x,z:l.stand.z});v.push(...zx(e.meta.resort.pistes,n.exit));let x=Rx(v,h),S=i[u-1],C=u>1?S.x-i[u-2].x:-n.base.dirX,T=u>1?S.z-i[u-2].z:-n.base.dirZ,E=Math.hypot(C,T)||1,D={lift:n,board:c,unload:l,spots:i,spotY:d,spotN:f,size:u,boardTracks:_,exitTrack:x,arriveTrack:Rx([{x:S.x+C/E*Ex,z:S.z+T/E*Ex},{x:S.x+C/E*Ex*.45,z:S.z+T/E*Ex*.45},S],(t,n)=>e.sampleHeight(t,n)),faceYaw:Math.atan2(-C/E,T/E),order:new Int16Array(u),lineN:0,incoming:0,cooldown:0,pool:new Int16Array(o.length),poolN:0,waiting:new Int16Array(Ix),waitN:0,waitChair:-1,boardChair:0,unloadChair:0};o.forEach((e,t)=>{y[e]=a()*Math.PI*2,b[e]=w.length,t<u?(D.order[D.lineN++]=e,m[e]=gx):(D.pool[D.poolN++]=e,m[e]=0)}),D.boardChair=Lx(Math.floor((c.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),D.unloadChair=Lx(Math.floor((l.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),w.push(D)}let T=new Float64Array(3),E=(e,t)=>{m[t]=0,e.pool[e.poolN++]=t},D=(e,t)=>{let n=e.lift.chairSlots[t].riders.length;e.waitChair=t,e.waitN=0;let r=Math.min(n,e.lineN,Ix,e.boardTracks.length);for(let t=0;t<r;t++){let n=e.order[t];m[n]=_x,_[n]=0,x[n]=o[n],S[n]=s[n],C[n]=c[n],e.waiting[e.waitN++]=n}for(let t=r;t<e.lineN;t++)e.order[t-r]=e.order[t];e.lineN-=r},O=(e,t)=>{if(t===e.waitChair&&t===e.lift.playerChair)e.waitChair=Lx(t-1,e.lift.chairCount);else{if(t===e.waitChair){let n=e.lift.chairSlots[t].riders;for(let t=0;t<e.waitN;t++){let r=e.waiting[t],i=n[t];if(i){let e=r*9;i.jacket.r=p[e],i.jacket.g=p[e+1],i.jacket.b=p[e+2],i.pants.r=p[e+3],i.pants.g=p[e+4],i.pants.b=p[e+5]}E(e,r)}e.waitN=0}e.waitN===0&&D(e,Lx(t-1,e.lift.chairCount))}},k=(e,t)=>{if(t===e.lift.playerChair)return;let n=e.lift.chairSlots[t].riders;for(let t=0;t<n.length&&e.poolN>0;t++){let r=e.pool[--e.poolN],i=r*9;p[i]=n[t].jacket.r,p[i+1]=n[t].jacket.g,p[i+2]=n[t].jacket.b,p[i+3]=n[t].pants.r,p[i+4]=n[t].pants.g,p[i+5]=n[t].pants.b,m[r]=vx,_[r]=-t*1.4,v[r]=Ox}},A=(e,t)=>{let n=T[2],r=Math.min(Math.max(T[1]/t.step,0),t.n-1.001),i=r|0,a=r-i,p=t.yaw[i],m=Math.cos(p),h=Math.sin(p),g=t.nx[i],_=t.ny[i],v=t.nz[i];o[e]=t.x[i]+(t.x[i+1]-t.x[i])*a+m*n,c[e]=t.z[i]+(t.z[i+1]-t.z[i])*a+h*n,s[e]=t.y[i]+(t.y[i+1]-t.y[i])*a-(g*m+v*h)/_*n,l[e]=p,u[e]=g*.6,d[e]=_*.6+.4,f[e]=v*.6},j=e=>{let t=T[0];for(let n=0;n<e.lineN;n++){let r=e.order[n],i=e.spots[n].x,a=e.spots[n].z,p=i-o[r],m=a-c[r],v=Math.sqrt(p*p+m*m),y=bx*t,b=v>.03;if(b){let t=Math.min(1,y/v);o[r]+=p*t,c[r]+=m*t,s[r]+=(e.spotY[n]-s[r])*t}l[r]+=Math.atan2(Math.sin(e.faceYaw-l[r]),Math.cos(e.faceYaw-l[r]))*Math.min(1,t*3),u[r]=e.spotN[n*3],d[r]=e.spotN[n*3+1],f[r]=e.spotN[n*3+2],h[r]=b?.14:.05,g[r]=b?.34*Math.sin(_[r]):0,b&&(_[r]+=t*6)}},M=e=>{let t=T[0],n=e.lift,r=n.loop.length/n.chairCount,i=n.loop.length,a=((e.board.s-(e.waitChair*r+n.phase))%i+i)%i,u=Math.max(.4,a/Math.max(.5,n.speed));for(let n=0;n<e.waitN;n++){let r=e.waiting[n],i=e.boardTracks[Math.min(n,e.boardTracks.length-1)],a=i.length-_[r],d=Math.min(Math.max(a/u,xx),Sx);a>.02&&(_[r]=Math.min(i.length,_[r]+d*t)),T[1]=_[r],T[2]=0,A(r,i);let f=1-Math.min(_[r]/Cx,1);f>0&&(o[r]+=(x[r]-o[r])*f,s[r]+=(S[r]-s[r])*f,c[r]+=(C[r]-c[r])*f),a<=.02&&(l[r]=e.board.yaw),h[r]=a>.02?.16:.12+.34*Math.max(1-u/1.6,0),g[r]=a>.02?.36*Math.sin(_[r]*2.2):0}},N=(e,t)=>{let n=T[0];if(m[t]===vx){let r=e.exitTrack;if(v[t]=Math.min(kx,v[t]+Ax*n),_[t]+=v[t]*n,_[t]>=r.length-.1){E(e,t);return}let i=Math.max(0,_[t]),a=Math.min(Math.max((i-e.unload.length-Px)/22,0),1),o=y[t]+i*Math.PI*2/Nx;T[1]=i,T[2]=Mx*a*Math.sin(o),A(t,r),l[t]+=a*.42*Math.cos(o),h[t]=.2+.16*a*Math.abs(Math.sin(o)),g[t]=a*.6*Math.cos(o)}else if(m[t]===yx){let r=e.arriveTrack,i=r.length-_[t],a=Math.min(Math.max(i*.34,Tx),wx);_[t]+=a*n,T[1]=_[t],T[2]=0,A(t,r),h[t]=.2,g[t]=.2*Math.sin(_[t]*.7),_[t]>=r.length-.05&&(e.incoming--,e.order[e.lineN++]=t,m[t]=gx,_[t]=y[t])}};return{mode:m,crouch:h,swing:g,step:e=>{T[0]=e;for(let e=0;e<w.length;e++){let t=w[e],n=t.lift,r=n.loop.length/n.chairCount,i=Lx(Math.floor((t.board.s-n.phase)/r),n.chairCount);for(let e=0;t.boardChair!==i&&e<6;e++)O(t,t.boardChair),t.boardChair=Lx(t.boardChair-1,n.chairCount);t.boardChair=i;let o=Lx(Math.floor((t.unload.s-n.phase)/r),n.chairCount);for(let e=0;t.unloadChair!==o&&e<6;e++)k(t,t.unloadChair),t.unloadChair=Lx(t.unloadChair-1,n.chairCount);if(t.unloadChair=o,t.cooldown-=T[0],t.cooldown<=0&&t.poolN>0&&t.lineN+t.incoming<t.size){let e=t.pool[--t.poolN];m[e]=yx,_[e]=0,t.incoming++,t.cooldown=Dx+a()*3}j(t),M(t)}for(let e=0;e<i;e++)(m[e]===vx||m[e]===yx)&&N(w[b[e]],e)},stats:()=>{let e={line:0,boarding:0,exiting:0,arriving:0,hidden:0};for(let t of w)e.line+=t.lineN,e.boarding+=t.waitN,e.hidden+=t.poolN;for(let t=0;t<i;t++)m[t]===vx?e.exiting++:m[t]===yx&&e.arriving++;return e}}}var Hx=61027,Ux=2.5,Wx=7,Gx=-7.5,Kx=2.5,qx=6,Jx=.5,Yx=Math.round(12/Jx)+1,Xx=40,Zx=4.2,Qx=1.5,$x=190,eS=7,tS=14,nS=8,rS=9,iS=34,aS=6,oS=18,sS=3,cS=[11,22],lS=[2,20],uS=8,dS=[20,13,8],fS=[30,24,16],pS=[130,105,130],mS=[560,340,0],hS=[130,70,36],gS=[78,50,26],_S=[450,450,260],vS=96,yS=4,bS={nearSki:36,nearBoard:14,midSki:100,midBoard:40,far:230,shadow:180},xS=15,SS={novice:0,easy:1,intermediate:2,advanced:3,freeride:4},CS=[1.7,1.4,1,.5,.08],wS=[1,2,3],TS=[[1.8,4.2],[4.5,9.5],[8.5,15.5]],ES=[[1.4,2.6],[2.4,3.8],[3.4,5.2]],DS=[[13,19],[22,32],[34,48]],OS=[.12,.48,.82],kS=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096,2106670,3899041,9060348],AS=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202,13225686],jS=[15330543,1382429,14231086,1860824,15908884,4804695,3120708],MS=[15908884,15092096,1226886,15227148,5090295],NS=14692657;function PS(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var FS=(e,t,n)=>e<t?t:e>n?n:e,IS=[.88,0],LS=[.42,0],RS=[.4,.45];function zS(e,t,n,r,i=IS){let a=e.index?e.toNonIndexed():e;a.deleteAttribute(`uv`);let o=new H(t),s=a.attributes.position.count,c=new Float32Array(s*3),l=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*3]=o.r,c[e*3+1]=o.g,c[e*3+2]=o.b,l[e*4]=r,l[e*4+1]=n,l[e*4+2]=i[0],l[e*4+3]=i[1];return a.setAttribute(`color`,new x(c,3)),a.setAttribute(`aRig`,new x(l,4)),a}var BS=new G(0,1,0),VS=new G,HS=new N;function US(e,t,n,r,i,a,o,s,c,l){VS.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]);let u=VS.length(),d=new Ge(r,n,u,i,a,!1);return HS.setFromUnitVectors(BS,VS.normalize()),d.applyQuaternion(HS),d.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),zS(d,o,s,c,l)}function WS(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=new De(e,s,c);return p.scale(i,a,o),p.translate(t,n,r),zS(p,l,u,d,f)}function GS(e,t,n,r,i,a,o,s,c,l,u=0){let d=new U(e,t,n);return u&&d.rotateX(u),d.translate(r,i,a),zS(d,o,s,c,l)}function KS(e,t){let n=e===0,r=n?8:4,i=[],a=t?.27:.12,o=t?.24:.12,s=t?.14:.11,c=new O(.19,.34,n?3:1,r+2);if(c.scale(1.1,1,.8),c.translate(0,1.23,0),i.push(zS(c,16777215,1,1)),i.push(WS(.185,0,.96,0,1.05,.72,.9,r+1,n?5:3,16777215,2,1)),i.push(US([0,1.47,0],[0,1.55,-.01],.09,.075,r,1,2831426,0,1)),i.push(WS(.105,0,1.635,-.01,.94,1.08,1,n?10:6,n?7:4,14859676,0,2)),n){let e=new De(.128,12,6,0,Math.PI*2,0,Math.PI*.58);e.scale(1,.98,1.1),e.rotateX(-.22),e.translate(0,1.655,0),i.push(zS(e,16777215,3,2,LS)),i.push(GS(.19,.07,.05,0,1.635,-.1,1316636,0,2,LS)),i.push(GS(.16,.048,.02,0,1.635,-.128,15764480,0,2,RS))}else i.push(WS(.125,0,1.665,0,1,.85,1.08,6,3,16777215,3,2,LS)),i.push(GS(.17,.06,.04,0,1.63,-.1,1316636,0,2,LS));for(let e of[-1,1]){let c=e<0?3:4,l=e<0?5:6,u=e<0?7:8,d=[e*.235,1.42,0],f=[e*.3,1.17,t?0:-.05],p=[e*(t?.36:.31),.98,t?-.08:-.25];i.push(US(d,f,.066,.058,r,1,16777215,1,c)),i.push(US(f,p,.056,.048,r,1,16777215,1,c)),n&&i.push(WS(.066,d[0],d[1],0,1,1,1,7,4,16777215,1,c)),i.push(WS(.055,p[0],p[1],p[2],1,.9,1.2,n?7:4,n?4:2,1513758,0,c));let m=[e*s,.92,0],h=[e*o,.53,-.02],g=[e*a,.15,0];if(i.push(US(m,h,.095,.075,r,n?3:2,16777215,2,l)),i.push(US(h,g,.075,.06,r,n?3:2,16777215,2,l)),i.push(GS(.12,.17,.2,e*a,.13,0,1777188,0,u,LS)),i.push(GS(.115,.07,.31,e*a,.07,-.04,1777188,0,u,LS)),!t){let t=u+.5;i.push(GS(.085,.022,1.45,e*a,.024,-.05,14231086,0,t,LS)),i.push(GS(.075,.018,.24,e*a,.05,-.88,14231086,0,t,LS,.42)),n&&i.push(GS(.095,.04,.3,e*a,.05,-.04,2830392,0,t,RS));let r=c+.5;if(i.push(US(p,[e*.37,.05,.2],.011,.011,n?5:3,1,11384253,0,r,RS)),n){let t=new Ge(.048,.048,.012,7);t.translate(e*.366,.13,.17),i.push(zS(t,1382429,0,r))}}}if(t){i.push(GS(1.3,.024,.28,0,.026,0,7358696,0,0,LS));for(let e of[-1,1]){let t=new U(.18,.018,.24);t.rotateZ(e*.34),t.translate(e*.72,.052,0),i.push(zS(t,7358696,0,0,LS)),i.push(GS(.15,.035,.25,e*a,.05,0,1316636,0,0,LS))}}let l=cc(i);for(let e of i)e.dispose();return l}function qS(){let e=[US([0,.03,0],[0,.9,0],.17,.17,4,1,16777215,2,0),US([0,.9,0],[0,1.5,0],.23,.2,4,1,16777215,1,0),WS(.13,0,1.65,0,1,1,1,4,2,16777215,3,0,LS)],t=cc(e);for(let t of e)t.dispose();return t}var JS=`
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
`;function YS(e){let t=new r({vertexColors:!0});e(t);let n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`${JS}\n#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vNpcPbr = aRig.zw;
        if (aRig.y > 2.5) vColor.rgb *= iTintC;
        else if (aRig.y > 1.5) vColor.rgb *= iTintB.rgb;
        else if (aRig.y > 0.5) vColor.rgb *= iTintA.rgb;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
objectNormal = npcRig(objectNormal, 0.0);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = npcRig(transformed, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`varying vec2 vNpcPbr;
#include <common>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vNpcPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vNpcPbr.y;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * 2.6;`)},t.customProgramCacheKey=()=>`karakol_npc_figure_v1`,t}function XS(){return new A({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        gl_FragColor = vec4(0.03, 0.05, 0.1, (1.0 - smoothstep(0.12, 1.0, d)) * 0.36);
      }`})}var ZS=class{constructor(e,t,n,r,i){this.capacity=r,this.n=0,this.data=new Float32Array(r*xS),this.buffer=new Qe(this.data,xS).setUsage(Ne),t.setAttribute(`iPose`,new Ht(this.buffer,4,0)),t.setAttribute(`iTintA`,new Ht(this.buffer,4,4)),t.setAttribute(`iTintB`,new Ht(this.buffer,4,8)),t.setAttribute(`iTintC`,new Ht(this.buffer,3,12)),this.mesh=new Ae(t,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.instanceMatrix.setUsage(Ne),this.mesh.count=0,this.mesh.visible=!1,e.add(this.mesh)}end(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.needsUpdate=!0,this.buffer.needsUpdate=!0)}};function QS(e,t,n,r){let i=n.objects||[],a=(e.meta.resort.buildings||[]).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)*.5+1})),o=[],s=[];t.lifts.forEach((t,n)=>{let r=e.meta.resort.lifts[n].points,i=r[r.length-2],a=r[r.length-1],c=Math.hypot(a.x-i.x,a.z-i.z)||1;o.push({x:t.base.x,z:t.base.z,turn:Math.atan2(t.base.dirX,t.base.dirZ),ropeX:-2.1}),o.push({x:a.x,z:a.z,turn:Math.atan2((a.x-i.x)/c,(a.z-i.z)/c)+Math.PI,ropeX:Zx*.5}),s.push({x:t.base.x,z:t.base.z},{x:a.x,z:a.z})});let c=new Set,l=(e,t)=>(e+32768)*65536+(t+32768),u=e.textures.snowNormal;for(let n of t.group.children){if(!n.isMesh||!n.geometry.index||!u||n.material.normalMap!==u)continue;let t=n.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n),i=t.getZ(n);if(t.getY(n)<=e.sampleHeight(r,i))continue;let a=Math.floor(r/Qx),o=Math.floor(i/Qx);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)c.add(l(a+e,o+t))}}let d=(e,t)=>c.has(l(Math.floor(e/Qx),Math.floor(t/Qx))),f=(e,t)=>{for(let n of o){let r=e-n.x,i=t-n.z,a=Math.cos(n.turn),o=Math.sin(n.turn),s=r*a-i*o,c=r*o+i*a;if(c>=-1&&c<=15&&Math.abs(s-n.ropeX)<=2.2)return!0}return!1};return{objects:i,buildings:a,inMound:d,inCorridor:f,nearLiftEnd:(e,t,n)=>s.some(r=>Math.abs(r.x-e)<n&&Math.abs(r.z-t)<n),isFree:(e,n)=>{if(d(e,n)||f(e,n))return!1;for(let t of a)if(Math.hypot(t.x-e,t.z-n)<t.r)return!1;for(let r of t.furnitureSpots??[])if(Math.hypot(r.x-e,r.z-n)<r.r)return!1;for(let t of i)if(Math.hypot(t.x-e,t.z-n)<t.r+.8)return!1;if(r){r.seek(e,n);for(let t=r.next();t>=0&&t<r.treeCount;t=r.next()){let i=r.at(t);if(Math.hypot(i.x-e,i.z-n)<i.r+.6)return!1}}return!0},moundCells:c.size}}function $S(e,t,n,r,i){let a=e.points;a[0][2]<a[a.length-1][2]&&(a=a.slice().reverse());let o=0;for(let e=1;e<a.length;e++)o+=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);if(o<Xx)return null;let s=Math.floor(o/Ux)+1,c=new Float32Array(s),l=new Float32Array(s),u=0,d=0;for(let e=0;e<s;e++){let t=e*Ux;for(;u<a.length-2;){let e=Math.hypot(a[u+1][0]-a[u][0],a[u+1][1]-a[u][1]);if(d+e>=t)break;d+=e,u++}let n=a[u],r=a[u+1],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1,o=FS((t-d)/i,0,1);c[e]=n[0]+(r[0]-n[0])*o,l[e]=n[1]+(r[1]-n[1])*o}for(let e=0;e<3;e++){let e=c[0],t=l[0];for(let n=1;n<s-1;n++){let r=c[n],i=l[n];c[n]=(e+2*r+c[n+1])/4,l[n]=(t+2*i+l[n+1])/4,e=r,t=i}}let f=new Float32Array(s),p=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-1),n=Math.min(s-1,e+1),r=c[n]-c[t],i=l[n]-l[t],a=Math.hypot(r,i)||1;f[e]=r/a,p[e]=i/a}let m=new Float32Array(s*Wx);for(let e=0;e<s;e++)for(let t=0;t<Wx;t++){let r=Gx+t*Kx;m[e*Wx+t]=n.sampleHeight(c[e]-p[e]*r,l[e]+f[e]*r)}let h=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-2),n=Math.min(s-1,e+2);h[e]=(m[t*Wx+3]-m[n*Wx+3])/Math.max(Ux,(n-t)*Ux)}let g=1/0,_=-1/0,v=1/0,y=-1/0;for(let e=0;e<s;e++)g=Math.min(g,c[e]),_=Math.max(_,c[e]),v=Math.min(v,l[e]),y=Math.max(y,l[e]);let b=(e,t)=>e.x>g-t&&e.x<_+t&&e.z>v-t&&e.z<y+t,x=r.objects.filter(e=>b(e,e.r+qx+2)),S=r.buildings.filter(e=>b(e,e.r+qx+2)),C=new Float32Array(s),w=new Float32Array(s),T=new Uint8Array(Yx);for(let e=0;e<s;e++){T.fill(0);let t=c[e],n=l[e],a=-p[e],o=f[e],s=(r,i,s)=>{let c=r-t,l=i-n,u=c*f[e]+l*p[e];if(Math.abs(u)>=s)return;let d=c*a+l*o,m=Math.sqrt(s*s-u*u),h=Math.max(0,Math.ceil((d-m+qx)/Jx)),g=Math.min(24,Math.floor((d+m+qx)/Jx));for(let e=h;e<=g;e++)T[e]=1};if(i){i.seek(t,n);for(let e=i.next();e>=0&&e<i.treeCount;e=i.next()){let t=i.at(e);s(t.x,t.z,t.r+.75)}}for(let e of x)s(e.x,e.z,e.r+.9);for(let e of S)s(e.x,e.z,e.r);if(r.nearLiftEnd(t,n,60))for(let e=0;e<Yx;e++){let i=-6+e*Jx,s=t+a*i,c=n+o*i;(r.inMound(s,c)||r.inCorridor(s,c))&&(T[e]=1)}let u=-1,d=-1,m=-1/0;for(let e=0;e<Yx;e++){if(T[e])continue;let t=e;for(;t+1<Yx&&!T[t+1];)t++;let n=(e+t)*.5*Jx-qx,r=(t-e)*Jx-Math.abs(n)*.35;r>m&&(m=r,u=e,d=t),e=t}C[e]=u<0?0:-6+u*Jx,w[e]=u<0?0:-6+d*Jx}let E=new Float32Array(s),D=new Float32Array(s);for(let e=0;e<s;e++){let t=-1/0,n=1/0;for(let r=Math.max(0,e-2);r<=Math.min(s-1,e+2);r++)t=Math.max(t,C[r]),n=Math.min(n,w[r]);t>n&&(t=n=(t+n)*.5),E[e]=(t+n)*.5,D[e]=Math.max(0,(n-t)*.5-.3)}for(let e=0;e<2;e++)for(let e=1;e<s-1;e++)E[e]=(E[e-1]+E[e]+E[e+1])/3,D[e]=Math.min(D[e],(D[e-1]+D[e]+D[e+1])/3);let O=new Uint8Array(s);for(let e=0;e<s;e++){let t=-p[e],n=f[e];if(r.nearLiftEnd(c[e],l[e],60)){let i=i=>r.inMound(c[e]+t*i,l[e]+n*i)||r.inCorridor(c[e]+t*i,l[e]+n*i);for(;D[e]>0&&(i(E[e]-D[e])||i(E[e]+D[e]));)D[e]=Math.max(0,D[e]-.25);i(E[e])&&(O[e]=1)}!O[e]&&D[e]<.6&&!r.isFree(c[e]+t*E[e],l[e]+n*E[e])&&(O[e]=1)}let k=0,A=0,j=-1;for(let e=0;e<=s;e++)e<s&&!O[e]?j<0&&(j=e):j>=0&&(e-j>A&&(A=e-j,k=j),j=-1);if((A-1)*Ux<Xx)return null;let M=(e,t=1)=>e.slice(k*t,(k+A)*t);return{index:t,n:A,length:(A-1)*Ux,cls:SS[e.difficulty]??1,cx:M(c),cz:M(l),tx:M(f),tz:M(p),heights:M(m,Wx),slope:M(h),mid:M(E),half:M(D),links:[]}}function eC(e){for(let t of e){let n=t.cx[t.n-1],r=t.cz[t.n-1];for(let i of e){if(t===i)continue;let e=-1,a=256;for(let t=0;t<i.n;t++){let o=(i.cx[t]-n)**2+(i.cz[t]-r)**2;o<a&&(a=o,e=t)}e<0||(i.n-1-e)*Ux<Xx||t.tx[t.n-1]*i.tx[e]+t.tz[t.n-1]*i.tz[e]<-.1||t.links.push({to:i,s:e*Ux})}}}function tC(e,t,n,r,i){let{x:a,z:o,dirX:s,dirZ:c}=e.base,l=e=>e[0]+(e[1]-e[0])*i();for(let e of[-1,1])for(let u=0;u<sS;u++)for(let u=0;u<8;u++){let u=l(lS),d=e*l(cS),f=a+s*u-c*d,p=o+c*u+s*d;if(!t.isFree(f,p)||!n(f,p))continue;let m=3+Math.floor(i()*3),h=uS+Math.floor(i()*12);for(let e=0;e<m;e++){let n=e/m*Math.PI*2+i()*.5,a=.9+i()*.5,o=f+Math.cos(n)*a,s=p+Math.sin(n)*a;t.isFree(o,s)&&r(o,s,Math.atan2(f-o,-(p-s))+(i()-.5)*.6,{keep:h,hideGear:0})}break}}function nC(e,t,n){let{kapriz:r,kaprizTerrace:i,midCafeTerrace:a,topDeck:o}=fl,s=(t,n)=>e.sampleHeight(t,n),c=r.faceTo[0]-r.x,l=r.faceTo[1]-r.z,u=Zc(r,[c*Math.cos(r.angle)+l*Math.sin(r.angle),-c*Math.sin(r.angle)+l*Math.cos(r.angle)],s);u.forEach((e,r)=>{let i={keep:uS+Math.floor(r/u.length*12),hideGear:e.group===`door`?0:1};e.y!==null&&(i.y=e.y),t(e.x,e.z,e.yaw+(n()-.5)*.7,i)});for(let e of[i,a,o]){let r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=-1/0;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])a=Math.max(a,s(e.x+t*e.w*r/2-n*e.d*i/2,e.z+t*e.w*i/2+n*e.d*r/2));for(let o=0;o<aS;o++){let s=(n()-.5)*(e.w-1.6),c=(n()-.5)*(e.d-1.6);t(e.x+s*r-c*i,e.z+s*i+c*r,n()*Math.PI*2,{y:a+.32,hideGear:1,keep:uS+Math.floor(o/aS*12),nx:0,ny:1,nz:0})}}}function rC({terrainData:e,resort:t,colliders:n,colliderGrid:r,markWorldOpaque:i}){let a=performance.now(),o=PS(Hx),s=(e,t)=>e+(t-e)*o(),c=e=>e[Math.floor(o()*e.length)],l=new He;l.name=`npc_skiers`;let u=QS(e,t,n,r),f=[];e.meta.resort.pistes.forEach((t,n)=>{if(Br(t))return;let i=$S(t,n,e,u,r);i&&f.push(i)}),eC(f);let p=[0,1,2].map(e=>{let t=f.filter(t=>t.cls<=wS[e]),n=new Float32Array(t.length),r=0;return t.forEach((e,t)=>{r+=e.length*CS[e.cls],n[t]=r}),{list:t,cumulative:n,sum:r}}),m=f.filter(e=>e.cls===4),h=(e,t=0)=>{if(t&&m.length)return m[Math.floor(o()*m.length)];let n=p[e],r=o()*n.sum;for(let e=0;e<n.list.length;e++)if(r<=n.cumulative[e])return n.list[e];return n.list[n.list.length-1]},g=[],_=(e,t,n,r)=>(e.jacket=new H(t),e.pants=new H(n),e.helmet=new H(r),e),v=(e,t)=>_({level:e,board:t?o()<.7?1:2:0,scale:s(.93,1.09),speed:s(TS[e][0],TS[e][1]),amp:s(ES[e][0],ES[e][1]),wave:s(DS[e][0],DS[e][1]),leader:-1,behind:0,keep:Math.floor(o()*20)},c(kS),c(AS),c(jS));for(let e=0;e<$x;e++){let t=o(),n=+(e<eS),r=n?2:t<.26?0:t<.72?1:2,i=v(r,r>0?o()<.3:o()<.08);i.free=n,g.push(i)}for(let e=0;e<tS;e++){let t=v(0,!1),n=e%3!=2;n&&t.jacket.set(NS),t.speed=s(2.2,3.6),t.amp=s(1.6,2.6),t.wave=s(15,20),t.train=0;let r=g.length;g.push(t);let i=3+Math.floor(o()*3);for(let e=1;e<=i;e++){let i=v(0,!1);n&&(i.jacket.set(c(MS)),i.scale=s(.6,.76)),i.leader=r,i.behind=e*s(2.8,3.4),i.amp=t.amp,i.wave=t.wave,i.keep=t.keep,g.push(i)}t.train=i}let y=g.length,b=[],x=(t,n,r,i)=>{let a=e.sampleTerrain(t,n),s=v(1,o()<.22);return Object.assign(s,{x:t,z:n,y:a.y,yaw:r,nx:a.nx*.5,ny:a.ny*.5+.5,nz:a.nz*.5,queue:-1,hideGear:0},i),b.push(s),s},S=(t,n)=>e.sampleTerrain(t,n).ny>.92,C=0,w=[];for(let e of t.lifts){let{x:t,z:n,dirX:r,dirZ:i}=e.base,a=-i,c=r,l=null;for(let e of[8,11,14,17]){for(let o of[5.5,-5.5,8,-8,2.5,-2.5]){for(let s of[0,.35,-.35,.7,-.7]){let d=t-r*e+a*o,f=n-i*e+c*o,p=Math.cos(s),m=Math.sin(s),h=-r*p- -i*m,g=-r*m+-i*p,_=[];for(let e=0;e<nS;e++){let t=d+h*e*1.9,n=f+g*e*1.9;if(!u.isFree(t,n)||!S(t,n))break;_.push({x:t,z:n})}if((!l||_.length>l.line.length)&&(l={line:_,ux:h,uz:g}),_.length===nS)break}if(l&&l.line.length===nS)break}if(l&&l.line.length===nS)break}if(!l||l.line.length<3)continue;let d=Math.atan2(-l.ux,l.uz),f=l.line.length,p={lift:e,spots:l.line,members:[]};w.push(p),l.line.forEach((e,t)=>{let n=s(-.24,.24),r=s(-.2,.2),i=e.x+a*n+l.ux*r,o=e.z+c*n+l.uz*r;u.isFree(i,o)||(i=e.x,o=e.z),x(i,o,d+s(-.14,.14),{queue:t,keep:Math.floor(t/f*20)}),p.members.push(y+b.length-1)});let m=l.line[f-1];for(let e=0;e<rS;e++)x(m.x,m.z,d,{keep:uS+Math.floor(o()*12)}),p.members.push(y+b.length-1);C++}let T=[];for(let t of e.meta.resort.buildings)/Ресторан|Юрта|A-frame|Барнхаус|Капсула|Купол|Администрация/.test(t.name||``)&&T.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+2.5});for(let e of t.lifts)T.push({x:e.base.x,z:e.base.z,r:15});for(let t of e.meta.resort.buildings)Math.hypot(t.x+745,t.z+1075)<95&&t.w*t.d>90&&T.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+3});let E=0;for(let e=0;E<iS&&e<136;e++){let t=T[e%T.length];for(let e=0;e<10;e++){let e=o()*Math.PI*2,n=t.r+s(.5,6),r=t.x+Math.cos(e)*n,i=t.z+Math.sin(e)*n;if(!u.isFree(r,i)||!S(r,i))continue;let a=2+Math.floor(o()*4),c=[];for(let e=0;e<a;e++){let t=e/a*Math.PI*2+s(-.25,.25),n=s(.85,1.3),o=r+Math.cos(t)*n,l=i+Math.sin(t)*n;u.isFree(o,l)&&c.push({x:o,z:l})}if(c.length<2)continue;let l=+(o()<.6),d=E<oS?Math.floor(o()*20):uS+Math.floor(o()*12);for(let e of c)x(e.x,e.z,Math.atan2(r-e.x,-(i-e.z))+s(-.3,.3),{hideGear:l,keep:d});E++;break}}for(let e of t.lifts)tC(e,u,S,x,o);fl.kapriz&&nC(e,x,o),g.push(...b);let D=g.length,O=new Int16Array(D),k=new Int16Array(D).fill(-1),A=new Int16Array(D).fill(-1),j=new Int16Array(D).fill(-2),M=new Int16Array(D),N=new Uint8Array(D),P=new Uint8Array(D),F=new Uint8Array(D),ee=new Uint8Array(D),I=new Uint8Array(D),L=new Uint8Array(D),R=new Uint8Array(D),z=new Float32Array(D),B=new Float32Array(D),te=new Float32Array(D),V=new Float32Array(D),ne=new Float32Array(D),ie=new Float32Array(D),ae=new Float32Array(D),oe=new Float32Array(D),se=new Float32Array(D),ce=new Float32Array(D),le=new Float32Array(D),ue=new Float32Array(D),de=new Float32Array(D),fe=new Float32Array(D),pe=new Float32Array(D),me=new Float32Array(D),he=new Float32Array(D),ge=new Float32Array(D),_e=new Float32Array(D),ve=new Float32Array(D),ye=new Float32Array(D),be=new Float32Array(D),U=new Float32Array(D*9),xe=new Map(f.map((e,t)=>[e,t])),Se=(e,t,n=-1)=>{let r=ce[e+N[e]]+4;O[e]=xe.get(t),k[e]=-1,j[e]=-2,B[e]=0,z[e]=n>=0?Math.max(n,Math.min(r,t.length*.4)):s(Math.min(r,t.length*.4),Math.max(r+1,t.length-10)),V[e]=o()*200,ne[e]=ie[e]*.7,I[e]=0,A[e]=-1,ue[e]=0,de[e]=0,fe[e]=0;for(let t=1;t<=N[e];t++)A[e+t]=-1,ue[e+t]=0,de[e+t]=0,fe[e+t]=0};g.forEach((e,t)=>{M[t]=e.leader>=0?e.leader:t,N[t]=e.train||0,P[t]=e.level,F[t]=e.board,ee[t]=e.keep,L[t]=e.free||0,pe[t]=e.scale,ie[t]=e.speed,ae[t]=e.amp,oe[t]=Math.PI*2/e.wave,ce[t]=e.behind,se[t]=o()*Math.PI*2,e.leader>=0&&(se[t]=se[e.leader]),U.set([e.jacket.r,e.jacket.g,e.jacket.b,e.pants.r,e.pants.g,e.pants.b,e.helmet.r,e.helmet.g,e.helmet.b],t*9),t>=y&&(me[t]=e.x,he[t]=e.y,ge[t]=e.z,_e[t]=e.yaw,ve[t]=e.nx,ye[t]=e.ny,be[t]=e.nz,R[t]=e.hideGear)});for(let e=0;e<y;e++)M[e]===e&&Se(e,h(P[e],L[e]));let Ce=new Uint8Array(D);for(let e of w)for(let t of e.members)Ce[t]=1;let we=t.liftSites?Vx({terrainData:e,resort:t,lines:w,arrays:{X:me,Y:he,Z:ge,YAW:_e,NX:ve,NY:ye,NZ:be,TINT:U},count:D,rng:PS(61028)}):null,Te=1/0,Ee=1/0,De=-1/0,Oe=-1/0;for(let e of f)for(let t=0;t<e.n;t+=yS)Te=Math.min(Te,e.cx[t]),De=Math.max(De,e.cx[t]),Ee=Math.min(Ee,e.cz[t]),Oe=Math.max(Oe,e.cz[t]);let ke=Math.floor((De-Te)/vS)+1,je=Math.floor((Oe-Ee)/vS)+1,Me=new Uint32Array(ke*je+1),Pe=(e,t)=>Math.floor((t-Ee)/vS)*ke+Math.floor((e-Te)/vS);for(let e of f)for(let t=0;t<e.n;t+=yS)Me[Pe(e.cx[t],e.cz[t])+1]++;for(let e=0;e<ke*je;e++)Me[e+1]+=Me[e];let Fe=new Int32Array(Me[ke*je]),Ie=Me.slice();f.forEach((e,t)=>{for(let n=0;n<e.n;n+=yS)Fe[Ie[Pe(e.cx[n],e.cz[n])]++]=t*65536+n});let Le=YS(i),Re={nearSki:new ZS(l,KS(0,!1),Le,bS.nearSki,`npc_ski_lod0`),nearBoard:new ZS(l,KS(0,!0),Le,bS.nearBoard,`npc_board_lod0`),midSki:new ZS(l,KS(1,!1),Le,bS.midSki,`npc_ski_lod1`),midBoard:new ZS(l,KS(1,!0),Le,bS.midBoard,`npc_board_lod1`),far:new ZS(l,qS(),Le,bS.far,`npc_lod2`)},ze=Object.values(Re),Be=new re(1,1);Be.rotateX(-Math.PI/2);let Ve=new Ae(Be,XS(),bS.shadow);Ve.name=`npc_contact_shadows`,Ve.frustumCulled=!1,Ve.instanceMatrix.setUsage(Ne),Ve.count=0,Ve.visible=!1,Ve.renderOrder=1,l.add(Ve);let Ue=0,We=new d,Ge=new zt,Ke=new Float64Array(24),qe=20,Je=30,Ye=130,Xe=560,Ze=130,Qe={camX:.5,camY:.5,camZ:.5,sunX:.5,sunZ:.5,shadowLen:2.5,viewScale:400.5,lastTime:-1.5},W=new Float64Array(20),$e=0,et=0,tt=null,nt=null,rt=(e,t,n,r)=>{for(let i=0;i<24;i+=4)if(Ke[i]*e+Ke[i+1]*t+Ke[i+2]*n+Ke[i+3]<-r)return!1;return!0},it=()=>{let e=W[0],t=W[1],n=W[2];for(let r=0;r<24;r+=4)if(Ke[r]*e+Ke[r+1]*t+Ke[r+2]*n+Ke[r+3]<-1.6)return!1;return!0},at=(e,t,n)=>{let r=(e-Qe.camX)**2+(t-Qe.camY)**2+(n-Qe.camZ)**2;return r>48400||r>900&&!rt(e,t,n,3)},ot=(e,t,n)=>n?e===4:e<=wS[t],st=(e,t,n)=>{let r=0;for(let i=0;i<e.links.length;i++)ot(e.links[i].to.cls,t,n)&&r++;if(!r)return-1;let i=Math.floor(o()*r);for(let r=0;r<e.links.length;r++)if(ot(e.links[r].to.cls,t,n)&&i--===0)return r;return-1},ct=e=>{for(let t=0;t<y;t++){if(M[t]!==t||ee[t]>=qe)continue;let n=f[O[t]];if(I[t]){let e=t+N[t],n=!0;for(let r=t;r<=e&&n;r++)n=at(me[r],he[r],ge[r]);if(n){let e=h(P[t],L[t]),n=e.cx[e.n>>1],r=e.cz[e.n>>1],i=e.heights[(e.n>>1)*Wx+3];at(n,i,r)&&Se(t,e)}continue}let r=Math.min(Math.max(z[t]/Ux,0),n.n-1.001),i=r|0,a=n.slope[i]+(n.slope[i+1]-n.slope[i])*(r-i),o=n.length-z[t];o<26&&j[t]===-2&&(j[t]=st(n,P[t],L[t]));let s=TS[P[t]],c=Math.min(Math.max(ie[t]*(.55+1.5*Math.max(0,a)),s[0]*.8),s[1]*1.1);j[t]===-1&&(c=Math.min(c,Math.max(0,o-.5)*.5)),ne[t]+=Math.min(Math.max(c-ne[t],-2.6*e),1.3*e);let l=Math.min(ae[t],n.half[i]),u=se[t]+V[t]*oe[t],d=l*oe[t]*Math.cos(u),p=ne[t]*e/Math.sqrt(1+d*d);if(z[t]+=p,V[t]+=p,z[t]>=n.length-.25){if(j[t]>=0){let e=n.links[j[t]],r=z[t]-n.length;k[t]=O[t],te[t]=n.length,O[t]=xe.get(e.to),B[t]=e.s,z[t]=e.s+Math.max(0,r),j[t]=-2}else z[t]=n.length-.25,ne[t]=0,I[t]=1}else j[t]===-1&&ne[t]<.12&&o<3&&(ne[t]=0,I[t]=1)}},lt=0,ut=0,dt=()=>{if(ut>=gS[et])return;let e=_S[et];for(let t=0;t<8;t++){lt=(lt+1)%y;let t=lt;if(M[t]!==t||ee[t]>=qe||(me[t]-Qe.camX)**2+(ge[t]-Qe.camZ)**2<(e+230)**2)continue;let n=o()*Math.PI*2,r=90+o()*(e-110),i=Qe.camX+Math.cos(n)*r,a=Qe.camZ+Math.sin(n)*r;if(i<Te||i>=De+vS||a<Ee||a>=Oe+vS)continue;let s=Math.floor((i-Te)/vS);if(s>=ke)continue;let c=Math.floor((a-Ee)/vS)*ke+s;if(c<0||c>=ke*je)continue;let l=Me[c],u=Me[c+1]-l;if(!u)continue;let d=Fe[l+Math.floor(o()*u)],p=f[d>>>16],m=d&65535;if(!ot(p.cls,P[t],L[t])||(p.n-1-m)*Ux<24)continue;let h=p.cx[m],g=p.cz[m],_=p.heights[m*Wx+3];if(!((h-Qe.camX)**2+(g-Qe.camZ)**2<6400||!at(h,_,g))){Se(t,p,m*Ux);return}}},ft=(e,t)=>{let n=W[0],r=W[1],i=W[2],a=W[3],o=W[4],s=W[5],c=W[6],l=W[7],u=W[8],d=W[9],f=W[10],p=W[11],m=W[12],h=W[13],g=W[14],_=W[15],v=W[16],y=W[17],b=W[18],x=e.n++,S=e.mesh.instanceMatrix.array,C=x*16;S[C]=a*m,S[C+1]=o*m,S[C+2]=s*m,S[C+3]=0,S[C+4]=c*m,S[C+5]=l*m,S[C+6]=u*m,S[C+7]=0,S[C+8]=d*m,S[C+9]=f*m,S[C+10]=p*m,S[C+11]=0,S[C+12]=n,S[C+13]=r,S[C+14]=i,S[C+15]=1;let w=e.data,T=x*xS,E=t*9;w[T]=h,w[T+1]=g,w[T+2]=_,w[T+3]=v,w[T+4]=U[E],w[T+5]=U[E+1],w[T+6]=U[E+2],w[T+7]=y,w[T+8]=U[E+3],w[T+9]=U[E+4],w[T+10]=U[E+5],w[T+11]=b,w[T+12]=U[E+6],w[T+13]=U[E+7],w[T+14]=U[E+8],$e++},pt=e=>{let t=W[19],n=Math.min(Math.max(1.9*t/(.46*Qe.viewScale),1),6),r=Math.min(Math.max(Math.sqrt(n),1),2.1),i=e.mesh.instanceMatrix.array,a=(e.n-1)*16;for(let e=0;e<3;e++)i[a+e]*=n,i[a+4+e]*=r,i[a+8+e]*=n},mt=e=>{let t=W[19];if(t<Je){let t=e?Re.nearBoard:Re.nearSki;if(t.n<t.capacity)return t}if(t<Ye){let t=e?Re.midBoard:Re.midSki;if(t.n<t.capacity)return t}return t<Xe&&Re.far.n<Re.far.capacity?Re.far:null},ht=()=>{if(Ue>=bS.shadow)return;let e=W[0],t=W[1],n=W[2],r=W[6],i=W[7],a=W[8],o=W[12],s=Math.max(.3,i),c=-(r*Qe.sunX+a*Qe.sunZ)/s,l=-Qe.sunZ,u=Qe.sunX,d=-(r*l+a*u)/s,f=Qe.shadowLen*o,p=.72*o,m=Ve.instanceMatrix.array,h=Ue++*16;m[h]=Qe.sunX*f,m[h+1]=c*f,m[h+2]=Qe.sunZ*f,m[h+3]=0,m[h+4]=r,m[h+5]=i,m[h+6]=a,m[h+7]=0,m[h+8]=l*p,m[h+9]=d*p,m[h+10]=u*p,m[h+11]=0,m[h+12]=e+Qe.sunX*f*.36,m[h+13]=t+c*f*.36+.035,m[h+14]=n+Qe.sunZ*f*.36,m[h+15]=1},gt=(e,t,n)=>{let r=Math.max(0,1-e*2),i=t?t.x:1e9,a=t?t.z:1e9,o=0,s=_S[et];for(let c=0;c<y;c++){if(ee[c]>=qe)continue;let l=M[c],u=O[l],d=z[l];l!==c&&(d-=ce[c],d<B[l]&&k[l]>=0&&(d=te[l]-(B[l]-d),u=k[l]),d<0&&(d=0));let p=f[u],m=Math.min(Math.max(d/Ux,0),p.n-1.001),h=m|0,g=m-h,_=p.cx[h]+(p.cx[h+1]-p.cx[h])*g,v=p.cz[h]+(p.cz[h+1]-p.cz[h])*g,y=p.tx[h]+(p.tx[h+1]-p.tx[h])*g,b=p.tz[h]+(p.tz[h+1]-p.tz[h])*g,x=p.mid[h]+(p.mid[h+1]-p.mid[h])*g,S=p.half[h]+(p.half[h+1]-p.half[h])*g,C=Math.min(ae[c],S),w=l===c?V[c]:V[l]-ce[c],T=se[c]+w*oe[c],E=Math.sin(T),D=Math.cos(T),j=-b,N=y,L=x+C*E,R=i-_,re=a-v,ie=0;if(R*R+re*re<100){let e=R*j+re*N,t=R-j*L,n=re-N*L,r=Math.sqrt(t*t+n*n);r<7&&(ie=(L>=e?1:-1)*(7-r)*.55)}le[c]+=(ie-le[c])*Math.min(1,e*3),L=Math.min(Math.max(L+le[c],x-S),x+S);let H=_+j*L,_e=v+N*L,ve=A[c]!==u&&A[c]>=0;A[c]!==u&&(A[c]>=0&&(ue[c]=Math.min(Math.max(me[c]-H,-24),24),de[c]=Math.min(Math.max(ge[c]-_e,-24),24)),A[c]=u),ue[c]*=r,de[c]*=r,H+=ue[c],_e+=de[c],me[c]=H,ge[c]=_e;let ye=Math.min(Math.max((L-Gx)/Kx,0),5.9990000000000006),be=ye|0,U=ye-be,xe=p.heights,Se=xe[h*Wx+be],Ce=xe[h*Wx+be+1],we=xe[(h+1)*Wx+be],Te=xe[(h+1)*Wx+be+1],Ee=(Se+(Ce-Se)*U)*(1-g)+(we+(Te-we)*U)*g;ve&&(fe[c]=Math.min(Math.max(he[c]-Ee,-6),6)),fe[c]*=r,Ee+=fe[c],he[c]=Ee;let De=H-Qe.camX,Oe=Ee+.9-Qe.camY,ke=_e-Qe.camZ;De*De+ke*ke<s*s&&o++;let Ae=De*De+Oe*Oe+ke*ke,je=Xe>0?Xe:Ye;if(Ae>je*je||Ae<.81||(W[0]=H,W[1]=Ee+.9,W[2]=_e,!it())||t&&(H-i)**2+(_e-a)**2<n*n)continue;let Me=Math.sqrt(Ae),Ne=F[c]>0;W[19]=Me;let Pe=mt(Ne);if(!Pe)continue;let Fe=(we-Se+(Te-Ce)*U-(we-Se)*U)/Ux,Ie=(Ce-Se+(Te-we-Ce+Se)*g)/Kx,Le=y*Fe+j*Ie,ze=b*Fe+N*Ie,Be=1/Math.sqrt(Le*Le+1+ze*ze),Ve=-Le*Be,He=Be,Ue=-ze*Be,We=I[l]===1,Ge=We?0:C*oe[c]*D,Ke=We?0:-C*oe[c]*oe[c]*E,Je=y+j*Ge,$e=b+N*Ge,et=Math.sqrt(Je*Je+$e*$e)||1;Je/=et,$e/=et;let tt=-(Ve*Je+Ue*$e)/He,nt=1/Math.sqrt(Je*Je+tt*tt+$e*$e),rt=Je*nt,at=tt*nt,ot=$e*nt,st=at*Ue-ot*He,ct=ot*Ve-rt*Ue,lt=rt*He-at*Ve,ut=ne[l],dt=Ke/(1+Ge*Ge)**1.5,gt=OS[P[c]],_t=Math.min(Math.max(Math.atan(ut*ut*dt/9.81),-gt),gt),vt=Math.cos(_t),yt=Math.sin(_t),bt=Ve*vt+st*yt,xt=He*vt+ct*yt,St=Ue*vt+lt*yt,G=st*vt-Ve*yt,Ct=ct*vt-He*yt,wt=lt*vt-Ue*yt,Tt=P[c],Et=Math.abs(E),Dt=We?.06:Ne?.36+.2*Et:Tt===0?.24:Tt===1?.25+.16*Et:.36+.3*Et,Ot=Ne?_t*.2:-_t*.42,K=We?0:Tt===0?.12:D*.75,kt=!Ne&&Tt===0?We?.35:1:0,At=pe[c];if(W[0]=H,W[1]=Ee,W[2]=_e,W[6]=bt,W[7]=xt,W[8]=St,W[12]=At,W[13]=Dt,W[14]=Ot,W[18]=0,Ne){let e=F[c]===1?-1:1;W[3]=rt*e,W[4]=at*e,W[5]=ot*e,W[9]=G*e,W[10]=Ct*e,W[11]=wt*e,W[15]=K*.3,W[16]=0,W[17]=e<0?1.2:-1.2}else W[3]=G,W[4]=Ct,W[5]=wt,W[9]=-rt,W[10]=-at,W[11]=-ot,W[15]=K,W[16]=kt,W[17]=Math.min(Math.max(Ge*.45,-.5),.5);ft(Pe,c),Pe===Re.far&&pt(Pe),Me<Ze&&(W[6]=Ve,W[7]=He,W[8]=Ue,ht())}ut=o},_t=(e,t,n)=>{let r=t?t.x:1e9,i=t?t.z:1e9,a=Xe>0?Xe:Ye;for(let o=y;o<D;o++){if(ee[o]>=qe)continue;let s=Ce[o]===1&&we!==null;if(s&&we.mode[o]===0)continue;let c=me[o],l=he[o],u=ge[o],d=c-Qe.camX,f=l+.9-Qe.camY,p=u-Qe.camZ,m=d*d+f*f+p*p;if(m>a*a||m<.81||(W[0]=c,W[1]=l+.9,W[2]=u,!it())||t&&(c-r)**2+(u-i)**2<n*n)continue;let h=Math.sqrt(m),g=F[o]>0;W[19]=h;let _=mt(g);if(!_)continue;let v=se[o],y=_e[o],b=Math.sin(y),x=-Math.cos(y),S=ve[o],C=ye[o],w=be[o],T=1/Math.sqrt(S*S+C*C+w*w),E=S*T,D=C*T,O=w*T,k=-(E*b+O*x)/D,A=1/Math.sqrt(b*b+k*k+x*x);b*=A;let j=k*A;x*=A;let M=j*O-x*D,N=x*E-b*O,P=b*D-j*E,I=s?we.crouch[o]:.04+.03*Math.sin(e*.7+v),L=.14*Math.sin(e*.31+v*2.1),z=s?we.swing[o]:.07*Math.sin(e*.9+v*1.3),B=.5*Math.sin(e*.23+v*3.1);if(W[0]=c,W[1]=l,W[2]=u,W[6]=E,W[7]=D,W[8]=O,W[12]=pe[o],W[13]=I,W[14]=L,W[15]=z,W[16]=0,g){let e=F[o]===1?-1:1;W[3]=b*e,W[4]=j*e,W[5]=x*e,W[9]=M*e,W[10]=N*e,W[11]=P*e,W[17]=B+(e<0?.9:-.9),W[18]=0}else W[3]=M,W[4]=N,W[5]=P,W[9]=-b,W[10]=-j,W[11]=-x,W[17]=B,W[18]=R[o];ft(_,o),_===Re.far&&pt(_),h<Ze&&ht()}},vt=e=>{let n=Math.min(Math.max(e|0,0),2);et=n,t.setDetailTier&&t.setDetailTier(n),qe=dS[n],Je=fS[n],Ye=pS[n],Xe=mS[n],Ze=hS[n]},yt=(e,t,n,r=1.1,i=null,a=0)=>{let o=Qe.lastTime<0?0:Math.min(Math.max(t-Qe.lastTime,0),.1);Qe.lastTime=t,tt=e,nt=n,vt(a),We.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Ge.setFromProjectionMatrix(We);for(let e=0;e<6;e++){let t=Ge.planes[e];Ke[e*4]=t.normal.x,Ke[e*4+1]=t.normal.y,Ke[e*4+2]=t.normal.z,Ke[e*4+3]=t.constant}let s=e.matrixWorld.elements;if(Qe.camX=s[12],Qe.camY=s[13],Qe.camZ=s[14],Qe.viewScale=.5*window.innerHeight*e.projectionMatrix.elements[5],i){let e=Math.sqrt(i.x*i.x+i.z*i.z)||1;Qe.sunX=-i.x/e,Qe.sunZ=-i.z/e,Qe.shadowLen=1.15+Math.min(3.2,1.05/Math.max(.16,i.y))}for(let e=0;e<ze.length;e++)ze[e].n=0;Ue=0,$e=0,o>0&&ct(o),o>0&&we&&we.step(o),gt(o,n,r),_t(t,n,r),o>0&&dt();for(let e=0;e<ze.length;e++)ze[e].end();Ve.count=Ue,Ve.visible=Ue>0,Ue&&(Ve.instanceMatrix.needsUpdate=!0)},bt=(e,t,n,r=qe)=>{let i=0;for(let a=0;a<D;a++)ee[a]<r&&(me[a]-e)**2+(ge[a]-t)**2<n*n&&i++;return i},xt=e=>{for(let t=0;t<e;t+=1/30)ct(1/30)},St=(e=400)=>{for(let t=0;t<e;t++)yt(tt,Math.max(0,Qe.lastTime)+1/30,nt,1.1,null,et)},G=(e=300)=>{let t=performance.now();return St(e),(performance.now()-t)/e},Ct=Math.round(performance.now()-a);return{group:l,update:yt,advance:xt,settle:St,bench:G,people:()=>Array.from({length:y},(e,t)=>({i:t,x:me[t],y:he[t],z:ge[t],level:P[t],cls:f[O[M[t]]].cls,board:F[t],keep:ee[t],lead:M[t],v:ne[M[t]]})),countWithin:bt,stats:()=>({total:D,bakeMs:Ct,moundCells:u.moundCells,narrowStations:f.reduce((e,t)=>e+t.half.reduce((e,t)=>e+ +(t<.5),0),0),stations:f.reduce((e,t)=>e+t.n,0),moving:y,standing:D-y,queues:C,groups:E,trains:tS,ribbons:f.length,drawn:$e,lod:ze.map(e=>e.n),shadows:Ue,triangles:ze.map(e=>e.mesh.geometry.attributes.position.count/3|0),crowd:we?we.stats():null}),spots:()=>b.map(e=>({x:e.x,z:e.z,queue:e.queue})),isFree:(e,t)=>u.isFree(e,t),inBoardingZone:(e,t)=>u.inMound(e,t)||u.inCorridor(e,t)}}var iC=Object.freeze({transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});function aC(e){let t=e>>>0;return()=>{t=t+2654435769>>>0;let e=t;return e=Math.imul(e^e>>>16,569420461),e=Math.imul(e^e>>>15,1935289751),((e^e>>>15)>>>0)/4294967296}}var oC=1/5.2,sC=1.38,cC=.25,lC=1.85,uC=1.35,dC=2.3,fC=1.4,pC=.45,mC=.72,hC=.45,gC=`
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
`,_C=`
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
`,vC=e=>Math.sin(Math.min(1,e/oC)*Math.PI*.5)*(1-e)**sC,yC=class{constructor(e,t){this.capacity=t,this.cursor=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.size=new Float32Array(t),this.expand=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t).fill(-1),this.rot=new Float32Array(t),this.peakAlpha=new Float32Array(t),this.opacity=new Float32Array(t),this.kind=new Float32Array(t),this.wasLive=!1;let n=new j,r=(e,t,r)=>{let i=new x(t,r);i.setUsage(Ne),n.setAttribute(e,i)};r(`position`,this.pos,3),r(`aSize`,this.size,1),r(`aAlpha`,this.opacity,1),r(`aRot`,this.rot,1),r(`aKind`,this.kind,1),this.uniforms={uMap:{value:e},uSunDir:{value:new G(0,1,0)},uSunColor:{value:new H(1,1,1)},uShadowColor:{value:new H(.32,.5,.78)},uFocalScale:{value:650},uStorm:{value:0}};let i=new A({...iC,depthTest:!0,uniforms:this.uniforms,vertexShader:gC,fragmentShader:_C});this.mesh=new _(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}emit(e,t,n,r,i,a,o,s,c,l,u){let d=this.cursor;this.cursor=(d+1)%this.capacity;let f=d*3;this.pos[f]=e,this.pos[f+1]=t,this.pos[f+2]=n,this.vel[f]=r,this.vel[f+1]=i,this.vel[f+2]=a,this.size[d]=o,this.expand[d]=l,this.age[d]=0,this.life[d]=s,this.rot[d]=Math.random()*Math.PI*2,this.peakAlpha[d]=c,this.opacity[d]=c*.25,this.kind[d]=u}clearKind(e){for(let t=0;t<this.capacity;t++)this.kind[t]===e&&(this.life[t]=-1,this.opacity[t]=0);this.mesh.geometry.attributes.aAlpha.needsUpdate=!0}advanceSlot(e,t,n,r){this.age[e]+=t;let i=this.age[e]/this.life[e];if(i>=1){this.life[e]=-1,this.opacity[e]=0;return}let a=this.kind[e]>.5,o=e*3,s=Math.exp(-t*(a?uC:lC)),c=(1-s)*hC;this.vel[o]=this.vel[o]*s+n*c,this.vel[o+1]=this.vel[o+1]*s-(a?fC:dC)*t,this.vel[o+2]=this.vel[o+2]*s+r*c,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.size[e]+=t*this.expand[e]*(.55+(1-i)*.85),this.rot[e]+=t*(a?mC:pC)*(e%2?1:-1),this.opacity[e]=vC(i)*this.peakAlpha[e]}simulate(e,t,n){let r=!1;for(let i=0;i<this.capacity;i++)if(this.life[i]<=0)this.opacity[i]=0;else if(e>0)this.advanceSlot(i,e,t,n),r||=this.life[i]>0;else{let e=Math.min(.99,this.age[i]/Math.max(.001,this.life[i])),t=Math.max(cC*oC,e);this.opacity[i]=Math.sin(Math.min(1,t/oC)*Math.PI*.5)*(1-e)**sC*this.peakAlpha[i],r=!0}if(r||this.wasLive){let{position:e,aSize:t,aAlpha:n,aRot:r,aKind:i}=this.mesh.geometry.attributes;e.needsUpdate=!0,t.needsUpdate=!0,n.needsUpdate=!0,r.needsUpdate=!0,i.needsUpdate=!0}this.wasLive=r}},bC=44,xC=26,SC=44,CC=49734321,wC=[4.2,-1.5,1.8],TC=[16.5,-5.4,7.8],EC=`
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

  const vec3 BOX = vec3(${bC}.0, ${xC}.0, ${SC}.0);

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
`,DC=`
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
`;function OC(e){let t=aC(CC),n=new Float32Array(e*3),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=(t()-.5)*bC,n[i*3+1]=(t()-.5)*xC,n[i*3+2]=(t()-.5)*SC,r[i]=t();let i=new j;i.setAttribute(`position`,new x(n,3)),i.setAttribute(`aSeed`,new x(r,1));let a={uTime:{value:0},uRate:{value:.12},uStorm:{value:0},uWind:{value:new G(...wC)},uSunDir:{value:new G(0,1,0)},uSunColor:{value:new H(1,1,1)},uFocalScale:{value:650}},o=new A({...iC,uniforms:a,vertexShader:EC,fragmentShader:DC}),s=new _(i,o);return s.frustumCulled=!1,s.renderOrder=6,{mesh:s,update:(e,t,n,r,i)=>{a.uTime.value=e,a.uRate.value=t.snowfallRate,a.uStorm.value=+!!i,a.uSunDir.value.copy(n),a.uSunColor.value.copy(t.sunColor),a.uFocalScale.value=r,a.uWind.value.fromArray(i?TC:wC)}}}var kC=3650,AC=new G(.86,.04,.51).normalize(),jC=2,MC=128,NC=7999973,PC=`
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
`,FC=`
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
`;function IC(){let e=aC(NC),t=new Uint8Array(32768),n=e=>e*e*(3-2*e),r=r=>{let i=new Float32Array(16384);for(let[t,r]of[[6,.55],[13,.3],[27,.15]]){let a=Float32Array.from({length:t*t},()=>e());for(let e=0;e<MC;e++){let o=e/MC*t,s=Math.floor(o),c=n(o-s);for(let o=0;o<MC;o++){let l=o/MC*t,u=Math.floor(l),d=n(l-u),f=(e,n)=>a[n%t*t+e%t],p=f(u,s)+(f(u+1,s)-f(u,s))*d,m=f(u,s+1)+(f(u+1,s+1)-f(u,s+1))*d;i[e*MC+o]+=(p+(m-p)*c)*r}}}for(let e=0;e<i.length;e++)t[e*2+r]=Math.round(Math.min(1,i[e])*255)};r(0),r(1);let i=new kt(t,MC,MC,o,At);return i.wrapS=i.wrapT=he,i.minFilter=fe,i.magFilter=Gt,i.generateMipmaps=!0,i.needsUpdate=!0,i}function LC(e){return e>4400?1150:e>4e3?880:620}function RC(e){let t=(e||[]).filter(e=>e.elev>=kC);if(!t.length)return null;let n={uNoise:{value:IC()},uTime:{value:0},uSunDir:{value:new G(0,1,0)},uSunColor:{value:new H(1,1,1)},uShadowColor:{value:new H(.32,.5,.78)},uFogColor:{value:new H},uFogDensity:{value:0},uStorm:{value:0}},r=new A({...iC,side:2,uniforms:n,vertexShader:PC,fragmentShader:FC}),i=new re(1,1,6,1);i.translate(.5,0,0);let a=new Ae(i,r,t.length*jC);a.frustumCulled=!1,a.renderOrder=4;let o=new ee,s=-Math.atan2(AC.z,AC.x);return t.forEach((e,t)=>{let n=LC(e.elev);for(let r=0;r<jC;r++)o.position.set(e.x,e.elev+15+r*18,e.z),o.scale.set(n,n*.32,1),o.rotation.set(r?.24:-.1,s+(r?.34:0),.04),o.updateMatrix(),a.setMatrixAt(t*jC+r,o.matrix)}),a.instanceMatrix.needsUpdate=!0,{mesh:a,update:(e,t,r,i)=>{n.uTime.value=e,n.uSunDir.value.copy(r),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor),n.uFogDensity.value=t.fogDensity,n.uStorm.value=+!!i}}}var zC={x:3.4,z:1.5},BC={x:9.5,z:4.2},VC=18,HC=.72,UC=e=>(Math.random()-.5)*e,WC=(e,t)=>e+Math.random()*(t-e),GC=class{constructor(e,t=1800,n=2600){this.group=new He,this.maxPuffs=t,this.puffs=new yC(e,t),this.pos=this.puffs.pos,this.life=this.puffs.life,this.age=this.puffs.age,this.opacity=this.puffs.opacity,this.group.add(this.puffs.mesh),this.snowfall=OC(n),this.group.add(this.snowfall.mesh),this.banners=null,this.avalancheBacklog=0}get cursor(){return this.puffs.cursor}addRidgeSnowBanners(e){this.banners=RC(e),this.banners&&this.group.add(this.banners.mesh)}emitPuff(e,t,n,r,i,a,o=1.2,s=1.9,c=.65,l=1.75,u=0){this.puffs.emit(e,t,n,r,i,a,o,s,c,l,u)}emitBurst(e,t,n,r,i,a,o,s,c=.72,l=2,u=0){for(let d=0;d<r;d++){let r=Math.random()*Math.PI*2,d=WC(.3,1)*i;this.emitPuff(e+UC(1.1),t+Math.random()*.45,n+UC(1.1),Math.cos(r)*d,.35+Math.random()*Math.min(2.2,i*.3),Math.sin(r)*d,WC(a,o),s*WC(.72,1.27),c,l,u)}}emitCarveRoosterTail(e){let t=Math.min(2.2,e.rate),n=t>1.25?2:1;for(let r=0;r<n;r++)this.emitPuff(e.x+UC(.42),e.y+WC(.08,.26),e.z+UC(.42),e.vx+UC(1.8),e.vy*.62+Math.random()*.45,e.vz+UC(1.8),WC(.55,1.1)*(.76+.32*t),WC(.95,1.67),.3+Math.min(.2,t*.1),WC(.82,1.17),0)}emitAvalancheWave(e,t,n){if(!e||!e.active||e.strength<.05)return;this.avalancheBacklog+=n*(38+e.speed*1.5);let r=Math.min(VC,Math.floor(this.avalancheBacklog));if(!(r<=0)){this.avalancheBacklog-=r;for(let n=0;n<r;n++)this.emitAvalanchePuff(e,t,Math.random()<HC)}}emitAvalanchePuff(e,t,n){let r=n?e.frontDist-Math.random()*10:Math.max(2,e.frontDist-8-Math.random()*Math.min(e.frontDist,42)),i=UC(2)*e.width*(n?.92:.78),a=e.originX+e.dirX*r-e.dirZ*i,o=e.originZ+e.dirZ*r+e.dirX*i,s=t.sampleHeight(a,o),c=e.speed*(n?.75:.35);this.emitPuff(a,s+(n?WC(1.4,4):WC(1,3.2)),o,e.dirX*c+UC(4.5),(n?3.2:1.4)+Math.random()*3.8,e.dirZ*c+UC(4.5),n?WC(4.2,9.4):WC(3.4,7.8),n?WC(2.2,3.8):WC(2.6,4.2),(n?.84:.62)*e.strength,n?3.2:2.1,1)}clearAvalanchePuffs(){this.puffs.clearKind(1),this.avalancheBacklog=0}update(e,t,n,r,i,a,o){let s=n*.5/Math.tan(m.degToRad(r*.5)),c=i.id===`storm`,l=this.puffs.uniforms;l.uFocalScale.value=s,l.uSunDir.value.copy(a),l.uSunColor.value.copy(i.sunColor),l.uShadowColor.value.copy(i.shadowSkyColor),l.uStorm.value=+!!c;let u=c?BC:zC;this.puffs.simulate(e,u.x,u.z),this.snowfall.update(o,i,a,s,c),this.banners&&this.banners.update(o,i,a,c)}},KC=9.81,qC=Math.PI/180,JC=.93,YC=64*qC,XC=(e,t)=>Math.sqrt(e*e+t*t),ZC=(e,t,n)=>Math.sqrt(e*e+t*t+n*n),QC=(e,t,n)=>e<t?t:e>n?n:e;function $C(e,t,n){let r=QC((e-t)/(n-t),0,1);return r*r*(3-2*r)}var ew=(e,t,n,r)=>e+(t-e)*Math.min(1,n*r);function tw(e){return Math.atan2(Math.sin(e),Math.cos(e))}var nw=e=>.5*JC*e/82,rw=42,iw=6,aw=2.7,ow=.05,sw=-22,cw=30,lw=-18,uw=32,dw={min:10,max:29,base:9,perDeg:.65,fromDeg:10,rate:1.4},fw={base:16.5,perDeg:.45,fromDeg:20,maxBonus:10,front:4,proximity:.65,shake:.72},pw=54,mw=.55,hw=28,gw=920,_w=.16,vw=135,yw={edge:.72,width:.85,behind:5,reach:3.5,tail:42,buried:3,clear:6.5,age:1.4};function bw(){return{active:!1,strength:0,originX:0,originZ:0,dirX:0,dirZ:1,frontDist:0,width:28,speed:20,age:0,maxDist:gw,proximity:0,engulfed:!1,cooldown:0}}function xw(e){e.active=!1,e.strength=0,e.frontDist=0,e.age=0,e.proximity=0,e.engulfed=!1,e.cooldown=0}function Sw(e,t=sw,n=cw,r=!1){if(!e.avalanchesEnabled&&!r)return!1;let i=e.state,a=e.terrainData.sampleTerrainInto(i.x,i.z,e.slabSample),o=-a.gx,s=-a.gz,c=XC(o,s);c>.04?(o/=c,s/=c):(o=Math.sin(i.yaw),s=-Math.cos(i.yaw));let l=e.avalanche;l.active=!0,l.strength=1,l.originX=i.x+o*t,l.originZ=i.z+s*t,l.dirX=o,l.dirZ=s,l.frontDist=fw.front,l.width=n,l.speed=fw.base+QC((a.slopeDeg-fw.fromDeg)*fw.perDeg,0,fw.maxBonus),l.age=0,l.proximity=fw.proximity,l.engulfed=!1,l.cooldown=rw,e.slabStress=0,i.camShake=Math.max(i.camShake,fw.shake);let u=e.pool.emit(`avalancheStart`);return u.x=l.originX,u.y=e.terrainData.sampleHeight(l.originX,l.originZ),u.z=l.originZ,u.width=l.width,!0}var Cw=e=>e.avalanchesEnabled&&!e.avalanche.active&&e.avalanche.cooldown<=0;function ww(e,t){Cw(e)&&(e.slabStress+=t*1.05,e.slabStress>=iw&&Sw(e,sw,cw))}function Tw(e){Cw(e)&&(e.slabStress+=aw,e.slabStress>=iw&&Sw(e,lw,uw))}function Ew(e,t,n){let r=t.originX+t.dirX*t.frontDist,i=t.originZ+t.dirZ*t.frontDist,a=e.terrainData.sampleTerrainInto(r,i,e.slabSample),o=QC(dw.base+Math.max(0,a.slopeDeg-dw.fromDeg)*dw.perDeg,dw.min,dw.max);t.speed=ew(t.speed,o,dw.rate,n),t.frontDist+=t.speed*n,t.width=Math.min(pw,t.width+n*mw)}function Dw(e,t){let n=e.avalanche,r=e.state;if(e.slabStress=Math.max(0,e.slabStress-t*ow),n.cooldown>0&&(n.cooldown=Math.max(0,n.cooldown-t)),!n.active)return n.proximity=0,!1;if(n.age+=t,Ew(e,n,t),(n.age>hw||n.frontDist>n.maxDist)&&(n.strength=Math.max(0,n.strength-t*_w),n.strength<=.01))return n.active=!1,n.proximity=0,!1;let i=r.x-n.originX,a=r.z-n.originZ,o=i*n.dirX+a*n.dirZ,s=a*n.dirX-i*n.dirZ;n.proximity=QC(1-XC(o-n.frontDist,Math.max(0,Math.abs(s)-n.width*yw.edge))/vw,0,1)*n.strength,n.proximity>.25&&(r.camShake=Math.max(r.camShake,n.proximity*.36));let c=Math.abs(s)<n.width*yw.width&&o>yw.behind,l=n.frontDist>=o-yw.reach&&n.frontDist<=o+yw.tail;return!c||!l||r.y-r.terrainY>=yw.clear||r.crashed||n.age<=yw.age||(r.faceShotIntensity=Math.min(1,r.faceShotIntensity+t*3.8),n.frontDist<o+yw.buried||n.engulfed)?!1:(n.engulfed=!0,!0)}var Ow=8,kw=.55,Aw=.45,jw=2.15,Mw=.35,Nw={x:4.8,y:2.6,z:5.2,fullSpeedMs:6},Pw=.15,Fw={afterS:2.35,belowMs:2.2},Iw=new N,Lw=new Nt;function Rw(e,t,n,r,i){let a=e.state;a.crashed=!0,a.crashTimer=0,a.crashReason=t,a.lastLandingQuality=`wipeout`,a.lastTrickText=`wipeout|${t}`,a.lastTrickTime=i,a.faceShotIntensity=.72,a.camShake=1,a.vx*=kw,a.vz*=kw,a.vy=0;let o=e.pool.emit(`crash`);o.x=a.x,o.y=n,o.z=a.z,o.impact=Math.max(Ow,r),o.reason=t}function zw(e,t){let n=e.state;n.crashTimer+=t;let r=KC*n.normal.y*Aw;n.vx+=n.normal.x*r*t,n.vz+=n.normal.z*r*t;let i=Math.exp(-t*jw);n.vx*=i,n.vz*=i,n.x+=n.vx*t,n.z+=n.vz*t;let a=e.terrainData.sampleHeight(n.x,n.z);n.y=a+Mw,n.speed=XC(n.vx,n.vz);let o=Math.min(1,n.speed/Nw.fullSpeedMs);if(Lw.set(t*Nw.x*o,t*Nw.y*o,t*Nw.z*o),n.quat.multiply(Iw.setFromEuler(Lw)),n.sprayRate=o*1.4,o>Pw){let t=e.pool.emit(`crashTrail`);t.x=n.x,t.y=a,t.z=n.z,t.speed=n.speed}n.crashTimer>Fw.afterS&&n.speed<Fw.belowMs&&e.standUpHere()}var Bw=7.2,Vw=new d,Hw=new N;function Uw(e,t){let n=Math.sin(e),r=-Math.cos(e),i=n*t.x+r*t.z,a=n-i*t.x,o=-i*t.y,s=r-i*t.z,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c;let l=o*t.z-s*t.y,u=s*t.x-a*t.z,d=a*t.y-o*t.x,f=1/Math.sqrt(l*l+u*u+d*d);l*=f,u*=f,d*=f;let p=Vw.elements;p[0]=l,p[1]=u,p[2]=d,p[4]=u*s-d*o,p[5]=d*a-l*s,p[6]=l*o-u*a,p[8]=-a,p[9]=-o,p[10]=-s}function Ww(e,t=0){let n=e.state;Uw(n.yaw,e._smoothNormal),e.landingBlend>.001&&t>0?(Hw.setFromRotationMatrix(Vw),e.landingBlend=Math.max(0,e.landingBlend-t*Bw),n.quat.copy(e.landingFromQuat).slerp(Hw,1-e.landingBlend*e.landingBlend)):n.quat.setFromRotationMatrix(Vw)}var Gw={groomed:{glide:.032,side:.17,edge:1,carve:1.5,stop:1,plow:.42,soak:0,pole:1.04},packed:{glide:.038,side:.19,edge:.95,carve:1.42,stop:.94,plow:.4,soak:0,pole:1.04},corn:{glide:.046,side:.22,edge:.88,carve:1.28,stop:.88,plow:.42,soak:4e-4,pole:1},crust:{glide:.032,side:.15,edge:.68,carve:.9,stop:.64,plow:.3,soak:0,pole:.96},ice:{glide:.02,side:.08,edge:.42,carve:.56,stop:.39,plow:.17,soak:0,pole:.6},powder:{glide:.06,side:.26,edge:.74,carve:1,stop:.84,plow:.5,soak:.0013,pole:.86},granite:{glide:.13,side:.3,edge:.3,carve:.4,stop:.42,plow:.3,soak:0,pole:.6}},Kw=e=>e===`packed`||e===`corn`||e===`groomed`,qw=180/Math.PI,Jw={impact:21.5,tilt:58,cross:68},Yw={impact:16.5,tilt:48,cross:54},Xw={impact:13,tilt:48,cross:54},Zw={impact:13,tilt:38,cross:42},Qw=8,$w={seconds:.42,heightM:.72,crossSpeedMs:11},eT={tilt:.65,impact:.72,cross:.72},tT={sketchy:.72,clean:.96,powder:.9},nT=9.5,rT=32,iT=.5,aT=3,oT=-.35,sT=Math.PI*1.65,cT=Math.PI*.85,lT=1.25,uT=.18,dT=new G,fT=new G,pT=new G,mT=new G,hT=new G,gT=e=>e===`powder`?Jw:Kw(e)?Yw:e===`crust`?Xw:Zw;function _T(e,t){let n=e.state;t.impact=Math.max(0,-(n.vx*dT.x+n.vy*dT.y+n.vz*dT.z)),fT.set(0,1,0).applyQuaternion(n.quat),pT.set(0,0,-1).applyQuaternion(n.quat),t.upAlign=fT.dot(dT),t.tiltDeg=Math.acos(QC(t.upAlign,-1,1))*qw,mT.set(n.vx,n.vy,n.vz).addScaledVector(dT,-(n.vx*dT.x+n.vy*dT.y+n.vz*dT.z)),t.planeSpeed=mT.length(),t.crossDeg=0,t.travelDot=1,t.planeSpeed<=aT||(mT.normalize(),hT.copy(pT).addScaledVector(dT,-pT.dot(dT)),hT.length()<=.1||(hT.normalize(),t.travelDot=hT.dot(mT),t.crossDeg=Math.acos(QC(Math.abs(t.travelDot),0,1))*qw))}function vT(e,t,n){return e.impact>t.impact?`impact:${e.impact.toFixed(0)}`:e.crossDeg>n?`edge:${e.crossDeg.toFixed(0)}`:e.upAlign<0?`inverted`:`over_rotated`}function yT(e,t,n,r){let i=e.state,a=e.suspension,o=r?tT.sketchy:n.id===`powder`?tT.powder:tT.clean;i.vx*=o,i.vz*=o,i.camShake=r?.85:Math.min(.55,t.impact*.04);let s=i.vx*dT.x+i.vy*dT.y+i.vz*dT.z;i.vx-=s*dT.x,i.vy-=s*dT.y,i.vz-=s*dT.z;let c=n.id===`powder`?.88:n.id===`ice`?1.12:1.02,l=i.edgeAngle>=0?1:-1;a.vel+=Math.min(4.4,(1.25+Math.min(3.3,t.impact*.36))*c),a.pitchVel-=Math.min(2.6,(.55+t.impact*.19)*c),a.rollVel+=r?l*Math.min(2.4,t.impact*.16):-l*Math.min(.45,t.impact*.03),e.scissorTarget=(r?.86:Math.min(.6,t.impact*.05))*l,n.id===`powder`&&(i.bowWave=Math.min(1,Math.max(i.bowWave,t.impact*.085))),i.faceShotIntensity=Math.min(.65,i.faceShotIntensity+(n.id===`powder`?Math.min(.38,t.impact*.03):.06))}function bT(e,t,n,r){let i=[t];n&&i.push(`switch`);let a=Math.round(Math.abs(e.airPitch)/sT),o=Math.round(Math.abs(e.airYaw)/cT)*180;return a>=1&&i.push(`flip_${e.airPitch>0?`back`:`front`}_${Math.min(a,2)}`),Math.abs(e.airRoll)>lT&&o>=360?i.push(`cork_${o}`):o>=180&&i.push(`spin_${o}`),e.grabDuration>uT&&i.push(`grab`),r&&!n&&i.push(`to_switch`),i.length===1&&i.push(`drop`),i.push(`air:${e.peakAirHeight.toFixed(1)}`),i.join(`|`)}var xT={impact:0,upAlign:1,tiltDeg:0,planeSpeed:0,crossDeg:0,travelDot:1};function ST(e,t,n,r){let i=e.state;i.y=t.y,i.grounded=!0,dT.set(t.nx,t.ny,t.nz),_T(e,xT);let a=xT,o=t.surface,s=gT(o.id),c=s.cross+(e.gear.isBoard?Qw:0),l=i.airTime>$w.seconds&&i.peakAirHeight>$w.heightM;if(a.tiltDeg>s.tilt||a.impact>s.impact||l&&a.crossDeg>c&&a.planeSpeed>$w.crossSpeedMs){Rw(e,vT(a,s,c),t.y,a.impact,n);return}let u=i.isSwitch,d=a.travelDot<oT;i.isSwitch=d;let f=a.tiltDeg>s.tilt*eT.tilt||a.impact>s.impact*eT.impact||a.crossDeg>c*eT.cross;i.lastLandingQuality=f?`sketchy`:`clean`,yT(e,a,o,f),t.slopeDeg>rT&&t.powder>iT&&a.impact>nT&&Tw(e),l&&(i.lastTrickText=bT(i,i.lastLandingQuality,u,d),i.lastTrickTime=n);let p=e.pool.emit(`land`);p.x=i.x,p.y=t.y,p.z=i.z,p.impact=a.impact,p.powder=o.id===`powder`,p.sketchy=f,i.angPitch=0,i.angYaw=0,i.angRoll=0,e.clampLookOffsets(e.camMode),e.landingFromQuat.copy(i.quat),e.landingBlend=1,Ww(e,r)}var CT=.045,wT=1.24,TT=.32,ET=.85,DT={spin:6.2,flip:5.4,cork:4.6},OT={spin:11.5,flip:10.2,cork:9.5},kT={spin:2.2,flip:3.2,cork:2.6},AT=.05,jT=1.25,MT=.25,NT=new N,PT=new Nt(0,0,0,`YXZ`),FT=new G;function IT(e,t){e.stanceMode=`AIR`,e.sideslip=0,e.washOut=0,e.carveLoadG=0,e.sprayRate=0,e.bowWave=Math.max(0,e.bowWave-t*6),e.polePlantL=Math.max(0,e.polePlantL-t*4.5),e.polePlantR=Math.max(0,e.polePlantR-t*4.5),e.skatePush=Math.max(0,e.skatePush-t*5),e.insideUnweight*=Math.exp(-t*4)}function LT(e,t,n,r,i,a){return Math.abs(t)>AT?QC(e+t*n*a,-r,r):e*Math.exp(-a*i)}function RT(e,t,n){let r=e.state,i=t.grab?wT:1;e.airPitchHoldMask&&t.fore<=.15&&(e.airPitchHoldMask=!1);let a=e.airPitchHoldMask&&t.fore>0?0:t.fore,o=QC(t.steer,-1.25,jT);r.angYaw=LT(r.angYaw,o,OT.spin*i,DT.spin*i,kT.spin,n),r.angPitch=LT(r.angPitch,-a,OT.flip*i,DT.flip*i,kT.flip,n),r.angRoll=LT(r.angRoll,t.cork,OT.cork*i,DT.cork*i,kT.cork,n),r.airYaw+=r.angYaw*n,r.airPitch+=r.angPitch*n,r.airRoll+=r.angRoll*n,PT.set(r.angPitch*n,-r.angYaw*n,-r.angRoll*n,`YXZ`),NT.setFromEuler(PT),r.quat.multiply(NT).normalize(),e.airBodyQuat.multiply(NT).normalize(),r.bodyQuat.copy(e.airBodyQuat),FT.set(0,0,-1).applyQuaternion(r.quat),XC(FT.x,FT.z)>MT&&(r.yaw=Math.atan2(FT.x,-FT.z))}function zT(e,t,n,r){let i=e.state;i.airTime+=r,IT(i,r),i.vy-=KC*r;let a=Math.exp(-r*CT);i.vx*=a,i.vz*=a,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r,i.speed=ZC(i.vx,i.vy,i.vz);let o=e.terrainData.sampleTerrainInto(i.x,i.z,e.airSample);i.terrainY=o.y,i.normal.set(o.nx,o.ny,o.nz),i.peakAirHeight=Math.max(i.peakAirHeight,i.y-o.y),t.grab&&(i.grabDuration+=r),i.crouch=ew(i.crouch,t.grab?ET:TT,9,r),RT(e,t,r),i.y<=o.y&&ST(e,o,n,r)}var BT=.55,VT=9,HT=9.8,UT=1.5,WT=1.35,GT=.55,KT={reach:9.5,behind:-2.2,ahead:3.5,panM:5.5,minClose:.12,repeatS:1.8,gapS:.14},qT=16;function JT(){return{trees:new Int32Array(qT).fill(-1),times:new Float64Array(qT),next:0,nextTime:0}}function YT(e){e.trees.fill(-1),e.times.fill(0),e.next=0,e.nextTime=0}function XT(e,t,n){for(let r=0;r<qT;r++)if(e.trees[r]===t&&n-e.times[r]<=KT.repeatS)return!0;return!1}function ZT(e,t,n,r,i,a,o){let s=e.state,c=e.whoosh;if(o<c.nextTime)return;let l=n.x-s.x,u=n.z-s.z,d=l*i+u*a;if(d<=KT.behind||d>=KT.ahead||XT(c,t,o))return;c.nextTime=o+KT.gapS,c.trees[c.next]=t,c.times[c.next]=o,c.next=(c.next+1)%qT;let f=s.yaw+e.lookYawOff,p=e.pool.emit(`treeWhoosh`);p.pan=QC((l*Math.cos(f)+u*Math.sin(f))/KT.panM,-1,1),p.closeness=QC(1-r/KT.reach,KT.minClose,1),p.speed=s.speed}function QT(e,t,n,r,i,a,o){let s=e.state,c=r/n,l=i/n;s.x=t.x+c*a,s.z=t.z+l*a;let u=s.vx*c+s.vz*l;return u<-10.5?(Rw(e,`struck:${t.kind}`,e.terrainData.sampleHeight(s.x,s.z),-u,o),!0):(u<0&&(s.vx-=c*u*WT,s.vz-=l*u*WT,s.camShake=Math.max(s.camShake,GT)),!1)}function $T(e,t){let n=e.state;if(n.crashed)return;let r=n.speed>VT,i=r?1/Math.max(.1,XC(n.vx,n.vz)):0,a=n.vx*i,o=n.vz*i,s=e.colliderGrid,c=e.colliders.treeShapes??null;s.seek(n.x,n.z);for(let i=s.next();i>=0;i=s.next()){let l=s.at(i),u=l.kind===`tree`,d=u&&c!==null&&i<c.count,f=d?c.radii[i]*c.radiusUnit:l.r,p=d?c.heights[i]*c.heightUnit:l.h,m=r&&u?HT:f+UT,h=n.x-l.x;if(Math.abs(h)>m)continue;let g=n.z-l.z;if(Math.abs(g)>m||n.y>l.y+p)continue;let _=XC(h,g),v=f+BT;if(_<v&&_>.001){if(QT(e,l,_,h,g,v,t))return;s.seek(n.x,n.z,i)}else r&&u&&_<KT.reach&&ZT(e,i,l,_,a,o,t)}}var eE=64,tE=class{constructor(e){this.queue=e,this.records=[],this.used=0;for(let e=0;e<eE;e++)this.records.push({type:``})}emit(e){this.queue.length===0&&(this.used=0),this.used===this.records.length&&this.records.push({type:``});let t=this.records[this.used++];return t.type=e,this.queue.push(t),t}},nE=12,rE=2.5,iE={isBoard:!1,sidecutM:17,leanLowRad:24*qC,leanHighRad:54*qC,rollRate:7,releaseRate:5,brakeRollRate:9.5,pivotLow:1.5,pivotHigh:.16,uprightCdA:.78,tuckCdA:.4,baseFriction:1,stopGrip:1,stopPivotRate:3.4,stopCrossRad:78*qC,canPlow:!0,tipPressure:.14,tailPressure:.2},aE={isBoard:!0,sidecutM:8,leanLowRad:26*qC,toeLeanRad:56*qC,heelLeanRad:46*qC,rollRate:6,releaseRate:4.2,brakeRollRate:8,pivotLow:2.1,pivotHigh:.24,uprightCdA:.86,tuckCdA:.62,baseFriction:1.08,stopGrip:.8,stopPivotRate:4.4,stopCrossRad:88*qC,canPlow:!1,tipPressure:.08,tailPressure:.12},oE=e=>e.isBoard?aE:iE;function sE(e,t){return e.isBoard?t===1?e.toeLeanRad:e.heelLeanRad:e.leanHighRad}function cE(e,t,n){let r=$C(n,rE,nE);return e.leanLowRad+(sE(e,t)-e.leanLowRad)*r}function lE(e,t,n){let r=$C(t,.2,.62)*QC(n,0,1);return nw(e.uprightCdA+(e.tuckCdA-e.uprightCdA)*r)}function uE(e,t,n){let r=t>=0?1-t*e.tipPressure:1-t*e.tailPressure;return e.sidecutM*r/n}var dE=.16,fE=.18;function pE(){return{nx:0,ny:1,nz:0,fx:0,fy:0,fz:-1,rx:1,ry:0,rz:0,gtx:0,gty:0,gtz:0,normalAccel:KC,slopeAccel:0,sinSlope:0,hasSlope:!1,gFwd:0,gLat:0,sinFall:0,cosFall:1,fallAngle:0,uphillSign:0}}function mE(e,t){e.nx=t.nx,e.ny=t.ny,e.nz=t.nz;let n=KC*t.ny;e.gtx=n*t.nx,e.gty=n*t.ny-KC,e.gtz=n*t.nz,e.normalAccel=Math.max(.5,n),e.slopeAccel=Math.sqrt(e.gtx*e.gtx+e.gty*e.gty+e.gtz*e.gtz),e.sinSlope=Math.min(1,e.slopeAccel/KC),e.hasSlope=e.slopeAccel>dE}function hE(e,t){let n=Math.sin(t),r=-Math.cos(t),i=n*e.nx+r*e.nz,a=n-i*e.nx,o=-i*e.ny,s=r-i*e.nz,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c,e.fx=a,e.fy=o,e.fz=s,e.rx=o*e.nz-s*e.ny,e.ry=s*e.nx-a*e.nz,e.rz=a*e.ny-o*e.nx,e.gFwd=e.gtx*a+e.gty*o+e.gtz*s,e.gLat=e.gtx*e.rx+e.gty*e.ry+e.gtz*e.rz,e.hasSlope?(e.fallAngle=Math.atan2(e.gLat,e.gFwd),e.sinFall=e.gLat/e.slopeAccel,e.cosFall=e.gFwd/e.slopeAccel):(e.fallAngle=0,e.sinFall=0,e.cosFall=1),e.uphillSign=Math.abs(e.gLat)>fE?-Math.sign(e.gLat):0}var gE=.04,_E=.1,vE=3*qC,yE=12*qC,bE=16*qC,xE=.85,SE=40*qC,CE=.12,wE=.6,TE=3,EE=46*qC,DE=16*qC,OE=7,kE=.38,AE=16,jE=3.8,ME=5,NE=.2,PE=.9,FE=36,IE=1.2,LE=6.5,RE=.46,zE=5.5,BE=22,VE=.5,HE=4,UE=.05,WE=.3,GE=2,KE=.8,qE=3,JE=8,YE=3,XE=2;function ZE(e,t,n){return Math.abs(n)>_E?e.brakeSide=Math.sign(n):e.brakeSide===0&&(e.brakeSide=t.uphillSign||Math.sign(e.state.edgeAngle)||1),e.brakeSide}function QE(e,t,n,r,i,a,o){let s=e.state;a?e.wasBraking||(e.plowLatched=t.canPlow&&i<OE&&n.sinSlope<kE):e.plowLatched=!1,Math.abs(r)>_E&&(e.plowLatched=!1),s.plow=ew(s.plow,+!!e.plowLatched,8,o)}function $E(e,t,n,r,i,a){let o=e.state;if(a&&!e.plowLatched)return ZE(e,n,r)*Math.min(YC,EE+n.sinSlope*DE);if(a)return 0;if(Math.abs(r)>gE)return r*cE(t,Math.sign(r),i);let s=n.hasSlope?-n.sinFall*Math.min(bE,n.sinSlope*xE):0,c=i>TE?-Math.sign(o.slipAngle)*SE*$C(Math.abs(o.slipAngle),CE,wE):0,l=Math.abs(c)>Math.abs(s)?c:s;return e.holdEdge=l/YC,l}function eD(e,t,n,r,i,a){let o=e.state,s=QC(r.steer,-1,1),c=r.brake>0;c||(e.brakeSide=0),QE(e,t,n,s,i,c,a),e.holdEdge=0;let l=$E(e,t,n,s,i,c)/YC,u=o.edgeAngle;o.edgeAngle=ew(u,l,c?t.brakeRollRate:Math.abs(l)<Math.abs(u)?t.releaseRate:t.rollRate+Math.min(2.4,i*.1),a),u*o.edgeAngle<0&&i>ME&&(e.rebound=Math.min(1,i/AE)),e.rebound=Math.max(0,e.rebound-a*jE),o.edgeDeg=o.edgeAngle*64;let d=Math.abs(o.edgeAngle)>=.08;o.uphillEdge=!n.hasSlope||!d?0:Math.sign(o.edgeAngle)===n.uphillSign?1:-1,o.boardEdge=t.isBoard&&d?Math.sign(o.edgeAngle)*1:0,e.wasBraking=c}function tD(e,t,n,r,i){let a=e.state,o=a.edgeAngle-e.holdEdge,s=Math.abs(o)*YC;if(s<vE)return a.carveRadiusM=0,e.washTarget=0,0;let c=$C(s,vE,yE)/(uE(t,a.foreAft,e.gear.turn)*Math.cos(s)),l=Math.max(1,i*i),u=n.normalAccel*Math.tan(s),d=Math.min(c,u/l),f=n.normalAccel*r.carve*e.gear.grip*(1-e.rebound*.25),p=d*l;return e.washTarget=p>f&&i>5?QC((p-f)/Math.max(3.5,f),0,1):0,p>f&&(d=f/l),d*=1-$C(Math.abs(a.slipAngle),NE,PE)*.6,a.carveRadiusM=d>1e-4?1/d:0,d*Math.sign(o)}function nD(e,t,n,r,i){let a=e.state;if(r.brake<=0||e.plowLatched||i<=KE)return 0;let o=e.brakeSide||1,s=QC(-o*a.slipAngle/t.stopCrossRad,0,1),c=o*t.stopPivotRate*(1-s*s),l=n.hasSlope?QC(tw(n.fallAngle+o*Math.PI/2)*XE,-1,1)*t.stopPivotRate:0,u=1-$C(i,YE,JE);return(c+(l-c)*u)*Math.min(1,i/qE)}function rD(e,t,n,r){let i=e.state;if(!t.hasSlope||n.brake>0||e.switchSpin.left>UE)return 0;let a=1-$C(Math.abs(i.edgeAngle),.12,.52),o=$C(i.slopeDeg,zE,BE),s=$C(r,VE,HE);return(i.isSwitch?-t.sinFall:t.sinFall)*t.sinSlope*a*o*s*RE}function iD(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=e.vy*t.nz-e.vz*t.ny,o=e.vz*t.nx-e.vx*t.nz,s=e.vx*t.ny-e.vy*t.nx;e.vx=e.vx*r+a*i,e.vy=e.vy*r+o*i,e.vz=e.vz*r+s*i}function aD(e,t,n,r,i,a,o){let s=e.state,c=s.vx*n.fx+s.vy*n.fy+s.vz*n.fz,l=s.isSwitch?0:$C(-c,WE,GE),u=QC(c,-36,FE)*tD(e,t,n,i,a)*(1-l);e.carveAccel=Math.abs(c*u),iD(s,n,u*o);let d=QC(r.steer,-1,1),f=Math.max(l,1-$C(a,IE,LE)),p=e.switchSpin.left>UE?0:d*(t.pivotHigh+(t.pivotLow-t.pivotHigh)*f);s.yaw+=(u+p+nD(e,t,n,r,a)+rD(e,n,r,a))*o,hE(n,s.yaw),oD(e,n,o)}function oD(e,t,n){let r=e.state,i=Math.sqrt(t.normalAccel*t.normalAccel+e.carveAccel*e.carveAccel);r.carveLoadG=ew(r.carveLoadG,QC(i/KC,.65,2.8),8,n)}var sD={impulse:1.8,seconds:.28,cooldown:.44,capMs:8},cD={impulse:1.28,seconds:.22,cooldown:.21,capMs:7.4},lD={impulse:.85,seconds:.3,cooldown:.62,capMs:2.8},uD=2.25,dD=7.6,fD=5,pD=.14,mD={min:.14,max:1.05,bonus:1.15},hD=.16,gD=.032,_D=9.4,vD=.24,yD=2.2,bD=.08,xD=.78,SD=-.044,CD=-.022,wD={speedMs:1.4,maxAccel:5,margin:.7},TD={side:.44,ahead:.46,singleSide:.48,singleAhead:.52};function ED(){return{timer:0,seconds:.28,impulse:0,side:0,cooldown:0,lastHand:0,lastTime:-99,prevQ:!1,prevE:!1,prevF:!1,prevAuto:!1,prevSin:0,active:!1}}function DD(e){e.timer=0,e.impulse=0,e.side=0,e.cooldown=0,e.lastHand=0,e.lastTime=-99,e.prevQ=!1,e.prevE=!1,e.prevF=!1,e.prevAuto=!1,e.prevSin=0,e.active=!1}function OD(e,t,n,r,i,a,o){let s=e.state,c=s.x+t.rx*n+t.fx*r,l=s.z+t.rz*n+t.fz*r,u=e.pool.emit(`polePlant`);u.side=i,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=a,u.powder=o}function kD(e,t,n,r,i){let a=e.state;a.poleStrokePulse=1,n===0?(a.polePlantL=Math.max(a.polePlantL,.95),a.polePlantR=Math.max(a.polePlantR,.95),a.skatePush=Math.max(a.skatePush,.85),OD(e,t,-TD.side,TD.ahead,-.42,.56*r,i),OD(e,t,TD.side,TD.ahead,.42,.56*r,i)):(n<0?a.polePlantL=1:a.polePlantR=1,OD(e,t,n*TD.singleSide,TD.singleAhead,n*.72,.62*r,i))}function AD(e,t,n,r=1){let i=e.state;if(!i.grounded||i.crashed)return!1;let a=e.poling,o=e.gear.isBoard,s=o?lD:t===0?sD:cD;if(a.cooldown>0&&(t===0||o)||t!==0&&a.cooldown>hD&&a.lastHand===t)return!1;let c=e.terrainData.sampleTerrainInto(i.x,i.z,e.strokeSample),l=e.strokeFrame;mE(l,c),hE(l,i.yaw);let u=i.isSwitch?-1:1,d=(i.vx*l.fx+i.vy*l.fy+i.vz*l.fz)*u;if(d>=s.capMs)return!1;let f=Gw[c.surface.id],p=QC(1-Math.max(0,d)/s.capMs,bD,1),m=n-a.lastTime,h=t!==0&&a.lastHand!==0&&a.lastHand!==t&&m>mD.min&&m<mD.max;return a.impulse=s.impulse*f.pole*(h?mD.bonus:1)*r*p**+xD,a.seconds=s.seconds,a.timer=s.seconds,a.side=o?0:t,a.cooldown=s.cooldown,a.lastHand=t,a.lastTime=n,o||kD(e,l,t,r,c.surface.id===`powder`),!0}function jD(e,t,n,r){let i=e.poling,a=t.poleL&&!i.prevQ,o=t.poleR&&!i.prevE,s=t.poleF&&!i.prevF;i.prevQ=t.poleL,i.prevE=t.poleR,i.prevF=t.poleF,e.gear.isBoard||t.brake>0||t.jump||(s||t.poleF&&i.cooldown<=0&&n<7.8?AD(e,0,r,1.06):a||t.poleL&&!t.poleR&&i.cooldown<=0&&n<7.2?AD(e,-1,r,1):(o||t.poleR&&!t.poleL&&i.cooldown<=0&&n<7.2)&&AD(e,1,r,1))}function MD(e,t,n,r,i,a){let o=e.state,s=e.poling,c=(o.vx*t.fx+o.vy*t.fy+o.vz*t.fz)*(o.isSwitch?-1:1),l=e.gear.isBoard?lD.capMs:t.gFwd<uD?dD:fD,u=n.fore>pD&&n.brake<=0&&!n.jump&&c<l;if(u){o.skatePush=Math.min(1,o.skatePush+a*5.8),s.prevAuto||(o.skatePhase=.18,AD(e,0,i,.96*n.fore)),o.skatePhase+=a*(_D+Math.min(yD,r*vD));let t=Math.sin(o.skatePhase);s.prevSin<=0&&t>0&&s.cooldown<=0&&AD(e,0,i,.96*n.fore),s.prevSin=t}else s.timer>0&&s.side===0?(o.skatePush=Math.min(1,o.skatePush+a*6.5),o.skatePhase+=a*10.2,s.prevSin=Math.sin(o.skatePhase)):(o.skatePush=Math.max(0,o.skatePush-a*4.8),s.prevSin=0);return s.prevAuto=u,u}function ND(e,t){let n=e.isSwitch?-1:1,r=-t.gFwd*n;if(r<=0)return 0;let i=(e.vx*t.fx+e.vy*t.fy+e.vz*t.fz)*n;if(i>=wD.speedMs)return 0;let a=1-Math.max(0,i)/wD.speedMs;return n*Math.min(wD.maxAccel,r+wD.margin)*a}function PD(e,t,n,r,i,a){let o=e.state,s=e.poling;s.cooldown>0&&(s.cooldown=Math.max(0,s.cooldown-a)),o.poleStrokePulse=Math.max(0,o.poleStrokePulse-a*2.8),jD(e,n,r,i);let c=MD(e,t,n,r,i,a),l=0,u=0;if(s.timer>0){let e=1-s.timer/Math.max(.05,s.seconds),t=Math.sin(e*Math.PI)*(Math.PI/2);l=(o.isSwitch?-1:1)*(s.impulse/Math.max(.05,s.seconds))*t,s.side!==0&&(o.yaw-=s.side*gD*(t/Math.max(.05,s.seconds))*a),u=(s.side===0?SD:CD)*Math.sin(e*Math.PI),s.timer=Math.max(0,s.timer-a)}return e.suspension.poleBob=ew(e.suspension.poleBob,u,18,a),s.active=c||s.timer>0,c&&!e.gear.isBoard?l+ND(o,t):l}var FD=11.5,ID=2.5,LD={base:18,perRate:16},RD={rate:.16,speed:2.8},zD=.35,BD={min:.14,max:6},VD={slopeDeg:27,spray:.4,speed:5,base:4.5,perSpray:5,span:16},HD={slopeDeg:32,powder:.5,spray:1.45,speed:13},UD={spray:1.35,speed:13.5,limit:.55,gain:.42};function WD(e){return e.fxSeed=Math.imul(e.fxSeed,1664525)+1013904223>>>0,e.fxSeed/4294967296}function GD(e,t,n){let r=e.state,i=Math.abs(Math.sin(r.slipAngle));r.sprayRate=QC(r.speed*(i*1.45+Math.abs(r.edgeAngle)*.55+r.sideslip*.65+(t.brake>0?1.15:0))/FD*r.surface.sprayMult,0,ID);let a=0;return r.surface.id===`powder`?a=QC(QC((r.speed-4.8)/13,0,1)*(.44+.5*Math.abs(r.edgeAngle)+.52*i+Math.max(0,r.foreAft)*.25),0,1):n&&t.brake>0&&r.speed>7&&(a=QC((r.speed-7)/18,0,.35)),a}function KD(e,t,n){let r=e.state,i=r.slopeDeg>VD.slopeDeg&&r.surface.id===`powder`&&r.sprayRate>VD.spray&&r.speed>VD.speed,a=XC(t.gx,t.gz);if(!i||a<=.15){i||(e.sluffAccum=0);return}if(e.sluffAccum+=n*(VD.base+r.sprayRate*VD.perSpray*Math.min(1.5,(r.slopeDeg-24)/VD.span)),e.sluffAccum<1)return;e.sluffAccum=Math.min(2,e.sluffAccum-1);let o=-t.gx/a,s=-t.gz/a,c=(WD(e)-.5)*2.2,l=.8+WD(e)*1.4,u=r.x-s*c+o*l,d=r.z+o*c+s*l,f=e.pool.emit(`sluffStream`);f.x=u,f.y=e.terrainData.sampleHeight(u,d)+.08,f.z=d,f.dirX=o,f.dirZ=s,f.slopeDeg=r.slopeDeg,f.strength=QC((r.slopeDeg-26)/18+r.sprayRate*.35,.25,1)}function qD(e,t,n){let r=e.state;if(r.sprayRate<=RD.rate||r.speed<=RD.speed){e.sprayAccum=0;return}if(e.sprayAccum+=n*(LD.base+r.sprayRate*LD.perRate),e.sprayAccum<1)return;e.sprayAccum=Math.min(2,e.sprayAccum-1);let i=Math.cos(r.yaw),a=Math.sin(r.yaw),o=r.edgeAngle>=0?-1:1,s=1.8+r.sprayRate*2.6,c=e.pool.emit(`spray`);c.x=r.x+i*o*.35-Math.sin(r.yaw)*.45,c.y=r.y+.08,c.z=r.z+a*o*.35+Math.cos(r.yaw)*.45,c.vx=r.vx*.28+i*o*s,c.vy=.72+r.sprayRate*1.05,c.vz=r.vz*.28+a*o*s,c.rate=r.sprayRate,c.sluff=r.sluffTrigger>.3,c.slopeX=-t.gx,c.slopeZ=-t.gz}function JD(){return{left:[[0,0],[0,0]],right:[[0,0],[0,0]]}}var YD=(e,t)=>t===e[0]?e[1]:e[0];function XD(e,t){let n=e.state,r=n.surface;if(r.sinkDepth<=.01||n.speed<=zD)return;let i=e.gear.trackSep,a=Math.cos(n.yaw),o=Math.sin(n.yaw),s=n.x-a*i,c=n.z-o*i,l=n.x+a*i,u=n.z+o*i,d=e.trackBuffers;if(!n.prevLeftSki||!n.prevRightSki){n.prevLeftSki=d.left[0],n.prevRightSki=d.right[0],n.prevLeftSki[0]=s,n.prevLeftSki[1]=c,n.prevRightSki[0]=l,n.prevRightSki[1]=u;return}let f=XC(s-n.prevLeftSki[0],c-n.prevLeftSki[1]);if(f<=BD.min||f>=BD.max)return;let p=Math.abs(Math.sin(n.slipAngle)),m=t.brake>0,h=QC(r.sinkDepth*3.15*(.48+.52*Math.min(1,n.speed/12)+Math.abs(n.edgeAngle)*.32),.14,.94),g=YD(d.left,n.prevLeftSki),_=YD(d.right,n.prevRightSki);g[0]=s,g[1]=c,_[0]=l,_[1]=u;let v=e.pool.emit(`track`);v.lA=n.prevLeftSki,v.lB=g,v.rA=n.prevRightSki,v.rB=_,v.radius=(.088+p*.036+(m?.068:0))*e.gear.trackWidth,v.depth=h,v.berm=QC(h*(.62+p*.68+(m?.5:0)),.18,.96),v.skew=Math.sign(n.edgeAngle||n.slipAngle||1)*Math.min(1,Math.abs(n.slipAngle)*1.6),v.iceGlint=r.id===`powder`?.45:.88,n.prevLeftSki=g,n.prevRightSki=_}function ZD(e,t,n,r,i){let a=e.state;a.bowWave=ew(a.bowWave,GD(e,n,r),6.5,i),a.sprayRate>UD.spray&&a.surface.id===`powder`&&a.speed>UD.speed&&(a.faceShotIntensity=Math.min(UD.limit,a.faceShotIntensity+i*(a.sprayRate-1.25)*UD.gain)),a.slopeDeg>33&&a.sprayRate>.52&&a.surface.id===`powder`&&(a.sluffTrigger=Math.min(1,a.sluffTrigger+i*1.25)),KD(e,t,i),a.slopeDeg>HD.slopeDeg&&t.powder>HD.powder&&a.sprayRate>HD.spray&&a.speed>HD.speed&&ww(e,i),XD(e,n),qD(e,t,i)}var QD=.42,$D=.55,eO=.1,tO=.8,nO=.4,rO=.75,iO=.1,aO=.42,oO=.6,sO=9,cO=.34,lO=.28,uO=2,dO=.5,fO=.18,pO=.45,mO=6.5,hO=-5.8,gO=2.2,_O=2.4,vO=1.8,yO=.05,bO=.12,xO=.55,SO=10,CO=4.2,wO=7;function TO(e,t){let n=e.vx*t.nx+e.vy*t.ny+e.vz*t.nz;e.vx-=n*t.nx,e.vy-=n*t.ny,e.vz-=n*t.nz}function EO(e,t,n,r){let i=e.state;e.switchSpin.left>yO||r<=_O||(i.isSwitch&&t>gO?i.isSwitch=!1:!i.isSwitch&&t<hO&&Math.abs(n)<vO&&(i.isSwitch=!0))}function DO(e,t,n,r,i){let a=e.state,o=Math.sign(Math.abs(i)>eO?i:t.gLat),s=Math.max(0,-a.edgeAngle*o)*YC;e.edgeBite=s;let c=Math.sin(Math.min(s,Math.PI/2))**+tO,l=1+Math.min($D,Math.max(0,a.carveLoadG-1)*QD),u=n.side+n.edge*c*e.gear.grip;if(r.brake>0&&!e.plowLatched){let t=n.stop*e.gear.grip*e.model.stopGrip*(nO+rO*c);u=Math.max(u,t)}return t.normalAccel*l*u*(1-e.rebound*.25)}function OO(e,t,n,r){let i=e.state,a=i.surface.id===`powder`,o=a?e.gear.float:1,s=n.glide*e.gear.glide*e.model.baseFriction/o;if(a){let e=QC(r/sO,0,1);s*=1+cO*(1-e)-Math.max(0,-i.foreAft)*lO}s*=1+dO*Math.exp(-r/uO);let c=1+Math.max(0,i.carveLoadG-1)*QD,l=n.soak/o*r*r*(1-Math.max(0,-i.foreAft)*.35),u=i.plow*n.plow*t.normalAccel*(.6+.4*Math.min(1,r/wO));return s*t.normalAccel*c+l+u+e.carveAccel*iO}function kO(e,t,n){let r=e.state;if(r.surface.id!==`powder`||r.isSwitch||r.foreAft<=xO||r.pitchContact<=bO||t<=SO)return 0;let i=Math.min(1,(r.pitchContact-bO)*3)*(r.foreAft-.45);return r.faceShotIntensity=Math.min(.42,r.faceShotIntensity+i*n*.55),r.camShake=Math.max(r.camShake,i*.3),i*CO}function AO(e,t,n,r){let i=e.state;i.washOut=ew(i.washOut,e.washTarget,10,r);let a=Math.max(0,Math.abs(t)-.65)/5.5;i.sideslip=ew(i.sideslip,QC(a*(.5+.5*Math.sin(Math.abs(n))),0,1),8,r)}function jO(e,t,n,r){(e.surface.id===`ice`||e.surface.id===`crust`)&&(Math.abs(e.rollContact)>.32&&Math.abs(t)>.42&&n>10||e.washOut>.25||Math.abs(r)>3.5)&&(e.camShake=Math.max(e.camShake,Math.min(.45,.16+e.washOut*.3)))}function MO(e,t,n,r,i,a){let o=e.state;o.vx+=(t.gtx+t.fx*i)*a,o.vy+=(t.gty+t.fy*i)*a,o.vz+=(t.gtz+t.fz*i)*a,TO(o,t);let s=o.vx*t.fx+o.vy*t.fy+o.vz*t.fz,c=o.vx*t.rx+o.vy*t.ry+o.vz*t.rz,l=XC(s,c);EO(e,s,c,l),o.slipAngle=l>.55?Math.atan2(c,Math.max(.28,Math.abs(s))):0;let u=DO(e,t,r,n,c);c-=Math.sign(c)*Math.min(Math.abs(c),u*a),jO(o,o.slipAngle,l,c),AO(e,c,o.slipAngle,a);let d=1-Math.min(1,Math.abs(o.slipAngle)/oO),f=n.brake>0&&!e.plowLatched?t.normalAccel*r.stop*e.gear.grip*e.model.stopGrip*aO*d:0,p=OO(e,t,r,l)+f+kO(e,l,a);s-=Math.sign(s)*Math.min(Math.abs(s),p*a);let m=Math.max(0,1-lE(e.model,o.crouch,o.foreAft)*l*a);s*=m,c*=m,XC(s,c)<(n.brake>0?pO:fO)&&!e.poling.active&&Math.abs(t.gFwd)<p+(n.brake>0?u:0)&&(s=0),o.slopeDeg<mO&&Math.abs(c)<.08&&Math.abs(t.gLat)<u*.9&&(c=0),o.vx=t.fx*s+t.rx*c,o.vy=t.fy*s+t.ry*c,o.vz=t.fz*s+t.rz*c,o.speed=XC(s,c),e.cleanCarve=(1-$C(Math.abs(o.slipAngle),.18,.72))*$C(Math.abs(o.edgeAngle),.1,.42)}var NO=7.5,PO=1.6,FO=1.2,IO=.35,LO=.24,RO=4.8,zO=[1.8,5.6],BO=1.1,VO=.14,HO=13,UO=15,WO=.04,GO=1.4,KO=1.65,qO=.85,JO=6,YO=18,XO=.35,ZO=.8,QO=.9,$O=.035,ek=.35;function tk(e,t,n){let r=e.state;if(e.kickerCooldown>0||r.speed<=NO)return null;let i=e.kickers;for(let e=0;e<i.length;e++){let a=i[e],o=t-a.x;if(Math.abs(o)>a.radius)continue;let s=n-a.z;if(Math.abs(s)>a.radius)continue;let c=o*a.fwdX+s*a.fwdZ,l=Math.abs(s*a.fwdX-o*a.fwdZ),u=(r.vx*a.fwdX+r.vz*a.fwdZ)/Math.max(.1,XC(r.vx,r.vz));if(c>FO&&c<a.radius&&l<a.width&&u>IO)return a}return null}function nk(e,t,n,r,i){let a=1/(ZC(t,n,r)||1);e.vx+=t*a*i,e.vy+=n*a*i,e.vz+=r*a*i}function rk(e,t){let n=e.state,r=e.pool.emit(`pop`);r.x=n.x,r.y=n.y,r.z=n.z,r.charge=t}function ik(e,t,n,r){let i=e.state;e.kickerCooldown=PO;let a=Math.min(RO,i.speed*(n.rampSlope||LO)),o=i.popCharge*BO*e.gear.pop;nk(i,t.nx*.55,t.ny*.78+.22,t.nz*.55,QC(a+o,zO[0],zO[1])),i.angYaw=r.steer*1.3,i.angPitch=r.fore<-.2?r.fore*1.4:0,rk(e,Math.max(.6,i.popCharge))}function ak(e,t,n){let r=e.state,i=r.surface.id,a=i===`powder`?ZO:i===`corn`?QO:1,o=QC((r.speed-JO)/YO,0,1)*XO*r.popCharge,s=((GO+KO*r.popCharge**+qO)*a+o)*e.gear.pop;nk(r,t.nx*.82,t.ny*.82+.18,t.nz*.82,s),r.angYaw=n.steer*(1.1+1.9*r.popCharge),r.angPitch=n.fore<-.2?n.fore*(1.2+1.8*r.popCharge):0,rk(e,r.popCharge),e.suspension.vel=Math.min(0,e.suspension.vel)-ek}function ok(e,t){let n=e.state;n.grounded=!1,n.stanceMode=`AIR`,n.airTime=0,n.launchY=n.y,n.peakAirHeight=0,n.airPitch=0,n.airYaw=0,n.airRoll=0,n.angPitch=0,n.angYaw=0,n.angRoll=0,n.grabDuration=0,n.prevLeftSki=null,n.prevRightSki=null,e.poling.timer=0,e.airBodyQuat.setFromAxisAngle(e.upAxis,-n.yaw),n.bodyQuat.copy(e.airBodyQuat),e.airPitchHoldMask=t.fore>.2,e.landingBlend=0}function sk(e,t,n,r,i,a,o){let s=e.state,c=tk(e,r,i),l=!n.jump&&e.prevJumpHeld&&s.popCharge>WO,u=s.y+s.vy*o,d=u-a>VO&&XC(s.vx,s.vz)>HO&&s.slopeDeg>UO;return!l&&!d&&!c?!1:(ok(e,n),c?ik(e,t,c,n):l?ak(e,t,n):s.angYaw=n.steer*.55,s.popCharge=0,s.x=r,s.z=i,s.y=Math.max(u,a+$O),!0)}var ck=180/Math.PI,lk=2.2,uk={jump:.92,pole:.24,tuck:.62,brake:.36,rest:.12,landShare:.36},dk={maxSpeed:1.3,minDelta:.0045,gap:.52,scale:75},fk={minSpeed:4,gap:.44,maxSkate:.25,minEdge:.28,reachSide:.56,reachAhead:.65},pk={from:.8,to:4.8,steer:.15,rate:11.5,decay:12,mask:.25},mk={tip:.96,tail:.86,side:.28,minSpeed:10},hk=.2;function gk(e,t,n){let r=e.state;r.foreAft=ew(r.foreAft,t.fore,8,n),t.jump&&(r.popCharge=Math.min(1,r.popCharge+n*lk));let i=uk.rest;t.jump?i=uk.jump:e.poling.active?i=uk.pole:t.fore>hk?i=uk.tuck:t.brake>0&&(i=uk.brake);let a=Math.max(i,r.landImpact*uk.landShare),o=a<r.crouch&&(e.suspension.vel>.05||r.landImpact>.14);r.crouch=ew(r.crouch,a,o?2.2:11,n)}function _k(e,t,n){let r=e.state;e.creakCooldown>0&&(e.creakCooldown=Math.max(0,e.creakCooldown-n));let i=Math.abs(r.crouch-e.prevCrouch);t<dk.maxSpeed&&i>dk.minDelta&&e.creakCooldown<=0&&(e.pool.emit(`bootCreak`).strength=Math.min(1,i*dk.scale),e.creakCooldown=dk.gap),e.prevCrouch=r.crouch}function vk(e,t,n,r,i){let a=e.state;a.polePlantL=Math.max(0,a.polePlantL-i*3),a.polePlantR=Math.max(0,a.polePlantR-i*3),e.plantCooldown>0&&(e.plantCooldown=Math.max(0,e.plantCooldown-i));let o=QC(n.steer,-1,1);if(Math.abs(a.edgeAngle)<.08&&Math.abs(o)<.1&&(e.plantSide=0),e.gear.isBoard||r<=fk.minSpeed||n.brake>0||a.skatePush>=fk.maxSkate||e.poling.timer>0||Math.abs(o)<=fk.minEdge)return;let s=Math.sign(o);if(s===e.plantSide||e.plantCooldown>0)return;s>0?a.polePlantR=1:a.polePlantL=1,e.plantSide=s,e.plantCooldown=fk.gap;let c=a.x+t.rx*s*fk.reachSide+t.fx*fk.reachAhead,l=a.z+t.rz*s*fk.reachSide+t.fz*fk.reachAhead,u=e.pool.emit(`polePlant`);u.side=s,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=Math.min(1,.45+r/22),u.powder=a.surface.id===`powder`}function yk(e,t,n,r){let i=e.state,a=Math.min(1,Math.abs(i.edgeAngle));i.turnLead=ew(i.turnLead,Math.sign(i.edgeAngle)*a,7.5,r),i.insideUnweight=ew(i.insideUnweight,QC(i.edgeAngle*Math.min(1,.25+n/12),-1,1),10,r),e.scissorTarget*=Math.exp(-r*2.6),i.scissorSpread=ew(i.scissorSpread,e.scissorTarget,14,r);let o=1-$C(n,pk.from,pk.to);o>pk.mask&&Math.abs(t.steer)>pk.steer?(e.stepPhase+=r*pk.rate,i.stepBounce=Math.abs(Math.sin(e.stepPhase))*o):i.stepBounce*=Math.exp(-r*pk.decay)}function bk(e,t){let n=e.state;if(n.pitchContact=0,n.rollContact=0,t<=mk.minSpeed)return;let r=n.surface.id,i=Math.sin(n.yaw),a=-Math.cos(n.yaw);if(r===`powder`&&n.foreAft>.5)n.pitchContact=(e.terrainData.sampleHeight(n.x+i*mk.tip,n.z+a*mk.tip)-e.terrainData.sampleHeight(n.x-i*mk.tail,n.z-a*mk.tail))/(mk.tip+mk.tail);else if(r===`ice`||r===`crust`){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);n.rollContact=(e.terrainData.sampleHeight(n.x+t*mk.side,n.z+r*mk.side)-e.terrainData.sampleHeight(n.x-t*mk.side,n.z-r*mk.side))/(2*mk.side)}}function xk(e,t,n){let r=e.state;if(e.poling.active)return`POLE`;if(n.brake>0)return r.speed>1.2?`SKID`:`HOLD`;let i=r.isSwitch?-t.cosFall:t.cosFall;return t.hasSlope&&r.slopeDeg>3.5&&i<-.25&&r.speed>.6?`UPHILL`:r.washOut>.28||r.sideslip>.26&&e.edgeBite<.35?`SLIP`:e.cleanCarve>.32&&Math.abs(r.edgeAngle)>.26&&r.speed>4?`CARVE`:Math.abs(r.slipAngle)>.34&&r.speed>3.5?`SKID`:r.slopeDeg<4.5&&r.speed<.8?`FLAT`:`GLIDE`}function Sk(e,t,n,r,i){let a=e.state,o=e.frame,s=oE(e.gear);e.model=s,mE(o,n),hE(o,a.yaw),a.fallAngleDeg=o.fallAngle*ck;let c=ZC(a.vx,a.vy,a.vz);bk(e,c);let l=PD(e,o,t,c,r,i);gk(e,t,i),_k(e,c,i),eD(e,s,o,t,c,i),yk(e,t,c,i),vk(e,o,t,c,i);let u=Gw[n.surface.id];aD(e,s,o,t,u,c,i),MO(e,o,t,u,l,i),a.stanceMode=xk(e,o,t);let d=a.x+a.vx*i,f=a.z+a.vz*i,p=e.terrainData.sampleHeight(d,f);sk(e,o,t,d,f,p,i)||(a.x=d,a.z=f,a.y=p,ZD(e,n,t,Kw(n.surface.id),i),Ww(e,i))}var Ck={yaw:82*qC,minPitch:-38*qC,maxPitch:46*qC},wk={yaw:58*qC,minPitch:-42*qC,maxPitch:42*qC},Tk=118*qC,Ek=72*qC;function Dk(e,t){let n=t===`chesty`?wk:Ck,r=t!==`chesty`&&e.isSwitch&&e.grounded?Tk:n.yaw;return{maxYaw:e.grounded?r:Math.min(r,Ek),minPitch:n.minPitch,maxPitch:n.maxPitch}}function Ok(e,t){let n=Dk(e.state,t);e.lookYawOff=QC(tw(e.lookYawOff),-n.maxYaw,n.maxYaw),e.lookPitchOff=QC(e.lookPitchOff,n.minPitch,n.maxPitch)}function kk(e,t,n){if(e.state.crashed)return;let r=Dk(e.state,e.camMode);e.lookYawOff=QC(e.lookYawOff+t,-r.maxYaw,r.maxYaw),e.lookPitchOff=QC(e.lookPitchOff+n,r.minPitch,r.maxPitch)}var Ak=1.35,jk=6.2,Mk=9.5,Nk=.005,Pk=.5;function Fk(){return{steer:0,fore:0,cork:0,brake:0,jump:!1,grab:!1,poleL:!1,poleR:!1,poleF:!1}}var Ik=(e,t,n)=>e.has(t)||e.has(n)?1:0;function Lk(e,t){let n=Ik(e.keys,`KeyD`,`ArrowRight`)-Ik(e.keys,`KeyA`,`ArrowLeft`);return e.smoothCarve?(e.smoothKeySteer=ew(e.smoothKeySteer,n,n===0?Mk:jk,t),n===0&&Math.abs(e.smoothKeySteer)<Nk&&(e.smoothKeySteer=0),e.smoothKeySteer):(e.smoothKeySteer=n,n)}function Rk(e,t,n){let{keys:r}=e,i=(e.touchSteer||0)+(e.tiltSteer||0);n.steer=QC(Lk(e,t)+e.mouseSteer+(e.gamepadSteer||0)+i,-1.35,Ak),n.fore=QC(Ik(r,`KeyW`,`ArrowUp`)-Ik(r,`KeyS`,`ArrowDown`)+(e.gamepadFore||0)+(e.touchFore||0),-1,1),n.cork=QC(+!!r.has(`KeyE`)-!!r.has(`KeyQ`)+(e.gamepadCork||0),-1,1),n.brake=Math.min(1,Math.max(Ik(r,`ShiftLeft`,`ShiftRight`),e.gamepadBrake||0,e.touchBrake||0,+!!e.touchBrakeHeld)),n.jump=r.has(`Space`)||e.jumpHeld||!!e.gamepadJump,n.grab=r.has(`KeyF`)||e.grabHeld||!!e.gamepadGrab,n.poleL=r.has(`KeyQ`)||e.gamepadCork<-.5,n.poleR=r.has(`KeyE`)||e.gamepadCork>Pk,n.poleF=n.grab||e.touchPoleHeld}var zk=30,Bk=3600,Vk=`x.y.z.terrainY.yaw.edgeAngle.crouch.foreAft.slipAngle.turnLead.shiftyAngle.landImpact.grabbing.speed.grounded.crashed.isSwitch.slopeDeg.sprayRate.polePlantL.polePlantR.skatePhase.skatePush.insideUnweight.scissorSpread.bowWave.edgeDeg.fallAngleDeg.stanceMode`.split(`.`),Hk=.5;function Uk(){let e={t:Hk,nx:Hk,ny:Hk,nz:Hk,qx:Hk,qy:Hk,qz:Hk,qw:Hk,surfId:``};for(let t=0;t<Vk.length;t++)e[Vk[t]]=Hk;return e}var Wk=class{constructor(e){this.frames=e,this.spare=Array.from({length:Bk},Uk),this.accum=0}reset(){for(let e=0;e<this.frames.length;e++)this.spare.push(this.frames[e]);this.frames.length=0,this.accum=0}takeFrame(){let{frames:e}=this;if(e.length<Bk){let t=this.spare.pop();return e.push(t),t}let t=e[0];return e.copyWithin(0,1),e[3599]=t,t}write(e,t){let n=this.takeFrame();n.t=t;for(let t=0;t<Vk.length;t++)n[Vk[t]]=e[Vk[t]];n.nx=e.normal.x,n.ny=e.normal.y,n.nz=e.normal.z,n.qx=e.quat.x,n.qy=e.quat.y,n.qz=e.quat.z,n.qw=e.quat.w,n.surfId=e.surface.id}tick(e,t,n){this.accum+=n,this.accum<1/zk||(this.accum-=1/zk,this.write(e,t))}},Gk=5,Kk=.025;function qk(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:0,yaw:0,edgeAngle:0,edgeDeg:0,crouch:0,popCharge:0,foreAft:0,slipAngle:0,turnLead:0,shiftyAngle:0,isSwitch:!1,grounded:!0,crashed:!1,crashTimer:0,crashReason:``,grabbing:!1,airTime:0,peakAirHeight:0,launchY:0,airPitch:0,airYaw:0,airRoll:0,angPitch:0,angYaw:0,angRoll:0,grabDuration:0,surface:sn.POWDER,slopeDeg:0,terrainY:0,normal:new G(0,1,0),quat:new N,bodyQuat:new N,prevLeftSki:null,prevRightSki:null,rollContact:0,pitchContact:0,startElev:0,verticalDropped:0,maxSpeedKmh:0,lastTrickText:``,lastTrickTime:-99,lastLandingQuality:``,faceShotIntensity:0,camShake:0,landImpact:0,sluffTrigger:0,sprayRate:0,breathing:0,polePlantL:0,polePlantR:0,skatePhase:0,skatePush:0,insideUnweight:0,scissorSpread:0,bowWave:0,fallAngleDeg:0,uphillEdge:0,sideslip:0,washOut:0,carveLoadG:1,stanceMode:`FLAT`,poleStrokePulse:0,stepBounce:0,plow:0,boardEdge:0,carveRadiusM:0}}function Jk(e){e.isSwitch=!1,e.edgeAngle=0,e.edgeDeg=0,e.crouch=0,e.polePlantL=0,e.polePlantR=0,e.skatePush=0,e.insideUnweight=0,e.scissorSpread=0,e.bowWave=0,e.sideslip=0,e.washOut=0,e.carveLoadG=1,e.poleStrokePulse=0,e.stepBounce=0,e.landImpact=0,e.plow=0,e.boardEdge=0,e.carveRadiusM=0,e.angPitch=0,e.angYaw=0,e.angRoll=0,e.airPitch=0,e.airYaw=0,e.airRoll=0,e.prevLeftSki=null,e.prevRightSki=null}function Yk(e,t,n,r,i){Jk(e),e.x=n,e.z=r,e.y=t.y,e.terrainY=t.y,e.yaw=i,e.vx=0,e.vy=0,e.vz=0,e.speed=0,e.popCharge=0,e.foreAft=0,e.slipAngle=0,e.turnLead=0,e.shiftyAngle=0,e.grounded=!0,e.crashed=!1,e.crashTimer=0,e.crashReason=``,e.grabbing=!1,e.airTime=0,e.peakAirHeight=0,e.grabDuration=0,e.surface=t.surface,e.slopeDeg=t.slopeDeg,e.normal.set(t.nx,t.ny,t.nz),e.startElev=t.y,e.verticalDropped=0,e.maxSpeedKmh=0,e.faceShotIntensity=0,e.camShake=0,e.sluffTrigger=0,e.sprayRate=0,e.breathing=0,e.skatePhase=0,e.uphillEdge=0,e.lastTrickText=``,e.rollContact=0,e.pitchContact=0,e.stanceMode=t.slopeDeg<Gk?`FLAT`:`GLIDE`,e.fallAngleDeg=XC(t.gx,t.gz)>Kk?m.radToDeg(tw(Math.atan2(-t.gx,t.gz)-i)):0}var Xk={stiffness:29,damping:9.2,min:-.05,max:.44},Zk={stiffness:36,damping:10.4,min:-.26,max:.14},Qk={stiffness:42,damping:10,min:-.24,max:.24},$k=.28,eA=4e-4,tA=.002;function nA(){return{disp:0,vel:0,pitch:0,pitchVel:0,roll:0,rollVel:0,poleBob:0}}function rA(e){e.disp=0,e.vel=0,e.pitch=0,e.pitchVel=0,e.roll=0,e.rollVel=0,e.poleBob=0}function iA(e,t){return e.vel+=(-Xk.stiffness*e.disp-Xk.damping*e.vel)*t,e.disp=QC(e.disp+e.vel*t,Xk.min,Xk.max),Math.abs(e.disp)<eA&&Math.abs(e.vel)<tA&&(e.disp=0,e.vel=0),e.pitchVel+=(-Zk.stiffness*e.pitch-Zk.damping*e.pitchVel)*t,e.pitch=QC(e.pitch+e.pitchVel*t,Zk.min,Zk.max),e.rollVel+=(-Qk.stiffness*e.roll-Qk.damping*e.rollVel)*t,e.roll=QC(e.roll+e.rollVel*t,Qk.min,Qk.max),QC(Math.max(0,e.disp)/$k,0,1)}var aA=-.14,oA=rn,sA=-.25,cA=16,lA={face:2.4,shake:3.2,sluff:1.5},uA={minRate:7.2,share:13.5,lookDecay:12,hopDecay:3.85,rest:5e-4},dA=.45,fA={hardKmh:32,up:.16,down:.055},pA=.1,mA=.08,hA=5369127,gA=.25,_A=()=>({y:0,rawY:0,nx:0,ny:1,nz:0,gx:0,gz:0,slopeRad:0,slopeDeg:0,ao:0,powder:0,curv:0,surface:null}),vA=class{constructor(e,t=[],n=[]){this.terrainData=e,this.colliders=t,this.colliderGrid=new Za(t),this.kickers=n,this.gear={isBoard:!1,grip:1,glide:1,float:1,turn:1,pop:1,trackSep:.31,trackWidth:1},this.model=iE,this.state=qk(),this.avalanche=bw(),this.avalanchesEnabled=!0,this.events=[],this.pool=new tE(this.events),this.replayFrames=[],this.recorder=new Wk(this.replayFrames),this.camMode=`gopro`,this.lookYawOff=0,this.lookPitchOff=0,this.cameraCut=!0,this.initInputs(),this.initWorkspace(),this.resetInternals()}initInputs(){this.keys=new Set,this.mouseSteer=0,this.gamepadSteer=0,this.gamepadFore=0,this.gamepadBrake=0,this.gamepadCork=0,this.gamepadJump=!1,this.gamepadGrab=!1,this.touchSteer=0,this.touchFore=0,this.smoothCarve=!1,this.smoothKeySteer=0,this.headSteerEnabled=!1,this.freeLookHeld=!1,this.grabHeld=!1,this.touchPoleHeld=!1,this.jumpHeld=!1,this.prevJumpHeld=!1,this.input=Fk()}initWorkspace(){this.frame=pE(),this.strokeFrame=pE(),this.sample=_A(),this.airSample=_A(),this.strokeSample=_A(),this.slabSample=_A(),this.suspension=nA(),this.poling=ED(),this.switchSpin={left:0,dir:1,hop:0},this.whoosh=JT(),this.trackBuffers=JD(),this._smoothNormal=new G(0,1,0),this.airBodyQuat=new N,this.landingFromQuat=new N,this.upAxis=new G(0,1,0)}resetInternals(){this.rebound=0,this.holdEdge=0,this.brakeSide=0,this.wasBraking=!1,this.plowLatched=!1,this.washTarget=0,this.carveAccel=0,this.edgeBite=0,this.cleanCarve=0,this.scissorTarget=0,this.stepPhase=0,this.prevCrouch=0,this.creakCooldown=0,this.plantCooldown=0,this.plantSide=0,this.kickerCooldown=0,this.sprayAccum=0,this.sluffAccum=0,this.slabStress=0,this.airPitchHoldMask=!1,this.landingBlend=0,this.smoothKeySteer=0,this.fxSeed=hA,this.switchSpin.left=0,this.switchSpin.dir=1,this.switchSpin.hop=0,rA(this.suspension),DD(this.poling),YT(this.whoosh)}get _landDisp(){return this.suspension.disp}get _switchSpinRem(){return this.switchSpin.left}_updateGroundedQuaternion(e=0){Ww(this,e)}spawn(e){let t=this.terrainData.sampleTerrain(e.x,e.z),n=this.state;Yk(n,t,e.x,e.z,e.yaw),this._smoothNormal.set(t.nx,t.ny,t.nz),this.lookYawOff=0,this.lookPitchOff=aA,this.resetInternals(),this.airBodyQuat.setFromAxisAngle(this.upAxis,-n.yaw),n.bodyQuat.copy(this.airBodyQuat),Ww(this),xw(this.avalanche),this.recorder.reset(),this.events.length=0,this.cameraCut=!0}resetAvalanche(){xw(this.avalanche)}setAvalanchesEnabled(e){if(this.avalanchesEnabled=!!e,!this.avalanchesEnabled){if(this.avalanche.active){this.state.camShake=0;for(let e=this.events.length-1;e>=0;e--)this.events[e].type===`avalancheStart`&&this.events.splice(e,1)}xw(this.avalanche)}}triggerAvalanche(e=-22,t=30,n=!1){return Sw(this,e,t,n)}triggerPoleStroke(e=0,t=0,n=1){return AD(this,e,t,n)}standUpHere(){let e=this.state,t=this.terrainData.sampleTerrain(e.x,e.z);e.y=t.y,e.vx*=pA,e.vy=0,e.vz*=pA,e.crashed=!1,e.crashTimer=0,e.grounded=!0,Jk(e),this.rebound=0,this.scissorTarget=0,this.landingBlend=0,this.switchSpin.left=0,this.switchSpin.hop=0,this.poling.timer=0,this.poling.impulse=0,rA(this.suspension),XC(t.gx,t.gz)>mA&&(e.yaw=Math.atan2(-t.gx,t.gz)),this.lookYawOff=0,this.lookPitchOff=aA,Ww(this),this.cameraCut=!0}toggleSwitch(e=0,t=!1){let n=this.state;if(!n.grounded||n.crashed)return!1;n.isSwitch=!n.isSwitch;let r=this.switchSpin;if(t){let e=r.left>.001?r.dir*r.left:0;return n.yaw=tw(n.yaw+Math.PI-e),r.left=0,r.hop=0,this.lookYawOff=0,this.landingBlend=0,this.cameraCut=!0,Ww(this),!0}return r.left>.01?(r.left=Math.PI-r.left,r.dir=-r.dir):(r.left=Math.PI,r.dir=Math.abs(n.edgeAngle)>.08?Math.sign(n.edgeAngle):1),r.hop=1,this.suspension.vel=Math.max(this.suspension.vel,dA),!0}getLookBounds(e=this.camMode){return Dk(this.state,e)}setCamMode(e){this.camMode=e||`gopro`,Ok(this,this.camMode)}clampLookOffsets(e=this.camMode){Ok(this,e)}addHeadLookDelta(e,t){kk(this,e,t)}stepSwitchSpin(e){let t=this.state,n=this.switchSpin;if(n.left>uA.rest&&t.grounded&&!t.crashed){let r=Math.min(n.left,Math.max(e*uA.minRate,n.left*Math.min(1,e*uA.share)));t.yaw=tw(t.yaw+n.dir*r),n.left=Math.max(0,n.left-r),this.lookYawOff*=Math.exp(-e*uA.lookDecay)}else(!t.grounded||t.crashed)&&(n.left=0);n.hop>0&&(n.hop=Math.max(0,n.hop-e*uA.hopDecay))}sampleUnderRider(e){let t=this.state,n=this.terrainData.sampleTerrainInto(t.x,t.z,this.sample);return t.terrainY=n.y,t.surface=n.surface,t.slopeDeg=n.slopeDeg,t.normal.set(n.nx,n.ny,n.nz),this._smoothNormal.lerp(t.normal,Math.min(1,e*cA)).normalize(),n}decayEffects(e){let t=this.state;t.faceShotIntensity=Math.max(0,t.faceShotIntensity-e*lA.face),t.camShake=Math.max(0,t.camShake-e*lA.shake),t.sluffTrigger=Math.max(0,t.sluffTrigger-e*lA.sluff),t.landImpact=iA(this.suspension,e)}keepOnMap(){let e=this.state;Math.abs(e.x)<=oA&&Math.abs(e.z)<=oA||(e.x=QC(e.x,-oA,oA),e.z=QC(e.z,-oA,oA),e.vx*=sA,e.vz*=sA)}updateRunStats(e){let t=this.state;t.verticalDropped=Math.max(t.verticalDropped,t.startElev-t.y);let n=t.speed*3.6;n>t.maxSpeedKmh&&(t.maxSpeedKmh=n),t.breathing=n>fA.hardKmh?Math.min(1,t.breathing+e*fA.up):Math.max(0,t.breathing-e*fA.down)}step(e,t){let n=this.state,r=this.input;Rk(this,e,r),n.grabbing=r.grab,this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-e));let i=this.sampleUnderRider(e);Dw(this,e)&&Rw(this,`avalanche`,i.y,18,t),this.decayEffects(e),this.stepSwitchSpin(e),n.crashed?(zw(this,e),this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump):(this.keepOnMap(),n.grounded?Sk(this,r,i,t,e):zT(this,r,t,e),$T(this,t),this.updateRunStats(e),(n.speed>gA||!n.grounded||this.replayFrames.length>0)&&this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump)}};async function yA(){return vA}var bA=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,xA=new re(2,2),SA=new R(-1,1,1,-1,0,1),CA=class{constructor({uniforms:e,fragmentShader:t}){this.uniforms=e,this.material=new A({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:bA,fragmentShader:t});let n=new te(xA,this.material);n.frustumCulled=!1,this.scene=new b,this.scene.add(n)}draw(e,t){e.setRenderTarget(t),e.render(this.scene,SA)}};function wA(e,t,n){let r=e.getContext(),i=Math.min(t,e.capabilities.maxSamples||0);if(i<=0)return 0;let a=r.createFramebuffer(),o=r.createRenderbuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.bindRenderbuffer(r.RENDERBUFFER,o);try{r.renderbufferStorageMultisample(r.RENDERBUFFER,i,n?r.RGBA16F:r.RGBA8,4,4),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,o),(r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE||r.getError()!==r.NO_ERROR)&&(i=0)}catch{i=0}return r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindRenderbuffer(r.RENDERBUFFER,null),r.deleteRenderbuffer(o),r.deleteFramebuffer(a),i}var TA=1.18,EA=2.2,DA=1.8,OA=`
  const float KERNEL_CENTER = 0.227027;
  const float KERNEL[4] = float[4](0.1945946, 0.1216216, 0.054054, 0.016216);
`,kA=`
  uniform sampler2D uScene;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${OA}

  vec3 highlight(vec2 uv) {
    vec3 c = texture2D(uScene, clamp(uv, 0.0, 1.0)).rgb;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    return c * max(0.0, lum - ${TA}) / (lum + 0.001);
  }

  void main() {
    vec3 sum = highlight(vUv) * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (highlight(vUv + offset) + highlight(vUv - offset)) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,AA=`
  uniform sampler2D uSource;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${OA}

  void main() {
    vec3 sum = texture2D(uSource, vUv).rgb * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (texture2D(uSource, clamp(vUv + offset, 0.0, 1.0)).rgb
        + texture2D(uSource, clamp(vUv - offset, 0.0, 1.0)).rgb) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,jA=class{constructor(e,t,n){let r=Math.max(1,e>>1),i=Math.max(1,t>>1);this.extractTarget=new Be(r,i,n),this.blurTarget=new Be(r,i,n),this.extract=new CA({uniforms:{uScene:{value:null},uStep:{value:new Pe}},fragmentShader:kA}),this.blur=new CA({uniforms:{uSource:{value:this.extractTarget.texture},uStep:{value:new Pe}},fragmentShader:AA}),this.setSteps(e,i)}get texture(){return this.blurTarget.texture}setSteps(e,t){this.extract.uniforms.uStep.value.set(EA/e,0),this.blur.uniforms.uStep.value.set(0,DA/t)}resize(e,t){let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.extractTarget.setSize(n,r),this.blurTarget.setSize(n,r),this.setSteps(e,r)}render(e,t){this.extract.uniforms.uScene.value=t,this.extract.draw(e,this.extractTarget),this.blur.uniforms.uSource.value=this.extractTarget.texture,this.blur.draw(e,this.blurTarget)}},MA=`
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
`;function NA(e,t){let n=new CA({uniforms:{uScene:{value:null},uBloom:{value:null},uShafts:{value:null},uHasShafts:{value:0},uSharpen:{value:0},uEdgeAA:{value:1},uTexel:{value:new Pe(1/e,1/t)},uExposure:{value:.72},uBloomStrength:{value:.24},uBarrel:{value:.055},uSpeedFactor:{value:0},uAngVel:{value:new Pe},uRollVel:{value:0},uHorizonUV:{value:new Pe(.5,.55)},uSunUV:{value:new Pe(.5,.8)},uSunVis:{value:0},uSunColor:{value:new H(1,1,1)},uFaceShot:{value:0},uLensWet:{value:0},uBreath:{value:0},uStormStreaks:{value:0},uAspect:{value:e/t},uTime:{value:0}},fragmentShader:MA});return s(n.material,`POST_LOW`),n}var PA=22,FA=`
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
    vec2 stride = toSun * (0.94 / float(${PA}));
    vec2 at = vUv + stride * marchJitter(gl_FragCoord.xy);
    vec3 warmSun = mix(uSunColor, vec3(1.0, 0.74, 0.36), 0.32);
    vec3 gathered = vec3(0.0);
    float weight = 1.0;
    for (int i = 0; i < ${PA}; i++) {
      gathered += skyEmission(at, scale, warmSun) * weight;
      weight *= 0.942;
      at += stride;
    }
    float falloff = exp(-sunDistance * 1.12) * (1.0 - smoothstep(0.04, 1.24, sunDistance));
    gl_FragColor = vec4(gathered / float(${PA}) * uIntensity * onScreen * falloff, 1.0);
  }
`,IA=class{constructor(e,t,n){this.target=new Be(Math.max(1,e>>1),Math.max(1,t>>1),n),this.pass=new CA({uniforms:{uScene:{value:null},uSunUV:{value:new Pe(.5,.8)},uSunColor:{value:new H(1,1,1)},uIntensity:{value:0},uAspect:{value:e/t}},fragmentShader:FA})}get texture(){return this.target.texture}resize(e,t){this.target.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.pass.uniforms.uAspect.value=e/t}render(e,t,n,r,i,a){let o=this.pass.uniforms;o.uScene.value=t,n&&o.uSunUV.value.set(n.x,n.y),r&&o.uSunColor.value.copy(r),o.uIntensity.value=i*a,this.pass.draw(e,this.target)}},LA=4,RA=.22,zA=.55,BA=.055,VA=.005,HA=class{constructor(e,t,n){this.renderer=e,this.width=Math.max(1,t),this.height=Math.max(1,n);let r=e.getContext();this.isHDR=!!(r.getExtension(`EXT_color_buffer_float`)||r.getExtension(`EXT_color_buffer_half_float`)),this.rtType=this.isHDR?Je:At,this.maxHardwareSamples=wA(e,LA,this.isHDR),this.msaaSamples=this.maxHardwareSamples,this.sharpen=0,this.edgeAA=1;let i={type:this.rtType,format:se,minFilter:Gt,magFilter:Gt,depthBuffer:!1,stencilBuffer:!1};this.sceneRT=new Be(this.width,this.height,{...i,depthBuffer:!0,samples:this.msaaSamples}),this.bloom=new jA(this.width,this.height,i),this.shafts=new IA(this.width,this.height,i),this.composite=NA(this.width,this.height)}setMSAA(e){let t=Math.max(0,Math.min(this.maxHardwareSamples,e|0));t!==this.msaaSamples&&(this.msaaSamples=t,this.sceneRT.samples=t,this.sceneRT.dispose())}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.sceneRT.setSize(this.width,this.height),this.bloom.resize(this.width,this.height),this.shafts.resize(this.width,this.height);let n=this.composite.uniforms;n.uTexel.value.set(1/this.width,1/this.height),n.uAspect.value=this.width/this.height}render(e,t,n){let{renderer:r}=this;r.setRenderTarget(this.sceneRT),r.render(e,t);let i=n.bloomStrength??RA,a=!n.skipBloom&&i>VA;a&&this.bloom.render(r,this.sceneRT.texture);let o=n.godRayVis??0,s=n.godRayStrength??zA,c=!n.skipGodRays&&o>VA&&s>VA;c&&this.shafts.render(r,this.sceneRT.texture,n.sunUV,n.sunColor,o,s),this.applyCompositeUniforms(n,a?i:0,c),this.composite.draw(r,null)}applyCompositeUniforms(e,t,n){let r=this.composite.uniforms;r.uScene.value=this.sceneRT.texture,r.uBloom.value=this.bloom.texture,r.uShafts.value=this.shafts.texture,r.uHasShafts.value=+!!n,r.uSharpen.value=this.sharpen,r.uEdgeAA.value=this.edgeAA,r.uExposure.value=e.exposure,r.uBloomStrength.value=t,r.uBarrel.value=e.barrel??BA;let i=!e.disableMotionBlur;r.uSpeedFactor.value=i?e.speedFactor??0:0,i&&e.angVel?r.uAngVel.value.set(e.angVel.x,e.angVel.y):r.uAngVel.value.set(0,0),r.uRollVel.value=i?e.rollVel??0:0,e.horizonUV?r.uHorizonUV.value.set(e.horizonUV.x,e.horizonUV.y):r.uHorizonUV.value.set(.5,.55),e.sunUV&&r.uSunUV.value.set(e.sunUV.x,e.sunUV.y),e.sunColor&&r.uSunColor.value.copy(e.sunColor),r.uSunVis.value=e.sunVis??0,r.uFaceShot.value=e.faceShot??0,r.uLensWet.value=e.lensWet??0,r.uBreath.value=e.breath??0,r.uStormStreaks.value=e.stormStreaks??0,r.uTime.value=e.time??0}},UA=1024,WA=5,GA=256,KA=6,qA=32,JA={torso:[0,0,.5,.5],sleeveL:[.5,0,.75,.5],sleeveR:[.75,0,1,.5],legL:[0,.5,.25,1],legR:[.25,.5,.5,1],hips:[.5,.5,1,.75],hood:[.5,.75,1,1]};function YA(e,t){let n=t[0]*UA,r=(t[2]-t[0])*UA,i=(t[3]-t[1])*UA,a=UA-t[3]*UA;return{x:n,y:a,w:r,h:i,u:e=>n+e*r,v:e=>a+(1-e)*i}}var XA=(e,t,n,r,i)=>{e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};function ZA(e,t,n,r,i,a,o,s,c){e.lineCap=`round`;for(let l=3;l>=1;l--)e.strokeStyle=`rgba(255,255,255,${c*.26/l})`,e.lineWidth=s*l,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(r,i,a,o),e.stroke();e.strokeStyle=`rgba(0,0,0,${c*.3})`,e.lineWidth=s*.6,e.beginPath(),e.moveTo(t+s,n+s),e.quadraticCurveTo(r+s,i+s,a+s,o+s),e.stroke()}function QA(e,t,n,r,i,a,o=2.4){e.strokeStyle=`rgba(0,0,255,0.8)`,e.lineWidth=o,XA(e,n,r,i,a),t.strokeStyle=`rgba(0,0,0,0.75)`,t.lineWidth=o+1,XA(t,n,r,i,a);let s=Math.hypot(i-n,a-r)||1,c=(a-r)/s*WA,l=-(i-n)/s*WA;t.setLineDash([4,3]),t.strokeStyle=`rgba(255,255,255,0.8)`,t.lineWidth=1.6,XA(t,n+c,r+l,i+c,a+l),t.setLineDash([]),e.setLineDash([4,3]),e.strokeStyle=`rgba(0,0,255,0.3)`,e.lineWidth=1.2,XA(e,n+c,r+l,i+c,a+l),e.setLineDash([])}function $A(e,t,n,r,i,a,o,s){let c=n,l=r;for(let u=1;u<=14;u++){let d=u/14,f=(1-d)*(1-d)*n+2*d*(1-d)*i+d*d*o,p=(1-d)*(1-d)*r+2*d*(1-d)*a+d*d*s;QA(e,t,c,l,f,p,2),c=f,l=p}}function ej(e,t,n,r,i){e.fillStyle=`rgb(255,255,0)`,e.fillRect(t,n,r,i)}function tj(e,t){let n=YA(e,JA.torso);ej(e,n.x,n.v(.86),n.w,n.v(1)-n.v(.86)+40),QA(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86)),QA(e,t,n.x,n.v(.09),n.x+n.w,n.v(.09),3);for(let r of[.25,.75])QA(e,t,n.u(r),n.v(0),n.u(r),n.v(.86));let r=n.u(.5);e.fillStyle=`rgba(0,255,190,1)`,e.fillRect(r-5,n.v(1),10,n.h),t.fillStyle=`rgb(180,180,180)`,t.fillRect(r-9,n.v(1),18,n.h);for(let e=n.v(1);e<n.v(0);e+=5)t.fillStyle=`rgb(90,90,90)`,t.fillRect(r-3,e,6,2);QA(e,t,r-15,n.v(1),r-15,n.v(0));for(let[r,i,a,o]of[[.385,.68,62,-.3],[.615,.68,62,.3],[.36,.28,92,.55],[.64,.28,92,-.55]]){let s=n.u(r),c=n.v(i),l=Math.sin(o)*a,u=Math.cos(o)*a;e.strokeStyle=`rgba(0,255,190,1)`,e.lineWidth=6,XA(e,s-l/2,c-u/2,s+l/2,c+u/2),t.strokeStyle=`rgb(210,210,210)`,t.lineWidth=11,XA(t,s-l/2,c-u/2,s+l/2,c+u/2)}e.fillStyle=`rgb(255,255,0)`,e.fillRect(n.u(0),n.v(.645),n.u(.09)-n.u(0),12),e.fillRect(n.u(.91),n.v(.645),n.u(1)-n.u(.91),12),$A(e,t,n.u(.02),n.v(.74),n.u(.14),n.v(.68),n.u(.235),n.v(.8)),$A(e,t,n.u(.98),n.v(.74),n.u(.86),n.v(.68),n.u(.765),n.v(.8));for(let[r,i]of[[.19,.17],[.31,.33],[.69,.67],[.81,.83]])$A(e,t,n.u(r),n.v(.8),n.u((r+i)/2+(r<.5?.012:-.012)),n.v(.42),n.u(i),n.v(.09));$A(e,t,n.u(.36),n.v(.86),n.u(.42),n.v(.76),n.u(.47),n.v(.74)),$A(e,t,n.u(.64),n.v(.86),n.u(.58),n.v(.76),n.u(.53),n.v(.74));for(let e=0;e<16;e++){let r=e/16+.02;ZA(t,n.u(r),n.v(.42+e%3*.03),n.u(r+.03),n.v(.33),n.u(r+.015),n.v(.2),5,.75)}for(let e of[.2,.3,.7,.8])ZA(t,n.u(e),n.v(.78),n.u(e+(e<.5?.05:-.05)),n.v(.7),n.u(e+(e<.5?.09:-.09)),n.v(.56),6,.8)}function nj(e,t,n){let r=YA(e,n);QA(e,t,r.x,r.v(.84),r.x+r.w,r.v(.84)),QA(e,t,r.u(.5),r.v(.84),r.u(.5),r.v(0)),ej(e,r.x,r.v(.075),r.w,r.v(0)-r.v(.075)),QA(e,t,r.x,r.v(.075),r.x+r.w,r.v(.075));for(let n of[.47,.52,.57])$A(e,t,r.u(.28),r.v(n),r.u(.14),r.v(n+.012),r.u(.02),r.v(n-.008));QA(e,t,r.u(.3),r.v(.84),r.u(.42),r.v(.6));for(let e=0;e<5;e++){let n=.4+e*.045;ZA(t,r.u(.08),r.v(n),r.u(.5),r.v(n+.05-e*.015),r.u(.92),r.v(n-.015),5,.95)}for(let e=0;e<3;e++)ZA(t,r.u(.2),r.v(.74-e*.05),r.u(.5),r.v(.7-e*.05),r.u(.8),r.v(.76-e*.05),4,.5)}function rj(e,t,n,r){let i=YA(e,n),a=r?.75:.25;QA(e,t,i.u(a),i.v(1),i.u(a),i.v(0)),QA(e,t,i.u(r?.25:.75),i.v(.95),i.u(r?.25:.75),i.v(0));let o=i.u(a)-40,s=i.v(.82);t.strokeStyle=`rgb(205,205,205)`,t.lineWidth=4,t.strokeRect(o,s,80,92),t.fillStyle=`rgb(190,190,190)`,t.fillRect(o-3,s-3,86,22),e.strokeStyle=`rgba(0,0,255,0.7)`,e.lineWidth=2,e.strokeRect(o,s,80,92),e.strokeRect(o-3,s-3,86,22);let c=i.u(r?0:.5);e.strokeStyle=`rgba(0,0,255,0.65)`,e.lineWidth=2.5,e.beginPath(),e.ellipse(c+(r?i.w*.5:0),i.v(.46),i.w*.24,i.h*.1,0,0,Math.PI*2),e.stroke(),ej(e,i.x,i.v(.075),i.w,i.v(0)-i.v(.075)),QA(e,t,i.x,i.v(.075),i.x+i.w,i.v(.075));for(let n of[.56,.6,.35,.31])$A(e,t,i.u(.34),i.v(n),i.u(.5),i.v(n+(n>.45?-.018:.018)),i.u(.66),i.v(n));$A(e,t,i.u(.02),i.v(.9),i.u(.14),i.v(.86),i.u(.3),i.v(.94));for(let e=0;e<6;e++){let n=.36+e*.045;ZA(t,i.u(.1),i.v(n),i.u(.5),i.v(n+.04-e*.012),i.u(.9),i.v(n-.02),5,.85)}for(let e=0;e<5;e++)ZA(t,i.u(.08+e*.2),i.v(.2),i.u(.14+e*.2),i.v(.14),i.u(.05+e*.2),i.v(.08),5,.65)}function ij(e,t){let n=YA(e,JA.hips);QA(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86),3);for(let e=.04;e<1;e+=.125)t.fillStyle=`rgb(200,200,200)`,t.fillRect(n.u(e),n.v(1),10,n.v(.86)-n.v(1));for(let e=0;e<12;e++){let r=e/12+.03;ZA(t,n.u(r),n.v(.5),n.u(r+.02),n.v(.3),n.u(r-.01),n.v(.05),5,.6)}}function aj(e,t){let n=YA(e,JA.hood);ej(e,n.x,n.v(1),n.w,n.v(.8)-n.v(1)),QA(e,t,n.x,n.v(.8),n.x+n.w,n.v(.8));for(let e=0;e<7;e++)ZA(t,n.u(.06+e*.13),n.v(.7),n.u(.1+e*.13),n.v(.4),n.u(.03+e*.13),n.v(.08),7,.8)}function oj(e){e.globalAlpha=.09,e.fillStyle=`#000`;for(let t=0;t<UA;t+=10)e.fillRect(t,0,1.5,UA),e.fillRect(0,t,UA,1.5);e.globalAlpha=1}function sj(e){let t=document.createElement(`canvas`);t.width=t.height=GA;let n=t.getContext(`2d`),r=n.createImageData(GA,GA),i=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};for(let e=0;e<GA;e++)for(let t=0;t<GA;t++){let n=.5+.5*Math.sin((t+e)/KA*Math.PI*2),a=t%qA<2||e%qA<2,o=a?1:.28+n*.34+i(t,e)*.1,s=a?.78:.42+n*.2+i(e,t)*.14,c=(e*GA+t)*4;r.data[c]=o*255,r.data[c+1]=s*255,r.data[c+2]=0,r.data[c+3]=255}n.putImageData(r,0,0);let a=new Ot(t);return a.colorSpace=``,a.wrapS=a.wrapT=he,a.anisotropy=e,a}function cj(e=4){let t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=t.height=UA,n.width=n.height=UA;let r=t.getContext(`2d`),i=n.getContext(`2d`);r.fillStyle=`rgb(255,0,0)`,r.fillRect(0,0,UA,UA),i.fillStyle=`rgb(128,128,128)`,i.fillRect(0,0,UA,UA),oj(i),tj(r,i),nj(r,i,JA.sleeveL),nj(r,i,JA.sleeveR),rj(r,i,JA.legL,!1),rj(r,i,JA.legR,!0),ij(r,i),aj(r,i);let a=t=>{let n=new Ot(t);return n.colorSpace=``,n.anisotropy=e,n.generateMipmaps=!0,n.minFilter=fe,n};return{mask:a(t),height:a(n),weave:sj(e)}}var lj={FIXED:0,JACKET:1,PANTS:2,GLOVES:3,HELMET:4,LENS:5,POLE:6},uj={NONE:0,HEAD:1,CHEST:2,LEAD_ARM:3,UPPER_ARM:4},dj={fabric:[.82,.02],shell:[.46,.04],plastic:[.38,.03],rubber:[.86,0],leather:[.6,.02],metal:[.3,.8],lens:[.07,.78]},fj=new G,pj=new H,mj=class{constructor(){this.position=[],this.uv=[],this.color=[],this.pbr=[],this.slot=[],this.hide=[],this.skinIndex=[],this.skinWeight=[],this.index=[],this.count=0,this.style={color:16777215,finish:dj.fabric,slot:lj.FIXED,hide:uj.NONE},this.skin=()=>[0,1],this.matrix=null}paint(e){return this.style={...this.style,...e},this}bind(e){return this.skin=typeof e==`number`?()=>[e,1]:e,this}transform(e){return this.matrix=e,this}vertex(e,t,n,r=.5,i=.5){fj.set(e,t,n),this.matrix&&fj.applyMatrix4(this.matrix),this.position.push(fj.x,fj.y,fj.z),this.uv.push(r,i),pj.set(this.style.slot===lj.FIXED?this.style.color:16777215),this.color.push(pj.r,pj.g,pj.b),this.pbr.push(this.style.finish[0],this.style.finish[1]),this.slot.push(this.style.slot),this.hide.push(this.style.hide);let a=this.skin(fj.x,fj.y,fj.z),o=a.length>2?a[2]:a[0],s=a.length>2?a[3]:0;return this.skinIndex.push(a[0],o,0,0),this.skinWeight.push(a[1],s,0,0),this.count++}quad(e,t,n,r){this.index.push(e,t,r,t,n,r)}tube(e,{seg:t=12,capStart:n=!1,capEnd:r=!1,uvRect:i=null}={}){let a=this.count,o=e.length;for(let n=0;n<o;n++){let r=e[n],a=n/(o-1);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2,o=Math.cos(n),s=Math.sin(n),c=r.bulge?1+r.bulge(n):1,l=o*r.rx*c,u=s*r.rz*c,d=e/t;this.vertex(r.c[0]+r.ax[0]*l+r.az[0]*u,r.c[1]+r.ax[1]*l+r.az[1]*u,r.c[2]+r.ax[2]*l+r.az[2]*u,i?i[0]+(i[2]-i[0])*d:d,i?i[1]+(i[3]-i[1])*a:a)}}for(let e=0;e<o-1;e++)for(let n=0;n<t;n++){let r=a+e*(t+1)+n;this.quad(r,r+1,r+t+2,r+t+1)}return n&&this.cap(e[0],a,t,!0,i),r&&this.cap(e[o-1],a+(o-1)*(t+1),t,!1,i),this}cap(e,t,n,r,i){let a=i?(i[0]+i[2])/2:.5,o=i?r?i[1]:i[3]:.5,s=this.vertex(e.c[0],e.c[1],e.c[2],a,o);for(let e=0;e<n;e++)r?this.index.push(s,t+e+1,t+e):this.index.push(s,t+e,t+e+1)}sweep(e,t,n,r){let i=Math.abs(t[1])>.9?[1,0,0]:[0,1,0],a=new G(...t).normalize(),o=new G(...i).cross(a).normalize(),s=new G().crossVectors(a,o).normalize(),c=n.map(([t,n,r,i=0,c=0])=>({c:[e[0]+a.x*t+o.x*i+s.x*c,e[1]+a.y*t+o.y*i+s.y*c,e[2]+a.z*t+o.z*i+s.z*c],ax:o.toArray(),az:s.toArray(),rx:n,rz:r}));return this.tube(c,r)}block(e,t,n,r,i,a,o=0,s=0,c=0){let l=new U(e,t,n);return(o||s||c)&&l.rotateX(o).rotateY(s).rotateZ(c),l.translate(r,i,a),this.addGeometry(l),l.dispose(),this}addGeometry(e){let t=e.attributes.position,n=e.attributes.uv,r=this.count;for(let e=0;e<t.count;e++)this.vertex(t.getX(e),t.getY(e),t.getZ(e),n?n.getX(e):.5,n?n.getY(e):.5);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(r+e.index.getX(t));else for(let e=0;e<t.count;e++)this.index.push(r+e);return this}toGeometry(){let e=new j;return e.setAttribute(`position`,new ze(this.position,3)),e.setAttribute(`uv`,new ze(this.uv,2)),e.setAttribute(`color`,new ze(this.color,3)),e.setAttribute(`aPbr`,new ze(this.pbr,2)),e.setAttribute(`aSlot`,new ze(this.slot,1)),e.setAttribute(`aHide`,new ze(this.hide,1)),e.setAttribute(`skinIndex`,new xt(this.skinIndex,4)),e.setAttribute(`skinWeight`,new ze(this.skinWeight,4)),e.setIndex(this.index),e.computeVertexNormals(),hj(e),e}};function hj(e){let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let n=0;n<t.count;n++){let i=`${Math.round(t.getX(n)*2e4)}:${Math.round(t.getY(n)*2e4)}:${Math.round(t.getZ(n)*2e4)}:${e.attributes.aSlot.getX(n)}`;r.has(i)||r.set(i,[]),r.get(i).push(n)}for(let e of r.values()){if(e.length!==2)continue;let[t,r]=e,i=n.getX(t)+n.getX(r),a=n.getY(t)+n.getY(r),o=n.getZ(t)+n.getZ(r),s=Math.hypot(i,a,o)||1;s<1.5||(n.setXYZ(t,i/s,a/s,o/s),n.setXYZ(r,i/s,a/s,o/s))}}var gj=.192,_j=.27,vj=.05,yj=.028,bj=.145,xj=.044,Sj=.086,Cj=.078,wj=1.6,Tj=2.6,Ej=.012,Dj=e=>e<0?0:e>1?1:e;function Oj({waist:e,tip:t,tail:n,tipAt:r,tailAt:i,bootAt:a,tailCut:o=0}){return s=>{let c=Dj(s);if(c>=r){let e=(c-r)/(1-r);return Math.max(Ej,t*(1-e**+Tj)**.42)}if(c<=i){let e=(i-c)/i,t=Math.max(Ej,n*o);return t+(n-t)*(1-e**+Tj)**.42}return c>=a?e+(t-e)*((c-a)/(r-a))**+wj:e+(n-e)*((a-c)/(a-i))**+wj}}function kj({tipRise:e,tailRise:t,tipStart:n,tailStart:r,camber:i}){return a=>{let o=Dj(a);return(o>n?((o-n)/(1-n))**2.2*e:0)+(o<r?((r-o)/r)**2.1*t:0)+Math.sin(o*Math.PI)*i}}var Aj={allmountain:{tip:1.38,tail:1.22,tipAt:.85,tailAt:.12,bootAt:.44,tipRise:.09,tailRise:.04,tipStart:.74,tailStart:.16,camber:.007,tailCut:.2},carver:{tip:1.72,tail:1.5,tipAt:.88,tailAt:.08,bootAt:.44,tipRise:.06,tailRise:.018,tipStart:.82,tailStart:.09,camber:.011,tailCut:.55},racer:{tip:1.6,tail:1.38,tipAt:.9,tailAt:.05,bootAt:.43,tipRise:.055,tailRise:.012,tipStart:.85,tailStart:.06,camber:.013,tailCut:.82},freeride:{tip:1.2,tail:1.1,tipAt:.8,tailAt:.16,bootAt:.45,tipRise:.13,tailRise:.07,tipStart:.62,tailStart:.24,camber:.003,tailCut:.2},park:{tip:1.32,tail:1.3,tipAt:.84,tailAt:.16,bootAt:.48,tipRise:.095,tailRise:.088,tipStart:.74,tailStart:.26,camber:.005,tailCut:.2}},jj={freestyle:{nose:1.17,tail:1.17,noseAt:.87,tailAt:.13,rise:.062,tailRise:.062,camber:.004},allround:{nose:1.19,tail:1.15,noseAt:.88,tailAt:.12,rise:.07,tailRise:.05,camber:.006},carve:{nose:1.14,tail:1.11,noseAt:.9,tailAt:.09,rise:.052,tailRise:.03,camber:.009},powder:{nose:1.26,tail:1.06,noseAt:.84,tailAt:.09,rise:.11,tailRise:.028,camber:.002}};function Mj(e,t,n){return{length:t,bootAt:n,halfWidth:Oj(e),rise:kj(e),thickness:e=>.005+.015*Math.max(0,Math.sin(Dj(e)*Math.PI))**.8}}function Nj(e){let t=Aj[e.id]??Aj.allmountain,n=e.waistMm/2e3;return Mj({...t,waist:n,tip:n*t.tip,tail:n*t.tail},e.lengthCm/100,t.bootAt)}function Pj(e){let t=jj[e.id]??jj.allround,n=e.waistMm/2e3*1.04;return Mj({waist:n,tip:n*t.nose,tail:n*t.tail,tipAt:t.noseAt,tailAt:t.tailAt,bootAt:.5,tipRise:t.rise,tailRise:t.tailRise,tipStart:t.noseAt-.03,tailStart:t.tailAt+.03,camber:t.camber,tailCut:.35},e.lengthCm/100,.5)}Oj({waist:xj,tip:Sj,tail:Cj,tipAt:.84,tailAt:.14,bootAt:.44,tailCut:.23});var $={PELVIS:0,SPINE:1,CHEST:2,NECK:3,HEAD:4,UPPER_ARM_L:5,FOREARM_L:6,HAND_L:7,UPPER_ARM_R:8,FOREARM_R:9,HAND_R:10,THIGH_L:11,SHIN_L:12,FOOT_L:13,THIGH_R:14,SHIN_R:15,FOOT_R:16},Fj=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15],Ij=.295,Lj=.265,Rj=new G(.56,-.81,-.16).normalize(),zj=new G(.5,-.83,-.25).normalize(),Bj=e=>new G(e*.205,1.495,.012),Vj=e=>Bj(e).add(new G(e*Rj.x,Rj.y,Rj.z).multiplyScalar(Ij)),Hj=e=>Vj(e).add(new G(e*zj.x,zj.y,zj.z).multiplyScalar(Lj)),Uj=(()=>{let e=Array(17);e[$.PELVIS]=new G(0,1.02,0),e[$.SPINE]=new G(0,1.145,.004),e[$.CHEST]=new G(0,1.31,.012),e[$.NECK]=new G(0,1.565,.012),e[$.HEAD]=new G(0,1.64,-.006);for(let[t,n]of[[-1,$.UPPER_ARM_L],[1,$.UPPER_ARM_R]])e[n]=Bj(t),e[n+1]=Vj(t),e[n+2]=Hj(t);for(let[t,n]of[[-1,$.THIGH_L],[1,$.THIGH_R]])e[n]=new G(t*.098,.985,0),e[n+1]=new G(t*.102,.56,-.012),e[n+2]=new G(t*.104,bj,0);return e})(),Wj={thigh:Uj[$.THIGH_L].distanceTo(Uj[$.SHIN_L]),shin:Uj[$.SHIN_L].distanceTo(Uj[$.FOOT_L]),upperArm:Ij,forearm:Lj};function Gj(e){let t=Uj.map((e,t)=>{let n=new C;return n.name=Object.keys($)[t],n});return t.forEach((n,r)=>{let i=Fj[r];i<0?(n.position.copy(Uj[r]),e.add(n)):(n.position.copy(Uj[r]).sub(Uj[i]),t[i].add(n))}),e.updateMatrixWorld(!0),{bones:t,skeleton:new D(t),parent:Fj}}var Kj=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},qj=(e,t,n)=>n<=.001?[e,1]:n>=.999?[t,1]:[e,1-n,t,n];function Jj(e,t){return t>1.545?qj($.CHEST,$.NECK,Kj(1.56,1.61,t)):t>1.25?qj($.SPINE,$.CHEST,Kj(1.25,1.37,t)):qj($.PELVIS,$.SPINE,Kj(1.06,1.19,t))}function Yj(e,t){return t>1?qj($.PELVIS,$.SPINE,Kj(1.09,1.2,t)):qj($.PELVIS,e<0?$.THIGH_L:$.THIGH_R,1-Kj(.86,.99,t))}function Xj(e){let t=e<0?$.THIGH_L:$.THIGH_R;return(e,n)=>n>.78?qj($.PELVIS,t,1-Kj(.9,1.01,n)):n>.3?qj(t+1,t,Kj(.5,.63,n)):qj(t+2,t+1,Kj(.15,.26,n))}var Zj=new G,Qj=new G,$j=(e,t,n,r,i)=>(Qj.subVectors(t,e),Zj.set(n,r,i).sub(e),Zj.dot(Qj)/Qj.lengthSq());function eM(e){let t=e<0?$.UPPER_ARM_L:$.UPPER_ARM_R,n=Uj[t],r=Uj[t+1],i=Uj[t+2];return(e,a,o)=>{let s=$j(n,r,e,a,o);if(s<.55)return qj($.CHEST,t,Kj(-.14,.22,s));let c=$j(r,i,e,a,o);return qj(t,t+1,Kj(-.14,.14,c))}}var tM=[0,1,0],nM=[[.905,.2,.166],[.925,.204,.17],[.97,.196,.165],[1.02,.186,.156],[1.07,.175,.144],[1.12,.168,.128],[1.17,.172,.128],[1.23,.184,.134],[1.29,.198,.142],[1.35,.21,.15],[1.41,.226,.154],[1.455,.234,.15],[1.495,.224,.14],[1.525,.186,.124],[1.55,.134,.106],[1.57,.094,.092]],rM=[[1.555,.096,.094],[1.585,.088,.09],[1.62,.084,.088],[1.66,.086,.09],[1.682,.082,.086]],iM=[[-.075,.016,.02],[-.055,.044,.05],[-.025,.062,.068],[.015,.074,.08],[.06,.079,.082],[.11,.073,.077],[.17,.067,.07],[.22,.064,.067]],aM=[[0,.064,.067],[.03,.066,.066],[.07,.061,.062],[.12,.057,.058],[.17,.053,.054],[.215,.05,.05],[.235,.056,.056],[.265,.058,.057],[.272,.05,.05]],oM=[[.845,.11,.11],[.875,.154,.122],[.91,.17,.132],[.96,.172,.13],[1,.16,.12],[1.04,.142,.104]],sM=[[.94,.066,.07],[.915,.088,.096],[.88,.098,.11],[.84,.098,.11],[.76,.09,.1],[.68,.082,.092],[.62,.078,.088],[.6,.079,.088],[.585,.08,.088],[.57,.08,.088],[.55,.079,.086],[.53,.077,.083],[.51,.074,.08],[.46,.074,.082],[.4,.074,.082],[.34,.077,.086],[.29,.082,.094],[.265,.085,.099],[.24,.088,.104],[.22,.091,.108],[.2,.094,.112],[.17,.097,.118],[.155,.09,.11]];function cM(e,t,n){let r=0;for(let[n,i,a]of t){let t=(e-n)/i;r+=a*Math.exp(-t*t)}if(r<.004)return;let i=n*1.9;return e=>r*(Math.sin(3*e+i)*.7+Math.sin(5*e-i*1.4)*.3)}var lM=[[.575,.075,.075],[.24,.06,.05],[.93,.05,.03]],uM=[[1.15,.07,.03]],dM=[[.2,.05,.05]],fM=[[.05,.05,.065],[.2,.035,.035]];function pM(e,t){return new G().subVectors(Uj[t],Uj[e]).normalize().toArray()}function mM(e,t,n){let r=t<0?$.UPPER_ARM_L:$.UPPER_ARM_R,i=t<0?JA.sleeveL:JA.sleeveR;e.bind(eM(t));let a=pM(r,r+1),o=pM(r+1,r+2),s=Uj[r+1],c=Uj[r],l=iM.length+aM.length,u=(e,t,n,r,i)=>{let a=new G(...t),o=new G(0,1,0).cross(a).normalize(),s=new G().crossVectors(a,o).normalize();return n.map(([t,n,c],u)=>({bulge:cM(t,i,r+u),c:[e.x+a.x*t,e.y+a.y*t,e.z+a.z*t],ax:o.toArray(),az:s.toArray(),rx:n,rz:c,v:(r+u)/(l-1)}))},d=i[3]+(i[1]-i[3])*(iM.length/l),f=e.style.hide;e.paint({hide:uj.UPPER_ARM}),e.tube([...u(c,a,iM,0,dM),...u(s,o,aM.slice(0,2),iM.length,fM)],{seg:n,capStart:!0,uvRect:[i[0],i[3],i[2],d]}),e.paint({hide:f}),e.tube(u(s,o,aM,iM.length,fM),{seg:n,capStart:!0,capEnd:!0,uvRect:[i[0],d,i[2],i[1]]})}function hM(e,t){let n=t.torso;e.paint({slot:lj.JACKET,finish:dj.shell,hide:uj.CHEST}).bind((e,t)=>Jj(e,t));let r=nM.map(([e,t,n],r)=>({c:[0,e,.004],ax:[0,0,1],az:[1,0,0],rx:n,rz:t,bulge:cM(e,uM,r)}));e.tube(r,{seg:n,capStart:!0,uvRect:JA.torso}),e.paint({hide:uj.HEAD}),e.sweep([0,0,.012],tM,rM,{seg:Math.max(10,n-8),capEnd:!0,uvRect:[.52,.76,.98,.8]});let i=[],a=t.low?5:9;for(let e=0;e<=a;e++){let t=-1.15+e/a*2.3,n=.055*Math.cos(t*.68)**.6+.012;i.push({c:[Math.sin(t)*.118,1.565+Math.cos(t)*.012,.012+Math.cos(t)*.105],ax:[Math.cos(t),0,-Math.sin(t)],az:[0,1,0],rx:n*.9,rz:n})}e.tube(i,{seg:t.low?6:10,capStart:!0,capEnd:!0,uvRect:JA.hood}),e.paint({hide:uj.LEAD_ARM}),mM(e,-1,t.limb),e.paint({hide:uj.NONE}),mM(e,1,t.limb)}function gM(e,t){e.paint({slot:lj.PANTS,finish:dj.fabric,hide:uj.NONE}).bind((e,t)=>Yj(e,t)),e.sweep([0,0,.002],tM,oM,{seg:t.torso,capStart:!0,capEnd:!0,uvRect:JA.hips});for(let n of[-1,1]){let r=Uj[n<0?$.THIGH_L:$.THIGH_R],i=Uj[n<0?$.FOOT_L:$.FOOT_R],a=r.y-i.y,o=sM.map(([e,t,o],s)=>{let c=(r.y-e)/a;return{bulge:cM(e,lM,s+(n>0?5:0)),c:[r.x+(i.x-r.x)*c,e,r.z+(i.z-r.z)*c+(e<.3?.012:0)],ax:[0,0,1],az:[-1,0,0],rx:o,rz:t}});e.bind(Xj(n));let s=n<0?JA.legL:JA.legR;e.tube(o,{seg:t.limb,capStart:!0,uvRect:[s[0],s[3],s[2],s[1]]})}}var _M=1.22,vM=.075,yM=e=>new d().makeTranslation(e.x,e.y,e.z);function bM(e,t){let n=t.low?10:18;e.paint({slot:lj.FIXED,color:2106412,finish:dj.fabric}),e.sweep([0,0,-.012],[0,1,0],[[-.075,.066,.07],[-.03,.074,.08],[0,.08,.09,0,.004],[.03,.082,.094,0,.008],[.055,.08,.094,0,.008],[.075,.07,.085]],{seg:n,capEnd:!0}),e.paint({color:14463892,finish:dj.leather}),e.sweep([0,.052,-.058],[0,1,0],[[0,.03,.034],[.016,.022,.03],[.03,.012,.016]],{seg:8,capEnd:!0})}function xM(e,t){let n=t.low?14:28,r=t.low?8:16;e.paint({slot:lj.HELMET,finish:dj.plastic});let i=new De(.128,n,r,0,Math.PI*2,0,Math.PI*.6);i.scale(.98,1,1.14),i.rotateX(-.12),i.translate(0,.082,.006),e.addGeometry(i),i.dispose(),e.paint({slot:lj.FIXED,color:1514016,finish:dj.rubber});let a=new Ke(.121,.007,5,n);a.rotateX(Math.PI/2-.12),a.scale(.98,1,1.14),a.translate(0,.043,.012),e.addGeometry(a),a.dispose();for(let n of[-1,1]){let r=new De(.052,t.low?6:10,t.low?5:8);r.scale(.38,1.1,.92),r.translate(n*.116,.01,.016),e.addGeometry(r),r.dispose()}if(!t.low){e.paint({color:921620,finish:dj.rubber});for(let t of[-1,0,1])for(let n of[0,1]){let r=.03+n*.066;e.block(.014,.008,.044,t*(.05-n*.008),.205-n*.012-Math.abs(t)*.012,r-.035,.18+n*.26,0,-t*.34)}}}function SM(e,t){let n=t.low?10:20,r=[0,.05,-.116];e.paint({slot:lj.FIXED,color:1316637,finish:dj.rubber});let i=new Ke(.131,.019,4,t.low?10:20,Math.PI);i.rotateX(Math.PI/2-.05),i.scale(.98,.46,1.16),i.translate(0,.06,.012),e.addGeometry(i),i.dispose();let a=new De(.128,n,8,Math.PI*1.17,Math.PI*.66,Math.PI*.33,Math.PI*.32);a.scale(1.02,1,1.14),a.translate(0,.052,.012),e.addGeometry(a),a.dispose(),e.paint({slot:lj.LENS,finish:dj.lens});let o=new De(.131,n,8,Math.PI*1.2,Math.PI*.6,Math.PI*.36,Math.PI*.26);o.scale(1.02,1,1.14),o.translate(r[0],.052,.012),e.addGeometry(o),o.dispose()}function CM(e,t){e.paint({hide:uj.HEAD}).bind($.HEAD).transform(yM(Uj[$.HEAD])),bM(e,t),xM(e,t),SM(e,t),e.transform(null).paint({hide:uj.NONE})}function wM(e,t,n,r){let i=t<0?$.HAND_L:$.HAND_R,a=n.low?6:12;e.bind(i).transform(yM(Uj[i])),e.paint({slot:lj.GLOVES,finish:dj.leather,hide:r?uj.LEAD_ARM:uj.NONE}),e.sweep([0,0,.09],[0,0,-1],[[0,.06,.062],[.03,.058,.06],[.06,.05,.053],[.09,.043,.047]],{seg:a,capStart:!0}),e.paint({slot:lj.FIXED,color:1382172,finish:dj.rubber}),e.sweep([0,0,.018],[0,0,-1],[[0,.046,.05],[.016,.045,.049]],{seg:a}),e.paint({slot:lj.GLOVES,finish:dj.leather}),e.sweep([0,0,.004],[0,0,-1],[[0,.04,.044],[.035,.042,.05,t*.006],[.07,.042,.053,t*.012],[.1,.036,.052,t*.016],[.122,.024,.044,t*.016]],{seg:a,capEnd:!0});let o=n.low?2:4,s=.092/o;for(let r=0;r<o;r++){let i=.034-s*(r+.5)*(n.low?1:.98)-(n.low?0:.01),a=[],o=n.low?4:7;for(let e=0;e<=o;e++){let n=-.35*Math.PI+e/o*Math.PI*1.3;a.push(new G(t*Math.cos(n)*.04,i,-.075+Math.sin(n)*-.042))}let c=new Ee(a),l=new Lt(c,n.low?5:10,n.low?.024:.0135,n.low?4:6,!1);e.addGeometry(l),l.dispose()}let c=new Ee([new G(-t*.036,.028,-.03),new G(-t*.052,.038,-.07),new G(-t*.03,.04,-.112),new G(t*.012,.03,-.12)]),l=new Lt(c,n.low?4:8,.0155,n.low?4:6,!1);e.addGeometry(l),l.dispose(),n.low||(e.paint({slot:lj.FIXED,color:2106154,finish:dj.rubber}),e.block(.016,.076,.03,t*.05,-.006,-.1,0,t*.5),e.block(.014,.05,.05,t*.05,0,-.03)),e.transform(null).paint({hide:uj.NONE})}function TM(e,t,n){wM(e,-1,t,n),wM(e,1,t,!1)}function EM(e){let t=e<0?$.FOOT_L:$.FOOT_R;return{bone:t,matrix:yM(Uj[t])}}function DM(e,t,n){let r=t.map(([e,t,n,r])=>({c:[0,t,e],ax:[0,1,0],az:[1,0,0],rx:r,rz:n}));e.tube(r,{seg:n,capStart:!0,capEnd:!0})}function OM(e,t,n){let{bone:r,matrix:i}=EM(t),a=n.low?8:14,o=-bj;if(e.bind(r).transform(i),e.paint({slot:lj.FIXED,color:1777188,finish:dj.rubber}),e.block(.104,.024,.318,0,o+.012,-.015),e.block(.094,.015,.05,0,o+.008,-.178),e.block(.094,.015,.05,0,o+.008,.142),e.paint({color:2764600,finish:dj.plastic}),DM(e,[[.145,o+.05,.03,.028],[.12,o+.062,.05,.05],[.07,o+.078,.058,.064],[0,o+.085,.06,.07],[-.055,o+.07,.058,.056],[-.11,o+.055,.056,.044],[-.16,o+.048,.048,.034],[-.186,o+.044,.024,.02]],a),e.paint({color:3422789,finish:dj.plastic}),e.sweep([0,o+.1,.018],new G(0,1,-.19).normalize().toArray(),[[0,.061,.078],[.07,.062,.076],[.14,.06,.07],[.195,.062,.073],[.2,.05,.06]],{seg:a,capEnd:!0}),n.low)e.transform(null);else{for(let[n,r,i]of[[.078,-.078,.07],[.098,-.02,.074],[.16,-.043,.09],[.222,-.058,.09]])e.paint({color:13225686,finish:dj.metal}),e.block(i,.012,.018,t*.016,o+n,r-.038,.26,t*.1,0),e.paint({color:14231086,finish:dj.plastic}),e.block(.018,.014,.034,t*(i/2+.012),o+n,r-.035,.2);e.paint({color:1316379,finish:dj.rubber}),e.sweep([0,o+.285,.002],[0,1,0],[[0,.066,.078],[.03,.065,.077]],{seg:a}),e.transform(null)}}function kM(e,t,n){let{bone:r,matrix:i}=EM(t),a=n.low?8:14,o=-bj;if(e.bind(r).transform(i),e.paint({slot:lj.FIXED,color:1513758,finish:dj.rubber}),e.block(.112,.03,.31,0,o+.015,-.02),e.paint({color:3817289,finish:dj.fabric}),DM(e,[[.135,o+.062,.03,.03],[.11,o+.074,.056,.058],[.05,o+.092,.062,.074],[-.01,o+.094,.06,.07],[-.08,o+.072,.058,.05],[-.14,o+.06,.056,.04],[-.18,o+.056,.04,.03]],a),e.paint({color:4936029,finish:dj.fabric}),e.sweep([0,o+.1,.016],new G(0,1,-.1).normalize().toArray(),[[0,.06,.076],[.08,.06,.072],[.17,.06,.07],[.205,.064,.074],[.215,.05,.06]],{seg:a,capEnd:!0}),!n.low){e.paint({color:15264494,finish:dj.fabric});for(let t=0;t<5;t++)e.block(.076,.006,.01,0,o+.12+t*.03,-.052-t*.004,.1)}e.transform(null)}function AM(e,t,n){let r=n?kM:OM;r(e,-1,t),r(e,1,t)}function jM(e,t){let n=t.low?4:8;for(let r of[-1,1]){let i=r<0?$.HAND_L:$.HAND_R,a=Uj[i].clone().add(new G(0,0,-.075));e.bind(i).transform(yM(a)),e.paint({slot:lj.FIXED,color:1843239,finish:dj.rubber}),e.sweep([0,.07,0],[0,-1,0],[[0,.028,.028],[.018,.024,.024],[.13,.019,.019],[.17,.023,.023],[.18,.012,.012]],{seg:n,capStart:!0}),e.paint({slot:lj.POLE,finish:[.28,.5]}),e.sweep([0,-.1,0],[0,-1,0],[[0,.0098,.0098],[_M*.36,.0088,.0088]],{seg:n}),e.paint({slot:lj.FIXED,color:2106412,finish:[.3,.55]}),e.sweep([0,-.1-_M*.36,0],[0,-1,0],[[0,.0088,.0088],[_M*.64-.1,.0052,.0052]],{seg:n});let o=-1.13;e.paint({color:1184792,finish:dj.rubber}),e.sweep([0,o,0],[0,1,0],[[-.002,.008,.008],[.004,.046,.046],[.012,.042,.042],[.02,.009,.009]],{seg:t.low?6:12,capStart:!0,capEnd:!0}),e.paint({color:12568013,finish:dj.metal}),e.sweep([0,o,0],[0,-1,0],[[0,.0048,.0048],[.09,8e-4,8e-4]],{seg:4,capEnd:!0}),e.transform(null)}}var MM=_M,NM=7,PM=.3,FM=new H(.035,.04,.05),IM=9,LM=.0016,RM=.62,zM={uFillGround:{value:new H(.68,.78,.94)},uFillSky:{value:new H(.5,.62,.86)},uFillRim:{value:new H(.86,.92,1)},uFillAmount:{value:.3},uFrost:{value:0}},BM=`
uniform vec3 uFillGround;
uniform vec3 uFillSky;
uniform vec3 uFillRim;
uniform float uFillAmount;
uniform float uFrost;
`,VM=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 viewDir = normalize(vViewPosition);
  float upness = dot(normal, worldUp);
  float facing = max(0.0, dot(normal, viewDir));
  vec3 hemi = mix(uFillGround, uFillSky, upness * 0.5 + 0.5);
  reflectedLight.indirectDiffuse += hemi * uFillAmount * 1.9 * diffuseColor.rgb;
  reflectedLight.indirectSpecular += uFillRim * uFillAmount * pow(1.0 - facing, 3.2) * (0.16 + 0.5 * diffuseColor.rgb);
}
`,HM=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  float frost = smoothstep(0.35, 0.9, dot(normal, worldUp)) * uFrost;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uFillRim * 0.85, clamp(frost, 0.0, 0.3));
}
`;function UM(e){for(let t of Object.keys(zM))e.uniforms[t]=zM[t]}function WM(e){let t=Array.from({length:NM},()=>new H(1,1,1)),n=new Pt(0,0,0,0),i=new r({map:e.mask,bumpMap:e.height,bumpScale:1.6,vertexColors:!0,roughness:1,metalness:1});return i.onBeforeCompile=r=>{UM(r),r.uniforms.uPalette={value:t},r.uniforms.uHidden={value:n},r.uniforms.uWeave={value:e.weave},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        ${BM}
        uniform vec3 uPalette[${NM}];
        uniform sampler2D uWeave;
        varying vec2 vRiderPbr;
        varying float vRiderSlot;`).replace(`#include <map_fragment>`,`
        int riderSlot = int(vRiderSlot + 0.5);
        if (riderSlot == 1 || riderSlot == 2) {
          vec3 mask = texture2D(map, vMapUv).rgb;
          vec3 cloth = uPalette[riderSlot];
          vec3 trimColor = mix(vec3(${FM.r}, ${FM.g}, ${FM.b}), cloth, ${PM.toFixed(2)});
          diffuseColor.rgb = mix(cloth, trimColor, mask.g) * (1.0 - 0.58 * mask.b * (1.0 - mask.g));
          #ifndef RIDER_LOW
          // Valleys of the painted folds stay darker, and each thread catches a little light of its own.
          float foldHeight = texture2D(bumpMap, vBumpMapUv).r;
          diffuseColor.rgb *= 1.0 + (foldHeight - 0.5) * ${RM.toFixed(2)};
          diffuseColor.rgb *= 0.86 + 0.3 * texture2D(uWeave, vMapUv * ${IM.toFixed(1)}).g;
          #endif
        } else if (riderSlot > 0) {
          diffuseColor.rgb = uPalette[riderSlot];
        }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vRiderPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vRiderPbr.y;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        #ifndef RIDER_LOW
        if (riderSlot == 1 || riderSlot == 2) {
          float thread = texture2D(uWeave, vMapUv * ${IM.toFixed(1)}).r;
          normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(thread), dFdy(thread)) * ${LM}, faceDirection);
        }
        #endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${VM}`).replace(`#include <dithering_fragment>`,`${HM}
        #include <dithering_fragment>
        gl_FragColor.a = 0.0;`)},i.customProgramCacheKey=()=>`rider_body_v2`,{mat:i,palette:t,hidden:n,setLow:t=>{let n=t?null:e.height;i.bumpMap!==n&&(i.bumpMap=n,i.defines=i.defines||{},t?i.defines.RIDER_LOW=1:delete i.defines.RIDER_LOW,i.needsUpdate=!0)}}}function GM(e){let t={uFlex:{value:0},uChatter:{value:0},uBend:{value:0},uSink:{value:0},uRoll:{value:0},uFlow:{value:0},uSnowLit:{value:new H(1,1.04,1.12)},uSnowShade:{value:new H(.32,.45,.68)}},n=new r({map:e,vertexColors:!0,roughness:1,metalness:1});return n.transparent=!0,n.blending=5,n.blendEquation=100,n.blendSrc=204,n.blendDst=205,n.blendEquationAlpha=100,n.blendSrcAlpha=200,n.blendDstAlpha=205,n.onBeforeCompile=e=>{UM(e),Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        ${BM}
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
        #endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vDeck.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vDeck.z;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${VM}`).replace(`#include <dithering_fragment>`,`${HM}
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
        gl_FragColor.a = deckAlpha;`)},n.customProgramCacheKey=()=>`rider_deck_v1`,{mat:n,uniforms:t}}var KM={high:{torso:30,limb:16,low:!1},low:{torso:14,limb:8,low:!0}};function qM(e,t){let n=new mj;return gM(n,t),hM(n,t),CM(n,t),TM(n,t,e),AM(n,t,e),e||jM(n,t),n.toGeometry()}function JM(e){let t=Gj(e),{mat:n,palette:r,hidden:i,setLow:a}=WM(cj()),o=new Map,s=(e,t)=>{let n=`${e?`board`:`ski`}:${t}`;return o.has(n)||o.set(n,qM(e,KM[t])),o.get(n)},c=new Te(s(!1,`high`),n);return c.name=`rider_body`,c.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0,e.add(c),c.bind(t.skeleton),{mesh:c,rig:t,palette:r,hidden:i,use:(e,t)=>{let n=s(e,t);c.geometry!==n&&(c.geometry=n)},setLow:a}}var YM=[160,1024],XM=[256,1024];function ZM(e,t,n,r,i){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,i),a.addColorStop(.11,r),a.addColorStop(.9,r),a.addColorStop(1,i),e.fillStyle=a,e.fillRect(0,0,t,n)}function QM(e,t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.moveTo(0,n+r);for(let a=0;a<=7;a++){let o=a/7*t,s=(Math.sin(i+a*2.4)*.5+.5)*r;e.lineTo(o,n-s+(a%2?r*.4:0))}e.lineTo(t,n+r*2.4),e.lineTo(0,n+r*2.4),e.fill()}var $M={mountains(e,t,n,r){e.globalAlpha=.9,QM(e,t,n*.3,44,1.2,r.accent),e.globalAlpha=.55,QM(e,t,n*.36,34,3.1,`#ffffff`),e.globalAlpha=1,QM(e,t,n*.74,30,2.2,r.accent),e.fillStyle=r.base,e.fillRect(0,n*.8,t,7)},chevrons(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=11;for(let r=0;r<7;r++){let i=n*.1+r*34;e.beginPath(),e.moveTo(0,i+30),e.lineTo(t/2,i),e.lineTo(t,i+30),e.stroke()}e.fillStyle=r.accent,e.fillRect(t*.46,n*.42,t*.08,n*.46)},race(e,t,n,r){e.fillStyle=r.accent,e.fillRect(t*.14,0,t*.1,n),e.fillRect(t*.76,0,t*.1,n),e.fillRect(0,n*.84,t,26),e.fillRect(0,n*.12,t,16),e.fillStyle=r.text,e.font=`bold 54px system-ui, sans-serif`,e.textAlign=`center`,e.fillText(`GS`,t/2,n*.84-16)},contours(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=3;for(let r=0;r<14;r++){let i=18+r*18;e.globalAlpha=.9-r*.045,e.beginPath(),e.ellipse(t*.55,n*.72,i*.62,i*1.5,.25,0,Math.PI*2),e.stroke()}e.globalAlpha=1,e.fillStyle=r.accent,e.beginPath(),e.moveTo(t/2,n*.04),e.lineTo(t*.86,n*.13),e.lineTo(t*.14,n*.13),e.fill()},blocks(e,t,n,r){let i=[r.accent,`#ffffff`,r.accent];for(let r=0;r<12;r++){e.fillStyle=i[r%3],e.globalAlpha=r%3==1?.75:1;let a=r*n/12;e.beginPath(),e.moveTo(r%2?0:t,a),e.lineTo(r%2?t*.74:t*.26,a+26),e.lineTo(r%2?0:t,a+58),e.fill()}e.globalAlpha=1},rosettes(e,t,n,r){e.fillStyle=r.accent;for(let i=0;i<46;i++){let a=i*47.3%1*t+i%2*8,o=i*.0217%1*n;e.beginPath(),e.ellipse(a,o,13,18,i,0,Math.PI*1.6),e.lineWidth=7,e.strokeStyle=r.accent,e.stroke()}},sun(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=7;let i=n*.62;for(let n of[34,62,92])e.beginPath(),e.arc(t/2,i,n,0,Math.PI*2),e.stroke();for(let n=0;n<24;n++){let r=n/24*Math.PI*2;e.beginPath(),e.moveTo(t/2+Math.cos(r)*98,i+Math.sin(r)*98),e.lineTo(t/2+Math.cos(r)*150,i+Math.sin(r)*150),e.stroke()}},slash(e,t,n,r){e.fillStyle=r.accent;for(let r=0;r<5;r++)e.beginPath(),e.moveTo(0,n*.5+r*44),e.lineTo(t,n*.3+r*44),e.lineTo(t,n*.3+r*44+16+r*3),e.lineTo(0,n*.5+r*44+16+r*3),e.fill()},wave(e,t,n,r){e.strokeStyle=r.accent;for(let r=0;r<6;r++){e.lineWidth=10-r,e.beginPath();for(let i=0;i<=n;i+=16){let n=t/2+Math.sin(i*.012+r*.5)*(40+r*14);i===0?e.moveTo(n,i):e.lineTo(n,i)}e.stroke()}}},eN={allmountain:`mountains`,carver:`chevrons`,racer:`race`,freeride:`contours`,park:`blocks`,freestyle:`rosettes`,allround:`sun`,carve:`slash`,powder:`wave`};function tN(e,t,n,r){e.save(),e.translate(t*.5,n*.4),e.rotate(-Math.PI/2),e.fillStyle=r.art.text,e.textAlign=`center`,e.textBaseline=`middle`;let i=Math.round(t*.3),a=r.name.toUpperCase();do e.font=`800 ${i}px system-ui, -apple-system, sans-serif`,i-=2;while(e.measureText(a).width>n*.36&&i>12);e.shadowColor=`rgba(0,0,0,0.45)`,e.shadowBlur=5,e.fillText(a,0,0),e.restore()}var nN=new Map;function rN(e,t){if(nN.has(e.id))return nN.get(e.id);let[n,r]=t?XM:YM,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);ZM(a,n,r,e.art.base,e.art.accent),($M[eN[e.id]]??$M.mountains)(a,n,r,e.art),tN(a,n,r,e);let o=new Ot(i);return o.colorSpace=be,o.anisotropy=8,nN.set(e.id,o),o}var iN=[-.985,-.88,-.6,-.22,.22,.6,.88,.985],aN=[.56,.84,.97,1,1,.97,.84,.56],oN=.0022,sN=[.26,.82],cN=[.42,.05],lN=[.3,.05],uN=[.4,.05],dN=[.3,.75],fN={left:-Math.PI/2+.26,right:-Math.PI/2-.1},pN=class{constructor(){this.pos=[],this.uv=[],this.color=[],this.deck=[],this.index=[],this.count=0}point(e,t,n,r,i,a,o,s){this.pos.push(e,t,n),this.uv.push(r,i);let c=mN.set(a);return this.color.push(c.r,c.g,c.b),this.deck.push(o,s[0],s[1]),this.count++}strip(e,t,n,r,i){let a=this.count,o=0;e.forEach((e,a)=>{let s=t(e,a);o=s.length;for(let[t,a,o]of s)this.point(t,a,e.z,o,e.t,n,r,i)});for(let t=0;t+1<e.length;t++)for(let e=0;e+1<o;e++){let n=a+t*o+e;this.index.push(n,n+1,n+o,n+1,n+o+1,n+o)}}geometry(e,t,n,r,i){t&&e.applyMatrix4(t);let a=e.attributes.position,o=this.count;for(let e=0;e<a.count;e++)this.point(a.getX(e),a.getY(e),a.getZ(e),.5,i,n,0,r);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(o+e.index.getX(t));else for(let e=0;e<a.count;e++)this.index.push(o+e);e.dispose()}box(e,t,n,r,i,a,o,s,c,l=0,u=0){let d=new U(e,t,n);l&&d.rotateX(l),u&&d.rotateY(u),d.translate(r,i,a),this.geometry(d,null,o,s,c)}build(){let e=new j;return e.setAttribute(`position`,new ze(this.pos,3)),e.setAttribute(`uv`,new ze(this.uv,2)),e.setAttribute(`color`,new ze(this.color,3)),e.setAttribute(`aDeck`,new ze(this.deck,3)),e.setIndex(this.index),e.computeVertexNormals(),e}},mN=new H;function hN(e,t){let n=[];for(let r=0;r<=t;r++){let i=r/t,a=.5-.5*Math.cos(i*Math.PI),o=i*.45+a*.55;n.push({t:o,z:(e.bootAt-o)*e.length,hw:e.halfWidth(o),y:e.rise(o),th:e.thickness(o)})}return n}function gN(e,t,n,r){let i=hN(t,n);e.strip(i,e=>iN.map((t,n)=>[t*e.hw,e.y+e.th*aN[n],(t+1)/2]),16777215,1,[.34,.08]),e.strip(i,e=>[[-e.hw,e.y+oN,0],[-e.hw*.985,e.y+e.th*.56,0]],r,0,cN),e.strip(i,e=>[[e.hw*.985,e.y+e.th*.56,1],[e.hw,e.y+oN,1]],r,0,cN),e.strip(i,e=>[[-e.hw,e.y,0],[-e.hw,e.y+oN,0]],13028564,0,sN),e.strip(i,e=>[[e.hw,e.y+oN,1],[e.hw,e.y,1]],13028564,0,sN),e.strip(i,e=>[[e.hw,e.y,1],[-e.hw,e.y,0]],1382430,0,lN)}function _N(e,t,n){let r=t.bootAt,i=t.rise(r)+t.thickness(r),a=2303790,o=14231086;if(e.box(.066,.012,.56,0,i+.006,0,3159357,uN,r),e.box(.082,.03,.074,0,i+.027,-.2,a,uN,r),e.box(.1,.022,.03,0,i+.056,-.176,3817289,uN,r),e.box(.05,.014,.036,0,i+.072,-.21,o,uN,r,-.22),e.box(.08,.034,.082,0,i+.029,.196,a,uN,r),e.box(.074,.03,.05,0,i+.064,.196,3817289,uN,r,.2),e.box(.026,.012,.09,0,i+.085,.222,o,uN,r,.5),!n){e.box(.012,.012,.03,.044,i+.018,-.226,13028564,dN,r),e.box(.012,.012,.03,-.044,i+.018,-.226,13028564,dN,r);for(let t of[-1,1])e.box(.006,.006,.13,t*.052,i+.024,.16,11449532,dN,r,-.16),e.box(.018,.012,.042,t*.056,i+.014,.102,1316379,uN,r,-.16)}}function vN(e,t){let n=new pN;return gN(n,e,t?26:64,2106411),_N(n,e,t),n.build()}function yN(e,t,n,r,i){let a=.5,o=t.rise(a)+t.thickness(a),s=new d().compose(new G(0,o,n),new N().setFromAxisAngle(new G(0,1,0),r),new G(1,1,1)),c=1777188,l=(t,n,r,i,o,c,l,u,d=0)=>{let f=new U(t,n,r);d&&f.rotateX(d),f.translate(i,o,c),e.geometry(f,s,l,u,a)},u=new Ge(.075,.08,.012,i?10:20);if(u.translate(0,.006,0),e.geometry(u,s,3817289,uN,a),l(.128,.012,.3,0,.016,-.015,c,uN),l(.012,.075,.1,-.064,.058,.09,c,uN),l(.012,.075,.1,.064,.058,.09,c,uN),l(.128,.06,.012,0,.05,.142,c,uN),l(.11,.21,.012,0,.17,.156,2830135,uN,.16),!i){l(.13,.03,.06,0,.11,-.03,14231086,uN,.34),l(.128,.022,.05,0,.066,-.13,2369326,uN,-.5);for(let e of[-1,1])l(.01,.018,.018,e*.07,.05,-.03,13028564,dN)}}function bN(e,t){let n=new pN;return gN(n,e,t?28:72,1777188),yN(n,e,-_j,fN.left,t),yN(n,e,_j,fN.right,t),n.build()}var xN=10,SN=24,CN=3.8,wN=2.6,TN=38,EN=1.98,DN=28,ON=2.8,kN=16,AN=.95,jN=.012,MN=38,NN=e=>{e.blendEquationAlpha=100,e.blendSrcAlpha=200,e.blendDstAlpha=201};function PN(e){return e.blending=5,e.blendEquation=100,e.blendSrc=208,e.blendDst=200,NN(e),e}function FN(){let e=new re(1,1,xN,SN);e.rotateX(-Math.PI/2);let t=e.attributes.uv;for(let e=0,n=0;e<=SN;e++)for(let r=0;r<=xN;r++,n++)t.setXY(n,r/xN,e/SN);let n={uTint:{value:new H(.18,.29,.5)},uStrength:{value:.9}},r=PN(new Dt({color:16777215,opacity:1,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4}));r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vSheetUv;
void main() {
  vSheetUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`uniform float opacity;`,`uniform float opacity;
uniform vec3 uTint;
uniform float uStrength;
varying vec2 vSheetUv;`).replace(`gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );`,`
        float sideFade = smoothstep(0.0, 0.14, vSheetUv.x) * (1.0 - smoothstep(0.86, 1.0, vSheetUv.x));
        float endFade = smoothstep(0.0, 0.06, vSheetUv.y) * (1.0 - smoothstep(0.88, 1.0, vSheetUv.y));
        float shade = clamp((1.0 - getShadowMask()) * uStrength * sideFade * endFade, 0.0, 1.0);
        gl_FragColor = vec4(mix(vec3(1.0), uTint, shade), 1.0);`)},r.customProgramCacheKey=()=>`rider_sun_sheet_v1`;let i=new te(e,r);return i.receiveShadow=!0,i.frustumCulled=!1,i.renderOrder=1,{mesh:i,geo:e,uniforms:n}}function IN(e){let t=new Float32Array(34*e*3),n=new Float32Array(34*e),r=new Float32Array(34*e),i=[];for(let t=0;t<e;t++){let e=t*34;for(let t=0;t<kN;t++){let n=e+t*2;i.push(n,n+2,n+1,n+1,n+2,n+3)}for(let t=0;t<=kN;t++)n[e+t*2]=-1,n[e+t*2+1]=1,r[e+t*2]=r[e+t*2+1]=Math.min(1,Math.min(t,kN-t)/2.5)}let a=new j;a.setAttribute(`position`,new x(t,3).setUsage(Ne)),a.setAttribute(`aAcross`,new x(n,1)),a.setAttribute(`aEnd`,new x(r,1)),a.setIndex(i);let o={uTint:{value:new H(.22,.32,.52)},uOpacity:{value:.8}},s=PN(new A({uniforms:o,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`attribute float aAcross; attribute float aEnd; varying float vAcross; varying float vEnd;
      void main() { vAcross = aAcross; vEnd = aEnd; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uTint; uniform float uOpacity; varying float vAcross; varying float vEnd;
      void main() {
        float k = (1.0 - smoothstep(0.25, 1.0, abs(vAcross))) * vEnd * uOpacity;
        gl_FragColor = vec4(mix(vec3(1.0), uTint, k), 1.0);
      }`})),c=new te(a,s);return c.frustumCulled=!1,c.renderOrder=2,{mesh:c,pos:t,geo:a,uniforms:o}}function LN(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,`rgba(16,26,48,0.9)`),n.addColorStop(.5,`rgba(16,26,48,0.42)`),n.addColorStop(1,`rgba(16,26,48,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new ut({map:new Ot(e),transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205});NN(r);let i=new re(2.6,3.6).rotateX(-Math.PI/2),a=new te(i,r);return a.renderOrder=2,a.frustumCulled=!1,{mesh:a,mat:r}}function RN(){let e=new re(.46,.34,8,4);e.translate(0,.17,0),e.rotateX(-.5);let t={uTime:{value:0},uAmount:{value:0},uLit:{value:new H(.95,.98,1.05)},uShade:{value:new H(.3,.44,.66)}},n=new A({uniforms:t,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,vertexShader:`uniform float uTime; varying vec2 vUv;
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
      }`});NN(n);let r=new te(e,n);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=3,{mesh:r,uniforms:t}}function zN(e,t){let n=FN(),r=IN(2),i=LN();e.add(n.mesh,r.mesh,i.mesh);let a=new G,o=new G,s=new G,c=new G,l=new G,u=new d,f=(e,r,i,a,o)=>{let s=Math.hypot(r.x,r.z),c=s>.05?-r.x/s:0,l=s>.05?-r.z/s:1,u=l,d=-c,f=r.y/Math.max(.05,s),p=DN;for(let n=1;n<=DN;n++)if(e.y+EN-n*f<=t.sampleHeight(e.x+c*n,e.z+l*n)){p=n;break}let m=wN+Math.max(9,Math.min(TN,p*1.32+5)),h=n.geo.attributes.position,g=0;for(let n=0;n<=SN;n++){let r=n/SN,i=-2.6+(.52*r+.48*r*r)*m,a=e.x+c*i,o=e.z+l*i,s=.032+Math.max(0,i)*.004;for(let e=0;e<=xN;e++,g++){let n=(e/xN*2-1)*CN,r=a+u*n,i=o+d*n;h.setXYZ(g,r,t.sampleHeight(r,i)+s,i)}}h.needsUpdate=!0,n.uniforms.uStrength.value=.9*a*Math.max(0,1-o/ON),n.uniforms.uTint.value.setRGB(i?.16:.18,i?.23:.29,i?.48:.5)},p=(e,n,i,a,o,s,c,l)=>{let u=Math.max(.28,c.y),d=-c.x/u,f=-c.z/u,p=Math.hypot(d,f);p>2.4&&(d*=2.4/p,f*=2.4/p);let m=r.pos,h=Math.hypot(i.right.x,i.right.z)||1,g=i.right.x/h,_=i.right.z/h,v=e*17*6;for(let e=0;e<=kN;e++){let r=e/kN,c=(r-a.bootAt)*a.length-s,u=Math.max(.008,l+a.rise(r)),p=n.x+i.right.x*o+i.fwd.x*c+d*u*.85,h=n.z+i.right.z*o+i.fwd.z*c+f*u*.85,y=a.halfWidth(r)+.036+u*.34;for(let e of[-1,1]){let n=p+g*y*e,r=h+_*y*e;m[v++]=n,m[v++]=t.sampleHeight(n,r)+jN,m[v++]=r}}},m=(e,t,n,r,d)=>{a.copy(e.normal).normalize();let f=Math.max(.24,t.y),p=Math.min(18,n/f*.65);i.mesh.position.set(e.x-t.x*p,e.terrainY+.1+Math.min(.35,n*.015),e.z-t.z*p),o.set(-t.x,0,-t.z),o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),s.copy(o).addScaledVector(a,-o.dot(a)).normalize(),c.crossVectors(s,a).normalize(),l.crossVectors(c,s).normalize(),u.makeBasis(c,l,s),i.mesh.quaternion.setFromRotationMatrix(u);let m=1+n*.14;i.mesh.scale.set(m*1.05,1,m*(r?1:Math.min(2.6,1+.65/f)));let h=!e.grounded||d?.85:.48;i.mat.opacity=Math.max(.16,1-n/32)*h*(r?.36:.72)};return{update:(e,t,a,o,{isStorm:s,isAlpenglow:c,sunVis:l,thirdPerson:u})=>{let d=Math.max(0,e.y-e.terrainY),h=!e.crashed&&!s&&l>.08&&d<ON;n.mesh.visible=h,h&&f(e,o,c,l,d);let g=!e.crashed&&d<AN;if(r.mesh.visible=g,g){for(let n=0;n<a.length;n++){let r=a[n];p(n,e,t,r.shape,r.lat,r.lead,o,d)}r.geo.setDrawRange(0,a.length*kN*6),r.geo.attributes.position.needsUpdate=!0;let n=Math.max(0,1-d/AN);r.uniforms.uOpacity.value=(s?.56:h?.68:.88)*n,s?r.uniforms.uTint.value.setRGB(.5,.55,.62):c?r.uniforms.uTint.value.setRGB(.2,.25,.48):r.uniforms.uTint.value.setRGB(.22,.32,.52)}let _=!e.crashed&&d<MN&&(!e.grounded&&d>.45||u&&(s||l<=.15));i.mesh.visible=_,_&&m(e,o,d,s,u)},hide:()=>{n.mesh.visible=!1,r.mesh.visible=!1,i.mesh.visible=!1}}}var BN=.9,VN=.02,HN=.028,UN=new G(0,1,0);function WN(){let{mat:e,uniforms:t}=GM(null),n=new te(new j,e);n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1;let r=RN();return n.add(r.mesh),{mesh:n,uniforms:t,bow:r}}function GN(e){let t=new He;e.add(t);let n=WN(),r=WN(),i=WN();i.bow.mesh.removeFromParent(),t.add(n.mesh,r.mesh,i.mesh);let a=new Map,o=new Map,s=(e,t)=>(o.has(e.id)||o.set(e.id,t?Pj(e):Nj(e)),o.get(e.id)),c=(e,t,n)=>{let r=`${e.id}:${n?`low`:`high`}`;if(!a.has(r)){let i=s(e,t);a.set(r,t?bN(i,n):vN(i,n))}return a.get(r)},l={isBoard:!1,model:null,low:!1,shape:null},u={left:new G,right:new G},d=new N,f=new N,p=()=>{let{model:e,isBoard:t,low:a}=l;if(!e)return;let o=s(e,t);l.shape=o;let p=rN(e,t);n.mesh.visible=!t,r.mesh.visible=!t,i.mesh.visible=t;for(let o of t?[i]:[n,r])o.mesh.geometry=c(e,t,a),o.mesh.material.map!==p&&(o.mesh.material.map=p,o.mesh.material.needsUpdate=!0);let m=o.rise(o.bootAt)+o.thickness(o.bootAt);if(t){let e=m+yj+bj;u.left.set(0,e,-_j),u.right.set(0,e,_j),d.setFromAxisAngle(UN,fN.left),f.setFromAxisAngle(UN,fN.right)}else{let e=m+vj+bj;u.left.set(0,e,0),u.right.set(0,e,0),d.identity(),f.identity()}for(let e of[n,r])e.bow.mesh.position.set(0,o.rise(BN)+.01,(o.bootAt-BN)*o.length)},m=(e,t)=>{l.model=e,l.isBoard=t,p()};return m(ct[0],!1),{pivot:t,left:n,right:r,board:i,state:l,anchors:u,yawL:d,yawR:f,setModel:m,setLow:e=>{l.low!==e&&(l.low=e,p())},feetMeshes:()=>l.isBoard?[i.mesh,i.mesh]:[n.mesh,r.mesh],halfGap:()=>l.isBoard?0:gj,cushion:e=>e?VN:HN}}var KN=.998,qN=new G,JN=new G,YN=new G,XN=new d,ZN=new G,QN=new G,$N=new G,eP=new G,tP=new N,nP=new N;function rP(e,t,n){return JN.copy(t).negate().normalize(),YN.copy(n).negate().addScaledVector(JN,n.dot(JN)),YN.lengthSq()<1e-6&&YN.set(JN.y,-JN.x,.3),YN.addScaledVector(JN,-YN.dot(JN)).normalize(),qN.crossVectors(JN,YN),XN.makeBasis(qN,JN,YN),e.setFromRotationMatrix(XN)}var iP=(e,t)=>new G().subVectors(Uj[t],Uj[e]).normalize();function aP(e,t,n){return rP(new N,iP(e,t),n).invert()}function oP(e){let{bones:t,parent:n}=e,r=t.map(()=>new G),i=t.map(()=>new N),a=t.map((e,t)=>n[t]<0?new G:new G().subVectors(Uj[t],Uj[n[t]])),o=new G(0,0,-1),s=new G(-.35,0,1),c=new G(.35,0,1),l={[$.THIGH_L]:aP($.THIGH_L,$.SHIN_L,o),[$.SHIN_L]:aP($.SHIN_L,$.FOOT_L,o),[$.THIGH_R]:aP($.THIGH_R,$.SHIN_R,o),[$.SHIN_R]:aP($.SHIN_R,$.FOOT_R,o),[$.UPPER_ARM_L]:aP($.UPPER_ARM_L,$.FOREARM_L,s),[$.FOREARM_L]:aP($.FOREARM_L,$.HAND_L,s),[$.UPPER_ARM_R]:aP($.UPPER_ARM_R,$.FOREARM_R,c),[$.FOREARM_R]:aP($.FOREARM_R,$.HAND_R,c)},u=(e,t)=>{let o=n[e];i[e].copy(i[o]).multiply(t),r[e].copy(a[e]).applyQuaternion(i[o]).add(r[o])},d=e=>{let t=n[e];r[e].copy(a[e]).applyQuaternion(i[t]).add(r[t])},f=(e,t,n)=>{rP(i[e],t,n).multiply(l[e])},p=(e,t,n,i,a,o,s)=>{d(e);let c=r[e];ZN.subVectors(i,c);let l=ZN.length()||1e-4,u=Math.min(Math.max(l,Math.abs(o-s)+.02),(o+s)*KN);ZN.multiplyScalar(1/l);let p=(o*o-s*s+u*u)/(2*u),m=Math.sqrt(Math.max(0,o*o-p*p));QN.copy(a).addScaledVector(ZN,-a.dot(ZN)),QN.lengthSq()<1e-6&&QN.set(0,0,-1).addScaledVector(ZN,ZN.z),QN.normalize(),$N.copy(c).addScaledVector(ZN,p).addScaledVector(QN,m),r[t].copy($N),r[n].copy(c).addScaledVector(ZN,u),eP.subVectors($N,c).normalize(),f(e,eP,QN),eP.subVectors(r[n],$N).normalize(),f(t,eP,QN)};return{P:r,Q:i,chain:u,solveLeg:(e,t,n,r)=>{p(e,e+1,e+2,t,r,Wj.thigh,Wj.shin),i[e+2].copy(n)},solveArm:(e,t,n,r)=>{p(e,e+1,e+2,t,r,Wj.upperArm,Wj.forearm),i[e+2].copy(n)},commit:()=>{t[$.PELVIS].position.copy(r[$.PELVIS]),t[$.PELVIS].quaternion.copy(i[$.PELVIS]);for(let e=1;e<t.length;e++)nP.copy(i[n[e]]).invert(),tP.copy(nP).multiply(i[e]),t[e].quaternion.copy(tP)}}}var sP=-1.22,cP={tall:.83,deep:.47},lP=Uj[$.PELVIS].y-Uj[$.THIGH_L].y,uP=.03,dP=.1,fP=.7,pP=(e,t,n)=>e<t?t:e>n?n:e,mP=(e,t,n)=>e+(t-e)*n,hP=(e,t,n)=>{let r=pP((n-e)/(t-e),0,1);return r*r*(3-2*r)},gP=new Nt(0,0,0,`YXZ`),_P=new N,vP=new N,yP=new N,bP=new N,xP=new G,SP=new G,CP=new G,wP=new G,TP=new G,EP=new G,DP=new G,OP=new G,kP=new G,AP=new G,jP=new N,MP=new G;function NP(){return{isBoard:!1,firstPerson:!1,chesty:!1,crouch:0,impact:0,edge:0,fore:0,slip:0,lookYaw:0,time:0,speed:0,air:0,grab:0,brake:0,crash:0,seat:0,plantL:0,plantR:0,skatePush:0,skateReach:0,skateDrive:0,ankleL:new G,ankleR:new G,footQL:new N,footQR:new N,grabPoint:new G,groundUnder:()=>-1/0}}function PP(e){let{P:t,Q:n,chain:r,solveLeg:i,solveArm:a,commit:o}=e,s=new G,c={flex:0,tuck:0,pelvisX:0,pelvisY:0,pelvisYaw:0,pelvisRoll:0,spineX:0,spineY:0,spineZ:0,chestX:0,chestY:0,chestZ:0,headX:0,headY:0,headZ:0},l=e=>{let t=Math.abs(e.edge),n=hP(.62,.96,e.crouch),r=pP(.17+e.crouch*.52+e.impact*.42+t*.16+e.brake*.14+e.skateDrive*e.skatePush*.12,0,.96),i=(e.ankleL.x+e.ankleR.x)*.5,a=(e.ankleL.y+e.ankleR.y)*.5,o=(e.ankleL.z+e.ankleR.z)*.5,l=mP(cP.tall,cP.deep,r);s.set(i+e.edge*.21,a+l+lP,o+.06+r*.15+e.brake*.05+e.fore*-.05),c.pelvisX=-.14-r*.36-n*.22,c.pelvisYaw=-e.edge*.12-e.slip*.12,c.pelvisRoll=-e.edge*.32,c.spineX=-.1-r*.14-e.skatePush*e.skateDrive*.16-n*.16,c.spineY=-e.edge*.1,c.spineZ=e.edge*.18,c.chestX=-.13-r*.16-e.fore*.08-n*.18,c.chestY=-e.edge*.2+(e.plantL-e.plantR)*.14,c.chestZ=e.edge*.2;let u=c.pelvisX+c.spineX+c.chestX;c.headX=-u*.86+.02,c.headY=-(c.pelvisYaw+c.spineY+c.chestY)*.7,c.headZ=-(c.pelvisRoll+c.spineZ+c.chestZ)*.8,c.flex=r,c.tuck=n},u=e=>{let t=Math.max(0,e.edge),n=Math.max(0,-e.edge),r=pP(.24+e.crouch*.5+e.impact*.42+n*.26+t*.12,0,.96),i=(e.ankleL.y+e.ankleR.y)*.5,a=mP(cP.tall-.02,cP.deep,r),o=t*.2-n*.25;s.set(Math.cos(sP+Math.PI/2)*o+(e.ankleL.x+e.ankleR.x)*.5,i+a+lP,-Math.sin(sP+Math.PI/2)*o+(e.ankleL.z+e.ankleR.z)*.5),c.pelvisX=-.14-r*.2-t*.18+n*.14,c.pelvisYaw=-1.08,c.pelvisRoll=0,c.spineX=-.08-r*.12-t*.1,c.spineY=.14,c.spineZ=0,c.chestX=-.08-r*.14+n*.06,c.chestY=.18-e.edge*.1,c.chestZ=-e.edge*.08;let l=c.pelvisYaw+c.spineY+c.chestY;c.headY=pP(-l*.92,-1.25,1.25),c.headX=-(c.pelvisX+c.spineX+c.chestX)*.7,c.headZ=0,c.flex=r,c.tuck=0},d=e=>{e.crash>.001&&f(e),e.seat>.001&&p(e),e.firstPerson&&(s.z+=dP*(1-e.seat)),t[$.PELVIS].copy(s),n[$.PELVIS].setFromEuler(gP.set(c.pelvisX,c.pelvisYaw,c.pelvisRoll)),_P.setFromEuler(gP.set(c.spineX,c.spineY,c.spineZ)),r($.SPINE,_P),vP.setFromEuler(gP.set(c.chestX,c.chestY,c.chestZ)),r($.CHEST,vP),yP.setFromEuler(gP.set(c.headX*.4,c.headY*.35,c.headZ*.4)),r($.NECK,yP),bP.setFromEuler(gP.set(c.headX*.6,c.headY*.65,c.headZ*.6)),r($.HEAD,bP)},f=e=>{let t=e.crash;s.y=mP(s.y,Math.min(e.ankleL.y,e.ankleR.y)+.14,t),s.z=mP(s.z,s.z+.32,t),c.pelvisX=mP(c.pelvisX,.78,t),c.spineX=mP(c.spineX,.3,t),c.chestX=mP(c.chestX,.2,t),c.pelvisRoll=mP(c.pelvisRoll,.3,t),c.chestZ=mP(c.chestZ,-.2,t),c.headX=mP(c.headX,-.28,t)},p=e=>{let t=e.seat;s.lerp(ht,t),c.pelvisX=mP(c.pelvisX,.2,t),c.pelvisYaw=mP(c.pelvisYaw,0,t),c.pelvisRoll*=1-t,c.spineX=mP(c.spineX,-.04,t),c.spineY*=1-t,c.spineZ*=1-t,c.chestX=mP(c.chestX,-.1,t),c.chestY*=1-t,c.chestZ*=1-t,c.headX=mP(c.headX,.02,t),c.headY=mP(c.headY,0,t),c.headZ*=1-t},m=e=>{let n=t[$.PELVIS];if(e.isBoard){let e=-Math.sin(sP),t=-Math.cos(sP);TP.set(e,.08,t-.28),EP.set(e,.08,t+.22)}else{let t=e.edge*.55;TP.set(t+.03*(n.x-e.ankleL.x),.15,-1),EP.set(t-.03*(e.ankleR.x-n.x),.15,-1)}e.seat>.001&&(TP.lerp(MP.set(0,1,-1),e.seat),EP.lerp(MP.set(0,1,-1),e.seat)),i($.THIGH_L,e.ankleL,e.footQL,TP),i($.THIGH_R,e.ankleR,e.footQR,EP)},h=(e,t,n)=>{MP.copy(t).addScaledVector(n,MM);let r=e.groundUnder(MP)+uP;if(MP.y>=r)return;let i=pP((r-t.y)/MM,-.999,.6),a=Math.hypot(n.x,n.z)||1,o=Math.sqrt(1-i*i)/a;n.set(n.x*o,i,n.z*o)},g=(e,n,r,i)=>{let a=t[$.PELVIS],{flex:o,tuck:s}=c,l=n.chesty?.62:n.firstPerson?.36:.44,u=n.chesty?.37:n.firstPerson?.42:.33,d=n.chesty?-.24:n.firstPerson?-.16:.06,f=n.impact*.09,p=Math.sin(n.time*3.1)*.016*Math.min(1,n.speed/12),m=a.x*.75+r*(u+f-o*.02)-n.edge*.05,h=a.y+d-o*.04-f*.6+i*.1+n.skatePush*(n.skateReach*.16-n.skateDrive*.09)+r*p,g=a.z-l-o*.08-i*.16-n.skatePush*n.skateReach*.26;e.set(mP(m,a.x+r*.2,s),mP(h,a.y+.1,s),mP(g,a.z-.52,s)),_(e,n,r)},_=(e,t,n)=>{if(!t.chesty)return;let r=pP(n*t.lookYaw/fP,0,1);e.z+=r*.72,e.y-=r*.12,e.x+=n*r*.2},v=(e,t,n,r)=>{let{tuck:i}=c;e.set(n*.2,-.88,.42),e.lerp(MP.set(n*.22,-.92,-.32),pP(r,0,1)),i>0&&e.lerp(MP.set(n*.1,-.2,.97),i),t.skatePush>.01&&e.lerp(MP.set(n*.14,-.74,t.skateReach>0?.25:.7),t.skatePush),t.air>.01&&e.lerp(MP.set(n*.34,-.62,.7),t.air),e.normalize()},y=e=>{if(g(DP,e,-1,e.plantL),g(OP,e,1,e.plantR),v(xP,e,-1,e.plantL),v(SP,e,1,e.plantR),e.grab>.02&&e.air>.05){let t=e.grab*e.air;OP.lerp(e.grabPoint,t),SP.lerp(MP.set(.5,.1,.86),t).normalize()}},b=e=>{let{flex:n}=c,r=t[$.PELVIS],i=Math.cos(sP),a=Math.sin(sP),o=(e,t,n,o)=>e.set(r.x+t*i-n*a,r.y+o,r.z-t*a-n*i),s=Math.sin(e.time*2.2)*.014;o(DP,-.46-n*.04,.26,.12-n*.06+e.edge*.05+s),o(OP,.4,.2,.02-n*.05-e.edge*.05-s),e.firstPerson&&(DP.set(r.x-.32,r.y-.08+s,r.z-.46),OP.set(r.x+.42,r.y-.14-s,r.z+.06),_(DP,e,-1),_(OP,e,1)),xP.set(.1,-.86,.5).normalize(),SP.set(.1,-.86,.5).normalize(),e.air>.01&&(DP.y+=e.air*.1,OP.y+=e.air*.14),e.grab>.02&&e.air>.05&&OP.lerp(e.grabPoint,e.grab*e.air)},x=e=>{if(e.seat<=.001)return;let n=t[$.PELVIS];DP.lerp(MP.set(n.x-.24,n.y+.03,n.z-.42),e.seat),OP.lerp(MP.set(n.x+.24,n.y+.03,n.z-.42),e.seat),xP.lerp(MP.set(-.14,-.86,-.48),e.seat).normalize(),SP.lerp(MP.set(.14,-.86,-.48),e.seat).normalize()},S=(e,n,r,i)=>{let o=t[$.CHEST];MP.subVectors(r,o).setY(0),MP.lengthSq()<1e-4&&MP.set(0,0,-1),rP(jP,i,MP),AP.set(0,0,vM).applyQuaternion(jP),kP.copy(r).add(AP);let s=n<0?CP:wP;s.set(n*.82,-.26,.5),a(e,kP,jP,s)};return{solve:e=>{e.isBoard?u(e):l(e),d(e),m(e),e.isBoard?b(e):y(e),x(e),e.isBoard||(h(e,DP,xP),h(e,OP,SP)),S($.UPPER_ARM_L,-1,DP,xP),S($.UPPER_ARM_R,1,OP,SP),o()}}}var FP=[.06,.18,.44,.64,.82,.96],IP=[.06,.18,.32,.44,.64,.82,.96],LP=1,RP=4,zP=2,BP=.44,VP=.48,HP=-.38,UP=.085,WP=.015,GP=new G,KP=(e,t)=>{if(e>.56){let n=(e-.56)/.44;return n*n*t}if(e<.24){let n=(.24-e)/.24;return n*n*t*.35}return 0};function qP(e){let t=new Float64Array(FP.length),n={right:new G,up:new G,fwd:new G,x:0,y:0,z:0,upY:1},r=e=>{n.right.set(1,0,0).applyQuaternion(e.quat),n.up.set(0,1,0).applyQuaternion(e.quat),n.fwd.set(0,0,-1).applyQuaternion(e.quat),n.x=e.x,n.y=e.y,n.z=e.z,n.upY=Math.max(.32,n.up.y)},i=(r,i,a,o)=>{let{right:s,fwd:c}=n,l=Math.cos(o),u=o<-.015?1:o>WP?-1:0;for(let o=0;o<FP.length;o++){let d=FP[o],f=-((r.bootAt-d)*r.length+a),p=n.x+s.x*i+c.x*f,m=n.y+s.y*i+c.y*f,h=n.z+s.z*i+c.z*f,g=e.sampleHeight(p,h)-m,_=r.halfWidth(d);if(u!==0){let t=u*_*l;g=Math.max(g,e.sampleHeight(p+s.x*t,h+s.z*t)-(m+s.y*t))}else g=Math.max(g,e.sampleHeight(p-s.x*_,h-s.z*_)-(m-s.y*_)),g=Math.max(g,e.sampleHeight(p+s.x*_,h+s.z*_)-(m+s.y*_));t[o]=g*n.upY}},a=(e,n)=>{let r=(FP[RP]-FP[LP])*e.length;n.pitch=Math.max(-.44,Math.min(BP,Math.atan2(t[RP]-t[LP],r)));let i=Math.max(0,.5*(t[RP]+t[LP])-t[zP]);n.concave=Math.min(UP,i*1.05)},o=(e,n,r,i,a)=>{let o=Math.cos(n),s=Math.abs(Math.sin(n)),c=Math.sin(a.pitch),l=Math.cos(a.pitch),u=-1/0;for(let n=0;n<FP.length;n++){let a=FP[n],d=(e.bootAt-a)*e.length,f=e.rise(a)+KP(a,r),p=(-e.halfWidth(a)*s+f*o)*l-d*c;u=Math.max(u,t[n]+i-p)}a.lift=Math.max(HP,Math.min(VP,u))},s=(t,n,r)=>{let i=1/0;for(let a=0;a<IP.length;a++){let o=IP[a],s=(n.bootAt-o)*n.length,c=n.halfWidth(o),l=n.rise(o)+KP(o,r);for(let n=-1;n<=1;n++){GP.set(n*c,l,s).applyMatrix4(t.matrixWorld);let r=GP.y-e.sampleHeight(GP.x,GP.z);r<i&&(i=r)}}return i};return{frame:n,setFrame:r,fit:(e,t,n,r,s,c,l)=>{i(e,t,n,r),a(e,l),o(e,r,s,c,l)},settle:(e,t,r,i)=>{let a=i/n.upY;for(let i=0;i<2;i++){let i=s(e,t,r);if(a-i<=.001)return i;e.position.y+=Math.min(.45,(a-i)*n.upY),e.updateMatrixWorld(!0)}return s(e,t,r)}}}var JP=3.5,YP=.45,XP=3.5,ZP=[.77,.825,.9],QP=7,$P=7,eF=new G(0,1,0),tF=m.clamp,nF=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-r*n));function rF(e,t){e.setRGB(t[0]/255,t[1]/255,t[2]/255,be)}function iF(e=null){let t=new He,n=new He,r=new He;t.add(n,r);let i=JM(r),a=GN(n),o=e?qP(e):null,s=e?zN(t,e):null,c=PP(oP(i.rig)),l=NP(),u={minClearLCm:0,minClearRCm:0,minVertLCm:0,minVertRCm:0,powSinkL:0,powSinkR:0,concaveFlexL:0,concaveFlexR:0,dyL:0,dyR:0,dpLDeg:0,dpRDeg:0,surface:`powder`},f={pitch:0,concave:0,lift:0},p={pitch:0,concave:0,lift:0},h={air:0,grab:0,flexL:0,flexR:0,sinkL:0,sinkR:0,dust:0,crash:0,brake:0,flow:0},g={amount:0,position:new G,quaternion:new N,firstPerson:!0},_={x:NaN,z:NaN},v=new N,y=new N,b=!1,x=new d,S=new N,C=new G,w=new N,T=new H(1,1,1),E=new H(.32,.45,.68),D=new H,O=new H,k=new H,A=new G(.4,.5,.5),j={shape:null,lat:0,lead:0},M={shape:null,lat:0,lead:0},P=[j,M],F=[j],ee=null;l.groundUnder=t=>!ee||!ee.grounded||!e||g.amount>0?-1/0:(C.copy(t).applyMatrix4(r.matrixWorld),e.sampleHeight(C.x,C.z)-ee.y);let L=e=>{let t=e.discipline===`board`;a.setModel(I(e),t),i.use(t,a.state.low?`low`:`high`);let{palette:n}=i;rF(n[lj.JACKET],z(`jacket`,e.jacket).rgb),rF(n[lj.PANTS],z(`pants`,e.pants).rgb),rF(n[lj.GLOVES],z(`gloves`,e.gloves).rgb),n[lj.HELMET].setHex(z(`helmet`,e.helmet).hex),n[lj.LENS].setHex(z(`goggles`,e.goggles).hex),n[lj.POLE].setHex(z(`poles`,e.poles).hex)},R=(e,t,n,r,i,a)=>{if(!n)return;let o=e.normal,s=o.x*t.x+o.y*t.y+o.z*t.z,c=Math.max(0,s)*.86+Math.max(0,(s+.06)/1.06)*.14,l=tF(.42+.58*o.y,.16,1),u=r?.3:a;k.copy(n.groundBounceColor).multiplyScalar(.64),D.copy(k).lerp(n.shadowSkyColor,l).multiplyScalar(n.shadowFillStrength*.84),O.copy(n.sunColor).multiplyScalar(n.sunIntensity*c*u),T.setRGB((D.r+O.r)*ZP[0],(D.g+O.g)*ZP[1],(D.b+O.b)*ZP[2]),E.setRGB((D.r*.9+O.r*.52)*ZP[0],(D.g*.9+O.g*.52)*ZP[1],(D.b*.9+O.b*.52)*ZP[2]);let d=r?.3:.24+.24*a;zM.uFillAmount.value=i?d*(.48+.38*a):d,zM.uFillGround.value.copy(n.groundBounceColor).lerp(n.sunColor,r?.12:.42),zM.uFillSky.value.copy(n.shadowSkyColor),zM.uFillRim.value.copy(n.shadowSkyColor).lerp(n.sunColor,r?.22:.48)},B=(e,t,n,r,i)=>{if(!e.grounded||e.crashed)return 0;let a=Math.abs(e.edgeAngle),o=Math.abs(Math.sin(e.slipAngle||0));if(n)return tF((a*.26+o*.24)*Math.min(1,e.speed/8),0,.28);if(!t)return 0;let s=e.foreAft||0;return tF(.62-tF((e.speed-5)/16,0,1)*.25-Math.max(0,-s)*.24+Math.max(0,s)*.18+(e.landImpact||0)*.3+a*.14+o*.16+i*(e.insideUnweight||0)*.14+tF(r*3.5,0,.2),.22,.94)},te=(e,t,n,r,i,a)=>{let o=e.uniforms;o.uFlex.value=t,o.uBend.value=t*.35,o.uChatter.value=n,o.uSink.value=r,o.uRoll.value=i,o.uFlow.value=h.flow,o.uSnowLit.value.copy(T),o.uSnowShade.value.copy(E),e.mesh.material.depthWrite=r<.02,e.mesh.castShadow=a},V=(e,t,n,r)=>{let i=t.grounded&&!t.crashed&&t.speed>XP&&n>.035;e.bow.mesh.visible=i,i&&(e.bow.uniforms.uTime.value=r,e.bow.uniforms.uAmount.value=tF(n,0,1.15),e.bow.uniforms.uLit.value.copy(T),e.bow.uniforms.uShade.value.copy(E))},ne=(e,t,r,i)=>{let s=a.state.isBoard,{shape:c}=a.state,l=e.edgeAngle,d=s?0:e.insideUnweight||0,_=s?0:e.scissorSpread||0,v=-l*(l>0?.96:.86),y=s?v:-l*(l<0?.96:.86),b=a.halfGap(),x=e.surface?e.surface.id:`powder`,S=x===`powder`,C=x===`corn`,w=h.air*(.12+h.grab*.4);a.pivot.position.set(0,h.air*(-e.crouch*.14+w),-h.air*h.grab*.22),a.pivot.rotation.set(h.air*(h.grab*.42+e.foreAft*.18),h.air*(h.grab*.46+e.shiftyAngle),0);let T=s?0:e.turnLead*.09+_*.11,E=s?0:-e.turnLead*.09-_*.11;g.amount===0&&(f.pitch=p.pitch=f.concave=p.concave=f.lift=p.lift=0);let D=e.grounded&&o&&g.amount===0;if(o&&o.setFrame(e),D){let e=a.cushion(S);o.fit(c,-b,T,v,h.flexL,e,f),s?Object.assign(p,f):o.fit(c,b,E,y,h.flexR,e,p)}let O=e.grounded?e.landImpact*.095+Math.abs(l)*.036+Math.min(.03,e.speed*.0011):h.grab*.026,k=e.grounded?1+tF(d*.38,-.3,.42):1,A=e.grounded?1-tF(d*.38,-.42,.3):1,N=i?1:Math.min(1,t*16);h.flexL+=(O*k+f.concave-h.flexL)*N,h.flexR+=(O*A+p.concave-h.flexR)*N;let P=e.grounded?.01*e.surface.chatter*Math.min(1,e.speed/16):0,F=e.grounded?.004*e.surface.chatter*Math.min(1,e.speed/18):0,ee=e.grounded&&d<0?-d:0,I=e.grounded&&d>0?d:0,L=(e,t,n,i,a,o,s,c)=>{e.mesh.rotation.set(i+s*.045,0,a),e.mesh.position.set(t,n+s*.036+Math.sin(r*c)*F,o)};s?L(a.board,0,(f.lift+p.lift)*.5+Math.abs(Math.sin(v))*.015,(f.pitch+p.pitch)*.5,v,0,0,72):(L(a.left,-b,f.lift,f.pitch,v,T,ee,75),L(a.right,b,p.lift,p.pitch,y,E,I,69)),g.amount>0&&Bt(a,g.amount),n.updateMatrixWorld(!0);let R=0,z=0;if(D){let e=a.cushion(S);s?R=z=o.settle(a.board.mesh,c,h.flexL,e):(R=o.settle(a.left.mesh,c,h.flexL,e),z=o.settle(a.right.mesh,c,h.flexR,e))}let ne=i?1:1-Math.exp(-t*(e.grounded?8.5:5.5));h.sinkL+=((g.amount>0?0:B(e,S,C,f.concave,1))-h.sinkL)*ne,h.sinkR+=((g.amount>0?0:B(e,S,C,p.concave,-1))-h.sinkR)*ne;let re=t=>!(e.grounded&&t>.25);if(s)te(a.board,h.flexL,Math.sin(r*72)*P,h.sinkL*.8,-v/.96,re(h.sinkL));else{te(a.left,h.flexL,Math.sin(r*72)*P*(.85+.3*k),h.sinkL,-v/.96,re(h.sinkL)),te(a.right,h.flexR,Math.sin(r*67+2.1)*P*(.85+.3*A),h.sinkR,-y/.96,re(h.sinkR));let t=g.amount>0?0:e.bowWave||0;V(a.left,e,t*(l>.08?1.08:l<-.08?.44:.92),r),V(a.right,e,t*(l<-.08?1.08:l>.08?.44:.92),r)}let ie=o?o.frame.upY:1;u.minClearLCm=+(R*ie*100).toFixed(2),u.minClearRCm=+(z*ie*100).toFixed(2),u.minVertLCm=+(R*100).toFixed(2),u.minVertRCm=+(z*100).toFixed(2),u.powSinkL=+h.sinkL.toFixed(3),u.powSinkR=+h.sinkR.toFixed(3),u.concaveFlexL=+(f.concave*100).toFixed(2),u.concaveFlexR=+(p.concave*100).toFixed(2);let ae=s?a.board.mesh:a.left.mesh,H=s?a.board.mesh:a.right.mesh;u.dyL=+(ae.position.y*100).toFixed(2),u.dyR=+(H.position.y*100).toFixed(2),u.dpLDeg=+m.radToDeg(f.pitch).toFixed(1),u.dpRDeg=+m.radToDeg(p.pitch).toFixed(1),u.surface=x,j.shape=M.shape=c,j.lat=-b,M.lat=b,j.lead=T,M.lead=E},re=(e,t,n,i,o,s,u)=>{let d=a.state.isBoard;r.position.set(e.x,e.y,e.z),e.grounded?v.setFromAxisAngle(eF,-e.yaw):v.copy(e.bodyQuat||e.quat),!b||i?(y.copy(v),b=!0):y.slerp(v,1-Math.exp(-t*(e.grounded?h.air>.02?14:28:26))),r.quaternion.copy(y),g.amount>0&&(r.position.lerp(g.position,g.amount),r.quaternion.slerp(g.quaternion,g.amount)),r.updateMatrixWorld(!0),x.copy(r.matrixWorld).invert(),S.copy(r.quaternion).invert();let[f,p]=a.feetMeshes();l.ankleL.copy(a.anchors.left).applyMatrix4(f.matrixWorld).applyMatrix4(x),l.ankleR.copy(a.anchors.right).applyMatrix4(p.matrixWorld).applyMatrix4(x),f.getWorldQuaternion(w),l.footQL.copy(S).multiply(w).multiply(a.yawL),p.getWorldQuaternion(w),l.footQR.copy(S).multiply(w).multiply(a.yawR);let m=e.stanceMode;h.brake=nF(h.brake,+(m===`SKID`||m===`HOLD`),$P,t),h.crash=i&&!e.crashed?0:nF(h.crash,+!!e.crashed,QP,t),l.isBoard=d,l.firstPerson=o,l.chesty=s,l.crouch=e.crouch,l.impact=e.landImpact||0,l.edge=e.edgeAngle,l.fore=e.foreAft||0,l.slip=tF(e.slipAngle||0,-1,1),l.lookYaw=u,l.time=n,l.speed=e.speed,l.air=h.air,l.grab=h.grab,l.brake=h.brake,l.crash=h.crash,l.seat=g.amount,l.plantL=e.grounded?Math.sin(Math.min(1,e.polePlantL||0)*Math.PI):0,l.plantR=e.grounded?Math.sin(Math.min(1,e.polePlantR||0)*Math.PI):0;let _=e.skatePhase||0;if(l.skatePush=e.grounded?Math.max(e.skatePush||0,(e.poleStrokePulse||0)*.65):0,l.skateReach=Math.cos(_),l.skateDrive=Math.max(0,Math.sin(_)),h.grab>.02){let e=d?a.board.mesh:a.right.mesh;l.grabPoint.set(d?.1:-.04,.08,d?.05:-.36).applyMatrix4(e.matrixWorld).applyMatrix4(x)}c.solve(l)};return{group:t,applyGear:L,lastDiag:u,setSeated(e,t=null){g.amount=tF(e,0,1),t&&(g.position.copy(t.position),g.quaternion.copy(t.quaternion),g.firstPerson=t.firstPerson)},update(e,t,c,l,u=A,d=!1,f=0,p=1,m=!1,v=!1,y=null){ee=e,n.position.set(e.x,e.y,e.z),n.quaternion.copy(e.quat),g.amount>0&&(n.position.lerp(g.position,g.amount),n.quaternion.slerp(g.quaternion,g.amount));let b=en();a.setLow(b),i.setLow(b),i.use(a.state.isBoard,b?`low`:`high`);let x=Number.isNaN(_.x)||Math.hypot(e.x-_.x,e.z-_.z)>JP||t>=YP;_.x=e.x,_.z=e.z,e.grounded&&!e.crashed&&(h.flow+=e.speed*t);let S=e.surface?e.surface.id:`powder`;e.grounded&&S===`powder`&&e.speed>5?h.dust=Math.min(.18,h.dust+t*(.06+Math.abs(e.slipAngle)*.16)):h.dust=Math.max(0,h.dust-t*(e.grounded?.08:.25)),zM.uFrost.value=tF(h.dust*2.1+(h.sinkL+h.sinkR)*.21,0,.72),R(e,u,y,d,m,p);let C=+!e.grounded;h.air=x?C:nF(h.air,C,e.grounded?14:18,t),h.grab+=((e.grabbing&&!e.grounded?1:0)-h.grab)*Math.min(1,t*14),ne(e,t,l,x);let w=!e.crashed||c;if(r.visible=w,w){let{hidden:n}=i,r=g.amount>.5,o=r?g.firstPerson:!c,s=v&&!r;n.x=+!!o,n.y=+!!s,n.z=a.state.isBoard&&s?1:0,n.w=o&&(s||r||a.state.isBoard)?1:0,re(e,t,l,x,o,s,f)}if(s&&g.amount>0)s.hide();else if(s){let t=a.state.isBoard?F:P;s.update(e,o.frame,t,u,{isStorm:d,isAlpenglow:m,sunVis:p,thirdPerson:c})}g.amount=0}}}function aF(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function oF(e,t,n){let r=new Float32Array(t*t*t*3);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=t/e,o=0;for(let n=0;n<e;n++){let s=(n+.5)*a,c=Math.floor(s);for(let n=0;n<e;n++){let l=(n+.5)*a,u=Math.floor(l);for(let n=0;n<e;n++){let e=(n+.5)*a,d=Math.floor(e),f=9;for(let n=-1;n<=1;n++){let i=(c+n+t)%t;for(let a=-1;a<=1;a++){let o=(u+a+t)%t;for(let p=-1;p<=1;p++){let m=(d+p+t)%t,h=((i*t+o)*t+m)*3,g=d+p+r[h]-e,_=u+a+r[h+1]-l,v=c+n+r[h+2]-s,y=g*g+_*_+v*v;y<f&&(f=y)}}}i[o++]=1-Math.min(1,Math.sqrt(f))}}}return i}function sF(e,t,n){let r=new Float32Array(t*t*t);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=e=>e*e*(3-2*e),o=(e,n,i)=>r[(i%t*t+n%t)*t+e%t],s=0;for(let n=0;n<e;n++){let r=n/e*t,c=Math.floor(r),l=a(r-c);for(let n=0;n<e;n++){let r=n/e*t,u=Math.floor(r),d=a(r-u);for(let n=0;n<e;n++){let r=n/e*t,f=Math.floor(r),p=a(r-f),m=o(f,u,c)*(1-p)+o(f+1,u,c)*p,h=o(f,u+1,c)*(1-p)+o(f+1,u+1,c)*p,g=o(f,u,c+1)*(1-p)+o(f+1,u,c+1)*p,_=o(f,u+1,c+1)*(1-p)+o(f+1,u+1,c+1)*p;i[s++]=(m*(1-d)+h*d)*(1-l)+(g*(1-d)+_*d)*l}}}return i}function cF(e,t,n,r){let i=1/0,a=-1/0;for(let t=0;t<e.length;t++)e[t]<i&&(i=e[t]),e[t]>a&&(a=e[t]);let o=255/Math.max(1e-6,a-i);for(let a=0;a<e.length;a++)t[a*r+n]=Math.round((e[a]-i)*o)}function lF(e=48){let t=aF(5357735),n=oF(e,3,t),r=oF(e,6,t),i=oF(e,12,t),a=oF(e,9,t),s=oF(e,18,t),c=sF(e,4,t),l=sF(e,8,t),u=sF(e,16,t),d=new Float32Array(e*e*e),f=new Float32Array(e*e*e);for(let e=0;e<d.length;e++){let t=n[e]*.625+r[e]*.25+i[e]*.125,o=c[e]*.57+l[e]*.29+u[e]*.14;d[e]=o-(t-1)>0?(o-(t-1)*.92)*t:0,f[e]=a[e]*.66+s[e]*.34}let p=new Uint8Array(e*e*e*2);cF(d,p,0,2),cF(f,p,1,2);let m=new It(p,e,e,e);return m.format=o,m.type=At,m.minFilter=fe,m.magFilter=Gt,m.wrapS=m.wrapT=m.wrapR=he,m.generateMipmaps=!0,m.unpackAlignment=1,m.needsUpdate=!0,m}function uF(e=256){let t=aF(2850325),n=e=>{let n=new Float32Array(e*e);for(let e=0;e<n.length;e++)n[e]=t();return{g:n,p:e}},r=[4,8,16,32,64].map(n),i=[4,8,16,32,64].map(n),a=e=>e*e*(3-2*e),s=({g:e,p:t},n,r)=>{let i=(n%1+1)%1*t,o=(r%1+1)%1*t,s=Math.floor(i),c=Math.floor(o),l=a(i-s),u=a(o-c),d=e[c*t+s],f=e[c*t+(s+1)%t],p=e[(c+1)%t*t+s],m=e[(c+1)%t*t+(s+1)%t];return(d*(1-l)+f*l)*(1-u)+(p*(1-l)+m*l)*u},c=(e,t,n)=>{let r=0,i=.52;for(let a of e)r+=s(a,t,n)*i,i*=.5;return r},l=new Float32Array(e*e),u=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=n/e,o=t/e,s=c(i,a+.31,o+.77)-.5,d=c(i,a+.63,o+.12)-.5;l[t*e+n]=c(r,a+s*.16,o+d*.16),u[t*e+n]=c(i,a-d*.09,o+s*.09)}let d=new Uint8Array(e*e*2);cF(l,d,0,2),cF(u,d,1,2);let f=new kt(d,e,e,o,At);return f.minFilter=fe,f.magFilter=Gt,f.wrapS=f.wrapT=he,f.generateMipmaps=!0,f.anisotropy=4,f.unpackAlignment=1,f.needsUpdate=!0,f}var dF=`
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
        return a * 0.60 + b * 0.40 + (ridgeBias(xz) - basinBias(xz)) * 0.20 * ${q.localLandmarks?`1.0`:`0.0`} - resortBias(xz) * 0.15 - 0.05;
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
`,fF=`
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
`,pF=3,mF=640,hF=64,gF=100,_F=4,vF=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,yF=`
  uniform sampler2D uSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec2 o = uTexel * 0.5;
    gl_FragColor = (texture2D(uSrc, vUv + o) + texture2D(uSrc, vUv - o)
      + texture2D(uSrc, vUv + vec2(o.x, -o.y)) + texture2D(uSrc, vUv + vec2(-o.x, o.y))) * 0.25;
  }
`,bF=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,xF=`
  uniform float uNdcZ;
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, uNdcZ, 1.0);
  }
`,SF=`
  uniform sampler2D uCloudTex;
  uniform vec2 uCloudTexel;
  varying vec2 vUv;
  ${fF}
  void main() {
    vec4 quick = texture2D(uCloudTex, vUv);
    if (quick.a > 0.975 && quick.g < 0.02) discard;
    // Bicubic filtering matters only at cloud edges; one tap is enough inside.
    gl_FragColor = (quick.a > 0.86 || quick.a < 0.10) ? quick : bicubicClouds(vUv);
  }
`,CF=[`uSunDir`,`uCamPos`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uCloudCov`,`uStorm`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uOverlayOn`,`uSpan`,`uHasHeight`,`uHeightTex`,`uWindA`,`uWindB`,`uNoise2D`,`uNoise3D`],wF=(e,t,n)=>new A({depthTest:!1,depthWrite:!1,blending:0,uniforms:e,vertexShader:t,fragmentShader:n});function TF(e,t){let n=new A({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:204,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uCloudTex:t.uCloudTex,uCloudTexel:t.uCloudTexel,uNdcZ:{value:.99}},vertexShader:xF,fragmentShader:SF}),r=new te(e,n);return r.frustumCulled=!1,r.renderOrder=2.5,r.visible=!1,r}function EF(e,t){let n=new Be(4,4,{type:Je,format:se,minFilter:Gt,magFilter:Gt,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),r=n.clone();e.uCloudTex.value=r.texture;let i={uInvProj:{value:new d},uCamWorld:{value:new d}};for(let t of CF)i[t]=e[t];let a=wF(i,bF,dF),o=wF({uSrc:{value:n.texture},uTexel:e.uCloudTexel},vF,yF),s=new re(2,2),c=e=>{let t=new te(s,e);t.frustumCulled=!1;let n=new b;return n.add(t),n},l=c(a),u=c(o),f=new R(-1,1,1,-1,0,1),p=TF(s,e);t.add(p);let m=null,h=null,g=new Pe,_=new d,v=new G;t.onBeforeRender=(e,n,r)=>{m=e,r.isPerspectiveCamera&&v.setFromMatrixPosition(r.matrixWorld).distanceToSquared(t.position)<_F&&(h=r)};let y=()=>{m.getDrawingBufferSize(g);let t=Math.max(hF,Math.min(mF,Math.ceil(g.x/pF))),i=Math.max(hF,Math.round(t*g.y/Math.max(1,g.x)));(n.width!==t||n.height!==i)&&(n.setSize(t,i),r.setSize(t,i)),e.uCloudTexel.value.set(1/t,1/i)},x=()=>{h.updateMatrixWorld(),i.uInvProj.value.copy(h.projectionMatrixInverse),i.uCamWorld.value.copy(h.matrixWorld),_.extractRotation(h.matrixWorldInverse.copy(h.matrixWorld).invert()),e.uCloudVP.value.multiplyMatrices(h.projectionMatrix,_);let t=h.projectionMatrix.elements;p.material.uniforms.uNdcZ.value=(t[10]*-100+t[14])/gF};return{overlay:p,render:()=>{if(!m||!h)return;y(),x();let t=m.getRenderTarget(),i=m.autoClear;m.autoClear=!1,m.setRenderTarget(n),m.render(l,f),m.setRenderTarget(r),m.render(u,f),m.setRenderTarget(t),m.autoClear=i,e.uHasClouds.value=1}}}var DF=`
      uniform vec3 uSunDir, uSunColor, uHorizon, uFogColor, uLowColor;
      uniform vec3 uCloudSun, uCloudAmbHi, uCamPos, uFarGround, uMistColor;
      uniform float uSunAz, uCirrus, uStorm, uStarVis, uHasClouds, uOverlayOn, uAltMix, uDip, uFogDensity, uMistAmt;
      uniform vec2 uWindC, uCloudTexel;
      uniform mat4 uCloudVP;
      uniform sampler2D uRayLut, uMieLut, uRayLutHi, uMieLutHi, uNoise2D, uCloudTex;
      varying vec3 vRayDir;
${Cp}

      const float PI = 3.14159265;
      const float EARTH_R = 6360000.0;
      const float DIP_LO = ${W(tt).toFixed(6)};
      const float DIP_HI = ${W(Tt).toFixed(6)};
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

      ${fF}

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
          float hg0 = max(uCamPos.y - ${vt.toFixed(1)}, 1.0);
          float disc = max(d.y * d.y - 2.0 * hg0 / EARTH_R, 0.0);
          float tg = EARTH_R * (-d.y - sqrt(disc));
          float gf = aerialHaze(tg, uCamPos.y, ${vt.toFixed(1)}, uFogDensity, HAZE_MAX);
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
`;function OF(e,t=192){let n=e?.meta?.outerHalfSpan;if(!n||typeof e.sampleRawDEM!=`function`)return null;let r=new Uint16Array(t*t);for(let i=0;i<t;i++){let a=-n+2*n*(i+.5)/t;for(let o=0;o<t;o++){let s=-n+2*n*(o+.5)/t;r[i*t+o]=rt.toHalfFloat(e.sampleRawDEM(s,a).elev)}}let i=new kt(r,t,t,S,Je);return i.minFilter=i.magFilter=Gt,i.wrapS=i.wrapT=Oe,i.unpackAlignment=2,i.needsUpdate=!0,{tex:i,span:n}}function kF(e,t){let n=aF(7999973),r=new Float32Array(4096);for(let e=0;e<r.length;e++)r[e]=n();let i=e=>e*e*(3-2*e),a=e=>(e%64+64)%64,o=(e,t)=>{let n=Math.floor(e),o=Math.floor(t),s=i(e-n),c=i(t-o),l=(e,t)=>r[a(t)*64+a(e)];return(l(n,o)*(1-s)+l(n+1,o)*s)*(1-c)+(l(n,o+1)*(1-s)+l(n+1,o+1)*s)*c},s=(e,t)=>{let n=0,r=.56,i=e,a=t;for(let e=0;e<4;e++){n+=(1-Math.abs(2*o(i,a)-1))*r,r*=.5;let e=i*1.62-a*1.18+3.1;a=i*1.18+a*1.62-1.7,i=e}return n},c=m.smoothstep,l=25921,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l),p=new Float32Array(l);for(let n=0,r=0;n<=160;n++){let i=-4e4+n*500;for(let n=0;n<=160;n++,r++){let a=-4e4+n*500,l=Math.max(Math.abs(a)-t,Math.abs(i)-t,0),d=e.sampleRawDEM(Math.max(-t+1,Math.min(t-1,a)),Math.max(-t+1,Math.min(t-1,i))).elev,m=c(i+.46*a+3e3,-6e3,4e3),h=c(-i,3e4,4e4)*350,g=d+(1650+o(a/5200,i/5200)*130+h+m*(1350+2050*s(a/9e3,i/9e3))-d)*c(l,0,7e3),_=0;if(a<-23e3){let e=-17800-.18*(a+23800),t=-22700+.42*(a+23800);_=c(Math.min(i-t,e-i),-300,500),g+=(vt-g)*_}p[r]=g-(l<1?25:0),f[r]=_*c(l,0,9e3),u[r*3]=a,u[r*3+1]=p[r],u[r*3+2]=i}}let h=(e,t)=>p[Math.max(0,Math.min(160,t))*161+Math.max(0,Math.min(160,e))];for(let e=0,t=0;e<=160;e++)for(let n=0;n<=160;n++,t++){let r=(h(n+1,e)-h(n-1,e))/1e3,i=(h(n,e+1)-h(n,e-1))/1e3,a=1/Math.sqrt(r*r+i*i+1);d[t*3]=-r*a,d[t*3+1]=a,d[t*3+2]=-i*a}let g=t-350,_=[];for(let e=0;e<160;e++)for(let t=0;t<160;t++){let n=-4e4+t*500,r=-4e4+e*500;if(n>=-g&&n+500<=g&&r>=-g&&r+500<=g)continue;let i=e*161+t,a=i+1,o=i+160+1,s=o+1;_.push(i,o,a,a,o,s)}let v=new j;v.setAttribute(`position`,new x(u,3)),v.setAttribute(`normal`,new x(d,3)),v.setAttribute(`aLake`,new x(f,1)),v.setIndex(new x(new Uint16Array(_),1));let y={uSunDir:{value:new G(.4,.5,.5)},uSunColor:{value:new H(1,1,1)},uShadow:{value:new H(.3,.45,.75)},uBounce:{value:new H(.4,.5,.7)},uFog:{value:new H(.42,.57,.7)},uZenith:{value:new H(.03,.06,.15)},uCamPos:{value:new G},uSunI:{value:2},uFill:{value:.6},uFogD:{value:46e-6},uAlt:{value:1900},uDens:{value:.4},uTwilight:{value:0},uStorm:{value:0}},b=new A({uniforms:y,vertexShader:`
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
    `}),S=new te(v,b);return S.frustumCulled=!1,{mesh:S,uniforms:y}}var AF=52e3,jF=24e3,MF=4500,NF=6e3,PF=`
  varying vec3 vLayerPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vLayerPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,FF=`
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
`,IF=e=>e-Math.floor(e);function LF(e,t){let n={uSunDir:{value:new G(0,1,0)},uSunColor:{value:new H},uShadowColor:{value:new H},uFogColor:{value:new H},uCamPos:{value:new G},uDensity:{value:0},uTwilight:{value:0},uAlt:{value:0},uLandmarks:{value:+!!q.localLandmarks},uSpan:{value:e?e.span:jF},uHeightTex:{value:e?e.tex:null},uNoise2D:{value:t},uWindA:{value:new Pe},uWindB:{value:new Pe}},r=new A({...iC,side:2,uniforms:n,vertexShader:PF,fragmentShader:FF}),i=new re(AF,AF);i.rotateX(-Math.PI/2);let a=new te(i,r);return a.renderOrder=2,a.visible=!!e,{mesh:a,update:(e,t,i,o,s)=>{a.position.y=t.valleyCloudAlt,n.uSunDir.value.copy(i),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor);let c=1-m.smoothstep(e.y,MF,NF);n.uDensity.value=t.valleyCloudDensity*c,r.visible=c>.001,n.uAlt.value=t.valleyCloudAlt,n.uTwilight.value=o,n.uCamPos.value.copy(e),n.uWindA.value.set(IF(s*26e-5),IF(s*11e-5)),n.uWindB.value.set(IF(s*-47e-5),IF(s*19e-5))}}}var RF=42e3,zF=[48,32],BF=50,VF=64,HF=24e3,UF=3e3,WF=[.3,.4,.6],GF={alpenglow:1,morning:.18},KF=`
  varying vec3 vRayDir;
  void main() {
    vRayDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qF=new H,JF=new H,YF=e=>e-Math.floor(e);function XF(){let e=new kt(new Uint16Array(16384),VF,VF,se,Je);return e.minFilter=e.magFilter=Gt,e.wrapS=e.wrapT=Oe,e}function ZF(e,t,n,r){let i=e=>({value:e}),a={uRayLut:i(r.ray),uMieLut:i(r.mie),uRayLutHi:i(r.rayHigh),uMieLutHi:i(r.mieHigh),uNoise2D:i(t),uNoise3D:i(n),uHeightTex:i(e?e.tex:null),uHasHeight:i(+!!e),uSpan:i(e?e.span:HF),uCloudTex:i(null),uCloudVP:i(new d),uCloudTexel:i(new Pe(1/640,1/480)),uSunDir:i(new G(0,1,0)),uCamPos:i(new G)};for(let e of[`uSunColor`,`uHorizon`,`uFogColor`,`uLowColor`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uFarGround`,`uMistColor`])a[e]=i(new H);for(let e of[`uWindA`,`uWindB`,`uWindC`])a[e]=i(new Pe);for(let e of[`uSunAz`,`uCloudCov`,`uCirrus`,`uStorm`,`uStarVis`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uAltMix`,`uDip`,`uFogDensity`,`uMistAmt`,`uHasClouds`,`uOverlayOn`])a[e]=i(0);return a}function QF(e,t,n,r,i,a){e.uSunDir.value.copy(r),e.uSunAz.value=Math.atan2(r.x,-r.z),e.uSunColor.value.copy(n.sunColor),e.uHorizon.value.copy(n.skyHorizon),e.uFogColor.value.copy(n.fogColor),e.uCamPos.value.copy(t),e.uStorm.value=i,e.uCloudCov.value=i?.8:.3+n.cloudCoverage*.62,e.uCirrus.value=n.cirrusAmount,e.uStarVis.value=n.starVisibility,e.uCuBase.value=n.cloudBase,e.uCuTop.value=n.cloudTop,e.uDeckBase.value=n.deckBase,e.uDeckTop.value=n.deckTop,e.uDeckCov.value=n.deckCoverage,e.uAltMix.value=m.smoothstep(t.y,UF,Tt),e.uDip.value=W(t.y),e.uFogDensity.value=n.fogDensity,e.uWindA.value.set(YF(a*31e-5),YF(a*12e-5)),e.uWindB.value.set(YF(a*53e-5),YF(a*-21e-5)),e.uWindC.value.set(YF(a*17e-5),YF(a*6e-5))}function $F(e,t,n,r,i){let a=t.sunColor,o=qF.copy(t.shadowSkyColor).multiplyScalar(1.15).lerp(JF.setRGB(.94*(.55+.45*a.r),.96*(.55+.45*a.g),.99*(.55+.45*a.b)),.62);e.uLowColor.value.copy(t.fogColor).lerp(o,.55*t.valleyCloudDensity+.3),e.uMistColor.value.copy(o),e.uMistAmt.value=Math.min(.9,t.valleyCloudDensity*.82*(1-.44*i)),e.uFarGround.value.copy(a).multiplyScalar(t.sunIntensity*Math.max(0,n.y)*(r?.45:1)).add(JF.copy(t.shadowSkyColor).multiplyScalar(t.shadowFillStrength*.85)).multiplyScalar(.92)}function eI(e,t,n){let r=m.smoothstep(t.elDeg,-5,1);if(e.uCloudSun.value.copy(t.sunColor).multiplyScalar(t.sunIntensity*(n?.16:.98)*r),n){e.uCloudAmbHi.value.copy(t.skyHorizon).multiplyScalar(1.02),e.uCloudAmbLo.value.copy(t.skyHorizon).multiplyScalar(.6);return}let i=t.atmo?t.atmo.ambient:WF;e.uCloudAmbHi.value.setRGB(i[0],i[1],i[2]).multiplyScalar(1.35).lerp(t.skyHorizon,.34),e.uCloudAmbLo.value.copy(e.uCloudAmbHi.value).multiplyScalar(.62).lerp(t.groundBounceColor,.26)}function tI(e,t,n,r,i,a){let o=e.uniforms;e.mesh.position.y=-n.valleyCloudAlt,o.uSunDir.value.copy(r),o.uSunColor.value.copy(n.sunColor),o.uShadow.value.copy(n.shadowSkyColor),o.uBounce.value.copy(n.groundBounceColor),o.uFog.value.copy(n.fogColor),o.uZenith.value.copy(n.skyZenith),o.uCamPos.value.copy(t),o.uSunI.value=n.sunIntensity,o.uFill.value=n.shadowFillStrength,o.uFogD.value=n.fogDensity,o.uAlt.value=n.valleyCloudAlt,o.uDens.value=n.valleyCloudDensity,o.uTwilight.value=a,o.uStorm.value=i}function nI(e=null){let t={ray:XF(),mie:XF(),rayHigh:XF(),mieHigh:XF()},n=uF(),r=OF(e),i=ZF(r,n,lF(),t),a=new te(new De(RF,zF[0],zF[1]),new A({side:1,depthWrite:!1,depthTest:!0,uniforms:i,vertexShader:KF,fragmentShader:DF}));a.frustumCulled=!1,a.renderOrder=BF;let o=EF(i,a),s=LF(r,n),c=r&&(q.localLandmarks||!e.far)?kF(e,r.span):null;c&&s.mesh.add(c.mesh);let l=null,u=e=>{if(e&&e!==l){t.ray.image.data=e.rayData,t.mie.image.data=e.mieData,t.rayHigh.image.data=e.rayDataHi,t.mieHigh.image.data=e.mieDataHi;for(let e of Object.values(t))e.needsUpdate=!0;l=e}};return{skyMesh:a,valleyCloudMesh:s.mesh,update(e,t,n,r){a.position.copy(e),u(t.atmo);let l=+(t.id===`storm`),d=GF[t.id]??0;QF(i,e,t,n,l,r),o.overlay.visible=e.y>Math.min(i.uDeckBase.value,i.uCuBase.value),i.uOverlayOn.value=+!!o.overlay.visible,$F(i,t,n,l,d),eI(i,t,l),s.update(e,t,n,d,r),c&&tI(c,e,t,n,l,d),o.render()}}}var rI=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,iI=.00145,aI=.0018,oI=1.45,sI=3,cI=`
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

    float feather = max(uRadius * 0.48, ${iI});
    float trench = (1.0 - smoothstep(max(0.0, uRadius - feather * 0.75), uRadius + feather, dist)) * uDepth;

    float bermWidth = max(uRadius * 0.72, ${aI});
    float bermT = (dist - (uRadius + feather * ${oI})) / bermWidth;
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
`,lI=`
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
`,uI=`
  uniform sampler2D uPrev;
  varying vec2 vUv;
  void main() { gl_FragColor = texture2D(uPrev, vUv); }
`;function dI(e,t,n){let r=new A({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:rI,fragmentShader:e}),i=new te(n,r);i.frustumCulled=!1;let a=new b;return a.add(i),{scene:a,uniforms:t}}function fI(e){let t=Math.max(e*.48,iI),n=Math.max(e*.72,aI);return e+t*oI+n*sI}function pI(){let e=new re(2,2);return{stamp:dI(cI,{uPrev:{value:null},uSegA0:{value:new Pe},uSegA1:{value:new Pe},uSegB0:{value:new Pe},uSegB1:{value:new Pe},uTwin:{value:0},uRadius:{value:.002},uDepth:{value:.85},uBerm:{value:.72},uGlint:{value:.65},uBermSkew:{value:0}},e),scroll:dI(lI,{uPrev:{value:null},uShift:{value:new Pe},uFade:{value:0}},e),copy:dI(uI,{uPrev:{value:null}},e),camera:new R(-1,1,1,-1,0,1)}}var mI=7,hI=48,gI=.36,_I=.42,vI=1.4,yI=.5,bI=1e-5,xI=.02,SI={minFilter:Gt,magFilter:Gt,format:se,type:At,depthBuffer:!1,stencilBuffer:!1},CI=class{constructor(e,t,n){this.span=e,this.res=t,this.recenterM=n,this.originX=0,this.originZ=0,this.front=new Be(t,t,SI),this.back=new Be(t,t,SI)}clear(e,t,n){this.originX=t,this.originZ=n;for(let t of[this.front,this.back])t.scissorTest=!1,e.setRenderTarget(t),e.clear(!0,!1,!1)}toUv(e,t,n){return n.set((e-this.originX)/this.span+.5,(t-this.originZ)/this.span+.5)}follow(e,t,n,r,i){let a=n-this.originX,o=r-this.originZ,s=i>bI;if(Math.hypot(a,o)<this.recenterM&&!s)return;let c=this.span/this.res,l=Math.round(a/c)*c,u=Math.round(o/c)*c;if(l===0&&u===0&&!s)return;this.originX+=l,this.originZ+=u;let{scene:d,uniforms:f}=t.scroll;f.uPrev.value=this.front.texture,f.uShift.value.set(l/this.span,u/this.span),f.uFade.value=i,this.back.scissorTest=!1,e.setRenderTarget(this.back),e.render(d,t.camera),[this.front,this.back]=[this.back,this.front]}stamp(e,t,n,r){let i=this.pixelBox(n,fI(r));if(!i)return;let{stamp:a,copy:o,camera:s}=t;a.uniforms.uPrev.value=this.front.texture,this.back.scissor.set(i.x,i.y,i.w,i.h),this.back.scissorTest=!0,e.setRenderTarget(this.back),e.render(a.scene,s),o.uniforms.uPrev.value=this.back.texture,this.front.scissor.set(i.x,i.y,i.w,i.h),this.front.scissorTest=!0,e.setRenderTarget(this.front),e.render(o.scene,s),this.front.scissorTest=!1,this.back.scissorTest=!1}pixelBox(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),i=Math.max(i,t.x),r=Math.min(r,t.y),a=Math.max(a,t.y);let o=Math.max(0,Math.floor((n-t)*this.res)-1),s=Math.max(0,Math.floor((r-t)*this.res)-1),c=Math.min(this.res,Math.ceil((i+t)*this.res)+1),l=Math.min(this.res,Math.ceil((a+t)*this.res)+1);return c<=o||l<=s?null:{x:o,y:s,w:c-o,h:l-s}}},wI=class{constructor(e,t=64,n=1536,r=360,i=1024){this.renderer=e,this.worldSpan=t,this.res=n,this.macroSpan=r,this.macroRes=i,this.initialized=!1,this.near=new CI(t,n,mI),this.macro=new CI(r,i,hI),this.passes=pI()}get texture(){return this.near.front.texture}get macroTexture(){return this.macro.front.texture}get originX(){return this.near.originX}get originZ(){return this.near.originZ}get macroOriginX(){return this.macro.originX}get macroOriginZ(){return this.macro.originZ}reset(e,t){this.initialized=!0;let n=this.renderer.getRenderTarget();this.renderer.setClearColor(0,0),this.near.clear(this.renderer,e,t),this.macro.clear(this.renderer,e,t),this.renderer.setRenderTarget(n)}recenterIfNeeded(e,t,n=0){if(!this.initialized){this.reset(e,t);return}let r=this.renderer.getRenderTarget();this.near.follow(this.renderer,this.passes,e,t,n),this.macro.follow(this.renderer,this.passes,e,t,n*yI),this.renderer.setRenderTarget(r)}stampTwinSkis(e,t,n,r,i,a,o,s=.65,c=0){if(!this.initialized)return;let l=Math.max(i*vI,gI);this.drawStamp(this.near,[e,t,n,r],i,a,o,s,c),this.drawStamp(this.macro,[e,t,n,r],l,a,o*.92,s*.85,c)}stampPoleDimple(e,t,n=.14,r=.58){this.initialized&&this.stampCapsule(e,t,e+xI,t+xI,n,r,r*.72,.25,0,!1)}stampCapsule(e,t,n,r,i,a,o,s=.6,c=0,l=!0){if(!this.initialized)return;let u=[[e,t],[n,r]];if(this.drawStamp(this.near,u,i,a,o,s,c),l){let e=Math.max(i,_I);this.drawStamp(this.macro,u,e,a,o*.85,s,c)}}drawStamp(e,t,n,r,i,a,o){let s=this.passes.stamp.uniforms,c=[s.uSegA0.value,s.uSegA1.value,s.uSegB0.value,s.uSegB1.value];t.forEach((t,n)=>e.toUv(t[0],t[1],c[n])),s.uTwin.value=+(t.length===4);let l=n/e.span;s.uRadius.value=Math.max(l,5e-4),s.uDepth.value=r,s.uBerm.value=i,s.uGlint.value=a,s.uBermSkew.value=o;let u=this.renderer.getRenderTarget();e.stamp(this.renderer,this.passes,c.slice(0,t.length),s.uRadius.value),this.renderer.setRenderTarget(u)}},TI=150,EI=24,DI=.2,OI=5,kI=3,AI=6,jI=10,MI=.08,NI=45,PI=8,FI=6,II=22,LI=7,RI={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},zI=`Лесная тропа`;function BI(e){let t=new Float32Array(e.length);for(let n=1;n<e.length;n++)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return{points:e,arcs:t,length:t[t.length-1]}}function VI(e,t){let{points:n,arcs:r}=e,i=Math.max(0,Math.min(e.length,t)),a=0;for(;a<r.length-2&&r[a+1]<i;)a++;let o=Math.max(1e-6,r[a+1]-r[a]),s=(i-r[a])/o;return{x:n[a][0]+(n[a+1][0]-n[a][0])*s,z:n[a][1]+(n[a+1][1]-n[a][1])*s}}function HI(e,t,n){let r=VI(e,t),i=VI(e,t-LI),a=VI(e,t+LI),o=a.x-i.x,s=a.z-i.z,c=Math.max(1e-6,Math.hypot(o,s));return{x:r.x,z:r.z,tx:o/c,tz:s/c,half:n,arc:t}}function UI(e){let t=zr?zr[String(e.id)]:void 0;return t?Math.max(PI,t/2+FI):II}function WI(e,t){let n=Math.min(EI,e.length*DI),r=e.length-Math.min(jI,e.length*MI),i=Math.max(1,Math.round((r-n)/NI)),a=[];for(let o=0;o<=i;o++)a.push(HI(e,n+(r-n)*o/i,t));return a}function GI(e,t){let n=VI(e,t),r=VI(e,t+LI);return{x:n.x,z:n.z,yaw:Math.atan2(r.x-n.x,-(r.z-n.z))}}function KI(e,t){let n=e.gates[0].arc-AI;for(let r=OI;r<=n;r+=kI){let n=GI(e.axis,r);if(t(n.x,n.z))return n}return e.spawn}function qI(e,t){return e.name?e.name:t?zI:RI[e.difficulty]||`Трасса`}function JI(e){let t=new Map;for(let n of e)t.has(n.label)||t.set(n.label,[]),t.get(n.label).push(n);for(let[e,n]of t)n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id),n.forEach((t,r)=>{t.name=n.length>1?`${e} ${r+1}`:e})}function YI(e,t=0){let n=[];for(let r of e.pistes){let e=BI(r.points);if(!r.name&&e.length<TI||t&&r.points[0][2]-r.points[r.points.length-1][2]<t)continue;let i=Br(r),a=UI(r);n.push({id:r.id,piste:r,label:qI(r,i),name:``,difficulty:r.difficulty,secret:i,length:e.length,drop:r.points[0][2]-r.points[r.points.length-1][2],topElev:r.points[0][2],axis:e,half:a,gates:WI(e,a),spawn:GI(e,Math.min(OI,e.length*.04))})}return JI(n),n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id)}var XI=3e3,ZI=1,QI=20,$I=10,eL=25,tL=256,nL=90,rL=2,iL=20,aL=1e3,oL=2e4,sL=Math.PI*2,cL=(e,t,n)=>Math.min(n,Math.max(t,e)),lL=e=>e<<1^e>>31,uL=e=>e>>>1^-(e&1);function dL(e){let t=new Uint8Array(e),n=0;return{varint(e){let r=e>>>0;for(;r>127;)t[n++]=r&127|128,r>>>=7;t[n++]=r},signed(e){this.varint(lL(e))},done:()=>t.slice(0,n)}}function fL(e){let t=0;return{varint(){let n=0;for(let r=0;r<35;r+=7){if(t>=e.length)throw RangeError(`ghost: truncated`);let i=e[t++];if(n|=(i&127)<<r,i<128)return n>>>0}throw RangeError(`ghost: bad number`)},signed(){return uL(this.varint())},atEnd:()=>t===e.length,get offset(){return t}}}var pL=e=>((e+tL/2)%tL+tL)%tL-tL/2;function mL(e){let t=dL(32+e.count*5*5);t.varint(ZI),t.varint(e.hz),t.varint(Math.round(cL(e.leadMs,0,aL))),t.varint(e.count);let n=0,r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<e.count;l++){let u=l*5,d=Math.round(e.data[u]*QI),f=Math.round(e.data[u+1]*QI),p=Math.round(cL(e.data[u+2],0,eL)*$I),m=Math.round(e.data[u+3]/sL*tL),h=Math.round(cL(e.data[u+4],-90,nL));t.signed(d-n-i),t.signed(f-r-a),t.signed(p-o),t.signed(pL(m-s)),t.signed(h-c),i=d-n,a=f-r,n=d,r=f,o=p,s=m,c=h}return t.done()}function hL(e){if(!e||e.length>24e3)return null;try{let t=fL(e);if(t.varint()!==ZI)return null;let n=t.varint(),r=t.varint(),i=t.varint();if(n<rL||n>iL||r>aL||i<2||i>3e3)return null;let a=new Float32Array(i*5),o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i;e++){c+=t.signed(),l+=t.signed(),o+=c,s+=l,u+=t.signed(),d+=t.signed(),f+=t.signed();let n=e*5;if(a[n]=o/QI,a[n+1]=s/QI,a[n+2]=u/$I,a[n+3]=d/tL*sL,a[n+4]=f,Math.abs(a[n])>oL||Math.abs(a[n+1])>oL||a[n+2]<0||a[n+2]>eL||Math.abs(f)>nL)return null}return t.atEnd()?{hz:n,leadMs:r,count:i,data:a}:null}catch{return null}}function gL(e){let t=``;for(let n=0;n<e.length;n+=4096)t+=String.fromCharCode(...e.subarray(n,n+4096));return btoa(t).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replace(/=+$/,``)}function _L(e){if(typeof e!=`string`||!/^[A-Za-z0-9_-]*$/.test(e))return null;try{let t=atob(e.replaceAll(`-`,`+`).replaceAll(`_`,`/`)),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}catch{return null}}function vL(e,t){return(e?.courses||[]).map(e=>({id:e.id,name:e.name,difficulty:e.difficulty,authored:!0,points:e.points.map(([e,n])=>[e,n,t.sampleHeight(e,n)])}))}function yL(e,t){return YI({pistes:vL(e,t)},0)}var bL=4,xL=2.5,SL=.045,CL=.8,wL=.55,TL=1.5,EL=new H(`#1fae9f`),DL=new H(`#e0432b`);function OL(){let e=new Ge(SL,SL,xL,6).toNonIndexed();e.translate(0,xL/2,0);let t=new U(CL,wL,.02).toNonIndexed();t.translate(CL/2,xL-wL/2,0);for(let n of[e,t])n.deleteAttribute(`uv`);let n=cc([e,t]);return e.dispose(),t.dispose(),n}function kL(e){let t=P(new ut({color:16777215})),n=new Ae(OL(),t,bL);n.name=`course_gates`,n.frustumCulled=!1,n.visible=!1,n.count=0,n.setColorAt(0,EL);let r=new d,i=new G,a=new N,o=new G(1,1,1),s=new G(0,1,0),c=null,l=0,u=(t,c,u)=>{let d=Math.max(1,t.half-TL),f=t.x-t.tz*c*d,p=t.z+t.tx*c*d;i.set(f,e.sampleHeight(f,p)-.05,p),a.setFromAxisAngle(s,Math.atan2(-t.tz,t.tx)+(c>0?Math.PI:0)),n.setMatrixAt(l,r.compose(i,a,o)),n.setColorAt(l,u),l++},f=(e,t)=>{u(e,1,t),u(e,-1,t)};return{mesh:n,show(e){e!==c&&(c=e,l=0,e&&(f(e.gates[0],EL),f(e.gates[e.gates.length-1],DL)),n.count=l,n.visible=l>0,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))},hide(){n.visible=!1,c=null}}}var AL=new H(.32,.95,.88),jL=.82,ML=1.6,NL=5,PL=.55,FL=.9,IL=Math.PI/180,LL=new G(0,1,0);function RL(e,t,n,r,i,a,o){let s=new G(e,t,n),c=new G(r,i,a).clone().sub(s),l=new O(o,c.length(),2,7);return l.applyQuaternion(new N().setFromUnitVectors(LL,c.clone().normalize())),l.translate((e+r)/2,(t+i)/2,(n+a)/2),l}function zL(e,t,n){let r=new U(e,.035,t);return r.translate(n,.03,-.06),r}function BL(e){return[e(1),e(-1)]}function VL(){let e=new De(.135,10,8);return e.translate(0,1.58,-.13),[e,RL(0,.96,.02,0,1.36,-.08,.17),...BL(e=>RL(e*.14,.09,.02,e*.14,.52,-.14,.075)),...BL(e=>RL(e*.14,.52,-.14,e*.11,.94,.03,.095)),...BL(e=>RL(e*.26,1.34,-.07,e*.34,1.06,-.2,.06)),...BL(e=>RL(e*.34,1.06,-.2,e*.31,.98,-.46,.05))]}function HL(e){let t=e?[zL(.27,1.56,0)]:[zL(.09,1.72,.14),zL(.09,1.72,-.14),...BL(e=>RL(e*.31,.98,-.46,e*.36,.06,-.3,.012))],n=[...VL(),...t].map(e=>e.index?e.toNonIndexed():e);for(let e of n)e.deleteAttribute(`uv`);let r=cc(n);return n.forEach(e=>e.dispose()),r}function UL(){return new A({...iC,uniforms:{uColor:{value:AL},uOpacity:{value:jL}},vertexShader:`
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
      }`})}function WL(e){let t=new He;t.name=`ghost_rider`,t.visible=!1,t.rotation.order=`YXZ`;let n={ski:HL(!1),board:HL(!0)},r=UL(),i=new ut({colorWrite:!1}),a=new te(n.ski,i),o=new te(n.ski,r);return a.renderOrder=20,o.renderOrder=21,a.frustumCulled=!1,o.frustumCulled=!1,t.add(a,o),{group:t,get visible(){return t.visible},hide(){t.visible=!1},show(i,s,c){let l=n[s]||n.ski;o.geometry!==l&&(o.geometry=l,a.geometry=l);let u=e.sampleHeight(i.x,i.z),d=Math.sin(i.yaw)*FL,f=-Math.cos(i.yaw)*FL,p=e.sampleHeight(i.x+d,i.z+f),h=e.sampleHeight(i.x-d,i.z-f);t.position.set(i.x,u+i.height,i.z),t.rotation.set(Math.atan2(p-h,FL*2),-i.yaw,-i.edge*IL*PL);let g=m.smoothstep(t.position.distanceTo(c),ML,NL);r.uniforms.uOpacity.value=jL*g,t.visible=g>.01}}}var GL=`skisim_ghost_v1_`,KL=`skisim_ghost_index_v1`,qL=125e4,JL=(e,t)=>`${GL}${e}_${t}`;function YL(){try{let e=JSON.parse(window.localStorage?.getItem(KL)||`{}`);return e&&typeof e==`object`?e:{}}catch{return{}}}function XL(){let e=YL(),t=()=>{try{window.localStorage?.setItem(KL,JSON.stringify(e))}catch{}},n=()=>Object.values(e).reduce((e,t)=>e+(t?.size||0),0),r=t=>{let n=null;for(let[r,i]of Object.entries(e))r!==t&&(!n||i.at<e[n].at)&&(n=r);if(!n)return!1;try{window.localStorage?.removeItem(n)}catch{}return delete e[n],!0};return{save(i,a,o){let s=JL(i,a),c=gL(mL(o));for(delete e[s];n()+c.length>qL&&r(s););for(;;)try{window.localStorage?.setItem(s,c);break}catch{if(!r(s))return t(),0}return e[s]={size:c.length,at:Date.now()},t(),c.length},load(e,t){try{let n=window.localStorage?.getItem(JL(e,t));return n?hL(_L(n)):null}catch{return null}},size:(t,n)=>e[JL(t,n)]?.size??0,usedChars:n}}function ZL(){let e=XI,t=new Float32Array(e*5),n=new Float64Array(e),r=0;return{get total(){return r},push(i,a,o,s,c,l){let u=r%e,d=u*5;t[d]=a,t[d+1]=o,t[d+2]=s,t[d+3]=c,t[d+4]=l,n[u]=i,r++},cut(i,a){let o=r-i;if(o<2||o>e)return null;let s=new Float32Array(o*5);for(let n=0;n<o;n++){let r=(i+n)%e*5;s.set(t.subarray(r,r+5),n*5)}return{hz:15,leadMs:Math.max(0,(n[i%e]-a)*1e3),count:o,data:s}}}}var QL=`skisim_progress_v1${q.storageSuffix}`,$L=1e3,eR=36e5,tR=[`ski`,`board`],nR=e=>Number.isInteger(e)&&e>=$L&&e<=eR;function rR(){try{let e=window.localStorage?.getItem(QL);return e?JSON.parse(e):null}catch{return null}}function iR(e,t){let n={best:{},done:new Set,found:new Set};if(!e||typeof e!=`object`)return n;for(let[r,i]of Object.entries(e.best||{})){if(!t.has(Number(r))||!i||typeof i!=`object`)continue;let e={};for(let t of tR)nR(i[t])&&(e[t]=i[t]);Object.keys(e).length&&(n.best[r]=e)}for(let r of Array.isArray(e.done)?e.done:[])t.has(r)&&n.done.add(r);for(let r of Array.isArray(e.found)?e.found:[])t.has(r)&&n.found.add(r);return n}function aR(e){let t=iR(rR(),new Set(e.map(e=>e.id))),n=()=>{try{window.localStorage?.setItem(QL,JSON.stringify({best:t.best,done:[...t.done],found:[...t.found]}))}catch{}};return{bestMs:(e,n)=>t.best[e]?.[n]??null,isDone:e=>t.done.has(e),isFound:e=>t.found.has(e),submit(e,r,i){let a=t.best[e]?.[r]??null,o=nR(i)&&(a===null||i<a);return o&&(t.best[e]={...t.best[e],[r]:i}),t.done.add(e),t.found.add(e),n(),{previous:a,improved:o}},markFound(e){return!t.found.has(e)&&(t.found.add(e),n(),!0)},counts(){let n=e.filter(e=>!e.secret&&!e.piste?.authored),r=e.filter(e=>e.secret&&!e.piste?.authored);return{done:n.filter(e=>t.done.has(e.id)).length,total:n.length,foundSecrets:r.filter(e=>t.found.has(e.id)).length,totalSecrets:r.length}}}}function oR(e){let t=Math.round(e/10),n=Math.floor(t/6e3),r=Math.floor(t/100)%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)},${String(t%100).padStart(2,`0`)}`}function sR(e){let t=Math.round(Math.abs(e)/10),n=`${Math.floor(t/100)},${String(t%100).padStart(2,`0`)}`;return`${e<0?`−`:`+`}${n}`}var cR=8,lR=25,uR=60,dR=8,fR=`missed`,pR=`stopped`,mR=`discipline`;function hR(e,t,n,r,i){let a=(t-e.x)*e.tx+(n-e.z)*e.tz,o=(r-e.x)*e.tx+(i-e.z)*e.tz;if(!(a<0&&o>=0))return-1;let s=-a/(o-a),c=t+(r-t)*s-e.x,l=n+(i-n)*s-e.z;return Math.abs(c*-e.tz+l*e.tx)<=e.half?s:-1}function gR(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.max(0,Math.min(1,((n-e.x)*i+(r-e.z)*a)/Math.max(1e-6,i*i+a*a)));return Math.hypot(n-e.x-i*o,r-e.z-a*o)}function _R(e){let t=[],n=[],r=!1,i=0,a=0,o=0,s=(e,r)=>{let[i]=t.splice(e,1);n.push({type:`abort`,attempt:i,reason:r})},c=(e,r,c,l,u)=>{let d=t[e],{gates:f}=d.course;if(d.discipline!==u)return s(e,mR);let p=hR(f[d.next],i,a,r,c);if(p>=0)d.next++,d.lastGateT=l,d.next===f.length&&(t.splice(e,1),n.push({type:`finish`,attempt:d,seconds:o+(l-o)*p-d.t0}));else{if(d.next+1<f.length&&hR(f[d.next+1],i,a,r,c)>=0)return s(e,fR);if(gR(f[d.next-1],f[d.next],r,c)>d.course.half+lR)return s(e,`off`);if(l-d.lastGateT>uR)return s(e,pR)}},l=(r,s,c,l)=>{for(let u of e){if(t.length>=cR)return;let e=hR(u.gates[0],i,a,r,s);if(e<0||t.some(e=>e.course===u))continue;let d={course:u,discipline:l,t0:o+(c-o)*e,next:1,lastGateT:c};t.push(d),n.push({type:`start`,attempt:d})}};return{events:n,attempts:t,sample(e,n,s,u){if(r&&Math.hypot(e-i,n-a)>dR&&this.cancelAll(`off`),r){for(let r=t.length-1;r>=0;r--)c(r,e,n,s,u);l(e,n,s,u)}r=!0,i=e,a=n,o=s},cancelAll(e){for(let n=t.length-1;n>=0;n--)s(n,e);r=!1},leading(){let e=null;for(let n of t){let t=(n.next-1)/(n.course.gates.length-1),r=e?(e.next-1)/(e.course.gates.length-1):-1;(t>r||t===r&&n.course.length>e.course.length)&&(e=n)}return e}}}var vR=1.5;function yR(e,t){let n=e.terrainData.meta.resort,r=[...n?YI(n,q.minCourseDropM):[],...yL(e.sceneDoc,e.terrainData)],i=new Map(r.map(e=>[e.id,e])),a=aR(r),o=_R(r);ZL();let s=XL(),c=WL(e.terrainData),l={x:0,z:0,height:0,yaw:0,edge:0,done:!1},u=kL(e.terrainData);e.scene.add(c.group,u.mesh);let d=new Set,f=null,p=null,m=()=>e.gear.discipline===`board`?`board`:`ski`,h=()=>{p&&(Object.assign(e.gear,p.ownGear),p=null,t(),window.location.hash.startsWith(`#vyzov=`)&&window.history.replaceState(null,``,window.location.pathname+window.location.search))},g=(t,n)=>{let r=e.physics.colliderGrid;r.seek(t,n);for(let e=r.next();e>=0;e=r.next()){let i=r.at(e);if(Math.hypot(t-i.x,n-i.z)<i.r+vR)return!1}return!0};return{courses:r,timed:!1,records:a,byId:i,discipline:m,subscribe:e=>d.add(e),get target(){return f},setTarget(e){p&&p.course!==e&&h(),f=e},spawnFor:e=>KI(e,g),get challenge(){return p},endChallenge:h,acceptChallenge(e){return null},challengeLink(e){return null},onStep(){},cancelRun(){o.cancelAll(null),o.events.length=0},isSecretHidden:e=>!1,mapProgress(){return{hidden:new Set,done:new Set,counts:null}},updateGhost(){u.hide(),c.hide()},forgetTarget(){f=null,h()},readout(){return{active:!1,finish:null,armed:null}},previewFinish(t,n,r){i.get(t),m(),e.simTime},debugState(){let e=o.leading();return{attempts:o.attempts.map(e=>({id:e.course.id,next:e.next,gates:e.course.gates.length})),leading:e?e.course.id:null,target:f?f.id:null,finishCount:0,lastFinish:null,challenge:p?{id:p.course.id,ms:p.ms,discipline:p.discipline,samples:p.ghost.count}:null,ghost:{visible:c.visible,samples:e?.ghost?.count??0,atX:c.visible?+l.x.toFixed(2):null,atZ:c.visible?+l.z.toFixed(2):null,storedChars:s.usedChars(),thisCourseChars:0},counts:a.counts()}}}}var bR=2,xR=420;function SR(e,t){let n=new Float32Array((e+1)*(e+1)*3);for(let r=0,i=0;r<=e;r++)for(let a=0;a<=e;a++)n[i++]=t(a),n[i++]=0,n[i++]=t(r);return n}function CR(e,t){let n=[],r=e+1;for(let i=0;i<e;i++)for(let a=0;a<e;a++){if(!t(a,i))continue;let e=i*r+a,o=e+r;n.push(e,o,e+1,e+1,o,o+1)}return n}function wR(e,t){let n=new j;return n.setAttribute(`position`,new x(e,3)),n.setIndex(t),n}function TR(e,t){let n=e/2,r=e/4-bR;return wR(SR(e,e=>e-n),CR(e,(e,i)=>!t||Math.abs(e-n+.5)>=r||Math.abs(i-n+.5)>=r))}function ER(e,t){let n=2*Y/e,r=J-xR-n,i=e=>-Y+(e+.5)*n,a=(e,t)=>Math.abs(i(e))>=r||Math.abs(i(t))>=r;return wR(SR(e,e=>-Y+e*n),CR(e,(e,n)=>t(a(e,n))))}function DR(e){return ER(e,e=>e)}function OR(e){return ER(e,e=>!e)}var kR=720,AR=96,jR=18e3,MR=.985,NR=7/6*6371e3,PR=22e3;function FR(e){let t=e.size,n=2*e.halfSpan/(t-1),r=e.height;return(i,a)=>{let o=Math.min(t-1.001,Math.max(0,(i+e.halfSpan)/n)),s=Math.min(t-1.001,Math.max(0,(a+e.halfSpan)/n)),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*t+c,p=f+t;return(r[f]*(1-u)+r[f+1]*u)*(1-d)+(r[p]*(1-u)+r[p+1]*u)*d}}function IR(){let e=new Uint32Array(kR*AR*6),t=0;for(let n=95;n>=0;n--)for(let r=0;r<kR;r++){let i=n*721+r,a=i+1,o=i+kR+1,s=o+1;e[t++]=i,e[t++]=a,e[t++]=o,e[t++]=o,e[t++]=a,e[t++]=s}return e}function LR(e){let t=FR(e),n=e.halfSpan*MR,r=2*e.halfSpan/(e.size-1),i=69937,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2);for(let i=0,c=0;i<=AR;i++){let l=jR*(n/jR)**+(i/AR),u=Math.max(0,l-PR)**2/(2*NR),d=Math.max(500,l*.01);for(let n=0;n<=kR;n++,c++){let i=n/kR*Math.PI*2,f=l*Math.cos(i),p=l*Math.sin(i);a.set([f,t(f,p)-u,p],c*3);let m=(t(f+d,p)-t(f-d,p))/(2*d),h=(t(f,p+d)-t(f,p-d))/(2*d),g=1/Math.sqrt(m*m+1+h*h);o.set([-m*g,g,-h*g],c*3),s.set([((f+e.halfSpan)/r+.5)/e.size,((p+e.halfSpan)/r+.5)/e.size],c*2)}}let c=new j;return c.setAttribute(`position`,new x(a,3)),c.setAttribute(`farNormal`,new x(o,3)),c.setAttribute(`farUv`,new x(s,2)),c.setIndex(new x(IR(),1)),c}var RR=`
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
`,zR=`
  precision highp float;
  uniform sampler2D uFarColor;
  uniform vec3 uCamPos, uSunDir, uSunColor, uShadowSkyColor, uFogColor, uSkyHorizon;
  uniform float uSunIntensity, uShadowFillStrength, uFogDensity, uStorm;
  varying vec2 vFarUv;
  varying vec3 vFarN;
  varying vec3 vFarPos;
${Cp}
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
    float fog = aerialHaze(hazeDist, uCamPos.y, max(vFarPos.y, ${vt.toFixed(1)}), uFogDensity, 0.90);
    float sunScatter = pow(max(0.0, dot(-toCam / dist, sunDir)), 4.0) * (1.0 - uStorm * 0.9);
    col = mix(col, mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter), fog);
    col = mix(col, uSkyHorizon, smoothstep(150000.0, 232000.0, length(vFarPos.xz)));
    gl_FragColor = vec4(col, 0.55); // world mask for post-processing
  }
`;function BR(e,t){let n=new A({depthWrite:!1,depthTest:!0,uniforms:{uFarColor:{value:e.color},uCamPos:t.uCamPos,uSunDir:t.uSunDir,uSunColor:t.uSunColor,uSunIntensity:t.uSunIntensity,uShadowSkyColor:t.uShadowSkyColor,uShadowFillStrength:t.uShadowFillStrength,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uSkyHorizon:t.uSkyHorizon,uStorm:t.uStorm},vertexShader:RR,fragmentShader:zR}),r=new te(LR(e),n);return r.frustumCulled=!1,r.renderOrder=.5,r}var VR=Math.atan(Math.sqrt(On))*180/Math.PI,HR=`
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
  float band = smoothstep(${kn.toFixed(1)}, ${An.toFixed(1)}, y)
    * (1.0 - smoothstep(${jn.toFixed(1)}, ${Mn.toFixed(1)}, y))
    * (1.0 - smoothstep(${(VR-1).toFixed(1)}, ${(VR+1).toFixed(1)}, slopeDeg));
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
`,UR=`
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
`,WR=`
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
`,GR=256,KR=4,qR=2,JR=3,YR=.19,XR=5370206,ZR=6/GR;function QR(e,t,n,r){for(let i=0;i<GR;i++){let a=i*r,o=0;for(let t=-2;t<=qR;t++)o+=e[a+(t+GR)%GR*n];for(let r=0;r<GR;r++)t[a+r*n]=o/5,o+=e[a+(r+qR+1)%GR*n]-e[a+(r-qR+GR)%GR*n]}}function $R(e){let t=new Float32Array(GR*GR),n=new Float32Array(GR*GR);for(let n=0;n<t.length;n++)t[n]=e();for(let e=0;e<JR;e++)QR(t,n,1,GR),QR(n,t,GR,1);let r=0;for(let e of t)r+=e;r/=t.length;let i=0;for(let e of t)i+=(e-r)**2;let a=YR/Math.sqrt(i/t.length);for(let e=0;e<t.length;e++)t[e]=Math.max(0,Math.min(1,.5+(t[e]-r)*a));return n=null,t}function ez(){let e=XR,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),n=new Uint8Array(GR*GR*KR);for(let e=0;e<KR;e++){let r=$R(t);for(let t=0;t<r.length;t++)n[t*KR+e]=Math.round(r[t]*255)}let r=new kt(n,GR,GR,se,At);return r.wrapS=he,r.wrapT=he,r.minFilter=fe,r.magFilter=Gt,r.generateMipmaps=!0,r.anisotropy=4,r.colorSpace=``,r.needsUpdate=!0,r}var tz=q.winterSnowM?`c.rockEvidence = max(c.rockEvidence, 0.0) * smoothstep(${q.winterSnowM[0].toFixed(1)}, ${q.winterSnowM[1].toFixed(1)}, vWorldPos.y) + min(c.rockEvidence, 0.0);`:``,nz=[`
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
`,_g,`
vec4 noise4(vec2 p) { return texture2D(uNoise, p * ${ZR.toFixed(7)}); }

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
`,xg,`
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
  ${tz}
  c.rawForest = sat.g * uSatOn;
  c.forestFade = uSatOn * smoothstep(480.0, 1150.0, vDist);
  c.forest = sat.g * c.forestFade;
  c.tone = clamp(sat.b / SAT_TONE_MAX, 0.0, 1.0);
  c.water = uSatOn * smoothstep(0.92, 0.98, sat.b) * (1.0 - smoothstep(0.10, 0.30, sat.r));
  c.grass = c.reach * smoothstep(0.24, 0.62, c.tone) * (1.0 - smoothstep(40.0, 54.0, site.slopeDeg));
  return c;
}
`,gg,`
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
`,WR,dg,fg,HR,Cp,UR,`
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
`),rz=`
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
${_g}
${vg}
${yg}
${bg}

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
`,iz=`
precision highp float;
uniform sampler2D uOuterDem;
uniform float uOuterSize;
uniform vec3 uCamPos;
varying vec3 vWorldPos;
varying float vDist;
${_g}
${vg}
${yg}

void main() {
  vec2 wxz = position.xz;
  vWorldPos = vec3(wxz.x, fixedVertexHeight(wxz), wxz.y);
  vDist = length(vWorldPos - uCamPos);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorldPos, 1.0);
}
`,az=64,oz=.45,sz=11,cz=1.25,lz=55,uz=48,dz=2.5,fz=30;function pz(e,t){let n=e.textures,r=e=>({value:e});return{uCoreDem:r(n.coreDem),uCoreAux1:r(n.coreAux1),uCoreAux2:r(n.coreAux2),uCoreGrad:r(n.coreGrad),uOuterDem:r(n.outerDem),uOuterFacts:r(n.outerFacts),uOuterGrad:r(n.outerGrad),uCoreSize:r(e.coreSize),uOuterSize:r(e.outerSize),uRingWindow:r(new G),uRingReach:r(new Pt),uCamRelative:r(0),uRockAlbedo:r(n.cliffAlbedo),uRockNormal:r(n.cliffNormal),uSnowNormal:r(n.snowNormal),uSnowCavity:r(n.snowCavity),uNoise:r(ez()),uSatCore:r(n.satCore),uSatOuter:r(n.satOuter),uSatOn:r(+!!e.hasSatellite),uForestFloor:r(mg()),uFarOn:r(+!!e.far),uSkyHorizon:r(new H(.56,.72,.9)),uPisteTex:r(n.pisteMap),uPisteHalf:r(e.pisteHalf||1),uPisteSize:r(e.pisteSize||1),uPisteRange:r(e.meta.resort?e.meta.resort.pisteMap.sdfRange:uz),uTrackTex:r(t.texture),uTrackOrigin:r(new Pe),uTrackSpan:r(t.worldSpan),uTrackRes:r(t.res),uMacroTrackTex:r(t.macroTexture),uMacroTrackOrigin:r(new Pe),uMacroTrackSpan:r(t.macroSpan),uMacroTrackRes:r(t.macroRes),uAvyActive:r(0),uAvyOrigin:r(new Pe),uAvyDir:r(new Pe(0,1)),uAvyFront:r(0),uAvyWidth:r(26),uSunDir:r(new G(.4,.5,.5)),uSunElev:r(.52),uSunColor:r(new H),uSunIntensity:r(1),uShadowSkyColor:r(new H),uShadowFillStrength:r(.7),uGroundBounceColor:r(new H),uSSSColor:r(new H),uFogColor:r(new H),uFogDensity:r(5e-5),uValleyCloudAlt:r(1460),uValleyCloudDensity:r(.6),uCloudShadowStrength:r(.3),uSparkleIntensity:r(2),uHorizonBlend:r(new Pt(0,0,1,0)),uTime:r(0),uCamPos:r(new G),uStorm:r(0),uTwilight:r(0)}}function mz(e,t){let n=oz*2**e,r=new A({uniforms:{...t,uSnapCenter:{value:new Pe},uCamToCenter:{value:new Pe},uGridStep:{value:n},uGridHalf:{value:az*.5},uLevel:{value:e},uChildCenter:{value:new Pe},uChildHalf:{value:-1}},vertexShader:rz,fragmentShader:nz});s(r,`TERRAIN_LOW`);let i=new te(TR(az,e>0),r);return i.frustumCulled=!1,{mesh:i,material:r,cell:n}}function hz(e){let t=new A({defines:{TERRAIN_OUTER:1},uniforms:{...e,uChildCenter:{value:new Pe},uChildHalf:{value:J-lz}},vertexShader:iz,fragmentShader:nz});s(t,`TERRAIN_LOW`);let n=new te(DR(176),t);n.frustumCulled=!1;let r=new te(OR(176),t);return r.frustumCulled=!1,r.visible=!1,{mesh:n,plug:r}}function gz(e,t,n){e.uSunDir.value.copy(n),e.uSunElev.value=Math.asin(m.clamp(n.y,-1,1)),e.uSunColor.value.copy(t.sunColor),e.uSunIntensity.value=t.sunIntensity,e.uShadowSkyColor.value.copy(t.shadowSkyColor),e.uShadowFillStrength.value=t.shadowFillStrength,e.uGroundBounceColor.value.copy(t.groundBounceColor),e.uSSSColor.value.copy(t.sssColor),e.uFogColor.value.copy(t.fogColor),e.uFogDensity.value=t.fogDensity,e.uSkyHorizon.value.copy(t.skyHorizon),e.uValleyCloudAlt.value=t.valleyCloudAlt,e.uValleyCloudDensity.value=t.valleyCloudDensity,e.uCloudShadowStrength.value=t.cloudShadowStrength,e.uSparkleIntensity.value=t.sparkleIntensity,e.uHorizonBlend.value.set(...t.horizonBlend),e.uStorm.value=+(t.id===`storm`),e.uTwilight.value=t.id===`alpenglow`?1:t.id===`morning`?.18:0}function _z(e,t){e.uTrackTex.value=t.texture,e.uTrackOrigin.value.set(t.originX,t.originZ),e.uTrackSpan.value=t.worldSpan,e.uTrackRes.value=t.res,e.uMacroTrackTex.value=t.macroTexture,e.uMacroTrackOrigin.value.set(t.macroOriginX,t.macroOriginZ),e.uMacroTrackSpan.value=t.macroSpan,e.uMacroTrackRes.value=t.macroRes}function vz(e,t){!t||!t.active?e.uAvyActive.value=0:(e.uAvyActive.value=t.strength,e.uAvyOrigin.value.set(t.originX,t.originZ),e.uAvyDir.value.set(t.dirX,t.dirZ),e.uAvyFront.value=t.frontDist,e.uAvyWidth.value=t.width)}function yz(e,t,n){for(let r=0;r<e.length;r++){let i=e[r],a=i.cell*2,o=i.material.uniforms.uSnapCenter.value;if(o.set(Math.round(t.x/a)*a,Math.round(t.y/a)*a),i.material.uniforms.uCamToCenter.value.set(o.x-n.x,o.y-n.z),r===0)continue;let s=e[r-1];i.material.uniforms.uChildCenter.value.copy(s.material.uniforms.uSnapCenter.value),i.material.uniforms.uChildHalf.value=az*.5*s.cell-s.cell*cz}}function bz(e,t,n,r){let i=t[8].cell;e.uRingWindow.value.set(n.x,n.y,(az*.5-dz)*i),e.uCamRelative.value=+(Math.max(Math.abs(r.x),Math.abs(r.z))>6400);let a=t[t.length-1],o=a.material.uniforms.uSnapCenter.value,s=az*.5*a.cell-fz;return e.uRingReach.value.set(o.x-s,o.y-s,o.x+s,o.y+s),Math.abs(o.x)+6400>s||Math.abs(o.y)+6400>s}function xz(e,t){let n=pz(e,t),r=new He,i=[];for(let e=0;e<sz;e++){let t=mz(e,n);r.add(t.mesh),i.push(t)}let a=hz(n);return r.add(a.mesh,a.plug),e.far&&r.add(BR(e.far,n)),{group:r,sharedUniforms:n,update(e,t,r,o,s,c,l=null){n.uCamPos.value.copy(e),n.uTime.value=s,gz(n,r,o),_z(n,c),vz(n,l),yz(i,t,e),a.plug.visible=bz(n,i,t,e)}}}var Sz=-22,Cz=32,wz=-.14;function Tz(e){ne(e,e.lightIdx+1)}function Ez(e){ft(e),ke(e,e.camModeIdx+1)}function Dz(e){let{physics:t}=e;t.state.grounded&&!t.state.crashed&&t.toggleSwitch(e.simTime,!1)&&(e.audio.playPop(.45),e.ui.toast(t.state.isSwitch?`Спиной вперёд`:`Обычная стойка`,1.8))}function Oz(e){e.settings.avalanches?(ft(e),e.physics.triggerAvalanche(Sz,Cz)&&e.ui.toast(`Сошла лавина: уходи вбок!`,3.2)):e.ui.toast(`Лавины выключены в настройках`,2.4)}function kz(e,t,n=!1){e.settings.avalanches=!!t,e.physics&&e.physics.setAvalanchesEnabled(e.settings.avalanches),!e.settings.avalanches&&e.particles&&e.particles.clearAvalanchePuffs(),oe(e),we(e.settings),n&&e.ui.toast(e.settings.avalanches?`Лавины включены`:`Лавины выключены`,2)}function Az(e){e.fly.active||e.replay.active?ft(e):e.physics.state.crashed?e.physics.standUpHere():e.game.target?le(e,e.game.target):qt(e,e.zoneIdx)}function jz(e){e.physics.lookYawOff=0,e.physics.lookPitchOff=wz,e.ui.toast(`Взгляд по центру`,1.4)}function Mz(e){let t=e.audio.toggleMute();e.ui.setMuted(!t),t&&e.settings.volume<=.01&&(e.settings.volume=e.audio.volume),oe(e)}var Nz=30,Pz=8e6,Fz=[{mime:`video/mp4;codecs=avc1`,ext:`mp4`},{mime:`video/webm;codecs=vp9`,ext:`webm`},{mime:`video/webm;codecs=vp8`,ext:`webm`},{mime:`video/webm`,ext:`webm`}];function Iz(e){return typeof window.MediaRecorder!=`function`||typeof e.captureStream!=`function`?null:Fz.find(e=>window.MediaRecorder.isTypeSupported(e.mime))||null}function Lz(e,t){let n=null,r=null,i=[],a=!1,o=()=>{r?.getTracks().forEach(e=>e.stop()),r=null,n=null,i=[]};return{get active(){return n!==null},start(s){r=e.captureStream(Nz),i=[],a=!1,n=new window.MediaRecorder(r,{mimeType:t.mime,videoBitsPerSecond:Pz}),n.ondataavailable=e=>{e.data.size&&i.push(e.data)},n.onstop=()=>{let e=a&&i.length?new Blob(i,{type:t.mime.split(`;`)[0]}):null;o(),e&&s(e)},n.start()},finish(){n&&(a=!0,n.stop())},cancel(){n&&(a=!1,n.stop())}}}var Rz={fov:50,aheadM:12.5,sideM:14,aimBehindM:4.5,aimUpM:1,snowGapM:3.8,aboveRiderM:5.6,propGapM:4.2},zz={minRate:.25,sideM:.35,riseM:.15,kickSide:3.8,kickUp:2.2,sizeBase:1.35,sizePerRate:.85,life:1.65,alpha:.62,expand:2.1},Bz=64,Vz=[`x`,`y`,`z`,`terrainY`,`yaw`,`edgeAngle`,`crouch`,`foreAft`,`slipAngle`,`turnLead`,`shiftyAngle`,`landImpact`,`grabbing`,`speed`,`grounded`,`crashed`,`isSwitch`,`slopeDeg`,`sprayRate`],Hz=[`polePlantL`,`polePlantR`,`skatePhase`,`skatePush`,`insideUnweight`,`scissorSpread`,`bowWave`,`fallAngleDeg`],Uz=new Map(Object.values(sn).map(e=>[e.id,e])),Wz={normal:new G(0,1,0),quat:new N,surface:sn.POWDER};function Gz(e){Vz.forEach(t=>{Wz[t]=e[t]}),Hz.forEach(t=>{Wz[t]=e[t]||0}),Wz.normal.set(e.nx,e.ny,e.nz),Wz.quat.set(e.qx,e.qy,e.qz,e.qw),Wz.surface=Uz.get(e.surfId)??sn.POWDER,Wz.edgeDeg=e.edgeDeg??e.edgeAngle*Bz,Wz.stanceMode=e.stanceMode||(e.grounded?`GLIDE`:`AIR`)}var Kz=e=>({fx:Math.sin(e),fz:-Math.cos(e),rx:Math.cos(e),rz:Math.sin(e)});function qz(e,t){let{rx:n,rz:r}=Kz(t.yaw),i=t.edgeAngle>=0?-1:1;e.emitPuff(t.x+n*i*zz.sideM,t.y+zz.riseM,t.z+r*i*zz.sideM,n*i*zz.kickSide,zz.kickUp,r*i*zz.kickSide,zz.sizeBase+t.sprayRate*zz.sizePerRate,zz.life,zz.alpha,zz.expand,0)}function Jz(e,t){let{camera:n,terrainData:r}=e,{fx:i,fz:a,rx:o,rz:s}=Kz(t.yaw),c=t.edgeAngle>=0?1:-1,l=t.x+i*Rz.aheadM+o*c*Rz.sideM,u=t.z+a*Rz.aheadM+s*c*Rz.sideM,d=Math.max(r.sampleHeight(l,u)+Rz.snowGapM,t.y+Rz.aboveRiderM);n.position.set(l,d,u),n.lookAt(t.x-i*Rz.aimBehindM,t.y+Rz.aimUpM,t.z-a*Rz.aimBehindM),F(e,n,Rz.propGapM,!0),n.fov=Rz.fov,n.updateProjectionMatrix()}function Yz(e,t){let n=e.physics.replayFrames;if(n.length===0)return null;let{replay:r}=e;if(t>0){let e=r.cursor+t*30;r.cursor=e>=n.length?0:e}let i=n.length-1,a=Math.min(i,Math.floor(r.cursor)),o=n[a];return Gz(o),t>0&&o.grounded&&o.sprayRate>zz.minRate&&qz(e.particles,o),Jz(e,o),{state:Wz,progress:i>0?a/i:0}}var Xz=15;function Zz(e){let t=new Date,n=e=>String(e).padStart(2,`0`);return`${q.id}-${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}.${e}`}function Qz(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}function $z(e){let t=Iz(e.canvas),n=t?Lz(e.canvas,t):null,r=0,i=0,a=()=>{n.finish(),e.ui.toast(`Клип сохранён в загрузки`,3)},o={supported:!!n,get recording(){return!!n?.active},get secondsLeft(){return Math.max(0,Math.ceil((r-performance.now())/1e3))},start(a=Xz){if(!n||n.active||!e.replay.active)return!1;let o=e.physics.replayFrames.length,s=Math.min(a,o/30);return e.replay.cursor=Math.max(0,o-s*30),i=e.replay.cursor,r=performance.now()+s*1e3,n.start(e=>Qz(e,Zz(t.ext))),!0},cancel(){n?.active&&(n.cancel(),e.ui.toast(`Запись клипа прервана`,2.4))},toggle(){n?.active?o.cancel():o.start()},tick(){if(!n?.active)return;let t=e.replay.cursor<i;i=e.replay.cursor,(t||performance.now()>=r)&&a()}};return o}var eB=`(pointer: coarse) and (hover: none)`,tB=3,nB=14,rB=2.2,iB=.75,aB=.6,oB=()=>window.matchMedia(eB).matches,sB=()=>typeof window.navigator.vibrate==`function`;function cB(e){if(sB())try{window.navigator.vibrate(e)}catch{}}function lB(){let e=-1/0;return{land(e){e<rB||cB(Math.round(Math.min(60,14+e*5)))},tree(t,n){t<iB||n-e<aB||(e=n,cB(12))},crash:()=>cB([70,50,110]),finish:()=>cB([30,60,30,60,90]),tap:()=>cB(10)}}function uB(e,t){let n=e*Math.PI/180,r=t*Math.PI/180,i=-Math.cos(n)*Math.sin(r),a=Math.sin(n),o=((window.screen.orientation&&window.screen.orientation.angle)??window.orientation??0)*(Math.PI/180);return{x:i*Math.cos(o)-a*Math.sin(o),y:a*Math.cos(o)+i*Math.sin(o)}}function dB(e){let t=null,n=0,r=!1,i=0,a=e=>{if(e.beta===null||e.gamma===null)return;let n=uB(e.beta,e.gamma);t=Math.atan2(-n.x,n.y)*180/Math.PI};return{get on(){return r},async enable(){let e=window.DeviceOrientationEvent;if(!e)return`unsupported`;if(typeof e.requestPermission==`function`){let t=`denied`;try{t=await e.requestPermission()}catch{t=`denied`}if(t!==`granted`)return`denied`}return window.addEventListener(`deviceorientation`,a),r=!0,t=null,`on`},disable(){window.removeEventListener(`deviceorientation`,a),r=!1,i=0,e.tiltSteer=0},recenter(){t!==null&&(n=t)},update(a){if(!r||t===null){e.tiltSteer=0;return}let o=t-n;o=Math.sign(o)*Math.max(0,Math.abs(o)-tB),i=Math.max(-1,Math.min(1,o/23)),e.tiltSteer+=(i-e.tiltSteer)*Math.min(1,a*nB)}}}var fB={denied:`Нет доступа к наклону: разреши «Движение и ориентация» для сайта`,unsupported:`Этот браузер не сообщает наклон телефона`};async function pB(e){let{settings:t,tilt:n}=e;if(!n)return;if(t.tilt){t.tilt=!1,n.disable(),e.ui.toast(`Руль наклоном выключен`,2);return}let r=await n.enable();r===`on`?(t.tilt=!0,setTimeout(()=>n.recenter(),250),e.ui.toast(`Руль наклоном: держи телефон ровно, поворачивай как руль`,3)):e.ui.toast(fB[r],3.2)}function mB(e){let{settings:t,tilt:n}=e;n&&t.tilt&&oB()&&(n.on?n.recenter():n.enable().then(e=>{e===`on`&&setTimeout(()=>n.recenter(),250)}))}var hB=[.0024,.002],gB=[.0032,.0025],_B=220,vB=160,yB=.009,bB=0,xB=1,SB=2,CB=150;function wB(e,t,n){e.fly.active?e.fly.cam.look(t,n):e.physics.addHeadLookDelta(t,n)}function TB(e){let{canvas:t}=e;try{if(!t.requestPointerLock||document.pointerLockElement===t)return;let e=t.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function EB(e){e.lastX=null,e.lastY=null}function DB(e,t,n,r){let{pointer:i}=e;if(t.target!==e.canvas)i.overCanvas=!1,EB(i);else{if(i.overCanvas=!0,i.normX=t.clientX/Math.max(1,window.innerWidth)*2-1,i.lastX!==null&&i.lastY!==null){let a=t.clientX-i.lastX,o=t.clientY-i.lastY;Math.abs(a)<vB&&Math.abs(o)<vB&&wB(e,a*gB[0]*n,o*gB[1]*n*r)}i.lastX=t.clientX,i.lastY=t.clientY}}function OB(e,t){if(e.gearUI.isOpen()){t.buttons&1&&t.target===e.canvas&&(e.lockerOrbit+=t.movementX*yB);return}if(!e.started||e.replay.active||e.frozen||e.userPaused||e.studioEditing)return;let n=e.settings.lookSens,r=e.settings.invertY?1:-1;if(e.pointer.locked){let i=Math.abs(t.movementX)<_B?t.movementX:0,a=Math.abs(t.movementY)<_B?t.movementY:0;wB(e,i*hB[0]*n,a*hB[1]*n*r)}else DB(e,t,n,r)}function kB(e,t){if(!e.studioEditing){if(t.button===SB)e.physics.grabHeld=!0;else if(t.button===xB)jz(e),t.preventDefault();else if(t.button===bB&&t.target===e.canvas){if(e.gearUI.isOpen()||e.userPaused)return;e.audio.unlock(),Ct(e),e.fly.active&&e.pointer.locked?c(e):TB(e)}}}function AB(e){let t=!1;window.setInterval(()=>{let n=e.started&&!e.userPaused&&!e.pointer.locked&&!e.replay.active&&!e.studioEditing&&!e.gearUI?.isOpen?.();n!==t&&(t=n,document.body.classList.toggle(`ride-cursor`,n))},CB)}function jB(e){let{canvas:t,pointer:n}=e;AB(e),document.addEventListener(`pointerlockchange`,()=>{let r=n.locked;n.locked=document.pointerLockElement===t,EB(n),e.ui.setPointerLock(n.locked),r&&!n.locked&&Jt(e)}),window.addEventListener(`mousemove`,t=>OB(e,t)),t.addEventListener(`pointerleave`,()=>{n.overCanvas=!1,EB(n)}),window.addEventListener(`mousedown`,t=>kB(e,t)),window.addEventListener(`mouseup`,t=>{t.button===SB&&(e.physics.grabHeld=!1),t.button===xB&&(e.physics.freeLookHeld=!1)}),t.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`wheel`,t=>{e.fly.active&&!e.studioEditing&&(t.preventDefault(),e.fly.cam.adjustSpeed(t.deltaY))},{passive:!1})}function MB(e){let{settings:t}=e,n=()=>{oe(e),we(t)};return{setQuality:t=>a(e,t),setFrameCap:t=>Qt(e,t),setVolume:r=>{e.audio.unlock(),t.volume=Et(r/100),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),n()},setLookSens:e=>{t.lookSens=k(e/100),n()},toggleInvertY:()=>{t.invertY=!t.invertY,n()},toggleMotionBlur:()=>{t.motionBlur=!t.motionBlur,n()},toggleSmoothCarve:()=>{t.smoothCarve=!t.smoothCarve,e.physics.smoothCarve=t.smoothCarve,n()},toggleAvalanches:()=>kz(e,!t.avalanches,!0),toggleTilt:()=>pB(e).then(n),resetSettings:()=>{Object.assign(t,y),e.physics.smoothCarve=t.smoothCarve,kz(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(!1),a(e,t.quality),n()}}}var NB=()=>window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,PB=(e,t)=>()=>{ue(e,!1),t()};function FB(e){return{pause:()=>ue(e,!0),openSettings:()=>l(e,!0),openGuide:()=>ue(e,!0,`guide`),resume:()=>{ue(e,!1),e.started&&NB()&&TB(e),jb(),mB(e)},respawn:PB(e,()=>e.game.target?le(e,e.game.target):qt(e,e.zoneIdx)),openGear:PB(e,()=>{e.liftRide||e.gearUI.open()}),openMap:PB(e,()=>{e.liftRide||e.gearUI.open(`map`)}),useLift:PB(e,()=>{e.liftRide||n(e)}),toggleFly:PB(e,()=>Wt(e)),toggleReplay:PB(e,()=>de(e)),releaseAvalanche:PB(e,()=>Oz(e))}}async function IB(e,t){let n=e.game.challengeLink(t);if(!n)e.ui.toast(`Сначала проедь трассу, чтобы был призрак`,2.6);else try{await navigator.clipboard.writeText(n),e.ui.toast(`Ссылка на вызов скопирована`,2.6)}catch{window.prompt(`Скопируй ссылку на вызов`,n)}}function LB(e){return{...MB(e),...FB(e),startRun:()=>{e.audio.unlock(),jb(),mB(e),NB()&&TB(e),oB()&&!e.started?Rt(e):$e(e)},rideCourse:t=>{let n=e.game.byId.get(t);n&&(ue(e,!1),le(e,n),jb(),NB()&&TB(e))},shareChallenge:t=>IB(e,t),toggleClip:()=>e.clip.toggle(),previewZone:t=>qt(e,t),pickZone:t=>{qt(e,t),Re(e)},openGearFromStart:()=>e.gearUI.open(),boardLift:()=>n(e),toggleMute:()=>Mz(e),setLightIdx:t=>ne(e,t),setCameraIdx:t=>ke(e,t),cycleCamera:()=>Ez(e),cycleLight:()=>Tz(e),resetRun:()=>Az(e),recenterHead:()=>jz(e)}}var{clamp:RB,smoothstep:zB,degToRad:BB}=m,VB=[45,110,240,480,860,1450,2250,3250,4450,5800],HB=6300,UB=23900,WB=5e3,GB=.02,KB=-.028,qB=-.022,JB=.036,YB=14,XB=.9,ZB=.95,QB=.14,$B={visibility:.15,power:.35},eV=1.45,tV=.18,nV=.12,rV=.16,iV=10,aV=.18,oV=.55,sV=.08,cV=.5,lV={rate:18,limit:.042,rollLimit:.025,gain:.55,rollGain:.35,teleport:.35,minDt:.004},uV=.0085,dV=5e-4,fV=1.5,pV=.15,mV=[.5,.56],hV=new G,gV={forward:new G,right:new G,up:new G},_V={forward:new G,up:new G},vV=(e,t,n)=>e+(t-e)*Math.min(1,n);function yV(){return{exposure:.72,hasPrevCam:!1,prevCamQuat:new N,angVel:new Pe(0,0),rollVel:0,sunVis:0,godRayVis:0,sunUV:new Pe(.5,.8),horizonUV:new Pe(.5,.55)}}function bV(e,t,n,r,i){if(!e||i.y<=GB)return 0;let a=1/0,o=Math.max(Math.abs(t),Math.abs(r))>HB?UB:HB;for(let s of VB){let c=t+i.x*s,l=r+i.z*s;if(Math.abs(c)>o||Math.abs(l)>o)break;if(a=Math.min(a,(n+i.y*s-e.sampleHeight(c,l))/s),a<KB)return 0}return zB(Math.min(a,1e9),qB,JB)}function xV(e,t,n,r){let i=n.id===`storm`,{camera:a,keyLight:o,terrainData:s}=e,c=i?$B.visibility:bV(s,t.x,t.y+1.1,t.z,r),l=i?0:bV(s,a.position.x,a.position.y+.2,a.position.z,r),u=t.y+XB;o.target.position.set(t.x,u,t.z),o.target.updateMatrixWorld(),o.position.set(t.x,u,t.z).addScaledVector(r,YB);let d=i?$B.power:QB+.86*c;return o.intensity=n.sunIntensity*ZB*d,{atRider:c,atCamera:l}}function SV(e,t,n,r,i){let a=e.optics,o=gV.forward.dot(t),s=0;return a.godRayVis=0,!r&&o>sV&&(hV.copy(e.camera.position).addScaledVector(t,WB).project(e.camera),a.sunUV.set(hV.x*.5+.5,hV.y*.5+.5),a.godRayVis=zB(o,sV,cV),o>aV&&n.atCamera>.01&&(s=n.atCamera*zB(o,aV,oV))),a.sunVis=e.frozen?s:vV(a.sunVis,s,i*iV),o}function CV(e,t,n,r,i,a,o){let s=e.optics,c=Math.max(0,a)*i.atCamera,l=(1-Math.max(0,t.normal.dot(r))*i.atRider)*rV,u=n.exposure*(1-c*tV-s.sunVis*nV+l);s.exposure=e.frozen?u:vV(s.exposure,u,o*eV)}function wV(e,t){let n=e.optics;if(n.hasPrevCam&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.liftRide&&t>dV){_V.forward.set(0,0,-1).applyQuaternion(n.prevCamQuat),_V.up.set(0,1,0).applyQuaternion(n.prevCamQuat);let r=_V.forward.dot(gV.right),i=_V.forward.dot(gV.up);if(Math.hypot(r,i)<lV.teleport){let a=uV/Math.max(lV.minDt,t),o=1/Math.tan(BB(e.camera.fov*.5)),s=Math.min(1,t*lV.rate),c=o*a*lV.gain;n.angVel.x+=(RB(r*c,-lV.limit,lV.limit)-n.angVel.x)*s,n.angVel.y+=(RB(i*c,-lV.limit,lV.limit)-n.angVel.y)*s;let l=_V.up.dot(gV.right)*a*lV.rollGain;n.rollVel+=(RB(l,-lV.rollLimit,lV.rollLimit)-n.rollVel)*s}else n.angVel.set(0,0),n.rollVel=0}else(e.frozen||e.liftRide)&&(n.angVel.set(0,0),n.rollVel=0);n.prevCamQuat.copy(e.camera.quaternion),n.hasPrevCam=!0}function TV(e,t){let{horizonUV:n}=e.optics;if(t.speed>fV){hV.set(t.vx/t.speed,t.vy/t.speed,t.vz/t.speed);let r=hV.dot(gV.forward);if(Math.abs(r)>pV){hV.multiplyScalar(r>=0?WB:-5e3).add(e.camera.position).project(e.camera),n.set(RB(hV.x*.5+.5,-.35,1.35),RB(hV.y*.5+.5,-.25,1.25));return}}n.set(mV[0],mV[1])}function EV(e,t,n,r,i,a){let o=e.camera.quaternion;gV.forward.set(0,0,-1).applyQuaternion(o),gV.right.set(1,0,0).applyQuaternion(o),gV.up.set(0,1,0).applyQuaternion(o),CV(e,t,n,r,i,SV(e,r,i,n.id===`storm`,a),a),wV(e,a),TV(e,t)}var DV=.85,OV=.6,kV=.16,AV=6,jV=.38,MV=7.2,NV=8,PV=.85,FV=14,IV=0,LV=1,RV={size:1.8,life:2.4,alpha:.42,expand:1.8},zV={size:1.4,life:1.6,alpha:.6,expand:2},BV={count:26,spread:6.2,sizeMin:1,sizeMax:2.6,life:1.9,alpha:.56,expand:2.1},VV={count:12,spread:3.2,sizeMin:.65,sizeMax:1.35,life:1.05,alpha:.54,expand:1.8},HV={reach:.5,radius:1.35,depth:1,berm:1,glint:.5},UV={reach:.2,radius:.8,depth:.9,berm:.85,glint:.3},WV={reach:.24,depth:.95,berm:.92,glint:.6},GV=e=>(Math.random()-.5)*e;function KV(e,t,n,r,i,a,o,s,c=IV){e.particles.emitPuff(t,n,r,i,a,o,s.size,s.life,s.alpha,s.expand,c)}function qV(e,t,n,r,i){e.particles.emitBurst(t,n,r,i.count,i.spread,i.sizeMin,i.sizeMax,i.life,i.alpha,i.expand,IV)}function JV(e,t){e.lensWet=Math.min(DV,e.lensWet+t)}function YV(e,t){if(e.particles.emitCarveRoosterTail(t),!t.sluff||Math.random()>=jV)return;let n=Math.hypot(t.slopeX,t.slopeZ)||1;KV(e,t.x,t.y+.18,t.z,t.slopeX/n*MV,-1,t.slopeZ/n*MV,RV)}function XV(e,t){let n=t.powder,r=n?.56:.34;e.audio.playPolePlant(t.side,t.strength,n),e.trackBuffer.stampPoleDimple(t.x,t.z,n?.15:.11,r),qV(e,t.x,t.y+.06,t.z,{count:n?5:3,spread:1.15+t.strength*.75,sizeMin:.18,sizeMax:.36,life:.55+t.strength*.25,alpha:r,expand:.65})}function ZV(e,t){let n=6.2+t.strength*5.4,r=-t.dirZ,i=t.dirX;for(let a=0;a<2;a++){let o=GV(.65),s=t.dirX*n+GV(.9),c=t.dirZ*n+GV(.9),l=.42+t.strength*.42,u=1.35+Math.random()*.55;KV(e,t.x+r*o,t.y+.05+a*.04,t.z+i*o,s,-.65,c,{size:l,life:u,alpha:.36+t.strength*.22,expand:.72})}}function QV(e,t,n,r=0){e.trackBuffer.stampCapsule(t.x-n.reach,t.z-r,t.x+n.reach,t.z+r,n.radius,n.depth,n.berm,n.glint,0)}function $V(e,t){e.audio.playImpact(Math.min(1,t.impact/FV),t.powder,!1),QV(e,t,{...WV,radius:.48+Math.min(.85,t.impact*.055)}),qV(e,t.x,t.y+.2,t.z,{count:Math.min(22,8+Math.round(t.impact*1.2)),spread:3.8+t.impact*.35,sizeMin:.85,sizeMax:2,life:1.5,alpha:.5,expand:1.9}),t.powder&&t.impact>AV&&JV(e,kV),e.haptics?.land(t.impact)}function eH(e,t){e.audio.playImpact(1,!0,!0),QV(e,t,HV,HV.reach),qV(e,t.x,t.y+.25,t.z,BV),e.lensWet=OV,e.haptics?.crash()}function tH(e,t){QV(e,t,UV);let n=GV(4),r=GV(4);KV(e,t.x,t.y+.2,t.z,n,2,r,zV)}function nH(e){e.audio.playAvalancheCrack();let t=e.physics.avalanche;for(let n=-8;n<=NV;n++){let r=n/NV*t.width*PV,i=t.originX-t.dirZ*r,a=t.originZ+t.dirX*r,o=e.terrainData.sampleHeight(i,a),s=t.dirX*10+GV(3),c=2.8+Math.random()*2.8,l=t.dirZ*10+GV(3),u=3.4+Math.random()*2.8;KV(e,i,o+1.2,a,s,c,l,{size:u,life:2.8,alpha:.78,expand:2.6},LV)}}var rH={track:(e,t)=>e.trackBuffer.stampTwinSkis(t.lA,t.lB,t.rA,t.rB,t.radius,t.depth,t.berm,t.iceGlint,t.skew),spray:YV,polePlant:XV,treeWhoosh:(e,t)=>{e.audio.playTreeWhoosh(t.pan,t.closeness,t.speed),e.haptics?.tree(t.closeness,e.simTime)},bootCreak:(e,t)=>e.audio.playBootCreak(t.strength),sluffStream:ZV,pop:(e,t)=>{e.audio.playPop(t.charge),qV(e,t.x,t.y+.1,t.z,VV)},land:$V,crash:eH,crashTrail:tH,avalancheStart:nH};function iH(e){let t=e.physics.events;for(let n of t)rH[n.type]?.(e,n);t.length=0}function aH(e){e.simTime+=me,e.physics.step(me,e.simTime),iH(e),e.game.onStep()}var oH=56,sH=.68,cH=.032,lH=1.5,uH=90,dH=.02,fH=3530913,pH=16734799,mH=1e3,hH=1.5,gH=15,_H=12;function vH(){let e=new x(new Float32Array(336),3);e.setUsage(Ne);let t=[];for(let e=0;e<oH;e++){let n=e*2,r=n+1,i=(e+1)%oH*2,a=i+1;t.push(n,i,r,r,i,a)}let n=new j;n.setAttribute(`position`,e),n.setIndex(t);let r=P(new ut({color:fH,side:2,fog:!1,transparent:!0,blending:0,depthTest:!1,depthWrite:!1})),i=new te(n,r);return i.name=`fly_aim`,i.frustumCulled=!1,i.renderOrder=mH,i.visible=!1,i}function yH(e){let{scene:t,terrainData:n,fly:r}=e,i=vH();t.add(i);let a=new G,o=!1,s=1/0,c=1/0,l=0,u=e=>{let t=i.geometry.attributes.position;for(let r=0;r<oH;r++){let i=r/oH*Math.PI*2,o=Math.cos(i),s=Math.sin(i);for(let i=0;i<2;i++){let c=i===0?e*sH:e,l=a.x+o*c,u=a.z+s*c;t.setXYZ(r*2+i,l,n.sampleHeight(l,u),u)}}t.needsUpdate=!0,s=a.x,c=a.z,l=e};return{update(){if(o=!!r.cam.aimPoint(a),i.visible=o,!o)return;let t=e.camera.position.distanceTo(a),n=m.clamp(t*cH,lH,uH);(Math.hypot(a.x-s,a.z-c)>n*dH||Math.abs(n-l)>n*dH)&&u(n),i.material.color.setHex(r.cam.canLandAt(a.x,a.z)?fH:pH)},hide(){o=!1,i.visible=!1},get hasPoint(){return o},freeSpot(e,t){if(!o)return null;if(!e.touches(a.x,a.z,t))return{x:a.x,z:a.z};for(let n=hH;n<=gH;n+=hH)for(let r=0;r<_H;r++){let i=r/_H*Math.PI*2,o=a.x+Math.cos(i)*n,s=a.z+Math.sin(i)*n;if(!e.touches(o,s,t))return{x:o,z:s}}return null}}}var{clamp:bH}=m,xH=.08,SH=.8,CH=1.15,wH=5e-4,TH=.85,EH=.28,DH=.22,OH=3.05,kH=44,AH=48,jH=22,MH=68,NH={alpenglow:.92,afternoon:.8,morning:.65},PH=4.2,FH=2,IH=new G,LH={state:null,focus:new Pe,thirdPerson:!1,replayProgress:0},RH={now:0,state:null,replayProgress:0,altitude:null,speedKmh:null};function zH(e,t){let n=e.physics.state,r=t.id===`storm`?.65:n.y>2900?.24:.08;if(Math.random()>=r)return;let i=Math.random()*Math.PI*2,a=16+Math.random()*48,o=n.x+Math.cos(i)*a,s=n.z+Math.sin(i)*a,c=e.terrainData.sampleTerrain(o,s);c.curv>.54&&c.rawY>2400&&e.particles.emitPuff(o,c.y+.35,s,5.5+Math.random()*4.5,.4+Math.random()*1.1,2.2+Math.random()*2.5,2.4+Math.random()*3.2,2.7,.28,1.4,2)}function BH(e,t,n){let{physics:r,pointer:i,clock:a}=e;if(!i.locked&&i.overCanvas&&Math.abs(i.normX)>SH){let e=(Math.abs(i.normX)-SH)/.19999999999999996;r.addHeadLookDelta(Math.sign(i.normX)*e*CH*t,0)}for(e.tilt?.update(t),a.physAccum=Math.min(xH,a.physAccum+t);a.physAccum>=me;)aH(e),a.physAccum-=me;e.trackBuffer.recenterIfNeeded(r.state.x,r.state.z,n.id===`storm`?wH:0),e.particles.emitAvalancheWave(r.avalanche,e.terrainData,t),zH(e,n)}function VH(e,t){let n=e.physics.state.faceShotIntensity;e.lensWet=n>.4?Math.min(TH,e.lensWet+t*n*.25):Math.max(0,e.lensWet-t*EH)}function HH(e,t,n){let{camera:r}=e;LH.thirdPerson=!0,e.frozen||(e.lockerOrbit+=n*DH);let i=t.yaw+e.lockerOrbit,a=t.x+Math.sin(i)*OH,o=t.z-Math.cos(i)*OH;r.position.set(a,Math.max(e.terrainData.sampleHeight(a,o)+.55,t.y+1.28),o),r.lookAt(t.x,t.y+.88,t.z),r.fov=kH;let s=window.innerWidth>640,c=s?Math.min(250,window.innerWidth*.2):0,l=s?0:window.innerHeight*.26;c||l?r.setViewOffset(window.innerWidth,window.innerHeight,-c,l,window.innerWidth,window.innerHeight):r.updateProjectionMatrix()}function UH(e,t){let{camera:n}=e;LH.thirdPerson=!0;let r=Math.sin(t.yaw),i=-Math.cos(t.yaw),a=Math.cos(t.yaw),o=Math.sin(t.yaw),s=e.inspectView===`body_back`,c=t.x+(s?-r*2.15+a*1.15:r*2.05+a*1.32),l=t.z+(s?-i*2.15+o*1.15:i*2.05+o*1.32);n.position.set(c,Math.max(e.terrainData.sampleHeight(c,l)+.65,t.y+(s?1.55:1.32)),l),n.lookAt(t.x+r*.08,t.y+.96,t.z+i*.08),n.fov=AH,n.updateProjectionMatrix()}function WH(e,t,n){let{fly:r,physics:i}=e;r.analog.fore=i.touchFore+i.gamepadFore,r.analog.strafe=i.touchSteer+i.gamepadSteer,r.analog.lift=r.padLift+ +!!i.jumpHeld-+!!i.touchPoleHeld,r.cam.update(n&&!e.frozen?t:0,r.keys,r.analog),r.aim??=yH(e),r.aim.update(),r.cam.focusPoint(LH.focus),LH.thirdPerson=!0}function GH(e,t,n){let r=e.physics.state;if(LH.state=r,LH.thirdPerson=!1,LH.replayProgress=0,LH.focus.set(r.x,r.z),e.fly.active)WH(e,t,n);else if(e.replay.active){let n=Yz(e,e.frozen?0:t);n&&(LH.state=n.state,LH.replayProgress=n.progress,LH.focus.set(n.state.x,n.state.z),LH.thirdPerson=!0)}else e.liftRide?lt(e,LH,t):e.inspectView===`locker`?HH(e,r,t):e.inspectView&&UH(e,r);e.fly.active||e.replay.active||e.inspectView||e.liftRide||(_e[e.camModeIdx]===`third`?(LH.thirdPerson=!0,xe(e,r,n?t:0)):ot(e,t)),e.camera.updateMatrixWorld(!0)}function KH(e){let{camera:t,audio:n}=e;!e.fly.active&&!e.liftRide?n.setListener():(t.getWorldDirection(IH),n.setListener(t.position.x,t.position.y,t.position.z,Math.atan2(IH.x,-IH.z)))}function qH(e,t,n,r,i,a){let{camera:o}=e;e.skySys.update(o.position,t,n,r),e.terrainSys.update(o.position,LH.focus,t,n,r,e.trackBuffer,e.physics.avalanche),e.propsSys.update(o.position,t,n,r),e.npcSkiers&&e.npcSkiers.update(o,r,LH.state,e.inspectView?7:1.1,n,e.quality.tier),e.particles.update(a&&!e.frozen?i:0,o.position,window.innerHeight*e.dpr,o.fov,t,n,e.simTime),KH(e),e.audio.update(e.physics.state,t,e.physics.avalanche,i)}function JH(e,t,n,r){let{optics:i,physics:a,quality:o,settings:s}=e,c=a.state,l=t.id===`storm`,u=LH.state.speed*3.6,d=e.fly.active||e.replay.active||e.inspectView,f=oB();e.post.render(e.scene,e.camera,{exposure:i.exposure,bloomStrength:l?.1:t.id===`alpenglow`?.34:.27,skipBloom:o.skipBloom,skipGodRays:o.skipGodRays,disableMotionBlur:!s.motionBlur||o.forceSharp||f,barrel:(r===`gopro`||r===`chesty`)&&n?.055:0,speedFactor:d?0:bH((u-jH)/MH,0,1.15),angVel:i.angVel,rollVel:i.rollVel,horizonUV:i.horizonUV,sunUV:i.sunUV,sunVis:l?0:i.sunVis,godRayVis:i.godRayVis,godRayStrength:l?0:NH[t.id]??.42,sunColor:t.sunColor,faceShot:n?c.faceShotIntensity:0,lensWet:n?e.lensWet:0,breath:n?bH((c.breathing-.15)*(1-u/20),0,1):0,stormStreaks:l?.88:0,time:e.frozen?PH:e.simTime})}function YH(e){let{camera:t,liftRide:n,fly:r}=e;RH.now=e.simTime,RH.state=LH.state,RH.replayProgress=LH.replayProgress,RH.altitude=null,RH.speedKmh=null,n&&n.stand<.5&&(RH.altitude=t.position.y-FH),r.active&&(RH.altitude=t.position.y,RH.speedKmh=r.cam.speed*3.6),e.ui.update(RH),B(e);let i=e.physics.state,a=n||r.active?t.position:i,o=e.started&&e.hudMode===0&&!e.replay.active&&!e.gearUI.isOpen();e.minimap.update(a.x,a.z,r.active?r.cam.yaw:i.yaw,o,n?n.lift.idx:-1)}function XH(e,t,n=!0){let r=We[e.lightIdx],i=Xe(r);e.touchHold&&(e.liftRide||e.fly.active||e.replay.active)&&Ze(e,!0),n&&e.started&&!e.touchHold&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.inspectView&&!e.liftRide?(BH(e,t,r),VH(e,t)):n&&!e.frozen&&(e.simTime+=t,e.started&&!e.touchHold&&e.game.cancelRun()),GH(e,t,n),e.game.updateGhost();let a=xV(e,LH.state,r,i),o=e.frozen?e.simTime||PH:e.simTime,s=_e[e.camModeIdx],c=!LH.thirdPerson&&!e.fly.active&&!e.replay.active;e.skiRig.update(LH.state,e.frozen?.016:t,LH.thirdPerson,o,i,r.id===`storm`,e.physics.lookYawOff,a.atRider,r.id===`alpenglow`,s===`chesty`&&c,r),EV(e,LH.state,r,i,a,t),qH(e,r,i,o,t,n),JH(e,r,c,s),e.clip.tick(),YH(e)}var{clamp:ZH,degToRad:QH}=m,$H=64,eU=6.5;function tU(e,t){if(t!==`body_close`&&t!==`body_back`)return;e.inspectView=t;let n=e.physics.state;n.edgeAngle=.22,n.edgeDeg=n.edgeAngle*$H,n.polePlantR=.35,n.crouch=.18,n.speed=eU,n.vx=Math.sin(n.yaw)*eU,n.vz=-Math.cos(n.yaw)*eU}function nU(e,t){let{physics:n,terrainData:r,trackBuffer:i}=e,a=n.state,o=a.x+Math.sin(a.yaw)*t,s=a.z-Math.cos(a.yaw)*t,c=r.sampleTerrain(o,s);a.x=o,a.z=s,a.y=c.y,a.terrainY=c.y,a.surface=c.surface,a.slopeDeg=c.slopeDeg,a.normal.set(c.nx,c.ny,c.nz),n._smoothNormal.set(c.nx,c.ny,c.nz),i.reset(o,s)}function rU(e){let{params:t,physics:n}=e,r=t.has(`fwdOff`);r&&nU(e,parseFloat(t.get(`fwdOff`))||0),t.has(`yawAdd`)&&(n.state.yaw+=QH(parseFloat(t.get(`yawAdd`))||0)),(r||t.has(`yawAdd`))&&n._updateGroundedQuaternion()}function iU(e){let{params:t,physics:n}=e,r=n.state;if(t.has(`edge`)){let e=ZH(parseFloat(t.get(`edge`))||0,-1,1);r.edgeAngle=e,r.edgeDeg=e*$H,r.insideUnweight=e*.72,r.stanceMode=Math.abs(e)>.25?`CARVE`:`GLIDE`}t.has(`foreAft`)&&(r.foreAft=ZH(parseFloat(t.get(`foreAft`))||0,-1,1)),t.get(`breath`)&&(r.breathing=parseFloat(t.get(`breath`)))}function aU(e){let{params:t,physics:n}=e;rU(e),iU(e),t.has(`lookYaw`)&&(n.lookYawOff=QH(parseFloat(t.get(`lookYaw`)))),t.has(`lookPitch`)&&(n.lookPitchOff=QH(parseFloat(t.get(`lookPitch`))))}var{clamp:oU,radToDeg:sU,degToRad:cU}=m,lU=(e,t)=>+e.toFixed(t),uU=new G;function dU(e){return uU.set(0,0,-1).applyQuaternion(e.quaternion),{camYawDeg:lU(sU(Math.atan2(uU.x,-uU.z)),1),camPitchDeg:lU(sU(Math.asin(oU(uU.y,-1,1))),1)}}function fU(e){return{x:e.x,y:e.y,z:e.z,speedKmh:lU(e.speed*3.6,1),slopeDeg:lU(e.slopeDeg,1),edgeDeg:lU(e.edgeDeg||0,1),fallAngleDeg:lU(e.fallAngleDeg||0,1),uphillEdge:e.uphillEdge||0,slipAngleDeg:lU(sU(e.slipAngle||0),1),sideslip:lU(e.sideslip||0,3),washOut:lU(e.washOut||0,3),carveLoadG:lU(e.carveLoadG||1,2),stanceMode:e.stanceMode||`GLIDE`,surface:e.surface.id,grounded:e.grounded,isSwitch:e.isSwitch,crashed:e.crashed,airTime:lU(e.airTime,2),peakAirHeight:lU(e.peakAirHeight,2),faceShot:lU(e.faceShotIntensity,3),sprayRate:lU(e.sprayRate,2),landImpact:lU(e.landImpact,3),crouch:lU(e.crouch,3),skiYawDeg:lU(sU(e.yaw),1)}}function pU(e){return e?{lift:e.lift.name,phase:e.phase,stand:lU(e.stand,2),progress:lU(e.progress||0,3)}:null}function mU(e){let{physics:t,camera:n,settings:r,quality:i}=e;return{...fU(t.state),...dU(n),skiDiag:e.skiRig?{...e.skiRig.lastDiag}:null,avyActive:t.avalanche.active,avyFront:lU(t.avalanche.frontDist,1),avalanchesEnabled:r.avalanches,lensWet:lU(e.lensWet,3),replayFrames:t.replayFrames.length,flyActive:e.fly.active,replayActive:e.replay.active,paused:e.userPaused,headSteerEnabled:t.headSteerEnabled,pointerLocked:e.pointer.locked,lookYawDeg:lU(sU(t.lookYawOff),1),camPos:[lU(n.position.x,3),lU(n.position.y,3),lU(n.position.z,3)],landDisp:lU(t._landDisp,4),switchSpinRemDeg:lU(sU(t._switchSpinRem),1),msaaSamples:e.post.msaaSamples,qualityMode:r.quality,activeTier:i.tier,dpr:lU(e.dpr,2),motionBlur:r.motionBlur,smoothCarve:r.smoothCarve,started:e.started,touchHold:e.touchHold,zone:e.terrainData.meta.dropZones[e.zoneIdx].id,resort:q.id,gear:{...e.gear},liftRide:pU(e.liftRide),light:We[e.lightIdx].id,cam:_e[e.camModeIdx],props:e.propsSys.stats,fps:Math.round(e.clock.fps),ready:!0}}function hU(e,t,n,r=null){let{physics:i,terrainData:a,trackBuffer:o}=e,s=a.sampleTerrain(t,n),c=i.state;c.x=t,c.z=n,c.y=s.y,c.terrainY=s.y,c.vx=0,c.vy=0,c.vz=0,c.speed=0,c.grounded=!0,c.crashed=!1,c.isSwitch=!1,c.edgeAngle=0,c.edgeDeg=0,c.slipAngle=0,c.sideslip=0,c.washOut=0,c.prevLeftSki=null,c.prevRightSki=null,c.surface=s.surface,c.slopeDeg=s.slopeDeg,c.normal.set(s.nx,s.ny,s.nz),i._smoothNormal.set(s.nx,s.ny,s.nz),r!==null&&(c.yaw=cU(r)),i._updateGroundedQuaternion(),o.reset(t,n)}function gU(e,t,n=[]){let{physics:r}=e;r.keys.clear(),n.forEach(e=>r.keys.add(e));let i=Math.round(t/me);for(let t=0;t<i;t++)aH(e);r.keys.clear()}function _U(e,t,n=[],r=null){if(!e.fly.active)return;r&&e.fly.cam.look(r[0],r[1]);let i=new Set(n),a={fore:0,strafe:0,lift:0};for(let n=0;n<t;n+=1/60)e.fly.cam.update(1/60,i,a)}function vU(e,t){for(let n=0;n<t&&e.liftRide;n+=.05)e.simTime+=.05,XH(e,.016,!1);return e.liftRide?lU(e.liftRide.progress||0,3):`arrived`}function yU(e){let{physics:t,terrainData:n,propsSys:r}=e;return{setZone:t=>{let r=n.meta.dropZones.findIndex(e=>e.id===t);r>=0&&qt(e,r)},setPosition:(t,n,r)=>hU(e,t,n,r),setLight:t=>{let n=We.findIndex(e=>e.id===t);n>=0&&ne(e,n)},setCam:t=>{let n=_e.indexOf(t);n>=0&&ke(e,n)},setLook:(e,n)=>{t.lookYawOff=cU(e),t.lookPitchOff=cU(n),t.clampLookOffsets()},moveHead:(e,n=0)=>t.addHeadLookDelta(cU(e),cU(n)),lifts:()=>r.resort?r.resort.lifts.map(e=>({idx:e.idx,name:e.name,base:e.base,top:e.top,exit:e.exit})):[],pistes:()=>n.meta.resort?n.meta.resort.pistes:[],sampleTerrain:(e,t)=>{let r=n.sampleTerrain(e,t);return{y:r.y,slopeDeg:r.slopeDeg,surface:r.surface.id}}}}function bU(e){let{physics:t}=e;return{standUp:()=>t.standUpHere(),crashNow:()=>Rw(t,`impact:9`,t.state.y,9,e.simTime),polePush:(n=0)=>t.triggerPoleStroke(n,e.simTime,1),stepSeconds:(t,n)=>gU(e,t,n),triggerAvalanche:()=>t.triggerAvalanche(-22,30),setAvalanches:t=>kz(e,!!t,!1),toggleSwitch:(n=!1)=>t.toggleSwitch(e.simTime,n),triggerJump:(e=.85)=>{t.state.popCharge=e,t.prevJumpHeld=!0,t.keys.delete(`Space`)},setGear:t=>{Object.assign(e.gear,t),v(e.gear),Mt(e)},startLift:t=>u(e,t),finishLift:()=>p(e),advanceLift:t=>vU(e,t),enableTilt:()=>e.tilt?e.tilt.enable():`unsupported`,recenterTilt:()=>e.tilt?.recenter(),tiltSteer:()=>lU(t.tiltSteer||0,3)}}function xU(e){let{game:t}=e;return{courses:()=>t.courses.map(e=>({id:e.id,name:e.name,secret:e.secret,length:Math.round(e.length),drop:Math.round(e.drop),gates:e.gates.length})),axis:e=>t.byId.get(e)?.axis.points.map(e=>[e[0],e[1]])??null,gates:e=>t.byId.get(e)?.gates.map(e=>({x:e.x,z:e.z,half:e.half}))??null,ride:n=>{let r=t.byId.get(n);r&&le(e,r)},state:()=>t.debugState(),leaveCourse:()=>{t.cancelRun(),t.forgetTarget()},previewFinish:(e,n,r=null)=>t.previewFinish(e,n,r),challengeLink:e=>t.challengeLink(e),recordClip:t=>e.clip.start(t),clipState:()=>({supported:e.clip.supported,recording:e.clip.recording})}}function SU(e){let{quality:t}=e;return{getState:()=>mU(e),toggleFly:(t=null)=>Wt(e,t),landFly:()=>qe(e),stepFly:(t,n,r)=>_U(e,t,n,r),flyAtTopSpeed:()=>e.fly.cam.adjustSpeed(-1e5),toggleReplay:()=>de(e),setHud:t=>Yt(e,t),setQuality:t=>a(e,t),tweak:({lod:n=null,fast:r=null,low:i=null,shadows:a=null,blur:o=null,native:s=null,sharpen:c=void 0,level:l=null}={})=>{l!==null&&t.phoneLevel!=null&&(t.phoneLevel=l,t.governor.level=l,t.governor.tier=t.governor.ladder[l].tier,t.governor.hold(performance.now(),1e9),w(e,t.governor.tier)),o!==null&&(e.settings.motionBlur=!!o),(s!==null||c!==void 0)&&(s!==null&&(t.nativeOutput=!!s),c!==void 0&&(t.sharpenOverride=c),w(e,t.tier)),n!==null&&e.propsSys&&(e.propsSys.stats.render.forest.lodScale=n),r!==null&&(t.skipGodRays=!!r,t.skipBloom=!!r),i!==null&&ve(!!i),a!==null&&(e.keyLight.castShadow=!!a)},setFrameCap:t=>Qt(e,t),getFrameStats:()=>({drawn:e.clock.framesDrawn,cap:t.pacer.cap,scale:t.renderScale,tier:t.tier,dpr:lU(e.dpr,3),simTime:lU(e.simTime,4),weakRenderer:t.weak,cpuMs:lU(e.clock.cpuMs,2),level:t.phoneLevel??null,out:e.canvas.width,log:t.governor&&t.governor.log?t.governor.log.slice():null,floor:t.governor?t.governor.floor??null:null}),toggleSettings:(t=null)=>l(e,t),setPaused:(t=!0,n=`menu`)=>ue(e,!!t,n),runDemo:t=>tU(e,t),renderOnce:()=>XH(e,.016,!1),game:xU(e),openLocker:(t=null)=>e.gearUI.open(t),closeLocker:()=>e.gearUI.close()}}function CU(e){let t={...SU(e),...yU(e),...bU(e)};window.__SKISIM__=t,window.__CHAMONIX_SIM__=t}var wU=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),TU=new Set([`KeyW`,`ArrowUp`,`Space`,`Enter`,`KeyF`,`KeyQ`,`KeyE`]),EU=new Set([`Space`,`KeyK`]),DU={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Digit5:4,Digit6:5},OU={KeyT:Tz,KeyC:Ez,KeyV:e=>Wt(e),KeyP:e=>de(e),KeyL:jz,KeyG:Oz,KeyX:Dz,Escape:e=>{e.replay.active||e.inspectView?ft(e):e.started&&ue(e,!0)},KeyO:e=>l(e),KeyR:Az,KeyM:Mz,KeyH:e=>Vt(e,e.hudMode+1)},kU={KeyV:e=>Wt(e,!1),Escape:e=>Wt(e,!1),Enter:qe,KeyF:c,KeyT:Tz,KeyH:e=>Vt(e,e.hudMode+1),KeyM:Mz};function AU(e,t){let n=kU[t.code];n?t.repeat||n(e):e.fly.keys.add(t.code)}function jU(e,t){t.code===`KeyB`&&e.replay.active?t.repeat||e.clip.toggle():t.code in DU?qt(e,DU[t.code]):OU[t.code]&&OU[t.code](e)}function MU(e,t){if(wU.has(t.code)&&t.preventDefault(),e.audio.unlock(),e.userPaused)t.repeat||t.code!==`Escape`&&t.code!==`KeyO`||ue(e,!1);else if(e.gearUI.isOpen())(t.code===`Escape`||t.code===`KeyI`)&&e.gearUI.close();else if(t.code===`KeyN`)t.repeat||e.minimap.toggle();else if(e.liftRide){if(t.repeat)return;t.code===`Escape`?ue(e,!0):EU.has(t.code)&&p(e)}else t.code===`KeyI`?e.gearUI.open():t.code===`KeyK`?t.repeat||n(e):(!e.started&&TU.has(t.code)&&$e(e),e.fly.active?AU(e,t):(e.physics.keys.add(t.code),jU(e,t)))}function NU(e){window.addEventListener(`keydown`,t=>MU(e,t)),window.addEventListener(`keyup`,t=>{e.physics.keys.delete(t.code),e.fly.keys.delete(t.code)}),window.addEventListener(`blur`,()=>e.fly.keys.clear())}var PU={A:0,B:1,X:2,Y:3,L1:4,R1:5,L2:6,R2:7,SELECT:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15},FU=.35,IU=.25,LU=.08,RU=2.5,zU=1.9,BU={lx:.1,ly:.12,rx:.13,ry:.13},VU=[`lx`,`ly`,`rx`,`ry`],HU=.45,UU=.55,WU=[[PU.DOWN,e=>Wt(e)],[PU.A,e=>{e.fly.active&&Ve(e)}],[PU.Y,Ez],[PU.X,Dz],[PU.UP,Tz],[PU.LEFT,e=>qt(e,e.zoneIdx-1)],[PU.RIGHT,e=>qt(e,e.zoneIdx+1)],[PU.SELECT,Az]],GU=new Set;function KU(){try{return[...navigator.getGamepads?.()??[]].find(e=>e?.connected)??null}catch{return null}}function qU(){let e=KU();return e?(e.id||`Контроллер`).split(`(`)[0].trim().slice(0,24):null}function JU(e,t){let n=Math.abs(e);if(n<=t)return 0;let r=(n-t)/(1-t);return Math.sign(e)*(r*HU+r**3*UU)}function YU(e){Object.assign(e,{gamepadSteer:0,gamepadFore:0,gamepadBrake:0,gamepadCork:0,gamepadJump:!1,gamepadGrab:!1})}function XU(e){let t={};VU.forEach((n,r)=>{t[n]=JU(e.axes[r]||0,BU[n])});let n=t=>e.buttons[t]?.value??0,r=t=>!!e.buttons[t]&&(e.buttons[t].pressed||e.buttons[t].value>FU),i=e=>{let t=r(e),n=t&&!GU.has(e);return t?GU.add(e):GU.delete(e),n};return{...t,level:n,isDown:r,pressedNow:i}}function ZU(e,t,n){let{physics:r,settings:i,fly:a}=e,{level:o,isDown:s,lx:c,ly:l,rx:u,ry:d}=t,f=o(PU.L2);if(a.padLift=o(PU.R2)-f,r.gamepadSteer=c,r.gamepadFore=-l,r.gamepadBrake=f>LU?f:0,r.gamepadJump=s(PU.A)||o(PU.R2)>FU,r.gamepadGrab=s(PU.B),r.gamepadCork=Number(s(PU.R1))-Number(s(PU.L1)),!u&&!d||!e.started||e.replay.active||e.frozen)return;let p=u*RU*i.lookSens*n,m=d*zU*i.lookSens*(i.invertY?1:-1)*n;a.active?a.cam.look(p,m):r.addHeadLookDelta(p,m)}function QU(e,t){if(e.liftRide||e.gearUI?.isOpen()||!e.physics)return;let n=KU();if(!n){YU(e.physics);return}let r=XU(n);if(r.pressedNow(PU.START)&&e.started&&ue(e,!e.userPaused),e.userPaused)return;let i=Math.abs(r.lx)>IU||Math.abs(r.ly)>IU||r.isDown(PU.A)||r.isDown(PU.R2);!e.started&&i&&(e.audio.unlock(),$e(e)),ZU(e,r,t);for(let[t,n]of WU)r.pressedNow(t)&&n(e)}var $U=`skisim-run`;function eW(e){let t=null,n=!1,r=()=>e.started&&!e.userPaused&&!document.hidden;return{sync:()=>{let e=window.navigator;e.wakeLock&&typeof e.wakeLock.request==`function`&&(r()&&!t&&!n?(n=!0,e.wakeLock.request(`screen`).then(e=>{t=e,t.addEventListener(`release`,()=>{t=null})},()=>{}).finally(()=>{n=!1})):!r()&&t&&(t.release().catch(()=>{}),t=null))}}}function tW(e){let t=!1,n=()=>{!t&&e.started&&(t=!0,window.history.pushState({[$U]:!0},``))};return window.addEventListener(`popstate`,()=>{t&&(t=!1,e.started&&!e.userPaused&&ue(e,!0),n())}),{arm:n}}function nW(e){if(!oB())return;let t=eW(e),n=tW(e);document.addEventListener(`visibilitychange`,()=>{document.hidden&&e.started&&!e.userPaused&&ue(e,!0),t.sync()}),window.setInterval(()=>{n.arm(),t.sync()},1e3)}var rW=85,iW=.0042,aW=.0034,oW=90,sW=.08,cW=[`pointerup`,`pointercancel`,`pointerleave`],lW=e=>Math.min(1,Math.max(-1,e));function uW(){return{id:null,x:0,y:0,get free(){return this.id===null},grab(e){this.id=e.identifier,this.x=e.clientX,this.y=e.clientY},owns(e){return e.identifier===this.id},release(){this.id=null}}}function dW(e){let{canvas:t,physics:n}=e,r=uW(),i=uW();t.addEventListener(`touchstart`,t=>{e.audio.unlock(),e.started?Ze(e):$e(e);let n=window.innerWidth*.5;for(let e of t.changedTouches)e.clientX<n&&r.free?r.grab(e):e.clientX>=n&&i.free&&i.grab(e)},{passive:!0}),t.addEventListener(`touchmove`,t=>{let{lookSens:a,invertY:o}=e.settings;for(let s of t.changedTouches)r.owns(s)?(n.touchSteer=lW((s.clientX-r.x)/rW),n.touchFore=lW(-(s.clientY-r.y)/rW),n.touchBrake=+(n.touchFore<-.6)):i.owns(s)&&(wB(e,(s.clientX-i.x)*iW*a,(s.clientY-i.y)*aW*a*(o?1:-1)),i.x=s.clientX,i.y=s.clientY)},{passive:!0});let a=e=>{for(let t of e.changedTouches)r.owns(t)?(r.release(),n.touchSteer=0,n.touchFore=0,n.touchBrake=0):i.owns(t)&&i.release()};t.addEventListener(`touchend`,a,{passive:!0}),t.addEventListener(`touchcancel`,a,{passive:!0})}function fW(e,t,n,r=null,i=!0){t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),e.audio.unlock(),Ct(e),i&&Ze(e),n()}),r&&cW.forEach(e=>t.addEventListener(e,r))}function pW(e,t){fW(e,t,()=>{e.physics.touchPoleHeld=!0,t.classList.add(`active`),e.fly.active||e.physics.triggerPoleStroke(0,e.simTime,1)},()=>{e.physics.touchPoleHeld=!1,t.classList.remove(`active`)})}function mW(e,t){fW(e,t,()=>e.fly.active?Ve(e):Dz(e))}function hW(e,t){let{physics:n}=e,r=null,i=()=>{clearTimeout(r),r=null};fW(e,t,()=>{i(),n.jumpHeld=!0,t.classList.add(`active`)},()=>{t.classList.remove(`active`),!n.jumpHeld||n.state.popCharge>=sW?n.jumpHeld=!1:(i(),r=setTimeout(()=>{n.jumpHeld=!1,r=null},oW))})}function gW(e,t){fW(e,t,()=>{e.physics.touchBrakeHeld=!0,t.classList.add(`active`)},()=>{e.physics.touchBrakeHeld=!1,t.classList.remove(`active`)})}function _W(e){e.haptics=lB(),e.tilt=dB(e.physics),dW(e),nW(e),Nb(e,()=>ue(e,!0));let{pole:t,stance:n,brake:r,jump:i,liftExit:a,pause:o,restart:s}=e.ui.touchButtons();r&&gW(e,r);let c=(t,n)=>t&&t.addEventListener(`click`,t=>{t.stopPropagation(),e.haptics.tap(),n()});c(o,()=>ue(e,!0)),c(s,()=>Az(e)),a&&fW(e,a,()=>{e.haptics.tap(),p(e)}),t&&pW(e,t),n&&mW(e,n),i&&hW(e,i)}var vW=.05,yW=.001,bW=.4,xW=.53;function SW(e,t){let{clock:n,quality:r}=e;n.fpsFrames++,n.fpsAccum+=t,n.fpsAccum<bW||(n.fps=n.fpsFrames/n.fpsAccum,n.fpsFrames=0,n.fpsAccum=0,e.ui.setFpsLow(n.fps<(r.pacer.cap||60)*xW))}function CW(e,t,n){let{quality:r,settings:i}=e,a=i.quality===`auto`&&!r.forceSharp&&!e.captureMode&&!e.frozen&&e.started&&!e.clip.recording,o=performance.now();if(a&&r.gpuTimer.begin(),XH(e,n,!0),e.clock.cpuMs+=(performance.now()-o-e.clock.cpuMs)*.05,a){r.gpuTimer.end();let n=r.governor.sample(t,performance.now()-o,r.gpuTimer.poll());n&&g(e,n)}e.clock.framesDrawn++}function wW(e){let{clock:t,quality:n}=e,r=i=>{if(document.hidden){t.rafParked=!0;return}if(requestAnimationFrame(r),!n.pacer.shouldDraw(i))return;if(e.gpuLost){t.lastNow=i;return}let a=Math.max(yW,(i-t.lastNow)/1e3),o=Math.min(vW,a);t.lastNow=i,QU(e,o),SW(e,a),e.userPaused?e.pauseRedraw&&(e.pauseRedraw=!1,XH(e,.016,!1)):CW(e,i,o)};document.addEventListener(`visibilitychange`,()=>{document.hidden?(e.clip.cancel(),e.audio.ctx?.suspend().catch(()=>{})):(t.lastNow=performance.now(),n.pacer.reset(),n.governor.hold(t.lastNow),e.userPaused||e.audio.ctx?.resume().catch(()=>{}),t.rafParked&&(t.rafParked=!1,requestAnimationFrame(r)))}),requestAnimationFrame(r)}var TW=`modulepreload`,EW=function(e,t){return new URL(e,t).href},DW={},OW=function(e){return e.pathname.endsWith(`.css`)},kW=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},AW=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=EW(t,n);let r=s(t),i=OW(r);return kW(DW,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:TW,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},jW=64,MW=1536,NW=1800,PW=2600;function FW(e){let{scene:t,renderer:n,terrainData:r}=e;e.trackBuffer=new wI(n,jW,MW),e.terrainSys=xz(r,e.trackBuffer),t.add(e.terrainSys.group),e.skySys=nI(r),t.add(e.skySys.skyMesh),t.add(e.skySys.valleyCloudMesh),e.propsSys=$v(r),t.add(e.propsSys.group),e.particles=new GC(r.textures.powderPuff,NW,PW),e.particles.addRidgeSnowBanners(r.meta.peaks),t.add(e.particles.group);let i=Object.create(r);i.sampleHeight=(t,n)=>e.liftTransfer?e.liftTransfer.surfaceHeight(t,n):r.sampleHeight(t,n),e.skiRig=iF(i),e.fly.cam=Eb(e.camera,r),t.add(e.skiRig.group),e.physics=new e.PhysicsClass(r,e.propsSys.colliders,e.propsSys.kickers),e.gear=ie(e.params);let{propsSys:a,physics:o}=e;a.resort&&(e.liftTransfer=sc({terrainData:r,resort:a.resort,physics:o,colliders:a.colliders,markWorldOpaque:P}),e.npcSkiers=rC({terrainData:r,resort:a.resort,colliders:a.colliders,colliderGrid:o.colliderGrid,markWorldOpaque:P}),t.add(e.npcSkiers.group)),Mt(e),e.game=yR(e,()=>Mt(e)),e.clip=$z(e)}function IW(e,t){let n=e.game.byId.get(t.id);if(e.gearUI.close(),n){le(e,n);return}let r=t.points,i=Math.min(r.length-2,2),a=Math.atan2(r[i+1][0]-r[i][0],-(r[i+1][1]-r[i][1]));Re(e),e.liftRide&&p(e),gt(e,r[i][0],r[i][1],a,t.name||`Трасса`)}function LW(e){e.gearUI=Hb({gear:e.gear,resort:e.terrainData.meta.resort,onChange:()=>{v(e.gear),Mt(e)},onOpen:()=>Fe(e,!0),onClose:()=>Fe(e,!1),onRide:t=>u(e,t),onPiste:t=>IW(e,t),isPisteHidden:t=>e.game.isSecretHidden(t.id)}),e.minimap=hx(e.terrainData,e.game.mapProgress()),e.game.subscribe(()=>e.minimap.setProgress(e.game.mapProgress())),e.terrainData.meta.resort&&e.ui.setResort(e.terrainData.meta.resort)}function RW(e){let{settings:t,physics:n}=e;e.audio=new sb,e.terrainData.meta.resort&&e.audio.setResort(e.terrainData.meta.resort),E(t,e.params),n.smoothCarve=t.smoothCarve,kz(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),e.post=new HA(e.renderer,Math.round(window.innerWidth*e.dpr),Math.round(window.innerHeight*e.dpr)),M(e),a(e,t.quality),e.params.get(`settings`)===`1`&&l(e,!0),e.ui.setGamepad(qU())}function zW(e){let{terrainData:t}=e,n=e.propsSys.resort?.lifts??[],r=[];for(let e of q.liftTopZones??[]){let i=n.find(t=>t.name===e.lift)?.exit;if(!i)continue;let a=t.sampleTerrain(i.x,i.z);r.push({id:e.id,name:e.name,subtitle:i.piste?`Выход с канатки ${e.lift} на трассу «${i.piste}»`:`Выход с канатки ${e.lift}`,x:i.x,z:i.z,yaw:i.yaw,elev:t.sampleHeight(i.x,i.z),slopeDeg:Math.round(Math.acos(Math.min(1,Math.abs(a.ny)))*1800/Math.PI)/10})}t.meta.dropZones.unshift(...r)}function BW(e){let{params:t,terrainData:n}=e,r=n.meta.dropZones.findIndex(e=>e.id===(t.get(`zone`)??q.startZone));r>=0&&(e.zoneIdx=r);let i=We.findIndex(e=>e.id===t.get(`light`));i>=0&&(e.lightIdx=i);let a=_e.indexOf(t.get(`cam`));a>=0&&(e.camModeIdx=a),ne(e,e.lightIdx),ke(e,e.camModeIdx),qt(e,e.zoneIdx),Vt(e,e.hudMode);let o=t.get(`demo`);o&&tU(e,o),aU(e),VW(e)}function VW(e){let{hash:t}=window.location;if(!t)return;if(!e.game.timed){t.startsWith(`#vyzov=`)&&window.history.replaceState(null,``,window.location.pathname+window.location.search);return}let n=e.game.acceptChallenge(t);n?(le(e,n.course),e.ui.toast(`Вызов: обгони ${oR(n.ms)}`,4)):t.startsWith(`#vyzov=`)&&e.ui.toast(`Ссылка на вызов повреждена`,3.2)}function HW(e){window.addEventListener(`resize`,()=>{let t=window.innerWidth,n=window.innerHeight;e.renderer.setSize(t,n,!1),e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.post.resize(Math.round(t*e.dpr),Math.round(n*e.dpr)),e.pauseRedraw=!0,oe(e)}),window.addEventListener(`hashchange`,()=>{window.location.hash.startsWith(`#vyzov=`)&&window.location.reload()}),window.addEventListener(`gamepadconnected`,()=>{e.ui.setGamepad(qU()),e.ui.toast(`Геймпад подключён: стики ведут и смотрят`,2.8)}),window.addEventListener(`gamepaddisconnected`,()=>e.ui.setGamepad(qU()))}async function UW(e){let t=ye();t.optics=yV(),t.ui=e(t),L(t);try{t.ui.setLoading(`Загружаем рельеф, трассы и канатки ${q.nameOf}...`),t.terrainData=await new ki().load(`./assets`,q.id),await Yp(),t.sceneDoc=t.params.get(`scene`)===`off`?jt(q.id):at(q.id),Ml(t.sceneDoc),t.PhysicsClass=await yA(t.params),t.controls=LB(t),FW(t),zW(t),t.ui.buildZoneMenu(t.terrainData.meta.dropZones),LW(t),RW(t),BW(t),t.started&&t.ui.hideStart(),t.ui.hideLoader(),CU(t),t.ui.bind(t.controls),NU(t),jB(t),_W(t),HW(t),je(t),wW(t),(t.params.get(`editor`)===`1`||t.studio)&&AW(()=>import(`./editor-BBHR6T4Z.js`).then(e=>e.openEditor(t)),__vite__mapDeps([0,1,2]),import.meta.url).catch(e=>console.error(`__EDITOR_ERROR__`,e))}catch(e){console.error(`__BOOT_ERROR__`,e),t.ui.bootFailed(e.message)}}var WW={powder:`Целина`,packed:`Плотный снег`,crust:`Наст`,ice:`Лёд`,granite:`Камни`,corn:`Весенний снег`,groomed:`Вельвет`},GW={GLIDE:`Скольжение`,CARVE:`Карвинг`,FLAT:`Плоская лыжа`,POLE:`Толчок`,SKID:`Занос`,HOLD:`Стоп`,SLIP:`Боковое`,UPHILL:`В гору`,AIR:`В воздухе`},KW={morning:`Утро`,noon:`Полдень`,afternoon:`День`,alpenglow:`Закат`,storm:`Метель`},qW={gopro:`На шлеме`,chesty:`На груди`,clean:`Из глаз`,third:`Сзади`},JW={auto:`Авто`,high:`Высокое`,med:`Среднее`,low:`Низкое`},YW=[`высокое`,`среднее`,`низкое`],XW={STOMPED:`Чисто`,SKETCHY:`На грани`,WIPEOUT:`Падение`,SWITCH:`Свитч`,"TO SWITCH":`в свитч`,BACKFLIP:`Сальто назад`,"DOUBLE BACKFLIP":`Двойное сальто назад`,FRONTFLIP:`Сальто вперёд`,"DOUBLE FRONTFLIP":`Двойное сальто вперёд`,"MUTE GRAB":`Захват`,"CLIFF DROP":`Прыжок со скалы`},ZW={TREE:`дерево`,ROCK:`камень`,BUILDING:`здание`,AFRAME:`домик`,CAPSULE:`капсула`,DOME:`купол`,GROOMER:`ратрак`,LOG:`бревно`,SHED:`сарай`,SIDING:`стена`,YURT:`юрта`,PYLON:`опора`},QW=e=>String(e).replace(`.`,`,`),$W={over_rotated:`Перекрут при приземлении`,inverted:`Приземление вверх ногами`,avalanche:`Накрыла лавина`},eG={clean:`Чисто`,sketchy:`На грани`,switch:`Свитч`,to_switch:`в свитч`,grab:`Захват`,drop:`Прыжок`,flip_back_1:`Сальто назад`,flip_back_2:`Двойное сальто назад`,flip_front_1:`Сальто вперёд`,flip_front_2:`Двойное сальто вперёд`};function tG(e){if($W[e])return $W[e];let[t,n]=e.split(`:`);return t===`impact`?`Жёсткий удар, ${n} м/с`:t===`edge`?`Зацеп кантом, ${n}°`:t===`struck`?`Столкновение: ${ZW[n.toUpperCase()]||`препятствие`}`:`Падение`}function nG(e){if(eG[e])return eG[e];let[t,n]=e.split(`_`);return t===`cork`?`Корк ${n}°`:t===`spin`?`${n}°`:e}var rG=e=>e===e.toLowerCase();function iG(e){if(!e)return`Падение`;if(rG(e))return tG(e);if(e===`OVER-ROTATED LANDING`)return`Перекрут при приземлении`;if(e===`INVERTED IMPACT`)return`Приземление вверх ногами`;if(e===`ENGULFED BY SLAB AVALANCHE`)return`Накрыла лавина`;let t=e.match(/^FLAT IMPACT \((\d+) m\/s\)/);if(t)return`Жёсткий удар, ${t[1]} м/с`;let n=e.match(/^CAUGHT EDGE \((\d+)°/);if(n)return`Зацеп кантом, ${n[1]}°`;let r=e.match(/^STRUCK (.+)$/);return r?`Столкновение: ${ZW[r[1]]||`препятствие`}`:`Падение`}function aG(e){if(XW[e])return XW[e];let t=e.match(/^CORK (\d+)$/);return t?`Корк ${t[1]}°`:e}function oG(e){let t=e.split(`|`);if(t[0]===`wipeout`)return`Падение · ${tG(t.slice(1).join(`|`))}`;let n=t[t.length-1].startsWith(`air:`)?t.pop().slice(4):null,r=t.map(nG);return n?`${r.join(` · `)} · ${QW(n)} м`:r.join(` · `)}function sG(e){if(rG(e))return oG(e);if(e.startsWith(`WIPEOUT · `))return`Падение · ${iG(e.slice(10))}`;let t=e.match(/\(([\d.]+)m AIR\)$/),n=(t?e.slice(0,t.index).trim():e).split(` · `).map(aG);return t?`${n.join(` · `)} · ${QW(t[1])} м`:n.join(` · `)}function cG(e){return e>=1e3?`${QW((e/1e3).toFixed(1))} км`:`${Math.round(e)} м`}var lG=3.6,uG=.16,dG=`WASD летишь · Пробел и Q выше и ниже · Shift быстрее · F или клик телепорт в метку · Enter сесть · V выйти`,fG=`Слева летишь, справа смотришь · «Сесть» переносит в метку`;function pG(e,t){let n=K(`b`),r=K(`span`),i=K(`i`),a=K(`div`,{class:`plate-track`},i),o=K(`div`,{class:`plate ${e}`,role:t,hidden:!0},n,r,a),s=!1;return{node:o,title:St(n),sub:St(r),fill:nt(i,`transform`),setTrack(e){a.hidden=!e},show(e){e!==s&&(s=e,o.hidden=!e)}}}function mG(){let e=pG(`plate-danger`,`alert`),t=pG(`plate-danger`,`status`),n=pG(`plate-mode`,`status`),r=pG(`plate-ride`,`status`),i=K(`div`,{class:`toast`,role:`status`,hidden:!0}),a=K(`div`,{class:`air-badge`,hidden:!0}),o=K(`span`),s=Ft({class:`btn clip-btn`,hidden:!0},K(`kbd`,{class:`only-keys`,text:`B`}),o);n.node.append(s);let c=St(o),l=yt(s,`is-recording`),u=K(`div`,{id:`alerts`},e.node,r.node,n.node,t.node,a,i);e.setTrack(!1),t.setTrack(!1),e.title(`Лавина`);let d=St(i),f=St(a),p=yt(i,`is-trick`),m=``,h=-1/0,g=window.matchMedia(`(pointer: coarse)`),_=(e,t)=>{let{fly:r,replay:i,physics:a}=e;if(n.show(r.active||i.active),r.active)n.title(e.flyHint?.title??`Полёт над картой`),n.sub(e.flyHint?.sub??(g.matches?fG:dG)),n.setTrack(!1);else if(i.active){let e=Math.round(a.replayFrames.length/30);n.title(`Повтор спуска`),n.sub(`${e} с записи · P или Esc выйти`),n.setTrack(!0),n.fill(`scaleX(${t.replayProgress.toFixed(3)})`)}let o=i.active&&e.clip.supported;s.hidden===o&&(s.hidden=!o),o&&(l(e.clip.recording),c(e.clip.recording?`Запись · ${e.clip.secondsLeft} с`:`Клип 15 с`))},v=(t,n)=>{let{avalanche:r,state:i}=t.physics,a=r.active&&!n;if(e.show(a),!a)return;let o=(i.x-r.originX)*r.dirX+(i.z-r.originZ)*r.dirZ,s=Math.max(0,Math.round(o-r.frontDist));e.sub(`${Math.round(r.speed*3.6)} км/ч · ${s>0?`${s} м за спиной`:`накрывает: уходи вбок`}`)},y=(e,t)=>{let n=!t&&!e.grounded&&e.airTime>uG&&!e.crashed;if(a.hidden=!n,!n)return;let r=Math.round(Math.abs(e.airYaw)*180/Math.PI),i=[`${e.airTime.toFixed(1).replace(`.`,`,`)} с`,`${e.peakAirHeight.toFixed(1).replace(`.`,`,`)} м`];r>=30&&i.push(`${r}°`),e.grabbing&&i.push(`захват`),f(i.join(` · `))},b=(e,t)=>{let n=t-e.lastTrickTime,r=m&&t<h,a=e.lastTrickText&&n>=0&&n<lG&&!e.crashed;i.hidden=!(r||a),r?(d(m),p(!1)):a&&(d(sG(e.lastTrickText)),p(!0))};return{root:u,toast(e,t,n){m=e,h=n+t,d(e),p(!1),i.hidden=!1},showRide(e,t){r.title(e),r.sub(t),r.fill(`scaleX(0)`),r.show(!0)},setRideLabel:e=>r.sub(e),setRideProgress:e=>r.fill(`scaleX(${Math.min(1,e).toFixed(3)})`),hideRide:()=>r.show(!1),bindClip(e){s.addEventListener(`click`,e)},bindCrash(e){t.node.classList.add(`is-action`),t.node.addEventListener(`click`,e)},update(e,n){let{physics:r,fly:i,replay:a}=e,o=r.state,s=i.active||a.active;_(e,n),v(e,s),y(o,s),b(o,n.now);let c=!s&&o.crashed;t.show(c),c&&(t.title(iG(o.crashReason)),t.sub(g.matches?`Нажми, чтобы встать`:`R или клик, чтобы встать`))}}}var hG=`© OpenStreetMap · Copernicus Sentinel-2 · ESA WorldCover · SRTM`,gG=[`Contains modified Copernicus Sentinel data 2026`,`© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, CC BY 4.0`];function _G(e){return[e?.attribution,...gG].filter(Boolean).join(` · `)}function vG(){let e=K(`span`,{class:`credits-full`,hidden:!0}),t=Ft({class:`credits-line`,text:hG,title:`Источники данных`,"aria-expanded":`false`,onclick:()=>{e.hidden=!e.hidden,t.setAttribute(`aria-expanded`,String(!e.hidden))}});return{root:K(`footer`,{id:`credits`,role:`contentinfo`,"aria-label":`Источники данных`},e,t),setResort(t){e.textContent=_G(t)}}}var yG=[`С`,`СВ`,`В`,`ЮВ`,`Ю`,`ЮЗ`,`З`,`СЗ`],bG=2,xG=180,SG=34,CG=14,wG=.62,TG=new Nt,EG=e=>Math.atan2(Math.sin(e),Math.cos(e));function DG(){let e=K(`b`),t=K(`span`),n=K(`div`,{class:`horizon-peak`},K(`i`),e,t),r=``;return{node:n,show(i,a,o){n.style.left=`${i.toFixed(1)}%`;let s=`${a.name}|${Math.round(o/100)}`;s!==r&&(r=s,e.textContent=a.name,t.textContent=`${a.altLabel.replace(`m`,` м`)} · ${cG(o)}`),n.hidden=!1},hide(){n.hidden=!0}}}function OG(){let e=yG.map((e,t)=>({bearing:t/yG.length*Math.PI*2,node:K(`span`,{class:t%2?`horizon-mark`:`horizon-mark major`,text:e})})),t=Array.from({length:bG},DG);return{root:K(`div`,{id:`horizon`,"aria-hidden":`true`},e.map(e=>e.node),t.map(e=>e.node)),update(n,r){let i=-TG.setFromQuaternion(n.quaternion,`YXZ`).y,a=Math.atan(Math.tan(m.degToRad(n.fov*.5))*n.aspect)*wG;for(let t of e){let e=EG(t.bearing-i),n=Math.abs(e)<a;t.node.hidden=!n,n&&(t.node.style.left=`${(50+e/a*50).toFixed(1)}%`)}let o=[];for(let e of r||[]){let t=e.x-n.position.x,r=e.z-n.position.z,s=Math.hypot(t,r);if(s<xG)continue;let c=50+EG(Math.atan2(t,-r)-i)/a*50;c>CG&&c<86&&o.push({peak:e,dist:s,pct:c})}o.sort((e,t)=>t.peak.elev-e.peak.elev);let s=[];for(let e of o){if(s.length===bG)break;s.some(t=>Math.abs(t.pct-e.pct)<SG)||s.push(e)}t.forEach((e,t)=>s[t]?e.show(s[t].pct,s[t].peak,s[t].dist):e.hide())}}}var kG=4,AG=1.5,jG=2300,MG=3050;function NG(e){let t=K(`b`,{text:`–`});return{node:K(`div`,{class:`stat`},K(`span`,{text:e}),t),write:St(t)}}function PG(){let e=Me(`path`,{d:`M12 4l4 9h-3v7h-2v-7H8z`,class:`dial-arrow`});return{svg:Me(`svg`,{viewBox:`0 0 24 24`,class:`fall-dial`,role:`img`,"aria-label":`Линия падения склона`},Me(`circle`,{cx:12,cy:12,r:11,class:`dial-ring`}),e),arrow:e}}function FG(){let e=K(`span`,{class:`speed-value`,text:`00`}),t=K(`i`),n=K(`i`),r=K(`div`,{class:`jump-meter`,"aria-hidden":`true`},n),i=NG(`Высота`),a=NG(`Уклон`),o=NG(`Кант`),s=NG(`Спуск`),c=K(`span`,{class:`tag tag-surface`}),l=K(`span`,{class:`tag`}),u=K(`span`,{class:`tag tag-switch`,text:`Свитч`,hidden:!0}),d=PG(),f=K(`div`,{id:`instrument`,"data-map-anchor":!0},r,K(`div`,{class:`height-rail`,title:`Положение на склоне`},t),K(`div`,{class:`instrument-body`},K(`div`,{class:`speed`},e,K(`span`,{class:`speed-unit`,text:`км/ч`})),K(`div`,{class:`stats`},i.node,a.node,o.node,s.node),K(`div`,{class:`tags`},c,l,u)),d.svg),p=St(e),m=St(c),h=St(l),g=nt(t,`bottom`),_=nt(n,`transform`),v=nt(d.arrow,`transform`),y=nt(d.arrow,`opacity`),b=e=>{c.dataset.surface!==e&&(c.dataset.surface=e)},x=yt(r,`on`),S=jG,C=MG,w=null,T=e=>{let t=Math.round(e||0);o.write(Math.abs(t)<kG?`ровно`:`${Math.abs(t)}° ${t>0?`П`:`Л`}`)};return{root:f,setRange(e){let t=e.lifts.flatMap(e=>[e.baseElev,e.topElev]);S=Math.min(...t),C=Math.max(...t)},updateJump(e,t){x(t),t&&_(`scaleX(${e.toFixed(2)})`)},update(e,t){let n=e.state,r=e.altitude??n.y;p(String(Math.round(e.speedKmh??n.speed*3.6)).padStart(2,`0`)),i.write(`${Math.round(r)} м`),a.write(`${Math.round(n.slopeDeg)}°`),T(n.edgeDeg),s.write(`${Math.round(t.state.verticalDropped)} м`);let o=Math.min(1,Math.max(0,(r-S)/Math.max(1,C-S)));g(`${(o*100).toFixed(0)}%`);let c=n.grounded?n.surface.id:`air`;b(c),m(n.grounded?WW[c]||n.surface.id:`В воздухе`),h(GW[n.grounded?n.stanceMode||`GLIDE`:`AIR`]||``),!!n.isSwitch!==w&&(w=!!n.isSwitch,u.hidden=!w);let l=n.slopeDeg<AG;y(l?`0.25`:`1`),v(`rotate(${l?0:Math.round(n.fallAngleDeg||0)}deg)`)}}}var IG={novice:[`Зелёная`,`#2f9e44`],easy:[`Синяя`,`#1c64d8`],intermediate:[`Красная`,`#d9262e`],advanced:[`Чёрная`,`#15181d`],freeride:[`Фрирайд`,`#f08c00`]},LG={ski:`на лыжах`,board:`на сноуборде`};function RG(e,t,n){let r=t.discipline(),i=t.records.bestMs(e.id,r),[a,o]=IG[e.difficulty]||IG.easy,s=K(`i`,{class:`course-swatch`,title:a});s.style.background=o;let c=Ft({class:`course-open`,onclick:()=>n.ride(e.id),"aria-label":`${e.name}, ${a}, на старт`},s,K(`span`,{class:`course-name`},K(`b`,{text:e.name}),K(`small`,{text:`${Math.round(e.length)} м · перепад ${Math.round(e.drop)} м`})),K(`span`,{class:`course-best${i===null?` is-empty`:``}`,text:i===null?`–`:oR(i)})),l=i===null?null:Ft({class:`course-share`,title:`Скопировать ссылку-вызов`,"aria-label":`Вызвать друга на трассу ${e.name}`,text:`Вызов`,onclick:()=>n.share(e.id)});return K(`div`,{class:`course-row${t.records.isDone(e.id)?` is-done`:``}`},c,l)}function zG(){let e=K(`p`,{class:`courses-summary`}),t=K(`div`,{class:`course-rows`}),n=K(`div`,{class:`course-list`},e,t),r=null,i=null,a=()=>{if(!r)return;let n=r.records.counts();e.textContent=`Пройдено ${n.done} из ${n.total} · тропы ${n.foundSecrets} из ${n.totalSecrets} · время ${LG[r.discipline()]}`;let a=r.courses.filter(e=>!e.secret||r.records.isFound(e.id));t.replaceChildren(...a.map(e=>RG(e,r,i)))};return{root:n,refresh:a,bind(e,t){r=e,i={ride:e=>t.rideCourse(e),share:e=>t.shareChallenge(e)},r.subscribe(()=>{n.isConnected&&a()})}}}var BG={gear:`M6 3l12 18M18 3L6 21M4 7l3-2M17 19l3-2M20 7l-3-2M7 19l-3-2`,lift:`M2 6l20-3M12 4.5V10M7 10h10l1 6H6zM6 16v3h12v-3`,map:`M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14`,fly:`M12 3l2 7 7 3-7 1-2 7-2-7-7-1 7-3z`,replay:`M4 5v6h6M5 11a8 8 0 1 1 1 6`,pause:`M8 5v14M16 5v14`,play:`M7 4l13 8-13 8z`,start:`M3 20l6-10 4 5 3-4 5 9zM9 10V4l5 2-5 2`,sliders:`M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4`,avalanche:`M3 19l7-13 3 5 2-2 6 10zM8 19l3-4 3 4`,keys:`M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8`,close:`M6 6l12 12M18 6L6 18`,sound:`M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6`,help:`M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 17h.01`};function VG(e){return Me(`svg`,{viewBox:`0 0 24 24`,class:`ico`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},Me(`path`,{d:BG[e]}))}function HG(){let e=e=>Me(`path`,{d:e,fill:`none`,stroke:`var(--felt)`,"stroke-width":`3.2`,"stroke-linecap":`round`});return Me(`svg`,{viewBox:`0 0 64 64`,class:`brand-mark`,"aria-hidden":`true`},Me(`path`,{d:`M12 50L32 14l20 36z`,fill:`var(--snow)`}),Me(`path`,{d:`M32 14l-7 13 5-2 3 5 5-1z`,fill:`var(--lake)`}),e(`M12 50C4 50 3 38 11 37c5-.6 7 6 2.5 7.6`),e(`M52 50c8 0 9-12 1-13-5-.6-7 6-2.500 7.600`))}var UG=`#0f1c22`,WG=`#243940`,GG=`#f2f5f2`,KG=`#b3c5c7`,qG=`#83989c`,JG=`#35bdb3`,YG=`#f2b64c`,XG=`#e9eef0`,ZG=`#f7f9fa`,QG=`#22323a`,$G=`./guide/game.jpg`,eK=`./icons/icon-180.png`,tK=(e,t,n)=>`<svg viewBox="0 0 ${e} ${t}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="var(--font)">${n}</svg>`,nK=(e,t,n,r,i=6)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}" fill="none" stroke="${YG}" stroke-width="2.4"/>`,rK=(e,t,n)=>`<circle cx="${t}" cy="${n}" r="8" fill="${YG}"/><text x="${t}" y="${n+3.6}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${UG}">${e}</text>`,iK=(e,t,n,r=6.4,i=QG,a=500,o=`start`)=>`<text x="${e}" y="${t}" font-size="${r}" font-weight="${a}" fill="${i}" text-anchor="${o}">${n}</text>`,aK=(e,t,n,r)=>`<g transform="translate(${e} ${t}) scale(${n})" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9H6v11h12V9h-2M12 3v12M8.5 6.5 12 3l3.5 3.5"/></g>`,oK=(e,t,n,r)=>`<g transform="translate(${e} ${t}) scale(${n})" fill="none" stroke="${r}" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></g>`;function sK(e,t){return`<defs><clipPath id="${e}"><rect x="9" y="8" width="82" height="164" rx="9"/></clipPath></defs><rect x="4" y="2" width="92" height="176" rx="14" fill="${WG}" stroke="${qG}" stroke-width="1"/><g clip-path="url(#${e})"><rect x="9" y="8" width="82" height="164" fill="${XG}"/>${t}</g>`}function cK(e,t=``){return`<defs><clipPath id="${e}"><rect x="10" y="6" width="180" height="98" rx="9"/></clipPath></defs><rect x="3" y="1" width="194" height="108" rx="14" fill="${WG}" stroke="${qG}" stroke-width="1"/><g clip-path="url(#${e})"><image href="${$G}" x="4" y="6" width="192" height="108" preserveAspectRatio="xMidYMid slice"/>${t}</g>`}var lK=()=>`<image href="${$G}" x="-40" y="22" width="180" height="101" preserveAspectRatio="xMidYMid slice"/><rect x="9" y="8" width="82" height="12" fill="${XG}"/>`+iK(50,16.5,`Каракол · симулятор`,5.2,qG,600,`middle`);function uK(){let e=`<rect x="9" y="136" width="82" height="36" fill="${ZG}"/><rect x="15" y="140" width="70" height="11" rx="5.5" fill="#dfe5e8"/>${iK(50,147.5,`danielphp01.github.io`,5,QG,500,`middle`)}`+iK(17,165,`‹`,10,qG)+iK(31,165,`›`,10,qG)+aK(43,155,.62,`#1a73e8`)+`<g fill="none" stroke="${qG}" stroke-width="1.3"><path d="M62 158h6v7h-6z"/><rect x="76" y="157" width="7" height="7" rx="1"/></g>`;return tK(100,180,sK(`g-ios1`,lK()+e)+nK(40.5,152.5,19,19)+rK(1,64,146))}function dK(){let e=[[`Скопировать`,!1],[`Добавить закладку`,!1],[`На экран «Домой»`,!0],[`Найти на странице`,!1]].map(([e,t],n)=>{let r=104+n*15;return`<rect x="13" y="${r}" width="74" height="13" rx="3" fill="${t?`#e3f5f3`:`#ffffff`}"/>`+iK(17,r+8.6,e,5.6,QG,t?700:500)+(t?oK(76,r+2,.38,QG):``)}).join(``),t=`<rect x="9" y="70" width="82" height="102" rx="7" fill="${ZG}"/><rect x="13" y="76" width="74" height="22" rx="4" fill="#ffffff"/><image href="${eK}" x="16" y="79" width="16" height="16"/>${iK(36,86,`Каракол`,6,QG,700)}${iK(36,93,`github.io`,5,qG)}`+e;return tK(100,180,sK(`g-ios2`,lK()+`<rect x="9" y="8" width="82" height="164" fill="rgba(0,0,0,0.25)"/>`+t)+nK(11.5,132.5,77,16,4)+rK(2,86,128))}function fK(){return tK(100,180,sK(`g-ios3`,`<rect x="9" y="8" width="82" height="164" fill="${ZG}"/>`+iK(14,22,`Отмена`,5.2,`#1a73e8`)+iK(86,22,`Добавить`,5.6,`#1a73e8`,700,`end`)+iK(50,31,`На экран «Домой»`,5.4,QG,700,`middle`)+`<rect x="13" y="37" width="74" height="29" rx="4" fill="#ffffff"/><image href="${eK}" x="17" y="41" width="20" height="20"/>`+iK(42,50,`Каракол`,6.4,QG,700)+iK(42,58,`github.io`,5,qG)+`<rect x="13" y="72" width="74" height="16" rx="4" fill="#ffffff"/>${iK(17,82,`Как веб-приложение`,5.2,QG)}<rect x="72" y="76" width="12" height="7" rx="3.5" fill="#34c759"/><circle cx="80.5" cy="79.5" r="2.8" fill="#ffffff"/>`)+nK(61,15,29,10,4)+rK(3,54,13))}function pK(){let e=[];for(let t=0;t<4;t+=1)for(let n=0;n<4;n+=1)(t!==1||n!==1)&&e.push(`<rect x="${15+n*19}" y="${30+t*24}" width="13" height="13" rx="3.5" fill="rgba(255,255,255,0.28)"/>`);return tK(100,180,sK(`g-ios4`,`<rect x="9" y="8" width="82" height="164" fill="#2c4c5c"/><rect x="9" y="90" width="82" height="82" fill="#3b6678"/>`+e.join(``)+`<image href="${eK}" x="34" y="54" width="13" height="13"/>${iK(40.5,73,`Каракол`,4.6,GG,700,`middle`)}<rect x="15" y="150" width="70" height="17" rx="6" fill="rgba(255,255,255,0.22)"/>`)+nK(30,50,21,26,5)+rK(4,58,50))}function mK(){return tK(100,100,`<rect x="10" y="10" width="80" height="80" rx="20" fill="${WG}"/><g fill="none" stroke="${GG}" stroke-width="4" stroke-linecap="round"><path d="M50 26a24 24 0 1 1-21 12.5"/><path d="M27 30l2 9 9-2"/></g><rect x="41" y="47" width="18" height="15" rx="3" fill="${GG}"/><path d="M44 47v-4a6 6 0 0 1 12 0v4" fill="none" stroke="${GG}" stroke-width="3.2"/><path d="M18 82L82 18" stroke="${YG}" stroke-width="5" stroke-linecap="round"/>`)}function hK(){return tK(200,110,cK(`g-tg`,`<rect x="16" y="11" width="26" height="9" rx="4.5" fill="rgba(15,28,34,0.55)"/>${iK(29,17.4,`Закрыть`,5,GG,600,`middle`)}<rect x="160" y="11" width="22" height="9" rx="4.5" fill="rgba(15,28,34,0.55)"/>${iK(171,17.6,`• • •`,5,GG,700,`middle`)}`))}function gK(){return tK(200,110,cK(`g-full`))}function _K(){let e=`<rect x="34" y="24" width="55" height="70" rx="4" fill="#ffffff" stroke="#d0d7db" stroke-width="0.6"/>`+[[`Новая вкладка`,!1],[`Закладки`,!1],[`Добавить на главный экран`,!0],[`Настройки`,!1]].map(([e,t],n)=>{let r=28+n*16;return`<rect x="36" y="${r}" width="51" height="13" rx="2" fill="${t?`#e3f5f3`:`#ffffff`}"/>`+iK(39,r+8.2,e,t?4.6:5.2,QG,t?700:500)}).join(``);return tK(100,180,sK(`g-and`,`<image href="${$G}" x="-40" y="22" width="180" height="101" preserveAspectRatio="xMidYMid slice"/><rect x="9" y="8" width="82" height="14" fill="${ZG}"/><rect x="13" y="10.5" width="62" height="9" rx="4.5" fill="#dfe5e8"/>`+iK(44,16.6,`github.io`,4.8,QG,500,`middle`)+`<g fill="${QG}"><circle cx="84" cy="12" r="1"/><circle cx="84" cy="15" r="1"/><circle cx="84" cy="18" r="1"/></g>`+e)+nK(78.5,8.5,11,13,3)+rK(1,70,6)+nK(34.5,59.5,54,15,3)+rK(2,24,67))}function vK(){return tK(200,118,`<defs><clipPath id="g-pc"><rect x="22" y="6" width="156" height="84" rx="2"/></clipPath></defs><rect x="17" y="1" width="166" height="94" rx="6" fill="${WG}" stroke="${qG}" stroke-width="1"/><g clip-path="url(#g-pc)"><image href="${$G}" x="22" y="6" width="156" height="88" preserveAspectRatio="xMidYMid slice"/></g><path d="M88 95h24l4 7H84z" fill="${WG}"/>`+[[`A`,54],[`D`,70],[`W`,86],[`Пробел`,102],[`Esc`,140]].map(([e,t])=>{let n=e.length>1?30:13;return`<rect x="${t}" y="104" width="${n}" height="12" rx="2.5" fill="${WG}" stroke="${KG}" stroke-width="0.8"/>${iK(t+n/2,112.4,e,6,GG,700,`middle`)}`}).join(``)+`<rect x="20" y="102" width="14" height="15" rx="7" fill="none" stroke="${KG}" stroke-width="1.2"/><path d="M27 102v6" stroke="${JG}" stroke-width="1.6"/>`)}var yK=`https://danielphp01.github.io/skisim-play/`,bK=`https://t.me/AuthMovie_bot/play`,xK=[[`iphone`,`iPhone`],[`android`,`Android`],[`computer`,`Компьютер`]],SK=()=>yK+Ye,CK=()=>q.id===`karakol`?bK:`${bK}?startapp=${q.id}`;function wK(){return Ab()?`iphone`:/Android/i.test(window.navigator.userAgent)?`android`:`computer`}var TK=(e,t=`wide`)=>{let n=K(`div`,{class:`guide-art ${t}`,"aria-hidden":`true`});return n.innerHTML=e,n},EK=(...e)=>K(`p`,null,...e),DK=e=>K(`b`,{text:e});function OK({title:e,recommended:t=!1,art:n=null,kind:r=`wide`,body:i=[],steps:a=null,actions:o=[]}){let s=o.length?K(`div`,{class:`guide-actions`},o):null,c=n?[K(`div`,{class:`guide-row`},TK(n,r),K(`div`,{class:`guide-text`},...i,s))]:[...i,s];return K(`section`,{class:t?`guide-card recommended`:`guide-card`},t?K(`span`,{class:`guide-badge`,text:`Рекомендуем`}):null,K(`h3`,{text:e}),...c,a?K(`ol`,{class:`guide-steps`},a.map(([e,t],n)=>K(`li`,{class:`guide-step`},TK(e,`portrait`),K(`span`,{class:`guide-num`,text:String(n+1)}),K(`span`,null,...t)))):null)}var kK=(e,t,n=!1)=>K(`a`,{class:n?`btn btn-primary guide-link`:`btn guide-link`,href:t,target:`_blank`,rel:`noopener`,text:e});function AK(e){return Ft({class:`btn guide-link`,text:`Поделиться игрой`,onclick:async()=>{let t=SK();try{if(window.navigator.share){await window.navigator.share({title:`${q.name} · горнолыжный симулятор`,url:t});return}await window.navigator.clipboard.writeText(t),e.textContent=`Ссылка скопирована: ${t}`}catch{e.textContent=`Ссылка на игру: ${t}`}}})}var jK=()=>Ut()?K(`p`,{class:`guide-done`,text:`Вы уже играете в Telegram — лучший способ на телефоне.`}):kb()?K(`p`,{class:`guide-done`,text:`Вы уже открыли игру с иконки — без панелей браузера.`}):null;function MK(){return[jK(),OK({title:`Telegram — в один тап`,recommended:!0,art:hK(),body:[EK(`Откройте ссылку в Telegram: игра сразу на `,DK(`весь экран`),` и боком, без панелей Safari. Ничего устанавливать не нужно.`)],actions:[kK(`Открыть в Telegram`,CK(),!0)]}),OK({title:`Safari — значок на экране «Домой»`,body:[EK(`Safari не даёт сайту весь экран, а с иконки игра открывается как приложение, без адресной строки.`)],steps:[[uK(),[DK(`«Поделиться»`),` внизу — квадрат со стрелкой. Не видно — сначала «•••».`]],[dK(),[`Выберите `,DK(`«На экран „Домой“»`),`. Пролистайте список, если его нет сверху.`]],[fK(),[`Нажмите `,DK(`«Добавить»`),`. «Как веб-приложение» оставьте включённым.`]],[pK(),[`Открывайте игру с иконки `,DK(`«Каракол»`),`.`]]]}),OK({title:`Если игра не поворачивается боком`,art:mK(),kind:`icon`,body:[EK(`Выключите `,DK(`блокировку поворота`),`: свайп вниз от правого верхнего угла, значок замка со стрелкой. Держите телефон горизонтально.`)]})]}function NK(){return[jK(),OK({title:`Chrome — сразу на весь экран`,recommended:!0,art:gK(),body:[EK(`Нажмите `,DK(`«На склон»`),`: игра сама развернётся на весь экран и повернётся боком.`)]}),OK({title:`Значок на главном экране`,body:[EK(`Чтобы открывать игру как приложение:`)],steps:[[_K(),[DK(`⋮`),` справа вверху, затем `,DK(`«Добавить на главный экран»`),` или `,DK(`«Установить приложение»`),`.`]]]}),OK({title:`Или в Telegram`,art:hK(),body:[EK(`Та же игра внутри Telegram, на весь экран.`)],actions:[kK(`Открыть в Telegram`,CK())]}),OK({title:`Если игра не поворачивается`,body:[EK(`Включите `,DK(`автоповорот`),` в шторке уведомлений и держите телефон горизонтально.`)]})]}function PK(){return[OK({title:`Браузер: Chrome, Edge, Safari или Firefox`,recommended:!0,art:vK(),body:[EK(DK(`Кликните по картинке`),` — мышь станет взглядом. `,DK(`Esc`),` — пауза и курсор.`),EK(DK(`F11`),` — весь экран (на Mac: `,DK(`Ctrl + Cmd + F`),`).`),EK(DK(`A D`),` повороты · `,DK(`W`),` толчок · `,DK(`Пробел`),` прыжок · `,DK(`Shift`),` тормоз. Все клавиши — во вкладке «Клавиши».`),EK(`Геймпад тоже работает: подключите его, и стики поведут лыжи и взгляд.`)]}),OK({title:`Telegram на компьютере`,body:[EK(`Игра откроется и там, но мышь Telegram не отдаёт: чтобы обернуться, подведите курсор к краю окна. Для точного управления лучше браузер.`)],actions:[kK(`Открыть в Telegram`,CK())]})]}var FK={iphone:MK,android:NK,computer:PK};function IK(){let e=new Map,t=K(`div`,{class:`guide-body`}),n=K(`p`,{class:`set-note guide-share-note`}),r=wK(),i=n=>{r=n;for(let[t,r]of e)r.classList.toggle(`active`,t===n),r.setAttribute(`aria-pressed`,String(t===n));t.replaceChildren(...FK[n]().filter(Boolean))},a=K(`div`,{class:`segments guide-devices`,role:`group`,"aria-label":`Устройство`},xK.map(([t,n])=>{let r=Ft({class:`seg`,text:n,onclick:()=>i(t)});return e.set(t,r),r})),o=K(`div`,{class:`guide`},a,t,K(`section`,{class:`guide-card guide-share`},K(`h3`,{text:`Позвать друзей`}),EK(`Ссылка на сайт открывается на любом устройстве: `,DK(yK.replace(`https://`,``))),K(`div`,{class:`guide-actions`},AK(n),kK(`Ссылка для Telegram`,CK())),n));return i(r),{root:o,refresh:()=>i(wK())}}var LK=[`auto`,`high`,`med`,`low`],RK=[60,30];function zK(e,t,n){let r=t.map(e=>Ft({class:`seg`,"aria-pressed":`false`,text:e.text,onclick:()=>n(e.value)}));return{node:K(`div`,{class:`set-row`},K(`span`,{class:`set-label`,text:e}),K(`div`,{class:`segments`,role:`group`,"aria-label":e},r)),set(e){r.forEach((n,r)=>{let i=t[r].value===e;n.classList.toggle(`active`,i),n.setAttribute(`aria-pressed`,String(i))})}}}function BK(e,t){let n=Ft({class:`switch`,role:`switch`,"aria-checked":`false`,"aria-label":e,onclick:t},K(`i`));return{node:K(`div`,{class:`set-row set-row-inline`},K(`span`,{class:`set-label`,text:e}),n),set(e){n.classList.toggle(`on`,e),n.setAttribute(`aria-checked`,String(e))}}}function VK(e,t,n,r,i){let a=K(`input`,{type:`range`,min:t,max:n,step:r,"aria-label":e}),o=K(`output`,{class:`set-value`});a.addEventListener(`input`,()=>i(parseInt(a.value,10)));let s=St(o);return{node:K(`label`,{class:`set-row`},K(`span`,{class:`set-label`},e,o),a),set(e,t){document.activeElement!==a&&(a.value=String(e)),s(t)}}}var HK=(e,...t)=>K(`section`,{class:`set-group`},K(`h3`,{text:e}),t);function UK(e){let t=e.msaa>0?`${e.msaa}× MSAA`:`FXAA`,n=e.fastOptics?`упрощённые эффекты`:`лучи и свечение`;return`${e.quality===`auto`?`сейчас ${YW[e.tier]} · `:``}${e.renderW}×${e.renderH} · ${t} · ${n}`}function WK(){let e=null,t=(t,...n)=>e&&e[t](...n),n=zK(`Качество графики`,LK.map(e=>({value:e,text:JW[e]})),e=>t(`setQuality`,e)),r=K(`p`,{class:`set-note`}),i=zK(`Лимит кадров`,RK.map(e=>({value:e,text:`${e} к/с`})),e=>t(`setFrameCap`,e)),a=BK(`Смаз в движении`,()=>t(`toggleMotionBlur`)),o=zK(`Время суток`,We.map((e,t)=>({value:t,text:KW[e.id]||e.id})),e=>t(`setLightIdx`,e)),s=zK(`Камера`,_e.map((e,t)=>({value:t,text:qW[e]})),e=>t(`setCameraIdx`,e)),c=BK(`Звук`,()=>t(`toggleMute`)),l=VK(`Громкость`,0,100,1,e=>t(`setVolume`,e)),u=VK(`Чувствительность взгляда`,40,220,5,e=>t(`setLookSens`,e)),d=BK(`Инверсия по вертикали`,()=>t(`toggleInvertY`)),f=BK(`Плавный карвинг`,()=>t(`toggleSmoothCarve`)),p=BK(`Лавины`,()=>t(`toggleAvalanches`)),m=BK(`Руль наклоном телефона`,()=>t(`toggleTilt`));m.node.classList.add(`touch-only-row`);let h=K(`p`,{class:`set-note`,text:`Геймпад не подключён`}),g=Ft({class:`btn btn-quiet`,text:`Сбросить настройки`,onclick:()=>t(`resetSettings`)}),_=St(r),v=St(h);return{root:K(`div`,{class:`settings`},HK(`Графика`,n.node,r,i.node,a.node),HK(`Вид`,o.node,s.node),HK(`Звук`,c.node,l.node),HK(`Управление`,m.node,u.node,d.node,f.node,h),HK(`Гора`,p.node,g)),bind(t){e=t},sync(e){n.set(e.quality),_(UK(e)),i.set(e.frameCap),a.set(e.motionBlur),l.set(Math.round(e.volume*100),`${Math.round(e.volume*100)}%`),u.set(Math.round(e.lookSens*100),`${e.lookSens.toFixed(1).replace(`.`,`,`)}×`),d.set(e.invertY),f.set(e.smoothCarve),p.set(e.avalanches),m.set(e.tilt)},setMuted:e=>c.set(!e),setLight:e=>o.set(e),setCamera:e=>s.set(e),setGamepad:e=>v(e?`Геймпад: ${e}`:`Геймпад не подключён`)}}var GK=[{icon:`start`,text:`На старт`,run:`respawn`,key:`R`},{icon:`gear`,text:`Снаряжение`,run:`openGear`,key:`I`},{icon:`map`,text:`Трассы`,run:`openMap`},{icon:`lift`,text:`Канатка`,run:`useLift`,key:`K`},{icon:`fly`,text:`Полёт`,run:`toggleFly`,key:`V`},{icon:`replay`,text:`Повтор`,run:`toggleReplay`,key:`P`},{icon:`avalanche`,text:`Лавина`,run:`releaseAvalanche`,key:`G`}],KK=[[`На лыжах`,[[`A D`,`повороты`],[`W`,`толчок, стойка вперёд`],[`S`,`вес назад`],[`Shift`,`торможение`],[`Q E`,`попеременный толчок`],[`F`,`группировка`]]],[`В воздухе`,[[`Пробел`,`прыжок, удерживай для силы`],[`W S`,`сальто`],[`Q E`,`вращение`],[`F`,`захват лыжи`],[`X`,`стойка спиной вперёд`]]],[`Взгляд`,[[`Мышь`,`смотреть`],[`Клик`,`захватить курсор`],[`L`,`взгляд по центру`],[`C`,`камера`],[`H`,`скрыть приборы`]]],[`Курорт`,[[`1–6`,`точки старта`],[`K`,`канатка`],[`I`,`снаряжение`],[`N`,`мини-карта`],[`V`,`полёт`],[`P`,`повтор`],[`B`,`клип в повторе`]]],[`Мир`,[[`T`,`время суток`],[`G`,`лавина`],[`M`,`звук`],[`O`,`настройки`],[`R`,`встать, на старт`],[`Esc`,`пауза`]]]];function qK(){return K(`div`,{class:`keys-list`},KK.map(([e,t])=>K(`section`,{class:`set-group`},K(`h3`,{text:e}),K(`dl`,null,t.map(([e,t])=>[K(`dt`,null,e.split(` `).map(e=>K(`kbd`,{text:e}))),K(`dd`,{text:t})])))))}function JK(){let e=WK(),t=qK(),n=zG(),r=IK(),i=K(`p`,{class:`menu-place`}),a=Ft({class:`btn btn-primary menu-resume`},VG(`play`),K(`span`,{text:`Продолжить`}),K(`kbd`,{class:`only-keys`,text:`Esc`})),o=GK.map(e=>({...e,node:Ft({class:`menu-action`},VG(e.icon),K(`span`,{text:e.text}),e.key?K(`kbd`,{class:`only-keys`,text:e.key}):null)})),s=Ft({class:`menu-tab`,role:`tab`},VG(`sliders`),K(`span`,{text:`Настройки`})),c=Ft({class:`menu-tab only-keys`,role:`tab`},VG(`keys`),K(`span`,{text:`Клавиши`})),l=Ft({class:`menu-tab`,role:`tab`},VG(`help`),K(`span`,{text:`Как играть`})),u=Ft({class:`menu-tab`,role:`tab`},VG(`map`),K(`span`,{text:`Трассы`})),d=K(`div`,{class:`menu-panel`,role:`tabpanel`},e.root),f=Ft({class:`menu-close`,"aria-label":`Закрыть`,title:`Закрыть (Esc)`},VG(`close`)),p=K(`div`,{class:`menu-card`},K(`div`,{class:`menu-side`},K(`header`,{class:`menu-head`},K(`h2`,{text:`Пауза`}),i),a,K(`div`,{class:`menu-actions`},o.map(e=>e.node))),K(`div`,{class:`menu-main`},K(`div`,{class:`menu-tabs`,role:`tablist`},s,c,l,null),d),f),m=K(`div`,{id:`pauseMenu`,role:`dialog`,"aria-modal":`true`,"aria-label":`Пауза`,hidden:!0},p),h=St(i),g=i=>{let a=[[s,e.root,`settings`],[c,t,`keys`],[l,r.root,`guide`]],[,o]=a.find(e=>e[2]===i)||a[0];for(let[e,t]of a)e.classList.toggle(`active`,t===o),e.setAttribute(`aria-selected`,String(t===o));o===n.root&&n.refresh(),o===r.root&&r.refresh(),d.replaceChildren(o),d.scrollTop=0};g(`settings`),s.addEventListener(`click`,()=>g(`settings`)),c.addEventListener(`click`,()=>g(`keys`)),l.addEventListener(`click`,()=>g(`guide`)),u.addEventListener(`click`,()=>g(`courses`));for(let e of[`mousedown`,`pointerdown`,`wheel`,`touchstart`])m.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return{root:m,settings:e,courses:n,setPlace:h,bind(t){e.bind(t),a.addEventListener(`click`,()=>t.resume()),f.addEventListener(`click`,()=>t.resume());for(let e of o)e.node.addEventListener(`click`,()=>t[e.run]());m.addEventListener(`click`,e=>{e.target===m&&t.resume()})},setOpen(e,t){m.hidden=!e,e&&g(t)}}}function YK(e){if(e.versus!==null){let t=e.ms-e.versus;return t<0?`Вызов выигран · ${sR(t)} с`:`Вызов не взят · ${sR(t)} с`}return e.previous===null?`Первый результат на этой трассе`:e.improved?`Новый рекорд · ${sR(e.ms-e.previous)} с`:e.ms===e.previous?`Ровно в рекорд`:`${sR(e.ms-e.previous)} с к рекорду ${oR(e.previous)}`}function XK(e,t){return e.versus===null?e.best===null?t?`Рекорда пока нет`:`Время пойдёт на линии старта`:`Рекорд ${oR(e.best)}`:`Вызов: обгони ${oR(e.versus)}`}function ZK(){let e=K(`b`,{class:`run-name`}),t=K(`span`,{class:`run-time`}),n=K(`span`,{class:`run-note`}),r=K(`i`),i=K(`div`,{class:`plate plate-run`,role:`timer`,hidden:!0},K(`div`,{class:`run-row`},e,t),n,K(`div`,{class:`plate-track`},r)),a=K(`span`,{class:`run-note`}),o=K(`b`,{class:`finish-time`}),s=K(`span`,{class:`finish-note`}),c=Ft({class:`btn finish-btn`},K(`kbd`,{class:`only-keys`,text:`R`}),K(`span`,{text:`Ещё раз`})),l=Ft({class:`btn finish-btn`},K(`span`,{text:`Вызвать друга`})),u=K(`div`,{class:`plate plate-finish`,role:`status`,hidden:!0},a,o,s,K(`div`,{class:`finish-actions`},c,l)),d=St(e),f=St(t),p=St(n),m=nt(r,`transform`),h=yt(u,`is-record`),g=null,_=e=>{e!==g&&(g=e,u.hidden=!e,e&&(a.textContent=`Финиш · ${e.course.name}`,o.textContent=oR(e.ms),s.textContent=YK(e),h(e.improved)))};return{nodes:[i,u],bind(e){c.addEventListener(`click`,()=>e.resetRun()),l.addEventListener(`click`,()=>{g&&e.shareChallenge(g.course.id)})},update(e){let t=e.active?e:e.armed;i.hidden=!t,_(e.finish),t&&(d(t.course.name),f(oR(e.active?e.ms:0)),p(XK(t,e.active)),m(`scaleX(${e.active?e.progress.toFixed(3):0})`))}}}var QK=-24e3,$K=24e3,eq=9e3,tq=150,nq=14,rq=1200,iq=200,aq=2600,oq=3,sq=.16;function cq(e){let t=new Float32Array(tq);for(let n=0;n<tq;n++){let r=$K-48e3*n/149,i=0;for(let t=0;t<nq;t++){let n=eq+14500*t/13;i=Math.max(i,e.sampleHeight(r,n))}t[n]=i}return t}function lq(e){let t=[],n=e.filter(e=>e.x>QK&&e.x<$K&&e.z>eq).sort((e,t)=>t.elev-e.elev);for(let e of n){let n=($K-e.x)/48e3;if(!(n<.08||n>.92||t.some(e=>Math.abs(e.at-n)<sq))&&(t.push({at:n,peak:e}),t.length===oq))break}return t}function uq(e,t){let n=e.at*rq,r=t(e.at*149),i=e.at>.75?`end`:`start`,a=Me(`text`,{x:n+(i===`end`?-7:7),y:r-12,"text-anchor":i,class:`ridge-label`});return a.textContent=`${e.peak.name} ${e.peak.altLabel.replace(`m`,` м`)}`,Me(`g`,{},Me(`path`,{d:`M${n} ${r-3}V${r-16}`,class:`ridge-tick`}),a)}function dq(e){let t=cq(e),n=Math.max(...t),r=154/Math.max(1,n-aq),i=e=>iq-Math.max(0,e-aq)*r,a=e=>i(t[Math.round(e)]),o=``;for(let e=0;e<tq;e++)o+=`${e?`L`:`M`}${(e/149*rq).toFixed(1)} ${i(t[e]).toFixed(1)}`;let s=lq(e.meta.peaks||[]).map(e=>uq(e,a));return Me(`svg`,{class:`ridge`,viewBox:`0 0 ${rq} ${iq}`,preserveAspectRatio:`xMidYMax slice`,"aria-hidden":`true`},Me(`path`,{d:`${o}L${rq} ${iq}L0 ${iq}Z`,class:`ridge-fill`}),Me(`path`,{d:o,class:`ridge-line`}),...s)}var fq=e=>{let t=e%10;return e%100>=11&&e%100<=14?`канаток`:t===1?`канатка`:t>=2&&t<=4?`канатки`:`канаток`};function pq(e){let t=e.lifts.map(e=>e.baseElev),n=e.lifts.map(e=>e.topElev);return`${Math.round(Math.min(...t))}–${Math.round(Math.max(...n))} м`}function mq(){return K(`div`,{class:`start-resorts`,role:`group`,"aria-label":`Курорт`},mt.map(({id:e,name:t})=>Ft({class:e===q.id?`resort-pick active`:`resort-pick`,"aria-pressed":String(e===q.id),text:t,onclick:()=>{e!==q.id&&window.location.assign(Ue(e))}})))}function hq(){let e=Ab()&&!kb()&&!Ut();return Ft({class:e?`start-install start-guide`:`start-guide`},VG(`help`),K(`span`,null,e?[K(`b`,{text:`Во весь экран на iPhone: `}),`через Telegram или значок «Домой» — как?`]:[K(`b`,{text:`Как играть лучше`}),` на телефоне и компьютере`]))}var gq=(e,t)=>K(`div`,{class:`start-fact`},K(`b`,{text:e}),K(`span`,{text:t}));function _q(){let e=K(`p`,{class:`start-place`,text:`Терскей Ала-Тоо, Кыргызстан`}),t=K(`div`,{class:`start-facts`}),n=K(`div`,{class:`start-zones`,role:`radiogroup`,"aria-label":`Откуда начать спуск`}),r=K(`div`,{class:`start-ridge`}),i=K(`p`,{class:`start-credits`}),a=Ft({class:`btn btn-primary start-go`},VG(`start`),K(`span`,{text:`На склон`}),K(`kbd`,{class:`only-keys`,text:`Enter`})),o=Ft({class:`btn`},VG(`gear`),K(`span`,{text:`Снаряжение`})),s=Ft({class:`btn`},VG(`sliders`),K(`span`,{text:`Настройки`})),c=hq(),l=K(`p`,{class:`start-hint`},K(`span`,{class:`only-keys`,text:`A и D ведут лыжи · W толкает палками · Пробел прыжок · Esc пауза`}),K(`span`,{class:`only-touch`,text:`Левая половина экрана ведёт, правая смотрит`})),u=K(`section`,{id:`startScreen`,"aria-label":`Начало игры`},r,K(`div`,{class:`start-column`},K(`div`,{class:`start-brand`},HG(),K(`span`,{text:`Горнолыжный симулятор`}),mq()),K(`h1`,{class:`start-title`,text:q.name}),e,t,K(`h2`,{class:`start-label`,text:`Откуда начнём`}),n,K(`div`,{class:`start-actions`},a,o,s),l,c,i)),d=[],f=St(e);return{root:u,buildZones(e,t){n.replaceChildren(),d.length=0,e.forEach((e,r)=>{let i=Ft({class:`zone-card`,role:`radio`,"aria-checked":`false`,onclick:()=>t(r)},K(`span`,{class:`zone-key`,text:String(r+1)}),K(`span`,{class:`zone-name`,text:e.name.replace(` — вершина`,``)}),K(`span`,{class:`zone-meta`,text:`${Math.round(e.elev)} м · ${e.slopeDeg}°`}));d.push(i),n.append(i)})},setActiveZone(e){d.forEach((t,n)=>{t.classList.toggle(`active`,n===e),t.setAttribute(`aria-checked`,String(n===e))})},setResort(e,n){f(e.region),t.replaceChildren(gq(String(e.lifts.length),fq(e.lifts.length)),gq(String(e.pistes.filter(e=>e.groomed).length),`участков трасс`),gq(pq(e),`высота`)),r.replaceChildren(dq(n)),i.textContent=_G(e)},bind(e){a.addEventListener(`click`,()=>e.startRun()),o.addEventListener(`click`,()=>e.openGearFromStart()),s.addEventListener(`click`,()=>e.openSettings()),c.addEventListener(`click`,()=>e.openGuide())},hide(){u.classList.add(`is-hidden`)},setSuppressed(e){u.style.visibility=e?`hidden`:``}}}var vq=[{id:`btnGear`,icon:`gear`,label:`Снаряжение`,key:`I`,run:`openGear`},{id:`btnLift`,icon:`lift`,label:`Канатки`,key:`K`,run:`useLift`},{id:`btnMinimap`,icon:`map`,label:`Карта`,key:`N`},{id:`btnFly`,icon:`fly`,label:`Полёт`,key:`V`,run:`toggleFly`,desktop:!0},{id:`btnReplay`,icon:`replay`,label:`Повтор`,key:`P`,run:`toggleReplay`,desktop:!0}];function yq(){let e=K(`span`,{class:`place-name`,text:q.name}),t=Ft({class:`place-btn`,"aria-haspopup":`true`,"aria-expanded":`false`,title:`Выбрать точку старта`},K(`i`,{class:`place-dot`}),e),n=K(`div`,{class:`place-menu`,role:`menu`}),r=K(`div`,{id:`place`},t,n),i={},a=K(`div`,{class:`tool-group`});for(let e of vq)i[e.id]=Ft({id:e.id,class:e.desktop?`tool only-wide`:`tool`,title:`${e.label} (${e.key})`,"aria-label":e.label},VG(e.icon),K(`span`,{class:`tool-text`,text:e.label})),a.append(i[e.id]);let o=Ft({id:`btnPause`,class:`tool tool-pause`,title:`Пауза (Esc)`,"aria-label":`Пауза`},VG(`pause`));a.append(o);let s=K(`div`,{id:`topBar`},r,a),c=e=>{r.classList.toggle(`open`,e),t.setAttribute(`aria-expanded`,String(e))},l=St(e),u=yt(i.btnFly,`active`),d=yt(i.btnReplay,`active`),f=[];return{root:s,setZoneLabel:l,setFly:u,setReplay:d,buildZones(e,t){n.replaceChildren(),f.length=0,e.forEach((e,r)=>{let i=Ft({class:`place-item`,role:`menuitem`,onclick:()=>{c(!1),t(r)}},K(`kbd`,{text:String(r+1)}),K(`span`,{text:e.name}),K(`small`,{text:`${Math.round(e.elev)} м`}));f.push(i),n.append(i)})},setActiveZone(e){f.forEach((t,n)=>t.classList.toggle(`active`,n===e))},bind(e){t.addEventListener(`click`,e=>{e.stopPropagation(),c(!r.classList.contains(`open`))}),document.addEventListener(`click`,e=>{r.contains(e.target)||c(!1)});for(let t of vq)t.run&&i[t.id].addEventListener(`click`,()=>e[t.run]());o.addEventListener(`click`,()=>e.pause())}}}var bq=1.2,xq=9,Sq=`(pointer: coarse) and (hover: none)`;function Cq(){let e=(e,t,n)=>K(`div`,{class:`coach-zone ${e}`},K(`b`,{text:t}),...n.map(e=>K(`span`,{text:e}))),t=K(`div`,{id:`touchCoach`,hidden:!0,"aria-live":`polite`},e(`coach-steer`,`Веди пальцем здесь`,[`← → поворот`,`↑ разгон · ↓ тормоз`]),e(`coach-look`,`Смотри вокруг`,[`проведи пальцем по экрану`]),K(`div`,{class:`coach-buttons`},K(`span`,{text:`Тормоз · Прыжок (держи и отпусти)`}),K(`i`)),K(`div`,{class:`coach-go`},K(`b`,{text:`Коснись экрана — поехали`}),K(`span`,{text:`лыжник ждёт на старте`}))),n=0,r=null,i=!1,a=()=>{clearTimeout(r),r=null,t.classList.add(`is-gone`),window.removeEventListener(`touchstart`,o,!0)},o=()=>{if(i)return;let e=(performance.now()-n)/1e3;clearTimeout(r),r=setTimeout(a,Math.max(0,bq-e)*1e3+600)};return{root:t,show(){window.matchMedia(Sq).matches&&!n&&(n=performance.now(),t.hidden=!1,i||(r=setTimeout(a,xq*1e3)),window.addEventListener(`touchstart`,o,{capture:!0,passive:!0}))},setWaiting(e){e!==i&&(i=e,t.classList.toggle(`is-waiting`,e),e?(clearTimeout(r),r=null):n&&!t.classList.contains(`is-gone`)&&o())}}}function wq(){return K(`div`,{id:`turnPlate`,role:`alert`},K(`div`,{class:`turn-phone`,"aria-hidden":`true`},K(`i`)),K(`b`,{text:`Поверни телефон`}),K(`span`,{text:`Каракол играется только горизонтально`}))}var Tq=80,Eq=.04,Dq=14,Oq=[[`A D`,`повороты`],[`W`,`толчок`],[`Пробел`,`прыжок`],[`Shift`,`тормоз`],[`K`,`канатка`],[`Esc`,`меню`]],kq={pole:[`Толчок`,`Вниз`],stance:[`Стойка`,`Сесть`],jump:[`Прыжок`,`Вверх`],brake:[`Тормоз`]};function Aq(){let e=Ft({id:`btnTouchPole`,class:`touch-btn`,text:kq.pole[0]}),t=Ft({id:`btnTouchSwitch`,class:`touch-btn`,text:kq.stance[0]}),n=Ft({id:`btnTouchBrake`,class:`touch-btn touch-brake`,text:kq.brake[0]}),r=Ft({id:`btnTouchPop`,class:`touch-btn touch-jump`,text:kq.jump[0]}),i=Ft({id:`btnTouchLiftExit`,class:`touch-btn touch-lift-exit`,"aria-label":`Пропустить подъём: сразу на верхнюю станцию`},K(`span`,{text:`Пропустить`}),K(`small`,{text:`сразу наверх`})),a=K(`div`,{id:`touchPad`,role:`group`,"aria-label":`Кнопки управления`},e,t,n,r,i),o=Ft({id:`btnTouchPause`,class:`touch-btn touch-icon`,"aria-label":`Пауза и меню`},VG(`pause`)),s=Ft({id:`btnTouchRestart`,class:`touch-btn touch-icon`,"aria-label":`Встать или снова на старт`},VG(`start`));return{root:a,left:K(`div`,{id:`touchLeft`,role:`group`,"aria-label":`Меню`},o,s),buttons:{pole:e,stance:t,brake:n,jump:r,liftExit:i,pause:o,restart:s},setRide(e){a.classList.toggle(`is-ride`,e)},setFly(n){e.textContent=kq.pole[+!!n],t.textContent=kq.stance[+!!n],r.textContent=kq.jump[+!!n]}}}function jq(){let e=K(`span`),t=Ft({id:`liftPrompt`,hidden:!0},K(`kbd`,{class:`only-keys`,text:`K`}),e),n=St(e),r=!1;return{root:t,set(e){n(e),!!e!==r&&(r=!!e,t.hidden=!r)}}}function Mq(){let e=K(`h2`),t=K(`p`),n=K(`div`,{id:`fatal`,role:`alert`,hidden:!0},K(`div`,{class:`fatal-card`},e,t));return{root:n,show(r,i){e.textContent=r,t.textContent=i,n.hidden=!1,document.getElementById(`bootScreen`)?.classList.add(`is-hidden`)},hide(){n.hidden=!0}}}var Nq=()=>K(`div`,{id:`keyHints`},Oq.map(([e,t])=>K(`span`,null,e.split(` `).map(e=>K(`kbd`,{text:e})),t)));function Pq(e){let t=Math.max(0,Math.floor(e));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function Fq(e){let t=_q(),n=yq(),r=OG(),i=mG(),a=FG(),o=ZK();i.root.prepend(...o.nodes);let s=jq(),c=Aq(),l=JK(),u=vG(),d=Mq(),f=Nq(),p=K(`div`,{id:`fpsWarn`,hidden:!0}),m=K(`div`,{id:`recordPill`,hidden:!0}),h=Cq(),g=K(`div`,{id:`hud`,class:e.started?``:`at-start`},n.root,r.root,i.root,a.root,s.root,f,c.root,c.left,p,h.root),_=St(p),v=St(m);document.getElementById(`ui`).append(g,m,t.root,l.root,u.root,d.root,wq()),e.started&&(t.root.hidden=!0);let y=document.getElementById(`bootMessage`),b=-1/0,x=null,S=t=>{a.update(t,e.physics),i.update(e,t),o.update(e.game.readout()),r.update(e.camera,e.terrainData.meta.peaks),f.classList.toggle(`faded`,t.now>Dq),p.hidden||_(`${Math.round(e.clock.fps)} к/с`)};return{fatal:d.show,hideFatal:d.hide,setLoading(e){y.textContent=e},bootFailed(e){y.textContent=`Не удалось загрузить игру: ${e}`},hideLoader(){let t=document.getElementById(`bootScreen`);e.started?t.hidden=!0:t.classList.add(`is-hidden`)},buildZoneMenu(r){n.buildZones(r,t=>e.controls.pickZone(t)),t.buildZones(r,t=>e.controls.previewZone(t))},setResort(n){t.setResort(n,e.terrainData),a.setRange(n),u.setResort(n)},hideStart(){g.classList.remove(`at-start`),t.hide(),h.show()},setTouchHold(e){g.classList.toggle(`is-waiting`,e),h.setWaiting(e)},setLockerOpen(e){g.style.visibility=e?`hidden`:``,t.setSuppressed(e)},setZoneLabel(e){n.setZoneLabel(e),l.setPlace(e)},setActiveZone(e){n.setActiveZone(e),t.setActiveZone(e)},setLightLabel(e){l.settings.setLight(We.indexOf(e))},setCamLabel(e){l.settings.setCamera(_e.indexOf(e))},setFlyActive(e){n.setFly(e),c.setFly(e)},setReplayActive:n.setReplay,setHudMode(e){g.classList.toggle(`is-hidden`,e!==0),m.hidden=e!==1},toast(t,n){i.toast(t,n,e.simTime)},setMuted:l.settings.setMuted,setGamepad:l.settings.setGamepad,setPaused(e,t){l.setOpen(e,t),document.body.classList.toggle(`is-paused`,e)},syncSettings:l.settings.sync,showRide(e,t){i.showRide(e,t),c.setRide(!0),g.classList.add(`is-ride`)},updateRide(e,t){i.setRideLabel(e),i.setRideProgress(t)},setRideLabel:i.setRideLabel,hideRide(){i.hideRide(),c.setRide(!1),g.classList.remove(`is-ride`)},setLiftPrompt:s.set,setPointerLock(e){document.body.classList.toggle(`pointer-locked`,e)},setFpsLow(e){p.hidden=!e},notifyQuality(t,n,r){i.toast(`Авто-качество: ${YW[t]} (${n}×${r})`,2.6,e.simTime)},touchButtons:()=>c.buttons,bind(r){x=r,t.bind(x),n.bind(x),l.bind(x),i.bindCrash(x.resetRun),o.bind(x),i.bindClip(x.toggleClip),l.courses.bind(e.game,x),s.root.addEventListener(`click`,()=>x.boardLift())},update(t){if(e.hudMode===0){let t=e.physics.state,n=e.fly.active||e.replay.active;a.updateJump(t.popCharge,!n&&t.popCharge>Eq&&t.grounded)}let n=performance.now();n-b<Tq||(b=n,e.hudMode===0?S(t):e.hudMode===1&&v(`Съёмка ${Pq(t.now)} · ${Math.round(t.altitude??t.state.y)} м`))}}}Zt()||(Le(),UW(Fq));