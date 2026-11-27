import React, { useState, useEffect, useRef } from 'react';
import { RobotHeroVisual } from './RobotHeroVisual';
import { HomeBinaryAtmosphere } from './HomeBinaryAtmosphere';

const mIntegratedImg =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795792612/m_rrlidk.png';
const gIntegratedImg =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795792873/Futuristic_Neon_Mechanical_G_Logo_ktjfcr.png';

interface TitleSequenceScreenProps {
  onEnterPresentation: () => void;
  isExiting: boolean;
  reducedMotion?: boolean;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export const TitleSequenceScreen: React.FC<TitleSequenceScreenProps> = ({
  onEnterPresentation,
  isExiting,
  reducedMotion = false,
  isFullscreen = false,
  onToggleFullscreen,
}) => {
  // Phases:
  // 0: Initial black
  // 1: Violet atmospheric background appears (0-500ms)
  // 2: Robot slides in from right corner, then stops (600-1800ms)
  // 3: "MACHINE" typography emerges (900-1600ms)
  // 4: "LEARNING" typography emerges (1200-2000ms)
  const [phase, setPhase] = useState(0);

  // Subtle mouse parallax (only 2-4px max)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 50);
    const t2 = setTimeout(() => setPhase(2), 600);
    const t3 = setTimeout(() => setPhase(3), 900);
    const t4 = setTimeout(() => setPhase(4), 1300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || isExiting) return;
    const { innerWidth, innerHeight } = window;
    const nx = (e.clientX / innerWidth - 0.5) * 2;
    const ny = (e.clientY / innerHeight - 0.5) * 2;
    setMouseOffset({ x: nx * 3, y: ny * 3 });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) {
        e.preventDefault();
        onEnterPresentation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onEnterPresentation]);

  const robotVisible = phase >= 2;
  const machineVisible = phase >= 3;
  const learningVisible = phase >= 4;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onClick={onEnterPresentation}
      className="fixed inset-0 z-40 w-full h-full flex items-center justify-between select-none cursor-pointer overflow-hidden"
      style={{
        background:
          phase >= 1
            ? 'radial-gradient(ellipse 95% 85% at 75% 60%, #1e0e38 0%, #0d061c 50%, #05020a 100%)'
            : '#05020a',
        opacity: isExiting ? 0 : 1,
        filter: isExiting ? 'blur(10px)' : 'blur(0px)',
        transform: isExiting ? 'scale(1.03)' : 'scale(1)',
        transition: isExiting
          ? 'opacity 450ms ease-out, filter 450ms ease-out, transform 450ms ease-out'
          : 'none',
        pointerEvents: isExiting ? 'none' : 'auto',
      }}
    >
      {/* Soft atmospheric backlight */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${
          phase >= 1 ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'radial-gradient(circle at 75% 55%, rgba(139, 92, 246, 0.16) 0%, transparent 65%)',
        }}
      />

      {/* Atmospheric micro-noise texture */}
      <div className="absolute inset-0 pointer-events-none atmospheric-noise opacity-30 z-0" />

      {/* Dedicated Atmospheric Binary 0/1 Intelligence Layer (Behind Title & Robot) */}
      <HomeBinaryAtmosphere reducedMotion={reducedMotion} />

      {/* Minimal Fullscreen icon for Page 0 (no background, icon only) */}
      {onToggleFullscreen && (
        <div className="absolute top-5 right-5 sm:top-7 sm:right-8 z-50 pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFullscreen();
            }}
            className="p-2 text-zinc-500 hover:text-white transition-all duration-300 hover:scale-110 cursor-pointer focus:outline-none"
            title={isFullscreen ? 'Exit Fullscreen (F)' : 'Enter Fullscreen (F)'}
            aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? (
              // Collapse / Exit fullscreen icon
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
              </svg>
            ) : (
              // Expand / Enter fullscreen icon
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            )}
          </button>
        </div>
      )}

      {/* ========================================================
          LEFT SIDE: MASSIVE "MACHINE LEARNING" TYPOGRAPHY
          Simple motion graphics entrance + clean subtle motion blur exit
          ======================================================== */}
      <div
        className="relative z-30 w-full lg:w-[65%] h-full flex flex-col justify-center px-[5vw] pointer-events-auto"
        style={{
          transform: isExiting
            ? 'translate3d(-20px, 0, 0)'
            : `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
          transition: isExiting
            ? 'transform 450ms ease-out'
            : 'transform 200ms ease-out',
        }}
      >
        <div className="flex flex-col text-left tracking-tighter">
          {/* LINE 1: MACHINE (First M seamlessly replaced with custom futuristic 3D asset) */}
          <h1
            aria-label="Machine"
            className="font-black uppercase text-white leading-[0.84] select-none transition-all duration-1000 flex items-baseline tracking-[-0.04em]"
            style={{
              fontSize: 'clamp(64px, 13vw, 195px)',
              letterSpacing: '-0.04em',
              opacity: machineVisible ? 1 : 0,
              transform: machineVisible ? 'translateY(0)' : 'translateY(36px)',
              filter: machineVisible ? 'blur(0px)' : 'blur(10px)',
              textShadow: '0 20px 60px rgba(0, 0, 0, 0.7)',
            }}
          >
            <img
              src={mIntegratedImg}
              alt="M"
              className="inline-block pointer-events-none select-none object-contain shrink-0"
              style={{
                height: '0.77em',
                width: 'auto',
                verticalAlign: 'baseline',
                marginRight: '-0.01em',
                filter:
                  'contrast(1.05) brightness(1.05) drop-shadow(0 20px 40px rgba(0, 0, 0, 0.7))',
              }}
            />
            <span>ACHINE</span>
          </h1>

          {/* LINE 2: LEARNING (Final G seamlessly replaced with custom futuristic 3D asset) */}
          <h1
            aria-label="Learning"
            className="font-black uppercase text-zinc-100 leading-[0.84] select-none transition-all duration-1000 flex items-baseline tracking-[-0.04em]"
            style={{
              fontSize: 'clamp(64px, 13vw, 195px)',
              letterSpacing: '-0.04em',
              opacity: learningVisible ? 1 : 0,
              transform: learningVisible ? 'translateY(0)' : 'translateY(36px)',
              filter: learningVisible ? 'blur(0px)' : 'blur(10px)',
              textShadow: '0 20px 60px rgba(0, 0, 0, 0.7)',
            }}
          >
            <span>LEARNIN</span>
            <img
              src={gIntegratedImg}
              alt="G"
              className="inline-block pointer-events-none select-none object-contain shrink-0"
              style={{
                height: '0.725em',
                width: 'auto',
                verticalAlign: 'baseline',
                marginLeft: '0.045em',
                filter:
                  'contrast(1.04) brightness(1.03) drop-shadow(0 10px 20px rgba(0, 0, 0, 0.45))',
              }}
            />
          </h1>
        </div>
      </div>

      {/* ========================================================
          RIGHT SIDE: HIGH RESOLUTION AUTONOMOUS AI ROBOT GIF VISUAL
          Anchored gracefully on the right edge, matching dark violet mood
          ======================================================== */}
      <div className="absolute bottom-0 right-0 z-20 h-full w-full pointer-events-none flex items-end justify-end overflow-hidden">
        <RobotHeroVisual
          isExiting={isExiting}
          isVisible={robotVisible}
        />
      </div>
    </div>
  );
};
