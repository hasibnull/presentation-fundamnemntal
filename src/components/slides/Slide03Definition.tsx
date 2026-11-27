import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';
import stImg from '../../assets/st.png';

interface Slide03DefinitionProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide03Definition: React.FC<Slide03DefinitionProps> = ({
  current,
  reducedMotion = false,
}) => {
  // Staged entrance animation steps (0 -> 1 -> 2 -> 3 -> 4 -> 5)
  const [step, setStep] = useState(reducedMotion ? 5 : 0);
  const [activeParadigm, setActiveParadigm] = useState<'ml' | 'traditional'>('ml');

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
          LEFT COLUMN: DOMINANT EDITORIAL TYPOGRAPHY & PARADIGM COMPARISON
          ======================================================== */}
      <div className="col-span-12 lg:col-span-6 pointer-events-auto relative z-20 flex flex-col justify-center pr-0 lg:pr-4 xl:pr-8">
        {/* 1. Category Eyebrow */}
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
            {current.eyebrow}
          </span>
        </div>

        {/* 2. Main Title: "What is Machine Learning?" */}
        <h1
          className="font-extrabold tracking-tight leading-[0.93] mb-4 sm:mb-5 2xl:mb-7 select-none"
          style={{
            fontSize: 'clamp(48px, min(6.2vw, 9.2vh), 110px)',
          }}
        >
          {/* Line 1: What is */}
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
                {current.headlineFirstLine}
              </span>
            </div>
          </div>

          {/* Line 2: Machine Learning? */}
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
              <span className="bg-gradient-to-r from-white via-sky-200 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(56,189,248,0.35)]">
                {current.headlineSecondLine}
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
          {current.leadProse}
        </p>

        {/* 5. Paradigm Shift Cards (Interactive Comparison) */}
        <div
          className="space-y-3 sm:space-y-3.5 max-w-[min(580px,46vw)] transition-all duration-700 ease-out"
          style={{
            opacity: step >= 5 ? 1 : 0,
            transform: step >= 5 ? 'translateY(0)' : 'translateY(14px)',
          }}
        >
          {/* Card 1: Traditional Programming */}
          <div
            onClick={() => setActiveParadigm('traditional')}
            className={`p-3.5 sm:p-4.5 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md ${
              activeParadigm === 'traditional'
                ? 'bg-[#060e20]/90 border-zinc-500/40 shadow-[0_10px_25px_rgba(0,0,0,0.4)]'
                : 'bg-[#040814]/50 border-white/[0.05] opacity-65 hover:opacity-100 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                <span className="uppercase tracking-widest text-zinc-400 font-semibold text-[11px] sm:text-[12px]">
                  Traditional Programming
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-zinc-500 uppercase tracking-widest">Rule-Based</span>
            </div>
            <div className="text-[12.5px] sm:text-[14px] 2xl:text-[15px] text-zinc-300 font-mono flex items-center gap-2 pl-3.5">
              <span>Rules</span>
              <span className="text-zinc-600">+</span>
              <span>Data</span>
              <span className="text-zinc-500">→</span>
              <span className="text-zinc-100 font-medium">Static Output</span>
            </div>
          </div>

          {/* Card 2: Machine Learning */}
          <div
            onClick={() => setActiveParadigm('ml')}
            className={`p-3.5 sm:p-4.5 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md ${
              activeParadigm === 'ml'
                ? 'bg-[#060e20]/90 border-blue-500/40 shadow-[0_10px_30px_rgba(37,99,235,0.2)] ring-1 ring-blue-400/20'
                : 'bg-[#040814]/50 border-white/[0.05] opacity-65 hover:opacity-100 hover:border-blue-900/50'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#38bdf8]" />
                <span className="uppercase tracking-widest text-blue-400 font-semibold text-[11px] sm:text-[12px]">
                  Machine Learning
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-blue-400/80 uppercase tracking-widest font-mono">Autonomous</span>
            </div>
            <div className="text-[12.5px] sm:text-[14px] 2xl:text-[15px] text-zinc-200 font-mono flex items-center flex-wrap gap-2 pl-3.5">
              <span>Data</span>
              <span className="text-zinc-600">+</span>
              <span>Examples</span>
              <span className="text-blue-400">→</span>
              <span className="text-blue-300 font-semibold">Learned Model</span>
              <span className="text-blue-400">→</span>
              <span className="text-white font-semibold drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]">
                Prediction
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          RIGHT COLUMN: HERO STRUCTURE VISUAL (Cinematic Showcase)
          ======================================================== */}
      <div className="col-span-12 lg:col-span-6 pointer-events-auto relative flex items-center justify-center lg:justify-end select-none mt-4 lg:mt-0 h-full min-h-[380px] lg:min-h-[520px] 2xl:min-h-[640px]">
        <div
          className="relative w-full max-w-[min(820px,50vw)] h-[clamp(360px,min(74vh,54vw),880px)] flex items-center justify-center lg:justify-end transition-all duration-1000 ease-out"
          style={{
            opacity: step >= 2 ? 1 : 0,
            transform: step >= 2 ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.95)',
            filter: step >= 2 ? 'blur(0px)' : 'blur(10px)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* 1. Atmospheric Deep Radial Backlight Glow Behind Structure */}
          <div
            className="absolute inset-0 w-[125%] h-[125%] rounded-full pointer-events-none -translate-x-[8%] -translate-y-[5%]"
            style={{
              background:
                'radial-gradient(circle at 58% 50%, rgba(37, 99, 235, 0.34) 0%, rgba(29, 78, 216, 0.16) 45%, transparent 75%)',
              filter: 'blur(50px)',
            }}
          />

          {/* 2. Delicate Glowing Electric-Blue Orbit Rings */}
          <div
            className="absolute top-[16%] right-[8%] w-[clamp(340px,38vw,620px)] h-[clamp(220px,24vw,380px)] rounded-[100%] border border-blue-400/20 pointer-events-none -rotate-[15deg]"
            style={{
              boxShadow: '0 0 25px rgba(56, 189, 248, 0.08) inset',
            }}
          />
          <div className="absolute top-[12%] right-[5%] w-[clamp(380px,42vw,660px)] h-[clamp(240px,26vw,400px)] rounded-[100%] border border-indigo-400/15 border-dashed pointer-events-none -rotate-[10deg] animate-[spin_200s_linear_infinite]" />

          {/* 3. Ground Plane Floor Reflection & Shadow */}
          <div className="absolute -bottom-4 right-6 sm:right-12 w-[85%] h-14 bg-blue-500/15 rounded-[100%] blur-xl pointer-events-none" />
          <div className="absolute -bottom-2 right-10 sm:right-16 w-[75%] h-8 bg-black/85 rounded-[100%] blur-lg pointer-events-none" />

          {/* 4. Structure Image Container with Gentle Floating Idle Motion */}
          <div
            className={`relative z-10 w-full h-full flex items-center justify-center lg:justify-end ${
              reducedMotion ? '' : 'animate-float-slow'
            }`}
          >
            <img
              src={stImg}
              alt="Machine Learning Structure Architecture"
              className="h-[94%] max-h-[min(78vh,860px)] w-auto max-w-full object-contain object-center filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)] drop-shadow-[0_0_40px_rgba(37,99,235,0.28)] pointer-events-none rounded-2xl"
            />
          </div>
        </div>
      </div>
    </>
  );
};
