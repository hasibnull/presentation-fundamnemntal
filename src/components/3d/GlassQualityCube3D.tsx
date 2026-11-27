import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GlassQualityCube3DProps {
  qualityMode: 'good' | 'poor';
  reducedMotion?: boolean;
}

export const GlassQualityCube3D: React.FC<GlassQualityCube3DProps> = ({
  qualityMode,
  reducedMotion = false,
}) => {
  const cubeRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // 343 particles (7x7x7 grid)
  const { structuredPositions, noisyPositions, currentPositions, count } = useMemo(() => {
    const side = 7;
    const total = side * side * side;
    const struct = new Float32Array(total * 3);
    const noisy = new Float32Array(total * 3);
    const curr = new Float32Array(total * 3);

    const step = 2.0 / (side - 1);
    let idx = 0;

    for (let x = 0; x < side; x++) {
      for (let y = 0; y < side; y++) {
        for (let z = 0; z < side; z++) {
          const px = -1.0 + x * step;
          const py = -1.0 + y * step;
          const pz = -1.0 + z * step;

          // 1. Structured: Clean mathematical spatial lattice
          struct[idx * 3] = px;
          struct[idx * 3 + 1] = py;
          struct[idx * 3 + 2] = pz;

          // 2. Noisy: Distorted, non-representative scatter
          noisy[idx * 3] = px + (Math.sin(x * 3.5 + y * 2.0) * 0.4);
          noisy[idx * 3 + 1] = py + (Math.cos(y * 4.0 + z * 2.0) * 0.4);
          noisy[idx * 3 + 2] = pz + (Math.sin(z * 3.5 + x * 2.0) * 0.4);

          curr[idx * 3] = struct[idx * 3];
          curr[idx * 3 + 1] = struct[idx * 3 + 1];
          curr[idx * 3 + 2] = struct[idx * 3 + 2];

          idx++;
        }
      }
    }

    return {
      structuredPositions: struct,
      noisyPositions: noisy,
      currentPositions: curr,
      count: total,
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (cubeRef.current && !reducedMotion) {
      cubeRef.current.rotation.y = t * 0.12;
      // When in noisy state, slightly tilt/distort!
      const targetTilt = qualityMode === 'poor' ? 0.15 : 0.04;
      cubeRef.current.rotation.z = THREE.MathUtils.lerp(cubeRef.current.rotation.z, targetTilt, delta * 2);
    }

    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const targets = qualityMode === 'good' ? structuredPositions : noisyPositions;
      const lerpSpeed = delta * 3.0;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        arr[i3] = THREE.MathUtils.lerp(arr[i3], targets[i3], lerpSpeed);
        arr[i3 + 1] = THREE.MathUtils.lerp(arr[i3 + 1], targets[i3 + 1], lerpSpeed);
        arr[i3 + 2] = THREE.MathUtils.lerp(arr[i3 + 2], targets[i3 + 2], lerpSpeed);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={cubeRef} position={[0, 0, 0]}>
      {/* Large Transparent Glass Cube */}
      <mesh>
        <boxGeometry args={[2.5, 2.5, 2.5]} />
        <meshPhysicalMaterial
          color="#161233"
          roughness={0.12}
          metalness={0.1}
          transmission={0.88}
          thickness={0.7}
          transparent
          opacity={0.55}
          clearcoat={0.6}
        />
      </mesh>

      {/* Hairline Bevels */}
      <mesh>
        <boxGeometry args={[2.52, 2.52, 2.52]} />
        <meshBasicMaterial
          color={qualityMode === 'good' ? '#818cf8' : '#a855f7'}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Internal Transforming Data Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[currentPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color={qualityMode === 'good' ? '#f8fafc' : '#c4b5fd'}
          transparent
          opacity={0.85}
        />
      </points>

      {/* Key Lighting */}
      <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[0, 0, 0]} intensity={1.0} color="#818cf8" distance={4} />
    </group>
  );
};
