import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { scrollTelemetry } from '../../utils/scrollStore';

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float distToMouse = length(uv - (uMouse * 0.35 + 0.5));
    float ripple = sin(distToMouse * 16.0 - uTime * 2.5) * exp(-distToMouse * 2.5) * 0.55;

    float wave1 = sin(pos.x * 0.42 + uTime * 0.72 + uScroll * 4.2) * 0.42;
    float wave2 = cos(pos.y * 0.55 - uTime * 0.52) * 0.34;
    float wave3 = sin((pos.x + pos.y) * 0.25 + uTime * 0.4) * 0.22;
    float elevation = wave1 + wave2 + wave3 + ripple;

    pos.z += elevation;
    vElevation = elevation;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying float vElevation;
  varying vec2 vUv;

  void main() {
    vec2 centered = (vUv - 0.5) * vec2(1.0, 1.35);
    float radialFade = 1.0 - smoothstep(0.18, 0.52, length(centered));
    float ridge = smoothstep(-0.05, 0.78, vElevation);

    vec3 baseColor = vec3(0.16, 0.145, 0.155);
    vec3 accentColor = vec3(0.90, 0.34, 0.17);
    vec3 brightPeak = vec3(0.98, 0.78, 0.65);

    vec3 col = mix(baseColor, accentColor, ridge);
    col = mix(col, brightPeak, pow(ridge, 3.2) * 0.55);

    float alpha = radialFade * (0.24 + ridge * 0.52);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const FluidShaderField: React.FC = () => {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const isCompact = size.width < 768;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    matRef.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(scrollTelemetry.mouseX, scrollTelemetry.mouseY),
      0.08
    );
    matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uScroll.value,
      scrollTelemetry.progress,
      0.08
    );
  });

  return (
    <mesh position={[0, -2.05, -3.5]} rotation={[-1.18, 0, 0]}>
      <planeGeometry args={[34, 18, isCompact ? 44 : 84, isCompact ? 28 : 52]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        wireframe
        transparent
        depthWrite={false}
      />
    </mesh>
  );
};
