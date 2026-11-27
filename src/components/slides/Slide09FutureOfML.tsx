import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide09FutureOfMLProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide09FutureOfML: React.FC<Slide09FutureOfMLProps> = ({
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

  const futureCards = [
    {
      id: '01',
      title: 'Driving AI Innovation',
      subtitle: 'Pattern Recognition & Generation',
      description:
        'Machine Learning helps AI systems recognize patterns, understand information, generate content, and make predictions — from writing help to medical scans to self-driving cars.',
      accentGradient: 'from-violet-400 via-fuchsia-400 to-indigo-500',
      badgeColor: 'text-violet-300 border-violet-400/30',
      glowBorder: 'hover:border-violet-400/60 hover:shadow-[0_0_20px_rgba(167,139,250,0.22)]',
      delay: '0.20s',
      icon: (
        <svg className="w-4 h-4 text-violet-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
            className="animate-pulse"
            style={{ animationDuration: '2.8s' }}
          />
        </svg>
      ),
    },
    {
      id: '02',
      title: 'Future Career Applications',
      subtitle: 'Transforming Industry Skillsets',
      description:
        'ML will create new jobs even as it changes old ones. The 7 roles below are where students like us can start — pick one, learn its core skill, and build one project.',
      accentGradient: 'from-cyan-400 via-sky-400 to-blue-500',
      badgeColor: 'text-cyan-300 border-cyan-400/30',
      glowBorder: 'hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(56,189,248,0.22)]',
      delay: '0.38s',
      icon: (
        <svg className="w-4 h-4 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z"
            className="animate-pulse"
            style={{ animationDuration: '3.2s' }}
          />
        </svg>
      ),
    },
    {
      id: '03',
      title: 'Responsible AI and Data Privacy',
      subtitle: 'Ethics, Security & Human Oversight',
      description:
        'Responsible ML development requires attention to fairness, transparency, security, and privacy. Personal data should be handled carefully and protected from unauthorized access — because a model is only as good as the trust people put in it.',
      accentGradient: 'from-emerald-400 via-teal-300 to-cyan-400',
      badgeColor: 'text-emerald-300 border-emerald-400/30',
      glowBorder: 'hover:border-emerald-400/60 hover:shadow-[0_0_20px_rgba(52,211,153,0.22)]',
      delay: '0.56s',
      icon: (
        <svg className="w-4 h-4 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
            className="animate-pulse"
            style={{ animationDuration: '3s' }}
          />
        </svg>
      ),
    },
  ];

  const careerChipsRow1 = [
    { title: 'ML Engineer', delay: '1.00s' },
    { title: 'Data Scientist', delay: '1.07s' },
    { title: 'Data Analyst', delay: '1.14s' },
    { title: 'AI Engineer', delay: '1.21s' },
  ];

  const careerChipsRow2 = [
    { title: 'NLP Engineer', delay: '1.28s' },
    { title: 'Computer Vision Engineer', delay: '1.35s' },
    { title: 'Prompt Engineer', delay: '1.42s' },
  ];

  return (
    <div className="col-span-12 pointer-events-auto w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-0 select-none flex flex-col justify-center">
      {/* SCOPED CSS ENTRANCE KEYFRAMES */}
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

        @keyframes visualGrow {
          0% {
            opacity: 0;
            transform: scale(0.92);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeInSimple {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes chipRise {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes takeawaySlideUp {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes robotFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }

        .future-card-hover:hover {
          transform: translateY(-2px) !important;
        }
      `}</style>

      {/* 1. TITLE + SUBTITLE (first, 0.0s): slides down 12px over 0.5s */}
      <div
        className="mb-1.5 sm:mb-2"
        style={
          mounted
            ? {
                animation: 'titleSlideDown 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.0s both',
              }
            : { opacity: 0 }
        }
      >
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <div className="apple-glass-pill text-violet-300 px-3 py-0.5 text-xs font-mono tracking-wider rounded-full inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            SLIDE 9 — PAGE 9
          </div>
          <div className="apple-glass-pill text-zinc-300 px-3 py-0.5 text-xs font-mono tracking-wider rounded-full hidden sm:inline-flex items-center gap-1.5 border-white/10">
            <span className="text-zinc-500">PRESENTER:</span>
            <span className="text-white font-medium">HASIBUR RAHMAN</span>
            <span className="text-zinc-500">(263-15-202)</span>
          </div>
        </div>

        <h1 className="text-xl sm:text-2xl lg:text-[30px] font-extrabold tracking-tight text-white leading-tight">
          5. <span className="bg-gradient-to-r from-violet-300 via-indigo-200 to-cyan-300 bg-clip-text text-transparent">Future of Machine Learning</span>
        </h1>
        <p className="text-zinc-300 text-xs sm:text-[13px] max-w-4xl mt-0.5 font-normal leading-relaxed">
          How will Machine Learning shape tomorrow?
        </p>
      </div>

      {/* 60/40 Split Layout: Left 60% (3 cards), Right 40% (visual) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 sm:gap-4 items-center">
        {/* 2. THE 3 CARDS: one by one from left (0.20s, 0.38s, 0.56s) */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-2 sm:gap-2.5">
          {futureCards.map((card) => {
            const isHovered = hoveredCardId === card.id;

            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredCardId(card.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className={`future-card-hover rounded-2xl apple-glass-card px-3.5 py-2 sm:py-2.5 relative overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer border border-white/10 ${card.glowBorder} ${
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

                <div className="pl-2">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold transition-colors duration-300 ${card.badgeColor}`}
                      >
                        {card.id}
                      </span>
                      <h2 className="text-xs sm:text-[13.5px] font-bold text-white tracking-tight">
                        {card.title}
                      </h2>
                    </div>
                    <div className="apple-glass-subtle p-1 rounded-lg border-white/10 shrink-0">
                      {card.icon}
                    </div>
                  </div>

                  <div className="text-[10px] sm:text-[10.5px] font-mono font-medium text-cyan-300/90 mb-0.5">
                    {card.subtitle}
                  </div>

                  <p className="text-zinc-200 text-[10.5px] sm:text-[11px] leading-snug sm:leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. THE VISUAL ON THE RIGHT: at 0.5s, grows from 92% to 100% over 0.7s */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center">
          <div
            className="relative flex items-center justify-center w-full"
            style={
              mounted
                ? {
                    animation: 'visualGrow 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.50s both',
                  }
                : { opacity: 0 }
            }
          >
            {/* Soft Ambient Backlight Glow */}
            <div
              className="absolute w-[180px] h-[180px] rounded-full blur-[50px] opacity-25 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(167,139,250,0.85) 0%, rgba(34,211,238,0.5) 50%, transparent 75%)',
              }}
            />

            <img
              src="https://res.cloudinary.com/dfse8lyl6/image/upload/v1795535765/Futuristic_AI_Robot_Innovation_Hub_idsse5.png"
              alt="Future Steps & AI Robot Innovation Hub Visual"
              loading="eager"
              className="w-auto h-auto max-h-[85%] max-w-full object-contain pointer-events-none select-none relative z-10 drop-shadow-[0_8px_18px_rgba(0,0,0,0.4)]"
              style={{
                maxHeight: 'clamp(180px, 27vh, 250px)',
                animation: 'robotFloat 5s ease-in-out infinite',
              }}
            />
          </div>

          {/* Caption: fades in right after visual, at 0.9s */}
          <p
            className="text-zinc-300/90 text-[11px] sm:text-xs text-center mt-1.5 font-normal leading-relaxed"
            style={
              mounted
                ? {
                    animation: 'fadeInSimple 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.90s both',
                  }
                : { opacity: 0 }
            }
          >
            The future is built one step at a time.
          </p>
        </div>
      </div>

      {/* 4. CAREER ROW + 7 CHIPS (starting at 1.0s, 0.07s apart) */}
      <div className="mt-2.5 sm:mt-3 apple-glass-card p-2 sm:p-2.5 rounded-2xl border-white/10">
        <div className="flex flex-col items-center justify-center gap-1">
          {/* Label: fades in just before the first chip, at 0.95s */}
          <span
            className="text-[10px] sm:text-[10.5px] font-mono font-bold text-cyan-300 tracking-wider uppercase"
            style={
              mounted
                ? {
                    animation: 'fadeInSimple 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.95s both',
                  }
                : { opacity: 0 }
            }
          >
            7 CAREERS TO START FROM
          </span>

          {/* Row 1: 4 chips (1.00s, 1.07s, 1.14s, 1.21s) */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {careerChipsRow1.map((role) => (
              <span
                key={role.title}
                className="apple-glass-pill px-2.5 py-0.5 rounded-full border border-cyan-400/40 text-white font-mono text-[10.5px] sm:text-[11px] font-medium shadow-sm hover:border-cyan-400 hover:bg-cyan-500/10 transition-colors cursor-default"
                style={
                  mounted
                    ? {
                        animation: `chipRise 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${role.delay} both`,
                      }
                    : { opacity: 0 }
                }
              >
                {role.title}
              </span>
            ))}
          </div>

          {/* Row 2: 3 chips (1.28s, 1.35s, 1.42s) */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {careerChipsRow2.map((role) => (
              <span
                key={role.title}
                className="apple-glass-pill px-2.5 py-0.5 rounded-full border border-cyan-400/40 text-white font-mono text-[10.5px] sm:text-[11px] font-medium shadow-sm hover:border-cyan-400 hover:bg-cyan-500/10 transition-colors cursor-default"
                style={
                  mounted
                    ? {
                        animation: `chipRise 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${role.delay} both`,
                      }
                    : { opacity: 0 }
                }
              >
                {role.title}
              </span>
            ))}
          </div>

          {/* Skills Line: fades in at 1.5s */}
          <p
            className="text-zinc-400 text-[10px] sm:text-[10.5px] font-mono text-center mt-0.5"
            style={
              mounted
                ? {
                    animation: 'fadeInSimple 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1.50s both',
                  }
                : { opacity: 0 }
            }
          >
            To start: Python, basic maths, data handling, ML libraries, problem solving — and a portfolio of small projects.
          </p>
        </div>
      </div>

      {/* 5. THE TAKEAWAY STRIP (last, at 1.7s): slides up 10px and fades in over 0.5s */}
      <div
        className="mt-2 text-center"
        style={
          mounted
            ? {
                animation: 'takeawaySlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1.70s both',
              }
            : { opacity: 0 }
        }
      >
        <p className="text-cyan-300 font-semibold text-xs sm:text-[12.5px] tracking-wide">
          The future is not something to wait for — it is something to build.
        </p>
      </div>
    </div>
  );
};
