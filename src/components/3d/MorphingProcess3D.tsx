import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface MorphingProcess3DProps {
  stage: number; // 0: DATA, 1: TRAIN, 2: MODEL, 3: PREDICT
  reducedMotion?: boolean;
}

export const MorphingProcess3D: React.FC<MorphingProcess3DProps> = ({
  stage,
  reducedMotion = false,
}) => {
  const masterGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const waveRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !masterGroupRef.current) return;
    const t = state.clock.elapsedTime;

    // Gentle floating
    masterGroupRef.current.position.y = Math.sin(t * 0.4) * 0.08;
    masterGroupRef.current.rotation.y = t * 0.15;

    // Rings rotation (Active during Stage 1: TRAINING)
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * (stage === 1 ? 0.9 : 0.2);
      ring1Ref.current.rotation.y = t * (stage === 1 ? 0.7 : 0.15);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * (stage === 1 ? 0.8 : 0.15);
      ring2Ref.current.rotation.z = t * (stage === 1 ? 0.6 : 0.1);
    }

    // Model core (Active during Stage 2: MODEL & Stage 3: PREDICT)
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.3;
    }

    // Prediction energy wave (Active during Stage 3: PREDICT)
    if (waveRef.current) {
      const scale = 1 + (Math.sin(t * 3.5) + 1) * 0.4;
      waveRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={masterGroupRef} position={[0, 0, 0]}>
      {/* STATE 01 & ALL: RAW DATA SATELLITE PARTICLES */}
      <group>
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * Math.PI * 2;
          const r = stage === 0 ? 1.6 + (i % 3) * 0.4 : stage === 1 ? 1.2 : 0.7;
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle * 2) * 0.5;
          const z = Math.sin(angle) * r;
          return (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[stage === 0 ? 0.08 : 0.04, 16, 16]} />
              <meshStandardMaterial
                color={stage === 3 ? '#60a5fa' : '#cbd5e1'}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          );
        })}
      </group>

      {/* STATE 02: ROTATING TRAINING GIMBAL RINGS */}
      <mesh
        ref={ring1Ref}
        scale={stage === 1 ? [1.1, 1.1, 1.1] : [0.9, 0.9, 0.9]}
      >
        <torusGeometry args={[1.6, 0.018, 16, 64]} />
        <meshStandardMaterial
          color={stage === 1 ? '#60a5fa' : '#334155'}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      <mesh
        ref={ring2Ref}
        scale={stage === 1 ? [1.1, 1.1, 1.1] : [0.85, 0.85, 0.85]}
      >
        <torusGeometry args={[1.35, 0.015, 16, 64]} />
        <meshStandardMaterial
          color={stage === 1 ? '#93c5fd' : '#1e293b'}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* STATE 03: ORGANIZED GEOMETRIC NEURAL MODEL CORE */}
      <mesh
        ref={coreRef}
        scale={stage >= 2 ? [1.1, 1.1, 1.1] : [0.4, 0.4, 0.4]}
      >
        <icosahedronGeometry args={[0.9, 0]} />
        <meshPhysicalMaterial
          color={stage === 3 ? '#1e3a8a' : '#0f172a'}
          roughness={0.2}
          metalness={0.9}
          transmission={0.4}
          clearcoat={0.6}
        />
      </mesh>

      {/* Outer wireframe shell for model */}
      <mesh scale={stage >= 2 ? [1.15, 1.15, 1.15] : [0.42, 0.42, 0.42]}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshBasicMaterial
          color={stage >= 2 ? '#60a5fa' : '#334155'}
          wireframe
          transparent
          opacity={stage >= 2 ? 0.7 : 0.2}
        />
      </mesh>

      {/* STATE 04: PREDICTION RADIANT OUTPUT PULSE */}
      {stage === 3 && (
        <group>
          {/* Inner glowing sphere */}
          <mesh>
            <sphereGeometry args={[0.35, 32, 32]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#3b82f6"
              emissiveIntensity={1.2}
            />
          </mesh>

          {/* Expanding energy halo wave */}
          <mesh ref={waveRef}>
            <sphereGeometry args={[1.2, 24, 24]} />
            <meshBasicMaterial
              color="#60a5fa"
              wireframe
              transparent
              opacity={0.3}
            />
          </mesh>

          <pointLight color="#3b82f6" intensity={2.5} distance={6} />
        </group>
      )}

      {/* Studio lighting */}
      <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-3, -3, -2]} intensity={0.6} color="#3b82f6" distance={6} />
    </group>
  );
};
