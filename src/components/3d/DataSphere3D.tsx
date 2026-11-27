import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface DataSphere3DProps {
  reducedMotion?: boolean;
}

export const DataSphere3D: React.FC<DataSphere3DProps> = ({ reducedMotion = false }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const isInitialized = useRef(false);

  // Internal data constellation (nodes and subtle links)
  const { nodePositions, linePositions } = useMemo(() => {
    const count = 38;
    const pos = new Float32Array(count * 3);
    const linePos: number[] = [];
    const radius = 1.1;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = radius * Math.cbrt(Math.random() * 0.85 + 0.15);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }

    // Connect close points
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.65) {
          linePos.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
          linePos.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
        }
      }
    }

    return {
      nodePositions: pos,
      linePositions: new Float32Array(linePos),
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!isInitialized.current) {
      if (!reducedMotion) {
        groupRef.current.scale.set(0.3, 0.3, 0.3);
      }
      isInitialized.current = true;
    }

    if (!reducedMotion) {
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), delta * 4.0);
    }

    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    groupRef.current.position.y = Math.sin(t * 0.4) * 0.08;
    groupRef.current.rotation.y = t * 0.12;

    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.18;
      coreRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Frosted Translucent Glass Enclosure */}
      <mesh>
        <sphereGeometry args={[1.55, 64, 64]} />
        <meshPhysicalMaterial
          color="#1e1038"
          roughness={0.12}
          metalness={0.1}
          transmission={0.88}
          thickness={0.8}
          transparent
          opacity={0.65}
          reflectivity={0.6}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Hairline glass silhouette rim */}
      <mesh>
        <sphereGeometry args={[1.56, 32, 32]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* 2. Internal Constellation (Data points & links) */}
      <group ref={coreRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[nodePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.065}
            color="#60a5fa"
            transparent
            opacity={0.9}
          />
        </points>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[linePositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#a78bfa"
            transparent
            opacity={0.3}
          />
        </lineSegments>

        {/* Central glowing seed nucleus */}
        <mesh>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color="#f8fafc"
            emissive="#3b82f6"
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* 3. Equatorial Titanium Measurement Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.9, 0.012, 16, 128]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Soft key & rim lighting */}
      <pointLight position={[2, 3, 3]} intensity={1.5} color="#e0e7ff" distance={7} />
      <pointLight position={[-2, -2, -2]} intensity={0.8} color="#818cf8" distance={6} />
    </group>
  );
};
