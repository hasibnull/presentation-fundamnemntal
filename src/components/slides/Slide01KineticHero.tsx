import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';
import robot2Img from '../../assets/robot-2.png';

interface Slide01KineticHeroProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide01KineticHero: React.FC<Slide01KineticHeroProps> = ({
  current,
  reducedMotion = false,
}) => {
  // Staged entrance animation steps (0 -> 1 -> 2 -> 3 -> 4 -> 5)
  const [step, setStep] = useState(reducedMotion ? 5 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setStep(5);
      return;
    }

    setStep(0);
    const t1 = setTimeout(() => setStep(1), 50);
    const t2 = setTimeout(() => setStep(2), 160);
    const t3 = setTimeout(() => setStep(3), 320);
    const t4 = setTimeout(() => setStep(4), 480);
    const t5 = setTimeout(() => setStep(5), 650);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [reducedMotion]);

  return (
    <>
      {/* ========================================================
          LEFT COLUMN: DOMINANT EDITORIAL TYPOGRAPHY & CARDS
          ======================================================== */}
      <div className="col-span-12 lg:col-span-6 pointer-events-auto relative z-20 flex flex-col justify-center pr-0 lg:pr-4 xl:pr-8">
        {/* 1. Category Eyebrow: Cyan Bullet + INTRODUCTION */}
        <div
          className="text-xs sm:text-[13px] 2xl:text-[14px] font-mono tracking-[0.22em] uppercase mb-3 sm:mb-4 2xl:mb-6 flex items-center gap-2.5 transition-all duration-500 ease-out"
          style={{
            opacity: step >= 1 ? 1 : 0,
            transform: step >= 1 ? 'translateY(0)' : 'translateY(-10px)',
            filter: step >= 1 ? 'blur(0px)' : 'blur(4px)',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(56,189,248,0.9)] animate-pulse" />
          <span className="text-blue-400 font-semibold tracking-[0.24em] drop-shadow-[0_0_10px_rgba(56,189,248,0.4)]">
            INTRODUCTION
          </span>
        </div>

        {/* 2. Main Title: "How Do Machines Learn?" */}
        <h1
          className="font-extrabold tracking-tight leading-[0.92] mb-4 sm:mb-5 2xl:mb-7 select-none"
          style={{
            fontSize: 'clamp(48px, min(6.2vw, 9.2vh), 112px)',
          }}
        >
          {/* Line 1: How Do */}
          <div className="overflow-hidden pb-1">
            <div
              className="transition-all duration-700 ease-out"
              style={{
                opacity: step >= 2 ? 1 : 0,
                transform: step >= 2 ? 'translateY(0)' : 'translateY(80%)',
                filter: step >= 2 ? 'blur(0px)' : 'blur(8px)',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="text-white drop-shadow-[0_2px_18px_rgba(255,255,255,0.12)]">
                How Do
              </span>
            </div>
          </div>

          {/* Line 2: Machines */}
          <div className="overflow-hidden pb-1">
            <div
              className="transition-all duration-700 ease-out"
              style={{
                opacity: step >= 3 ? 1 : 0,
                transform: step >= 3 ? 'translateY(0)' : 'translateY(80%)',
                filter: step >= 3 ? 'blur(0px)' : 'blur(8px)',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="bg-gradient-to-r from-white via-slate-100 to-sky-200 bg-clip-text text-transparent">
                Machines
              </span>
            </div>
          </div>

          {/* Line 3: Learn? */}
          <div className="overflow-hidden pb-1">
            <div
              className="transition-all duration-700 ease-out"
              style={{
                opacity: step >= 3 ? 1 : 0,
                transform: step >= 3 ? 'translateY(0)' : 'translateY(80%)',
                filter: step >= 3 ? 'blur(0px)' : 'blur(8px)',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="bg-gradient-to-r from-sky-200 via-blue-400 to-sky-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(56,189,248,0.4)]">
                Learn?
              </span>
            </div>
          </div>
        </h1>

        {/* 3. Prominent Thin Electric-Blue Divider Line */}
        <div
          className="w-20 sm:w-28 2xl:w-36 h-[3px] rounded-full bg-gradient-to-r from-blue-400 via-blue-500 to-transparent shadow-[0_0_12px_rgba(96,165,250,0.8)] mb-4 sm:mb-5 2xl:mb-7 transition-all duration-700 ease-out"
          style={{
            opacity: step >= 4 ? 1 : 0,
            transform: step >= 4 ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
          }}
        />

        {/* 4. Description Paragraph */}
        <p
          className="text-zinc-300 font-light leading-[1.55] max-w-[min(540px,45vw)] mb-5 sm:mb-6 2xl:mb-8 transition-all duration-600 ease-out"
          style={{
            fontSize: 'clamp(14.5px, min(1.22vw, 2.1vh), 22px)',
            opacity: step >= 4 ? 1 : 0,
            transform: step >= 4 ? 'translateY(0)' : 'translateY(12px)',
            filter: step >= 4 ? 'blur(0px)' : 'blur(6px)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          A simple introduction to Machine Learning, from raw data patterns to autonomous predictive intelligence.
        </p>

        {/* 5. Dual Information Cards (Dark Translucent Navy with subtle blue glow) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-[min(580px,46vw)] transition-all duration-700 ease-out"
          style={{
            opacity: step >= 5 ? 1 : 0,
            transform: step >= 5 ? 'translateY(0)' : 'translateY(14px)',
          }}
        >
          {/* Card 1: Data-Driven */}
          <div className="p-3.5 sm:p-4.5 2xl:p-5 rounded-2xl bg-[#060e20]/80 border border-blue-900/40 hover:border-blue-500/40 transition-all duration-300 backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.45)] group">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-2">
              {/* Database Cylinder Icon in Glowing Badge */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-500/10 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0 shadow-[0_0_12px_rgba(56,189,248,0.25)] group-hover:scale-105 transition-transform">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                </svg>
              </div>
              <span className="text-[13.5px] sm:text-[15px] 2xl:text-[16px] font-semibold text-white tracking-wide">
                Data-Driven
              </span>
            </div>
            <p className="text-[11.5px] sm:text-[12.5px] 2xl:text-[14px] text-zinc-400 font-light leading-relaxed pl-0.5">
              Extracts patterns directly from examples rather than manual rule programming.
            </p>
          </div>

          {/* Card 2: Generalization */}
          <div className="p-3.5 sm:p-4.5 2xl:p-5 rounded-2xl bg-[#060e20]/80 border border-blue-900/40 hover:border-blue-500/40 transition-all duration-300 backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.45)] group">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-2">
              {/* Neural Brain Icon in Glowing Badge */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-500/10 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0 shadow-[0_0_12px_rgba(56,189,248,0.25)] group-hover:scale-105 transition-transform">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2a4 4 0 0 0-4 4c0 1.1.45 2.1 1.18 2.82A6 6 0 0 0 6 14a6 6 0 0 0 4 5.66V22h4v-2.34A6 6 0 0 0 18 14a6 6 0 0 0-3.18-5.18A4 4 0 0 0 16 6a4 4 0 0 0-4-4z" />
                  <path d="M12 6v6" />
                  <path d="M9 10h6" />
                </svg>
              </div>
              <span className="text-[13.5px] sm:text-[15px] 2xl:text-[16px] font-semibold text-white tracking-wide">
                Generalization
              </span>
            </div>
            <p className="text-[11.5px] sm:text-[12.5px] 2xl:text-[14px] text-zinc-400 font-light leading-relaxed pl-0.5">
              Learns general principles to make accurate predictions on new, unseen scenarios.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================
          RIGHT COLUMN: LARGE CINEMATIC HERO ROBOT WITH BOOK
          ======================================================== */}
      <div className="col-span-12 lg:col-span-6 pointer-events-auto relative flex items-end justify-center lg:justify-end select-none mt-4 lg:mt-0 h-full min-h-[380px] lg:min-h-[520px] 2xl:min-h-[640px]">
        <div
          className="relative w-full max-w-[min(820px,50vw)] h-[clamp(360px,min(74vh,54vw),880px)] flex items-end justify-center lg:justify-end transition-all duration-1000 ease-out"
          style={{
            opacity: step >= 2 ? 1 : 0,
            transform: step >= 2 ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.95)',
            filter: step >= 2 ? 'blur(0px)' : 'blur(10px)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* 1. Atmospheric Deep Radial Backlight Glow Behind Robot */}
          <div
            className="absolute inset-0 w-[120%] h-[120%] rounded-full pointer-events-none -translate-x-[5%] -translate-y-[5%]"
            style={{
              background: 'radial-gradient(circle at 62% 48%, rgba(37, 99, 235, 0.32) 0%, rgba(29, 78, 216, 0.16) 42%, transparent 75%)',
              filter: 'blur(45px)',
            }}
          />

          {/* 2. Delicate Glowing Electric-Blue Orbit Rings */}
          <div
            className="absolute top-[18%] right-[10%] w-[clamp(320px,36vw,600px)] h-[clamp(200px,22vw,360px)] rounded-[100%] border border-blue-400/20 pointer-events-none -rotate-[18deg]"
            style={{
              boxShadow: '0 0 20px rgba(56, 189, 248, 0.08) inset',
            }}
          />
          <div className="absolute top-[15%] right-[8%] w-[clamp(350px,39vw,640px)] h-[clamp(220px,24vw,380px)] rounded-[100%] border border-indigo-400/15 border-dashed pointer-events-none -rotate-[14deg] animate-[spin_180s_linear_infinite]" />

          {/* 3. Ground Plane Floor Reflection & Shadow */}
          <div className="absolute -bottom-3 right-4 sm:right-10 w-[85%] h-14 bg-blue-500/15 rounded-[100%] blur-xl pointer-events-none" />
          <div className="absolute -bottom-1 right-8 sm:right-14 w-[75%] h-8 bg-black/80 rounded-[100%] blur-lg pointer-events-none" />

          {/* 4. Robot Container with Floating Question Mark */}
          <div className={`relative z-10 w-full h-full flex items-end justify-center lg:justify-end ${reducedMotion ? '' : 'animate-float-slow'}`}>
            {/* Floating Electric-Blue Question Mark */}
            <div
              className="absolute top-[8%] left-[28%] sm:left-[30%] lg:left-[24%] xl:left-[26%] z-30 pointer-events-none select-none transition-all duration-800 ease-out"
              style={{
                opacity: step >= 4 ? 1 : 0,
                transform: step >= 4 ? 'translateY(0) scale(1)' : 'translateY(15px) scale(0.6)',
              }}
            >
              <span
                className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-black font-mono text-cyan-300 animate-pulse"
                style={{
                  textShadow:
                    '0 0 20px rgba(34, 211, 238, 0.95), 0 0 40px rgba(59, 130, 246, 0.8), 0 0 60px rgba(147, 197, 253, 0.6)',
                  filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.7))',
                }}
              >
                ?
              </span>
            </div>

            {/* High-Resolution Hero Robot Graphic */}
            <img
              src={robot2Img}
              alt="Autonomous Robot Reading Data"
              className="h-[96%] max-h-[min(78vh,860px)] w-auto max-w-full object-contain object-bottom filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)] drop-shadow-[0_0_40px_rgba(37,99,235,0.25)] pointer-events-none"
            />
          </div>
        </div>
      </div>
    </>
  );
};
