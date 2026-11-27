import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ClimaxNetwork3DProps {
  reducedMotion?: boolean;
}

export const ClimaxNetwork3D: React.FC<ClimaxNetwork3DProps> = ({ reducedMotion = false }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreHaloRef = useRef<THREE.Mesh>(null);

  // Synthesized majestic neural architecture
  const { nodes, lineGeometry } = useMemo(() => {
    const layers = [
      { x: -2.0, count: 3, spacing: 1.1 },
      { x: -0.7, count: 4, spacing: 0.95 },
      { x: 0.7, count: 4, spacing: 0.95 },
      { x: 2.0, count: 2, spacing: 1.2 },
    ];

    const nodeList: Array<{ pos: THREE.Vector3; isKey: boolean }> = [];
    const linePositions: number[] = [];

    let nodeOffset = 0;
    layers.forEach((layer, lIdx) => {
      const startY = -((layer.count - 1) * layer.spacing) / 2;
      for (let i = 0; i < layer.count; i++) {
        const y = startY + i * layer.spacing;
        const z = Math.sin(lIdx * 1.5 + i * 2.0) * 0.35;
        const pos = new THREE.Vector3(layer.x, y, z);
        nodeList.push({
          pos,
          isKey: lIdx === layers.length - 1 || (lIdx === 1 && i === 1),
        });
      }

      if (lIdx < layers.length - 1) {
        const nextLayer = layers[lIdx + 1];
        const nextOffset = nodeOffset + layer.count;
        for (let i = 0; i < layer.count; i++) {
          const fromIdx = nodeOffset + i;
          for (let j = 0; j < nextLayer.count; j++) {
            if (Math.abs(i - j) <= 1 || (i + j) % 2 === 0) {
              const toIdx = nextOffset + j;
              const p1 = nodeList[fromIdx].pos;
              const nextY = -((nextLayer.count - 1) * nextLayer.spacing) / 2 + j * nextLayer.spacing;
              const nextZ = Math.sin((lIdx + 1) * 1.5 + j * 2.0) * 0.35;
              linePositions.push(p1.x, p1.y, p1.z);
              linePositions.push(nextLayer.x, nextY, nextZ);
            }
          }
        }
      }
      nodeOffset += layer.count;
    });

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

    return { nodes: nodeList, lineGeometry: geom };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.2;
    groupRef.current.rotation.x = Math.cos(t * 0.12) * 0.08;
    groupRef.current.position.y = Math.sin(t * 0.25) * 0.06;

    if (coreHaloRef.current) {
      coreHaloRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* Hairline Synaptic Structural Links */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color="#818cf8"
          transparent
          opacity={0.4}
        />
      </lineSegments>

      {/* Nodes: Soft Titanium Beads */}
      {nodes.map((node, idx) => (
        <group key={idx} position={node.pos}>
          {node.isKey && (
            <mesh>
              <ringGeometry args={[0.22, 0.23, 32]} />
              <meshBasicMaterial
                color="#60a5fa"
                transparent
                opacity={0.5}
                side={THREE.DoubleSide}
              />
            </mesh>
          )}

          <mesh>
            <sphereGeometry args={[node.isKey ? 0.13 : 0.09, 32, 32]} />
            <meshStandardMaterial
              color={node.isKey ? '#f8fafc' : '#334155'}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          {node.isKey && (
            <pointLight color="#60a5fa" intensity={1.2} distance={3} />
          )}
        </group>
      ))}

      {/* Central Majestic Frosted Glass Core */}
      <mesh position={[0, 0, -0.2]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshPhysicalMaterial
          color="#1b1236"
          roughness={0.15}
          metalness={0.1}
          transmission={0.7}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Orbital Titanium Ring Halo */}
      <mesh ref={coreHaloRef} position={[0, 0, -0.2]} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.2, 0.012, 16, 96]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
};
