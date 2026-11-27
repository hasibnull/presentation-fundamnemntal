import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface DataCubeTransform3DProps {
  reducedMotion?: boolean;
}

export const DataCubeTransform3D: React.FC<DataCubeTransform3DProps> = ({
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // 216 particles (6x6x6 grid inside cube) + stream particles
  const { gridPositions, streamPositions, currentPositions, count } = useMemo(() => {
    const side = 6;
    const total = side * side * side;
    const grid = new Float32Array(total * 3);
    const stream = new Float32Array(total * 3);
    const curr = new Float32Array(total * 3);

    const step = 1.6 / (side - 1);
    let idx = 0;

    for (let x = 0; x < side; x++) {
      for (let y = 0; y < side; y++) {
        for (let z = 0; z < side; z++) {
          // Organized grid target inside cube [-0.8 to +0.8]
          grid[idx * 3] = -0.8 + x * step;
          grid[idx * 3 + 1] = -0.8 + y * step;
          grid[idx * 3 + 2] = -0.8 + z * step;

          // Disorganized chaotic incoming stream on the left [-3.0 to -0.8]
          stream[idx * 3] = -3.2 + Math.random() * 2.2;
          stream[idx * 3 + 1] = (Math.random() - 0.5) * 2.4;
          stream[idx * 3 + 2] = (Math.random() - 0.5) * 2.0;

          curr[idx * 3] = stream[idx * 3];
          curr[idx * 3 + 1] = stream[idx * 3 + 1];
          curr[idx * 3 + 2] = stream[idx * 3 + 2];

          idx++;
        }
      }
    }

    return { gridPositions: grid, streamPositions: stream, currentPositions: curr, count: total };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.position.y = Math.sin(t * 0.4) * 0.06;
    groupRef.current.rotation.y = t * 0.15;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;

    // Continuously animate particles transitioning from chaotic stream into structured matrix
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const cycle = (Math.sin(t * 0.8) + 1) / 2; // 0 to 1 smooth cycle

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        // Interpolate smoothly between chaotic stream and organized crystalline grid
        const targetX = THREE.MathUtils.lerp(streamPositions[i3], gridPositions[i3], Math.min(1, cycle * 1.3));
        const targetY = THREE.MathUtils.lerp(streamPositions[i3 + 1], gridPositions[i3 + 1], Math.min(1, cycle * 1.3));
        const targetZ = THREE.MathUtils.lerp(streamPositions[i3 + 2], gridPositions[i3 + 2], Math.min(1, cycle * 1.3));

        arr[i3] = THREE.MathUtils.lerp(arr[i3], targetX, delta * 3.0);
        arr[i3 + 1] = THREE.MathUtils.lerp(arr[i3 + 1], targetY, delta * 3.0);
        arr[i3 + 2] = THREE.MathUtils.lerp(arr[i3 + 2], targetZ, delta * 3.0);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 3D Transparent Frosted Model Cube */}
      <group ref={cubeRef}>
        <mesh>
          <boxGeometry args={[2.2, 2.2, 2.2]} />
          <meshPhysicalMaterial
            color="#0c0e2b"
            roughness={0.15}
            metalness={0.1}
            transmission={0.85}
            thickness={0.6}
            transparent
            opacity={0.5}
            clearcoat={0.6}
          />
        </mesh>

        {/* Crisp Hairline Bevel Edges */}
        <mesh>
          <boxGeometry args={[2.22, 2.22, 2.22]} />
          <meshBasicMaterial
            color="#60a5fa"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Model Core Spine Axis */}
        <mesh>
          <cylinderGeometry args={[0.02, 0.02, 2.6, 16]} />
          <meshStandardMaterial color="#93c5fd" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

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
          color="#93c5fd"
          transparent
          opacity={0.88}
        />
      </points>

      {/* Key lighting */}
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#f8fafc" />
      <pointLight position={[0, 0, 0]} intensity={1.0} color="#3b82f6" distance={4} />
    </group>
  );
};
