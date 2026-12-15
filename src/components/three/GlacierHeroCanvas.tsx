import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

interface IceFieldProps {
  reducedMotion: boolean;
}

function IceParticles({ reducedMotion }: IceFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 420;

  const { positions, colors, speeds } = useMemo(() => {
    const rand = createSeededRandom(202607);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    const iceColor = new THREE.Color('#A8DADC');
    const snowColor = new THREE.Color('#F7FAFC');
    const deepColor = new THREE.Color('#5CA4B8');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 18;
      pos[i * 3 + 1] = (rand() - 0.5) * 11;
      pos[i * 3 + 2] = (rand() - 0.5) * 8;

      const mix = rand();
      const c = mix < 0.5 ? iceColor : mix < 0.85 ? snowColor : deepColor;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      spd[i] = 0.14 + rand() * 0.32;
    }

    return { positions: pos, colors: col, speeds: spd };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;

    const geom = pointsRef.current.geometry;
    const attr = geom.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const elapsed = state.clock.elapsedTime;
    const step = Math.min(delta, 0.05);

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx] += Math.sin(elapsed * 0.35 + i) * 0.0025 + step * 0.16 * speeds[i];
      arr[idx + 1] -= step * 0.28 * speeds[i];

      if (arr[idx + 1] < -5.8) {
        arr[idx + 1] = 5.8;
      }
      if (arr[idx] > 9.5) {
        arr[idx] = -9.5;
      }
    }
    attr.needsUpdate = true;

    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      state.pointer.x * 0.14,
      0.03
    );
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      -state.pointer.y * 0.08,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingIceCrystals({ reducedMotion }: IceFieldProps) {
  const groupRef = useRef<THREE.Group>(null);

  const shards = useMemo(() => {
    const rand = createSeededRandom(8611);
    return Array.from({ length: 14 }, (_, idx) => ({
      id: idx,
      position: [(rand() - 0.5) * 14, (rand() - 0.5) * 7, -1.5 - rand() * 4] as [
        number,
        number,
        number,
      ],
      rotation: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI] as [number, number, number],
      scale: 0.12 + rand() * 0.24,
      speed: 0.25 + rand() * 0.45,
    }));
  }, []);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const shard = shards[idx];
      if (!shard) return;
      child.rotation.x = shard.rotation[0] + t * 0.12 * shard.speed;
      child.rotation.y = shard.rotation[1] + t * 0.18 * shard.speed;
      child.position.y = shard.position[1] + Math.sin(t * 0.5 * shard.speed + idx) * 0.22;
    });
  });

  return (
    <group ref={groupRef}>
      {shards.map((shard) => (
        <mesh
          key={shard.id}
          position={shard.position}
          rotation={shard.rotation}
          scale={shard.scale}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#A8DADC"
            emissive="#164B60"
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.35}
            transparent
            opacity={0.26}
          />
        </mesh>
      ))}
    </group>
  );
}

export function GlacierHeroCanvas() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 52 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#071D2B', 4, 14]} />
        <ambientLight intensity={0.7} color="#A8DADC" />
        <directionalLight position={[4, 6, 4]} intensity={1.1} color="#F7FAFC" />
        <pointLight position={[-4, -2, 2]} intensity={0.6} color="#164B60" />
        <IceParticles reducedMotion={reducedMotion} />
        <FloatingIceCrystals reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
