import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroBackgroundProps {
  isDark: boolean;
}

interface ParticleDefinition {
  position: [number, number, number];
  scale: number;
  drift: [number, number, number];
  speed: number;
  phase: number;
  rotation: [number, number, number];
}

function createSeededRandom(seed: number) {
  let value = seed;

  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function VisibilityPauser({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const { clock } = useThree();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          clock.start();
        } else {
          clock.stop();
        }
      },
      { threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef, clock]);

  return null;
}

function ParticleField({
  isDark,
  mouse,
}: {
  isDark: boolean;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const tempObject = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const random = createSeededRandom(42);

    return Array.from({ length: 40 }, () => ({
      position: [
        (random() - 0.5) * 14 + 2,
        (random() - 0.5) * 10,
        (random() - 0.5) * 12,
      ] as [number, number, number],
      scale: 0.04 + random() * 0.14,
      drift: [
        (random() - 0.5) * 0.7,
        (random() - 0.5) * 0.55,
        (random() - 0.5) * 0.45,
      ] as [number, number, number],
      speed: 0.18 + random() * 0.42,
      phase: random() * Math.PI * 2,
      rotation: [random() * Math.PI, random() * Math.PI, random() * Math.PI] as [
        number,
        number,
        number,
      ],
    })) satisfies ParticleDefinition[];
  }, []);

  useFrame((state) => {
    const mesh = meshRef.current;

    if (!mesh) {
      return;
    }

    const time = state.clock.elapsedTime;

    particles.forEach((particle, index) => {
      const wave = time * particle.speed + particle.phase;

      tempObject.position.set(
        particle.position[0] + Math.sin(wave) * particle.drift[0],
        particle.position[1] + Math.cos(wave * 1.15) * particle.drift[1],
        particle.position[2] + Math.sin(wave * 0.8) * particle.drift[2],
      );
      tempObject.rotation.set(
        particle.rotation[0] + time * particle.speed * 0.22,
        particle.rotation[1] + time * particle.speed * 0.18,
        particle.rotation[2] + time * particle.speed * 0.14,
      );
      tempObject.scale.setScalar(particle.scale);
      tempObject.updateMatrix();
      mesh.setMatrixAt(index, tempObject.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.current.y * 0.05,
        0.025,
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.current.x * 0.05,
        0.025,
      );
    }

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouse.current.x * 0.2,
      0.025,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      mouse.current.y * 0.16,
      0.025,
    );
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={isDark ? 0.8 : 0.65} />
      <pointLight position={[3, 4, 6]} intensity={isDark ? 1.05 : 0.72} color={isDark ? '#6ee7b7' : '#059669'} />
      <pointLight position={[-5, -2, 4]} intensity={isDark ? 0.8 : 0.48} color={isDark ? '#34d399' : '#34d399'} />

      <instancedMesh ref={meshRef} args={[undefined, undefined, particles.length]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={isDark ? '#34d399' : '#34d399'}
          emissive={isDark ? '#059669' : '#a7f3d0'}
          emissiveIntensity={isDark ? 0.3 : 0.22}
          metalness={0.5}
          roughness={0.34}
          transparent
          opacity={isDark ? 0.42 : 0.32}
        />
      </instancedMesh>
    </group>
  );
}

export default function HeroBackground({ isDark }: HeroBackgroundProps) {
  const mouse = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (event.clientY / window.innerHeight - 0.5) * -2;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });

    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0">
      <Suspense fallback={null}>
        <Canvas
          frameloop="always"
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
          camera={{ position: [0, 0, 9.2], fov: 48 }}
        >
          <VisibilityPauser containerRef={containerRef} />
          <ParticleField isDark={isDark} mouse={mouse} />
        </Canvas>
      </Suspense>
    </div>
  );
}
