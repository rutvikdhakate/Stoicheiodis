// Surface visualization vertex shader
// For manufacturing surface topology

uniform float uTime;
uniform float uProgress;
uniform sampler2D uDisplacementMap;

varying vec2 vUv;
varying vec3 vNormal;
varying float vDisplacement;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vPosition = position;
  
  // Sample displacement - rough at 0, smooth at 1
  float roughness = 1.0 - uProgress;
  float displacement = texture2D(uDisplacementMap, uv).r * roughness;
  
  // Add noise-based roughness
  float noise = sin(uv.x * 50.0 + uTime) * cos(uv.y * 50.0 + uTime) * roughness * 0.1;
  
  vDisplacement = displacement + noise;
  
  vec3 newPosition = position + normal * vDisplacement * 0.5;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
