import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ThreeTypesHero3DProps {
  activeType: number; // 0: Supervised, 1: Unsupervised, 2: Reinforcement
  onSelectType?: (type: number) => void;
  reducedMotion?: boolean;
}

export const ThreeTypesHero3D: React.FC<ThreeTypesHero3DProps> = ({
  activeType,
  onSelectType,
  reducedMotion = false,
}) => {
  const group1Ref = useRef<THREE.Group>(null);
  const group2Ref = useRef<THREE.Group>(null);
  const group3Ref = useRef<THREE.Group>(null);
  const agentRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (group1Ref.current) {
      group1Ref.current.rotation.y = t * 0.15;
    }
    if (group2Ref.current) {
      group2Ref.current.rotation.y = t * 0.2;
    }
    if (group3Ref.current) {
      group3Ref.current.rotation.y = t * 0.12;
    }

    if (agentRef.current) {
      agentRef.current.position.x = Math.cos(t * 2.2) * 0.45;
      agentRef.current.position.z = Math.sin(t * 2.2) * 0.45;
    }
  });

  const spacing = 2.4;

  return (
    <group position={[0, 0, 0]}>
      {/* 01: SUPERVISED — Clean dual-tone labeled dataset structure */}
      <group
        ref={group1Ref}
        position={[-spacing, 0, activeType === 0 ? 0.4 : -0.2]}
        scale={activeType === 0 ? [1.15, 1.15, 1.15] : [0.9, 0.9, 0.9]}
        onClick={() => onSelectType?.(0)}
      >
        {/* Class A (Matte Titanium) */}
        <mesh position={[-0.32, 0.25, 0]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial
            color={activeType === 0 ? '#60a5fa' : '#334155'}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Class B (Polished Platinum) */}
        <mesh position={[0.32, -0.25, 0]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial
            color={activeType === 0 ? '#f8fafc' : '#1e293b'}
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        {/* Clean separating hyperplane */}
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <planeGeometry args={[1.4, 0.015]} />
          <meshBasicMaterial color="#94a3b8" />
        </mesh>
      </group>

      {/* 02: UNSUPERVISED — Self-clustering nested spatial rings */}
      <group
        ref={group2Ref}
        position={[0, 0, activeType === 1 ? 0.4 : -0.2]}
        scale={activeType === 1 ? [1.15, 1.15, 1.15] : [0.9, 0.9, 0.9]}
        onClick={() => onSelectType?.(1)}
      >
        <mesh>
          <torusGeometry args={[0.65, 0.018, 16, 64]} />
          <meshStandardMaterial
            color={activeType === 1 ? '#a78bfa' : '#334155'}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
          <torusGeometry args={[0.45, 0.015, 16, 64]} />
          <meshStandardMaterial
            color={activeType === 1 ? '#60a5fa' : '#1e293b'}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        {/* Cluster centroids */}
        <mesh position={[-0.2, 0.2, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0.2, -0.2, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* 03: REINFORCEMENT — Agent navigating trial-and-error environment */}
      <group
        ref={group3Ref}
        position={[spacing, 0, activeType === 2 ? 0.4 : -0.2]}
        scale={activeType === 2 ? [1.15, 1.15, 1.15] : [0.9, 0.9, 0.9]}
        onClick={() => onSelectType?.(2)}
      >
        {/* Environment grid plane */}
        <mesh rotation={[-Math.PI / 3, 0, 0]}>
          <planeGeometry args={[1.2, 1.2]} />
          <meshStandardMaterial
            color="#0f172a"
            wireframe
            roughness={0.5}
          />
        </mesh>
        {/* Target Goal Beacon */}
        <mesh position={[0, 0.4, 0]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color={activeType === 2 ? '#60a5fa' : '#475569'}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
        {/* Moving Agent */}
        <mesh ref={agentRef} position={[0, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#3b82f6"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* Lighting */}
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[0, 0, 2]} intensity={0.8} color="#818cf8" distance={6} />
    </group>
  );
};
