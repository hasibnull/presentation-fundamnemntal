import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { IntroMotionGraphics3D } from './IntroMotionGraphics3D';

interface PresentationCanvasProps {
  currentSlide: number; // 1 to 14
  isIntro: boolean;
  isIntroExiting: boolean;
  slide3Stage: number;
  setSlide3Stage: (stage: number) => void;
  slide4Type: number;
  setSlide4Type: (type: number) => void;
  slide5Index: number;
  setSlide5Index: (index: number) => void;
  slide6Quality: 'good' | 'poor';
  reducedMotion?: boolean;
}

const SceneContent: React.FC<{
  currentSlide: number;
  isIntro: boolean;
  isIntroExiting: boolean;
  slide3Stage: number;
  slide4Type: number;
  setSlide4Type: (type: number) => void;
  slide5Index: number;
  setSlide5Index: (index: number) => void;
  slide6Quality: 'good' | 'poor';
  reducedMotion?: boolean;
}> = ({
  currentSlide,
  isIntro,
  isIntroExiting,
  slide3Stage,
  slide4Type,
  setSlide4Type,
  slide5Index,
  setSlide5Index,
  slide6Quality,
  reducedMotion = false,
}) => {
  const heroGroupRef = useRef<THREE.Group>(null);
  const targetPos = useRef(new THREE.Vector3(1.75, 0, 0));

  useFrame((state, delta) => {
    if (isIntro) {
      targetPos.current.set(0, 0, 0);
    } else {
      const isCentered = currentSlide === 5 || currentSlide === 7 || currentSlide === 13;
      const destX = isCentered ? 0 : 1.75;
      const destY = currentSlide === 5 ? 0.35 : currentSlide === 7 ? 0.4 : currentSlide === 13 ? 0.15 : 0;
      targetPos.current.set(destX, destY, 0);
    }

    if (heroGroupRef.current) {
      heroGroupRef.current.position.lerp(targetPos.current, delta * 3.5);

      if (!reducedMotion) {
        const mouseX = state.pointer.x * (isIntro ? 0.04 : 0.08);
        const mouseY = state.pointer.y * (isIntro ? 0.04 : 0.08);
        heroGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          heroGroupRef.current.rotation.y,
          mouseX,
          delta * 2.5
        );
        heroGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          heroGroupRef.current.rotation.x,
          -mouseY,
          delta * 2.5
        );
      }
    }
  });

  return (
    <>
      {/* Studio Lighting */}
      <ambientLight intensity={0.45} color="#e0e7ff" />
      <directionalLight position={[5, 6, 4]} intensity={1.3} color="#ffffff" />
      <directionalLight position={[-4, 2, -3]} intensity={0.4} color="#818cf8" />

      {/* Hero 3D Objects: Only active for Page 0 Opening Sequence; Slides 1 to 14 are blank */}
      <group ref={heroGroupRef} position={[0, 0, 0]}>
        {isIntro && (
          <IntroMotionGraphics3D isExiting={isIntroExiting} reducedMotion={reducedMotion} />
        )}
      </group>
    </>
  );
};

export const PresentationCanvas: React.FC<PresentationCanvasProps> = (props) => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto z-10">
      <Canvas
        camera={{ position: [0, 0, 5.8], fov: 45, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneContent {...props} />
      </Canvas>
    </div>
  );
};
