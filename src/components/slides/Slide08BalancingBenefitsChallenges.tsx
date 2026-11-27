import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide08BalancingBenefitsChallengesProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

const PAIR_MAP: Record<string, string> = {
  '01': '04',
  '04': '01',
  '02': '05',
  '05': '02',
  '03': '06',
  '06': '03',
};

const PAIR_RELATION: Record<string, string> = {
  '01': 'Paired with 04 Data Dependency (Speed depends on data)',
  '04': 'Paired with 01 Efficient Analysis (Speed depends on data)',
  '02': 'Paired with 05 Bias & Reliability (Patterns depend on data fairness)',
  '05': 'Paired with 02 Better Pattern Detection (Patterns depend on data fairness)',
  '03': 'Paired with 06 Cost & Maintenance (Automation requires compute power)',
  '06': 'Paired with 03 Automation & Scalability (Automation requires compute power)',
};

export const Slide08BalancingBenefitsChallenges: React.FC<Slide08BalancingBenefitsChallengesProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const isCardActive = (id: string) => {
    if (!hoveredCardId) return false;
    return hoveredCardId === id || PAIR_MAP[hoveredCardId] === id;
  };

  const isPrimaryHovered = (id: string) => hoveredCardId === id;

  const advantages = [
    {
      id: '01',
      title: 'Efficient Analysis',
      subtitle: 'Rapid Data Processing',
      description: 'Processes complex datasets faster than manual methods.',
      accentGradient: 'from-emerald-400 via-teal-300 to-emerald-500',
      badgeColor: 'text-emerald-300 border-emerald-400/30',
      icon: (
        <svg className="w-5 h-5 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
            style={{ animation: 'sparkFlicker 3s ease-in-out infinite' }}
          />
        </svg>
      ),
    },
    {
      id: '02',
      title: 'Better Pattern Detection',
      subtitle: 'High-Dimensional Insights',
      description: 'Finds hidden relationships in high-dimensional data.',
      accentGradient: 'from-cyan-400 via-blue-300 to-cyan-500',
      badgeColor: 'text-cyan-300 border-cyan-400/30',
      icon: (
        <svg className="w-5 h-5 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="3.75" y="4.5" width="16.5" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
          <line x1="7.5" y1="16.5" x2="7.5" y2="12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'barWave 3s ease-in-out infinite' }} />
          <line x1="12" y1="16.5" x2="12" y2="9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'barWave 3s ease-in-out 0.4s infinite' }} />
          <line x1="16.5" y1="16.5" x2="16.5" y2="7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'barWave 3s ease-in-out 0.8s infinite' }} />
        </svg>
      ),
    },
    {
      id: '03',
      title: 'Automation and Scalability',
      subtitle: 'Continuous Execution',
      description: 'Handles large volumes of tasks without continuous manual input.',
      accentGradient: 'from-teal-400 via-sky-300 to-teal-500',
      badgeColor: 'text-teal-300 border-teal-400/30',
      icon: (
        <svg
          className="w-5 h-5 text-teal-300 origin-center"
          style={{ animation: 'gearSpin 6s linear infinite' }}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const challenges = [
    {
      id: '04',
      title: 'Data Dependency',
      subtitle: 'Data Sensitivity',
      description: 'Performance heavily relies on dataset size, quality, and relevance.',
      accentGradient: 'from-amber-400 via-orange-300 to-amber-500',
      badgeColor: 'text-amber-300 border-amber-400/30',
      icon: (
        <svg className="w-5 h-5 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <ellipse cx="12" cy="6" rx="8.25" ry="3.25" style={{ animation: 'ringGlow 3.2s ease-in-out infinite' }} />
          <path d="M3.75 6v6c0 1.795 3.694 3.25 8.25 3.25s8.25-1.455 8.25-3.25V6" style={{ animation: 'ringGlow 3.2s ease-in-out 0.4s infinite' }} />
          <path d="M3.75 12v6c0 1.795 3.694 3.25 8.25 3.25s8.25-1.455 8.25-3.25v-6" style={{ animation: 'ringGlow 3.2s ease-in-out 0.8s infinite' }} />
        </svg>
      ),
    },
    {
      id: '05',
      title: 'Bias and Reliability',
      subtitle: 'Algorithmic Fairness',
      description: 'Can produce unfair or wrong results if trained on poor data.',
      accentGradient: 'from-amber-400 via-rose-300 to-amber-500',
      badgeColor: 'text-amber-300 border-amber-400/30',
      icon: (
        <svg className="w-5 h-5 text-rose-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            style={{ animation: 'calmGlow 3s ease-in-out infinite' }}
          />
        </svg>
      ),
    },
    {
      id: '06',
      title: 'Cost and Maintenance',
      subtitle: 'Resource Footprint',
      description: 'Requires computing resources, retraining, and engineering support.',
      accentGradient: 'from-orange-400 via-amber-300 to-orange-500',
      badgeColor: 'text-orange-300 border-orange-400/30',
      icon: (
        <svg className="w-5 h-5 text-orange-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 16a8 8 0 1 1 16 0" strokeLinecap="round" />
          <circle cx="12" cy="16" r="1.5" fill="currentColor" />
          <line
            x1="12"
            y1="16"
            x2="16.5"
            y2="9.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            style={{
              transformOrigin: '12px 16px',
              animation: 'needleSway 3.2s ease-in-out infinite',
            }}
          />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* 
        ========================================================================
        FULL-SCREEN ATMOSPHERIC STAGE (PORTALED TO DOCUMENT.BODY)
        Covers the ENTIRE viewport (100vw × 100vh) seamlessly with NO box edges, 
        NO clipping, and NO glitching. Sits behind slide content at z-[1].
        ========================================================================
      */}
      {mounted && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 w-screen h-screen pointer-events-none select-none z-[1] overflow-hidden">
          {/* Top-Left: Full-Screen Emerald Radial Glow (Soft 9% opacity) */}
          <div
            className="absolute -top-[20%] -left-[15%] w-[85vw] h-[85vh] rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"
            style={{
              background: 'radial-gradient(circle at 35% 35%, rgba(16,185,129,0.11) 0%, rgba(5,150,105,0.03) 50%, transparent 75%)',
            }}
          />

          {/* Bottom-Right: Full-Screen Warm-Amber Radial Glow (Soft 8% opacity) */}
          <div
            className="absolute -bottom-[20%] -right-[15%] w-[85vw] h-[85vh] rounded-full blur-[120px] pointer-events-none transition-opacity duration-1000"
            style={{
              background: 'radial-gradient(circle at 65% 65%, rgba(245,158,11,0.09) 0%, rgba(217,119,6,0.02) 50%, transparent 75%)',
            }}
          />

          {/* Center Full-Screen Watermark: Thin Line-Art Balance Scale Outline (4.5% opacity) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.045] pointer-events-none">
            <svg
              className="w-[72vw] max-w-[980px] h-auto text-white"
              viewBox="0 0 100 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            >
              {/* Center Pillar */}
              <line x1="50" y1="12" x2="50" y2="72" strokeWidth="1.1" />
              <polygon points="50,9 46.5,14 53.5,14" fill="currentColor" />
              <path d="M40 72 L60 72 L55 68 L45 68 Z" fill="currentColor" opacity="0.6" />
              {/* Beam */}
              <line x1="16" y1="24" x2="84" y2="24" strokeWidth="1" />
              <circle cx="50" cy="24" r="2.2" fill="currentColor" />
              {/* Left Scale Pan */}
              <line x1="16" y1="24" x2="10" y2="44" strokeDasharray="1.5 1.5" />
              <line x1="16" y1="24" x2="22" y2="44" strokeDasharray="1.5 1.5" />
              <path d="M8 44 C8 50, 24 50, 24 44 Z" strokeWidth="0.9" />
              {/* Right Scale Pan */}
              <line x1="84" y1="24" x2="78" y2="44" strokeDasharray="1.5 1.5" />
              <line x1="84" y1="24" x2="90" y2="44" strokeDasharray="1.5 1.5" />
              <path d="M76 44 C76 50, 92 50, 92 44 Z" strokeWidth="0.9" />
            </svg>
          </div>

          {/* Full-Screen Ambient Drifting Dust Particles */}
          {[
            { left: '12%', top: '78%', delay: '0s', duration: '12s' },
            { left: '26%', top: '68%', delay: '3s', duration: '14s' },
            { left: '42%', top: '82%', delay: '1.5s', duration: '11s' },
            { left: '60%', top: '74%', delay: '5s', duration: '15s' },
            { left: '76%', top: '84%', delay: '2s', duration: '13s' },
            { left: '88%', top: '64%', delay: '6s', duration: '16s' },
          ].map((dot, idx) => (
            <span
              key={idx}
              className="absolute w-1.5 h-1.5 rounded-full bg-cyan-200/50 blur-[0.5px] pointer-events-none"
              style={{
                left: dot.left,
                top: dot.top,
                animation: `driftUp ${dot.duration} ease-in-out infinite`,
                animationDelay: dot.delay,
              }}
            />
          ))}

          {/* Subtle Top & Bottom Vignette for Crisp Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/30 via-transparent to-[#030712]/40 pointer-events-none" />
        </div>,
        document.body
      )}

      {/* 
        ========================================================================
        SLIDE 08 FOREGROUND CONTENT (z-10)
        ========================================================================
      */}
      <div className="relative z-10 col-span-12 pointer-events-auto w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-0 select-none flex flex-col justify-center">
        {/* CSS KEYFRAMES */}
        <style>{`
          @keyframes gearSpin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes barWave {
            0%, 100% { opacity: 0.7; transform: translateY(0); }
            50% { opacity: 1; transform: translateY(-2px); }
          }
          @keyframes ringGlow {
            0%, 100% { opacity: 0.55; }
            50% { opacity: 1; filter: drop-shadow(0 0 2px rgba(251, 191, 36, 0.7)); }
          }
          @keyframes calmGlow {
            0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 1px rgba(244, 63, 94, 0.3)); }
            50% { opacity: 1; filter: drop-shadow(0 0 4px rgba(244, 63, 94, 0.8)); }
          }
          @keyframes sparkFlicker {
            0%, 100% { opacity: 0.85; filter: drop-shadow(0 0 1px rgba(52,211,153,0.3)); }
            50% { opacity: 1; filter: drop-shadow(0 0 5px rgba(52,211,153,0.9)); }
          }
          @keyframes needleSway {
            0%, 100% { transform: rotate(-12deg); }
            50% { transform: rotate(16deg); }
          }
          @keyframes beamTilt {
            0%, 100% { transform: rotate(-1.6deg); }
            50% { transform: rotate(1.6deg); }
          }
          @keyframes shimmerSweep {
            0% { transform: translateX(-100%); }
            45%, 100% { transform: translateX(100%); }
          }
          @keyframes driftUp {
            0% { transform: translateY(0) scale(0.8); opacity: 0; }
            15% { opacity: 0.55; }
            85% { opacity: 0.55; }
            100% { transform: translateY(-80px) scale(1.1); opacity: 0; }
          }
        `}</style>

        {/* Slide Header: Appears First */}
        <div
          className="mb-2 sm:mb-2.5 transition-all duration-700 ease-out"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(-12px)',
          }}
        >
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <div className="apple-glass-pill text-blue-300 px-3 py-0.5 text-xs font-mono tracking-wider rounded-full inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              SLIDE 8 — PAGE 8
            </div>
            <div className="apple-glass-pill text-zinc-300 px-3 py-0.5 text-xs font-mono tracking-wider rounded-full hidden sm:inline-flex items-center gap-1.5 border-white/10">
              <span className="text-zinc-500">PRESENTER:</span>
              <span className="text-white font-medium">Mahmudul Hasan Nirob</span>
              <span className="text-zinc-500">(263-15-290)</span>
            </div>
            {/* Stable Height Container for Pair Cue to Prevent Layout Shifts */}
            <div className="h-6 flex items-center">
              <div
                className={`apple-glass-pill text-cyan-300 px-3 py-0.5 text-[11px] font-mono rounded-full border-cyan-400/30 transition-opacity duration-300 ${
                  hoveredCardId ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                {hoveredCardId ? PAIR_RELATION[hoveredCardId] : ''}
              </div>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-white leading-tight">
            Balancing the <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">Benefits and Challenges</span> of ML
          </h1>
          <p className="text-zinc-300 text-xs sm:text-[13px] max-w-4xl mt-0.5 font-normal leading-relaxed">
            A structured 2×3 matrix comparing core analytical advantages against critical real-world implementation challenges.
          </p>
        </div>

        {/* 2×3 Matrix Container */}
        <div className="space-y-2.5 sm:space-y-3">
          {/* ROW 1: 3 ADVANTAGES CARDS (01, 02, 03) */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-xs font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                  Core Advantages (Analytical Strengths)
                </span>
              </div>
              <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline-block">
                Hover card to reveal matching operational challenge
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3.5">
              {advantages.map((card, idx) => {
                const active = isCardActive(card.id);
                const primary = isPrimaryHovered(card.id);
                const delayMs = 100 + idx * 140; // 01 -> 100ms, 02 -> 240ms, 03 -> 380ms

                return (
                  <div
                    key={card.id}
                    onMouseEnter={() => setHoveredCardId(card.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    onClick={() => setHoveredCardId(hoveredCardId === card.id ? null : card.id)}
                    className={`rounded-2xl apple-glass-card p-3 sm:p-3.5 relative overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer border ${
                      active
                        ? '-translate-y-1 border-emerald-400/90 shadow-[0_0_24px_rgba(52,211,153,0.35)]'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                    style={{
                      opacity: mounted ? 1 : 0,
                      transform: mounted
                        ? active
                          ? 'translateY(-4px)'
                          : 'translateY(0)'
                        : 'translateY(14px)',
                      transitionDelay: mounted ? '0ms' : `${delayMs}ms`,
                      transitionProperty: 'opacity, transform, border-color, box-shadow',
                    }}
                  >
                    {/* Top Accent Line with Smooth GPU Moving Gradient Shimmer */}
                    <div className="absolute top-0 left-0 right-0 h-1 overflow-hidden">
                      <div className={`w-full h-full bg-gradient-to-r ${card.accentGradient} opacity-90`} />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                        style={{
                          animation: 'shimmerSweep 4s ease-in-out infinite',
                        }}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2.5 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold transition-colors duration-300 ${
                              active ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/40' : card.badgeColor
                            }`}
                          >
                            {card.id}
                          </span>
                          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                            {card.title}
                          </h2>
                        </div>
                        <div className="apple-glass-subtle p-1.5 rounded-lg border-white/10 shrink-0">
                          {card.icon}
                        </div>
                      </div>

                      <div className="text-[11px] font-mono font-medium text-emerald-300/90 mb-1">
                        {card.subtitle}
                      </div>

                      <p className="text-zinc-200 text-xs sm:text-[12.5px] leading-relaxed font-normal">
                        {card.description}
                      </p>
                    </div>

                    {/* Stable Bottom Cue Line — 100% Fixed Height to Prevent Layout Shifting */}
                    <div
                      className={`mt-2 pt-1.5 border-t flex items-center justify-between text-[10.5px] font-mono transition-colors duration-300 ${
                        active
                          ? 'border-emerald-400/25 text-emerald-300'
                          : 'border-white/5 text-zinc-500'
                      }`}
                    >
                      <span>
                        {active ? (primary ? 'Selected Advantage' : 'Linked Challenge Pairing') : 'Paired with Challenge'}
                      </span>
                      <span className="text-xs font-semibold">↔ {PAIR_MAP[card.id]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* BALANCE DIVIDER (Between Row 1 & Row 2) */}
          <div className="py-0.5 sm:py-1 flex items-center justify-center">
            <div
              className="w-full max-w-4xl relative flex items-center justify-center will-change-transform"
              style={{
                animation: 'beamTilt 6s ease-in-out infinite',
                transformOrigin: '50% 50%',
              }}
            >
              {/* Left Green Dot */}
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] shrink-0" />
              {/* Left Beam Line */}
              <div className="flex-1 h-[1.5px] bg-gradient-to-r from-emerald-400/80 via-white/25 to-white/40" />
              {/* Center Pivot Fulcrum */}
              <div className="mx-2 flex items-center justify-center apple-glass-pill px-2.5 py-0.5 rounded-full border-white/15 text-[10px] font-mono text-zinc-400 gap-1.5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span>DYNAMIC BALANCE SYSTEM</span>
              </div>
              {/* Right Beam Line */}
              <div className="flex-1 h-[1.5px] bg-gradient-to-r from-white/40 via-white/25 to-amber-400/80" />
              {/* Right Amber Dot */}
              <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)] shrink-0" />
            </div>
          </div>

          {/* ROW 2: 3 CHALLENGES CARDS (04, 05, 06) */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                <span className="text-xs font-mono font-semibold tracking-wider text-amber-300 uppercase">
                  Core Challenges (Operational Considerations)
                </span>
              </div>
              <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline-block">
                Pairings: 01↔04 · 02↔05 · 03↔06
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3.5">
              {challenges.map((card, idx) => {
                const active = isCardActive(card.id);
                const primary = isPrimaryHovered(card.id);
                const delayMs = 520 + idx * 140; // 04 -> 520ms, 05 -> 660ms, 06 -> 800ms

                return (
                  <div
                    key={card.id}
                    onMouseEnter={() => setHoveredCardId(card.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    onClick={() => setHoveredCardId(hoveredCardId === card.id ? null : card.id)}
                    className={`rounded-2xl apple-glass-card p-3 sm:p-3.5 relative overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer border ${
                      active
                        ? '-translate-y-1 border-amber-400/90 shadow-[0_0_24px_rgba(251,191,36,0.35)]'
                        : 'border-white/10 hover:border-white/25'
                    }`}
                    style={{
                      opacity: mounted ? 1 : 0,
                      transform: mounted
                        ? active
                          ? 'translateY(-4px)'
                          : 'translateY(0)'
                        : 'translateY(14px)',
                      transitionDelay: mounted ? '0ms' : `${delayMs}ms`,
                      transitionProperty: 'opacity, transform, border-color, box-shadow',
                    }}
                  >
                    {/* Top Accent Line with Smooth GPU Moving Gradient Shimmer */}
                    <div className="absolute top-0 left-0 right-0 h-1 overflow-hidden">
                      <div className={`w-full h-full bg-gradient-to-r ${card.accentGradient} opacity-90`} />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                        style={{
                          animation: 'shimmerSweep 4s ease-in-out infinite',
                        }}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2.5 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold transition-colors duration-300 ${
                              active ? 'bg-amber-500/25 text-amber-200 border-amber-400/40' : card.badgeColor
                            }`}
                          >
                            {card.id}
                          </span>
                          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                            {card.title}
                          </h2>
                        </div>
                        <div className="apple-glass-subtle p-1.5 rounded-lg border-white/10 shrink-0">
                          {card.icon}
                        </div>
                      </div>

                      <div className="text-[11px] font-mono font-medium text-amber-300/90 mb-1">
                        {card.subtitle}
                      </div>

                      <p className="text-zinc-200 text-xs sm:text-[12.5px] leading-relaxed font-normal">
                        {card.description}
                      </p>
                    </div>

                    {/* Stable Bottom Cue Line — 100% Fixed Height to Prevent Layout Shifting */}
                    <div
                      className={`mt-2 pt-1.5 border-t flex items-center justify-between text-[10.5px] font-mono transition-colors duration-300 ${
                        active
                          ? 'border-amber-400/25 text-amber-300'
                          : 'border-white/5 text-zinc-500'
                      }`}
                    >
                      <span>
                        {active ? (primary ? 'Selected Challenge' : 'Linked Advantage Pairing') : 'Paired with Advantage'}
                      </span>
                      <span className="text-xs font-semibold">↔ {PAIR_MAP[card.id]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* BOTTOM BANNER — KEY TAKEAWAY (Fades in last, ~950ms) */}
          <div
            className="rounded-2xl apple-glass-card p-3 sm:p-3.5 relative overflow-hidden border-blue-400/25 bg-gradient-to-r from-blue-950/25 via-zinc-900/40 to-indigo-950/25 transition-all duration-700 mt-1.5 sm:mt-2"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(14px)',
              transitionDelay: mounted ? '0ms' : '950ms',
            }}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
              <div className="flex items-center gap-2 shrink-0">
                <span className="apple-glass-pill px-2.5 py-1 rounded-full text-xs font-mono font-semibold text-blue-300 border-blue-400/30 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.002 6.002 0 00-4-5.659V5a2 2 0 114 0v2.091a6.002 6.002 0 004 5.659V18m-4-5.25h.01" />
                  </svg>
                  KEY TAKEAWAY
                </span>
              </div>

              <p className="text-zinc-200 text-xs sm:text-[13px] font-normal leading-relaxed">
                <strong className="text-white font-medium">Machine Learning provides strong analytical power and automation</strong>, but successful real-world use requires high-quality data, careful bias management, and continuous model maintenance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
