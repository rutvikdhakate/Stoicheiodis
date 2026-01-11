// Particle vertex shader
// Controls position, size, and color based on scene mode

uniform float uTime;
uniform float uProgress; // 0-1 scroll progress
uniform float uMode; // 0: chaos, 1: manufacturing, 2: transition, 3: healthcare
uniform vec2 uMouse;
uniform float uPixelRatio;

attribute float aSize;
attribute float aRandom;
attribute vec3 aTargetManufacturing;
attribute vec3 aTargetHealthcare;
attribute vec3 aColor;

varying vec3 vColor;
varying float vAlpha;
varying float vRandom;

// Simplex noise functions
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

void main() {
  vec3 pos = position;
  
  // Base chaotic movement
  float noiseScale = 0.5;
  float noiseTime = uTime * 0.3;
  vec3 noise = vec3(
    snoise(vec3(pos.x * noiseScale, pos.y * noiseScale, noiseTime)),
    snoise(vec3(pos.y * noiseScale, pos.z * noiseScale, noiseTime + 100.0)),
    snoise(vec3(pos.z * noiseScale, pos.x * noiseScale, noiseTime + 200.0))
  );
  
  // Mode-based positioning
  vec3 chaosPos = pos + noise * 2.0;
  vec3 manufacturingPos = aTargetManufacturing;
  vec3 healthcarePos = aTargetHealthcare;
  
  // Interpolate based on mode
  vec3 finalPos;
  
  if (uMode < 1.0) {
    // Chaos to Manufacturing
    finalPos = mix(chaosPos, manufacturingPos, uMode);
  } else if (uMode < 2.0) {
    // Manufacturing to Transition
    float t = uMode - 1.0;
    vec3 transitionPos = pos * (1.0 + sin(uTime + aRandom * 6.28) * 0.3);
    finalPos = mix(manufacturingPos, transitionPos, t);
  } else {
    // Transition to Healthcare
    float t = uMode - 2.0;
    vec3 transitionPos = pos * (1.0 + sin(uTime + aRandom * 6.28) * 0.3);
    finalPos = mix(transitionPos, healthcarePos, t);
  }
  
  // Mouse interaction
  vec3 mouseInfluence = vec3(uMouse * 0.5, 0.0);
  finalPos += mouseInfluence * (1.0 - aRandom * 0.5);
  
  // Add subtle floating animation
  finalPos.y += sin(uTime * 0.5 + aRandom * 6.28) * 0.2;
  
  vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
  
  // Size based on mode and distance
  float sizeMultiplier = 1.0;
  if (uMode > 1.5) {
    // Healthcare mode - softer, larger particles
    sizeMultiplier = 1.5;
  }
  
  gl_PointSize = aSize * sizeMultiplier * uPixelRatio * (300.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
  
  // Color interpolation based on mode
  vec3 chaosColor = vec3(0.4, 0.45, 0.55); // Steel gray
  vec3 manufacturingColor = vec3(0.4, 0.5, 0.7); // Steel blue
  vec3 transitionColor = vec3(0.3, 0.6, 0.6); // Teal transition
  vec3 healthcareColor = aColor; // Use attribute color for healthcare
  
  if (uMode < 1.0) {
    vColor = mix(chaosColor, manufacturingColor, uMode);
  } else if (uMode < 2.0) {
    vColor = mix(manufacturingColor, transitionColor, uMode - 1.0);
  } else {
    vColor = mix(transitionColor, healthcareColor, uMode - 2.0);
  }
  
  // Alpha based on depth and mode
  vAlpha = 0.6 + aRandom * 0.4;
  vRandom = aRandom;
}
