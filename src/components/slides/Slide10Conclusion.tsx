import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide10ConclusionProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide10Conclusion: React.FC<Slide10ConclusionProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 40);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const conclusionCards = [
    {
      id: '01',
      title: 'ML Will Continue Advancing AI',
      subtitle: 'Core Foundation of Next-Gen AI',
      description:
        'Machines learn patterns from data — and the more data they see, the smarter they get.',
      accentGradient: 'from-violet-400 via-fuchsia-400 to-indigo-500',
      badgeColor: 'text-violet-300 border-violet-400/30',
      glowBorder: 'hover:border-violet-400/60 hover:shadow-[0_0_24px_rgba(167,139,250,0.22)]',
      delay: '0.20s',
      icon: (
        <svg className="w-4 h-4 text-violet-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
    {
      id: '02',
      title: 'ML Will Influence Many Professions',
      subtitle: 'Cross-Disciplinary Transformation',
      description:
        'From your phone to hospitals to banks — ML is already part of everyday life.',
      accentGradient: 'from-cyan-400 via-sky-400 to-blue-500',
      badgeColor: 'text-cyan-300 border-cyan-400/30',
      glowBorder: 'hover:border-cyan-400/60 hover:shadow-[0_0_24px_rgba(56,189,248,0.22)]',
      delay: '0.38s',
      icon: (
        <svg className="w-4 h-4 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
        </svg>
      ),
    },
    {
      id: '03',
      title: 'Responsible AI Matters',
      subtitle: 'Privacy, Fairness & Evaluation',
      description:
        'Its future depends on fair data, honest checks, and human oversight.',
      accentGradient: 'from-emerald-400 via-teal-300 to-cyan-400',
      badgeColor: 'text-emerald-300 border-emerald-400/30',
      glowBorder: 'hover:border-emerald-400/60 hover:shadow-[0_0_24px_rgba(52,211,153,0.22)]',
      delay: '0.56s',
      icon: (
        <svg className="w-4 h-4 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
    },
  ];

  const particles = [
    { id: 1, top: '14%', left: '84%', size: 3.5, color: 'rgba(56, 189, 248, 0.45)', duration: '14s', delay: '0s' },
    { id: 2, top: '24%', left: '92%', size: 2.5, color: 'rgba(167, 139, 250, 0.4)', duration: '18s', delay: '2s' },
    { id: 3, top: '64%', left: '7%', size: 3, color: 'rgba(192, 132, 252, 0.45)', duration: '16s', delay: '1s' },
    { id: 4, top: '78%', left: '15%', size: 2, color: 'rgba(56, 189, 248, 0.35)', duration: '12s', delay: '3s' },
    { id: 5, top: '42%', left: '89%', size: 2.5, color: 'rgba(129, 140, 248, 0.35)', duration: '15s', delay: '4s' },
    { id: 6, top: '52%', left: '5%', size: 3, color: 'rgba(94, 234, 212, 0.35)', duration: '20s', delay: '1.5s' },
  ];

  return (
    <div className="col-span-12 pointer-events-auto w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-1 select-none flex flex-col justify-center relative">
      {/* SCOPED CSS ENTRANCE & BACKGROUND ANIMATIONS */}
      <style>{`
        @keyframes titleSlideDown {
          0% {
            opacity: 0;
            transform: translateY(-12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes cardSlideIn {
          0% {
            opacity: 0;
            transform: translateX(-40px) scale(0.98);
          }
          75% {
            opacity: 1;
            transform: translateX(0px) scale(1.02);
          }
          100% {
            opacity: 1;
            transform: translateX(0px) scale(1);
          }
        }

        @keyframes summaryRise {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes quoteGlowEntrance {
          0% {
            opacity: 0;
            transform: translateY(10px);
            box-shadow: 0 0 0 rgba(34, 211, 238, 0);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            box-shadow: 0 0 24px rgba(34, 211, 238, 0.22);
          }
        }

        @keyframes footerFadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes particleDrift {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0.35;
          }
          50% {
            transform: translate(8px, -14px);
            opacity: 0.75;
          }
        }

        .conclusion-card-hover {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .conclusion-card-hover:hover {
          transform: translateY(-2px) !important;
        }
      `}</style>

      {/* 5. SUBTLE BACKGROUND LIFE (CSS only, very faint glows + floating particles) */}
      {/* Top-Right Faint Cyan Ambient Glow */}
      <div
        className="absolute -top-16 -right-16 w-[420px] h-[420px] rounded-full blur-[110px] pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.35) 0%, rgba(14, 165, 233, 0.15) 45%, transparent 70%)',
        }}
      />

      {/* Bottom-Left Faint Purple Ambient Glow */}
      <div
        className="absolute -bottom-16 -left-16 w-[420px] h-[420px] rounded-full blur-[110px] pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.32) 0%, rgba(99, 102, 241, 0.15) 45%, transparent 70%)',
        }}
      />

      {/* Faint Floating Light Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 8px ${p.color}`,
            animation: `particleDrift ${p.duration} ease-in-out infinite ${p.delay}`,
          }}
        />
      ))}

      {/* 1. HEADER (Title + Subtitle): 0.0s, slides down 12px over 0.5s */}
      <div
        className="mb-3 sm:mb-3.5 relative z-10"
        style={
          mounted
            ? {
                animation: 'titleSlideDown 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.0s both',
              }
            : { opacity: 0 }
        }
      >
        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
          <div className="apple-glass-pill text-cyan-300 px-3.5 py-1 text-xs sm:text-[13px] font-mono tracking-wider rounded-full inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            SLIDE 10 — CONCLUSION
          </div>
          <div className="apple-glass-pill text-zinc-300 px-3 py-1 text-xs font-mono tracking-wider rounded-full hidden sm:inline-flex items-center gap-1.5 border-white/10">
            <span className="text-zinc-500">PRESENTER:</span>
            <span className="text-white font-medium">HASIBUR RAHMAN</span>
            <span className="text-zinc-500">(263-15-202)</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight text-white leading-tight">
          <span className="bg-gradient-to-r from-blue-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
            Conclusion
          </span>
        </h1>
        <p className="text-zinc-300 text-xs sm:text-sm max-w-4xl mt-0.5 font-normal leading-relaxed">
          Building a Smarter and More Responsible Future
        </p>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col gap-3 sm:gap-3.5 relative z-10">
        {/* 2. THE 3 CARDS: one by one from left (0.20s, 0.38s, 0.56s) */}
        {/* Taller cards with generous breathing room to fill dark space nicely */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-3.5">
          {conclusionCards.map((card) => {
            const isHovered = hoveredCardId === card.id;

            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredCardId(card.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className={`conclusion-card-hover rounded-2xl apple-glass-card p-4 sm:p-5 relative overflow-hidden flex flex-col justify-between border border-white/10 cursor-pointer min-h-[155px] sm:min-h-[170px] ${card.glowBorder} ${
                  isHovered ? '-translate-y-0.5' : ''
                }`}
                style={
                  mounted
                    ? {
                        animation: `cardSlideIn 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${card.delay} both`,
                      }
                    : { opacity: 0 }
                }
              >
                {/* Coloured Left Accent Bar */}
                <div
                  className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${card.accentGradient} opacity-90`}
                />

                <div className="pl-2 sm:pl-2.5 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold ${card.badgeColor}`}
                        >
                          {card.id}
                        </span>
                        <h2 className="text-xs sm:text-[13.5px] font-bold text-white tracking-tight">
                          {card.title}
                        </h2>
                      </div>
                      <div className="apple-glass-subtle p-1.5 rounded-lg border-white/10 shrink-0">
                        {card.icon}
                      </div>
                    </div>

                    <div className="text-[10.5px] sm:text-[11px] font-mono font-medium text-cyan-300/80 mb-2">
                      {card.subtitle}
                    </div>
                  </div>

                  <p className="text-zinc-200 text-[11.5px] sm:text-xs leading-relaxed font-normal mt-auto">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lower Section Container */}
        <div className="flex flex-col gap-2.5 sm:gap-3">
          {/* 3. "SUMMARY & KEY TAKEAWAY" BOX: fades in and rises 12px over 0.5s at 0.85s */}
          <div
            className="rounded-2xl apple-glass-card p-4 sm:p-4.5 relative overflow-hidden border border-white/15 bg-gradient-to-r from-blue-950/30 via-slate-900/40 to-purple-950/25 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
            style={
              mounted
                ? {
                    animation: 'summaryRise 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.85s both',
                  }
                : { opacity: 0 }
            }
          >
            {/* Subtle Top Ambient Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 opacity-80" />

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.8)] mt-1.5 shrink-0" />
              <div>
                <span className="text-[11px] font-mono font-semibold tracking-wider text-cyan-300 uppercase block mb-1">
                  Summary & Key Takeaway
                </span>
                <p className="text-zinc-200 text-xs sm:text-[13px] leading-relaxed font-normal">
                  Machine Learning is transforming how people analyze information and build intelligent applications. Its future potential is significant, but its success depends on high-quality data, careful evaluation, responsible development, and human oversight.
                </p>
              </div>
            </div>
          </div>

          {/* 4. QUOTE BOX: fades in last over 0.6s at 1.35s with soft cyan glow border */}
          <div
            className="rounded-xl p-3.5 sm:p-4 border border-cyan-400/40 bg-gradient-to-r from-cyan-950/25 via-blue-950/20 to-purple-950/20 flex items-center gap-3 sm:gap-3.5 shadow-[0_0_24px_rgba(34,211,238,0.22)]"
            style={
              mounted
                ? {
                    animation: 'quoteGlowEntrance 0.6s cubic-bezier(0.16, 1, 0.3, 1) 1.35s both',
                  }
                : { opacity: 0 }
            }
          >
            <div className="text-2xl sm:text-3xl text-cyan-400/80 font-serif leading-none select-none pl-1">
              “
            </div>
            <p className="text-xs sm:text-sm font-medium text-white italic tracking-wide leading-relaxed">
              Machine Learning is not just about making machines smarter—it is about using data and intelligence responsibly to solve real-world problems.
            </p>
          </div>

          {/* 5. FOOTER: University Presentation Footer Badge (fades in at 1.85s over 0.5s) */}
          <div
            className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] text-[11px] font-mono text-zinc-400"
            style={
              mounted
                ? {
                    animation: 'footerFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1.85s both',
                  }
                : { opacity: 0 }
            }
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-zinc-300 font-medium">Daffodil International University</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">Department of Computer Science & Engineering</span>
            </div>
            <div className="apple-glass-pill px-3 py-0.5 rounded-full text-zinc-300 text-[10px] tracking-wider uppercase border-white/10">
              Thank You — Q & A
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
