import{Ft as e,Qt as t,bt as n,ct as r,p as i,st as a}from"./three.module-Csi2WDer.js";import{dt as o,ht as s,lt as c,mt as l,st as u}from"./context-D7o54mP9.js";var d=22,f=24,p=.075,m=6,h=`
varying vec3 vWorld;
void main() {
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`,g=`
uniform mat4 uToBody;
uniform vec3 uSun;      // in the machine's frame
uniform vec3 uCentre[${m}];
uniform vec3 uHalf[${m}];
uniform vec3 uTint;
uniform float uStrength;
uniform float uContact;
varying vec3 vWorld;
void main() {
  vec3 from = (uToBody * vec4(vWorld, 1.0)).xyz;
  float sun = 1.0;
  float under = 0.0;
  for (int i = 0; i < ${m}; i++) {
    vec3 rel = from - uCentre[i];
    vec3 inv = 1.0 / uSun;
    vec3 near = -inv * rel - abs(inv) * uHalf[i];
    vec3 far = -inv * rel + abs(inv) * uHalf[i];
    float enter = max(max(near.x, near.y), near.z);
    float leave = min(min(far.x, far.y), far.z);
    // The further the edge that casts it, the softer the shadow.
    float soft = 0.14 + max(enter, 0.0) * 0.05;
    if (leave > 0.0) sun *= 1.0 - smoothstep(0.0, soft, leave - max(enter, 0.0));
    vec2 out2 = max(abs(rel.xz) - uHalf[i].xz, 0.0);
    float low = uCentre[i].y - uHalf[i].y;
    under = max(under, exp(-length(out2) * 3.2) * clamp(1.0 - low * 0.9, 0.0, 1.0));
  }
  float shade = (1.0 - sun) * uStrength;
  vec3 kept = mix(vec3(1.0), uTint, shade) * (1.0 - under * uContact);
  gl_FragColor = vec4(kept, 1.0);
}`,_=Object.freeze({transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:208,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201}),v=new i,y=new i;function b(e,t,n,r){return v.copy(e.shadowSkyColor).multiplyScalar(e.shadowFillStrength),y.copy(e.sunColor).multiplyScalar(e.sunIntensity*Math.max(.05,t)*n),r.setRGB(v.r/(v.r+y.r),v.g/(v.g+y.g),v.b/(v.b+y.b))}function x(c,l){let u=new n(f,f,d,d).rotateX(-Math.PI/2),v=u.attributes.position.array.slice(),y=e=>Array.from({length:m},(n,r)=>l[r]?new t(...l[r][e]):new t(0,-99,0)),x={uToBody:{value:new a},uSun:{value:new t(0,1,0)},uCentre:{value:y(0)},uHalf:{value:y(1)},uTint:{value:new i(.4,.5,.7)},uStrength:{value:1},uContact:{value:.5}},S=new e({vertexShader:h,fragmentShader:g,uniforms:x,..._,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),C=new r(u,S);C.frustumCulled=!1,C.renderOrder=1.2,c.scene.add(C);let w=new a,T=o();return{mesh:C,moveBox(e,t){x.uCentre.value[e].y=t},update(e,t){e.updateMatrixWorld(!0),x.uToBody.value.copy(e.matrixWorld).invert(),w.extractRotation(x.uToBody.value);let{x:n,y:r,z:i}=e.position,a=t.preset.night?s(n,r+1.5,i,t.dir,1,T):null,o=a?a.dir:t.dir;x.uSun.value.copy(o).applyMatrix4(w);for(let e of[`x`,`y`,`z`])Math.abs(x.uSun.value[e])<.001&&(x.uSun.value[e]=.001);b(t.preset,t.dir.y,t.visible,x.uTint.value),a&&x.uTint.value.copy(a.kept),x.uStrength.value=a?a.strength:t.storm?.12:.92*t.visible;let l=Math.min(f*.36,1.4/Math.max(.08,o.y)),d=n-o.x*l,m=i-o.z*l;C.position.set(d,e.position.y,m);let h=u.attributes.position;for(let t=0;t<h.count;t++)h.array[t*3+1]=c.terrainData.sampleHeight(d+v[t*3],m+v[t*3+2])-e.position.y+p;h.needsUpdate=!0},dispose(){u.dispose(),S.dispose(),C.removeFromParent()}}}var S=[16,22],C=30,w=22,T=.5,E={uToBody:{value:new a},uGain:{value:0},uBeacon:{value:0}},D=`
uniform mat4 uToBody;
uniform float uGain;
uniform float uBeacon;
vec3 machineLamps(vec3 world) {
  vec3 p = (uToBody * vec4(world, 1.0)).xyz;
  float ahead = -p.z - 2.1;
  float wide = 1.7 + max(ahead, 0.0) * 0.36;
  float cone = smoothstep(0.8, 5.5, ahead) * exp(-p.x * p.x / (2.0 * wide * wide)) / (1.0 + ahead * ahead * 0.0085);
  cone *= 1.0 - smoothstep(${(C*.62).toFixed(1)}, ${(C*.86).toFixed(1)}, ahead);
  float side = 1.0 - smoothstep(${(w*.32).toFixed(1)}, ${(w*.48).toFixed(1)}, abs(p.x));
  float near = exp(-dot(p.xz, p.xz) * 0.022) * uBeacon;
  // Against the dark the same lamps weigh far more, and next to a floodlight they hardly show.
  if (uNight > 0.5) side *= ${T} / (0.07 + length(floodVector(world)));
  return vec3(1.0) + side * (vec3(1.0, 0.84, 0.58) * cone * uGain + vec3(1.0, 0.42, 0.08) * near);
}`,O=`
varying vec3 vWorld;
${c}
${u}
${D}
void main() {
  gl_FragColor = vec4(machineLamps(vWorld), 1.0);
}`;function k(t){let i=new n(w,C,...S).rotateX(-Math.PI/2).translate(0,0,-10),a=i.attributes.position.array.slice(),o={...E,...l},s=new e({vertexShader:h,fragmentShader:O,uniforms:o,..._,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),c=new r(i,s);return c.frustumCulled=!1,c.renderOrder=1.3,c.visible=!1,t.scene.add(c),{update(e,n,r,s){if(c.visible=r>.02,o.uGain.value=r,o.uBeacon.value=s,!c.visible)return;o.uToBody.value.copy(e.matrixWorld).invert(),c.position.copy(e.position);let l=Math.cos(n),u=Math.sin(n),d=i.attributes.position;for(let n=0;n<d.count;n++){let r=a[n*3]*l-a[n*3+2]*u,i=a[n*3]*u+a[n*3+2]*l;d.array[n*3]=r,d.array[n*3+1]=t.terrainData.sampleHeight(e.position.x+r,e.position.z+i)-e.position.y+p+.03,d.array[n*3+2]=i}d.needsUpdate=!0},dispose(){o.uGain.value=o.uBeacon.value=0,i.dispose(),s.dispose(),c.removeFromParent()}}}export{E as a,k as i,_ as n,b as o,x as r,D as t};