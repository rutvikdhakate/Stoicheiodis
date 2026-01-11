// Surface visualization fragment shader
// Metallic surface with roughness visualization

uniform float uTime;
uniform float uProgress;
uniform vec3 uLightPosition;

varying vec2 vUv;
varying vec3 vNormal;
varying float vDisplacement;
varying vec3 vPosition;

void main() {
  // Base metallic colors
  vec3 roughColor = vec3(0.3, 0.35, 0.4); // Dull metal
  vec3 smoothColor = vec3(0.7, 0.75, 0.85); // Polished chrome
  
  // Interpolate based on progress
  vec3 baseColor = mix(roughColor, smoothColor, uProgress);
  
  // Lighting
  vec3 lightDir = normalize(uLightPosition - vPosition);
  vec3 viewDir = normalize(-vPosition);
  vec3 halfDir = normalize(lightDir + viewDir);
  
  // Diffuse
  float diff = max(dot(vNormal, lightDir), 0.0);
  
  // Specular - increases with smoothness
  float shininess = mix(8.0, 128.0, uProgress);
  float spec = pow(max(dot(vNormal, halfDir), 0.0), shininess);
  spec *= uProgress; // More specular when smooth
  
  // Fresnel effect
  float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.0);
  
  // Combine
  vec3 ambient = baseColor * 0.2;
  vec3 diffuse = baseColor * diff * 0.6;
  vec3 specular = vec3(1.0) * spec * 0.5;
  vec3 fresnelColor = vec3(0.5, 0.6, 0.8) * fresnel * uProgress * 0.3;
  
  vec3 finalColor = ambient + diffuse + specular + fresnelColor;
  
  // Add subtle color variation based on displacement
  finalColor += vec3(vDisplacement * 0.2, vDisplacement * 0.15, vDisplacement * 0.1);
  
  gl_FragColor = vec4(finalColor, 1.0);
}
