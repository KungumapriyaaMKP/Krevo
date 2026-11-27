import React, { useMemo, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollTelemetry } from '../utils/scrollStore';

gsap.registerPlugin(ScrollTrigger);

const SPHERE_VERTEX = `
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying float vNoise;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    float d1 = sin(position.x * 3.1 + uTime * 1.15);
    float d2 = cos(position.y * 3.3 - uTime * 0.95);
    float d3 = sin(position.z * 2.8 + uTime * 0.85);
    float disp = (d1 * d2 + d3) * 0.16 * uIntensity;
    vNoise = disp;
    vec3 displaced = position + normal * disp;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const SPHERE_FRAGMENT = `
  varying vec3 vNormal;
  varying float vNoise;

  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 2.4);
    vec3 darkBody = vec3(0.07, 0.06, 0.07);
    vec3 orangeRim = vec3(0.92, 0.35, 0.17);
    vec3 warmWhite = vec3(0.96, 0.93, 0.88);
    vec3 col = mix(darkBody, orangeRim, clamp(fresnel * 1.2 + vNoise * 1.3, 0.0, 1.0));
    col = mix(col, warmWhite, pow(fresnel, 4.0) * 0.55);
    gl_FragColor = vec4(col, 0.86);
  }
`;

const MorphingCoreShader: React.FC = () => {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uIntensity.value = 0.85 + Math.sin(scrollTelemetry.progress * Math.PI) * 0.65;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.25 + scrollTelemetry.progress * 3.8;
      meshRef.current.rotation.x = scrollTelemetry.mouseY * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.3 - scrollTelemetry.progress * 2.5;
      ringRef.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.2;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.55, 14]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={SPHERE_VERTEX}
          fragmentShader={SPHERE_FRAGMENT}
          uniforms={uniforms}
          transparent
        />
      </mesh>
      <mesh ref={ringRef} rotation={[1.15, 0.3, 0]}>
        <torusGeometry args={[2.3, 0.014, 14, 96]} />
        <meshStandardMaterial color="#DF542B" emissive="#DF542B" emissiveIntensity={0.65} transparent opacity={0.55} />
      </mesh>
    </group>
  );
};

const BENCHMARKS = [
  { label: 'SMM Reach Lift', value: '+310%' },
  { label: 'Peak Paid ROAS', value: '4.9x' },
  { label: 'Organic Traffic', value: '3.4x' },
  { label: 'Web Craft Score', value: '98 / 100' },
];

export const ParallaxManifesto: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLDivElement>(null);
  const lineTwoRef = useRef<HTMLDivElement>(null);
  const lineThreeRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        });

        tl.fromTo(
          lineOneRef.current,
          { xPercent: -10, rotateY: 6, transformPerspective: 1100 },
          { xPercent: 10, rotateY: -6, ease: 'none' },
          0
        )
          .fromTo(
            lineTwoRef.current,
            { xPercent: 12, scale: 0.94, transformPerspective: 1100 },
            { xPercent: -12, scale: 1.06, ease: 'none' },
            0
          )
          .fromTo(
            lineThreeRef.current,
            { xPercent: -8, rotateY: -6, transformPerspective: 1100 },
            { xPercent: 8, rotateY: 6, ease: 'none' },
            0
          );
      });

      gsap.from('.manifesto-stat', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifesto-stats-row',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-32 px-5 sm:px-10 border-y border-white/[0.08] bg-[#0D0C0D] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 opacity-75">
        <Canvas
          frameloop={inView ? 'always' : 'demand'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <MorphingCoreShader />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center select-none">
        <div className="space-y-1 sm:space-y-2 perspective-1200">
          <div
            ref={lineOneRef}
            className="font-display text-[clamp(2rem,8.5vw,6.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-stroke-bone will-change-transform"
          >
            Branding
          </div>
          <div
            ref={lineTwoRef}
            className="font-display text-[clamp(2rem,8.5vw,6.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#F4F1EC] will-change-transform"
          >
            Promotion
          </div>
          <div
            ref={lineThreeRef}
            className="font-display text-[clamp(2rem,8.5vw,6.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#DF542B] will-change-transform"
          >
            Marketing
          </div>
        </div>

        <div className="manifesto-stats-row grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-14 sm:mt-20 pt-8 sm:pt-10 border-t border-white/[0.08] text-left">
          {BENCHMARKS.map((item) => (
            <div key={item.label} className="manifesto-stat">
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#F4F1EC]">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-[#9B958E] mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ParallaxManifesto;
