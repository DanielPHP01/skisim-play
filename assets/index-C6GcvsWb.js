const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-aBxC0nC1.js","./dom-CyVWXWot.js","./editor-BlNU1C6S.css"])))=>i.map(i=>d[i]);
import{$n as e,$t as t,A as n,An as r,At as i,B as a,Bn as o,Bt as s,C as c,Cn as l,Ct as u,D as d,Dn as f,Dt as p,E as m,En as h,Et as g,F as _,Fn as v,Ft as y,G as b,Gn as x,Gt as S,Hn as C,Ht as w,I as T,In as E,It as D,J as O,Jn as k,Jt as A,K as j,Kn as M,Kt as N,L as P,Ln as ee,Lt as F,M as te,Mn as I,Mt as ne,N as L,Nt as R,O as re,Ot as ie,P as ae,Pn as oe,Pt as se,Qn as z,R as ce,Rn as le,Rt as B,S as ue,Sn as de,St as fe,T as pe,Tn as me,Tt as he,U as ge,Un as _e,Ut as V,V as ve,Vn as ye,Vt as be,W as xe,Wn as Se,Wt as H,X as Ce,Xn as we,Xt as Te,Y as Ee,Yn as De,Yt as Oe,Zn as ke,Zt as Ae,_ as je,_n as Me,_t as Ne,a as Pe,an as Fe,b as Ie,bn as Le,bt as Re,c as ze,cn as Be,d as Ve,dn as He,dt as Ue,en as U,er as We,f as Ge,fn as Ke,ft as qe,g as Je,gn as W,gt as G,h as Ye,ht as Xe,i as Ze,in as Qe,ir as $e,it as et,j as tt,jn as nt,jt as rt,k as it,kn as at,kt as ot,l as st,ln as ct,lt,m as ut,mt as dt,n as ft,nn as pt,nr as K,o as mt,on as ht,p as gt,pt as _t,q as vt,qn as yt,qt as bt,r as q,rn as xt,rr as St,rt as Ct,s as wt,sn as Tt,t as Et,tn as Dt,tr as Ot,u as kt,un as At,ut as jt,v as Mt,vn as Nt,vt as Pt,w as Ft,wn as It,wt as Lt,x as Rt,xn as zt,xt as Bt,y as Vt,yn as Ht,yt as Ut,z as Wt,zn as Gt,zt as Kt}from"./dom-CyVWXWot.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.title=`${K.name} · горнолыжный симулятор`,document.querySelector(`main`)?.setAttribute(`aria-label`,`Горнолыжный симулятор ${K.name}`),document.getElementById(`viewport`)?.setAttribute(`aria-label`,`Вид на склоны ${K.nameOf}`);var qt=document.querySelector(`.boot-title`);qt&&(qt.textContent=K.name);var J=6400,Y=24e3,Jt=5e3,Yt=23500,Xt=6010,Zt=6380,Qt={POWDER:{id:`powder`,label:`Пухляк`,grip:.86,baseDrag:.0155,sinkDepth:.25,chatter:.08,sprayMult:1.35},PACKED:{id:`packed`,label:`Плотный снег`,grip:.96,baseDrag:.0085,sinkDepth:.09,chatter:.24,sprayMult:.72},CRUST:{id:`crust`,label:`Наст`,grip:.76,baseDrag:.0068,sinkDepth:.05,chatter:.56,sprayMult:.42},ICE:{id:`ice`,label:`Лёд`,grip:.42,baseDrag:.0038,sinkDepth:.015,chatter:.95,sprayMult:.16},GRANITE:{id:`granite`,label:`Скала`,grip:.28,baseDrag:.024,sinkDepth:0,chatter:1.25,sprayMult:.06},CORN:{id:`corn`,label:`Весенний снег`,grip:.92,baseDrag:.0105,sinkDepth:.08,chatter:.18,sprayMult:.6},GROOMED:{id:`groomed`,label:`Ратрак`,grip:1,baseDrag:.0058,sinkDepth:.012,chatter:.1,sprayMult:.34}},$t=e=>Math.min(1,Math.max(0,e));function en(e,t,n,r){let i=Math.sin(e*.047+t*.029)*Math.cos(e*.023-t*.051),a=Math.sin(e*.115-t*.088+1.3)*Math.cos(e*.072+t*.131-.7),o=Math.sin(e*.24+t*.195-2.1)*Math.sin(e*.18-t*.27+.5),s=Math.sin((e*.74+t*.67)*.082+i*1.4)*.68,c=$t((n-.08)/.45),l=$t((n-.78)/.45),u=(.55+.45*r)*(.45+.55*c)*(1-l*.45),d=l*(Math.abs(a)*1.65+o*.55);return(i*1.35+s*.85+a*.42+o*.14)*u+d}function tn(e,t,n){let r=e+Math.sin(e*.0061+t*.0043)*34,i=t+Math.cos(e*.0038-t*.0069)*34,a=Math.sin(r*.0137+i*.0211+.4)*Math.cos(r*.0193-i*.0119-1.1),o=Math.sin(r*.0331-i*.0259+2.2)*Math.cos(r*.0247+i*.0373-.6),s=Math.sin(r*.0727+i*.0541+1.7)*Math.sin(r*.0599-i*.0833+.9),c=.55-Math.sqrt(o*o+.02);return(a*2.4+c*2.2+s*.55)*(.4+.6*$t(n/.55))}function nn(e,t,n){if(n<=.72)return 0;let r=$t((n-.72)/.55);return(1-Math.abs(Math.sin(e*.019+t*.014)*Math.cos(e*.012-t*.023))-.5)*4.5*r}var rn=.5,an=e=>e<0?0:e>1?1:e,on=new Float64Array(4),sn=new Float64Array(4),cn=new Float64Array(4),ln=new Float64Array(4);function un(e,t,n){let r=e*e,i=r*e;t[0]=-.5*i+r-.5*e,t[1]=1.5*i-2.5*r+1,t[2]=-1.5*i+2*r+.5*e,t[3]=.5*i-.5*r,n[0]=-1.5*r+2*e-.5,n[1]=4.5*r-5*e,n[2]=-4.5*r+4*e+.5,n[3]=1.5*r-e}var dn=class{constructor(e,t){this.elev=e,this.size=t,this.cell=2*Y/(t-1),this.gradX=0,this.gradZ=0}cubicHeight(e,t){let n=this.size,r=n-1,i=this.elev,a=an((e+Y)/(2*Y))*r,o=an((t+Y)/(2*Y))*r,s=Math.min(Math.floor(a),n-2),c=Math.min(Math.floor(o),n-2);un(a-s,on,sn),un(o-c,cn,ln);let l=0,u=0,d=0;for(let e=0;e<4;e++){let t=Math.max(0,Math.min(r,c+e-1))*n,a=0,o=0;for(let e=0;e<4;e++){let n=i[t+Math.max(0,Math.min(r,s+e-1))];a+=n*on[e],o+=n*sn[e]}l+=a*cn[e],d+=a*ln[e],u+=o*cn[e]}return this.gradX=u/this.cell,this.gradZ=d/this.cell,l}heightAt(e,t){let n=this.cubicHeight(e,t),r=Math.hypot(this.gradX,this.gradZ);return n+en(e,t,r,rn)+nn(e,t,r)+tn(e,t,r)}},fn=14.4,pn=.04,mn=.3,hn=.18,gn=.55,_n=2750,vn=3050,yn=.5,bn=1.64,xn=1700,Sn=1780,Cn=3050,wn=3150,Tn=.016,En=.16,Dn={0:[3,8],1:[20,32],2:[26,36],3:[10,22]},On={0:[.88,.22],1:[.6,.16],2:[.54,.14],3:[.49,.14]},kn=18,An=.35,jn=8,Mn=16;function Nn(e,t,n,r,i){return(Math.min(511,Math.round(e*jn))|Math.min(127,Math.round(t*Mn))<<9|n<<16|Math.min(63,r)<<18|i<<24)>>>0}var Pn=e=>(e&511)/jn,Fn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},In=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Ln(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=In(n,r),l=In(n+1,r),u=In(n,r+1),d=In(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function Rn(e){return e<En?0:e<.23?3:e<.39?2:1}function zn(e,t,n,r){return pn*(1+mn*(Ln((e+311)*.0052,(t-173)*.0052)-.5)*2)*Fn(hn,gn,n)*(1-yn*Fn(_n,vn,r))}var Bn=e=>.62+Math.max(0,e-16)*.032,Vn=e=>1-.46*Fn(2520,2840,e),Hn=(e,t)=>.82+.36*Ln(e*Tn,t*Tn);function Un(e,t,n,r){let i=Dn[e],a=i[0]+(i[1]-i[0])*t;return e===0?a:a*n*r}function Wn(e,t,n,r){let i=On[e];return t/fn*(i[0]+n*i[1])*r}function Gn(e,t,n,r,i,a){let o=t/i*a;return Math.max(An,n*Math.min(1,e/kn))+o*r}var Kn=Math.ceil(2*Y/256),qn=16,Jn=pn*1.3*qn,Yn=.88,Xn=40,Zn=Yt-500,Qn=Yt+200,$n=230,er=77,tr=2654435761,nr=e=>e===6?0:256>>e+1,rr=e=>e===6?4:256>>e,ir=(e,t)=>Math.imul(e^t,tr)>>>26;function ar(e,t,n){let r=Math.imul(e,461845907)^Math.imul(t,3432918353)^n;return r^=r>>>15,r=Math.imul(r,2246822519),r^=r>>>13,r=Math.imul(r,3266489917),(r^r>>>16)>>>0}function or(e,t){let n=t*t,r=new Uint8Array(n);for(let t=0,i=0;t<n;t++,i+=4)r[t]=e[i+2]>=$n&&e[i]<er?0:e[i+1];return r}function sr(e,t){let n=new Uint8Array(Kn*Kn),r=Math.floor(hn*255),i=2*Y/t/256;for(let a=0,o=0;a<t;a++){let s=Math.min(Kn-1,Math.floor(a*i))*Kn;for(let c=0;c<t;c++,o++){if(e[o]<r)continue;let t=Math.floor(c*i),l=Math.min(Kn-1,Math.floor((c+1)*i)),u=Math.min(Kn-1,Math.floor((a+1)*i))*Kn;n[s+t]=1,n[s+l]=1,n[u+t]=1,n[u+l]=1}}return n}var cr=class{constructor({cover:e,width:t,stride:n,elev:r,elevSize:i,rMax:a,trunk:o}){this.cover=e,this.width=t,this.stride=n,this.surface=new dn(r,i),this.rMax=a,this.trunk=o,this.capacity=0,this.grow(1024)}grow(e){this.capacity=e,this.floats=new Float32Array(e*4),this.words=new Uint32Array(this.floats.buffer),this.grounds=new Float32Array(e),this.slopes=new Int8Array(e*2)}_texel(e){let{cover:t,stride:n}=this;if(n===1)return t[e];let r=e*4;return t[r+2]>=$n&&t[r]<er?0:t[r+1]}shareAt(e,t){let n=this.width,r=Math.max(0,Math.min(n-1.001,(e+Y)/(2*Y)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+Y)/(2*Y)*n-.5)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*n+a,u=l+n;return((this._texel(l)*(1-s)+this._texel(l+1)*s)*(1-c)+(this._texel(u)*(1-s)+this._texel(u+1)*s)*c)/255}_plantSite(e,t,n,r,i){let a=ar(e,t,1374496523),o=-Y+(e+.12/2+Yn*(a&65535)/65536)*4,s=-Y+(t+.12/2+Yn*(a>>>16)/65536)*4,c=Math.max(Math.abs(o),Math.abs(s));if(c<6375||c>=Qn)return i;let l=ar(e,t,795749139),u=(l&65535)/65536;if(u>=Jn)return i;let d=this.shareAt(o,s);if(d<.18)return i;let{surface:f}=this,p=f.heightAt(o,s);if(p<1700||p>=3150)return i;let m=f.gradX,h=f.gradZ,g=m*m+h*h;if(g>1.64||u>=zn(o,s,d,p)*qn*Fn(1700,1780,p)*(1-Fn(3050,3150,p))*(1-Fn(Zn,Qn,c)))return i;let _=ar(e,t,2050858049),v=Rn((l>>>16&255)/256),y=this.rMax[v],b=Un(v,(_&4095)/4096,Vn(p),Hn(o,s)),x=Wn(v,b,(l>>>24)/256,y),S=Math.sqrt(g),C=Gn(b,x,Bn(180/Math.PI*Math.atan(S)),S,y,this.trunk[v]);i>=this.capacity&&this._enlarge();let w=i*4;return this.floats[w]=o,this.floats[w+1]=p-C,this.floats[w+2]=s,this.words[w+3]=Nn(b,x,v,_>>>12&63,n+Math.floor((_>>>18)/16384*r)),this.grounds[i]=p,this.slopes[i*2]=Math.max(-127,Math.min(127,Math.round(m*Xn))),this.slopes[i*2+1]=Math.max(-127,Math.min(127,Math.round(h*Xn))),i+1}_enlarge(){let{floats:e,grounds:t,slopes:n,capacity:r}=this;this.grow(r*2),this.floats.set(e),this.grounds.set(t),this.slopes.set(n)}plantLayer(e,t,n,r,i){let a=i===6,o=(i&1)==1,s=1<<(i>>1),c=nr(i),l=rr(i)-c,u=Math.ceil(e/s),d=Math.ceil(n/s),f=Math.ceil(r/s),p=0;for(let e=Math.ceil(t/s);e<f;e++)if(!o||e&1)for(let t=u;t<d;t++)(o?!(t&1):!a&&!(t+e&1))||(p=this._plantSite(t*s,e*s,c,l,p));return p}plantTileLayer(e,t,n){let r=e*64,i=t*64,a=this.plantLayer(r,i,r+64,i+64,n),o=new Uint32Array(a*4),s=new Float32Array(a),c=new Int8Array(a*2),l=new Uint32Array(257);for(let e=0;e<a;e++)l[(this.words[e*4+3]>>>24)+1]++;for(let e=0;e<256;e++)l[e+1]+=l[e];let u=new Uint32Array(this.floats.buffer),d=1/0,f=-1/0;for(let e=0;e<a;e++){let t=l[this.words[e*4+3]>>>24]++;o[t*4]=u[e*4],o[t*4+1]=u[e*4+1],o[t*4+2]=u[e*4+2],o[t*4+3]=u[e*4+3],s[t]=this.grounds[e],c[t*2]=this.slopes[e*2],c[t*2+1]=this.slopes[e*2+1];let n=this.floats[e*4+1];n<d&&(d=n);let r=n+(this.words[e*4+3]&511)/8;r>f&&(f=r)}return{layer:n,n:a,records:o,grounds:s,slopes:c,y0:d,y1:f}}},lr=16,ur=lr*4,dr=Math.ceil(2*Y/ur),fr=256,pr=5,mr=256,hr=512,gr=.3,_r=.022,vr=.95,yr=.73,br=class{constructor({cover:e,width:t,elev:n,elevSize:r,rMax:i,trunk:a}){this.planter=new cr({cover:e,width:t,stride:4,elev:n,elevSize:r,rMax:i,trunk:a}),this.cells=new Map,this.lastKey=-1,this.lastCell=null,this.ownScan=new Int32Array(hr),this.tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}_plant(e){let t=Math.floor(e/dr),n=(e-t*dr)*lr,r=t*lr,{planter:i}=this,a=new Float32Array(160),o=0;for(let e=0;e<7;e++){let t=i.plantLayer(n,r,n+lr,r+lr,e);if(o+t>a.length/pr){let e=new Float32Array((o+t)*pr);e.set(a),a=e}for(let e=0;e<t;e++,o++){let t=(i.words[e*4+3]&511)/8;a[o*pr]=i.floats[e*4],a[o*pr+1]=i.floats[e*4+1],a[o*pr+2]=i.floats[e*4+2],a[o*pr+3]=Math.min(vr,gr+t*_r),a[o*pr+4]=t*yr}}return{data:a,n:o}}_cell(e){if(e===this.lastKey)return this.lastCell;let{cells:t}=this,n=t.get(e);return n?t.delete(e):(n=this._plant(e),t.size>=mr&&t.delete(t.keys().next().value)),t.set(e,n),this.lastKey=e,this.lastCell=n,n}seek(e,t,n,r,i){if(Math.max(Math.abs(e),Math.abs(t))+n<6375)return 0;let a=e=>Math.max(0,Math.min(dr-1,Math.floor((e+Y)/ur))),o=a(e-n),s=a(e+n),c=a(t+n),l=0;for(let u=a(t-n);u<=c;u++)for(let a=o;a<=s;a++){let o=u*dr+a,s=this._cell(o);for(let a=0;a<s.n&&l<i.length;a++){let c=a*pr,u=o*fr+a;u<=r||Math.abs(s.data[c]-e)<=n&&Math.abs(s.data[c+2]-t)<=n&&(i[l++]=u)}}return l}read(e,t=this.tree){let n=Math.floor(e/fr),r=e-n*fr,{data:i}=this._cell(n),a=r*pr;return t.x=i[a],t.y=i[a+1],t.z=i[a+2],t.r=i[a+3],t.h=i[a+4],t.kind=`tree`,t}touches(e,t,n){let r=n+vr,i=this.seek(e,t,r,-1,this.ownScan);for(let r=0;r<i;r++){let i=this.read(this.ownScan[r]);if(Math.hypot(e-i.x,t-i.z)<i.r+n)return!0}return!1}};function xr(e,t,n){let r=!1,i=1/0;for(let a=0,o=e.length-1;a<e.length;o=a++){let[s,c]=e[o],[l,u]=e[a];c>n!=u>n&&t<s+(n-c)/(u-c)*(l-s)&&(r=!r);let d=l-s,f=u-c,p=Math.max(0,Math.min(1,((t-s)*d+(n-c)*f)/Math.max(1e-9,d*d+f*f)));i=Math.min(i,(t-s-d*p)**2+(n-c-f*p)**2)}return(r?-1:1)*Math.sqrt(i)}function Sr({points:e}){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{points:e,x0:Math.min(...t),x1:Math.max(...t),z0:Math.min(...n),z1:Math.max(...n)}}function Cr(e){let t=e.map(Sr);return(e,n,r)=>t.some(t=>e>t.x0-r&&e<t.x1+r&&n>t.z0-r&&n<t.z1+r&&xr(t.points,e,n)<r)}function wr(e,t,n,r,i){let a=2*n/(t-1),o=e=>(e+n)/a;for(let s of r.map(Sr)){let r=Math.max(0,Math.floor(o(s.x0-i))),c=Math.min(t-1,Math.ceil(o(s.x1+i))),l=Math.max(0,Math.floor(o(s.z0-i))),u=Math.min(t-1,Math.ceil(o(s.z1+i)));for(let o=l;o<=u;o++){let l=-n+o*a;for(let u=r;u<=c;u++){let r=xr(s.points,-n+u*a,l);r<i&&r<e[o*t+u]&&(e[o*t+u]=r)}}}}var Tr=70,Er=90,Dr=25,Or=8,kr=1.15;async function Ar(){try{let e=await fetch(K.runWidthsUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);return(await e.json()).widths}catch(e){return console.error(`Run widths failed to load, runs keep their baked width`,e),null}}var jr=await Ar(),Mr=e=>!!jr&&jr[String(e.id)]/2<=2;function Nr(e){let t=[];if(!jr)return t;for(let n of e){let e=jr[String(n.id)];if(!n.groomed||!e)continue;let r=0;for(let i=0;i+1<n.points.length;i++){let[a,o]=n.points[i],[s,c]=n.points[i+1],l=Math.hypot(s-a,c-o);t.push({ax:a,az:o,bx:s,bz:c,len:l,along:r,half:e/2,phaseA:n.id%17,phaseB:n.id%5}),r+=l}}return t}function Pr(e,t,n){let r=e.bx-e.ax,i=e.bz-e.az;return Math.max(0,Math.min(1,((t-e.ax)*r+(n-e.az)*i)/Math.max(1e-6,r*r+i*i)))}function Fr(e,t){let n=e.along+e.len*t;return e.half*(1+.1*Math.sin(n*.019+e.phaseA)+.05*Math.sin(n*.047+e.phaseB))}function Ir(e,t){let n=[];for(let t of e.lifts){let e=t.points;for(let{x:t,z:r}of[e[0],e[e.length-1]])n.push({x:t,z:r,r:Tr})}for(let e of t)n.push({x:e.x,z:e.z,r:Er});return n}function Lr(e,t,n,r,i,a){let o=Nr(i.pistes);if(!o.length)return e;let s=2*n/(t-1),c=e=>-n+e*s,l=new Float32Array(t*t).fill(r/2);for(let e of o){let r=e.half*kr+Or,i=Math.max(0,Math.floor((Math.min(e.ax,e.bx)-r+n)/s)),a=Math.min(t-1,Math.ceil((Math.max(e.ax,e.bx)+r+n)/s)),o=Math.max(0,Math.floor((Math.min(e.az,e.bz)-r+n)/s)),u=Math.min(t-1,Math.ceil((Math.max(e.az,e.bz)+r+n)/s));for(let n=o;n<=u;n++){let o=c(n);for(let s=i;s<=a;s++){let i=c(s),a=Pr(e,i,o),u=Math.hypot(i-(e.ax+(e.bx-e.ax)*a),o-(e.az+(e.bz-e.az)*a));if(u>r)continue;let d=u-Fr(e,a);d<l[n*t+s]&&(l[n*t+s]=d)}}}wr(l,t,n,i.pisteAreas??[],Or);let u=Ir(i,a);for(let n=0;n<t;n++){let i=c(n);for(let a=0;a<t;a++){let o=n*t+a,s=((e[o*4]*256+e[o*4+1])/65535-.5)*r;if(s>=Or||l[o]<=s)continue;let d=c(a),f=1;for(let e of u){let t=d-e.x,n=i-e.z,r=e.r+Dr;if(t*t+n*n>=r*r)continue;let a=Math.max(0,(Math.hypot(t,n)-e.r)/Dr);f=Math.min(f,a*a*(3-2*a))}let p=s+(l[o]-s)*f,m=Math.round((Math.min(r/2,p)/r+.5)*65535);e[o*4]=m>>8,e[o*4+1]=m&255}}return e}var Rr=128,zr=65535;function Br(e,t,n){let r=Math.min(e,t),i=Math.max(e,t);return n>=i?r:n<=r?i:e+t-n}function Vr(e,t,n,r){let i=new Int32Array(t*n),a=r||[],o=0;for(let r=0,s=0;r<n;r++)for(let n=0;n<t;n++,s++){let c=0;c=r===0?n===0?0:i[s-1]:n===0?i[s-t]:Br(i[s-1],i[s-t],i[s-t-1]);let l;o<a.length&&a[o]===s?(l=a[o+1],o+=2):l=e[s*4]-Rr,i[s]=c+l}return i}function Hr(e,t,n,r,i,a){let o=Vr(e,n,r,a),s=new Uint8Array(n*r*4);for(let e=0,n=0;e<o.length;e++,n+=4){let r=Math.max(0,Math.min(zr,o[e]*i));s[n]=r>>8,s[n+1]=r&255,s[n+2]=t[n],s[n+3]=255}return{data:s,width:n,height:r}}var Ur=(e,t,n)=>(e*256+t)/zr*n,Wr=8;function Gr(e){return new Promise((t,n)=>{let r=new Image;e.startsWith(`data:`)||(r.crossOrigin=`anonymous`),r.onload=()=>t(r),r.onerror=()=>n(Error(`Failed to load ${e.slice(0,64)}`)),r.src=e})}async function Kr(e){let t=await Gr(e),n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.drawImage(t,0,0),{data:r.getImageData(0,0,t.width,t.height).data,width:t.width,height:t.height}}async function qr(e,t=!1){let n=new Se(await Gr(e));return n.wrapS=v,n.wrapT=v,n.minFilter=Me,n.magFilter=W,n.anisotropy=Wr,n.colorSpace=t?E:``,n.needsUpdate=!0,n}function Jr(e,t,n,i=W){let a=new Oe(e,t,n,r,De);return a.minFilter=i,a.magFilter=i,a.wrapS=V,a.wrapT=V,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=``,a.needsUpdate=!0,a}function Yr(e){let t=Jr(new Uint8Array(e.data),e.width,e.height);return t.minFilter=Me,t.generateMipmaps=!0,t.anisotropy=Wr,t}async function Xr(e){try{let t=await fetch(`${e}/far_meta.json`);if(!t.ok)return null;let n=await t.json(),[r,i]=await Promise.all([Kr(`${e}/${n.res}`),qr(`${e}/${n.color}`,!0)]),a=Hr(r.data,r.data,r.width,r.height,n.step,n.esc),o=new Float32Array(n.size*n.size);for(let e=0;e<o.length;e++)o[e]=Ur(a.data[e*4],a.data[e*4+1],n.maxElev);return i.wrapS=V,i.wrapT=V,i.flipY=!1,i.needsUpdate=!0,{halfSpan:n.halfSpan,size:n.size,height:o,color:i}}catch{return null}}var Zr=2,Qr=6;function $r(e,t,n){let r=new Uint16Array(t*t*2),i=Te.toHalfFloat;for(let a=0,o=0;a<t;a++){let s=Math.max(a-1,0),c=Math.min(a+1,t-1),l=(c-s)*n;for(let u=0;u<t;u++){let d=Math.max(u-1,0),f=Math.min(u+1,t-1);r[o++]=i((e[a*t+f]-e[a*t+d])/((f-d)*n)),r[o++]=i((e[c*t+u]-e[s*t+u])/l)}}let a=new Oe(r,t,t,I,Qe);return a.minFilter=W,a.magFilter=W,a.wrapS=V,a.wrapT=V,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=``,a.needsUpdate=!0,a}function ei(e,t,n){let i=new Uint8Array(n*n*8);i.set(e,0),i.set(t,n*n*4);let a=new A(i,n,n,2);return a.format=r,a.type=De,a.minFilter=W,a.magFilter=W,a.wrapS=V,a.wrapT=V,a.generateMipmaps=!1,a.flipY=!1,a.colorSpace=``,a.needsUpdate=!0,a}function ti(e,t){let n=new Uint8Array(e);for(let e=0;e<n.length;e+=4)n[e+3]=t[e+2];return n}function ni(e,t,n,r,i,a,o){let s=2*n/(t-1),c=e=>(e+n)/s,l=Math.max(0,Math.floor(c(Math.min(r,a)-Qr))),u=Math.min(t-1,Math.ceil(c(Math.max(r,a)+Qr))),d=Math.max(0,Math.floor(c(Math.min(i,o)-Qr))),f=Math.min(t-1,Math.ceil(c(Math.max(i,o)+Qr))),p=a-r,m=o-i,h=Math.max(1e-6,p*p+m*m);for(let a=d;a<=f;a++){let o=-n+a*s;for(let c=l;c<=u;c++){let l=-n+c*s,u=Math.max(0,Math.min(1,((l-r)*p+(o-i)*m)/h)),d=Math.hypot(l-(r+p*u),o-(i+m*u));if(d>=Qr)continue;let f=Math.max(0,(d-Zr)/4),g=Math.round(255*(1-f*f*(3-2*f))),_=(a*t+c)*4+2;g>e[_]&&(e[_]=g)}}}function ri(e,t,n,r){for(let t=2;t<e.length;t+=4)e[t]=0;for(let i of r)if(Mr(i))for(let r=0;r+1<i.points.length;r++){let[a,o]=i.points[r],[s,c]=i.points[r+1];ni(e,t,n,a,o,s,c)}return e}var ii=30,ai=20,oi=e=>e<0?0:e>1?1:e,si=(e,t,n)=>{let r=oi((n-e)/(t-e));return r*r*(3-2*r)};function ci(e,t){let n=Math.max(Math.abs(e),Math.abs(t));return n<=6010?0:n>=6380?1:si(Xt,Zt,n)}var li=(e,t,n)=>{let r=new Uint8Array(n);for(let i=0;i<n;i++)r[i]=e[i*4+t];return r},ui=class extends dn{constructor({elev:e,size:t,dem:n,aux1:r,aux2:i},a){super(e,t);let o=t*t;this.ao=li(n,2,o),this.powder=li(r,0,o),this.curv=li(i,2,o),this.cover=a}_texel(e,t,n,r){let i=Math.max(0,Math.min(t-1.001,(n+Y)/(2*Y)*t-.5)),a=Math.max(0,Math.min(t-1.001,(r+Y)/(2*Y)*t-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return((e[u]*(1-c)+e[u+1]*c)*(1-l)+(e[d]*(1-c)+e[d+1]*c)*l)/255}blendFactsInto(e,t,n,r){return r.ao+=(this._texel(this.ao,this.size,e,t)-r.ao)*n,r.powder+=(this._texel(this.powder,this.size,e,t)-r.powder)*n,r.curv+=(this._texel(this.curv,this.size,e,t)-r.curv)*n,r}_bareEvidence(e,t){let{data:n,width:r}=this.cover,i=Math.max(0,Math.min(r-1.001,(e+Y)/(2*Y)*r-.5)),a=Math.max(0,Math.min(r-1.001,(t+Y)/(2*Y)*r-.5)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(s*r+o)*4,d=u+r*4;return(((n[u]*(1-c)+n[u+4]*c)*(1-l)+(n[d]*(1-c)+n[d+4]*c)*l)/255-.5)*2}isBare(e,t,n,r,i){if(!this.cover)return!1;let a=si(2350,3250,i),o=.5*(32-a*4.2+43.5-a*3.5),s=this._bareEvidence(e,t),c=K.winterSnowM;return c&&s>0&&(s*=si(c[0],c[1],i)),n+s*ii+(r-.5)*ai>=o}},di=8,fi=1.1,pi={data:new Uint8Array([128,0,128,255]),width:1,height:1},mi=(e,t,n,r,i)=>(e[t]*(1-r)+e[t+1]*r)*(1-i)+(e[n]*(1-r)+e[n+1]*r)*i,hi={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1},gi={elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1};async function _i(e){let t=await fetch(e);if(!t.ok)throw Error(`HTTP ${t.status} loading ${e}`);return t.json()}async function vi(e,t,n){let[r,i,a,o]=await Promise.all([Kr(`${t}/${e.res}`),Kr(`${t}/${e.ao}`),Kr(`${t}/${n}_aux1.webp`),Kr(`${t}/${n}_aux2.webp`)]);return{dem:Hr(r.data,i.data,r.width,r.height,e.step,e.esc),aux1:a.data,aux2:o.data,size:r.width}}async function yi(e,t){let n=(t,n=!1)=>qr(`${e}/${t}.webp`,n),r=(e,n=!1)=>qr(`${t}/${e}.webp`,n).catch(()=>null),[i,a,o,s,c,l,u,d,f]=await Promise.all([n(`granite_albedo`,!0),n(`granite_normal`),n(`snow_normal`),n(`snow_cavity`),n(`ice_normal`),n(`powder_puff`),n(`spruce_bough`,!0),r(`cliff_albedo`,!0),r(`cliff_normal`)]);for(let e of[l,u])e.wrapS=V,e.wrapT=V;return{graniteAlbedo:i,graniteNormal:a,snowNormal:o,snowCavity:s,iceNormal:c,powderPuff:l,spruceBough:u,cliffAlbedo:d||i,cliffNormal:f||a}}function bi(e,t,n,r,i,a){return e?Qt.GROOMED:t>48||t>43&&n>.62?Qt.GRANITE:t>37.5&&n>.58&&i>2350?Qt.ICE:n>.63&&r<.42?Qt.CRUST:i<1850&&a>.25?Qt.CORN:r>.48&&i>1950?Qt.POWDER:Qt.PACKED}var xi=class{constructor(){this.meta=null,this.coreSize=1024,this.outerSize=512,this.coreElev=null,this.coreAO=null,this.corePowder=null,this.coreCurv=null,this.coreRelief=null,this.outerElev=null,this.pisteSdf=null,this.pisteSize=0,this.pisteHalf=0,this.hasSatellite=!1,this.far=null,this.textures={}}async load(e=`./assets`,t=`karakol`){let n=`${e}/${t}`,[r,i]=await Promise.all([_i(`${n}/${t}_meta.json`),_i(`${n}/dem_packed.json`)]),[a,o,s,c,l,u]=await Promise.all([vi(i.core_dem,n,`core`),vi(i.outer_dem,n,`outer`),yi(e,n),Kr(`${n}/sat_core.webp`).catch(()=>null),Kr(`${n}/sat_outer.webp`).catch(()=>null),Xr(n)]);this.meta=r,this.far=u,this.hasSatellite=!!(c&&l),this.coreSize=a.size,this.outerSize=o.size,this._readCoreGrids(a),this._readOuterGrid(o);let d=r.resort?await this._readPistes(r,n,a.aux1):null;return this.textures={...s,...this._gridTextures(a,o),satCore:Yr(this.hasSatellite?c:pi),satOuter:Yr(this.hasSatellite?l:pi),pisteMap:d},this.outerGround=new ui({elev:this.outerElev,size:o.size,dem:o.dem.data,aux1:o.aux1,aux2:o.aux2},this.hasSatellite?this.textures.satOuter.image:null),this}_readCoreGrids({dem:e,aux1:t,aux2:n,size:r}){let i=r*r;this.coreElev=new Float32Array(i),this.coreAO=new Float32Array(i),this.corePowder=new Float32Array(i),this.coreCurv=new Float32Array(i);for(let r=0,a=0;r<i;r++,a+=4)this.coreElev[r]=Ur(e.data[a],e.data[a+1],Jt),this.coreAO[r]=e.data[a+2]/255,this.corePowder[r]=t[a]/255,this.coreCurv[r]=n[a+2]/255}_readOuterGrid({dem:e,size:t}){this.outerElev=new Float32Array(t*t);for(let t=0,n=0;t<this.outerElev.length;t++,n+=4)this.outerElev[t]=Ur(e.data[n],e.data[n+1],Jt)}async _readPistes(e,t,n){let{resort:r}=e,[i,a]=await Promise.all([Kr(`${t}/${r.groom}`),Kr(`${t}/${r.pisteMap.file}`)]),o=this.coreSize*this.coreSize;this.coreRelief=new Float32Array(o);for(let e=0;e<o;e++)n[e*4+3]=i.data[e*4],this.coreRelief[e]=i.data[e*4]/255;let s=a.width,c=r.pisteMap.sdfRange;this.pisteSize=s,this.pisteHalf=r.pisteMap.halfSpan,this.pisteSdf=new Float32Array(s*s);for(let e=0;e<this.pisteSdf.length;e++)this.pisteSdf[e]=((a.data[e*4]*256+a.data[e*4+1])/65535-.5)*c;let u=Lr(new Uint8Array(a.data),s,this.pisteHalf,c,r,e.dropZones);return ri(u,s,this.pisteHalf,r.pistes),Jr(u,s,s,l)}_gridTextures(e,t){let n=e.size,r=t.size;return{coreDem:Jr(e.dem.data,n,n,l),coreAux1:Jr(new Uint8Array(e.aux1),n,n),coreAux2:Jr(ti(e.aux2,e.dem.data),n,n),coreGrad:$r(this.coreElev,n,2*J/(n-1)),outerDem:Jr(t.dem.data,r,r,l),outerFacts:ei(t.aux1,ti(t.aux2,t.dem.data),r),outerGrad:$r(this.outerElev,r,2*Y/(r-1))}}sampleRawDEM(e,t){return this._rawInto(e,t,{elev:0,ao:0,powder:0,curv:0,relief:1,inCore:!1})}_elevOnly(e,t){let n=this.coreSize,r=(e+J)/(2*J)*(n-1),i=(t+J)/(2*J)*(n-1);if(r>=0&&r<=n-1&&i>=0&&i<=n-1){let e=Math.min(n-2,Math.max(0,Math.floor(r))),t=Math.min(n-2,Math.max(0,Math.floor(i)));return mi(this.coreElev,t*n+e,(t+1)*n+e,r-e,i-t)}return this._outerElevAt(e,t)}_outerElevAt(e,t){let n=this.outerSize,r=Math.min(n-1.001,Math.max(0,(e+Y)/(2*Y)*(n-1))),i=Math.min(n-1.001,Math.max(0,(t+Y)/(2*Y)*(n-1))),a=Math.floor(r),o=Math.floor(i);return mi(this.outerElev,o*n+a,(o+1)*n+a,r-a,i-o)}_groomReliefAt(e,t){if(!this.coreRelief)return 1;let n=this.coreSize,r=Math.max(0,Math.min(n-1.001,(e+J)/(2*J)*n-.5)),i=Math.max(0,Math.min(n-1.001,(t+J)/(2*J)*n-.5)),a=Math.floor(r),o=Math.floor(i);return mi(this.coreRelief,o*n+a,(o+1)*n+a,r-a,i-o)}_rawInto(e,t,n){let r=this.coreSize,i=(e+J)/(2*J)*(r-1),a=(t+J)/(2*J)*(r-1);if(i>=0&&i<=r-1&&a>=0&&a<=r-1){let o=Math.min(r-2,Math.max(0,Math.floor(i))),s=Math.min(r-2,Math.max(0,Math.floor(a))),c=i-o,l=a-s,u=s*r+o,d=(s+1)*r+o;return n.elev=mi(this.coreElev,u,d,c,l),n.ao=mi(this.coreAO,u,d,c,l),n.powder=mi(this.corePowder,u,d,c,l),n.curv=mi(this.coreCurv,u,d,c,l),n.relief=this._groomReliefAt(e,t),n.inCore=!0,n}return n.elev=this._outerElevAt(e,t),this.outerGround.blendFactsInto(e,t,1,n),n.relief=1,n.inCore=!1,n}samplePisteSdf(e,t){if(!this.pisteSdf)return 1/0;let n=this.pisteSize,r=(e+this.pisteHalf)/(2*this.pisteHalf)*(n-1),i=(t+this.pisteHalf)/(2*this.pisteHalf)*(n-1);if(r<0||i<0||r>n-1||i>n-1)return 1/0;let a=Math.min(n-2,Math.floor(r)),o=Math.min(n-2,Math.floor(i));return mi(this.pisteSdf,o*n+a,(o+1)*n+a,r-a,i-o)}_rawSlope(e,t){let n=di,r=(this._elevOnly(e+n,t)-this._elevOnly(e-n,t))/16,i=(this._elevOnly(e,t+n)-this._elevOnly(e,t-n))/16;return Math.hypot(r,i)}sampleCoreHeight(e,t){let n=this._rawInto(e,t,hi);if(!n.inCore)return n.elev;let r=this._rawSlope(e,t);return n.elev+(en(e,t,r,n.powder)+nn(e,t,r))*n.relief}sampleHeight(e,t){let n=ci(e,t);if(n>=1)return this.outerGround.heightAt(e,t);let r=this.sampleCoreHeight(e,t);return n>0?r+(this.outerGround.heightAt(e,t)-r)*n:r}sampleTerrain(e,t){return this.sampleTerrainInto(e,t,{})}sampleTerrainInto(e,t,n){let r=this._rawInto(e,t,gi),i=this.sampleHeight(e,t),a=ci(e,t);a>0&&r.inCore&&this.outerGround.blendFactsInto(e,t,a,r);let{elev:o,ao:s,powder:c,curv:l}=r,u=fi,d=(this.sampleHeight(e+u,t)-this.sampleHeight(e-u,t))/(2*u),f=(this.sampleHeight(e,t+u)-this.sampleHeight(e,t-u))/(2*u),p=1/Math.sqrt(d*d+1+f*f),m=-d*p,h=p,g=-f*p,_=Math.acos(Math.min(1,Math.max(0,h))),v=_*180/Math.PI,y=a>.5&&this.outerGround.isBare(e,t,v,l,i)?Qt.GRANITE:bi(this.samplePisteSdf(e,t)<0,v,l,c,i,g);return n.y=i,n.rawY=o,n.nx=m,n.ny=h,n.nz=g,n.gx=d,n.gz=f,n.slopeRad=_,n.slopeDeg=v,n.ao=s,n.powder=c,n.curv=l,n.surface=y,n}},Si=.25;function Ci(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var wi=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Ti=class{constructor(e){this.heightRef=e,this.pos=[],this.norm=[],this.uv=[],this.mat=[],this.idx=[],this.padId=0}vert(e,t,n,r,i,a){let o=Math.hypot(t[0],t[1],t[2])||1;return this.pos.push(e[0],e[1],e[2]),this.norm.push(t[0]/o,t[1]/o,t[2]/o),this.uv.push(n,r),this.mat.push(i,a,Math.min(1,Math.max(0,e[1]/this.heightRef))),this.pos.length/3-1}tri(e,t,n){let r=this.pos,i=this.norm,a=r[t*3]-r[e*3],o=r[t*3+1]-r[e*3+1],s=r[t*3+2]-r[e*3+2],c=r[n*3]-r[e*3],l=r[n*3+1]-r[e*3+1],u=r[n*3+2]-r[e*3+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=i[e*3]+i[t*3]+i[n*3],h=i[e*3+1]+i[t*3+1]+i[n*3+1],g=i[e*3+2]+i[t*3+2]+i[n*3+2];d*m+f*h+p*g<0?this.idx.push(e,n,t):this.idx.push(e,t,n)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}build(){let e=new B;return e.setAttribute(`position`,new U(this.pos,3)),e.setAttribute(`normal`,new U(this.norm,3)),e.setAttribute(`uv`,new U(this.uv,2)),e.setAttribute(`aMat`,new U(this.mat,3)),e.setIndex(this.idx),e}};function Ei(e,t,n,{r0:r,r1:i,sides:a,type:o,ao:s,cap:c=!1}){let l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u=Math.hypot(l[0],l[1],l[2])||1,d=[l[0]/u,l[1]/u,l[2]/u],f=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],p=[d[1]*f[2]-d[2]*f[1],d[2]*f[0]-d[0]*f[2],d[0]*f[1]-d[1]*f[0]],m=Math.hypot(p[0],p[1],p[2])||1,h=[p[0]/m,p[1]/m,p[2]/m],g=[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]],_=(t,n,r)=>{let i=[];for(let c=0;c<=a;c++){let l=c/a*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=[h[0]*u+g[0]*d,h[1]*u+g[1]*d,h[2]*u+g[2]*d];i.push(e.vert([t[0]+f[0]*n,t[1]+f[1]*n,t[2]+f[2]*n],f,c/a*Math.max(1,n*6),r,o,s))}return i},v=_(t,r,0),y=_(n,i,u*.42);for(let t=0;t<a;t++)e.quad(v[t],y[t],y[t+1],v[t+1]);if(c&&i>.01){let t=e.vert(n,d,.25,.25,o,s*1.25),r=[];for(let t=0;t<=a;t++){let c=t/a*Math.PI*2,l=Math.cos(c),u=Math.sin(c);r.push(e.vert([n[0]+(h[0]*l+g[0]*u)*i,n[1]+(h[1]*l+g[1]*u)*i,n[2]+(h[2]*l+g[2]*u)*i],d,.25+l*.2,.25+u*.2,o,s*1.1))}for(let n=0;n<a;n++)e.tri(t,r[n],r[n+1])}}var Di=e=>(e&1)*.5,Oi=e=>e<2?.5:0,ki=.4,Ai=1,ji=5,Mi=.62,Ni=.64,Pi=.82,Fi=.34,Ii=.8;function Li(e,t){let n=e.len*t,r=e.y+e.rise*t-e.droop*t**1.7+e.tipUp*t**4;return[e.ox+e.dx*n,r,e.oz+e.dz*n]}function Ri(e,t){let n=Li(e,Math.max(0,t-.04)),r=Li(e,Math.min(1,t+.04)),i=r[0]-n[0],a=r[1]-n[1],o=r[2]-n[2],s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=[-e.dz,0,e.dx],l=c[1]*o-c[2]*a,u=c[2]*i-c[0]*o,d=c[0]*a-c[1]*i;return u<0&&(l=-l,u=-u,d=-d),{tangent:[i,a,o],side:c,up:[l,u,d]}}var zi=(e,t,n,r,i)=>[e[0]+t[0]*n+r[0]*i,e[1]+t[1]*n+r[1]*i,e[2]+t[2]*n+r[2]*i],Bi=(e,t,n,r)=>[e[0]*t+n[0]*r,e[1]*t+n[1]*r,e[2]*t+n[2]*r];function Vi(e,t,n,r,i,a,o,s){let c=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],l=Math.hypot(c[0],c[1],c[2])||1,u=[c[0]/l,c[1]/l,c[2]/l],d=i*Ni*.5,f=Di(a),p=Oi(a),m=[t[0]+n[0]*i,t[1]+n[1]*i-s*i,t[2]+n[2]*i],h=(t,n,i)=>[e.vert(zi(t,u,-d,r,-d*.34),Bi(r,.86,u,-.5),f+.01,n,1,o*i*.9),e.vert(zi(t,u,0,r,d*.08),r,f+.25,n,1,o*i),e.vert(zi(t,u,d,r,-d*.34),Bi(r,.86,u,.5),f+.49,n,1,o*i*.9)],g=h(t,p+.015,.82),_=h(m,p+.485,1);e.quad(g[0],_[0],_[1],g[1]),e.quad(g[1],_[1],_[2],g[2])}function Hi(e,t,n,r=1){let i=Math.max(Ai,Math.min(ji,Math.round(t.len/ki*r))),a=Math.min(1,.52+t.len*.38)*t.sprig,o=+(t.len<.85);for(let r=0;r<i;r++){let s=(r+.62)/(i+.18),c=Li(t,s),{tangent:l,side:u,up:d}=Ri(t,s),f=t.aoBase+(t.aoTip-t.aoBase)*s**.8,p=Mi*a*(1.12-.52*s)*(.88+n()*.26);for(let t of[-1,1]){let r=Pi*(.9+n()*.22),i=Bi(l,Math.cos(r),u,t*Math.sin(r));i[1]-=.1+n()*.1,Vi(e,c,i,d,p,o,f,.12+n()*.1)}}let s=Li(t,.86),c=Ri(t,.95);Vi(e,s,c.tangent,c.up,Mi*a*.86,1,t.aoTip,.14)}function Ui(e,t,n,r){let i=Di(n),a=Oi(n),o=[];for(let n=0;n<=r;n++){let s=n/r,c=Li(t,s),{side:l,up:u}=Ri(t,s),d=t.w*(.7+.3*Math.sin(Math.PI*Math.min(1,s*1.08))),f=t.aoBase+(t.aoTip-t.aoBase)*s**.8,p=a+.5*(.03+s*.94);o.push([e.vert(zi(c,l,-d,u,-d*t.sag),Bi(u,.84,l,-.54),i+.01,p,1,f*.92),e.vert(zi(c,l,0,u,d*.1),u,i+.25,p,1,f),e.vert(zi(c,l,d,u,-d*t.sag),Bi(u,.84,l,.54),i+.49,p,1,f*.92)])}for(let t=0;t<r;t++)e.quad(o[t][0],o[t+1][0],o[t+1][1],o[t][1]),e.quad(o[t][1],o[t+1][1],o[t+1][2],o[t][2])}function Wi(e,t,n,r){for(let i=0;i<r;i++){let a=.34+(i+n())/r*.62,o=Li(t,a),{side:s}=Ri(t,a),c=n()<.5?-1:1,l=[o[0]+s[0]*c*t.w*.16,o[1]+.02,o[2]+s[2]*c*t.w*.16],u=t.dx*.22+s[0]*c*.18,d=t.dz*.22+s[2]*c*.18,f=Math.hypot(u,1,d),p=(t.aoBase+(t.aoTip-t.aoBase)*a)*.84,m=Math.min(Ii,t.hang*(.72+n()*.4));Vi(e,l,[u/f,-1/f,d/f],[t.dx,.18,t.dz],m,1,p,.02)}}function Gi(e,t,n){let r=Di(2),i=Oi(2),a=[],o=[];for(let s=0;s<=n;s++){let c=s/n,l=.28+c*.72,u=Li(t,l),{side:d,up:f}=Ri(t,l),p=t.hang*(.74+.26*Math.sin(c*Math.PI)),m=Bi(d,.82,f,.32),h=(t.aoBase+(t.aoTip-t.aoBase)*l)*.86,g=r+.02+c*.46;a.push(e.vert([u[0],u[1]+.03,u[2]],m,g,i+.485,1,h)),o.push(e.vert([u[0]+t.dx*p*.1,u[1]-p,u[2]+t.dz*p*.1],m,g,i+.05,1,h*.72))}for(let t=0;t<n;t++)e.quad(o[t],o[t+1],a[t+1],a[t])}function Ki(e,t,n,r,i){e.padId+=1;let a=e.padId*2,o=[];for(let s=0;s<=1;s++){let c=n+(r-n)*s,l=Li(t,c),{side:u,up:d}=Ri(t,c),f=.84+.16*s;o.push([e.vert(zi(l,u,-i,d,-i*t.sag*.6+.05),Bi(d,.72,u,-.7),a,s,2,f*.92),e.vert(zi(l,u,0,d,i*.1+t.snow+.04),d,a+.5,s,2,f),e.vert(zi(l,u,i,d,-i*t.sag*.6+.05),Bi(d,.72,u,.7),a+1,s,2,f*.92)])}e.quad(o[0][0],o[1][0],o[1][1],o[0][1]),e.quad(o[0][1],o[1][1],o[1][2],o[0][2])}function qi(e,t,n){let r=t.len>1.1?2:1,i=.74/r;for(let a=0;a<r;a++){let r=.12+a*i+n()*i*.16,o=Math.min(Fi,t.w*(.3+n()*.14));Ki(e,t,r,r+i*(.66+n()*.24),o)}}var Ji=-2.4,Yi=-.25,Xi=14.65,Zi=3.725,Qi=2.399963,$i=3.15,ea=.74,ta=.46,na=1.12,ra=.7,ia=[{seed:4101,rMax:3.3,power:.94,step:.92,gap:.03,crownBase:.12,tipFloor:.06,trunk:.24,droopK:.46,riseK:1.7,whorl:[5.2,2.4],sprig:1.3,density:.8,curtain:.12,snowChance:.34,midTiers:10},{seed:5233,rMax:1.94,power:.62,step:.54,gap:.06,crownBase:1.15,tipFloor:.85,trunk:.34,droopK:1,riseK:1,whorl:[4.3,1.5],sprig:1,density:1,curtain:.72,snowChance:.42,midTiers:15},{seed:6427,rMax:2.62,power:.56,step:.6,gap:.2,crownBase:2.2,tipFloor:1.05,trunk:.47,droopK:1.45,riseK:.7,whorl:[4.4,1.6],sprig:.84,density:1.3,curtain:.86,snowChance:.38,midTiers:14},{seed:7919,rMax:1.15,snag:!0,trunk:.56,shadowRadius:.8}];function aa(e,t){let n=.84+.16*wi(0,.16,e),r=Math.max(0,1-e)**+t.power,i=.72+.28*wi(1,.8,e);return t.rMax*n*r*i}function oa(e,t){let n=Math.min(1,Math.max(0,(e-Ji)/(fn-Ji))),r=Math.sin(n*Math.PI);return[r*t.crookX,r*t.crookZ]}function sa(e,t,{sides:n,segments:r,radius:i,topY:a=fn*.985,taper:o=.965,type:s=0}){let c=[];for(let l=0;l<=r;l++){let u=l/r,d=Ji+(a-Ji)*u,[f,p]=oa(d,t),m=1+.34*wi(.27,.13,u),h=i*(1-u*o)**1.1*m,g=[];for(let t=0;t<=n;t++){let r=t/n*Math.PI*2,i=Math.cos(r),a=Math.sin(r);g.push(e.vert([f+i*h,d,p+a*h],[i,.12,a],t/n*2,d*.42,s,.2+.16*u))}c.push(g)}for(let t=0;t<r;t++)for(let r=0;r<n;r++)e.quad(c[t][r],c[t+1][r],c[t+1][r+1],c[t][r+1])}function ca(e,t,n){let r=Di(3),i=Oi(3),a=fn+.2,o=a-n,[s,c]=oa(o,t);for(let t of[.4,.4+Math.PI/2]){let l=Math.cos(t)*n*.36,u=Math.sin(t)*n*.36,d=[-Math.sin(t),.2,Math.cos(t)],f=e.vert([s-l,o,c-u],d,r+.02,i+.03,1,.9),p=e.vert([s+l,o,c+u],d,r+.48,i+.03,1,.9),m=e.vert([s+l,a,c+u],d,r+.48,i+.47,1,1),h=e.vert([s-l,a,c-u],d,r+.02,i+.47,1,1);e.quad(f,p,m,h)}}function la(e,t,n,r,i,a,o,s,c=.26){let[l,u]=oa(r,n),d=Math.max(c,aa(i,t)*o),f=.3+.3*(1-i)*(t.droopK>1.2?1.5:1),p=d*(.05+.34*i*i)*t.riseK,m=Math.min(d*f*t.droopK*(.82+e()*.36),Math.max(0,r+p-t.tipFloor));return{y:r,ox:l,oz:u,dx:Math.cos(a),dz:Math.sin(a),len:d,w:(.2+d*.42)*s,rise:p,droop:m,tipUp:d*(.05+e()*.08),sag:.3+e()*.14,hang:(.26+d*.42)*(.82+e()*.36)*Math.min(1.35,t.droopK),aoBase:.26+i*.26,aoTip:1,snow:0,sprig:t.sprig}}function ua(e,t,n,r,i,a){let o=fn*(.7+r()*.12);sa(e,n,{sides:a,segments:a>5?8:3,radius:t.trunk,topY:o,taper:.7,type:Si});let[s,c]=oa(o,n),l=t.trunk*.3**1.1;Ei(e,[s,o-.05,c],[s+.12,o+.85,c-.08],{r0:l,r1:.012,sides:Math.max(3,a-2),type:Si,ao:.5});let u=r()*Math.PI*2;for(let a=0;a<i;a++){let s=(a+r())/i,c=1.1+(o-1.5)*s;u+=Qi+(r()-.5)*.5;let[l,d]=oa(c,n),f=(.18+r()*.56)*(1.05-s*.55),p=Math.cos(u),m=Math.sin(u),h=t.trunk*(1-(c-Ji)/(o-Ji)*.7)*.86,g=.03+f*.045;Ei(e,[l+p*h,c,d+m*h],[l+p*(h+f),c-f*(.12+r()*.34),d+m*(h+f)],{r0:g,r1:g*.28,sides:3,type:Si,ao:.46+r()*.2})}}function da(e,t){let n=Ci(e.seed),r=new Ti(fn);if(e.snag)return ua(r,e,t,n,30,12),r.build();sa(r,t,{sides:12,segments:10,radius:e.trunk});let i=fn-.5,a=e.crownBase,o=n()*Math.PI*2;for(;a<i;){let s=(a-e.crownBase)/(i-e.crownBase);o+=Qi;let c=Math.max(3,Math.round(e.whorl[0]-s*e.whorl[1]));for(let i=0;i<c;i++){if(s>.14&&n()<e.gap)continue;let l=o+i/c*Math.PI*2+(n()-.5)*.7,u=la(n,e,t,a+(n()-.5)*.22,s,l,.76+n()*.36,.94+n()*.2);Hi(r,u,n,e.density),s<.84&&n()<e.curtain&&Wi(r,u,n,u.len>1?2:1),n()<e.snowChance-s*.08&&(u.snow=(.05+u.len*.055)*(.78+n()*.5),qi(r,u,n))}if(s<.9){let i=o+1.1+(n()-.5)*.6,c=la(n,e,t,a+(n()-.5)*.2,s,i,.44+n()*.18,.86);c.aoBase=.14,c.aoTip=.48,c.sprig=e.sprig*.8,Hi(r,c,n,ra)}a+=e.step*(1-s*.42)*(.86+n()*.28)}return ca(r,t,1.75),r.build()}function fa(e,t){let n=Ci(e.seed+1),r=new Ti(fn);if(e.snag)return ua(r,e,t,Ci(e.seed),10,5),r.build();sa(r,t,{sides:5,segments:3,radius:e.trunk});let i=n()*Math.PI*2;for(let a=0;a<e.midTiers;a++){let o=a/(e.midTiers-1),s=e.crownBase+.05+(fn-.5-e.crownBase)*o**+ea;i+=Qi;let c=o>.72?4:6;for(let a=0;a<c;a++){if(o>.14&&n()<e.gap*.7)continue;let l=i+a/c*Math.PI*2+(n()-.5)*.4,u=la(n,e,t,s+(n()-.5)*.18,o,l,.92+n()*.2,na,ta);Ui(r,u,+(u.len<.85),1),o<.8&&n()<e.curtain&&Gi(r,u,1)}if(o<.88)for(let a=0;a<2;a++){let c=la(n,e,t,s,o,i+.9+a*Math.PI,.5,1);c.aoBase=.14,c.aoTip=.48,Ui(r,c,1,1)}}return ca(r,t,1.9),r.build()}var pa=e=>ia[e].shadowRadius??$i;function ma(e){let t=ia[e],n=Ci(t.seed^24380),r={crookX:(n()-.5)*.26,crookZ:(n()-.5)*.26};return{near:da(t,r),mid:fa(t,r),rMax:t.rMax,shadowRadius:pa(e),trunkRadius:t.trunk}}function ha(){let e=new B;return e.setAttribute(`position`,new U([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setAttribute(`uv`,new U([0,0,1,0,1,1,0,1],2)),e.setIndex([0,1,2,0,2,3]),e}var ga=Math.round(2*J/16),_a=20261123,va=17e5,ya=25,ba=450,xa=3.6,Sa=8,Ca=.12,wa=40;function Ta(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ea(e){let t=e.outerSize,n=e.outerElev,r=(e,r)=>{let i=Math.min(t-1.001,Math.max(0,(e+Y)/(2*Y)*(t-1))),a=Math.min(t-1.001,Math.max(0,(r+Y)/(2*Y)*(t-1))),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*t+o,d=u+t;return(n[u]*(1-c)+n[u+1]*c)*(1-l)+(n[d]*(1-c)+n[d+1]*c)*l};return(t,n)=>{let i=e.sampleCoreHeight(t,n),a=Math.max(Math.abs(t),Math.abs(n));return a<=6400-ba?i:i+(r(t,n)-i)*Fn(J-ba,J-20,a)}}var Da=(e,t)=>(Math.floor(t/5)*(ga/5)+Math.floor(e/5))*5*5+t%5*5+e%5,Oa=Da;function ka(e,t,n,r,i,a,o,s){let c=e=>Math.min(ga-1,Math.max(0,Math.floor((e+J)/16))),l=new Uint32Array(ga*ga+1),u=new Uint32Array(e);for(let n=0;n<e;n++)u[n]=Da(c(t[n]),c(r[n])),l[u[n]+1]++;for(let e=0;e<ga*ga;e++)l[e+1]+=l[e];let d=l.slice(),f=new Uint32Array(e);for(let t=0;t<e;t++)f[d[u[t]]++]=t;let p=new ArrayBuffer(e*16),m=new Float32Array(p),h=new Uint32Array(p),g=new Float32Array(e),_=new Int8Array(e*2);for(let e=0;e<ga*ga;e++){let c=l[e],u=l[e+1],d=u-c;for(let e=u-1;e>c;e--){let t=c+Math.floor(s()*(e-c+1)),n=f[e];f[e]=f[t],f[t]=n}let p=s();for(let e=c;e<u;e++){let s=f[e],l=e*4;m[l]=t[s],m[l+1]=n[s],m[l+2]=r[s],g[e]=a[s],_[e*2]=o[s*2],_[e*2+1]=o[s*2+1],h[l+3]=(i[s]|Math.min(255,Math.floor((e-c+p)/d*256))<<24)>>>0}}return{count:e,floats:m,words:h,cellStart:l,grounds:g,slopes:_}}function Aa({terrainData:e,mask:t,ground:n,stride:r,count:i,isClear:a,isFarFromResort:o}){let s=performance.now(),c=Ta(_a),l=t.size,u=2*J/l,d=u*u,f=Ea(e),p=new Uint16Array(l*l);for(let e=0;e<i;e++){let t=Math.floor((n[e*r]+J)/u),i=Math.floor((n[e*r+2]+J)/u);t>=0&&i>=0&&t<l&&i<l&&p[i*l+t]++}let m=new Float32Array((l+1)*(l+1)).fill(NaN),h=(e,t)=>{let n=t*(l+1)+e;return Number.isNaN(m[n])&&(m[n]=f(-J+e*u,-J+t*u)),m[n]},g=(e,t,n)=>{let r=xa+n*Math.SQRT2+1;return o(e,t,r)&&a(e,t,r)},_=Math.ceil(l/Sa),v=new Int8Array(_*_),y=(e,t)=>{let n=Math.floor(e/Sa),r=Math.floor(t/Sa),i=r*_+n;if(!v[i]){let e=Sa*u;v[i]=g(-6400+(n+.5)*e,-6400+(r+.5)*e,e/2)?1:-1}return v[i]>0},b=new Float32Array(va),x=new Float32Array(va),S=new Float32Array(va),C=new Uint32Array(va),w=new Float32Array(va),T=new Int8Array(va*2),E=J-ya,D=0;for(let n=0;n<l&&D<va;n++){let r=-J+n*u;if(!(Math.abs(r+u/2)>E))for(let i=0;i<l&&D<va;i++){let o=t.data[n*l+i]/255;if(o<.18)continue;let s=-J+i*u;if(Math.abs(s+u/2)>E)continue;let m=h(i,n),_=h(i+1,n),v=h(i,n+1),O=h(i+1,n+1),k=(_+O-m-v)/(2*u),A=(v+O-m-_)/(2*u),j=k*k+A*A;if(j>1.64)continue;let M=(m+_+v+O)/4,N=zn(s,r,o,M)*d-p[n*l+i];if(N<=0)continue;let P=Math.floor(N);if(c()<N-P&&P++,!P)continue;let ee=Bn(180/Math.PI*Math.atan(Math.sqrt(j))),F=Vn(M),te=Hn(s,r),I=Math.ceil(Math.sqrt(P)),ne=Math.abs(f(s+u/2,r+u/2)-M)>Ca,L=Math.sqrt(j),R=Math.max(-127,Math.min(127,Math.round(k*wa))),re=Math.max(-127,Math.min(127,Math.round(A*wa))),ie=y(i,n)||g(s+u/2,r+u/2,u/2);for(let t=0;t<P&&D<va;t++){let n=(t%I+c())/I,i=(Math.floor(t/I)+c())/I,o=s+n*u,l=r+i*u,d=c(),p=c(),h=c(),g=c();if(!ie&&!a(o,l,3.6))continue;let y=Rn(d),{rMax:E,trunk:k}=ia[y],A=Un(y,p,F,te),j=Wn(y,A,h,E),M=Math.max(Math.abs(o),Math.abs(l))>J-ba,N=ne?f(o,l):(m*(1-n)+_*n)*(1-i)+(v*(1-n)+O*n)*i,P=M?e.sampleHeight(o,l):N,ae=Gn(A,j,ee,L,E,k);b[D]=o,S[D]=l,x[D]=P-ae,w[D]=P,T[D*2]=R,T[D*2+1]=re,C[D]=Nn(A,j,y,Math.floor(g*64),0),D++}}}let O=ka(D,b,x,S,C,w,T,c);return O.placeMs=Math.round(performance.now()-s),O}var ja=16,Ma=9.8,Na=1.5,Pa=.01,Fa=ga*16/2,Ia=9.81,La=9,Ra=.3,za=.022,Ba=.95,Va=.73,Ha=class{constructor(){this.ground=null,this.stride=1,this.treeCount=0,this.plainTrees=0,this.stand=null,this.far=null,this.objects=[],this._tree={x:0,y:0,z:0,r:0,h:0,kind:`tree`}}setTrees(e,t,n){this.ground=e,this.treeCount=t,this.plainTrees=t,this.stride=n}setStand(e){this.stand=e,this.treeCount=this.plainTrees+(e?e.count:0)}setFar(e){this.far=e}get length(){return this.treeCount+this.objects.length}push(...e){return this.objects.push(...e),this.length}readTree(e,t=this._tree){if(e>=this.plainTrees){let n=(e-this.plainTrees)*4,r=Pn(this.stand.words[n+3]);return t.x=this.stand.floats[n],t.y=this.stand.floats[n+1],t.z=this.stand.floats[n+2],t.r=Math.min(Ba,Ra+r*za),t.h=r*Va,t}let n=e*this.stride,r=this.ground;return t.x=r[n],t.y=r[n+1],t.z=r[n+2],t.r=.75*(r[n+6]/3.15),t.h=10.5*(r[n+7]/12.6),t}at(e){if(e<this.treeCount)return this.readTree(e);let t=e-this.treeCount;return t<this.objects.length?this.objects[t]:this.far.read(t-this.objects.length)}some(e){for(let t=0;t<this.length;t=t+1===this.plainTrees?this.treeCount:t+1)if(e(this.at(t)))return!0;return!1}filter(e){let t=[];for(let n=0;n<this.length;n=n+1===this.plainTrees?this.treeCount:n+1){let r=this.at(n);e(r)&&t.push(n<this.treeCount?{...r}:r)}return t}touches(e,t,n){let r=r=>Math.hypot(e-r.x,t-r.z)<r.r+n;if(this.some(r)||this.far&&this.far.touches(e,t,n))return!0;if(!this.stand)return!1;let i=n+Ba,a=e=>Math.floor((e+Fa)*.0625),o=Math.max(0,a(e-i)),s=Math.min(ga-1,a(e+i)),c=Math.max(0,a(t-i)),l=Math.min(ga-1,a(t+i));for(let e=c;e<=l;e++)for(let t=o;t<=s;t++){let n=Oa(t,e),i=this.stand.cellStart[n+1];for(let e=this.stand.cellStart[n];e<i;e++)if(r(this.readTree(this.plainTrees+e)))return!0}return!1}},Ua=class{constructor(e){let t=e;t instanceof Ha||(t=new Ha,t.objects=e),this.list=t,this.treeCount=t.treeCount,this.plainTrees=t.plainTrees,this.stand=t.stand,this._rangeStart=new Uint32Array(La),this._rangeEnd=new Uint32Array(La),this._rangeN=0,this._range=0,this._standAt=0,this._farBase=0,this._farScan=t.far?new Int32Array(512):null,this._farN=0,this._farAt=0;let n=t.length,r=e=>{for(let t=0;t<this.plainTrees;t++)e(t);for(let t=this.treeCount;t<n;t++)e(t)},i=e=>(e.kind===`tree`?Math.max(Ma,e.r+Na):e.r+Na)+Pa,a=1/0,o=1/0,s=-1/0,c=-1/0;r(e=>{let n=t.at(e),r=i(n);n.x-r<a&&(a=n.x-r),n.x+r>s&&(s=n.x+r),n.z-r<o&&(o=n.z-r),n.z+r>c&&(c=n.z+r)}),this.originX=n?a:0,this.originZ=n?o:0,this.invCell=1/ja,this.nx=n?Math.floor((s-a)*this.invCell)+1:0,this.nz=n?Math.floor((c-o)*this.invCell)+1:0;let l=new Uint32Array(this.nx*this.nz+1),u=(e,t)=>{let n=i(e),r=Math.floor((e.x-n-this.originX)*this.invCell),a=Math.min(this.nx-1,Math.floor((e.x+n-this.originX)*this.invCell)),o=Math.floor((e.z-n-this.originZ)*this.invCell),s=Math.min(this.nz-1,Math.floor((e.z+n-this.originZ)*this.invCell));for(let e=Math.max(0,o);e<=s;e++)for(let n=Math.max(0,r);n<=a;n++)t(e*this.nx+n)};r(e=>u(t.at(e),e=>{l[e+1]++}));for(let e=0;e<this.nx*this.nz;e++)l[e+1]+=l[e];let d=new Int32Array(l[this.nx*this.nz]),f=l.slice();r(e=>u(t.at(e),t=>{d[f[t]++]=e})),this.cellStart=l,this.items=d,this._cursor=0,this._end=0,this._farBase=n}seek(e,t,n=-1){this._seekStand(e,t,n),this._seekFar(e,t,n);let r=Math.floor((e-this.originX)*this.invCell),i=Math.floor((t-this.originZ)*this.invCell);if(!(r>=0&&r<this.nx&&i>=0&&i<this.nz)){this._cursor=0,this._end=0;return}let a=i*this.nx+r,o=this.cellStart[a+1],s=this.cellStart[a],c=o;for(;s<c;){let e=s+c>>>1;this.items[e]<=n?s=e+1:c=e}this._cursor=s,this._end=o}_seekFar(e,t,n){this._farN=0,this._farAt=0,this._farScan&&n!==this.treeCount-1&&(this._farN=this.list.far.seek(e,t,Ia,n-this._farBase,this._farScan))}_seekStand(e,t,n){if(this._rangeN=0,this._range=0,!this.stand||n>=this.treeCount-1)return;let r=Math.max(0,n+1-this.plainTrees),i=1/16,a=Math.max(0,Math.floor((e-Ia+Fa)*i)),o=Math.min(ga-1,Math.floor((e+Ia+Fa)*i)),s=Math.max(0,Math.floor((t-Ia+Fa)*i)),c=Math.min(ga-1,Math.floor((t+Ia+Fa)*i)),l=this.stand.cellStart,u=this._rangeStart,d=this._rangeEnd;for(let e=s;e<=c;e++)for(let t=a;t<=o;t++){let n=Oa(t,e),i=Math.max(l[n],r),a=l[n+1];if(i>=a)continue;let o=this._rangeN++;for(;o>0&&u[o-1]>i;)u[o]=u[o-1],d[o]=d[o-1],o--;u[o]=i,d[o]=a}this._rangeN&&(this._standAt=u[0])}next(){if(this._cursor<this._end&&this.items[this._cursor]<this.plainTrees)return this.items[this._cursor++];for(;this._range<this._rangeN;){if(this._standAt<this._rangeEnd[this._range])return this.plainTrees+this._standAt++;++this._range<this._rangeN&&(this._standAt=this._rangeStart[this._range])}return this._cursor<this._end?this.items[this._cursor++]:this._farAt<this._farN?this._farBase+this._farScan[this._farAt++]:-1}at(e){return e>=this._farBase?this.list.far.read(e-this._farBase):this.list.at(e)}},Wa=20261123,Ga=48e3,Ka=1.7,qa=.45,Ja=6.5,Ya=.45,Xa=.095,Za=2.6,Qa=1.4,$a=.42,eo=[-1,-.5,.5,1],to=[1.35,.8,0,.8,1.35],no=8,ro=[[4,.42],[0,.16],[1,.13],[3,.05],[2,.06]],io=[[0,.48],[1,.36],[4,.16]],ao=[[4,.58],[2,.22],[3,.2]],oo=[[.7,1.35],[.6,1.5],[.72,1.28],[.7,1.3],[.75,1.25]];function so(e,t){let n=0;for(let[r,i]of e)if(n+=i,t<n)return r;return-1}function co({terrainData:e,pistes:t,isClear:n,ground:r,stride:i,count:a,edge:o}){let s=Ci(Wa),c=new Float32Array(Ga*7),l=new Uint8Array(Ga),u=0,d=(e,t,r,i,a)=>{if(!n(t,r,qa))return!1;if(e===2){let e=Math.cos(i)*Za*a,o=Math.sin(i)*Za*a;for(let i of eo)if(!n(t+e*i,r-o*i,qa))return!1;return!0}let o=to[e]*a;for(let e=0;e<no;e++){let i=e/no*Math.PI*2;if(!n(t+Math.cos(i)*o,r+Math.sin(i)*o,qa))return!1}return!0},f=(t,n,r,i)=>{if(u>=Ga||t<0)return;let[a,o]=oo[t],f=a+s()*(o-a);if(!d(t,n,r,i,f))return;let p=e.sampleHeight(n,r),m=0;if(t===2){let t=Za*f,a=Math.cos(i),o=Math.sin(i),s=e.sampleHeight(n+a*t,r-o*t)-e.sampleHeight(n-a*t,r+o*t);m=Math.max(-.42,Math.min($a,Math.atan2(s,2*t)))}let h=u*7;c[h]=n,c[h+1]=p,c[h+2]=r,c[h+3]=i,c[h+4]=f,c[h+5]=m,c[h+6]=s(),l[u++]=t};for(let e of t){if(!Mr(e))continue;let t=0;for(let n=0;n+1<e.points.length;n++){let[r,i]=e.points[n],[a,o]=e.points[n+1],c=Math.hypot(a-r,o-i);if(c<.001)continue;let l=(a-r)/c,u=(o-i)/c,d=Math.atan2(-u,l);for(let e=t;e<c;e+=Ka)for(let t of[-1,1]){let n=so(ro,s()),a=s(),o=2.4+(n===2?Qa:0)+a*a*Ja,c=(s()-.5)*Ka;f(n,r+l*(e+c)-u*t*o,i+u*(e+c)+l*t*o,n===2?d+(s()-.5)*.7:s()*Math.PI*2)}t=Math.max(0,t+Math.ceil((c-t)/Ka)*Ka-c)}}let p=(e,t,n,i)=>{let a=s()*Math.PI*2,o=n+s()*(i-n);f(t,r[e]+Math.cos(a)*o,r[e+2]+Math.sin(a)*o,s()*Math.PI*2)};for(let e=0;e<a;e++){let t=e*i,n=s();o[e]>Ya&&n<Xa?p(t,so(io,s()),2.2,6.5):n>.973&&p(t,so(ao,s()),1.2,5)}return{count:u,data:c.slice(0,u*7),types:l.slice(0,u)}}var lo=5.6,uo=10,fo=34,po=3.6,mo=3,ho=8,go=.5,_o=64,vo=2,yo=K.localLandmarks?[[-635.33,-567.75]]:[],bo=.02;function xo(e){return e.map(e=>({x:e.x,z:e.z,kx:e.kx,kz:e.kz,from:-(lo*e.sc+uo),to:fo,half:po*e.sc+mo}))}function So(e){let t=Math.ceil(2*J/_o),n=e=>Math.min(t-1,Math.max(0,Math.floor((e+J)/_o))),r=new Uint8Array(t*t);for(let i of e){let e=Math.hypot(Math.max(-i.from,i.to),i.half)+ho;for(let a=n(i.z-e);a<=n(i.z+e);a++)for(let o=n(i.x-e);o<=n(i.x+e);o++)r[a*t+o]=1}return(i,a,o)=>{if(!r[n(a)*t+n(i)])return!1;for(let t of e){let e=i-t.x,n=a-t.z,r=e*t.kx+n*t.kz,s=Math.abs(n*t.kx-e*t.kz),c=Math.max(t.from-r,r-t.to,0),l=Math.max(s-t.half,0);if(c*c+l*l<o*o)return!0}return!1}}function Co(e,t,n,r){let i=n[0]*t;for(let a=0;a<n.length;a++){let o=(n[a]+1)*t,s=(a+1<n.length?n[a+1]:r)*t;e.copyWithin(i,o,s),i+=s-o}return e.slice(0,i)}function wo(e,t){let{floats:n,words:r,count:i}=e,a=[];for(let e=0;e<i;e++){let i=e*4;t(n[i],n[i+2],(r[i+3]>>>9&127)/16)&&a.push(e)}if(!a.length)return e;let o=Co(n,4,a,i),s=e.cellStart.slice(),c=0;for(let e=0;e<=ga*ga;e++){for(;c<a.length&&a[c]<s[e];)c++;s[e]-=c}return{...e,count:i-a.length,floats:o,words:new Uint32Array(o.buffer),cellStart:s,grounds:Co(e.grounds,1,a,i),slopes:Co(e.slopes,2,a,i)}}function To(e,t){let n=[];for(let r=0;r<e.count;r++){let i=r*7;t(e.data[i],e.data[i+2],go)&&n.push(r)}return n.length?{count:e.count-n.length,data:Co(e.data,7,n,e.count),types:Co(e.types,1,n,e.count)}:e}function Eo(e,t,n){let{count:r,ground:i}=e,a=[];for(let e=0;e<r;e++){let r=e*t;n(i[r],i[r+2],i[r+6])&&a.push(e)}if(!a.length)return e;let o=new Set(a),s=0,c=new Int32Array(r);for(let e=0;e<r;e++)o.has(e)&&s++,c[e]=s;return{...e,count:r-a.length,matrices:Co(e.matrices,16,a,r),tints:Co(e.tints,1,a,r),ground:Co(i,t,a,r),looks:Co(e.looks,1,a,r),heroTrees:e.heroTrees.filter(e=>!o.has(e.index)).map(e=>({...e,index:e.index-c[e.index]}))}}function Do(e,t,n){return Eo({...e,stand:e.stand?wo(e.stand,n):null,understory:To(e.understory,n)},t,n)}function Oo(e,t,n){let r=[];for(let e of n)for(let t=0;t+1<e.points.length;t++){let n=e.points[t],i=e.points[t+1],a=Math.hypot(i.x-n.x,i.z-n.z);a>1e-6&&r.push({x:n.x,z:n.z,kx:(i.x-n.x)/a,kz:(i.z-n.z)/a,from:0,to:a,half:0})}let i=So(r),a=xa+vo;return Eo(e.stand?{...e,stand:wo(e.stand,(e,t)=>i(e,t,a))}:e,t,(e,t)=>yo.some(([n,r])=>Math.hypot(e-n,t-r)<bo))}var ko=2048,Ao=384,jo=64,Mo=24e3,No=12,Po=2304,Fo=20,Io=4096,Lo=140,Ro=.55,zo=420,Bo=520,Vo=760,Ho=350,Uo=1.5,Wo=256*Math.SQRT1_2,Go=350,Ko=1700,qo=250,Jo=180,Yo=e=>e*e*(3-2*e);function Xo(e,t,n){let r=t/Math.max(e,1),i=Math.min(1,r*Math.sqrt(r)),a=Math.min(1,Math.max(0,(e-Go)/550));return i*(1+(n-1)*Yo(a))}var Zo=class{constructor(e){this.size=e,this.used=0,this.starts=[0],this.ends=[e]}alloc(e){for(let t=0;t<this.starts.length;t++){if(this.ends[t]-this.starts[t]<e)continue;let n=this.starts[t];return this.starts[t]+=e,this.starts[t]===this.ends[t]&&(this.starts.splice(t,1),this.ends.splice(t,1)),this.used+=e,n}return-1}free(e,t){let n=0,r=this.starts.length;for(;n<r;){let t=n+r>>1;this.starts[t]<e?n=t+1:r=t}let i=n>0&&this.ends[n-1]===e,a=n<this.starts.length&&this.starts[n]===e+t;i&&a?(this.ends[n-1]=this.ends[n],this.starts.splice(n,1),this.ends.splice(n,1)):i?this.ends[n-1]=e+t:a?this.starts[n]=e:(this.starts.splice(n,0,e),this.ends.splice(n,0,e+t)),this.used-=t}},Qo=class{constructor({terrainData:e,rMax:t,trunk:n}){this.terrainData=e,this.rMax=t,this.trunk=n,this.tiles=[],this.byKey=new Map,this.occupied=null,this.worker=null,this.mainPlanter=null,this.jumpPlanter=null,this.inFlight=0,this.queue=new Float64Array(Io),this.queueMasks=new Uint8Array(Kn*Kn),this.queueN=0,this.queueAt=0,this.uploads=[],this.uploadAt=0,this.gl=null,this.texture=new Se,this.pool=null,this.rows=0,this.scanFrames=Fo,this.scan={x:1/0,z:1/0},this.last={x:0,z:0,t:0,speed:0},this.changed=!1,this.started=!1,this.stats={tiles:0,trees:0,poolShare:0,planted:0,planMs:0,waiting:0}}setJumpPlanter(e){this.jumpPlanter=e}prepare(e,t){if(this.gl)return;let n=e.getContext();this.gl=n,this.renderer=e,this.rows=t?jo:Ao,this.pool=new Zo(this.rows*ko),this._createTexture(),e.domElement.addEventListener(`webglcontextrestored`,()=>{this._createTexture(),this._forgetAll()}),setTimeout(()=>this._start(),0)}_createTexture(){let{gl:e,renderer:t}=this,n=e.createTexture();t.state.bindTexture(e.TEXTURE_2D,n),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32UI,ko,this.rows),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let r=t.properties.get(this.texture);r.__webglTexture=n,r.__webglInit=!0}_forgetAll(){for(let e of this.tiles)e.layers.fill(null);this.tiles.length=0,this.byKey.clear(),this.uploads.length=0,this.uploadAt=0,this.pool=new Zo(this.rows*ko),this.scanFrames=Fo,this.changed=!0}_start(){if(this.started)return;this.started=!0;let{terrainData:e,rMax:t,trunk:n}=this,r=e.hasSatellite?e.textures.satOuter.image:null;if(!r)return;let i={width:r.width,elevSize:e.outerSize,rMax:t,trunk:n};try{let t=new Worker(new URL(new URL(`far_worker-CWpwZwTG.js`,import.meta.url).href,``+import.meta.url),{type:`module`});t.onmessage=({data:e})=>this._onWorker(e),t.onerror=e=>{console.warn(`Far forest worker failed, planting on the main thread`,e.message),t.terminate(),this.worker=null,this.inFlight=0;for(let e of this.tiles)e.pending=0;this._startOnMain(r,i)};let n=r.data.slice(),a=e.outerElev.slice();t.postMessage({type:`init`,...i,cover:n,elev:a},[n.buffer,a.buffer]),this.worker=t}catch(e){console.warn(`Far forest worker unavailable, planting on the main thread`,e),this._startOnMain(r,i)}}_startOnMain(e,t){let n=or(e.data,e.width);this.mainPlanter=new cr({...t,cover:n,stride:1,elev:this.terrainData.outerElev}),this.occupied=sr(n,e.width),this.scanFrames=Fo}_onWorker(e){if(e.type===`ready`){this.occupied=e.occupied,this.scanFrames=Fo;return}this.inFlight--,this.stats.planMs+=e.ms;let t=this.byKey.get(e.key);t&&this._receive(t,e.layers),this._pump()}_receive(e,t){for(let n of t){e.pending&=~(1<<n.layer),this.stats.planted+=n.n;let t=e.layers[n.layer];if(t){t.words=n.records,t.floats=new Float32Array(n.records.buffer),t.grounds=n.grounds,t.slopes=n.slopes;continue}if(n.n===0){e.layers[n.layer]={start:0,n:0,ready:!0,words:n.records,floats:null,grounds:n.grounds,slopes:n.slopes};continue}let r=this._allocate(n.n,e,n.layer);if(r<0)continue;let i={start:r,n:n.n,ready:!1,words:n.records,floats:new Float32Array(n.records.buffer),grounds:n.grounds,slopes:n.slopes};e.layers[n.layer]=i,e.y0=Math.min(e.y0,n.y0),e.y1=Math.max(e.y1,n.y1),this.uploads.push({tile:e,layer:i})}}_allocate(e,t,n){let r=this.pool.alloc(e),i=this._score(t.d,n);for(let t=0;r<0&&t<16;t++){let t=null,n=-1,a=i;for(let e of this.tiles)for(let r=0;r<7;r++){let i=e.layers[r];if(!i||!i.n)continue;let o=this._score(e.d,r);o>a&&(t=e,n=r,a=o)}if(!t)return-1;this._dropLayer(t,n),r=this.pool.alloc(e)}return r}_score(e,t){return e+(6-t)*Ho}_dropLayer(e,t){let n=e.layers[t];n&&(n.n&&this.pool.free(n.start,n.n),n.n=0,n.ready=!1,e.layers[t]=null,this.changed=!0)}_tile(e,t,n){let r=this.byKey.get(n);return r||(r={key:n,tx:e,tz:t,x:-Y+(e+.5)*256,z:-Y+(t+.5)*256,y0:1/0,y1:-1/0,d:0,pending:0,layers:Array(7).fill(null)},this.byKey.set(n,r),this.tiles.push(r)),r}_scan(e,t,n,r,i){let{occupied:a}=this,o=Lo+Math.min(n,Ko)*Ro,s=r.farEnd+r.farFade+o,c=e=>Math.floor((e+Y)/256),l=Math.max(0,c(e-s)),u=Math.min(Kn-1,c(e+s)),d=Math.max(0,c(t-s)),f=Math.min(Kn-1,c(t+s)),p=0;for(let n=this.tiles.length-1;n>=0;n--){let a=this.tiles[n],c=a.x-e,l=a.z-t;a.d=Math.max(0,Math.sqrt(c*c+l*l)-Wo);let u=Xo(Math.max(0,a.d-o-zo),r.keepR,i),d=!1;for(let e=0;e<7;e++){let t=a.layers[e];t&&(a.d>s+zo||u*256<=nr(e)?this._dropLayer(a,e):(d=!0,a.d>Vo&&t.ready&&t.floats&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)))}!d&&!a.pending&&(this.byKey.delete(a.key),this.tiles[n]=this.tiles[this.tiles.length-1],this.tiles.pop())}for(let n=d;n<=f;n++){let c=-Y+(n+.5)*256;for(let d=l;d<=u;d++){let l=n*Kn+d;if(this.queueMasks[l]=0,!a[l])continue;let u=-Y+(d+.5)*256;if(Math.max(Math.abs(u),Math.abs(c))+128<6375)continue;let f=Math.max(0,Math.sqrt((u-e)*(u-e)+(c-t)*(c-t))-Wo);if(f>s)continue;let m=Xo(Math.max(0,f-o),r.keepR,i),h=this.byKey.get(l),g=f<Bo+o,_=0,v=1/0;for(let e=6;e>=0&&!(m*256<=nr(e));e--){if(h&&h.pending&1<<e)continue;let t=h&&h.layers[e];(!t||g&&!t.words)&&(_|=1<<e,v=Math.min(v,this._score(f,e)))}!_||p>=Io||(this.queueMasks[l]=_,this.queue[p++]=Math.floor(v+4096)*67108864+l)}}this.queue.subarray(0,p).sort(),this.queueN=p,this.queueAt=0}_next(){for(;this.queueAt<this.queueN;){let e=this.queue[this.queueAt++]%67108864,t=this.queueMasks[e];if(!t)continue;this.queueMasks[e]=0;let n=Math.floor(e/Kn),r=e-n*Kn,i=this._tile(r,n,e);i.d=Math.max(0,Math.hypot(i.x-this.last.x,i.z-this.last.z)-Wo);let a=[];for(let e=6;e>=0;e--)!(t&1<<e)||i.pending&1<<e||(i.pending|=1<<e,a.push(e));if(a.length)return{tile:i,layers:a}}return null}_pump(){if(this.worker)for(;this.inFlight<No;){let e=this._next();if(!e)return;this.inFlight++,this.worker.postMessage({type:`plant`,key:e.tile.key,tx:e.tile.tx,tz:e.tile.tz,layers:e.layers})}}_plantOnMain(){let e=performance.now();for(;performance.now()-e<Uo;){let e=this._next();if(!e)return;this._receive(e.tile,e.layers.map(t=>this.mainPlanter.plantTileLayer(e.tile.tx,e.tile.tz,t)))}}_bindForUpload(){let{gl:e,renderer:t}=this;t.state.bindTexture(e.TEXTURE_2D,t.properties.get(this.texture).__webglTexture),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4)}_uploadLayer(e,t){let{gl:n}=this,r=t.start,i=0,a=t.n;for(;a>0;){let e=r%ko,o=Math.min(a,ko-e);n.texSubImage2D(n.TEXTURE_2D,0,e,Math.floor(r/ko),o,1,n.RGBA_INTEGER,n.UNSIGNED_INT,t.words,i*4),r+=o,i+=o,a-=o}t.ready=!0,this.changed=!0,e.d>=Bo&&(t.words=null,t.floats=null,t.grounds=null,t.slopes=null)}_upload(){if(this.uploadAt>=this.uploads.length)return;this._bindForUpload();let e=Mo;for(;this.uploadAt<this.uploads.length&&e>0;){let{tile:t,layer:n}=this.uploads[this.uploadAt++];n.n&&!n.ready&&(this._uploadLayer(t,n),e-=n.n)}this.uploadAt>=this.uploads.length&&(this.uploads.length=0,this.uploadAt=0)}_plantAround(e,t){if(!this.jumpPlanter)return;let n=e=>Math.max(0,Math.min(Kn-1,Math.floor((e+Y)/256))),r=n(e+Jo),i=n(t+Jo);this._bindForUpload();for(let a=n(t-Jo);a<=i;a++)for(let i=n(e-Jo);i<=r;i++){let n=a*Kn+i,r=-Y+(i+.5)*256,o=-Y+(a+.5)*256;if(!this.occupied[n]||Math.max(Math.abs(r),Math.abs(o))+128<6375)continue;let s=this._tile(i,a,n);s.d=Math.max(0,Math.sqrt((s.x-e)**2+(s.z-t)**2)-Wo);let c=[];for(let e=6;e>=0;e--){let t=s.layers[e];t&&t.words||c.push(this.jumpPlanter.plantTileLayer(i,a,e))}let l=this.uploads.length;this._receive(s,c);for(let e=l;e<this.uploads.length;e++)this._uploadLayer(s,this.uploads[e].layer)}}update(e,t,n,r){if(!this.gl||!this.occupied)return;let i=performance.now(),a=this.last,o=Math.max(1,i-a.t)/1e3,s=Math.hypot(e-a.x,t-a.z);s>qo&&this._plantAround(e,t);let c=s/o>Ko*1.5?a.speed:s/o;a.speed+=(c-a.speed)*Math.min(1,o*4),a.x=e,a.z=t,a.t=i;let l=e-this.scan.x,u=t-this.scan.z;(l*l+u*u>=Po||++this.scanFrames>=Fo)&&(this.scan.x=e,this.scan.z=t,this.scanFrames=0,this._scan(e,t,a.speed,n,r)),this.worker?this._pump():this.mainPlanter&&this._plantOnMain(),this._upload();let d=this.stats;d.tiles=this.tiles.length,d.trees=this.pool.used,d.poolShare=+(this.pool.used/this.pool.size).toFixed(3),d.waiting=this.queueN-this.queueAt+this.inFlight}},$o=9,es=2.399963,ts=e=>({ox:0,oz:0,rise:0,droop:0,tipUp:.03,sag:.34,hang:.2,aoBase:.32,aoTip:1,snow:0,sprig:.6,...e});function ns(e,t,{count:n,radius:r,height:i,ao:a,size:o}){for(let s=0;s<n;s++){let c=.04+(s+.5)/n*.92,l=Math.sqrt(1-c*c),u=s*es+t()*.4,d=Math.cos(u),f=Math.sin(u),p=[d*l,c,f*l],m=[d*c,-l,f*c],h=o*(.86+t()*.3);Vi(e,[d*l*r-m[0]*h*.42,c*i+.12-m[1]*h*.42,f*l*r-m[2]*h*.42],m,p,h,t()<.5?0:1,a*(.85+t()*.15),.05)}}function rs(){let e=Ci(8101),t=new Ti($o);ns(t,e,{count:14,radius:.44,height:.48,ao:.6,size:.42}),ns(t,e,{count:34,radius:.9,height:.76,ao:.92,size:.46});for(let n=0;n<3;n++){let r=n*es+e();qi(t,ts({y:.8-e()*.1,ox:Math.cos(r)*.08,oz:Math.sin(r)*.08,dx:Math.cos(r),dz:Math.sin(r),len:.62,w:.46,snow:.05,droop:.2}),e)}return t.build()}function is(){let e=Ci(8209),t=new Ti($o);Ei(t,[0,-.1,0],[0,1.66,0],{r0:.04,r1:.006,sides:4,type:0,ao:.5});let n=e()*Math.PI*2;for(let r=0;r<6;r++){let i=r/5;n+=es;let a=i>.7?4:5;for(let r=0;r<a;r++){let o=n+r/a*Math.PI*2+(e()-.5)*.5,s=Math.cos(o),c=Math.sin(o),l=.22+e()*.1,u=Math.hypot(1,l);Vi(t,[s*.02,.14+i*1.32,c*.02],[s/u,-l/u,c/u],[-.25*s,1,-.25*c],(.66-i*.42)*(.88+e()*.26),e()<.5?0:1,.8+i*.2,.2)}}return Vi(t,[0,1.3,0],[0,1,0],[1,0,.3],.46,1,1,0),t.build()}function as(){let e=Ci(8317),t=new Ti($o);Ei(t,[-2.6,.12,0],[.2,.13,.05],{r0:.27,r1:.21,sides:10,type:Si,ao:.62}),Ei(t,[.2,.13,.05],[2.6,.07,-.03],{r0:.21,r1:.15,sides:10,type:Si,ao:.62,cap:!0}),Ei(t,[-2.59,.12,0],[-2.61,.12,0],{r0:.27,r1:.27,sides:10,type:Si,ao:.62,cap:!0});for(let n=0;n<4;n++){let r=-1.9+n*1.2+e()*.4,i=n%2?1:-1,a=.32+e()*.42;Ei(t,[r,.2,i*.16],[r+a*.45,.28+e()*.2,i*(.2+a)],{r0:.045,r1:.012,sides:3,type:Si,ao:.55})}return qi(t,ts({y:.38,ox:-2.3,dx:1,dz:0,len:4.5,w:.62,snow:.075,rise:-.15}),e),t.build()}function os(){let e=Ci(8423),t=new Ti($o);Ei(t,[0,-.22,0],[.03,.46,.02],{r0:.42,r1:.29,sides:8,type:0,ao:.5,cap:!0});for(let n=0;n<5;n++){let r=n/5*Math.PI*2+e()*.5,i=Math.cos(r),a=Math.sin(r);Ei(t,[i*.26,.1,a*.26],[i*(.62+e()*.26),-.14,a*(.62+e()*.26)],{r0:.11,r1:.03,sides:4,type:0,ao:.46})}return qi(t,ts({y:.49,ox:-.22,dx:1,dz:.1,len:.46,w:.46,snow:.05}),e),t.build()}function ss(){let e=Ci(8527),t=new Ti($o);for(let n=0;n<9;n++){let n=(e()-.5)*2.2,r=(e()-.5)*2.2,i=e()*Math.PI*2,a=.16+e()*e()*.52;Ei(t,[n,.02,r],[n+Math.cos(i)*a,.015+e()*.04,r+Math.sin(i)*a],{r0:.012+e()*.014,r1:.005,sides:3,type:Si,ao:.86+e()*.14})}for(let n=0;n<4;n++){let n=(e()-.5)*2,r=(e()-.5)*2,i=e()*Math.PI*2,a=Math.cos(i)*.05,o=Math.sin(i)*.05,s=[n+a,.05,r+o];Ei(t,[n,.04,r],s,{r0:.01,r1:.03,sides:4,type:0,ao:.82}),Ei(t,s,[n+a*2.6,.05,r+o*2.6],{r0:.03,r1:.004,sides:4,type:0,ao:.9})}return t.build()}function cs(){return[rs(),is(),as(),os(),ss()]}var ls=32,us=3,ds=16,fs=.995,ps=18,ms=[100,95,135,110,72],hs=[1.5,1.8,3.2,1,1.9],gs=[900,700,260,240,1100],_s=class{constructor(e,t,n,r){this.capacity=n,this.triangles=e.index.count/3,this.matrixSlots=[],this.instSlots=[];for(let e=0;e<us;e++){let e=new ht(new Float32Array(n*16),16),t=new ht(new Float32Array(n*3),3);e.setUsage(Ae),t.setUsage(Ae),this.matrixSlots.push(e),this.instSlots.push(t)}this.slot=0,this.n=0,this.geometry=e,this.mesh=new ct(e,t,n),this.mesh.instanceMatrix=this.matrixSlots[0],e.setAttribute(`aInst`,this.instSlots[0]),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,r.add(this.mesh)}begin(){this.n=0;let e=(this.slot+1)%us;this.m=this.matrixSlots[e].array,this.a=this.instSlots[e].array}push(e,t,n,r,i,a,o,s){if(this.n>=this.capacity)return;let c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),d=Math.sin(a),f=this.n*16,p=this.m;p[f]=c*u*i,p[f+1]=d*i,p[f+2]=-l*u*i,p[f+3]=0,p[f+4]=-c*d*i,p[f+5]=u*i,p[f+6]=l*d*i,p[f+7]=0,p[f+8]=l*i,p[f+9]=0,p[f+10]=c*i,p[f+11]=0,p[f+12]=e,p[f+13]=t,p[f+14]=n,p[f+15]=1;let m=this.n*3;this.a[m]=o,this.a[m+1]=s,this.a[m+2]=0,this.n++}end(){this.slot=(this.slot+1)%us;let e=this.matrixSlots[this.slot],t=this.instSlots[this.slot];return this.n>0&&(e.clearUpdateRanges(),e.addUpdateRange(0,this.n*16),e.needsUpdate=!0,t.clearUpdateRanges(),t.addUpdateRange(0,this.n*3),t.needsUpdate=!0),this.mesh.instanceMatrix=e,this.geometry.attributes.aInst=t,this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n*this.triangles}};function vs({records:e,material:t,coreHalf:n}){let r=new xt,i={total:e.count,drawn:0,triangles:0},a=cs().map((e,n)=>new _s(e,t,gs[n],r)),o=Math.ceil(2*n/ls),s=e=>Math.max(0,Math.min(o-1,Math.floor((e+n)/ls))),c=new Int32Array(o*o+1),l=new Int32Array(e.count);for(let t=0;t<e.count;t++){let n=t*7;l[t]=s(e.data[n+2])*o+s(e.data[n]),c[l[t]+1]++}for(let e=1;e<c.length;e++)c[e]+=c[e-1];let u=c.slice(),d=new Float32Array(e.data.length),f=new Uint8Array(e.count);for(let t=0;t<e.count;t++){let n=u[l[t]]++;d.set(e.data.subarray(t*7,(t+1)*7),n*7),f[n]=e.types[t]}let p=Math.max(...ms),m=new Ht,h=new pt,g=new C,_={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},v=!1;function y(e,t,n,r){m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),h.setFromProjectionMatrix(m);for(let e of a)e.begin();let l=s(t-p),u=s(t+p),_=s(r-p),v=s(r+p);for(let e=_;e<=v;e++)for(let i=l;i<=u;i++){let s=c[e*o+i+1];for(let l=c[e*o+i];l<s;l++){let e=l*7,i=f[l],o=d[e]-t,s=d[e+1]-n,c=d[e+2]-r,u=ms[i],p=o*o+s*s+c*c;if(p>u*u||(g.center.set(d[e],d[e+1],d[e+2]),g.radius=hs[i]*d[e+4]+6,!h.intersectsSphere(g)))continue;let m=Math.min(1,(u-Math.sqrt(p))/ps);a[i].push(d[e],d[e+1],d[e+2],d[e+3],d[e+4],d[e+5],d[e+6],Math.max(m,.001))}}let y=0,b=0;for(let e of a)b+=e.end(),y+=e.n;i.drawn=y,i.triangles=b}function b(e){let t=ne();if(r.visible=!t,t){v=!0;return}let n=e.matrixWorld.elements,i=n[12],a=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=i-_.x,d=a-_.y,f=o-_.z;u*u+d*d+f*f<ds&&s*_.fx+c*_.fy+l*_.fz>fs&&!v||(v=!1,Object.assign(_,{x:i,y:a,z:o,fx:s,fy:c,fz:l}),y(e,i,a,o))}return{group:r,stats:i,update:b}}var ys=2.72,bs=.54,xs=K.plainStructures?.stopRangeM??[7,15],Ss=K.plainStructures?.stopRangeM??[7,16],Cs=36,ws=.24,Ts=.62,Es=1.6,Ds=1.8,Os=2.6,ks=.16,As=3.2,js=.6,Ms=.65,Ns=5,Ps=2.75,Fs=.8,Is=5.5,Ls=11,Rs=8,zs=2,Bs=4,{clamp:Vs}=Nt,Hs=e=>e*e*(3-2*e),Us=(e,t,n)=>Hs(Vs((e-t)/(n-t),0,1)),Ws=(e,t)=>(e%t+t)%t,Gs=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ks=(e,t)=>Math.atan2(e,-t);function qs(e){let t=new be(e.map(e=>new z(e.x,0,e.z)),!1,`centripetal`),n=t.getSpacedPoints(Math.max(16,Math.ceil(t.getLength()/1.5))),r=t.getLength()/(n.length-1);return{points:n,step:r,length:r*(n.length-1)}}function Js(e,t,n){let r=Vs(t/e.step,0,e.points.length-1.001),i=Math.floor(r),a=e.points[i],o=e.points[i+1],s=r-i;return n.x=a.x+(o.x-a.x)*s,n.z=a.z+(o.z-a.z)*s,n.yaw=Ks(o.x-a.x,o.z-a.z),n}function Ys(e,t,n){let r=n.x-t.x,i=n.z-t.z,a=Vs(((e.x-t.x)*r+(e.z-t.z)*i)/Math.max(1e-6,r*r+i*i),0,1);return Math.hypot(e.x-(t.x+r*a),e.z-(t.z+i*a))}function Xs(e,t,n){let{exit:r}=e,i=Math.sin(r.yaw),a=-Math.cos(r.yaw),o=[{x:n.x,z:n.z},{x:t.p.x+t.dir.x*t.length*.5,z:t.p.z+t.dir.y*t.length*.5},t.end];if(Math.hypot(r.x-t.end.x,r.z-t.end.z)>26){o.push({x:t.end.x+t.dir.x*7,z:t.end.z+t.dir.y*7});let e=As+Math.max(t.rise,1)/Ts+5;Ys(t.p,t.end,r)<e&&o.push({x:t.p.x-t.f.x*(e+7),z:t.p.z-t.f.y*(e+7)}),o.push({x:r.x-i*10,z:r.z-a*10})}return o.push({x:r.x,z:r.z}),o}function Zs({terrainData:e,resort:t,colliders:n}){let r=(t,n,r)=>{let i=new z,a=n,o=1/0;for(let s=n;s<=r;s+=.5){t.loop.at(s,i);let n=i.y-ys-bs-e.sampleHeight(i.x,i.z);n<o&&(o=n,a=s)}return a},i=(t,n,r)=>{for(let i=1;i<=Cs;i+=.5)if(r-ws*i<=e.sampleHeight(t.x+n.x*i,t.z+n.y*i))return i;return Cs},a=(e,t,r,a,o,s)=>{let c=n.filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<50),l=null,u=1/0;for(let n of[0,.4,-.4,.8,-.8]){let d=Math.cos(n),f=Math.sin(n),p=new ke(r.x*d-r.y*f,r.x*f+r.y*d);if((o?1:-1)*p.dot(t)>.5)continue;let m=i(e,p,a),h=0;for(let t=1.5;t<=m+8;t+=1.5){let n=e.x+p.x*t,r=e.z+p.y*t;c.some(e=>Math.hypot(e.x-n,e.z-r)<e.r+1.3)&&h++}let g=s?new ke(s.x-e.x,s.z-e.z).normalize().dot(p):1,_=m+h*30+Math.abs(n)*1.5+(1-g)*5;_<u&&(u=_,l={dir:p,length:m})}return l},o=(t,n,r,i)=>{let o=t.loop.at(n,new z),s=t.loop.at(n+1.2,new z),c=new ke(s.x-o.x,s.z-o.z).normalize(),l=new ke(-c.y,c.x),u=l.x*(o.x-r.x)+l.y*(o.z-r.z)>=0?1:-1,d=l.clone().multiplyScalar(u),f=o.y-ys-bs,p=f-e.sampleHeight(o.x,o.z),{dir:m,length:h}=a(o,c,d,f,i,i?t.exit:null),g=new ke(-m.y,m.x),_={x:o.x+m.x*h,z:o.z+m.y*h},v=t.seats===1?0:-t.seats*.29+.29;return{s:n,p:o,f:c,dir:m,across:g,outward:d,end:_,length:h,rise:p,deckY:f,stand:{x:o.x+l.x*v+c.x*.12,z:o.z+l.y*v+c.y*.12}}},s=new Map;for(let e of t.lifts){let t=e.loop.upLength;s.set(e,{board:o(e,r(e,xs[0],xs[1]),e.base,!1),unload:o(e,r(e,t-Ss[1],t-Ss[0]),e.top,!0)})}return s}function Qs(e){let t=[];for(let[n,{board:r,unload:i}]of e){for(let e of[r,i])t.push({x:e.p.x,z:e.p.z,kx:e.dir.x,kz:e.dir.y,from:-4.2,to:e.length+Rs,half:4.2});let{points:e}=qs(Xs(n,i,i.stand));for(let n=0;n+Bs<e.length;n+=Bs){let r=e[n],i=e[n+Bs],a=Math.hypot(i.x-r.x,i.z-r.z);a<.001||t.push({x:r.x,z:r.z,kx:(i.x-r.x)/a,kz:(i.z-r.z)/a,from:0,to:a,half:zs})}}return t}function $s({terrainData:e,resort:t,physics:n,colliders:r,markWorldOpaque:i}){let a=i(new de({color:new H(1.62,1.67,1.76),roughness:.84,metalness:0,normalMap:e.textures.snowNormal,normalScale:new ke(.3,.3)})),o=e=>{let{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,deckY:u,stand:d}=e,f=0,p=(e,t)=>{let r=e-n.x,o=t-n.z,s=r*i.x+o*i.y,l=r*a.x+o*a.y,d=s<=-1?0:s>=1?s:(s+1)*(s+1)/4,p=s<-4.2?-4.2-s:s>c?s-c:0,m=Math.max(0,Math.abs(l)-As);f=Math.sqrt(p*p+m*m);let h=f<Es?f*f/(2*Es):f-Es/2,g=ks*Us(f,.8,3.2)*Math.sin(e*.53+t*.21)*Math.cos(t*.47-e*.17);return u-ws*d-Ts*h+g};return{s:t,p:n,f:r,dir:i,across:a,outward:o,end:s,length:c,rise:l,profile:p,height:(e,t,n)=>{let r=p(e,t),i=Math.max(.04,Ds*Us(f,0,Os)),a=r-n;if(a<=-i)return n;if(a>=i)return r;let o=(i-Math.abs(a))/i;return Math.max(n,r)+o*o*i/4},stand:d,yaw:Ks(r.x,r.y)}},s=t=>{let n=Math.max(t.rise,1)/Ts+Es/2+Ds+1,r=-4.2-n,i=t.length+n,o=As+n,s=Math.ceil((i-r)/.9),c=Math.ceil(2*o/.9),l=[],u=[],d=[],f=[];for(let n=0;n<=c;n++){let a=-o+2*o*n/c;for(let n=0;n<=s;n++){let o=r+(i-r)*n/s,c=t.p.x+t.dir.x*o+t.across.x*a,d=t.p.z+t.dir.y*o+t.across.y*a,p=e.sampleHeight(c,d),m=t.height(c,d,p),h=1-Us(m-p,.015,.14);l.push(c,m+.03-h*.4,d),u.push(c/3.5,d/3.5);let g=.55,_=t.height(c+g,d,e.sampleHeight(c+g,d))-t.height(c-g,d,e.sampleHeight(c-g,d)),v=t.height(c,d+g,e.sampleHeight(c,d+g))-t.height(c,d-g,e.sampleHeight(c,d-g)),y=1/Math.hypot(_,2*g,v);f.push(-_*y,2*g*y,-v*y)}}for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*(s+1)+t,r=n+1,i=n+s+1,a=i+1;d.push(n,i,r,r,i,a)}let p=new B;p.setAttribute(`position`,new U(l,3)),p.setAttribute(`uv`,new U(u,2)),p.setIndex(d),p.computeVertexNormals(),p.attributes.normal.getY(Math.floor((c+1)*(s+1)*.5))<0&&p.setIndex(d.slice().reverse()),p.setAttribute(`normal`,new U(f,3));let m=new Le(p,a);return m.receiveShadow=!0,m},c=t.liftPlan||Zs({terrainData:e,resort:t,colliders:r}),l=new Map;for(let e of t.lifts){let n=c.get(e),r=o(n.board),i=o(n.unload);t.group.add(s(r),s(i)),i.route=t=>Xs(e,i,t),e.rideFrom=r.s,e.rideTo=i.s,l.set(e,{board:r,unload:i})}t.liftSites=l;let u=null,d=(t,n)=>{let r=e.sampleHeight(t,n);return u&&(r=u.board.height(t,n,r),r=u.unload.height(t,n,r)),r},f=(e,t,r,i,a)=>{let o=n.state,s=d(e,t),c=.6,l=(d(e+c,t)-d(e-c,t))/(2*c),u=(d(e,t+c)-d(e,t-c))/(2*c);o.x=e,o.y=s,o.z=t,o.terrainY=s,o.yaw=r,o.vx=Math.sin(r)*i,o.vy=0,o.vz=-Math.cos(r)*i,o.speed=i,o.grounded=!0,o.crouch=a,o.edgeAngle=0,o.edgeDeg=0,o.sprayRate=0,o.slopeDeg=Nt.radToDeg(Math.atan(Math.hypot(l,u))),o.normal.set(-l*.6,1,-u*.6).normalize(),n._smoothNormal.copy(o.normal),n._updateGroundedQuaternion()},p=(e,t)=>Ws(t*(e.loop.length/e.chairCount)+e.phase,e.loop.length),m=new z,h=new z,g=e=>{let t=e.lift,n=p(t,e.chair);t.loop.at(n,m),t.loop.at(n+1.2,h);let r=Math.hypot(h.x-m.x,h.z-m.z)||1,i=(h.x-m.x)/r,a=(h.z-m.z)/r,o=t.seats===1?0:-t.seats*.29+.29;return{x:m.x-a*o+i*.12,z:m.z+i*o+a*.12,yaw:Ks(i,a)}},_=(e,t)=>{let r=n.state,i={x:r.x,z:r.z},a=[i];return Ys(e.base,i,t.end)<6.5&&a.push({x:e.base.x+t.outward.x*11,z:e.base.z+t.outward.y*11}),Math.hypot(i.x-t.end.x,i.z-t.end.z)>3&&a.push(t.end),a.push(t.stand),qs(a)},v=(e,t)=>qs(Xs(e,t,n.state)),y={x:0,z:0,yaw:0};return{surfaceHeight:d,begin(e){let r=e.speed,i=t.startRide(e),a=e.speed;e.speed=r,e.playerChair=-1,u=l.get(e);let o=_(e,u.board);return Object.assign(i,{phase:`approach`,label:`Подъезжаем к посадке`,stand:1,time:null,t:0,chair:-1,normalSpeed:r,fullSpeed:a,path:o,travelled:0,approachTime:Vs(o.length/7,1.4,3.6),yaw:n.state.yaw,head:0,camYaw:0,prevGap:1/0,v:0,vMax:0,done:!1})},end(e){t.endRide(e),u=null},update(e,t){e.time===null&&(e.time=t);let r=Vs(t-e.time,0,.1);e.time=t;let{lift:i}=e,a=l.get(i);if(e.phase===`approach`){e.t+=r;let t=Vs(e.t/e.approachTime,0,1),n=Hs(t)*e.path.length,o=r>0?(n-e.travelled)/r:0;e.travelled=n,Js(e.path,n,y);let s=Us(t,.62,1),c=y.yaw+Gs(a.board.yaw-y.yaw)*s;if(e.yaw+=Gs(c-e.yaw)*Math.min(1,r*8),f(y.x,y.z,e.yaw,o,.15),t>=1){let t=-1,n=1/0;for(let e=0;e<i.chairCount;e++){let r=Ws(a.board.s-p(i,e),i.loop.length);r>=Ns&&r<n&&(n=r,t=e)}e.chair=t,e.prevGap=n,i.playerChair=t,e.phase=`wait`,e.label=`Кресло подходит`}}else if(e.phase===`wait`){let t=Ws(a.board.s-p(i,e.chair),i.loop.length),o=t<.05||t>e.prevGap+1;e.prevGap=t,i.speed=Vs(t*1.5,e.normalSpeed,14),e.head=Math.min(1,e.head+r*2.6);let s=e.head*Us(t,1.6,4.4);e.yaw=a.board.yaw,e.camYaw=s*Ps,n.lookYawOff=0,n.lookPitchOff=-.08+s*.2,f(a.board.stand.x,a.board.stand.z,e.yaw,0,.15+.5*(1-Us(t,.2,2.6))),o&&(i.speed=e.normalSpeed,e.phase=`sit`,e.label=`Садимся`,e.t=0)}else if(e.phase===`sit`){e.t+=r;let t=Vs(e.t/js,0,1);e.stand=1-Hs(t),e.camYaw*=Math.max(0,1-r*9),n.lookPitchOff+=(-.08-n.lookPitchOff)*Math.min(1,r*9);let a=g(e);f(a.x,a.z,a.yaw,e.normalSpeed,.65+.2*t),t>=1&&(e.camYaw=0,e.phase=`ride`,e.label=`${Math.round(i.baseElev)} → ${Math.round(i.topElev)} м · Пробел — сразу наверх`)}else if(e.phase===`ride`){let t=p(i,e.chair);i.speed=Math.max(e.normalSpeed,Math.min(e.fullSpeed,e.normalSpeed+Fs*Math.max(0,t-a.board.s),e.normalSpeed+Fs*Math.max(0,a.unload.s-t))),t>=a.unload.s&&t<i.loop.upLength&&(i.speed=e.normalSpeed,e.phase=`rise`,e.label=`Выход с кресла`,e.t=0)}else if(e.phase===`rise`){e.t+=r;let t=Vs(e.t/Ms,0,1);e.stand=Hs(t);let n=g(e);f(n.x,n.z,n.yaw,e.normalSpeed,.65-.45*t),e.yaw=n.yaw,t>=1&&(e.stand=1,e.path=v(i,a.unload),e.travelled=0,e.v=e.normalSpeed,e.vMax=Vs(e.path.length/4.2,7,20),e.phase=`descend`)}else if(e.phase===`descend`){let t=e.path.length-e.travelled,n=Math.min(e.vMax,Ls+t*.5);e.v=Math.min(n,e.v+Is*r),e.travelled+=e.v*r,Js(e.path,e.travelled,y),e.yaw+=Gs(y.yaw-e.yaw)*Math.min(1,r*7),f(y.x,y.z,e.yaw,e.v,.2),e.travelled>=e.path.length&&(e.done=!0)}}}}function ec(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new B,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=tc(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=tc(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function tc(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new F(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var nc=new z;function rc(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;nc.copy(t),nc[r]=0,nc.normalize();let l=.5*o/(o+s),u=1-nc.angleTo(e)/c;return Math.sign(nc[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ic=class extends D{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new z,s=new z,c=new z(e,t,n).divideScalar(2).subScalar(i),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new z,m=.5/r;for(let r=0,a=0;r<l.length;r+=3,a+=2)switch(o.fromArray(l,r),s.copy(o),s.x-=Math.sign(s.x)*m,s.y-=Math.sign(s.y)*m,s.z-=Math.sign(s.z)*m,s.normalize(),l[r+0]=c.x*Math.sign(o.x)+s.x*i,l[r+1]=c.y*Math.sign(o.y)+s.y*i,l[r+2]=c.z*Math.sign(o.z)+s.z*i,u[r+0]=s.x,u[r+1]=s.y,u[r+2]=s.z,Math.floor(r/f)){case 0:p.set(1,0,0),d[a+0]=rc(p,s,`z`,`y`,i,n),d[a+1]=1-rc(p,s,`y`,`z`,i,t);break;case 1:p.set(-1,0,0),d[a+0]=1-rc(p,s,`z`,`y`,i,n),d[a+1]=1-rc(p,s,`y`,`z`,i,t);break;case 2:p.set(0,1,0),d[a+0]=1-rc(p,s,`x`,`z`,i,e),d[a+1]=rc(p,s,`z`,`x`,i,n);break;case 3:p.set(0,-1,0),d[a+0]=1-rc(p,s,`x`,`z`,i,e),d[a+1]=1-rc(p,s,`z`,`x`,i,n);break;case 4:p.set(0,0,1),d[a+0]=1-rc(p,s,`x`,`y`,i,e),d[a+1]=1-rc(p,s,`y`,`x`,i,t);break;case 5:p.set(0,0,-1),d[a+0]=rc(p,s,`x`,`y`,i,e),d[a+1]=1-rc(p,s,`y`,`x`,i,t)}}},ac=4,oc=3.05,sc=.55,cc=1.62,lc=3.7,uc=2.2,dc=1.05,fc=1.02,pc=1.15,mc=3.4,hc=3.7,gc=.75,_c=.25,vc=5.2,yc=3.3,bc=[{x:-21,w:11.1,columns:[-3.7,0,3.7]},{x:0,w:14.8,columns:[-5.6,-1.9,1.9,5.6]},{x:21,w:11.1,columns:[-3.7,0,3.7]}],xc=16184298,Sc=14867144,Cc=6175266,wc=2240575,Tc=9395248,Ec=3113561,Dc=12033150,Oc=new H(.22,1.05,.6),kc=new H(1.8,1.55,1.22),Ac=new H(2.1,2,1.85);function jc(e,t,n,r,i,a=0){for(let o=a;o<ac;o++)o>=i?Nc(e,t,o,n,r):Mc(e,t,e.plinthTop+cc+o*oc,n,r)}function Mc(e,t,n,r,i){let{box:a,PBR:o}=e.kit,{L0:s,L1:c}=e,l=i?1.9:1.3,u=[o.glass[0],o.glass[1],e.glow()];s.flat.push(a(l+.22,1.74,.07,t,n,r+.03,Cc,o.paint)),s.flat.push(a(l,1.52,.05,t,n,r+.07,wc,u)),s.flat.push(a(.06,1.52,.05,t,n,r+.1,Cc,o.paint)),s.flat.push(a(l+.42,.07,.24,t,n-.9,r+.11,Sc,o.paint)),c.flat.push(a(l+.16,1.66,.06,t,n,r+.04,4602159,u))}function Nc(e,t,n,r,i){let{box:a,PBR:o,SNOW:s}=e.kit,{L0:c,L1:l}=e,u=e.plinthTop+n*oc+.04,d=i?3.05:2.75,f=r+dc,p=r+dc/2,m=u+fc,h=[o.glass[0],o.glass[1],e.glow()];c.flat.push(a(1.1,2.26,.07,t-.42,u+1.13,r+.03,Cc,o.paint)),c.flat.push(a(.9,2.08,.05,t-.42,u+1.12,r+.07,wc,h)),c.flat.push(a(.92,1.46,.07,t+.62,u+1.42,r+.03,Cc,o.paint)),c.flat.push(a(.74,1.28,.05,t+.62,u+1.42,r+.07,wc,h)),c.flat.push(a(d,.13,1.1,t,u-.07,p,Sc,o.paint)),c.flat.push(a(d-.12,.09,.9500000000000001,t,u+.045,p,s,o.snow)),c.flat.push(a(d,.07,.08,t,m,f,Tc,o.fabric)),c.flat.push(a(d,.05,.06,t,u+.14,f,Tc,o.fabric)),c.flat.push(a(d-.1,.04,.09,t,m+.06,f,s,o.snow));for(let e of[-1,1]){let n=t+e*(d-.06)/2;c.flat.push(a(.07,fc,.07,n,u+fc/2,f,Tc,o.fabric)),c.flat.push(a(.06,.06,dc,n,m,p,Tc,o.fabric))}let g=i?11:9;for(let e=1;e<g;e++)c.flat.push(a(.045,.88,.035,t-d/2+e*d/g,u+fc/2+.07,f,Tc,o.fabric));l.flat.push(a(d,.13,dc,t,u-.07,p,Sc,o.fabric)),l.flat.push(a(d,fc,.05,t,u+fc/2,f,Tc,o.fabric)),l.flat.push(a(1.7,2.1,.05,t,u+1.1,r+.04,4602159,h))}function Pc(e,t,n){let{box:r,PBR:i}=e.kit;for(let a=1;a<=ac;a++)e.L0.flat.push(r(t,.09,.08,0,e.plinthTop+a*oc-.03,n+.04,Sc,i.paint));e.L0.flat.push(r(t+.12,.14,.16,0,e.plinthTop+.06,n+.06,Sc,i.paint))}function Fc(e,t,n){for(let r=-e.w/2+uc;r<=e.w/2-uc+.01;r+=lc){if(n&&bc.some(e=>Math.abs(r-e.x)<e.w/2+1))continue;let i=Math.round((r+e.w/2)/lc);jc(e,r,t,!1,i%2?1:ac)}}function Ic(e){let{box:t,tbox:n,flatOf:r,PBR:i}=e.kit,{L0:a,L1:o,L2:s,w:c,d:l,plinthTop:u,wallTop:d,rng:f}=e,p=(u+d)/2;a.concrete.push(n(`concrete`,c+.3,u,l+.3,0,u/2,0,kc,0,0,0,f()*2,f())),a.flat.push(t(c,d-u,l,0,p,0,xc,i.paint)),o.flat.push(t(c+.2,u,l+.2,0,u/2,0,r(`concrete`,kc),i.fabric)),o.flat.push(t(c,d-u,l,0,p,0,xc,i.fabric)),s.flat.push(t(c+.2,u,l+.2,0,u/2,0,Dc,i.fabric)),s.flat.push(t(c,d-u,l,0,p,0,xc,i.fabric));for(let e of[-1,1])for(let n=0;n<ac;n++)s.flat.push(t(c-2.4,1.25,.06,0,u+cc+n*oc,e*(l/2+.04),5660779,i.fabric));for(let n of[-1,1]){let r=n*(c/2+.03);for(let e=1;e<=ac;e++)a.flat.push(t(.08,.09,l,n*(c/2+.04),u+e*oc-.03,0,Sc,i.paint));for(let e of[-1,1])a.flat.push(t(.1,d-u,.34,n*(c/2+.04),p,e*(l/2-.15),Sc,i.paint));for(let s=0;s<ac;s++)for(let c of[-4.4,0,4.4]){let l=u+cc+s*oc;a.flat.push(t(.07,1.72,1.5,r,l,c,Cc,i.paint)),a.flat.push(t(.05,1.5,1.26,r+n*.035,l,c,wc,[i.glass[0],i.glass[1],e.glow()])),o.flat.push(t(.06,1.6,1.4,r,l,c,4602159,[i.glass[0],i.glass[1],e.glow()]))}}}function Lc(e){let{box:t,tbox:n,surf:r,cyl:i,snowSlab:a,roofPrism:o,PBR:s,SNOW:c}=e.kit,{L0:l,L1:u,L2:d,w:f,d:p,wallTop:m,rng:h}=e,g=p/2+gc,_=f/2+gc,v=Math.atan2(hc,g),y=Math.hypot(g,hc);for(let e of[-1,1]){l.iron.push(n(`iron`,_*2,.1,y,0,m+hc/2,e*g/2,Oc,e*v,0,0,h()*2));let i=a(_*2-.5,y*.62,.3,h);i.rotateX(e*v);let o=y*.1;i.translate(0,m+hc/2+Math.cos(v)*.1+Math.sin(v)*o,e*(g/2+Math.sin(v)*.1-Math.cos(v)*o)),l.flat.push(r(i,c,s.snow)),u.flat.push(t(_*2-.6,.07,y*.58,0,m+hc/2+.22,e*(g/2-.2),c,s.snow,e*v)),l.flat.push(t(_*2+.08,.32,.1,0,m-.08,e*g,Ec,s.paint)),l.flat.push(t(_*2,.05,g-p/2,0,m-.2,e*(p/2+(g-p/2)/2),Sc,s.paint))}l.flat.push(t(_*2-.2,.16,.42,0,m+hc+.06,0,Ec,s.paint)),u.flat.push(o(g,_,3.75,m,Ec,s.paint)),d.flat.push(o(g,_,hc,m,Ec,s.fabric));for(let e of[-27,-10.5,10.5,27]){let n=m+hc*.72;l.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,Dc,s.fabric)),l.flat.push(t(1.04,.1,.76,e,n+1.84,-2.1,3881530,s.dark)),l.flat.push(i(.4,.5,.2,e,n+1.98,-2.1,c,s.snow,`y`,8)),u.flat.push(t(.9,2.1,.62,e,n+.75,-2.1,Dc,s.fabric))}for(let t of[-1,1]){let n=t*(f/2+.01),i=()=>r(t>0?e.kit.triGeo([n,m,-p/2],[n,m+hc*.96,0],[n,m,p/2]):e.kit.triGeo([n,m,-p/2],[n,m,p/2],[n,m+hc*.96,0]),xc,s.paint);l.flat.push(i()),u.flat.push(i())}}function Rc(e,t){let{box:n,bar:r,surf:i,triGeo:a,snowSlab:o,roofPrism:s,PBR:c,SNOW:l,V:u}=e.kit,{L0:d,L1:f,d:p,plinthTop:m,wallTop:h,rng:g}=e,_=(m+h)/2,v=p/2+pc,y=h+.05,b=t.w/2+.45,x=()=>{let e=s(b,4.75/2,mc,y,Ec,c.paint);return e.rotateY(Math.PI/2),e.translate(t.x,0,p/2+-2.45/2+.25),e};d.flat.push(x()),f.flat.push(x()),d.flat.push(n(t.w,h-m,pc,t.x,_,p/2+pc/2,xc,c.paint)),f.flat.push(n(t.w,h-m,pc,t.x,_,p/2+pc/2,xc,c.fabric));let S=v+_c+.02,C=mc*((t.w/2+.2)/b)-.08,[w,T,E]=[[t.x-t.w/2-.2,y,S],[t.x+t.w/2+.2,y,S],[t.x,y+C,S]];d.flat.push(i(a(w,T,E),xc,c.paint)),f.flat.push(i(a(w,T,E),xc,c.fabric));let D=Math.atan2(mc,b),O=Math.hypot(b,mc);for(let e of[-1,1]){d.flat.push(r(u(t.x+e*b,y-.04,S+.1),u(t.x,y+mc,S+.1),.13,Ec,c.paint,5));let n=o(4.25,O*.8,.24,g);n.rotateX(e*D),n.rotateY(Math.PI/2),n.translate(t.x+e*b/2,y+mc/2+.1,p/2+-2.45/2+.25),d.flat.push(i(n,l,c.snow))}let k=t.x===0;for(let n of t.columns)jc(e,t.x+n,v,k,1,+!!k);d.flat.push(n(t.w+.1,.09,.08,t.x,h-.28,v+.04,Sc,c.paint));for(let e=1;e<ac;e++)d.flat.push(n(t.w,.08,.07,t.x,m+e*oc-.03,v+.04,Sc,c.paint));for(let e of[-1,1])d.flat.push(n(.34,h-m,.1,t.x+e*(t.w-.3)/2,_,v+.05,Sc,c.paint));if(k&&e.signUv){let n=()=>e.kit.atlasQuad(4.2,2.1,e.signUv,t.x,y+1.12,S+.05);d.atlas.push(n()),f.atlas.push(n())}else k||(d.flat.push(n(1.7,.86,.07,t.x,y+1.05,S+.03,Cc,c.paint)),d.flat.push(n(1.5,.68,.05,t.x,y+1.05,S+.07,wc,[c.glass[0],c.glass[1],.5])))}function zc(e){let{box:t,cyl:n,ball:r,bar:i,tbox:a,surf:o,triGeo:s,roofPrism:c,snowSlab:l,atlasQuad:u,PBR:d,SNOW:f,V:p}=e.kit,{L0:m,L1:h,d:g,plinthTop:_,rng:v}=e,y=g/2+pc,b=g/2+vc,x=_+.1,S=_+yc;m.concrete.push(a(`concrete`,12.3,x,b-y+.2,0,x/2,(b+y)/2,kc,0,0,0,v(),v())),h.flat.push(t(12.3,x,b-y,0,x/2,(b+y)/2,Dc,d.fabric));for(let e of[-3.9,0,3.9]){let n=e===0?2.5:1.9;m.flat.push(t(n+.26,2.72,.09,e,x+1.36,y+.05,6961954,d.paint)),m.flat.push(t(n,2.48,.05,e,x+1.3,y+.11,wc,[d.glass[0],d.glass[1],.9])),e===0&&m.flat.push(t(.07,2.48,.07,e,x+1.3,y+.15,6961954,d.paint))}h.flat.push(t(9.6,2.5,.06,0,x+1.3,y+.05,4602159,[d.glass[0],d.glass[1],.9]));let C=b-.55;for(let e of[-5.4,-2.1,2.1,5.4])m.flat.push(n(.2,.25,3,e,x+3/2,C,xc,d.paint,`y`,12)),m.flat.push(t(.68,.16,.68,e,x+.08,C,Sc,d.paint)),m.flat.push(t(.64,.14,.64,e,S-.28,C,Sc,d.paint)),h.flat.push(t(.42,3.0999999999999996,.42,e,x+3.0999999999999996/2,C,xc,d.fabric));for(let e of[-3.75,3.75])m.flat.push(n(.015,.015,.34,e,S-.42,C,2369324,d.dark,`y`,5)),m.flat.push(r(.14,e,S-.66,C,16773577,[.3,0,1.1],1,1.15,1,8,6));m.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,Sc,d.paint)),h.flat.push(t(12.5,.22,b-y+.5,0,S-.11,(b+y)/2,Sc,d.fabric));let w=()=>{let e=c(6.75,(b-y+1)/2,2.4,S,Ec,d.paint);return e.rotateY(Math.PI/2),e.translate(0,0,(b+y)/2),e};m.flat.push(w()),h.flat.push(w());let T=b+.52,[E,D,O]=[[-6.3,S,T],[6.3,S,T],[0,S+2.3,T]];m.flat.push(o(s(E,D,O),xc,d.paint)),h.flat.push(o(s(E,D,O),xc,d.fabric));let k=Math.atan2(2.4,6.75),A=Math.hypot(6.75,2.4);for(let e of[-1,1]){m.flat.push(i(p(e*6.75,S-.05,T+.08),p(0,S+2.4,T+.08),.14,Ec,d.paint,5));let t=l(b-y+.4,A*.8,.2,v);t.rotateX(e*k),t.rotateY(Math.PI/2),t.translate(e*6.75/2,S+1.3,(b+y)/2),m.flat.push(o(t,f,d.snow))}e.signUv&&(m.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03)),h.atlas.push(u(2.9,1.45,e.signUv,0,S+.82,T+.03))),Bc(e,x,b)}function Bc(e,t,n){let{tbox:r,box:i,addSkiRack:a,PBR:o}=e.kit,{L0:s,ground:c,rng:l}=e,u=Math.min(t-.15,c(0,n+1.2)),d=Math.max(1,Math.min(12,Math.round((t-u)/.18)));for(let e=0;e<d;e++){let i=t-(e+1)*(t-u)/d,a=i-u+.4;s.concrete.push(r(`concrete`,8+e*.3,a,.36,0,i-a/2,n+.18+e*.34,Ac,0,0,0,l(),l()))}let f=d*.34,p=t-u;e.L1.flat.push(i(8.6,.2,Math.hypot(f,p),0,(t+u)/2-.1,n+f/2,12433064,o.fabric,Math.atan2(p,f))),a(e.kit,s.flat,-7.9,u,n+.9,0,l),a(e.kit,s.flat,7.9,u,n+.9,0,l)}function Vc(e,t){let{w:n,d:r,ground:i,rng:a,signUv:o,faceLocal:s}=t,c=()=>e.newParts(),[l,u,d]=[c(),c(),c()],f=s[1]>=0?1:-1,p=(e,t)=>i(f*e,f*t),m=0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])m=Math.max(m,p(e*n/2,t*r/2));let h=m+sc,g={kit:e,L0:l,L1:u,L2:d,w:n,d:r,ground:p,rng:a,signUv:o,plinthTop:h,wallTop:h+ac*oc,glow:()=>a()<.62?.5+a()*.45:.015};Ic(g),Lc(g),Pc(g,n,r/2),Fc(g,r/2,!0);for(let e of bc)Rc(g,e);zc(g);let _=[g.L0,g.L1];g.L0=c(),g.L1=c(),Pc(g,n,r/2),Fc(g,r/2,!1);let v=new Ht().makeRotationY(Math.PI);e.transformParts(g.L0,v),e.transformParts(g.L1,v);for(let e of Object.keys(l))_[0][e].push(...g.L0[e]);for(let e of Object.keys(u))_[1][e].push(...g.L1[e]);let y=[l,u,d];if(f<0)for(let t of y)e.transformParts(t,v);return y}function Hc(e,t){let n=(t[1]>=0?1:-1)*(e.d/2+8.8/2),r=Math.cos(e.angle),i=Math.sin(e.angle);return{x:e.x-n*i,z:e.z+n*r,w:12.6,d:8.8,angle:e.angle}}function Uc(e,t,n){let r=t[1]>=0?1:-1,i=Math.cos(e.angle),a=Math.sin(e.angle),o=(t,n)=>({x:e.x+r*(t*i-n*a),z:e.z+r*(t*a+n*i)}),s=-1/0;for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let i=o(t*e.w/2,r*e.d/2);s=Math.max(s,n(i.x,i.z))}let c=s+sc,l=e.d/2+vc,u=Math.atan2(-r*a,-r*i),d=[];for(let[e,t]of[[-3.2,.9],[3.1,1.2],[-1.1,1.8],[.9,2.6],[5.4,2.2],[-5.6,2.9]]){let n=o(e,l+2.6+t);d.push({x:n.x,z:n.z,y:null,yaw:u+e*.12,group:`door`})}for(let[e,t]of[[-3.3,-2.1],[2.9,-2.4],[.6,-1.5]]){let n=o(e,l+t);d.push({x:n.x,z:n.z,y:c+.1,yaw:u+e*.2,group:`porch`})}return[[-25.3,2],[-17,3],[-5.6,2],[1.9,3],[17,1],[25,3]].forEach(([t,n],r)=>{let i=(Math.abs(t)<8||Math.abs(Math.abs(t)-21)<6?pc:0)+e.d/2+dc*.55,a=o(t+(r%2?.5:-.5),i);d.push({x:a.x,z:a.z,y:c+n*oc+.04,yaw:u,group:`balcony`})}),d}var Wc=new H(1.5,.075,.085),Gc=new H(.86,.055,.075),Kc=14246443,qc=1857200,Jc=new H(.8,1.02,1),Yc=3881530,Xc=2369324,Zc=new H(2.5,2.25,1.4),Qc=new H(3.5,1.72,.48),$c=new H(2.7,1.5,.62),el={siding:{trim:15328466,outer:15987438,frame:16316660,snow:.38,tint:Zc,roofFar:!0},shed:{trim:6253164,outer:4015176,frame:13225680,snow:.3,roofFar:!0,tint:new H(1.25,1.3,1.28)},log:{trim:9065510,outer:3810325,frame:5913124,snow:.72,tint:Qc,roofFar:!1,porch:!0,plinth:7829626}},tl=[[`КАРАКОЛ`,`#c8222a`,!0],[`РЕСТОРАН`,`#7a3b12`],[`КАПРИЗ`,`#1f5a3e`],[`КАФЕ`,`#7a3b12`],[`ПРОКАТ`,`#1c5fb8`],[`СПОРТТОВАРЫ`,`#2b5f8a`],[`ПАНОРАМА`,`#1f3a5f`]],nl=[{x:-753.3,z:-1103.1,kind:`aframe`,main:!0,roof:Wc,sign:`КАРАКОЛ`,sub:`РЕСТОРАН`,faceTo:[-742,-1077]},{x:-740.6,z:-1024.6,kind:`siding`,levels:3,roof:Gc,dormers:!0,awning:!0},{x:-770.2,z:-1110.8,kind:`siding`,levels:2,roof:Wc},{x:-731,z:-1094.1,kind:`siding`,levels:1,roof:Wc,sign:`ПРОКАТ`,rack:!0},{x:-742,z:-1077.3,kind:`siding`,levels:1,roof:Wc},{x:-732.3,z:-1005.6,kind:`siding`,levels:1,roof:Gc},{x:-736.4,z:-1133.3,kind:`siding`,levels:1,roof:Wc},{x:-712.7,z:-1141.4,kind:`siding`,levels:1,roof:Wc},{x:-702.5,z:-1095.4,kind:`siding`,levels:1,roof:Wc},{x:-769.9,z:-969.6,kind:`aframe`,roof:Wc},{x:-767.5,z:-942.9,kind:`aframe`,roof:qc},{x:-697.8,z:-1003.2,kind:`shed`,roof:Jc,sign:`СПОРТТОВАРЫ`},{x:-347.7,z:180.5,kind:`siding`,levels:1,roof:Kc,sign:`КАФЕ`,rack:!0},{x:-369.9,z:177.3,kind:`shed`,roof:Jc}];function rl(e){let t=K.localLandmarks?nl.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<1.5):null;if(t)return t;let n=e.name||``;return n.includes(`Капсула`)?{kind:`capsule`}:n.includes(`Юрта`)?{kind:`yurt`}:n.includes(`Купол`)?{kind:`dome`}:n.includes(`A-frame`)?{kind:`aframe`,roof:Yc,honey:!0}:n.includes(`Барнхаус`)?{kind:`log`,levels:2,roof:Yc}:/^\d/.test(n)?{kind:`log`,roof:Yc,rack:n.includes(`Ресторан`)}:null}var il=K.localLandmarks?{kapriz:{x:-557.46,z:-748.63,w:66.23,d:16.87,angle:-.87,faceTo:[-600,-790]},kaprizTerrace:{x:-595.1,z:-727,w:12,d:6,yaw:2.356},midCafeTerrace:{x:-343.5,z:187.8,w:9,d:5.5,yaw:.785},rental:{x:-1254.37,z:-1188.71,w:7.05,d:2.98,angle:-1.92},topDeck:{x:327.7,z:939.3,w:15,d:8,yaw:0}}:{},al={x:-1468.6,z:-1066.3,approach:[-1426.9,-1069.5]},ol=[-1338.3,-1126.3],sl=[[-1262,-1050.7],[-1274.2,-1078],[-1272.6,-1137.8],[-1299.1,-1188.5],[-1328.5,-1142.9],[-1336.3,-1128.3],[-1336.9,-1123.9],[-1340.8,-1124.9],[-1335.6,-1112.5],[-1342.4,-1112.2],[-1341.8,-1095.1],[-1334.9,-1095.2],[-1335.1,-1103.2],[-1342.2,-1103.3],[-1325.6,-1072.5],[-1363,-1060.8],[-1426.9,-1069.5],[-1393.7,-1062.6]];function cl(e,t){let{box:n,PBR:r,SNOW:i}=e;t.push(n(1.7,.06,.42,0,.46,0,8015658,r.fabric)),t.push(n(1.7,.3,.05,0,.78,-.2,8015658,r.fabric)),t.push(n(1.55,.05,.34,0,.51,0,i,r.snow));for(let e of[-.7,.7])t.push(n(.08,.46,.4,e,.23,0,5191200,r.fabric)),t.push(n(.07,.62,.05,e,.62,-.2,5191200,r.fabric))}function ll(e,t){for(let n of Object.keys(t))e[n].push(...t[n])}function ul(e,t){let n=new Ht().makeRotationY(Math.PI/2);for(let r of t)e.transformParts(r,n)}function dl(e,t,n,r,i,a,o){let{box:s,PBR:c}=e,l=[s(.09,1.25,.09,-1.15,.62,0,7031339,c.fabric),s(.09,1.25,.09,1.15,.62,0,7031339,c.fabric),s(2.45,.08,.1,0,1.18,0,9069112,c.fabric),s(2.45,.06,.08,0,.32,.26,9069112,c.fabric)],u=[14231086,1860824,15856629,15908884,2106670,3120708];for(let e=0;e<6;e++){let t=u[Math.floor(o()*u.length)],n=-.95+e*.38;l.push(s(.075,1.68,.025,n,.84,.17,t,c.plastic,-.17)),l.push(s(.075,1.68,.025,n+.1,.84,.17,t,c.plastic,-.17))}let d=new Ht().compose(new z(n,r,i),new at().setFromAxisAngle(new z(0,1,0),a),new z(1,1,1));for(let e of l)e.applyMatrix4(d),t.push(e)}function fl(e,t,n,r,i,a,o,s,c,l){let{surf:u,triGeo:d,PBR:f}=e,p=e=>a*(1-(e-i)/o),m=p(r)+.03,h=p(r+c),g=[n-s,r,m],_=[n+s,r,m],v=[n,r+c,m],y=[n,r+c,h];t.push(u(d(g,_,v),16053230,f.paint));let b=.72,x=n,S=r+c/3,C=e=>[x+(e[0]-x)*b,S+(e[1]-S)*b,m+.03];t.push(u(d(C(g),C(_),C(v)),2240575,[f.glass[0],f.glass[1],.6])),t.push(u(d(g,v,y),l,f.paint)),t.push(u(d(_,y,v),l,f.paint))}var pl={K:[[0,0,0,1],[0,.45,.8,1],[.25,.6,.85,0]],A:[[0,0,.45,1],[.45,1,.9,0],[.18,.38,.72,.38]],R:[[0,0,0,1],[0,1,.65,1],[.65,1,.78,.75],[.78,.75,.65,.5],[.65,.5,0,.5],[.3,.5,.82,0]],O:[[.2,0,.65,0],[.65,0,.85,.25],[.85,.25,.85,.75],[.85,.75,.65,1],[.65,1,.2,1],[.2,1,0,.75],[0,.75,0,.25],[0,.25,.2,0]],L:[[0,1,0,0],[0,0,.7,0]],S:[[.75,.85,.6,1],[.6,1,.15,1],[.15,1,0,.82],[0,.82,.15,.55],[.15,.55,.6,.45],[.6,.45,.78,.2],[.78,.2,.6,0],[.6,0,.15,0],[.15,0,0,.15]],I:[[.1,0,.1,1]]},ml={K:.95,A:1,R:.95,O:1,L:.8,S:.9,I:.32," ":.42};function hl(e,t){return[...e].reduce((e,n)=>e+(ml[n]??.9)*t,0)}function gl(e,t,n,r,i,a,o,s){let{box:c,PBR:l}=e,u=r-hl(n,o)/2,d=o*.17;for(let e of n){for(let[n,r,f,p]of pl[e]??[]){let e=u+n*o,m=i+r*o,h=u+f*o,g=i+p*o,_=Math.hypot(h-e,g-m)+d*.8;t.push(c(_,d,.16,(e+h)/2,(m+g)/2,a,s,l.paint,0,0,Math.atan2(g-m,h-e)))}u+=(ml[e]??.9)*o}}function _l(e,t){let{box:n,tbox:r,surf:i,cyl:a,triGeo:o,snowSlab:s,atlasQuad:c,newParts:l,flatOf:u,addWindow:d,roofPrism:f,PBR:p,SNOW:m,TILE:h}=e,{w:g,d:_,fullH:v,wallH:y,roof:b,main:x,rng:S,signUv:C,subUv:w,faceLocal:T,honey:E}=t,D=l(),O=l(),k=l(),A=g>=_,j=A?g:_,M=A?_:g,N=(A?T[1]:T[0])>=0?1:-1,P=Math.max(.45,v-y+.3),ee=x?2.5:.75,F=P+ee,te=M/2,I=te+(x?.85:.42),ne=j/2+.32,L=x?Math.min(12.6,I*2.25):Math.min(8.8,I*1.72),R=F+L,re=Math.atan2(L,I),ie=Math.hypot(I,L),ae=Math.cos(re),oe=Math.sin(re),se=(e,t=0)=>({y:F+L*e+ae*t,z:I*(1-e)+oe*t}),z=E?Qc:Zc,ce=u(`wood`,z),le=u(`iron`,b),B=E?el.log:el.siding;D.concrete.push(r(`concrete`,j+.2,P,M+.2,0,P/2,0,13620187,0,0,0,S()*2,S())),D.wood.push(r(`wood`,j,ee,M,0,P+ee/2,0,z,0,0,0,S()*3,S()*3)),O.flat.push(n(j+.1,F,M+.1,0,F/2,0,ce,p.fabric)),k.flat.push(n(j,F,M,0,F/2,0,ce,p.fabric));for(let e of[-1,1]){D.iron.push(r(`iron`,ne*2,.1,ie,0,F+L/2,e*I/2,b,e*re,0,0,S()*2)),D.flat.push(n(ne*2+.05,.14,.09,0,F-.03,e*I,15790057,p.paint));let t=s(ne*2-.3,ie*(x?.15:.3),.26,S);t.rotateX(e*re);let a=se(x?.085:.16,.08);t.translate(0,a.y,e*a.z),D.flat.push(i(t,m,p.snow));for(let t of[-1,1])D.flat.push(n(.1,.2,ie+.05,t*ne,F+L/2+ae*.02,e*I/2+e*oe*.02,x?15790057:b,p.paint,e*re))}D.flat.push(n(ne*2,.14,.34,0,R+.06,0,x?10951715:b,p.paint)),O.flat.push(f(I,ne,L+.05,F,le,p.paint)),k.flat.push(f(I,ne,L,F,le,p.fabric));let ue=1/h.wood;for(let e of[-1,1]){let t=e*(j/2+.01),n=[[[t,F,-I],[t,F,I],[t,R,0]],[[t,P,-te],[t,P,te],[t,F,I]],[[t,P,-te],[t,F,I],[t,F,-I]]];for(let[t,r,a]of n)D.wood.push(i(e>0?o(t,a,r,ue):o(t,r,a,ue),z)),O.flat.push(i(e>0?o(t,a,r):o(t,r,a),ce,p.fabric));let r=e*(j/2+.03),a=e*Math.PI/2,s=()=>S()<.7?.55+S()*.4:.015,c=(e,t,n=1.1,i=1.25)=>d(D,O,null,n,i,r,e,t,a,s(),B.outer,B.frame);if(x){for(let e of[-2.4,2.4])c(P+1.45,e);for(let e of[-2.1,2.1])c(F+1.6,e);c(F+4.7,0),c(F+7.6,0,.9,1.05)}else c(F+1.5,0,1.5,1.2),c(F+4.05,0,1,1.05)}if(x){let r=Math.atan2(I-te,ee),i=Math.hypot(ee,I-te);for(let e of[-1,1]){let t=P+ee/2,a=e*(te+(I-te)/2+.03);D.flat.push(n(j-1.1,i-.3,.05,0,t,a,2240575,[p.glass[0],p.glass[1],.7],e*r)),O.flat.push(n(j-1.1,i-.3,.05,0,t,a,2240575,[p.glass[0],p.glass[1],.7],e*r));for(let o=-j/2+.55;o<=j/2-.5;o+=1.72)D.flat.push(n(.1,i,.12,o,t,a+e*.03,16053230,p.paint,e*r));D.flat.push(n(j-1,.1,.16,0,P+.14,e*(te+.08),16053230,p.paint))}let o=Math.max(3,Math.floor(j/6.5));for(let t of[-1,1]){let n=l();for(let t=0;t<o;t++)fl(e,n.flat,-j/2+(t+.5)/o*j,F+L*.14,F,I,L,1.05,2.3,le);t<0&&e.transformParts(n,new Ht().makeRotationY(Math.PI)),ll(D,n)}let s=(e,t,r,i,a)=>{let o=se((r+i)/2,.075);return n(t-e,.03,(i-r)*ie,(e+t)/2,o.y,N*o.z,a,p.paint,N*re)},u=N>0?-ne+.05:j*.08,d=N>0?-j*.08:ne-.05;for(let e of[D,O,k])e.flat.push(s(u,d,.67,.985,16119282)),e.flat.push(s(u,d,.36,.67,2250677));if(C){let e=Math.min(13,j*.34),t=(N>0?1:-1)*j*.24,n=se(.66,.1),r=()=>{let r=c(e,e/2,C,0,0,0);return r.rotateX(re-Math.PI/2),r.translate(N>0?t:-t,n.y,n.z),N<0&&r.rotateY(Math.PI),r};D.atlas.push(r()),O.atlas.push(r())}let f=l(),m=I+.05;f.flat.push(n(2.3,2.3,.1,0,P+1.15,m,16053230,p.paint)),f.flat.push(n(1.9,2.1,.06,0,P+1.07,m+.07,2240575,[p.glass[0],p.glass[1],.85])),f.flat.push(n(.07,2.1,.08,0,P+1.07,m+.1,16053230,p.paint)),f.flat.push(n(3.3,.1,1.6,0,P+2.5,m+.65,15790057,p.paint,.12)),f.flat.push(a(.05,.05,2.5,-1.5,P+1.25,m+1.3,14276559,p.paint,`y`,6)),f.flat.push(a(.05,.05,2.5,1.5,P+1.25,m+1.3,14276559,p.paint,`y`,6)),w&&f.atlas.push(c(2.9,1.45,w,0,P+3.2,m+.09)),dl(e,f.flat,5.2,Math.max(0,t.localGround(N*5.2,N*(m+1.2))),m+1.2,0,S),dl(e,f.flat,-5.2,Math.max(0,t.localGround(-N*5.2,N*(m+1.2))),m+1.2,0,S),N<0&&e.transformParts(f,new Ht().makeRotationY(Math.PI)),ll(D,f)}else{let e=j/2+.06;D.flat.push(n(.06,2.05,1.05,e,P+1.03,1.55,8014888,p.paint)),D.flat.push(n(1.1,.09,2,e+.46,P+2.3,1.55,15526367,p.paint))}let de=[D,O,k];return A||ul(e,de),de}function vl(e,{w:t,d:n,fullH:r,wallH:i,rng:a}){let{surf:o,box:s,tbox:c,newParts:l,flatOf:u,addWindow:d,PBR:f,SNOW:p}=e,m=l(),h=l(),g=l(),_=t>=n,v=_?t:n,y=(_?n:t)/2,b=Math.max(.35,r-i+.2),x=(e,t,n,r,i,a)=>{let s=new N(e,e,t,16,1,!0,n,r);return s.rotateZ(Math.PI/2),s.translate(0,b,0),o(s,i,a)},S=(e,t,n)=>{let r=new w(y-.02,16,0,Math.PI);return r.rotateY(e*Math.PI/2),r.translate(e*v/2,b,0),o(r,t,n)};m.concrete.push(c(`concrete`,v+.1,b,y*2+.1,0,b/2,0,9409174,0,0,0,a(),a())),m.flat.push(x(y,v+.16,0,Math.PI,7023400,f.paint)),m.flat.push(x(y+.1,v*.86,Math.PI*.2,Math.PI*.6,p,f.snow)),h.flat.push(x(y,v,0,Math.PI,7023400,f.fabric)),g.flat.push(s(v,b+y*.85,y*1.7,0,(b+y*.85)/2,0,7023400,f.fabric));let C=u(`wood`,Qc);for(let e of[-1,1])m.flat.push(S(e,C,f.fabric)),h.flat.push(S(e,C,f.fabric)),m.flat.push(s(.05,1.95,.9,e*(v/2+.03),b+.98,-.75,3023128,f.paint)),d(m,h,null,.85,.55,e*(v/2+.04),b+1.5,.85,e*Math.PI/2,a()<.7?.8:.02,el.log.outer,el.log.frame);let T=[m,h,g];return _||ul(e,T),T}function yl(e,{w:t,d:n,fullH:r,wallH:i}){let{cyl:a,box:o,surf:s,newParts:c,PBR:l,SNOW:u}=e,d=c(),f=c(),p=c(),m=Math.min(t,n)/2-.05,h=Math.max(.2,r-i+.12),g=15525592;d.flat.push(a(m+.06,m+.1,h,0,h/2,0,8350291,l.fabric,`y`,18)),d.flat.push(a(m,m,1.9,0,h+.95,0,g,l.fabric,`y`,18)),d.flat.push(a(m+.02,m+.02,.28,0,h+1.72,0,11741229,l.fabric,`y`,18)),d.flat.push(a(m+.03,m+.03,.07,0,h+1.5,0,14725690,l.fabric,`y`,18));let _=new S(m+.14,1.65,18,1,!0);_.translate(0,h+1.9+.82,0),d.flat.push(s(_,u,l.snow)),d.flat.push(a(.48,.5,.2,0,h+3.6,0,7031339,l.fabric,`y`,10)),d.flat.push(o(.95,1.65,.1,0,h+.82,m+.02,11023660,l.paint)),f.flat.push(a(m,m,h+1.9,0,(h+1.9)/2,0,g,l.fabric,`y`,10));let v=new S(m+.14,1.65,10);return v.translate(0,h+2.72,0),f.flat.push(s(v,u,l.snow)),p.flat.push(a(m,m,h+2.6,0,(h+2.6)/2,0,g,l.fabric,`y`,6)),[d,f,p]}function bl(e,{w:t,d:n,fullH:r,wallH:i}){let{surf:a,cyl:o,box:s,newParts:c,PBR:l,SNOW:u}=e,d=c(),f=c(),p=c(),m=Math.min(t,n)/2-.05,h=Math.max(.3,r-i+.18),g=(e,t,n,r)=>{let i=new _e(m,e,t,0,Math.PI*2,0,Math.PI/2);return i.translate(0,h,0),a(i,n,r)};d.flat.push(o(m+.08,m+.12,h,0,h/2,0,7632763,l.fabric,`y`,18)),d.flat.push(g(16,6,14474971,l.fabric));let _=new _e(m+.07,16,3,0,Math.PI*2,0,Math.PI*.2);return _.translate(0,h,0),d.flat.push(a(_,u,l.snow)),d.flat.push(s(1,1.9,.12,0,h+.95,m-.1,4861210,l.paint)),d.flat.push(s(1.6,1,.1,0,h+2.45,m*.72,2240575,[l.glass[0],l.glass[1],.75],-.7)),f.flat.push(g(10,4,14474971,l.fabric)),p.flat.push(o(m*.7,m,h+m*.9,0,(h+m*.9)/2,0,14474971,l.fabric,`y`,6)),[d,f,p]}function xl(e,t){let{box:n,tbox:r,cyl:i,bar:a,softBox:o,newParts:s,flatOf:c,PBR:l,SNOW:u,V:d}=e,{w:f,d:p,ground:m,rng:h,open:g=`s`,tables:_=3,umbrellas:v=0,awning:y=!1,letters:b=``}=t,x=s(),S=s(),C=s(),w=-1/0;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])w=Math.max(w,m(e*f/2,t*p/2));let T=w+.32,E=c(`wood`,$c);x.wood.push(r(`wood`,f,.14,p,0,T-.07,0,$c,0,0,0,h(),h(),!0)),S.flat.push(n(f,.16,p,0,T-.08,0,E,l.fabric)),C.flat.push(n(f,.2,p,0,T-.1,0,E,l.fabric));for(let e=-f/2+.2;e<=f/2-.19;e+=(f-.4)/Math.max(2,Math.round(f/3)))for(let t of[-p/2+.2,p/2-.2]){let r=m(e,t)-.25,i=T-.12-r;x.flat.push(n(.2,i,.2,e,r+i/2,t,6178352,l.fabric))}let D=1.05,O=(e,t,r,i)=>{let o=Math.hypot(r-e,i-t),s=Math.max(1,Math.round(o/1.7)),c=t=>e+(r-e)*t,u=e=>t+(i-t)*e;for(let e=0;e<=s;e++)x.flat.push(n(.06,D,.06,c(e/s),T+D/2,u(e/s),Xc,l.dark));let f=-Math.atan2(i-t,r-e),p=(e+r)/2,m=(t+i)/2;for(let e of[T+D,T+.12])x.flat.push(n(o,.05,.05,p,e,m,Xc,l.dark,0,f));for(let e=0;e<s;e++){let t=d(c(e/s),T+.14,u(e/s)),n=d(c((e+1)/s),T+D-.03,u((e+1)/s)),r=d(c(e/s),T+D-.03,u(e/s)),i=d(c((e+1)/s),T+.14,u((e+1)/s));x.flat.push(a(t,n,.018,Xc,l.dark,4)),x.flat.push(a(r,i,.018,Xc,l.dark,4))}S.flat.push(n(o,.07,.07,p,T+D,m,Xc,l.dark,0,f))},k=f/2-.05,A=p/2-.05;g!==`n`&&O(-k,-A,k,-A),g!==`s`&&O(-k,A,k,A),g!==`e`&&O(k,-A,k,A),g!==`w`&&O(-k,-A,-k,A);let j=e=>-f/2+(e+.5)/_*f;for(let e=0;e<_;e++){let t=j(e),r=(e%2?.45:-.45)*(p/2-1.2);x.flat.push(n(1.7,.07,.78,t,T+.76,r,8015658,l.fabric)),x.flat.push(o(1.56,.05,.64,.02,t,T+.815,r,u,l.snow));for(let e of[-.62,.62])x.flat.push(n(.08,.74,.62,t+e,T+.37,r,6176546,l.fabric));for(let e of[-.68,.68]){x.flat.push(n(1.7,.06,.28,t,T+.44,r+e,8015658,l.fabric)),x.flat.push(n(1.5,.04,.22,t,T+.48,r+e,u,l.snow));for(let i of[-.62,.62])x.flat.push(n(.07,.42,.22,t+i,T+.21,r+e,6176546,l.fabric))}if(e<v){let n=e%2?15854816:13115946;x.flat.push(i(.035,.035,2.5,t,T+1.25,r,14276559,l.steel,`y`,6)),x.flat.push(i(.03,1.5,.52,t,T+2.32,r,n,l.fabric,`y`,8)),x.flat.push(i(.03,1.1,.3,t,T+2.5,r,u,l.snow,`y`,8)),S.flat.push(i(.03,1.5,.52,t,T+2.32,r,n,l.fabric,`y`,6))}}if(y){let e=T+2.65;x.iron.push(r(`iron`,f-.4,.07,p*.62,0,e,-p*.2,15854816,.11)),S.flat.push(n(f-.4,.08,p*.62,0,e,-p*.2,15328470,l.fabric,.11)),x.flat.push(n(f-.5,.1,p*.56,0,e+.1,-p*.2,u,l.snow,.11));for(let e=-f/2+.4;e<=f/2-.39;e+=(f-.8)/3)x.flat.push(n(.11,2.5,.11,e,T+1.25,p*.07,7230008,l.fabric))}if(b){let t=A-.32,n=s();gl(e,n.flat,b,0,T+.03,0,1.15,12002079);let r=new Ht().makeRotationY(Math.PI);e.transformParts(n,r),e.transformParts(n,new Ht().makeTranslation(0,0,t)),ll(x,n)}return[x,S,C]}function Sl(e,t,n,{doorX:r,doorZ:i,doorBase:a,depth:o,ground:s,roofHex:c,rng:l}){let{box:u,tbox:d,surf:f,bar:p,triGeo:m,snowSlab:h,flatOf:g,roofPrism:_,PBR:v,SNOW:y,V:b}=e,x=4.7,S=2.55,C=i+o,w=g(`wood`,Qc);t.wood.push(d(`wood`,x,.13,o+.1,r,a-.06,i+o/2,$c,0,0,0,l(),l(),!0)),n.flat.push(u(x,.14,o,r,a-.07,i+o/2,w,v.fabric));for(let e of[-1,1]){let c=r+e*(x/2-.1),l=Math.min(a-.2,s(c,C))-.2;t.flat.push(u(.2,a+S-l,.2,c,(a+S+l)/2,C-.1,w,v.fabric)),t.flat.push(u(.2,S,.2,c,a+S/2,i+.12,w,v.fabric)),n.flat.push(u(.2,S,.2,c,a+S/2,C-.1,w,v.fabric));let d=r+e*1.05,f=a+.08,m=a+.98,h=C-.08;t.flat.push(u(Math.abs(c-d),.09,.09,(c+d)/2,m,h,w,v.fabric)),t.flat.push(p(b(d,f,h),b(c,m,h),.04,w,v.fabric,4)),t.flat.push(p(b(d,m,h),b(c,f,h),.04,w,v.fabric,4)),t.flat.push(u(.09,.09,o-.2,c,m,i+o/2,w,v.fabric)),t.flat.push(p(b(c,f,i+.2),b(c,m,C-.2),.04,w,v.fabric,4)),t.flat.push(p(b(c,m,i+.2),b(c,f,C-.2),.04,w,v.fabric,4))}let T=a+S,E=1.15,D=2.77,O=g(`iron`,c),k=()=>{let e=_(D,(o+.75)/2,E,T,O,v.paint);return e.rotateY(Math.PI/2),e.translate(r,0,i+(o+.75)/2-.2),e};t.flat.push(k()),n.flat.push(k());let A=[r-x/2,T,C+.02],j=[r+x/2,T,C+.02],M=[r,T+E-.05,C+.02];t.flat.push(f(m(A,j,M),w,v.fabric)),n.flat.push(f(m(A,j,M),w,v.fabric));let N=Math.atan2(E,D),P=Math.hypot(D,E);for(let e of[-1,1]){let n=h(o+.55,P*.86,.22,l);n.rotateX(e*N),n.rotateY(Math.PI/2),n.translate(r+e*D/2,T+E/2+.07,i+(o+.75)/2-.2),t.flat.push(f(n,y,v.snow))}}var Cl=null;function wl(e){Cl=e||null}var Tl=e=>(Cl?.objects||[]).filter(t=>t.kind===e),El=()=>Tl(`house`),Dl=()=>Tl(`tree`),Ol=()=>Tl(`lift`);function kl(e){return Math.imul(e^1540483477,2654435761)>>>0||1}var Al=.35,jl=.6,Ml=.55,Nl=1.8,Pl=.55,Fl=.1,Il=.5,Ll=1.1,Rl=.9;function zl({x:e,z:t,w:n,d:r,angle:i}){let a=Math.cos(i),o=Math.sin(i),s=(n,r,i)=>({x:e+n*a-r*o,z:t+n*o+r*a,r:i}),c=Math.max(n,r),l=Math.min(n,r)/2,u=n>=r,d=c/2-l,f=[],p=Math.max(1,Math.ceil(d*2/(l*jl)));for(let e=0;e<=p;e++){let t=d===0?0:-d+e*2*d/p;f.push(u?s(t,0,l+Al):s(0,t,l+Al))}let m=Math.min(Nl,l*Ml),h=n/2-m*.8,g=r/2-m*.8;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])f.push(s(e*h,t*g,m));return Bl(f,n,r,s),f}function Bl(e,t,n,r){let i=t=>e.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<e.r+Pl-Fl),a=(t,n,a,o)=>{i(r(t,n,0))||e.push(r(t+a*Rl,n+o*Rl,Ll))};for(let e=-t/2;e<=t/2;e+=Il)a(e,-n/2,0,1),a(e,n/2,0,-1);for(let e=-n/2;e<=n/2;e+=Il)a(-t/2,e,1,0),a(t/2,e,-1,0)}function Vl(e,t,n,r,i){let a=zl(n),o=-1/0;for(let e of a)o=Math.max(o,t(e.x,e.z));for(let t of a)e.push({x:t.x,y:o,z:t.z,r:t.r,h:i,kind:r});return a.length}function Hl(e,t,n){let r=0;for(let i of n){let n=Math.max(4,i.w),a=Math.max(4,i.d),o=2.9*Math.min(3,Math.max(1,i.levels||1)),s=Math.min(4.2,Math.min(n,a)*.42);r+=Vl(e,t,{x:i.x,z:i.z,w:n,d:a,angle:i.angle},`building part`,o+s)}return r}var Ul=5,Wl=4,Gl=.2,Kl=.11,ql=4,Jl=2200,Yl=1.55,Xl=.8,Zl=.2,Ql=210,$l=1.5,eu=175,tu=.9,nu=30,ru=56,iu=6,au=4,ou=48;function su(e){let t=e.points;t[0][2]<t[t.length-1][2]&&(t=t.slice().reverse());let n=[],r=0;for(let e=0;e+1<t.length;e++){let[i,a]=t[e],[o,s]=t[e+1],c=Math.hypot(o-i,s-a);if(c<.001)continue;let l=r;for(;l<c;){let e=l/c;n.push({x:i+(o-i)*e,z:a+(s-a)*e,tx:(o-i)/c,tz:(s-a)/c}),l+=Ul}r=l-c}return n}function cu(e){let t=new Map,n=(e,t)=>(e+4096)*8192+t+4096;for(let r of Nr(e)){let e=r.half+4,i=Math.floor((Math.min(r.ax,r.bx)-e)/ou),a=Math.floor((Math.max(r.ax,r.bx)+e)/ou),o=Math.floor((Math.min(r.az,r.bz)-e)/ou),s=Math.floor((Math.max(r.az,r.bz)+e)/ou);for(let e=i;e<=a;e++)for(let i=o;i<=s;i++){let a=n(e,i);t.has(a)||t.set(a,[]),t.get(a).push(r)}}return(e,r,i)=>{let a=t.get(n(Math.floor(e/ou),Math.floor(r/ou)));if(!a)return!1;for(let t of a){let n=t.bx-t.ax,a=t.bz-t.az,o=Math.max(0,Math.min(1,((e-t.ax)*n+(r-t.az)*a)/Math.max(1e-6,n*n+a*a)));if(Math.hypot(e-(t.ax+n*o),r-(t.az+a*o))<t.half+i)return!0}return!1}}function lu(e,t,n,r){let{surf:i,cyl:a,box:o,bar:s,newParts:c,PBR:l,V:u}=e,d=c(),f=c(),p=[],m=[],h=0;for(let e=0;e+1<r.length;e++){let[n,i]=[r[e],r[e+1]],c=t(n.x,n.z)+.04,g=t(i.x,i.z)+.04,_=Math.hypot(i.x-n.x,i.z-n.z);p.push(n.x,c,n.z,i.x,g,i.z,i.x,g+Yl,i.z,n.x,c,n.z,i.x,g+Yl,i.z,n.x,c+Yl,n.z);let[v,y,b]=[h/Zl,(h+_)/Zl,Yl/Zl];m.push(v,0,y,0,y,b,v,0,y,b,v,b),h+=_,d.flat.push(a(.024,.03,1.8,n.x,c+Yl/2+.005,n.z,13183530,l.plastic,`y`,6)),d.flat.push(s(u(n.x,c+Yl,n.z),u(i.x,g+Yl,i.z),.012,13183530,l.plastic,4)),f.flat.push(o(.05,Yl,.05,n.x,c+Yl/2,n.z,13183530,l.plastic)),f.flat.push(s(u(n.x,c+Yl,n.z),u(i.x,g+Yl,i.z),.03,14231086,l.plastic,3))}let g=new B;g.setAttribute(`position`,new U(p,3)),g.setAttribute(`uv`,new U(m,2)),g.computeVertexNormals(),d.net.push(i(g,16777215,l.fabric));let _=r[r.length>>1];return n.add(_.x,t(_.x,_.z),_.z,[d,f,c()]),h}function uu(e,t,n){let{kit:r,groundAt:i,decorChunks:a,isClear:o,budget:s}=e,c=null,l=()=>{c&&c.length>=ql&&s.net>0&&(s.net-=lu(r,i,a,c)),c=null},u=0;for(let e=Wl;e+Wl<t.length;e++){let r=t[e-Wl],i=t[e+Wl],a=r.tx*i.tz-r.tz*i.tx,s=Math.atan2(a,r.tx*i.tx+r.tz*i.tz),d=c?Kl:Gl,f=-Math.sign(s);if((Math.abs(s)<d||c&&f!==u)&&(l(),Math.abs(s)<Gl))continue;let p=t[e],m=n+Xl,h=p.x-p.tz*f*m,g=p.z+p.tx*f*m;o(h,g,.3)?(u=f,(c??=[]).push({x:h,z:g})):l()}l()}function du(e,t,n,r,i){let{kit:a,groundAt:o,decorChunks:s}=e,{box:c,cyl:l,atlasQuad:u,newParts:d,transformParts:f,PBR:p,SNOW:m,V:h}=a,g=r+$l,_=t.x-t.tz*n*g,v=t.z+t.tx*n*g;if(!e.isClear(_,v,.5))return!1;let y=o(_,v),b=d(),x=d();b.flat.push(l(.035,.045,1.9,0,.95,-.03,8818326,p.galv,`y`,6)),b.flat.push(c(.98,.52,.04,0,1.78,-.03,3422784,p.dark)),b.flat.push(c(.92,.05,.08,0,2.06,-.03,m,p.snow)),b.atlas.push(u(.9,.45,i,0,1.78,0)),x.flat.push(c(.07,1.9,.07,0,.95,-.03,8818326,p.galv)),x.atlas.push(u(.9,.45,i,0,1.78,0));let S=Math.atan2(-t.tx,-t.tz),C=new Ht().compose(h(_,y,v),new at().setFromAxisAngle(h(0,1,0),S),h(1,1,1));return f(b,C),f(x,C),s.add(_,y,v,[b,x,d()]),!0}function fu(e){let{cyl:n,box:r,bar:i,surf:a,newParts:o,PBR:s,V:c}=e,l=o(),u=o(),[d,f,p]=[15908884,2501168,8818326];l.flat.push(n(.055,.075,2.5,0,1.25,0,p,s.galv,`y`,8));for(let e=0;e<3;e++){let t=e/3*Math.PI*2+.5;l.flat.push(i(c(0,1.05,0),c(Math.cos(t)*.95,-.06,Math.sin(t)*.95),.032,p,s.galv,5)),l.flat.push(r(.2,.05,.2,Math.cos(t)*.95,-.03,Math.sin(t)*.95,f,s.dark))}u.flat.push(r(.11,2.5,.11,0,1.25,0,p,s.galv));let m=o(),h=o();m.flat.push(n(.54,.54,.86,0,0,0,d,s.plastic,`z`,18)),m.flat.push(n(.47,.47,.02,0,0,-.44,f,s.dark,`z`,16)),m.flat.push(n(.47,.47,.02,0,0,.44,4869975,s.dark,`z`,16)),m.flat.push(a(new M(.55,.035,5,18).translate(0,0,-.43),14231086,s.plastic));for(let e=0;e<4;e++)m.flat.push(r(.92,.024,.02,0,0,-.46,7041143,s.steel,0,0,e*Math.PI/4));m.flat.push(n(.12,.12,.3,0,0,-.5,3422271,s.dark,`z`,8)),m.flat.push(r(.5,.34,.5,0,-.62,.1,3883080,s.dark)),h.flat.push(n(.54,.54,.86,0,0,0,d,s.plastic,`z`,8)),h.flat.push(n(.45,.45,.02,0,0,-.44,f,s.dark,`z`,8));let g=new Ht().compose(c(0,2.82,0),new at().setFromEuler(new t(.42,0,0)),c(1,1,1));return e.transformParts(m,g),e.transformParts(h,g),l.flat.push(...m.flat),u.flat.push(...h.flat),[l,u,o()]}function pu(e,t,n,r){let{kit:i,groundAt:a,chunks:o,colliders:s,lifts:c,rng:l}=e,u=r+tu,d=t.x-t.tz*n*u,f=t.z+t.tx*n*u;if(!e.isClear(d,f,.4))return!1;for(let e of c)if(Math.hypot(e.base.x-d,e.base.z-f)<ru||Math.hypot(e.top.x-d,e.top.z-f)<ru)return!1;let p=a(d,f),m=Math.atan2(t.tz*n,-t.tx*n)+(l()-.5)*.5,h=fu(i),g=new Ht().compose(i.V(d,p,f),new at().setFromAxisAngle(i.V(0,1,0),m),i.V(1,1,1));return h.forEach(e=>i.transformParts(e,g)),o.add(d,p,f,h),s.push({x:d,y:p,z:f,r:.55,h:3.4,kind:`snow gun`}),!0}function mu(e){let{resort:t,rng:n,markerUv:r,distanceToLift:i}=e;if(!jr)return{netMetres:0,markers:0,guns:0};let a=cu(t.pistes),o=(t,n,r)=>a(t,n,r)||i(t,n)<iu||e.inCorridor(t,n)?!1:!e.blockers.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+au),s={net:Jl},c={...e,isClear:o,budget:s},l=0,u=0,d=t.pistes.filter(e=>e.groomed&&!Mr(e)&&jr[String(e.id)]).sort((e,t)=>t.length-e.length);for(let e of d){let t=su(e);if(t.length<10)continue;let i=jr[String(e.id)]/2;uu(c,t,i);let a=e.name?r(e):null;if(a){let e=Math.round(Ql/Ul);for(let n=Math.round(e*.4);n<t.length;n+=e)du(c,t[n],n%2?1:-1,i,a)&&l++}if(e.length>260){let e=Math.round(eu/Ul);for(let r=Math.round(e*.5+n()*e*.5);r<t.length&&u<nu;r+=e)pu(c,t[r],n()<.5?1:-1,i)&&u++}}return{netMetres:Math.round(Jl-s.net),markers:l,guns:u}}var hu=9.6,gu=[-2.6,2.6],_u=1.3,vu=1.6,yu=6,bu=9,xu=14;function Su(e,t,n,r){let{kit:i,chunks:a,groundAt:o,rng:s,spots:c}=e,{box:l,newParts:u,PBR:d}=i,f=u(),p=u(),m=o(t,n);dl(i,f.flat,t,m,n,r,s);let h=l(2.45,1.2,.16,0,.62,.08,7031339,d.fabric);h.applyMatrix4(new Ht().compose(new z(t,m,n),new at().setFromAxisAngle(new z(0,1,0),r),new z(1,1,1))),p.flat.push(h),a.add(t,m,n,[f,p,u()]),c.push({x:t,z:n,r:vu})}function Cu(e,t,n){for(let r of t){if(!r.isBase)continue;let t=Math.cos(r.yaw),i=Math.sin(r.yaw);for(let a of gu){let o=r.p.x+hu*t+a*i,s=r.p.z-hu*i+a*t;n(o,s)||Su(e,o,s,r.yaw-Math.PI/2)}}}function wu(e,t){for(let n of t){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);for(let i of[-1,1]){let a=i*(n.w/2-1.6),o=-n.d/2-_u;Su(e,n.x+a*t-o*r,n.z+a*r+o*t,-n.yaw+Math.PI)}}}function Tu(e,t){for(let n=0;n<bu;n++){let r=n*yu,i=n===0?1:xu;for(let n=0;n<i;n++){let a=n/i*Math.PI*2,o=e[0]+Math.cos(a)*r,s=e[1]+Math.sin(a)*r;if(t(o,s))return[o,s]}}return null}var Eu=8357259,Du=3817285,Ou=13028304,ku=2373709,Au={radius:2.25,height:3,skirt:.75,band:.3,gap:.3},ju={legX:1.7,legZ:-4.4},Mu=3.3,Nu=3.4,Pu=22,Fu=2.1,Iu=5.2,Lu=2.3,Ru={w:2.7,d:2.7,h:2.3,legs:1.15,shedLegs:.28},zu=4.75,Bu=9.05,Vu=[14146006,13225424,12035469,15000024,10463149],Hu=[6120553,7436156,5204826,8014390],Uu=.22,Wu=1.6,Gu=3.6,Ku=e=>Number.parseInt(e.slice(1),16),qu=(e,t)=>e[Math.floor(t*e.length)],Ju=e=>new H(e).multiplyScalar(Lu);function Yu(e,t,n,r){let{radius:i,height:a,skirt:o,band:s,gap:c}=Au,l=t+c,u=[new ke(i,0),new ke(i,o)];for(let e=1;e<=r;e++){let t=e/r*(Math.PI/2),n=e===r?0:i*Math.cos(t)**.75;u.push(new ke(n,o+(a-o)*Math.sin(t)))}let d=new Ke(u,n);return d.translate(0,l,0),[e.surf(d,Ou,e.PBR.galv),e.cyl(i+.02,i+.02,s,0,l+s/2,0,Du,e.PBR.dark,`y`,n),e.cyl(i,i,.04,0,l,0,Du,e.PBR.dark,`y`,n)]}function Xu(e,t,n,r){let{box:i,bar:a,tbox:o,PBR:s,V:c}=e,[l,u,d]=t,{legX:f,legZ:p}=ju,m=n+Au.gap+.42,h=-p+.9,g=p/2+.2;for(let e of[-1,1]){let t=e*f,n=r(t,p),h=n-.3;l.concrete.push(o(`concrete`,.95,.7,.95,t,n+.05,p,14870254)),l.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,Eu,s.steel)),l.flat.push(a(c(t,m-.5,p),c(t,r(t,p-1.7)+.1,p-1.7),.09,Eu,s.steel,8)),u.flat.push(i(.34,m-h,.34,t,(m+h)/2,p,Eu,s.steel)),d.flat.push(i(.4,m-h,.4,t,(m+h)/2,p,Eu,s.steel))}let _=(r(-f,p)+r(f,p))/2+1.6;l.flat.push(i(f*2,.2,.2,0,_,p,Eu,s.steel)),l.flat.push(i(f*2+.34,.46,.46,0,m,p,Eu,s.steel)),l.flat.push(i(.9,.46,h,0,m,g,Eu,s.steel)),l.flat.push(i(1,.6,1,0,n+.25,0,Du,s.steel)),l.flat.push(...Yu(e,n,32,10)),u.flat.push(i(f*2+.34,.46,.46,0,m,p,Eu,s.steel)),u.flat.push(i(.9,.46,h,0,m,g,Eu,s.steel)),u.flat.push(...Yu(e,n,18,5)),d.flat.push(i(f*2+.34,.5,.5,0,m,p,Eu,s.steel)),d.flat.push(i(.9,.5,h,0,m,g,Eu,s.steel)),d.flat.push(...Yu(e,n,10,3))}function Zu(e,t,{cabX:n,color:r,roof:i,shed:a,nameUv:o,ground:s}){let{box:c,tbox:l,atlasQuad:u,flatOf:d,PBR:f}=e,[p,m,h]=t,g=Ru.w+(a?.5:0),_=Ru.d+(a?.3:0),v=Ru.h,y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>[n+e*g/2,t*_/2]),b=y.map(([e,t])=>s(e,t)),x=Math.max(...b)+(a?Ru.shedLegs:Ru.legs),S=x+v/2,C=x+v+.14,w=-Math.sign(n),T=-w*.12,E=a?d(`iron`,r):r;y.forEach(([e,t],n)=>{let r=b[n]-.25;p.flat.push(c(.14,x-r,.14,e,(x+r)/2,t,Eu,f.steel)),m.flat.push(c(.16,x-r,.16,e,(x+r)/2,t,Eu,f.steel))}),p.flat.push(c(g+.16,.12,_+.16,n,x-.04,0,Du,f.dark)),a?p.iron.push(l(`iron`,g,v,_,n,S,0,Ju(r))):p.flat.push(c(g,v,_,n,S,0,r,f.paint));let D=[f.glass[0],f.glass[1],.8],O=n+w*(g/2+.02);p.flat.push(c(.05,1.08,_-.56,O,x+1.42,0,Du,f.dark)),p.flat.push(c(.06,.94,_-.72,O+w*.012,x+1.42,0,ku,D)),p.flat.push(c(.05,1.9,.86,n-w*(g/2+.02),x+.97,.4,Du,f.paint)),p.flat.push(c(g+.5,.1,_+.5,n,C,0,i,f.paint,0,0,T)),o&&(p.flat.push(c(2.3,.56,.05,n,x+v-.42,_/2+.02,Du,f.dark)),p.atlas.push(u(2.2,.49,o,n,x+v-.42,_/2+.05))),m.flat.push(c(g,v,_,n,S,0,E,f.fabric)),m.flat.push(c(.05,.94,_-.72,O,x+1.42,0,ku,D)),m.flat.push(c(g+.5,.14,_+.5,n,C,0,i,f.paint,0,0,T));let k=Math.min(...b)-.1;h.flat.push(c(g,x+v-k,_,n,(x+v+k)/2,0,E,f.fabric)),h.flat.push(c(g+.4,.2,_+.4,n,C,0,i,f.paint))}function Qu(e,t,n,{side:r,boardUv:i,ground:a}){if(!i)return;let{box:o,atlasQuad:s,PBR:c}=e,l=r*zu;for(let e of[-.62,.62]){let n=a(l+e,9)-.15;t.flat.push(o(.07,3.5-n,.07,l+e,(3.5+n)/2,9,Du,c.dark))}t.flat.push(o(1.62,.78,.05,l,3.16,Bu,Du,c.dark)),t.atlas.push(s(1.5,.67,i,l,3.16,9.082)),n.atlas.push(s(1.5,.67,i,l,3.16,9.082))}var $u=()=>[[-ju.legX,ju.legZ],[ju.legX,ju.legZ]];function ed(e,t,n,r,i){let a=Math.hypot(t.x-e.x,t.z-e.z),o=(t.x-e.x)/a,s=(t.z-e.z)/a,c=Math.min(1.8,a*.011),l=r(e.x,e.z),u=Mu+i;for(let t=-3.4;t<=Math.min(Pu,a*.8);t+=1){let d=Math.max(0,t)/a;for(let a of[-3.4,-2.1,0,Fu,Nu]){let f=r(e.x+o*t-s*a,e.z+s*t+o*a);u=Math.max(u,(f+Mu+i+c*4*d*(1-d)-n*d)/(1-d)-l)}}return u}function td(e,t,n,r,i,a){let o=Math.hypot(n.x-e.x,n.z-e.z),s=(n.x-e.x)/o,c=(n.z-e.z)/o,l=Math.min(1.8,o*.011);for(let n=1;n<o;n+=2){let u=n/o,d=t+(r-t)*u-l*4*u*(1-u);for(let t of[-2.1,0,Fu])if(d-i(e.x+s*n-c*t,e.z+c*n+s*t)<a)return!1}return!0}function nd(e,t,n,r){let i=e.length-1;for(let[a,o,s]of[[0,1,2],[i,i-1,i-2]]){let i=e[a],c=e[o],l=e[s],u=n(c.x,c.z),d=n(l.x,l.z)+t[s],f=t[o];for(let e=Iu;e<t[o];e+=.2)if(td(c,u+e,l,d,n,4.2)){f=e;break}t[o]=f,t[a]=Math.min(t[a],ed(i,c,u+f,n,r))}}function rd(e,t){let n=[e.newParts(),e.newParts(),e.newParts()];return Xu(e,n,t.ropeY,t.ground),Zu(e,n,{...t,color:Ku(t.color),roof:Ku(t.roof)}),Qu(e,n[0],n[1],t),n}function id(e,{w:t,d:n,wallH:r,fullH:i,rng:a,signUv:o,localGround:s}){let{box:c,tbox:l,roofPrism:u,atlasQuad:d,flatOf:f,newParts:p,PBR:m,SNOW:h}=e,g=p(),_=p(),v=p(),y=qu(Vu,a()),b=qu(Hu,a()),x=f(`iron`,y),S=Math.max(.35,i-r+.2),C=i-S,w=S+C/2;g.concrete.push(l(`concrete`,t+.12,S,n+.12,0,S/2,0,13620187)),g.iron.push(l(`iron`,t,C,n,0,w,0,Ju(y),0,0,0,a()*2,a()*2)),_.flat.push(c(t,i,n,0,i/2,0,x,m.fabric)),v.flat.push(c(t,i,n,0,i/2,0,x,m.fabric));let T=t>=n,E=T?n:t,D=T?t:n,O=Math.min(Wu,E*Uu),k=E/2+.3,A=D/2+.3,j=e=>T?e:e.rotateY(Math.PI/2);g.flat.push(j(u(k,A,O,i,b,m.paint))),g.flat.push(j(u(k*.62,A*.97,O*.62,i+O*.38+.06,h,m.snow))),_.flat.push(j(u(k,A,O,i,b,m.paint))),v.flat.push(j(u(k,A,O,i,b,m.paint)));let M=s(0,n/2)>=s(0,-n/2)?1:-1,N=[m.glass[0],m.glass[1],.55],P=Math.max(1,Math.floor(t/Gu)),ee=Math.floor(P/2);for(let e=0;e<P;e++){let r=-t/2+(e+.5)/P*t;e===ee?g.flat.push(c(.92,2,.05,r,S+1,M*(n/2+.02),Du,m.paint)):g.flat.push(c(1.1,.9,.05,r,S+1.45,M*(n/2+.02),ku,N))}if(o){let e=Math.min(i-.45,S+2.5),t=M*(n/2+.05);g.flat.push(c(2.3,.56,.05,0,e,M*(n/2+.025),Du,m.dark)),g.atlas.push(d(2.2,.49,o,0,e,t,M>0?0:Math.PI))}return[g,_,v]}var ad=2.9,od=1.25,sd=4.2,cd=17,ld=2.6,ud=.34,dd=.08,fd=[-722,-1050],pd=9,md=12,hd=6,gd=34,_d=2.4,vd=30,yd=5.4,bd=5.9,xd={novice:3120708,easy:1860824,intermediate:14231086,advanced:1382429,freeride:15764480},Sd={novice:`ЗЕЛЁНАЯ`,easy:`СИНЯЯ`,intermediate:`КРАСНАЯ`,advanced:`ЧЁРНАЯ`,freeride:`ФРИРАЙД`},Cd=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096],wd=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202],Td=`./assets/resort/`,Ed={wood:1.35,iron:2.7,concrete:2.7},Dd={wood:[.6,.58,.53],iron:[.35,.35,.32],concrete:[.55,.52,.44]},Od={wood:`planks`,iron:`iron`,concrete:`concrete`},X={paint:[.6,.08,0],steel:[.46,.3,0],dark:[.62,.18,0],galv:[.38,.38,0],rubber:[.92,0,0],snow:[.84,0,0],plastic:[.42,0,0],fabric:[.88,0,0],glass:[.1,.12,0],lens:[.24,.3,0]},kd=16054267,Ad=2.6,jd=2.3,Md=130,Nd=150,Pd=280,Fd=1700,Id=900,Ld=95;function Rd(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Z=(e,t,n)=>new z(e,t,n);function zd(e,t,n=X.paint,r=0){let i=e.index?e.toNonIndexed():e,a=t&&t.isColor?t:new H(t),o=i.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o);for(let e=0;e<o;e++)s[e*3]=a.r,s[e*3+1]=a.g,s[e*3+2]=a.b,c[e*3]=n[0],c[e*3+1]=n[1],c[e*3+2]=n[2],l[e]=r;return i.setAttribute(`color`,new F(s,3)),i.setAttribute(`aPbr`,new F(c,3)),i.setAttribute(`aMask`,new F(l,1)),i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute(`uv`,new F(new Float32Array(o*2),2)),i}function Bd(e,t){let n=Dd[e],r=new H().setRGB(n[0],n[1],n[2],E).multiply(new H(t));return e===`iron`?r.multiplyScalar(jd):r}var Vd=(e,n,r,i)=>((n||r||i)&&e.applyMatrix4(new Ht().makeRotationFromEuler(new t(n,r,i))),e);function Q(e,t,n,r,i,a,o,s=X.paint,c=0,l=0,u=0,d=0){let f=Vd(new D(e,t,n),c,l,u);return f.translate(r,i,a),zd(f,o,s,d)}function Hd(e,t,n,r,i,a,o,s,c=X.paint,l=0,u=0){let d=Vd(new ic(e,t,n,1,Math.min(r,e/2,t/2,n/2)),l,0,0);return d.translate(i,a,o),zd(d,s,c,u)}function Ud(e,t,n,r,i,a,o,s=X.paint,c=`y`,l=10,u=0,d=!1){let f=new N(e,t,n,l,1,d);return c===`x`&&f.rotateZ(Math.PI/2),c===`z`&&f.rotateX(Math.PI/2),f.translate(r,i,a),zd(f,o,s,u)}function Wd(e,t,n,r,i=X.steel,a=6,o=0){let s=new z().subVectors(t,e),c=s.length(),l=new N(n,n,c,a);return l.applyQuaternion(new at().setFromUnitVectors(new z(0,1,0),s.normalize())),l.translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),zd(l,r,i,o)}function Gd(e,t,n,r,i,a=X.plastic,o=1,s=1,c=1,l=10,u=7,d=0){let f=new _e(e,l,u);return f.scale(o,s,c),f.translate(t,n,r),zd(f,i,a,d)}function Kd(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=0,f=0,p=!1){let m=new D(t,n,r),h=m.attributes.uv,g=Ed[e],_=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t,r=h.getX(n)*_[e][0]/g+d,i=h.getY(n)*_[e][1]/g+f;p&&(e===2||e===3)?h.setXY(n,i,r):h.setXY(n,r,i)}return Vd(m,c,l,u),m.translate(i,a,o),zd(m,s,X.paint)}function qd(e,t,n,r=0){let i=new B;return i.setAttribute(`position`,new U([...e,...t,...n],3)),r&&i.setAttribute(`uv`,new U([e[2]*r,e[1]*r,t[2]*r,t[1]*r,n[2]*r,n[1]*r],2)),i.computeVertexNormals(),i}function Jd(e,t,n,r,i,a=X.snow){let o=[-t,r,-e],s=[t,r,-e],c=[t,r,e],l=[-t,r,e],u=[-t,r+n,0],d=[t,r+n,0],f=[l,c,d,l,d,u,s,o,u,s,u,d,c,s,d,o,l,u,o,s,c,o,c,l],p=new B;return p.setAttribute(`position`,new U(f.flat(),3)),p.computeVertexNormals(),zd(p,i,a)}function Yd(e,t,n,r){let i=Math.max(3,Math.min(14,Math.ceil(e/1.4))),a=Math.max(3,Math.min(6,Math.ceil(t/1.1))),o=[],s=[],c=(e,t)=>{let n=Math.max(0,Math.min(1,t/e));return n*n*(3-2*n)};for(let s=0;s<=a;s++)for(let l=0;l<=i;l++){let u=l/i,d=s/a,f=c(.42,Math.min(u,1-u)*e)*c(.3,Math.min(d,1-d)*t);o.push((u-.5)*e,n*f*(.8+r()*.32)-.02,(d-.5)*t)}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*(i+1)+t,r=n+1,a=n+i+1,o=a+1;s.push(n,a,r,r,a,o)}let l=new B;return l.setAttribute(`position`,new U(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function Xd(e,t,n,r,i,a,o=0){let s=new h(e,t),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setXY(e,n[0]+c.getX(e)*n[2],n[1]+c.getY(e)*n[3]);return o&&s.rotateY(o),s.translate(r,i,a),zd(s,16777215,X.plastic)}var Zd=()=>({flat:[],wood:[],iron:[],concrete:[],atlas:[],net:[],banner:[]});function Qd(e,t){for(let n of Object.values(e))for(let e of n)e.applyMatrix4(t);return e}function $d(e){let t={value:0},n={value:1},r=(t,n,r)=>{e(t);let i=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{i(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\nreflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * ${Ad.toFixed(2)};`),r&&r(e)},t.customProgramCacheKey=()=>`karakol_resort_${n}_v1`,t},i=e=>{e.uniforms.uGlow=t,e.uniforms.uDay=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute vec3 aPbr;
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
        }`)},a=r(new de({vertexColors:!0}),`flat`,i),o=r(new de({vertexColors:!0}),`rope`,e=>{i(e),e.vertexShader=e.vertexShader.replace(`vPbr = aPbr;`,`vPbr = aPbr;
      #ifdef USE_INSTANCING
        float ropeDist = length((modelViewMatrix * instanceMatrix * vec4(position, 1.0)).xyz);
      #else
        float ropeDist = length((modelViewMatrix * vec4(position, 1.0)).xyz);
      #endif
      transformed += normal * clamp(ropeDist * 0.00036 - 0.03, 0.0, 0.11);`)}),s=r(new de({vertexColors:!0}),`tinted`,e=>{i(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute float aMask;
attribute vec3 aTintA;
attribute vec3 aTintB;
#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        if (aMask > 1.5) vColor.rgb *= aTintB;
        else if (aMask > 0.5) vColor.rgb *= aTintA;`)}),c=(e,t,n,r)=>{let i=new Oe(new Uint8Array([e,t,n,255]),1,1);return i.wrapS=v,i.wrapT=v,r&&(i.colorSpace=E),i.needsUpdate=!0,i},l=new x,u=(e,t,n)=>{let i=Dd[e],a=r(new de({vertexColors:!0,roughness:t,metalness:n,map:c(i[0]*255,i[1]*255,i[2]*255,!0),normalMap:c(128,128,255,!1),normalScale:new ke(.9,.9)}),`textured`,null);e===`iron`&&a.color.setScalar(jd);let o=(t,n,r)=>l.load(`${Td}${Od[e]}_${n}.webp`,e=>{e.wrapS=v,e.wrapT=v,e.anisotropy=8,r&&(e.colorSpace=E),a[t].dispose(),a[t]=e});return o(`map`,`albedo`,!0),o(`normalMap`,`normal`,!1),a};return{glow:t,day:n,flat:a,rope:o,tinted:s,net:r(new de({map:(()=>{let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128),t.strokeStyle=`#d9262e`,t.lineWidth=9,t.beginPath();for(let e=-128;e<=256;e+=64)t.moveTo(e,0),t.lineTo(e+128,128),t.moveTo(e+128,0),t.lineTo(e,128);t.stroke();let n=new Kt(e);return n.colorSpace=E,n.wrapS=v,n.wrapT=v,n.anisotropy=4,n})(),alphaTest:.42,side:2,roughness:.8}),`net`,null),wood:u(`wood`,.82,0),iron:u(`iron`,.52,.22),concrete:u(`concrete`,.9,0),atlas:r(new de({roughness:.55}),`atlas`,null),banner:r(new de({roughness:.6}),`banner`,null)}}var ef=class{constructor(e){this.cell=e,this.cells=new Map,this.lods=[]}setDetailScale(e){for(let t of this.lods)for(let n of t.levels)n.baseDistance??=n.distance,n.distance=n.baseDistance*e}add(e,t,n,r){let i=`${Math.floor(e/this.cell)}:${Math.floor(n/this.cell)}`,a=this.cells.get(i);a||(a={sx:0,sy:0,sz:0,n:0,levels:[Zd(),Zd(),Zd()]},this.cells.set(i,a)),a.sx+=e,a.sy+=t,a.sz+=n,a.n+=1,r.forEach((e,t)=>{for(let n of Object.keys(e))a.levels[t][n].push(...e[n])})}build(e,t){let n=0;for(let r of this.cells.values()){let i=r.sx/r.n,a=r.sy/r.n,o=r.sz/r.n,s=new He;s.position.set(i,a,o);let c=10,l=r.levels.map(e=>{let r=new xt;for(let s of Object.keys(e)){if(!e[s].length)continue;let l=ec(e[s]);for(let t of e[s])t.dispose();l.translate(-i,-a,-o),l.computeBoundingSphere(),c=Math.max(c,l.boundingSphere.center.length()+l.boundingSphere.radius),r.add(new Le(l,t[s])),n+=1}return r});s.addLevel(l[0],0,.06),s.addLevel(l[1],130+c*.9,.06),s.addLevel(l[2],520+c,.06),e.add(s),this.lods.push(s)}return this.cells.clear(),n}},tf=class extends It{constructor(e){super(),this.isLOD=!0,this.autoUpdate=!0,this.onCull=e}update(e){this.onCull(e)}},nf=class{constructor(e,t,n,r,i,a=!1){let o=t;this.tintA=null,this.tintB=null,a&&(this.tintA=new ht(new Float32Array(r*3),3).setUsage(Ae),this.tintB=new ht(new Float32Array(r*3),3).setUsage(Ae),o.setAttribute(`aTintA`,this.tintA),o.setAttribute(`aTintB`,this.tintB)),this.mesh=new ct(o,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ae),this.mesh.count=0,this.mesh.visible=!1,this.capacity=r,this.n=0,e.add(this.mesh)}begin(){this.n=0}get full(){return this.n>=this.capacity}push(e,t,n){let r=this.n++;this.mesh.instanceMatrix.array.set(e,r*16),t&&(this.tintA.array[r*3]=t.r,this.tintA.array[r*3+1]=t.g,this.tintA.array[r*3+2]=t.b),n&&(this.tintB.array[r*3]=n.r,this.tintB.array[r*3+1]=n.g,this.tintB.array[r*3+2]=n.b)}end(){let e=this.mesh;if(e.count=this.n,e.visible=this.n>0,!this.n)return;let t=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0};t(e.instanceMatrix,16),this.tintA&&(t(this.tintA,3),t(this.tintB,3))}},rf=class{constructor(e,t,n,r,i=24){this.items=t,this.levels=n.map((n,i)=>({max:n.max,pool:new nf(e,n.geo,n.mat,Math.max(1,n.capacity??t.length),`${r}_lod${i}`,!!n.tints)})),this.groups=[];for(let e=0;e<t.length;e+=i){let n=t.slice(e,e+i),r=new y;for(let e of n)r.expandByPoint(Z(e.x,e.y,e.z));let a=r.getBoundingSphere(new C),o=n.reduce((e,t)=>Math.max(e,t.r),0);this.groups.push({run:n,x:a.center.x,y:a.center.y,z:a.center.z,r:a.radius+o})}}update(e,t,n=null){for(let e of this.levels)e.pool.begin();let r=this.levels[this.levels.length-1];for(let i of this.groups)if(t(i.x,i.y,i.z,i.r))for(let a of i.run){if(n&&n(a)||!t(a.x,a.y,a.z,a.r))continue;let i=(a.x-e.x)**2+(a.y-e.y)**2+(a.z-e.z)**2;if(!(i>r.max*r.max)){for(let e of this.levels)if(i<=e.max*e.max&&!e.pool.full){e.pool.push(a.m,a.tint,a.tint);break}}}for(let e of this.levels)e.pool.end()}};function af(e,t=null){let n=t?.frame??2896443,r=t?.seat??(e===3?13116459:1920916),i=t?.hanger??(e===3?16106001:15761434),a=13028564,o=e*.29,s=o+.09,c=[];c.push(Q(.13,.15,.46,0,.03,0,2237996,X.dark)),c.push(Wd(Z(0,0,0),Z(.2,-.14,0),.036,n,X.dark)),c.push(Q(.11,.17,.2,.2,-.17,0,2237996,X.dark));let l=new be([Z(.2,-.2,.01),Z(.2+(s-.2)*.45,-.62,.08),Z(s-.02,-1.25,.2),Z(s,-1.95,.3),Z(s,-2.55,.35),Z(s-.07,-2.82,.36),Z(s-.28,-2.9,.35),Z(0,-2.92,.35),Z(-s+.28,-2.9,.35),Z(-s+.07,-2.82,.36),Z(-s,-2.55,.35),Z(-s,-2.22,.345),Z(-s+.04,-2.13,.34)],!1,`catmullrom`,.35);c.push(zd(new yt(l,56,.042,9,!1),i,X.paint)),c.push(Gd(.05,-s+.04,-2.13,.34,i,X.paint,1,1,1,8,5));for(let e of[-o*.55,o*.55])c.push(Wd(Z(e,-2.76,.3),Z(e,-2.9,.35),.024,n,X.steel,6));c.push(Ud(.034,.034,o*2+.1,0,-2.13,.34,n,X.steel,`x`,8)),c.push(Ud(.03,.03,o*2+.06,0,-2.76,.28,n,X.steel,`x`,8)),c.push(Ud(.026,.026,o*2+.06,0,-2.77,-.22,n,X.steel,`x`,8));for(let e of[-1,1]){let t=e*o;c.push(Wd(Z(t,-2.13,.34),Z(t,-2.7,.33),.026,n,X.steel,7)),c.push(Wd(Z(t,-2.7,.33),Z(t,-2.76,.26),.026,n,X.steel,7)),c.push(Wd(Z(t,-2.76,.26),Z(t,-2.77,-.22),.026,n,X.steel,7)),c.push(Wd(Z(t+e*.03,-2.17,.33),Z(t+e*.03,-2.24,-.37),.017,a,X.galv,12)),c.push(Gd(.032,t+e*.03,-2.17,.33,n,X.dark,1,1,1,7,5)),c.push(Gd(.0215,t+e*.03,-2.24,-.37,a,X.galv,1,1,1,14,10)),c.push(Wd(Z(t+e*.03,-2.181,.25),Z(t+e*.03,-2.215,-.09),.026,1382429,X.rubber,12))}c.push(Ud(.018,.018,o*2+.06,0,-2.24,-.37,a,X.galv,`x`,14));let u=e===3?[-o/3,o/3]:[0];for(let e of u)c.push(Wd(Z(e,-2.24,-.37),Z(e,-3.28,-.44),.015,a,X.galv,12));c.push(Ud(.02,.02,o*2-.04,0,-3.3,-.44,a,X.galv,`x`,8));for(let t=0;t<e;t++){let n=e===1?0:-o+o*2*(t+.5)/e,i=o*2/e-.035;c.push(Hd(i,.07,.5,.03,n,-2.72,.035,r,X.fabric)),c.push(Hd(i,.48,.07,.03,n,-2.43,.315,r,X.fabric,-.1)),c.push(Q(.2,.05,.11,n,-3.3,-.44,1382429,X.rubber))}c.push(Q(.34,.15,.012,0,-2.3,.372,15856629,X.plastic,-.1));let d=[Q(.1,.14,.34,.04,0,0,2237996,X.dark),Wd(Z(.16,-.12,0),Z(s-.02,-1.25,.2),.05,i,X.paint,4),Wd(Z(s-.02,-1.25,.2),Z(s,-2.55,.35),.05,i,X.paint,4),Wd(Z(s,-2.55,.35),Z(s-.14,-2.88,.35),.05,i,X.paint,4),Wd(Z(s-.14,-2.88,.35),Z(-s+.14,-2.88,.35),.05,i,X.paint,4),Wd(Z(-s+.14,-2.88,.35),Z(-s,-2.55,.35),.05,i,X.paint,4),Wd(Z(-s,-2.55,.35),Z(-s,-2.13,.34),.05,i,X.paint,4),Q(o*2+.08,.05,.06,0,-2.13,.34,n,X.steel),Q(o*2,.07,.52,0,-2.72,.04,r,X.fabric),Q(o*2,.5,.08,0,-2.44,.31,r,X.fabric,-.1),Q(o*2+.05,.03,.03,0,-2.24,-.37,a,X.galv),Q(o*2,.03,.07,0,-3.3,-.44,n,X.steel)];for(let e of[-1,1])d.push(Q(.035,.62,.035,e*o,-2.43,.33,n,X.steel)),d.push(Q(.026,.026,.72,e*(o+.03),-2.2,-.02,a,X.galv));d.push(Q(.022,1.05,.022,0,-2.76,-.4,a,X.galv));let f=[Wd(Z(.16,-.1,0),Z(s,-1.3,.2),.07,i,X.paint,3),Wd(Z(s,-1.3,.2),Z(s,-2.85,.35),.07,i,X.paint,3),Q(o*2,.07,.5,0,-2.72,.04,r,X.fabric),Q(o*2,.52,.08,0,-2.44,.31,r,X.fabric)];return[ec(c),ec(d),ec(f)]}var of=[`ski_helmet`,`ski_beanie`,`board`,`kid`];function sf(e){let t=[15320744,14265734,12881768][e===`kid`?0:e===`board`?2:1],n=e===`board`?3817287:1777188,r=[],i=new s(.19,.3,3,10);if(i.scale(1.08,1,.82),i.rotateX(-.08),i.translate(0,-2.34,.15),r.push(zd(i,16777215,X.fabric,1)),r.push(Gd(.13,-.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(Gd(.13,.15,-2.16,.15,16777215,X.fabric,1,.8,.9,8,5,1)),r.push(Ud(.085,.11,.09,0,-2.05,.13,16777215,X.fabric,`y`,10,1)),r.push(Gd(.2,0,-2.6,.09,16777215,X.fabric,1.04,.62,1,10,6,2)),r.push(Gd(.112,0,-1.91,.1,t,X.fabric,.92,1.08,1,10,7)),e===`ski_beanie`){let e=new _e(.128,10,5,0,Math.PI*2,0,Math.PI*.52);e.rotateX(.5),e.translate(0,-1.875,.115),r.push(zd(e,16777215,X.fabric,1));let t=new N(.126,.13,.05,10);t.rotateX(.5),t.translate(0,-1.872,.112),r.push(zd(t,15856629,X.fabric)),r.push(Gd(.04,0,-1.76,.17,15856629,X.fabric,1,1,1,6,4))}else{let t=new _e(.142,12,6,0,Math.PI*2,0,Math.PI*.6);t.scale(1,.96,1.1),t.rotateX(.62),t.translate(0,-1.875,.125),r.push(zd(t,e===`board`?3120708:e===`kid`?15908884:15330543,X.plastic)),r.push(Q(.03,.012,.16,0,-1.75,.16,1777188,X.plastic,.62))}r.push(Hd(.205,.085,.05,.022,0,-1.895,-.012,1316636,X.plastic)),r.push(Hd(.175,.06,.02,.009,0,-1.895,-.04,e===`ski_beanie`?1871832:e===`board`?3129201:15764480,X.lens)),r.push(Ud(.117,.117,.035,0,-1.895,.1,1316636,X.fabric,`y`,10,0,!0)),r.push(Ud(.09,.098,.07,0,-2,.08,2831426,X.fabric,`y`,9));for(let t of[-1,1]){let i=Z(t*.215,-2.17,.14),a=Z(t*.3,-2.42,.02),o=Z(t*.26,-2.25,-.32);r.push(Wd(i,a,.066,16777215,X.fabric,7,1)),r.push(Wd(a,o,.056,16777215,X.fabric,7,1)),r.push(Gd(.066,a.x,a.y,a.z,16777215,X.fabric,1,1,1,7,4,1)),r.push(Gd(.062,o.x,o.y-.005,o.z-.02,1513758,X.fabric,1,.85,1.25,7,5));let s=Z(t*.105,-2.63,.05),c=Z(t*.12,-2.64,-.33),l=Z(t*.125,-3.1,-.42);if(r.push(Wd(s,c,.09,16777215,X.fabric,8,2)),r.push(Gd(.092,c.x,c.y,c.z,16777215,X.fabric,1,1,1,8,5,2)),r.push(Wd(c,l,.076,16777215,X.fabric,8,2)),r.push(Hd(.125,.2,.2,.04,t*.125,-3.16,-.43,n,X.plastic)),r.push(Hd(.12,.075,.33,.03,t*.125,-3.255,-.49,n,X.plastic)),r.push(Q(.128,.018,.04,t*.125,-3.15,-.43,11384253,X.galv)),e!==`board`){let n=e===`kid`?1860824:14231086;r.push(Q(.085,.022,1.3,t*.125,-3.305,-.58,n,X.plastic)),r.push(Q(.08,.018,.26,t*.125,-3.272,-1.34,n,X.plastic,.42)),r.push(Q(.08,.018,.14,t*.125,-3.285,.13,n,X.plastic,-.3)),r.push(Q(.095,.05,.3,t*.125,-3.285,-.49,2830392,X.dark)),r.push(Wd(Z(t*.33,-2.22,-.33),Z(t*.37,-3.32,.12),.009,11384253,X.galv,5)),r.push(Ud(.05,.05,.012,t*.365,-3.2,.07,1382429,X.rubber,`y`,7))}}if(e===`board`){let e=new ic(.29,.022,1.52,1,.01);e.rotateX(-.12),e.rotateY(.14),e.translate(.02,-3.325,-.62),r.push(zd(e,7358696,X.plastic)),r.push(Q(.27,.03,.09,.02,-3.3,-.3,1316636,X.dark)),r.push(Q(.27,.03,.09,0,-3.34,-.86,1316636,X.dark))}e===`ski_beanie`&&(r.push(Hd(.31,.42,.16,.05,0,-2.3,.33,2831426,X.fabric)),r.push(Hd(.24,.16,.05,.02,0,-2.38,.42,15227148,X.fabric)));let a=ec(r);return e===`kid`&&(a.translate(0,2.685,-.05),a.scale(.8,.8,.8),a.translate(0,-2.685,.05)),a}function cf(e){let t=[],n=new s(.2,.32,1,6);n.scale(1.05,1,.82),n.translate(0,-2.33,.14),t.push(zd(n,16777215,X.fabric,1)),t.push(Gd(.14,0,-1.89,.1,e?3120708:15330543,X.plastic,1,1,1.05,7,4)),t.push(Q(.2,.07,.05,0,-1.9,-.035,15764480,X.lens));for(let n of[-1,1])t.push(Wd(Z(n*.22,-2.17,.14),Z(n*.27,-2.28,-.3),.06,16777215,X.fabric,4,1)),t.push(Wd(Z(n*.11,-2.63,.05),Z(n*.12,-2.64,-.33),.09,16777215,X.fabric,4,2)),t.push(Wd(Z(n*.12,-2.64,-.33),Z(n*.125,-3.14,-.42),.075,16777215,X.fabric,4,2)),t.push(Q(.12,.16,.3,n*.125,-3.21,-.47,1777188,X.plastic)),e||t.push(Q(.085,.022,1.55,n*.125,-3.305,-.62,14231086,X.plastic));return e&&t.push(Q(.29,.024,1.5,.02,-3.32,-.62,7358696,X.plastic,-.12,.14)),ec(t)}function lf(){return ec([Q(.4,.62,.34,0,-2.34,.14,16777215,X.fabric,0,0,0,1),Q(.22,.24,.24,0,-1.92,.1,2106668,X.plastic),Q(.34,.16,.48,0,-2.66,-.12,16777215,X.fabric,0,0,0,2),Q(.3,.56,.14,0,-3,-.38,16777215,X.fabric,0,0,0,2)])}function uf(e=13183530){let t=sd*.5,n=(e,n)=>{let r=new M(t,.12,n,e);return r.rotateX(Math.PI/2),r},r=[zd(n(48,8),e,X.paint)],i=new M(t,.062,6,48);i.rotateX(Math.PI/2),i.scale(1.016,1.5,1.016),r.push(zd(i,1382429,X.rubber)),r.push(Ud(.46,.46,.5,0,0,0,2830392,X.dark,`y`,18)),r.push(Ud(.3,.3,.72,0,0,0,8818326,X.steel,`y`,14));for(let t=0;t<8;t++){let n=t/8*Math.PI*2,i=Math.cos(n),a=Math.sin(n);r.push(Wd(Z(i*.4,.12,a*.4),Z(i*2.02,.03,a*2.02),.05,e,X.paint,6)),r.push(Wd(Z(i*.4,-.12,a*.4),Z(i*2.02,-.03,a*2.02),.05,e,X.paint,6))}let a=[zd(n(20,4),e,X.paint),Ud(.42,.42,.5,0,0,0,2830392,X.dark,`y`,8)];for(let n=0;n<4;n++){let r=n/4*Math.PI;a.push(Wd(Z(Math.cos(r)*-2.1,0,Math.sin(r)*-2.1),Z(Math.cos(r)*t,0,Math.sin(r)*t),.06,e,X.paint,3))}return[ec(r),ec(a)]}function df(e,t,n,r=!1,i=!1){let a=9146518,o=2830392,s=[];s.push(Ud(r?.6:.98,r?.62:1.08,.7,0,-.1,0,10328720,X.fabric,`y`,16)),s.push(Ud(.58,.6,.06,0,.27,0,o,X.dark,`y`,16));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;s.push(Ud(.03,.03,.1,Math.cos(t)*.5,.32,Math.sin(t)*.5,11384253,X.galv,`y`,6))}i||(s.push(Ud(.6,.62,2.3,0,1.4,0,15227148,X.fabric,`y`,16)),s.push(Ud(.612,.622,.3,0,2,0,15856629,X.fabric,`y`,16)),s.push(Ud(.612,.622,.3,0,.9,0,15856629,X.fabric,`y`,16)));let c=e+.46,l=e=>.42-.15*e/c;s.push(Ud(l(c),l(0),c,0,c/2,0,a,X.steel,`y`,14));for(let e=5.5;e<c-1;e+=5.5)s.push(Ud(l(e)+.045,l(e)+.045,.05,0,e,0,o,X.dark,`y`,14));let u=.42;if(!i){for(let e of[-1,1]){s.push(Q(.035,c-1.1,.035,e*.17,1.1+(c-1.1)/2,u,11384253,X.galv));for(let t=3;t<c;t+=3)s.push(Q(.03,.03,.21999999999999997,e*.17,t,.31,o,X.dark))}for(let e=2.6;e<c-.2;e+=.32)s.push(Q(.34,.018,.022,0,e,u,11384253,X.galv))}let d=new Ht().makeTranslation(0,e,0),f=[],p=4.32;f.push(Q(p,.3,.34,0,.62,0,a,X.steel)),f.push(Q(4.36,.03,.38,0,.785,0,o,X.dark)),f.push(Q(.62,.72,.52,0,.28,0,a,X.steel));for(let e of[-1,1])f.push(Wd(Z(e*.28,-.02,0),Z(e*1.15,.47,0),.05,a,X.steel,6));if(!i){f.push(Q(4.220000000000001,.03,.46,0,.42,.42,8818326,X.galv));for(let e=-1.9;e<=1.91;e+=.95)f.push(Q(.025,.72,.025,e,.78,.64,15908884,X.paint)),f.push(Q(.025,.025,.28,e,.42,.28,o,X.dark));f.push(Q(4.220000000000001,.025,.025,0,1.13,.64,15908884,X.paint)),f.push(Q(4.220000000000001,.02,.02,0,.8,.64,15908884,X.paint))}f.push(Hd(p*(.7+n()*.25),.09,.3,.04,(n()-.5)*.3,.84,0,kd,X.snow));let m=.17;for(let e of[-1,1]){let n=e*sd*.5,r=[];r.push(Q(.05,.1,2.2,n-e*.09,-.19,0,4870750,X.steel)),r.push(Q(.05,.1,2.2,n+e*.09,-.19,0,4870750,X.steel)),r.push(Ud(.05,.05,.26,n,-.19,0,o,X.dark,`x`,8));for(let e of[-.84,-.28,.28,.84])r.push(Ud(m,m,.075,n,-.185,e,1382429,X.rubber,`x`,14)),r.push(Ud(m*.68,m*.68,.095,n,-.185,e,11384253,X.galv,`x`,10)),r.push(Ud(.028,.028,.24,n,-.185,e,o,X.dark,`x`,6));let i=new Ht().makeRotationX(-t);for(let e of r)e.translate(-n,0,0),e.applyMatrix4(i),e.translate(n,0,0),f.push(e);f.push(Q(.09,.9,.16,n-e*.17,.2,0,a,X.steel)),f.push(Q(.26,.09,.16,n-e*.08,-.2,0,a,X.steel))}for(let e of f)e.applyMatrix4(d),s.push(e);return ec(s)}function ff(){let e=new N(.28,.42,1,7,1,!0);return e.translate(0,.5,0),ec([zd(e,9146518,X.steel)])}function pf(){let e=[Q(4.32,.32,.36,0,.62,0,9146518,X.steel),Q(.6,.72,.5,0,.28,0,9146518,X.steel),Q(sd*.8,.09,.3,0,.82,0,kd,X.snow)];for(let t of[-1,1])e.push(Q(.2,.26,2.1,t*sd*.5,-.17,0,2830392,X.dark)),e.push(Q(.09,.8,.16,t*(sd*.5-.17),.2,0,9146518,X.steel));return ec(e)}function mf(e,t,n,r,i,a,o){let s=Zd(),c=Zd(),l=Zd(),u=e?1859512:13183530,d=5660781,f=2830392,p=15908884,m=(e,t,n,r)=>Math.min(o(e-n,t-r),o(e+n,t-r),o(e+n,t+r),o(e-n,t+r),o(e,t)),h=m(0,0,.58,1.7)-.3,g=.65-h;s.concrete.push(Kd(`concrete`,1.16,g,3.4,0,h+g/2,0,14870254)),s.flat.push(Ud(.46,.56,4.55,0,2.875,0,d,X.steel,`y`,16));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push(Wd(Z(e*.4,.62,t*1.45),Z(e*.28,2.9,t*.38),.075,d,X.steel,8)),s.flat.push(Q(.3,.05,.34,e*.4,.66,t*1.45,f,X.dark));for(let e=1.7;e<4.8;e+=1.4)s.flat.push(Ud(.56,.56,.05,0,e,0,4541784,X.dark,`y`,16));s.flat.push(Ud(.34,.34,1.3,0,5.82,0,8818326,X.steel,`y`,14));let _=6.82;s.iron.push(Kd(`iron`,3.3,1.34,5,0,_,0,u,0,0,0,a()*2)),s.flat.push(Q(3.42,.09,5.12,0,6.140000000000001,0,f,X.dark)),s.flat.push(Q(3.42,.09,5.12,0,7.5,0,f,X.dark));for(let e of[-1,1]){s.flat.push(Q(.03,.5,1.4,e*1.665,_,1.1,1780797,X.dark));for(let t=0;t<5;t++)s.flat.push(Q(.035,.04,1.3,e*1.672,6.640000000000001+t*.09,1.1,8818326,X.galv))}let v=3.95,y=[-3.4,4.3];for(let e of[-1,1]){for(let t of y){let n=o(e*v,t),r=7.5;s.concrete.push(Kd(`concrete`,.62,.5,.62,e*v,n+.02,t,14870254)),s.flat.push(Q(.24,r-n+.1,.24,e*v,(r+n-.1)/2,t,d,X.steel)),s.flat.push(Wd(Z(e*v,6.75,t),Z(e*1.65,7.45,t),.07,d,X.steel,6))}s.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}for(let e of y)s.flat.push(Q(v*2,.26,.2,0,7.5,e,d,X.steel));let b=4.5,x=.24,S=10.6,C=.45,w=7.640000000000001,T=Math.tan(x)*b,E=b/Math.cos(x);for(let e of[-1,1]){let t=e*b/2,n=w+T/2;s.iron.push(Kd(`iron`,E,.1,S,t,n,C,u,0,0,-e*x,0,0,!0)),s.flat.push(Q(.1,.34,10.66,e*4.52,7.580000000000001,C,f,X.dark));let r=Yd(E*.96,10.4,.36,a);r.rotateZ(-e*x),r.translate(t-e*.02+Math.sin(e*x)*.05,n+.06,C),s.flat.push(zd(r,kd,X.snow)),c.flat.push(Q(E,.14,S,t,n,C,Bd(`iron`,u),X.paint,0,0,-e*x)),c.flat.push(Q(E*.96,.16,10.4,t,n+.11,C,kd,X.snow,0,0,-e*x)),l.flat.push(Q(E,.3,S,t,n+.05,C,kd,X.snow,0,0,-e*x))}s.flat.push(Hd(.6,.2,10.299999999999999,.08,0,w+T+.09,C,kd,X.snow));for(let e of[-1,1]){let t=C+e*S/2;s.flat.push(Q(9.2,.3,.09,0,7.61,t,f,X.dark));let n=Bd(`iron`,u),r=[-4.5,w,t],i=[b,w,t],a=[0,w+T,t],o=e>0?qd(r,i,a):qd(i,r,a);s.flat.push(zd(o,n,X.paint)),c.flat.push(zd(o.clone(),n,X.paint));for(let e of[-1,1])s.flat.push(Q(E+.1,.2,.09,e*b/2,w+T/2+.03,t,u,X.paint,0,0,-e*x))}let D=r.get(`lift:${i}`);D&&(s.flat.push(Q(4.5,1.12,.1,0,7.76,5.779999999999999,f,X.dark)),s.atlas.push(Xd(4.3,.96,D,0,7.76,5.84)),c.atlas.push(Xd(4.3,.96,D,0,7.76,5.84)));let O=t*v,k=[.6,3.2,5.8,8.4,11,13.6];k.forEach((e,t)=>{let n=o(O,e);if(s.flat.push(Q(.05,1.2,.05,O,n+.5,e,p,X.paint)),!t)return;let r=k[t-1],i=o(O,r);s.flat.push(Wd(Z(O,i+1.06,r),Z(O,n+1.06,e),.026,p,X.paint,6)),s.flat.push(Wd(Z(O,i+.6,r),Z(O,n+.6,e),.018,p,X.paint,5)),c.flat.push(Wd(Z(O,i+1.06,r),Z(O,n+1.06,e),.04,p,X.paint,3))});let A=r.get(e?`ПОСАДКА`:`ВЫСАДКА`);if(A){let e=t*4.75;for(let t of[-.62,.62]){let n=o(e+t,9)-.15;s.flat.push(Q(.07,3.5-n,.07,e+t,(3.5+n)/2,9,f,X.dark))}s.flat.push(Q(1.62,.78,.05,e,3.16,9.05,f,X.dark)),s.atlas.push(Xd(1.5,.67,A,e,3.16,9.082)),c.atlas.push(Xd(1.5,.67,A,e,3.16,9.082))}s.flat.push(Q(.2,.46,.14,t*v,3.2,y[1]+.2,1316636,X.dark)),s.flat.push(Gd(.05,t*v,3.34,y[1]+.28,14231086,X.plastic,1,1,1,6,4)),s.flat.push(zd(new _e(.05,6,4).translate(t*v,3.16,y[1]+.28),3120708,[.15,0,.8]));let j=2.8,M=3.3,N=2.42,P=-Math.sign(n),ee=e?13149564:11832936,F=m(n,0,1.5,1.75)-.25;s.concrete.push(Kd(`concrete`,3,.35-F,3.5,n,(.35+F)/2,0,14475496)),s.wood.push(Kd(`wood`,j,N,M,n,1.53,0,ee,0,0,0,a()*2,a()));for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.flat.push(Q(.14,N,.14,n+e*j/2,1.53,t*M/2,6047280,X.fabric));let te=(e,t,n,r,i,a,o)=>Q(e,t,n,r,i,a,2373709,[X.glass[0],X.glass[1],o]),I=n+P*1.4149999999999998;s.flat.push(Q(.05,1.28,2.62,I,1.82,0,2830392,X.dark)),s.flat.push(te(.06,1.12,2.46,I+P*.012,1.82,0,.9));for(let e of[-.82,0,.82])s.flat.push(Q(.075,1.12,.05,I+P*.018,1.82,e,2830392,X.dark));s.flat.push(Q(.2,.05,2.74,I+P*.06,1.15,0,15330543,X.paint)),s.flat.push(Q(1.3,.92,.05,n,1.9,1.67,2830392,X.dark)),s.flat.push(te(1.16,.8,.06,n,1.9,1.68,.7)),s.flat.push(Q(.05,1.95,.92,n-P*1.4149999999999998,1.3,.5,4008991,X.paint)),s.flat.push(Gd(.035,n-P*1.45,1.3,.2,11384253,X.galv,1,1,1,6,4));let ne=-P*.17;s.iron.push(Kd(`iron`,3.5,.08,4,n,2.9799999999999995,0,u,0,0,ne,0,0,!0));let L=Yd(3.3499999999999996,3.8499999999999996,.3,a);L.rotateZ(ne),L.translate(n,3.0299999999999994,0),s.flat.push(zd(L,kd,X.snow)),s.flat.push(Ud(.075,.075,1.25,n-P*.7,3.4299999999999997,-.8,4804695,X.steel,`y`,8)),s.flat.push(Ud(.13,.09,.09,n-P*.7,4.06,-.8,3422784,X.steel,`y`,8)),c.flat.push(Q(1.16,.65-h,3.2,0,(.65+h)/2,0,Bd(`concrete`,14870254),X.fabric)),c.flat.push(Ud(.48,.56,4.9,0,2.75,0,d,X.steel,`y`,8)),c.flat.push(Q(3.3,1.34,5,0,_,0,Bd(`iron`,u),X.paint));for(let e of[-1,1]){for(let t of y){let n=o(e*v,t)-.1;c.flat.push(Q(.24,7.5-n,.24,e*v,(7.5+n)/2,t,d,X.steel))}c.flat.push(Q(.2,.28,8.5,e*v,7.52,.45,d,X.steel))}c.flat.push(Q(j,2.7399999999999998-F,M,n,(2.7399999999999998+F)/2,0,Bd(`wood`,ee),X.fabric)),c.flat.push(te(.05,1.12,2.46,I,1.82,0,.9)),c.flat.push(Q(3.5,.26,4,n,3.0199999999999996,0,kd,X.snow,0,0,ne)),l.flat.push(Q(1,6-h,1,0,(6+h)/2,0,d,X.steel)),l.flat.push(Q(3.3,1.3,5,0,_,0,Bd(`iron`,u),X.paint));for(let e of[-1,1]){let t=m(e*v,.45,.15,4)-.1;l.flat.push(Q(.3,7.5-t,8,e*v,(7.5+t)/2,.45,4870750,X.steel))}return l.flat.push(Q(j,2.87-F,M,n,(2.87+F)/2,0,Bd(`wood`,ee),X.fabric)),l.flat.push(Q(3.3,.3,3.8,n,3.0799999999999996,0,kd,X.snow)),[s,c,l]}function hf(){let e=14231086,t=2040617,n=8818326,r=Zd(),i=Zd(),a=Zd(),o=r.flat;o.push(Hd(2.56,.86,3.5,.12,0,1.2,-.15,e,X.paint)),o.push(Hd(2.3,.5,1.3,.1,0,1.82,1.02,e,X.paint));for(let e=0;e<6;e++)o.push(Q(1.7,.025,.06,0,2.08,.62+e*.16,2830392,X.dark));o.push(Q(2.58,.07,3.54,0,.92,-.15,15856629,X.paint)),o.push(Hd(2.08,1.14,1.82,.14,0,2.2,-.62,e,X.paint));let s=[X.glass[0],X.glass[1],.1];o.push(Q(1.86,.66,.05,0,2.34,-1.53,1780797,s,-.14));for(let e of[-1,1])o.push(Q(.05,.62,1.46,e*1.03,2.34,-.62,1780797,s));o.push(Q(1.8,.56,.05,0,2.34,.3,1780797,s)),o.push(Q(.05,.66,.05,0,2.34,-1.54,t,X.dark)),o.push(Hd(2.14,.08,1.9,.03,0,2.8,-.62,t,X.dark)),o.push(Hd(1.86,.14,1.66,.06,0,2.9,-.62,kd,X.snow)),o.push(Q(1.5,.08,.12,0,2.98,-1.32,t,X.dark));for(let e of[-.56,-.19,.19,.56])o.push(Q(.26,.11,.05,e,2.98,-1.39,16774358,[.15,0,.5]));o.push(Ud(.09,.11,.16,.7,3.06,.05,16755021,[.15,0,.7],`y`,10));for(let e of[-1,1]){let n=e*1.54;o.push(Hd(.92,.84,4.3,.34,n,.43,-.05,t,X.rubber));for(let e=-2.1;e<=2.05;e+=.26)o.push(Q(.96,.05,.07,n,.015,e,3422784,X.dark));for(let e=-1.9;e<=1.91;e+=.27)o.push(Q(.96,.045,.07,n,.86,e,3422784,X.dark));for(let t of[-1.62,-.82,-.02,.78,1.58])o.push(Ud(.3,.3,.05,n+e*.47,.42,t,4804695,X.steel,`x`,14));o.push(Q(.18,.08,3.6,e*1.32,.98,-.1,15856629,X.paint))}o.push(Q(4.36,.78,.09,0,.62,-2.72,15330543,X.steel,.16)),o.push(Q(4.4,.08,.3,0,.26,-2.78,8818326,X.galv)),o.push(Q(4.36,.06,.16,0,1.03,-2.62,15764480,X.paint)),o.push(Hd(4.1,.12,.24,.05,0,1.1,-2.6,kd,X.snow));for(let e of[-1,1])o.push(Wd(Z(e*.9,.78,-1.75),Z(e*1.15,.72,-2.62),.075,n,X.steel,8)),o.push(Wd(Z(e*.55,1.42,-1.7),Z(e*.8,1,-2.6),.05,13554906,X.galv,8));o.push(Ud(.34,.34,3.5,0,.42,2.72,3422784,X.dark,`x`,14)),o.push(Q(3.6,.3,.75,0,.72,2.7,e,X.paint)),o.push(Q(3.72,.06,.85,0,.9,2.7,15856629,X.paint)),o.push(Q(3.56,.03,.7,0,.14,3.2,8818326,X.galv,-.12)),o.push(Wd(Z(0,.9,1.62),Z(0,.85,2.4),.09,n,X.steel,8));let c=i.flat;c.push(Q(2.56,.86,3.5,0,1.2,-.15,e,X.paint)),c.push(Q(2.3,.5,1.3,0,1.82,1.02,e,X.paint)),c.push(Q(2.08,1.14,1.82,0,2.2,-.62,e,X.paint)),c.push(Q(2.12,.62,1.86,0,2.34,-.62,1780797,s)),c.push(Q(1.9,.18,1.7,0,2.86,-.62,kd,X.snow)),c.push(Q(4.36,.78,.1,0,.62,-2.72,15330543,X.steel,.16)),c.push(Q(3.6,.62,.9,0,.56,2.72,3422784,X.dark));for(let e of[-1,1])c.push(Q(.92,.84,4.3,e*1.54,.43,-.05,t,X.rubber));return a.flat.push(Q(3.9,1.3,4.3,0,.75,-.05,e,X.paint)),a.flat.push(Q(2.08,1,1.8,0,2.2,-.6,8006190,X.paint)),a.flat.push(Q(4.3,.8,.12,0,.62,-2.7,15330543,X.steel)),[r,i,a]}function gf(e,t,n,r,i,a,o,s,c,l,u=4008991,d=15196628){let f=new Ht().compose(Z(a,o,s),new at().setFromAxisAngle(Z(0,1,0),c),Z(1,1,1)),p=[X.glass[0],X.glass[1],l],m=(e,t)=>{t.applyMatrix4(f),e.push(t)};m(e.flat,Q(r+.16,i+.16,.05,0,0,.01,u,X.paint)),m(e.flat,Q(r,i,.05,0,0,.035,2240575,p)),m(e.flat,Q(r+.1,.07,.07,0,i/2+.01,.06,d,X.paint)),m(e.flat,Q(r+.1,.07,.07,0,-i/2-.01,.06,d,X.paint)),m(e.flat,Q(.07,i,.07,-r/2-.01,0,.06,d,X.paint)),m(e.flat,Q(.07,i,.07,r/2+.01,0,.06,d,X.paint)),m(e.flat,Q(.045,i,.05,0,0,.065,d,X.paint)),m(e.flat,Q(r,.04,.05,0,i*.14,.065,d,X.paint)),m(e.flat,Q(r+.3,.05,.2,0,-i/2-.07,.1,14209733,X.paint)),m(e.flat,Hd(r+.24,.07,.17,.03,0,-i/2-.015,.11,kd,X.snow)),m(t.flat,Q(r+.16,i+.16,.05,0,0,.01,d,X.paint)),m(t.flat,Q(r,i,.05,0,0,.04,2240575,p)),n&&m(n.flat,Q(r,i,.05,0,0,.03,2240575,p))}function _f({w:e,d:t,wallH:n,fullH:r,rise:i,levels:a,style:o,tint:s,roofTint:c,rng:l,signUv:u,localGround:d,look:f=null,dormers:p=!1,awning:m=!1,rack:h=!1}){let g=Zd(),_=Zd(),v=Zd(),y=o===`iron`?`iron`:`wood`,b=Bd(y,s),x=Math.max(.55,r-n+.42),C=r-x,w=x+C/2,T=f?.trim??4863268,E=f?.plinth??13620187,D=f?.outer??4008991,O=f?.frame??15196628;g.concrete.push(Kd(`concrete`,e+.18,x,t+.18,0,x/2,0,E,0,0,0,l()*2,l())),g[y].push(Kd(y,e,C,t,0,w,0,s,0,0,0,l()*3,l()*3)),_.flat.push(Q(e+.1,x,t+.1,0,x/2,0,Bd(`concrete`,E),X.fabric)),_.flat.push(Q(e,C,t,0,w,0,b,X.fabric)),v.flat.push(Q(e,r,t,0,r/2,0,b,X.fabric));for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.flat.push(Q(.2,C,.2,n*e/2,w,r*t/2,T,X.fabric));g.flat.push(Q(e+.1,.14,t+.1,0,r-.07,0,T,X.fabric)),g.flat.push(Q(e+.06,.07,t+.06,0,x+.02,0,T,X.fabric));for(let i=1;i<a;i++)g.flat.push(Q(e+.08,.09,t+.08,0,r-n+i*2.9,0,T,X.fabric));let k=Math.max(1,Math.floor(e/3.2)),A=Math.floor(k/2),j=d(0,t/2)>=d(0,-t/2)?1:-1,M=-e/2+(A+.5)/k*e,N=e>=t,P=N?t:e,ee=N?e:t,F=P/2+.55,te=ee/2+.45,I=Math.atan2(i,F),ne=Math.hypot(F,i),L=Zd(),R=Zd(),re=Zd(),ie=f?.snow??.9,ae=f?.roofFar?Bd(`iron`,c):kd,oe=f?.roofFar?X.paint:X.snow;for(let e of[-1,1]){let t=e*I,n=e*F/2,a=r+i/2,o=Math.cos(I),s=e*Math.sin(I);L.iron.push(Kd(`iron`,te*2,.09,ne,0,a+o*.05,n+s*.05,c,t,0,0,l()*2));let u=Yd(te*2-.2,ne*ie,.3+l()*.14,l);u.rotateX(t);let d=(.98-ie)/2*ne;u.translate(0,a+o*.1+Math.sin(I)*d,n+s*.1-e*Math.cos(I)*d),L.flat.push(zd(u,kd,X.snow)),L.flat.push(Q(te*2+.06,.2,.07,0,r-.06,e*F,T,X.fabric)),L.flat.push(Ud(.065,.065,te*2,0,r-.05,e*(F+.08),8818326,X.galv,`x`,6));for(let e of[-1,1])L.flat.push(Q(.09,.22,ne+.05,e*te,a+o*.01,n+s*.01,T,X.fabric,t));L.flat.push(Q(te*2,.04,.6,0,r-.01,e*(F-.3),7034688,X.fabric));let f=Math.floor(te*1.1);for(let t=0;t<f;t++){if(l()>.55)continue;let t=.16+l()*.34,n=new S(.028+l()*.02,t,4);n.rotateX(Math.PI);let i=(l()-.5)*te*1.9;N&&e===j&&Math.abs(i-M)<2.3||(n.translate(i,r-.12-t/2,e*(F+.09)),L.flat.push(zd(n,14675707,[.18,.05,0])))}}L.flat.push(Hd(te*2-.15,.2,.52,.08,0,r+i+.1,0,kd,X.snow)),R.flat.push(Jd(F,te,i+.16,r+.04,ae,oe)),R.flat.push(Q(te*2+.05,.16,F*2+.05,0,r-.05,0,Bd(`iron`,c),X.paint)),re.flat.push(Jd(F,te,i+.1,r,ae,oe));let se=1/Ed.wood,z=ee/2,ce=P/2;for(let e of[-1,1]){let t=e*z,n=[t,r,-ce],a=[t,r,ce],o=[t,r+i,0],c=e>0?qd(n,o,a,se):qd(n,a,o,se);L.wood.push(zd(c,s)),R.flat.push(zd(e>0?qd(n,o,a):qd(n,a,o),b,X.fabric))}let le=(l()<.5?-1:1)*ee*(.16+l()*.16),B=(l()<.5?-1:1)*Math.min(.8,P*.12),ue=r+i*(1-Math.abs(B)/F)-.3,de=1.25+l()*.4;if(o===`iron`?(L.flat.push(Ud(.11,.11,de,le,ue+de/2,B,4804695,X.steel,`y`,8)),L.flat.push(Ud(.2,.13,.12,le,ue+de+.04,B,3422784,X.steel,`y`,8))):(L.concrete.push(Kd(`concrete`,.62,de,.62,le,ue+de/2,B,11048070)),L.flat.push(Q(.74,.07,.74,le,ue+de+.02,B,7300186,X.fabric)),L.flat.push(Ud(.11,.11,.22,le,ue+de+.15,B,3817287,X.steel,`y`,8)),L.flat.push(Hd(.56,.08,.56,.03,le,ue+de+.09,B,kd,X.snow))),R.flat.push(Q(.6,de,.6,le,ue+de/2,B,Bd(`concrete`,11048070),X.fabric)),p){let e=Bd(`iron`,c),t=Math.max(2,Math.floor(ee/3.4));for(let n of[-1,1]){let a=Zd();for(let n=0;n<t;n++)fl(vf,a.flat,-ee/2+(n+.5)/t*ee,r+i*.12,r,F,i,.82,i*.56,e);n<0&&Qd(a,new Ht().makeRotationY(Math.PI)),L.flat.push(...a.flat)}}if(!N){let e=new Ht().makeRotationY(Math.PI/2);Qd(L,e),Qd(R,e),Qd(re,e)}for(let e of Object.keys(L))g[e].push(...L[e]);for(let e of Object.keys(R))_[e].push(...R[e]);for(let e of Object.keys(re))v[e].push(...re[e]);let fe=e=>r-n+1.55+e*2.9,pe=()=>l()<.72?.55+l()*.45:.015;for(let n=0;n<k;n++){let r=-e/2+(n+.5)/k*e;for(let e of[-1,1])for(let i=0;i<a;i++)(e!==j||i!==0||n!==A)&&gf(g,_,v,1.12,1.26,r,fe(i),e*(t/2+.005),e>0?0:Math.PI,pe(),D,O)}let me=Math.floor(t/4);for(let n=0;n<me;n++){let r=-t/2+(n+.5)/me*t;for(let t of[-1,1])for(let n=0;n<a;n++)gf(g,_,null,.95,1.1,t*(e/2+.005),fe(n),r,t*Math.PI/2,pe(),D,O)}if(m){let i=e>=t,a=i?e:t,o=(i?t:e)/2,s=r-n+2.9+.12;for(let e of[-1,1]){let t=Kd(`iron`,a+.5,.07,1.25,0,s,e*(o+.5),c,e*.42),n=Q(a+.55,.09,.06,0,s-.27,e*(o+1.08),15790057,X.paint),r=Q(a+.5,.08,1.25,0,s,e*(o+.5),Bd(`iron`,c),X.paint,e*.42);if(!i){let e=new Ht().makeRotationY(Math.PI/2);t.applyMatrix4(e),n.applyMatrix4(e),r.applyMatrix4(e)}g.iron.push(t),g.flat.push(n),_.flat.push(r)}}let he=(e,t,n)=>{x-d(e,t)>1.45&&gf(g,_,null,.86,.46,e,x-.56,t,n,l()<.4?.5:.015)};for(let n=0;n<k;n++){let r=-e/2+(n+.5)/k*e;he(r,t/2+.095,0),he(r,-t/2-.095,Math.PI)}for(let n=0;n<me;n++){let r=-t/2+(n+.5)/me*t;he(e/2+.095,r,Math.PI/2),he(-e/2-.095,r,-Math.PI/2)}let ge=Zd(),_e=Zd(),V=M*j,ve=x,ye=t/2;ge.flat.push(Q(1.32,2.2,.06,V,ve+1.1,ye+.02,15196628,X.paint)),ge.flat.push(Q(1.12,2.08,.07,V,ve+1.05,ye+.04,5911328,X.paint)),ge.flat.push(Q(.7,.62,.02,V,ve+1.56,ye+.08,2240575,[X.glass[0],X.glass[1],.85])),ge.flat.push(Gd(.05,V+.42,ve+1.02,ye+.1,13554906,X.galv,1,1,1,6,4));let be=f?.porch?2.1:0,xe=Math.min(ve-.08,d(M,j*(t/2+1+be))),Se=ve-xe,H=Math.max(1,Math.min(16,Math.round(Se/.19))),Ce=Se/H;for(let e=0;e<H;e++){let t=ve-e*Ce,n=t-xe+.35;ge.concrete.push(Kd(`concrete`,1.9,n,.34,V,t-n/2,ye+be+.2+e*.3,14870254))}let we=ye+be+.2+H*.3;if(H>3)for(let e of[-1,1]){let t=V+e*.92;ge.flat.push(Wd(Z(t,ve+.95,ye+be+.15),Z(t,xe+.95,we),.024,3422784,X.steel,6)),ge.flat.push(Q(.04,.96,.04,t,xe+.48,we,3422784,X.steel))}let Te=ve+2.5;if(f?.porch)Sl(vf,ge,_e,{doorX:V,doorZ:ye,doorBase:ve,depth:be,ground:(e,t)=>d(j*e,j*t),roofHex:c,rng:l});else{ge.iron.push(Kd(`iron`,2.5,.07,1.7,V,Te,ye+.78,c,.2));let e=Yd(2.36,1.56,.24,l);e.rotateX(.2),e.translate(V,Te+.05,ye+.78),ge.flat.push(zd(e,kd,X.snow));let n=Math.min(ve,d(M,j*(t/2+1.45)))-.1;for(let e of[-1,1])ge.flat.push(Q(.13,Te-n,.13,V+e*1.08,(Te+n)/2,ye+1.45,6047280,X.fabric))}if(ge.flat.push(Q(.16,.26,.12,V+.86,ve+2.12,ye+.08,2830392,X.dark)),ge.flat.push(Q(.1,.17,.03,V+.86,ve+2.12,ye+.15,16769709,[.15,0,1])),_e.flat.push(Q(1.2,2.1,.08,V,ve+1.05,ye+.03,5911328,X.paint)),f?.porch||_e.flat.push(Q(2.5,.2,1.6,V,Te,ye+.75,kd,X.snow,.2)),_e.flat.push(Q(1.9,Se+.2,H*.3,V,ve-(Se+.2)/2,ye+be+.05+H*.3/2,Bd(`concrete`,14870254),X.fabric)),u){let t=f?.porch?Math.min(2.3,e*.4):Math.min(3.4,e*.5),n=f?.porch?ve+2.86:Math.min(Te+.62,r-.42),i=ye+be+(f?.porch?.12:.05);ge.flat.push(Q(t+.16,.86,.09,V,n,i,4008991,X.fabric)),ge.atlas.push(Xd(t,.72,u,V,n,i+.055)),_e.atlas.push(Xd(t,.72,u,V,n,i+.05))}if(h){let e=V+(V>0?-3.3:3.3),n=Math.max(0,d(j*e,j*(t/2+1.1)));dl(vf,ge.flat,e,n,ye+1.1,0,l)}if(j<0){let e=new Ht().makeRotationY(Math.PI);Qd(ge,e),Qd(_e,e)}for(let e of Object.keys(ge))g[e].push(...ge[e]);for(let e of Object.keys(_e))_[e].push(..._e[e]);return[g,_,v]}var vf={box:Q,softBox:Hd,cyl:Ud,bar:Wd,ball:Gd,tbox:Kd,surf:zd,triGeo:qd,roofPrism:Jd,snowSlab:Yd,atlasQuad:Xd,newParts:Zd,transformParts:Qd,flatOf:Bd,addWindow:gf,addSkiRack:dl,PBR:X,SNOW:kd,V:Z,TILE:Ed},yf=e=>`#${e.toString(16).padStart(6,`0`)}`;function bf(e,t,n,r,i=`bold`){let a=r;do e.font=`${i} ${a}px system-ui, -apple-system, 'Segoe UI', sans-serif`,a-=2;while(e.measureText(t).width>n&&a>12)}function xf(e,t,n,r,i,a,o){let s=yf(xd[t.difficulty]??xd.easy);e.fillStyle=`#f8f9fa`,e.fillRect(r,i,a,o),e.fillStyle=s,e.fillRect(r,i,132,o),e.fillRect(r,i+o-10,a,10),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(r+66,i+80,50,0,Math.PI*2),e.fill(),e.fillStyle=s,e.font=`bold 62px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+66,i+83),e.fillStyle=`#ffffff`,e.font=`bold 19px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(Sd[t.difficulty]??`ТРАССА`,r+66,i+158),e.fillStyle=`#14181f`,bf(e,t.name,a-156,46),e.fillText(t.name,r+258,i+70),e.fillStyle=`#495057`,e.font=`26px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(`${Math.round(t.length)} м · −${Math.round(t.drop)} м`,r+258,i+134)}function Sf(e,t,n,r,i,a,o){e.fillStyle=yf(xd[t.difficulty]??xd.easy),e.fillRect(r,i,a,o),e.fillStyle=`#ffffff`,e.font=`bold 124px system-ui, -apple-system, 'Segoe UI', sans-serif`,e.fillText(String(n),r+96,i+o/2+6),bf(e,t.name.toUpperCase(),a-200,40),e.fillText(t.name.toUpperCase(),r+268,i+o/2+2)}function Cf(e,t,n){let r=[...tl,[`ПОСАДКА`,`#1c64d8`],[`ВЫСАДКА`,`#d9262e`]],i=e.slice(0,48),a=i.length*2+t.length+r.length+n.length,o=Math.ceil(a/4),s=document.createElement(`canvas`);s.width=1536,s.height=o*192;let c=s.getContext(`2d`),l=new Map,u=0,d=e=>{let t=u++,n=t%4*384,r=Math.floor(t/4)*192;return l.set(e,[t%4/4+.5/s.width,1-(Math.floor(t/4)+1)/o+.5/s.height,1/4-1/s.width,1/o-1/s.height]),[n,r]};c.textAlign=`center`,c.textBaseline=`middle`,i.forEach((e,t)=>{let[n,r]=d(e);xf(c,e,t+1,n,r,384,192);let[i,a]=d(`marker:${e.name}`);Sf(c,e,t+1,i,a,384,192)});for(let e of t){let[t,n]=d(`lift:${e.id}`);c.fillStyle=`#12263f`,c.fillRect(t,n,384,192),c.fillStyle=`#f2c014`,c.fillRect(t,n,384,9),c.fillRect(t,n+192-9,384,9),c.fillStyle=`#ffffff`,bf(c,e.name.toUpperCase(),354,44),c.fillText(e.name.toUpperCase(),t+192,n+74),c.fillStyle=`#ffd98a`,c.font=`bold 32px system-ui, -apple-system, 'Segoe UI', sans-serif`,c.fillText(`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м`,t+192,n+138)}for(let[e,t,n]of r){let[r,i]=d(e);c.fillStyle=t,c.fillRect(r,i,384,192),n||(c.strokeStyle=`rgba(255,255,255,0.85)`,c.lineWidth=6,c.strokeRect(r+10,i+10,364,172)),c.fillStyle=`#ffffff`,bf(c,e,328,74),c.fillText(e,r+192,i+96+3)}for(let e of n){let[t,n]=d(`house:${e}`);c.fillStyle=`#1f3a5f`,c.fillRect(t,n,384,192),c.strokeStyle=`#e9ecef`,c.lineWidth=8,c.strokeRect(t+12,n+12,360,168),c.fillStyle=`#ffffff`,bf(c,e,324,82),c.fillText(e,t+192,n+96+3)}let f=new Kt(s);return f.colorSpace=E,f.anisotropy=8,{tex:f,uvs:l}}function wf(){let e=document.createElement(`canvas`);e.width=2048,e.height=384;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,384);n.addColorStop(0,`#d32f2f`),n.addColorStop(1,`#a51d1d`),t.fillStyle=n,t.fillRect(0,0,2048,384),t.fillStyle=`rgba(255,255,255,0.1)`,t.beginPath(),t.moveTo(0,384);for(let[e,n]of[[0,300],[180,190],[310,262],[520,110],[700,240],[860,170],[1040,268],[1230,120],[1420,250],[1600,150],[1790,262],[1920,200],[2048,280]])t.lineTo(e,n);t.lineTo(2048,384),t.closePath(),t.fill(),t.fillStyle=`#f2c014`,t.fillRect(0,0,2048,18),t.fillRect(0,366,2048,18),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`rgba(70,8,8,0.55)`,t.font=`900 208px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillText(K.name.toUpperCase(),1030,158),t.fillStyle=`#ffffff`,t.fillText(K.name.toUpperCase(),1024,150),t.font=`600 48px system-ui, -apple-system, 'Segoe UI', sans-serif`,t.fillStyle=`#ffe9b0`,t.fillText(K.bannerLine,1024,316);let r=new Kt(e);return r.colorSpace=E,r.anisotropy=8,r}var Tf=class{constructor(e,t){let n=.5,r=[],i=new z,a=(e,t,n,r)=>{let i=new z().lerpVectors(e,t,n);return i.y-=r*4*n*(1-n),i};for(let t=0;t<e.length-1;t++){let n=e[t],i=e[t+1],o=Math.hypot(i.x-n.x,i.z-n.z),s=Math.min(1.8,o*.011),c=Math.max(3,Math.ceil(o/4));for(let e=0;e<c;e++)r.push(a(n,i,e/c,s))}r.push(e[e.length-1].clone()),this.centerline=r;let o=(e,t)=>e.map((n,r)=>{let a=e[Math.max(0,r-2)],o=e[Math.min(e.length-1,r+2)];return i.set(o.x-a.x,0,o.z-a.z).normalize(),new z(n.x-i.z*t*sd*.5,n.y,n.z+i.x*t*sd*.5)}),s=o(r,1),c=o(r,-1).reverse();this.upLine=s,this.downLine=c;let l=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new z(e.x+Math.cos(n)*sd*.5,e.y,e.z+Math.sin(n)*sd*.5))}return r},u=l(r[r.length-1],s[s.length-1],c[0]),d=l(r[0],c[c.length-1],s[0]),f=[...s,...u,...c,...d,s[0].clone()],p=0,m=[0];for(let e=1;e<f.length;e++)p+=f[e].distanceTo(f[e-1]),m.push(p);let h=0;for(let e=1;e<s.length;e++)h+=s[e].distanceTo(s[e-1]);this.length=p,this.upLength=h,this.ds=n,this.count=Math.floor(p/n),this.samples=new Float32Array(this.count*3);let g=0;for(let e=0;e<this.count;e++){let t=e*n;for(;g<m.length-2&&m[g+1]<t;)g++;let r=(t-m[g])/Math.max(1e-6,m[g+1]-m[g]);this.samples[e*3]=f[g].x+(f[g+1].x-f[g].x)*r,this.samples[e*3+1]=f[g].y+(f[g+1].y-f[g].y)*r,this.samples[e*3+2]=f[g].z+(f[g+1].z-f[g].z)*r}}at(e,t){let n=(e%this.length+this.length)%this.length/this.ds,r=Math.floor(n)%this.count,i=(r+1)%this.count,a=n-Math.floor(n),o=this.samples;return t.set(o[r*3]+(o[i*3]-o[r*3])*a,o[r*3+1]+(o[i*3+1]-o[r*3+1])*a,o[r*3+2]+(o[i*3+2]-o[r*3+2])*a),t}};function Ef(e,{markWorldOpaque:t,colliders:n,shadows:r}){let i=e.meta.resort,a=new xt;a.name=`karakol_resort`;let o=Rd(2344),s=Rd(90417),c=new It,l=$d(t),u=new ef(240),d=(t,n)=>e.sampleHeight(t,n),f=(t,n,i,a,s,c,l=o)=>{let u=e.sampleTerrain(t,n);r.push({x:t,y:u.y,z:n,nx:u.nx,ny:u.ny,nz:u.nz,radius:i,height:a,opacity:s,kind:c,seed:l()})},p=[],m=[],h=[],g=i.lifts.map((t,r)=>{let a=t.points,s=t.authored?Rd(kl(t.id)):o,c=a.map((e,t)=>t===0||t===a.length-1?yd:7.6+s()*2.8),l=e=>d(a[e].x,a[e].z)+c[e];for(let e=0;e<6;e++)for(let e=0;e<a.length-1;e++){let t=a[e],n=a[e+1],r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.min(1.8,r*.011),o=0,s=l(e),u=l(e+1);for(let e=1;e<14;e++){let r=e/14,a=s+(u-s)*r-i*4*r*(1-r),c=d(t.x+(n.x-t.x)*r,t.z+(n.z-t.z)*r);o=Math.max(o,c+bd-a)}o>0&&(e>0&&(c[e]=Math.min(24,c[e]+o*.7)),e+1<a.length-1&&(c[e+1]=Math.min(24,c[e+1]+o*.7)))}K.plainStructures&&nd(a,c,d,K.plainStructures.boardingClearM);let u=a.map((e,t)=>new z(e.x,l(t),e.z)),g=new Tf(u);for(let e=1;e<a.length-1;e++){let t=a[e-1],r=a[e+1],i=Math.atan2(r.x-t.x,r.z-t.z),o=d(a[e].x,a[e].z),c=Math.atan2(u[e+1].y-u[e-1].y,Math.hypot(r.x-t.x,r.z-t.z));p.push({x:a[e].x,z:a[e].z,gy:o,h:u[e].y-o,yaw:i,pitch:c,near:!1,mesh:null}),n.push({x:a[e].x,y:o,z:a[e].z,r:.62,h:u[e].y-o,kind:`lift tower`}),f(a[e].x,a[e].z,1.2,u[e].y-o,.62,3,s)}let _=(e,t,n)=>{let r=[],i=Math.atan2(t.z-e.z,t.x-e.x),a=Math.atan2(n.z-e.z,n.x-e.x);for(;a>i;)a-=Math.PI*2;for(let t=1;t<16;t++){let n=i+(a-i)*(t/16);r.push(new z(e.x+Math.cos(n)*sd*.5,e.y,e.z+Math.sin(n)*sd*.5))}return r},v=g.centerline;m.push([...g.upLine,..._(v[v.length-1],g.upLine[g.upLine.length-1],g.downLine[0]),...g.downLine,..._(v[0],g.downLine[g.downLine.length-1],g.upLine[0]),g.upLine[0]]);let y=(e,t)=>new ke(t.x-e.x,t.z-e.z).normalize(),b=y(a[0],a[1]),x=y(a[a.length-2],a[a.length-1]),S=(e,r,i)=>{let a=d(e.x,e.z),o=Math.atan2(r.x,r.y),l=new It;l.position.set(e.x,i?u[0].y:u[u.length-1].y,e.z),h.push({p:e,gy:a,yaw:o,isBase:i,liftId:t.id,wheel:l,ropeY:c[i?0:c.length-1]+.1}),n.push({x:e.x,y:a,z:e.z,r:3.2,h:7,kind:`lift station`});let p=e.x+Math.cos(o)*5.6,m=e.z-Math.sin(o)*5.6;if(n.push({x:p,y:a,z:m,r:2.2,h:3.2,kind:`lift station`}),K.plainStructures){let t=i?o:o+Math.PI;for(let[r,i]of $u()){let a=e.x+r*Math.cos(t)+i*Math.sin(t),o=e.z-r*Math.sin(t)+i*Math.cos(t);n.push({x:a,y:d(a,o),z:o,r:.45,h:6,kind:`lift station`})}}return f(e.x,e.z,5.8,6.5,.62,1,s),l},C=S(a[0],b,!0),w=S(a[a.length-1],x,!1),T=a[a.length-1],E=null,D=1/0;for(let e of i.pistes)if(e.groomed)for(let t=0;t<e.points.length-3;t++){let n=e.points[t],r=Math.hypot(n[0]-T.x,n[1]-T.z);if(r<52||r>190)continue;let i=e.points[Math.min(e.points.length-1,t+2)],a=Math.hypot(i[0]-n[0],i[1]-n[1]),o=(n[2]-i[2])/Math.max(1,a);if(o<.09||o>.42)continue;let s=r+t*2;s<D&&(D=s,E={x:n[0],z:n[1],yaw:Math.atan2(i[0]-n[0],-(i[1]-n[1])),piste:e.name})}if(!E){let t=T.x-x.x*16,n=T.z-x.y*16,r=e.sampleTerrain(t,n);E={x:t,z:n,yaw:Math.atan2(-r.gx,r.gz),piste:``}}return{idx:r,id:t.id,name:t.name,seats:t.seats||2,length:t.length,baseElev:t.baseElev,topElev:t.topElev,base:{x:a[0].x,y:d(a[0].x,a[0].z),z:a[0].z,dirX:b.x,dirZ:b.y},top:{x:T.x,y:d(T.x,T.z),z:T.z},exit:E,loop:g,phase:s()*gd,ownRand:t.authored?s:null,speed:_d,chairCount:Math.floor(g.length/gd),baseWheel:C,topWheel:w,playerChair:-1}}),_=()=>{},v=new tf(e=>_(e));v.name=`resort_instances`,a.add(v);let y=e=>p.map(t=>(e(t),c.updateMatrix(),{x:t.x,y:t.gy+t.h/2,z:t.z,r:t.h/2+3.2,m:c.matrix.elements.slice(),tower:t})),b=new rf(v,y(e=>{c.position.set(e.x,e.gy-.5,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,e.h+.96,1)}),[{geo:ff(),mat:l.flat,max:2600}],`resort_tower_shaft`,8),x=new rf(v,y(e=>{c.position.set(e.x,e.gy+e.h,e.z),c.rotation.set(0,e.yaw,0),c.scale.set(1,1,1)}),[{geo:pf(),mat:l.flat,max:2600}],`resort_tower_head`,8);p.forEach((e,t)=>{e.seed=5300+t});let S=e=>(e.mesh||(e.mesh=new Le(df(e.h,e.pitch,Rd(e.seed),oe(e.x,e.z,1.1),!!K.plainStructures),l.flat),e.mesh.position.set(e.x,e.gy,e.z),e.mesh.rotation.y=e.yaw,e.mesh.updateMatrix(),e.mesh.matrixAutoUpdate=!1,v.add(e.mesh),e.mesh.updateWorldMatrix(!0,!1)),e.mesh),C=new z(0,1,0),w=new z,T=[];for(let e of m)for(let t=0;t<e.length-1;t++){let n=e[t],r=e[t+1];w.subVectors(r,n);let i=w.length();i<1e-4||(c.position.copy(n).addScaledVector(w,.5),c.quaternion.setFromUnitVectors(C,w.normalize()),c.scale.set(1,i+.02,1),c.updateMatrix(),T.push({x:c.position.x,y:c.position.y,z:c.position.z,r:i/2+.4,m:c.matrix.elements.slice()}))}c.quaternion.identity(),c.scale.set(1,1,1);let E=e=>zd(new N(.03,.03,1,e,1,!0),2369582,X.dark),D=new rf(v,T,[{geo:E(6),mat:l.rope,max:Md,capacity:Math.min(T.length,420)},{geo:E(3),mat:l.rope,max:3200}],`resort_rope`,18),O=new Map,k=[],A=[],j=[...new Set(g.map(e=>e.seats))];for(let e of j){let t=g.filter(t=>t.seats===e).reduce((e,t)=>e+t.chairCount,0),[n,r,i]=af(e,K.plainStructures?.chair);O.set(e,[new nf(v,n,l.flat,Math.min(t,16),`resort_chair${e}_lod0`),new nf(v,r,l.flat,Math.min(t,90),`resort_chair${e}_lod1`),new nf(v,i,l.flat,t,`resort_chair${e}_lod2`)])}for(let e of g)for(let t=0;t<e.chairCount;t++){let n={lift:e,i:t,riders:[]};k.push(n);let r=e.seats*.29,i=e.ownRand||o;for(let a=0;a<e.seats;a++){if(i()>.34)continue;let o=e.seats===1?0:-r+r*2*(a+.5)/e.seats,s={lift:e,chair:t,sx:o,color:Cd[Math.floor(i()*Cd.length)]};A.push(s),n.riders.push(s)}}let M=Rd(3301);for(let e of k){let{lift:t}=e,n=t.seats*.29;for(let r=0;r<t.seats;r++){let i=t.seats===1?0:-n+n*2*(r+.5)/t.seats,a=t.ownRand||M;if(e.riders.some(e=>Math.abs(e.sx-i)<.01)||a()>ud)continue;let o={lift:t,chair:e.i,sx:i,extra:!0,color:Cd[Math.floor(a()*Cd.length)]};A.push(o),e.riders.push(o)}}for(let e of g)e.chairSlots=k.filter(t=>t.lift===e);for(let e of A){let t=e.lift.ownRand||s,n=t();e.variant=n<.42?0:n<.68?1:n<.88?2:3,e.jacket=new H(e.color),e.pants=new H(wd[Math.floor(t()*wd.length)])}let P=Math.max(1,A.length),ee=of.map(e=>new nf(v,sf(e),l.tinted,Math.min(P,12),`resort_rider_${e}_lod0`,!0)),F=[!1,!0].map(e=>new nf(v,cf(e),l.tinted,Math.min(P,120),`resort_rider_${e?`board`:`ski`}_lod1`,!0)),te=new nf(v,lf(),l.tinted,P,`resort_rider_lod2`,!0),[I,ne]=uf(K.plainStructures?.wheelRim),L=new nf(v,I,l.flat,g.length*2,`resort_wheel_lod0`),R=new nf(v,ne,l.flat,g.length*2,`resort_wheel_lod1`),re=new z,ie=new z,ae=(e,t,n,r)=>{let i=t*(e.loop.length/e.chairCount)+e.phase;e.loop.at(i,re),e.loop.at(i+1.2,ie);let a=Math.atan2(-(ie.x-re.x),-(ie.z-re.z)),o=Math.sin(n*.9+t*1.7)*.022;return r.position.copy(re),r.rotation.set(o,a,Math.sin(n*.63+t)*.016,`YXZ`),i};function oe(e,t,n=.2){return h.some(r=>{let i=r.isBase?r.yaw:r.yaw+Math.PI,a=e-r.p.x,o=t-r.p.z,s=a*Math.cos(i)-o*Math.sin(i),c=a*Math.sin(i)+o*Math.cos(i),l=(r.isBase?-1:1)*sd*.5;return c>=-n&&c<=14+n&&Math.abs(s-l)<=1.5+n})}let se=[],ce=new Set;i.pistes.forEach(e=>{e.name&&!ce.has(e.name)&&e.points.length>4&&(ce.add(e.name),se.push(e)),e.points.length>=3&&o()});let le=e=>(e||``).replace(/^[\d\s|]+/,``).trim(),B=Cf(se,g,[...new Set(i.buildings.map(e=>le(e.name)).filter(Boolean))]);l.atlas.map=B.tex;let ue=[],de=[];for(let t of se){let n=B.uvs.get(t);if(!n)continue;let r=t.points[1],i=t.points[3],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1,o=(i[0]-r[0])/a,s=(i[1]-r[1])/a,c=r[0],l=r[1];for(let n=3;n<36&&(c=r[0]-s*n,l=r[1]+o*n,!((!t.groomed||e.samplePisteSdf(c,l)>1.2)&&!oe(c,l,1)));n+=1.5);let u=d(c,l),f=Math.atan2(-o,-s),p=Math.sin(f),m=Math.cos(f);ue.push(Xd(1.7,.85,n,c+p*.035,u+2.05,l+m*.035,f)),ue.push(Xd(1.7,.85,n,c-p*.035,u+2.05,l-m*.035,f+Math.PI));let h=[Q(1.78,.93,.06,0,2.05,0,3422784,X.dark),Hd(1.72,.07,.11,.03,0,2.54,0,kd,X.snow),Ud(.04,.05,2.5,-.62,.95,-.05,8818326,X.galv,`y`,8),Ud(.04,.05,2.5,.62,.95,-.05,8818326,X.galv,`y`,8),Ud(.16,.18,.1,-.62,-.02,-.05,3422784,X.dark,`y`,8),Ud(.16,.18,.1,.62,-.02,-.05,3422784,X.dark,`y`,8)],g=new Ht().compose(Z(c,u,l),new at().setFromAxisAngle(C,f),Z(1,1,1));for(let e of h)e.applyMatrix4(g),de.push(e)}ue.length&&(a.add(new Le(ec(ue),l.atlas)),a.add(new Le(ec(de),l.flat)));for(let e of h){let t=(e.isBase?1:-1)*5.6,n=e.isBase?-1:1,r=e.isBase?e.yaw:e.yaw+Math.PI,a=Math.cos(r),o=Math.sin(r),c=(t,n)=>d(e.p.x+t*a+n*o,e.p.z-t*o+n*a)-(e.gy-.1),l=K.plainStructures,f=i.lifts.find(t=>t.id===e.liftId),p=l?rd(vf,{side:n,cabX:t,ropeY:e.ropeY,color:f.color,roof:l.boothRoofs[f.name]??`#8d9195`,shed:l.shedLifts.includes(f.name),nameUv:B.uvs.get(`lift:${e.liftId}`),boardUv:B.uvs.get(e.isBase?`ПОСАДКА`:`ВЫСАДКА`),ground:c}):mf(e.isBase,n,t,B.uvs,e.liftId,s,c),m=new Ht().compose(Z(e.p.x,e.gy-.1,e.p.z),new at().setFromAxisAngle(C,e.isBase?e.yaw:e.yaw+Math.PI),Z(1,1,1));p.forEach(e=>Qd(e,m)),u.add(e.p.x,e.gy,e.p.z,p)}let fe=[10251071,9067059,11566154,8081196,13218447,14275269],pe=[13736546,12419664,14725754,11696712,15785152,16183782],me=[9213856,5210015,10112320,6586474],he=[9386546,3499598,4281194,7370108];for(let e of i.buildings){let t=Math.max(4,e.w),r=Math.max(4,e.d),i=Math.min(K.plainStructures?.maxLevels??3,Math.max(1,e.levels||1)),a=2.9*i,c=Math.cos(e.angle),l=Math.sin(e.angle),p=1/0;for(let[n,i]of[[-t/2,-r/2],[t/2,-r/2],[t/2,r/2],[-t/2,r/2]])p=Math.min(p,d(e.x+n*c-i*l,e.z+n*l+i*c));let m=p-.25,h=d(e.x,e.z),g=a+Math.max(0,h-m),_=new Ht().compose(new z(e.x,m,e.z),new at().setFromAxisAngle(C,-e.angle),new z(1,1,1)),v=Math.floor(o()*fe.length),y=Math.min(4.2,(t>=r?r:t)*.42),b=Math.max(t,r)>Math.min(t,r)*2.6||s()<.14,x=le(e.name),S=b?me[Math.floor(s()*me.length)]:pe[v],w=he[Math.floor(s()*he.length)],T=Rd(Math.floor(s()*1e9)),E=(t,n)=>d(e.x+t*c-n*l,e.z+t*l+n*c)-m,D=rl(e),O=D?el[D.kind]??null:null,k=D?.levels??i,A=2.9*k,j=A+(g-a),M=D?.sign??null,N=M?B.uvs.get(M):x?B.uvs.get(`house:${x}`):null,P={w:t,d:r,fullH:j,wallH:A,rng:T},ee;if(K.plainStructures)ee=id(vf,{w:t,d:r,wallH:A,fullH:j,rng:T,signUv:N,localGround:E});else if(D?.kind===`aframe`){let t=D.faceTo??[e.x+c,e.z+l],n=t[0]-e.x,r=t[1]-e.z;ee=_l(vf,{...P,roof:D.roof,main:!!D.main,honey:!!D.honey,signUv:N,subUv:D.sub?B.uvs.get(D.sub):null,faceLocal:[n*c+r*l,-n*l+r*c],localGround:E})}else ee=D?.kind===`capsule`?vl(vf,P):D?.kind===`yurt`?yl(vf,P):D?.kind===`dome`?bl(vf,P):_f({w:t,d:r,wallH:A,fullH:j,rise:y,levels:k,style:D?D.kind===`shed`?`iron`:`wood`:b?`iron`:`wood`,tint:O?.tint??(D?.kind===`shed`?9213856:S),roofTint:D?.roof??w,rng:T,signUv:N,localGround:E,look:O,dormers:!!D?.dormers,awning:!!D?.awning,rack:!!D?.rack});if(ee.forEach(e=>Qd(e,_)),u.add(e.x,m,e.z,ee),n.push({x:e.x,y:h,z:e.z,r:Math.min(t,r)*.5+.4,h:a+y,kind:`building`}),Math.max(t,r)>Math.min(t,r)*1.6){let i=(Math.max(t,r)-Math.min(t,r))*.5,o=t>=r?c:-l,s=t>=r?l:c;for(let c of[-1,1])n.push({x:e.x+o*i*c,y:h,z:e.z+s*i*c,r:Math.min(t,r)*.5+.4,h:a+y,kind:`building`})}f(e.x,e.z,Math.max(t,r)*.6,a+y,.62,1)}let ge=Rd(61803),_e=(t,n,i,a)=>{let o=t.angle??t.yaw,s=Math.cos(o),c=Math.sin(o),l=1/0;for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=e*t.w/2,i=n*t.d/2;l=Math.min(l,d(t.x+r*s-i*c,t.z+r*c+i*s))}let f=l-.25,p=a((e,n)=>d(t.x+e*s-n*c,t.z+e*c+n*s)-f,s,c),m=new Ht().compose(Z(t.x,f,t.z),new at().setFromAxisAngle(C,-o),Z(1,1,1));p.forEach(e=>Qd(e,m)),u.add(t.x,f,t.z,p);let h=e.sampleTerrain(t.x,t.z);r.push({x:t.x,y:h.y,z:t.z,nx:h.nx,ny:h.ny,nz:h.nz,radius:n,height:i,opacity:.62,kind:1,seed:ge()})};if(K.localLandmarks){let{kapriz:t,kaprizTerrace:n,midCafeTerrace:r,rental:a,topDeck:o}=il,s=[(t.faceTo[0]-t.x)*Math.cos(t.angle)+(t.faceTo[1]-t.z)*Math.sin(t.angle),-(t.faceTo[0]-t.x)*Math.sin(t.angle)+(t.faceTo[1]-t.z)*Math.cos(t.angle)];_e(t,t.w*.6,17,e=>Vc(vf,{w:t.w,d:t.d,ground:e,rng:Rd(7741),signUv:B.uvs.get(`КАПРИЗ`),faceLocal:s})),_e(n,7,3,e=>xl(vf,{w:n.w,d:n.d,ground:e,rng:Rd(7742),open:`n`,tables:4,umbrellas:2})),_e(r,5,3,e=>xl(vf,{w:r.w,d:r.d,ground:e,rng:Rd(7743),open:`n`,tables:3,awning:!0})),_e(o,8,3,e=>xl(vf,{w:o.w,d:o.d,ground:e,rng:Rd(7744),open:`n`,tables:2,umbrellas:1,letters:`KARAKOL SKI`})),_e(a,4,4,e=>_f({w:a.w,d:a.d,wallH:2.9,fullH:2.9+Math.max(0,e(0,0)),rise:1.25,levels:1,style:`wood`,tint:el.log.tint,roofTint:3881530,rng:Rd(7745),signUv:B.uvs.get(`ПРОКАТ`),localGround:e,look:{...el.log,porch:!1},rack:!0}));let c=(e,t,n,r)=>{let i=Zd(),a=Zd();r(i,a);let o=d(e,t),s=new Ht().compose(Z(e,o,t),new at().setFromAxisAngle(C,n),Z(1,1,1));Qd(i,s),Qd(a,s),u.add(e,o,t,[i,a,Zd()])},l=(t,n)=>e.samplePisteSdf(t,n)>1.5&&Df(i,t,n)>8;for(let[e,t]of sl){if(!l(e,t))continue;let[n,r]=Math.hypot(e-ol[0],t-ol[1])<24?ol:[al.x,al.z];c(e,t,Math.atan2(n-e,r-t),e=>cl(vf,e.flat))}let{x:f,z:p,approach:m}=al;if(l(f,p)){let e=B.uvs.get(`ПАНОРАМА`);c(f,p,Math.atan2(m[0]-f,m[1]-p),(t,n)=>{t.flat.push(Q(.1,2.3,.1,0,1.15,0,6178352,X.fabric)),t.flat.push(Q(1.74,.9,.05,0,2,0,2830392,X.dark));for(let n of[0,Math.PI]){let r=Xd(1.6,.8,e,0,2,.035);r.rotateY(n),t.atlas.push(r)}n.flat.push(Q(1.7,.86,.06,0,2,0,2046559,X.fabric))})}}for(let e of El()){let t={x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},n=ad*e.levels;_e(t,Math.max(e.w,e.d)*.6,n+od,t=>{let r=n+Math.max(0,t(0,0)),i=Rd(kl(e.id));return K.plainStructures?id(vf,{w:e.w,d:e.d,wallH:n,fullH:r,rng:i,signUv:null,localGround:t}):_f({w:e.w,d:e.d,wallH:n,fullH:r,rise:od,levels:e.levels,style:`wood`,tint:el.log.tint,roofTint:3881530,rng:i,signUv:null,localGround:t,look:{...el.log,porch:!1}})})}let V=g.reduce((e,t)=>t.baseElev<e.baseElev?t:e,g[0]),ve=g.find(e=>e.name.includes(`Школьный`))||V,ye=(t,n)=>e.samplePisteSdf(t,n)>pd&&Df(i,t,n)>md&&i.buildings.every(e=>Math.hypot(t-e.x,n-e.z)>Math.max(e.w,e.d)*.7+hd),be=(e,t)=>K.localLandmarks?[e,t]:Tu([e,t],ye),xe=be(ve.base.x+ve.base.dirX*34-ve.base.dirZ*16,ve.base.z+ve.base.dirZ*34+ve.base.dirX*16);if(xe){let[e,t]=xe,r=d(e,t),i=Math.atan2(ve.base.dirX,ve.base.dirZ),o=Math.cos(i),s=-Math.sin(i),c=Zd(),f=Zd(),p=Zd(),m=3883596,h=new Ht().compose(Z(e,r,t),new at().setFromAxisAngle(C,i),Z(1,1,1));for(let i of[-1,1]){let a=e+o*i*6.2,l=t+s*i*6.2,u=d(a,l),h=u-r;c.flat.push(Ud(.15,.19,6.5,i*6.2,h+2.95,0,m,X.steel,`y`,12)),c.concrete.push(Kd(`concrete`,.9,.5,.9,i*6.2,h+.1,0,14870254)),c.flat.push(Ud(.2,.2,.06,i*6.2,h+3.1,0,2237996,X.dark,`y`,12)),c.flat.push(Ud(.2,.2,.06,i*6.2,h+5.9,0,2237996,X.dark,`y`,12)),c.flat.push(Gd(.2,i*6.2,h+6.24,0,kd,X.snow,1,.65,1,10,6)),f.flat.push(Ud(.17,.19,6.5,i*6.2,h+2.95,0,m,X.steel,`y`,6)),p.flat.push(Q(.34,6.5,.34,i*6.2,h+2.95,0,m,X.steel)),n.push({x:a,y:u,z:l,r:.34,h:6,kind:`gate post`})}for(let e of[3.82,6.18])c.flat.push(Q(12.24,.1,.1,0,e,0,m,X.steel)),f.flat.push(Q(12.24,.1,.1,0,e,0,m,X.steel));c.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),f.flat.push(Q(12.1,2.3,.04,0,5,0,2830392,X.dark)),p.flat.push(Q(12.1,2.3,.1,0,5,0,11543845,X.paint)),c.flat.push(Hd(11.6,.1,.16,.04,0,6.27,0,kd,X.snow));for(let e of[c,f,p])Qd(e,h);u.add(e,r,t,[c,f,p]),l.banner.map=wf();let g=[0,Math.PI].map(e=>{let t=Xd(12,2.25,[0,0,1,1],0,5,.035);return t.rotateY(e),t.applyMatrix4(h),t});a.add(new Le(ec(g),l.banner))}if([[ve.base.x-ve.base.dirZ*22-ve.base.dirX*10,ve.base.z+ve.base.dirX*22-ve.base.dirZ*10,.5],[V.base.x+V.base.dirZ*20-V.base.dirX*8,V.base.z-V.base.dirX*20-V.base.dirZ*8,2.3]].forEach(([e,t,r])=>{let i=be(e,t);if(!i)return;let[a,o]=i,s=d(a,o),c=new Ht().compose(Z(a,s-.04,o),new at().setFromAxisAngle(C,r),Z(1,1,1)),l=hf();l.forEach(e=>Qd(e,c)),u.add(a,s,o,l),n.push({x:a,y:s,z:o,r:2.3,h:3,kind:`groomer`}),f(a,o,2.6,3,.62,1)}),Hl(n,d,i.buildings),K.localLandmarks){let{kapriz:e,kaprizTerrace:t,midCafeTerrace:r,rental:i,topDeck:a}=il,o=e.faceTo[0]-e.x,s=e.faceTo[1]-e.z,c=[o*Math.cos(e.angle)+s*Math.sin(e.angle),-o*Math.sin(e.angle)+s*Math.cos(e.angle)];Vl(n,d,e,`hotel`,cd),Vl(n,d,Hc(e,c),`hotel`,6),Vl(n,d,i,`building part`,4.2);for(let e of[t,r,a])Vl(n,d,{x:e.x,z:e.z,w:e.w,d:e.d,angle:e.yaw},`terrace`,ld)}let Se=[...i.buildings.map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2})),...Object.values(il).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)/2}))],Ce=new ef(240),we=mu({kit:vf,resort:K.runFurniture?i:{...i,pistes:[]},lifts:g,chunks:u,decorChunks:Ce,colliders:n,groundAt:d,blockers:Se,rng:Rd(52711),inCorridor:(e,t)=>oe(e,t,1),distanceToLift:(e,t)=>Df(i,e,t),markerUv:e=>B.uvs.get(`marker:${e.name}`)??null}),Te=[];{let t={kit:vf,chunks:Ce,groundAt:d,rng:Rd(52712),spots:Te};Cu(t,h,(e,t)=>oe(e,t,1)),K.localLandmarks&&wu(t,[il.kaprizTerrace,il.midCafeTerrace,il.topDeck]);let a=Tu(K.localLandmarks?fd:[V.base.x-V.base.dirZ*30,V.base.z+V.base.dirX*30],(t,n)=>e.samplePisteSdf(t,n)<2.5||Df(i,t,n)<14||g.some(e=>Math.hypot(e.base.x-t,e.base.z-n)<56)||Se.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+4)?!1:e.sampleTerrain(t,n).ny>.97);if(a){let[t,i]=a,o=e.sampleTerrain(t,i),s=new Ht().compose(Z(t,o.y-.04,i),new at().setFromAxisAngle(C,1.1),Z(1,1,1)),c=hf();c.forEach(e=>Qd(e,s)),u.add(t,o.y,i,c),n.push({x:t,y:o.y,z:i,r:2.3,h:3,kind:`parked groomer`}),r.push({x:t,y:o.y,z:i,nx:o.nx,ny:o.ny,nz:o.nz,radius:2.6,height:3,opacity:.62,kind:1,seed:.37}),Te.push({x:t,z:i,r:3.4})}}u.build(a,l);let Ee=new xt;Ee.name=`resort_decor`,a.add(Ee),Ce.build(Ee,l);let De=new pt,Oe=new Ht,Ae=new z,je=new z(1/0,0,0),Me=new z,Ne=new z,Pe=new z,Fe=new z,Ie=De.planes,Re=(e,t,n,r)=>{for(let i=0;i<6;i++){let a=Ie[i];if(a.normal.x*e+a.normal.y*t+a.normal.z*n+a.constant<-r)return!1}return!0},ze=(e,t,n,r)=>Re(e,t,n,r+5+.045*Math.hypot(e-Ae.x,t-Ae.y,n-Ae.z)),Be=e=>e.tower.near,Ve=new It,He=new Float32Array(16),Ue=new It,U=0,We=0,Ge=!0,Ke=0,qe=e=>{if(e===Ke)return;Ke=e;let t=e>=2;Ee.visible=!t,Ge=!t,u.setDetailScale(t?dd:1)},Je=!1,W=()=>{let e=0;Je=!1;for(let t of p)t.near=Math.hypot(t.x-Ae.x,t.gy+t.h*.5-Ae.y,t.z-Ae.z)<Nd,t.near&&!t.mesh&&e++>0&&(t.near=!1,Je=!0),t.near?S(t).visible=ze(t.x,t.gy+t.h*.5,t.z,t.h*.5+4):t.mesh&&(t.mesh.visible=!1);b.update(Ae,ze,Be),x.update(Ae,ze,Be),D.update(Ae,ze)},G=()=>{for(let e of O.values())for(let t of e)t.begin();for(let e of ee)e.begin();for(let e of F)e.begin();te.begin();for(let e of k){let t=e.lift,n=t.playerChair===e.i,r=ae(t,e.i,U,Ve),{x:i,y:a,z:o}=Ve.position,s=(i-Ae.x)**2+(a-1.7-Ae.y)**2+(o-Ae.z)**2;if(!n&&(s>Fd*Fd||!Re(i,a-1.7,o,3.4)))continue;Ve.updateMatrix();let c=Ve.matrix.elements,[l,u,d]=O.get(t.seats);if(((n||s<2116)&&!l.full?l:s<Pd*Pd&&!u.full?u:d).push(c),n||!e.riders.length||s>Id*Id)continue;let f=(r%t.loop.length+t.loop.length)%t.loop.length;if(f<(t.rideTo??t.loop.upLength-3)&&f>(t.rideFrom??2))for(let t of e.riders){if(t.extra&&!Ge)continue;He.set(c),He[12]+=c[0]*t.sx,He[13]+=c[1]*t.sx,He[14]+=c[2]*t.sx;let e=te;s<1600&&!ee[t.variant].full?e=ee[t.variant]:s<52900&&!F[+(t.variant===2)].full&&(e=F[+(t.variant===2)]),e.push(He,t.jacket,t.pants)}}for(let e of O.values())for(let t of e)t.end();for(let e of ee)e.end();for(let e of F)e.end();te.end(),L.begin(),R.begin();for(let e of h){let t=e.wheel;Re(t.position.x,t.position.y,t.position.z,3)&&(Ue.position.copy(t.position),Ue.rotation.set(0,t.rotation.y,0),Ue.updateMatrix(),(t.position.distanceTo(Ae)<Ld?L:R).push(Ue.matrix.elements))}L.end(),R.end()};_=e=>{Oe.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),De.setFromProjectionMatrix(Oe),Ae.setFromMatrixPosition(e.matrixWorld);let t=e.matrixWorld.elements;Me.set(-t[8],-t[9],-t[10]).normalize(),Pe.set(t[4],t[5],t[6]).normalize(),(Je||Ae.distanceToSquared(je)>1.5||Me.dot(Ne)<.99985||Pe.dot(Fe)<.99985||e.fov!==We)&&(je.copy(Ae),Ne.copy(Me),Fe.copy(Pe),We=e.fov,W()),G()};let Ye=null,Xe=(e,t=0)=>{let n=Ye===null?0:Math.min(.1,Math.max(0,e-Ye));Ye=e,U=e;for(let e of g){e.phase=(e.phase+e.speed*n)%e.loop.length;let t=e.speed*n/(sd*.5);e.baseWheel.rotation.y-=t,e.topWheel.rotation.y-=t}l.glow.value=.05+t*3.4,l.day.value=1-Math.min(1,t)*.92};return Xe(0),{furniture:we,furnitureSpots:Te,setDetailTier:qe,group:a,lifts:g,update:Xe,nearestLiftBase:(e,t)=>{let n=null,r=1/0;for(let i of g){let a=Math.hypot(i.base.x-e,i.base.z-t);a<r&&(r=a,n=i)}return{lift:n,dist:r}},startRide:e=>{let t=0,n=1/0,r=e.loop.length/e.chairCount;for(let i=0;i<e.chairCount;i++){let a=((i*r+e.phase)%e.loop.length+e.loop.length)%e.loop.length,o=a<e.loop.upLength*.5?a:1/0;o<n&&(n=o,t=i)}return e.playerChair=t,e.speed=Math.max(_d,e.loop.upLength/vd),{lift:e,chair:t}},ridePose:(e,t,n)=>{let r=(ae(e.lift,e.chair,t,n)%e.lift.loop.length+e.lift.loop.length)%e.lift.loop.length;return n.updateMatrix(),e.seatX=e.lift.seats===1?0:-e.lift.seats*.29+e.lift.seats*.58/(e.lift.seats*2),r/e.lift.loop.upLength},endRide:e=>{e.lift.playerChair=-1,e.lift.speed=_d},distanceToLiftLine:(e,t)=>{let n=1/0;for(let r of i.lifts)for(let i=0;i<r.points.length-1;i++){let a=r.points[i],o=r.points[i+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((e-a.x)*s+(t-a.z)*c)/Math.max(1e-6,s*s+c*c)));n=Math.min(n,Math.hypot(e-(a.x+s*l),t-(a.z+c*l)))}return n},stats:{lifts:g.length,towers:p.length,chairs:k.length,riders:A.length,signs:se.length,buildings:i.buildings.length}}}function Df(e,t,n){let r=1/0;for(let i of e.lifts)for(let e=0;e<i.points.length-1;e++){let a=i.points[e],o=i.points[e+1],s=o.x-a.x,c=o.z-a.z,l=Math.max(0,Math.min(1,((t-a.x)*s+(n-a.z)*c)/Math.max(1e-6,s*s+c*c)));r=Math.min(r,Math.hypot(t-(a.x+s*l),n-(a.z+c*l)))}return r}var Of=64,kf=8,Af=1.5,jf=2.5,Mf=1.2,Nf=4,Pf=70,Ff=9,If=.5,Lf=5,Rf=8,zf=40,Bf=(e,t)=>(e+32768)*65536+(t+32768);function Vf(e){let t=Nr(e.pistes);for(let n of t)n.underLift=n.half<=2&&Df(e,n.ax,n.az)<Ff&&Df(e,n.bx,n.bz)<Ff;let n=new Map;return t.forEach((e,t)=>{let r=e.half*kr+kf,i=Math.floor((Math.min(e.ax,e.bx)-r)/Of),a=Math.floor((Math.max(e.ax,e.bx)+r)/Of),o=Math.floor((Math.min(e.az,e.bz)-r)/Of),s=Math.floor((Math.max(e.az,e.bz)+r)/Of);for(let e=o;e<=s;e++)for(let r=i;r<=a;r++){let i=Bf(r,e);n.has(i)||n.set(i,[]),n.get(i).push(t)}}),{segments:t,cells:n}}function Hf(){let e=[];if(!il.kapriz)return e;for(let t of Object.values(il)){let n=t.angle??t.yaw,r=t===il.kapriz?Rf:Lf;e.push({x:t.x,z:t.z,c:Math.cos(n),s:Math.sin(n),hw:t.w/2+r,hd:t.d/2+r})}let t=il.kapriz,n=Math.cos(t.angle),r=Math.sin(t.angle),i=(t.faceTo[0]-t.x)*-r+(t.faceTo[1]-t.z)*n>=0?1:-1,a=t.d/2+zf/2;return e.push({x:t.x-r*i*a,z:t.z+n*i*a,c:n,s:r,hw:t.w/2+Rf,hd:zf/2}),e}function Uf(e,t){let n=e.meta.resort;if(!n)return t;let r=Wf(e,t,n);if(!n.pisteAreas?.length)return r;let i=Cr(n.pisteAreas);return(e,t,n)=>!i(e,t,Math.min(n,Af))&&r(e,t,n)}function Wf(e,t,n){let r=Hf(),i=(e,t,n)=>r.some(r=>{let i=e-r.x,a=t-r.z;return Math.abs(i*r.c+a*r.s)<r.hw+n&&Math.abs(-i*r.s+a*r.c)<r.hd+n});if(!jr)return(e,n,r)=>!i(e,n,r)&&t(e,n,r);let{segments:a,cells:o}=Vf(n),s=Ir(n,e.meta.dropZones),c=n.lifts.flatMap(e=>[e.points[0],e.points[e.points.length-1]]),l=(e,t,r)=>n.buildings.every(n=>Math.hypot(e-n.x,t-n.z)>=Math.max(n.w,n.d)*.7+r),u=(e,t,r)=>{let i=c.some(n=>Math.hypot(e-n.x,t-n.z)<Pf);return Df(n,e,t)>=r+(i?Nf:Mf)},d=(e,t,n)=>{let r=o.get(Bf(Math.floor(e/Of),Math.floor(t/Of)));if(!r)return!0;for(let i of r){let r=a[i],o=Pr(r,e,t),s=e-(r.ax+(r.bx-r.ax)*o),c=t-(r.az+(r.bz-r.az)*o),l=r.underLift?If:r.half<=2?jf:Af,u=Fr(r,o)+Math.min(n,l);if(s*s+c*c<u*u)return!1}return!0};return(t,n,r)=>{if(i(t,n,r)||!l(t,n,r)||!u(t,n,r))return!1;if(e.samplePisteSdf(t,n)>=r)return!0;for(let e of s)if(Math.hypot(t-e.x,n-e.z)<e.r)return!1;return d(t,n,r)}}var Gf=3,Kf=null;function qf(e){Kf=e}var Jf=new Ht,Yf=new pt,Xf=new Float64Array(24);function Zf(e){Jf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Yf.setFromProjectionMatrix(Jf);for(let e=0;e<6;e++){let t=Yf.planes[e];Xf[e*4]=t.normal.x,Xf[e*4+1]=t.normal.y,Xf[e*4+2]=t.normal.z,Xf[e*4+3]=t.constant}}function Qf(e,t,n,r){let i=Xf;for(let a=0;a<24;a+=4)if(i[a]*e+i[a+1]*t+i[a+2]*n+i[a+3]<-r)return!1;return!0}var $f=class{constructor(e,t){this.itemSize=e,this.slots=[];for(let n=0;n<Gf;n++){let n=Math.max(1,t)*e,r=Kf&&Kf(n)||new Float32Array(n),i=new ht(r,e);i.setUsage(Ae),this.slots.push(i)}this.index=0,this.shownCount=0}get current(){return this.slots[this.index]}get write(){return this.slots[(this.index+1)%Gf].array}commit(e){let t=this.slots[(this.index+1)%Gf],n=this.slots[this.index].array,r=e*this.itemSize,i=e===this.shownCount;if(i){let e=t.array;for(let t=0;t<r;t++)if(e[t]!==n[t]){i=!1;break}}return!i&&(this.index=(this.index+1)%Gf,this.shownCount=e,e>0&&(t.clearUpdateRanges(),t.addUpdateRange(0,r),t.needsUpdate=!0),!0)}},ep=class{constructor(e,t,n,r){this.capacity=Math.max(1,n),this.mesh=new ct(e,t,this.capacity),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.visible=!1,this.matrixRing=new $f(16,this.capacity),this.instRing=new $f(3,this.capacity),this.mesh.instanceMatrix=this.matrixRing.current,e.setAttribute(`aInst`,this.instRing.current),this.geometry=e,this.triangles=(e.index?e.index.count:e.attributes.position.count)/3,this.n=0,this.matrices=null,this.inst=null,r.add(this.mesh)}begin(){this.n=0,this.matrices=this.matrixRing.write,this.inst=this.instRing.write}push(e,t,n,r,i){if(this.n>=this.capacity)return;let a=this.n*16,o=t*16,s=this.matrices;for(let t=0;t<16;t++)s[a+t]=e[o+t];let c=this.n*3,l=this.inst;l[c]=n,l[c+1]=r,l[c+2]=i,this.n++}end(){let{mesh:e,n:t}=this;return this.matrixRing.commit(t)&&(e.instanceMatrix=this.matrixRing.current),this.instRing.commit(t)&&(this.geometry.attributes.aInst=this.instRing.current),e.count=t,e.visible=t>0,t*this.triangles}},tp=`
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
`,np=e=>`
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
    float toOuter = smoothstep(${Xt.toFixed(1)}, ${Zt.toFixed(1)}, max(abs(xz.x), abs(xz.y)));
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
`,rp=`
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

${tp}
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
`,ip=`
  float padHeight(vec2 uv, float seed) {
    vec2 p = uv * 2.0 - 1.0;
    float r = dot(p * vec2(1.0, 0.92), p * vec2(1.0, 0.92));
    float n = fNoise(uv * vec2(4.0, 6.5) + seed) * 0.62 + fNoise(uv * vec2(10.0, 15.0) + seed * 1.7) * 0.38;
    return 1.0 - r - (1.0 - n) * 1.02;
  }
`,ap=`
  vec3 deadWood(vec3 bark, float type) {
    float grey = dot(bark, vec3(0.33));
    return mix(bark, vec3(grey) * vec3(1.62, 1.56, 1.48), clamp(type * 4.0, 0.0, 1.0));
  }
`,op=`
  // Keeps thin needles from dissolving in lower mip levels.
  float needleCutoff(vec2 uv) {
    vec2 dx = dFdx(uv * 1024.0);
    vec2 dy = dFdy(uv * 1024.0);
    float mip = 0.5 * log2(max(max(dot(dx, dx), dot(dy, dy)), 1e-6));
    return 0.46 / (1.0 + 0.34 * max(mip, 0.0));
  }
`,sp=e=>`
  attribute vec3 aMat;
  attribute vec3 aInst;
  varying vec2 vUv;
  varying vec3 vMat;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vCrownN;
  varying float vFade;
  varying float vTint;
  ${np(e)}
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
`,cp=`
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
  ${rp}
  ${ip}
  ${op}
  ${ap}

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
`,lp=`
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
`,up=e=>`
  #ifdef SPRUCE_INDEXED
    ${lp}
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
  ${np(e)}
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
`,dp=`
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
  ${rp}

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
`,fp=`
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
`,pp=`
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
  ${ip}
  ${op}
  ${ap}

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
`;function mp({sharedUniforms:e,terrainTextures:t,textures:n,coreHalf:r,lodRanges:i}){let a={...e,uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2},uOuterFacts:{value:t.outerFacts}},o=e=>new le({defines:e?{SPRUCE_NEAR:1}:{},uniforms:{...a,uSnowCavity:{value:t.snowCavity},uNeedleAlbedo:{value:n.needleAlbedo},uNeedleNormal:{value:n.needleNormal},uBarkAlbedo:{value:n.barkAlbedo},uBarkNormal:{value:n.barkNormal},uCardSnow:{value:e?.2:.52}},side:2,vertexShader:sp(r),fragmentShader:cp}),s=new le({uniforms:{...a,uImpHalfW:{value:Zi},uImpY0:{value:Yi},uImpY1:{value:Xi},uLodScale:{value:1},uMidEnd:{value:i.midEnd},uMidFade:{value:i.midFade},uFarEnd:{value:i.farEnd},uFarFade:{value:i.farFade},uImpAlbedo:{value:null},uImpNormal:{value:null}},side:2,vertexShader:up(r),fragmentShader:dp}),c=new le({uniforms:{uNeedleAlbedo:{value:n.needleAlbedo},uBarkAlbedo:{value:n.barkAlbedo},uBakeMode:{value:0},uCardSnow:{value:.18}},side:2,blending:0,vertexShader:fp,fragmentShader:pp}),l=o(!0),u=o(!1),d=new le({defines:{SPRUCE_INDEXED:1},uniforms:{...s.uniforms,uTreeXf:{value:null},uTreeInst:{value:null},uDensity:{value:1}},side:2,vertexShader:up(r),fragmentShader:dp}),f=new le({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1},uniforms:{...s.uniforms,uStandRecords:{value:null},uStandRMax:{value:[1,1,1,1]},uStandSteep:{value:0},uStandBoost:{value:0},uDensity:{value:1},uMidEnd:{value:i.midEnd},uMidFade:{value:i.midFade},uFarEnd:{value:i.farEnd},uFarFade:{value:i.farFade}},side:2,vertexShader:up(r),fragmentShader:dp}),p=e=>{let t=new le({defines:{SPRUCE_INDEXED:1,SPRUCE_STAND:1,STAND_FAR:1},uniforms:{...f.uniforms,uStandRecords:{value:e}},side:2,vertexShader:up(r),fragmentShader:dp});return R(t,`SPRUCE_LOW`),t};for(let e of[l,u,s,d,f])R(e,`SPRUCE_LOW`);return{near:l,mid:u,impostor:s,impostorIndexed:d,standImpostor:f,farImpostor:p,bake:c}}var hp=new URL(`spruce_kernel-BFtD-pay.wasm`,import.meta.url).href,gp=65536,_p=41943040,vp=4,yp=32,bp=512,xp=64,Sp=256,Cp=320,wp={cellStart:0,centers:1,render:2,inst:3,variant:4,ground:5,sparse:6,sparseN:7,stride:8,grid:9,chunks:10,batches:11,cellRecs:12,cellRecsN:13,groundMin:14,horizon:15,rayDirs:16,rays:17,raySteps:18,order:19,flags:20,occluderGrid:21,standRecords:22,standCells:23,standBlocks:24,standBlocksN:25,standOrder:26,standYaw:27,standGrid:28,standKeys:29,standGrounds:30,standSlopes:31},Tp={coreHalf:0,cell:1,nearEnd:2,nearFade:3,midEnd:4,midFade:5,shadowDense:6,shadowSparse:7,cx:9,cy:10,cz:11,scale:12,planes:13,density:37,movePad:38,turnPad:39,farEnd:40,farFade:41,keepFrom:42,keepTo:43,keepAmount:44,occluderCell:45,standMeshEnd:46,standMeshFade:47,standImpEnd:48,standImpFade:49,standKeepR:50,standDensity:51,standConeSplit:52,standRMax:53,standSteep:57,standBoost:58},Ep=null;async function Dp(){try{if(typeof WebAssembly!=`object`||new URLSearchParams(window.location.search).get(`wasm`)===`0`)return;let e=await fetch(hp);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await e.arrayBuffer();if(!WebAssembly.validate(t))return;Ep=await WebAssembly.compile(t)}catch(e){console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e)}}var Op=class{constructor(e,t,n,r,i){this.x=e.exports,this.memory=t,this.top=n,this.limit=r,this.arenaTop=r,this.arenaEnd=i,this.ints=new Int32Array(t.buffer,this.reserve(128),32),this.floats64=new Float64Array(t.buffer,this.reserve(512),64),this.table=null,this.ringFloats=this.ringFloats.bind(this)}reserve(e){let t=this.top+15&-16;if(t+e>this.limit)throw Error(`spruce kernel memory layout overflow`);return this.top=t+e,t}floats(e){return new Float32Array(this.memory.buffer,this.reserve(e*4),e)}int32s(e){return new Int32Array(this.memory.buffer,this.reserve(e*4),e)}bytes(e){return new Uint8Array(this.memory.buffer,this.reserve(e),e)}ringFloats(e){let t=this.arenaTop+15&-16;return t+e*4>this.arenaEnd?null:(this.arenaTop=t+e*4,new Float32Array(this.memory.buffer,t,e))}owns(e){return e.buffer===this.memory.buffer}bind(e){let{ints:t,floats64:n}=this;t[wp.cellStart]=e.cellStart.byteOffset,t[wp.centers]=e.centers.byteOffset,t[wp.render]=e.render.byteOffset,t[wp.inst]=e.inst.byteOffset,t[wp.variant]=e.variantOf.byteOffset,t[wp.ground]=e.ground.byteOffset,t[wp.sparse]=e.sparse.byteOffset,t[wp.sparseN]=e.sparse.length,t[wp.stride]=e.stride,t[wp.grid]=e.grid,t[wp.chunks]=e.chunks,this.table=this.int32s(e.variants*2*vp),t[wp.batches]=this.table.byteOffset,n[Tp.coreHalf]=e.coreHalf,n[Tp.cell]=e.cell,n[Tp.nearEnd]=e.nearEnd,n[Tp.nearFade]=e.nearFade,n[Tp.midEnd]=e.midEnd,n[Tp.midFade]=e.midFade,n[Tp.shadowDense]=e.shadowDense,n[Tp.shadowSparse]=e.shadowSparse,n[Tp.density]=1,t[wp.cellRecs]=this.reserve(e.cells*yp),t[wp.order]=this.reserve(e.cells*3*4),t[wp.cellRecsN]=this.x.forest_build_cells(t.byteOffset,n.byteOffset)}setOccluders(e,t,n){let r=Cp,i=2*n/r,a=this.floats(r*r);a.fill(1/0);let o=2*n/(t-1)/i;for(let n=0;n<t;n++){let i=Math.min(319,Math.floor(n*o));for(let s=0;s<t;s++){let c=i*r+Math.min(319,Math.floor(s*o)),l=e[n*t+s];l<a[c]&&(a[c]=l)}}let s=this.floats(bp*2);for(let e=0;e<bp;e++){let t=e/bp*Math.PI*2;s[e*2]=Math.cos(t),s[e*2+1]=Math.sin(t)}let{ints:c}=this;c[wp.groundMin]=a.byteOffset,c[wp.rayDirs]=s.byteOffset,c[wp.horizon]=this.reserve(bp*Sp*4),c[wp.rays]=bp,c[wp.raySteps]=Sp,c[wp.occluderGrid]=r,this.floats64[Tp.occluderCell]=i}setImpostorProfile(e,t,n,r,i){let a=this.floats64;a[Tp.farEnd]=e.farEnd,a[Tp.farFade]=e.farFade,a[Tp.keepFrom]=e.keepFrom,a[Tp.keepTo]=e.keepTo,a[Tp.keepAmount]=e.keepAmount,a[Tp.density]=t,a[Tp.movePad]=r,a[Tp.turnPad]=i,this.ints[wp.flags]=n}adoptStand(e,t,n,r){let i=Math.max(1,Math.ceil(e.count/t)),a=this.reserve(i*t*16);new Uint8Array(this.memory.buffer,a,e.count*16).set(new Uint8Array(e.floats.buffer,0,e.count*16)),e.floats=new Float32Array(this.memory.buffer,a,i*t*4),e.words=new Uint32Array(this.memory.buffer,a,i*t*4);let o=new Uint32Array(this.memory.buffer,this.reserve(e.cellStart.length*4),e.cellStart.length);o.set(e.cellStart),e.cellStart=o,e.rows=i;let s=new Float32Array(this.memory.buffer,this.reserve(e.count*4),e.count);s.set(e.grounds),e.grounds=s;let c=new Int8Array(this.memory.buffer,this.reserve(e.count*2),e.count*2);c.set(e.slopes),e.slopes=c;let l=n*n,{ints:u,floats64:d}=this,f=this.floats(128);for(let e=0;e<xp;e++){let t=e/xp*Math.PI*2;f[e*2]=Math.cos(t),f[e*2+1]=Math.sin(t)}u[wp.standRecords]=a,u[wp.standCells]=o.byteOffset,u[wp.standBlocks]=this.reserve(l*yp),u[wp.standKeys]=this.reserve(l*4),u[wp.standOrder]=this.reserve(l*12),u[wp.standYaw]=f.byteOffset,u[wp.standGrid]=n,u[wp.standGrounds]=s.byteOffset,u[wp.standSlopes]=c.byteOffset,d.set(r,Tp.standRMax),this.standCounts=this.int32s(3),u[wp.standBlocksN]=this.x.forest_stand_blocks(u.byteOffset,d.byteOffset),this.hasStand=!0}setStandProfile(e,t,n=e.steep){let r=this.floats64;r[Tp.standMeshEnd]=e.meshEnd,r[Tp.standMeshFade]=e.meshFade,r[Tp.standImpEnd]=e.impEnd,r[Tp.standImpFade]=e.impFade,r[Tp.standKeepR]=e.keepR,r[Tp.standDensity]=t,r[Tp.standConeSplit]=e.coneSplit,r[Tp.standSteep]=n,r[Tp.standBoost]=e.steepBoost,r[Tp.farEnd]=e.farEnd,r[Tp.farFade]=e.farFade}setCullPads(e,t,n){this.ints[wp.flags]=e,this.floats64[Tp.movePad]=t,this.floats64[Tp.turnPad]=n}standLists(e,t,n){return this.x.forest_stand_lists(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,e.length,t.byteOffset,t.length,n.byteOffset,n.length,this.standCounts.byteOffset),this.standCounts}updateHorizon(){this.x.forest_horizon(this.ints.byteOffset,this.floats64.byteOffset)}impostors(e,t){return this.x.forest_impostors(this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t)}setCamera(e,t,n,r,i){let a=this.floats64;a[Tp.cx]=e,a[Tp.cy]=t,a[Tp.cz]=n,a[Tp.scale]=r,a.set(i,Tp.planes)}cullMeshes(e,t){let n=this.table;for(let r=0;r<e.length;r++)this.writeRecord(n,r*2*vp,e[r]),this.writeRecord(n,(r*2+1)*vp,t[r]);let r=this.x.forest_cull(this.ints.byteOffset,this.floats64.byteOffset);for(let r=0;r<e.length;r++)e[r].plainN=n[r*2*vp+3],t[r].plainN=n[(r*2+1)*vp+3];this.hasStand&&(r+=this.x.forest_stand_meshes(this.ints.byteOffset,this.floats64.byteOffset));for(let r=0;r<e.length;r++)e[r].n=n[r*2*vp+3],t[r].n=n[(r*2+1)*vp+3];return r}writeRecord(e,t,n){e[t]=n.matrices.byteOffset,e[t+1]=n.inst.byteOffset,e[t+2]=n.capacity,e[t+3]=0}shadows(e,t,n,r,i,a){let o=[this.ints.byteOffset,this.floats64.byteOffset,e.byteOffset,t.byteOffset,n.byteOffset,r.byteOffset],s=this.x.forest_shadows(...o,i,a);return this.hasStand?this.x.forest_stand_shadows(...o,s,a):s}};function kp({count:e,stride:t,cells:n,standCount:r=0,standCells:i=0,standBlocks:a=0,standRowTrees:o=1}){try{if(!Ep)return null;let s=(e+512)*80,c=n*48+Cp*Cp*4+bp*258*4,l=(r+o)*16+r*6+i*4+a*48+512,u=s+e*(28+t*4+1+4)+c+l+131072,d=1048576+u,f=Math.ceil((d+_p)/gp),p=new WebAssembly.Memory({initial:f,maximum:f}),m=new WebAssembly.Instance(Ep,{env:{memory:p}}),h=m.exports.__heap_base.value;return new Op(m,p,h,Math.ceil((h+u)/16)*16,f*gp)}catch(e){return console.warn(`Spruce WebAssembly kernel unavailable, using JS`,e),null}}var Ap=.123,jp={high:11e4,low:12e3},Mp=1.15,Np=.15,Pp=.97,Fp=1.012,Ip=.8,Lp=7,Rp=16,zp=25;function Bp(e,t,n){let i=new Oe(e,t,n,r,Dt);return i.minFilter=l,i.magFilter=l,i.generateMipmaps=!1,i.needsUpdate=!0,i}var Vp=class{constructor({kernel:e,render:t,inst:n,count:r,rows:i,material:a,quad:o,parent:s}){this.kernel=e,this.capacity=r,this.flags=Lp,this.useBudget=!0,this.density=1,this.n=0,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.horizonAt={x:1/0,y:0,z:0},this.forceRefresh=!1;let c=e.floats(i*512*4);for(let e=0;e<r;e++)c[e*4]=n[e*3],c[e*4+1]=n[e*3+1],c[e*4+2]=n[e*3+2];a.uniforms.uTreeXf.value=Bp(t,2048,i),a.uniforms.uTreeInst.value=Bp(c,512,i),this.uDensity=a.uniforms.uDensity,this.ring=new $f(1,r);let l=new Tt;l.setIndex(o.index),l.setAttribute(`position`,o.attributes.position),l.setAttribute(`uv`,o.attributes.uv),l.setAttribute(`aTree`,this.ring.current),l.instanceCount=0,this.geometry=l,this.mesh=new Le(l,a),this.mesh.frustumCulled=!1,this.mesh.visible=!1,s.add(this.mesh)}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}update(e,t,n,r,i,a,o){this.rebuilt=!1;let{kernel:s}=this,c=this.horizonAt,l=t-c.x,u=n-c.y,d=r-c.z,f=l*l+u*u+d*d,p=!a&&f>=Rp;if(!this.isStale(e,t,n,r,i,a))return p&&this.rebuildHorizon(t,n,r,i,o),this.mesh.visible=this.n>0,this.n;!a&&f>=zp&&this.rebuildHorizon(t,n,r,i,o),this.rebuilt=!0;let m=e.matrixWorld.elements,h=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-m[8],fy:-m[9],fz:-m[10],scale:i,p0:h[0],p5:h[5],low:a}),s.setCamera(t,n,r,i,Xf);let g=a?this.flags&-3:this.flags,_=this.ring.write,v=e=>(s.setImpostorProfile(o,e,g,15,Ap),s.impostors(_,this.capacity)),y=a?jp.low:jp.high,b=this.useBudget?this.density:1,x=v(b);for(;this.useBudget&&x>y*1.5&&b>Np;)b=Math.max(Np,b*Ip),x=v(b);return this.uDensity.value=b,this.useBudget?(this.density=x>y?Math.max(Np,b*Pp):x<y*.8?Math.min(1,b*Fp):b,this.forceRefresh=x>y*Mp):this.forceRefresh=!1,this.ring.commit(x)&&(this.geometry.attributes.aTree=this.ring.current),this.geometry.instanceCount=x,this.mesh.visible=x>0,this.n=x,x}rebuildHorizon(e,t,n,r,i){this.kernel.setCamera(e,t,n,r,Xf),this.kernel.setImpostorProfile(i,this.density,this.flags,15,Ap),this.kernel.updateHorizon(),Object.assign(this.horizonAt,{x:e,y:t,z:n})}hide(){this.mesh.visible=!1,this.last.x=1/0,this.horizonAt.x=1/0}setOptions({flags:e=this.flags,budget:t=this.useBudget}){this.flags=e,this.useBudget=t,this.density=1,this.last.x=1/0,this.horizonAt.x=1/0}},Hp=e=>`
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
  ${np(e)}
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
`,Up=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vTint;
  varying float vHeight;
  ${rp}

  void main() {
    vec3 N = normalize(vWorldNormal);
    float ao = mix(0.26, 1.0, smoothstep(0.0, 0.9, vHeight));
    vec3 albedo = vec3(0.046, 0.076, 0.050) * needleTint(vTint) * (0.85 + 0.3 * vHeight);
    float snow = smoothstep(0.45, 0.92, N.y) * mix(0.015, 0.10, fract(vTint * 7.31)) * smoothstep(0.2, 0.6, vHeight);
    vec3 col = shadeSpruce(albedo, vec3(0.88, 0.91, 0.96), N, N, ao, snow, vWorldPos, 1.0);
    gl_FragColor = vec4(applyAtmosphere(col, vWorldPos), 0.55);
  }
`;function Wp(e,t){let n=[],r=[],i=[],a=e=>{let n=t[e],r=t[e+1]||[1,0];return(n[1]-r[1])/Math.max(r[0]-n[0],.001)};t.forEach(([i,o],s)=>{let c=a(Math.min(s,t.length-1));for(let t=0;t<e;t++){let a=(t+s*.5)/e*Math.PI*2,l=new z(Math.cos(a),c*.32+.22,Math.sin(a)).normalize();n.push(Math.cos(a)*o,i,Math.sin(a)*o),r.push(l.x,l.y,l.z)}});let o=n.length/3;n.push(0,1,0),r.push(0,1,0);for(let n=0;n+1<t.length;n++)for(let t=0;t<e;t++){let r=n*e+t,a=n*e+(t+1)%e,o=(n+1)*e+t,s=(n+1)*e+(t+1)%e;i.push(r,o,a,a,o,s)}let s=(t.length-1)*e;for(let t=0;t<e;t++)i.push(s+t,o,s+(t+1)%e);let c=new Tt;return c.setAttribute(`position`,new U(n,3)),c.setAttribute(`normal`,new U(r,3)),c.setIndex(i),c}function Gp(e,t){let n=new le({uniforms:{...e,uStandRecords:{value:null},uKeepR:{value:1},uDensity:{value:1},uConeFrom:{value:0},uMeshEnd:{value:0},uMeshFade:{value:1},uStandSteep:{value:0},uStandBoost:{value:0}},vertexShader:Hp(t),fragmentShader:Up});return R(n,`SPRUCE_LOW`),n}function Kp(e,t,n){let r=new le({defines:{STAND_FAR:1},uniforms:{...e.uniforms,uStandRecords:{value:t}},vertexShader:Hp(n),fragmentShader:Up});return R(r,`SPRUCE_LOW`),r}var qp=2048,Jp=ga/5,Yp={high:{meshEnd:62,meshFade:12,steep:.62,steepTris:3e5,steepBoost:.4,impEnd:300,impFade:50,keepR:1250,coneSplit:1100,farEnd:6500,farFade:900,budget:21e4},weak:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:0,impEnd:70,impFade:20,keepR:110,coneSplit:0,farEnd:6500,farFade:900,budget:6e3},low:{meshEnd:62,meshFade:12,steep:0,steepTris:0,steepBoost:1.8,impEnd:90,impFade:25,keepR:520,coneSplit:0,farEnd:6500,farFade:900,budget:6e4}},Xp=40,Zp=4e4,Qp=11e4,$p=3e5,em=1.15,tm=.12,nm=.97,rm=1.012,im=.8,am=.05,om=.01,sm=.08,cm=[[.05,.94],[.5,.54]],lm=[[.04,1]];function um(e,t){let n=new Oe(e,qp,t,nt,we);return n.internalFormat=`RGBA32UI`,n.minFilter=l,n.magFilter=l,n.generateMipmaps=!1,n.needsUpdate=!0,n}function dm(e,t,n,r,i,a){e.setAttribute(r,n.current),e.instanceCount=0;let o=new Le(e,t);return o.frustumCulled=!1,o.visible=!1,o.renderOrder=a,i.add(o),o}var fm=class{constructor({kernel:e,stand:t,billboardMaterial:n,siteUniforms:r,quad:i,coreHalf:a,rMax:o,parent:s}){this.kernel=e,this.stand=t,this.rMax=o,this.matrix=new Float32Array(16),this.density=1,this.weak=!1,this.steepWanted=1,this.steepShare=1,this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,low:!1},this.forceRefresh=!1,this.counts={billboards:0,near:0,far:0},this.usedDensity=1,this.otherTrees=0;let c=t.rows||Math.max(1,Math.ceil(t.count/2048)),l=t.words;l.length<c*2048*4&&(l=new Uint32Array(c*qp*4),l.set(t.words));let u=um(l,c);this.coneMaterial=Gp(r,a),this.coneMaterial.uniforms.uStandRecords.value=u,this.billboardMaterial=n,n.uniforms.uStandRecords.value=u,n.uniforms.uStandRMax.value=o;let d=new Tt;d.setIndex(i.index),d.setAttribute(`position`,i.attributes.position),d.setAttribute(`uv`,i.attributes.uv),this.lists=[{key:`billboards`,ring:new $f(1,Zp),attribute:`aTree`,geometry:d,material:n,order:0},{key:`near`,ring:new $f(1,Qp),attribute:`aStand`,geometry:Wp(6,cm),material:this.coneMaterial,order:-1},{key:`far`,ring:new $f(1,$p),attribute:`aStand`,geometry:Wp(4,lm),material:this.coneMaterial,order:-1}];for(let e of this.lists)e.mesh=dm(e.geometry,e.material,e.ring,e.attribute,s,e.order);this.blocks=null}isStale(e,t,n,r,i,a){let o=this.last,s=e.matrixWorld.elements,c=e.projectionMatrix.elements,l=t-o.x,u=n-o.y,d=r-o.z;return this.forceRefresh||l*l+u*u+d*d>=100||Math.abs(i-o.scale)>o.scale*.04||a!==o.low||Math.abs(c[0]-o.p0)>o.p0*.015||Math.abs(c[5]-o.p5)>o.p5*.015||-s[8]*o.fx-s[9]*o.fy-s[10]*o.fz<.9962}applyProfile(e,t,n,r){let i=this.coneMaterial.uniforms,a=this.billboardMaterial.uniforms;i.uKeepR.value=e.keepR,i.uDensity.value=t,i.uConeFrom.value=n?-40:e.impEnd-Xp,i.uMeshEnd.value=n&&this.weak?-e.meshFade:e.meshEnd,i.uMeshFade.value=e.meshFade,i.uStandSteep.value=n?0:r,i.uStandBoost.value=n?0:e.steepBoost,a.uStandSteep.value=r,a.uStandBoost.value=e.steepBoost,a.uMidEnd.value=e.meshEnd,a.uMidFade.value=e.meshFade,a.uFarEnd.value=e.impEnd,a.uFarFade.value=e.impFade,a.uDensity.value=t}update(e,t,n,r,i,a,o,s){let c=a?this.weak?Yp.weak:Yp.low:Yp.high;this.profile=c,o&&this.kernel.setStandProfile(c,this.density,c.steep*this.steepShare),Math.abs(this.steepWanted-this.steepShare)>sm&&(this.forceRefresh=!0);let l=this.isStale(e,t,n,r,i,a);if(l&&s&&this.last.x!==1/0&&(this.forceRefresh=!0),!l||s&&this.last.x!==1/0){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],low:a});let[f,p,m]=this.lists.map(e=>e.ring.write);this.steepShare=this.steepWanted;let h=c.steep*this.steepShare,g=e=>(this.applyProfile(c,e,!o,h),o?(this.kernel.setCamera(t,n,r,i,Xf),this.kernel.setStandProfile(c,e,h),this.kernel.setCullPads(a?1:3,15,Ap),this.kernel.standLists(f,p,m)):(this.blocks=this.blocks||pm(this.stand),mm(this.stand,this.blocks,p,m,t,n,r,c,e))),_=e=>e[0]+e[1]+e[2],v=this.density,y=g(v);for(;(_(y)>c.budget*1.5||y[1]>=Qp||y[2]>=$p)&&v>tm;)v=Math.max(tm,v*im),y=g(v);this.usedDensity=v;let b=_(y)+this.otherTrees,x=y[0]>=Zp||y[1]>=Qp||y[2]>=$p;return this.density=b>c.budget||x?Math.max(tm,v*nm):b<c.budget*.8?Math.min(1,v*rm):v,this.forceRefresh=(b>c.budget*em||x)&&v>tm,this.lists.forEach((e,t)=>{let n=y[t];e.ring.commit(n)&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=n,e.mesh.visible=n>0,this.counts[e.key]=n}),b}pushMeshesWithoutKernel(e,t,n,r,i,a,o,s){if(this.weak||!this.profile)return 0;let{floats:c,words:l,cellStart:u}=this.stand,{meshEnd:d,meshFade:f}=this.profile,p=d+f,m=p/a,h=this.matrix,g=ga*16/2,_=e=>Math.min(ga-1,Math.max(0,Math.floor((e+g)/16))),v=_(n+m),y=_(i+m),b=0;for(let g=_(i-m);g<=y;g++)for(let y=_(n-m);y<=v;y++){let m=Oa(y,g),_=u[m+1];for(let g=u[m];g<_;g++){let u=g*4,m=c[u],_=c[u+1],v=c[u+2],y=l[u+3],x=(y&511)/8,S=_+x*.5,C=Math.hypot(m-n,S-r,v-i)*a;if(C>=p)continue;let w=(y>>>9&127)/16;if(!Qf(m,S,v,x*.6+w*1.45+.6))continue;let T=y>>>16&3,E=w/this.rMax[T],D=x/fn,O=(Math.imul(g,41)&63)*(Math.PI/32),k=Math.cos(O),A=Math.sin(O);h[0]=k*E,h[2]=-A*E,h[5]=D,h[8]=A*E,h[10]=k*E,h[12]=m,h[13]=_,h[14]=v,h[15]=1;let j=(y>>>18&63)/63;if(C<o+s&&e[T].push(h,0,j,C<=o?1:1-(C-o)/s,T),C>=o){let e=1;C<o+s?e=-(1-(C-o)/s):C>d&&(e=1-(C-d)/f),t[T].push(h,0,j,e,T)}b++}}return b}noteMeshTriangles(e){let t=this.profile?this.profile.steepTris:0;e>t?this.steepWanted=Math.max(0,this.steepWanted-am):e<t*.75&&(this.steepWanted=Math.min(1,this.steepWanted+om))}total(){return this.counts.billboards+this.counts.near+this.counts.far}};function pm(e){let t=[],n=Jp;for(let r=0;r<n*n;r++){let n=e.cellStart[r*25],i=e.cellStart[(r+1)*25];if(i<=n)continue;let a=1/0,o=-1/0,s=1/0,c=-1/0,l=1/0,u=-1/0;for(let t=n;t<i;t++){let n=e.floats[t*4],r=e.floats[t*4+1],i=e.floats[t*4+2];a=Math.min(a,n),o=Math.max(o,n),s=Math.min(s,r),c=Math.max(c,r+36),l=Math.min(l,i),u=Math.max(u,i)}t.push({a:n,b:i,x:(a+o)/2,y:(s+c)/2,z:(l+u)/2,r:.5*Math.hypot(o-a,c-s,u-l)+24})}return t}function mm(e,t,n,r,i,a,o,s,c){let l=0,u=0;for(let d of t){let t=Math.hypot(d.x-i,d.y-a,d.z-o);if(t-d.r>s.farEnd+s.farFade||!Qf(d.x,d.y,d.z,d.r+t*.123+15))continue;let f=Math.max(1,t-d.r-15),p=s.keepR/f,m=Math.min(1,Math.max(0,(f-350)/550)),h=Math.min(1,p*Math.sqrt(p))*(1+(c-1)*m*m*(3-2*m)),g=t<s.coneSplit;for(let t=d.a;t<d.b;t++)(e.words[t*4+3]>>>24)/256>h||(g&&l<n.length?n[l++]=t:!g&&u<r.length&&(r[u++]=t))}return[0,l,u]}var hm=24e3,gm=8e4,_m=22e4,vm=40,ym=.5,bm=80,xm=40,Sm=24,Cm=.03,wm=420,Tm=10,Em=12,Dm=64,Om=128,km=128,Am=[[.05,.94],[.5,.54]],jm=[[.04,1]],Mm=e=>Math.min(1,Math.max(0,(e-.35)/.35)),Nm=class{constructor({tiles:e,coneMaterial:t,billboardMaterial:n,quad:r,rMax:i,parent:a}){this.tiles=e,this.elev=e.terrainData.outerElev,this.elevSize=e.terrainData.outerSize,this.rMax=i,this.matrix=new Float32Array(16),this.last={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0,p0:0,p5:0,density:0,low:!1},this.counts={billboards:0,near:0,far:0},this.order=new Uint32Array(8192),this.bucketOf=new Uint8Array(8192),this.sorted=new Uint32Array(8192),this.bucketCounts=new Uint32Array(129);let o=new Tt;o.setIndex(r.index),o.setAttribute(`position`,r.attributes.position),o.setAttribute(`uv`,r.attributes.uv);let s=(e,t,n,r,i,o)=>{let s=new $f(1,t);r.setAttribute(n,s.current),r.instanceCount=0;let c=new Le(r,i);return c.frustumCulled=!1,c.visible=!1,c.renderOrder=o,a.add(c),{key:e,cap:t,ring:s,attribute:n,geometry:r,mesh:c}};this.lists=[s(`billboards`,hm,`aTree`,o,n,0),s(`near`,gm,`aStand`,Wp(6,Am),t,-1),s(`far`,_m,`aStand`,Wp(4,jm),t,-1)]}_isStale(e,t,n,r,i,a,o){let s=this.last,c=e.matrixWorld.elements,l=e.projectionMatrix.elements,u=t-s.x,d=n-s.y,f=r-s.z;return this.tiles.changed||u*u+d*d+f*f>=100||a!==s.low||Math.abs(i-s.scale)>s.scale*.04||Math.abs(l[0]-s.p0)>s.p0*.015||Math.abs(l[5]-s.p5)>s.p5*.015||Math.abs(o-s.density)>.02||-c[8]*s.fx-c[9]*s.fy-c[10]*s.fz<.9962}update(e,t,n,r,i,a,o,s,c,l){if(!this._isStale(e,t,n,r,i,a,s)){for(let e of this.lists)e.mesh.visible=this.counts[e.key]>0;return this.total()}let u=e.matrixWorld.elements,d=e.projectionMatrix.elements;Object.assign(this.last,{x:t,y:n,z:r,fx:-u[8],fy:-u[9],fz:-u[10],scale:i,p0:d[0],p5:d[5],density:s,low:a}),this.tiles.changed=!1;let f=this._fill(t,n,r,i,o,s,c,l);return this.lists.forEach((e,t)=>{e.ring.commit(f[t])&&(e.geometry.attributes[e.attribute]=e.ring.current),e.geometry.instanceCount=f[t],e.mesh.visible=f[t]>0,this.counts[e.key]=f[t]}),f[0]+f[1]+f[2]}_lowestGround(e,t){let n=this.elevSize,r=this.elev,i=(n-1)/(2*Y),a=Math.max(0,Math.min(n-2,Math.floor((e+Y)*i))),o=Math.max(0,Math.min(n-2,Math.floor((t+Y)*i)))*n+a,s=o+n;return Math.min(r[o],r[o+1],r[s],r[s+1])}_lineBlocked(e,t,n,r,i,a){for(let o=1;o<=Tm;o++){let s=o/11;if(this._lowestGround(e+(r-e)*s,n+(a-n)*s)-Em>t+(i-t)*s)return!0}return!1}_behindRidge(e,t,n,r){let i=e.y1+Sm;return this._lineBlocked(t,n,r,e.x-km,i,e.z-km)&&this._lineBlocked(t,n,r,e.x+km,i,e.z-km)&&this._lineBlocked(t,n,r,e.x-km,i,e.z+km)&&this._lineBlocked(t,n,r,e.x+km,i,e.z+km)}_visibleTiles(e,t,n,r){let{tiles:i}=this.tiles;i.length>this.order.length&&(this.order=new Uint32Array(i.length*2),this.bucketOf=new Uint8Array(i.length*2),this.sorted=new Uint32Array(i.length*2));let{order:a,bucketOf:o,sorted:s,bucketCounts:c}=this;c.fill(0);let l=0;for(let s=0;s<i.length;s++){let u=i[s];if(u.y1<u.y0)continue;let d=(u.y0+u.y1)/2,f=(u.y1-u.y0)/2,p=Math.sqrt(2*km*km+f*f)+Sm,m=u.x-e,h=d-t,g=u.z-n,_=Math.sqrt(m*m+h*h+g*g);if(u.viewD=_,u.viewR=p,_-p>r||!Qf(u.x,d,u.z,p+_*.123+15)||_-p>wm&&this._behindRidge(u,e,t,n))continue;let v=Math.min(127,Math.floor(_/Dm));a[l]=s,o[l]=v,c[v+1]++,l++}for(let e=1;e<=Om;e++)c[e]+=c[e-1];for(let e=0;e<l;e++)s[c[o[e]]++]=a[e];return l}_fill(e,t,n,r,i,a,o,s){let c=i.farEnd+i.farFade+15,[l,u,d]=this.lists.map(e=>e.ring.write),f=s?-40:i.impEnd,p=s?0:i.steepBoost,m=s?0:o,h=f+i.impFade+15,g=f*(1+p)+i.impFade+15,_=this._visibleTiles(e,t,n,c),{tiles:v}=this.tiles,y=0,b=0,x=0;for(let o=0;o<_;o++){let _=v[this.sorted[o]],S=_.viewD,C=_.viewR,w=Math.max(0,S-C-15),T=(_.y0+_.y1)/2-t,E=(Math.abs(T)+C+15)/Math.max(S-C-15,1)>.35?g:h,D=S<i.coneSplit,O=w>E&&w*r*(1-m)>i.meshEnd;for(let o=6;o>=0;o--){let h=_.layers[o];if(!h||!h.ready||!h.n)continue;let g=nr(o)/256;if(O||!h.floats){let e=Xo(w,i.keepR,a);if(e<=g)continue;let t=rr(o)/256,n=Math.min(h.n,Math.ceil(h.n*((e-g)/(t-g)+Cm))),r=h.start+n;if(D)for(let e=h.start;e<r&&b<u.length;e++)u[b++]=e;else for(let e=h.start;e<r&&x<d.length;e++)d[x++]=e;continue}let{floats:v,words:S}=h;for(let o=0;o<h.n;o++){let g=o*4,_=S[g+3],C=(_&511)*.125,w=v[g],T=v[g+2],E=v[g+1]+C*.5,D=w-e,O=E-t,k=T-n,A=Math.sqrt(D*D+O*O+k*k);if(A>c)continue;let j=(_>>>9&127)*.0625*4;if(!Qf(w,E,T,C*.75+j+A*.123+15))continue;let M=A+30;if(M*(1-m*Mm(Math.max(0,Math.abs(O)-30)/Math.max(M,1)))*r<i.meshEnd)continue;let N=Math.max(0,Math.abs(O)-15)/Math.max(A+15,1),P=(Math.abs(O)+15)/Math.max(A-15,1),ee=h.start+o;!s&&A<=f*(1+p*Mm(P))+i.impFade+15&&y<l.length&&(l[y++]=ee),A>=f*(1+p*Mm(N))-vm-15&&(_>>>24)/256<=Xo(Math.max(0,A-15),i.keepR,a)&&(A<i.coneSplit?b<u.length&&(u[b++]=ee):x<d.length&&(d[x++]=ee))}}}return[y,b,x]}pushMeshes(e,t,n,r,i,a,o,s,c,l,u){if(u||!c)return 0;let{meshEnd:d,meshFade:f}=c,p=d+f,m=p/(a*(1-l)),h=this.matrix,g=0;for(let c of this.tiles.tiles)if(!(Math.max(Math.abs(c.x-n),Math.abs(c.z-i))-km>m))for(let u=0;u<7;u++){let _=c.layers[u];if(!_||!_.ready||!_.floats)continue;let{floats:v,words:y}=_;for(let c=0;c<_.n;c++){let u=c*4,_=y[u+3],b=v[u],x=v[u+1],S=v[u+2],C=(_&511)*.125,w=x+C*.5,T=b-n,E=w-r,D=S-i,O=T*T+E*E+D*D;if(O>m*m)continue;let k=Math.sqrt(O),A=Mm(Math.abs(E)/Math.max(k,1)),j=k*(1-l*A)*a;if(j>=p)continue;let M=(_>>>9&127)*.0625;if(!Qf(b,w,S,C*.6+M*1.45+.6))continue;let N=k*a/(1-(l>0?ym:0)*A),P=_>>>16&3,ee=M/this.rMax[P],F=C/fn,te=ir(y[u],y[u+2])*(Math.PI/32),I=Math.cos(te),ne=Math.sin(te);h[0]=I*ee,h[2]=-ne*ee,h[5]=F,h[8]=ne*ee,h[10]=I*ee,h[12]=b,h[13]=x,h[14]=S,h[15]=1;let L=(_>>>18&63)/63;if(N<o+s&&e[P].push(h,0,L,N<=o?1:1-(N-o)/s,P),N>=o){let e=1;N<o+s?e=-(1-(N-o)/s):j>d&&(e=1-(j-d)/f),t[P].push(h,0,L,e,P)}g++}}return g}writeShadows(e,t,n,r,i,a,o,s,c){let l=i;for(let i of this.tiles.tiles)if(!(Math.max(Math.abs(i.x-o),Math.abs(i.z-c))-km>bm))for(let u=0;u<7;u++){let d=i.layers[u];if(!d||!d.ready||!d.floats||!d.grounds)continue;let{floats:f,words:p,grounds:m,slopes:h}=d;for(let i=0;i<d.n;i++){if(l>=a)return l;let u=f[i*4],d=f[i*4+2],g=p[i*4+3],_=m[i],v=u-o,y=_-s,b=d-c,x=v*v+y*y+b*b;if(x>6400)continue;let S=g>>>16&3,C=(g>>>9&127)*.0625,w=(g&511)*.125,T=3.15*C/this.rMax[S],E=12.6*w/fn;if(!Qf(u,_,d,T*1.6+Math.min(E*1.75,22)+2))continue;let D=Math.sqrt(x),O=h[i*2]/xm,k=h[i*2+1]/xm,A=1/Math.sqrt(O*O+1+k*k);e[l*3]=u,e[l*3+1]=_,e[l*3+2]=d,t[l*3]=-O*A,t[l*3+1]=A,t[l*3+2]=-k*A,n[l*4]=T,n[l*4+1]=E,n[l*4+2]=.85*(D<bm*.75?1:(bm-D)/(bm*.25)),n[l*4+3]=0,r[l]=(g>>>18&63)/63,l++}}return l}total(){return this.counts.billboards+this.counts.near+this.counts.far}},Pm=16,Fm=3,Im=.86,Lm=.34,Rm=[2,6],zm=[13,25],Bm=[22,33],Vm=[10,24],Hm=[[.88,.22],[.6,.16],[.54,.14],[.7,.2]],Um=.016,Wm=1.12,Gm=3,Km=.66,qm=.66,Jm=18,Ym=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function Xm(e,t){let n=e*Um,r=t*Um,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=Ym(i,a),d=Ym(i+1,a),f=Ym(i,a+1),p=Ym(i+1,a+1);return(u+(d-u)*c)*(1-l)+(f+(p-f)*c)*l}function Zm(e,t,n,r){let i=Math.ceil(2*r/Pm),a=new Uint8Array(i*i),o=e=>Math.max(0,Math.min(i-1,Math.floor((e+r)/Pm)));for(let r=0;r<n;r++)a[o(e[r*t+2])*i+o(e[r*t])]=1;let s=new Int32Array((i+1)*(i+1));for(let e=0;e<i;e++){let t=0;for(let n=0;n<i;n++)t+=a[e*i+n],s[(e+1)*(i+1)+n+1]=s[e*(i+1)+n+1]+t}let c=(e,t,n,r)=>{let a=Math.max(0,e),o=Math.min(i,t),c=Math.max(0,n),l=Math.min(i,r);return o<=a||l<=c?0:(s[l*(i+1)+o]-s[c*(i+1)+o]-s[l*(i+1)+a]+s[c*(i+1)+a])/((t-e)*(r-n))},l=Fm,u=new Float32Array(n);for(let r=0;r<n;r++){let n=o(e[r*t]),i=o(e[r*t+2]),a=Math.min(c(n-l,n,i-l,i+l+1),c(n+1,n+l+1,i-l,i+l+1),c(n-l,n+l+1,i-l,i),c(n-l,n+l+1,i+1,i+l+1));u[r]=wi(Im,Lm,a)}return u}function Qm(e,t,n,r){let i=.12+.4*t+.08*n,a=r?.11+.04*n:0,o=.15*(1-t)*(1-.75*n);return e<i?0:e<i+a?3:e<i+a+o?2:1}var $m=(e,t)=>e[0]+(e[1]-e[0])*t;function eh(e,t,n){return e===0?$m(Rm,t**1.25):e===2?$m(Bm,t):e===3?$m(Vm,t):$m(zm,.62*t+.38*n)}function th({matrices:e,ground:t,stride:n,count:r,coreHalf:i,keepAdult:a}){let o=Zm(t,n,r,i),s=new Uint8Array(r),c=new Set(a);for(let i=0;i<r;i++){let r=i*n,a=i*16,l=t[r],u=t[r+1],d=t[r+2],f=t[r+8],p=Ym(f*917.3+i*.013,l*.37),m=Ym(f*411.9-i*.007,d*.53),h=Ym(d*.71+f*53.1,l*.29+i*.003),g=o[i],_=wi(2520,2840,u),v=.75*(t[r+6]/3.15),y=c.has(i)?1:Qm(p,g,_,v<=Km);s[i]=y;let b=1-.46*_,x=Xm(l,d),S=.82+.36*x,C=y===0?eh(y,m,x):eh(y,m,x)*b*S,w=Math.max(C,v*Gm),T=ia[y].rMax,E=Hm[y][0]+h*Hm[y][1],D=w/fn,O=D*E;O=y===3?Math.max(O*.7,v*qm/ia[y].trunk):Math.max(O,v*Wm/T);let k=Math.hypot(e[a],e[a+1],e[a+2]),A=Math.hypot(e[a+4],e[a+5],e[a+6]),j=O/k,M=D/A;for(let t of[0,1,2])e[a+t]*=j,e[a+4+t]*=M,e[a+8+t]*=j;let N=u-e[a+13];e[a+13]=u-N*Math.min(1,w/Jm)}return{looks:s,edge:o}}var nh=36e4,rh=5900,ih=20261122,ah=.03,oh=.022,sh=.012,ch=1400;async function lh(){try{let e=await fetch(K.forestMaskUrl);if(!e.ok)throw Error(`HTTP ${e.status}`);let t=await createImageBitmap(await e.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),n=new OffscreenCanvas(t.width,t.height).getContext(`2d`,{willReadFrequently:!0});n.drawImage(t,0,0);let r=n.getImageData(0,0,t.width,t.height).data,i=new Uint8Array(t.width*t.height);for(let e=0;e<i.length;e++)i[e]=r[e*4];let a=t.width;return t.close(),{size:a,data:i}}catch(e){return console.error(`Forest mask failed to load, falling back to elevation and aspect only`,e),null}}var uh=await lh();function dh(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var fh=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function ph(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function mh(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=ph(n,r),l=ph(n+1,r),u=ph(n,r+1),d=ph(n+1,r+1);return(c+(l-c)*o)*(1-s)+(u+(d-u)*o)*s}function hh(e,t){let n=2*J/t,r=new Float32Array(t*t).fill(1e6);for(let i of e)for(let e=0;e+1<i.points.length;e++){let[a,o]=i.points[e],[s,c]=i.points[e+1],l=Math.max(1,Math.ceil(Math.hypot(s-a,c-o)/(n*.5)));for(let e=0;e<=l;e++){let i=e/l,u=Math.floor((a+(s-a)*i+J)/n),d=Math.floor((o+(c-o)*i+J)/n);u>=0&&d>=0&&u<t&&d<t&&(r[d*t+u]=0)}}let i=n,a=n*Math.SQRT2;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let o=e*t+n,s=r[o];n>0&&(s=Math.min(s,r[o-1]+i)),e>0&&(s=Math.min(s,r[o-t]+i),n>0&&(s=Math.min(s,r[o-t-1]+a)),n+1<t&&(s=Math.min(s,r[o-t+1]+a))),r[o]=s}for(let e=t-1;e>=0;e--)for(let n=t-1;n>=0;n--){let o=e*t+n,s=r[o];n+1<t&&(s=Math.min(s,r[o+1]+i)),e+1<t&&(s=Math.min(s,r[o+t]+i),n+1<t&&(s=Math.min(s,r[o+t+1]+a)),n>0&&(s=Math.min(s,r[o+t-1]+a))),r[o]=s}return{field:r,n:t,cell:n}}function gh(e){return e<55?ah:e<170?ah+-.008*((e-55)/115):e<ch?oh+-.009999999999999998*((e-170)/1230):sh}function _h(e,t,n=t,r=null){let i=dh(ih),a=e.meta.resort?e.meta.resort.pistes:[],o=(e.meta.resort?.pisteAreas??[]).map(e=>({points:[...e.points,e.points[0]]})),s=hh([...a,...o],512),c=uh?uh.size:1024,l=2*J/c,u=l*l,d=e.coreElev,f=e.coreSize,p=2*J/(f-1),m=(e,t)=>s.field[Math.floor((t+J)/s.cell)*s.n+Math.floor((e+J)/s.cell)],h=new Uint32Array((c+1)*(c+1));if(uh)for(let e=0;e<c;e++){let t=0;for(let n=0;n<c;n++)t+=uh.data[e*c+n],h[(e+1)*(c+1)+n+1]=h[e*(c+1)+n+1]+t}let g=(e,t,n)=>{let r=Math.max(0,e-n),i=Math.min(c,e+n+1),a=Math.max(0,t-n),o=Math.min(c,t+n+1);return(h[o*(c+1)+i]-h[a*(c+1)+i]-h[o*(c+1)+r]+h[a*(c+1)+r])/((i-r)*(o-a)*255)},_=new Float32Array(c*c),v=new Float32Array(c*c),y=0,b=0;for(let e=0;e<c;e++){let t=-J+(e+.5)*l;if(Math.abs(t)>rh)continue;let n=Math.min(f-2,Math.max(1,Math.round((t+J)/p)));for(let r=0;r<c;r++){let i=-J+(r+.5)*l;if(Math.abs(i)>rh)continue;let a=Math.min(f-2,Math.max(1,Math.round((i+J)/p))),o=n*f+a,s=d[o];if(s<1750||s>2985)continue;let h=(d[o+1]-d[o-1])/(2*p),x=(d[o+f]-d[o-f])/(2*p),S=h*h+x*x;if(S>.76)continue;let C=fh(.06,.42,-x/Math.sqrt(1+S)),w=m(i,t),T;uh?(T=fh(.12,.62,uh.data[e*c+r]/255),!K.bareSlopes&&w<45&&s<2800&&(T=Math.max(T,fh(.08,.4,g(r,e,3))*(1-fh(25,45,w)*.6)))):T=(1-C)*(1-fh(2500,2800,s));let E=1-.93*fh(2540,2900,s),D=fh(.46,.72,mh(i*.0068+3.1,t*.0068-1.7)),O=fh(2480,2760,s),k=1-O+O*D*2.3,A=T*E*k*(1-.74*C),j=(K.bareSlopes?0:42e-5)*(1-T)*(1-C)*fh(.6,.8,mh(i*.011-5.3,t*.011+2.2))*(1-fh(2820,2950,s)),M=u*Math.max(0,gh(w)-sh)*A,N=u*(sh*A+j);_[e*c+r]=M,v[e*c+r]=N,y+=M,b+=N}}let x=Math.min(1,Math.max(0,nh*.97-y)/Math.max(1,b)),S=new Float32Array(nh*16),C=new Float32Array(nh),w=new Float32Array(nh*10),T=[],E=new It,D=0;for(let n=0;n<c&&D<nh;n++)for(let r=0;r<c&&D<nh;r++){let a=n*c+r,o=_[a]+v[a]*x;if(o<=0)continue;let s=Math.floor(o);if(i()<o-s&&s++,!s)continue;let u=Math.ceil(Math.sqrt(s));for(let a=0;a<s&&D<nh;a++){let s=-J+(r+(a%u+i())/u)*l,c=-J+(n+(Math.floor(a/u)+i())/u)*l,d=i(),f=i(),p=i()*Math.PI*2,h=i(),g=(i()-.5)*.03,_=(i()-.5)*.03,v=i(),y=e.sampleTerrain(s,c);if(y.slopeDeg>41)continue;let b=Nt.clamp((2980-y.rawY)/560,.56,1.3),x=(.82+d*.46)*b**.55,O=(.92+f*f*.92)*b;if(!t(s,c,2.4+1.5*x))continue;let k=.62+Math.max(0,y.slopeDeg-16)*.032,A=y.y-k*x;E.position.set(s,A,c),E.rotation.set(g,p,_),E.scale.set(x,O,x),E.updateMatrix(),E.matrix.toArray(S,D*16),C[D]=h;let j=m(s,c),M=D*10;w[M]=s,w[M+1]=y.y,w[M+2]=c,w[M+3]=y.nx,w[M+4]=y.ny,w[M+5]=y.nz,w[M+6]=3.15*x,w[M+7]=12.6*O,w[M+8]=v,w[M+9]=+(o<.16),j<62&&T.length<130&&T.push({index:D,x:s,y:A,z:c,sc:x,hScale:O,yaw:p,tint:h}),D++}}let O=S.slice(0,D*16),k=w.slice(0,D*10),{looks:A,edge:j}=th({matrices:O,ground:k,stride:10,count:D,coreHalf:J,keepAdult:T.map(e=>e.index)});for(let e of T){let t=e.index*16;e.y=O[t+13],e.sc=Math.hypot(O[t],O[t+1],O[t+2]),e.hScale=Math.hypot(O[t+4],O[t+5],O[t+6])}let M=co({terrainData:e,pistes:a,isClear:t,ground:k,stride:10,count:D,edge:j}),N=uh?Aa({terrainData:e,mask:uh,ground:k,stride:10,count:D,isClear:t,isFarFromResort:n}):null,P={count:D,stand:N,matrices:O,tints:C.slice(0,D),ground:k,looks:A,understory:M,heroTrees:T};return r?Do(P,10,r):P}var vh=46,yh=14,bh=135,xh=3400,Sh=30,Ch=6500,wh=900,Th=1050,Eh=250,Dh=12e3,Oh=36,kh=.9986,Ah=8,jh=.056,Mh=1024,Nh=80,Ph=160,Fh=10,Ih=85e4,Lh=56e4,Rh=165,zh=760,Bh=1.3;function Vh(e,t,n){let r=new x,i,a=new Promise(e=>{i=e}),o=r.load(`./assets/spruce/${e}`,()=>i(!0),void 0,t=>{console.error(`Failed to load spruce texture ${e}`,t),i(!1)});return o.wrapS=v,o.wrapT=v,o.colorSpace=t?E:``,o.minFilter=Me,o.magFilter=W,o.anisotropy=n,{tex:o,ready:a}}function Hh({matrices:e,tints:t,ground:n,looks:r,stand:i=null,farTiles:a=null,sharedUniforms:o,terrainTextures:s,coreHalf:c,elevation:l=null,elevationSize:u=0}){let d=t.length,f=new xt;f.visible=!1;let p={needleAlbedo:Vh(`needles_albedo.webp`,!0,4),needleNormal:Vh(`needles_normal.webp`,!1,2),barkAlbedo:Vh(`bark_albedo.webp`,!0,4),barkNormal:Vh(`bark_normal.webp`,!1,2)},m={};for(let e in p)m[e]=p[e].tex;let h=!1;Promise.all(Object.values(p).map(e=>e.ready)).then(e=>{h=e.every(Boolean)});let g=mp({sharedUniforms:o,terrainTextures:s,textures:m,coreHalf:c,lodRanges:{midEnd:bh,midFade:Sh,farEnd:Ch,farFade:wh}}),_=ia.map((e,t)=>ma(t)),v=e=>Math.min(159,Math.max(0,Math.floor((e+c)/Nh))),y=(e,t)=>((t>>4)*Fh+(e>>4))*256+(t&15)*16+(e&15),b=25601,x=kp({count:d,stride:10,cells:b,standCount:i?i.count:0,standCells:i?i.cellStart.length:0,standBlocks:Jp*Jp,standRowTrees:qp}),S=e=>x?x.floats(e):new Float32Array(e),C=e=>x?x.int32s(e):new Int32Array(e),w=C(b),T=new Int32Array(d);for(let t=0;t<d;t++)T[t]=y(v(e[t*16+12]),v(e[t*16+14])),w[T[t]+1]++;for(let e=1;e<w.length;e++)w[e]+=w[e-1];let E=w.slice(),D=new Int32Array(d);for(let e=0;e<d;e++)D[E[T[e]]++]=e;let O=Math.max(1,Math.ceil(d/512)),k=S((x?O*512:d)*16),A=S(d*3+12),j=S((d+4)*4),M=S(d*10),N=x?x.bytes(d):new Uint8Array(d),P=new Int32Array(_.length),F=0;for(let i=0;i<d;i++){let a=D[i];k.set(e.subarray(a*16,a*16+16),i*16),M.set(n.subarray(a*10,(a+1)*10),i*10);let o=r[a];N[i]=o,P[o]++,A[i*3]=t[a],A[i*3+1]=a*.61803398875%1,A[i*3+2]=o;let s=i*16,c=Math.hypot(k[s],k[s+1],k[s+2]),l=Math.hypot(k[s+4],k[s+5],k[s+6]),u=.5*l*fn;M[i*10+6]=_[o].shadowRadius*c,M[i*10+7]=12.6*l,M[i*10+8]=M[i*10+8]%1+Math.round(_[o].trunkRadius*Bh*c*100),j[i*4]=k[s+12]+k[s+4]*fn*.5,j[i*4+1]=k[s+13]+k[s+5]*fn*.5,j[i*4+2]=k[s+14]+k[s+6]*fn*.5,j[i*4+3]=Math.hypot(u,_[o].rMax*c*1.45)+.6,M[i*10+9]>.5&&F++}let te=C(F);for(let e=0,t=0;e<d;e++)M[e*10+9]>.5&&(te[t++]=e);qf(x?x.ringFloats:null);let I=_.map((e,t)=>new ep(e.near,g.near,Math.min(P[t],500),f)),L=_.map((e,t)=>new ep(e.mid,g.mid,Math.min(P[t],xh),f)),R=x;if(x){x.bind({cellStart:w,centers:j,render:k,inst:A,variantOf:N,ground:M,sparse:te,stride:10,grid:Ph,chunks:Fh,variants:_.length,coreHalf:c,cell:Nh,nearEnd:vh,nearFade:yh,midEnd:bh,midFade:Sh,shadowDense:Rh,shadowSparse:zh,cells:b}),l&&x.setOccluders(l,u,c);let e=e=>e.matrixRing.slots.every(e=>x.owns(e.array))&&e.instRing.slots.every(e=>x.owns(e.array));I.every(e)&&L.every(e)||(R=null)}let re=ha(),ie=[];for(let e=0;e<100;e++){let t=w[e*256],n=w[(e+1)*256];if(n<=t)continue;let r=new B;r.setIndex(re.index),r.setAttribute(`position`,re.attributes.position),r.setAttribute(`uv`,re.attributes.uv),r.setAttribute(`aInst`,new ht(A.subarray(t*3,n*3),3));let i=new ct(r,g.impostor,0);i.instanceMatrix=new ht(k.subarray(t*16,n*16),16),i.count=n-t,i.frustumCulled=!1;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0;for(let e=t;e<n;e++){let t=j[e*4+3]*2.2;a=Math.min(a,j[e*4]-t),c=Math.max(c,j[e*4]+t),o=Math.min(o,j[e*4+1]-t),l=Math.max(l,j[e*4+1]+t),s=Math.min(s,j[e*4+2]-t),u=Math.max(u,j[e*4+2]+t)}f.add(i),ie.push({mesh:i,n:n-t,x:(a+c)/2,y:(o+l)/2,z:(s+u)/2,r:.5*Math.hypot(c-a,l-o,u-s)})}let ae=R?new Vp({kernel:x,render:k,inst:A,count:d,rows:O,material:g.impostorIndexed,quad:re,parent:f}):null,oe=ia.map(e=>e.rMax);i&&R&&R.adoptStand(i,qp,Jp,oe);let se=i?new fm({kernel:R,stand:i,billboardMaterial:g.standImpostor,siteUniforms:g.impostor.uniforms,quad:re,coreHalf:c,rMax:oe,parent:f}):null,z=a&&se?new Nm({tiles:a,coneMaterial:Kp(se.coneMaterial,a.texture,c),billboardMaterial:g.farImpostor(a.texture),quad:re,rMax:oe,parent:f}):null,ce={farEnd:Ch,farFade:wh,keepFrom:1500,keepTo:4200,keepAmount:.7},le={farEnd:Th,farFade:Eh,keepFrom:220,keepTo:1e3,keepAmount:.65},ue=null,de={x:1/0,y:0,z:0,fx:0,fy:0,fz:0,scale:0},fe=1;function pe(e,t,n,r){ue.n=0;let i=1308,a=v(e-i),o=v(e+i),s=v(n-i),l=v(n+i);for(let u=s;u<=l;u++){let s=-c+(u+.5)*Nh,l=Math.max(0,Math.abs(s-n)-Nh*.5);for(let s=a;s<=o;s++){let a=-c+(s+.5)*Nh,o=Math.max(0,Math.abs(a-e)-Nh*.5);if(o*o+l*l>i*i)continue;let d=y(s,u),f=w[d+1];for(let a=w[d];a<f;a++){let o=a*4,s=j[o],c=j[o+1],l=j[o+2],u=s-e,d=c-t,f=l-n,p=u*u+d*d+f*f;if(p>i*i)continue;let m=Math.sqrt(p),h=Math.min(1,Math.max(0,(m-Ah-220)/780));if(A[a*3+1]>(1-.65*h*h*(3-2*h))*fe)continue;let g=Math.abs(d)/Math.max(m,1);m*(1-.62*(g<=.35?0:Math.min(1,(g-.35)/.35)))*r<bh-Ah*r||Qf(s,c,l,j[o+3]*1.8+m*jh)&&ue.push(k,a,A[a*3],A[a*3+1],A[a*3+2])}}}return ue.n}function he(e,t,n,r,i){if(!ue){let e=new B;e.setIndex(re.index),e.setAttribute(`position`,re.attributes.position),e.setAttribute(`uv`,re.attributes.uv),ue=new ep(e,g.impostor,Math.min(d,Dh),f)}let a=e.matrixWorld.elements,o=-a[8],s=-a[9],c=-a[10],l=t-de.x,u=n-de.y,p=r-de.z;if(l*l+u*u+p*p<Oh&&i===de.scale&&o*de.fx+s*de.fy+c*de.fz>kh)return ue.n;Object.assign(de,{x:t,y:n,z:r,fx:o,fy:s,fz:c,scale:i}),ue.begin();let m=pe(t,n,r,i);for(let e=0;e<4&&m>=ue.capacity;e++)fe*=.82,m=pe(t,n,r,i);return m<ue.capacity*.7&&fe<1&&(fe=Math.min(1,fe*1.04)),ue.end(),ue.n}let ge=!1,_e=null,V=!1;function ve(e){let t=performance.now();V||(V=!0,e.domElement.addEventListener(`webglcontextrestored`,()=>{ge=!1})),_e&&_e.forEach(e=>e.dispose());let n=new We(Mh,Mh,{depthBuffer:!0,magFilter:W,minFilter:Me,generateMipmaps:!0}),r=n.clone(),i=new ee,a=(Xi-Yi)*.5,o=new me(-Zi,Zi,a,-a,.1,40),s=(Yi+Xi)*.5,c=e.getRenderTarget(),l=e.autoClear,u=new H;e.getClearColor(u);let d=e.getClearAlpha();e.autoClear=!1,e.setClearColor(0,0);let p=Mh/8,m=Mh/_.length;[n,r].forEach((t,n)=>{g.bake.uniforms.uBakeMode.value=n,t.scissorTest=!1,t.viewport.set(0,0,Mh,Mh),e.setRenderTarget(t),e.clear(!0,!0,!1),t.scissorTest=!0,_.forEach((n,r)=>{let a=new Le(n.near,g.bake);a.frustumCulled=!1,i.add(a);for(let n=0;n<8;n++){let a=n/8*Math.PI*2;o.position.set(Math.sin(a)*20,s,Math.cos(a)*20),o.lookAt(0,s,0),o.updateMatrixWorld(),t.viewport.set(n*p,r*m,p,m),t.scissor.set(n*p,r*m,p,m),e.setRenderTarget(t),e.render(i,o)}i.remove(a)}),t.scissorTest=!1,t.viewport.set(0,0,Mh,Mh)}),e.setRenderTarget(c),e.autoClear=l,e.setClearColor(u,d),g.impostor.uniforms.uImpAlbedo.value=n.texture,g.impostor.uniforms.uImpNormal.value=r.texture,_e=[n,r],ge=!0,f.visible=!0,ye.bakeMs=+(performance.now()-t).toFixed(1)}let ye={ready:!1,near:0,mid:0,impostor:0,visible:0,triangles:0,lodScale:1,autoScale:1,bakeMs:0};function be(e){if(!ge)return;let t=e.matrixWorld.elements[12],n=e.matrixWorld.elements[13],r=e.matrixWorld.elements[14],i=ye.lodScale*ye.autoScale,o=g.impostor.uniforms;o.uLodScale.value=i;let s=ne();o.uFarEnd.value=s?Th:Ch,o.uFarFade.value=s?Eh:wh;let c=!!(R&&ae),l=0,u=o.uFarEnd.value+o.uFarFade.value;for(let e=0;e<ie.length;e++){let i=ie[e],a=u+i.r,o=i.x-t,d=i.y-n,f=i.z-r,p=!c&&!s&&o*o+d*d+f*f<a*a&&Qf(i.x,i.y,i.z,i.r);i.mesh.visible=p,p&&(l+=i.n)}c?l=ae.update(e,t,n,r,i,s,s?le:ce):ae&&ae.hide(),s&&!c?l=he(e,t,n,r,i):ue&&(ue.mesh.visible=!1,de.x=1/0),se&&(ye.stand=se.update(e,t,n,r,i,s,!!R,!!(c&&ae.rebuilt)));let d=R&&se?se.profile.steep*se.steepShare:0;if(z){let{profile:o,usedDensity:c}=se;a.update(t,r,o,c),ye.far=z.update(e,t,n,r,i,s,o,c,d,!R),se.otherTrees=ye.far}for(let e of I)e.begin();for(let e of L)e.begin();let f;if(R)R.setCamera(t,n,r,i,Xf),f=R.cullMeshes(I,L);else{f=xe(t,n,r,i);for(let e of I)e.plainN=e.n;for(let e of L)e.plainN=e.n;se&&(f+=se.pushMeshesWithoutKernel(I,L,t,n,r,i,vh,yh))}z&&(f+=z.pushMeshes(I,L,t,n,r,i,vh,yh,se.profile,d,se.weak&&!R));let p=0,m=0,h=0,_=0,v=0;for(let e of[I,L])for(let t of e)_+=t.plainN*t.triangles,v+=(t.n-t.plainN)*t.triangles;for(let e of I)p+=e.end(),m+=e.n;for(let e of L)p+=e.end(),h+=e.n;se&&R&&se.noteMeshTriangles(v),_>Ih?ye.autoScale=Math.min(2.6,ye.autoScale*1.06):_<Lh&&ye.autoScale>1&&(ye.autoScale=Math.max(1,ye.autoScale*.985)),ye.ready=!0,ye.near=m,ye.mid=h,ye.impostor=l,ye.visible=f,ye.triangles=p+l*2}function xe(e,t,n,r){let i=165/r,a=i*i,o=i/.38,s=o*o,l=v(e-o),u=v(e+o),d=v(n-o),f=v(n+o),p=0;for(let i=d;i<=f;i++){let o=-c+(i+.5)*Nh,d=Math.max(0,Math.abs(o-n)-Nh*.5-4);for(let o=l;o<=u;o++){let l=-c+(o+.5)*Nh,u=Math.max(0,Math.abs(l-e)-Nh*.5-4);if(u*u+d*d>s)continue;let f=y(o,i),m=w[f+1];for(let i=w[f];i<m;i++){let o=i*4,c=j[o],l=j[o+1],u=j[o+2],d=c-e,f=l-t,m=u-n,h=d*d+f*f+m*m;if(h>s||h>a&&f*f<.1225*h||!Qf(c,l,u,j[o+3]))continue;let g=Math.sqrt(h),_=Math.abs(f)/Math.max(g,1),v=g*(1-.62*(_<=.35?0:Math.min(1,(_-.35)/.35)))*r;if(v>=165)continue;p++;let y=N[i],b=A[i*3];if(v<60){let e=v<=vh?1:1-(v-vh)/yh;I[y].push(k,i,b,e,y)}if(v>=vh){let e=1;v<60?e=-(1-(v-vh)/yh):v>bh&&(e=1-(v-bh)/Sh),L[y].push(k,i,b,e,y)}}}}return p}let Se=(e,t,n,r,i,a,o)=>{let s=e*10,c=M;n[o*3]=c[s],n[o*3+1]=c[s+1],n[o*3+2]=c[s+2],r[o*3]=c[s+3],r[o*3+1]=c[s+4],r[o*3+2]=c[s+5],i[o*4]=c[s+6],i[o*4+1]=c[s+7],i[o*4+2]=.85*t,i[o*4+3]=0,a[o]=c[s+8]},Ce=e=>{let t=e*10;return M[t+6]*1.6+Math.min(M[t+7]*1.75,22)+2};function we(e,t,n,r,i,a,o,s,c){if(R&&R.owns(e)&&R.owns(t)&&R.owns(n)&&R.owns(r)){R.setCamera(o,s,c,ye.lodScale*ye.autoScale,Xf);let l=R.shadows(e,t,n,r,i,a);return z?z.writeShadows(e,t,n,r,l,a,o,s,c):l}let l=i,u=M,d=v(o-Rh),f=v(o+Rh),p=v(c-Rh),m=v(c+Rh);for(let i=p;i<=m;i++)for(let p=d;p<=f;p++){let d=y(p,i),f=w[d+1];for(let i=w[d];i<f&&l<a;i++){let a=i*10;if(u[a+9]>.5)continue;let d=u[a]-o,f=u[a+1]-s,p=u[a+2]-c,m=d*d+f*f+p*p;if(m>27225||!Qf(u[a],u[a+1],u[a+2],Ce(i)))continue;let h=Math.sqrt(m);Se(i,h<Rh*.75?1:(Rh-h)/(Rh*.25),e,t,n,r,l++)}}for(let i=0;i<te.length&&l<a;i++){let a=te[i],d=a*10,f=u[d]-o,p=u[d+1]-s,m=u[d+2]-c,h=f*f+p*p+m*m;if(h>zh*zh||!Qf(u[d],u[d+1],u[d+2],Ce(a)))continue;let g=Math.sqrt(h);Se(a,g<zh*.75?1:(zh-g)/(zh*.25),e,t,n,r,l++)}return z?z.writeShadows(e,t,n,r,l,a,o,s,c):l}return ye.kernel=R?`wasm`:`js`,a&&(ye.farTiles=a.stats),{group:f,stats:ye,materials:g,prepare(e){se&&(se.weak=rt(e.getContext())),z&&a.prepare(e,se.weak),!ge&&h&&ve(e)},cull:be,writeShadows:we}}var Uh=`
const float FLOOR_SUN_BLOCK = 0.84; // a closed spruce canopy lets through about a sixth of the direct sun
const vec3 FLOOR_SKY = vec3(0.58, 0.60, 0.64); // crowns hide part of the sky and the bounce from open snow
`,Wh=`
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
`,Gh=1;function Kh(){let e=new URLSearchParams(window.location.search).get(`forestfloor`);return e===null?Gh:Number(e===`1`)}var qh=`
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
`,Jh=`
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

${qh}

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
`,Yh=`
const float CORE_HALF = ${J.toFixed(1)};
const float OUTER_HALF = ${Y.toFixed(1)};
const float MAX_ELEV = ${Jt.toFixed(1)};
const float CORE_BLEND_START = ${Xt.toFixed(1)};
const float CORE_BLEND_END = ${Zt.toFixed(1)};
const float OUTER_CELL_M = ${(2*Y/176).toFixed(6)};

float outerShare(vec2 p) { return smoothstep(CORE_BLEND_START, CORE_BLEND_END, max(abs(p.x), abs(p.y))); }
`,Xh=`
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
`,Zh=`
float fixedVertexHeight(vec2 wxz) {
  float h = gridHeight(uOuterDem, uOuterSize, wxz, OUTER_HALF);
  // Tucked under the core's rim so the two meshes never fight for depth.
  float edgeDist = max(abs(wxz.x), abs(wxz.y));
  if (edgeDist < CORE_HALF + 80.0) h -= (1.0 - smoothstep(CORE_HALF - 380.0, CORE_HALF + 80.0, edgeDist)) * 22.0;
  return h;
}
`,Qh=`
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
`,$h=`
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
`,eg=120,tg=2,ng=36,rg=.9995,ig=32,ag=12.6,og=22,sg=e=>e<0?0:e>1?1:e;function cg({matrices:e,ground:t,stride:n,looks:r,count:i,coreHalf:a}){let o=Math.ceil(2*a/ig),s=e=>Math.max(0,Math.min(o-1,Math.floor((e+a)/ig))),c=new Int32Array(o*o+1),l=new Int32Array(i);for(let t=0;t<i;t++)l[t]=s(e[t*16+14])*o+s(e[t*16+12]),c[l[t]+1]++;for(let e=1;e<c.length;e++)c[e]+=c[e-1];let u=c.slice(),d=new Int32Array(i);for(let e=0;e<i;e++)d[u[l[e]]++]=e;let f=new Float32Array(14400),p=new Float32Array(14400),m=new Uint8Array(28800),h=new Oe(m,eg,eg,I,De);h.magFilter=W,h.minFilter=W,h.wrapS=V,h.wrapT=V;let g=new z(0,0,1/240),_={x:1/0,z:0,sx:0,sy:0,sz:0};function v(i,a,o,s,c,l,u){let d=i*16,m=i*n,h=e[d+12],g=e[d+14],_=pa(r[i])*Math.hypot(e[d],e[d+1],e[d+2]),v=ag*Math.hypot(e[d+4],e[d+5],e[d+6]),y=t[m+4],b=Math.max(.26,t[m+3]*a.x+y*a.y+t[m+5]*a.z),x=v*Math.max(.35,y)/b*o,S=Math.max(_*.6,Math.min(x,v*1.75,og)),C=_*1.2,w=S+_*.85,T=_*1.2+S*.06,E=Math.abs(s)*Math.max(C,w)+Math.abs(c)*T,D=Math.abs(c)*Math.max(C,w)+Math.abs(s)*T,O=Math.max(0,Math.floor((h-E-l)/tg)),k=Math.min(119,Math.ceil((h+E-l)/tg)),A=Math.max(0,Math.floor((g-D-u)/tg)),j=Math.min(119,Math.ceil((g+D-u)/tg));for(let e=A;e<=j;e++){let t=u+(e+.5)*tg-g;for(let n=O;n<=k;n++){let r=l+(n+.5)*tg-h,i=r*s+t*c,a=Math.abs(-r*c+t*s),o=a*a+i*i,u=_*1.1;if(o<u*u){let t=1-Math.sqrt(o)/u;p[e*eg+n]+=t*t*.84}if(i>-_*.3&&i<w){let t=sg(i/S),r=_*(.68-.58*t)+_*(.14+t*.26)*.3,o=_*(.14+t*.26)+.2,s=sg((r+o-a)/(2*o));f[e*eg+n]+=s*sg(1.2-t*.28)*sg((w-i)/(_*.85+.4))}}}}function y(e,t,n){let r=e-_.x,i=t-_.z,a=n.x*_.sx+n.y*_.sy+n.z*_.sz>rg;if(r*r+i*i<ng&&a)return;Object.assign(_,{x:e,z:t,sx:n.x,sy:n.y,sz:n.z});let l=Math.round(e/tg)*tg,u=Math.round(t/tg)*tg,y=l-120,b=u-120;f.fill(0),p.fill(0);let x=Math.hypot(n.x,n.z),S=x>.001?-n.x/x:1,C=x>.001?-n.z/x:0,w=s(y-28),T=s(y+240+28),E=s(b-28),D=s(b+240+28);for(let e=E;e<=D;e++)for(let t=w;t<=T;t++){let r=c[e*o+t+1];for(let i=c[e*o+t];i<r;i++)v(d[i],n,x,S,C,y,b)}for(let e=0;e<14400;e++)m[e*2]=Math.min(255,Math.round(f[e]/6*255)),m[e*2+1]=Math.min(255,Math.round(p[e]/6*255));g.x=l,g.y=u,h.needsUpdate=!0}return{texture:h,area:g,update:y}}var lg=`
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
  ${Yh}
  ${Xh}
  ${Zh}
  ${Qh}
  ${Uh}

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
`,ug=`
  uniform float uFogDensity;
  uniform sampler2D uCrowding;
  uniform vec3 uCrowdArea;
  uniform sampler2D uSatCore, uSatOuter, uPisteTex;
  uniform float uForestFloor, uPisteHalf, uPisteSize, uPisteRange;
  const float CORE_HALF = ${J.toFixed(1)};
  const float OUTER_HALF = ${Y.toFixed(1)};
  ${Uh}
  ${Wh}
  ${qh}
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
`;function dg({uniforms:e,terrainData:t,crowding:n,crowdArea:r}){let i=new le({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-2.8,polygonOffsetUnits:-2.8,uniforms:{...e,uCoreDem:{value:t.textures.coreDem},uCoreAux1:{value:t.textures.coreAux1},uCoreAux2:{value:t.textures.coreAux2},uCoreSize:{value:t.coreSize},uOuterDem:{value:t.textures.outerDem},uOuterFacts:{value:t.textures.outerFacts},uOuterSize:{value:t.outerSize},uCrowding:{value:n},uCrowdArea:{value:r},uSatCore:{value:t.textures.satCore},uSatOuter:{value:t.textures.satOuter},uForestFloor:{value:Kh()},uPisteTex:{value:t.textures.pisteMap},uPisteHalf:{value:t.pisteHalf||1},uPisteSize:{value:t.pisteSize||1},uPisteRange:{value:t.meta.resort?t.meta.resort.pisteMap.sdfRange:48}},vertexShader:lg,fragmentShader:ug});return R(i,`SHADOW_LOW`),i}var fg=2200,pg=2600,mg=22,hg=4,gg=10;function _g({items:e,forest:t,trees:n,uniforms:r,terrainData:i,coreHalf:a}){let o=e.length,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Float32Array(o*4),u=new Float32Array(o);e.forEach((e,t)=>{s.set([e.x,e.y,e.z],t*3),c.set([e.nx,e.ny,e.nz],t*3),l.set([e.radius,e.height,e.opacity,e.kind??0],t*4),u[t]=e.seed??.5});let d=new h(1,1,hg,gg);d.rotateX(-Math.PI/2);let f=new Tt;f.index=d.index,f.attributes.position=d.attributes.position,f.attributes.uv=d.attributes.uv;let p=o+fg,m={aOrigin:new $f(3,p),aNormal:new $f(3,p),aMeta:new $f(4,p),aSeed:new $f(1,p)};for(let e in m)f.setAttribute(e,m[e].current);f.instanceCount=0;let g=cg({...n,coreHalf:a}),_=dg({uniforms:r,terrainData:i,crowding:g.texture,crowdArea:g.area}),v=new Le(f,_);v.frustumCulled=!1,v.renderOrder=1;function y(e,n,i){ne()||g.update(e,i,r.uSunDir.value);let a=m.aOrigin.write,d=m.aNormal.write,h=m.aMeta.write,_=m.aSeed.write,y=0;for(let t=0;t<o;t++){let r=s[t*3],o=s[t*3+1],f=s[t*3+2],p=l[t*4]*1.6+Math.min(l[t*4+1]*1.75,mg)+2,m=r-e,g=o-n,v=f-i,b=pg+p;m*m+g*g+v*v>b*b||!Qf(r,o,f,p)||(a[y*3]=r,a[y*3+1]=o,a[y*3+2]=f,d[y*3]=c[t*3],d[y*3+1]=c[t*3+1],d[y*3+2]=c[t*3+2],h[y*4]=l[t*4],h[y*4+1]=l[t*4+1],h[y*4+2]=l[t*4+2],h[y*4+3]=l[t*4+3],_[y]=u[t],y++)}y=t.writeShadows(a,d,h,_,y,p,e,n,i),f.instanceCount=y,v.visible=y>0;for(let e in m)m[e].commit(y)&&(f.attributes[e]=m[e].current);return y}return{mesh:v,update:y}}var vg=-5.6,yg=3.1,bg=.42,xg=9,Sg=15,Cg=1.08,wg=.16,Tg=2.75,Eg=.9,Dg=[-6,vg,-3.8,-2.2,-.8,.5,1.5,2.3,2.84,3,yg,3.24,3.38,3.52,4.6,6.4,xg,10.8,12.6,14,Sg,15.4],Og=[-1.3,-1.12,-.92,-.7,-.35,0,.35,.7,.92,1.12,1.3],kg=1.35,Ag=.028,jg=.34,Mg=new H(1316636),Ng=new H(15886862),Pg=[[-3.2,.5],[.6,.45],[2.9,.4],[6.2,.4],[9.6,.42],[13.6,.5]],Fg=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Ig(e){return e<=vg?0:e<yg?Cg*((e-vg)/8.7)**1.75:e<3.52?Cg+-.92*Fg(0,1,(e-yg)/bg):e<xg?wg:e<Sg?wg*(1-(e-xg)/6)**1.5:0}var Lg=e=>Tg+-.5*Fg(yg,4.3,e);function Rg(e,t,n,r){let i=t(n,r)-.1,a=(t,i,a,o)=>{let s=e.pos.length/3;for(let s of[t,i])for(let[t,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.pos.push(n+t*a,s,r+i*a),e.prop.push(1,1,.5),e.kick.push(99,0),e.tint.push(o.r,o.g,o.b);for(let t=0;t<4;t++){let n=(t+1)%4;e.idx.push(s+t,s+4+t,s+n,s+n,s+4+t,s+4+n)}e.idx.push(s+4,s+6,s+5,s+4,s+7,s+6)};a(i,i+kg-jg,Ag,Mg),a(i+kg-jg,i+kg,Ag*1.25,Ng)}function zg(e,t,n){let r=-t.kz,i=t.kx,a=e.pos.length/3;for(let a of Dg){let o=Lg(a),s=Ig(a),c=a===Dg[0]||a===Dg[Dg.length-1];for(let l of Og){let u=l*o,d=t.x+(t.kx*a+r*u)*t.sc,f=t.z+(t.kz*a+i*u)*t.sc,p=Math.abs(l)>=1.3||c,m=s*(1-Fg(.72,1.12,Math.abs(l)))*t.sc*Eg;e.pos.push(d,n(d,f)+(p?-.25:m+.02),f),e.prop.push(0,.84+.16*Math.min(1,s/Cg),.5),e.kick.push(a,u),e.tint.push(0,0,0)}}let o=Og.length;for(let t=0;t+1<Dg.length;t++)for(let n=0;n+1<o;n++){let r=a+t*o+n,i=r+1,s=r+o,c=s+1;e.idx.push(r,i,s,i,c,s)}for(let[a,o]of Pg)for(let s of[-1,1]){let c=s*(Lg(a)*1.02+o);Rg(e,n,t.x+(t.kx*a+r*c)*t.sc,t.z+(t.kz*a+i*c)*t.sc)}}function Bg(e,t){let n={pos:[],prop:[],kick:[],tint:[],idx:[]},r=(e,n)=>t.sampleHeight(e,n);for(let t of e)zg(n,t,r);let i=new B;return i.setAttribute(`position`,new U(n.pos,3)),i.setAttribute(`aProp`,new U(n.prop,3)),i.setAttribute(`aKick`,new U(n.kick,2)),i.setAttribute(`aTint`,new U(n.tint,3)),i.setIndex(n.idx),i.computeVertexNormals(),i}var Vg=`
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

${tp}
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
`,Hg=`
  vec3 instanceNormal(vec3 n) {
    vec3 c0 = instanceMatrix[0].xyz, c1 = instanceMatrix[1].xyz, c2 = instanceMatrix[2].xyz;
    return normalize(mat3(c0 / max(1e-5, dot(c0, c0)), c1 / max(1e-5, dot(c1, c1)), c2 / max(1e-5, dot(c2, c2))) * n);
  }
`,Ug=`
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
`,Wg=`
  uniform sampler2D uSnowNormal;
  uniform sampler2D uSnowCavity;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vProp;
  varying vec2 vKick;
  varying vec3 vTint;
  ${Vg}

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
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${ot.toFixed(2)});
  }
`;function Gg(e,t){let n=new le({uniforms:{...e,uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},side:2,vertexShader:Ug,fragmentShader:Wg});return R(n,`PROP_LOW`),n}var Kg=[{along:135,across:14,sc:1.05},{along:280,across:-24,sc:1.25},{along:460,across:28,sc:1.35},{along:680,across:-36,sc:1.4},{along:940,across:18,sc:1.3}],qg=5800,Jg=11,Yg=41,Xg=8,Zg=.08;function Qg({terrainData:e,isClear:t,kickers:n}){let r=[];for(let i of e.meta.dropZones){let a=Math.sin(i.yaw),o=-Math.cos(i.yaw),s=Math.cos(i.yaw),c=Math.sin(i.yaw);for(let{along:l,across:u,sc:d}of Kg){let f=i.x+a*l+s*u,p=i.z+o*l+c*u;if(Math.abs(f)>qg||Math.abs(p)>qg)continue;let m=e.sampleTerrain(f,p);if(m.slopeDeg>Yg||m.slopeDeg<Jg||!t(f,p,Xg))continue;let h=Math.hypot(m.gx,m.gz),g=h>Zg?-m.gx/h:a,_=h>Zg?-m.gz/h:o;r.push({x:f,z:p,kx:g,kz:_,sc:d}),n.push({x:f,y:m.y,z:p,fwdX:g,fwdZ:_,radius:4.8*d,rampSlope:.21+.035*d,boost:2.8+.8*d,width:4*d})}}return r}function $g(e,t,n){let r=new Le(Bg(e,n),Gg(t,n.textures));return r.frustumCulled=!1,r}var e_={alpenglow:1,morning:.18};function t_(){return{uSunDir:{value:new z(.4,.5,.5)},uSunElev:{value:.36},uSunColor:{value:new H(1,.94,.85)},uSunIntensity:{value:2.15},uShadowSky:{value:new H(.32,.48,.78)},uShadowFill:{value:.64},uGroundBounce:{value:new H(.46,.56,.74)},uSSSColor:{value:new H(.14,.48,.9)},uCloudShadowStrength:{value:.44},uValleyCloudAlt:{value:1480},uValleyCloudDensity:{value:.68},uHorizonBlend:{value:new e(0,0,1,0)},uFogColor:{value:new H(.42,.57,.78)},uFogDensity:{value:46e-6},uCamPos:{value:new z},uStorm:{value:0},uTime:{value:0},uTwilight:{value:0}}}function n_(e,t,n,r,i){let a=e_[n.id]??0;return e.uCamPos.value.copy(t),e.uSunDir.value.copy(r),e.uSunElev.value=Math.asin(Nt.clamp(r.y,-1,1)),e.uSunColor.value.copy(n.sunColor),e.uSunIntensity.value=n.sunIntensity,e.uShadowSky.value.copy(n.shadowSkyColor),e.uShadowFill.value=n.shadowFillStrength,e.uGroundBounce.value.copy(n.groundBounceColor),e.uSSSColor.value.copy(n.sssColor),e.uCloudShadowStrength.value=n.cloudShadowStrength,e.uValleyCloudAlt.value=n.valleyCloudAlt,e.uValleyCloudDensity.value=n.valleyCloudDensity,e.uHorizonBlend.value.set(...n.horizonBlend),e.uFogColor.value.copy(n.fogColor),e.uFogDensity.value=n.fogDensity,e.uStorm.value=+(n.id===`storm`),e.uTime.value=i,e.uTwilight.value=a,a}var r_=[[32,22],[14,10],[7,5]],i_=.9,a_=.74,o_=.98,s_=[{cuts:9,cutBase:.52,roundness:.58,parts:[[0,0,0,1.24,1.02,.9,0,0],[.98,-.24,.36,.66,.54,.58,.72,17],[-.86,-.32,-.3,.52,.42,.48,-.95,41]]},{cuts:9,cutBase:.5,roundness:.6,parts:[[0,0,0,1.46,1,.98,.3,3],[-.34,.3,.1,.92,.46,.7,.5,29],[1.18,-.32,-.34,.46,.36,.56,-.4,53]]},{cuts:11,cutBase:.46,roundness:.46,parts:[[0,.06,0,1.02,1.08,.96,.2,7],[.82,-.08,.2,.62,.84,.74,-.34,23],[-.78,-.36,.52,.48,.38,.44,1.2,61]]}],c_=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function l_(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t,n)=>e+(t-e)*n,p=(e,t,n)=>c_(r+e,i+t,a+n);return f(f(f(p(0,0,0),p(1,0,0),l),f(p(0,1,0),p(1,1,0),l),u),f(f(p(0,0,1),p(1,0,1),l),f(p(0,1,1),p(1,1,1),l),u),d)}function u_(e,t,n){let r=[];for(let i=0;i<t;i++){let t=c_(e,i,1.3)*Math.PI*2,a=c_(e,i,2.7)*1.5-.55,o=Math.sqrt(Math.max(.02,1-Math.min(.98,a*a))),s=Math.hypot(o,a);r.push([Math.cos(t)*o/s,a/s,Math.sin(t)*o/s,n+c_(e,i,4.1)*.3])}return r}function d_(e,t,n,r,i,a){let o=2.5,s=(Math.abs(e)**o+Math.abs(t)**o+Math.abs(n)**o+1e-4)**(1/o),c=e+(e/s-e)*r,l=t+(t/s-t)*r,u=n+(n/s-n)*r;for(let[e,t,n,r]of i){let i=c*e+l*t+u*n-r;i>0&&(c-=e*i*.96,l-=t*i*.96,u-=n*i*.96)}let d=a*.37,f=l_(c*1.7+d,l*1.7-d,u*1.7+d*.5)-.5,p=1-Math.abs(l_(c*3.9-d,l*5.2+d,u*3.9)*2-1),m=l_(c*9+d,l*9,u*9-d)-.5,h=1+f*.14+(p-.5)*.07+m*.03,g=t<0?1-t*.4:1-t*.14;return[c*h*g,l*h,u*h*g]}function f_(e){e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let e=0;e<t.count;e++){let i=`${Math.round(t.getX(e)*500)},${Math.round(t.getY(e)*500)},${Math.round(t.getZ(e)*500)}`;r.has(i)||r.set(i,{x:0,y:0,z:0,ids:[]});let a=r.get(i);a.x+=n.getX(e),a.y+=n.getY(e),a.z+=n.getZ(e),a.ids.push(e)}for(let e of r.values()){let t=Math.hypot(e.x,e.y,e.z)||1;for(let r of e.ids)n.setXYZ(r,e.x/t,e.y/t,e.z/t)}}function p_(e,t,n,r,i,a,o){let[s,c,l,u,d,f,p,m]=t,h=i+m,g=u_(h,r.cuts,r.cutBase),_=new _e(1,a,o),v=_.attributes.position,y=Math.cos(p),b=Math.sin(p);for(let e=0;e<v.count;e++){let t=v.getY(e),[i,a,o]=d_(v.getX(e),t,v.getZ(e),r.roundness,g,h),p=i*u,m=o*f;if(n){let e=i_*(1-Nt.smoothstep(Math.abs(a*d+c),a_,o_)),t=Math.hypot(p,m);t>1e-4&&t<e&&(p*=e/t,m*=e/t)}v.setXYZ(e,p*y-m*b+s,a*d+c,p*b+m*y+l)}f_(_);let x=e.pos.length/3,S=_.attributes.normal;for(let t=0;t<v.count;t++){let n=v.getX(t),r=v.getY(t),i=v.getZ(t);e.pos.push(n,r,i),e.nor.push(S.getX(t),S.getY(t),S.getZ(t));let a=Math.hypot(n-s*.5,i-l*.5);e.prop.push(Nt.clamp(.48+r*.42+a*.14,.36,1),h)}for(let t=0;t<_.index.count;t++)e.idx.push(x+_.index.getX(t));_.dispose()}function m_(e,t){let n=s_[e],[r,i]=r_[t],a={pos:[],nor:[],prop:[],idx:[]};n.parts.forEach((o,s)=>{(t!==2||s!==2)&&p_(a,o,s===0,n,77+e*13,r,i)});let o=new B;return o.setAttribute(`position`,new U(a.pos,3)),o.setAttribute(`normal`,new U(a.nor,3)),o.setAttribute(`aRock`,new U(a.prop,2)),o.setIndex(a.idx),o}function h_(){let e=new Fe(1,1),t=e.attributes.position,n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let r=t.getX(e),i=t.getY(e),a=t.getZ(e),o=.82+l_(r*2.1+3,i*2.1,a*2.1)*.36;t.setXYZ(e,r*o*1.15,i*o*.62,a*o),n[e*2]=.7+Math.max(0,i)*.3,n[e*2+1]=41}return f_(e),e.setAttribute(`aRock`,new F(n,2)),e}var g_=`
  attribute vec2 aRock;
  attribute vec3 aInst;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocal;
  varying float vCavity;
  varying float vAboveSnow;
  varying float vFade;
  varying float vRockSeed;
  ${Hg}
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
`,__=`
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
  ${Vg}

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
    gl_FragColor = vec4(aerial(col, vWorldPos, V, L, dist), ${ot.toFixed(2)});
  }
`;function v_(e,t){let n=new le({uniforms:{...e,uGraniteAlbedo:{value:t.graniteAlbedo},uSnowNormal:{value:t.snowNormal},uSnowCavity:{value:t.snowCavity},uCoreDem:{value:t.coreDem},uCoreAux1:{value:t.coreAux1},uCoreAux2:{value:t.coreAux2}},vertexShader:g_,fragmentShader:__});return R(n,`PROP_LOW`),n}var y_=125,b_=800,x_=5900,S_=18,C_=12,w_=70,T_=14,E_=320,D_=40,O_=7e3,k_=2.1,A_=9,j_=120,M_=22,N_=36,P_=-9,F_=e=>e-Math.floor(e);function I_(e,t){let n=e=>Math.round((Math.max(-2,Math.min(2,e))+2)*63.75);return n(e)*256+n(t)}var L_=I_(0,0);function R_({terrainData:e,rand:t,isClear:n,colliders:r,shadows:i}){let a=[];for(let o of e.meta.dropZones){let s=Math.sin(o.yaw),c=-Math.cos(o.yaw),l=Math.cos(o.yaw),u=Math.sin(o.yaw);for(let d=0;d<y_;d++){let d=68+t()*1850,f=(t()-.5)*760;if(d<120&&Math.abs(f)<34)continue;let p=o.x+s*d+l*f,m=o.z+c*d+u*f;if(Math.abs(p)>x_||Math.abs(m)>x_)continue;let h=e.sampleTerrain(p,m);if(h.slopeDeg<S_||!n(p,m,C_))continue;let g=1.6+t()**2*6.2,_=g*(.8+t()*.38),v=g*(.28+Math.max(0,h.slopeDeg-S_)*.01),y=(t()-.5)*.24,b=t()*Math.PI*2,x=(t()-.5)*.24;a.push({x:p,y:h.y-v,z:m,sink:v,slope:I_(h.gx,h.gz),sc:g,sy:_,rx:y,ry:b,rz:x}),a.length<b_&&r.push({x:p,y:h.y,z:m,r:g*.78,h:_*.95,kind:`rock`}),i.push({x:p,y:h.y,z:m,nx:h.nx,ny:h.ny,nz:h.nz,radius:g*.96,height:_*1.15,opacity:.58,kind:1,seed:t()})}}for(let e of a)e.sx=e.sc*(.9+t()*.45),e.sz=e.sc*(.9+t()*.45);return a}function z_(e,t){let n=new Float32Array(e.length*A_*16),r=new It,i=0;return e.forEach((e,a)=>{for(let o=0;o<A_;o++){let s=e=>F_(Math.sin(a*12.9898+o*78.233+e*37.719)*43758.5453),c=s(1)*Math.PI*2,l=Math.max(e.sx,e.sz)*(1.05+s(2)*.72),u=e.x+Math.cos(c)*l,d=e.z+Math.sin(c)*l,f=(.045+s(3)**2*.16)*Math.min(1.6,.7+e.sc*.12);r.position.set(u,t.sampleHeight(u,d)+f*.12,d),r.rotation.set(s(4)*.8,s(5)*6.28,s(6)*.8),r.scale.setScalar(f),r.updateMatrix(),r.matrix.toArray(n,i*16),i++}}),n}function B_({rocks:e,group:t,uniforms:n,terrainData:r}){let i=v_(n,r.textures),a=new Float32Array(e.length*16),o=new Float32Array(e.length*4),s=new Uint8Array(e.length),c=new Int32Array(3),l=new It;e.forEach((e,t)=>{l.position.set(e.x,e.y,e.z),l.rotation.set(e.rx,e.ry,e.rz),l.scale.set(e.sx,e.sy,e.sz),l.updateMatrix(),l.matrix.toArray(a,t*16),o.set([e.x,e.y,e.z,Math.max(e.sx,e.sy,e.sz)*k_],t*4),s[t]=Math.floor(F_(e.x*.0731+e.z*.0417)*3),c[s[t]]++});let u=[];for(let n=0;n<3;n++){let r=Math.max(1,n===0?e.length:c[n]);u.push([0,1,2].map(e=>new ep(m_(n,e),i,r,t)))}let d=z_(e,r),f=new ep(h_(),i,Math.max(1,Math.min(1400,e.length*A_)),t),p={x:1/0,z:0},m=[0,0,0];function h(e,t,n){f.begin();let r=d.length/16;for(let i=0;i<r;i++){let r=i*16,a=d[r+12]-e,o=d[r+13]-t,s=d[r+14]-n,c=a*a+o*o+s*s;c>14400||f.push(d,i,P_,Math.max(.001,Math.min(1,(j_-Math.sqrt(c))/M_)),L_)}f.end()}function g(t,n,r){let i=ne();for(let e of u)for(let t of e)t.begin();m.fill(0);for(let c=0;c<e.length;c++){let l=c*4,d=o[l],f=o[l+1],p=o[l+2],h=d-t,g=f-n,_=p-r,v=h*h+g*g+_*_;if(v>O_*O_||!Qf(d,f,p,o[l+3]))continue;let y=Math.sqrt(v),b=u[i?0:s[c]];if(y<84&&(b[0].push(a,c,e[c].sink,y<=w_?1:1-(y-w_)/T_,e[c].slope),m[0]++),y>=w_&&y<360){let t=1;y<84?t=-(1-(y-w_)/T_):y>E_&&(t=1-(y-E_)/D_),b[1].push(a,c,e[c].sink,t,e[c].slope),m[1]++}y>=E_&&(b[2].push(a,c,e[c].sink,y<360?-(1-(y-E_)/D_):1,e[c].slope),m[2]++)}for(let e of u)for(let t of e)t.end();if(f.mesh.visible=!i&&f.n>0,!i){let e=t-p.x,i=r-p.z;e*e+i*i>N_&&(p.x=t,p.z=r,h(t,n,r))}return m}return{update:g}}var V_=38,H_=.7,U_=1.9,W_=.5,G_=.034,K_=5,q_=.12,J_=260,Y_=460,X_=25,Z_=.995,Q_=.25,$_=6,ev=.12,tv=new H(15886862),nv={novice:new H(3120708),easy:new H(1860824),intermediate:new H(14231086),advanced:new H(1382429)};function rv(e,t,n){let r=[];if(!jr)return r;for(let i of e){if(!i.groomed||Mr(i)||!jr[String(i.id)])continue;let e=i.points,a=e[0][2]>=e[e.length-1][2]?1:-1,o=nv[i.difficulty]??nv.easy,s=V_*.5;for(let e of Nr([i])){let i=(e.bx-e.ax)/Math.max(e.len,.001),c=(e.bz-e.az)/Math.max(e.len,.001);for(;s<e.along+e.len;){let l=(s-e.along)/Math.max(e.len,.001),u=Fr(e,l)+H_;for(let s of[-1,1]){let d=e.ax+(e.bx-e.ax)*l-c*s*u,f=e.az+(e.bz-e.az)*l+i*s*u;n(d,f,Q_)&&r.push({x:d,y:t.sampleHeight(d,f)-q_,z:f,color:o,right:s===a})}s+=V_}}}return r}function iv({pistes:e,terrainData:t,isClear:n}){let r=rv(e,t,n),a=new xt,o=new N(G_,G_*1.25,1.4,K_,1,!0);o.translate(0,1.4/2,0);let s=new N(G_*1.15,G_*1.3,W_,K_,1,!1);s.translate(0,U_-W_/2,0);let c=i(new de({color:16777215,roughness:.5})),l=new ct(o,c,Y_),u=new ct(s,c,Y_);for(let e of[l,u])e.instanceMatrix.setUsage(Ae),e.setColorAt(0,tv),e.instanceColor.setUsage(Ae),e.frustumCulled=!1,e.count=0,a.add(e);let d=new Ht,f=new Ht,p=new pt,m=new C,h={x:1/0,y:0,z:0,fx:0,fy:0,fz:0},g=!1;function _(e,t,n,i){f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p.setFromProjectionMatrix(f);let a=0;for(let e=0;e<r.length&&a<Y_;e++){let o=r[e],s=o.x-t,c=o.y-n,f=o.z-i;s*s+c*c+f*f>J_*J_||(m.center.set(o.x,o.y+U_*.5,o.z),m.radius=Math.max($_,Math.hypot(s,f)*ev),p.intersectsSphere(m)&&(d.makeTranslation(o.x,o.y,o.z),l.setMatrixAt(a,d),u.setMatrixAt(a,d),l.setColorAt(a,o.color),u.setColorAt(a,o.right?tv:o.color),a++))}for(let e of[l,u])e.count=a,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,a*16),e.instanceMatrix.needsUpdate=!0,e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,a*3),e.instanceColor.needsUpdate=!0}function v(e){let t=ne();if(a.visible=!t,t){g=!0;return}let n=e.matrixWorld.elements,r=n[12],i=n[13],o=n[14],s=-n[8],c=-n[9],l=-n[10],u=r-h.x,d=i-h.y,f=o-h.z;u*u+d*d+f*f<X_&&s*h.fx+c*h.fy+l*h.fz>Z_&&!g||(g=!1,Object.assign(h,{x:r,y:i,z:o,fx:s,fy:c,fz:l}),_(e,r,i,o))}return{group:a,update:v,total:r.length}}var av=.25,ov=.01,sv=.16,cv=.12;function lv({matrices:e,ground:t,stride:n,looks:r,count:i}){let a=new Uint8Array(i),o=new Uint8Array(i),s=ia[3].trunk;for(let c=0;c<i;c++){let i=c*16,l=c*n,u=Math.hypot(e[i],e[i+1],e[i+2]),d=Math.hypot(e[i+4],e[i+5],e[i+6]),f=e[i+13]+d*fn,p=Math.max(0,f-t[l+1]),m=.75*(t[l+6]/3.15);r[c]===0?m=Math.min(m,p*sv):r[c]===3&&(m=s*u),a[c]=Math.min(255,Math.round(Math.max(cv,m)/ov)),o[c]=Math.min(255,Math.ceil(p/av))}return{count:i,radii:a,heights:o,radiusUnit:ov,heightUnit:av}}var uv=70,dv=7;function fv(e,t){let[n,r]=[e.base,e.top];t.sampleHeight(n[0],n[1])>t.sampleHeight(r[0],r[1])&&([n,r]=[r,n]);let i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=Math.max(1,Math.round(i/uv)),o=[];for(let e=0;e<=a;e++){let i=e/a,s=n[0]+(r[0]-n[0])*i,c=n[1]+(r[1]-n[1])*i,l=e===0||e===a?`station`:`pylon`;o.push({x:s,z:c,y:t.sampleHeight(s,c),kind:l})}return{id:e.id,name:e.name,type:`chair_lift`,seats:e.seats,color:e.color||`#2b5ea8`,length:Math.round(i),baseElev:Math.round(o[0].y),topElev:Math.round(o[o.length-1].y),points:o,authored:!0}}function pv(e){let t=e.points[0],n=e.points[e.points.length-1],r=Math.hypot(n.x-t.x,n.z-t.z)||1;return{x:t.x,z:t.z,kx:(n.x-t.x)/r,kz:(n.z-t.z)/r,from:-7,to:r+dv,half:dv}}var mv=7,hv={0:.9,1:.62},gv=.25,_v=.45,vv=1/16,yv=.45,bv=1.5,xv=e=>e-Math.floor(e);function Sv(e,t,n,r){if(!t.length)return e;let{count:i}=e,a=i+t.length,o=new Float32Array(a*16);o.set(e.matrices.subarray(0,i*16));let s=new Float32Array(a*r);s.set(e.ground.subarray(0,i*r));let c=new Float32Array(a);c.set(e.tints.subarray(0,i));let l=new Uint8Array(a);l.set(e.looks.subarray(0,i));let u=new It;return t.forEach((e,t)=>{let a=i+t,d=n.sampleTerrain(e.x,e.z),f=e.h<mv?0:1,p=e.h/fn,m=p*hv[f];u.position.set(e.x,d.y-gv,e.z),u.rotation.set(0,xv(e.id*.6180339)*Math.PI*2,0),u.scale.set(m,p,m),u.updateMatrix(),u.matrix.toArray(o,a*16);let h=Math.min(bv,Math.max(yv,e.h*vv)),g=a*r;s[g]=e.x,s[g+1]=d.y,s[g+2]=e.z,s[g+3]=d.nx,s[g+4]=d.ny,s[g+5]=d.nz,s[g+6]=3.15*h,s[g+7]=e.h,s[g+8]=xv(e.id*.7548777),s[g+9]=1,c[a]=_v,l[a]=f}),{...e,count:a,matrices:o,ground:s,tints:c,looks:l}}var Cv=4808,wv=39233,Tv=1831565813,Ev=4,Dv=3,Ov=4.2;function kv(e,t){let n=(e,n,r)=>t?Df(t,e,n)<r+Ev?!1:t.buildings.every(t=>Math.hypot(e-t.x,n-t.z)>=Math.max(t.w,t.d)*.7+r):!0;return{clearOfStructures:n,clearOfResort:(r,i,a)=>t?e.samplePisteSdf(r,i)<a?!1:n(r,i,a):!0}}function Av(e,t){let n=!1;e.addEventListener(`added`,()=>{let r=e.parent;if(n||!r||!r.isScene)return;n=!0;let i=r.onBeforeRender;r.onBeforeRender=function(e,n,r,a){i.call(this,e,n,r,a),t(e,r)}})}function jv(e){let t=new xt,n=new Ha,r=[],a=[],o=e.meta.resort||null,{clearOfStructures:s,clearOfResort:c}=kv(e,o),l=t_(),u=Ci(Cv+Math.imul(wv,Tv)>>>0),d=K.kickers?Qg({terrainData:e,isClear:c,kickers:r}):[],f=Uf(e,c,s),p=_h(e,f,c,So(xo(d)));n.setTrees(p.ground,p.count,10),n.setStand(p.stand);let m=K.bareSlopes?[]:R_({terrainData:e,rand:u,isClear:c,colliders:n,shadows:a}),h=o?Ol().map(t=>fv(t,e)):[];h.length&&o.lifts.push(...h);let g=o?Ef(e,{markWorldOpaque:i,colliders:n,shadows:a}):null;g&&(g.liftPlan=Zs({terrainData:e,resort:g,colliders:n}),p=Do(p,10,So(Qs(g.liftPlan))),p=Oo(p,10,o.lifts),n.setTrees(p.ground,p.count,10),n.setStand(p.stand));let _=El();(_.length||h.length)&&(p=Do(p,10,So([..._.map(e=>({x:e.x,z:e.z,kx:Math.cos(e.yaw),kz:Math.sin(e.yaw),from:-e.w/2-Dv,to:e.w/2+Dv,half:e.d/2+Dv})),...h.map(pv)])),n.setTrees(p.ground,p.count,10),n.setStand(p.stand));let v=Dl();v.length&&(p=Sv(p,v,e,10),n.setTrees(p.ground,p.count,10),n.setStand(p.stand));let y=p.count,b=p.stand&&e.hasSatellite?new Qo({terrainData:e,rMax:ia.map(e=>e.rMax),trunk:ia.map(e=>e.trunk)}):null;if(b){let t=e.textures.satOuter.image,r=new br({cover:t.data,width:t.width,elev:e.outerElev,elevSize:e.outerSize,rMax:b.rMax,trunk:b.trunk});n.setFar(r),b.setJumpPlanter(r.planter)}let x=Hh({matrices:p.matrices,tints:p.tints,ground:p.ground,looks:p.looks,stand:p.stand,farTiles:b,sharedUniforms:l,terrainTextures:e.textures,coreHalf:J,elevation:e.coreElev,elevationSize:e.coreSize});t.add(x.group);let S=vs({records:p.understory,material:x.materials.near,coreHalf:J});x.group.add(S.group),n.treeShapes=lv({matrices:p.matrices,ground:p.ground,stride:10,looks:p.looks,count:y});let C=B_({rocks:m,group:t,uniforms:l,terrainData:e});d.length&&t.add($g(d,l,e)),g&&t.add(g.group);let w=o&&K.runFurniture?iv({pistes:o.pistes,terrainData:e,isClear:f}):null;w&&t.add(w.group);let T=_g({items:a,forest:x,trees:{matrices:p.matrices,ground:p.ground,stride:10,looks:p.looks,count:y},uniforms:l,terrainData:e,coreHalf:J});t.add(T.mesh);let E={forest:x.stats,understory:S.stats,rocks:[0,0,0],shadows:0,cullMs:0,cullMaxMs:0};Av(t,(e,t)=>{x.prepare(e);let n=performance.now();Zf(t),x.cull(t),S.update(t),w&&w.update(t);let r=t.matrixWorld.elements;E.rocks=C.update(r[12],r[13],r[14]),E.shadows=T.update(r[12],r[13],r[14]);let i=performance.now()-n;E.cullMs=i,E.cullMaxMs=Math.max(E.cullMaxMs,i)});for(let t of _)Vl(n,(t,n)=>e.sampleHeight(t,n),{x:t.x,z:t.z,w:t.w,d:t.d,angle:t.yaw},`building part`,Ov*t.levels);return{group:t,colliders:n,kickers:r,resort:g,understoryRecords:null,stats:{trees:n.treeCount,rocks:m.length,kickers:d.length,treeColliders:n.treeCount,shadows:a.length+y,runPoles:w?w.total:0,resort:g?g.stats:null,render:E},update(e,t,n,r=0){let i=n_(l,e,t,n,r);g&&g.update(r,i)}}}var Mv=3,Nv=.08;function Pv(e,t=Mv){let n=Math.floor(e.sampleRate*t),r=Math.floor(e.sampleRate*Nv),i=new Float32Array(n+r),a=0,o=0,s=0;for(let e=0;e<i.length;e++){let t=Math.random()*2-1;a=.997*a+t*.029,o=.985*o+t*.032,s=.95*s+t*.048,i[e]=Math.max(-1,Math.min(1,(a+o+s+t*.16)*1.4))}for(let e=0;e<r;e++){let t=e/r;i[e]=i[e]*t+i[n+e]*(1-t)}let c=e.createBuffer(1,n,e.sampleRate);return c.copyToChannel(i.subarray(0,n),0),c}function Fv(e,t,n,r,i,a){let o=e.createBufferSource();o.buffer=t,o.loop=!0;let s=Math.random()*t.duration,c=e.createBiquadFilter();c.type=r,c.frequency.value=i,c.Q.value=a;let l=e.createStereoPanner(),u=e.createGain();return u.gain.value=1e-4,o.connect(c).connect(l).connect(u).connect(n),o.start(0,s),{source:o,filter:c,panner:l,gain:u}}var Iv=1e-4,Lv=105,Rv=15,zv=18,Bv=.15,Vv=new Set([`packed`,`corn`,`groomed`]),Hv=new Set([`packed`,`corn`,`groomed`,`crust`]),Uv=new Set([`ice`,`granite`]);function Wv(e,t,n){let r=e===`powder`?t*.44:Vv.has(e)?t*.14:Iv,i=t*.2;Hv.has(e)?i=t*.34:e===`powder`&&(i=t*.12);let a=n*.14;return Uv.has(e)?a=t*.4+n*.24:e===`crust`&&(a=t*.15+n*.18),{powder:r,edge:i,chatter:a}}var Gv=class{constructor(e,t,n){let r=(r,i,a)=>Fv(e,t,n,r,i,a);this.wind=r(`bandpass`,260,.9),this.windHigh=r(`highpass`,1400,.7),this.powder=r(`lowpass`,620,.7),this.edge=r(`bandpass`,1850,1.4),this.chatter=r(`bandpass`,3600,3.8),this.sluff=r(`bandpass`,920,.8),this.breath=r(`bandpass`,720,1.8),this.avalancheLow=r(`lowpass`,115,1.1),this.avalancheMid=r(`bandpass`,380,.75),this.spray=r(`bandpass`,2400,1.1),this.breathPhase=0}update(e,t,n,r,i){let a=t.speed*3.6;this.updateWind(e,t,a,+(n.id===`storm`)),this.updateSnow(e,t,a),this.updateBreath(e,t,a,i),this.updateAvalanche(e,r);let o=Math.max(t.faceShotIntensity||0,(t.bowWave||0)*.55);this.spray.gain.gain.setTargetAtTime(Math.max(Iv,o*.19),e,.06),this.spray.filter.frequency.setTargetAtTime(1950+o*1350,e,.06)}updateWind(e,t,n,r){let i=Math.min(1,n/Lv),a=(.04+(Math.max(.08,Math.min(.45,(t.y-1600)/3600))+r*.35)*.12+i*i*.42)*(t.grounded?1:1.32);this.wind.filter.frequency.setTargetAtTime(180+i*720+(t.grounded?0:160),e,.08),this.wind.gain.gain.setTargetAtTime(a,e,.08);let o=i*i*(t.grounded?.06:.15)+r*.05;this.windHigh.gain.gain.setTargetAtTime(o,e,.08)}updateSnow(e,t,n){let r=Math.abs(Math.sin(t.slipAngle)),i=t.grounded&&!t.crashed?Math.min(1,t.speed/Rv):0,a=Math.min(1,Math.abs(t.edgeAngle)),o=i*(.24+r*1.15+(t.sideslip||0)*.72+a*.42),s=t.surface.id,c=Wv(s,o,t.washOut||0),l=Math.max(-.78,Math.min(.78,-t.edgeAngle*.78)),u=t.grounded?.05:.025,d=(t,n,r,i=.05)=>{t.gain.gain.setTargetAtTime(Math.max(Iv,n),e,u),t.filter.frequency.setTargetAtTime(r,e,.06),t.panner.pan.setTargetAtTime(l,e,i)};d(this.powder,c.powder,380+i*520+r*300),d(this.edge,c.edge,1400+n*16+r*700),d(this.chatter,c.chatter,s===`granite`?2400:3400+n*14),this.sluff.gain.gain.setTargetAtTime(Math.max(Iv,t.sluffTrigger*.14),e,.25)}updateBreath(e,t,n,r){this.breathPhase+=r*(2.2+t.breathing*1.4);let i=Math.max(0,1-n/zv),a=t.breathing>Bv?(t.breathing-Bv)*i:0,o=Math.sin(this.breathPhase);this.breath.filter.frequency.setTargetAtTime(o>0?820:520,e,.08);let s=a*Math.abs(o)**1.6*.16;this.breath.gain.gain.setTargetAtTime(Math.max(Iv,s),e,.08)}updateAvalanche(e,t){let n=t&&t.active?t.proximity:0;this.avalancheLow.gain.gain.setTargetAtTime(Math.max(Iv,n*.62),e,.16),this.avalancheMid.gain.gain.setTargetAtTime(Math.max(Iv,n*.36),e,.16),this.avalancheMid.filter.frequency.setTargetAtTime(260+n*380,e,.16)}},Kv=(e,t,n)=>Math.max(t,Math.min(n,e)),qv=class{constructor(e,t,n){this.ctx=e,this.noise=t,this.output=n}panned(e){let t=this.ctx.createStereoPanner();return t.pan.value=e,t.connect(this.output),t}noiseHit(e,{type:t,frequency:n,q:r=1,level:i,decay:a,offsetRange:o=1.5,length:s,to:c=this.output}){let l=this.ctx.createBufferSource();l.buffer=this.noise;let u=this.ctx.createBiquadFilter();u.type=t,u.frequency.setValueAtTime(n,e),u.Q.value=r;let d=this.ctx.createGain();return d.gain.setValueAtTime(i,e),d.gain.exponentialRampToValueAtTime(.001,e+a),l.connect(u).connect(d).connect(c),l.start(e,Math.random()*o,s??a+.05),u}toneDrop(e,{type:t=`sine`,from:n,to:r,glide:i,level:a,decay:o,floor:s=.001,out:c=this.output}){let l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(r,e+i);let u=this.ctx.createGain();u.gain.setValueAtTime(a,e),u.gain.exponentialRampToValueAtTime(s,e+o),l.connect(u).connect(c),l.start(e),l.stop(e+o+.01)}impact(e,t,n){let r=this.ctx.currentTime;this.toneDrop(r,{from:n?95:t?76:118,to:28,glide:n?.38:.22,level:Math.min(.65,.18+e*.35),decay:n?.42:.25}),this.noiseHit(r,{type:t?`lowpass`:`bandpass`,frequency:t?950:2100,level:Math.min(.55,.14+e*.32),decay:n?.85:.42,length:.9})}pop(e){let t=this.ctx.currentTime;this.noiseHit(t,{type:`bandpass`,frequency:650,level:.14+e*.16,decay:.18,offsetRange:1,length:.2}).frequency.exponentialRampToValueAtTime(1900,t+.14),this.toneDrop(t,{type:`triangle`,from:1950+e*550,to:420,glide:.038,level:.11+e*.1,decay:.042,floor:8e-4})}avalancheCrack(){let e=this.ctx.currentTime;this.toneDrop(e,{from:64,to:22,glide:.95,level:.75,decay:1.15}),this.noiseHit(e,{type:`bandpass`,frequency:280,q:.6,level:.55,decay:1.4,length:1.5})}polePlant(e,t,n){let r=this.ctx.currentTime,i=this.panned(Kv(e*.56,-.75,.75));this.noiseHit(r,{type:`bandpass`,frequency:n?720:1650,q:n?1:2.2,level:Math.min(.32,.09+t*.14),decay:.095,offsetRange:1.8,length:.12,to:i}).frequency.exponentialRampToValueAtTime(n?260:620,r+.085),this.toneDrop(r,{type:`triangle`,from:n?640:1480,to:140,glide:.03,level:.04+t*(n?.045:.09),decay:.034,floor:8e-4,out:i})}treeWhoosh(e,t,n){let r=this.ctx.currentTime,i=Kv(n/20,.35,1.5),a=Kv(.44-i*.16,.18,.46),o=this.ctx.createStereoPanner();o.pan.setValueAtTime(Kv(e*.85,-.92,.92),r),o.pan.linearRampToValueAtTime(Kv(e*.35,-.92,.92),r+a),o.connect(this.output);let s=this.ctx.createBufferSource();s.buffer=this.noise;let c=this.ctx.createBiquadFilter();c.type=`bandpass`,c.Q.value=1.65,c.frequency.setValueAtTime(760+i*640,r),c.frequency.exponentialRampToValueAtTime(195,r+a);let l=this.ctx.createGain();l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(Math.min(.42,(.09+t*.26)*i),r+a*.28),l.gain.exponentialRampToValueAtTime(8e-4,r+a),s.connect(c).connect(l).connect(o),s.start(r,Math.random()*1.5,a+.04)}creak(e,{from:t,to:n,glide:r,band:i,q:a,peak:o,attack:s,decay:c,out:l=this.output}){let u=this.ctx.createOscillator();u.type=`sawtooth`,u.frequency.setValueAtTime(t,e),u.frequency.exponentialRampToValueAtTime(n,e+r);let d=this.ctx.createBiquadFilter();d.type=`bandpass`,d.frequency.value=i,d.Q.value=a;let f=this.ctx.createGain();f.gain.setValueAtTime(6e-4,e),f.gain.linearRampToValueAtTime(o,e+s),f.gain.exponentialRampToValueAtTime(6e-4,e+c),u.connect(d).connect(f).connect(l),u.start(e),u.stop(e+c+.02)}bootCreak(e){let t=155+Math.random()*40;this.creak(this.ctx.currentTime,{from:t,to:t*.76,glide:.14,band:460,q:6.5,peak:.032*Math.min(1,e),attack:.04,decay:.16})}distantIceGroan(){let e=48+Math.random()*44;this.creak(this.ctx.currentTime,{from:e,to:e*.52,glide:1.45,band:210+Math.random()*240,q:4.2,peak:.085,attack:.14,decay:1.75,out:this.panned((Math.random()-.5)*1.4)})}},Jv=22050,Yv=Math.PI*2;function Xv(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,t|1);return e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Zv(e,t,n=.9){let r=1e-6;for(let e=0;e<t.length;e++)r=Math.max(r,Math.abs(t[e]));let i=n/r;for(let e=0;e<t.length;e++)t[e]*=i;let a=e.createBuffer(1,t.length,Jv);return a.copyToChannel(t,0),a}function Qv(e,t){let n=e.length-t;for(let r=0;r<t;r++){let i=r/t;e[r]=e[r]*i+e[n+r]*(1-i)}return e.subarray(0,n)}function $v(e,t){let n=Math.exp(-Math.PI*t/Jv),r=2*n*Math.cos(Yv*e/Jv),i=-n*n,a=0,o=0;return e=>{let t=e*(1-n)+r*a+i*o;return o=a,a=t,t}}function ey(e){let t=Jv*4,n=new Float32Array(t),r=Xv(16850),i=[[49,1],[98,.8],[147,.34],[196,.3],[293,.14],[441,.07],[587,.04]],a=i.map(()=>r()*Yv),o=Math.floor(Jv*.1),s=new Float32Array(90405),c=0;for(let e=0;e<s.length;e++)c+=(r()*2-1-c)*.035,s[e]=c;let l=Qv(s,o);for(let e=0;e<t;e++){let t=e/Jv,r=0;i.forEach(([e,n],i)=>{r+=n*Math.sin(Yv*e*t+a[i])});let o=.86+.14*Math.sin(Yv*.5*t);n[e]=r*o*.5+l[e]*1.6}return Zv(e,n,.8)}var ty=[[730,1090],[530,1840],[270,2290],[570,840],[300,870],[440,1020]];function ny(e,t,n){let r=105+t()*120,i=Math.floor(t()*Jv*.5),a=0;for(;i<e.length;){let o=3+Math.floor(t()*7);for(let s=0;s<o&&i<e.length;s++){let o=Math.floor(Jv*(.11+t()*.17)),[s,c]=ty[Math.floor(t()*ty.length)],l=$v(s,110),u=$v(c,170),d=1+(t()-.5)*.18;for(let t=0;t<o&&i+t<e.length;t++){let s=t/o;a+=r*(1+(d-1)*s)/Jv;let c=a%1*2-1,f=Math.sin(Math.PI*s)**.7;e[i+t]+=(l(c)*1+u(c)*.55)*f*n}i+=o+Math.floor(t()*Jv*.05)}i+=Math.floor(Jv*(.3+t()*1.1))}}function ry(e){let t=Jv,n=new Float32Array(220500),r=Xv(30659);for(let e=0;e<7;e++)ny(n,r,.45+r()*.55);return Zv(e,Qv(n,t),.7)}function iy(e,t,n,r,i,a){let o=Math.max(2,Math.round(Jv/n)),s=new Float32Array(o);for(let e=0;e<o;e++)s[e]=a()*2-1;let c=Math.min(e.length-t,Math.floor(Jv*i)),l=0;for(let n=0;n<c;n++){let i=n%o,a=s[i];s[i]=(a+l)*.4985,l=a,e[t+n]+=a*r*(1-n/c)}}function ay(e,t,n){let r=Math.min(e.length-t,Math.floor(Jv*.16)),i=0;for(let a=0;a<r;a++){let o=a/r;i+=(46+70*(1-o)**3)/Jv,e[t+a]+=Math.sin(Yv*i)*(1-o)**2*n}}var oy=[[0,2,3,2,4,-1,3,2],[0,2,3,4,5,4,3,-1],[3,4,5,4,3,2,0,-1],[2,3,2,0,1,0,-1,-1]],sy=[0,3,2,0],cy=[0,3,5,7,10,12],ly=196,uy=104;function dy(e){let t=Math.round(Jv*60/uy/2),n=t*8,r=n*oy.length,i=Math.floor(Jv*.5),a=new Float32Array(r+i),o=Xv(15049),s=(e,t=0)=>ly*2**(cy[e]/12+t);return oy.forEach((e,r)=>{let i=r*n;e.forEach((e,n)=>{e>=0&&iy(a,i+n*t,s(e),.5,.7,o)});let c=sy[r];for(let e of[0,3,6])iy(a,i+e*t,s(c,-2),.8,.5,o);for(let e of[0,4])ay(a,i+e*t,.7)}),Zv(e,Qv(a,i),.75)}var fy=Object.freeze({drive:{refM:9,maxM:170,level:.34},crowd:{refM:7,maxM:130,level:.3},music:{refM:10,maxM:150,level:.2},clatter:{refM:6,maxM:120,level:.34}}),py=7.5,my=/ресторан|кафе|бар|cafe|restaurant/i;function hy(e){return e.filter(e=>e.name&&my.test(e.name)).map(e=>({x:e.x,z:e.z,music:!0,crowd:.8}))}function gy(e){let t=[],n=[];for(let r of e?.lifts??[])r.points.filter(e=>e.kind===`station`).forEach((e,n)=>t.push({x:e.x,y:e.y,z:e.z,gain:n===0?1:.55})),r.points.filter(e=>e.kind===`pylon`).forEach((e,t)=>n.push({x:e.x,y:e.y,z:e.z,interval:py,phase:t*.37%1}));let{kaprizTerrace:r,midCafeTerrace:i,rental:a,topDeck:o}=il,s=[...r?[{x:r.x,z:r.z,music:!0,crowd:1},{x:i.x,z:i.z,music:!0,crowd:.8},{x:a.x,z:a.z,music:!1,crowd:.7},{x:o.x,z:o.z,music:!1,crowd:.45}]:[],...hy(e?.buildings??[])],c=(e?.lifts??[]).map(e=>e.points[0]).sort((e,t)=>e.y-t.y)[0];return c&&s.push({x:c.x,z:c.z,music:!1,crowd:1}),{drives:t,towers:n,gatherings:s}}function _y(e,t){if(e>=t.maxM)return 0;let n=Math.min(1,t.refM/Math.max(.1,e)),r=e/t.maxM,i=1-r*r*(3-2*r);return t.level*n*i}function vy(e){return Math.max(520,7800/(1+e/28))}var yy=2,by=2,xy=1,Sy=1e-4,Cy=.25,wy=.18,Ty=.9,Ey=.19,Dy=90,Oy=.65,ky=.6,Ay=class{constructor(e,t,n,r){this.ctx=e,this.profile=r,this.site=null,this.source=e.createBufferSource(),this.source.buffer=t,this.source.loop=!0,this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=2e3,this.panner=e.createStereoPanner(),this.gain=e.createGain(),this.gain.gain.value=Sy,this.source.connect(this.filter).connect(this.panner).connect(this.gain).connect(n),this.source.start(0,Math.random()*t.duration)}drive(e,t,n,r){if(this.site=t,!t){this.gain.gain.setTargetAtTime(Sy,e,wy);return}let i=t.x-n.x,a=(t.y??n.y)-n.y,o=t.z-n.z,s=Math.sqrt(i*i+a*a+o*o),c=_y(s,this.profile)*(t.weight??1)*r,l=s>.5?(i*n.rightX+o*n.rightZ)/s:0;this.gain.gain.setTargetAtTime(Math.max(Sy,c),e,wy),this.filter.frequency.setTargetAtTime(vy(s),e,wy),this.panner.pan.setTargetAtTime(l*Math.min(.85,.35+s/60),e,wy)}};function jy(e,t,n,r){let i=[];for(let n of e){let e=(n.x-t.x)**2+(n.z-t.z)**2;e<r*r&&i.push({site:n,d2:e})}return i.sort((e,t)=>e.d2-t.d2),i.slice(0,n).map(e=>e.site)}var My=class{constructor(e,t,n,r){this.ctx=e,this.output=e.createGain(),this.output.connect(t),this.noise=n,this.setResort(r);let i=ey(e),a=ry(e),o=dy(e),s=(t,n,r)=>Array.from({length:t},()=>new Ay(e,n,this.output,r));this.driveVoices=s(yy,i,fy.drive),this.crowdVoices=s(by,a,fy.crowd),this.musicVoices=s(xy,o,fy.music),this.retargetIn=0,this.nextClatter=0,this.listener={x:0,y:0,z:0,rightX:1,rightZ:0}}setResort(e){this.sites=gy(e),this.crowdSites=this.sites.gatherings.map(e=>({...e,weight:e.crowd})),this.musicSites=this.sites.gatherings.filter(e=>e.music),this.driveSites=this.sites.drives.map(e=>({...e,weight:e.gain})),this.retargetIn=0}update(e,t,n,r,i,a,o){let{listener:s}=this;s.x=t,s.y=n,s.z=r,s.rightX=Math.cos(i),s.rightZ=Math.sin(i);let c=(1-Math.min(1,a/Dy)*Oy)*(o?ky:1);this.retargetIn-=e,this.retargetIn<=0&&(this.retargetIn=Cy,this.assign(this.driveVoices,this.driveSites,fy.drive.maxM,c),this.assign(this.crowdVoices,this.crowdSites,fy.crowd.maxM,c),this.assign(this.musicVoices,this.musicSites,fy.music.maxM,c)),this.scheduleClatter(c)}assign(e,t,n,r){let i=this.ctx.currentTime,a=jy(t,this.listener,e.length,n),o=a.filter(t=>!e.some(e=>e.site===t));for(let t of e){let e=a.includes(t.site)?t.site:o.shift()??null;t.drive(i,e,this.listener,r)}}scheduleClatter(e){let t=this.ctx.currentTime;if(t<this.nextClatter)return;let[n]=jy(this.sites.towers,this.listener,1,fy.clatter.maxM);if(!n){this.nextClatter=t+1;return}let r=n.x-this.listener.x,i=n.z-this.listener.z,a=Math.hypot(r,n.y-this.listener.y,i),o=_y(a,fy.clatter)*e,s=t+(1-(t/n.interval+n.phase)%1)*n.interval;if(o>.002){let e=a>.5?(r*this.listener.rightX+i*this.listener.rightZ)/a:0;this.clack(s,o,e,a),this.clack(s+Ey,o*.7,e,a)}this.nextClatter=s+Math.max(Ty,n.interval*.5)}clack(e,t,n,r){let{ctx:i}=this,a=i.createStereoPanner();a.pan.value=n*.8,a.connect(this.output);let o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.value=vy(r),o.connect(a);let s=i.createOscillator();s.type=`triangle`,s.frequency.setValueAtTime(240+Math.random()*70,e),s.frequency.exponentialRampToValueAtTime(120,e+.07);let c=i.createGain();c.gain.setValueAtTime(t,e),c.gain.exponentialRampToValueAtTime(4e-4,e+.11),s.connect(c).connect(o),s.start(e),s.stop(e+.12);let l=i.createBufferSource();l.buffer=this.noise;let u=i.createBiquadFilter();u.type=`bandpass`,u.frequency.value=1500,u.Q.value=2.4;let d=i.createGain();d.gain.setValueAtTime(t*.55,e),d.gain.exponentialRampToValueAtTime(4e-4,e+.06),l.connect(u).connect(d).connect(o),l.start(e,Math.random()*2,.08)}},Ny=.68,Py=.75,Fy=2750,Iy=22,Ly=12,Ry=400,zy=class{constructor(){this.ctx=null,this.enabled=!1,this.muted=!1,this.volume=1,this.master=null,this.bed=null,this.shots=null,this.noise=null,this.resortData=null,this.ambience=null,this.listenerOverride=null,this.ears={x:0,y:0,z:0,yaw:0},this.groanIn=Ly}init(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination),this.noise=Pv(this.ctx),this.bed=new Gv(this.ctx,this.noise,this.master),this.shots=new qv(this.ctx,this.noise,this.master),window.requestIdleCallback?window.requestIdleCallback(()=>this.startAmbience(),{timeout:Ry}):setTimeout(()=>this.startAmbience(),Ry))}setResort(e){this.resortData=e,this.ambience&&this.ambience.setResort(e)}setListener(e,t,n,r){if(e===void 0){this.listenerOverride=null;return}let i=this.ears;i.x=e,i.y=t,i.z=n,i.yaw=r,this.listenerOverride=i}startAmbience(){this.ambience=new My(this.ctx,this.master,this.noise,this.resortData)}setMasterLevel(e){let t=this.muted?0:Ny*this.volume;this.master.gain.setTargetAtTime(t,this.ctx.currentTime,e)}resumeContext(){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}unlock(){this.init(),this.ctx&&(this.resumeContext(),this.enabled=!0,this.muted||this.setMasterLevel(.15))}setVolume(e){this.volume=Math.max(0,Math.min(1,Number(e)||0)),this.muted=this.volume===0,this.ctx&&(this.volume>0&&this.resumeContext(),this.setMasterLevel(.06))}toggleMute(){return this.init(),this.ctx?(this.resumeContext(),this.enabled=!0,this.muted=!this.muted,!this.muted&&this.volume<=.01&&(this.volume=Py),this.setMasterLevel(.1),!this.muted):!1}get audible(){return!!this.ctx&&this.enabled&&!this.muted}playImpact(e=.6,t=!0,n=!1){this.audible&&this.shots.impact(e,t,n)}playPop(e=.5){this.audible&&this.shots.pop(e)}playAvalancheCrack(){this.audible&&this.shots.avalancheCrack()}playPolePlant(e=1,t=.7,n=!0){this.audible&&this.shots.polePlant(e,t,n)}playTreeWhoosh(e=.7,t=.7,n=18){this.audible&&this.shots.treeWhoosh(e,t,n)}playBootCreak(e=.5){this.audible&&this.shots.bootCreak(e)}update(e,t,n=null,r=.016){if(this.audible&&(this.bed.update(this.ctx.currentTime,e,t,n,r),this.updateDistantIce(e,n,r),this.ambience)){let n=this.listenerOverride??e;this.ambience.update(r,n.x,n.y,n.z,n.yaw,e.speed*3.6,t.id===`storm`)}}updateDistantIce(e,t,n){if(this.groanIn-=n,this.groanIn>0)return;this.groanIn=11+Math.random()*14;let r=e.speed*3.6<Iy&&!(t&&t.active);e.y>Fy&&r&&this.shots.distantIceGroan()}},By=3,Vy=7500,Hy=8,Uy=400,Wy=4,Gy=.09,Ky=72,qy=5,Jy=1.52,Yy=12e3,Xy=260,Zy=2,Qy=90,$y=.01,eb=.6,tb=7,nb=(e,t,n)=>e.has(t)||e.has(n)?1:0,rb=e=>Math.max(-1,Math.min(1,e));function ib(e,n){let r=new z,i=new z,a=new z,o=new z,s=new z,c=new t(0,0,0,`YXZ`),l=0,u=0,d=70,f=(e,t)=>Math.abs(e)<=23500&&Math.abs(t)<=23500,p=()=>{c.set(u,-l,0),e.quaternion.setFromEuler(c),e.position.copy(r);let t=r.y-n.sampleHeight(r.x,r.z),i=Nt.clamp(t*.04,Gy,4);(e.fov!==Ky||Math.abs(e.near-i)>e.near*.05)&&(e.fov=Ky,e.near=i,e.updateProjectionMatrix())};return{enter(){o.set(0,0,-1).applyQuaternion(e.quaternion),l=Math.atan2(o.x,-o.z),u=-.22,r.copy(e.position),r.y=Math.max(r.y,n.sampleHeight(r.x,r.z)+35),i.set(0,0,0),p()},exit(){e.near=Gy,e.fov=86,e.updateProjectionMatrix()},pose(){return{x:r.x,y:r.y,z:r.z,yaw:l,pitch:u}},setPose(e){r.set(e.x,Math.max(e.y,n.sampleHeight(e.x,e.z)+By),e.z),l=e.yaw,u=Nt.clamp(e.pitch,-1.52,Jy),i.set(0,0,0),p()},look(e,t){l+=e,u=Nt.clamp(u+t,-1.52,Jy)},adjustSpeed(e){d=Nt.clamp(d*Math.exp(-e*.0015),Hy,Uy)},update(e,t,c){let f=rb(nb(t,`KeyW`,`ArrowUp`)-nb(t,`KeyS`,`ArrowDown`)+c.fore),m=rb(nb(t,`KeyD`,`ArrowRight`)-nb(t,`KeyA`,`ArrowLeft`)+c.strafe),h=rb(nb(t,`Space`,`KeyE`)-nb(t,`KeyQ`,`ControlLeft`)+c.lift),g=d*(nb(t,`ShiftLeft`,`ShiftRight`)?Wy:1),_=Math.cos(u);if(o.set(Math.sin(l)*_,Math.sin(u),-Math.cos(l)*_),s.set(Math.cos(l),0,Math.sin(l)),a.set(0,0,0).addScaledVector(o,f).addScaledVector(s,m),a.y+=h,a.lengthSq()>1&&a.normalize(),a.multiplyScalar(g),e>0){i.lerp(a,1-Math.exp(-e*qy)),r.addScaledVector(i,e),r.x=Nt.clamp(r.x,-Yt,Yt),r.z=Nt.clamp(r.z,-Yt,Yt);let t=n.sampleHeight(r.x,r.z)+By;r.y<t&&(r.y=t,i.y=Math.max(0,i.y)),r.y>Vy&&(r.y=Vy,i.y=Math.min(0,i.y))}p()},focusPoint(e){return e.set(r.x+Math.sin(l)*45,r.z-Math.cos(l)*45)},canLandAt:f,spotAt(e,t){if(!f(e,t))return null;let r=n.sampleTerrain(e,t);return{x:e,z:t,yaw:r.slopeDeg>3&&Math.hypot(r.gx,r.gz)>.001?Math.atan2(-r.gx,r.gz):l}},landingSpot(){return this.spotAt(r.x,r.z)},aimPoint(e){let t=Math.cos(u),i=Math.sin(l)*t,a=Math.sin(u),o=-Math.cos(l)*t,s=e=>r.y+a*e-n.sampleHeight(r.x+i*e,r.z+o*e),c=0,d=Zy;for(let t=0;t<Xy&&d<Yy;t++){let t=s(d);if(t<=0){let t=c,a=d;for(let e=0;e<tb;e++){let e=(t+a)/2;s(e)>0?t=e:a=e}let l=r.x+i*a,u=r.z+o*a;return e.set(l,n.sampleHeight(l,u),u),!0}c=d,d+=Nt.clamp(t*eb,Zy+d*$y,Qy)}return!1},get speed(){return i.length()},get yaw(){return l}}}var ab=`(pointer: coarse) and (hover: none)`,ob=()=>window.matchMedia(ab).matches;function sb(){return window.navigator.standalone===!0||window.matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches}function cb(){let e=window.navigator.userAgent;return/iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&window.navigator.maxTouchPoints>1}function lb(){if(!ob()||sb()||document.fullscreenElement)return;let e=document.documentElement;document.fullscreenEnabled&&typeof e.requestFullscreen==`function`&&e.requestFullscreen({navigationUI:`hide`}).then(ub,()=>{})}function ub(){let e=window.screen.orientation;e&&typeof e.lock==`function`&&e.lock(`landscape`).catch(()=>{})}function db(e,t){let n=window.matchMedia(`${ab} and (orientation: portrait)`);n.addEventListener(`change`,()=>{n.matches&&e.started&&!e.userPaused&&t()})}var fb=`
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
`,pb=[[`ski`,`Лыжи`],[`board`,`Сноуборд`],[`jacket`,`Куртка`],[`pants`,`Штаны`],[`gloves`,`Перчатки`],[`helmet`,`Шлем`],[`goggles`,`Маска`],[`poles`,`Палки`],[`map`,`Трассы`]],mb={jacket:Bt,pants:fe,gloves:Pt,helmet:Re,goggles:Ut,poles:u},hb={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},gb={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},_b=e=>e.rgb?`rgb(${e.rgb.join(`,`)})`:`#${e.hex.toString(16).padStart(6,`0`)}`,vb=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r};function yb(e){let t=vb(`div`,`lk-stats`),n=[[`Скорость`,1/e.glide,.92,1.18],[`Сцепление`,e.grip,.85,1.2],[`Поворот`,e.turn,.78,1.34],[`Целина`,e.float,.68,1.52],[`Прыжок`,e.pop,.88,1.34]];for(let[e,r,i,a]of n){let n=vb(`div`,`lk-stat`);n.append(vb(`span`,``,e));let o=vb(`div`,`lk-bar`),s=document.createElement(`i`);s.style.width=`${Math.round(18+(r-i)/(a-i)*82)}%`,o.append(s),n.append(o),t.append(n)}return t}function bb({gear:e,resort:t,onChange:n,onOpen:r,onClose:i,onRide:a,onPiste:o,isPisteHidden:s=()=>!1}){let c=document.createElement(`style`);c.textContent=fb,document.head.append(c);let l=vb(`div`);l.id=`locker`,l.setAttribute(`role`,`dialog`),l.setAttribute(`aria-label`,`Снаряжение`);let u=vb(`div`);u.id=`lockerPanel`;let d=vb(`div`,`lk-head`),f=vb(`div`),p=vb(`div`,`lk-title`,`СНАРЯЖЕНИЕ`),m=vb(`div`,`lk-sub`);f.append(p,m);let h=vb(`button`,`lk-close`,`×`);h.type=`button`,h.title=`Закрыть (I / Esc)`,h.setAttribute(`aria-label`,`Закрыть`),d.append(f,h);let g=vb(`div`,`lk-tabs`);g.setAttribute(`role`,`tablist`);let _=vb(`div`,`lk-body`),v=vb(`button`,`lk-go`,`На склон`);v.type=`button`,u.append(d,g,_,v),l.append(u),document.body.append(l);let y=e.discipline===`board`?`board`:`ski`,b=!1,x=new Map,S=()=>{let t=he(e);m.textContent=`${e.discipline===`board`?`Сноуборд`:`Лыжи`}: ${t.name} · ${t.lengthCm} см`},C=(t,r)=>{let i=t===`ski`==(e.discipline===`ski`);for(let a of r){let r=vb(`button`,`lk-card${i&&e[t]===a.id?` sel`:``}`);r.type=`button`;let o=vb(`div`,`lk-card-top`),s=vb(`span`,`lk-deck`),c=a.art||{base:`#d9dee6`,accent:`#e64e24`};s.style.background=`linear-gradient(90deg, ${c.base} 0 58%, ${c.accent} 58% 74%, ${c.base} 74%)`;let l=vb(`div`);l.append(vb(`div`,`lk-name`,a.name),vb(`div`,`lk-type`,`${a.type} · ${a.lengthCm} см · талия ${a.waistMm} мм`)),o.append(s,l),r.append(o,vb(`div`,`lk-desc`,a.desc),yb(a.mods)),r.addEventListener(`click`,()=>{e[t]=a.id,e.discipline=t,n(),E()}),_.append(r)}},w=t=>{t===`poles`&&e.discipline===`board`&&_.append(vb(`div`,`lk-note`,`На сноуборде палки не нужны. Цвет применится, когда вернёшься на лыжи.`));let r=vb(`div`,`lk-swatches`);for(let i of mb[t]){let a=vb(`button`,`lk-swatch${e[t]===i.id?` sel`:``}`);a.type=`button`;let o=vb(`span`,`lk-dot`);o.style.background=_b(i),a.append(o,document.createTextNode(i.name)),a.addEventListener(`click`,()=>{e[t]=i.id,n(),E()}),r.append(a)}_.append(r)},T=()=>{let e=t.pisteAreas??[],n=[...t.pistes.flatMap(e=>e.points.map(e=>[e[0],e[1]])),...e.flatMap(e=>e.points),...t.lifts.flatMap(e=>e.points.map(e=>[e.x,e.z]))],r=n.map(e=>e[0]),i=n.map(e=>e[1]),c=Math.min(...r)-70,l=Math.min(...i)-70,u=Math.max(...r)-c+70,d=Math.max(...i)-l+70,f=`http://www.w3.org/2000/svg`,p=document.createElementNS(f,`svg`);p.id=`lockerMap`,p.setAttribute(`viewBox`,`${c} ${l} ${u} ${d}`),p.style.aspectRatio=`${u} / ${d}`,p.setAttribute(`role`,`img`),p.setAttribute(`aria-label`,`Карта трасс и подъёмников ${K.nameOf}`);for(let t of e){let e=document.createElementNS(f,`polygon`);e.setAttribute(`points`,t.points.map(e=>`${e[0]},${e[1]}`).join(` `)),e.setAttribute(`fill`,hb[t.difficulty]||hb.easy),e.setAttribute(`fill-opacity`,`0.3`),e.setAttribute(`pointer-events`,`none`),p.append(e)}for(let e of t.pistes){if(s(e))continue;let t=document.createElementNS(f,`polyline`);t.setAttribute(`class`,`pst`),t.setAttribute(`points`,e.points.map(e=>`${e[0]},${e[1]}`).join(` `)),t.setAttribute(`stroke`,hb[e.difficulty]||hb.easy),t.setAttribute(`stroke-width`,e.groomed?20:11),e.groomed||t.setAttribute(`stroke-dasharray`,`26 22`);let n=document.createElementNS(f,`title`);n.textContent=`${e.name||`Трасса`} · ${gb[e.difficulty]||``} · ${Math.round(e.length)} м`,t.append(n),t.addEventListener(`click`,()=>o(e)),p.append(t)}t.lifts.forEach((e,t)=>{let n=document.createElementNS(f,`polyline`);n.setAttribute(`class`,`lft`),n.setAttribute(`points`,e.points.map(e=>`${e.x},${e.z}`).join(` `));let r=document.createElementNS(f,`title`);r.textContent=`${e.name} · ${Math.round(e.baseElev)}→${Math.round(e.topElev)} м`,n.append(r),n.addEventListener(`click`,()=>a(t)),p.append(n)}),_.append(p);let m=vb(`div`,`lk-legend`);for(let e of[`novice`,`easy`,`intermediate`,`advanced`,`freeride`]){let t=vb(`span`),n=document.createElement(`i`);n.style.background=hb[e],t.append(n,document.createTextNode(gb[e])),m.append(t)}_.append(m,vb(`div`,`lk-note`,`Нажми на трассу, чтобы встать на её старт, или на линию канатки, чтобы подняться.`)),_.append(vb(`div`,`lk-h`,`КАНАТНЫЕ ДОРОГИ`)),t.lifts.forEach((e,t)=>{let n=vb(`div`,`lk-row`),r=vb(`div`);r.append(vb(`b`,``,e.name),vb(`span`,``,`${Math.round(e.baseElev)} → ${Math.round(e.topElev)} м · ${Math.round(e.length)} м · ${e.seats}-местная`));let i=vb(`button`,`lk-mini`,`Подняться`);i.type=`button`,i.addEventListener(`click`,()=>a(t)),n.append(r,i),_.append(n)})};function E(){S();for(let[e,t]of x)t.classList.toggle(`active`,e===y),t.setAttribute(`aria-selected`,e===y?`true`:`false`);_.replaceChildren(),y===`ski`?C(`ski`,Lt):y===`board`?C(`board`,Ne):y===`map`?T():w(y),_.scrollTop=0}for(let[e,t]of pb){let n=vb(`button`,`lk-tab`,t);n.type=`button`,n.setAttribute(`role`,`tab`),n.addEventListener(`click`,()=>{y=e,E()}),x.set(e,n),g.append(n)}let D=()=>{b&&(b=!1,l.classList.remove(`open`),i())},O=(e=null)=>{e&&(y=e),b||(b=!0,l.classList.add(`open`),r()),E()};h.addEventListener(`click`,D),v.addEventListener(`click`,()=>{lb(),D()});for(let e of[`pointerdown`,`mousedown`,`click`,`wheel`,`touchstart`])u.addEventListener(e,e=>e.stopPropagation());return{open:O,close:D,isOpen:()=>b,toggle:()=>b?D():O()}}var xb=`skisim_minimap_v1`,Sb=1e3/15,Cb=2,wb=2048,Tb=[{radius:320,contour:20,majorEvery:5,gridStep:1,piste:3.4,freeride:2,lift:2,station:3.6},{radius:900,contour:50,majorEvery:5,gridStep:2,piste:2.2,freeride:1.3,lift:1.4,station:2.6}],Eb={novice:`#2f9e44`,easy:`#1c64d8`,intermediate:`#d9262e`,advanced:`#15181d`,freeride:`#f08c00`},Db=`#d9472f`,Ob=`#8d9fb4`,kb=`#35bdb3`,Ab=`rgba(255,255,255,0.86)`,jb=`66`,Mb=`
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
`,Nb=(e,t,n)=>Math.min(n,Math.max(t,e)),Pb=e=>Math.atan2(Math.sin(e),Math.cos(e));function Fb(){let e={visible:!0,mode:`north`,zoom:0};try{let t=window.localStorage&&window.localStorage.getItem(xb);if(t){let n=JSON.parse(t);typeof n.visible==`boolean`&&(e.visible=n.visible),(n.mode===`north`||n.mode===`course`)&&(e.mode=n.mode),(n.zoom===0||n.zoom===1)&&(e.zoom=n.zoom)}}catch{}return e}function Ib(e){try{window.localStorage&&window.localStorage.setItem(xb,JSON.stringify(e))}catch{}}var Lb=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n};function Rb(e,t,n=J){let r=Lb(t,t),i=r.getContext(`2d`),a=i.createImageData(t,t),o=a.data,s=1.7/(2*(2*n/(t-1))),c=Math.hypot(.55,.68,.48),l=-.55/c,u=.68/c,d=-.48/c;for(let n=0;n<t;n++){let r=n>0?-t:0,i=n<t-1?t:0;for(let a=0;a<t;a++){let c=n*t+a,f=(e[c+ +(a<t-1)]-e[c-+(a>0)])*s,p=(e[c+i]-e[c+r])*s,m=Nb(.64+((-f*l+u-p*d)/Math.sqrt(f*f+1+p*p)-u)*1.3,0,1),h=c*4;o[h]=92+156*m,o[h+1]=112+138*m,o[h+2]=140+113*m,o[h+3]=255}}return i.putImageData(a,0,0),r}var zb=[null,[3,2],[2,1],[3,1],[0,1],null,[0,2],[3,0],[3,0],[0,2],null,[0,1],[3,1],[2,1],[3,2],null];function Bb(e,t,n,r){let i=2*J/(t-1),a=r.gridStep,o=Nb(Math.floor((n.x0+J)/i),a,t-1-a),s=Nb(Math.floor((n.z0+J)/i),a,t-1-a),c=Nb(Math.ceil((n.x1+J)/i),a,t-1-a),l=Nb(Math.ceil((n.z1+J)/i),a,t-1-a),u=Math.floor((c-o)/a)+1,d=Math.floor((l-s)/a)+1,f=new Float32Array(u*d);for(let n=0;n<d;n++){let r=s+n*a;for(let i=0;i<u;i++){let s=o+i*a,c=0;for(let n=-a;n<=a;n++)for(let i=-a;i<=a;i++)c+=e[(r+n)*t+s+i];f[n*u+i]=c/((2*a+1)*(2*a+1))}}let p=new Path2D,m=new Path2D,h=i*a,g=-J+o*i,_=-J+s*i,v=[0,0,0,0],y=[0,0,0,0],b=(e,t,n)=>{e.moveTo(v[t],y[t]),e.lineTo(v[n],y[n])};for(let e=0;e<d-1;e++)for(let t=0;t<u-1;t++){let n=e*u+t,i=f[n],a=f[n+1],o=f[n+u],s=f[n+u+1],c=Math.min(i,a,s,o),l=Math.floor(Math.max(i,a,s,o)/r.contour);for(let n=Math.ceil(c/r.contour);n<=l;n++){let c=n*r.contour,l=(i>=c?8:0)|(a>=c?4:0)|(s>=c?2:0)|o>=c;if(l===0||l===15)continue;let u=g+t*h,d=_+e*h,f=(e,t)=>e===t?.5:Nb((c-e)/(t-e),0,1);v[0]=u+f(i,a)*h,y[0]=d,v[1]=u+h,y[1]=d+f(a,s)*h,v[2]=u+f(o,s)*h,y[2]=d+h,v[3]=u,y[3]=d+f(i,o)*h;let x=n%r.majorEvery===0?m:p;if(l===5||l===10){let e=(i+a+s+o)/4>=c;l===5===e?(b(x,3,0),b(x,2,1)):(b(x,0,1),b(x,3,2))}else{let e=zb[l];b(x,e[0],e[1])}}}return{minor:p,major:m}}function Vb(e,t,n,r,i,a,o,s){let c=o.radius*1.3,l={x0:Math.max(-J,a.x0-c),z0:Math.max(-J,a.z0-c),x1:Math.min(J,a.x1+c),z1:Math.min(J,a.z1+c)},u=l.x1-l.x0,d=l.z1-l.z0,f=Math.min(s/(2*o.radius),wb/Math.max(u,d)),p=Lb(Math.ceil(u*f),Math.ceil(d*f)),m=p.getContext(`2d`,{alpha:!1}),h=(n-1)/(2*J);m.imageSmoothingEnabled=!0,m.imageSmoothingQuality=`high`,m.drawImage(e,(l.x0+J)*h,(l.z0+J)*h,u*h,d*h,0,0,u*f,d*f),m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f),m.lineCap=`round`,m.lineJoin=`round`;let g=Bb(t,n,l,o);m.strokeStyle=`rgba(46,68,100,0.40)`,m.lineWidth=.8/f,m.stroke(g.minor),m.strokeStyle=`rgba(34,54,84,0.78)`,m.lineWidth=1.3/f,m.stroke(g.major),m.fillStyle=`#39414f`;for(let e of r.buildings){let t=Math.max(e.w,2.2/f),n=Math.max(e.d,2.2/f),r=Math.cos(e.angle),i=Math.sin(e.angle);m.setTransform(f*r,f*i,-f*i,f*r,(e.x-l.x0)*f,(e.z-l.z0)*f),m.fillRect(-t/2,-n/2,t,n)}m.setTransform(f,0,0,f,-l.x0*f,-l.z0*f);for(let e of i.areas)m.fillStyle=e.fill,m.fill(e.path);let _=[...i.pistes].sort((e,t)=>Number(e.groomed)-Number(t.groomed));m.strokeStyle=`rgba(255,255,255,0.86)`;for(let e of _)m.lineWidth=((e.groomed?o.piste:o.freeride)+1.8)/f,m.stroke(e.path);for(let e of _)m.strokeStyle=e.color,m.lineWidth=(e.groomed?o.piste:o.freeride)/f,m.setLineDash(e.groomed?[]:[7/f,5/f]),m.stroke(e.path);m.setLineDash([]);for(let e of i.lifts){m.strokeStyle=`rgba(255,255,255,0.9)`,m.lineWidth=(o.lift+1.6)/f,m.stroke(e.path),m.strokeStyle=`#14181f`,m.lineWidth=o.lift/f,m.setLineDash([6/f,3.5/f]),m.stroke(e.path),m.setLineDash([]);for(let t of e.stations)m.beginPath(),m.arc(t.x,t.z,o.station/f,0,Math.PI*2),m.fillStyle=`#14181f`,m.fill(),m.strokeStyle=`#ffffff`,m.lineWidth=1.2/f,m.stroke()}return{canvas:p,k:f,x0:l.x0,z0:l.z0,x1:l.x1,z1:l.z1}}function Hb(e){let t=e.replace(/\s*подъ[её]мник\s*/i,` `).trim();return t?t[0].toUpperCase()+t.slice(1):e}function Ub(e){return e<100?`${Math.round(e/5)*5} м`:e<1e3?`${Math.round(e/10)*10} м`:`${(e/1e3).toFixed(1).replace(`.`,`,`)} км`}var Wb={update(){},toggle(){},setMode(){},setZoom(){},redraw(){},setProgress(){},isVisible:()=>!1,stats:()=>null};function Gb(e,t=null){let n=e.meta&&e.meta.resort,r=document.getElementById(`hud`);if(!n||!r||!e.coreElev)return Wb;let i=performance.now(),a=Fb(),o=Nb(window.devicePixelRatio||1,1,Cb),s=o*(window.matchMedia(`(pointer: coarse), (hover: none), (max-width: 1080px)`).matches?140:184),c=n.pistes.map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),{id:e.id,path:t,groomed:!!e.groomed,color:Eb[e.difficulty]||Eb.easy}}),l=(n.pisteAreas??[]).map(e=>{let t=new Path2D;return e.points.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),{path:t,fill:`${Eb[e.difficulty]||Eb.easy}${jb}`}}),u=n.lifts.map(e=>{let t=new Path2D;e.points.forEach((e,n)=>n?t.lineTo(e.x,e.z):t.moveTo(e.x,e.z));let n=e.points[0],r=e.points[e.points.length-1];return{path:t,base:n,top:r,name:e.name,short:Hb(e.name),stations:e.points.filter(e=>e.kind===`station`),bearing:Math.atan2(r.x-n.x,-(r.z-n.z))}}),d={x0:1/0,z0:1/0,x1:-1/0,z1:-1/0},f=(e,t)=>{d.x0=Math.min(d.x0,e),d.x1=Math.max(d.x1,e),d.z0=Math.min(d.z0,t),d.z1=Math.max(d.z1,t)};n.pistes.forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),(n.pisteAreas??[]).forEach(e=>e.points.forEach(e=>f(e[0],e[1]))),n.lifts.forEach(e=>e.points.forEach(e=>f(e.x,e.z))),n.buildings.forEach(e=>f(e.x,e.z));let p=e.coreSize,m=Rb(e.coreElev,p),h=new Set(t?.hidden||[]),g={pistes:c.filter(e=>!h.has(e.id)),lifts:u,areas:l},_=Tb.map(t=>Vb(m,e.coreElev,p,n,g,d,t,s)),v=Lb(512,512),y=v.getContext(`2d`,{alpha:!1});y.imageSmoothingQuality=`high`,y.drawImage(m,0,0,512,512);let b=Rb(e.outerElev,e.outerSize,Y);m.width=0,m.height=0;let x=performance.now()-i,S=document.createElement(`style`);S.textContent=Mb,document.head.append(S);let C=document.createElement(`div`);C.id=`minimap`,C.setAttribute(`role`,`group`),C.setAttribute(`aria-label`,`Мини-карта курорта`);let w=document.createElement(`canvas`);w.setAttribute(`role`,`img`),w.setAttribute(`aria-label`,`Карта трасс и канаток вокруг игрока`);let T=w.getContext(`2d`,{alpha:!1}),E=e=>{let t=document.createElement(`button`);return t.type=`button`,t.className=`mm-btn ${e}`,t},D=E(`mm-mode`),O=E(`mm-zoom`),k=document.createElement(`div`);k.className=`mm-cap`;let A=document.createElement(`span`);A.className=`mm-name`;let j=document.createElement(`span`);j.className=`mm-dist`,k.append(A,j);let M=document.createElement(`div`);M.className=`mm-progress`,C.append(w,D,O,M,k),r.append(C);let N=document.getElementById(`btnMinimap`),P=(e,t,n,r)=>{let i=Math.ceil(e*o),a=Lb(i,i),s=a.getContext(`2d`);return s.setTransform(o,0,0,o,i/2,i/2),s.lineJoin=`round`,s.lineWidth=r,s.strokeStyle=`#ffffff`,s.stroke(t),s.fillStyle=n,s.fill(t),a},ee=new Path2D;ee.arc(0,0,4.5,0,Math.PI*2);let F=P(28,new Path2D(`M0 -10 L7 8 L0 4.4 L-7 8 Z`),`#d6336c`,2.4),te=P(18,new Path2D(`M0 -8 L4.6 4.5 L0 2.2 L-4.6 4.5 Z`),Db,1.6),I=P(14,ee,Db,1.6),ne=(e,t,n,r)=>{let i=Math.cos(r),a=Math.sin(r);T.setTransform(i,a,-a,i,t,n),T.drawImage(e,-e.width/2,-e.height/2)},L=Math.ceil(16*o),R=Lb(L,L);{let e=R.getContext(`2d`);e.scale(o,o),e.fillStyle=`rgba(8,14,26,0.78)`,e.beginPath(),e.arc(8,8,7.5,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.font=`700 10px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`С`,8,8.5)}let re=!1,ie=!0,ae=!0,oe=!1,se=-1/0,z=0,ce=0,le=0,B=0,ue=0,de=0,fe=0,pe=-1,me=``,he=``,ge=-1,_e=0,V=0,ve=0,ye=0,be=()=>{D.textContent=a.mode===`north`?`С↑`:`↻`,D.title=a.mode===`north`?`Север вверху. Нажми: по движению`:`По движению. Нажми: север вверху`,D.setAttribute(`aria-label`,D.title),O.textContent=a.zoom===0?`−`:`+`,O.title=a.zoom===0?`Отдалить карту`:`Приблизить карту`,O.setAttribute(`aria-label`,O.title),N&&(N.classList.toggle(`active`,a.visible),N.setAttribute(`aria-pressed`,a.visible?`true`:`false`))},xe=()=>{ae=!1;let e=document.querySelector(`[data-map-anchor]`);if(e){let t=e.getBoundingClientRect();C.style.setProperty(`--mm-above`,`${Math.max(0,Math.ceil(window.innerHeight-t.top+8))}px`)}let t=Math.max(2,Math.round(w.clientWidth*o));w.width!==t&&(w.width=t,w.height=t,T.imageSmoothingEnabled=!0)},Se=e=>{if(!oe)B=pe>=0?u[pe].bearing:fe;else{let t=ue-ce,n=de-le,r=Math.hypot(t,n);if(r>Math.max(20,90*e))B=pe>=0?u[pe].bearing:fe;else{let i=fe;pe>=0?i=u[pe].bearing:r>1.3*e&&(i=Math.atan2(t,-n)),B=Pb(B+Pb(i-B)*(1-Math.exp(-e*10)))}}oe=!0,ce=ue,le=de},H=()=>{if(pe>=0){ge=pe;let e=u[pe].top;_e=Math.hypot(e.x-ue,e.z-de)}else{let e=-1,t=1/0;for(let n=0;n<u.length;n++){let r=u[n].base.x-ue,i=u[n].base.z-de,a=r*r+i*i;a<t&&(t=a,e=n)}ge=e,_e=Math.sqrt(t)}let e=ge>=0?u[ge].short:``,t=ge>=0?`${pe>=0?`↑ `:``}${Ub(_e)}`:``;e!==me&&(me=e,A.textContent=e,A.title=ge>=0?u[ge].name:``),t!==he&&(he=t,j.textContent=t)},Ce=()=>{ae&&xe();let e=w.width,t=w.height,n=Tb[a.zoom],r=_[a.zoom],i=e/(2*n.radius),s=a.mode===`course`?-B:0,c=Math.cos(s),l=Math.sin(s),d=i*c,f=i*l,p=e/2,m=a.mode===`course`?t*.64:t/2,h=p-d*ue+f*de,g=m-f*ue-d*de,y=Math.hypot(e/2,Math.max(m,t-m))/i,x=ue-y,S=ue+y,C=de-y,E=de+y;T.setTransform(d,f,-f,d,h,g),(x<r.x0||S>r.x1||C<r.z0||E>r.z1)&&(T.fillStyle=Ob,T.setTransform(1,0,0,1,0,0),T.fillRect(0,0,e,t),T.setTransform(d,f,-f,d,h,g),T.drawImage(b,-Y,-Y,2*Y,2*Y),T.drawImage(v,-J,-J,2*J,2*J));let D=Math.max(0,Math.floor((x-r.x0)*r.k)),O=Math.max(0,Math.floor((C-r.z0)*r.k)),k=Math.min(r.canvas.width,Math.ceil((S-r.x0)*r.k)),A=Math.min(r.canvas.height,Math.ceil((E-r.z0)*r.k));k>D&&A>O&&T.drawImage(r.canvas,D,O,k-D,A-O,r.x0+D/r.k,r.z0+O/r.k,(k-D)/r.k,(A-O)/r.k);let j=ge>=0?u[ge]:null;if(j){T.lineCap=`butt`,T.lineJoin=`miter`,T.strokeStyle=Db,T.lineWidth=3*o/i,T.stroke(j.path);let n=pe>=0?j.top:j.base,r=d*n.x-f*n.z+h,a=f*n.x+d*n.z+g,s=r-e/2,c=a-t/2,l=e/2-11*o,u=Math.hypot(s,c);u>l?ne(te,e/2+s/u*l,t/2+c/u*l,Math.atan2(s,-c)):ne(I,r,a,0)}if(T.setTransform(1,0,0,1,0,0),a.mode===`course`){let n=e/2-11*o;T.drawImage(R,e/2+Math.sin(s)*n-L/2,t/2-Math.cos(s)*n-L/2)}ne(F,p,m,a.mode===`course`?0:B),T.setTransform(1,0,0,1,0,0)},we=e=>{let t=performance.now(),n=Nb((e-z)/1e3,.001,.25);z=e,se=e,ie=!1,Se(n),H(),Ce();let r=performance.now()-t;V++,ve+=r,r>ye&&(ye=r)},Te=e=>{e!==re&&(re=e,C.style.display=e?`block`:`none`,e&&(ae=!0,ie=!0,oe=!1))},Ee=(e,t,n,r,i=-1)=>{let o=r&&a.visible;if(Te(o),!o)return;ue=e,de=t,fe=n,i!==pe&&(pe=i<u.length?i:-1,ie=!0);let s=performance.now();if(!(!ie&&s-se<Sb)){if(!ie&&oe&&e===ce&&t===le){let e=pe>=0?u[pe].bearing:n;if(Math.abs(Pb(e-B))<.003){se=s;return}}we(s)}},De=(e,t)=>{_.forEach((n,r)=>{let i=n.canvas.getContext(`2d`),a=e.groomed?Tb[r].piste:Tb[r].freeride;i.setTransform(n.k,0,0,n.k,-n.x0*n.k,-n.z0*n.k),i.lineCap=`round`,i.lineJoin=`round`,i.setLineDash([]),i.strokeStyle=t?kb:Ab,i.lineWidth=(a+(t?3.4:1.8))/n.k,i.stroke(e.path),i.strokeStyle=e.color,i.lineWidth=a/n.k,i.setLineDash(e.groomed?[]:[7/n.k,5/n.k]),i.stroke(e.path),i.setLineDash([])})},Oe=new Set,ke=e=>{for(let t of c){let n=e.hidden.has(t.id),r=e.done.has(t.id),i=h.has(t.id)&&!n;i&&h.delete(t.id),!n&&(i||r&&!Oe.has(t.id))&&De(t,r),r&&Oe.add(t.id)}let{done:t,total:n,foundSecrets:r,totalSecrets:i}=e.counts;if(M.textContent=`${t} из ${n}`,r>0){let e=document.createElement(`span`);e.textContent=` · тропы ${r}/${i}`,M.append(e)}M.title=`Пройдено трасс: ${t} из ${n}. Найдено троп: ${r} из ${i}`,ie=!0},Ae=()=>{Ib(a),be(),ie=!0},je=()=>{a.visible=!a.visible,Ae(),a.visible||Te(!1)},Me=e=>{(e===`north`||e===`course`)&&(a.mode=e,Ae())},Ne=e=>{(e===0||e===1)&&(a.zoom=e,Ae())},Pe=(e,t)=>{for(let t of[`pointerdown`,`mousedown`,`touchstart`])e.addEventListener(t,e=>e.stopPropagation(),{passive:!0});e.addEventListener(`click`,n=>{n.stopPropagation(),t(),e.blur()})};Pe(D,()=>Me(a.mode===`north`?`course`:`north`)),Pe(O,()=>Ne(+(a.zoom===0))),N&&Pe(N,je),window.addEventListener(`resize`,()=>{ae=!0,ie=!0});let Fe=document.querySelector(`[data-map-anchor]`);Fe&&typeof ResizeObserver==`function`&&new ResizeObserver(()=>{ae=!0,ie=!0}).observe(Fe),be(),t&&ke(t);let Ie={update:Ee,setProgress:ke,toggle:je,setMode:Me,setZoom:Ne,isVisible:()=>a.visible,redraw:()=>{re&&we(performance.now())},stats:()=>({bakeMs:+x.toFixed(1),redraws:V,avgMs:V?+(ve/V).toFixed(4):0,maxMs:+ye.toFixed(3),shown:re,mode:a.mode,zoom:a.zoom,heading:+(B*180/Math.PI).toFixed(1),nearest:ge>=0?u[ge].name:null,nearestDist:+_e.toFixed(1),caption:`${me} · ${he}`,progress:M.textContent,hiddenRuns:h.size,layers:_.map(e=>[e.canvas.width,e.canvas.height])}),resetStats:()=>{V=0,ve=0,ye=0}};return window.__SKI_MINIMAP__=Ie,Ie}var Kb=1,qb=2,Jb=3,Yb=4,Xb=1.1,Zb=.8,Qb=3.2,$b=3.5,ex=4.6,tx=.9,nx=44,rx=3.5,ix=1.6,ax=7.8,ox=1.9,sx=180,cx=2.6,lx=25,ux=16,dx=.7,fx=4,px=(e,t)=>(e%t+t)%t;function mx(e,t){let n=qs(e.filter((t,n)=>n===0||Math.hypot(t.x-e[n-1].x,t.z-e[n-1].z)>.6)),r=n.points.length,i={n:r,step:n.step,length:n.length,x:new Float32Array(r),y:new Float32Array(r),z:new Float32Array(r),nx:new Float32Array(r),ny:new Float32Array(r),nz:new Float32Array(r),yaw:new Float32Array(r)};for(let e=0;e<r;e++){let a=n.points[e],o=n.points[Math.min(r-1,e+1)],s=n.points[Math.max(0,e-1)],c=(t(a.x+dx,a.z)-t(a.x-dx,a.z))/(2*dx),l=(t(a.x,a.z+dx)-t(a.x,a.z-dx))/(2*dx),u=1/Math.sqrt(c*c+1+l*l);i.x[e]=a.x,i.y[e]=t(a.x,a.z),i.z[e]=a.z,i.nx[e]=-c*u,i.ny[e]=u,i.nz[e]=-l*u,i.yaw[e]=Math.atan2(o.x-s.x,-(o.z-s.z))}return i}function hx(e,t){let n=null,r=18;for(let i of e){if(!i.groomed)continue;let e=i.points[0][2]>=i.points[i.points.length-1][2]?i.points:i.points.slice().reverse();for(let i=0;i<e.length-2;i++){let a=Math.hypot(e[i][0]-t.x,e[i][1]-t.z);a<r&&(r=a,n={pts:e,k:i})}}let i=[];if(!n)return i;let a=0;for(let e=n.k+1;e<n.pts.length&&a<sx;e++)a+=Math.hypot(n.pts[e][0]-n.pts[e-1][0],n.pts[e][1]-n.pts[e-1][1]),(e%3==0||a>=sx)&&i.push({x:n.pts[e][0],z:n.pts[e][1]});return i}function gx(e,t){let n=[],r=-t.f.y,i=t.f.x;for(let a=0;a<Math.min(e.seats,fx);a++){let o=e.seats===1?0:-e.seats*.29+.29+a*.58;n.push({x:t.p.x+r*o+t.f.x*.12,z:t.p.z+i*o+t.f.y*.12})}return n}function _x({terrainData:e,resort:t,lines:n,arrays:r,count:i,rng:a}){let{X:o,Y:s,Z:c,YAW:l,NX:u,NY:d,NZ:f,TINT:p}=r,m=new Uint8Array(i),h=new Float32Array(i),g=new Float32Array(i),_=new Float32Array(i),v=new Float32Array(i),y=new Float32Array(i),b=new Int8Array(i),x=new Float32Array(i),S=new Float32Array(i),C=new Float32Array(i),w=[];for(let r of n){let{lift:n,spots:i,members:o}=r,s=t.liftSites.get(n);if(!s||!n.chairSlots)continue;let{board:c,unload:l}=s,u=i.length,d=new Float32Array(u),f=new Float32Array(u*3);i.forEach((t,n)=>{let r=e.sampleTerrain(t.x,t.z);d[n]=r.y,f[n*3]=r.nx*.5,f[n*3+1]=r.ny*.5+.5,f[n*3+2]=r.nz*.5});let p=(t,n)=>c.height(t,n,e.sampleHeight(t,n)),h=(t,n)=>l.height(t,n,e.sampleHeight(t,n)),g=i[0],_=gx(n,c).map(e=>mx(Math.hypot(g.x-c.end.x,g.z-c.end.z)>3?[g,c.end,e]:[g,e],p)),v=l.route({x:l.stand.x,z:l.stand.z});v.push(...hx(e.meta.resort.pistes,n.exit));let x=mx(v,h),S=i[u-1],C=u>1?S.x-i[u-2].x:-n.base.dirX,T=u>1?S.z-i[u-2].z:-n.base.dirZ,E=Math.hypot(C,T)||1,D={lift:n,board:c,unload:l,spots:i,spotY:d,spotN:f,size:u,boardTracks:_,exitTrack:x,arriveTrack:mx([{x:S.x+C/E*nx,z:S.z+T/E*nx},{x:S.x+C/E*nx*.45,z:S.z+T/E*nx*.45},S],(t,n)=>e.sampleHeight(t,n)),faceYaw:Math.atan2(-C/E,T/E),order:new Int16Array(u),lineN:0,incoming:0,cooldown:0,pool:new Int16Array(o.length),poolN:0,waiting:new Int16Array(fx),waitN:0,waitChair:-1,boardChair:0,unloadChair:0};o.forEach((e,t)=>{y[e]=a()*Math.PI*2,b[e]=w.length,t<u?(D.order[D.lineN++]=e,m[e]=Kb):(D.pool[D.poolN++]=e,m[e]=0)}),D.boardChair=px(Math.floor((c.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),D.unloadChair=px(Math.floor((l.s-n.phase)/(n.loop.length/n.chairCount)),n.chairCount),w.push(D)}let T=new Float64Array(3),E=(e,t)=>{m[t]=0,e.pool[e.poolN++]=t},D=(e,t)=>{let n=e.lift.chairSlots[t].riders.length;e.waitChair=t,e.waitN=0;let r=Math.min(n,e.lineN,fx,e.boardTracks.length);for(let t=0;t<r;t++){let n=e.order[t];m[n]=qb,_[n]=0,x[n]=o[n],S[n]=s[n],C[n]=c[n],e.waiting[e.waitN++]=n}for(let t=r;t<e.lineN;t++)e.order[t-r]=e.order[t];e.lineN-=r},O=(e,t)=>{if(t===e.waitChair&&t===e.lift.playerChair)e.waitChair=px(t-1,e.lift.chairCount);else{if(t===e.waitChair){let n=e.lift.chairSlots[t].riders;for(let t=0;t<e.waitN;t++){let r=e.waiting[t],i=n[t];if(i){let e=r*9;i.jacket.r=p[e],i.jacket.g=p[e+1],i.jacket.b=p[e+2],i.pants.r=p[e+3],i.pants.g=p[e+4],i.pants.b=p[e+5]}E(e,r)}e.waitN=0}e.waitN===0&&D(e,px(t-1,e.lift.chairCount))}},k=(e,t)=>{if(t===e.lift.playerChair)return;let n=e.lift.chairSlots[t].riders;for(let t=0;t<n.length&&e.poolN>0;t++){let r=e.pool[--e.poolN],i=r*9;p[i]=n[t].jacket.r,p[i+1]=n[t].jacket.g,p[i+2]=n[t].jacket.b,p[i+3]=n[t].pants.r,p[i+4]=n[t].pants.g,p[i+5]=n[t].pants.b,m[r]=Jb,_[r]=-t*1.4,v[r]=ix}},A=(e,t)=>{let n=T[2],r=Math.min(Math.max(T[1]/t.step,0),t.n-1.001),i=r|0,a=r-i,p=t.yaw[i],m=Math.cos(p),h=Math.sin(p),g=t.nx[i],_=t.ny[i],v=t.nz[i];o[e]=t.x[i]+(t.x[i+1]-t.x[i])*a+m*n,c[e]=t.z[i]+(t.z[i+1]-t.z[i])*a+h*n,s[e]=t.y[i]+(t.y[i+1]-t.y[i])*a-(g*m+v*h)/_*n,l[e]=p,u[e]=g*.6,d[e]=_*.6+.4,f[e]=v*.6},j=e=>{let t=T[0];for(let n=0;n<e.lineN;n++){let r=e.order[n],i=e.spots[n].x,a=e.spots[n].z,p=i-o[r],m=a-c[r],v=Math.sqrt(p*p+m*m),y=Xb*t,b=v>.03;if(b){let t=Math.min(1,y/v);o[r]+=p*t,c[r]+=m*t,s[r]+=(e.spotY[n]-s[r])*t}l[r]+=Math.atan2(Math.sin(e.faceYaw-l[r]),Math.cos(e.faceYaw-l[r]))*Math.min(1,t*3),u[r]=e.spotN[n*3],d[r]=e.spotN[n*3+1],f[r]=e.spotN[n*3+2],h[r]=b?.14:.05,g[r]=b?.34*Math.sin(_[r]):0,b&&(_[r]+=t*6)}},M=e=>{let t=T[0],n=e.lift,r=n.loop.length/n.chairCount,i=n.loop.length,a=((e.board.s-(e.waitChair*r+n.phase))%i+i)%i,u=Math.max(.4,a/Math.max(.5,n.speed));for(let n=0;n<e.waitN;n++){let r=e.waiting[n],i=e.boardTracks[Math.min(n,e.boardTracks.length-1)],a=i.length-_[r],d=Math.min(Math.max(a/u,Zb),Qb);a>.02&&(_[r]=Math.min(i.length,_[r]+d*t)),T[1]=_[r],T[2]=0,A(r,i);let f=1-Math.min(_[r]/$b,1);f>0&&(o[r]+=(x[r]-o[r])*f,s[r]+=(S[r]-s[r])*f,c[r]+=(C[r]-c[r])*f),a<=.02&&(l[r]=e.board.yaw),h[r]=a>.02?.16:.12+.34*Math.max(1-u/1.6,0),g[r]=a>.02?.36*Math.sin(_[r]*2.2):0}},N=(e,t)=>{let n=T[0];if(m[t]===Jb){let r=e.exitTrack;if(v[t]=Math.min(ax,v[t]+ox*n),_[t]+=v[t]*n,_[t]>=r.length-.1){E(e,t);return}let i=Math.max(0,_[t]),a=Math.min(Math.max((i-e.unload.length-ux)/22,0),1),o=y[t]+i*Math.PI*2/lx;T[1]=i,T[2]=cx*a*Math.sin(o),A(t,r),l[t]+=a*.42*Math.cos(o),h[t]=.2+.16*a*Math.abs(Math.sin(o)),g[t]=a*.6*Math.cos(o)}else if(m[t]===Yb){let r=e.arriveTrack,i=r.length-_[t],a=Math.min(Math.max(i*.34,tx),ex);_[t]+=a*n,T[1]=_[t],T[2]=0,A(t,r),h[t]=.2,g[t]=.2*Math.sin(_[t]*.7),_[t]>=r.length-.05&&(e.incoming--,e.order[e.lineN++]=t,m[t]=Kb,_[t]=y[t])}};return{mode:m,crouch:h,swing:g,step:e=>{T[0]=e;for(let e=0;e<w.length;e++){let t=w[e],n=t.lift,r=n.loop.length/n.chairCount,i=px(Math.floor((t.board.s-n.phase)/r),n.chairCount);for(let e=0;t.boardChair!==i&&e<6;e++)O(t,t.boardChair),t.boardChair=px(t.boardChair-1,n.chairCount);t.boardChair=i;let o=px(Math.floor((t.unload.s-n.phase)/r),n.chairCount);for(let e=0;t.unloadChair!==o&&e<6;e++)k(t,t.unloadChair),t.unloadChair=px(t.unloadChair-1,n.chairCount);if(t.unloadChair=o,t.cooldown-=T[0],t.cooldown<=0&&t.poolN>0&&t.lineN+t.incoming<t.size){let e=t.pool[--t.poolN];m[e]=Yb,_[e]=0,t.incoming++,t.cooldown=rx+a()*3}j(t),M(t)}for(let e=0;e<i;e++)(m[e]===Jb||m[e]===Yb)&&N(w[b[e]],e)},stats:()=>{let e={line:0,boarding:0,exiting:0,arriving:0,hidden:0};for(let t of w)e.line+=t.lineN,e.boarding+=t.waitN,e.hidden+=t.poolN;for(let t=0;t<i;t++)m[t]===Jb?e.exiting++:m[t]===Yb&&e.arriving++;return e}}}var vx=61027,yx=2.5,bx=7,xx=-7.5,Sx=2.5,Cx=6,wx=.5,Tx=Math.round(12/wx)+1,Ex=40,Dx=4.2,Ox=1.5,kx=190,Ax=7,jx=14,Mx=8,Nx=9,Px=34,Fx=6,Ix=18,Lx=3,Rx=[11,22],zx=[2,20],Bx=8,Vx=[20,13,8],Hx=[30,24,16],Ux=[130,105,130],Wx=[560,340,0],Gx=[130,70,36],Kx=[78,50,26],qx=[450,450,260],Jx=96,Yx=4,Xx={nearSki:36,nearBoard:14,midSki:100,midBoard:40,far:230,shadow:180},Zx=15,Qx={novice:0,easy:1,intermediate:2,advanced:3,freeride:4},$x=[1.7,1.4,1,.5,.08],eS=[1,2,3],tS=[[1.8,4.2],[4.5,9.5],[8.5,15.5]],nS=[[1.4,2.6],[2.4,3.8],[3.4,5.2]],rS=[[13,19],[22,32],[34,48]],iS=[.12,.48,.82],aS=[14231086,1860824,15908884,3120708,15227148,7358696,15856629,1226886,15092096,2106670,3899041,9060348],oS=[2106670,2831426,1846090,3817287,4864812,1316636,5906480,2310202,13225686],sS=[15330543,1382429,14231086,1860824,15908884,4804695,3120708],cS=[15908884,15092096,1226886,15227148,5090295],lS=14692657;function uS(e){let t=e>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var dS=(e,t,n)=>e<t?t:e>n?n:e,fS=[.88,0],pS=[.42,0],mS=[.4,.45];function hS(e,t,n,r,i=fS){let a=e.index?e.toNonIndexed():e;a.deleteAttribute(`uv`);let o=new H(t),s=a.attributes.position.count,c=new Float32Array(s*3),l=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*3]=o.r,c[e*3+1]=o.g,c[e*3+2]=o.b,l[e*4]=r,l[e*4+1]=n,l[e*4+2]=i[0],l[e*4+3]=i[1];return a.setAttribute(`color`,new F(c,3)),a.setAttribute(`aRig`,new F(l,4)),a}var gS=new z(0,1,0),_S=new z,vS=new at;function yS(e,t,n,r,i,a,o,s,c,l){_S.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]);let u=_S.length(),d=new N(r,n,u,i,a,!1);return vS.setFromUnitVectors(gS,_S.normalize()),d.applyQuaternion(vS),d.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),hS(d,o,s,c,l)}function bS(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=new _e(e,s,c);return p.scale(i,a,o),p.translate(t,n,r),hS(p,l,u,d,f)}function xS(e,t,n,r,i,a,o,s,c,l,u=0){let d=new D(e,t,n);return u&&d.rotateX(u),d.translate(r,i,a),hS(d,o,s,c,l)}function SS(e,t){let n=e===0,r=n?8:4,i=[],a=t?.27:.12,o=t?.24:.12,c=t?.14:.11,l=new s(.19,.34,n?3:1,r+2);if(l.scale(1.1,1,.8),l.translate(0,1.23,0),i.push(hS(l,16777215,1,1)),i.push(bS(.185,0,.96,0,1.05,.72,.9,r+1,n?5:3,16777215,2,1)),i.push(yS([0,1.47,0],[0,1.55,-.01],.09,.075,r,1,2831426,0,1)),i.push(bS(.105,0,1.635,-.01,.94,1.08,1,n?10:6,n?7:4,14859676,0,2)),n){let e=new _e(.128,12,6,0,Math.PI*2,0,Math.PI*.58);e.scale(1,.98,1.1),e.rotateX(-.22),e.translate(0,1.655,0),i.push(hS(e,16777215,3,2,pS)),i.push(xS(.19,.07,.05,0,1.635,-.1,1316636,0,2,pS)),i.push(xS(.16,.048,.02,0,1.635,-.128,15764480,0,2,mS))}else i.push(bS(.125,0,1.665,0,1,.85,1.08,6,3,16777215,3,2,pS)),i.push(xS(.17,.06,.04,0,1.63,-.1,1316636,0,2,pS));for(let e of[-1,1]){let s=e<0?3:4,l=e<0?5:6,u=e<0?7:8,d=[e*.235,1.42,0],f=[e*.3,1.17,t?0:-.05],p=[e*(t?.36:.31),.98,t?-.08:-.25];i.push(yS(d,f,.066,.058,r,1,16777215,1,s)),i.push(yS(f,p,.056,.048,r,1,16777215,1,s)),n&&i.push(bS(.066,d[0],d[1],0,1,1,1,7,4,16777215,1,s)),i.push(bS(.055,p[0],p[1],p[2],1,.9,1.2,n?7:4,n?4:2,1513758,0,s));let m=[e*c,.92,0],h=[e*o,.53,-.02],g=[e*a,.15,0];if(i.push(yS(m,h,.095,.075,r,n?3:2,16777215,2,l)),i.push(yS(h,g,.075,.06,r,n?3:2,16777215,2,l)),i.push(xS(.12,.17,.2,e*a,.13,0,1777188,0,u,pS)),i.push(xS(.115,.07,.31,e*a,.07,-.04,1777188,0,u,pS)),!t){let t=u+.5;i.push(xS(.085,.022,1.45,e*a,.024,-.05,14231086,0,t,pS)),i.push(xS(.075,.018,.24,e*a,.05,-.88,14231086,0,t,pS,.42)),n&&i.push(xS(.095,.04,.3,e*a,.05,-.04,2830392,0,t,mS));let r=s+.5;if(i.push(yS(p,[e*.37,.05,.2],.011,.011,n?5:3,1,11384253,0,r,mS)),n){let t=new N(.048,.048,.012,7);t.translate(e*.366,.13,.17),i.push(hS(t,1382429,0,r))}}}if(t){i.push(xS(1.3,.024,.28,0,.026,0,7358696,0,0,pS));for(let e of[-1,1]){let t=new D(.18,.018,.24);t.rotateZ(e*.34),t.translate(e*.72,.052,0),i.push(hS(t,7358696,0,0,pS)),i.push(xS(.15,.035,.25,e*a,.05,0,1316636,0,0,pS))}}let u=ec(i);for(let e of i)e.dispose();return u}function CS(){let e=[yS([0,.03,0],[0,.9,0],.17,.17,4,1,16777215,2,0),yS([0,.9,0],[0,1.5,0],.23,.2,4,1,16777215,1,0),bS(.13,0,1.65,0,1,1,1,4,2,16777215,3,0,pS)],t=ec(e);for(let t of e)t.dispose();return t}var wS=`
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
`;function TS(e){let t=new de({vertexColors:!0});e(t);let n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`${wS}\n#include <common>`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vNpcPbr = aRig.zw;
        if (aRig.y > 2.5) vColor.rgb *= iTintC;
        else if (aRig.y > 1.5) vColor.rgb *= iTintB.rgb;
        else if (aRig.y > 0.5) vColor.rgb *= iTintA.rgb;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
objectNormal = npcRig(objectNormal, 0.0);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = npcRig(transformed, 1.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`varying vec2 vNpcPbr;
#include <common>`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vNpcPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vNpcPbr.y;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse = mix(vec3(dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722))), reflectedLight.indirectDiffuse, 0.55) * 2.6;`)},t.customProgramCacheKey=()=>`karakol_npc_figure_v1`,t}function ES(){return new le({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        gl_FragColor = vec4(0.03, 0.05, 0.1, (1.0 - smoothstep(0.12, 1.0, d)) * 0.36);
      }`})}var DS=class{constructor(e,t,n,r,i){this.capacity=r,this.n=0,this.data=new Float32Array(r*Zx),this.buffer=new Be(this.data,Zx).setUsage(Ae),t.setAttribute(`iPose`,new At(this.buffer,4,0)),t.setAttribute(`iTintA`,new At(this.buffer,4,4)),t.setAttribute(`iTintB`,new At(this.buffer,4,8)),t.setAttribute(`iTintC`,new At(this.buffer,3,12)),this.mesh=new ct(t,n,r),this.mesh.name=i,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.instanceMatrix.setUsage(Ae),this.mesh.count=0,this.mesh.visible=!1,e.add(this.mesh)}end(){let e=this.mesh;e.count=this.n,e.visible=this.n>0,this.n&&(e.instanceMatrix.needsUpdate=!0,this.buffer.needsUpdate=!0)}};function OS(e,t,n,r){let i=n.objects||[],a=(e.meta.resort.buildings||[]).map(e=>({x:e.x,z:e.z,r:Math.hypot(e.w,e.d)*.5+1})),o=[],s=[];t.lifts.forEach((t,n)=>{let r=e.meta.resort.lifts[n].points,i=r[r.length-2],a=r[r.length-1],c=Math.hypot(a.x-i.x,a.z-i.z)||1;o.push({x:t.base.x,z:t.base.z,turn:Math.atan2(t.base.dirX,t.base.dirZ),ropeX:-2.1}),o.push({x:a.x,z:a.z,turn:Math.atan2((a.x-i.x)/c,(a.z-i.z)/c)+Math.PI,ropeX:Dx*.5}),s.push({x:t.base.x,z:t.base.z},{x:a.x,z:a.z})});let c=new Set,l=(e,t)=>(e+32768)*65536+(t+32768),u=e.textures.snowNormal;for(let n of t.group.children){if(!n.isMesh||!n.geometry.index||!u||n.material.normalMap!==u)continue;let t=n.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n),i=t.getZ(n);if(t.getY(n)<=e.sampleHeight(r,i))continue;let a=Math.floor(r/Ox),o=Math.floor(i/Ox);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)c.add(l(a+e,o+t))}}let d=(e,t)=>c.has(l(Math.floor(e/Ox),Math.floor(t/Ox))),f=(e,t)=>{for(let n of o){let r=e-n.x,i=t-n.z,a=Math.cos(n.turn),o=Math.sin(n.turn),s=r*a-i*o,c=r*o+i*a;if(c>=-1&&c<=15&&Math.abs(s-n.ropeX)<=2.2)return!0}return!1};return{objects:i,buildings:a,inMound:d,inCorridor:f,nearLiftEnd:(e,t,n)=>s.some(r=>Math.abs(r.x-e)<n&&Math.abs(r.z-t)<n),isFree:(e,n)=>{if(d(e,n)||f(e,n))return!1;for(let t of a)if(Math.hypot(t.x-e,t.z-n)<t.r)return!1;for(let r of t.furnitureSpots??[])if(Math.hypot(r.x-e,r.z-n)<r.r)return!1;for(let t of i)if(Math.hypot(t.x-e,t.z-n)<t.r+.8)return!1;if(r){r.seek(e,n);for(let t=r.next();t>=0&&t<r.treeCount;t=r.next()){let i=r.at(t);if(Math.hypot(i.x-e,i.z-n)<i.r+.6)return!1}}return!0},moundCells:c.size}}function kS(e,t,n,r,i){let a=e.points;a[0][2]<a[a.length-1][2]&&(a=a.slice().reverse());let o=0;for(let e=1;e<a.length;e++)o+=Math.hypot(a[e][0]-a[e-1][0],a[e][1]-a[e-1][1]);if(o<Ex)return null;let s=Math.floor(o/yx)+1,c=new Float32Array(s),l=new Float32Array(s),u=0,d=0;for(let e=0;e<s;e++){let t=e*yx;for(;u<a.length-2;){let e=Math.hypot(a[u+1][0]-a[u][0],a[u+1][1]-a[u][1]);if(d+e>=t)break;d+=e,u++}let n=a[u],r=a[u+1],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1,o=dS((t-d)/i,0,1);c[e]=n[0]+(r[0]-n[0])*o,l[e]=n[1]+(r[1]-n[1])*o}for(let e=0;e<3;e++){let e=c[0],t=l[0];for(let n=1;n<s-1;n++){let r=c[n],i=l[n];c[n]=(e+2*r+c[n+1])/4,l[n]=(t+2*i+l[n+1])/4,e=r,t=i}}let f=new Float32Array(s),p=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-1),n=Math.min(s-1,e+1),r=c[n]-c[t],i=l[n]-l[t],a=Math.hypot(r,i)||1;f[e]=r/a,p[e]=i/a}let m=new Float32Array(s*bx);for(let e=0;e<s;e++)for(let t=0;t<bx;t++){let r=xx+t*Sx;m[e*bx+t]=n.sampleHeight(c[e]-p[e]*r,l[e]+f[e]*r)}let h=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-2),n=Math.min(s-1,e+2);h[e]=(m[t*bx+3]-m[n*bx+3])/Math.max(yx,(n-t)*yx)}let g=1/0,_=-1/0,v=1/0,y=-1/0;for(let e=0;e<s;e++)g=Math.min(g,c[e]),_=Math.max(_,c[e]),v=Math.min(v,l[e]),y=Math.max(y,l[e]);let b=(e,t)=>e.x>g-t&&e.x<_+t&&e.z>v-t&&e.z<y+t,x=r.objects.filter(e=>b(e,e.r+Cx+2)),S=r.buildings.filter(e=>b(e,e.r+Cx+2)),C=new Float32Array(s),w=new Float32Array(s),T=new Uint8Array(Tx);for(let e=0;e<s;e++){T.fill(0);let t=c[e],n=l[e],a=-p[e],o=f[e],s=(r,i,s)=>{let c=r-t,l=i-n,u=c*f[e]+l*p[e];if(Math.abs(u)>=s)return;let d=c*a+l*o,m=Math.sqrt(s*s-u*u),h=Math.max(0,Math.ceil((d-m+Cx)/wx)),g=Math.min(24,Math.floor((d+m+Cx)/wx));for(let e=h;e<=g;e++)T[e]=1};if(i){i.seek(t,n);for(let e=i.next();e>=0&&e<i.treeCount;e=i.next()){let t=i.at(e);s(t.x,t.z,t.r+.75)}}for(let e of x)s(e.x,e.z,e.r+.9);for(let e of S)s(e.x,e.z,e.r);if(r.nearLiftEnd(t,n,60))for(let e=0;e<Tx;e++){let i=-6+e*wx,s=t+a*i,c=n+o*i;(r.inMound(s,c)||r.inCorridor(s,c))&&(T[e]=1)}let u=-1,d=-1,m=-1/0;for(let e=0;e<Tx;e++){if(T[e])continue;let t=e;for(;t+1<Tx&&!T[t+1];)t++;let n=(e+t)*.5*wx-Cx,r=(t-e)*wx-Math.abs(n)*.35;r>m&&(m=r,u=e,d=t),e=t}C[e]=u<0?0:-6+u*wx,w[e]=u<0?0:-6+d*wx}let E=new Float32Array(s),D=new Float32Array(s);for(let e=0;e<s;e++){let t=-1/0,n=1/0;for(let r=Math.max(0,e-2);r<=Math.min(s-1,e+2);r++)t=Math.max(t,C[r]),n=Math.min(n,w[r]);t>n&&(t=n=(t+n)*.5),E[e]=(t+n)*.5,D[e]=Math.max(0,(n-t)*.5-.3)}for(let e=0;e<2;e++)for(let e=1;e<s-1;e++)E[e]=(E[e-1]+E[e]+E[e+1])/3,D[e]=Math.min(D[e],(D[e-1]+D[e]+D[e+1])/3);let O=new Uint8Array(s);for(let e=0;e<s;e++){let t=-p[e],n=f[e];if(r.nearLiftEnd(c[e],l[e],60)){let i=i=>r.inMound(c[e]+t*i,l[e]+n*i)||r.inCorridor(c[e]+t*i,l[e]+n*i);for(;D[e]>0&&(i(E[e]-D[e])||i(E[e]+D[e]));)D[e]=Math.max(0,D[e]-.25);i(E[e])&&(O[e]=1)}!O[e]&&D[e]<.6&&!r.isFree(c[e]+t*E[e],l[e]+n*E[e])&&(O[e]=1)}let k=0,A=0,j=-1;for(let e=0;e<=s;e++)e<s&&!O[e]?j<0&&(j=e):j>=0&&(e-j>A&&(A=e-j,k=j),j=-1);if((A-1)*yx<Ex)return null;let M=(e,t=1)=>e.slice(k*t,(k+A)*t);return{index:t,n:A,length:(A-1)*yx,cls:Qx[e.difficulty]??1,cx:M(c),cz:M(l),tx:M(f),tz:M(p),heights:M(m,bx),slope:M(h),mid:M(E),half:M(D),links:[]}}function AS(e){for(let t of e){let n=t.cx[t.n-1],r=t.cz[t.n-1];for(let i of e){if(t===i)continue;let e=-1,a=256;for(let t=0;t<i.n;t++){let o=(i.cx[t]-n)**2+(i.cz[t]-r)**2;o<a&&(a=o,e=t)}e<0||(i.n-1-e)*yx<Ex||t.tx[t.n-1]*i.tx[e]+t.tz[t.n-1]*i.tz[e]<-.1||t.links.push({to:i,s:e*yx})}}}function jS(e,t,n,r,i){let{x:a,z:o,dirX:s,dirZ:c}=e.base,l=e=>e[0]+(e[1]-e[0])*i();for(let e of[-1,1])for(let u=0;u<Lx;u++)for(let u=0;u<8;u++){let u=l(zx),d=e*l(Rx),f=a+s*u-c*d,p=o+c*u+s*d;if(!t.isFree(f,p)||!n(f,p))continue;let m=3+Math.floor(i()*3),h=Bx+Math.floor(i()*12);for(let e=0;e<m;e++){let n=e/m*Math.PI*2+i()*.5,a=.9+i()*.5,o=f+Math.cos(n)*a,s=p+Math.sin(n)*a;t.isFree(o,s)&&r(o,s,Math.atan2(f-o,-(p-s))+(i()-.5)*.6,{keep:h,hideGear:0})}break}}function MS(e,t,n){let{kapriz:r,kaprizTerrace:i,midCafeTerrace:a,topDeck:o}=il,s=(t,n)=>e.sampleHeight(t,n),c=r.faceTo[0]-r.x,l=r.faceTo[1]-r.z,u=Uc(r,[c*Math.cos(r.angle)+l*Math.sin(r.angle),-c*Math.sin(r.angle)+l*Math.cos(r.angle)],s);u.forEach((e,r)=>{let i={keep:Bx+Math.floor(r/u.length*12),hideGear:e.group===`door`?0:1};e.y!==null&&(i.y=e.y),t(e.x,e.z,e.yaw+(n()-.5)*.7,i)});for(let e of[i,a,o]){let r=Math.cos(e.yaw),i=Math.sin(e.yaw),a=-1/0;for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])a=Math.max(a,s(e.x+t*e.w*r/2-n*e.d*i/2,e.z+t*e.w*i/2+n*e.d*r/2));for(let o=0;o<Fx;o++){let s=(n()-.5)*(e.w-1.6),c=(n()-.5)*(e.d-1.6);t(e.x+s*r-c*i,e.z+s*i+c*r,n()*Math.PI*2,{y:a+.32,hideGear:1,keep:Bx+Math.floor(o/Fx*12),nx:0,ny:1,nz:0})}}}function NS({terrainData:e,resort:t,colliders:n,colliderGrid:r,markWorldOpaque:i}){let a=performance.now(),o=uS(vx),s=(e,t)=>e+(t-e)*o(),c=e=>e[Math.floor(o()*e.length)],l=new xt;l.name=`npc_skiers`;let u=OS(e,t,n,r),d=[];e.meta.resort.pistes.forEach((t,n)=>{if(Mr(t))return;let i=kS(t,n,e,u,r);i&&d.push(i)}),AS(d);let f=[0,1,2].map(e=>{let t=d.filter(t=>t.cls<=eS[e]),n=new Float32Array(t.length),r=0;return t.forEach((e,t)=>{r+=e.length*$x[e.cls],n[t]=r}),{list:t,cumulative:n,sum:r}}),p=d.filter(e=>e.cls===4),m=(e,t=0)=>{if(t&&p.length)return p[Math.floor(o()*p.length)];let n=f[e],r=o()*n.sum;for(let e=0;e<n.list.length;e++)if(r<=n.cumulative[e])return n.list[e];return n.list[n.list.length-1]},g=[],_=(e,t,n,r)=>(e.jacket=new H(t),e.pants=new H(n),e.helmet=new H(r),e),v=(e,t)=>_({level:e,board:t?o()<.7?1:2:0,scale:s(.93,1.09),speed:s(tS[e][0],tS[e][1]),amp:s(nS[e][0],nS[e][1]),wave:s(rS[e][0],rS[e][1]),leader:-1,behind:0,keep:Math.floor(o()*20)},c(aS),c(oS),c(sS));for(let e=0;e<kx;e++){let t=o(),n=+(e<Ax),r=n?2:t<.26?0:t<.72?1:2,i=v(r,r>0?o()<.3:o()<.08);i.free=n,g.push(i)}for(let e=0;e<jx;e++){let t=v(0,!1),n=e%3!=2;n&&t.jacket.set(lS),t.speed=s(2.2,3.6),t.amp=s(1.6,2.6),t.wave=s(15,20),t.train=0;let r=g.length;g.push(t);let i=3+Math.floor(o()*3);for(let e=1;e<=i;e++){let i=v(0,!1);n&&(i.jacket.set(c(cS)),i.scale=s(.6,.76)),i.leader=r,i.behind=e*s(2.8,3.4),i.amp=t.amp,i.wave=t.wave,i.keep=t.keep,g.push(i)}t.train=i}let y=g.length,b=[],x=(t,n,r,i)=>{let a=e.sampleTerrain(t,n),s=v(1,o()<.22);return Object.assign(s,{x:t,z:n,y:a.y,yaw:r,nx:a.nx*.5,ny:a.ny*.5+.5,nz:a.nz*.5,queue:-1,hideGear:0},i),b.push(s),s},S=(t,n)=>e.sampleTerrain(t,n).ny>.92,C=0,w=[];for(let e of t.lifts){let{x:t,z:n,dirX:r,dirZ:i}=e.base,a=-i,c=r,l=null;for(let e of[8,11,14,17]){for(let o of[5.5,-5.5,8,-8,2.5,-2.5]){for(let s of[0,.35,-.35,.7,-.7]){let d=t-r*e+a*o,f=n-i*e+c*o,p=Math.cos(s),m=Math.sin(s),h=-r*p- -i*m,g=-r*m+-i*p,_=[];for(let e=0;e<Mx;e++){let t=d+h*e*1.9,n=f+g*e*1.9;if(!u.isFree(t,n)||!S(t,n))break;_.push({x:t,z:n})}if((!l||_.length>l.line.length)&&(l={line:_,ux:h,uz:g}),_.length===Mx)break}if(l&&l.line.length===Mx)break}if(l&&l.line.length===Mx)break}if(!l||l.line.length<3)continue;let d=Math.atan2(-l.ux,l.uz),f=l.line.length,p={lift:e,spots:l.line,members:[]};w.push(p),l.line.forEach((e,t)=>{let n=s(-.24,.24),r=s(-.2,.2),i=e.x+a*n+l.ux*r,o=e.z+c*n+l.uz*r;u.isFree(i,o)||(i=e.x,o=e.z),x(i,o,d+s(-.14,.14),{queue:t,keep:Math.floor(t/f*20)}),p.members.push(y+b.length-1)});let m=l.line[f-1];for(let e=0;e<Nx;e++)x(m.x,m.z,d,{keep:Bx+Math.floor(o()*12)}),p.members.push(y+b.length-1);C++}let T=[];for(let t of e.meta.resort.buildings)/Ресторан|Юрта|A-frame|Барнхаус|Капсула|Купол|Администрация/.test(t.name||``)&&T.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+2.5});for(let e of t.lifts)T.push({x:e.base.x,z:e.base.z,r:15});for(let t of e.meta.resort.buildings)Math.hypot(t.x+745,t.z+1075)<95&&t.w*t.d>90&&T.push({x:t.x,z:t.z,r:Math.hypot(t.w,t.d)*.5+3});let E=0;for(let e=0;E<Px&&e<136;e++){let t=T[e%T.length];for(let e=0;e<10;e++){let e=o()*Math.PI*2,n=t.r+s(.5,6),r=t.x+Math.cos(e)*n,i=t.z+Math.sin(e)*n;if(!u.isFree(r,i)||!S(r,i))continue;let a=2+Math.floor(o()*4),c=[];for(let e=0;e<a;e++){let t=e/a*Math.PI*2+s(-.25,.25),n=s(.85,1.3),o=r+Math.cos(t)*n,l=i+Math.sin(t)*n;u.isFree(o,l)&&c.push({x:o,z:l})}if(c.length<2)continue;let l=+(o()<.6),d=E<Ix?Math.floor(o()*20):Bx+Math.floor(o()*12);for(let e of c)x(e.x,e.z,Math.atan2(r-e.x,-(i-e.z))+s(-.3,.3),{hideGear:l,keep:d});E++;break}}for(let e of t.lifts)jS(e,u,S,x,o);il.kapriz&&MS(e,x,o),g.push(...b);let D=g.length,O=new Int16Array(D),k=new Int16Array(D).fill(-1),A=new Int16Array(D).fill(-1),j=new Int16Array(D).fill(-2),M=new Int16Array(D),N=new Uint8Array(D),P=new Uint8Array(D),ee=new Uint8Array(D),F=new Uint8Array(D),te=new Uint8Array(D),I=new Uint8Array(D),ne=new Uint8Array(D),L=new Float32Array(D),R=new Float32Array(D),re=new Float32Array(D),ie=new Float32Array(D),ae=new Float32Array(D),oe=new Float32Array(D),se=new Float32Array(D),z=new Float32Array(D),ce=new Float32Array(D),le=new Float32Array(D),B=new Float32Array(D),ue=new Float32Array(D),de=new Float32Array(D),fe=new Float32Array(D),pe=new Float32Array(D),me=new Float32Array(D),he=new Float32Array(D),ge=new Float32Array(D),_e=new Float32Array(D),V=new Float32Array(D),ve=new Float32Array(D),ye=new Float32Array(D),be=new Float32Array(D*9),xe=new Map(d.map((e,t)=>[e,t])),Se=(e,t,n=-1)=>{let r=le[e+N[e]]+4;O[e]=xe.get(t),k[e]=-1,j[e]=-2,R[e]=0,L[e]=n>=0?Math.max(n,Math.min(r,t.length*.4)):s(Math.min(r,t.length*.4),Math.max(r+1,t.length-10)),ie[e]=o()*200,ae[e]=oe[e]*.7,te[e]=0,A[e]=-1,ue[e]=0,de[e]=0,fe[e]=0;for(let t=1;t<=N[e];t++)A[e+t]=-1,ue[e+t]=0,de[e+t]=0,fe[e+t]=0};g.forEach((e,t)=>{M[t]=e.leader>=0?e.leader:t,N[t]=e.train||0,P[t]=e.level,ee[t]=e.board,F[t]=e.keep,I[t]=e.free||0,pe[t]=e.scale,oe[t]=e.speed,se[t]=e.amp,z[t]=Math.PI*2/e.wave,le[t]=e.behind,ce[t]=o()*Math.PI*2,e.leader>=0&&(ce[t]=ce[e.leader]),be.set([e.jacket.r,e.jacket.g,e.jacket.b,e.pants.r,e.pants.g,e.pants.b,e.helmet.r,e.helmet.g,e.helmet.b],t*9),t>=y&&(me[t]=e.x,he[t]=e.y,ge[t]=e.z,_e[t]=e.yaw,V[t]=e.nx,ve[t]=e.ny,ye[t]=e.nz,ne[t]=e.hideGear)});for(let e=0;e<y;e++)M[e]===e&&Se(e,m(P[e],I[e]));let Ce=new Uint8Array(D);for(let e of w)for(let t of e.members)Ce[t]=1;let we=t.liftSites?_x({terrainData:e,resort:t,lines:w,arrays:{X:me,Y:he,Z:ge,YAW:_e,NX:V,NY:ve,NZ:ye,TINT:be},count:D,rng:uS(61028)}):null,Te=1/0,Ee=1/0,De=-1/0,Oe=-1/0;for(let e of d)for(let t=0;t<e.n;t+=Yx)Te=Math.min(Te,e.cx[t]),De=Math.max(De,e.cx[t]),Ee=Math.min(Ee,e.cz[t]),Oe=Math.max(Oe,e.cz[t]);let ke=Math.floor((De-Te)/Jx)+1,je=Math.floor((Oe-Ee)/Jx)+1,Me=new Uint32Array(ke*je+1),Ne=(e,t)=>Math.floor((t-Ee)/Jx)*ke+Math.floor((e-Te)/Jx);for(let e of d)for(let t=0;t<e.n;t+=Yx)Me[Ne(e.cx[t],e.cz[t])+1]++;for(let e=0;e<ke*je;e++)Me[e+1]+=Me[e];let Pe=new Int32Array(Me[ke*je]),Fe=Me.slice();d.forEach((e,t)=>{for(let n=0;n<e.n;n+=Yx)Pe[Fe[Ne(e.cx[n],e.cz[n])]++]=t*65536+n});let Ie=TS(i),Le={nearSki:new DS(l,SS(0,!1),Ie,Xx.nearSki,`npc_ski_lod0`),nearBoard:new DS(l,SS(0,!0),Ie,Xx.nearBoard,`npc_board_lod0`),midSki:new DS(l,SS(1,!1),Ie,Xx.midSki,`npc_ski_lod1`),midBoard:new DS(l,SS(1,!0),Ie,Xx.midBoard,`npc_board_lod1`),far:new DS(l,CS(),Ie,Xx.far,`npc_lod2`)},Re=Object.values(Le),ze=new h(1,1);ze.rotateX(-Math.PI/2);let Be=new ct(ze,ES(),Xx.shadow);Be.name=`npc_contact_shadows`,Be.frustumCulled=!1,Be.instanceMatrix.setUsage(Ae),Be.count=0,Be.visible=!1,Be.renderOrder=1,l.add(Be);let Ve=0,He=new Ht,Ue=new pt,U=new Float64Array(24),We=20,Ge=30,Ke=130,qe=560,Je=130,W={camX:.5,camY:.5,camZ:.5,sunX:.5,sunZ:.5,shadowLen:2.5,viewScale:400.5,lastTime:-1.5},G=new Float64Array(20),Ye=0,Xe=0,Ze=null,Qe=null,$e=(e,t,n,r)=>{for(let i=0;i<24;i+=4)if(U[i]*e+U[i+1]*t+U[i+2]*n+U[i+3]<-r)return!1;return!0},et=()=>{let e=G[0],t=G[1],n=G[2];for(let r=0;r<24;r+=4)if(U[r]*e+U[r+1]*t+U[r+2]*n+U[r+3]<-1.6)return!1;return!0},tt=(e,t,n)=>{let r=(e-W.camX)**2+(t-W.camY)**2+(n-W.camZ)**2;return r>48400||r>900&&!$e(e,t,n,3)},nt=(e,t,n)=>n?e===4:e<=eS[t],rt=(e,t,n)=>{let r=0;for(let i=0;i<e.links.length;i++)nt(e.links[i].to.cls,t,n)&&r++;if(!r)return-1;let i=Math.floor(o()*r);for(let r=0;r<e.links.length;r++)if(nt(e.links[r].to.cls,t,n)&&i--===0)return r;return-1},it=e=>{for(let t=0;t<y;t++){if(M[t]!==t||F[t]>=We)continue;let n=d[O[t]];if(te[t]){let e=t+N[t],n=!0;for(let r=t;r<=e&&n;r++)n=tt(me[r],he[r],ge[r]);if(n){let e=m(P[t],I[t]),n=e.cx[e.n>>1],r=e.cz[e.n>>1],i=e.heights[(e.n>>1)*bx+3];tt(n,i,r)&&Se(t,e)}continue}let r=Math.min(Math.max(L[t]/yx,0),n.n-1.001),i=r|0,a=n.slope[i]+(n.slope[i+1]-n.slope[i])*(r-i),o=n.length-L[t];o<26&&j[t]===-2&&(j[t]=rt(n,P[t],I[t]));let s=tS[P[t]],c=Math.min(Math.max(oe[t]*(.55+1.5*Math.max(0,a)),s[0]*.8),s[1]*1.1);j[t]===-1&&(c=Math.min(c,Math.max(0,o-.5)*.5)),ae[t]+=Math.min(Math.max(c-ae[t],-2.6*e),1.3*e);let l=Math.min(se[t],n.half[i]),u=ce[t]+ie[t]*z[t],f=l*z[t]*Math.cos(u),p=ae[t]*e/Math.sqrt(1+f*f);if(L[t]+=p,ie[t]+=p,L[t]>=n.length-.25){if(j[t]>=0){let e=n.links[j[t]],r=L[t]-n.length;k[t]=O[t],re[t]=n.length,O[t]=xe.get(e.to),R[t]=e.s,L[t]=e.s+Math.max(0,r),j[t]=-2}else L[t]=n.length-.25,ae[t]=0,te[t]=1}else j[t]===-1&&ae[t]<.12&&o<3&&(ae[t]=0,te[t]=1)}},at=0,ot=0,st=()=>{if(ot>=Kx[Xe])return;let e=qx[Xe];for(let t=0;t<8;t++){at=(at+1)%y;let t=at;if(M[t]!==t||F[t]>=We||(me[t]-W.camX)**2+(ge[t]-W.camZ)**2<(e+230)**2)continue;let n=o()*Math.PI*2,r=90+o()*(e-110),i=W.camX+Math.cos(n)*r,a=W.camZ+Math.sin(n)*r;if(i<Te||i>=De+Jx||a<Ee||a>=Oe+Jx)continue;let s=Math.floor((i-Te)/Jx);if(s>=ke)continue;let c=Math.floor((a-Ee)/Jx)*ke+s;if(c<0||c>=ke*je)continue;let l=Me[c],u=Me[c+1]-l;if(!u)continue;let f=Pe[l+Math.floor(o()*u)],p=d[f>>>16],m=f&65535;if(!nt(p.cls,P[t],I[t])||(p.n-1-m)*yx<24)continue;let h=p.cx[m],g=p.cz[m],_=p.heights[m*bx+3];if(!((h-W.camX)**2+(g-W.camZ)**2<6400||!tt(h,_,g))){Se(t,p,m*yx);return}}},lt=(e,t)=>{let n=G[0],r=G[1],i=G[2],a=G[3],o=G[4],s=G[5],c=G[6],l=G[7],u=G[8],d=G[9],f=G[10],p=G[11],m=G[12],h=G[13],g=G[14],_=G[15],v=G[16],y=G[17],b=G[18],x=e.n++,S=e.mesh.instanceMatrix.array,C=x*16;S[C]=a*m,S[C+1]=o*m,S[C+2]=s*m,S[C+3]=0,S[C+4]=c*m,S[C+5]=l*m,S[C+6]=u*m,S[C+7]=0,S[C+8]=d*m,S[C+9]=f*m,S[C+10]=p*m,S[C+11]=0,S[C+12]=n,S[C+13]=r,S[C+14]=i,S[C+15]=1;let w=e.data,T=x*Zx,E=t*9;w[T]=h,w[T+1]=g,w[T+2]=_,w[T+3]=v,w[T+4]=be[E],w[T+5]=be[E+1],w[T+6]=be[E+2],w[T+7]=y,w[T+8]=be[E+3],w[T+9]=be[E+4],w[T+10]=be[E+5],w[T+11]=b,w[T+12]=be[E+6],w[T+13]=be[E+7],w[T+14]=be[E+8],Ye++},ut=e=>{let t=G[19],n=Math.min(Math.max(1.9*t/(.46*W.viewScale),1),6),r=Math.min(Math.max(Math.sqrt(n),1),2.1),i=e.mesh.instanceMatrix.array,a=(e.n-1)*16;for(let e=0;e<3;e++)i[a+e]*=n,i[a+4+e]*=r,i[a+8+e]*=n},dt=e=>{let t=G[19];if(t<Ge){let t=e?Le.nearBoard:Le.nearSki;if(t.n<t.capacity)return t}if(t<Ke){let t=e?Le.midBoard:Le.midSki;if(t.n<t.capacity)return t}return t<qe&&Le.far.n<Le.far.capacity?Le.far:null},ft=()=>{if(Ve>=Xx.shadow)return;let e=G[0],t=G[1],n=G[2],r=G[6],i=G[7],a=G[8],o=G[12],s=Math.max(.3,i),c=-(r*W.sunX+a*W.sunZ)/s,l=-W.sunZ,u=W.sunX,d=-(r*l+a*u)/s,f=W.shadowLen*o,p=.72*o,m=Be.instanceMatrix.array,h=Ve++*16;m[h]=W.sunX*f,m[h+1]=c*f,m[h+2]=W.sunZ*f,m[h+3]=0,m[h+4]=r,m[h+5]=i,m[h+6]=a,m[h+7]=0,m[h+8]=l*p,m[h+9]=d*p,m[h+10]=u*p,m[h+11]=0,m[h+12]=e+W.sunX*f*.36,m[h+13]=t+c*f*.36+.035,m[h+14]=n+W.sunZ*f*.36,m[h+15]=1},K=(e,t,n)=>{let r=Math.max(0,1-e*2),i=t?t.x:1e9,a=t?t.z:1e9,o=0,s=qx[Xe];for(let c=0;c<y;c++){if(F[c]>=We)continue;let l=M[c],u=O[l],f=L[l];l!==c&&(f-=le[c],f<R[l]&&k[l]>=0&&(f=re[l]-(R[l]-f),u=k[l]),f<0&&(f=0));let p=d[u],m=Math.min(Math.max(f/yx,0),p.n-1.001),h=m|0,g=m-h,_=p.cx[h]+(p.cx[h+1]-p.cx[h])*g,v=p.cz[h]+(p.cz[h+1]-p.cz[h])*g,y=p.tx[h]+(p.tx[h+1]-p.tx[h])*g,b=p.tz[h]+(p.tz[h+1]-p.tz[h])*g,x=p.mid[h]+(p.mid[h+1]-p.mid[h])*g,S=p.half[h]+(p.half[h+1]-p.half[h])*g,C=Math.min(se[c],S),w=l===c?ie[c]:ie[l]-le[c],T=ce[c]+w*z[c],E=Math.sin(T),D=Math.cos(T),j=-b,N=y,I=x+C*E,ne=i-_,oe=a-v,_e=0;if(ne*ne+oe*oe<100){let e=ne*j+oe*N,t=ne-j*I,n=oe-N*I,r=Math.sqrt(t*t+n*n);r<7&&(_e=(I>=e?1:-1)*(7-r)*.55)}B[c]+=(_e-B[c])*Math.min(1,e*3),I=Math.min(Math.max(I+B[c],x-S),x+S);let V=_+j*I,ve=v+N*I,ye=A[c]!==u&&A[c]>=0;A[c]!==u&&(A[c]>=0&&(ue[c]=Math.min(Math.max(me[c]-V,-24),24),de[c]=Math.min(Math.max(ge[c]-ve,-24),24)),A[c]=u),ue[c]*=r,de[c]*=r,V+=ue[c],ve+=de[c],me[c]=V,ge[c]=ve;let be=Math.min(Math.max((I-xx)/Sx,0),5.9990000000000006),xe=be|0,Se=be-xe,H=p.heights,Ce=H[h*bx+xe],we=H[h*bx+xe+1],Te=H[(h+1)*bx+xe],Ee=H[(h+1)*bx+xe+1],De=(Ce+(we-Ce)*Se)*(1-g)+(Te+(Ee-Te)*Se)*g;ye&&(fe[c]=Math.min(Math.max(he[c]-De,-6),6)),fe[c]*=r,De+=fe[c],he[c]=De;let Oe=V-W.camX,ke=De+.9-W.camY,Ae=ve-W.camZ;Oe*Oe+Ae*Ae<s*s&&o++;let je=Oe*Oe+ke*ke+Ae*Ae,Me=qe>0?qe:Ke;if(je>Me*Me||je<.81||(G[0]=V,G[1]=De+.9,G[2]=ve,!et())||t&&(V-i)**2+(ve-a)**2<n*n)continue;let Ne=Math.sqrt(je),Pe=ee[c]>0;G[19]=Ne;let Fe=dt(Pe);if(!Fe)continue;let Ie=(Te-Ce+(Ee-we)*Se-(Te-Ce)*Se)/yx,Re=(we-Ce+(Ee-Te-we+Ce)*g)/Sx,ze=y*Ie+j*Re,Be=b*Ie+N*Re,Ve=1/Math.sqrt(ze*ze+1+Be*Be),He=-ze*Ve,Ue=Ve,U=-Be*Ve,Ge=te[l]===1,Ye=Ge?0:C*z[c]*D,Xe=Ge?0:-C*z[c]*z[c]*E,Ze=y+j*Ye,Qe=b+N*Ye,$e=Math.sqrt(Ze*Ze+Qe*Qe)||1;Ze/=$e,Qe/=$e;let tt=-(He*Ze+U*Qe)/Ue,nt=1/Math.sqrt(Ze*Ze+tt*tt+Qe*Qe),rt=Ze*nt,it=tt*nt,at=Qe*nt,ot=it*U-at*Ue,st=at*He-rt*U,ct=rt*Ue-it*He,pt=ae[l],K=Xe/(1+Ye*Ye)**1.5,mt=iS[P[c]],ht=Math.min(Math.max(Math.atan(pt*pt*K/9.81),-mt),mt),gt=Math.cos(ht),_t=Math.sin(ht),vt=He*gt+ot*_t,yt=Ue*gt+st*_t,bt=U*gt+ct*_t,q=ot*gt-He*_t,xt=st*gt-Ue*_t,St=ct*gt-U*_t,Ct=P[c],wt=Math.abs(E),Tt=Ge?.06:Pe?.36+.2*wt:Ct===0?.24:Ct===1?.25+.16*wt:.36+.3*wt,Et=Pe?ht*.2:-ht*.42,Dt=Ge?0:Ct===0?.12:D*.75,Ot=!Pe&&Ct===0?Ge?.35:1:0,kt=pe[c];if(G[0]=V,G[1]=De,G[2]=ve,G[6]=vt,G[7]=yt,G[8]=bt,G[12]=kt,G[13]=Tt,G[14]=Et,G[18]=0,Pe){let e=ee[c]===1?-1:1;G[3]=rt*e,G[4]=it*e,G[5]=at*e,G[9]=q*e,G[10]=xt*e,G[11]=St*e,G[15]=Dt*.3,G[16]=0,G[17]=e<0?1.2:-1.2}else G[3]=q,G[4]=xt,G[5]=St,G[9]=-rt,G[10]=-it,G[11]=-at,G[15]=Dt,G[16]=Ot,G[17]=Math.min(Math.max(Ye*.45,-.5),.5);lt(Fe,c),Fe===Le.far&&ut(Fe),Ne<Je&&(G[6]=He,G[7]=Ue,G[8]=U,ft())}ot=o},mt=(e,t,n)=>{let r=t?t.x:1e9,i=t?t.z:1e9,a=qe>0?qe:Ke;for(let o=y;o<D;o++){if(F[o]>=We)continue;let s=Ce[o]===1&&we!==null;if(s&&we.mode[o]===0)continue;let c=me[o],l=he[o],u=ge[o],d=c-W.camX,f=l+.9-W.camY,p=u-W.camZ,m=d*d+f*f+p*p;if(m>a*a||m<.81||(G[0]=c,G[1]=l+.9,G[2]=u,!et())||t&&(c-r)**2+(u-i)**2<n*n)continue;let h=Math.sqrt(m),g=ee[o]>0;G[19]=h;let _=dt(g);if(!_)continue;let v=ce[o],y=_e[o],b=Math.sin(y),x=-Math.cos(y),S=V[o],C=ve[o],w=ye[o],T=1/Math.sqrt(S*S+C*C+w*w),E=S*T,D=C*T,O=w*T,k=-(E*b+O*x)/D,A=1/Math.sqrt(b*b+k*k+x*x);b*=A;let j=k*A;x*=A;let M=j*O-x*D,N=x*E-b*O,P=b*D-j*E,te=s?we.crouch[o]:.04+.03*Math.sin(e*.7+v),I=.14*Math.sin(e*.31+v*2.1),L=s?we.swing[o]:.07*Math.sin(e*.9+v*1.3),R=.5*Math.sin(e*.23+v*3.1);if(G[0]=c,G[1]=l,G[2]=u,G[6]=E,G[7]=D,G[8]=O,G[12]=pe[o],G[13]=te,G[14]=I,G[15]=L,G[16]=0,g){let e=ee[o]===1?-1:1;G[3]=b*e,G[4]=j*e,G[5]=x*e,G[9]=M*e,G[10]=N*e,G[11]=P*e,G[17]=R+(e<0?.9:-.9),G[18]=0}else G[3]=M,G[4]=N,G[5]=P,G[9]=-b,G[10]=-j,G[11]=-x,G[17]=R,G[18]=ne[o];lt(_,o),_===Le.far&&ut(_),h<Je&&ft()}},ht=e=>{let n=Math.min(Math.max(e|0,0),2);Xe=n,t.setDetailTier&&t.setDetailTier(n),We=Vx[n],Ge=Hx[n],Ke=Ux[n],qe=Wx[n],Je=Gx[n]},gt=(e,t,n,r=1.1,i=null,a=0)=>{let o=W.lastTime<0?0:Math.min(Math.max(t-W.lastTime,0),.1);W.lastTime=t,Ze=e,Qe=n,ht(a),He.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Ue.setFromProjectionMatrix(He);for(let e=0;e<6;e++){let t=Ue.planes[e];U[e*4]=t.normal.x,U[e*4+1]=t.normal.y,U[e*4+2]=t.normal.z,U[e*4+3]=t.constant}let s=e.matrixWorld.elements;if(W.camX=s[12],W.camY=s[13],W.camZ=s[14],W.viewScale=.5*window.innerHeight*e.projectionMatrix.elements[5],i){let e=Math.sqrt(i.x*i.x+i.z*i.z)||1;W.sunX=-i.x/e,W.sunZ=-i.z/e,W.shadowLen=1.15+Math.min(3.2,1.05/Math.max(.16,i.y))}for(let e=0;e<Re.length;e++)Re[e].n=0;Ve=0,Ye=0,o>0&&it(o),o>0&&we&&we.step(o),K(o,n,r),mt(t,n,r),o>0&&st();for(let e=0;e<Re.length;e++)Re[e].end();Be.count=Ve,Be.visible=Ve>0,Ve&&(Be.instanceMatrix.needsUpdate=!0)},_t=(e,t,n,r=We)=>{let i=0;for(let a=0;a<D;a++)F[a]<r&&(me[a]-e)**2+(ge[a]-t)**2<n*n&&i++;return i},vt=e=>{for(let t=0;t<e;t+=1/30)it(1/30)},yt=(e=400)=>{for(let t=0;t<e;t++)gt(Ze,Math.max(0,W.lastTime)+1/30,Qe,1.1,null,Xe)},bt=(e=300)=>{let t=performance.now();return yt(e),(performance.now()-t)/e},q=Math.round(performance.now()-a);return{group:l,update:gt,advance:vt,settle:yt,bench:bt,people:()=>Array.from({length:y},(e,t)=>({i:t,x:me[t],y:he[t],z:ge[t],level:P[t],cls:d[O[M[t]]].cls,board:ee[t],keep:F[t],lead:M[t],v:ae[M[t]]})),countWithin:_t,stats:()=>({total:D,bakeMs:q,moundCells:u.moundCells,narrowStations:d.reduce((e,t)=>e+t.half.reduce((e,t)=>e+ +(t<.5),0),0),stations:d.reduce((e,t)=>e+t.n,0),moving:y,standing:D-y,queues:C,groups:E,trains:jx,ribbons:d.length,drawn:Ye,lod:Re.map(e=>e.n),shadows:Ve,triangles:Re.map(e=>e.mesh.geometry.attributes.position.count/3|0),crowd:we?we.stats():null}),spots:()=>b.map(e=>({x:e.x,z:e.z,queue:e.queue})),isFree:(e,t)=>u.isFree(e,t),inBoardingZone:(e,t)=>u.inMound(e,t)||u.inCorridor(e,t)}}var PS=Object.freeze({transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});function FS(e){let t=e>>>0;return()=>{t=t+2654435769>>>0;let e=t;return e=Math.imul(e^e>>>16,569420461),e=Math.imul(e^e>>>15,1935289751),((e^e>>>15)>>>0)/4294967296}}var IS=1/5.2,LS=1.38,RS=.25,zS=1.85,BS=1.35,VS=2.3,HS=1.4,US=.45,WS=.72,GS=.45,KS=`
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
`,qS=`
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
`,JS=e=>Math.sin(Math.min(1,e/IS)*Math.PI*.5)*(1-e)**LS,YS=class{constructor(e,t){this.capacity=t,this.cursor=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.size=new Float32Array(t),this.expand=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t).fill(-1),this.rot=new Float32Array(t),this.peakAlpha=new Float32Array(t),this.opacity=new Float32Array(t),this.kind=new Float32Array(t),this.wasLive=!1;let n=new B,r=(e,t,r)=>{let i=new F(t,r);i.setUsage(Ae),n.setAttribute(e,i)};r(`position`,this.pos,3),r(`aSize`,this.size,1),r(`aAlpha`,this.opacity,1),r(`aRot`,this.rot,1),r(`aKind`,this.kind,1),this.uniforms={uMap:{value:e},uSunDir:{value:new z(0,1,0)},uSunColor:{value:new H(1,1,1)},uShadowColor:{value:new H(.32,.5,.78)},uFocalScale:{value:650},uStorm:{value:0}};let i=new le({...PS,depthTest:!0,uniforms:this.uniforms,vertexShader:KS,fragmentShader:qS});this.mesh=new f(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}emit(e,t,n,r,i,a,o,s,c,l,u){let d=this.cursor;this.cursor=(d+1)%this.capacity;let f=d*3;this.pos[f]=e,this.pos[f+1]=t,this.pos[f+2]=n,this.vel[f]=r,this.vel[f+1]=i,this.vel[f+2]=a,this.size[d]=o,this.expand[d]=l,this.age[d]=0,this.life[d]=s,this.rot[d]=Math.random()*Math.PI*2,this.peakAlpha[d]=c,this.opacity[d]=c*.25,this.kind[d]=u}clearKind(e){for(let t=0;t<this.capacity;t++)this.kind[t]===e&&(this.life[t]=-1,this.opacity[t]=0);this.mesh.geometry.attributes.aAlpha.needsUpdate=!0}advanceSlot(e,t,n,r){this.age[e]+=t;let i=this.age[e]/this.life[e];if(i>=1){this.life[e]=-1,this.opacity[e]=0;return}let a=this.kind[e]>.5,o=e*3,s=Math.exp(-t*(a?BS:zS)),c=(1-s)*GS;this.vel[o]=this.vel[o]*s+n*c,this.vel[o+1]=this.vel[o+1]*s-(a?HS:VS)*t,this.vel[o+2]=this.vel[o+2]*s+r*c,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.size[e]+=t*this.expand[e]*(.55+(1-i)*.85),this.rot[e]+=t*(a?WS:US)*(e%2?1:-1),this.opacity[e]=JS(i)*this.peakAlpha[e]}simulate(e,t,n){let r=!1;for(let i=0;i<this.capacity;i++)if(this.life[i]<=0)this.opacity[i]=0;else if(e>0)this.advanceSlot(i,e,t,n),r||=this.life[i]>0;else{let e=Math.min(.99,this.age[i]/Math.max(.001,this.life[i])),t=Math.max(RS*IS,e);this.opacity[i]=Math.sin(Math.min(1,t/IS)*Math.PI*.5)*(1-e)**LS*this.peakAlpha[i],r=!0}if(r||this.wasLive){let{position:e,aSize:t,aAlpha:n,aRot:r,aKind:i}=this.mesh.geometry.attributes;e.needsUpdate=!0,t.needsUpdate=!0,n.needsUpdate=!0,r.needsUpdate=!0,i.needsUpdate=!0}this.wasLive=r}},XS=44,ZS=26,QS=44,$S=49734321,eC=[4.2,-1.5,1.8],tC=[16.5,-5.4,7.8],nC=`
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

  const vec3 BOX = vec3(${XS}.0, ${ZS}.0, ${QS}.0);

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
`,rC=`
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
`;function iC(e){let t=FS($S),n=new Float32Array(e*3),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=(t()-.5)*XS,n[i*3+1]=(t()-.5)*ZS,n[i*3+2]=(t()-.5)*QS,r[i]=t();let i=new B;i.setAttribute(`position`,new F(n,3)),i.setAttribute(`aSeed`,new F(r,1));let a={uTime:{value:0},uRate:{value:.12},uStorm:{value:0},uWind:{value:new z(...eC)},uSunDir:{value:new z(0,1,0)},uSunColor:{value:new H(1,1,1)},uFocalScale:{value:650}},o=new le({...PS,uniforms:a,vertexShader:nC,fragmentShader:rC}),s=new f(i,o);return s.frustumCulled=!1,s.renderOrder=6,{mesh:s,update:(e,t,n,r,i)=>{a.uTime.value=e,a.uRate.value=t.snowfallRate,a.uStorm.value=+!!i,a.uSunDir.value.copy(n),a.uSunColor.value.copy(t.sunColor),a.uFocalScale.value=r,a.uWind.value.fromArray(i?tC:eC)}}}var aC=3650,oC=new z(.86,.04,.51).normalize(),sC=2,cC=128,lC=7999973,uC=`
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
`,dC=`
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
`;function fC(){let e=FS(lC),t=new Uint8Array(32768),n=e=>e*e*(3-2*e),r=r=>{let i=new Float32Array(16384);for(let[t,r]of[[6,.55],[13,.3],[27,.15]]){let a=Float32Array.from({length:t*t},()=>e());for(let e=0;e<cC;e++){let o=e/cC*t,s=Math.floor(o),c=n(o-s);for(let o=0;o<cC;o++){let l=o/cC*t,u=Math.floor(l),d=n(l-u),f=(e,n)=>a[n%t*t+e%t],p=f(u,s)+(f(u+1,s)-f(u,s))*d,m=f(u,s+1)+(f(u+1,s+1)-f(u,s+1))*d;i[e*cC+o]+=(p+(m-p)*c)*r}}}for(let e=0;e<i.length;e++)t[e*2+r]=Math.round(Math.min(1,i[e])*255)};r(0),r(1);let i=new Oe(t,cC,cC,I,De);return i.wrapS=i.wrapT=v,i.minFilter=Me,i.magFilter=W,i.generateMipmaps=!0,i.needsUpdate=!0,i}function pC(e){return e>4400?1150:e>4e3?880:620}function mC(e){let t=(e||[]).filter(e=>e.elev>=aC);if(!t.length)return null;let n={uNoise:{value:fC()},uTime:{value:0},uSunDir:{value:new z(0,1,0)},uSunColor:{value:new H(1,1,1)},uShadowColor:{value:new H(.32,.5,.78)},uFogColor:{value:new H},uFogDensity:{value:0},uStorm:{value:0}},r=new le({...PS,side:2,uniforms:n,vertexShader:uC,fragmentShader:dC}),i=new h(1,1,6,1);i.translate(.5,0,0);let a=new ct(i,r,t.length*sC);a.frustumCulled=!1,a.renderOrder=4;let o=new It,s=-Math.atan2(oC.z,oC.x);return t.forEach((e,t)=>{let n=pC(e.elev);for(let r=0;r<sC;r++)o.position.set(e.x,e.elev+15+r*18,e.z),o.scale.set(n,n*.32,1),o.rotation.set(r?.24:-.1,s+(r?.34:0),.04),o.updateMatrix(),a.setMatrixAt(t*sC+r,o.matrix)}),a.instanceMatrix.needsUpdate=!0,{mesh:a,update:(e,t,r,i)=>{n.uTime.value=e,n.uSunDir.value.copy(r),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor),n.uFogDensity.value=t.fogDensity,n.uStorm.value=+!!i}}}var hC={x:3.4,z:1.5},gC={x:9.5,z:4.2},_C=18,vC=.72,yC=e=>(Math.random()-.5)*e,bC=(e,t)=>e+Math.random()*(t-e),xC=class{constructor(e,t=1800,n=2600){this.group=new xt,this.maxPuffs=t,this.puffs=new YS(e,t),this.pos=this.puffs.pos,this.life=this.puffs.life,this.age=this.puffs.age,this.opacity=this.puffs.opacity,this.group.add(this.puffs.mesh),this.snowfall=iC(n),this.group.add(this.snowfall.mesh),this.banners=null,this.avalancheBacklog=0}get cursor(){return this.puffs.cursor}addRidgeSnowBanners(e){this.banners=mC(e),this.banners&&this.group.add(this.banners.mesh)}emitPuff(e,t,n,r,i,a,o=1.2,s=1.9,c=.65,l=1.75,u=0){this.puffs.emit(e,t,n,r,i,a,o,s,c,l,u)}emitBurst(e,t,n,r,i,a,o,s,c=.72,l=2,u=0){for(let d=0;d<r;d++){let r=Math.random()*Math.PI*2,d=bC(.3,1)*i;this.emitPuff(e+yC(1.1),t+Math.random()*.45,n+yC(1.1),Math.cos(r)*d,.35+Math.random()*Math.min(2.2,i*.3),Math.sin(r)*d,bC(a,o),s*bC(.72,1.27),c,l,u)}}emitCarveRoosterTail(e){let t=Math.min(2.2,e.rate),n=t>1.25?2:1;for(let r=0;r<n;r++)this.emitPuff(e.x+yC(.42),e.y+bC(.08,.26),e.z+yC(.42),e.vx+yC(1.8),e.vy*.62+Math.random()*.45,e.vz+yC(1.8),bC(.55,1.1)*(.76+.32*t),bC(.95,1.67),.3+Math.min(.2,t*.1),bC(.82,1.17),0)}emitAvalancheWave(e,t,n){if(!e||!e.active||e.strength<.05)return;this.avalancheBacklog+=n*(38+e.speed*1.5);let r=Math.min(_C,Math.floor(this.avalancheBacklog));if(!(r<=0)){this.avalancheBacklog-=r;for(let n=0;n<r;n++)this.emitAvalanchePuff(e,t,Math.random()<vC)}}emitAvalanchePuff(e,t,n){let r=n?e.frontDist-Math.random()*10:Math.max(2,e.frontDist-8-Math.random()*Math.min(e.frontDist,42)),i=yC(2)*e.width*(n?.92:.78),a=e.originX+e.dirX*r-e.dirZ*i,o=e.originZ+e.dirZ*r+e.dirX*i,s=t.sampleHeight(a,o),c=e.speed*(n?.75:.35);this.emitPuff(a,s+(n?bC(1.4,4):bC(1,3.2)),o,e.dirX*c+yC(4.5),(n?3.2:1.4)+Math.random()*3.8,e.dirZ*c+yC(4.5),n?bC(4.2,9.4):bC(3.4,7.8),n?bC(2.2,3.8):bC(2.6,4.2),(n?.84:.62)*e.strength,n?3.2:2.1,1)}clearAvalanchePuffs(){this.puffs.clearKind(1),this.avalancheBacklog=0}update(e,t,n,r,i,a,o){let s=n*.5/Math.tan(Nt.degToRad(r*.5)),c=i.id===`storm`,l=this.puffs.uniforms;l.uFocalScale.value=s,l.uSunDir.value.copy(a),l.uSunColor.value.copy(i.sunColor),l.uShadowColor.value.copy(i.shadowSkyColor),l.uStorm.value=+!!c;let u=c?gC:hC;this.puffs.simulate(e,u.x,u.z),this.snowfall.update(o,i,a,s,c),this.banners&&this.banners.update(o,i,a,c)}},SC=9.81,CC=Math.PI/180,wC=.93,TC=64*CC,EC=(e,t)=>Math.sqrt(e*e+t*t),DC=(e,t,n)=>Math.sqrt(e*e+t*t+n*n),OC=(e,t,n)=>e<t?t:e>n?n:e;function kC(e,t,n){let r=OC((e-t)/(n-t),0,1);return r*r*(3-2*r)}var AC=(e,t,n,r)=>e+(t-e)*Math.min(1,n*r);function jC(e){return Math.atan2(Math.sin(e),Math.cos(e))}var MC=e=>.5*wC*e/82,NC=42,PC=6,FC=2.7,IC=.05,LC=-22,RC=30,zC=-18,BC=32,VC={min:10,max:29,base:9,perDeg:.65,fromDeg:10,rate:1.4},HC={base:16.5,perDeg:.45,fromDeg:20,maxBonus:10,front:4,proximity:.65,shake:.72},UC=54,WC=.55,GC=28,KC=920,qC=.16,JC=135,YC={edge:.72,width:.85,behind:5,reach:3.5,tail:42,buried:3,clear:6.5,age:1.4};function XC(){return{active:!1,strength:0,originX:0,originZ:0,dirX:0,dirZ:1,frontDist:0,width:28,speed:20,age:0,maxDist:KC,proximity:0,engulfed:!1,cooldown:0}}function ZC(e){e.active=!1,e.strength=0,e.frontDist=0,e.age=0,e.proximity=0,e.engulfed=!1,e.cooldown=0}function QC(e,t=LC,n=RC,r=!1){if(!e.avalanchesEnabled&&!r)return!1;let i=e.state,a=e.terrainData.sampleTerrainInto(i.x,i.z,e.slabSample),o=-a.gx,s=-a.gz,c=EC(o,s);c>.04?(o/=c,s/=c):(o=Math.sin(i.yaw),s=-Math.cos(i.yaw));let l=e.avalanche;l.active=!0,l.strength=1,l.originX=i.x+o*t,l.originZ=i.z+s*t,l.dirX=o,l.dirZ=s,l.frontDist=HC.front,l.width=n,l.speed=HC.base+OC((a.slopeDeg-HC.fromDeg)*HC.perDeg,0,HC.maxBonus),l.age=0,l.proximity=HC.proximity,l.engulfed=!1,l.cooldown=NC,e.slabStress=0,i.camShake=Math.max(i.camShake,HC.shake);let u=e.pool.emit(`avalancheStart`);return u.x=l.originX,u.y=e.terrainData.sampleHeight(l.originX,l.originZ),u.z=l.originZ,u.width=l.width,!0}var $C=e=>e.avalanchesEnabled&&!e.avalanche.active&&e.avalanche.cooldown<=0;function ew(e,t){$C(e)&&(e.slabStress+=t*1.05,e.slabStress>=PC&&QC(e,LC,RC))}function tw(e){$C(e)&&(e.slabStress+=FC,e.slabStress>=PC&&QC(e,zC,BC))}function nw(e,t,n){let r=t.originX+t.dirX*t.frontDist,i=t.originZ+t.dirZ*t.frontDist,a=e.terrainData.sampleTerrainInto(r,i,e.slabSample),o=OC(VC.base+Math.max(0,a.slopeDeg-VC.fromDeg)*VC.perDeg,VC.min,VC.max);t.speed=AC(t.speed,o,VC.rate,n),t.frontDist+=t.speed*n,t.width=Math.min(UC,t.width+n*WC)}function rw(e,t){let n=e.avalanche,r=e.state;if(e.slabStress=Math.max(0,e.slabStress-t*IC),n.cooldown>0&&(n.cooldown=Math.max(0,n.cooldown-t)),!n.active)return n.proximity=0,!1;if(n.age+=t,nw(e,n,t),(n.age>GC||n.frontDist>n.maxDist)&&(n.strength=Math.max(0,n.strength-t*qC),n.strength<=.01))return n.active=!1,n.proximity=0,!1;let i=r.x-n.originX,a=r.z-n.originZ,o=i*n.dirX+a*n.dirZ,s=a*n.dirX-i*n.dirZ;n.proximity=OC(1-EC(o-n.frontDist,Math.max(0,Math.abs(s)-n.width*YC.edge))/JC,0,1)*n.strength,n.proximity>.25&&(r.camShake=Math.max(r.camShake,n.proximity*.36));let c=Math.abs(s)<n.width*YC.width&&o>YC.behind,l=n.frontDist>=o-YC.reach&&n.frontDist<=o+YC.tail;return!c||!l||r.y-r.terrainY>=YC.clear||r.crashed||n.age<=YC.age||(r.faceShotIntensity=Math.min(1,r.faceShotIntensity+t*3.8),n.frontDist<o+YC.buried||n.engulfed)?!1:(n.engulfed=!0,!0)}var iw=8,aw=.55,ow=.45,sw=2.15,cw=.35,lw={x:4.8,y:2.6,z:5.2,fullSpeedMs:6},uw=.15,dw={afterS:2.35,belowMs:2.2},fw=new at,pw=new t;function mw(e,t,n,r,i){let a=e.state;a.crashed=!0,a.crashTimer=0,a.crashReason=t,a.lastLandingQuality=`wipeout`,a.lastTrickText=`wipeout|${t}`,a.lastTrickTime=i,a.faceShotIntensity=.72,a.camShake=1,a.vx*=aw,a.vz*=aw,a.vy=0;let o=e.pool.emit(`crash`);o.x=a.x,o.y=n,o.z=a.z,o.impact=Math.max(iw,r),o.reason=t}function hw(e,t){let n=e.state;n.crashTimer+=t;let r=SC*n.normal.y*ow;n.vx+=n.normal.x*r*t,n.vz+=n.normal.z*r*t;let i=Math.exp(-t*sw);n.vx*=i,n.vz*=i,n.x+=n.vx*t,n.z+=n.vz*t;let a=e.terrainData.sampleHeight(n.x,n.z);n.y=a+cw,n.speed=EC(n.vx,n.vz);let o=Math.min(1,n.speed/lw.fullSpeedMs);if(pw.set(t*lw.x*o,t*lw.y*o,t*lw.z*o),n.quat.multiply(fw.setFromEuler(pw)),n.sprayRate=o*1.4,o>uw){let t=e.pool.emit(`crashTrail`);t.x=n.x,t.y=a,t.z=n.z,t.speed=n.speed}n.crashTimer>dw.afterS&&n.speed<dw.belowMs&&e.standUpHere()}var gw=7.2,_w=new Ht,vw=new at;function yw(e,t){let n=Math.sin(e),r=-Math.cos(e),i=n*t.x+r*t.z,a=n-i*t.x,o=-i*t.y,s=r-i*t.z,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c;let l=o*t.z-s*t.y,u=s*t.x-a*t.z,d=a*t.y-o*t.x,f=1/Math.sqrt(l*l+u*u+d*d);l*=f,u*=f,d*=f;let p=_w.elements;p[0]=l,p[1]=u,p[2]=d,p[4]=u*s-d*o,p[5]=d*a-l*s,p[6]=l*o-u*a,p[8]=-a,p[9]=-o,p[10]=-s}function bw(e,t=0){let n=e.state;yw(n.yaw,e._smoothNormal),e.landingBlend>.001&&t>0?(vw.setFromRotationMatrix(_w),e.landingBlend=Math.max(0,e.landingBlend-t*gw),n.quat.copy(e.landingFromQuat).slerp(vw,1-e.landingBlend*e.landingBlend)):n.quat.setFromRotationMatrix(_w)}var xw={groomed:{glide:.032,side:.17,edge:1,carve:1.5,stop:1,plow:.42,soak:0,pole:1.04},packed:{glide:.038,side:.19,edge:.95,carve:1.42,stop:.94,plow:.4,soak:0,pole:1.04},corn:{glide:.046,side:.22,edge:.88,carve:1.28,stop:.88,plow:.42,soak:4e-4,pole:1},crust:{glide:.032,side:.15,edge:.68,carve:.9,stop:.64,plow:.3,soak:0,pole:.96},ice:{glide:.02,side:.08,edge:.42,carve:.56,stop:.39,plow:.17,soak:0,pole:.6},powder:{glide:.06,side:.26,edge:.74,carve:1,stop:.84,plow:.5,soak:.0013,pole:.86},granite:{glide:.13,side:.3,edge:.3,carve:.4,stop:.42,plow:.3,soak:0,pole:.6}},Sw=e=>e===`packed`||e===`corn`||e===`groomed`,Cw=180/Math.PI,ww={impact:21.5,tilt:58,cross:68},Tw={impact:16.5,tilt:48,cross:54},Ew={impact:13,tilt:48,cross:54},Dw={impact:13,tilt:38,cross:42},Ow=8,kw={seconds:.42,heightM:.72,crossSpeedMs:11},Aw={tilt:.65,impact:.72,cross:.72},jw={sketchy:.72,clean:.96,powder:.9},Mw=9.5,Nw=32,Pw=.5,Fw=3,Iw=-.35,Lw=Math.PI*1.65,Rw=Math.PI*.85,zw=1.25,Bw=.18,Vw=new z,Hw=new z,Uw=new z,Ww=new z,Gw=new z,Kw=e=>e===`powder`?ww:Sw(e)?Tw:e===`crust`?Ew:Dw;function qw(e,t){let n=e.state;t.impact=Math.max(0,-(n.vx*Vw.x+n.vy*Vw.y+n.vz*Vw.z)),Hw.set(0,1,0).applyQuaternion(n.quat),Uw.set(0,0,-1).applyQuaternion(n.quat),t.upAlign=Hw.dot(Vw),t.tiltDeg=Math.acos(OC(t.upAlign,-1,1))*Cw,Ww.set(n.vx,n.vy,n.vz).addScaledVector(Vw,-(n.vx*Vw.x+n.vy*Vw.y+n.vz*Vw.z)),t.planeSpeed=Ww.length(),t.crossDeg=0,t.travelDot=1,t.planeSpeed<=Fw||(Ww.normalize(),Gw.copy(Uw).addScaledVector(Vw,-Uw.dot(Vw)),Gw.length()<=.1||(Gw.normalize(),t.travelDot=Gw.dot(Ww),t.crossDeg=Math.acos(OC(Math.abs(t.travelDot),0,1))*Cw))}function Jw(e,t,n){return e.impact>t.impact?`impact:${e.impact.toFixed(0)}`:e.crossDeg>n?`edge:${e.crossDeg.toFixed(0)}`:e.upAlign<0?`inverted`:`over_rotated`}function Yw(e,t,n,r){let i=e.state,a=e.suspension,o=r?jw.sketchy:n.id===`powder`?jw.powder:jw.clean;i.vx*=o,i.vz*=o,i.camShake=r?.85:Math.min(.55,t.impact*.04);let s=i.vx*Vw.x+i.vy*Vw.y+i.vz*Vw.z;i.vx-=s*Vw.x,i.vy-=s*Vw.y,i.vz-=s*Vw.z;let c=n.id===`powder`?.88:n.id===`ice`?1.12:1.02,l=i.edgeAngle>=0?1:-1;a.vel+=Math.min(4.4,(1.25+Math.min(3.3,t.impact*.36))*c),a.pitchVel-=Math.min(2.6,(.55+t.impact*.19)*c),a.rollVel+=r?l*Math.min(2.4,t.impact*.16):-l*Math.min(.45,t.impact*.03),e.scissorTarget=(r?.86:Math.min(.6,t.impact*.05))*l,n.id===`powder`&&(i.bowWave=Math.min(1,Math.max(i.bowWave,t.impact*.085))),i.faceShotIntensity=Math.min(.65,i.faceShotIntensity+(n.id===`powder`?Math.min(.38,t.impact*.03):.06))}function Xw(e,t,n,r){let i=[t];n&&i.push(`switch`);let a=Math.round(Math.abs(e.airPitch)/Lw),o=Math.round(Math.abs(e.airYaw)/Rw)*180;return a>=1&&i.push(`flip_${e.airPitch>0?`back`:`front`}_${Math.min(a,2)}`),Math.abs(e.airRoll)>zw&&o>=360?i.push(`cork_${o}`):o>=180&&i.push(`spin_${o}`),e.grabDuration>Bw&&i.push(`grab`),r&&!n&&i.push(`to_switch`),i.length===1&&i.push(`drop`),i.push(`air:${e.peakAirHeight.toFixed(1)}`),i.join(`|`)}var Zw={impact:0,upAlign:1,tiltDeg:0,planeSpeed:0,crossDeg:0,travelDot:1};function Qw(e,t,n,r){let i=e.state;i.y=t.y,i.grounded=!0,Vw.set(t.nx,t.ny,t.nz),qw(e,Zw);let a=Zw,o=t.surface,s=Kw(o.id),c=s.cross+(e.gear.isBoard?Ow:0),l=i.airTime>kw.seconds&&i.peakAirHeight>kw.heightM;if(a.tiltDeg>s.tilt||a.impact>s.impact||l&&a.crossDeg>c&&a.planeSpeed>kw.crossSpeedMs){mw(e,Jw(a,s,c),t.y,a.impact,n);return}let u=i.isSwitch,d=a.travelDot<Iw;i.isSwitch=d;let f=a.tiltDeg>s.tilt*Aw.tilt||a.impact>s.impact*Aw.impact||a.crossDeg>c*Aw.cross;i.lastLandingQuality=f?`sketchy`:`clean`,Yw(e,a,o,f),t.slopeDeg>Nw&&t.powder>Pw&&a.impact>Mw&&tw(e),l&&(i.lastTrickText=Xw(i,i.lastLandingQuality,u,d),i.lastTrickTime=n);let p=e.pool.emit(`land`);p.x=i.x,p.y=t.y,p.z=i.z,p.impact=a.impact,p.powder=o.id===`powder`,p.sketchy=f,i.angPitch=0,i.angYaw=0,i.angRoll=0,e.clampLookOffsets(e.camMode),e.landingFromQuat.copy(i.quat),e.landingBlend=1,bw(e,r)}var $w=.045,eT=1.24,tT=.32,nT=.85,rT={spin:6.2,flip:5.4,cork:4.6},iT={spin:11.5,flip:10.2,cork:9.5},aT={spin:2.2,flip:3.2,cork:2.6},oT=.05,sT=1.25,cT=.25,lT=new at,uT=new t(0,0,0,`YXZ`),dT=new z;function fT(e,t){e.stanceMode=`AIR`,e.sideslip=0,e.washOut=0,e.carveLoadG=0,e.sprayRate=0,e.bowWave=Math.max(0,e.bowWave-t*6),e.polePlantL=Math.max(0,e.polePlantL-t*4.5),e.polePlantR=Math.max(0,e.polePlantR-t*4.5),e.skatePush=Math.max(0,e.skatePush-t*5),e.insideUnweight*=Math.exp(-t*4)}function pT(e,t,n,r,i,a){return Math.abs(t)>oT?OC(e+t*n*a,-r,r):e*Math.exp(-a*i)}function mT(e,t,n){let r=e.state,i=t.grab?eT:1;e.airPitchHoldMask&&t.fore<=.15&&(e.airPitchHoldMask=!1);let a=e.airPitchHoldMask&&t.fore>0?0:t.fore,o=OC(t.steer,-1.25,sT);r.angYaw=pT(r.angYaw,o,iT.spin*i,rT.spin*i,aT.spin,n),r.angPitch=pT(r.angPitch,-a,iT.flip*i,rT.flip*i,aT.flip,n),r.angRoll=pT(r.angRoll,t.cork,iT.cork*i,rT.cork*i,aT.cork,n),r.airYaw+=r.angYaw*n,r.airPitch+=r.angPitch*n,r.airRoll+=r.angRoll*n,uT.set(r.angPitch*n,-r.angYaw*n,-r.angRoll*n,`YXZ`),lT.setFromEuler(uT),r.quat.multiply(lT).normalize(),e.airBodyQuat.multiply(lT).normalize(),r.bodyQuat.copy(e.airBodyQuat),dT.set(0,0,-1).applyQuaternion(r.quat),EC(dT.x,dT.z)>cT&&(r.yaw=Math.atan2(dT.x,-dT.z))}function hT(e,t,n,r){let i=e.state;i.airTime+=r,fT(i,r),i.vy-=SC*r;let a=Math.exp(-r*$w);i.vx*=a,i.vz*=a,i.x+=i.vx*r,i.y+=i.vy*r,i.z+=i.vz*r,i.speed=DC(i.vx,i.vy,i.vz);let o=e.terrainData.sampleTerrainInto(i.x,i.z,e.airSample);i.terrainY=o.y,i.normal.set(o.nx,o.ny,o.nz),i.peakAirHeight=Math.max(i.peakAirHeight,i.y-o.y),t.grab&&(i.grabDuration+=r),i.crouch=AC(i.crouch,t.grab?nT:tT,9,r),mT(e,t,r),i.y<=o.y&&Qw(e,o,n,r)}var gT=.55,_T=9,vT=9.8,yT=1.5,bT=1.35,xT=.55,ST={reach:9.5,behind:-2.2,ahead:3.5,panM:5.5,minClose:.12,repeatS:1.8,gapS:.14},CT=16;function wT(){return{trees:new Int32Array(CT).fill(-1),times:new Float64Array(CT),next:0,nextTime:0}}function TT(e){e.trees.fill(-1),e.times.fill(0),e.next=0,e.nextTime=0}function ET(e,t,n){for(let r=0;r<CT;r++)if(e.trees[r]===t&&n-e.times[r]<=ST.repeatS)return!0;return!1}function DT(e,t,n,r,i,a,o){let s=e.state,c=e.whoosh;if(o<c.nextTime)return;let l=n.x-s.x,u=n.z-s.z,d=l*i+u*a;if(d<=ST.behind||d>=ST.ahead||ET(c,t,o))return;c.nextTime=o+ST.gapS,c.trees[c.next]=t,c.times[c.next]=o,c.next=(c.next+1)%CT;let f=s.yaw+e.lookYawOff,p=e.pool.emit(`treeWhoosh`);p.pan=OC((l*Math.cos(f)+u*Math.sin(f))/ST.panM,-1,1),p.closeness=OC(1-r/ST.reach,ST.minClose,1),p.speed=s.speed}function OT(e,t,n,r,i,a,o){let s=e.state,c=r/n,l=i/n;s.x=t.x+c*a,s.z=t.z+l*a;let u=s.vx*c+s.vz*l;return u<-10.5?(mw(e,`struck:${t.kind}`,e.terrainData.sampleHeight(s.x,s.z),-u,o),!0):(u<0&&(s.vx-=c*u*bT,s.vz-=l*u*bT,s.camShake=Math.max(s.camShake,xT)),!1)}function kT(e,t){let n=e.state;if(n.crashed)return;let r=n.speed>_T,i=r?1/Math.max(.1,EC(n.vx,n.vz)):0,a=n.vx*i,o=n.vz*i,s=e.colliderGrid,c=e.colliders.treeShapes??null;s.seek(n.x,n.z);for(let i=s.next();i>=0;i=s.next()){let l=s.at(i),u=l.kind===`tree`,d=u&&c!==null&&i<c.count,f=d?c.radii[i]*c.radiusUnit:l.r,p=d?c.heights[i]*c.heightUnit:l.h,m=r&&u?vT:f+yT,h=n.x-l.x;if(Math.abs(h)>m)continue;let g=n.z-l.z;if(Math.abs(g)>m||n.y>l.y+p)continue;let _=EC(h,g),v=f+gT;if(_<v&&_>.001){if(OT(e,l,_,h,g,v,t))return;s.seek(n.x,n.z,i)}else r&&u&&_<ST.reach&&DT(e,i,l,_,a,o,t)}}var AT=64,jT=class{constructor(e){this.queue=e,this.records=[],this.used=0;for(let e=0;e<AT;e++)this.records.push({type:``})}emit(e){this.queue.length===0&&(this.used=0),this.used===this.records.length&&this.records.push({type:``});let t=this.records[this.used++];return t.type=e,this.queue.push(t),t}},MT=12,NT=2.5,PT={isBoard:!1,sidecutM:17,leanLowRad:24*CC,leanHighRad:54*CC,rollRate:7,releaseRate:5,brakeRollRate:9.5,pivotLow:1.5,pivotHigh:.16,uprightCdA:.78,tuckCdA:.4,baseFriction:1,stopGrip:1,stopPivotRate:3.4,stopCrossRad:78*CC,canPlow:!0,tipPressure:.14,tailPressure:.2},FT={isBoard:!0,sidecutM:8,leanLowRad:26*CC,toeLeanRad:56*CC,heelLeanRad:46*CC,rollRate:6,releaseRate:4.2,brakeRollRate:8,pivotLow:2.1,pivotHigh:.24,uprightCdA:.86,tuckCdA:.62,baseFriction:1.08,stopGrip:.8,stopPivotRate:4.4,stopCrossRad:88*CC,canPlow:!1,tipPressure:.08,tailPressure:.12},IT=e=>e.isBoard?FT:PT;function LT(e,t){return e.isBoard?t===1?e.toeLeanRad:e.heelLeanRad:e.leanHighRad}function RT(e,t,n){let r=kC(n,NT,MT);return e.leanLowRad+(LT(e,t)-e.leanLowRad)*r}function zT(e,t,n){let r=kC(t,.2,.62)*OC(n,0,1);return MC(e.uprightCdA+(e.tuckCdA-e.uprightCdA)*r)}function BT(e,t,n){let r=t>=0?1-t*e.tipPressure:1-t*e.tailPressure;return e.sidecutM*r/n}var VT=.16,HT=.18;function UT(){return{nx:0,ny:1,nz:0,fx:0,fy:0,fz:-1,rx:1,ry:0,rz:0,gtx:0,gty:0,gtz:0,normalAccel:SC,slopeAccel:0,sinSlope:0,hasSlope:!1,gFwd:0,gLat:0,sinFall:0,cosFall:1,fallAngle:0,uphillSign:0}}function WT(e,t){e.nx=t.nx,e.ny=t.ny,e.nz=t.nz;let n=SC*t.ny;e.gtx=n*t.nx,e.gty=n*t.ny-SC,e.gtz=n*t.nz,e.normalAccel=Math.max(.5,n),e.slopeAccel=Math.sqrt(e.gtx*e.gtx+e.gty*e.gty+e.gtz*e.gtz),e.sinSlope=Math.min(1,e.slopeAccel/SC),e.hasSlope=e.slopeAccel>VT}function GT(e,t){let n=Math.sin(t),r=-Math.cos(t),i=n*e.nx+r*e.nz,a=n-i*e.nx,o=-i*e.ny,s=r-i*e.nz,c=1/Math.sqrt(a*a+o*o+s*s);a*=c,o*=c,s*=c,e.fx=a,e.fy=o,e.fz=s,e.rx=o*e.nz-s*e.ny,e.ry=s*e.nx-a*e.nz,e.rz=a*e.ny-o*e.nx,e.gFwd=e.gtx*a+e.gty*o+e.gtz*s,e.gLat=e.gtx*e.rx+e.gty*e.ry+e.gtz*e.rz,e.hasSlope?(e.fallAngle=Math.atan2(e.gLat,e.gFwd),e.sinFall=e.gLat/e.slopeAccel,e.cosFall=e.gFwd/e.slopeAccel):(e.fallAngle=0,e.sinFall=0,e.cosFall=1),e.uphillSign=Math.abs(e.gLat)>HT?-Math.sign(e.gLat):0}var KT=.04,qT=.1,JT=3*CC,YT=12*CC,XT=16*CC,ZT=.85,QT=40*CC,$T=.12,eE=.6,tE=3,nE=46*CC,rE=16*CC,iE=7,aE=.38,oE=16,sE=3.8,cE=5,lE=.2,uE=.9,dE=36,fE=1.2,pE=6.5,mE=.46,hE=5.5,gE=22,_E=.5,vE=4,yE=.05,bE=.3,xE=2,SE=.8,CE=3,wE=8,TE=3,EE=2;function DE(e,t,n){return Math.abs(n)>qT?e.brakeSide=Math.sign(n):e.brakeSide===0&&(e.brakeSide=t.uphillSign||Math.sign(e.state.edgeAngle)||1),e.brakeSide}function OE(e,t,n,r,i,a,o){let s=e.state;a?e.wasBraking||(e.plowLatched=t.canPlow&&i<iE&&n.sinSlope<aE):e.plowLatched=!1,Math.abs(r)>qT&&(e.plowLatched=!1),s.plow=AC(s.plow,+!!e.plowLatched,8,o)}function kE(e,t,n,r,i,a){let o=e.state;if(a&&!e.plowLatched)return DE(e,n,r)*Math.min(TC,nE+n.sinSlope*rE);if(a)return 0;if(Math.abs(r)>KT)return r*RT(t,Math.sign(r),i);let s=n.hasSlope?-n.sinFall*Math.min(XT,n.sinSlope*ZT):0,c=i>tE?-Math.sign(o.slipAngle)*QT*kC(Math.abs(o.slipAngle),$T,eE):0,l=Math.abs(c)>Math.abs(s)?c:s;return e.holdEdge=l/TC,l}function AE(e,t,n,r,i,a){let o=e.state,s=OC(r.steer,-1,1),c=r.brake>0;c||(e.brakeSide=0),OE(e,t,n,s,i,c,a),e.holdEdge=0;let l=kE(e,t,n,s,i,c)/TC,u=o.edgeAngle;o.edgeAngle=AC(u,l,c?t.brakeRollRate:Math.abs(l)<Math.abs(u)?t.releaseRate:t.rollRate+Math.min(2.4,i*.1),a),u*o.edgeAngle<0&&i>cE&&(e.rebound=Math.min(1,i/oE)),e.rebound=Math.max(0,e.rebound-a*sE),o.edgeDeg=o.edgeAngle*64;let d=Math.abs(o.edgeAngle)>=.08;o.uphillEdge=!n.hasSlope||!d?0:Math.sign(o.edgeAngle)===n.uphillSign?1:-1,o.boardEdge=t.isBoard&&d?Math.sign(o.edgeAngle)*1:0,e.wasBraking=c}function jE(e,t,n,r,i){let a=e.state,o=a.edgeAngle-e.holdEdge,s=Math.abs(o)*TC;if(s<JT)return a.carveRadiusM=0,e.washTarget=0,0;let c=kC(s,JT,YT)/(BT(t,a.foreAft,e.gear.turn)*Math.cos(s)),l=Math.max(1,i*i),u=n.normalAccel*Math.tan(s),d=Math.min(c,u/l),f=n.normalAccel*r.carve*e.gear.grip*(1-e.rebound*.25),p=d*l;return e.washTarget=p>f&&i>5?OC((p-f)/Math.max(3.5,f),0,1):0,p>f&&(d=f/l),d*=1-kC(Math.abs(a.slipAngle),lE,uE)*.6,a.carveRadiusM=d>1e-4?1/d:0,d*Math.sign(o)}function ME(e,t,n,r,i){let a=e.state;if(r.brake<=0||e.plowLatched||i<=SE)return 0;let o=e.brakeSide||1,s=OC(-o*a.slipAngle/t.stopCrossRad,0,1),c=o*t.stopPivotRate*(1-s*s),l=n.hasSlope?OC(jC(n.fallAngle+o*Math.PI/2)*EE,-1,1)*t.stopPivotRate:0,u=1-kC(i,TE,wE);return(c+(l-c)*u)*Math.min(1,i/CE)}function NE(e,t,n,r){let i=e.state;if(!t.hasSlope||n.brake>0||e.switchSpin.left>yE)return 0;let a=1-kC(Math.abs(i.edgeAngle),.12,.52),o=kC(i.slopeDeg,hE,gE),s=kC(r,_E,vE);return(i.isSwitch?-t.sinFall:t.sinFall)*t.sinSlope*a*o*s*mE}function PE(e,t,n){let r=Math.cos(n),i=Math.sin(n),a=e.vy*t.nz-e.vz*t.ny,o=e.vz*t.nx-e.vx*t.nz,s=e.vx*t.ny-e.vy*t.nx;e.vx=e.vx*r+a*i,e.vy=e.vy*r+o*i,e.vz=e.vz*r+s*i}function FE(e,t,n,r,i,a,o){let s=e.state,c=s.vx*n.fx+s.vy*n.fy+s.vz*n.fz,l=s.isSwitch?0:kC(-c,bE,xE),u=OC(c,-36,dE)*jE(e,t,n,i,a)*(1-l);e.carveAccel=Math.abs(c*u),PE(s,n,u*o);let d=OC(r.steer,-1,1),f=Math.max(l,1-kC(a,fE,pE)),p=e.switchSpin.left>yE?0:d*(t.pivotHigh+(t.pivotLow-t.pivotHigh)*f);s.yaw+=(u+p+ME(e,t,n,r,a)+NE(e,n,r,a))*o,GT(n,s.yaw),IE(e,n,o)}function IE(e,t,n){let r=e.state,i=Math.sqrt(t.normalAccel*t.normalAccel+e.carveAccel*e.carveAccel);r.carveLoadG=AC(r.carveLoadG,OC(i/SC,.65,2.8),8,n)}var LE={impulse:1.8,seconds:.28,cooldown:.44,capMs:8},RE={impulse:1.28,seconds:.22,cooldown:.21,capMs:7.4},zE={impulse:.85,seconds:.3,cooldown:.62,capMs:2.8},BE=2.25,VE=7.6,HE=5,UE=.14,WE={min:.14,max:1.05,bonus:1.15},GE=.16,KE=.032,qE=9.4,JE=.24,YE=2.2,XE=.08,ZE=.78,QE=-.044,$E=-.022,eD={speedMs:1.4,maxAccel:5,margin:.7},tD={side:.44,ahead:.46,singleSide:.48,singleAhead:.52};function nD(){return{timer:0,seconds:.28,impulse:0,side:0,cooldown:0,lastHand:0,lastTime:-99,prevQ:!1,prevE:!1,prevF:!1,prevAuto:!1,prevSin:0,active:!1}}function rD(e){e.timer=0,e.impulse=0,e.side=0,e.cooldown=0,e.lastHand=0,e.lastTime=-99,e.prevQ=!1,e.prevE=!1,e.prevF=!1,e.prevAuto=!1,e.prevSin=0,e.active=!1}function iD(e,t,n,r,i,a,o){let s=e.state,c=s.x+t.rx*n+t.fx*r,l=s.z+t.rz*n+t.fz*r,u=e.pool.emit(`polePlant`);u.side=i,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=a,u.powder=o}function aD(e,t,n,r,i){let a=e.state;a.poleStrokePulse=1,n===0?(a.polePlantL=Math.max(a.polePlantL,.95),a.polePlantR=Math.max(a.polePlantR,.95),a.skatePush=Math.max(a.skatePush,.85),iD(e,t,-tD.side,tD.ahead,-.42,.56*r,i),iD(e,t,tD.side,tD.ahead,.42,.56*r,i)):(n<0?a.polePlantL=1:a.polePlantR=1,iD(e,t,n*tD.singleSide,tD.singleAhead,n*.72,.62*r,i))}function oD(e,t,n,r=1){let i=e.state;if(!i.grounded||i.crashed)return!1;let a=e.poling,o=e.gear.isBoard,s=o?zE:t===0?LE:RE;if(a.cooldown>0&&(t===0||o)||t!==0&&a.cooldown>GE&&a.lastHand===t)return!1;let c=e.terrainData.sampleTerrainInto(i.x,i.z,e.strokeSample),l=e.strokeFrame;WT(l,c),GT(l,i.yaw);let u=i.isSwitch?-1:1,d=(i.vx*l.fx+i.vy*l.fy+i.vz*l.fz)*u;if(d>=s.capMs)return!1;let f=xw[c.surface.id],p=OC(1-Math.max(0,d)/s.capMs,XE,1),m=n-a.lastTime,h=t!==0&&a.lastHand!==0&&a.lastHand!==t&&m>WE.min&&m<WE.max;return a.impulse=s.impulse*f.pole*(h?WE.bonus:1)*r*p**+ZE,a.seconds=s.seconds,a.timer=s.seconds,a.side=o?0:t,a.cooldown=s.cooldown,a.lastHand=t,a.lastTime=n,o||aD(e,l,t,r,c.surface.id===`powder`),!0}function sD(e,t,n,r){let i=e.poling,a=t.poleL&&!i.prevQ,o=t.poleR&&!i.prevE,s=t.poleF&&!i.prevF;i.prevQ=t.poleL,i.prevE=t.poleR,i.prevF=t.poleF,e.gear.isBoard||t.brake>0||t.jump||(s||t.poleF&&i.cooldown<=0&&n<7.8?oD(e,0,r,1.06):a||t.poleL&&!t.poleR&&i.cooldown<=0&&n<7.2?oD(e,-1,r,1):(o||t.poleR&&!t.poleL&&i.cooldown<=0&&n<7.2)&&oD(e,1,r,1))}function cD(e,t,n,r,i,a){let o=e.state,s=e.poling,c=(o.vx*t.fx+o.vy*t.fy+o.vz*t.fz)*(o.isSwitch?-1:1),l=e.gear.isBoard?zE.capMs:t.gFwd<BE?VE:HE,u=n.fore>UE&&n.brake<=0&&!n.jump&&c<l;if(u){o.skatePush=Math.min(1,o.skatePush+a*5.8),s.prevAuto||(o.skatePhase=.18,oD(e,0,i,.96*n.fore)),o.skatePhase+=a*(qE+Math.min(YE,r*JE));let t=Math.sin(o.skatePhase);s.prevSin<=0&&t>0&&s.cooldown<=0&&oD(e,0,i,.96*n.fore),s.prevSin=t}else s.timer>0&&s.side===0?(o.skatePush=Math.min(1,o.skatePush+a*6.5),o.skatePhase+=a*10.2,s.prevSin=Math.sin(o.skatePhase)):(o.skatePush=Math.max(0,o.skatePush-a*4.8),s.prevSin=0);return s.prevAuto=u,u}function lD(e,t){let n=e.isSwitch?-1:1,r=-t.gFwd*n;if(r<=0)return 0;let i=(e.vx*t.fx+e.vy*t.fy+e.vz*t.fz)*n;if(i>=eD.speedMs)return 0;let a=1-Math.max(0,i)/eD.speedMs;return n*Math.min(eD.maxAccel,r+eD.margin)*a}function uD(e,t,n,r,i,a){let o=e.state,s=e.poling;s.cooldown>0&&(s.cooldown=Math.max(0,s.cooldown-a)),o.poleStrokePulse=Math.max(0,o.poleStrokePulse-a*2.8),sD(e,n,r,i);let c=cD(e,t,n,r,i,a),l=0,u=0;if(s.timer>0){let e=1-s.timer/Math.max(.05,s.seconds),t=Math.sin(e*Math.PI)*(Math.PI/2);l=(o.isSwitch?-1:1)*(s.impulse/Math.max(.05,s.seconds))*t,s.side!==0&&(o.yaw-=s.side*KE*(t/Math.max(.05,s.seconds))*a),u=(s.side===0?QE:$E)*Math.sin(e*Math.PI),s.timer=Math.max(0,s.timer-a)}return e.suspension.poleBob=AC(e.suspension.poleBob,u,18,a),s.active=c||s.timer>0,c&&!e.gear.isBoard?l+lD(o,t):l}var dD=11.5,fD=2.5,pD={base:18,perRate:16},mD={rate:.16,speed:2.8},hD=.35,gD={min:.14,max:6},_D={slopeDeg:27,spray:.4,speed:5,base:4.5,perSpray:5,span:16},vD={slopeDeg:32,powder:.5,spray:1.45,speed:13},yD={spray:1.35,speed:13.5,limit:.55,gain:.42};function bD(e){return e.fxSeed=Math.imul(e.fxSeed,1664525)+1013904223>>>0,e.fxSeed/4294967296}function xD(e,t,n){let r=e.state,i=Math.abs(Math.sin(r.slipAngle));r.sprayRate=OC(r.speed*(i*1.45+Math.abs(r.edgeAngle)*.55+r.sideslip*.65+(t.brake>0?1.15:0))/dD*r.surface.sprayMult,0,fD);let a=0;return r.surface.id===`powder`?a=OC(OC((r.speed-4.8)/13,0,1)*(.44+.5*Math.abs(r.edgeAngle)+.52*i+Math.max(0,r.foreAft)*.25),0,1):n&&t.brake>0&&r.speed>7&&(a=OC((r.speed-7)/18,0,.35)),a}function SD(e,t,n){let r=e.state,i=r.slopeDeg>_D.slopeDeg&&r.surface.id===`powder`&&r.sprayRate>_D.spray&&r.speed>_D.speed,a=EC(t.gx,t.gz);if(!i||a<=.15){i||(e.sluffAccum=0);return}if(e.sluffAccum+=n*(_D.base+r.sprayRate*_D.perSpray*Math.min(1.5,(r.slopeDeg-24)/_D.span)),e.sluffAccum<1)return;e.sluffAccum=Math.min(2,e.sluffAccum-1);let o=-t.gx/a,s=-t.gz/a,c=(bD(e)-.5)*2.2,l=.8+bD(e)*1.4,u=r.x-s*c+o*l,d=r.z+o*c+s*l,f=e.pool.emit(`sluffStream`);f.x=u,f.y=e.terrainData.sampleHeight(u,d)+.08,f.z=d,f.dirX=o,f.dirZ=s,f.slopeDeg=r.slopeDeg,f.strength=OC((r.slopeDeg-26)/18+r.sprayRate*.35,.25,1)}function CD(e,t,n){let r=e.state;if(r.sprayRate<=mD.rate||r.speed<=mD.speed){e.sprayAccum=0;return}if(e.sprayAccum+=n*(pD.base+r.sprayRate*pD.perRate),e.sprayAccum<1)return;e.sprayAccum=Math.min(2,e.sprayAccum-1);let i=Math.cos(r.yaw),a=Math.sin(r.yaw),o=r.edgeAngle>=0?-1:1,s=1.8+r.sprayRate*2.6,c=e.pool.emit(`spray`);c.x=r.x+i*o*.35-Math.sin(r.yaw)*.45,c.y=r.y+.08,c.z=r.z+a*o*.35+Math.cos(r.yaw)*.45,c.vx=r.vx*.28+i*o*s,c.vy=.72+r.sprayRate*1.05,c.vz=r.vz*.28+a*o*s,c.rate=r.sprayRate,c.sluff=r.sluffTrigger>.3,c.slopeX=-t.gx,c.slopeZ=-t.gz}function wD(){return{left:[[0,0],[0,0]],right:[[0,0],[0,0]]}}var TD=(e,t)=>t===e[0]?e[1]:e[0];function ED(e,t){let n=e.state,r=n.surface;if(r.sinkDepth<=.01||n.speed<=hD)return;let i=e.gear.trackSep,a=Math.cos(n.yaw),o=Math.sin(n.yaw),s=n.x-a*i,c=n.z-o*i,l=n.x+a*i,u=n.z+o*i,d=e.trackBuffers;if(!n.prevLeftSki||!n.prevRightSki){n.prevLeftSki=d.left[0],n.prevRightSki=d.right[0],n.prevLeftSki[0]=s,n.prevLeftSki[1]=c,n.prevRightSki[0]=l,n.prevRightSki[1]=u;return}let f=EC(s-n.prevLeftSki[0],c-n.prevLeftSki[1]);if(f<=gD.min||f>=gD.max)return;let p=Math.abs(Math.sin(n.slipAngle)),m=t.brake>0,h=OC(r.sinkDepth*3.15*(.48+.52*Math.min(1,n.speed/12)+Math.abs(n.edgeAngle)*.32),.14,.94),g=TD(d.left,n.prevLeftSki),_=TD(d.right,n.prevRightSki);g[0]=s,g[1]=c,_[0]=l,_[1]=u;let v=e.pool.emit(`track`);v.lA=n.prevLeftSki,v.lB=g,v.rA=n.prevRightSki,v.rB=_,v.radius=(.088+p*.036+(m?.068:0))*e.gear.trackWidth,v.depth=h,v.berm=OC(h*(.62+p*.68+(m?.5:0)),.18,.96),v.skew=Math.sign(n.edgeAngle||n.slipAngle||1)*Math.min(1,Math.abs(n.slipAngle)*1.6),v.iceGlint=r.id===`powder`?.45:.88,n.prevLeftSki=g,n.prevRightSki=_}function DD(e,t,n,r,i){let a=e.state;a.bowWave=AC(a.bowWave,xD(e,n,r),6.5,i),a.sprayRate>yD.spray&&a.surface.id===`powder`&&a.speed>yD.speed&&(a.faceShotIntensity=Math.min(yD.limit,a.faceShotIntensity+i*(a.sprayRate-1.25)*yD.gain)),a.slopeDeg>33&&a.sprayRate>.52&&a.surface.id===`powder`&&(a.sluffTrigger=Math.min(1,a.sluffTrigger+i*1.25)),SD(e,t,i),a.slopeDeg>vD.slopeDeg&&t.powder>vD.powder&&a.sprayRate>vD.spray&&a.speed>vD.speed&&ew(e,i),ED(e,n),CD(e,t,i)}var OD=.42,kD=.55,AD=.1,jD=.8,MD=.4,ND=.75,PD=.1,FD=.42,ID=.6,LD=9,RD=.34,zD=.28,BD=2,VD=.5,HD=.18,UD=.45,WD=6.5,GD=-5.8,KD=2.2,qD=2.4,JD=1.8,YD=.05,XD=.12,ZD=.55,QD=10,$D=4.2,eO=7;function tO(e,t){let n=e.vx*t.nx+e.vy*t.ny+e.vz*t.nz;e.vx-=n*t.nx,e.vy-=n*t.ny,e.vz-=n*t.nz}function nO(e,t,n,r){let i=e.state;e.switchSpin.left>YD||r<=qD||(i.isSwitch&&t>KD?i.isSwitch=!1:!i.isSwitch&&t<GD&&Math.abs(n)<JD&&(i.isSwitch=!0))}function rO(e,t,n,r,i){let a=e.state,o=Math.sign(Math.abs(i)>AD?i:t.gLat),s=Math.max(0,-a.edgeAngle*o)*TC;e.edgeBite=s;let c=Math.sin(Math.min(s,Math.PI/2))**+jD,l=1+Math.min(kD,Math.max(0,a.carveLoadG-1)*OD),u=n.side+n.edge*c*e.gear.grip;if(r.brake>0&&!e.plowLatched){let t=n.stop*e.gear.grip*e.model.stopGrip*(MD+ND*c);u=Math.max(u,t)}return t.normalAccel*l*u*(1-e.rebound*.25)}function iO(e,t,n,r){let i=e.state,a=i.surface.id===`powder`,o=a?e.gear.float:1,s=n.glide*e.gear.glide*e.model.baseFriction/o;if(a){let e=OC(r/LD,0,1);s*=1+RD*(1-e)-Math.max(0,-i.foreAft)*zD}s*=1+VD*Math.exp(-r/BD);let c=1+Math.max(0,i.carveLoadG-1)*OD,l=n.soak/o*r*r*(1-Math.max(0,-i.foreAft)*.35),u=i.plow*n.plow*t.normalAccel*(.6+.4*Math.min(1,r/eO));return s*t.normalAccel*c+l+u+e.carveAccel*PD}function aO(e,t,n){let r=e.state;if(r.surface.id!==`powder`||r.isSwitch||r.foreAft<=ZD||r.pitchContact<=XD||t<=QD)return 0;let i=Math.min(1,(r.pitchContact-XD)*3)*(r.foreAft-.45);return r.faceShotIntensity=Math.min(.42,r.faceShotIntensity+i*n*.55),r.camShake=Math.max(r.camShake,i*.3),i*$D}function oO(e,t,n,r){let i=e.state;i.washOut=AC(i.washOut,e.washTarget,10,r);let a=Math.max(0,Math.abs(t)-.65)/5.5;i.sideslip=AC(i.sideslip,OC(a*(.5+.5*Math.sin(Math.abs(n))),0,1),8,r)}function sO(e,t,n,r){(e.surface.id===`ice`||e.surface.id===`crust`)&&(Math.abs(e.rollContact)>.32&&Math.abs(t)>.42&&n>10||e.washOut>.25||Math.abs(r)>3.5)&&(e.camShake=Math.max(e.camShake,Math.min(.45,.16+e.washOut*.3)))}function cO(e,t,n,r,i,a){let o=e.state;o.vx+=(t.gtx+t.fx*i)*a,o.vy+=(t.gty+t.fy*i)*a,o.vz+=(t.gtz+t.fz*i)*a,tO(o,t);let s=o.vx*t.fx+o.vy*t.fy+o.vz*t.fz,c=o.vx*t.rx+o.vy*t.ry+o.vz*t.rz,l=EC(s,c);nO(e,s,c,l),o.slipAngle=l>.55?Math.atan2(c,Math.max(.28,Math.abs(s))):0;let u=rO(e,t,r,n,c);c-=Math.sign(c)*Math.min(Math.abs(c),u*a),sO(o,o.slipAngle,l,c),oO(e,c,o.slipAngle,a);let d=1-Math.min(1,Math.abs(o.slipAngle)/ID),f=n.brake>0&&!e.plowLatched?t.normalAccel*r.stop*e.gear.grip*e.model.stopGrip*FD*d:0,p=iO(e,t,r,l)+f+aO(e,l,a);s-=Math.sign(s)*Math.min(Math.abs(s),p*a);let m=Math.max(0,1-zT(e.model,o.crouch,o.foreAft)*l*a);s*=m,c*=m,EC(s,c)<(n.brake>0?UD:HD)&&!e.poling.active&&Math.abs(t.gFwd)<p+(n.brake>0?u:0)&&(s=0),o.slopeDeg<WD&&Math.abs(c)<.08&&Math.abs(t.gLat)<u*.9&&(c=0),o.vx=t.fx*s+t.rx*c,o.vy=t.fy*s+t.ry*c,o.vz=t.fz*s+t.rz*c,o.speed=EC(s,c),e.cleanCarve=(1-kC(Math.abs(o.slipAngle),.18,.72))*kC(Math.abs(o.edgeAngle),.1,.42)}var lO=7.5,uO=1.6,dO=1.2,fO=.35,pO=.24,mO=4.8,hO=[1.8,5.6],gO=1.1,_O=.14,vO=13,yO=15,bO=.04,xO=1.4,SO=1.65,CO=.85,wO=6,TO=18,EO=.35,DO=.8,OO=.9,kO=.035,AO=.35;function jO(e,t,n){let r=e.state;if(e.kickerCooldown>0||r.speed<=lO)return null;let i=e.kickers;for(let e=0;e<i.length;e++){let a=i[e],o=t-a.x;if(Math.abs(o)>a.radius)continue;let s=n-a.z;if(Math.abs(s)>a.radius)continue;let c=o*a.fwdX+s*a.fwdZ,l=Math.abs(s*a.fwdX-o*a.fwdZ),u=(r.vx*a.fwdX+r.vz*a.fwdZ)/Math.max(.1,EC(r.vx,r.vz));if(c>dO&&c<a.radius&&l<a.width&&u>fO)return a}return null}function MO(e,t,n,r,i){let a=1/(DC(t,n,r)||1);e.vx+=t*a*i,e.vy+=n*a*i,e.vz+=r*a*i}function NO(e,t){let n=e.state,r=e.pool.emit(`pop`);r.x=n.x,r.y=n.y,r.z=n.z,r.charge=t}function PO(e,t,n,r){let i=e.state;e.kickerCooldown=uO;let a=Math.min(mO,i.speed*(n.rampSlope||pO)),o=i.popCharge*gO*e.gear.pop;MO(i,t.nx*.55,t.ny*.78+.22,t.nz*.55,OC(a+o,hO[0],hO[1])),i.angYaw=r.steer*1.3,i.angPitch=r.fore<-.2?r.fore*1.4:0,NO(e,Math.max(.6,i.popCharge))}function FO(e,t,n){let r=e.state,i=r.surface.id,a=i===`powder`?DO:i===`corn`?OO:1,o=OC((r.speed-wO)/TO,0,1)*EO*r.popCharge,s=((xO+SO*r.popCharge**+CO)*a+o)*e.gear.pop;MO(r,t.nx*.82,t.ny*.82+.18,t.nz*.82,s),r.angYaw=n.steer*(1.1+1.9*r.popCharge),r.angPitch=n.fore<-.2?n.fore*(1.2+1.8*r.popCharge):0,NO(e,r.popCharge),e.suspension.vel=Math.min(0,e.suspension.vel)-AO}function IO(e,t){let n=e.state;n.grounded=!1,n.stanceMode=`AIR`,n.airTime=0,n.launchY=n.y,n.peakAirHeight=0,n.airPitch=0,n.airYaw=0,n.airRoll=0,n.angPitch=0,n.angYaw=0,n.angRoll=0,n.grabDuration=0,n.prevLeftSki=null,n.prevRightSki=null,e.poling.timer=0,e.airBodyQuat.setFromAxisAngle(e.upAxis,-n.yaw),n.bodyQuat.copy(e.airBodyQuat),e.airPitchHoldMask=t.fore>.2,e.landingBlend=0}function LO(e,t,n,r,i,a,o){let s=e.state,c=jO(e,r,i),l=!n.jump&&e.prevJumpHeld&&s.popCharge>bO,u=s.y+s.vy*o,d=u-a>_O&&EC(s.vx,s.vz)>vO&&s.slopeDeg>yO;return!l&&!d&&!c?!1:(IO(e,n),c?PO(e,t,c,n):l?FO(e,t,n):s.angYaw=n.steer*.55,s.popCharge=0,s.x=r,s.z=i,s.y=Math.max(u,a+kO),!0)}var RO=180/Math.PI,zO=2.2,BO={jump:.92,pole:.24,tuck:.62,brake:.36,rest:.12,landShare:.36},VO={maxSpeed:1.3,minDelta:.0045,gap:.52,scale:75},HO={minSpeed:4,gap:.44,maxSkate:.25,minEdge:.28,reachSide:.56,reachAhead:.65},UO={from:.8,to:4.8,steer:.15,rate:11.5,decay:12,mask:.25},WO={tip:.96,tail:.86,side:.28,minSpeed:10},GO=.2;function KO(e,t,n){let r=e.state;r.foreAft=AC(r.foreAft,t.fore,8,n),t.jump&&(r.popCharge=Math.min(1,r.popCharge+n*zO));let i=BO.rest;t.jump?i=BO.jump:e.poling.active?i=BO.pole:t.fore>GO?i=BO.tuck:t.brake>0&&(i=BO.brake);let a=Math.max(i,r.landImpact*BO.landShare),o=a<r.crouch&&(e.suspension.vel>.05||r.landImpact>.14);r.crouch=AC(r.crouch,a,o?2.2:11,n)}function qO(e,t,n){let r=e.state;e.creakCooldown>0&&(e.creakCooldown=Math.max(0,e.creakCooldown-n));let i=Math.abs(r.crouch-e.prevCrouch);t<VO.maxSpeed&&i>VO.minDelta&&e.creakCooldown<=0&&(e.pool.emit(`bootCreak`).strength=Math.min(1,i*VO.scale),e.creakCooldown=VO.gap),e.prevCrouch=r.crouch}function JO(e,t,n,r,i){let a=e.state;a.polePlantL=Math.max(0,a.polePlantL-i*3),a.polePlantR=Math.max(0,a.polePlantR-i*3),e.plantCooldown>0&&(e.plantCooldown=Math.max(0,e.plantCooldown-i));let o=OC(n.steer,-1,1);if(Math.abs(a.edgeAngle)<.08&&Math.abs(o)<.1&&(e.plantSide=0),e.gear.isBoard||r<=HO.minSpeed||n.brake>0||a.skatePush>=HO.maxSkate||e.poling.timer>0||Math.abs(o)<=HO.minEdge)return;let s=Math.sign(o);if(s===e.plantSide||e.plantCooldown>0)return;s>0?a.polePlantR=1:a.polePlantL=1,e.plantSide=s,e.plantCooldown=HO.gap;let c=a.x+t.rx*s*HO.reachSide+t.fx*HO.reachAhead,l=a.z+t.rz*s*HO.reachSide+t.fz*HO.reachAhead,u=e.pool.emit(`polePlant`);u.side=s,u.x=c,u.y=e.terrainData.sampleHeight(c,l),u.z=l,u.strength=Math.min(1,.45+r/22),u.powder=a.surface.id===`powder`}function YO(e,t,n,r){let i=e.state,a=Math.min(1,Math.abs(i.edgeAngle));i.turnLead=AC(i.turnLead,Math.sign(i.edgeAngle)*a,7.5,r),i.insideUnweight=AC(i.insideUnweight,OC(i.edgeAngle*Math.min(1,.25+n/12),-1,1),10,r),e.scissorTarget*=Math.exp(-r*2.6),i.scissorSpread=AC(i.scissorSpread,e.scissorTarget,14,r);let o=1-kC(n,UO.from,UO.to);o>UO.mask&&Math.abs(t.steer)>UO.steer?(e.stepPhase+=r*UO.rate,i.stepBounce=Math.abs(Math.sin(e.stepPhase))*o):i.stepBounce*=Math.exp(-r*UO.decay)}function XO(e,t){let n=e.state;if(n.pitchContact=0,n.rollContact=0,t<=WO.minSpeed)return;let r=n.surface.id,i=Math.sin(n.yaw),a=-Math.cos(n.yaw);if(r===`powder`&&n.foreAft>.5)n.pitchContact=(e.terrainData.sampleHeight(n.x+i*WO.tip,n.z+a*WO.tip)-e.terrainData.sampleHeight(n.x-i*WO.tail,n.z-a*WO.tail))/(WO.tip+WO.tail);else if(r===`ice`||r===`crust`){let t=Math.cos(n.yaw),r=Math.sin(n.yaw);n.rollContact=(e.terrainData.sampleHeight(n.x+t*WO.side,n.z+r*WO.side)-e.terrainData.sampleHeight(n.x-t*WO.side,n.z-r*WO.side))/(2*WO.side)}}function ZO(e,t,n){let r=e.state;if(e.poling.active)return`POLE`;if(n.brake>0)return r.speed>1.2?`SKID`:`HOLD`;let i=r.isSwitch?-t.cosFall:t.cosFall;return t.hasSlope&&r.slopeDeg>3.5&&i<-.25&&r.speed>.6?`UPHILL`:r.washOut>.28||r.sideslip>.26&&e.edgeBite<.35?`SLIP`:e.cleanCarve>.32&&Math.abs(r.edgeAngle)>.26&&r.speed>4?`CARVE`:Math.abs(r.slipAngle)>.34&&r.speed>3.5?`SKID`:r.slopeDeg<4.5&&r.speed<.8?`FLAT`:`GLIDE`}function QO(e,t,n,r,i){let a=e.state,o=e.frame,s=IT(e.gear);e.model=s,WT(o,n),GT(o,a.yaw),a.fallAngleDeg=o.fallAngle*RO;let c=DC(a.vx,a.vy,a.vz);XO(e,c);let l=uD(e,o,t,c,r,i);KO(e,t,i),qO(e,c,i),AE(e,s,o,t,c,i),YO(e,t,c,i),JO(e,o,t,c,i);let u=xw[n.surface.id];FE(e,s,o,t,u,c,i),cO(e,o,t,u,l,i),a.stanceMode=ZO(e,o,t);let d=a.x+a.vx*i,f=a.z+a.vz*i,p=e.terrainData.sampleHeight(d,f);LO(e,o,t,d,f,p,i)||(a.x=d,a.z=f,a.y=p,DD(e,n,t,Sw(n.surface.id),i),bw(e,i))}var $O={yaw:82*CC,minPitch:-38*CC,maxPitch:46*CC},ek={yaw:58*CC,minPitch:-42*CC,maxPitch:42*CC},tk=118*CC,nk=72*CC;function rk(e,t){let n=t===`chesty`?ek:$O,r=t!==`chesty`&&e.isSwitch&&e.grounded?tk:n.yaw;return{maxYaw:e.grounded?r:Math.min(r,nk),minPitch:n.minPitch,maxPitch:n.maxPitch}}function ik(e,t){let n=rk(e.state,t);e.lookYawOff=OC(jC(e.lookYawOff),-n.maxYaw,n.maxYaw),e.lookPitchOff=OC(e.lookPitchOff,n.minPitch,n.maxPitch)}function ak(e,t,n){if(e.state.crashed)return;let r=rk(e.state,e.camMode);e.lookYawOff=OC(e.lookYawOff+t,-r.maxYaw,r.maxYaw),e.lookPitchOff=OC(e.lookPitchOff+n,r.minPitch,r.maxPitch)}var ok=1.35,sk=6.2,ck=9.5,lk=.005,uk=.5;function dk(){return{steer:0,fore:0,cork:0,brake:0,jump:!1,grab:!1,poleL:!1,poleR:!1,poleF:!1}}var fk=(e,t,n)=>e.has(t)||e.has(n)?1:0;function pk(e,t){let n=fk(e.keys,`KeyD`,`ArrowRight`)-fk(e.keys,`KeyA`,`ArrowLeft`);return e.smoothCarve?(e.smoothKeySteer=AC(e.smoothKeySteer,n,n===0?ck:sk,t),n===0&&Math.abs(e.smoothKeySteer)<lk&&(e.smoothKeySteer=0),e.smoothKeySteer):(e.smoothKeySteer=n,n)}function mk(e,t,n){let{keys:r}=e,i=(e.touchSteer||0)+(e.tiltSteer||0);n.steer=OC(pk(e,t)+e.mouseSteer+(e.gamepadSteer||0)+i,-1.35,ok),n.fore=OC(fk(r,`KeyW`,`ArrowUp`)-fk(r,`KeyS`,`ArrowDown`)+(e.gamepadFore||0)+(e.touchFore||0),-1,1),n.cork=OC(+!!r.has(`KeyE`)-!!r.has(`KeyQ`)+(e.gamepadCork||0),-1,1),n.brake=Math.min(1,Math.max(fk(r,`ShiftLeft`,`ShiftRight`),e.gamepadBrake||0,e.touchBrake||0)),n.jump=r.has(`Space`)||e.jumpHeld||!!e.gamepadJump,n.grab=r.has(`KeyF`)||e.grabHeld||!!e.gamepadGrab,n.poleL=r.has(`KeyQ`)||e.gamepadCork<-.5,n.poleR=r.has(`KeyE`)||e.gamepadCork>uk,n.poleF=n.grab||e.touchPoleHeld}var hk=30,gk=3600,_k=`x.y.z.terrainY.yaw.edgeAngle.crouch.foreAft.slipAngle.turnLead.shiftyAngle.landImpact.grabbing.speed.grounded.crashed.isSwitch.slopeDeg.sprayRate.polePlantL.polePlantR.skatePhase.skatePush.insideUnweight.scissorSpread.bowWave.edgeDeg.fallAngleDeg.stanceMode`.split(`.`),vk=.5;function yk(){let e={t:vk,nx:vk,ny:vk,nz:vk,qx:vk,qy:vk,qz:vk,qw:vk,surfId:``};for(let t=0;t<_k.length;t++)e[_k[t]]=vk;return e}var bk=class{constructor(e){this.frames=e,this.spare=Array.from({length:gk},yk),this.accum=0}reset(){for(let e=0;e<this.frames.length;e++)this.spare.push(this.frames[e]);this.frames.length=0,this.accum=0}takeFrame(){let{frames:e}=this;if(e.length<gk){let t=this.spare.pop();return e.push(t),t}let t=e[0];return e.copyWithin(0,1),e[3599]=t,t}write(e,t){let n=this.takeFrame();n.t=t;for(let t=0;t<_k.length;t++)n[_k[t]]=e[_k[t]];n.nx=e.normal.x,n.ny=e.normal.y,n.nz=e.normal.z,n.qx=e.quat.x,n.qy=e.quat.y,n.qz=e.quat.z,n.qw=e.quat.w,n.surfId=e.surface.id}tick(e,t,n){this.accum+=n,this.accum<1/hk||(this.accum-=1/hk,this.write(e,t))}},xk=5,Sk=.025;function Ck(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:0,yaw:0,edgeAngle:0,edgeDeg:0,crouch:0,popCharge:0,foreAft:0,slipAngle:0,turnLead:0,shiftyAngle:0,isSwitch:!1,grounded:!0,crashed:!1,crashTimer:0,crashReason:``,grabbing:!1,airTime:0,peakAirHeight:0,launchY:0,airPitch:0,airYaw:0,airRoll:0,angPitch:0,angYaw:0,angRoll:0,grabDuration:0,surface:Qt.POWDER,slopeDeg:0,terrainY:0,normal:new z(0,1,0),quat:new at,bodyQuat:new at,prevLeftSki:null,prevRightSki:null,rollContact:0,pitchContact:0,startElev:0,verticalDropped:0,maxSpeedKmh:0,lastTrickText:``,lastTrickTime:-99,lastLandingQuality:``,faceShotIntensity:0,camShake:0,landImpact:0,sluffTrigger:0,sprayRate:0,breathing:0,polePlantL:0,polePlantR:0,skatePhase:0,skatePush:0,insideUnweight:0,scissorSpread:0,bowWave:0,fallAngleDeg:0,uphillEdge:0,sideslip:0,washOut:0,carveLoadG:1,stanceMode:`FLAT`,poleStrokePulse:0,stepBounce:0,plow:0,boardEdge:0,carveRadiusM:0}}function wk(e){e.isSwitch=!1,e.edgeAngle=0,e.edgeDeg=0,e.crouch=0,e.polePlantL=0,e.polePlantR=0,e.skatePush=0,e.insideUnweight=0,e.scissorSpread=0,e.bowWave=0,e.sideslip=0,e.washOut=0,e.carveLoadG=1,e.poleStrokePulse=0,e.stepBounce=0,e.landImpact=0,e.plow=0,e.boardEdge=0,e.carveRadiusM=0,e.angPitch=0,e.angYaw=0,e.angRoll=0,e.airPitch=0,e.airYaw=0,e.airRoll=0,e.prevLeftSki=null,e.prevRightSki=null}function Tk(e,t,n,r,i){wk(e),e.x=n,e.z=r,e.y=t.y,e.terrainY=t.y,e.yaw=i,e.vx=0,e.vy=0,e.vz=0,e.speed=0,e.popCharge=0,e.foreAft=0,e.slipAngle=0,e.turnLead=0,e.shiftyAngle=0,e.grounded=!0,e.crashed=!1,e.crashTimer=0,e.crashReason=``,e.grabbing=!1,e.airTime=0,e.peakAirHeight=0,e.grabDuration=0,e.surface=t.surface,e.slopeDeg=t.slopeDeg,e.normal.set(t.nx,t.ny,t.nz),e.startElev=t.y,e.verticalDropped=0,e.maxSpeedKmh=0,e.faceShotIntensity=0,e.camShake=0,e.sluffTrigger=0,e.sprayRate=0,e.breathing=0,e.skatePhase=0,e.uphillEdge=0,e.lastTrickText=``,e.rollContact=0,e.pitchContact=0,e.stanceMode=t.slopeDeg<xk?`FLAT`:`GLIDE`,e.fallAngleDeg=EC(t.gx,t.gz)>Sk?Nt.radToDeg(jC(Math.atan2(-t.gx,t.gz)-i)):0}var Ek={stiffness:29,damping:9.2,min:-.05,max:.44},Dk={stiffness:36,damping:10.4,min:-.26,max:.14},Ok={stiffness:42,damping:10,min:-.24,max:.24},kk=.28,Ak=4e-4,jk=.002;function Mk(){return{disp:0,vel:0,pitch:0,pitchVel:0,roll:0,rollVel:0,poleBob:0}}function Nk(e){e.disp=0,e.vel=0,e.pitch=0,e.pitchVel=0,e.roll=0,e.rollVel=0,e.poleBob=0}function Pk(e,t){return e.vel+=(-Ek.stiffness*e.disp-Ek.damping*e.vel)*t,e.disp=OC(e.disp+e.vel*t,Ek.min,Ek.max),Math.abs(e.disp)<Ak&&Math.abs(e.vel)<jk&&(e.disp=0,e.vel=0),e.pitchVel+=(-Dk.stiffness*e.pitch-Dk.damping*e.pitchVel)*t,e.pitch=OC(e.pitch+e.pitchVel*t,Dk.min,Dk.max),e.rollVel+=(-Ok.stiffness*e.roll-Ok.damping*e.rollVel)*t,e.roll=OC(e.roll+e.rollVel*t,Ok.min,Ok.max),OC(Math.max(0,e.disp)/kk,0,1)}var Fk=-.14,Ik=Yt,Lk=-.25,Rk=16,zk={face:2.4,shake:3.2,sluff:1.5},Bk={minRate:7.2,share:13.5,lookDecay:12,hopDecay:3.85,rest:5e-4},Vk=.45,Hk={hardKmh:32,up:.16,down:.055},Uk=.1,Wk=.08,Gk=5369127,Kk=.25,qk=()=>({y:0,rawY:0,nx:0,ny:1,nz:0,gx:0,gz:0,slopeRad:0,slopeDeg:0,ao:0,powder:0,curv:0,surface:null}),Jk=class{constructor(e,t=[],n=[]){this.terrainData=e,this.colliders=t,this.colliderGrid=new Ua(t),this.kickers=n,this.gear={isBoard:!1,grip:1,glide:1,float:1,turn:1,pop:1,trackSep:.31,trackWidth:1},this.model=PT,this.state=Ck(),this.avalanche=XC(),this.avalanchesEnabled=!0,this.events=[],this.pool=new jT(this.events),this.replayFrames=[],this.recorder=new bk(this.replayFrames),this.camMode=`gopro`,this.lookYawOff=0,this.lookPitchOff=0,this.cameraCut=!0,this.initInputs(),this.initWorkspace(),this.resetInternals()}initInputs(){this.keys=new Set,this.mouseSteer=0,this.gamepadSteer=0,this.gamepadFore=0,this.gamepadBrake=0,this.gamepadCork=0,this.gamepadJump=!1,this.gamepadGrab=!1,this.touchSteer=0,this.touchFore=0,this.smoothCarve=!1,this.smoothKeySteer=0,this.headSteerEnabled=!1,this.freeLookHeld=!1,this.grabHeld=!1,this.touchPoleHeld=!1,this.jumpHeld=!1,this.prevJumpHeld=!1,this.input=dk()}initWorkspace(){this.frame=UT(),this.strokeFrame=UT(),this.sample=qk(),this.airSample=qk(),this.strokeSample=qk(),this.slabSample=qk(),this.suspension=Mk(),this.poling=nD(),this.switchSpin={left:0,dir:1,hop:0},this.whoosh=wT(),this.trackBuffers=wD(),this._smoothNormal=new z(0,1,0),this.airBodyQuat=new at,this.landingFromQuat=new at,this.upAxis=new z(0,1,0)}resetInternals(){this.rebound=0,this.holdEdge=0,this.brakeSide=0,this.wasBraking=!1,this.plowLatched=!1,this.washTarget=0,this.carveAccel=0,this.edgeBite=0,this.cleanCarve=0,this.scissorTarget=0,this.stepPhase=0,this.prevCrouch=0,this.creakCooldown=0,this.plantCooldown=0,this.plantSide=0,this.kickerCooldown=0,this.sprayAccum=0,this.sluffAccum=0,this.slabStress=0,this.airPitchHoldMask=!1,this.landingBlend=0,this.smoothKeySteer=0,this.fxSeed=Gk,this.switchSpin.left=0,this.switchSpin.dir=1,this.switchSpin.hop=0,Nk(this.suspension),rD(this.poling),TT(this.whoosh)}get _landDisp(){return this.suspension.disp}get _switchSpinRem(){return this.switchSpin.left}_updateGroundedQuaternion(e=0){bw(this,e)}spawn(e){let t=this.terrainData.sampleTerrain(e.x,e.z),n=this.state;Tk(n,t,e.x,e.z,e.yaw),this._smoothNormal.set(t.nx,t.ny,t.nz),this.lookYawOff=0,this.lookPitchOff=Fk,this.resetInternals(),this.airBodyQuat.setFromAxisAngle(this.upAxis,-n.yaw),n.bodyQuat.copy(this.airBodyQuat),bw(this),ZC(this.avalanche),this.recorder.reset(),this.events.length=0,this.cameraCut=!0}resetAvalanche(){ZC(this.avalanche)}setAvalanchesEnabled(e){if(this.avalanchesEnabled=!!e,!this.avalanchesEnabled){if(this.avalanche.active){this.state.camShake=0;for(let e=this.events.length-1;e>=0;e--)this.events[e].type===`avalancheStart`&&this.events.splice(e,1)}ZC(this.avalanche)}}triggerAvalanche(e=-22,t=30,n=!1){return QC(this,e,t,n)}triggerPoleStroke(e=0,t=0,n=1){return oD(this,e,t,n)}standUpHere(){let e=this.state,t=this.terrainData.sampleTerrain(e.x,e.z);e.y=t.y,e.vx*=Uk,e.vy=0,e.vz*=Uk,e.crashed=!1,e.crashTimer=0,e.grounded=!0,wk(e),this.rebound=0,this.scissorTarget=0,this.landingBlend=0,this.switchSpin.left=0,this.switchSpin.hop=0,this.poling.timer=0,this.poling.impulse=0,Nk(this.suspension),EC(t.gx,t.gz)>Wk&&(e.yaw=Math.atan2(-t.gx,t.gz)),this.lookYawOff=0,this.lookPitchOff=Fk,bw(this),this.cameraCut=!0}toggleSwitch(e=0,t=!1){let n=this.state;if(!n.grounded||n.crashed)return!1;n.isSwitch=!n.isSwitch;let r=this.switchSpin;if(t){let e=r.left>.001?r.dir*r.left:0;return n.yaw=jC(n.yaw+Math.PI-e),r.left=0,r.hop=0,this.lookYawOff=0,this.landingBlend=0,this.cameraCut=!0,bw(this),!0}return r.left>.01?(r.left=Math.PI-r.left,r.dir=-r.dir):(r.left=Math.PI,r.dir=Math.abs(n.edgeAngle)>.08?Math.sign(n.edgeAngle):1),r.hop=1,this.suspension.vel=Math.max(this.suspension.vel,Vk),!0}getLookBounds(e=this.camMode){return rk(this.state,e)}setCamMode(e){this.camMode=e||`gopro`,ik(this,this.camMode)}clampLookOffsets(e=this.camMode){ik(this,e)}addHeadLookDelta(e,t){ak(this,e,t)}stepSwitchSpin(e){let t=this.state,n=this.switchSpin;if(n.left>Bk.rest&&t.grounded&&!t.crashed){let r=Math.min(n.left,Math.max(e*Bk.minRate,n.left*Math.min(1,e*Bk.share)));t.yaw=jC(t.yaw+n.dir*r),n.left=Math.max(0,n.left-r),this.lookYawOff*=Math.exp(-e*Bk.lookDecay)}else(!t.grounded||t.crashed)&&(n.left=0);n.hop>0&&(n.hop=Math.max(0,n.hop-e*Bk.hopDecay))}sampleUnderRider(e){let t=this.state,n=this.terrainData.sampleTerrainInto(t.x,t.z,this.sample);return t.terrainY=n.y,t.surface=n.surface,t.slopeDeg=n.slopeDeg,t.normal.set(n.nx,n.ny,n.nz),this._smoothNormal.lerp(t.normal,Math.min(1,e*Rk)).normalize(),n}decayEffects(e){let t=this.state;t.faceShotIntensity=Math.max(0,t.faceShotIntensity-e*zk.face),t.camShake=Math.max(0,t.camShake-e*zk.shake),t.sluffTrigger=Math.max(0,t.sluffTrigger-e*zk.sluff),t.landImpact=Pk(this.suspension,e)}keepOnMap(){let e=this.state;Math.abs(e.x)<=Ik&&Math.abs(e.z)<=Ik||(e.x=OC(e.x,-Ik,Ik),e.z=OC(e.z,-Ik,Ik),e.vx*=Lk,e.vz*=Lk)}updateRunStats(e){let t=this.state;t.verticalDropped=Math.max(t.verticalDropped,t.startElev-t.y);let n=t.speed*3.6;n>t.maxSpeedKmh&&(t.maxSpeedKmh=n),t.breathing=n>Hk.hardKmh?Math.min(1,t.breathing+e*Hk.up):Math.max(0,t.breathing-e*Hk.down)}step(e,t){let n=this.state,r=this.input;mk(this,e,r),n.grabbing=r.grab,this.kickerCooldown>0&&(this.kickerCooldown=Math.max(0,this.kickerCooldown-e));let i=this.sampleUnderRider(e);rw(this,e)&&mw(this,`avalanche`,i.y,18,t),this.decayEffects(e),this.stepSwitchSpin(e),n.crashed?(hw(this,e),this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump):(this.keepOnMap(),n.grounded?QO(this,r,i,t,e):hT(this,r,t,e),kT(this,t),this.updateRunStats(e),(n.speed>Kk||!n.grounded||this.replayFrames.length>0)&&this.recorder.tick(n,t,e),this.prevJumpHeld=r.jump)}};async function Yk(){return Jk}var Xk=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Zk=new h(2,2),Qk=new me(-1,1,1,-1,0,1),$k=class{constructor({uniforms:e,fragmentShader:t}){this.uniforms=e,this.material=new le({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:Xk,fragmentShader:t});let n=new Le(Zk,this.material);n.frustumCulled=!1,this.scene=new ee,this.scene.add(n)}draw(e,t){e.setRenderTarget(t),e.render(this.scene,Qk)}};function eA(e,t,n){let r=e.getContext(),i=Math.min(t,e.capabilities.maxSamples||0);if(i<=0)return 0;let a=r.createFramebuffer(),o=r.createRenderbuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.bindRenderbuffer(r.RENDERBUFFER,o);try{r.renderbufferStorageMultisample(r.RENDERBUFFER,i,n?r.RGBA16F:r.RGBA8,4,4),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,o),(r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE||r.getError()!==r.NO_ERROR)&&(i=0)}catch{i=0}return r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindRenderbuffer(r.RENDERBUFFER,null),r.deleteRenderbuffer(o),r.deleteFramebuffer(a),i}var tA=1.18,nA=2.2,rA=1.8,iA=`
  const float KERNEL_CENTER = 0.227027;
  const float KERNEL[4] = float[4](0.1945946, 0.1216216, 0.054054, 0.016216);
`,aA=`
  uniform sampler2D uScene;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${iA}

  vec3 highlight(vec2 uv) {
    vec3 c = texture2D(uScene, clamp(uv, 0.0, 1.0)).rgb;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    return c * max(0.0, lum - ${tA}) / (lum + 0.001);
  }

  void main() {
    vec3 sum = highlight(vUv) * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (highlight(vUv + offset) + highlight(vUv - offset)) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,oA=`
  uniform sampler2D uSource;
  uniform vec2 uStep;
  varying vec2 vUv;
  ${iA}

  void main() {
    vec3 sum = texture2D(uSource, vUv).rgb * KERNEL_CENTER;
    for (int i = 0; i < 4; i++) {
      vec2 offset = uStep * float(i + 1);
      sum += (texture2D(uSource, clamp(vUv + offset, 0.0, 1.0)).rgb
        + texture2D(uSource, clamp(vUv - offset, 0.0, 1.0)).rgb) * KERNEL[i];
    }
    gl_FragColor = vec4(sum, 1.0);
  }
`,sA=class{constructor(e,t,n){let r=Math.max(1,e>>1),i=Math.max(1,t>>1);this.extractTarget=new We(r,i,n),this.blurTarget=new We(r,i,n),this.extract=new $k({uniforms:{uScene:{value:null},uStep:{value:new ke}},fragmentShader:aA}),this.blur=new $k({uniforms:{uSource:{value:this.extractTarget.texture},uStep:{value:new ke}},fragmentShader:oA}),this.setSteps(e,i)}get texture(){return this.blurTarget.texture}setSteps(e,t){this.extract.uniforms.uStep.value.set(nA/e,0),this.blur.uniforms.uStep.value.set(0,rA/t)}resize(e,t){let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.extractTarget.setSize(n,r),this.blurTarget.setSize(n,r),this.setSteps(e,r)}render(e,t){this.extract.uniforms.uScene.value=t,this.extract.draw(e,this.extractTarget),this.blur.uniforms.uSource.value=this.extractTarget.texture,this.blur.draw(e,this.blurTarget)}},cA=`
  precision highp float;
  uniform sampler2D uScene;
  uniform sampler2D uBloom;
  uniform sampler2D uShafts;
  uniform float uHasShafts;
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
    vec3 color = edgeResolve(uv, texel.rgb);
    #else
    vec3 color = resolveWorld(uv, texel);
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
`;function lA(e,t){let n=new $k({uniforms:{uScene:{value:null},uBloom:{value:null},uShafts:{value:null},uHasShafts:{value:0},uTexel:{value:new ke(1/e,1/t)},uExposure:{value:.72},uBloomStrength:{value:.24},uBarrel:{value:.055},uSpeedFactor:{value:0},uAngVel:{value:new ke},uRollVel:{value:0},uHorizonUV:{value:new ke(.5,.55)},uSunUV:{value:new ke(.5,.8)},uSunVis:{value:0},uSunColor:{value:new H(1,1,1)},uFaceShot:{value:0},uLensWet:{value:0},uBreath:{value:0},uStormStreaks:{value:0},uAspect:{value:e/t},uTime:{value:0}},fragmentShader:cA});return R(n.material,`POST_LOW`),n}var uA=22,dA=`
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
    vec2 stride = toSun * (0.94 / float(${uA}));
    vec2 at = vUv + stride * marchJitter(gl_FragCoord.xy);
    vec3 warmSun = mix(uSunColor, vec3(1.0, 0.74, 0.36), 0.32);
    vec3 gathered = vec3(0.0);
    float weight = 1.0;
    for (int i = 0; i < ${uA}; i++) {
      gathered += skyEmission(at, scale, warmSun) * weight;
      weight *= 0.942;
      at += stride;
    }
    float falloff = exp(-sunDistance * 1.12) * (1.0 - smoothstep(0.04, 1.24, sunDistance));
    gl_FragColor = vec4(gathered / float(${uA}) * uIntensity * onScreen * falloff, 1.0);
  }
`,fA=class{constructor(e,t,n){this.target=new We(Math.max(1,e>>1),Math.max(1,t>>1),n),this.pass=new $k({uniforms:{uScene:{value:null},uSunUV:{value:new ke(.5,.8)},uSunColor:{value:new H(1,1,1)},uIntensity:{value:0},uAspect:{value:e/t}},fragmentShader:dA})}get texture(){return this.target.texture}resize(e,t){this.target.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.pass.uniforms.uAspect.value=e/t}render(e,t,n,r,i,a){let o=this.pass.uniforms;o.uScene.value=t,n&&o.uSunUV.value.set(n.x,n.y),r&&o.uSunColor.value.copy(r),o.uIntensity.value=i*a,this.pass.draw(e,this.target)}},pA=4,mA=.22,hA=.55,gA=.055,_A=.005,vA=class{constructor(e,t,n){this.renderer=e,this.width=Math.max(1,t),this.height=Math.max(1,n);let i=e.getContext();this.isHDR=!!(i.getExtension(`EXT_color_buffer_float`)||i.getExtension(`EXT_color_buffer_half_float`)),this.rtType=this.isHDR?Qe:De,this.maxHardwareSamples=eA(e,pA,this.isHDR),this.msaaSamples=this.maxHardwareSamples;let a={type:this.rtType,format:r,minFilter:W,magFilter:W,depthBuffer:!1,stencilBuffer:!1};this.sceneRT=new We(this.width,this.height,{...a,depthBuffer:!0,samples:this.msaaSamples}),this.bloom=new sA(this.width,this.height,a),this.shafts=new fA(this.width,this.height,a),this.composite=lA(this.width,this.height)}setMSAA(e){let t=Math.max(0,Math.min(this.maxHardwareSamples,e|0));t!==this.msaaSamples&&(this.msaaSamples=t,this.sceneRT.samples=t,this.sceneRT.dispose())}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t),this.sceneRT.setSize(this.width,this.height),this.bloom.resize(this.width,this.height),this.shafts.resize(this.width,this.height);let n=this.composite.uniforms;n.uTexel.value.set(1/this.width,1/this.height),n.uAspect.value=this.width/this.height}render(e,t,n){let{renderer:r}=this;r.setRenderTarget(this.sceneRT),r.render(e,t);let i=n.bloomStrength??mA,a=!n.skipBloom&&i>_A;a&&this.bloom.render(r,this.sceneRT.texture);let o=n.godRayVis??0,s=n.godRayStrength??hA,c=!n.skipGodRays&&o>_A&&s>_A;c&&this.shafts.render(r,this.sceneRT.texture,n.sunUV,n.sunColor,o,s),this.applyCompositeUniforms(n,a?i:0,c),this.composite.draw(r,null)}applyCompositeUniforms(e,t,n){let r=this.composite.uniforms;r.uScene.value=this.sceneRT.texture,r.uBloom.value=this.bloom.texture,r.uShafts.value=this.shafts.texture,r.uHasShafts.value=+!!n,r.uExposure.value=e.exposure,r.uBloomStrength.value=t,r.uBarrel.value=e.barrel??gA;let i=!e.disableMotionBlur;r.uSpeedFactor.value=i?e.speedFactor??0:0,i&&e.angVel?r.uAngVel.value.set(e.angVel.x,e.angVel.y):r.uAngVel.value.set(0,0),r.uRollVel.value=i?e.rollVel??0:0,e.horizonUV?r.uHorizonUV.value.set(e.horizonUV.x,e.horizonUV.y):r.uHorizonUV.value.set(.5,.55),e.sunUV&&r.uSunUV.value.set(e.sunUV.x,e.sunUV.y),e.sunColor&&r.uSunColor.value.copy(e.sunColor),r.uSunVis.value=e.sunVis??0,r.uFaceShot.value=e.faceShot??0,r.uLensWet.value=e.lensWet??0,r.uBreath.value=e.breath??0,r.uStormStreaks.value=e.stormStreaks??0,r.uTime.value=e.time??0}},yA=1024,bA=5,xA=256,SA=6,CA=32,wA={torso:[0,0,.5,.5],sleeveL:[.5,0,.75,.5],sleeveR:[.75,0,1,.5],legL:[0,.5,.25,1],legR:[.25,.5,.5,1],hips:[.5,.5,1,.75],hood:[.5,.75,1,1]};function TA(e,t){let n=t[0]*yA,r=(t[2]-t[0])*yA,i=(t[3]-t[1])*yA,a=yA-t[3]*yA;return{x:n,y:a,w:r,h:i,u:e=>n+e*r,v:e=>a+(1-e)*i}}var EA=(e,t,n,r,i)=>{e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};function DA(e,t,n,r,i,a,o,s,c){e.lineCap=`round`;for(let l=3;l>=1;l--)e.strokeStyle=`rgba(255,255,255,${c*.26/l})`,e.lineWidth=s*l,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(r,i,a,o),e.stroke();e.strokeStyle=`rgba(0,0,0,${c*.3})`,e.lineWidth=s*.6,e.beginPath(),e.moveTo(t+s,n+s),e.quadraticCurveTo(r+s,i+s,a+s,o+s),e.stroke()}function OA(e,t,n,r,i,a,o=2.4){e.strokeStyle=`rgba(0,0,255,0.8)`,e.lineWidth=o,EA(e,n,r,i,a),t.strokeStyle=`rgba(0,0,0,0.75)`,t.lineWidth=o+1,EA(t,n,r,i,a);let s=Math.hypot(i-n,a-r)||1,c=(a-r)/s*bA,l=-(i-n)/s*bA;t.setLineDash([4,3]),t.strokeStyle=`rgba(255,255,255,0.8)`,t.lineWidth=1.6,EA(t,n+c,r+l,i+c,a+l),t.setLineDash([]),e.setLineDash([4,3]),e.strokeStyle=`rgba(0,0,255,0.3)`,e.lineWidth=1.2,EA(e,n+c,r+l,i+c,a+l),e.setLineDash([])}function kA(e,t,n,r,i,a,o,s){let c=n,l=r;for(let u=1;u<=14;u++){let d=u/14,f=(1-d)*(1-d)*n+2*d*(1-d)*i+d*d*o,p=(1-d)*(1-d)*r+2*d*(1-d)*a+d*d*s;OA(e,t,c,l,f,p,2),c=f,l=p}}function AA(e,t,n,r,i){e.fillStyle=`rgb(255,255,0)`,e.fillRect(t,n,r,i)}function jA(e,t){let n=TA(e,wA.torso);AA(e,n.x,n.v(.86),n.w,n.v(1)-n.v(.86)+40),OA(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86)),OA(e,t,n.x,n.v(.09),n.x+n.w,n.v(.09),3);for(let r of[.25,.75])OA(e,t,n.u(r),n.v(0),n.u(r),n.v(.86));let r=n.u(.5);e.fillStyle=`rgba(0,255,190,1)`,e.fillRect(r-5,n.v(1),10,n.h),t.fillStyle=`rgb(180,180,180)`,t.fillRect(r-9,n.v(1),18,n.h);for(let e=n.v(1);e<n.v(0);e+=5)t.fillStyle=`rgb(90,90,90)`,t.fillRect(r-3,e,6,2);OA(e,t,r-15,n.v(1),r-15,n.v(0));for(let[r,i,a,o]of[[.385,.68,62,-.3],[.615,.68,62,.3],[.36,.28,92,.55],[.64,.28,92,-.55]]){let s=n.u(r),c=n.v(i),l=Math.sin(o)*a,u=Math.cos(o)*a;e.strokeStyle=`rgba(0,255,190,1)`,e.lineWidth=6,EA(e,s-l/2,c-u/2,s+l/2,c+u/2),t.strokeStyle=`rgb(210,210,210)`,t.lineWidth=11,EA(t,s-l/2,c-u/2,s+l/2,c+u/2)}e.fillStyle=`rgb(255,255,0)`,e.fillRect(n.u(0),n.v(.645),n.u(.09)-n.u(0),12),e.fillRect(n.u(.91),n.v(.645),n.u(1)-n.u(.91),12),kA(e,t,n.u(.02),n.v(.74),n.u(.14),n.v(.68),n.u(.235),n.v(.8)),kA(e,t,n.u(.98),n.v(.74),n.u(.86),n.v(.68),n.u(.765),n.v(.8));for(let[r,i]of[[.19,.17],[.31,.33],[.69,.67],[.81,.83]])kA(e,t,n.u(r),n.v(.8),n.u((r+i)/2+(r<.5?.012:-.012)),n.v(.42),n.u(i),n.v(.09));kA(e,t,n.u(.36),n.v(.86),n.u(.42),n.v(.76),n.u(.47),n.v(.74)),kA(e,t,n.u(.64),n.v(.86),n.u(.58),n.v(.76),n.u(.53),n.v(.74));for(let e=0;e<16;e++){let r=e/16+.02;DA(t,n.u(r),n.v(.42+e%3*.03),n.u(r+.03),n.v(.33),n.u(r+.015),n.v(.2),5,.75)}for(let e of[.2,.3,.7,.8])DA(t,n.u(e),n.v(.78),n.u(e+(e<.5?.05:-.05)),n.v(.7),n.u(e+(e<.5?.09:-.09)),n.v(.56),6,.8)}function MA(e,t,n){let r=TA(e,n);OA(e,t,r.x,r.v(.84),r.x+r.w,r.v(.84)),OA(e,t,r.u(.5),r.v(.84),r.u(.5),r.v(0)),AA(e,r.x,r.v(.075),r.w,r.v(0)-r.v(.075)),OA(e,t,r.x,r.v(.075),r.x+r.w,r.v(.075));for(let n of[.47,.52,.57])kA(e,t,r.u(.28),r.v(n),r.u(.14),r.v(n+.012),r.u(.02),r.v(n-.008));OA(e,t,r.u(.3),r.v(.84),r.u(.42),r.v(.6));for(let e=0;e<5;e++){let n=.4+e*.045;DA(t,r.u(.08),r.v(n),r.u(.5),r.v(n+.05-e*.015),r.u(.92),r.v(n-.015),5,.95)}for(let e=0;e<3;e++)DA(t,r.u(.2),r.v(.74-e*.05),r.u(.5),r.v(.7-e*.05),r.u(.8),r.v(.76-e*.05),4,.5)}function NA(e,t,n,r){let i=TA(e,n),a=r?.75:.25;OA(e,t,i.u(a),i.v(1),i.u(a),i.v(0)),OA(e,t,i.u(r?.25:.75),i.v(.95),i.u(r?.25:.75),i.v(0));let o=i.u(a)-40,s=i.v(.82);t.strokeStyle=`rgb(205,205,205)`,t.lineWidth=4,t.strokeRect(o,s,80,92),t.fillStyle=`rgb(190,190,190)`,t.fillRect(o-3,s-3,86,22),e.strokeStyle=`rgba(0,0,255,0.7)`,e.lineWidth=2,e.strokeRect(o,s,80,92),e.strokeRect(o-3,s-3,86,22);let c=i.u(r?0:.5);e.strokeStyle=`rgba(0,0,255,0.65)`,e.lineWidth=2.5,e.beginPath(),e.ellipse(c+(r?i.w*.5:0),i.v(.46),i.w*.24,i.h*.1,0,0,Math.PI*2),e.stroke(),AA(e,i.x,i.v(.075),i.w,i.v(0)-i.v(.075)),OA(e,t,i.x,i.v(.075),i.x+i.w,i.v(.075));for(let n of[.56,.6,.35,.31])kA(e,t,i.u(.34),i.v(n),i.u(.5),i.v(n+(n>.45?-.018:.018)),i.u(.66),i.v(n));kA(e,t,i.u(.02),i.v(.9),i.u(.14),i.v(.86),i.u(.3),i.v(.94));for(let e=0;e<6;e++){let n=.36+e*.045;DA(t,i.u(.1),i.v(n),i.u(.5),i.v(n+.04-e*.012),i.u(.9),i.v(n-.02),5,.85)}for(let e=0;e<5;e++)DA(t,i.u(.08+e*.2),i.v(.2),i.u(.14+e*.2),i.v(.14),i.u(.05+e*.2),i.v(.08),5,.65)}function PA(e,t){let n=TA(e,wA.hips);OA(e,t,n.x,n.v(.86),n.x+n.w,n.v(.86),3);for(let e=.04;e<1;e+=.125)t.fillStyle=`rgb(200,200,200)`,t.fillRect(n.u(e),n.v(1),10,n.v(.86)-n.v(1));for(let e=0;e<12;e++){let r=e/12+.03;DA(t,n.u(r),n.v(.5),n.u(r+.02),n.v(.3),n.u(r-.01),n.v(.05),5,.6)}}function FA(e,t){let n=TA(e,wA.hood);AA(e,n.x,n.v(1),n.w,n.v(.8)-n.v(1)),OA(e,t,n.x,n.v(.8),n.x+n.w,n.v(.8));for(let e=0;e<7;e++)DA(t,n.u(.06+e*.13),n.v(.7),n.u(.1+e*.13),n.v(.4),n.u(.03+e*.13),n.v(.08),7,.8)}function IA(e){e.globalAlpha=.09,e.fillStyle=`#000`;for(let t=0;t<yA;t+=10)e.fillRect(t,0,1.5,yA),e.fillRect(0,t,yA,1.5);e.globalAlpha=1}function LA(e){let t=document.createElement(`canvas`);t.width=t.height=xA;let n=t.getContext(`2d`),r=n.createImageData(xA,xA),i=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};for(let e=0;e<xA;e++)for(let t=0;t<xA;t++){let n=.5+.5*Math.sin((t+e)/SA*Math.PI*2),a=t%CA<2||e%CA<2,o=a?1:.28+n*.34+i(t,e)*.1,s=a?.78:.42+n*.2+i(e,t)*.14,c=(e*xA+t)*4;r.data[c]=o*255,r.data[c+1]=s*255,r.data[c+2]=0,r.data[c+3]=255}n.putImageData(r,0,0);let a=new Kt(t);return a.colorSpace=``,a.wrapS=a.wrapT=v,a.anisotropy=e,a}function RA(e=4){let t=document.createElement(`canvas`),n=document.createElement(`canvas`);t.width=t.height=yA,n.width=n.height=yA;let r=t.getContext(`2d`),i=n.getContext(`2d`);r.fillStyle=`rgb(255,0,0)`,r.fillRect(0,0,yA,yA),i.fillStyle=`rgb(128,128,128)`,i.fillRect(0,0,yA,yA),IA(i),jA(r,i),MA(r,i,wA.sleeveL),MA(r,i,wA.sleeveR),NA(r,i,wA.legL,!1),NA(r,i,wA.legR,!0),PA(r,i),FA(r,i);let a=t=>{let n=new Kt(t);return n.colorSpace=``,n.anisotropy=e,n.generateMipmaps=!0,n.minFilter=Me,n};return{mask:a(t),height:a(n),weave:LA(e)}}var zA={FIXED:0,JACKET:1,PANTS:2,GLOVES:3,HELMET:4,LENS:5,POLE:6},BA={NONE:0,HEAD:1,CHEST:2,LEAD_ARM:3,UPPER_ARM:4},VA={fabric:[.82,.02],shell:[.46,.04],plastic:[.38,.03],rubber:[.86,0],leather:[.6,.02],metal:[.3,.8],lens:[.07,.78]},HA=new z,UA=new H,WA=class{constructor(){this.position=[],this.uv=[],this.color=[],this.pbr=[],this.slot=[],this.hide=[],this.skinIndex=[],this.skinWeight=[],this.index=[],this.count=0,this.style={color:16777215,finish:VA.fabric,slot:zA.FIXED,hide:BA.NONE},this.skin=()=>[0,1],this.matrix=null}paint(e){return this.style={...this.style,...e},this}bind(e){return this.skin=typeof e==`number`?()=>[e,1]:e,this}transform(e){return this.matrix=e,this}vertex(e,t,n,r=.5,i=.5){HA.set(e,t,n),this.matrix&&HA.applyMatrix4(this.matrix),this.position.push(HA.x,HA.y,HA.z),this.uv.push(r,i),UA.set(this.style.slot===zA.FIXED?this.style.color:16777215),this.color.push(UA.r,UA.g,UA.b),this.pbr.push(this.style.finish[0],this.style.finish[1]),this.slot.push(this.style.slot),this.hide.push(this.style.hide);let a=this.skin(HA.x,HA.y,HA.z),o=a.length>2?a[2]:a[0],s=a.length>2?a[3]:0;return this.skinIndex.push(a[0],o,0,0),this.skinWeight.push(a[1],s,0,0),this.count++}quad(e,t,n,r){this.index.push(e,t,r,t,n,r)}tube(e,{seg:t=12,capStart:n=!1,capEnd:r=!1,uvRect:i=null}={}){let a=this.count,o=e.length;for(let n=0;n<o;n++){let r=e[n],a=n/(o-1);for(let e=0;e<=t;e++){let n=e/t*Math.PI*2,o=Math.cos(n),s=Math.sin(n),c=r.bulge?1+r.bulge(n):1,l=o*r.rx*c,u=s*r.rz*c,d=e/t;this.vertex(r.c[0]+r.ax[0]*l+r.az[0]*u,r.c[1]+r.ax[1]*l+r.az[1]*u,r.c[2]+r.ax[2]*l+r.az[2]*u,i?i[0]+(i[2]-i[0])*d:d,i?i[1]+(i[3]-i[1])*a:a)}}for(let e=0;e<o-1;e++)for(let n=0;n<t;n++){let r=a+e*(t+1)+n;this.quad(r,r+1,r+t+2,r+t+1)}return n&&this.cap(e[0],a,t,!0,i),r&&this.cap(e[o-1],a+(o-1)*(t+1),t,!1,i),this}cap(e,t,n,r,i){let a=i?(i[0]+i[2])/2:.5,o=i?r?i[1]:i[3]:.5,s=this.vertex(e.c[0],e.c[1],e.c[2],a,o);for(let e=0;e<n;e++)r?this.index.push(s,t+e+1,t+e):this.index.push(s,t+e,t+e+1)}sweep(e,t,n,r){let i=Math.abs(t[1])>.9?[1,0,0]:[0,1,0],a=new z(...t).normalize(),o=new z(...i).cross(a).normalize(),s=new z().crossVectors(a,o).normalize(),c=n.map(([t,n,r,i=0,c=0])=>({c:[e[0]+a.x*t+o.x*i+s.x*c,e[1]+a.y*t+o.y*i+s.y*c,e[2]+a.z*t+o.z*i+s.z*c],ax:o.toArray(),az:s.toArray(),rx:n,rz:r}));return this.tube(c,r)}block(e,t,n,r,i,a,o=0,s=0,c=0){let l=new D(e,t,n);return(o||s||c)&&l.rotateX(o).rotateY(s).rotateZ(c),l.translate(r,i,a),this.addGeometry(l),l.dispose(),this}addGeometry(e){let t=e.attributes.position,n=e.attributes.uv,r=this.count;for(let e=0;e<t.count;e++)this.vertex(t.getX(e),t.getY(e),t.getZ(e),n?n.getX(e):.5,n?n.getY(e):.5);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(r+e.index.getX(t));else for(let e=0;e<t.count;e++)this.index.push(r+e);return this}toGeometry(){let e=new B;return e.setAttribute(`position`,new U(this.position,3)),e.setAttribute(`uv`,new U(this.uv,2)),e.setAttribute(`color`,new U(this.color,3)),e.setAttribute(`aPbr`,new U(this.pbr,2)),e.setAttribute(`aSlot`,new U(this.slot,1)),e.setAttribute(`aHide`,new U(this.hide,1)),e.setAttribute(`skinIndex`,new k(this.skinIndex,4)),e.setAttribute(`skinWeight`,new U(this.skinWeight,4)),e.setIndex(this.index),e.computeVertexNormals(),GA(e),e}};function GA(e){let t=e.attributes.position,n=e.attributes.normal,r=new Map;for(let n=0;n<t.count;n++){let i=`${Math.round(t.getX(n)*2e4)}:${Math.round(t.getY(n)*2e4)}:${Math.round(t.getZ(n)*2e4)}:${e.attributes.aSlot.getX(n)}`;r.has(i)||r.set(i,[]),r.get(i).push(n)}for(let e of r.values()){if(e.length!==2)continue;let[t,r]=e,i=n.getX(t)+n.getX(r),a=n.getY(t)+n.getY(r),o=n.getZ(t)+n.getZ(r),s=Math.hypot(i,a,o)||1;s<1.5||(n.setXYZ(t,i/s,a/s,o/s),n.setXYZ(r,i/s,a/s,o/s))}}var KA=.192,qA=.27,JA=.05,YA=.028,XA=.145,ZA=.044,QA=.086,$A=.078,ej=1.6,tj=2.6,nj=.012,rj=e=>e<0?0:e>1?1:e;function ij({waist:e,tip:t,tail:n,tipAt:r,tailAt:i,bootAt:a,tailCut:o=0}){return s=>{let c=rj(s);if(c>=r){let e=(c-r)/(1-r);return Math.max(nj,t*(1-e**+tj)**.42)}if(c<=i){let e=(i-c)/i,t=Math.max(nj,n*o);return t+(n-t)*(1-e**+tj)**.42}return c>=a?e+(t-e)*((c-a)/(r-a))**+ej:e+(n-e)*((a-c)/(a-i))**+ej}}function aj({tipRise:e,tailRise:t,tipStart:n,tailStart:r,camber:i}){return a=>{let o=rj(a);return(o>n?((o-n)/(1-n))**2.2*e:0)+(o<r?((r-o)/r)**2.1*t:0)+Math.sin(o*Math.PI)*i}}var oj={allmountain:{tip:1.38,tail:1.22,tipAt:.85,tailAt:.12,bootAt:.44,tipRise:.09,tailRise:.04,tipStart:.74,tailStart:.16,camber:.007,tailCut:.2},carver:{tip:1.72,tail:1.5,tipAt:.88,tailAt:.08,bootAt:.44,tipRise:.06,tailRise:.018,tipStart:.82,tailStart:.09,camber:.011,tailCut:.55},racer:{tip:1.6,tail:1.38,tipAt:.9,tailAt:.05,bootAt:.43,tipRise:.055,tailRise:.012,tipStart:.85,tailStart:.06,camber:.013,tailCut:.82},freeride:{tip:1.2,tail:1.1,tipAt:.8,tailAt:.16,bootAt:.45,tipRise:.13,tailRise:.07,tipStart:.62,tailStart:.24,camber:.003,tailCut:.2},park:{tip:1.32,tail:1.3,tipAt:.84,tailAt:.16,bootAt:.48,tipRise:.095,tailRise:.088,tipStart:.74,tailStart:.26,camber:.005,tailCut:.2}},sj={freestyle:{nose:1.17,tail:1.17,noseAt:.87,tailAt:.13,rise:.062,tailRise:.062,camber:.004},allround:{nose:1.19,tail:1.15,noseAt:.88,tailAt:.12,rise:.07,tailRise:.05,camber:.006},carve:{nose:1.14,tail:1.11,noseAt:.9,tailAt:.09,rise:.052,tailRise:.03,camber:.009},powder:{nose:1.26,tail:1.06,noseAt:.84,tailAt:.09,rise:.11,tailRise:.028,camber:.002}};function cj(e,t,n){return{length:t,bootAt:n,halfWidth:ij(e),rise:aj(e),thickness:e=>.005+.015*Math.max(0,Math.sin(rj(e)*Math.PI))**.8}}function lj(e){let t=oj[e.id]??oj.allmountain,n=e.waistMm/2e3;return cj({...t,waist:n,tip:n*t.tip,tail:n*t.tail},e.lengthCm/100,t.bootAt)}function uj(e){let t=sj[e.id]??sj.allround,n=e.waistMm/2e3*1.04;return cj({waist:n,tip:n*t.nose,tail:n*t.tail,tipAt:t.noseAt,tailAt:t.tailAt,bootAt:.5,tipRise:t.rise,tailRise:t.tailRise,tipStart:t.noseAt-.03,tailStart:t.tailAt+.03,camber:t.camber,tailCut:.35},e.lengthCm/100,.5)}ij({waist:ZA,tip:QA,tail:$A,tipAt:.84,tailAt:.14,bootAt:.44,tailCut:.23});var $={PELVIS:0,SPINE:1,CHEST:2,NECK:3,HEAD:4,UPPER_ARM_L:5,FOREARM_L:6,HAND_L:7,UPPER_ARM_R:8,FOREARM_R:9,HAND_R:10,THIGH_L:11,SHIN_L:12,FOOT_L:13,THIGH_R:14,SHIN_R:15,FOOT_R:16},dj=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15],fj=.295,pj=.265,mj=new z(.56,-.81,-.16).normalize(),hj=new z(.5,-.83,-.25).normalize(),gj=e=>new z(e*.205,1.495,.012),_j=e=>gj(e).add(new z(e*mj.x,mj.y,mj.z).multiplyScalar(fj)),vj=e=>_j(e).add(new z(e*hj.x,hj.y,hj.z).multiplyScalar(pj)),yj=(()=>{let e=Array(17);e[$.PELVIS]=new z(0,1.02,0),e[$.SPINE]=new z(0,1.145,.004),e[$.CHEST]=new z(0,1.31,.012),e[$.NECK]=new z(0,1.565,.012),e[$.HEAD]=new z(0,1.64,-.006);for(let[t,n]of[[-1,$.UPPER_ARM_L],[1,$.UPPER_ARM_R]])e[n]=gj(t),e[n+1]=_j(t),e[n+2]=vj(t);for(let[t,n]of[[-1,$.THIGH_L],[1,$.THIGH_R]])e[n]=new z(t*.098,.985,0),e[n+1]=new z(t*.102,.56,-.012),e[n+2]=new z(t*.104,XA,0);return e})(),bj={thigh:yj[$.THIGH_L].distanceTo(yj[$.SHIN_L]),shin:yj[$.SHIN_L].distanceTo(yj[$.FOOT_L]),upperArm:fj,forearm:pj};function xj(e){let t=yj.map((e,t)=>{let n=new se;return n.name=Object.keys($)[t],n});return t.forEach((n,r)=>{let i=dj[r];i<0?(n.position.copy(yj[r]),e.add(n)):(n.position.copy(yj[r]).sub(yj[i]),t[i].add(n))}),e.updateMatrixWorld(!0),{bones:t,skeleton:new o(t),parent:dj}}var Sj=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Cj=(e,t,n)=>n<=.001?[e,1]:n>=.999?[t,1]:[e,1-n,t,n];function wj(e,t){return t>1.545?Cj($.CHEST,$.NECK,Sj(1.56,1.61,t)):t>1.25?Cj($.SPINE,$.CHEST,Sj(1.25,1.37,t)):Cj($.PELVIS,$.SPINE,Sj(1.06,1.19,t))}function Tj(e,t){return t>1?Cj($.PELVIS,$.SPINE,Sj(1.09,1.2,t)):Cj($.PELVIS,e<0?$.THIGH_L:$.THIGH_R,1-Sj(.86,.99,t))}function Ej(e){let t=e<0?$.THIGH_L:$.THIGH_R;return(e,n)=>n>.78?Cj($.PELVIS,t,1-Sj(.9,1.01,n)):n>.3?Cj(t+1,t,Sj(.5,.63,n)):Cj(t+2,t+1,Sj(.15,.26,n))}var Dj=new z,Oj=new z,kj=(e,t,n,r,i)=>(Oj.subVectors(t,e),Dj.set(n,r,i).sub(e),Dj.dot(Oj)/Oj.lengthSq());function Aj(e){let t=e<0?$.UPPER_ARM_L:$.UPPER_ARM_R,n=yj[t],r=yj[t+1],i=yj[t+2];return(e,a,o)=>{let s=kj(n,r,e,a,o);if(s<.55)return Cj($.CHEST,t,Sj(-.14,.22,s));let c=kj(r,i,e,a,o);return Cj(t,t+1,Sj(-.14,.14,c))}}var jj=[0,1,0],Mj=[[.905,.2,.166],[.925,.204,.17],[.97,.196,.165],[1.02,.186,.156],[1.07,.175,.144],[1.12,.168,.128],[1.17,.172,.128],[1.23,.184,.134],[1.29,.198,.142],[1.35,.21,.15],[1.41,.226,.154],[1.455,.234,.15],[1.495,.224,.14],[1.525,.186,.124],[1.55,.134,.106],[1.57,.094,.092]],Nj=[[1.555,.096,.094],[1.585,.088,.09],[1.62,.084,.088],[1.66,.086,.09],[1.682,.082,.086]],Pj=[[-.075,.016,.02],[-.055,.044,.05],[-.025,.062,.068],[.015,.074,.08],[.06,.079,.082],[.11,.073,.077],[.17,.067,.07],[.22,.064,.067]],Fj=[[0,.064,.067],[.03,.066,.066],[.07,.061,.062],[.12,.057,.058],[.17,.053,.054],[.215,.05,.05],[.235,.056,.056],[.265,.058,.057],[.272,.05,.05]],Ij=[[.845,.11,.11],[.875,.154,.122],[.91,.17,.132],[.96,.172,.13],[1,.16,.12],[1.04,.142,.104]],Lj=[[.94,.066,.07],[.915,.088,.096],[.88,.098,.11],[.84,.098,.11],[.76,.09,.1],[.68,.082,.092],[.62,.078,.088],[.6,.079,.088],[.585,.08,.088],[.57,.08,.088],[.55,.079,.086],[.53,.077,.083],[.51,.074,.08],[.46,.074,.082],[.4,.074,.082],[.34,.077,.086],[.29,.082,.094],[.265,.085,.099],[.24,.088,.104],[.22,.091,.108],[.2,.094,.112],[.17,.097,.118],[.155,.09,.11]];function Rj(e,t,n){let r=0;for(let[n,i,a]of t){let t=(e-n)/i;r+=a*Math.exp(-t*t)}if(r<.004)return;let i=n*1.9;return e=>r*(Math.sin(3*e+i)*.7+Math.sin(5*e-i*1.4)*.3)}var zj=[[.575,.075,.075],[.24,.06,.05],[.93,.05,.03]],Bj=[[1.15,.07,.03]],Vj=[[.2,.05,.05]],Hj=[[.05,.05,.065],[.2,.035,.035]];function Uj(e,t){return new z().subVectors(yj[t],yj[e]).normalize().toArray()}function Wj(e,t,n){let r=t<0?$.UPPER_ARM_L:$.UPPER_ARM_R,i=t<0?wA.sleeveL:wA.sleeveR;e.bind(Aj(t));let a=Uj(r,r+1),o=Uj(r+1,r+2),s=yj[r+1],c=yj[r],l=Pj.length+Fj.length,u=(e,t,n,r,i)=>{let a=new z(...t),o=new z(0,1,0).cross(a).normalize(),s=new z().crossVectors(a,o).normalize();return n.map(([t,n,c],u)=>({bulge:Rj(t,i,r+u),c:[e.x+a.x*t,e.y+a.y*t,e.z+a.z*t],ax:o.toArray(),az:s.toArray(),rx:n,rz:c,v:(r+u)/(l-1)}))},d=i[3]+(i[1]-i[3])*(Pj.length/l),f=e.style.hide;e.paint({hide:BA.UPPER_ARM}),e.tube([...u(c,a,Pj,0,Vj),...u(s,o,Fj.slice(0,2),Pj.length,Hj)],{seg:n,capStart:!0,uvRect:[i[0],i[3],i[2],d]}),e.paint({hide:f}),e.tube(u(s,o,Fj,Pj.length,Hj),{seg:n,capStart:!0,capEnd:!0,uvRect:[i[0],d,i[2],i[1]]})}function Gj(e,t){let n=t.torso;e.paint({slot:zA.JACKET,finish:VA.shell,hide:BA.CHEST}).bind((e,t)=>wj(e,t));let r=Mj.map(([e,t,n],r)=>({c:[0,e,.004],ax:[0,0,1],az:[1,0,0],rx:n,rz:t,bulge:Rj(e,Bj,r)}));e.tube(r,{seg:n,capStart:!0,uvRect:wA.torso}),e.paint({hide:BA.HEAD}),e.sweep([0,0,.012],jj,Nj,{seg:Math.max(10,n-8),capEnd:!0,uvRect:[.52,.76,.98,.8]});let i=[],a=t.low?5:9;for(let e=0;e<=a;e++){let t=-1.15+e/a*2.3,n=.055*Math.cos(t*.68)**.6+.012;i.push({c:[Math.sin(t)*.118,1.565+Math.cos(t)*.012,.012+Math.cos(t)*.105],ax:[Math.cos(t),0,-Math.sin(t)],az:[0,1,0],rx:n*.9,rz:n})}e.tube(i,{seg:t.low?6:10,capStart:!0,capEnd:!0,uvRect:wA.hood}),e.paint({hide:BA.LEAD_ARM}),Wj(e,-1,t.limb),e.paint({hide:BA.NONE}),Wj(e,1,t.limb)}function Kj(e,t){e.paint({slot:zA.PANTS,finish:VA.fabric,hide:BA.NONE}).bind((e,t)=>Tj(e,t)),e.sweep([0,0,.002],jj,Ij,{seg:t.torso,capStart:!0,capEnd:!0,uvRect:wA.hips});for(let n of[-1,1]){let r=yj[n<0?$.THIGH_L:$.THIGH_R],i=yj[n<0?$.FOOT_L:$.FOOT_R],a=r.y-i.y,o=Lj.map(([e,t,o],s)=>{let c=(r.y-e)/a;return{bulge:Rj(e,zj,s+(n>0?5:0)),c:[r.x+(i.x-r.x)*c,e,r.z+(i.z-r.z)*c+(e<.3?.012:0)],ax:[0,0,1],az:[-1,0,0],rx:o,rz:t}});e.bind(Ej(n));let s=n<0?wA.legL:wA.legR;e.tube(o,{seg:t.limb,capStart:!0,uvRect:[s[0],s[3],s[2],s[1]]})}}var qj=1.22,Jj=.075,Yj=e=>new Ht().makeTranslation(e.x,e.y,e.z);function Xj(e,t){let n=t.low?10:18;e.paint({slot:zA.FIXED,color:2106412,finish:VA.fabric}),e.sweep([0,0,-.012],[0,1,0],[[-.075,.066,.07],[-.03,.074,.08],[0,.08,.09,0,.004],[.03,.082,.094,0,.008],[.055,.08,.094,0,.008],[.075,.07,.085]],{seg:n,capEnd:!0}),e.paint({color:14463892,finish:VA.leather}),e.sweep([0,.052,-.058],[0,1,0],[[0,.03,.034],[.016,.022,.03],[.03,.012,.016]],{seg:8,capEnd:!0})}function Zj(e,t){let n=t.low?14:28,r=t.low?8:16;e.paint({slot:zA.HELMET,finish:VA.plastic});let i=new _e(.128,n,r,0,Math.PI*2,0,Math.PI*.6);i.scale(.98,1,1.14),i.rotateX(-.12),i.translate(0,.082,.006),e.addGeometry(i),i.dispose(),e.paint({slot:zA.FIXED,color:1514016,finish:VA.rubber});let a=new M(.121,.007,5,n);a.rotateX(Math.PI/2-.12),a.scale(.98,1,1.14),a.translate(0,.043,.012),e.addGeometry(a),a.dispose();for(let n of[-1,1]){let r=new _e(.052,t.low?6:10,t.low?5:8);r.scale(.38,1.1,.92),r.translate(n*.116,.01,.016),e.addGeometry(r),r.dispose()}if(!t.low){e.paint({color:921620,finish:VA.rubber});for(let t of[-1,0,1])for(let n of[0,1]){let r=.03+n*.066;e.block(.014,.008,.044,t*(.05-n*.008),.205-n*.012-Math.abs(t)*.012,r-.035,.18+n*.26,0,-t*.34)}}}function Qj(e,t){let n=t.low?10:20,r=[0,.05,-.116];e.paint({slot:zA.FIXED,color:1316637,finish:VA.rubber});let i=new M(.131,.019,4,t.low?10:20,Math.PI);i.rotateX(Math.PI/2-.05),i.scale(.98,.46,1.16),i.translate(0,.06,.012),e.addGeometry(i),i.dispose();let a=new _e(.128,n,8,Math.PI*1.17,Math.PI*.66,Math.PI*.33,Math.PI*.32);a.scale(1.02,1,1.14),a.translate(0,.052,.012),e.addGeometry(a),a.dispose(),e.paint({slot:zA.LENS,finish:VA.lens});let o=new _e(.131,n,8,Math.PI*1.2,Math.PI*.6,Math.PI*.36,Math.PI*.26);o.scale(1.02,1,1.14),o.translate(r[0],.052,.012),e.addGeometry(o),o.dispose()}function $j(e,t){e.paint({hide:BA.HEAD}).bind($.HEAD).transform(Yj(yj[$.HEAD])),Xj(e,t),Zj(e,t),Qj(e,t),e.transform(null).paint({hide:BA.NONE})}function eM(e,t,n,r){let i=t<0?$.HAND_L:$.HAND_R,a=n.low?6:12;e.bind(i).transform(Yj(yj[i])),e.paint({slot:zA.GLOVES,finish:VA.leather,hide:r?BA.LEAD_ARM:BA.NONE}),e.sweep([0,0,.09],[0,0,-1],[[0,.06,.062],[.03,.058,.06],[.06,.05,.053],[.09,.043,.047]],{seg:a,capStart:!0}),e.paint({slot:zA.FIXED,color:1382172,finish:VA.rubber}),e.sweep([0,0,.018],[0,0,-1],[[0,.046,.05],[.016,.045,.049]],{seg:a}),e.paint({slot:zA.GLOVES,finish:VA.leather}),e.sweep([0,0,.004],[0,0,-1],[[0,.04,.044],[.035,.042,.05,t*.006],[.07,.042,.053,t*.012],[.1,.036,.052,t*.016],[.122,.024,.044,t*.016]],{seg:a,capEnd:!0});let o=n.low?2:4,s=.092/o;for(let r=0;r<o;r++){let i=.034-s*(r+.5)*(n.low?1:.98)-(n.low?0:.01),a=[],o=n.low?4:7;for(let e=0;e<=o;e++){let n=-.35*Math.PI+e/o*Math.PI*1.3;a.push(new z(t*Math.cos(n)*.04,i,-.075+Math.sin(n)*-.042))}let c=new be(a),l=new yt(c,n.low?5:10,n.low?.024:.0135,n.low?4:6,!1);e.addGeometry(l),l.dispose()}let c=new be([new z(-t*.036,.028,-.03),new z(-t*.052,.038,-.07),new z(-t*.03,.04,-.112),new z(t*.012,.03,-.12)]),l=new yt(c,n.low?4:8,.0155,n.low?4:6,!1);e.addGeometry(l),l.dispose(),n.low||(e.paint({slot:zA.FIXED,color:2106154,finish:VA.rubber}),e.block(.016,.076,.03,t*.05,-.006,-.1,0,t*.5),e.block(.014,.05,.05,t*.05,0,-.03)),e.transform(null).paint({hide:BA.NONE})}function tM(e,t,n){eM(e,-1,t,n),eM(e,1,t,!1)}function nM(e){let t=e<0?$.FOOT_L:$.FOOT_R;return{bone:t,matrix:Yj(yj[t])}}function rM(e,t,n){let r=t.map(([e,t,n,r])=>({c:[0,t,e],ax:[0,1,0],az:[1,0,0],rx:r,rz:n}));e.tube(r,{seg:n,capStart:!0,capEnd:!0})}function iM(e,t,n){let{bone:r,matrix:i}=nM(t),a=n.low?8:14,o=-XA;if(e.bind(r).transform(i),e.paint({slot:zA.FIXED,color:1777188,finish:VA.rubber}),e.block(.104,.024,.318,0,o+.012,-.015),e.block(.094,.015,.05,0,o+.008,-.178),e.block(.094,.015,.05,0,o+.008,.142),e.paint({color:2764600,finish:VA.plastic}),rM(e,[[.145,o+.05,.03,.028],[.12,o+.062,.05,.05],[.07,o+.078,.058,.064],[0,o+.085,.06,.07],[-.055,o+.07,.058,.056],[-.11,o+.055,.056,.044],[-.16,o+.048,.048,.034],[-.186,o+.044,.024,.02]],a),e.paint({color:3422789,finish:VA.plastic}),e.sweep([0,o+.1,.018],new z(0,1,-.19).normalize().toArray(),[[0,.061,.078],[.07,.062,.076],[.14,.06,.07],[.195,.062,.073],[.2,.05,.06]],{seg:a,capEnd:!0}),n.low)e.transform(null);else{for(let[n,r,i]of[[.078,-.078,.07],[.098,-.02,.074],[.16,-.043,.09],[.222,-.058,.09]])e.paint({color:13225686,finish:VA.metal}),e.block(i,.012,.018,t*.016,o+n,r-.038,.26,t*.1,0),e.paint({color:14231086,finish:VA.plastic}),e.block(.018,.014,.034,t*(i/2+.012),o+n,r-.035,.2);e.paint({color:1316379,finish:VA.rubber}),e.sweep([0,o+.285,.002],[0,1,0],[[0,.066,.078],[.03,.065,.077]],{seg:a}),e.transform(null)}}function aM(e,t,n){let{bone:r,matrix:i}=nM(t),a=n.low?8:14,o=-XA;if(e.bind(r).transform(i),e.paint({slot:zA.FIXED,color:1513758,finish:VA.rubber}),e.block(.112,.03,.31,0,o+.015,-.02),e.paint({color:3817289,finish:VA.fabric}),rM(e,[[.135,o+.062,.03,.03],[.11,o+.074,.056,.058],[.05,o+.092,.062,.074],[-.01,o+.094,.06,.07],[-.08,o+.072,.058,.05],[-.14,o+.06,.056,.04],[-.18,o+.056,.04,.03]],a),e.paint({color:4936029,finish:VA.fabric}),e.sweep([0,o+.1,.016],new z(0,1,-.1).normalize().toArray(),[[0,.06,.076],[.08,.06,.072],[.17,.06,.07],[.205,.064,.074],[.215,.05,.06]],{seg:a,capEnd:!0}),!n.low){e.paint({color:15264494,finish:VA.fabric});for(let t=0;t<5;t++)e.block(.076,.006,.01,0,o+.12+t*.03,-.052-t*.004,.1)}e.transform(null)}function oM(e,t,n){let r=n?aM:iM;r(e,-1,t),r(e,1,t)}function sM(e,t){let n=t.low?4:8;for(let r of[-1,1]){let i=r<0?$.HAND_L:$.HAND_R,a=yj[i].clone().add(new z(0,0,-.075));e.bind(i).transform(Yj(a)),e.paint({slot:zA.FIXED,color:1843239,finish:VA.rubber}),e.sweep([0,.07,0],[0,-1,0],[[0,.028,.028],[.018,.024,.024],[.13,.019,.019],[.17,.023,.023],[.18,.012,.012]],{seg:n,capStart:!0}),e.paint({slot:zA.POLE,finish:[.28,.5]}),e.sweep([0,-.1,0],[0,-1,0],[[0,.0098,.0098],[qj*.36,.0088,.0088]],{seg:n}),e.paint({slot:zA.FIXED,color:2106412,finish:[.3,.55]}),e.sweep([0,-.1-qj*.36,0],[0,-1,0],[[0,.0088,.0088],[qj*.64-.1,.0052,.0052]],{seg:n});let o=-1.13;e.paint({color:1184792,finish:VA.rubber}),e.sweep([0,o,0],[0,1,0],[[-.002,.008,.008],[.004,.046,.046],[.012,.042,.042],[.02,.009,.009]],{seg:t.low?6:12,capStart:!0,capEnd:!0}),e.paint({color:12568013,finish:VA.metal}),e.sweep([0,o,0],[0,-1,0],[[0,.0048,.0048],[.09,8e-4,8e-4]],{seg:4,capEnd:!0}),e.transform(null)}}var cM=qj,lM=7,uM=.3,dM=new H(.035,.04,.05),fM=9,pM=.0016,mM=.62,hM={uFillGround:{value:new H(.68,.78,.94)},uFillSky:{value:new H(.5,.62,.86)},uFillRim:{value:new H(.86,.92,1)},uFillAmount:{value:.3},uFrost:{value:0}},gM=`
uniform vec3 uFillGround;
uniform vec3 uFillSky;
uniform vec3 uFillRim;
uniform float uFillAmount;
uniform float uFrost;
`,_M=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  vec3 viewDir = normalize(vViewPosition);
  float upness = dot(normal, worldUp);
  float facing = max(0.0, dot(normal, viewDir));
  vec3 hemi = mix(uFillGround, uFillSky, upness * 0.5 + 0.5);
  reflectedLight.indirectDiffuse += hemi * uFillAmount * 1.9 * diffuseColor.rgb;
  reflectedLight.indirectSpecular += uFillRim * uFillAmount * pow(1.0 - facing, 3.2) * (0.16 + 0.5 * diffuseColor.rgb);
}
`,vM=`
{
  vec3 worldUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  float frost = smoothstep(0.35, 0.9, dot(normal, worldUp)) * uFrost;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uFillRim * 0.85, clamp(frost, 0.0, 0.3));
}
`;function yM(e){for(let t of Object.keys(hM))e.uniforms[t]=hM[t]}function bM(t){let n=Array.from({length:lM},()=>new H(1,1,1)),r=new e(0,0,0,0),i=new de({map:t.mask,bumpMap:t.height,bumpScale:1.6,vertexColors:!0,roughness:1,metalness:1});return i.onBeforeCompile=e=>{yM(e),e.uniforms.uPalette={value:n},e.uniforms.uHidden={value:r},e.uniforms.uWeave={value:t.weave},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        ${gM}
        uniform vec3 uPalette[${lM}];
        uniform sampler2D uWeave;
        varying vec2 vRiderPbr;
        varying float vRiderSlot;`).replace(`#include <map_fragment>`,`
        int riderSlot = int(vRiderSlot + 0.5);
        if (riderSlot == 1 || riderSlot == 2) {
          vec3 mask = texture2D(map, vMapUv).rgb;
          vec3 cloth = uPalette[riderSlot];
          vec3 trimColor = mix(vec3(${dM.r}, ${dM.g}, ${dM.b}), cloth, ${uM.toFixed(2)});
          diffuseColor.rgb = mix(cloth, trimColor, mask.g) * (1.0 - 0.58 * mask.b * (1.0 - mask.g));
          #ifndef RIDER_LOW
          // Valleys of the painted folds stay darker, and each thread catches a little light of its own.
          float foldHeight = texture2D(bumpMap, vBumpMapUv).r;
          diffuseColor.rgb *= 1.0 + (foldHeight - 0.5) * ${mM.toFixed(2)};
          diffuseColor.rgb *= 0.86 + 0.3 * texture2D(uWeave, vMapUv * ${fM.toFixed(1)}).g;
          #endif
        } else if (riderSlot > 0) {
          diffuseColor.rgb = uPalette[riderSlot];
        }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vRiderPbr.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vRiderPbr.y;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        #ifndef RIDER_LOW
        if (riderSlot == 1 || riderSlot == 2) {
          float thread = texture2D(uWeave, vMapUv * ${fM.toFixed(1)}).r;
          normal = perturbNormalArb(-vViewPosition, normal, vec2(dFdx(thread), dFdy(thread)) * ${pM}, faceDirection);
        }
        #endif`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${_M}`).replace(`#include <dithering_fragment>`,`${vM}
        #include <dithering_fragment>
        gl_FragColor.a = 0.0;`)},i.customProgramCacheKey=()=>`rider_body_v2`,{mat:i,palette:n,hidden:r,setLow:e=>{let n=e?null:t.height;i.bumpMap!==n&&(i.bumpMap=n,i.defines=i.defines||{},e?i.defines.RIDER_LOW=1:delete i.defines.RIDER_LOW,i.needsUpdate=!0)}}}function xM(e){let t={uFlex:{value:0},uChatter:{value:0},uBend:{value:0},uSink:{value:0},uRoll:{value:0},uFlow:{value:0},uSnowLit:{value:new H(1,1.04,1.12)},uSnowShade:{value:new H(.32,.45,.68)}},n=new de({map:e,vertexColors:!0,roughness:1,metalness:1});return n.transparent=!0,n.blending=5,n.blendEquation=100,n.blendSrc=204,n.blendDst=205,n.blendEquationAlpha=100,n.blendSrcAlpha=200,n.blendDstAlpha=205,n.onBeforeCompile=e=>{yM(e),Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        ${gM}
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
        #endif`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vDeck.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vDeck.z;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${_M}`).replace(`#include <dithering_fragment>`,`${vM}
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
        gl_FragColor.a = deckAlpha;`)},n.customProgramCacheKey=()=>`rider_deck_v1`,{mat:n,uniforms:t}}var SM={high:{torso:30,limb:16,low:!1},low:{torso:14,limb:8,low:!0}};function CM(e,t){let n=new WA;return Kj(n,t),Gj(n,t),$j(n,t),tM(n,t,e),oM(n,t,e),e||sM(n,t),n.toGeometry()}function wM(e){let t=xj(e),{mat:n,palette:r,hidden:i,setLow:a}=bM(RA()),o=new Map,s=(e,t)=>{let n=`${e?`board`:`ski`}:${t}`;return o.has(n)||o.set(n,CM(e,SM[t])),o.get(n)},c=new ye(s(!1,`high`),n);return c.name=`rider_body`,c.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0,e.add(c),c.bind(t.skeleton),{mesh:c,rig:t,palette:r,hidden:i,use:(e,t)=>{let n=s(e,t);c.geometry!==n&&(c.geometry=n)},setLow:a}}var TM=[160,1024],EM=[256,1024];function DM(e,t,n,r,i){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,i),a.addColorStop(.11,r),a.addColorStop(.9,r),a.addColorStop(1,i),e.fillStyle=a,e.fillRect(0,0,t,n)}function OM(e,t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.moveTo(0,n+r);for(let a=0;a<=7;a++){let o=a/7*t,s=(Math.sin(i+a*2.4)*.5+.5)*r;e.lineTo(o,n-s+(a%2?r*.4:0))}e.lineTo(t,n+r*2.4),e.lineTo(0,n+r*2.4),e.fill()}var kM={mountains(e,t,n,r){e.globalAlpha=.9,OM(e,t,n*.3,44,1.2,r.accent),e.globalAlpha=.55,OM(e,t,n*.36,34,3.1,`#ffffff`),e.globalAlpha=1,OM(e,t,n*.74,30,2.2,r.accent),e.fillStyle=r.base,e.fillRect(0,n*.8,t,7)},chevrons(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=11;for(let r=0;r<7;r++){let i=n*.1+r*34;e.beginPath(),e.moveTo(0,i+30),e.lineTo(t/2,i),e.lineTo(t,i+30),e.stroke()}e.fillStyle=r.accent,e.fillRect(t*.46,n*.42,t*.08,n*.46)},race(e,t,n,r){e.fillStyle=r.accent,e.fillRect(t*.14,0,t*.1,n),e.fillRect(t*.76,0,t*.1,n),e.fillRect(0,n*.84,t,26),e.fillRect(0,n*.12,t,16),e.fillStyle=r.text,e.font=`bold 54px system-ui, sans-serif`,e.textAlign=`center`,e.fillText(`GS`,t/2,n*.84-16)},contours(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=3;for(let r=0;r<14;r++){let i=18+r*18;e.globalAlpha=.9-r*.045,e.beginPath(),e.ellipse(t*.55,n*.72,i*.62,i*1.5,.25,0,Math.PI*2),e.stroke()}e.globalAlpha=1,e.fillStyle=r.accent,e.beginPath(),e.moveTo(t/2,n*.04),e.lineTo(t*.86,n*.13),e.lineTo(t*.14,n*.13),e.fill()},blocks(e,t,n,r){let i=[r.accent,`#ffffff`,r.accent];for(let r=0;r<12;r++){e.fillStyle=i[r%3],e.globalAlpha=r%3==1?.75:1;let a=r*n/12;e.beginPath(),e.moveTo(r%2?0:t,a),e.lineTo(r%2?t*.74:t*.26,a+26),e.lineTo(r%2?0:t,a+58),e.fill()}e.globalAlpha=1},rosettes(e,t,n,r){e.fillStyle=r.accent;for(let i=0;i<46;i++){let a=i*47.3%1*t+i%2*8,o=i*.0217%1*n;e.beginPath(),e.ellipse(a,o,13,18,i,0,Math.PI*1.6),e.lineWidth=7,e.strokeStyle=r.accent,e.stroke()}},sun(e,t,n,r){e.strokeStyle=r.accent,e.lineWidth=7;let i=n*.62;for(let n of[34,62,92])e.beginPath(),e.arc(t/2,i,n,0,Math.PI*2),e.stroke();for(let n=0;n<24;n++){let r=n/24*Math.PI*2;e.beginPath(),e.moveTo(t/2+Math.cos(r)*98,i+Math.sin(r)*98),e.lineTo(t/2+Math.cos(r)*150,i+Math.sin(r)*150),e.stroke()}},slash(e,t,n,r){e.fillStyle=r.accent;for(let r=0;r<5;r++)e.beginPath(),e.moveTo(0,n*.5+r*44),e.lineTo(t,n*.3+r*44),e.lineTo(t,n*.3+r*44+16+r*3),e.lineTo(0,n*.5+r*44+16+r*3),e.fill()},wave(e,t,n,r){e.strokeStyle=r.accent;for(let r=0;r<6;r++){e.lineWidth=10-r,e.beginPath();for(let i=0;i<=n;i+=16){let n=t/2+Math.sin(i*.012+r*.5)*(40+r*14);i===0?e.moveTo(n,i):e.lineTo(n,i)}e.stroke()}}},AM={allmountain:`mountains`,carver:`chevrons`,racer:`race`,freeride:`contours`,park:`blocks`,freestyle:`rosettes`,allround:`sun`,carve:`slash`,powder:`wave`};function jM(e,t,n,r){e.save(),e.translate(t*.5,n*.4),e.rotate(-Math.PI/2),e.fillStyle=r.art.text,e.textAlign=`center`,e.textBaseline=`middle`;let i=Math.round(t*.3),a=r.name.toUpperCase();do e.font=`800 ${i}px system-ui, -apple-system, sans-serif`,i-=2;while(e.measureText(a).width>n*.36&&i>12);e.shadowColor=`rgba(0,0,0,0.45)`,e.shadowBlur=5,e.fillText(a,0,0),e.restore()}var MM=new Map;function NM(e,t){if(MM.has(e.id))return MM.get(e.id);let[n,r]=t?EM:TM,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);DM(a,n,r,e.art.base,e.art.accent),(kM[AM[e.id]]??kM.mountains)(a,n,r,e.art),jM(a,n,r,e);let o=new Kt(i);return o.colorSpace=E,o.anisotropy=8,MM.set(e.id,o),o}var PM=[-.985,-.88,-.6,-.22,.22,.6,.88,.985],FM=[.56,.84,.97,1,1,.97,.84,.56],IM=.0022,LM=[.26,.82],RM=[.42,.05],zM=[.3,.05],BM=[.4,.05],VM=[.3,.75],HM={left:-Math.PI/2+.26,right:-Math.PI/2-.1},UM=class{constructor(){this.pos=[],this.uv=[],this.color=[],this.deck=[],this.index=[],this.count=0}point(e,t,n,r,i,a,o,s){this.pos.push(e,t,n),this.uv.push(r,i);let c=WM.set(a);return this.color.push(c.r,c.g,c.b),this.deck.push(o,s[0],s[1]),this.count++}strip(e,t,n,r,i){let a=this.count,o=0;e.forEach((e,a)=>{let s=t(e,a);o=s.length;for(let[t,a,o]of s)this.point(t,a,e.z,o,e.t,n,r,i)});for(let t=0;t+1<e.length;t++)for(let e=0;e+1<o;e++){let n=a+t*o+e;this.index.push(n,n+1,n+o,n+1,n+o+1,n+o)}}geometry(e,t,n,r,i){t&&e.applyMatrix4(t);let a=e.attributes.position,o=this.count;for(let e=0;e<a.count;e++)this.point(a.getX(e),a.getY(e),a.getZ(e),.5,i,n,0,r);if(e.index)for(let t=0;t<e.index.count;t++)this.index.push(o+e.index.getX(t));else for(let e=0;e<a.count;e++)this.index.push(o+e);e.dispose()}box(e,t,n,r,i,a,o,s,c,l=0,u=0){let d=new D(e,t,n);l&&d.rotateX(l),u&&d.rotateY(u),d.translate(r,i,a),this.geometry(d,null,o,s,c)}build(){let e=new B;return e.setAttribute(`position`,new U(this.pos,3)),e.setAttribute(`uv`,new U(this.uv,2)),e.setAttribute(`color`,new U(this.color,3)),e.setAttribute(`aDeck`,new U(this.deck,3)),e.setIndex(this.index),e.computeVertexNormals(),e}},WM=new H;function GM(e,t){let n=[];for(let r=0;r<=t;r++){let i=r/t,a=.5-.5*Math.cos(i*Math.PI),o=i*.45+a*.55;n.push({t:o,z:(e.bootAt-o)*e.length,hw:e.halfWidth(o),y:e.rise(o),th:e.thickness(o)})}return n}function KM(e,t,n,r){let i=GM(t,n);e.strip(i,e=>PM.map((t,n)=>[t*e.hw,e.y+e.th*FM[n],(t+1)/2]),16777215,1,[.34,.08]),e.strip(i,e=>[[-e.hw,e.y+IM,0],[-e.hw*.985,e.y+e.th*.56,0]],r,0,RM),e.strip(i,e=>[[e.hw*.985,e.y+e.th*.56,1],[e.hw,e.y+IM,1]],r,0,RM),e.strip(i,e=>[[-e.hw,e.y,0],[-e.hw,e.y+IM,0]],13028564,0,LM),e.strip(i,e=>[[e.hw,e.y+IM,1],[e.hw,e.y,1]],13028564,0,LM),e.strip(i,e=>[[e.hw,e.y,1],[-e.hw,e.y,0]],1382430,0,zM)}function qM(e,t,n){let r=t.bootAt,i=t.rise(r)+t.thickness(r),a=2303790,o=14231086;if(e.box(.066,.012,.56,0,i+.006,0,3159357,BM,r),e.box(.082,.03,.074,0,i+.027,-.2,a,BM,r),e.box(.1,.022,.03,0,i+.056,-.176,3817289,BM,r),e.box(.05,.014,.036,0,i+.072,-.21,o,BM,r,-.22),e.box(.08,.034,.082,0,i+.029,.196,a,BM,r),e.box(.074,.03,.05,0,i+.064,.196,3817289,BM,r,.2),e.box(.026,.012,.09,0,i+.085,.222,o,BM,r,.5),!n){e.box(.012,.012,.03,.044,i+.018,-.226,13028564,VM,r),e.box(.012,.012,.03,-.044,i+.018,-.226,13028564,VM,r);for(let t of[-1,1])e.box(.006,.006,.13,t*.052,i+.024,.16,11449532,VM,r,-.16),e.box(.018,.012,.042,t*.056,i+.014,.102,1316379,BM,r,-.16)}}function JM(e,t){let n=new UM;return KM(n,e,t?26:64,2106411),qM(n,e,t),n.build()}function YM(e,t,n,r,i){let a=.5,o=t.rise(a)+t.thickness(a),s=new Ht().compose(new z(0,o,n),new at().setFromAxisAngle(new z(0,1,0),r),new z(1,1,1)),c=1777188,l=(t,n,r,i,o,c,l,u,d=0)=>{let f=new D(t,n,r);d&&f.rotateX(d),f.translate(i,o,c),e.geometry(f,s,l,u,a)},u=new N(.075,.08,.012,i?10:20);if(u.translate(0,.006,0),e.geometry(u,s,3817289,BM,a),l(.128,.012,.3,0,.016,-.015,c,BM),l(.012,.075,.1,-.064,.058,.09,c,BM),l(.012,.075,.1,.064,.058,.09,c,BM),l(.128,.06,.012,0,.05,.142,c,BM),l(.11,.21,.012,0,.17,.156,2830135,BM,.16),!i){l(.13,.03,.06,0,.11,-.03,14231086,BM,.34),l(.128,.022,.05,0,.066,-.13,2369326,BM,-.5);for(let e of[-1,1])l(.01,.018,.018,e*.07,.05,-.03,13028564,VM)}}function XM(e,t){let n=new UM;return KM(n,e,t?28:72,1777188),YM(n,e,-qA,HM.left,t),YM(n,e,qA,HM.right,t),n.build()}var ZM=10,QM=24,$M=3.8,eN=2.6,tN=38,nN=1.98,rN=28,iN=2.8,aN=16,oN=.95,sN=.012,cN=38,lN=e=>{e.blendEquationAlpha=100,e.blendSrcAlpha=200,e.blendDstAlpha=201};function uN(e){return e.blending=5,e.blendEquation=100,e.blendSrc=208,e.blendDst=200,lN(e),e}function dN(){let e=new h(1,1,ZM,QM);e.rotateX(-Math.PI/2);let t=e.attributes.uv;for(let e=0,n=0;e<=QM;e++)for(let r=0;r<=ZM;r++,n++)t.setXY(n,r/ZM,e/QM);let n={uTint:{value:new H(.18,.29,.5)},uStrength:{value:.9}},r=uN(new Gt({color:16777215,opacity:1,fog:!1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-4}));r.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec2 vSheetUv;
void main() {
  vSheetUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`uniform float opacity;`,`uniform float opacity;
uniform vec3 uTint;
uniform float uStrength;
varying vec2 vSheetUv;`).replace(`gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );`,`
        float sideFade = smoothstep(0.0, 0.14, vSheetUv.x) * (1.0 - smoothstep(0.86, 1.0, vSheetUv.x));
        float endFade = smoothstep(0.0, 0.06, vSheetUv.y) * (1.0 - smoothstep(0.88, 1.0, vSheetUv.y));
        float shade = clamp((1.0 - getShadowMask()) * uStrength * sideFade * endFade, 0.0, 1.0);
        gl_FragColor = vec4(mix(vec3(1.0), uTint, shade), 1.0);`)},r.customProgramCacheKey=()=>`rider_sun_sheet_v1`;let i=new Le(e,r);return i.receiveShadow=!0,i.frustumCulled=!1,i.renderOrder=1,{mesh:i,geo:e,uniforms:n}}function fN(e){let t=new Float32Array(34*e*3),n=new Float32Array(34*e),r=new Float32Array(34*e),i=[];for(let t=0;t<e;t++){let e=t*34;for(let t=0;t<aN;t++){let n=e+t*2;i.push(n,n+2,n+1,n+1,n+2,n+3)}for(let t=0;t<=aN;t++)n[e+t*2]=-1,n[e+t*2+1]=1,r[e+t*2]=r[e+t*2+1]=Math.min(1,Math.min(t,aN-t)/2.5)}let a=new B;a.setAttribute(`position`,new F(t,3).setUsage(Ae)),a.setAttribute(`aAcross`,new F(n,1)),a.setAttribute(`aEnd`,new F(r,1)),a.setIndex(i);let o={uTint:{value:new H(.22,.32,.52)},uOpacity:{value:.8}},s=uN(new le({uniforms:o,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`attribute float aAcross; attribute float aEnd; varying float vAcross; varying float vEnd;
      void main() { vAcross = aAcross; vEnd = aEnd; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uTint; uniform float uOpacity; varying float vAcross; varying float vEnd;
      void main() {
        float k = (1.0 - smoothstep(0.25, 1.0, abs(vAcross))) * vEnd * uOpacity;
        gl_FragColor = vec4(mix(vec3(1.0), uTint, k), 1.0);
      }`})),c=new Le(a,s);return c.frustumCulled=!1,c.renderOrder=2,{mesh:c,pos:t,geo:a,uniforms:o}}function pN(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,`rgba(16,26,48,0.9)`),n.addColorStop(.5,`rgba(16,26,48,0.42)`),n.addColorStop(1,`rgba(16,26,48,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new zt({map:new Kt(e),transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendEquation:100,blendSrc:204,blendDst:205});lN(r);let i=new h(2.6,3.6).rotateX(-Math.PI/2),a=new Le(i,r);return a.renderOrder=2,a.frustumCulled=!1,{mesh:a,mat:r}}function mN(){let e=new h(.46,.34,8,4);e.translate(0,.17,0),e.rotateX(-.5);let t={uTime:{value:0},uAmount:{value:0},uLit:{value:new H(.95,.98,1.05)},uShade:{value:new H(.3,.44,.66)}},n=new le({uniforms:t,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,vertexShader:`uniform float uTime; varying vec2 vUv;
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
      }`});lN(n);let r=new Le(e,n);return r.frustumCulled=!1,r.visible=!1,r.renderOrder=3,{mesh:r,uniforms:t}}function hN(e,t){let n=dN(),r=fN(2),i=pN();e.add(n.mesh,r.mesh,i.mesh);let a=new z,o=new z,s=new z,c=new z,l=new z,u=new Ht,d=(e,r,i,a,o)=>{let s=Math.hypot(r.x,r.z),c=s>.05?-r.x/s:0,l=s>.05?-r.z/s:1,u=l,d=-c,f=r.y/Math.max(.05,s),p=rN;for(let n=1;n<=rN;n++)if(e.y+nN-n*f<=t.sampleHeight(e.x+c*n,e.z+l*n)){p=n;break}let m=eN+Math.max(9,Math.min(tN,p*1.32+5)),h=n.geo.attributes.position,g=0;for(let n=0;n<=QM;n++){let r=n/QM,i=-2.6+(.52*r+.48*r*r)*m,a=e.x+c*i,o=e.z+l*i,s=.032+Math.max(0,i)*.004;for(let e=0;e<=ZM;e++,g++){let n=(e/ZM*2-1)*$M,r=a+u*n,i=o+d*n;h.setXYZ(g,r,t.sampleHeight(r,i)+s,i)}}h.needsUpdate=!0,n.uniforms.uStrength.value=.9*a*Math.max(0,1-o/iN),n.uniforms.uTint.value.setRGB(i?.16:.18,i?.23:.29,i?.48:.5)},f=(e,n,i,a,o,s,c,l)=>{let u=Math.max(.28,c.y),d=-c.x/u,f=-c.z/u,p=Math.hypot(d,f);p>2.4&&(d*=2.4/p,f*=2.4/p);let m=r.pos,h=Math.hypot(i.right.x,i.right.z)||1,g=i.right.x/h,_=i.right.z/h,v=e*17*6;for(let e=0;e<=aN;e++){let r=e/aN,c=(r-a.bootAt)*a.length-s,u=Math.max(.008,l+a.rise(r)),p=n.x+i.right.x*o+i.fwd.x*c+d*u*.85,h=n.z+i.right.z*o+i.fwd.z*c+f*u*.85,y=a.halfWidth(r)+.036+u*.34;for(let e of[-1,1]){let n=p+g*y*e,r=h+_*y*e;m[v++]=n,m[v++]=t.sampleHeight(n,r)+sN,m[v++]=r}}},p=(e,t,n,r,d)=>{a.copy(e.normal).normalize();let f=Math.max(.24,t.y),p=Math.min(18,n/f*.65);i.mesh.position.set(e.x-t.x*p,e.terrainY+.1+Math.min(.35,n*.015),e.z-t.z*p),o.set(-t.x,0,-t.z),o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),s.copy(o).addScaledVector(a,-o.dot(a)).normalize(),c.crossVectors(s,a).normalize(),l.crossVectors(c,s).normalize(),u.makeBasis(c,l,s),i.mesh.quaternion.setFromRotationMatrix(u);let m=1+n*.14;i.mesh.scale.set(m*1.05,1,m*(r?1:Math.min(2.6,1+.65/f)));let h=!e.grounded||d?.85:.48;i.mat.opacity=Math.max(.16,1-n/32)*h*(r?.36:.72)};return{update:(e,t,a,o,{isStorm:s,isAlpenglow:c,sunVis:l,thirdPerson:u})=>{let m=Math.max(0,e.y-e.terrainY),h=!e.crashed&&!s&&l>.08&&m<iN;n.mesh.visible=h,h&&d(e,o,c,l,m);let g=!e.crashed&&m<oN;if(r.mesh.visible=g,g){for(let n=0;n<a.length;n++){let r=a[n];f(n,e,t,r.shape,r.lat,r.lead,o,m)}r.geo.setDrawRange(0,a.length*aN*6),r.geo.attributes.position.needsUpdate=!0;let n=Math.max(0,1-m/oN);r.uniforms.uOpacity.value=(s?.56:h?.68:.88)*n,s?r.uniforms.uTint.value.setRGB(.5,.55,.62):c?r.uniforms.uTint.value.setRGB(.2,.25,.48):r.uniforms.uTint.value.setRGB(.22,.32,.52)}let _=!e.crashed&&m<cN&&(!e.grounded&&m>.45||u&&(s||l<=.15));i.mesh.visible=_,_&&p(e,o,m,s,u)},hide:()=>{n.mesh.visible=!1,r.mesh.visible=!1,i.mesh.visible=!1}}}var gN=.9,_N=.02,vN=.028,yN=new z(0,1,0);function bN(){let{mat:e,uniforms:t}=xM(null),n=new Le(new B,e);n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1;let r=mN();return n.add(r.mesh),{mesh:n,uniforms:t,bow:r}}function xN(e){let t=new xt;e.add(t);let n=bN(),r=bN(),i=bN();i.bow.mesh.removeFromParent(),t.add(n.mesh,r.mesh,i.mesh);let a=new Map,o=new Map,s=(e,t)=>(o.has(e.id)||o.set(e.id,t?uj(e):lj(e)),o.get(e.id)),c=(e,t,n)=>{let r=`${e.id}:${n?`low`:`high`}`;if(!a.has(r)){let i=s(e,t);a.set(r,t?XM(i,n):JM(i,n))}return a.get(r)},l={isBoard:!1,model:null,low:!1,shape:null},u={left:new z,right:new z},d=new at,f=new at,p=()=>{let{model:e,isBoard:t,low:a}=l;if(!e)return;let o=s(e,t);l.shape=o;let p=NM(e,t);n.mesh.visible=!t,r.mesh.visible=!t,i.mesh.visible=t;for(let o of t?[i]:[n,r])o.mesh.geometry=c(e,t,a),o.mesh.material.map!==p&&(o.mesh.material.map=p,o.mesh.material.needsUpdate=!0);let m=o.rise(o.bootAt)+o.thickness(o.bootAt);if(t){let e=m+YA+XA;u.left.set(0,e,-qA),u.right.set(0,e,qA),d.setFromAxisAngle(yN,HM.left),f.setFromAxisAngle(yN,HM.right)}else{let e=m+JA+XA;u.left.set(0,e,0),u.right.set(0,e,0),d.identity(),f.identity()}for(let e of[n,r])e.bow.mesh.position.set(0,o.rise(gN)+.01,(o.bootAt-gN)*o.length)},m=(e,t)=>{l.model=e,l.isBoard=t,p()};return m(Lt[0],!1),{pivot:t,left:n,right:r,board:i,state:l,anchors:u,yawL:d,yawR:f,setModel:m,setLow:e=>{l.low!==e&&(l.low=e,p())},feetMeshes:()=>l.isBoard?[i.mesh,i.mesh]:[n.mesh,r.mesh],halfGap:()=>l.isBoard?0:KA,cushion:e=>e?_N:vN}}var SN=.998,CN=new z,wN=new z,TN=new z,EN=new Ht,DN=new z,ON=new z,kN=new z,AN=new z,jN=new at,MN=new at;function NN(e,t,n){return wN.copy(t).negate().normalize(),TN.copy(n).negate().addScaledVector(wN,n.dot(wN)),TN.lengthSq()<1e-6&&TN.set(wN.y,-wN.x,.3),TN.addScaledVector(wN,-TN.dot(wN)).normalize(),CN.crossVectors(wN,TN),EN.makeBasis(CN,wN,TN),e.setFromRotationMatrix(EN)}var PN=(e,t)=>new z().subVectors(yj[t],yj[e]).normalize();function FN(e,t,n){return NN(new at,PN(e,t),n).invert()}function IN(e){let{bones:t,parent:n}=e,r=t.map(()=>new z),i=t.map(()=>new at),a=t.map((e,t)=>n[t]<0?new z:new z().subVectors(yj[t],yj[n[t]])),o=new z(0,0,-1),s=new z(-.35,0,1),c=new z(.35,0,1),l={[$.THIGH_L]:FN($.THIGH_L,$.SHIN_L,o),[$.SHIN_L]:FN($.SHIN_L,$.FOOT_L,o),[$.THIGH_R]:FN($.THIGH_R,$.SHIN_R,o),[$.SHIN_R]:FN($.SHIN_R,$.FOOT_R,o),[$.UPPER_ARM_L]:FN($.UPPER_ARM_L,$.FOREARM_L,s),[$.FOREARM_L]:FN($.FOREARM_L,$.HAND_L,s),[$.UPPER_ARM_R]:FN($.UPPER_ARM_R,$.FOREARM_R,c),[$.FOREARM_R]:FN($.FOREARM_R,$.HAND_R,c)},u=(e,t)=>{let o=n[e];i[e].copy(i[o]).multiply(t),r[e].copy(a[e]).applyQuaternion(i[o]).add(r[o])},d=e=>{let t=n[e];r[e].copy(a[e]).applyQuaternion(i[t]).add(r[t])},f=(e,t,n)=>{NN(i[e],t,n).multiply(l[e])},p=(e,t,n,i,a,o,s)=>{d(e);let c=r[e];DN.subVectors(i,c);let l=DN.length()||1e-4,u=Math.min(Math.max(l,Math.abs(o-s)+.02),(o+s)*SN);DN.multiplyScalar(1/l);let p=(o*o-s*s+u*u)/(2*u),m=Math.sqrt(Math.max(0,o*o-p*p));ON.copy(a).addScaledVector(DN,-a.dot(DN)),ON.lengthSq()<1e-6&&ON.set(0,0,-1).addScaledVector(DN,DN.z),ON.normalize(),kN.copy(c).addScaledVector(DN,p).addScaledVector(ON,m),r[t].copy(kN),r[n].copy(c).addScaledVector(DN,u),AN.subVectors(kN,c).normalize(),f(e,AN,ON),AN.subVectors(r[n],kN).normalize(),f(t,AN,ON)};return{P:r,Q:i,chain:u,solveLeg:(e,t,n,r)=>{p(e,e+1,e+2,t,r,bj.thigh,bj.shin),i[e+2].copy(n)},solveArm:(e,t,n,r)=>{p(e,e+1,e+2,t,r,bj.upperArm,bj.forearm),i[e+2].copy(n)},commit:()=>{t[$.PELVIS].position.copy(r[$.PELVIS]),t[$.PELVIS].quaternion.copy(i[$.PELVIS]);for(let e=1;e<t.length;e++)MN.copy(i[n[e]]).invert(),jN.copy(MN).multiply(i[e]),t[e].quaternion.copy(jN)}}}var LN=-1.22,RN={tall:.83,deep:.47},zN=yj[$.PELVIS].y-yj[$.THIGH_L].y,BN=.03,VN=.1,HN=.7,UN=(e,t,n)=>e<t?t:e>n?n:e,WN=(e,t,n)=>e+(t-e)*n,GN=(e,t,n)=>{let r=UN((n-e)/(t-e),0,1);return r*r*(3-2*r)},KN=new t(0,0,0,`YXZ`),qN=new at,JN=new at,YN=new at,XN=new at,ZN=new z,QN=new z,$N=new z,eP=new z,tP=new z,nP=new z,rP=new z,iP=new z,aP=new z,oP=new z,sP=new at,cP=new z;function lP(){return{isBoard:!1,firstPerson:!1,chesty:!1,crouch:0,impact:0,edge:0,fore:0,slip:0,lookYaw:0,time:0,speed:0,air:0,grab:0,brake:0,crash:0,seat:0,plantL:0,plantR:0,skatePush:0,skateReach:0,skateDrive:0,ankleL:new z,ankleR:new z,footQL:new at,footQR:new at,grabPoint:new z,groundUnder:()=>-1/0}}function uP(e){let{P:t,Q:n,chain:r,solveLeg:i,solveArm:a,commit:o}=e,s=new z,c={flex:0,tuck:0,pelvisX:0,pelvisY:0,pelvisYaw:0,pelvisRoll:0,spineX:0,spineY:0,spineZ:0,chestX:0,chestY:0,chestZ:0,headX:0,headY:0,headZ:0},l=e=>{let t=Math.abs(e.edge),n=GN(.62,.96,e.crouch),r=UN(.17+e.crouch*.52+e.impact*.42+t*.16+e.brake*.14+e.skateDrive*e.skatePush*.12,0,.96),i=(e.ankleL.x+e.ankleR.x)*.5,a=(e.ankleL.y+e.ankleR.y)*.5,o=(e.ankleL.z+e.ankleR.z)*.5,l=WN(RN.tall,RN.deep,r);s.set(i+e.edge*.21,a+l+zN,o+.06+r*.15+e.brake*.05+e.fore*-.05),c.pelvisX=-.14-r*.36-n*.22,c.pelvisYaw=-e.edge*.12-e.slip*.12,c.pelvisRoll=-e.edge*.32,c.spineX=-.1-r*.14-e.skatePush*e.skateDrive*.16-n*.16,c.spineY=-e.edge*.1,c.spineZ=e.edge*.18,c.chestX=-.13-r*.16-e.fore*.08-n*.18,c.chestY=-e.edge*.2+(e.plantL-e.plantR)*.14,c.chestZ=e.edge*.2;let u=c.pelvisX+c.spineX+c.chestX;c.headX=-u*.86+.02,c.headY=-(c.pelvisYaw+c.spineY+c.chestY)*.7,c.headZ=-(c.pelvisRoll+c.spineZ+c.chestZ)*.8,c.flex=r,c.tuck=n},u=e=>{let t=Math.max(0,e.edge),n=Math.max(0,-e.edge),r=UN(.24+e.crouch*.5+e.impact*.42+n*.26+t*.12,0,.96),i=(e.ankleL.y+e.ankleR.y)*.5,a=WN(RN.tall-.02,RN.deep,r),o=t*.2-n*.25;s.set(Math.cos(LN+Math.PI/2)*o+(e.ankleL.x+e.ankleR.x)*.5,i+a+zN,-Math.sin(LN+Math.PI/2)*o+(e.ankleL.z+e.ankleR.z)*.5),c.pelvisX=-.14-r*.2-t*.18+n*.14,c.pelvisYaw=-1.08,c.pelvisRoll=0,c.spineX=-.08-r*.12-t*.1,c.spineY=.14,c.spineZ=0,c.chestX=-.08-r*.14+n*.06,c.chestY=.18-e.edge*.1,c.chestZ=-e.edge*.08;let l=c.pelvisYaw+c.spineY+c.chestY;c.headY=UN(-l*.92,-1.25,1.25),c.headX=-(c.pelvisX+c.spineX+c.chestX)*.7,c.headZ=0,c.flex=r,c.tuck=0},d=e=>{e.crash>.001&&f(e),e.seat>.001&&p(e),e.firstPerson&&(s.z+=VN*(1-e.seat)),t[$.PELVIS].copy(s),n[$.PELVIS].setFromEuler(KN.set(c.pelvisX,c.pelvisYaw,c.pelvisRoll)),qN.setFromEuler(KN.set(c.spineX,c.spineY,c.spineZ)),r($.SPINE,qN),JN.setFromEuler(KN.set(c.chestX,c.chestY,c.chestZ)),r($.CHEST,JN),YN.setFromEuler(KN.set(c.headX*.4,c.headY*.35,c.headZ*.4)),r($.NECK,YN),XN.setFromEuler(KN.set(c.headX*.6,c.headY*.65,c.headZ*.6)),r($.HEAD,XN)},f=e=>{let t=e.crash;s.y=WN(s.y,Math.min(e.ankleL.y,e.ankleR.y)+.14,t),s.z=WN(s.z,s.z+.32,t),c.pelvisX=WN(c.pelvisX,.78,t),c.spineX=WN(c.spineX,.3,t),c.chestX=WN(c.chestX,.2,t),c.pelvisRoll=WN(c.pelvisRoll,.3,t),c.chestZ=WN(c.chestZ,-.2,t),c.headX=WN(c.headX,-.28,t)},p=e=>{let t=e.seat;s.lerp(lt,t),c.pelvisX=WN(c.pelvisX,.2,t),c.pelvisYaw=WN(c.pelvisYaw,0,t),c.pelvisRoll*=1-t,c.spineX=WN(c.spineX,-.04,t),c.spineY*=1-t,c.spineZ*=1-t,c.chestX=WN(c.chestX,-.1,t),c.chestY*=1-t,c.chestZ*=1-t,c.headX=WN(c.headX,.02,t),c.headY=WN(c.headY,0,t),c.headZ*=1-t},m=e=>{let n=t[$.PELVIS];if(e.isBoard){let e=-Math.sin(LN),t=-Math.cos(LN);tP.set(e,.08,t-.28),nP.set(e,.08,t+.22)}else{let t=e.edge*.55;tP.set(t+.03*(n.x-e.ankleL.x),.15,-1),nP.set(t-.03*(e.ankleR.x-n.x),.15,-1)}e.seat>.001&&(tP.lerp(cP.set(0,1,-1),e.seat),nP.lerp(cP.set(0,1,-1),e.seat)),i($.THIGH_L,e.ankleL,e.footQL,tP),i($.THIGH_R,e.ankleR,e.footQR,nP)},h=(e,t,n)=>{cP.copy(t).addScaledVector(n,cM);let r=e.groundUnder(cP)+BN;if(cP.y>=r)return;let i=UN((r-t.y)/cM,-.999,.6),a=Math.hypot(n.x,n.z)||1,o=Math.sqrt(1-i*i)/a;n.set(n.x*o,i,n.z*o)},g=(e,n,r,i)=>{let a=t[$.PELVIS],{flex:o,tuck:s}=c,l=n.chesty?.62:n.firstPerson?.36:.44,u=n.chesty?.37:n.firstPerson?.42:.33,d=n.chesty?-.24:n.firstPerson?-.16:.06,f=n.impact*.09,p=Math.sin(n.time*3.1)*.016*Math.min(1,n.speed/12),m=a.x*.75+r*(u+f-o*.02)-n.edge*.05,h=a.y+d-o*.04-f*.6+i*.1+n.skatePush*(n.skateReach*.16-n.skateDrive*.09)+r*p,g=a.z-l-o*.08-i*.16-n.skatePush*n.skateReach*.26;e.set(WN(m,a.x+r*.2,s),WN(h,a.y+.1,s),WN(g,a.z-.52,s)),_(e,n,r)},_=(e,t,n)=>{if(!t.chesty)return;let r=UN(n*t.lookYaw/HN,0,1);e.z+=r*.72,e.y-=r*.12,e.x+=n*r*.2},v=(e,t,n,r)=>{let{tuck:i}=c;e.set(n*.2,-.88,.42),e.lerp(cP.set(n*.22,-.92,-.32),UN(r,0,1)),i>0&&e.lerp(cP.set(n*.1,-.2,.97),i),t.skatePush>.01&&e.lerp(cP.set(n*.14,-.74,t.skateReach>0?.25:.7),t.skatePush),t.air>.01&&e.lerp(cP.set(n*.34,-.62,.7),t.air),e.normalize()},y=e=>{if(g(rP,e,-1,e.plantL),g(iP,e,1,e.plantR),v(ZN,e,-1,e.plantL),v(QN,e,1,e.plantR),e.grab>.02&&e.air>.05){let t=e.grab*e.air;iP.lerp(e.grabPoint,t),QN.lerp(cP.set(.5,.1,.86),t).normalize()}},b=e=>{let{flex:n}=c,r=t[$.PELVIS],i=Math.cos(LN),a=Math.sin(LN),o=(e,t,n,o)=>e.set(r.x+t*i-n*a,r.y+o,r.z-t*a-n*i),s=Math.sin(e.time*2.2)*.014;o(rP,-.46-n*.04,.26,.12-n*.06+e.edge*.05+s),o(iP,.4,.2,.02-n*.05-e.edge*.05-s),e.firstPerson&&(rP.set(r.x-.32,r.y-.08+s,r.z-.46),iP.set(r.x+.42,r.y-.14-s,r.z+.06),_(rP,e,-1),_(iP,e,1)),ZN.set(.1,-.86,.5).normalize(),QN.set(.1,-.86,.5).normalize(),e.air>.01&&(rP.y+=e.air*.1,iP.y+=e.air*.14),e.grab>.02&&e.air>.05&&iP.lerp(e.grabPoint,e.grab*e.air)},x=e=>{if(e.seat<=.001)return;let n=t[$.PELVIS];rP.lerp(cP.set(n.x-.24,n.y+.03,n.z-.42),e.seat),iP.lerp(cP.set(n.x+.24,n.y+.03,n.z-.42),e.seat),ZN.lerp(cP.set(-.14,-.86,-.48),e.seat).normalize(),QN.lerp(cP.set(.14,-.86,-.48),e.seat).normalize()},S=(e,n,r,i)=>{let o=t[$.CHEST];cP.subVectors(r,o).setY(0),cP.lengthSq()<1e-4&&cP.set(0,0,-1),NN(sP,i,cP),oP.set(0,0,Jj).applyQuaternion(sP),aP.copy(r).add(oP);let s=n<0?$N:eP;s.set(n*.82,-.26,.5),a(e,aP,sP,s)};return{solve:e=>{e.isBoard?u(e):l(e),d(e),m(e),e.isBoard?b(e):y(e),x(e),e.isBoard||(h(e,rP,ZN),h(e,iP,QN)),S($.UPPER_ARM_L,-1,rP,ZN),S($.UPPER_ARM_R,1,iP,QN),o()}}}var dP=[.06,.18,.44,.64,.82,.96],fP=[.06,.18,.32,.44,.64,.82,.96],pP=1,mP=4,hP=2,gP=.44,_P=.48,vP=-.38,yP=.085,bP=.015,xP=new z,SP=(e,t)=>{if(e>.56){let n=(e-.56)/.44;return n*n*t}if(e<.24){let n=(.24-e)/.24;return n*n*t*.35}return 0};function CP(e){let t=new Float64Array(dP.length),n={right:new z,up:new z,fwd:new z,x:0,y:0,z:0,upY:1},r=e=>{n.right.set(1,0,0).applyQuaternion(e.quat),n.up.set(0,1,0).applyQuaternion(e.quat),n.fwd.set(0,0,-1).applyQuaternion(e.quat),n.x=e.x,n.y=e.y,n.z=e.z,n.upY=Math.max(.32,n.up.y)},i=(r,i,a,o)=>{let{right:s,fwd:c}=n,l=Math.cos(o),u=o<-.015?1:o>bP?-1:0;for(let o=0;o<dP.length;o++){let d=dP[o],f=-((r.bootAt-d)*r.length+a),p=n.x+s.x*i+c.x*f,m=n.y+s.y*i+c.y*f,h=n.z+s.z*i+c.z*f,g=e.sampleHeight(p,h)-m,_=r.halfWidth(d);if(u!==0){let t=u*_*l;g=Math.max(g,e.sampleHeight(p+s.x*t,h+s.z*t)-(m+s.y*t))}else g=Math.max(g,e.sampleHeight(p-s.x*_,h-s.z*_)-(m-s.y*_)),g=Math.max(g,e.sampleHeight(p+s.x*_,h+s.z*_)-(m+s.y*_));t[o]=g*n.upY}},a=(e,n)=>{let r=(dP[mP]-dP[pP])*e.length;n.pitch=Math.max(-.44,Math.min(gP,Math.atan2(t[mP]-t[pP],r)));let i=Math.max(0,.5*(t[mP]+t[pP])-t[hP]);n.concave=Math.min(yP,i*1.05)},o=(e,n,r,i,a)=>{let o=Math.cos(n),s=Math.abs(Math.sin(n)),c=Math.sin(a.pitch),l=Math.cos(a.pitch),u=-1/0;for(let n=0;n<dP.length;n++){let a=dP[n],d=(e.bootAt-a)*e.length,f=e.rise(a)+SP(a,r),p=(-e.halfWidth(a)*s+f*o)*l-d*c;u=Math.max(u,t[n]+i-p)}a.lift=Math.max(vP,Math.min(_P,u))},s=(t,n,r)=>{let i=1/0;for(let a=0;a<fP.length;a++){let o=fP[a],s=(n.bootAt-o)*n.length,c=n.halfWidth(o),l=n.rise(o)+SP(o,r);for(let n=-1;n<=1;n++){xP.set(n*c,l,s).applyMatrix4(t.matrixWorld);let r=xP.y-e.sampleHeight(xP.x,xP.z);r<i&&(i=r)}}return i};return{frame:n,setFrame:r,fit:(e,t,n,r,s,c,l)=>{i(e,t,n,r),a(e,l),o(e,r,s,c,l)},settle:(e,t,r,i)=>{let a=i/n.upY;for(let i=0;i<2;i++){let i=s(e,t,r);if(a-i<=.001)return i;e.position.y+=Math.min(.45,(a-i)*n.upY),e.updateMatrixWorld(!0)}return s(e,t,r)}}}var wP=3.5,TP=.45,EP=3.5,DP=[.77,.825,.9],OP=7,kP=7,AP=new z(0,1,0),jP=Nt.clamp,MP=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-r*n));function NP(e,t){e.setRGB(t[0]/255,t[1]/255,t[2]/255,E)}function PP(e=null){let t=new xt,n=new xt,r=new xt;t.add(n,r);let i=wM(r),a=xN(n),o=e?CP(e):null,s=e?hN(t,e):null,c=uP(IN(i.rig)),l=lP(),u={minClearLCm:0,minClearRCm:0,minVertLCm:0,minVertRCm:0,powSinkL:0,powSinkR:0,concaveFlexL:0,concaveFlexR:0,dyL:0,dyR:0,dpLDeg:0,dpRDeg:0,surface:`powder`},d={pitch:0,concave:0,lift:0},f={pitch:0,concave:0,lift:0},p={air:0,grab:0,flexL:0,flexR:0,sinkL:0,sinkR:0,dust:0,crash:0,brake:0,flow:0},m={amount:0,position:new z,quaternion:new at,firstPerson:!0},h={x:NaN,z:NaN},_=new at,v=new at,y=!1,b=new Ht,x=new at,S=new z,C=new at,w=new H(1,1,1),T=new H(.32,.45,.68),E=new H,D=new H,O=new H,k=new z(.4,.5,.5),A={shape:null,lat:0,lead:0},j={shape:null,lat:0,lead:0},M=[A,j],N=[A],P=null;l.groundUnder=t=>!P||!P.grounded||!e||m.amount>0?-1/0:(S.copy(t).applyMatrix4(r.matrixWorld),e.sampleHeight(S.x,S.z)-P.y);let ee=e=>{let t=e.discipline===`board`;a.setModel(he(e),t),i.use(t,a.state.low?`low`:`high`);let{palette:n}=i;NP(n[zA.JACKET],g(`jacket`,e.jacket).rgb),NP(n[zA.PANTS],g(`pants`,e.pants).rgb),NP(n[zA.GLOVES],g(`gloves`,e.gloves).rgb),n[zA.HELMET].setHex(g(`helmet`,e.helmet).hex),n[zA.LENS].setHex(g(`goggles`,e.goggles).hex),n[zA.POLE].setHex(g(`poles`,e.poles).hex)},F=(e,t,n,r,i,a)=>{if(!n)return;let o=e.normal,s=o.x*t.x+o.y*t.y+o.z*t.z,c=Math.max(0,s)*.86+Math.max(0,(s+.06)/1.06)*.14,l=jP(.42+.58*o.y,.16,1),u=r?.3:a;O.copy(n.groundBounceColor).multiplyScalar(.64),E.copy(O).lerp(n.shadowSkyColor,l).multiplyScalar(n.shadowFillStrength*.84),D.copy(n.sunColor).multiplyScalar(n.sunIntensity*c*u),w.setRGB((E.r+D.r)*DP[0],(E.g+D.g)*DP[1],(E.b+D.b)*DP[2]),T.setRGB((E.r*.9+D.r*.52)*DP[0],(E.g*.9+D.g*.52)*DP[1],(E.b*.9+D.b*.52)*DP[2]);let d=r?.3:.24+.24*a;hM.uFillAmount.value=i?d*(.48+.38*a):d,hM.uFillGround.value.copy(n.groundBounceColor).lerp(n.sunColor,r?.12:.42),hM.uFillSky.value.copy(n.shadowSkyColor),hM.uFillRim.value.copy(n.shadowSkyColor).lerp(n.sunColor,r?.22:.48)},te=(e,t,n,r,i)=>{if(!e.grounded||e.crashed)return 0;let a=Math.abs(e.edgeAngle),o=Math.abs(Math.sin(e.slipAngle||0));if(n)return jP((a*.26+o*.24)*Math.min(1,e.speed/8),0,.28);if(!t)return 0;let s=e.foreAft||0;return jP(.62-jP((e.speed-5)/16,0,1)*.25-Math.max(0,-s)*.24+Math.max(0,s)*.18+(e.landImpact||0)*.3+a*.14+o*.16+i*(e.insideUnweight||0)*.14+jP(r*3.5,0,.2),.22,.94)},I=(e,t,n,r,i,a)=>{let o=e.uniforms;o.uFlex.value=t,o.uBend.value=t*.35,o.uChatter.value=n,o.uSink.value=r,o.uRoll.value=i,o.uFlow.value=p.flow,o.uSnowLit.value.copy(w),o.uSnowShade.value.copy(T),e.mesh.material.depthWrite=r<.02,e.mesh.castShadow=a},L=(e,t,n,r)=>{let i=t.grounded&&!t.crashed&&t.speed>EP&&n>.035;e.bow.mesh.visible=i,i&&(e.bow.uniforms.uTime.value=r,e.bow.uniforms.uAmount.value=jP(n,0,1.15),e.bow.uniforms.uLit.value.copy(w),e.bow.uniforms.uShade.value.copy(T))},R=(e,t,r,i)=>{let s=a.state.isBoard,{shape:c}=a.state,l=e.edgeAngle,h=s?0:e.insideUnweight||0,g=s?0:e.scissorSpread||0,_=-l*(l>0?.96:.86),v=s?_:-l*(l<0?.96:.86),y=a.halfGap(),b=e.surface?e.surface.id:`powder`,x=b===`powder`,S=b===`corn`,C=p.air*(.12+p.grab*.4);a.pivot.position.set(0,p.air*(-e.crouch*.14+C),-p.air*p.grab*.22),a.pivot.rotation.set(p.air*(p.grab*.42+e.foreAft*.18),p.air*(p.grab*.46+e.shiftyAngle),0);let w=s?0:e.turnLead*.09+g*.11,T=s?0:-e.turnLead*.09-g*.11;m.amount===0&&(d.pitch=f.pitch=d.concave=f.concave=d.lift=f.lift=0);let E=e.grounded&&o&&m.amount===0;if(o&&o.setFrame(e),E){let e=a.cushion(x);o.fit(c,-y,w,_,p.flexL,e,d),s?Object.assign(f,d):o.fit(c,y,T,v,p.flexR,e,f)}let D=e.grounded?e.landImpact*.095+Math.abs(l)*.036+Math.min(.03,e.speed*.0011):p.grab*.026,O=e.grounded?1+jP(h*.38,-.3,.42):1,k=e.grounded?1-jP(h*.38,-.42,.3):1,M=i?1:Math.min(1,t*16);p.flexL+=(D*O+d.concave-p.flexL)*M,p.flexR+=(D*k+f.concave-p.flexR)*M;let N=e.grounded?.01*e.surface.chatter*Math.min(1,e.speed/16):0,P=e.grounded?.004*e.surface.chatter*Math.min(1,e.speed/18):0,ee=e.grounded&&h<0?-h:0,F=e.grounded&&h>0?h:0,ne=(e,t,n,i,a,o,s,c)=>{e.mesh.rotation.set(i+s*.045,0,a),e.mesh.position.set(t,n+s*.036+Math.sin(r*c)*P,o)};s?ne(a.board,0,(d.lift+f.lift)*.5+Math.abs(Math.sin(_))*.015,(d.pitch+f.pitch)*.5,_,0,0,72):(ne(a.left,-y,d.lift,d.pitch,_,w,ee,75),ne(a.right,y,f.lift,f.pitch,v,T,F,69)),m.amount>0&&jt(a,m.amount),n.updateMatrixWorld(!0);let R=0,re=0;if(E){let e=a.cushion(x);s?R=re=o.settle(a.board.mesh,c,p.flexL,e):(R=o.settle(a.left.mesh,c,p.flexL,e),re=o.settle(a.right.mesh,c,p.flexR,e))}let ie=i?1:1-Math.exp(-t*(e.grounded?8.5:5.5));p.sinkL+=((m.amount>0?0:te(e,x,S,d.concave,1))-p.sinkL)*ie,p.sinkR+=((m.amount>0?0:te(e,x,S,f.concave,-1))-p.sinkR)*ie;let ae=t=>!(e.grounded&&t>.25);if(s)I(a.board,p.flexL,Math.sin(r*72)*N,p.sinkL*.8,-_/.96,ae(p.sinkL));else{I(a.left,p.flexL,Math.sin(r*72)*N*(.85+.3*O),p.sinkL,-_/.96,ae(p.sinkL)),I(a.right,p.flexR,Math.sin(r*67+2.1)*N*(.85+.3*k),p.sinkR,-v/.96,ae(p.sinkR));let t=m.amount>0?0:e.bowWave||0;L(a.left,e,t*(l>.08?1.08:l<-.08?.44:.92),r),L(a.right,e,t*(l<-.08?1.08:l>.08?.44:.92),r)}let oe=o?o.frame.upY:1;u.minClearLCm=+(R*oe*100).toFixed(2),u.minClearRCm=+(re*oe*100).toFixed(2),u.minVertLCm=+(R*100).toFixed(2),u.minVertRCm=+(re*100).toFixed(2),u.powSinkL=+p.sinkL.toFixed(3),u.powSinkR=+p.sinkR.toFixed(3),u.concaveFlexL=+(d.concave*100).toFixed(2),u.concaveFlexR=+(f.concave*100).toFixed(2);let se=s?a.board.mesh:a.left.mesh,z=s?a.board.mesh:a.right.mesh;u.dyL=+(se.position.y*100).toFixed(2),u.dyR=+(z.position.y*100).toFixed(2),u.dpLDeg=+Nt.radToDeg(d.pitch).toFixed(1),u.dpRDeg=+Nt.radToDeg(f.pitch).toFixed(1),u.surface=b,A.shape=j.shape=c,A.lat=-y,j.lat=y,A.lead=w,j.lead=T},re=(e,t,n,i,o,s,u)=>{let d=a.state.isBoard;r.position.set(e.x,e.y,e.z),e.grounded?_.setFromAxisAngle(AP,-e.yaw):_.copy(e.bodyQuat||e.quat),!y||i?(v.copy(_),y=!0):v.slerp(_,1-Math.exp(-t*(e.grounded?p.air>.02?14:28:26))),r.quaternion.copy(v),m.amount>0&&(r.position.lerp(m.position,m.amount),r.quaternion.slerp(m.quaternion,m.amount)),r.updateMatrixWorld(!0),b.copy(r.matrixWorld).invert(),x.copy(r.quaternion).invert();let[f,h]=a.feetMeshes();l.ankleL.copy(a.anchors.left).applyMatrix4(f.matrixWorld).applyMatrix4(b),l.ankleR.copy(a.anchors.right).applyMatrix4(h.matrixWorld).applyMatrix4(b),f.getWorldQuaternion(C),l.footQL.copy(x).multiply(C).multiply(a.yawL),h.getWorldQuaternion(C),l.footQR.copy(x).multiply(C).multiply(a.yawR);let g=e.stanceMode;p.brake=MP(p.brake,+(g===`SKID`||g===`HOLD`),kP,t),p.crash=i&&!e.crashed?0:MP(p.crash,+!!e.crashed,OP,t),l.isBoard=d,l.firstPerson=o,l.chesty=s,l.crouch=e.crouch,l.impact=e.landImpact||0,l.edge=e.edgeAngle,l.fore=e.foreAft||0,l.slip=jP(e.slipAngle||0,-1,1),l.lookYaw=u,l.time=n,l.speed=e.speed,l.air=p.air,l.grab=p.grab,l.brake=p.brake,l.crash=p.crash,l.seat=m.amount,l.plantL=e.grounded?Math.sin(Math.min(1,e.polePlantL||0)*Math.PI):0,l.plantR=e.grounded?Math.sin(Math.min(1,e.polePlantR||0)*Math.PI):0;let S=e.skatePhase||0;if(l.skatePush=e.grounded?Math.max(e.skatePush||0,(e.poleStrokePulse||0)*.65):0,l.skateReach=Math.cos(S),l.skateDrive=Math.max(0,Math.sin(S)),p.grab>.02){let e=d?a.board.mesh:a.right.mesh;l.grabPoint.set(d?.1:-.04,.08,d?.05:-.36).applyMatrix4(e.matrixWorld).applyMatrix4(b)}c.solve(l)};return{group:t,applyGear:ee,lastDiag:u,setSeated(e,t=null){m.amount=jP(e,0,1),t&&(m.position.copy(t.position),m.quaternion.copy(t.quaternion),m.firstPerson=t.firstPerson)},update(e,t,c,l,u=k,d=!1,f=0,g=1,_=!1,v=!1,y=null){P=e,n.position.set(e.x,e.y,e.z),n.quaternion.copy(e.quat),m.amount>0&&(n.position.lerp(m.position,m.amount),n.quaternion.slerp(m.quaternion,m.amount));let b=ne();a.setLow(b),i.setLow(b),i.use(a.state.isBoard,b?`low`:`high`);let x=Number.isNaN(h.x)||Math.hypot(e.x-h.x,e.z-h.z)>wP||t>=TP;h.x=e.x,h.z=e.z,e.grounded&&!e.crashed&&(p.flow+=e.speed*t);let S=e.surface?e.surface.id:`powder`;e.grounded&&S===`powder`&&e.speed>5?p.dust=Math.min(.18,p.dust+t*(.06+Math.abs(e.slipAngle)*.16)):p.dust=Math.max(0,p.dust-t*(e.grounded?.08:.25)),hM.uFrost.value=jP(p.dust*2.1+(p.sinkL+p.sinkR)*.21,0,.72),F(e,u,y,d,_,g);let C=+!e.grounded;p.air=x?C:MP(p.air,C,e.grounded?14:18,t),p.grab+=((e.grabbing&&!e.grounded?1:0)-p.grab)*Math.min(1,t*14),R(e,t,l,x);let w=!e.crashed||c;if(r.visible=w,w){let{hidden:n}=i,r=m.amount>.5,o=r?m.firstPerson:!c,s=v&&!r;n.x=+!!o,n.y=+!!s,n.z=a.state.isBoard&&s?1:0,n.w=o&&(s||r||a.state.isBoard)?1:0,re(e,t,l,x,o,s,f)}if(s&&m.amount>0)s.hide();else if(s){let t=a.state.isBoard?N:M;s.update(e,o.frame,t,u,{isStorm:d,isAlpenglow:_,sunVis:g,thirdPerson:c})}m.amount=0}}}function FP(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function IP(e,t,n){let r=new Float32Array(t*t*t*3);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=t/e,o=0;for(let n=0;n<e;n++){let s=(n+.5)*a,c=Math.floor(s);for(let n=0;n<e;n++){let l=(n+.5)*a,u=Math.floor(l);for(let n=0;n<e;n++){let e=(n+.5)*a,d=Math.floor(e),f=9;for(let n=-1;n<=1;n++){let i=(c+n+t)%t;for(let a=-1;a<=1;a++){let o=(u+a+t)%t;for(let p=-1;p<=1;p++){let m=(d+p+t)%t,h=((i*t+o)*t+m)*3,g=d+p+r[h]-e,_=u+a+r[h+1]-l,v=c+n+r[h+2]-s,y=g*g+_*_+v*v;y<f&&(f=y)}}}i[o++]=1-Math.min(1,Math.sqrt(f))}}}return i}function LP(e,t,n){let r=new Float32Array(t*t*t);for(let e=0;e<r.length;e++)r[e]=n();let i=new Float32Array(e*e*e),a=e=>e*e*(3-2*e),o=(e,n,i)=>r[(i%t*t+n%t)*t+e%t],s=0;for(let n=0;n<e;n++){let r=n/e*t,c=Math.floor(r),l=a(r-c);for(let n=0;n<e;n++){let r=n/e*t,u=Math.floor(r),d=a(r-u);for(let n=0;n<e;n++){let r=n/e*t,f=Math.floor(r),p=a(r-f),m=o(f,u,c)*(1-p)+o(f+1,u,c)*p,h=o(f,u+1,c)*(1-p)+o(f+1,u+1,c)*p,g=o(f,u,c+1)*(1-p)+o(f+1,u,c+1)*p,_=o(f,u+1,c+1)*(1-p)+o(f+1,u+1,c+1)*p;i[s++]=(m*(1-d)+h*d)*(1-l)+(g*(1-d)+_*d)*l}}}return i}function RP(e,t,n,r){let i=1/0,a=-1/0;for(let t=0;t<e.length;t++)e[t]<i&&(i=e[t]),e[t]>a&&(a=e[t]);let o=255/Math.max(1e-6,a-i);for(let a=0;a<e.length;a++)t[a*r+n]=Math.round((e[a]-i)*o)}function zP(e=48){let t=FP(5357735),n=IP(e,3,t),r=IP(e,6,t),i=IP(e,12,t),a=IP(e,9,t),o=IP(e,18,t),s=LP(e,4,t),c=LP(e,8,t),l=LP(e,16,t),u=new Float32Array(e*e*e),d=new Float32Array(e*e*e);for(let e=0;e<u.length;e++){let t=n[e]*.625+r[e]*.25+i[e]*.125,f=s[e]*.57+c[e]*.29+l[e]*.14;u[e]=f-(t-1)>0?(f-(t-1)*.92)*t:0,d[e]=a[e]*.66+o[e]*.34}let f=new Uint8Array(e*e*e*2);RP(u,f,0,2),RP(d,f,1,2);let p=new bt(f,e,e,e);return p.format=I,p.type=De,p.minFilter=Me,p.magFilter=W,p.wrapS=p.wrapT=p.wrapR=v,p.generateMipmaps=!0,p.unpackAlignment=1,p.needsUpdate=!0,p}function BP(e=256){let t=FP(2850325),n=e=>{let n=new Float32Array(e*e);for(let e=0;e<n.length;e++)n[e]=t();return{g:n,p:e}},r=[4,8,16,32,64].map(n),i=[4,8,16,32,64].map(n),a=e=>e*e*(3-2*e),o=({g:e,p:t},n,r)=>{let i=(n%1+1)%1*t,o=(r%1+1)%1*t,s=Math.floor(i),c=Math.floor(o),l=a(i-s),u=a(o-c),d=e[c*t+s],f=e[c*t+(s+1)%t],p=e[(c+1)%t*t+s],m=e[(c+1)%t*t+(s+1)%t];return(d*(1-l)+f*l)*(1-u)+(p*(1-l)+m*l)*u},s=(e,t,n)=>{let r=0,i=.52;for(let a of e)r+=o(a,t,n)*i,i*=.5;return r},c=new Float32Array(e*e),l=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=n/e,o=t/e,u=s(i,a+.31,o+.77)-.5,d=s(i,a+.63,o+.12)-.5;c[t*e+n]=s(r,a+u*.16,o+d*.16),l[t*e+n]=s(i,a-d*.09,o+u*.09)}let u=new Uint8Array(e*e*2);RP(c,u,0,2),RP(l,u,1,2);let d=new Oe(u,e,e,I,De);return d.minFilter=Me,d.magFilter=W,d.wrapS=d.wrapT=v,d.generateMipmaps=!0,d.anisotropy=4,d.unpackAlignment=1,d.needsUpdate=!0,d}var VP=`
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
`,HP=`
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
`,UP=3,WP=640,GP=64,KP=100,qP=4,JP=`
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,YP=`
  uniform sampler2D uSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec2 o = uTexel * 0.5;
    gl_FragColor = (texture2D(uSrc, vUv + o) + texture2D(uSrc, vUv - o)
      + texture2D(uSrc, vUv + vec2(o.x, -o.y)) + texture2D(uSrc, vUv + vec2(-o.x, o.y))) * 0.25;
  }
`,XP=`
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ZP=`
  uniform float uNdcZ;
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, uNdcZ, 1.0);
  }
`,QP=`
  uniform sampler2D uCloudTex;
  uniform vec2 uCloudTexel;
  varying vec2 vUv;
  ${HP}
  void main() {
    vec4 quick = texture2D(uCloudTex, vUv);
    if (quick.a > 0.975 && quick.g < 0.02) discard;
    // Bicubic filtering matters only at cloud edges; one tap is enough inside.
    gl_FragColor = (quick.a > 0.86 || quick.a < 0.10) ? quick : bicubicClouds(vUv);
  }
`,$P=[`uSunDir`,`uCamPos`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uCloudCov`,`uStorm`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uOverlayOn`,`uSpan`,`uHasHeight`,`uHeightTex`,`uWindA`,`uWindB`,`uNoise2D`,`uNoise3D`],eF=(e,t,n)=>new le({depthTest:!1,depthWrite:!1,blending:0,uniforms:e,vertexShader:t,fragmentShader:n});function tF(e,t){let n=new le({transparent:!0,depthWrite:!1,depthTest:!0,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:204,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,uniforms:{uCloudTex:t.uCloudTex,uCloudTexel:t.uCloudTexel,uNdcZ:{value:.99}},vertexShader:ZP,fragmentShader:QP}),r=new Le(e,n);return r.frustumCulled=!1,r.renderOrder=2.5,r.visible=!1,r}function nF(e,t){let n=new We(4,4,{type:Qe,format:r,minFilter:W,magFilter:W,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),i=n.clone();e.uCloudTex.value=i.texture;let a={uInvProj:{value:new Ht},uCamWorld:{value:new Ht}};for(let t of $P)a[t]=e[t];let o=eF(a,XP,VP),s=eF({uSrc:{value:n.texture},uTexel:e.uCloudTexel},JP,YP),c=new h(2,2),l=e=>{let t=new Le(c,e);t.frustumCulled=!1;let n=new ee;return n.add(t),n},u=l(o),d=l(s),f=new me(-1,1,1,-1,0,1),p=tF(c,e);t.add(p);let m=null,g=null,_=new ke,v=new Ht,y=new z;t.onBeforeRender=(e,n,r)=>{m=e,r.isPerspectiveCamera&&y.setFromMatrixPosition(r.matrixWorld).distanceToSquared(t.position)<qP&&(g=r)};let b=()=>{m.getDrawingBufferSize(_);let t=Math.max(GP,Math.min(WP,Math.ceil(_.x/UP))),r=Math.max(GP,Math.round(t*_.y/Math.max(1,_.x)));(n.width!==t||n.height!==r)&&(n.setSize(t,r),i.setSize(t,r)),e.uCloudTexel.value.set(1/t,1/r)},x=()=>{g.updateMatrixWorld(),a.uInvProj.value.copy(g.projectionMatrixInverse),a.uCamWorld.value.copy(g.matrixWorld),v.extractRotation(g.matrixWorldInverse.copy(g.matrixWorld).invert()),e.uCloudVP.value.multiplyMatrices(g.projectionMatrix,v);let t=g.projectionMatrix.elements;p.material.uniforms.uNdcZ.value=(t[10]*-100+t[14])/KP};return{overlay:p,render:()=>{if(!m||!g)return;b(),x();let t=m.getRenderTarget(),r=m.autoClear;m.autoClear=!1,m.setRenderTarget(n),m.render(u,f),m.setRenderTarget(i),m.render(d,f),m.setRenderTarget(t),m.autoClear=r,e.uHasClouds.value=1}}}var rF=`
      uniform vec3 uSunDir, uSunColor, uHorizon, uFogColor, uLowColor;
      uniform vec3 uCloudSun, uCloudAmbHi, uCamPos, uFarGround, uMistColor;
      uniform float uSunAz, uCirrus, uStorm, uStarVis, uHasClouds, uOverlayOn, uAltMix, uDip, uFogDensity, uMistAmt;
      uniform vec2 uWindC, uCloudTexel;
      uniform mat4 uCloudVP;
      uniform sampler2D uRayLut, uMieLut, uRayLutHi, uMieLutHi, uNoise2D, uCloudTex;
      varying vec3 vRayDir;
${tp}

      const float PI = 3.14159265;
      const float EARTH_R = 6360000.0;
      const float DIP_LO = ${G(Xe).toFixed(6)};
      const float DIP_HI = ${G(_t).toFixed(6)};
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

      ${HP}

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
          float hg0 = max(uCamPos.y - ${dt.toFixed(1)}, 1.0);
          float disc = max(d.y * d.y - 2.0 * hg0 / EARTH_R, 0.0);
          float tg = EARTH_R * (-d.y - sqrt(disc));
          float gf = aerialHaze(tg, uCamPos.y, ${dt.toFixed(1)}, uFogDensity, HAZE_MAX);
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
`;function iF(e,t=192){let n=e?.meta?.outerHalfSpan;if(!n||typeof e.sampleRawDEM!=`function`)return null;let r=new Uint16Array(t*t);for(let i=0;i<t;i++){let a=-n+2*n*(i+.5)/t;for(let o=0;o<t;o++){let s=-n+2*n*(o+.5)/t;r[i*t+o]=Te.toHalfFloat(e.sampleRawDEM(s,a).elev)}}let i=new Oe(r,t,t,oe,Qe);return i.minFilter=i.magFilter=W,i.wrapS=i.wrapT=V,i.unpackAlignment=2,i.needsUpdate=!0,{tex:i,span:n}}function aF(e,t){let n=FP(7999973),r=new Float32Array(4096);for(let e=0;e<r.length;e++)r[e]=n();let i=e=>e*e*(3-2*e),a=e=>(e%64+64)%64,o=(e,t)=>{let n=Math.floor(e),o=Math.floor(t),s=i(e-n),c=i(t-o),l=(e,t)=>r[a(t)*64+a(e)];return(l(n,o)*(1-s)+l(n+1,o)*s)*(1-c)+(l(n,o+1)*(1-s)+l(n+1,o+1)*s)*c},s=(e,t)=>{let n=0,r=.56,i=e,a=t;for(let e=0;e<4;e++){n+=(1-Math.abs(2*o(i,a)-1))*r,r*=.5;let e=i*1.62-a*1.18+3.1;a=i*1.18+a*1.62-1.7,i=e}return n},c=Nt.smoothstep,l=25921,u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l),p=new Float32Array(l);for(let n=0,r=0;n<=160;n++){let i=-4e4+n*500;for(let n=0;n<=160;n++,r++){let a=-4e4+n*500,l=Math.max(Math.abs(a)-t,Math.abs(i)-t,0),d=e.sampleRawDEM(Math.max(-t+1,Math.min(t-1,a)),Math.max(-t+1,Math.min(t-1,i))).elev,m=c(i+.46*a+3e3,-6e3,4e3),h=c(-i,3e4,4e4)*350,g=d+(1650+o(a/5200,i/5200)*130+h+m*(1350+2050*s(a/9e3,i/9e3))-d)*c(l,0,7e3),_=0;if(a<-23e3){let e=-17800-.18*(a+23800),t=-22700+.42*(a+23800);_=c(Math.min(i-t,e-i),-300,500),g+=(dt-g)*_}p[r]=g-(l<1?25:0),f[r]=_*c(l,0,9e3),u[r*3]=a,u[r*3+1]=p[r],u[r*3+2]=i}}let m=(e,t)=>p[Math.max(0,Math.min(160,t))*161+Math.max(0,Math.min(160,e))];for(let e=0,t=0;e<=160;e++)for(let n=0;n<=160;n++,t++){let r=(m(n+1,e)-m(n-1,e))/1e3,i=(m(n,e+1)-m(n,e-1))/1e3,a=1/Math.sqrt(r*r+i*i+1);d[t*3]=-r*a,d[t*3+1]=a,d[t*3+2]=-i*a}let h=t-350,g=[];for(let e=0;e<160;e++)for(let t=0;t<160;t++){let n=-4e4+t*500,r=-4e4+e*500;if(n>=-h&&n+500<=h&&r>=-h&&r+500<=h)continue;let i=e*161+t,a=i+1,o=i+160+1,s=o+1;g.push(i,o,a,a,o,s)}let _=new B;_.setAttribute(`position`,new F(u,3)),_.setAttribute(`normal`,new F(d,3)),_.setAttribute(`aLake`,new F(f,1)),_.setIndex(new F(new Uint16Array(g),1));let v={uSunDir:{value:new z(.4,.5,.5)},uSunColor:{value:new H(1,1,1)},uShadow:{value:new H(.3,.45,.75)},uBounce:{value:new H(.4,.5,.7)},uFog:{value:new H(.42,.57,.7)},uZenith:{value:new H(.03,.06,.15)},uCamPos:{value:new z},uSunI:{value:2},uFill:{value:.6},uFogD:{value:46e-6},uAlt:{value:1900},uDens:{value:.4},uTwilight:{value:0},uStorm:{value:0}},y=new le({uniforms:v,vertexShader:`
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
    `}),b=new Le(_,y);return b.frustumCulled=!1,{mesh:b,uniforms:v}}var oF=52e3,sF=24e3,cF=4500,lF=6e3,uF=`
  varying vec3 vLayerPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vLayerPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,dF=`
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
`,fF=e=>e-Math.floor(e);function pF(e,t){let n={uSunDir:{value:new z(0,1,0)},uSunColor:{value:new H},uShadowColor:{value:new H},uFogColor:{value:new H},uCamPos:{value:new z},uDensity:{value:0},uTwilight:{value:0},uAlt:{value:0},uLandmarks:{value:+!!K.localLandmarks},uSpan:{value:e?e.span:sF},uHeightTex:{value:e?e.tex:null},uNoise2D:{value:t},uWindA:{value:new ke},uWindB:{value:new ke}},r=new le({...PS,side:2,uniforms:n,vertexShader:uF,fragmentShader:dF}),i=new h(oF,oF);i.rotateX(-Math.PI/2);let a=new Le(i,r);return a.renderOrder=2,a.visible=!!e,{mesh:a,update:(e,t,i,o,s)=>{a.position.y=t.valleyCloudAlt,n.uSunDir.value.copy(i),n.uSunColor.value.copy(t.sunColor),n.uShadowColor.value.copy(t.shadowSkyColor),n.uFogColor.value.copy(t.fogColor);let c=1-Nt.smoothstep(e.y,cF,lF);n.uDensity.value=t.valleyCloudDensity*c,r.visible=c>.001,n.uAlt.value=t.valleyCloudAlt,n.uTwilight.value=o,n.uCamPos.value.copy(e),n.uWindA.value.set(fF(s*26e-5),fF(s*11e-5)),n.uWindB.value.set(fF(s*-47e-5),fF(s*19e-5))}}}var mF=42e3,hF=[48,32],gF=50,_F=64,vF=24e3,yF=3e3,bF=[.3,.4,.6],xF={alpenglow:1,morning:.18},SF=`
  varying vec3 vRayDir;
  void main() {
    vRayDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,CF=new H,wF=new H,TF=e=>e-Math.floor(e);function EF(){let e=new Oe(new Uint16Array(16384),_F,_F,r,Qe);return e.minFilter=e.magFilter=W,e.wrapS=e.wrapT=V,e}function DF(e,t,n,r){let i=e=>({value:e}),a={uRayLut:i(r.ray),uMieLut:i(r.mie),uRayLutHi:i(r.rayHigh),uMieLutHi:i(r.mieHigh),uNoise2D:i(t),uNoise3D:i(n),uHeightTex:i(e?e.tex:null),uHasHeight:i(+!!e),uSpan:i(e?e.span:vF),uCloudTex:i(null),uCloudVP:i(new Ht),uCloudTexel:i(new ke(1/640,1/480)),uSunDir:i(new z(0,1,0)),uCamPos:i(new z)};for(let e of[`uSunColor`,`uHorizon`,`uFogColor`,`uLowColor`,`uCloudSun`,`uCloudAmbHi`,`uCloudAmbLo`,`uFarGround`,`uMistColor`])a[e]=i(new H);for(let e of[`uWindA`,`uWindB`,`uWindC`])a[e]=i(new ke);for(let e of[`uSunAz`,`uCloudCov`,`uCirrus`,`uStorm`,`uStarVis`,`uCuBase`,`uCuTop`,`uDeckBase`,`uDeckTop`,`uDeckCov`,`uAltMix`,`uDip`,`uFogDensity`,`uMistAmt`,`uHasClouds`,`uOverlayOn`])a[e]=i(0);return a}function OF(e,t,n,r,i,a){e.uSunDir.value.copy(r),e.uSunAz.value=Math.atan2(r.x,-r.z),e.uSunColor.value.copy(n.sunColor),e.uHorizon.value.copy(n.skyHorizon),e.uFogColor.value.copy(n.fogColor),e.uCamPos.value.copy(t),e.uStorm.value=i,e.uCloudCov.value=i?.8:.3+n.cloudCoverage*.62,e.uCirrus.value=n.cirrusAmount,e.uStarVis.value=n.starVisibility,e.uCuBase.value=n.cloudBase,e.uCuTop.value=n.cloudTop,e.uDeckBase.value=n.deckBase,e.uDeckTop.value=n.deckTop,e.uDeckCov.value=n.deckCoverage,e.uAltMix.value=Nt.smoothstep(t.y,yF,_t),e.uDip.value=G(t.y),e.uFogDensity.value=n.fogDensity,e.uWindA.value.set(TF(a*31e-5),TF(a*12e-5)),e.uWindB.value.set(TF(a*53e-5),TF(a*-21e-5)),e.uWindC.value.set(TF(a*17e-5),TF(a*6e-5))}function kF(e,t,n,r,i){let a=t.sunColor,o=CF.copy(t.shadowSkyColor).multiplyScalar(1.15).lerp(wF.setRGB(.94*(.55+.45*a.r),.96*(.55+.45*a.g),.99*(.55+.45*a.b)),.62);e.uLowColor.value.copy(t.fogColor).lerp(o,.55*t.valleyCloudDensity+.3),e.uMistColor.value.copy(o),e.uMistAmt.value=Math.min(.9,t.valleyCloudDensity*.82*(1-.44*i)),e.uFarGround.value.copy(a).multiplyScalar(t.sunIntensity*Math.max(0,n.y)*(r?.45:1)).add(wF.copy(t.shadowSkyColor).multiplyScalar(t.shadowFillStrength*.85)).multiplyScalar(.92)}function AF(e,t,n){let r=Nt.smoothstep(t.elDeg,-5,1);if(e.uCloudSun.value.copy(t.sunColor).multiplyScalar(t.sunIntensity*(n?.16:.98)*r),n){e.uCloudAmbHi.value.copy(t.skyHorizon).multiplyScalar(1.02),e.uCloudAmbLo.value.copy(t.skyHorizon).multiplyScalar(.6);return}let i=t.atmo?t.atmo.ambient:bF;e.uCloudAmbHi.value.setRGB(i[0],i[1],i[2]).multiplyScalar(1.35).lerp(t.skyHorizon,.34),e.uCloudAmbLo.value.copy(e.uCloudAmbHi.value).multiplyScalar(.62).lerp(t.groundBounceColor,.26)}function jF(e,t,n,r,i,a){let o=e.uniforms;e.mesh.position.y=-n.valleyCloudAlt,o.uSunDir.value.copy(r),o.uSunColor.value.copy(n.sunColor),o.uShadow.value.copy(n.shadowSkyColor),o.uBounce.value.copy(n.groundBounceColor),o.uFog.value.copy(n.fogColor),o.uZenith.value.copy(n.skyZenith),o.uCamPos.value.copy(t),o.uSunI.value=n.sunIntensity,o.uFill.value=n.shadowFillStrength,o.uFogD.value=n.fogDensity,o.uAlt.value=n.valleyCloudAlt,o.uDens.value=n.valleyCloudDensity,o.uTwilight.value=a,o.uStorm.value=i}function MF(e=null){let t={ray:EF(),mie:EF(),rayHigh:EF(),mieHigh:EF()},n=BP(),r=iF(e),i=DF(r,n,zP(),t),a=new Le(new _e(mF,hF[0],hF[1]),new le({side:1,depthWrite:!1,depthTest:!0,uniforms:i,vertexShader:SF,fragmentShader:rF}));a.frustumCulled=!1,a.renderOrder=gF;let o=nF(i,a),s=pF(r,n),c=r&&(K.localLandmarks||!e.far)?aF(e,r.span):null;c&&s.mesh.add(c.mesh);let l=null,u=e=>{if(e&&e!==l){t.ray.image.data=e.rayData,t.mie.image.data=e.mieData,t.rayHigh.image.data=e.rayDataHi,t.mieHigh.image.data=e.mieDataHi;for(let e of Object.values(t))e.needsUpdate=!0;l=e}};return{skyMesh:a,valleyCloudMesh:s.mesh,update(e,t,n,r){a.position.copy(e),u(t.atmo);let l=+(t.id===`storm`),d=xF[t.id]??0;OF(i,e,t,n,l,r),o.overlay.visible=e.y>Math.min(i.uDeckBase.value,i.uCuBase.value),i.uOverlayOn.value=+!!o.overlay.visible,kF(i,t,n,l,d),AF(i,t,l),s.update(e,t,n,d,r),c&&jF(c,e,t,n,l,d),o.render()}}}var NF=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,PF=.00145,FF=.0018,IF=1.45,LF=3,RF=`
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

    float feather = max(uRadius * 0.48, ${PF});
    float trench = (1.0 - smoothstep(max(0.0, uRadius - feather * 0.75), uRadius + feather, dist)) * uDepth;

    float bermWidth = max(uRadius * 0.72, ${FF});
    float bermT = (dist - (uRadius + feather * ${IF})) / bermWidth;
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
`,zF=`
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
`,BF=`
  uniform sampler2D uPrev;
  varying vec2 vUv;
  void main() { gl_FragColor = texture2D(uPrev, vUv); }
`;function VF(e,t,n){let r=new le({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:NF,fragmentShader:e}),i=new Le(n,r);i.frustumCulled=!1;let a=new ee;return a.add(i),{scene:a,uniforms:t}}function HF(e){let t=Math.max(e*.48,PF),n=Math.max(e*.72,FF);return e+t*IF+n*LF}function UF(){let e=new h(2,2);return{stamp:VF(RF,{uPrev:{value:null},uSegA0:{value:new ke},uSegA1:{value:new ke},uSegB0:{value:new ke},uSegB1:{value:new ke},uTwin:{value:0},uRadius:{value:.002},uDepth:{value:.85},uBerm:{value:.72},uGlint:{value:.65},uBermSkew:{value:0}},e),scroll:VF(zF,{uPrev:{value:null},uShift:{value:new ke},uFade:{value:0}},e),copy:VF(BF,{uPrev:{value:null}},e),camera:new me(-1,1,1,-1,0,1)}}var WF=7,GF=48,KF=.36,qF=.42,JF=1.4,YF=.5,XF=1e-5,ZF=.02,QF={minFilter:W,magFilter:W,format:r,type:De,depthBuffer:!1,stencilBuffer:!1},$F=class{constructor(e,t,n){this.span=e,this.res=t,this.recenterM=n,this.originX=0,this.originZ=0,this.front=new We(t,t,QF),this.back=new We(t,t,QF)}clear(e,t,n){this.originX=t,this.originZ=n;for(let t of[this.front,this.back])t.scissorTest=!1,e.setRenderTarget(t),e.clear(!0,!1,!1)}toUv(e,t,n){return n.set((e-this.originX)/this.span+.5,(t-this.originZ)/this.span+.5)}follow(e,t,n,r,i){let a=n-this.originX,o=r-this.originZ,s=i>XF;if(Math.hypot(a,o)<this.recenterM&&!s)return;let c=this.span/this.res,l=Math.round(a/c)*c,u=Math.round(o/c)*c;if(l===0&&u===0&&!s)return;this.originX+=l,this.originZ+=u;let{scene:d,uniforms:f}=t.scroll;f.uPrev.value=this.front.texture,f.uShift.value.set(l/this.span,u/this.span),f.uFade.value=i,this.back.scissorTest=!1,e.setRenderTarget(this.back),e.render(d,t.camera),[this.front,this.back]=[this.back,this.front]}stamp(e,t,n,r){let i=this.pixelBox(n,HF(r));if(!i)return;let{stamp:a,copy:o,camera:s}=t;a.uniforms.uPrev.value=this.front.texture,this.back.scissor.set(i.x,i.y,i.w,i.h),this.back.scissorTest=!0,e.setRenderTarget(this.back),e.render(a.scene,s),o.uniforms.uPrev.value=this.back.texture,this.front.scissor.set(i.x,i.y,i.w,i.h),this.front.scissorTest=!0,e.setRenderTarget(this.front),e.render(o.scene,s),this.front.scissorTest=!1,this.back.scissorTest=!1}pixelBox(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t of e)n=Math.min(n,t.x),i=Math.max(i,t.x),r=Math.min(r,t.y),a=Math.max(a,t.y);let o=Math.max(0,Math.floor((n-t)*this.res)-1),s=Math.max(0,Math.floor((r-t)*this.res)-1),c=Math.min(this.res,Math.ceil((i+t)*this.res)+1),l=Math.min(this.res,Math.ceil((a+t)*this.res)+1);return c<=o||l<=s?null:{x:o,y:s,w:c-o,h:l-s}}},eI=class{constructor(e,t=64,n=1536,r=360,i=1024){this.renderer=e,this.worldSpan=t,this.res=n,this.macroSpan=r,this.macroRes=i,this.initialized=!1,this.near=new $F(t,n,WF),this.macro=new $F(r,i,GF),this.passes=UF()}get texture(){return this.near.front.texture}get macroTexture(){return this.macro.front.texture}get originX(){return this.near.originX}get originZ(){return this.near.originZ}get macroOriginX(){return this.macro.originX}get macroOriginZ(){return this.macro.originZ}reset(e,t){this.initialized=!0;let n=this.renderer.getRenderTarget();this.renderer.setClearColor(0,0),this.near.clear(this.renderer,e,t),this.macro.clear(this.renderer,e,t),this.renderer.setRenderTarget(n)}recenterIfNeeded(e,t,n=0){if(!this.initialized){this.reset(e,t);return}let r=this.renderer.getRenderTarget();this.near.follow(this.renderer,this.passes,e,t,n),this.macro.follow(this.renderer,this.passes,e,t,n*YF),this.renderer.setRenderTarget(r)}stampTwinSkis(e,t,n,r,i,a,o,s=.65,c=0){if(!this.initialized)return;let l=Math.max(i*JF,KF);this.drawStamp(this.near,[e,t,n,r],i,a,o,s,c),this.drawStamp(this.macro,[e,t,n,r],l,a,o*.92,s*.85,c)}stampPoleDimple(e,t,n=.14,r=.58){this.initialized&&this.stampCapsule(e,t,e+ZF,t+ZF,n,r,r*.72,.25,0,!1)}stampCapsule(e,t,n,r,i,a,o,s=.6,c=0,l=!0){if(!this.initialized)return;let u=[[e,t],[n,r]];if(this.drawStamp(this.near,u,i,a,o,s,c),l){let e=Math.max(i,qF);this.drawStamp(this.macro,u,e,a,o*.85,s,c)}}drawStamp(e,t,n,r,i,a,o){let s=this.passes.stamp.uniforms,c=[s.uSegA0.value,s.uSegA1.value,s.uSegB0.value,s.uSegB1.value];t.forEach((t,n)=>e.toUv(t[0],t[1],c[n])),s.uTwin.value=+(t.length===4);let l=n/e.span;s.uRadius.value=Math.max(l,5e-4),s.uDepth.value=r,s.uBerm.value=i,s.uGlint.value=a,s.uBermSkew.value=o;let u=this.renderer.getRenderTarget();e.stamp(this.renderer,this.passes,c.slice(0,t.length),s.uRadius.value),this.renderer.setRenderTarget(u)}},tI=150,nI=24,rI=.2,iI=5,aI=3,oI=6,sI=10,cI=.08,lI=45,uI=8,dI=6,fI=22,pI=7,mI={novice:`Зелёная`,easy:`Синяя`,intermediate:`Красная`,advanced:`Чёрная`,freeride:`Фрирайд`},hI=`Лесная тропа`;function gI(e){let t=new Float32Array(e.length);for(let n=1;n<e.length;n++)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return{points:e,arcs:t,length:t[t.length-1]}}function _I(e,t){let{points:n,arcs:r}=e,i=Math.max(0,Math.min(e.length,t)),a=0;for(;a<r.length-2&&r[a+1]<i;)a++;let o=Math.max(1e-6,r[a+1]-r[a]),s=(i-r[a])/o;return{x:n[a][0]+(n[a+1][0]-n[a][0])*s,z:n[a][1]+(n[a+1][1]-n[a][1])*s}}function vI(e,t,n){let r=_I(e,t),i=_I(e,t-pI),a=_I(e,t+pI),o=a.x-i.x,s=a.z-i.z,c=Math.max(1e-6,Math.hypot(o,s));return{x:r.x,z:r.z,tx:o/c,tz:s/c,half:n,arc:t}}function yI(e){let t=jr?jr[String(e.id)]:void 0;return t?Math.max(uI,t/2+dI):fI}function bI(e,t){let n=Math.min(nI,e.length*rI),r=e.length-Math.min(sI,e.length*cI),i=Math.max(1,Math.round((r-n)/lI)),a=[];for(let o=0;o<=i;o++)a.push(vI(e,n+(r-n)*o/i,t));return a}function xI(e,t){let n=_I(e,t),r=_I(e,t+pI);return{x:n.x,z:n.z,yaw:Math.atan2(r.x-n.x,-(r.z-n.z))}}function SI(e,t){let n=e.gates[0].arc-oI;for(let r=iI;r<=n;r+=aI){let n=xI(e.axis,r);if(t(n.x,n.z))return n}return e.spawn}function CI(e,t){return e.name?e.name:t?hI:mI[e.difficulty]||`Трасса`}function wI(e){let t=new Map;for(let n of e)t.has(n.label)||t.set(n.label,[]),t.get(n.label).push(n);for(let[e,n]of t)n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id),n.forEach((t,r)=>{t.name=n.length>1?`${e} ${r+1}`:e})}function TI(e,t=0){let n=[];for(let r of e.pistes){let e=gI(r.points);if(!r.name&&e.length<tI||t&&r.points[0][2]-r.points[r.points.length-1][2]<t)continue;let i=Mr(r),a=yI(r);n.push({id:r.id,piste:r,label:CI(r,i),name:``,difficulty:r.difficulty,secret:i,length:e.length,drop:r.points[0][2]-r.points[r.points.length-1][2],topElev:r.points[0][2],axis:e,half:a,gates:bI(e,a),spawn:xI(e,Math.min(iI,e.length*.04))})}return wI(n),n.sort((e,t)=>t.topElev-e.topElev||e.id-t.id)}function EI(e,t,n){let{points:r}=e.axis,i=1/0;for(let e=0;e+1<r.length;e++){let[a,o]=r[e],s=r[e+1][0]-a,c=r[e+1][1]-o,l=Math.max(0,Math.min(1,((t-a)*s+(n-o)*c)/Math.max(1e-6,s*s+c*c))),u=(t-a-s*l)**2+(n-o-c*l)**2;u<i&&(i=u)}return Math.sqrt(i)}var DI=3e3,OI=1,kI=20,AI=10,jI=25,MI=256,NI=90,PI=2,FI=20,II=1e3,LI=2e4,RI=Math.PI*2,zI=(e,t,n)=>Math.min(n,Math.max(t,e)),BI=e=>e<<1^e>>31,VI=e=>e>>>1^-(e&1);function HI(e){let t=new Uint8Array(e),n=0;return{varint(e){let r=e>>>0;for(;r>127;)t[n++]=r&127|128,r>>>=7;t[n++]=r},signed(e){this.varint(BI(e))},done:()=>t.slice(0,n)}}function UI(e){let t=0;return{varint(){let n=0;for(let r=0;r<35;r+=7){if(t>=e.length)throw RangeError(`ghost: truncated`);let i=e[t++];if(n|=(i&127)<<r,i<128)return n>>>0}throw RangeError(`ghost: bad number`)},signed(){return VI(this.varint())},atEnd:()=>t===e.length,get offset(){return t}}}var WI=e=>((e+MI/2)%MI+MI)%MI-MI/2;function GI(e){let t=HI(32+e.count*5*5);t.varint(OI),t.varint(e.hz),t.varint(Math.round(zI(e.leadMs,0,II))),t.varint(e.count);let n=0,r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<e.count;l++){let u=l*5,d=Math.round(e.data[u]*kI),f=Math.round(e.data[u+1]*kI),p=Math.round(zI(e.data[u+2],0,jI)*AI),m=Math.round(e.data[u+3]/RI*MI),h=Math.round(zI(e.data[u+4],-90,NI));t.signed(d-n-i),t.signed(f-r-a),t.signed(p-o),t.signed(WI(m-s)),t.signed(h-c),i=d-n,a=f-r,n=d,r=f,o=p,s=m,c=h}return t.done()}function KI(e){if(!e||e.length>24e3)return null;try{let t=UI(e);if(t.varint()!==OI)return null;let n=t.varint(),r=t.varint(),i=t.varint();if(n<PI||n>FI||r>II||i<2||i>3e3)return null;let a=new Float32Array(i*5),o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let e=0;e<i;e++){c+=t.signed(),l+=t.signed(),o+=c,s+=l,u+=t.signed(),d+=t.signed(),f+=t.signed();let n=e*5;if(a[n]=o/kI,a[n+1]=s/kI,a[n+2]=u/AI,a[n+3]=d/MI*RI,a[n+4]=f,Math.abs(a[n])>LI||Math.abs(a[n+1])>LI||a[n+2]<0||a[n+2]>jI||Math.abs(f)>NI)return null}return t.atEnd()?{hz:n,leadMs:r,count:i,data:a}:null}catch{return null}}function qI(e,t){let n=Math.max(1,Math.round(e.hz/t));if(n===1)return e;let r=Math.ceil((e.count-1)/n)+1,i=new Float32Array(r*5);for(let t=0;t<r;t++){let r=Math.min(e.count-1,t*n)*5;i.set(e.data.subarray(r,r+5),t*5)}return{hz:e.hz/n,leadMs:e.leadMs,count:r,data:i}}function JI(e){let t=``;for(let n=0;n<e.length;n+=4096)t+=String.fromCharCode(...e.subarray(n,n+4096));return btoa(t).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replace(/=+$/,``)}function YI(e){if(typeof e!=`string`||!/^[A-Za-z0-9_-]*$/.test(e))return null;try{let t=atob(e.replaceAll(`-`,`+`).replaceAll(`_`,`/`)),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}catch{return null}}var XI=`#vyzov=`,ZI=1,QI=12e3,$I=8e3,eL=[5,3],tL=32,nL=1e3,rL=36e5,iL=30,aL=1,oL=[`ski`,`board`],sL={ski:Lt,board:Ne};function cL(e,t,n,r,i){let a=HI(tL);a.varint(ZI),a.varint(e.id),a.varint(oL.indexOf(t)),a.varint(Math.max(0,sL[t].findIndex(e=>e.id===n))),a.varint(r);let o=a.done(),s=GI(i),c=new Uint8Array(o.length+s.length);return c.set(o),c.set(s,o.length),JI(c)}function lL(e,t,n,r,i){for(let a of eL){let o=cL(e,t,n,r,qI(i,a));if(o.length<=$I)return`${XI.slice(1)}${o}`}return null}function uL(e,t,n){let r=(e.count-1)/e.hz+e.leadMs/1e3;if(Math.abs(r-n/1e3)>aL+1/e.hz)return!1;let i=t.half+iL;for(let n=0;n<e.count;n++){let r=n*5;if(EI(t,e.data[r],e.data[r+1])>i)return!1}return!0}function dL(e,t){if(typeof e!=`string`||!e.startsWith(`#vyzov=`))return null;let n=e.slice(7);if(!n||n.length>QI)return null;let r=YI(n);if(!r)return null;try{let e=UI(r);if(e.varint()!==ZI)return null;let n=t.get(e.varint()),i=oL[e.varint()];if(!n||!i)return null;let a=sL[i][e.varint()],o=e.varint();if(!a||o<nL||o>rL)return null;let s=KI(r.subarray(e.offset));return!s||!uL(s,n,o)?null:{course:n,discipline:i,modelId:a.id,ms:o,ghost:s}}catch{return null}}function fL(e,t){return(e?.courses||[]).map(e=>({id:e.id,name:e.name,difficulty:e.difficulty,authored:!0,points:e.points.map(([e,n])=>[e,n,t.sampleHeight(e,n)])}))}function pL(e,t){return TI({pistes:fL(e,t)},0)}var mL=4,hL=2.5,gL=.045,_L=.8,vL=.55,yL=1.5,bL=new H(`#1fae9f`),xL=new H(`#e0432b`);function SL(){let e=new N(gL,gL,hL,6).toNonIndexed();e.translate(0,hL/2,0);let t=new D(_L,vL,.02).toNonIndexed();t.translate(_L/2,hL-vL/2,0);for(let n of[e,t])n.deleteAttribute(`uv`);let n=ec([e,t]);return e.dispose(),t.dispose(),n}function CL(e){let t=i(new zt({color:16777215})),n=new ct(SL(),t,mL);n.name=`course_gates`,n.frustumCulled=!1,n.visible=!1,n.count=0,n.setColorAt(0,bL);let r=new Ht,a=new z,o=new at,s=new z(1,1,1),c=new z(0,1,0),l=null,u=0,d=(t,i,l)=>{let d=Math.max(1,t.half-yL),f=t.x-t.tz*i*d,p=t.z+t.tx*i*d;a.set(f,e.sampleHeight(f,p)-.05,p),o.setFromAxisAngle(c,Math.atan2(-t.tz,t.tx)+(i>0?Math.PI:0)),n.setMatrixAt(u,r.compose(a,o,s)),n.setColorAt(u,l),u++},f=(e,t)=>{d(e,1,t),d(e,-1,t)};return{mesh:n,show(e){e!==l&&(l=e,u=0,e&&(f(e.gates[0],bL),f(e.gates[e.gates.length-1],xL)),n.count=u,n.visible=u>0,n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0))},hide(){n.visible=!1,l=null}}}var wL=new H(.32,.95,.88),TL=.82,EL=1.6,DL=5,OL=.55,kL=.9,AL=Math.PI/180,jL=new z(0,1,0);function ML(e,t,n,r,i,a,o){let c=new z(e,t,n),l=new z(r,i,a).clone().sub(c),u=new s(o,l.length(),2,7);return u.applyQuaternion(new at().setFromUnitVectors(jL,l.clone().normalize())),u.translate((e+r)/2,(t+i)/2,(n+a)/2),u}function NL(e,t,n){let r=new D(e,.035,t);return r.translate(n,.03,-.06),r}function PL(e){return[e(1),e(-1)]}function FL(){let e=new _e(.135,10,8);return e.translate(0,1.58,-.13),[e,ML(0,.96,.02,0,1.36,-.08,.17),...PL(e=>ML(e*.14,.09,.02,e*.14,.52,-.14,.075)),...PL(e=>ML(e*.14,.52,-.14,e*.11,.94,.03,.095)),...PL(e=>ML(e*.26,1.34,-.07,e*.34,1.06,-.2,.06)),...PL(e=>ML(e*.34,1.06,-.2,e*.31,.98,-.46,.05))]}function IL(e){let t=e?[NL(.27,1.56,0)]:[NL(.09,1.72,.14),NL(.09,1.72,-.14),...PL(e=>ML(e*.31,.98,-.46,e*.36,.06,-.3,.012))],n=[...FL(),...t].map(e=>e.index?e.toNonIndexed():e);for(let e of n)e.deleteAttribute(`uv`);let r=ec(n);return n.forEach(e=>e.dispose()),r}function LL(){return new le({...PS,uniforms:{uColor:{value:wL},uOpacity:{value:TL}},vertexShader:`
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
      }`})}function RL(e){let t=new xt;t.name=`ghost_rider`,t.visible=!1,t.rotation.order=`YXZ`;let n={ski:IL(!1),board:IL(!0)},r=LL(),i=new zt({colorWrite:!1}),a=new Le(n.ski,i),o=new Le(n.ski,r);return a.renderOrder=20,o.renderOrder=21,a.frustumCulled=!1,o.frustumCulled=!1,t.add(a,o),{group:t,get visible(){return t.visible},hide(){t.visible=!1},show(i,s,c){let l=n[s]||n.ski;o.geometry!==l&&(o.geometry=l,a.geometry=l);let u=e.sampleHeight(i.x,i.z),d=Math.sin(i.yaw)*kL,f=-Math.cos(i.yaw)*kL,p=e.sampleHeight(i.x+d,i.z+f),m=e.sampleHeight(i.x-d,i.z-f);t.position.set(i.x,u+i.height,i.z),t.rotation.set(Math.atan2(p-m,kL*2),-i.yaw,-i.edge*AL*OL);let h=Nt.smoothstep(t.position.distanceTo(c),EL,DL);r.uniforms.uOpacity.value=TL*h,t.visible=h>.01}}}var zL=`skisim_ghost_v1_`,BL=`skisim_ghost_index_v1`,VL=125e4,HL=(e,t)=>`${zL}${e}_${t}`;function UL(){try{let e=JSON.parse(window.localStorage?.getItem(BL)||`{}`);return e&&typeof e==`object`?e:{}}catch{return{}}}function WL(){let e=UL(),t=()=>{try{window.localStorage?.setItem(BL,JSON.stringify(e))}catch{}},n=()=>Object.values(e).reduce((e,t)=>e+(t?.size||0),0),r=t=>{let n=null;for(let[r,i]of Object.entries(e))r!==t&&(!n||i.at<e[n].at)&&(n=r);if(!n)return!1;try{window.localStorage?.removeItem(n)}catch{}return delete e[n],!0};return{save(i,a,o){let s=HL(i,a),c=JI(GI(o));for(delete e[s];n()+c.length>VL&&r(s););for(;;)try{window.localStorage?.setItem(s,c);break}catch{if(!r(s))return t(),0}return e[s]={size:c.length,at:Date.now()},t(),c.length},load(e,t){try{let n=window.localStorage?.getItem(HL(e,t));return n?KI(YI(n)):null}catch{return null}},size:(t,n)=>e[HL(t,n)]?.size??0,usedChars:n}}function GL(){let e=DI,t=new Float32Array(e*5),n=new Float64Array(e),r=0;return{get total(){return r},push(i,a,o,s,c,l){let u=r%e,d=u*5;t[d]=a,t[d+1]=o,t[d+2]=s,t[d+3]=c,t[d+4]=l,n[u]=i,r++},cut(i,a){let o=r-i;if(o<2||o>e)return null;let s=new Float32Array(o*5);for(let n=0;n<o;n++){let r=(i+n)%e*5;s.set(t.subarray(r,r+5),n*5)}return{hz:15,leadMs:Math.max(0,(n[i%e]-a)*1e3),count:o,data:s}}}}function KL(e,t,n){let r=Math.max(0,Math.min(e.count-1,(t-e.leadMs/1e3)*e.hz)),i=Math.min(e.count-2,Math.floor(r)),a=r-i,o=i*5,s=o+5,{data:c}=e;return n.x=c[o]+(c[s]-c[o])*a,n.z=c[o+1]+(c[s+1]-c[o+1])*a,n.height=c[o+2]+(c[s+2]-c[o+2])*a,n.yaw=c[o+3]+Math.atan2(Math.sin(c[s+3]-c[o+3]),Math.cos(c[s+3]-c[o+3]))*a,n.edge=c[o+4]+(c[s+4]-c[o+4])*a,n.done=r>=e.count-1,n}var qL=`skisim_progress_v1${K.storageSuffix}`,JL=1e3,YL=36e5,XL=[`ski`,`board`],ZL=e=>Number.isInteger(e)&&e>=JL&&e<=YL;function QL(){try{let e=window.localStorage?.getItem(qL);return e?JSON.parse(e):null}catch{return null}}function $L(e,t){let n={best:{},done:new Set,found:new Set};if(!e||typeof e!=`object`)return n;for(let[r,i]of Object.entries(e.best||{})){if(!t.has(Number(r))||!i||typeof i!=`object`)continue;let e={};for(let t of XL)ZL(i[t])&&(e[t]=i[t]);Object.keys(e).length&&(n.best[r]=e)}for(let r of Array.isArray(e.done)?e.done:[])t.has(r)&&n.done.add(r);for(let r of Array.isArray(e.found)?e.found:[])t.has(r)&&n.found.add(r);return n}function eR(e){let t=$L(QL(),new Set(e.map(e=>e.id))),n=()=>{try{window.localStorage?.setItem(qL,JSON.stringify({best:t.best,done:[...t.done],found:[...t.found]}))}catch{}};return{bestMs:(e,n)=>t.best[e]?.[n]??null,isDone:e=>t.done.has(e),isFound:e=>t.found.has(e),submit(e,r,i){let a=t.best[e]?.[r]??null,o=ZL(i)&&(a===null||i<a);return o&&(t.best[e]={...t.best[e],[r]:i}),t.done.add(e),t.found.add(e),n(),{previous:a,improved:o}},markFound(e){return!t.found.has(e)&&(t.found.add(e),n(),!0)},counts(){let n=e.filter(e=>!e.secret&&!e.piste?.authored),r=e.filter(e=>e.secret&&!e.piste?.authored);return{done:n.filter(e=>t.done.has(e.id)).length,total:n.length,foundSecrets:r.filter(e=>t.found.has(e.id)).length,totalSecrets:r.length}}}}function tR(e){let t=Math.round(e/10),n=Math.floor(t/6e3),r=Math.floor(t/100)%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)},${String(t%100).padStart(2,`0`)}`}function nR(e){let t=Math.round(Math.abs(e)/10),n=`${Math.floor(t/100)},${String(t%100).padStart(2,`0`)}`;return`${e<0?`−`:`+`}${n}`}var rR=8,iR=25,aR=60,oR=8,sR=`missed`,cR=`stopped`,lR=`discipline`;function uR(e,t,n,r,i){let a=(t-e.x)*e.tx+(n-e.z)*e.tz,o=(r-e.x)*e.tx+(i-e.z)*e.tz;if(!(a<0&&o>=0))return-1;let s=-a/(o-a),c=t+(r-t)*s-e.x,l=n+(i-n)*s-e.z;return Math.abs(c*-e.tz+l*e.tx)<=e.half?s:-1}function dR(e,t,n,r){let i=t.x-e.x,a=t.z-e.z,o=Math.max(0,Math.min(1,((n-e.x)*i+(r-e.z)*a)/Math.max(1e-6,i*i+a*a)));return Math.hypot(n-e.x-i*o,r-e.z-a*o)}function fR(e){let t=[],n=[],r=!1,i=0,a=0,o=0,s=(e,r)=>{let[i]=t.splice(e,1);n.push({type:`abort`,attempt:i,reason:r})},c=(e,r,c,l,u)=>{let d=t[e],{gates:f}=d.course;if(d.discipline!==u)return s(e,lR);let p=uR(f[d.next],i,a,r,c);if(p>=0)d.next++,d.lastGateT=l,d.next===f.length&&(t.splice(e,1),n.push({type:`finish`,attempt:d,seconds:o+(l-o)*p-d.t0}));else{if(d.next+1<f.length&&uR(f[d.next+1],i,a,r,c)>=0)return s(e,sR);if(dR(f[d.next-1],f[d.next],r,c)>d.course.half+iR)return s(e,`off`);if(l-d.lastGateT>aR)return s(e,cR)}},l=(r,s,c,l)=>{for(let u of e){if(t.length>=rR)return;let e=uR(u.gates[0],i,a,r,s);if(e<0||t.some(e=>e.course===u))continue;let d={course:u,discipline:l,t0:o+(c-o)*e,next:1,lastGateT:c};t.push(d),n.push({type:`start`,attempt:d})}};return{events:n,attempts:t,sample(e,n,s,u){if(r&&Math.hypot(e-i,n-a)>oR&&this.cancelAll(`off`),r){for(let r=t.length-1;r>=0;r--)c(r,e,n,s,u);l(e,n,s,u)}r=!0,i=e,a=n,o=s},cancelAll(e){for(let n=t.length-1;n>=0;n--)s(n,e);r=!1},leading(){let e=null;for(let n of t){let t=(n.next-1)/(n.course.gates.length-1),r=e?(e.next-1)/(e.course.gates.length-1):-1;(t>r||t===r&&n.course.length>e.course.length)&&(e=n)}return e}}}var pR=4,mR=8,hR=9,gR=.5,_R=70,vR=1.5,yR={[sR]:`Пропущены ворота: заезд не засчитан`,off:`Ты ушёл с трассы: заезд не засчитан`,[cR]:`Слишком долгая остановка: заезд не засчитан`,[lR]:`Снаряжение сменилось: заезд не засчитан`};function bR(e,t){let n=e.terrainData.meta.resort,r=[...n?TI(n,K.minCourseDropM):[],...pL(e.sceneDoc,e.terrainData)],i=new Map(r.map(e=>[e.id,e])),a=eR(r),o=fR(r),s=GL(),c=WL(),l=RL(e.terrainData),u={x:0,z:0,height:0,yaw:0,edge:0,done:!1},d=CL(e.terrainData);e.scene.add(l.group,d.mesh);let f=new Set,p=0,m=null,h=null,g=0,_=null,v=null,y=()=>f.forEach(e=>e()),b=()=>e.gear.discipline===`board`?`board`:`ski`,x=({attempt:t,seconds:n})=>{let r=Math.round(n*1e3),{id:i}=t.course,{previous:o,improved:l}=a.submit(i,t.discipline,r);if(l){let e=s.cut(t.tapeFrom,t.t0);e&&c.save(i,t.discipline,e)}if(m=t.course,g++,e.haptics?.finish(),_={id:i,ms:r,improved:l,previous:o},!h||e.simTime-h.at>.5||t.course.length>=h.course.length){let n=v?.course===t.course?v.ms:null;h={course:t.course,ms:r,previous:o,improved:l,versus:n,discipline:t.discipline,at:e.simTime}}y()},S=({attempt:t,reason:n})=>{o.attempts.length===0&&yR[n]&&t.next>1&&e.ui.toast(yR[n],2.6)},C=()=>{let{events:e}=o;for(let t=0;t<e.length;t++){let n=e[t];if(n.type===`finish`)x(n);else if(n.type===`abort`)S(n);else if(n.type===`start`){h=null,n.attempt.tapeFrom=s.total;let e=v?.course===n.attempt.course?v.ghost:null;n.attempt.ghost=e||c.load(n.attempt.course.id,n.attempt.discipline)}}e.length=0},w=()=>{for(let t of o.attempts)t.course.secret&&!a.isFound(t.course.id)&&((t.next-1)/(t.course.gates.length-1)<gR||(a.markFound(t.course.id),e.ui.toast(`Найдена тропа: ${t.course.name}`,3.2),y()))},T=()=>{v&&(Object.assign(e.gear,v.ownGear),v=null,t(),window.location.hash.startsWith(`#vyzov=`)&&window.history.replaceState(null,``,window.location.pathname+window.location.search))},E=(t,n)=>{let r=e.physics.colliderGrid;r.seek(t,n);for(let e=r.next();e>=0;e=r.next()){let i=r.at(e);if(Math.hypot(t-i.x,n-i.z)<i.r+vR)return!1}return!0},D=e=>!!i.get(e)?.secret&&!a.isFound(e),O=()=>{if(!m)return null;let t=e.physics.state,n=m.gates[0];return Math.hypot(t.x-n.x,t.z-n.z)>_R?null:{course:m,best:a.bestMs(m.id,b()),versus:v?.course===m?v.ms:null}};return{courses:r,records:a,byId:i,discipline:b,subscribe:e=>f.add(e),get target(){return m},setTarget(e){v&&v.course!==e&&T(),m=e},spawnFor:e=>SI(e,E),get challenge(){return v},endChallenge:T,acceptChallenge(n){let r=dL(n,i);if(!r)return null;let{gear:a}=e;return v={...r,ownGear:{discipline:a.discipline,ski:a.ski,board:a.board}},a.discipline=r.discipline,a[r.discipline]=r.modelId,t(),v},challengeLink(t){let n=i.get(t),r=b(),o=a.bestMs(t,r),s=n&&o!==null?c.load(t,r):null;if(!s)return null;let l=lL(n,r,he(e.gear).id,o,s);return l?`${window.location.origin}${window.location.pathname}${$e}#${l}`:null},onStep(){p++;let t=e.physics.state;p%mR===0&&s.push(e.simTime,t.x,t.z,Math.max(0,t.y-t.terrainY),t.yaw,t.edgeDeg||0),p%pR||(o.sample(t.x,t.z,e.simTime,b()),o.events.length&&C(),o.attempts.length&&w())},cancelRun(){o.cancelAll(null),o.events.length=0},isSecretHidden:D,mapProgress(){return{hidden:new Set(r.filter(e=>e.secret&&!a.isFound(e.id)).map(e=>e.id)),done:new Set(r.filter(e=>a.isDone(e.id)).map(e=>e.id)),counts:a.counts()}},updateGhost(){let t=o.leading();e.started&&!e.fly.active&&!e.replay.active&&!e.liftRide&&!e.inspectView?d.show(t?t.course:m):d.hide(),!t||!t.ghost?l.hide():(KL(t.ghost,e.simTime-t.t0,u),u.done?l.hide():l.show(u,t.discipline,e.camera.position))},forgetTarget(){m=null,h=null,T()},readout(){let t=o.leading();if(!t){let t=h&&e.simTime-h.at<hR?h:null;return{active:!1,finish:t,armed:t?null:O()}}let n=a.bestMs(t.course.id,t.discipline);return{active:!0,course:t.course,ms:(e.simTime-t.t0)*1e3,progress:(t.next-1)/(t.course.gates.length-1),best:n,versus:v?.course===t.course?v.ms:null,finish:null,armed:null}},previewFinish(t,n,r){h={course:i.get(t),ms:n,previous:r,improved:r===null||n<r,versus:null,discipline:b(),at:e.simTime}},debugState(){let e=o.leading();return{attempts:o.attempts.map(e=>({id:e.course.id,next:e.next,gates:e.course.gates.length})),leading:e?e.course.id:null,target:m?m.id:null,finishCount:g,lastFinish:_,challenge:v?{id:v.course.id,ms:v.ms,discipline:v.discipline,samples:v.ghost.count}:null,ghost:{visible:l.visible,samples:e?.ghost?.count??0,atX:l.visible?+u.x.toFixed(2):null,atZ:l.visible?+u.z.toFixed(2):null,storedChars:c.usedChars(),thisCourseChars:_?c.size(_.id,b()):0},counts:a.counts()}}}}var xR=2,SR=420;function CR(e,t){let n=new Float32Array((e+1)*(e+1)*3);for(let r=0,i=0;r<=e;r++)for(let a=0;a<=e;a++)n[i++]=t(a),n[i++]=0,n[i++]=t(r);return n}function wR(e,t){let n=[],r=e+1;for(let i=0;i<e;i++)for(let a=0;a<e;a++){if(!t(a,i))continue;let e=i*r+a,o=e+r;n.push(e,o,e+1,e+1,o,o+1)}return n}function TR(e,t){let n=new B;return n.setAttribute(`position`,new F(e,3)),n.setIndex(t),n}function ER(e,t){let n=e/2,r=e/4-xR;return TR(CR(e,e=>e-n),wR(e,(e,i)=>!t||Math.abs(e-n+.5)>=r||Math.abs(i-n+.5)>=r))}function DR(e,t){let n=2*Y/e,r=J-SR-n,i=e=>-Y+(e+.5)*n,a=(e,t)=>Math.abs(i(e))>=r||Math.abs(i(t))>=r;return TR(CR(e,e=>-Y+e*n),wR(e,(e,n)=>t(a(e,n))))}function OR(e){return DR(e,e=>e)}function kR(e){return DR(e,e=>!e)}var AR=720,jR=96,MR=18e3,NR=.985,PR=7/6*6371e3,FR=22e3;function IR(e){let t=e.size,n=2*e.halfSpan/(t-1),r=e.height;return(i,a)=>{let o=Math.min(t-1.001,Math.max(0,(i+e.halfSpan)/n)),s=Math.min(t-1.001,Math.max(0,(a+e.halfSpan)/n)),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*t+c,p=f+t;return(r[f]*(1-u)+r[f+1]*u)*(1-d)+(r[p]*(1-u)+r[p+1]*u)*d}}function LR(){let e=new Uint32Array(AR*jR*6),t=0;for(let n=95;n>=0;n--)for(let r=0;r<AR;r++){let i=n*721+r,a=i+1,o=i+AR+1,s=o+1;e[t++]=i,e[t++]=a,e[t++]=o,e[t++]=o,e[t++]=a,e[t++]=s}return e}function RR(e){let t=IR(e),n=e.halfSpan*NR,r=2*e.halfSpan/(e.size-1),i=69937,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2);for(let i=0,c=0;i<=jR;i++){let l=MR*(n/MR)**+(i/jR),u=Math.max(0,l-FR)**2/(2*PR),d=Math.max(500,l*.01);for(let n=0;n<=AR;n++,c++){let i=n/AR*Math.PI*2,f=l*Math.cos(i),p=l*Math.sin(i);a.set([f,t(f,p)-u,p],c*3);let m=(t(f+d,p)-t(f-d,p))/(2*d),h=(t(f,p+d)-t(f,p-d))/(2*d),g=1/Math.sqrt(m*m+1+h*h);o.set([-m*g,g,-h*g],c*3),s.set([((f+e.halfSpan)/r+.5)/e.size,((p+e.halfSpan)/r+.5)/e.size],c*2)}}let c=new B;return c.setAttribute(`position`,new F(a,3)),c.setAttribute(`farNormal`,new F(o,3)),c.setAttribute(`farUv`,new F(s,2)),c.setIndex(new F(LR(),1)),c}var zR=`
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
`,BR=`
  precision highp float;
  uniform sampler2D uFarColor;
  uniform vec3 uCamPos, uSunDir, uSunColor, uShadowSkyColor, uFogColor, uSkyHorizon;
  uniform float uSunIntensity, uShadowFillStrength, uFogDensity, uStorm;
  varying vec2 vFarUv;
  varying vec3 vFarN;
  varying vec3 vFarPos;
${tp}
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
    float fog = aerialHaze(hazeDist, uCamPos.y, max(vFarPos.y, ${dt.toFixed(1)}), uFogDensity, 0.90);
    float sunScatter = pow(max(0.0, dot(-toCam / dist, sunDir)), 4.0) * (1.0 - uStorm * 0.9);
    col = mix(col, mix(uFogColor, mix(uFogColor, uSunColor * 1.08, 0.52), sunScatter), fog);
    col = mix(col, uSkyHorizon, smoothstep(150000.0, 232000.0, length(vFarPos.xz)));
    gl_FragColor = vec4(col, 0.55); // world mask for post-processing
  }
`;function VR(e,t){let n=new le({depthWrite:!1,depthTest:!0,uniforms:{uFarColor:{value:e.color},uCamPos:t.uCamPos,uSunDir:t.uSunDir,uSunColor:t.uSunColor,uSunIntensity:t.uSunIntensity,uShadowSkyColor:t.uShadowSkyColor,uShadowFillStrength:t.uShadowFillStrength,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uSkyHorizon:t.uSkyHorizon,uStorm:t.uStorm},vertexShader:zR,fragmentShader:BR}),r=new Le(RR(e),n);return r.frustumCulled=!1,r.renderOrder=.5,r}var HR=Math.atan(Math.sqrt(bn))*180/Math.PI,UR=`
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
  float band = smoothstep(${xn.toFixed(1)}, ${Sn.toFixed(1)}, y)
    * (1.0 - smoothstep(${Cn.toFixed(1)}, ${wn.toFixed(1)}, y))
    * (1.0 - smoothstep(${(HR-1).toFixed(1)}, ${(HR+1).toFixed(1)}, slopeDeg));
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
`,WR=`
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
`,GR=`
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
`,KR=256,qR=4,JR=2,YR=3,XR=.19,ZR=5370206,QR=6/KR;function $R(e,t,n,r){for(let i=0;i<KR;i++){let a=i*r,o=0;for(let t=-2;t<=JR;t++)o+=e[a+(t+KR)%KR*n];for(let r=0;r<KR;r++)t[a+r*n]=o/5,o+=e[a+(r+JR+1)%KR*n]-e[a+(r-JR+KR)%KR*n]}}function ez(e){let t=new Float32Array(KR*KR),n=new Float32Array(KR*KR);for(let n=0;n<t.length;n++)t[n]=e();for(let e=0;e<YR;e++)$R(t,n,1,KR),$R(n,t,KR,1);let r=0;for(let e of t)r+=e;r/=t.length;let i=0;for(let e of t)i+=(e-r)**2;let a=XR/Math.sqrt(i/t.length);for(let e=0;e<t.length;e++)t[e]=Math.max(0,Math.min(1,.5+(t[e]-r)*a));return n=null,t}function tz(){let e=ZR,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),n=new Uint8Array(KR*KR*qR);for(let e=0;e<qR;e++){let r=ez(t);for(let t=0;t<r.length;t++)n[t*qR+e]=Math.round(r[t]*255)}let i=new Oe(n,KR,KR,r,De);return i.wrapS=v,i.wrapT=v,i.minFilter=Me,i.magFilter=W,i.generateMipmaps=!0,i.anisotropy=4,i.colorSpace=``,i.needsUpdate=!0,i}var nz=K.winterSnowM?`c.rockEvidence = max(c.rockEvidence, 0.0) * smoothstep(${K.winterSnowM[0].toFixed(1)}, ${K.winterSnowM[1].toFixed(1)}, vWorldPos.y) + min(c.rockEvidence, 0.0);`:``,rz=[`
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
`,Yh,`
vec4 noise4(vec2 p) { return texture2D(uNoise, p * ${QR.toFixed(7)}); }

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
`,$h,`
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
  ${nz}
  c.rawForest = sat.g * uSatOn;
  c.forestFade = uSatOn * smoothstep(480.0, 1150.0, vDist);
  c.forest = sat.g * c.forestFade;
  c.tone = clamp(sat.b / SAT_TONE_MAX, 0.0, 1.0);
  c.water = uSatOn * smoothstep(0.92, 0.98, sat.b) * (1.0 - smoothstep(0.10, 0.30, sat.r));
  c.grass = c.reach * smoothstep(0.24, 0.62, c.tone) * (1.0 - smoothstep(40.0, 54.0, site.slopeDeg));
  return c;
}
`,Jh,`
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
`,GR,Uh,Wh,UR,tp,WR,`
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
`),iz=`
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
${Yh}
${Xh}
${Zh}
${Qh}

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
`,az=`
precision highp float;
uniform sampler2D uOuterDem;
uniform float uOuterSize;
uniform vec3 uCamPos;
varying vec3 vWorldPos;
varying float vDist;
${Yh}
${Xh}
${Zh}

void main() {
  vec2 wxz = position.xz;
  vWorldPos = vec3(wxz.x, fixedVertexHeight(wxz), wxz.y);
  vDist = length(vWorldPos - uCamPos);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorldPos, 1.0);
}
`,oz=64,sz=.45,cz=11,lz=1.25,uz=55,dz=48,fz=2.5,pz=30;function mz(t,n){let r=t.textures,i=e=>({value:e});return{uCoreDem:i(r.coreDem),uCoreAux1:i(r.coreAux1),uCoreAux2:i(r.coreAux2),uCoreGrad:i(r.coreGrad),uOuterDem:i(r.outerDem),uOuterFacts:i(r.outerFacts),uOuterGrad:i(r.outerGrad),uCoreSize:i(t.coreSize),uOuterSize:i(t.outerSize),uRingWindow:i(new z),uRingReach:i(new e),uCamRelative:i(0),uRockAlbedo:i(r.cliffAlbedo),uRockNormal:i(r.cliffNormal),uSnowNormal:i(r.snowNormal),uSnowCavity:i(r.snowCavity),uNoise:i(tz()),uSatCore:i(r.satCore),uSatOuter:i(r.satOuter),uSatOn:i(+!!t.hasSatellite),uForestFloor:i(Kh()),uFarOn:i(+!!t.far),uSkyHorizon:i(new H(.56,.72,.9)),uPisteTex:i(r.pisteMap),uPisteHalf:i(t.pisteHalf||1),uPisteSize:i(t.pisteSize||1),uPisteRange:i(t.meta.resort?t.meta.resort.pisteMap.sdfRange:dz),uTrackTex:i(n.texture),uTrackOrigin:i(new ke),uTrackSpan:i(n.worldSpan),uTrackRes:i(n.res),uMacroTrackTex:i(n.macroTexture),uMacroTrackOrigin:i(new ke),uMacroTrackSpan:i(n.macroSpan),uMacroTrackRes:i(n.macroRes),uAvyActive:i(0),uAvyOrigin:i(new ke),uAvyDir:i(new ke(0,1)),uAvyFront:i(0),uAvyWidth:i(26),uSunDir:i(new z(.4,.5,.5)),uSunElev:i(.52),uSunColor:i(new H),uSunIntensity:i(1),uShadowSkyColor:i(new H),uShadowFillStrength:i(.7),uGroundBounceColor:i(new H),uSSSColor:i(new H),uFogColor:i(new H),uFogDensity:i(5e-5),uValleyCloudAlt:i(1460),uValleyCloudDensity:i(.6),uCloudShadowStrength:i(.3),uSparkleIntensity:i(2),uHorizonBlend:i(new e(0,0,1,0)),uTime:i(0),uCamPos:i(new z),uStorm:i(0),uTwilight:i(0)}}function hz(e,t){let n=sz*2**e,r=new le({uniforms:{...t,uSnapCenter:{value:new ke},uCamToCenter:{value:new ke},uGridStep:{value:n},uGridHalf:{value:oz*.5},uLevel:{value:e},uChildCenter:{value:new ke},uChildHalf:{value:-1}},vertexShader:iz,fragmentShader:rz});R(r,`TERRAIN_LOW`);let i=new Le(ER(oz,e>0),r);return i.frustumCulled=!1,{mesh:i,material:r,cell:n}}function gz(e){let t=new le({defines:{TERRAIN_OUTER:1},uniforms:{...e,uChildCenter:{value:new ke},uChildHalf:{value:J-uz}},vertexShader:az,fragmentShader:rz});R(t,`TERRAIN_LOW`);let n=new Le(OR(176),t);n.frustumCulled=!1;let r=new Le(kR(176),t);return r.frustumCulled=!1,r.visible=!1,{mesh:n,plug:r}}function _z(e,t,n){e.uSunDir.value.copy(n),e.uSunElev.value=Math.asin(Nt.clamp(n.y,-1,1)),e.uSunColor.value.copy(t.sunColor),e.uSunIntensity.value=t.sunIntensity,e.uShadowSkyColor.value.copy(t.shadowSkyColor),e.uShadowFillStrength.value=t.shadowFillStrength,e.uGroundBounceColor.value.copy(t.groundBounceColor),e.uSSSColor.value.copy(t.sssColor),e.uFogColor.value.copy(t.fogColor),e.uFogDensity.value=t.fogDensity,e.uSkyHorizon.value.copy(t.skyHorizon),e.uValleyCloudAlt.value=t.valleyCloudAlt,e.uValleyCloudDensity.value=t.valleyCloudDensity,e.uCloudShadowStrength.value=t.cloudShadowStrength,e.uSparkleIntensity.value=t.sparkleIntensity,e.uHorizonBlend.value.set(...t.horizonBlend),e.uStorm.value=+(t.id===`storm`),e.uTwilight.value=t.id===`alpenglow`?1:t.id===`morning`?.18:0}function vz(e,t){e.uTrackTex.value=t.texture,e.uTrackOrigin.value.set(t.originX,t.originZ),e.uTrackSpan.value=t.worldSpan,e.uTrackRes.value=t.res,e.uMacroTrackTex.value=t.macroTexture,e.uMacroTrackOrigin.value.set(t.macroOriginX,t.macroOriginZ),e.uMacroTrackSpan.value=t.macroSpan,e.uMacroTrackRes.value=t.macroRes}function yz(e,t){!t||!t.active?e.uAvyActive.value=0:(e.uAvyActive.value=t.strength,e.uAvyOrigin.value.set(t.originX,t.originZ),e.uAvyDir.value.set(t.dirX,t.dirZ),e.uAvyFront.value=t.frontDist,e.uAvyWidth.value=t.width)}function bz(e,t,n){for(let r=0;r<e.length;r++){let i=e[r],a=i.cell*2,o=i.material.uniforms.uSnapCenter.value;if(o.set(Math.round(t.x/a)*a,Math.round(t.y/a)*a),i.material.uniforms.uCamToCenter.value.set(o.x-n.x,o.y-n.z),r===0)continue;let s=e[r-1];i.material.uniforms.uChildCenter.value.copy(s.material.uniforms.uSnapCenter.value),i.material.uniforms.uChildHalf.value=oz*.5*s.cell-s.cell*lz}}function xz(e,t,n,r){let i=t[8].cell;e.uRingWindow.value.set(n.x,n.y,(oz*.5-fz)*i),e.uCamRelative.value=+(Math.max(Math.abs(r.x),Math.abs(r.z))>6400);let a=t[t.length-1],o=a.material.uniforms.uSnapCenter.value,s=oz*.5*a.cell-pz;return e.uRingReach.value.set(o.x-s,o.y-s,o.x+s,o.y+s),Math.abs(o.x)+6400>s||Math.abs(o.y)+6400>s}function Sz(e,t){let n=mz(e,t),r=new xt,i=[];for(let e=0;e<cz;e++){let t=hz(e,n);r.add(t.mesh),i.push(t)}let a=gz(n);return r.add(a.mesh,a.plug),e.far&&r.add(VR(e.far,n)),{group:r,sharedUniforms:n,update(e,t,r,o,s,c,l=null){n.uCamPos.value.copy(e),n.uTime.value=s,_z(n,r,o),vz(n,c),yz(n,l),bz(i,t,e),a.plug.visible=xz(n,i,t,e)}}}var Cz=-22,wz=32,Tz=-.14;function Ez(e){_(e,e.lightIdx+1)}function Dz(e){Ge(e),Mt(e,e.camModeIdx+1)}function Oz(e){let{physics:t}=e;t.state.grounded&&!t.state.crashed&&t.toggleSwitch(e.simTime,!1)&&(e.audio.playPop(.45),e.ui.toast(t.state.isSwitch?`Спиной вперёд`:`Обычная стойка`,1.8))}function kz(e){e.settings.avalanches?(Ge(e),e.physics.triggerAvalanche(Cz,wz)&&e.ui.toast(`Сошла лавина: уходи вбок!`,3.2)):e.ui.toast(`Лавины выключены в настройках`,2.4)}function Az(e,t,n=!1){e.settings.avalanches=!!t,e.physics&&e.physics.setAvalanchesEnabled(e.settings.avalanches),!e.settings.avalanches&&e.particles&&e.particles.clearAvalanchePuffs(),ce(e),Ee(e.settings),n&&e.ui.toast(e.settings.avalanches?`Лавины включены`:`Лавины выключены`,2)}function jz(e){e.fly.active||e.replay.active?Ge(e):e.physics.state.crashed?e.physics.standUpHere():e.game.target?c(e,e.game.target):ue(e,e.zoneIdx)}function Mz(e){e.physics.lookYawOff=0,e.physics.lookPitchOff=Tz,e.ui.toast(`Взгляд по центру`,1.4)}function Nz(e){let t=e.audio.toggleMute();e.ui.setMuted(!t),t&&e.settings.volume<=.01&&(e.settings.volume=e.audio.volume),ce(e)}var Pz=30,Fz=8e6,Iz=[{mime:`video/mp4;codecs=avc1`,ext:`mp4`},{mime:`video/webm;codecs=vp9`,ext:`webm`},{mime:`video/webm;codecs=vp8`,ext:`webm`},{mime:`video/webm`,ext:`webm`}];function Lz(e){return typeof window.MediaRecorder!=`function`||typeof e.captureStream!=`function`?null:Iz.find(e=>window.MediaRecorder.isTypeSupported(e.mime))||null}function Rz(e,t){let n=null,r=null,i=[],a=!1,o=()=>{r?.getTracks().forEach(e=>e.stop()),r=null,n=null,i=[]};return{get active(){return n!==null},start(s){r=e.captureStream(Pz),i=[],a=!1,n=new window.MediaRecorder(r,{mimeType:t.mime,videoBitsPerSecond:Fz}),n.ondataavailable=e=>{e.data.size&&i.push(e.data)},n.onstop=()=>{let e=a&&i.length?new Blob(i,{type:t.mime.split(`;`)[0]}):null;o(),e&&s(e)},n.start()},finish(){n&&(a=!0,n.stop())},cancel(){n&&(a=!1,n.stop())}}}var zz={fov:50,aheadM:12.5,sideM:14,aimBehindM:4.5,aimUpM:1,snowGapM:3.8,aboveRiderM:5.6,propGapM:4.2},Bz={minRate:.25,sideM:.35,riseM:.15,kickSide:3.8,kickUp:2.2,sizeBase:1.35,sizePerRate:.85,life:1.65,alpha:.62,expand:2.1},Vz=64,Hz=[`x`,`y`,`z`,`terrainY`,`yaw`,`edgeAngle`,`crouch`,`foreAft`,`slipAngle`,`turnLead`,`shiftyAngle`,`landImpact`,`grabbing`,`speed`,`grounded`,`crashed`,`isSwitch`,`slopeDeg`,`sprayRate`],Uz=[`polePlantL`,`polePlantR`,`skatePhase`,`skatePush`,`insideUnweight`,`scissorSpread`,`bowWave`,`fallAngleDeg`],Wz=new Map(Object.values(Qt).map(e=>[e.id,e])),Gz={normal:new z(0,1,0),quat:new at,surface:Qt.POWDER};function Kz(e){Hz.forEach(t=>{Gz[t]=e[t]}),Uz.forEach(t=>{Gz[t]=e[t]||0}),Gz.normal.set(e.nx,e.ny,e.nz),Gz.quat.set(e.qx,e.qy,e.qz,e.qw),Gz.surface=Wz.get(e.surfId)??Qt.POWDER,Gz.edgeDeg=e.edgeDeg??e.edgeAngle*Vz,Gz.stanceMode=e.stanceMode||(e.grounded?`GLIDE`:`AIR`)}var qz=e=>({fx:Math.sin(e),fz:-Math.cos(e),rx:Math.cos(e),rz:Math.sin(e)});function Jz(e,t){let{rx:n,rz:r}=qz(t.yaw),i=t.edgeAngle>=0?-1:1;e.emitPuff(t.x+n*i*Bz.sideM,t.y+Bz.riseM,t.z+r*i*Bz.sideM,n*i*Bz.kickSide,Bz.kickUp,r*i*Bz.kickSide,Bz.sizeBase+t.sprayRate*Bz.sizePerRate,Bz.life,Bz.alpha,Bz.expand,0)}function Yz(e,t){let{camera:n,terrainData:r}=e,{fx:i,fz:a,rx:o,rz:s}=qz(t.yaw),c=t.edgeAngle>=0?1:-1,l=t.x+i*zz.aheadM+o*c*zz.sideM,u=t.z+a*zz.aheadM+s*c*zz.sideM,d=Math.max(r.sampleHeight(l,u)+zz.snowGapM,t.y+zz.aboveRiderM);n.position.set(l,d,u),n.lookAt(t.x-i*zz.aimBehindM,t.y+zz.aimUpM,t.z-a*zz.aimBehindM),L(e,n,zz.propGapM,!0),n.fov=zz.fov,n.updateProjectionMatrix()}function Xz(e,t){let n=e.physics.replayFrames;if(n.length===0)return null;let{replay:r}=e;if(t>0){let e=r.cursor+t*30;r.cursor=e>=n.length?0:e}let i=n.length-1,a=Math.min(i,Math.floor(r.cursor)),o=n[a];return Kz(o),t>0&&o.grounded&&o.sprayRate>Bz.minRate&&Jz(e.particles,o),Yz(e,o),{state:Gz,progress:i>0?a/i:0}}var Zz=15;function Qz(e){let t=new Date,n=e=>String(e).padStart(2,`0`);return`${K.id}-${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}.${e}`}function $z(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}function eB(e){let t=Lz(e.canvas),n=t?Rz(e.canvas,t):null,r=0,i=0,a=()=>{n.finish(),e.ui.toast(`Клип сохранён в загрузки`,3)},o={supported:!!n,get recording(){return!!n?.active},get secondsLeft(){return Math.max(0,Math.ceil((r-performance.now())/1e3))},start(a=Zz){if(!n||n.active||!e.replay.active)return!1;let o=e.physics.replayFrames.length,s=Math.min(a,o/30);return e.replay.cursor=Math.max(0,o-s*30),i=e.replay.cursor,r=performance.now()+s*1e3,n.start(e=>$z(e,Qz(t.ext))),!0},cancel(){n?.active&&(n.cancel(),e.ui.toast(`Запись клипа прервана`,2.4))},toggle(){n?.active?o.cancel():o.start()},tick(){if(!n?.active)return;let t=e.replay.cursor<i;i=e.replay.cursor,(t||performance.now()>=r)&&a()}};return o}var tB=`(pointer: coarse) and (hover: none)`,nB=40,rB=4.5,iB=3,aB=14,oB=2.2,sB=.75,cB=.6,lB=()=>window.matchMedia(tB).matches,uB=()=>typeof window.navigator.vibrate==`function`;function dB(e){if(uB())try{window.navigator.vibrate(e)}catch{}}function fB(){let e=-1/0;return{land(e){e<oB||dB(Math.round(Math.min(60,14+e*5)))},tree(t,n){t<sB||n-e<cB||(e=n,dB(12))},crash:()=>dB([70,50,110]),finish:()=>dB([30,60,30,60,90]),tap:()=>dB(10)}}function pB(e,t){let n=e*Math.PI/180,r=t*Math.PI/180,i=-Math.cos(n)*Math.sin(r),a=Math.sin(n),o=((window.screen.orientation&&window.screen.orientation.angle)??window.orientation??0)*(Math.PI/180);return{x:i*Math.cos(o)-a*Math.sin(o),y:a*Math.cos(o)+i*Math.sin(o)}}function mB(e){let t=null,n=0,r=!1,i=0,a=e=>{if(e.beta===null||e.gamma===null)return;let n=pB(e.beta,e.gamma);t=Math.atan2(-n.x,n.y)*180/Math.PI};return{get on(){return r},async enable(){let e=window.DeviceOrientationEvent;if(!e)return`unsupported`;if(typeof e.requestPermission==`function`){let t=`denied`;try{t=await e.requestPermission()}catch{t=`denied`}if(t!==`granted`)return`denied`}return window.addEventListener(`deviceorientation`,a),r=!0,t=null,`on`},disable(){window.removeEventListener(`deviceorientation`,a),r=!1,i=0,e.tiltSteer=0},recenter(){t!==null&&(n=t)},update(a){if(!r||t===null){e.tiltSteer=0;return}let o=t-n;o=Math.sign(o)*Math.max(0,Math.abs(o)-iB),i=Math.max(-1,Math.min(1,o/23)),e.tiltSteer+=(i-e.tiltSteer)*Math.min(1,a*aB)}}}function hB(e,t){let{settings:n}=e;if(!n.beginner||!e.started||e.fly.active||e.replay.active||e.liftRide)return;let r=e.physics.state;if(r.crashed)return;let i=nB/3.6,a=Math.hypot(r.vx,r.vy,r.vz);if(a<=i)return;let o=Math.max(i,a-rB*t)/a;r.vx*=o,r.vy*=o,r.vz*=o,r.speed=a*o}var gB={denied:`Нет доступа к наклону: разреши «Движение и ориентация» для сайта`,unsupported:`Этот браузер не сообщает наклон телефона`};async function _B(e){let{settings:t,tilt:n}=e;if(!n)return;if(t.tilt){t.tilt=!1,n.disable(),e.ui.toast(`Руль наклоном выключен`,2);return}let r=await n.enable();r===`on`?(t.tilt=!0,setTimeout(()=>n.recenter(),250),e.ui.toast(`Руль наклоном: держи телефон ровно, поворачивай как руль`,3)):e.ui.toast(gB[r],3.2)}function vB(e){let{settings:t,tilt:n}=e;n&&t.tilt&&lB()&&(n.on?n.recenter():n.enable().then(e=>{e===`on`&&setTimeout(()=>n.recenter(),250)}))}var yB=[.0024,.002],bB=[.0032,.0025],xB=220,SB=160,CB=.009,wB=0,TB=1,EB=2;function DB(e,t,n){e.fly.active?e.fly.cam.look(t,n):e.physics.addHeadLookDelta(t,n)}function OB(e){let{canvas:t}=e;try{if(!t.requestPointerLock||document.pointerLockElement===t)return;let e=t.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function kB(e){e.lastX=null,e.lastY=null}function AB(e,t,n,r){let{pointer:i}=e;if(t.target!==e.canvas)i.overCanvas=!1,kB(i);else{if(i.overCanvas=!0,i.normX=t.clientX/Math.max(1,window.innerWidth)*2-1,i.lastX!==null&&i.lastY!==null){let a=t.clientX-i.lastX,o=t.clientY-i.lastY;Math.abs(a)<SB&&Math.abs(o)<SB&&DB(e,a*bB[0]*n,o*bB[1]*n*r)}i.lastX=t.clientX,i.lastY=t.clientY}}function jB(e,t){if(e.gearUI.isOpen()){t.buttons&1&&t.target===e.canvas&&(e.lockerOrbit+=t.movementX*CB);return}if(!e.started||e.replay.active||e.frozen||e.userPaused||e.studioEditing)return;let n=e.settings.lookSens,r=e.settings.invertY?1:-1;if(e.pointer.locked){let i=Math.abs(t.movementX)<xB?t.movementX:0,a=Math.abs(t.movementY)<xB?t.movementY:0;DB(e,i*yB[0]*n,a*yB[1]*n*r)}else AB(e,t,n,r)}function MB(e,t){if(!e.studioEditing){if(t.button===EB)e.physics.grabHeld=!0;else if(t.button===TB)Mz(e),t.preventDefault();else if(t.button===wB&&t.target===e.canvas){if(e.gearUI.isOpen()||e.userPaused)return;e.audio.unlock(),Ye(e),e.fly.active&&e.pointer.locked?Ft(e):OB(e)}}}function NB(e){let{canvas:t,pointer:n}=e;document.addEventListener(`pointerlockchange`,()=>{let r=n.locked;n.locked=document.pointerLockElement===t,kB(n),e.ui.setPointerLock(n.locked),r&&!n.locked&&wt(e)}),window.addEventListener(`mousemove`,t=>jB(e,t)),t.addEventListener(`pointerleave`,()=>{n.overCanvas=!1,kB(n)}),window.addEventListener(`mousedown`,t=>MB(e,t)),window.addEventListener(`mouseup`,t=>{t.button===EB&&(e.physics.grabHeld=!1),t.button===TB&&(e.physics.freeLookHeld=!1)}),t.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`wheel`,t=>{e.fly.active&&!e.studioEditing&&(t.preventDefault(),e.fly.cam.adjustSpeed(t.deltaY))},{passive:!1})}function PB(e){let{settings:t}=e,n=()=>{ce(e),Ee(t)};return{setQuality:t=>a(e,t),setFrameCap:t=>Wt(e,t),setVolume:r=>{e.audio.unlock(),t.volume=vt(r/100),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),n()},setLookSens:e=>{t.lookSens=j(e/100),n()},toggleInvertY:()=>{t.invertY=!t.invertY,n()},toggleMotionBlur:()=>{t.motionBlur=!t.motionBlur,n()},toggleSmoothCarve:()=>{t.smoothCarve=!t.smoothCarve,e.physics.smoothCarve=t.smoothCarve,n()},toggleAvalanches:()=>Az(e,!t.avalanches,!0),toggleBeginner:()=>{t.beginner=!t.beginner,e.ui.toast(t.beginner?`Лёгкий режим: около 40 км/ч`:`Лёгкий режим выключен`,2.2),n()},toggleTilt:()=>_B(e).then(n),resetSettings:()=>{Object.assign(t,b),e.physics.smoothCarve=t.smoothCarve,Az(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(!1),a(e,t.quality),n()}}}var FB=()=>window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,IB=(e,t)=>()=>{ze(e,!1),t()};function LB(e){return{pause:()=>ze(e,!0),openSettings:()=>st(e,!0),resume:()=>{ze(e,!1),e.started&&FB()&&OB(e),lb(),vB(e)},respawn:IB(e,()=>e.game.target?c(e,e.game.target):ue(e,e.zoneIdx)),openGear:IB(e,()=>{e.liftRide||e.gearUI.open()}),openMap:IB(e,()=>{e.liftRide||e.gearUI.open(`map`)}),useLift:IB(e,()=>{e.liftRide||tt(e)}),toggleFly:IB(e,()=>pe(e)),toggleReplay:IB(e,()=>m(e)),releaseAvalanche:IB(e,()=>kz(e))}}async function RB(e,t){let n=e.game.challengeLink(t);if(!n)e.ui.toast(`Сначала проедь трассу, чтобы был призрак`,2.6);else try{await navigator.clipboard.writeText(n),e.ui.toast(`Ссылка на вызов скопирована`,2.6)}catch{window.prompt(`Скопируй ссылку на вызов`,n)}}function zB(e){return{...PB(e),...LB(e),startRun:()=>{e.audio.unlock(),lb(),vB(e),FB()&&OB(e),e.settings.beginner&&!e.started&&lB()&&e.ui.toast(`Лёгкий режим: скорость около 40 км/ч · выключается в меню`,3.5),je(e)},rideCourse:t=>{let n=e.game.byId.get(t);n&&(ze(e,!1),c(e,n),lb(),FB()&&OB(e))},shareChallenge:t=>RB(e,t),toggleClip:()=>e.clip.toggle(),previewZone:t=>ue(e,t),pickZone:t=>{ue(e,t),Ve(e)},openGearFromStart:()=>e.gearUI.open(),boardLift:()=>tt(e),toggleMute:()=>Nz(e),setLightIdx:t=>_(e,t),setCameraIdx:t=>Mt(e,t),cycleCamera:()=>Dz(e),cycleLight:()=>Ez(e),resetRun:()=>jz(e),recenterHead:()=>Mz(e)}}var{clamp:BB,smoothstep:VB,degToRad:HB}=Nt,UB=[45,110,240,480,860,1450,2250,3250,4450,5800],WB=6300,GB=23900,KB=5e3,qB=.02,JB=-.028,YB=-.022,XB=.036,ZB=14,QB=.9,$B=.95,eV=.14,tV={visibility:.15,power:.35},nV=1.45,rV=.18,iV=.12,aV=.16,oV=10,sV=.18,cV=.55,lV=.08,uV=.5,dV={rate:18,limit:.042,rollLimit:.025,gain:.55,rollGain:.35,teleport:.35,minDt:.004},fV=.0085,pV=5e-4,mV=1.5,hV=.15,gV=[.5,.56],_V=new z,vV={forward:new z,right:new z,up:new z},yV={forward:new z,up:new z},bV=(e,t,n)=>e+(t-e)*Math.min(1,n);function xV(){return{exposure:.72,hasPrevCam:!1,prevCamQuat:new at,angVel:new ke(0,0),rollVel:0,sunVis:0,godRayVis:0,sunUV:new ke(.5,.8),horizonUV:new ke(.5,.55)}}function SV(e,t,n,r,i){if(!e||i.y<=qB)return 0;let a=1/0,o=Math.max(Math.abs(t),Math.abs(r))>WB?GB:WB;for(let s of UB){let c=t+i.x*s,l=r+i.z*s;if(Math.abs(c)>o||Math.abs(l)>o)break;if(a=Math.min(a,(n+i.y*s-e.sampleHeight(c,l))/s),a<JB)return 0}return VB(Math.min(a,1e9),YB,XB)}function CV(e,t,n,r){let i=n.id===`storm`,{camera:a,keyLight:o,terrainData:s}=e,c=i?tV.visibility:SV(s,t.x,t.y+1.1,t.z,r),l=i?0:SV(s,a.position.x,a.position.y+.2,a.position.z,r),u=t.y+QB;o.target.position.set(t.x,u,t.z),o.target.updateMatrixWorld(),o.position.set(t.x,u,t.z).addScaledVector(r,ZB);let d=i?tV.power:eV+.86*c;return o.intensity=n.sunIntensity*$B*d,{atRider:c,atCamera:l}}function wV(e,t,n,r,i){let a=e.optics,o=vV.forward.dot(t),s=0;return a.godRayVis=0,!r&&o>lV&&(_V.copy(e.camera.position).addScaledVector(t,KB).project(e.camera),a.sunUV.set(_V.x*.5+.5,_V.y*.5+.5),a.godRayVis=VB(o,lV,uV),o>sV&&n.atCamera>.01&&(s=n.atCamera*VB(o,sV,cV))),a.sunVis=e.frozen?s:bV(a.sunVis,s,i*oV),o}function TV(e,t,n,r,i,a,o){let s=e.optics,c=Math.max(0,a)*i.atCamera,l=(1-Math.max(0,t.normal.dot(r))*i.atRider)*aV,u=n.exposure*(1-c*rV-s.sunVis*iV+l);s.exposure=e.frozen?u:bV(s.exposure,u,o*nV)}function EV(e,t){let n=e.optics;if(n.hasPrevCam&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.liftRide&&t>pV){yV.forward.set(0,0,-1).applyQuaternion(n.prevCamQuat),yV.up.set(0,1,0).applyQuaternion(n.prevCamQuat);let r=yV.forward.dot(vV.right),i=yV.forward.dot(vV.up);if(Math.hypot(r,i)<dV.teleport){let a=fV/Math.max(dV.minDt,t),o=1/Math.tan(HB(e.camera.fov*.5)),s=Math.min(1,t*dV.rate),c=o*a*dV.gain;n.angVel.x+=(BB(r*c,-dV.limit,dV.limit)-n.angVel.x)*s,n.angVel.y+=(BB(i*c,-dV.limit,dV.limit)-n.angVel.y)*s;let l=yV.up.dot(vV.right)*a*dV.rollGain;n.rollVel+=(BB(l,-dV.rollLimit,dV.rollLimit)-n.rollVel)*s}else n.angVel.set(0,0),n.rollVel=0}else(e.frozen||e.liftRide)&&(n.angVel.set(0,0),n.rollVel=0);n.prevCamQuat.copy(e.camera.quaternion),n.hasPrevCam=!0}function DV(e,t){let{horizonUV:n}=e.optics;if(t.speed>mV){_V.set(t.vx/t.speed,t.vy/t.speed,t.vz/t.speed);let r=_V.dot(vV.forward);if(Math.abs(r)>hV){_V.multiplyScalar(r>=0?KB:-5e3).add(e.camera.position).project(e.camera),n.set(BB(_V.x*.5+.5,-.35,1.35),BB(_V.y*.5+.5,-.25,1.25));return}}n.set(gV[0],gV[1])}function OV(e,t,n,r,i,a){let o=e.camera.quaternion;vV.forward.set(0,0,-1).applyQuaternion(o),vV.right.set(1,0,0).applyQuaternion(o),vV.up.set(0,1,0).applyQuaternion(o),TV(e,t,n,r,i,wV(e,r,i,n.id===`storm`,a),a),EV(e,a),DV(e,t)}var kV=.85,AV=.6,jV=.16,MV=6,NV=.38,PV=7.2,FV=8,IV=.85,LV=14,RV=0,zV=1,BV={size:1.8,life:2.4,alpha:.42,expand:1.8},VV={size:1.4,life:1.6,alpha:.6,expand:2},HV={count:26,spread:6.2,sizeMin:1,sizeMax:2.6,life:1.9,alpha:.56,expand:2.1},UV={count:12,spread:3.2,sizeMin:.65,sizeMax:1.35,life:1.05,alpha:.54,expand:1.8},WV={reach:.5,radius:1.35,depth:1,berm:1,glint:.5},GV={reach:.2,radius:.8,depth:.9,berm:.85,glint:.3},KV={reach:.24,depth:.95,berm:.92,glint:.6},qV=e=>(Math.random()-.5)*e;function JV(e,t,n,r,i,a,o,s,c=RV){e.particles.emitPuff(t,n,r,i,a,o,s.size,s.life,s.alpha,s.expand,c)}function YV(e,t,n,r,i){e.particles.emitBurst(t,n,r,i.count,i.spread,i.sizeMin,i.sizeMax,i.life,i.alpha,i.expand,RV)}function XV(e,t){e.lensWet=Math.min(kV,e.lensWet+t)}function ZV(e,t){if(e.particles.emitCarveRoosterTail(t),!t.sluff||Math.random()>=NV)return;let n=Math.hypot(t.slopeX,t.slopeZ)||1;JV(e,t.x,t.y+.18,t.z,t.slopeX/n*PV,-1,t.slopeZ/n*PV,BV)}function QV(e,t){let n=t.powder,r=n?.56:.34;e.audio.playPolePlant(t.side,t.strength,n),e.trackBuffer.stampPoleDimple(t.x,t.z,n?.15:.11,r),YV(e,t.x,t.y+.06,t.z,{count:n?5:3,spread:1.15+t.strength*.75,sizeMin:.18,sizeMax:.36,life:.55+t.strength*.25,alpha:r,expand:.65})}function $V(e,t){let n=6.2+t.strength*5.4,r=-t.dirZ,i=t.dirX;for(let a=0;a<2;a++){let o=qV(.65),s=t.dirX*n+qV(.9),c=t.dirZ*n+qV(.9),l=.42+t.strength*.42,u=1.35+Math.random()*.55;JV(e,t.x+r*o,t.y+.05+a*.04,t.z+i*o,s,-.65,c,{size:l,life:u,alpha:.36+t.strength*.22,expand:.72})}}function eH(e,t,n,r=0){e.trackBuffer.stampCapsule(t.x-n.reach,t.z-r,t.x+n.reach,t.z+r,n.radius,n.depth,n.berm,n.glint,0)}function tH(e,t){e.audio.playImpact(Math.min(1,t.impact/LV),t.powder,!1),eH(e,t,{...KV,radius:.48+Math.min(.85,t.impact*.055)}),YV(e,t.x,t.y+.2,t.z,{count:Math.min(22,8+Math.round(t.impact*1.2)),spread:3.8+t.impact*.35,sizeMin:.85,sizeMax:2,life:1.5,alpha:.5,expand:1.9}),t.powder&&t.impact>MV&&XV(e,jV),e.haptics?.land(t.impact)}function nH(e,t){e.audio.playImpact(1,!0,!0),eH(e,t,WV,WV.reach),YV(e,t.x,t.y+.25,t.z,HV),e.lensWet=AV,e.haptics?.crash()}function rH(e,t){eH(e,t,GV);let n=qV(4),r=qV(4);JV(e,t.x,t.y+.2,t.z,n,2,r,VV)}function iH(e){e.audio.playAvalancheCrack();let t=e.physics.avalanche;for(let n=-8;n<=FV;n++){let r=n/FV*t.width*IV,i=t.originX-t.dirZ*r,a=t.originZ+t.dirX*r,o=e.terrainData.sampleHeight(i,a),s=t.dirX*10+qV(3),c=2.8+Math.random()*2.8,l=t.dirZ*10+qV(3),u=3.4+Math.random()*2.8;JV(e,i,o+1.2,a,s,c,l,{size:u,life:2.8,alpha:.78,expand:2.6},zV)}}var aH={track:(e,t)=>e.trackBuffer.stampTwinSkis(t.lA,t.lB,t.rA,t.rB,t.radius,t.depth,t.berm,t.iceGlint,t.skew),spray:ZV,polePlant:QV,treeWhoosh:(e,t)=>{e.audio.playTreeWhoosh(t.pan,t.closeness,t.speed),e.haptics?.tree(t.closeness,e.simTime)},bootCreak:(e,t)=>e.audio.playBootCreak(t.strength),sluffStream:$V,pop:(e,t)=>{e.audio.playPop(t.charge),YV(e,t.x,t.y+.1,t.z,UV)},land:tH,crash:nH,crashTrail:rH,avalancheStart:iH};function oH(e){let t=e.physics.events;for(let n of t)aH[n.type]?.(e,n);t.length=0}function sH(e){e.simTime+=ge,hB(e,ge),e.physics.step(ge,e.simTime),oH(e),e.game.onStep()}var cH=56,lH=.68,uH=.032,dH=1.5,fH=90,pH=.02,mH=3530913,hH=16734799,gH=1e3,_H=1.5,vH=15,yH=12;function bH(){let e=new F(new Float32Array(336),3);e.setUsage(Ae);let t=[];for(let e=0;e<cH;e++){let n=e*2,r=n+1,i=(e+1)%cH*2,a=i+1;t.push(n,i,r,r,i,a)}let n=new B;n.setAttribute(`position`,e),n.setIndex(t);let r=i(new zt({color:mH,side:2,fog:!1,transparent:!0,blending:0,depthTest:!1,depthWrite:!1})),a=new Le(n,r);return a.name=`fly_aim`,a.frustumCulled=!1,a.renderOrder=gH,a.visible=!1,a}function xH(e){let{scene:t,terrainData:n,fly:r}=e,i=bH();t.add(i);let a=new z,o=!1,s=1/0,c=1/0,l=0,u=e=>{let t=i.geometry.attributes.position;for(let r=0;r<cH;r++){let i=r/cH*Math.PI*2,o=Math.cos(i),s=Math.sin(i);for(let i=0;i<2;i++){let c=i===0?e*lH:e,l=a.x+o*c,u=a.z+s*c;t.setXYZ(r*2+i,l,n.sampleHeight(l,u),u)}}t.needsUpdate=!0,s=a.x,c=a.z,l=e};return{update(){if(o=!!r.cam.aimPoint(a),i.visible=o,!o)return;let t=e.camera.position.distanceTo(a),n=Nt.clamp(t*uH,dH,fH);(Math.hypot(a.x-s,a.z-c)>n*pH||Math.abs(n-l)>n*pH)&&u(n),i.material.color.setHex(r.cam.canLandAt(a.x,a.z)?mH:hH)},hide(){o=!1,i.visible=!1},get hasPoint(){return o},freeSpot(e,t){if(!o)return null;if(!e.touches(a.x,a.z,t))return{x:a.x,z:a.z};for(let n=_H;n<=vH;n+=_H)for(let r=0;r<yH;r++){let i=r/yH*Math.PI*2,o=a.x+Math.cos(i)*n,s=a.z+Math.sin(i)*n;if(!e.touches(o,s,t))return{x:o,z:s}}return null}}}var{clamp:SH}=Nt,CH=.08,wH=.8,TH=1.15,EH=5e-4,DH=.85,OH=.28,kH=.22,AH=3.05,jH=44,MH=48,NH=22,PH=68,FH={alpenglow:.92,afternoon:.8,morning:.65},IH=4.2,LH=2,RH=new z,zH={state:null,focus:new ke,thirdPerson:!1,replayProgress:0},BH={now:0,state:null,replayProgress:0,altitude:null,speedKmh:null};function VH(e,t){let n=e.physics.state,r=t.id===`storm`?.65:n.y>2900?.24:.08;if(Math.random()>=r)return;let i=Math.random()*Math.PI*2,a=16+Math.random()*48,o=n.x+Math.cos(i)*a,s=n.z+Math.sin(i)*a,c=e.terrainData.sampleTerrain(o,s);c.curv>.54&&c.rawY>2400&&e.particles.emitPuff(o,c.y+.35,s,5.5+Math.random()*4.5,.4+Math.random()*1.1,2.2+Math.random()*2.5,2.4+Math.random()*3.2,2.7,.28,1.4,2)}function HH(e,t,n){let{physics:r,pointer:i,clock:a}=e;if(!i.locked&&i.overCanvas&&Math.abs(i.normX)>wH){let e=(Math.abs(i.normX)-wH)/.19999999999999996;r.addHeadLookDelta(Math.sign(i.normX)*e*TH*t,0)}for(e.tilt?.update(t),a.physAccum=Math.min(CH,a.physAccum+t);a.physAccum>=ge;)sH(e),a.physAccum-=ge;e.trackBuffer.recenterIfNeeded(r.state.x,r.state.z,n.id===`storm`?EH:0),e.particles.emitAvalancheWave(r.avalanche,e.terrainData,t),VH(e,n)}function UH(e,t){let n=e.physics.state.faceShotIntensity;e.lensWet=n>.4?Math.min(DH,e.lensWet+t*n*.25):Math.max(0,e.lensWet-t*OH)}function WH(e,t,n){let{camera:r}=e;zH.thirdPerson=!0,e.frozen||(e.lockerOrbit+=n*kH);let i=t.yaw+e.lockerOrbit,a=t.x+Math.sin(i)*AH,o=t.z-Math.cos(i)*AH;r.position.set(a,Math.max(e.terrainData.sampleHeight(a,o)+.55,t.y+1.28),o),r.lookAt(t.x,t.y+.88,t.z),r.fov=jH;let s=window.innerWidth>640,c=s?Math.min(250,window.innerWidth*.2):0,l=s?0:window.innerHeight*.26;c||l?r.setViewOffset(window.innerWidth,window.innerHeight,-c,l,window.innerWidth,window.innerHeight):r.updateProjectionMatrix()}function GH(e,t){let{camera:n}=e;zH.thirdPerson=!0;let r=Math.sin(t.yaw),i=-Math.cos(t.yaw),a=Math.cos(t.yaw),o=Math.sin(t.yaw),s=e.inspectView===`body_back`,c=t.x+(s?-r*2.15+a*1.15:r*2.05+a*1.32),l=t.z+(s?-i*2.15+o*1.15:i*2.05+o*1.32);n.position.set(c,Math.max(e.terrainData.sampleHeight(c,l)+.65,t.y+(s?1.55:1.32)),l),n.lookAt(t.x+r*.08,t.y+.96,t.z+i*.08),n.fov=MH,n.updateProjectionMatrix()}function KH(e,t,n){let{fly:r,physics:i}=e;r.analog.fore=i.touchFore+i.gamepadFore,r.analog.strafe=i.touchSteer+i.gamepadSteer,r.analog.lift=r.padLift+ +!!i.jumpHeld-+!!i.touchPoleHeld,r.cam.update(n&&!e.frozen?t:0,r.keys,r.analog),r.aim??=xH(e),r.aim.update(),r.cam.focusPoint(zH.focus),zH.thirdPerson=!0}function qH(e,t,r){let i=e.physics.state;if(zH.state=i,zH.thirdPerson=!1,zH.replayProgress=0,zH.focus.set(i.x,i.z),e.fly.active)KH(e,t,r);else if(e.replay.active){let n=Xz(e,e.frozen?0:t);n&&(zH.state=n.state,zH.replayProgress=n.progress,zH.focus.set(n.state.x,n.state.z),zH.thirdPerson=!0)}else e.liftRide?n(e,zH,t):e.inspectView===`locker`?WH(e,i,t):e.inspectView&&GH(e,i);e.fly.active||e.replay.active||e.inspectView||e.liftRide||(ve[e.camModeIdx]===`third`?(zH.thirdPerson=!0,Ce(e,i,r?t:0)):te(e,t)),e.camera.updateMatrixWorld(!0)}function JH(e){let{camera:t,audio:n}=e;!e.fly.active&&!e.liftRide?n.setListener():(t.getWorldDirection(RH),n.setListener(t.position.x,t.position.y,t.position.z,Math.atan2(RH.x,-RH.z)))}function YH(e,t,n,r,i,a){let{camera:o}=e;e.skySys.update(o.position,t,n,r),e.terrainSys.update(o.position,zH.focus,t,n,r,e.trackBuffer,e.physics.avalanche),e.propsSys.update(o.position,t,n,r),e.npcSkiers&&e.npcSkiers.update(o,r,zH.state,e.inspectView?7:1.1,n,e.quality.tier),e.particles.update(a&&!e.frozen?i:0,o.position,window.innerHeight*e.dpr,o.fov,t,n,e.simTime),JH(e),e.audio.update(e.physics.state,t,e.physics.avalanche,i)}function XH(e,t,n,r){let{optics:i,physics:a,quality:o,settings:s}=e,c=a.state,l=t.id===`storm`,u=zH.state.speed*3.6,d=e.fly.active||e.replay.active||e.inspectView;e.post.render(e.scene,e.camera,{exposure:i.exposure,bloomStrength:l?.1:t.id===`alpenglow`?.34:.27,skipBloom:o.skipBloom,skipGodRays:o.skipGodRays,disableMotionBlur:!s.motionBlur,barrel:(r===`gopro`||r===`chesty`)&&n?.055:0,speedFactor:d?0:SH((u-NH)/PH,0,1.15),angVel:i.angVel,rollVel:i.rollVel,horizonUV:i.horizonUV,sunUV:i.sunUV,sunVis:l?0:i.sunVis,godRayVis:i.godRayVis,godRayStrength:l?0:FH[t.id]??.42,sunColor:t.sunColor,faceShot:n?c.faceShotIntensity:0,lensWet:n?e.lensWet:0,breath:n?SH((c.breathing-.15)*(1-u/20),0,1):0,stormStreaks:l?.88:0,time:e.frozen?IH:e.simTime})}function ZH(e){let{camera:t,liftRide:n,fly:r}=e;BH.now=e.simTime,BH.state=zH.state,BH.replayProgress=zH.replayProgress,BH.altitude=null,BH.speedKmh=null,n&&n.stand<.5&&(BH.altitude=t.position.y-LH),r.active&&(BH.altitude=t.position.y,BH.speedKmh=r.cam.speed*3.6),e.ui.update(BH),it(e);let i=e.physics.state,a=n||r.active?t.position:i,o=e.started&&e.hudMode===0&&!e.replay.active&&!e.gearUI.isOpen();e.minimap.update(a.x,a.z,r.active?r.cam.yaw:i.yaw,o,n?n.lift.idx:-1)}function QH(e,t,n=!0){let r=Ue[e.lightIdx],i=qe(r);n&&e.started&&!e.frozen&&!e.fly.active&&!e.replay.active&&!e.inspectView&&!e.liftRide?(HH(e,t,r),UH(e,t)):n&&!e.frozen&&(e.simTime+=t,e.started&&e.game.cancelRun()),qH(e,t,n),e.game.updateGhost();let a=CV(e,zH.state,r,i),o=e.frozen?e.simTime||IH:e.simTime,s=ve[e.camModeIdx],c=!zH.thirdPerson&&!e.fly.active&&!e.replay.active;e.skiRig.update(zH.state,e.frozen?.016:t,zH.thirdPerson,o,i,r.id===`storm`,e.physics.lookYawOff,a.atRider,r.id===`alpenglow`,s===`chesty`&&c,r),OV(e,zH.state,r,i,a,t),YH(e,r,i,o,t,n),XH(e,r,c,s),e.clip.tick(),ZH(e)}var{clamp:$H,degToRad:eU}=Nt,tU=64,nU=6.5;function rU(e,t){if(t!==`body_close`&&t!==`body_back`)return;e.inspectView=t;let n=e.physics.state;n.edgeAngle=.22,n.edgeDeg=n.edgeAngle*tU,n.polePlantR=.35,n.crouch=.18,n.speed=nU,n.vx=Math.sin(n.yaw)*nU,n.vz=-Math.cos(n.yaw)*nU}function iU(e,t){let{physics:n,terrainData:r,trackBuffer:i}=e,a=n.state,o=a.x+Math.sin(a.yaw)*t,s=a.z-Math.cos(a.yaw)*t,c=r.sampleTerrain(o,s);a.x=o,a.z=s,a.y=c.y,a.terrainY=c.y,a.surface=c.surface,a.slopeDeg=c.slopeDeg,a.normal.set(c.nx,c.ny,c.nz),n._smoothNormal.set(c.nx,c.ny,c.nz),i.reset(o,s)}function aU(e){let{params:t,physics:n}=e,r=t.has(`fwdOff`);r&&iU(e,parseFloat(t.get(`fwdOff`))||0),t.has(`yawAdd`)&&(n.state.yaw+=eU(parseFloat(t.get(`yawAdd`))||0)),(r||t.has(`yawAdd`))&&n._updateGroundedQuaternion()}function oU(e){let{params:t,physics:n}=e,r=n.state;if(t.has(`edge`)){let e=$H(parseFloat(t.get(`edge`))||0,-1,1);r.edgeAngle=e,r.edgeDeg=e*tU,r.insideUnweight=e*.72,r.stanceMode=Math.abs(e)>.25?`CARVE`:`GLIDE`}t.has(`foreAft`)&&(r.foreAft=$H(parseFloat(t.get(`foreAft`))||0,-1,1)),t.get(`breath`)&&(r.breathing=parseFloat(t.get(`breath`)))}function sU(e){let{params:t,physics:n}=e;aU(e),oU(e),t.has(`lookYaw`)&&(n.lookYawOff=eU(parseFloat(t.get(`lookYaw`)))),t.has(`lookPitch`)&&(n.lookPitchOff=eU(parseFloat(t.get(`lookPitch`))))}var{clamp:cU,radToDeg:lU,degToRad:uU}=Nt,dU=(e,t)=>+e.toFixed(t),fU=new z;function pU(e){return fU.set(0,0,-1).applyQuaternion(e.quaternion),{camYawDeg:dU(lU(Math.atan2(fU.x,-fU.z)),1),camPitchDeg:dU(lU(Math.asin(cU(fU.y,-1,1))),1)}}function mU(e){return{x:e.x,y:e.y,z:e.z,speedKmh:dU(e.speed*3.6,1),slopeDeg:dU(e.slopeDeg,1),edgeDeg:dU(e.edgeDeg||0,1),fallAngleDeg:dU(e.fallAngleDeg||0,1),uphillEdge:e.uphillEdge||0,slipAngleDeg:dU(lU(e.slipAngle||0),1),sideslip:dU(e.sideslip||0,3),washOut:dU(e.washOut||0,3),carveLoadG:dU(e.carveLoadG||1,2),stanceMode:e.stanceMode||`GLIDE`,surface:e.surface.id,grounded:e.grounded,isSwitch:e.isSwitch,crashed:e.crashed,airTime:dU(e.airTime,2),peakAirHeight:dU(e.peakAirHeight,2),faceShot:dU(e.faceShotIntensity,3),sprayRate:dU(e.sprayRate,2),landImpact:dU(e.landImpact,3),crouch:dU(e.crouch,3),skiYawDeg:dU(lU(e.yaw),1)}}function hU(e){return e?{lift:e.lift.name,phase:e.phase,stand:dU(e.stand,2),progress:dU(e.progress||0,3)}:null}function gU(e){let{physics:t,camera:n,settings:r,quality:i}=e;return{...mU(t.state),...pU(n),skiDiag:e.skiRig?{...e.skiRig.lastDiag}:null,avyActive:t.avalanche.active,avyFront:dU(t.avalanche.frontDist,1),avalanchesEnabled:r.avalanches,lensWet:dU(e.lensWet,3),replayFrames:t.replayFrames.length,flyActive:e.fly.active,replayActive:e.replay.active,paused:e.userPaused,headSteerEnabled:t.headSteerEnabled,pointerLocked:e.pointer.locked,lookYawDeg:dU(lU(t.lookYawOff),1),camPos:[dU(n.position.x,3),dU(n.position.y,3),dU(n.position.z,3)],landDisp:dU(t._landDisp,4),switchSpinRemDeg:dU(lU(t._switchSpinRem),1),msaaSamples:e.post.msaaSamples,qualityMode:r.quality,activeTier:i.tier,dpr:dU(e.dpr,2),motionBlur:r.motionBlur,smoothCarve:r.smoothCarve,beginner:r.beginner,started:e.started,zone:e.terrainData.meta.dropZones[e.zoneIdx].id,resort:K.id,gear:{...e.gear},liftRide:hU(e.liftRide),light:Ue[e.lightIdx].id,cam:ve[e.camModeIdx],props:e.propsSys.stats,fps:Math.round(e.clock.fps),ready:!0}}function _U(e,t,n,r=null){let{physics:i,terrainData:a,trackBuffer:o}=e,s=a.sampleTerrain(t,n),c=i.state;c.x=t,c.z=n,c.y=s.y,c.terrainY=s.y,c.vx=0,c.vy=0,c.vz=0,c.speed=0,c.grounded=!0,c.crashed=!1,c.isSwitch=!1,c.edgeAngle=0,c.edgeDeg=0,c.slipAngle=0,c.sideslip=0,c.washOut=0,c.prevLeftSki=null,c.prevRightSki=null,c.surface=s.surface,c.slopeDeg=s.slopeDeg,c.normal.set(s.nx,s.ny,s.nz),i._smoothNormal.set(s.nx,s.ny,s.nz),r!==null&&(c.yaw=uU(r)),i._updateGroundedQuaternion(),o.reset(t,n)}function vU(e,t,n=[]){let{physics:r}=e;r.keys.clear(),n.forEach(e=>r.keys.add(e));let i=Math.round(t/ge);for(let t=0;t<i;t++)sH(e);r.keys.clear()}function yU(e,t,n=[],r=null){if(!e.fly.active)return;r&&e.fly.cam.look(r[0],r[1]);let i=new Set(n),a={fore:0,strafe:0,lift:0};for(let n=0;n<t;n+=1/60)e.fly.cam.update(1/60,i,a)}function bU(e,t){for(let n=0;n<t&&e.liftRide;n+=.05)e.simTime+=.05,QH(e,.016,!1);return e.liftRide?dU(e.liftRide.progress||0,3):`arrived`}function xU(e){let{physics:t,terrainData:n,propsSys:r}=e;return{setZone:t=>{let r=n.meta.dropZones.findIndex(e=>e.id===t);r>=0&&ue(e,r)},setPosition:(t,n,r)=>_U(e,t,n,r),setLight:t=>{let n=Ue.findIndex(e=>e.id===t);n>=0&&_(e,n)},setCam:t=>{let n=ve.indexOf(t);n>=0&&Mt(e,n)},setLook:(e,n)=>{t.lookYawOff=uU(e),t.lookPitchOff=uU(n),t.clampLookOffsets()},moveHead:(e,n=0)=>t.addHeadLookDelta(uU(e),uU(n)),lifts:()=>r.resort?r.resort.lifts.map(e=>({idx:e.idx,name:e.name,base:e.base,top:e.top,exit:e.exit})):[],pistes:()=>n.meta.resort?n.meta.resort.pistes:[],sampleTerrain:(e,t)=>{let r=n.sampleTerrain(e,t);return{y:r.y,slopeDeg:r.slopeDeg,surface:r.surface.id}}}}function SU(e){let{physics:t}=e;return{standUp:()=>t.standUpHere(),polePush:(n=0)=>t.triggerPoleStroke(n,e.simTime,1),stepSeconds:(t,n)=>vU(e,t,n),triggerAvalanche:()=>t.triggerAvalanche(-22,30),setAvalanches:t=>Az(e,!!t,!1),toggleSwitch:(n=!1)=>t.toggleSwitch(e.simTime,n),triggerJump:(e=.85)=>{t.state.popCharge=e,t.prevJumpHeld=!0,t.keys.delete(`Space`)},setGear:t=>{Object.assign(e.gear,t),ie(e.gear),kt(e)},startLift:t=>re(e,t),finishLift:()=>d(e),advanceLift:t=>bU(e,t),enableTilt:()=>e.tilt?e.tilt.enable():`unsupported`,recenterTilt:()=>e.tilt?.recenter(),tiltSteer:()=>dU(t.tiltSteer||0,3)}}function CU(e){let{game:t}=e;return{courses:()=>t.courses.map(e=>({id:e.id,name:e.name,secret:e.secret,length:Math.round(e.length),drop:Math.round(e.drop),gates:e.gates.length})),axis:e=>t.byId.get(e)?.axis.points.map(e=>[e[0],e[1]])??null,gates:e=>t.byId.get(e)?.gates.map(e=>({x:e.x,z:e.z,half:e.half}))??null,ride:n=>{let r=t.byId.get(n);r&&c(e,r)},state:()=>t.debugState(),leaveCourse:()=>{t.cancelRun(),t.forgetTarget()},previewFinish:(e,n,r=null)=>t.previewFinish(e,n,r),challengeLink:e=>t.challengeLink(e),recordClip:t=>e.clip.start(t),clipState:()=>({supported:e.clip.supported,recording:e.clip.recording})}}function wU(e){let{quality:t}=e;return{getState:()=>gU(e),toggleFly:(t=null)=>pe(e,t),landFly:()=>ut(e),stepFly:(t,n,r)=>yU(e,t,n,r),flyAtTopSpeed:()=>e.fly.cam.adjustSpeed(-1e5),toggleReplay:()=>m(e),setHud:t=>Ie(e,t),setQuality:t=>a(e,t),setFrameCap:t=>Wt(e,t),getFrameStats:()=>({drawn:e.clock.framesDrawn,cap:t.pacer.cap,scale:t.renderScale,tier:t.tier,dpr:dU(e.dpr,3),simTime:dU(e.simTime,4),weakRenderer:t.weak}),toggleSettings:(t=null)=>st(e,t),setPaused:(t=!0,n=`menu`)=>ze(e,!!t,n),runDemo:t=>rU(e,t),renderOnce:()=>QH(e,.016,!1),game:CU(e),openLocker:(t=null)=>e.gearUI.open(t),closeLocker:()=>e.gearUI.close()}}function TU(e){let t={...wU(e),...xU(e),...SU(e)};window.__SKISIM__=t,window.__CHAMONIX_SIM__=t}var EU=new Set([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`]),DU=new Set([`KeyW`,`ArrowUp`,`Space`,`Enter`,`KeyF`,`KeyQ`,`KeyE`]),OU=new Set([`Space`,`KeyK`]),kU={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Digit5:4,Digit6:5},AU={KeyT:Ez,KeyC:Dz,KeyV:e=>pe(e),KeyP:e=>m(e),KeyL:Mz,KeyG:kz,KeyX:Oz,Escape:e=>{e.replay.active||e.inspectView?Ge(e):e.started&&ze(e,!0)},KeyO:e=>st(e),KeyR:jz,KeyM:Nz,KeyH:e=>Vt(e,e.hudMode+1)},jU={KeyV:e=>pe(e,!1),Escape:e=>pe(e,!1),Enter:ut,KeyF:Ft,KeyT:Ez,KeyH:e=>Vt(e,e.hudMode+1),KeyM:Nz};function MU(e,t){let n=jU[t.code];n?t.repeat||n(e):e.fly.keys.add(t.code)}function NU(e,t){t.code===`KeyB`&&e.replay.active?t.repeat||e.clip.toggle():t.code in kU?ue(e,kU[t.code]):AU[t.code]&&AU[t.code](e)}function PU(e,t){if(EU.has(t.code)&&t.preventDefault(),e.audio.unlock(),e.userPaused)t.repeat||t.code!==`Escape`&&t.code!==`KeyO`||ze(e,!1);else if(e.gearUI.isOpen())(t.code===`Escape`||t.code===`KeyI`)&&e.gearUI.close();else if(t.code===`KeyN`)t.repeat||e.minimap.toggle();else if(e.liftRide){if(t.repeat)return;t.code===`Escape`?ze(e,!0):OU.has(t.code)&&d(e)}else t.code===`KeyI`?e.gearUI.open():t.code===`KeyK`?t.repeat||tt(e):(!e.started&&DU.has(t.code)&&je(e),e.fly.active?MU(e,t):(e.physics.keys.add(t.code),NU(e,t)))}function FU(e){window.addEventListener(`keydown`,t=>PU(e,t)),window.addEventListener(`keyup`,t=>{e.physics.keys.delete(t.code),e.fly.keys.delete(t.code)}),window.addEventListener(`blur`,()=>e.fly.keys.clear())}var IU={A:0,B:1,X:2,Y:3,L1:4,R1:5,L2:6,R2:7,SELECT:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15},LU=.35,RU=.25,zU=.08,BU=2.5,VU=1.9,HU={lx:.1,ly:.12,rx:.13,ry:.13},UU=[`lx`,`ly`,`rx`,`ry`],WU=.45,GU=.55,KU=[[IU.DOWN,e=>pe(e)],[IU.A,e=>{e.fly.active&&gt(e)}],[IU.Y,Dz],[IU.X,Oz],[IU.UP,Ez],[IU.LEFT,e=>ue(e,e.zoneIdx-1)],[IU.RIGHT,e=>ue(e,e.zoneIdx+1)],[IU.SELECT,jz]],qU=new Set;function JU(){try{return[...navigator.getGamepads?.()??[]].find(e=>e?.connected)??null}catch{return null}}function YU(){let e=JU();return e?(e.id||`Контроллер`).split(`(`)[0].trim().slice(0,24):null}function XU(e,t){let n=Math.abs(e);if(n<=t)return 0;let r=(n-t)/(1-t);return Math.sign(e)*(r*WU+r**3*GU)}function ZU(e){Object.assign(e,{gamepadSteer:0,gamepadFore:0,gamepadBrake:0,gamepadCork:0,gamepadJump:!1,gamepadGrab:!1})}function QU(e){let t={};UU.forEach((n,r)=>{t[n]=XU(e.axes[r]||0,HU[n])});let n=t=>e.buttons[t]?.value??0,r=t=>!!e.buttons[t]&&(e.buttons[t].pressed||e.buttons[t].value>LU),i=e=>{let t=r(e),n=t&&!qU.has(e);return t?qU.add(e):qU.delete(e),n};return{...t,level:n,isDown:r,pressedNow:i}}function $U(e,t,n){let{physics:r,settings:i,fly:a}=e,{level:o,isDown:s,lx:c,ly:l,rx:u,ry:d}=t,f=o(IU.L2);if(a.padLift=o(IU.R2)-f,r.gamepadSteer=c,r.gamepadFore=-l,r.gamepadBrake=f>zU?f:0,r.gamepadJump=s(IU.A)||o(IU.R2)>LU,r.gamepadGrab=s(IU.B),r.gamepadCork=Number(s(IU.R1))-Number(s(IU.L1)),!u&&!d||!e.started||e.replay.active||e.frozen)return;let p=u*BU*i.lookSens*n,m=d*VU*i.lookSens*(i.invertY?1:-1)*n;a.active?a.cam.look(p,m):r.addHeadLookDelta(p,m)}function eW(e,t){if(e.liftRide||e.gearUI?.isOpen()||!e.physics)return;let n=JU();if(!n){ZU(e.physics);return}let r=QU(n);if(r.pressedNow(IU.START)&&e.started&&ze(e,!e.userPaused),e.userPaused)return;let i=Math.abs(r.lx)>RU||Math.abs(r.ly)>RU||r.isDown(IU.A)||r.isDown(IU.R2);!e.started&&i&&(e.audio.unlock(),je(e)),$U(e,r,t);for(let[t,n]of KU)r.pressedNow(t)&&n(e)}var tW=85,nW=.0042,rW=.0034,iW=90,aW=.08,oW=[`pointerup`,`pointercancel`,`pointerleave`],sW=e=>Math.min(1,Math.max(-1,e));function cW(){return{id:null,x:0,y:0,get free(){return this.id===null},grab(e){this.id=e.identifier,this.x=e.clientX,this.y=e.clientY},owns(e){return e.identifier===this.id},release(){this.id=null}}}function lW(e){let{canvas:t,physics:n}=e,r=cW(),i=cW();t.addEventListener(`touchstart`,t=>{e.audio.unlock(),e.started||je(e);let n=window.innerWidth*.5;for(let e of t.changedTouches)e.clientX<n&&r.free?r.grab(e):e.clientX>=n&&i.free&&i.grab(e)},{passive:!0}),t.addEventListener(`touchmove`,t=>{let{lookSens:a,invertY:o}=e.settings;for(let s of t.changedTouches)r.owns(s)?(n.touchSteer=sW((s.clientX-r.x)/tW),n.touchFore=sW(-(s.clientY-r.y)/tW),n.touchBrake=+(n.touchFore<-.6)):i.owns(s)&&(DB(e,(s.clientX-i.x)*nW*a,(s.clientY-i.y)*rW*a*(o?1:-1)),i.x=s.clientX,i.y=s.clientY)},{passive:!0});let a=e=>{for(let t of e.changedTouches)r.owns(t)?(r.release(),n.touchSteer=0,n.touchFore=0,n.touchBrake=0):i.owns(t)&&i.release()};t.addEventListener(`touchend`,a,{passive:!0}),t.addEventListener(`touchcancel`,a,{passive:!0})}function uW(e,t,n,r=null){t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),e.audio.unlock(),Ye(e),n()}),r&&oW.forEach(e=>t.addEventListener(e,r))}function dW(e,t){uW(e,t,()=>{e.physics.touchPoleHeld=!0,t.classList.add(`active`),e.fly.active||e.physics.triggerPoleStroke(0,e.simTime,1)},()=>{e.physics.touchPoleHeld=!1,t.classList.remove(`active`)})}function fW(e,t){uW(e,t,()=>e.fly.active?gt(e):Oz(e))}function pW(e,t){let{physics:n}=e,r=null,i=()=>{clearTimeout(r),r=null};uW(e,t,()=>{i(),n.jumpHeld=!0,t.classList.add(`active`)},()=>{t.classList.remove(`active`),!n.jumpHeld||n.state.popCharge>=aW?n.jumpHeld=!1:(i(),r=setTimeout(()=>{n.jumpHeld=!1,r=null},iW))})}function mW(e){e.haptics=fB(),e.tilt=mB(e.physics),lW(e),db(e,()=>ze(e,!0));let{pole:t,stance:n,jump:r,liftExit:i}=e.ui.touchButtons();i&&uW(e,i,()=>{e.haptics.tap(),d(e)}),t&&dW(e,t),n&&fW(e,n),r&&pW(e,r)}var hW=.05,gW=.001,_W=.4,vW=.53;function yW(e,t){let{clock:n,quality:r}=e;n.fpsFrames++,n.fpsAccum+=t,n.fpsAccum<_W||(n.fps=n.fpsFrames/n.fpsAccum,n.fpsFrames=0,n.fpsAccum=0,e.ui.setFpsLow(n.fps<(r.pacer.cap||60)*vW))}function bW(e,t,n){let{quality:r,settings:i}=e,a=i.quality===`auto`&&!e.captureMode&&!e.frozen&&e.started&&!e.clip.recording,o=performance.now();if(a&&r.gpuTimer.begin(),QH(e,n,!0),a){r.gpuTimer.end();let n=r.governor.sample(t,performance.now()-o,r.gpuTimer.poll());n&&T(e,n)}e.clock.framesDrawn++}function xW(e){let{clock:t,quality:n}=e,r=i=>{if(document.hidden){t.rafParked=!0;return}if(requestAnimationFrame(r),!n.pacer.shouldDraw(i))return;let a=Math.max(gW,(i-t.lastNow)/1e3),o=Math.min(hW,a);t.lastNow=i,eW(e,o),yW(e,a),e.userPaused?e.pauseRedraw&&(e.pauseRedraw=!1,QH(e,.016,!1)):bW(e,i,o)};document.addEventListener(`visibilitychange`,()=>{document.hidden?(e.clip.cancel(),e.audio.ctx?.suspend().catch(()=>{})):(t.lastNow=performance.now(),n.pacer.reset(),n.governor.hold(t.lastNow),e.userPaused||e.audio.ctx?.resume().catch(()=>{}),t.rafParked&&(t.rafParked=!1,requestAnimationFrame(r)))}),requestAnimationFrame(r)}var SW=`modulepreload`,CW=function(e,t){return new URL(e,t).href},wW={},TW=function(e){return e.pathname.endsWith(`.css`)},EW=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},DW=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=CW(t,n);let r=s(t),i=TW(r);return EW(wW,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:SW,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},OW=64,kW=1536,AW=1800,jW=2600;function MW(e){let{scene:t,renderer:n,terrainData:r}=e;e.trackBuffer=new eI(n,OW,kW),e.terrainSys=Sz(r,e.trackBuffer),t.add(e.terrainSys.group),e.skySys=MF(r),t.add(e.skySys.skyMesh),t.add(e.skySys.valleyCloudMesh),e.propsSys=jv(r),t.add(e.propsSys.group),e.particles=new xC(r.textures.powderPuff,AW,jW),e.particles.addRidgeSnowBanners(r.meta.peaks),t.add(e.particles.group);let a=Object.create(r);a.sampleHeight=(t,n)=>e.liftTransfer?e.liftTransfer.surfaceHeight(t,n):r.sampleHeight(t,n),e.skiRig=PP(a),e.fly.cam=ib(e.camera,r),t.add(e.skiRig.group),e.physics=new e.PhysicsClass(r,e.propsSys.colliders,e.propsSys.kickers),e.gear=p(e.params);let{propsSys:o,physics:s}=e;o.resort&&(e.liftTransfer=$s({terrainData:r,resort:o.resort,physics:s,colliders:o.colliders,markWorldOpaque:i}),e.npcSkiers=NS({terrainData:r,resort:o.resort,colliders:o.colliders,colliderGrid:s.colliderGrid,markWorldOpaque:i}),t.add(e.npcSkiers.group)),kt(e),e.game=bR(e,()=>kt(e)),e.clip=eB(e)}function NW(e,t){let n=e.game.byId.get(t.id);if(e.gearUI.close(),n){c(e,n);return}let r=t.points,i=Math.min(r.length-2,2),a=Math.atan2(r[i+1][0]-r[i][0],-(r[i+1][1]-r[i][1]));Ve(e),e.liftRide&&d(e),Je(e,r[i][0],r[i][1],a,t.name||`Трасса`)}function PW(e){e.gearUI=bb({gear:e.gear,resort:e.terrainData.meta.resort,onChange:()=>{ie(e.gear),kt(e)},onOpen:()=>Rt(e,!0),onClose:()=>Rt(e,!1),onRide:t=>re(e,t),onPiste:t=>NW(e,t),isPisteHidden:t=>e.game.isSecretHidden(t.id)}),e.minimap=Gb(e.terrainData,e.game.mapProgress()),e.game.subscribe(()=>e.minimap.setProgress(e.game.mapProgress())),e.terrainData.meta.resort&&e.ui.setResort(e.terrainData.meta.resort)}function FW(e){let{settings:t,physics:n}=e;e.audio=new zy,e.terrainData.meta.resort&&e.audio.setResort(e.terrainData.meta.resort),O(t,e.params),n.smoothCarve=t.smoothCarve,Az(e,t.avalanches,!1),e.audio.setVolume(t.volume),e.ui.setMuted(t.volume<=.001),e.post=new vA(e.renderer,Math.round(window.innerWidth*e.dpr),Math.round(window.innerHeight*e.dpr)),P(e),a(e,t.quality),e.params.get(`settings`)===`1`&&st(e,!0),e.ui.setGamepad(YU())}function IW(e){let{terrainData:t}=e,n=e.propsSys.resort?.lifts??[],r=[];for(let e of K.liftTopZones??[]){let i=n.find(t=>t.name===e.lift)?.exit;if(!i)continue;let a=t.sampleTerrain(i.x,i.z);r.push({id:e.id,name:e.name,subtitle:i.piste?`Выход с канатки ${e.lift} на трассу «${i.piste}»`:`Выход с канатки ${e.lift}`,x:i.x,z:i.z,yaw:i.yaw,elev:t.sampleHeight(i.x,i.z),slopeDeg:Math.round(Math.acos(Math.min(1,Math.abs(a.ny)))*1800/Math.PI)/10})}t.meta.dropZones.unshift(...r)}function LW(e){let{params:t,terrainData:n}=e,r=n.meta.dropZones.findIndex(e=>e.id===(t.get(`zone`)??K.startZone));r>=0&&(e.zoneIdx=r);let i=Ue.findIndex(e=>e.id===t.get(`light`));i>=0&&(e.lightIdx=i);let a=ve.indexOf(t.get(`cam`));a>=0&&(e.camModeIdx=a),_(e,e.lightIdx),Mt(e,e.camModeIdx),ue(e,e.zoneIdx),Vt(e,e.hudMode);let o=t.get(`demo`);o&&rU(e,o),sU(e),RW(e)}function RW(e){let{hash:t}=window.location;if(!t)return;let n=e.game.acceptChallenge(t);n?(c(e,n.course),e.ui.toast(`Вызов: обгони ${tR(n.ms)}`,4)):t.startsWith(`#vyzov=`)&&e.ui.toast(`Ссылка на вызов повреждена`,3.2)}function zW(e){window.addEventListener(`resize`,()=>{let t=window.innerWidth,n=window.innerHeight;e.renderer.setSize(t,n,!1),e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.post.resize(Math.round(t*e.dpr),Math.round(n*e.dpr)),e.pauseRedraw=!0,ce(e)}),window.addEventListener(`hashchange`,()=>{window.location.hash.startsWith(`#vyzov=`)&&window.location.reload()}),window.addEventListener(`gamepadconnected`,()=>{e.ui.setGamepad(YU()),e.ui.toast(`Геймпад подключён: стики ведут и смотрят`,2.8)}),window.addEventListener(`gamepaddisconnected`,()=>e.ui.setGamepad(YU()))}async function BW(e){let t=xe();t.optics=xV(),t.ui=e(t),ae(t);try{t.ui.setLoading(`Загружаем рельеф, трассы и канатки ${K.nameOf}...`),t.terrainData=await new xi().load(`./assets`,K.id),await Dp(),t.sceneDoc=t.params.get(`scene`)===`off`?Ct(K.id):et(K.id),wl(t.sceneDoc),t.PhysicsClass=await Yk(t.params),t.controls=zB(t),MW(t),IW(t),t.ui.buildZoneMenu(t.terrainData.meta.dropZones),PW(t),FW(t),LW(t),t.started&&t.ui.hideStart(),t.ui.hideLoader(),TU(t),t.ui.bind(t.controls),FU(t),NB(t),mW(t),zW(t),xW(t),(t.params.get(`editor`)===`1`||t.studio)&&DW(()=>import(`./editor-aBxC0nC1.js`).then(e=>e.openEditor(t)),__vite__mapDeps([0,1,2]),import.meta.url).catch(e=>console.error(`__EDITOR_ERROR__`,e))}catch(e){console.error(`__BOOT_ERROR__`,e),t.ui.bootFailed(e.message)}}var VW={powder:`Целина`,packed:`Плотный снег`,crust:`Наст`,ice:`Лёд`,granite:`Камни`,corn:`Весенний снег`,groomed:`Вельвет`},HW={GLIDE:`Скольжение`,CARVE:`Карвинг`,FLAT:`Плоская лыжа`,POLE:`Толчок`,SKID:`Занос`,HOLD:`Стоп`,SLIP:`Боковое`,UPHILL:`В гору`,AIR:`В воздухе`},UW={morning:`Утро`,noon:`Полдень`,afternoon:`День`,alpenglow:`Закат`,storm:`Метель`},WW={gopro:`На шлеме`,chesty:`На груди`,clean:`Из глаз`,third:`Сзади`},GW={auto:`Авто`,high:`Высокое`,med:`Среднее`,low:`Низкое`},KW=[`высокое`,`среднее`,`низкое`],qW={STOMPED:`Чисто`,SKETCHY:`На грани`,WIPEOUT:`Падение`,SWITCH:`Свитч`,"TO SWITCH":`в свитч`,BACKFLIP:`Сальто назад`,"DOUBLE BACKFLIP":`Двойное сальто назад`,FRONTFLIP:`Сальто вперёд`,"DOUBLE FRONTFLIP":`Двойное сальто вперёд`,"MUTE GRAB":`Захват`,"CLIFF DROP":`Прыжок со скалы`},JW={TREE:`дерево`,ROCK:`камень`,BUILDING:`здание`,AFRAME:`домик`,CAPSULE:`капсула`,DOME:`купол`,GROOMER:`ратрак`,LOG:`бревно`,SHED:`сарай`,SIDING:`стена`,YURT:`юрта`,PYLON:`опора`},YW=e=>String(e).replace(`.`,`,`),XW={over_rotated:`Перекрут при приземлении`,inverted:`Приземление вверх ногами`,avalanche:`Накрыла лавина`},ZW={clean:`Чисто`,sketchy:`На грани`,switch:`Свитч`,to_switch:`в свитч`,grab:`Захват`,drop:`Прыжок`,flip_back_1:`Сальто назад`,flip_back_2:`Двойное сальто назад`,flip_front_1:`Сальто вперёд`,flip_front_2:`Двойное сальто вперёд`};function QW(e){if(XW[e])return XW[e];let[t,n]=e.split(`:`);return t===`impact`?`Жёсткий удар, ${n} м/с`:t===`edge`?`Зацеп кантом, ${n}°`:t===`struck`?`Столкновение: ${JW[n.toUpperCase()]||`препятствие`}`:`Падение`}function $W(e){if(ZW[e])return ZW[e];let[t,n]=e.split(`_`);return t===`cork`?`Корк ${n}°`:t===`spin`?`${n}°`:e}var eG=e=>e===e.toLowerCase();function tG(e){if(!e)return`Падение`;if(eG(e))return QW(e);if(e===`OVER-ROTATED LANDING`)return`Перекрут при приземлении`;if(e===`INVERTED IMPACT`)return`Приземление вверх ногами`;if(e===`ENGULFED BY SLAB AVALANCHE`)return`Накрыла лавина`;let t=e.match(/^FLAT IMPACT \((\d+) m\/s\)/);if(t)return`Жёсткий удар, ${t[1]} м/с`;let n=e.match(/^CAUGHT EDGE \((\d+)°/);if(n)return`Зацеп кантом, ${n[1]}°`;let r=e.match(/^STRUCK (.+)$/);return r?`Столкновение: ${JW[r[1]]||`препятствие`}`:`Падение`}function nG(e){if(qW[e])return qW[e];let t=e.match(/^CORK (\d+)$/);return t?`Корк ${t[1]}°`:e}function rG(e){let t=e.split(`|`);if(t[0]===`wipeout`)return`Падение · ${QW(t.slice(1).join(`|`))}`;let n=t[t.length-1].startsWith(`air:`)?t.pop().slice(4):null,r=t.map($W);return n?`${r.join(` · `)} · ${YW(n)} м`:r.join(` · `)}function iG(e){if(eG(e))return rG(e);if(e.startsWith(`WIPEOUT · `))return`Падение · ${tG(e.slice(10))}`;let t=e.match(/\(([\d.]+)m AIR\)$/),n=(t?e.slice(0,t.index).trim():e).split(` · `).map(nG);return t?`${n.join(` · `)} · ${YW(t[1])} м`:n.join(` · `)}function aG(e){return e>=1e3?`${YW((e/1e3).toFixed(1))} км`:`${Math.round(e)} м`}var oG=3.6,sG=.16,cG=`WASD летишь · Пробел и Q выше и ниже · Shift быстрее · F или клик телепорт в метку · Enter сесть · V выйти`,lG=`Слева летишь, справа смотришь · «Сесть» переносит в метку`;function uG(e,t){let n=q(`b`),r=q(`span`),i=q(`i`),a=q(`div`,{class:`plate-track`},i),o=q(`div`,{class:`plate ${e}`,role:t,hidden:!0},n,r,a),s=!1;return{node:o,title:mt(n),sub:mt(r),fill:Ze(i,`transform`),setTrack(e){a.hidden=!e},show(e){e!==s&&(s=e,o.hidden=!e)}}}function dG(){let e=uG(`plate-danger`,`alert`),t=uG(`plate-danger`,`status`),n=uG(`plate-mode`,`status`),r=uG(`plate-ride`,`status`),i=q(`div`,{class:`toast`,role:`status`,hidden:!0}),a=q(`div`,{class:`air-badge`,hidden:!0}),o=q(`span`),s=Et({class:`btn clip-btn`,hidden:!0},q(`kbd`,{class:`only-keys`,text:`B`}),o);n.node.append(s);let c=mt(o),l=ft(s,`is-recording`),u=q(`div`,{id:`alerts`},e.node,r.node,n.node,t.node,a,i);e.setTrack(!1),t.setTrack(!1),e.title(`Лавина`);let d=mt(i),f=mt(a),p=ft(i,`is-trick`),m=``,h=-1/0,g=window.matchMedia(`(pointer: coarse)`),_=(e,t)=>{let{fly:r,replay:i,physics:a}=e;if(n.show(r.active||i.active),r.active)n.title(e.flyHint?.title??`Полёт над картой`),n.sub(e.flyHint?.sub??(g.matches?lG:cG)),n.setTrack(!1);else if(i.active){let e=Math.round(a.replayFrames.length/30);n.title(`Повтор спуска`),n.sub(`${e} с записи · P или Esc выйти`),n.setTrack(!0),n.fill(`scaleX(${t.replayProgress.toFixed(3)})`)}let o=i.active&&e.clip.supported;s.hidden===o&&(s.hidden=!o),o&&(l(e.clip.recording),c(e.clip.recording?`Запись · ${e.clip.secondsLeft} с`:`Клип 15 с`))},v=(t,n)=>{let{avalanche:r,state:i}=t.physics,a=r.active&&!n;if(e.show(a),!a)return;let o=(i.x-r.originX)*r.dirX+(i.z-r.originZ)*r.dirZ,s=Math.max(0,Math.round(o-r.frontDist));e.sub(`${Math.round(r.speed*3.6)} км/ч · ${s>0?`${s} м за спиной`:`накрывает: уходи вбок`}`)},y=(e,t)=>{let n=!t&&!e.grounded&&e.airTime>sG&&!e.crashed;if(a.hidden=!n,!n)return;let r=Math.round(Math.abs(e.airYaw)*180/Math.PI),i=[`${e.airTime.toFixed(1).replace(`.`,`,`)} с`,`${e.peakAirHeight.toFixed(1).replace(`.`,`,`)} м`];r>=30&&i.push(`${r}°`),e.grabbing&&i.push(`захват`),f(i.join(` · `))},b=(e,t)=>{let n=t-e.lastTrickTime,r=m&&t<h,a=e.lastTrickText&&n>=0&&n<oG&&!e.crashed;i.hidden=!(r||a),r?(d(m),p(!1)):a&&(d(iG(e.lastTrickText)),p(!0))};return{root:u,toast(e,t,n){m=e,h=n+t,d(e),p(!1),i.hidden=!1},showRide(e,t){r.title(e),r.sub(t),r.fill(`scaleX(0)`),r.show(!0)},setRideLabel:e=>r.sub(e),setRideProgress:e=>r.fill(`scaleX(${Math.min(1,e).toFixed(3)})`),hideRide:()=>r.show(!1),bindClip(e){s.addEventListener(`click`,e)},bindCrash(e){t.node.classList.add(`is-action`),t.node.addEventListener(`click`,e)},update(e,n){let{physics:r,fly:i,replay:a}=e,o=r.state,s=i.active||a.active;_(e,n),v(e,s),y(o,s),b(o,n.now);let c=!s&&o.crashed;t.show(c),c&&(t.title(tG(o.crashReason)),t.sub(g.matches?`Нажми, чтобы встать`:`R или клик, чтобы встать`))}}}var fG=`© OpenStreetMap · Copernicus Sentinel-2 · ESA WorldCover · SRTM`,pG=[`Contains modified Copernicus Sentinel data 2026`,`© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, CC BY 4.0`];function mG(e){return[e?.attribution,...pG].filter(Boolean).join(` · `)}function hG(){let e=q(`span`,{class:`credits-full`,hidden:!0}),t=Et({class:`credits-line`,text:fG,title:`Источники данных`,"aria-expanded":`false`,onclick:()=>{e.hidden=!e.hidden,t.setAttribute(`aria-expanded`,String(!e.hidden))}});return{root:q(`footer`,{id:`credits`,role:`contentinfo`,"aria-label":`Источники данных`},e,t),setResort(t){e.textContent=mG(t)}}}var gG=[`С`,`СВ`,`В`,`ЮВ`,`Ю`,`ЮЗ`,`З`,`СЗ`],_G=2,vG=180,yG=34,bG=14,xG=.62,SG=new t,CG=e=>Math.atan2(Math.sin(e),Math.cos(e));function wG(){let e=q(`b`),t=q(`span`),n=q(`div`,{class:`horizon-peak`},q(`i`),e,t),r=``;return{node:n,show(i,a,o){n.style.left=`${i.toFixed(1)}%`;let s=`${a.name}|${Math.round(o/100)}`;s!==r&&(r=s,e.textContent=a.name,t.textContent=`${a.altLabel.replace(`m`,` м`)} · ${aG(o)}`),n.hidden=!1},hide(){n.hidden=!0}}}function TG(){let e=gG.map((e,t)=>({bearing:t/gG.length*Math.PI*2,node:q(`span`,{class:t%2?`horizon-mark`:`horizon-mark major`,text:e})})),t=Array.from({length:_G},wG);return{root:q(`div`,{id:`horizon`,"aria-hidden":`true`},e.map(e=>e.node),t.map(e=>e.node)),update(n,r){let i=-SG.setFromQuaternion(n.quaternion,`YXZ`).y,a=Math.atan(Math.tan(Nt.degToRad(n.fov*.5))*n.aspect)*xG;for(let t of e){let e=CG(t.bearing-i),n=Math.abs(e)<a;t.node.hidden=!n,n&&(t.node.style.left=`${(50+e/a*50).toFixed(1)}%`)}let o=[];for(let e of r||[]){let t=e.x-n.position.x,r=e.z-n.position.z,s=Math.hypot(t,r);if(s<vG)continue;let c=50+CG(Math.atan2(t,-r)-i)/a*50;c>bG&&c<86&&o.push({peak:e,dist:s,pct:c})}o.sort((e,t)=>t.peak.elev-e.peak.elev);let s=[];for(let e of o){if(s.length===_G)break;s.some(t=>Math.abs(t.pct-e.pct)<yG)||s.push(e)}t.forEach((e,t)=>s[t]?e.show(s[t].pct,s[t].peak,s[t].dist):e.hide())}}}var EG=4,DG=1.5,OG=2300,kG=3050;function AG(e){let t=q(`b`,{text:`–`});return{node:q(`div`,{class:`stat`},q(`span`,{text:e}),t),write:mt(t)}}function jG(){let e=Pe(`path`,{d:`M12 4l4 9h-3v7h-2v-7H8z`,class:`dial-arrow`});return{svg:Pe(`svg`,{viewBox:`0 0 24 24`,class:`fall-dial`,role:`img`,"aria-label":`Линия падения склона`},Pe(`circle`,{cx:12,cy:12,r:11,class:`dial-ring`}),e),arrow:e}}function MG(){let e=q(`span`,{class:`speed-value`,text:`00`}),t=q(`i`),n=q(`i`),r=q(`div`,{class:`jump-meter`,"aria-hidden":`true`},n),i=AG(`Высота`),a=AG(`Уклон`),o=AG(`Кант`),s=AG(`Спуск`),c=q(`span`,{class:`tag tag-surface`}),l=q(`span`,{class:`tag`}),u=q(`span`,{class:`tag tag-switch`,text:`Свитч`,hidden:!0}),d=jG(),f=q(`div`,{id:`instrument`,"data-map-anchor":!0},r,q(`div`,{class:`height-rail`,title:`Положение на склоне`},t),q(`div`,{class:`instrument-body`},q(`div`,{class:`speed`},e,q(`span`,{class:`speed-unit`,text:`км/ч`})),q(`div`,{class:`stats`},i.node,a.node,o.node,s.node),q(`div`,{class:`tags`},c,l,u)),d.svg),p=mt(e),m=mt(c),h=mt(l),g=Ze(t,`bottom`),_=Ze(n,`transform`),v=Ze(d.arrow,`transform`),y=Ze(d.arrow,`opacity`),b=e=>{c.dataset.surface!==e&&(c.dataset.surface=e)},x=ft(r,`on`),S=OG,C=kG,w=null,T=e=>{let t=Math.round(e||0);o.write(Math.abs(t)<EG?`ровно`:`${Math.abs(t)}° ${t>0?`П`:`Л`}`)};return{root:f,setRange(e){let t=e.lifts.flatMap(e=>[e.baseElev,e.topElev]);S=Math.min(...t),C=Math.max(...t)},updateJump(e,t){x(t),t&&_(`scaleX(${e.toFixed(2)})`)},update(e,t){let n=e.state,r=e.altitude??n.y;p(String(Math.round(e.speedKmh??n.speed*3.6)).padStart(2,`0`)),i.write(`${Math.round(r)} м`),a.write(`${Math.round(n.slopeDeg)}°`),T(n.edgeDeg),s.write(`${Math.round(t.state.verticalDropped)} м`);let o=Math.min(1,Math.max(0,(r-S)/Math.max(1,C-S)));g(`${(o*100).toFixed(0)}%`);let c=n.grounded?n.surface.id:`air`;b(c),m(n.grounded?VW[c]||n.surface.id:`В воздухе`),h(HW[n.grounded?n.stanceMode||`GLIDE`:`AIR`]||``),!!n.isSwitch!==w&&(w=!!n.isSwitch,u.hidden=!w);let l=n.slopeDeg<DG;y(l?`0.25`:`1`),v(`rotate(${l?0:Math.round(n.fallAngleDeg||0)}deg)`)}}}var NG={novice:[`Зелёная`,`#2f9e44`],easy:[`Синяя`,`#1c64d8`],intermediate:[`Красная`,`#d9262e`],advanced:[`Чёрная`,`#15181d`],freeride:[`Фрирайд`,`#f08c00`]},PG={ski:`на лыжах`,board:`на сноуборде`};function FG(e,t,n){let r=t.discipline(),i=t.records.bestMs(e.id,r),[a,o]=NG[e.difficulty]||NG.easy,s=q(`i`,{class:`course-swatch`,title:a});s.style.background=o;let c=Et({class:`course-open`,onclick:()=>n.ride(e.id),"aria-label":`${e.name}, ${a}, на старт`},s,q(`span`,{class:`course-name`},q(`b`,{text:e.name}),q(`small`,{text:`${Math.round(e.length)} м · перепад ${Math.round(e.drop)} м`})),q(`span`,{class:`course-best${i===null?` is-empty`:``}`,text:i===null?`–`:tR(i)})),l=i===null?null:Et({class:`course-share`,title:`Скопировать ссылку-вызов`,"aria-label":`Вызвать друга на трассу ${e.name}`,text:`Вызов`,onclick:()=>n.share(e.id)});return q(`div`,{class:`course-row${t.records.isDone(e.id)?` is-done`:``}`},c,l)}function IG(){let e=q(`p`,{class:`courses-summary`}),t=q(`div`,{class:`course-rows`}),n=q(`div`,{class:`course-list`},e,t),r=null,i=null,a=()=>{if(!r)return;let n=r.records.counts();e.textContent=`Пройдено ${n.done} из ${n.total} · тропы ${n.foundSecrets} из ${n.totalSecrets} · время ${PG[r.discipline()]}`;let a=r.courses.filter(e=>!e.secret||r.records.isFound(e.id));t.replaceChildren(...a.map(e=>FG(e,r,i)))};return{root:n,refresh:a,bind(e,t){r=e,i={ride:e=>t.rideCourse(e),share:e=>t.shareChallenge(e)},r.subscribe(()=>{n.isConnected&&a()})}}}var LG={gear:`M6 3l12 18M18 3L6 21M4 7l3-2M17 19l3-2M20 7l-3-2M7 19l-3-2`,lift:`M2 6l20-3M12 4.5V10M7 10h10l1 6H6zM6 16v3h12v-3`,map:`M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14`,fly:`M12 3l2 7 7 3-7 1-2 7-2-7-7-1 7-3z`,replay:`M4 5v6h6M5 11a8 8 0 1 1 1 6`,pause:`M8 5v14M16 5v14`,play:`M7 4l13 8-13 8z`,start:`M3 20l6-10 4 5 3-4 5 9zM9 10V4l5 2-5 2`,sliders:`M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4`,avalanche:`M3 19l7-13 3 5 2-2 6 10zM8 19l3-4 3 4`,keys:`M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8`,close:`M6 6l12 12M18 6L6 18`,sound:`M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6`};function RG(e){return Pe(`svg`,{viewBox:`0 0 24 24`,class:`ico`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},Pe(`path`,{d:LG[e]}))}function zG(){let e=e=>Pe(`path`,{d:e,fill:`none`,stroke:`var(--felt)`,"stroke-width":`3.2`,"stroke-linecap":`round`});return Pe(`svg`,{viewBox:`0 0 64 64`,class:`brand-mark`,"aria-hidden":`true`},Pe(`path`,{d:`M12 50L32 14l20 36z`,fill:`var(--snow)`}),Pe(`path`,{d:`M32 14l-7 13 5-2 3 5 5-1z`,fill:`var(--lake)`}),e(`M12 50C4 50 3 38 11 37c5-.6 7 6 2.5 7.6`),e(`M52 50c8 0 9-12 1-13-5-.6-7 6-2.500 7.600`))}var BG=[`auto`,`high`,`med`,`low`],VG=[60,30];function HG(e,t,n){let r=t.map(e=>Et({class:`seg`,"aria-pressed":`false`,text:e.text,onclick:()=>n(e.value)}));return{node:q(`div`,{class:`set-row`},q(`span`,{class:`set-label`,text:e}),q(`div`,{class:`segments`,role:`group`,"aria-label":e},r)),set(e){r.forEach((n,r)=>{let i=t[r].value===e;n.classList.toggle(`active`,i),n.setAttribute(`aria-pressed`,String(i))})}}}function UG(e,t){let n=Et({class:`switch`,role:`switch`,"aria-checked":`false`,"aria-label":e,onclick:t},q(`i`));return{node:q(`div`,{class:`set-row set-row-inline`},q(`span`,{class:`set-label`,text:e}),n),set(e){n.classList.toggle(`on`,e),n.setAttribute(`aria-checked`,String(e))}}}function WG(e,t,n,r,i){let a=q(`input`,{type:`range`,min:t,max:n,step:r,"aria-label":e}),o=q(`output`,{class:`set-value`});a.addEventListener(`input`,()=>i(parseInt(a.value,10)));let s=mt(o);return{node:q(`label`,{class:`set-row`},q(`span`,{class:`set-label`},e,o),a),set(e,t){document.activeElement!==a&&(a.value=String(e)),s(t)}}}var GG=(e,...t)=>q(`section`,{class:`set-group`},q(`h3`,{text:e}),t);function KG(e){let t=e.msaa>0?`${e.msaa}× MSAA`:`FXAA`,n=e.fastOptics?`упрощённые эффекты`:`лучи и свечение`;return`${e.quality===`auto`?`сейчас ${KW[e.tier]} · `:``}${e.renderW}×${e.renderH} · ${t} · ${n}`}function qG(){let e=null,t=(t,...n)=>e&&e[t](...n),n=HG(`Качество графики`,BG.map(e=>({value:e,text:GW[e]})),e=>t(`setQuality`,e)),r=q(`p`,{class:`set-note`}),i=HG(`Лимит кадров`,VG.map(e=>({value:e,text:`${e} к/с`})),e=>t(`setFrameCap`,e)),a=UG(`Смаз в движении`,()=>t(`toggleMotionBlur`)),o=HG(`Время суток`,Ue.map((e,t)=>({value:t,text:UW[e.id]||e.id})),e=>t(`setLightIdx`,e)),s=HG(`Камера`,ve.map((e,t)=>({value:t,text:WW[e]})),e=>t(`setCameraIdx`,e)),c=UG(`Звук`,()=>t(`toggleMute`)),l=WG(`Громкость`,0,100,1,e=>t(`setVolume`,e)),u=WG(`Чувствительность взгляда`,40,220,5,e=>t(`setLookSens`,e)),d=UG(`Инверсия по вертикали`,()=>t(`toggleInvertY`)),f=UG(`Плавный карвинг`,()=>t(`toggleSmoothCarve`)),p=UG(`Лавины`,()=>t(`toggleAvalanches`)),m=UG(`Лёгкий режим (около 40 км/ч)`,()=>t(`toggleBeginner`)),h=UG(`Руль наклоном телефона`,()=>t(`toggleTilt`));h.node.classList.add(`touch-only-row`);let g=q(`p`,{class:`set-note`,text:`Геймпад не подключён`}),_=Et({class:`btn btn-quiet`,text:`Сбросить настройки`,onclick:()=>t(`resetSettings`)}),v=mt(r),y=mt(g);return{root:q(`div`,{class:`settings`},GG(`Графика`,n.node,r,i.node,a.node),GG(`Вид`,o.node,s.node),GG(`Звук`,c.node,l.node),GG(`Управление`,m.node,h.node,u.node,d.node,f.node,g),GG(`Гора`,p.node,_)),bind(t){e=t},sync(e){n.set(e.quality),v(KG(e)),i.set(e.frameCap),a.set(e.motionBlur),l.set(Math.round(e.volume*100),`${Math.round(e.volume*100)}%`),u.set(Math.round(e.lookSens*100),`${e.lookSens.toFixed(1).replace(`.`,`,`)}×`),d.set(e.invertY),f.set(e.smoothCarve),p.set(e.avalanches),m.set(e.beginner),h.set(e.tilt)},setMuted:e=>c.set(!e),setLight:e=>o.set(e),setCamera:e=>s.set(e),setGamepad:e=>y(e?`Геймпад: ${e}`:`Геймпад не подключён`)}}var JG=[{icon:`start`,text:`На старт`,run:`respawn`,key:`R`},{icon:`gear`,text:`Снаряжение`,run:`openGear`,key:`I`},{icon:`map`,text:`Трассы`,run:`openMap`},{icon:`lift`,text:`Канатка`,run:`useLift`,key:`K`},{icon:`fly`,text:`Полёт`,run:`toggleFly`,key:`V`},{icon:`replay`,text:`Повтор`,run:`toggleReplay`,key:`P`},{icon:`avalanche`,text:`Лавина`,run:`releaseAvalanche`,key:`G`}],YG=[[`На лыжах`,[[`A D`,`повороты`],[`W`,`толчок, стойка вперёд`],[`S`,`вес назад`],[`Shift`,`торможение`],[`Q E`,`попеременный толчок`],[`F`,`группировка`]]],[`В воздухе`,[[`Пробел`,`прыжок, удерживай для силы`],[`W S`,`сальто`],[`Q E`,`вращение`],[`F`,`захват лыжи`],[`X`,`стойка спиной вперёд`]]],[`Взгляд`,[[`Мышь`,`смотреть`],[`Клик`,`захватить курсор`],[`L`,`взгляд по центру`],[`C`,`камера`],[`H`,`скрыть приборы`]]],[`Курорт`,[[`1–6`,`точки старта`],[`K`,`канатка`],[`I`,`снаряжение`],[`N`,`мини-карта`],[`V`,`полёт`],[`P`,`повтор`],[`B`,`клип в повторе`]]],[`Мир`,[[`T`,`время суток`],[`G`,`лавина`],[`M`,`звук`],[`O`,`настройки`],[`R`,`встать, на старт`],[`Esc`,`пауза`]]]];function XG(){return q(`div`,{class:`keys-list`},YG.map(([e,t])=>q(`section`,{class:`set-group`},q(`h3`,{text:e}),q(`dl`,null,t.map(([e,t])=>[q(`dt`,null,e.split(` `).map(e=>q(`kbd`,{text:e}))),q(`dd`,{text:t})])))))}function ZG(){let e=qG(),t=XG(),n=IG(),r=q(`p`,{class:`menu-place`}),i=Et({class:`btn btn-primary menu-resume`},RG(`play`),q(`span`,{text:`Продолжить`}),q(`kbd`,{class:`only-keys`,text:`Esc`})),a=JG.map(e=>({...e,node:Et({class:`menu-action`},RG(e.icon),q(`span`,{text:e.text}),e.key?q(`kbd`,{class:`only-keys`,text:e.key}):null)})),o=Et({class:`menu-tab`,role:`tab`},RG(`sliders`),q(`span`,{text:`Настройки`})),s=Et({class:`menu-tab only-keys`,role:`tab`},RG(`keys`),q(`span`,{text:`Клавиши`})),c=Et({class:`menu-tab`,role:`tab`},RG(`map`),q(`span`,{text:`Трассы`})),l=q(`div`,{class:`menu-panel`,role:`tabpanel`},e.root),u=Et({class:`menu-close`,"aria-label":`Закрыть`,title:`Закрыть (Esc)`},RG(`close`)),d=q(`div`,{class:`menu-card`},q(`div`,{class:`menu-side`},q(`header`,{class:`menu-head`},q(`h2`,{text:`Пауза`}),r),i,q(`div`,{class:`menu-actions`},a.map(e=>e.node))),q(`div`,{class:`menu-main`},q(`div`,{class:`menu-tabs`,role:`tablist`},o,s,c),l),u),f=q(`div`,{id:`pauseMenu`,role:`dialog`,"aria-modal":`true`,"aria-label":`Пауза`,hidden:!0},d),p=mt(r),m=r=>{let i=[[o,e.root,`settings`],[s,t,`keys`],[c,n.root,`courses`]],[,a]=i.find(e=>e[2]===r)||i[0];for(let[e,t]of i)e.classList.toggle(`active`,t===a),e.setAttribute(`aria-selected`,String(t===a));a===n.root&&n.refresh(),l.replaceChildren(a),l.scrollTop=0};m(`settings`),o.addEventListener(`click`,()=>m(`settings`)),s.addEventListener(`click`,()=>m(`keys`)),c.addEventListener(`click`,()=>m(`courses`));for(let e of[`mousedown`,`pointerdown`,`wheel`,`touchstart`])f.addEventListener(e,e=>e.stopPropagation(),{passive:!0});return{root:f,settings:e,courses:n,setPlace:p,bind(t){e.bind(t),i.addEventListener(`click`,()=>t.resume()),u.addEventListener(`click`,()=>t.resume());for(let e of a)e.node.addEventListener(`click`,()=>t[e.run]());f.addEventListener(`click`,e=>{e.target===f&&t.resume()})},setOpen(e,t){f.hidden=!e,e&&m(t)}}}function QG(e){if(e.versus!==null){let t=e.ms-e.versus;return t<0?`Вызов выигран · ${nR(t)} с`:`Вызов не взят · ${nR(t)} с`}return e.previous===null?`Первый результат на этой трассе`:e.improved?`Новый рекорд · ${nR(e.ms-e.previous)} с`:e.ms===e.previous?`Ровно в рекорд`:`${nR(e.ms-e.previous)} с к рекорду ${tR(e.previous)}`}function $G(e,t){return e.versus===null?e.best===null?t?`Рекорда пока нет`:`Время пойдёт на линии старта`:`Рекорд ${tR(e.best)}`:`Вызов: обгони ${tR(e.versus)}`}function eK(){let e=q(`b`,{class:`run-name`}),t=q(`span`,{class:`run-time`}),n=q(`span`,{class:`run-note`}),r=q(`i`),i=q(`div`,{class:`plate plate-run`,role:`timer`,hidden:!0},q(`div`,{class:`run-row`},e,t),n,q(`div`,{class:`plate-track`},r)),a=q(`span`,{class:`run-note`}),o=q(`b`,{class:`finish-time`}),s=q(`span`,{class:`finish-note`}),c=Et({class:`btn finish-btn`},q(`kbd`,{class:`only-keys`,text:`R`}),q(`span`,{text:`Ещё раз`})),l=Et({class:`btn finish-btn`},q(`span`,{text:`Вызвать друга`})),u=q(`div`,{class:`plate plate-finish`,role:`status`,hidden:!0},a,o,s,q(`div`,{class:`finish-actions`},c,l)),d=mt(e),f=mt(t),p=mt(n),m=Ze(r,`transform`),h=ft(u,`is-record`),g=null,_=e=>{e!==g&&(g=e,u.hidden=!e,e&&(a.textContent=`Финиш · ${e.course.name}`,o.textContent=tR(e.ms),s.textContent=QG(e),h(e.improved)))};return{nodes:[i,u],bind(e){c.addEventListener(`click`,()=>e.resetRun()),l.addEventListener(`click`,()=>{g&&e.shareChallenge(g.course.id)})},update(e){let t=e.active?e:e.armed;i.hidden=!t,_(e.finish),t&&(d(t.course.name),f(tR(e.active?e.ms:0)),p($G(t,e.active)),m(`scaleX(${e.active?e.progress.toFixed(3):0})`))}}}var tK=-24e3,nK=24e3,rK=9e3,iK=150,aK=14,oK=1200,sK=200,cK=2600,lK=3,uK=.16;function dK(e){let t=new Float32Array(iK);for(let n=0;n<iK;n++){let r=nK-48e3*n/149,i=0;for(let t=0;t<aK;t++){let n=rK+14500*t/13;i=Math.max(i,e.sampleHeight(r,n))}t[n]=i}return t}function fK(e){let t=[],n=e.filter(e=>e.x>tK&&e.x<nK&&e.z>rK).sort((e,t)=>t.elev-e.elev);for(let e of n){let n=(nK-e.x)/48e3;if(!(n<.08||n>.92||t.some(e=>Math.abs(e.at-n)<uK))&&(t.push({at:n,peak:e}),t.length===lK))break}return t}function pK(e,t){let n=e.at*oK,r=t(e.at*149),i=e.at>.75?`end`:`start`,a=Pe(`text`,{x:n+(i===`end`?-7:7),y:r-12,"text-anchor":i,class:`ridge-label`});return a.textContent=`${e.peak.name} ${e.peak.altLabel.replace(`m`,` м`)}`,Pe(`g`,{},Pe(`path`,{d:`M${n} ${r-3}V${r-16}`,class:`ridge-tick`}),a)}function mK(e){let t=dK(e),n=Math.max(...t),r=154/Math.max(1,n-cK),i=e=>sK-Math.max(0,e-cK)*r,a=e=>i(t[Math.round(e)]),o=``;for(let e=0;e<iK;e++)o+=`${e?`L`:`M`}${(e/149*oK).toFixed(1)} ${i(t[e]).toFixed(1)}`;let s=fK(e.meta.peaks||[]).map(e=>pK(e,a));return Pe(`svg`,{class:`ridge`,viewBox:`0 0 ${oK} ${sK}`,preserveAspectRatio:`xMidYMax slice`,"aria-hidden":`true`},Pe(`path`,{d:`${o}L${oK} ${sK}L0 ${sK}Z`,class:`ridge-fill`}),Pe(`path`,{d:o,class:`ridge-line`}),...s)}var hK=e=>{let t=e%10;return e%100>=11&&e%100<=14?`канаток`:t===1?`канатка`:t>=2&&t<=4?`канатки`:`канаток`};function gK(e){let t=e.lifts.map(e=>e.baseElev),n=e.lifts.map(e=>e.topElev);return`${Math.round(Math.min(...t))}–${Math.round(Math.max(...n))} м`}function _K(){return q(`div`,{class:`start-resorts`,role:`group`,"aria-label":`Курорт`},Ot.map(({id:e,name:t})=>Et({class:e===K.id?`resort-pick active`:`resort-pick`,"aria-pressed":String(e===K.id),text:t,onclick:()=>{e!==K.id&&window.location.assign(St(e))}})))}function vK(){return!cb()||sb()?null:q(`p`,{class:`start-install`},q(`b`,{text:`Во весь экран: `}),q(`span`,{text:`кнопка «Поделиться», затем «На экран „Домой“». Открывай игру с иконки.`}))}var yK=(e,t)=>q(`div`,{class:`start-fact`},q(`b`,{text:e}),q(`span`,{text:t}));function bK(){let e=q(`p`,{class:`start-place`,text:`Терскей Ала-Тоо, Кыргызстан`}),t=q(`div`,{class:`start-facts`}),n=q(`div`,{class:`start-zones`,role:`radiogroup`,"aria-label":`Откуда начать спуск`}),r=q(`div`,{class:`start-ridge`}),i=q(`p`,{class:`start-credits`}),a=Et({class:`btn btn-primary start-go`},RG(`start`),q(`span`,{text:`На склон`}),q(`kbd`,{class:`only-keys`,text:`Enter`})),o=Et({class:`btn`},RG(`gear`),q(`span`,{text:`Снаряжение`})),s=Et({class:`btn`},RG(`sliders`),q(`span`,{text:`Настройки`})),c=q(`p`,{class:`start-hint`},q(`span`,{class:`only-keys`,text:`A и D ведут лыжи · W толкает палками · Пробел прыжок · Esc пауза`}),q(`span`,{class:`only-touch`,text:`Левая половина экрана ведёт, правая смотрит`})),l=q(`section`,{id:`startScreen`,"aria-label":`Начало игры`},r,q(`div`,{class:`start-column`},q(`div`,{class:`start-brand`},zG(),q(`span`,{text:`Горнолыжный симулятор`}),_K()),q(`h1`,{class:`start-title`,text:K.name}),e,t,q(`h2`,{class:`start-label`,text:`Откуда начнём`}),n,q(`div`,{class:`start-actions`},a,o,s),c,vK(),i)),u=[],d=mt(e);return{root:l,buildZones(e,t){n.replaceChildren(),u.length=0,e.forEach((e,r)=>{let i=Et({class:`zone-card`,role:`radio`,"aria-checked":`false`,onclick:()=>t(r)},q(`span`,{class:`zone-key`,text:String(r+1)}),q(`span`,{class:`zone-name`,text:e.name.replace(` — вершина`,``)}),q(`span`,{class:`zone-meta`,text:`${Math.round(e.elev)} м · ${e.slopeDeg}°`}));u.push(i),n.append(i)})},setActiveZone(e){u.forEach((t,n)=>{t.classList.toggle(`active`,n===e),t.setAttribute(`aria-checked`,String(n===e))})},setResort(e,n){d(e.region),t.replaceChildren(yK(String(e.lifts.length),hK(e.lifts.length)),yK(String(e.pistes.filter(e=>e.groomed).length),`участков трасс`),yK(gK(e),`высота`)),r.replaceChildren(mK(n)),i.textContent=mG(e)},bind(e){a.addEventListener(`click`,()=>e.startRun()),o.addEventListener(`click`,()=>e.openGearFromStart()),s.addEventListener(`click`,()=>e.openSettings())},hide(){l.classList.add(`is-hidden`)},setSuppressed(e){l.style.visibility=e?`hidden`:``}}}var xK=[{id:`btnGear`,icon:`gear`,label:`Снаряжение`,key:`I`,run:`openGear`},{id:`btnLift`,icon:`lift`,label:`Канатки`,key:`K`,run:`useLift`},{id:`btnMinimap`,icon:`map`,label:`Карта`,key:`N`},{id:`btnFly`,icon:`fly`,label:`Полёт`,key:`V`,run:`toggleFly`,desktop:!0},{id:`btnReplay`,icon:`replay`,label:`Повтор`,key:`P`,run:`toggleReplay`,desktop:!0}];function SK(){let e=q(`span`,{class:`place-name`,text:K.name}),t=Et({class:`place-btn`,"aria-haspopup":`true`,"aria-expanded":`false`,title:`Выбрать точку старта`},q(`i`,{class:`place-dot`}),e),n=q(`div`,{class:`place-menu`,role:`menu`}),r=q(`div`,{id:`place`},t,n),i={},a=q(`div`,{class:`tool-group`});for(let e of xK)i[e.id]=Et({id:e.id,class:e.desktop?`tool only-wide`:`tool`,title:`${e.label} (${e.key})`,"aria-label":e.label},RG(e.icon),q(`span`,{class:`tool-text`,text:e.label})),a.append(i[e.id]);let o=Et({id:`btnPause`,class:`tool tool-pause`,title:`Пауза (Esc)`,"aria-label":`Пауза`},RG(`pause`));a.append(o);let s=q(`div`,{id:`topBar`},r,a),c=e=>{r.classList.toggle(`open`,e),t.setAttribute(`aria-expanded`,String(e))},l=mt(e),u=ft(i.btnFly,`active`),d=ft(i.btnReplay,`active`),f=[];return{root:s,setZoneLabel:l,setFly:u,setReplay:d,buildZones(e,t){n.replaceChildren(),f.length=0,e.forEach((e,r)=>{let i=Et({class:`place-item`,role:`menuitem`,onclick:()=>{c(!1),t(r)}},q(`kbd`,{text:String(r+1)}),q(`span`,{text:e.name}),q(`small`,{text:`${Math.round(e.elev)} м`}));f.push(i),n.append(i)})},setActiveZone(e){f.forEach((t,n)=>t.classList.toggle(`active`,n===e))},bind(e){t.addEventListener(`click`,e=>{e.stopPropagation(),c(!r.classList.contains(`open`))}),document.addEventListener(`click`,e=>{r.contains(e.target)||c(!1)});for(let t of xK)t.run&&i[t.id].addEventListener(`click`,()=>e[t.run]());o.addEventListener(`click`,()=>e.pause())}}}var CK=1.2,wK=9,TK=`(pointer: coarse) and (hover: none)`;function EK(){let e=(e,t,n)=>q(`div`,{class:`coach-zone ${e}`},q(`b`,{text:t}),...n.map(e=>q(`span`,{text:e}))),t=q(`div`,{id:`touchCoach`,hidden:!0,"aria-live":`polite`},e(`coach-steer`,`Веди пальцем здесь`,[`← → поворот`,`↑ разгон · ↓ тормоз`]),e(`coach-look`,`Смотри вокруг`,[`проведи пальцем по экрану`]),q(`div`,{class:`coach-buttons`},q(`span`,{text:`Толчок палками · Стойка · Прыжок (держи и отпусти)`}),q(`i`))),n=0,r=null,i=()=>{clearTimeout(r),r=null,t.classList.add(`is-gone`),window.removeEventListener(`touchstart`,a,!0)},a=()=>{let e=(performance.now()-n)/1e3;clearTimeout(r),r=setTimeout(i,Math.max(0,CK-e)*1e3+600)};return{root:t,show(){window.matchMedia(TK).matches&&!n&&(n=performance.now(),t.hidden=!1,r=setTimeout(i,wK*1e3),window.addEventListener(`touchstart`,a,{capture:!0,passive:!0}))}}}function DK(){return q(`div`,{id:`turnPlate`,role:`alert`},q(`div`,{class:`turn-phone`,"aria-hidden":`true`},q(`i`)),q(`b`,{text:`Поверни телефон`}),q(`span`,{text:`Каракол играется только горизонтально`}))}var OK=80,kK=.04,AK=14,jK=[[`A D`,`повороты`],[`W`,`толчок`],[`Пробел`,`прыжок`],[`Shift`,`тормоз`],[`K`,`канатка`],[`Esc`,`меню`]],MK={pole:[`Толчок`,`Вниз`],stance:[`Стойка`,`Сесть`],jump:[`Прыжок`,`Вверх`]};function NK(){let e=Et({id:`btnTouchPole`,class:`touch-btn`,text:MK.pole[0]}),t=Et({id:`btnTouchSwitch`,class:`touch-btn`,text:MK.stance[0]}),n=Et({id:`btnTouchPop`,class:`touch-btn touch-jump`,text:MK.jump[0]}),r=Et({id:`btnTouchLiftExit`,class:`touch-btn touch-lift-exit`,"aria-label":`Пропустить подъём: сразу на верхнюю станцию`},q(`span`,{text:`Пропустить`}),q(`small`,{text:`сразу наверх`})),i=q(`div`,{id:`touchPad`,role:`group`,"aria-label":`Кнопки управления`},e,t,n,r);return{root:i,buttons:{pole:e,stance:t,jump:n,liftExit:r},setRide(e){i.classList.toggle(`is-ride`,e)},setFly(r){e.textContent=MK.pole[+!!r],t.textContent=MK.stance[+!!r],n.textContent=MK.jump[+!!r]}}}function PK(){let e=q(`span`),t=Et({id:`liftPrompt`,hidden:!0},q(`kbd`,{class:`only-keys`,text:`K`}),e),n=mt(e),r=!1;return{root:t,set(e){n(e),!!e!==r&&(r=!!e,t.hidden=!r)}}}function FK(){let e=q(`h2`),t=q(`p`),n=q(`div`,{id:`fatal`,role:`alert`,hidden:!0},q(`div`,{class:`fatal-card`},e,t));return{root:n,show(r,i){e.textContent=r,t.textContent=i,n.hidden=!1,document.getElementById(`bootScreen`)?.classList.add(`is-hidden`)},hide(){n.hidden=!0}}}var IK=()=>q(`div`,{id:`keyHints`},jK.map(([e,t])=>q(`span`,null,e.split(` `).map(e=>q(`kbd`,{text:e})),t)));function LK(e){let t=Math.max(0,Math.floor(e));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function RK(e){let t=bK(),n=SK(),r=TG(),i=dG(),a=MG(),o=eK();i.root.prepend(...o.nodes);let s=PK(),c=NK(),l=ZG(),u=hG(),d=FK(),f=IK(),p=q(`div`,{id:`fpsWarn`,hidden:!0}),m=q(`div`,{id:`recordPill`,hidden:!0}),h=EK(),g=q(`div`,{id:`hud`,class:e.started?``:`at-start`},n.root,r.root,i.root,a.root,s.root,f,c.root,p,h.root),_=mt(p),v=mt(m);document.getElementById(`ui`).append(g,m,t.root,l.root,u.root,d.root,DK()),e.started&&(t.root.hidden=!0);let y=document.getElementById(`bootMessage`),b=-1/0,x=null,S=t=>{a.update(t,e.physics),i.update(e,t),o.update(e.game.readout()),r.update(e.camera,e.terrainData.meta.peaks),f.classList.toggle(`faded`,t.now>AK),p.hidden||_(`${Math.round(e.clock.fps)} к/с`)};return{fatal:d.show,hideFatal:d.hide,setLoading(e){y.textContent=e},bootFailed(e){y.textContent=`Не удалось загрузить игру: ${e}`},hideLoader(){let t=document.getElementById(`bootScreen`);e.started?t.hidden=!0:t.classList.add(`is-hidden`)},buildZoneMenu(r){n.buildZones(r,t=>e.controls.pickZone(t)),t.buildZones(r,t=>e.controls.previewZone(t))},setResort(n){t.setResort(n,e.terrainData),a.setRange(n),u.setResort(n)},hideStart(){g.classList.remove(`at-start`),t.hide(),h.show()},setLockerOpen(e){g.style.visibility=e?`hidden`:``,t.setSuppressed(e)},setZoneLabel(e){n.setZoneLabel(e),l.setPlace(e)},setActiveZone(e){n.setActiveZone(e),t.setActiveZone(e)},setLightLabel(e){l.settings.setLight(Ue.indexOf(e))},setCamLabel(e){l.settings.setCamera(ve.indexOf(e))},setFlyActive(e){n.setFly(e),c.setFly(e)},setReplayActive:n.setReplay,setHudMode(e){g.classList.toggle(`is-hidden`,e!==0),m.hidden=e!==1},toast(t,n){i.toast(t,n,e.simTime)},setMuted:l.settings.setMuted,setGamepad:l.settings.setGamepad,setPaused(e,t){l.setOpen(e,t),document.body.classList.toggle(`is-paused`,e)},syncSettings:l.settings.sync,showRide(e,t){i.showRide(e,t),c.setRide(!0),g.classList.add(`is-ride`)},updateRide(e,t){i.setRideLabel(e),i.setRideProgress(t)},setRideLabel:i.setRideLabel,hideRide(){i.hideRide(),c.setRide(!1),g.classList.remove(`is-ride`)},setLiftPrompt:s.set,setPointerLock(e){document.body.classList.toggle(`pointer-locked`,e)},setFpsLow(e){p.hidden=!e},notifyQuality(t,n,r){i.toast(`Авто-качество: ${KW[t]} (${n}×${r})`,2.6,e.simTime)},touchButtons:()=>c.buttons,bind(r){x=r,t.bind(x),n.bind(x),l.bind(x),i.bindCrash(x.resetRun),o.bind(x),i.bindClip(x.toggleClip),l.courses.bind(e.game,x),s.root.addEventListener(`click`,()=>x.boardLift())},update(t){if(e.hudMode===0){let t=e.physics.state,n=e.fly.active||e.replay.active;a.updateJump(t.popCharge,!n&&t.popCharge>kK&&t.grounded)}let n=performance.now();n-b<OK||(b=n,e.hudMode===0?S(t):e.hudMode===1&&v(`Съёмка ${LK(t.now)} · ${Math.round(t.altitude??t.state.y)} м`))}}}BW(RK);