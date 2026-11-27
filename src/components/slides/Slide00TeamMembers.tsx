import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

export interface TeamMember {
  id: string;
  name: string;
  memberId: string;
  photoUrl: string;
  accentColor: string;
  badgeBg: string;
  borderGlow: string;
  outerGlow: string;
  innerGlow: string;
  pillText: string;
  pillBorder: string;
  flareSide: 'left' | 'right' | 'bottom';
  sideIntensity: 'strong' | 'soft';
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-1',
    name: 'Sayeed Tasneem Ahmad',
    memberId: '263-15-203',
    photoUrl: 'https://res.cloudinary.com/dfse8lyl6/image/upload/v1793207970/tasneem_opdhel.jpg',
    accentColor: '#22d3ee',
    badgeBg: 'rgba(6, 182, 212, 0.22)',
    borderGlow: 'rgba(72, 236, 255, 0.92)',
    outerGlow: 'rgba(34, 211, 238, 0.45)',
    innerGlow: 'rgba(34, 211, 238, 0.24)',
    pillText: '#e0faff',
    pillBorder: 'rgba(72, 236, 255, 0.85)',
    flareSide: 'left',
    sideIntensity: 'strong',
  },
  {
    id: 'member-2',
    name: 'Shajedul Islam',
    memberId: '263-15-252',
    photoUrl: 'https://res.cloudinary.com/dfse8lyl6/image/upload/v1793207972/sajedul_d3e1is.jpg',
    accentColor: '#818cf8',
    badgeBg: 'rgba(99, 102, 241, 0.22)',
    borderGlow: 'rgba(139, 152, 255, 0.82)',
    outerGlow: 'rgba(99, 102, 241, 0.38)',
    innerGlow: 'rgba(129, 140, 248, 0.22)',
    pillText: '#e0e7ff',
    pillBorder: 'rgba(147, 160, 255, 0.78)',
    flareSide: 'left',
    sideIntensity: 'soft',
  },
  {
    id: 'member-3',
    name: 'SM Muhit Hasan Parosh',
    memberId: '263-15-206',
    photoUrl: 'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795521551/Monochrome_Studio_Portrait_with_Sunglasses_f3o9sz.png',
    accentColor: '#3b82f6',
    badgeBg: 'rgba(37, 99, 235, 0.24)',
    borderGlow: 'rgba(96, 175, 255, 0.86)',
    outerGlow: 'rgba(59, 130, 246, 0.42)',
    innerGlow: 'rgba(59, 130, 246, 0.24)',
    pillText: '#dbeafe',
    pillBorder: 'rgba(96, 175, 255, 0.8)',
    flareSide: 'bottom',
    sideIntensity: 'soft',
  },
  {
    id: 'member-4',
    name: 'Mahmudul Hasan Nirob',
    memberId: '263-15-290',
    photoUrl: 'https://res.cloudinary.com/dfse8lyl6/image/upload/v1793207970/nirob_awg3pb.jpg',
    accentColor: '#c084fc',
    badgeBg: 'rgba(168, 85, 247, 0.24)',
    borderGlow: 'rgba(216, 136, 255, 0.92)',
    outerGlow: 'rgba(168, 85, 247, 0.48)',
    innerGlow: 'rgba(192, 132, 252, 0.26)',
    pillText: '#f5e8ff',
    pillBorder: 'rgba(216, 136, 255, 0.82)',
    flareSide: 'right',
    sideIntensity: 'strong',
  },
  {
    id: 'member-5',
    name: 'HASIBUR RAHMAN',
    memberId: '263-15-202',
    photoUrl: 'https://res.cloudinary.com/dfse8lyl6/image/upload/v1793208033/file_00000000b9c882119509471d139c9df6_wqapbm.png',
    accentColor: '#22d3ee',
    badgeBg: 'rgba(6, 182, 212, 0.22)',
    borderGlow: 'rgba(72, 236, 255, 0.92)',
    outerGlow: 'rgba(34, 211, 238, 0.45)',
    innerGlow: 'rgba(34, 211, 238, 0.24)',
    pillText: '#e0faff',
    pillBorder: 'rgba(72, 236, 255, 0.85)',
    flareSide: 'right',
    sideIntensity: 'strong',
  },
];

