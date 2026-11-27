import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface IntroMotionGraphics3DProps {
  isExiting: boolean;
  reducedMotion?: boolean;
}

export const IntroMotionGraphics3D: React.FC<IntroMotionGraphics3DProps> = ({
  isExiting,
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const warpTrailsRef = useRef<THREE.LineSegments>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  // 180 Data Particles
  const { positions, originalPositions, speeds, count } = useMemo(() => {
    const pCount = 180;
    const pos = new Float32Array(pCount * 3);
    const orig = new Float32Array(pCount * 3);
    const spd = new Float32Array(pCount);

    for (let i = 0; i < pCount; i++) {
      const x = (Math.random() - 0.5) * 18;
      const y = (Math.random() - 0.5) * 12;
      const z = -8 + Math.random() * 8;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      orig[i * 3] = x;
      orig[i * 3 + 1] = y;
      orig[i * 3 + 2] = z;

      spd[i] = 0.5 + Math.random() * 0.8;
    }
    return { positions: pos, originalPositions: orig, speeds: spd, count: pCount };
  }, []);

  // Warp Drive Light Trails (Lines drawn along Z axis for cinematic motion blur streak)
  const warpTrailsGeom = useMemo(() => {
    const trailCount = 60;
    const pts = new Float32Array(trailCount * 6);
    for (let i = 0; i < trailCount; i++) {
      const x = (Math.random() - 0.5) * 16;
      const y = (Math.random() - 0.5) * 10;
      const z = -6 + Math.random() * 6;
      // start point
      pts[i * 6] = x;
      pts[i * 6 + 1] = y;
      pts[i * 6 + 2] = z;
      // end point (streak)
      pts[i * 6 + 3] = x;
      pts[i * 6 + 4] = y;
      pts[i * 6 + 5] = z - 1.2;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    return geom;
  }, []);

  // Geometric Hairline Coordinate Vectors
  const lineGeom = useMemo(() => {
    const points: number[] = [];
    points.push(-6, 0, -2, 6, 0, -2);
    points.push(0, -4, -2, 0, 4, -2);
    points.push(-3, -2, -4, -3, 2, -4);
    points.push(3, -2, -4, 3, 2, -4);

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geom;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Slow ambient rotation
    groupRef.current.rotation.y = Math.sin(t * 0.1) * 0.05;
    groupRef.current.rotation.x = Math.cos(t * 0.08) * 0.03;

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.08;
      if (isExiting) {
        ring1Ref.current.scale.multiplyScalar(1 + delta * 2.2);
      }
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * 0.06;
      ring2Ref.current.rotation.y = -t * 0.07;
      if (isExiting) {
        ring2Ref.current.scale.multiplyScalar(1 + delta * 2.5);
      }
    }

    // Accelerate warp trails forward during transition
    if (warpTrailsRef.current && isExiting) {
      const posAttr = warpTrailsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length; i += 6) {
        arr[i + 2] += delta * 24.0;
        arr[i + 5] += delta * 24.0;
        // spread outward radially
        arr[i] *= 1 + delta * 1.5;
        arr[i + 1] *= 1 + delta * 1.5;
        arr[i + 3] *= 1 + delta * 1.5;
        arr[i + 4] *= 1 + delta * 1.5;
      }
      posAttr.needsUpdate = true;
    }

    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        if (isExiting) {
          // Rush forward through the camera with hyper-speed
          arr[i3 + 2] += delta * 22.0 * speeds[i];
          arr[i3] *= 1 + delta * 1.2;
          arr[i3 + 1] *= 1 + delta * 1.2;
        } else {
          arr[i3] -= (arr[i3] * 0.015) * delta * speeds[i];
          arr[i3 + 1] -= (arr[i3 + 1] * 0.015) * delta * speeds[i];
          arr[i3 + 2] += Math.sin(t * speeds[i]) * 0.003;

          if (Math.abs(arr[i3]) < 0.2 && Math.abs(arr[i3 + 1]) < 0.2) {
            arr[i3] = originalPositions[i3];
            arr[i3 + 1] = originalPositions[i3 + 1];
            arr[i3 + 2] = originalPositions[i3 + 2];
          }
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Hairline Coordinate Guidelines */}
      <lineSegments geometry={lineGeom}>
        <lineBasicMaterial
          color="#818cf8"
          transparent
          opacity={isExiting ? 0.02 : 0.12}
        />
      </lineSegments>

      {/* 2. Abstract Thin Orbital Concentric Rings */}
      <mesh ref={ring1Ref} position={[0, 0, -2.5]}>
        <ringGeometry args={[2.8, 2.808, 96]} />
        <meshBasicMaterial
          color="#a78bfa"
          transparent
          opacity={isExiting ? 0.02 : 0.18}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={ring2Ref} position={[0, 0, -2.5]} rotation={[Math.PI / 3, 0.2, 0]}>
        <ringGeometry args={[3.6, 3.608, 96]} />
        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={isExiting ? 0.01 : 0.12}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 3. Subtle Data Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isExiting ? 0.12 : 0.045}
          color="#c084fc"
          transparent
          opacity={isExiting ? 0.8 : 0.55}
          depthWrite={false}
        />
      </points>

      {/* 4. Warp Drive Speed Trails (Visible on Exit) */}
      {isExiting && (
        <lineSegments ref={warpTrailsRef} geometry={warpTrailsGeom}>
          <lineBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.85}
            linewidth={2}
          />
        </lineSegments>
      )}

      {/* Ambient Lighting */}
      <pointLight position={[0, 0, -1]} intensity={0.8} color="#818cf8" distance={10} />
      <pointLight position={[0, 2, 2]} intensity={0.5} color="#60a5fa" distance={8} />
    </group>
  );
};
