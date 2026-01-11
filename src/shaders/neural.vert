// Neural pathway vertex shader
// For healthcare visualization

uniform float uTime;
uniform float uProgress;
uniform float uSignalProgress;

attribute float aPathPosition;
attribute float aSignalSpeed;

varying vec2 vUv;
varying float vPathPosition;
varying float vSignalIntensity;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vPathPosition = aPathPosition;
  vPosition = position;
  
  // Calculate signal wave traveling along the path
  float signalPhase = fract(uTime * aSignalSpeed - aPathPosition);
  float signalWidth = 0.15;
  
  // Signal intensity - peaks as the signal passes this point
  vSignalIntensity = smoothstep(signalWidth, 0.0, abs(signalPhase - 0.5) * 2.0);
  
  // Disruption effect - less organized at lower progress
  float disruption = (1.0 - uProgress) * sin(aPathPosition * 20.0 + uTime * 2.0) * 0.1;
  vec3 disruptedPosition = position + normal * disruption;
  
  // Slight pulsing with signal
  vec3 finalPosition = disruptedPosition + normal * vSignalIntensity * 0.02 * uProgress;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(finalPosition, 1.0);
}
