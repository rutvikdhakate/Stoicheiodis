// Particle fragment shader
// Renders soft glowing particles

uniform float uTime;
uniform float uMode;

varying vec3 vColor;
varying float vAlpha;
varying float vRandom;

void main() {
  // Create soft circular particle
  vec2 center = gl_PointCoord - vec2(0.5);
  float dist = length(center);
  
  // Soft falloff
  float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
  
  // Add glow effect
  float glow = exp(-dist * 3.0) * 0.5;
  
  // Pulsing based on mode
  float pulse = 1.0;
  if (uMode > 2.0) {
    // Healthcare mode - gentle pulse like heartbeat
    pulse = 0.8 + sin(uTime * 2.0 + vRandom * 6.28) * 0.2;
  } else if (uMode > 1.0) {
    // Transition mode - flowing pulse
    pulse = 0.9 + sin(uTime * 1.5 + vRandom * 6.28) * 0.1;
  }
  
  vec3 finalColor = vColor + glow * vColor;
  float finalAlpha = (alpha + glow) * vAlpha * pulse;
  
  if (finalAlpha < 0.01) discard;
  
  gl_FragColor = vec4(finalColor, finalAlpha);
}