// Deterministic atmospheric particle field clustered delicately around title & card horizon
const PARTICLES = [
  { x: 55, y: 11, s: 2.0, d: 0.2, c: '#38bdf8' },
  { x: 60, y: 14, s: 1.5, d: 1.1, c: '#7dd3fc' },
  { x: 63, y: 9, s: 2.3, d: 2.0, c: '#22d3ee' },
  { x: 66, y: 17, s: 1.5, d: 0.6, c: '#60a5fa' },
  { x: 69, y: 12, s: 2.0, d: 1.8, c: '#38bdf8' },
  { x: 58, y: 20, s: 1.5, d: 2.4, c: '#bae6fd' },
  { x: 72, y: 15, s: 1.5, d: 0.9, c: '#38bdf8' },
  { x: 62, y: 23, s: 1.8, d: 3.1, c: '#22d3ee' },
  { x: 67, y: 21, s: 1.2, d: 1.5, c: '#93c5fd' },
  { x: 52, y: 19, s: 1.5, d: 2.8, c: '#67e8f9' },
  { x: 46, y: 17, s: 1.5, d: 0.4, c: '#60a5fa' },
  { x: 38, y: 15, s: 1.2, d: 2.2, c: '#7dd3fc' },
  { x: 24, y: 23, s: 1.8, d: 1.3, c: '#38bdf8' },
  { x: 18, y: 27, s: 1.4, d: 2.9, c: '#22d3ee' },
  { x: 82, y: 21, s: 2.0, d: 0.7, c: '#38bdf8' },
  { x: 88, y: 26, s: 1.5, d: 1.9, c: '#67e8f9' },
  { x: 92, y: 34, s: 1.8, d: 3.3, c: '#38bdf8' },
  { x: 8, y: 36, s: 1.8, d: 0.5, c: '#22d3ee' },
  { x: 5, y: 58, s: 2.0, d: 1.7, c: '#38bdf8' },
  { x: 95, y: 56, s: 2.0, d: 2.5, c: '#22d3ee' },
  { x: 21, y: 78, s: 1.5, d: 0.8, c: '#60a5fa' },
  { x: 78, y: 76, s: 1.8, d: 2.1, c: '#c084fc' },
  { x: 41, y: 80, s: 1.4, d: 1.4, c: '#38bdf8' },
  { x: 60, y: 81, s: 1.6, d: 3.0, c: '#a855f7' },
  { x: 11, y: 72, s: 1.5, d: 2.6, c: '#22d3ee' },
  { x: 90, y: 74, s: 1.6, d: 0.3, c: '#38bdf8' },
  { x: 65, y: 13, s: 1.2, d: 2.7, c: '#ffffff' },
  { x: 70, y: 19, s: 1.2, d: 1.2, c: '#bae6fd' },
  { x: 57, y: 16, s: 1.2, d: 3.4, c: '#7dd3fc' },
  { x: 31, y: 21, s: 1.2, d: 1.6, c: '#38bdf8' },
];

