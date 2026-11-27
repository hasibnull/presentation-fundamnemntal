import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LuxuryCoreOrbit3DProps {
  selectedIndex: number;
  onSelectApplication: (index: number) => void;
  reducedMotion?: boolean;
}

export const LuxuryCoreOrbit3D: React.FC<LuxuryCoreOrbit3DProps> = ({
  selectedIndex,
  onSelectApplication,
  reducedMotion = false,
}) => {
  const coreRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);

  const applications = [
    { id: 'rec', title: 'Recommendations', angle: 0 },
    { id: 'voice', title: 'Voice', angle: Math.PI / 2 },
    { id: 'vision', title: 'Vision', angle: Math.PI },
    { id: 'fraud', title: 'Fraud', angle: (Math.PI * 3) / 2 },
  ];

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.15;
      coreRef.current.rotation.x = Math.sin(t * 0.1) * 0.08;
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y = t * 0.1;
    }
  });

  const baseRadius = 2.0;

  return (
    <group position={[0, 0, 0]}>
      {/* Central Luxury AI Monolith Core */}
      <group ref={coreRef}>
        <mesh>
          <dodecahedronGeometry args={[0.85, 0]} />
          <meshPhysicalMaterial
            color="#110d2e"
            roughness={0.12}
            metalness={0.85}
            clearcoat={0.8}
            clearcoatRoughness={0.1}
            reflectivity={0.8}
          />
        </mesh>

        {/* Fine Platinum Wireframe Frame */}
        <mesh>
          <dodecahedronGeometry args={[0.88, 0]} />
          <meshBasicMaterial
            color="#a78bfa"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Core Seed Light */}
        <pointLight color="#60a5fa" intensity={1.5} distance={5} />
      </group>

      {/* Orbit Ring Track */}
      <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[baseRadius, 0.01, 16, 128]} />
        <meshBasicMaterial color="#334155" transparent opacity={0.35} />
      </mesh>

      {/* Orbiting Minimal Spheres */}
      <group ref={orbitRef}>
        {applications.map((app, idx) => {
          const isSelected = selectedIndex === idx;
          // When active, moves closer to center!
          const r = isSelected ? baseRadius * 0.65 : baseRadius;
          const x = Math.cos(app.angle) * r;
          const z = Math.sin(app.angle) * r;

          return (
            <group
              key={app.id}
              position={[x, 0, z]}
              onClick={() => onSelectApplication(idx)}
            >
              {/* Connector line to core */}
              {isSelected && (
                <line>
                  <bufferGeometry>
                    <bufferAttribute
                      attach="attributes-position"
                      args={[new Float32Array([-x, 0, -z, 0, 0, 0]), 3]}
                    />
                  </bufferGeometry>
                  <lineBasicMaterial color="#60a5fa" transparent opacity={0.6} />
                </line>
              )}

              {/* Minimal Satellite Orb */}
              <mesh scale={isSelected ? [1.4, 1.4, 1.4] : [1, 1, 1]}>
                <sphereGeometry args={[0.12, 24, 24]} />
                <meshStandardMaterial
                  color={isSelected ? '#60a5fa' : '#cbd5e1'}
                  metalness={0.9}
                  roughness={0.15}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Studio Lighting */}
      <directionalLight position={[4, 6, 4]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-3, -2, -3]} intensity={0.6} color="#c084fc" distance={6} />
    </group>
  );
};
