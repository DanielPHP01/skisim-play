import{C as e,dt as t,ft as n,ht as r,lt as i,mt as a,st as o}from"./context-C9bEnAs9.js";import{C as s,Ft as c,Qt as l,St as u,Tt as d,Zt as f,at as p,o as m,p as h,s as ee}from"./three.module-Csi2WDer.js";import{J as g}from"./pose-ClxVG8I5.js";var _=1/5.2,v=1.38,y=.25,b=1.85,x=1.35,te=2.3,ne=1.4,re=.45,ie=.72,ae=.45,oe=`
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
  varying vec3 vLamps;
  ${i}
  ${o}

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

    vLamps = vec3(0.0);
    if (uNight > 0.5) {
      vec3 lamps = floodVector(world.xyz);
      float strength = length(lamps);
      if (strength > 0.002) {
        // In the pool of a lamp the spray is modelled by it, not by the moon.
        vec3 fromLamp = lamps / strength;
        vSunView = normalize(mat3(viewMatrix) * fromLamp);
        float against = pow(max(0.0, dot(toPuff / max(range, 0.001), fromLamp)), 3.0);
        vBacklight = mix(vBacklight, against, smoothstep(0.02, 0.2, strength));
        vLamps = FLOOD_TINT * strength;
      }
    }

    float maxPx = mix(160.0, 280.0, heavy);
    gl_PointSize = clamp(aSize * uFocalScale / max(0.35, -view.z), 1.0, maxPx);
    gl_Position = projectionMatrix * view;
  }
`,se=`
  uniform sampler2D uMap;
  uniform vec3 uSunColor;
  uniform vec3 uShadowColor;
  uniform float uStorm;
  varying float vOpacity;
  varying float vHeavy;
  varying float vBacklight;
  varying vec2 vSpin;
  varying vec3 vSunView;
  varying vec3 vLamps;
  ${i}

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

    vec3 belly = uShadowColor * mix(1.02, 0.68, vHeavy) + vLamps * vec3(0.30, 0.33, 0.38);
    vec3 crest = vec3(0.96, 0.98, 1.0) * (mix(vec3(0.84, 0.88, 0.94), uSunColor * 1.32, 1.0 - uStorm * 0.72) + vLamps * 1.05);
    vec3 color = mix(belly, crest, lit);

    // Thin edges glow when the sun shines through them.
    float thinEdge = (1.0 - sprite.b) * smoothstep(0.02, 0.45, sprite.a);
    float glow = (0.36 + 0.85 * vBacklight * (1.0 - uStorm * 0.85)) * (1.0 - uStorm * 0.8);
    color += (uSunColor + vLamps * 0.8) * thinEdge * glow;
    gl_FragColor = vec4(color, min(alpha, 0.94));
  }
`,ce=e=>Math.sin(Math.min(1,e/_)*Math.PI*.5)*(1-e)**v,le=class{constructor(e,t){this.capacity=t,this.cursor=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.size=new Float32Array(t),this.expand=new Float32Array(t),this.age=new Float32Array(t),this.life=new Float32Array(t).fill(-1),this.rot=new Float32Array(t),this.peakAlpha=new Float32Array(t),this.opacity=new Float32Array(t),this.kind=new Float32Array(t),this.wasLive=!1;let n=new ee,r=(e,t,r)=>{let i=new m(t,r);i.setUsage(s),n.setAttribute(e,i)};r(`position`,this.pos,3),r(`aSize`,this.size,1),r(`aAlpha`,this.opacity,1),r(`aRot`,this.rot,1),r(`aKind`,this.kind,1),this.uniforms={...a,uMap:{value:e},uSunDir:{value:new l(0,1,0)},uSunColor:{value:new h(1,1,1)},uShadowColor:{value:new h(.32,.5,.78)},uFocalScale:{value:650},uStorm:{value:0}};let i=new c({...g,depthTest:!0,uniforms:this.uniforms,vertexShader:oe,fragmentShader:se});this.mesh=new u(n,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}emit(e,t,n,r,i,a,o,s,c,l,u){let d=this.cursor;this.cursor=(d+1)%this.capacity;let f=d*3;this.pos[f]=e,this.pos[f+1]=t,this.pos[f+2]=n,this.vel[f]=r,this.vel[f+1]=i,this.vel[f+2]=a,this.size[d]=o,this.expand[d]=l,this.age[d]=0,this.life[d]=s,this.rot[d]=Math.random()*Math.PI*2,this.peakAlpha[d]=c,this.opacity[d]=c*.25,this.kind[d]=u}clearKind(e){for(let t=0;t<this.capacity;t++)this.kind[t]===e&&(this.life[t]=-1,this.opacity[t]=0);this.mesh.geometry.attributes.aAlpha.needsUpdate=!0}advanceSlot(e,t,n,r){this.age[e]+=t;let i=this.age[e]/this.life[e];if(i>=1){this.life[e]=-1,this.opacity[e]=0;return}let a=this.kind[e]>.5,o=e*3,s=Math.exp(-t*(a?x:b)),c=(1-s)*ae;this.vel[o]=this.vel[o]*s+n*c,this.vel[o+1]=this.vel[o+1]*s-(a?ne:te)*t,this.vel[o+2]=this.vel[o+2]*s+r*c,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.size[e]+=t*this.expand[e]*(.55+(1-i)*.85),this.rot[e]+=t*(a?ie:re)*(e%2?1:-1),this.opacity[e]=ce(i)*this.peakAlpha[e]}simulate(e,t,n){let r=!1;for(let i=0;i<this.capacity;i++)if(this.life[i]<=0)this.opacity[i]=0;else if(e>0)this.advanceSlot(i,e,t,n),r||=this.life[i]>0;else{let e=Math.min(.99,this.age[i]/Math.max(.001,this.life[i])),t=Math.max(y*_,e);this.opacity[i]=Math.sin(Math.min(1,t/_)*Math.PI*.5)*(1-e)**v*this.peakAlpha[i],r=!0}if(r||this.wasLive){let{position:e,aSize:t,aAlpha:n,aRot:r,aKind:i}=this.mesh.geometry.attributes;e.needsUpdate=!0,t.needsUpdate=!0,n.needsUpdate=!0,r.needsUpdate=!0,i.needsUpdate=!0}this.wasLive=r}},{clamp:S,smoothstep:C,degToRad:w}=p,T=[45,110,240,480,860,1450,2250,3250,4450,5800],E=6300,D=23900,O=5e3,k=.02,A=-.028,j=-.022,M=.036,N=14,P=.9,F=.95,I=.14,L={visibility:.15,power:.35},R=1.45,z=.18,B=.12,V=.16,H=.35,ue=.3,U=.7,de=10,W=.18,fe=.55,G=.08,pe=.5,K={rate:18,limit:.042,rollLimit:.025,gain:.55,rollGain:.35,teleport:.35,minDt:.004},me=.0085,he=5e-4,ge=1.5,_e=.15,q=[.5,.56],J=new l,Y={forward:new l,right:new l,up:new l},X={forward:new l,up:new l},Z=(e,t,n)=>e+(t-e)*Math.min(1,n);function Q(){return{exposure:.72,hasPrevCam:!1,prevCamQuat:new d,angVel:new f(0,0),rollVel:0,sunVis:0,godRayVis:0,sunUV:new f(.5,.8),horizonUV:new f(.5,.55)}}function $(e,t,n,r,i){if(!e||i.y<=k)return 0;let a=1/0,o=Math.max(Math.abs(t),Math.abs(r))>E?D:E;for(let s of T){let c=t+i.x*s,l=r+i.z*s;if(Math.abs(c)>o||Math.abs(l)>o)break;if(a=Math.min(a,(n+i.y*s-e.sampleHeight(c,l))/s),a<A)return 0}return C(Math.min(a,1e9),j,M)}var ve=t();function ye(e,t,i,o){let s=i.id===`storm`,{camera:c,keyLight:l,terrainData:u}=e,d=s?L.visibility:$(u,t.x,t.y+1.1,t.z,o),f=s?0:$(u,c.position.x,c.position.y+.2,c.position.z,o),p=t.y+P,m=i.night?r(t.x,p,t.z,o,d,ve):null;m&&(a.uAtEye.value=Math.min(1,n(c.position.x,c.position.y,c.position.z).strength)),l.target.position.set(t.x,p,t.z),l.target.updateMatrixWorld(),l.position.set(t.x,p,t.z).addScaledVector(m?m.dir:o,e.shadowDistance||N);let h=s?L.power:I+.86*d;return l.intensity=i.sunIntensity*F*h,{atRider:d,atCamera:f,shadow:m}}function be(e,t,n,r,i){let a=e.optics,o=Y.forward.dot(t),s=0;return a.godRayVis=0,!r&&o>G&&(J.copy(e.camera.position).addScaledVector(t,O).project(e.camera),a.sunUV.set(J.x*.5+.5,J.y*.5+.5),a.godRayVis=C(o,G,pe),o>W&&n.atCamera>.01&&(s=n.atCamera*C(o,W,fe))),a.sunVis=e.frozen?s:Z(a.sunVis,s,i*de),o}function xe(e,t,r,i,a,o,s){let c=e.optics;if(r.night){let i=Math.min(1,n(t.x,t.y,t.z).strength/H),a=r.exposure*(1+(1-i)*ue);c.exposure=e.frozen?a:Z(c.exposure,a,s*U);return}let l=Math.max(0,o)*a.atCamera,u=(1-Math.max(0,t.normal.dot(i))*a.atRider)*V,d=r.exposure*(1-l*z-c.sunVis*B+u);c.exposure=e.frozen?d:Z(c.exposure,d,s*R)}function Se(t,n){let r=t.optics;if(r.hasPrevCam&&!t.frozen&&!t.fly.active&&!t.replay.active&&!t.liftRide&&!e(t)&&n>he){X.forward.set(0,0,-1).applyQuaternion(r.prevCamQuat),X.up.set(0,1,0).applyQuaternion(r.prevCamQuat);let e=X.forward.dot(Y.right),i=X.forward.dot(Y.up);if(Math.hypot(e,i)<K.teleport){let a=me/Math.max(K.minDt,n),o=1/Math.tan(w(t.camera.fov*.5)),s=Math.min(1,n*K.rate),c=o*a*K.gain;r.angVel.x+=(S(e*c,-K.limit,K.limit)-r.angVel.x)*s,r.angVel.y+=(S(i*c,-K.limit,K.limit)-r.angVel.y)*s;let l=X.up.dot(Y.right)*a*K.rollGain;r.rollVel+=(S(l,-K.rollLimit,K.rollLimit)-r.rollVel)*s}else r.angVel.set(0,0),r.rollVel=0}else(t.frozen||t.liftRide||e(t))&&(r.angVel.set(0,0),r.rollVel=0);r.prevCamQuat.copy(t.camera.quaternion),r.hasPrevCam=!0}function Ce(e,t){let{horizonUV:n}=e.optics;if(t.speed>ge){J.set(t.vx/t.speed,t.vy/t.speed,t.vz/t.speed);let r=J.dot(Y.forward);if(Math.abs(r)>_e){J.multiplyScalar(r>=0?O:-5e3).add(e.camera.position).project(e.camera),n.set(S(J.x*.5+.5,-.35,1.35),S(J.y*.5+.5,-.25,1.25));return}}n.set(q[0],q[1])}function we(e,t,n,r,i,a){let o=e.camera.quaternion;Y.forward.set(0,0,-1).applyQuaternion(o),Y.right.set(1,0,0).applyQuaternion(o),Y.up.set(0,1,0).applyQuaternion(o),xe(e,t,n,r,i,be(e,r,i,n.id===`storm`||n.night,a),a),Se(e,a),Ce(e,t)}export{le as a,we as i,ye as n,$ as r,Q as t};