interface Slide00TeamMembersProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide00TeamMembers: React.FC<Slide00TeamMembersProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);
  const [hoveredMember, setHoveredMember] = useState<string | null>(null);
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    TEAM_MEMBERS.forEach((member) => {
      const img = new Image();
      img.src = member.photoUrl;
    });

    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const handleImageError = (id: string) => {
    setImageErrorMap((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="relative pointer-events-auto w-full h-full flex flex-col justify-center items-center overflow-hidden select-none">
      {/* ========================================================
          LAYER 1: SUBTLE FLOATING PARTICLES & GEOMETRIC HUD RAILS
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className={`absolute rounded-full ${reducedMotion ? '' : 'team-particle-dot'}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.s * 1.35}px`,
              height: `${p.s * 1.35}px`,
              backgroundColor: p.c,
              boxShadow: `0 0 ${p.s * 4}px ${p.c}`,
              animationDelay: `${p.d}s`,
              opacity: 0.65,
            }}
          />
        ))}

        {/* Ultra-faint geometric HUD framing lines behind the card arc */}
        <svg
          className="hidden lg:block absolute inset-0 w-full h-full opacity-25"
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
        >
          <path
            d="M 42 290 L 42 230 L 118 230"
            fill="none"
            stroke="rgba(56, 189, 248, 0.5)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <circle cx="42" cy="230" r="2.2" fill="#38bdf8" />
          <path
            d="M 1558 290 L 1558 230 L 1482 230"
            fill="none"
            stroke="rgba(56, 189, 248, 0.5)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <circle cx="1558" cy="230" r="2.2" fill="#38bdf8" />
          <line
            x1="80"
            y1="726"
            x2="1520"
            y2="726"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* ========================================================
          LAYER 2: GLOSSY REFLECTIVE PERSPECTIVE GRID FLOOR
          ======================================================== */}
      <div
        className="hidden lg:block absolute bottom-0 inset-x-0 h-[32%] pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-[16%] inset-x-[4%] h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.34) 16%, rgba(96,165,250,0.42) 50%, rgba(192,132,252,0.38) 74%, rgba(34,211,238,0.34) 88%, transparent 100%)',
          }}
        />
        <div className="absolute -inset-x-[25%] top-[14%] h-[230%] team-holo-perspective-grid opacity-85" />
        <div
          className="absolute inset-x-0 bottom-0 h-14"
          style={{
            background: 'linear-gradient(to top, rgba(2, 6, 18, 0.72) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ========================================================
          LAYER 3: HEADER — "Meet the Team" + CYAN OPTICAL FLARE
          ======================================================== */}
      <div
        className="relative z-20 text-center mb-4 sm:mb-5 lg:mb-6 transition-all duration-700 ease-out shrink-0"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(-14px)',
        }}
      >
        <h1
          className="font-extrabold tracking-[-0.025em] leading-[1.04] select-none drop-shadow-[0_0_28px_rgba(56,189,248,0.4)]"
          style={{
            fontSize: 'clamp(36px, min(4.9vw, 6.8vh), 74px)',
          }}
        >
          <span className="bg-gradient-to-r from-[#67e8f9] via-[#e0f2fe] to-white bg-clip-text text-transparent">
            Meet
          </span>{' '}
          <span className="text-white">the</span>{' '}
          <span className="bg-gradient-to-r from-[#e0f2fe] via-[#7dd3fc] to-[#22d3ee] bg-clip-text text-transparent">
            Team
          </span>
        </h1>

        {/* Horizontal luminous cyan optical flare beam */}
        <div
          className={`relative mx-auto mt-2 sm:mt-2.5 w-56 sm:w-80 md:w-96 h-[2px] flex items-center justify-center ${
            reducedMotion ? '' : 'team-beam-pulse'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/95 to-transparent rounded-full" />
          <div className="absolute w-24 sm:w-36 h-[3px] bg-gradient-to-r from-transparent via-white to-transparent rounded-full blur-[1px]" />
          <div className="absolute w-44 sm:w-64 h-[10px] bg-gradient-to-r from-transparent via-cyan-400/55 to-transparent rounded-full blur-[7px]" />
        </div>
      </div>

      {/* ========================================================
          LAYER 4: 5 FUTURISTIC HOLOGRAPHIC GLASS CARDS IN CURVED ARC
          Razor-sharp native-resolution outer cards, deeper rounded curve.
          ======================================================== */}
      <div className="relative z-20 w-full max-w-[1560px] px-4 sm:px-7 lg:px-10 xl:px-14 team-holo-stage">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-3.5 xl:gap-5 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => {
            const isHovered = hoveredMember === member.id;
            const hasError = imageErrorMap[member.id];
            const staggerDelay = reducedMotion ? 0 : 70 + idx * 60;

            return (
              <div
                key={member.id}
                onMouseEnter={() => setHoveredMember(member.id)}
                onMouseLeave={() => setHoveredMember(null)}
                className={`team-holo-card-wrap team-holo-arc-${idx} group relative flex flex-col`}
                style={{
                  opacity: mounted ? 1 : 0,
                  transitionDelay: mounted ? '0ms' : `${staggerDelay}ms`,
                }}
              >
                {/* Ambient neon backlight behind each card (separate sibling layer so card stays sharp) */}
                <div
                  className="absolute -inset-2.5 rounded-[30px] blur-2xl pointer-events-none transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(ellipse 80% 78% at 50% 50%, ${member.outerGlow} 0%, transparent 72%)`,
                    opacity: isHovered ? 0.92 : 0.48,
                  }}
                />

                {/* Concentrated outer prism edge flare glow (matches bright neon side flares in reference) */}
                {member.flareSide === 'left' && (
                  <div
                    className="hidden lg:block absolute -left-2.5 top-[18%] bottom-[18%] w-5 rounded-full blur-xl pointer-events-none"
                    style={{
                      backgroundColor: member.accentColor,
                      opacity: member.sideIntensity === 'strong' ? 0.62 : 0.35,
                    }}
                  />
                )}
                {member.flareSide === 'right' && (
                  <div
                    className="hidden lg:block absolute -right-2.5 top-[18%] bottom-[18%] w-5 rounded-full blur-xl pointer-events-none"
                    style={{
                      backgroundColor: member.accentColor,
                      opacity: member.sideIntensity === 'strong' ? 0.65 : 0.35,
                    }}
                  />
                )}

                {/* ==================================================
                    MAIN HOLOGRAPHIC GLASSMORPHISM CARD
                    backdrop-filter isolated to background layer so text & photo remain 100% razor-sharp!
                    ================================================== */}
                <div
                  className="relative w-full rounded-[26px] p-4 sm:p-5 lg:px-4 lg:py-5 xl:px-5 xl:py-6 flex flex-col items-center justify-between text-center overflow-hidden transition-shadow duration-300"
                  style={{
                    minHeight: 'clamp(325px, 47vh, 445px)',
                    border: `1.5px solid ${member.borderGlow}`,
                    boxShadow: isHovered
                      ? `0 0 36px ${member.outerGlow}, 0 24px 48px rgba(0, 0, 0, 0.62), inset 0 0 24px ${member.innerGlow}, inset 0 1px 1px rgba(255, 255, 255, 0.38)`
                      : `0 0 24px ${member.outerGlow}, 0 18px 38px rgba(0, 0, 0, 0.52), inset 0 0 18px ${member.innerGlow}, inset 0 1px 1px rgba(255, 255, 255, 0.26)`,
                  }}
                >
                  {/* Isolated translucent crystal-glass backdrop layer (keeps foreground text/images crisp) */}
                  <div
                    className="absolute inset-0 rounded-[24px] pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(150deg, rgba(255, 255, 255, 0.11) 0%, rgba(16, 40, 86, 0.48) 34%, rgba(6, 17, 42, 0.66) 100%)',
                      backdropFilter: 'blur(16px) saturate(155%)',
                      WebkitBackdropFilter: 'blur(16px) saturate(155%)',
                    }}
                  />

                  {/* Bright diagonal polished glass reflection across upper crystal surface */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(132deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.05) 24%, transparent 44%, rgba(255, 255, 255, 0.025) 78%, transparent 100%)',
                    }}
                  />

                  {/* Subtle hover glass glint sweep */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-all duration-700"
                    style={{
                      background:
                        'linear-gradient(115deg, transparent 25%, rgba(255, 255, 255, 0.15) 50%, transparent 75%)',
                    }}
                  />

                  {/* Luminous Edge Prism Hotspots (Crisp acrylic rim highlights) */}
                  <div
                    className="absolute top-0 left-[12%] right-[12%] h-[2px] rounded-full pointer-events-none"
                    style={{
                      background: `linear-gradient(90deg, transparent, #ffffff, ${member.accentColor}, transparent)`,
                      opacity: 0.9,
                    }}
                  />
                  <div
                    className="absolute bottom-0 left-[15%] right-[15%] h-[2.5px] rounded-full pointer-events-none"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${member.accentColor}, #ffffff, ${member.accentColor}, transparent)`,
                      boxShadow: `0 0 14px ${member.accentColor}`,
                      opacity: 0.95,
                    }}
                  />
                  {member.flareSide === 'left' && (
                    <div
                      className="absolute left-0 top-[14%] bottom-[14%] w-[2.5px] rounded-full pointer-events-none"
                      style={{
                        background: `linear-gradient(180deg, transparent, ${member.accentColor}, #ffffff, ${member.accentColor}, transparent)`,
                        boxShadow: `0 0 16px ${member.accentColor}`,
                        opacity: member.sideIntensity === 'strong' ? 1 : 0.78,
                      }}
                    />
                  )}
                  {member.flareSide === 'right' && (
                    <div
                      className="absolute right-0 top-[14%] bottom-[14%] w-[2.5px] rounded-full pointer-events-none"
                      style={{
                        background: `linear-gradient(180deg, transparent, ${member.accentColor}, #ffffff, ${member.accentColor}, transparent)`,
                        boxShadow: `0 0 16px ${member.accentColor}`,
                        opacity: member.sideIntensity === 'strong' ? 1 : 0.78,
                      }}
                    />
                  )}

                  {/* Precision Inner HUD Double-Frame Overlay (purely geometric, zero extra text) */}
                  <div
                    className="absolute inset-[8px] rounded-[18px] pointer-events-none"
                    style={{
                      border: `1px solid ${member.accentColor}45`,
                    }}
                    aria-hidden="true"
                  >
                    <span
                      className="absolute top-2.5 left-3 w-1.5 h-1.5 rounded-full opacity-75"
                      style={{ backgroundColor: member.accentColor, boxShadow: `0 0 6px ${member.accentColor}` }}
                    />
                    <div className="absolute top-3 right-9 flex items-center gap-[3px] opacity-60">
                      {[0, 1, 2, 3, 4, 5].map((dot) => (
                        <span key={dot} className="w-[2.5px] h-[2.5px] rounded-full bg-white/85" />
                      ))}
                    </div>
                    <span
                      className="absolute top-2.5 right-3 w-2.5 h-2.5 rounded-full border flex items-center justify-center opacity-75"
                      style={{ borderColor: `${member.accentColor}95` }}
                    >
                      <span
                        className="w-1 h-1 rounded-full"
                        style={{ backgroundColor: member.accentColor }}
                      />
                    </span>

                    {/* Left HUD vertical rail */}
                    <div className="absolute left-2 top-[42%] flex flex-col items-center gap-1 opacity-60">
                      <span className="w-[1px] h-8" style={{ backgroundColor: `${member.accentColor}88` }} />
                      <span className="w-[3px] h-[3px] rounded-full bg-white/85" />
                      <span className="w-[2px] h-[2px] rounded-full bg-white/65" />
                      <span className="w-[2px] h-[2px] rounded-full bg-white/50" />
                    </div>

                    {/* Right HUD vertical rail */}
                    <div className="absolute right-2 top-[34%] flex flex-col items-center gap-1 opacity-60">
                      <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/85" />
                      <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/70" />
                      <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/55" />
                      <span className="w-[1px] h-9 mt-0.5" style={{ backgroundColor: `${member.accentColor}88` }} />
                    </div>

                    {/* Bottom-left micro-dot flourish */}
                    <div className="absolute bottom-2.5 left-3.5 flex items-center gap-[3px] opacity-50">
                      <span className="w-5 h-[1px]" style={{ backgroundColor: `${member.accentColor}90` }} />
                      <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/75" />
                      <span className="w-[2.5px] h-[2.5px] rounded-full bg-white/55" />
                    </div>
                  </div>

                  {/* ==================================================
                      PORTRAIT FRAME WITH LUMINOUS ROUNDED GLASS BEZEL
                      ================================================== */}
                  <div className="relative z-10 w-[78%] max-w-[192px] aspect-square mt-3.5 sm:mt-4 mb-4 flex items-center justify-center">
                    {/* Soft colored halo behind portrait */}
                    <div
                      className="absolute -inset-2 rounded-[26px] blur-xl pointer-events-none transition-opacity duration-300"
                      style={{
                        backgroundColor: member.accentColor,
                        opacity: isHovered ? 0.3 : 0.16,
                      }}
                    />

                    {/* Outer Translucent Bezel Rim */}
                    <div
                      className="relative w-full h-full rounded-[24px] p-[6px] transition-transform duration-300 group-hover:scale-[1.025]"
                      style={{
                        background: `linear-gradient(145deg, rgba(255, 255, 255, 0.28) 0%, ${member.accentColor}40 42%, rgba(7, 17, 40, 0.72) 100%)`,
                        border: `1.25px solid ${member.accentColor}85`,
                        boxShadow: `0 12px 28px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.38)`,
                      }}
                    >
                      {/* Inner Portrait Viewport */}
                      <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-[#050812]">
                        {!hasError ? (
                          <img
                            src={member.photoUrl}
                            alt={member.name}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => handleImageError(member.id)}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div
                            className="flex items-center justify-center w-full h-full font-extrabold text-2xl"
                            style={{ color: member.accentColor }}
                          >
                            {member.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                        )}
                        {/* Subtle top-right crystal sheen */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              'linear-gradient(150deg, rgba(255, 255, 255, 0.14) 0%, transparent 34%)',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* ==================================================
                      MEMBER NAME + GLOWING ROUNDED ID PILL
                      ================================================== */}
                  <div className="relative z-10 w-full flex flex-col items-center justify-end gap-2.5 sm:gap-3 pb-2">
                    <h2
                      className="font-bold text-white tracking-[-0.01em] leading-[1.22] px-1 text-balance min-h-[2.45em] flex items-center justify-center"
                      style={{
                        fontSize: 'clamp(16px, min(1.35vw, 2.25vh), 22px)',
                        textShadow: '0 2px 10px rgba(0, 0, 0, 0.72)',
                      }}
                    >
                      {member.name}
                    </h2>

                    <div
                      className="inline-flex items-center justify-center font-mono tabular-nums font-medium tracking-[0.06em] rounded-[14px] px-5 sm:px-6 py-1.5 transition-all duration-300"
                      style={{
                        fontSize: 'clamp(12px, min(0.95vw, 1.6vh), 14.5px)',
                        background: `linear-gradient(180deg, ${member.badgeBg} 0%, rgba(5, 16, 40, 0.62) 100%)`,
                        border: `1.5px solid ${member.pillBorder}`,
                        color: member.pillText,
                        boxShadow: isHovered
                          ? `0 0 20px ${member.outerGlow}, inset 0 0 12px ${member.innerGlow}`
                          : `0 0 14px ${member.innerGlow}, inset 0 0 8px ${member.innerGlow}`,
                      }}
                    >
                      {member.memberId}
                    </div>
                  </div>
                </div>

                {/* ==================================================
                    MIRRORED NEON FLOOR REFLECTION (DESKTOP 16:9)
                    ================================================== */}
                <div
                  className="hidden lg:block relative w-full mt-2 rounded-[26px] overflow-hidden pointer-events-none team-holo-reflection"
                  style={{
                    height: 'clamp(52px, 9.5vh, 96px)',
                    background: `linear-gradient(180deg, ${member.outerGlow} 0%, ${member.innerGlow} 42%, transparent 100%)`,
                    borderTop: `1.5px solid ${member.borderGlow}`,
                    filter: 'blur(5px)',
                    opacity: isHovered ? 0.85 : 0.66,
                    transition: 'opacity 300ms ease',
                  }}
                  aria-hidden="true"
                >
                  <div
                    className="mx-auto mt-3 w-[62%] h-7 rounded-full"
                    style={{
                      background: member.accentColor,
                      opacity: 0.45,
                      filter: 'blur(7px)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
