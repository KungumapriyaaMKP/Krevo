import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
} from '@react-three/drei';
import { createSmoothKrevoParts } from './krevoShapes';
import { FluidShaderField } from './FluidShaderField';
import { scrollTelemetry } from '../../utils/scrollStore';

const BACKGLOW_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BACKGLOW_FRAGMENT = `
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5);
    float glow = exp(-d * d * 14.0);
    vec3 col = mix(vec3(0.875, 0.329, 0.169), vec3(1.0, 0.62, 0.42), glow * 0.6);
    gl_FragColor = vec4(col, glow * 0.38);
  }
`;

const DUST_VERTEX = `
  uniform float uTime;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.4 + aPhase) * 0.25;
    pos.x += cos(uTime * 0.3 + aPhase * 1.3) * 0.18;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (240.0 / -mvPos.z);
    vAlpha = 0.28 + 0.32 * sin(uTime * 0.9 + aPhase);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DUST_FRAGMENT = `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(0.96, 0.92, 0.88, soft * vAlpha);
  }
`;

const AmbientLightDust: React.FC = () => {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const count = size.width < 768 ? 22 : 42;

  const { positions, scales, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const s = (i + 1) * 1.6180339;
      pos[i * 3] = (((Math.sin(s * 12.989) * 43758.54) % 1) - 0.5) * 16;
      pos[i * 3 + 1] = (((Math.sin(s * 78.233) * 23421.63) % 1) - 0.5) * 8;
      pos[i * 3 + 2] = -4.5 + (i % 9) * 0.65;
      sc[i] = 0.07 + (i % 4) * 0.03;
      ph[i] = i * 0.85;
    }
    return { positions: pos, scales: sc, phases: ph };
  }, [count]);

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={DUST_VERTEX}
        fragmentShader={DUST_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

interface HeroSculptureProps {
  dragRotation: React.MutableRefObject<{ x: number; y: number }>;
}

const HeroSculpture: React.FC<HeroSculptureProps> = ({ dragRotation }) => {
  const { viewport, size } = useThree();
  const outerAnchorRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);
  const partRefs = useRef<(THREE.Mesh | null)[]>([]);
  const orbitArcOneRef = useRef<THREE.Group>(null);
  const orbitArcTwoRef = useRef<THREE.Group>(null);

  const parts = useMemo(() => createSmoothKrevoParts(), []);

  const orangeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#EF5D2E'),
        emissive: new THREE.Color('#7A2207'),
        emissiveIntensity: 0.45,
        metalness: 0.16,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
    []
  );

  const satinWhiteMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#F7F5F0'),
        emissive: new THREE.Color('#4A4744'),
        emissiveIntensity: 0.28,
        metalness: 0.1,
        roughness: 0.22,
        clearcoat: 0.92,
        clearcoatRoughness: 0.1,
      }),
    []
  );

  // Sync precisely with Tailwind lg: breakpoint (1024px)
  const isDesktop = size.width >= 1024;
  const anchorX = isDesktop ? viewport.width * 0.275 : 0;
  const anchorY = isDesktop ? -0.05 : 0;
  const targetScale = isDesktop
    ? Math.min(0.56, viewport.width * 0.062)
    : Math.min(0.68, viewport.width * 0.095);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const damp = 1 - Math.exp(-5 * Math.min(delta, 0.05));

    if (outerAnchorRef.current) {
      outerAnchorRef.current.position.x = THREE.MathUtils.lerp(
        outerAnchorRef.current.position.x,
        anchorX,
        damp
      );
      outerAnchorRef.current.position.y = THREE.MathUtils.lerp(
        outerAnchorRef.current.position.y,
        anchorY + (isDesktop ? scrollTelemetry.progress * 3.2 : 0),
        damp
      );
      outerAnchorRef.current.position.z = THREE.MathUtils.lerp(
        outerAnchorRef.current.position.z,
        isDesktop ? -scrollTelemetry.progress * 3.5 : 0,
        damp
      );
      const nextS = THREE.MathUtils.lerp(outerAnchorRef.current.scale.x, targetScale, damp);
      outerAnchorRef.current.scale.setScalar(nextS);
    }

    if (groupRef.current) {
      const targetRotY =
        dragRotation.current.y +
        scrollTelemetry.mouseX * 0.34 -
        0.16 +
        Math.sin(t * 0.42) * 0.08;
      const targetRotX =
        dragRotation.current.x -
        scrollTelemetry.mouseY * 0.2 +
        Math.cos(t * 0.38) * 0.05;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        damp
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        damp
      );
    }

    partRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = parts[idx];
      const breathe = Math.sin(t * 1.15 + idx * 0.7) * 0.035;
      const mouseShift = scrollTelemetry.mouseX * spec.zOffset * 0.45;
      mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, spec.zOffset * 1.55 + breathe, 0.1);
      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, mouseShift, 0.08);
    });

    if (orbitArcOneRef.current) {
      orbitArcOneRef.current.rotation.z = t * 0.24;
      orbitArcOneRef.current.rotation.x = 0.32 + Math.sin(t * 0.4) * 0.12;
    }
    if (orbitArcTwoRef.current) {
      orbitArcTwoRef.current.rotation.z = -t * 0.28;
      orbitArcTwoRef.current.rotation.y = 0.45 + Math.cos(t * 0.35) * 0.14;
    }
  });

  return (
    <group ref={outerAnchorRef} position={[anchorX, anchorY, 0]} scale={targetScale}>
      <mesh position={[0, 0, -1.3]}>
        <planeGeometry args={[6.8, 6.8]} />
        <shaderMaterial
          vertexShader={BACKGLOW_VERTEX}
          fragmentShader={BACKGLOW_FRAGMENT}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Float speed={1.65} rotationIntensity={0.12} floatIntensity={0.32}>
        <group ref={groupRef}>
          <group ref={orbitArcOneRef} rotation={[0.32, 0.2, 0]}>
            <mesh>
              <torusGeometry args={[2.46, 0.014, 20, 110]} />
              <meshStandardMaterial
                color="#DF542B"
                emissive="#DF542B"
                emissiveIntensity={0.75}
                metalness={0.3}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[2.46, 0, 0]}>
              <sphereGeometry args={[0.048, 16, 16]} />
              <meshStandardMaterial
                color="#FF8C66"
                emissive="#DF542B"
                emissiveIntensity={1.6}
              />
            </mesh>
            <mesh position={[-2.46, 0, 0]}>
              <sphereGeometry args={[0.036, 14, 14]} />
              <meshStandardMaterial
                color="#F6F4EF"
                emissive="#F6F4EF"
                emissiveIntensity={1.2}
              />
            </mesh>
          </group>

          <group ref={orbitArcTwoRef} rotation={[-0.25, 0.45, 0]}>
            <mesh>
              <torusGeometry args={[2.16, 0.01, 16, 96]} />
              <meshStandardMaterial
                color="#F6F4EF"
                emissive="#F6F4EF"
                emissiveIntensity={0.36}
                metalness={0.15}
                roughness={0.2}
                opacity={0.7}
                transparent
              />
            </mesh>
            <mesh position={[0, 2.16, 0]}>
              <sphereGeometry args={[0.036, 14, 14]} />
              <meshStandardMaterial
                color="#F6F4EF"
                emissive="#F6F4EF"
                emissiveIntensity={1.3}
              />
            </mesh>
          </group>

          {parts.map((part, idx) => (
            <mesh
              key={part.id}
              ref={(el) => {
                partRefs.current[idx] = el;
              }}
              geometry={part.geometry}
              material={part.role === 'orange' ? orangeMat : satinWhiteMat}
              position={[0, 0, part.zOffset * 1.55]}
            />
          ))}
        </group>
      </Float>

      {/* Baked single-frame shadow for zero per-frame GPU shadow cost */}
      <ContactShadows
        frames={1}
        resolution={256}
        position={[0, -2.55, 0]}
        opacity={0.45}
        scale={7.5}
        blur={2.5}
        far={4}
        color="#DF542B"
      />
    </group>
  );
};

const StudioDynamicLights: React.FC = () => {
  const movingLightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (movingLightRef.current) {
      movingLightRef.current.position.x = THREE.MathUtils.lerp(
        movingLightRef.current.position.x,
        2.0 + scrollTelemetry.mouseX * 3.5,
        0.08
      );
      movingLightRef.current.position.y = THREE.MathUtils.lerp(
        movingLightRef.current.position.y,
        1.5 + scrollTelemetry.mouseY * 2.5,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 6]} intensity={2.3} color="#FFFFFF" />
      <directionalLight position={[-6, -2, 4]} intensity={1.4} color="#DF542B" />
      <pointLight ref={movingLightRef} position={[2, 1.5, 4.5]} intensity={2.2} distance={15} color="#FFF3EA" />
    </>
  );
};

export const HeroCanvas3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const dragState = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });
  const dragRotation = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      className="relative w-full h-[290px] sm:h-[360px] lg:h-full lg:absolute lg:inset-0 z-0 cursor-grab active:cursor-grabbing"
      onPointerDown={(e) => {
        dragState.current = { active: true, lastX: e.clientX, lastY: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!dragState.current.active) return;
        const dx = e.clientX - dragState.current.lastX;
        const dy = e.clientY - dragState.current.lastY;
        dragRotation.current.y += dx * 0.0075;
        dragRotation.current.x = THREE.MathUtils.clamp(
          dragRotation.current.x + dy * 0.005,
          -0.65,
          0.65
        );
        dragState.current.lastX = e.clientX;
        dragState.current.lastY = e.clientY;
      }}
      onPointerUp={() => {
        dragState.current.active = false;
      }}
      onPointerLeave={() => {
        dragState.current.active = false;
      }}
    >
      <Canvas
        frameloop={inView ? 'always' : 'demand'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.2, 7.4], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <StudioDynamicLights />

        <Environment resolution={128}>
          <Lightformer form="rect" intensity={3.4} color="#FFFFFF" scale={[10, 5, 1]} position={[0, 5, 4]} />
          <Lightformer form="rect" intensity={2.4} color="#DF542B" scale={[6, 3, 1]} position={[-6, 1, 2]} />
          <Lightformer form="circle" intensity={2.6} color="#FFFFFF" scale={5} position={[5, -1, 4]} />
        </Environment>

        <HeroSculpture dragRotation={dragRotation} />
        <FluidShaderField />
        <AmbientLightDust />
      </Canvas>
    </div>
  );
};
