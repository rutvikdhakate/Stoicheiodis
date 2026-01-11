// Neural pathway fragment shader
// Bioluminescent neural signal visualization

uniform float uTime;
uniform float uProgress;
uniform vec3 uHealthyColor;
uniform vec3 uSignalColor;
uniform vec3 uDisruptedColor;

varying vec2 vUv;
varying float vPathPosition;
varying float vSignalIntensity;
varying vec3 vPosition;

void main() {
  // Base color transitions from disrupted to healthy based on progress
  vec3 baseColor = mix(uDisruptedColor, uHealthyColor, uProgress);
  
  // Signal color overlay
  vec3 signalGlow = uSignalColor * vSignalIntensity * uProgress;
  
  // Add bioluminescent glow effect
  float glow = vSignalIntensity * 0.5;
  
  // Pulsing ambient for healthy state
  float pulse = 0.8 + sin(uTime * 1.5 + vPathPosition * 3.14159) * 0.2 * uProgress;
  
  // Flickering for disrupted state
  float flicker = 1.0 - (1.0 - uProgress) * (0.5 + sin(uTime * 10.0 + vPathPosition * 50.0) * 0.5) * 0.3;
  
  vec3 finalColor = baseColor * pulse * flicker + signalGlow;
  
  // Add edge glow
  float edgeGlow = pow(1.0 - abs(vUv.y - 0.5) * 2.0, 2.0) * 0.3;
  finalColor += uSignalColor * edgeGlow * uProgress;
  
  // Opacity - more visible when healthy
  float alpha = 0.6 + uProgress * 0.4;
  alpha *= flicker;
  
  gl_FragColor = vec4(finalColor, alpha);
}
