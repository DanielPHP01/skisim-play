import{Ft as e,bt as t,ct as n}from"./three.module-Csi2WDer.js";import{n as r}from"./ground_shadow-DRhwOYCS.js";var i=`
varying vec2 vAt;
varying float vFar;
void main() {
  vAt = uv;
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz;
  vFar = distance(cameraPosition, p);
  p.y += 0.06 + min(2.2, max(0.0, vFar - 14.0) * 0.0042);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;function a(a,o,s,c,l){let u=new t(a,a,o,o).rotateX(-Math.PI/2),d=u.attributes.position,f=d.array.slice();for(let e=0;e<d.count;e++)u.attributes.uv.setXY(e,f[e*3],f[e*3+2]);let p=new e({vertexShader:i,fragmentShader:s,uniforms:c,...r,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),m=new n(u,p);return m.frustumCulled=!1,m.renderOrder=l,{mesh:m,lay(e,t,n){let r=e.terrainData.sampleHeight(t,n);m.position.set(t,r,n);for(let i=0;i<d.count;i++)d.array[i*3+1]=e.terrainData.sampleHeight(t+f[i*3],n+f[i*3+2])-r;d.needsUpdate=!0},dispose(){u.dispose(),p.dispose(),m.removeFromParent()}}}export{a as t};