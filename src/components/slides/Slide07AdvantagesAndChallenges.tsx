import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide07AdvantagesAndChallengesProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide07AdvantagesAndChallenges: React.FC<Slide07AdvantagesAndChallengesProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const advantages = [
    {
      id: '01',
      title: 'Fast Data Analysis',
      description:
        'ML can process large datasets and identify useful information efficiently — in seconds, not hours.',
      accentGradient: 'from-emerald-400 to-teal-500',
      badgeColor: 'text-emerald-300 border-emerald-400/25',
      icon: (
        <svg className="w-4 h-4 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      ),
    },
    {
      id: '02',
      title: 'Pattern Recognition',
      description:
        'ML models can discover patterns and relationships that may be difficult to identify manually — like early signs of disease in a medical scan.',
      accentGradient: 'from-cyan-400 to-blue-500',
      badgeColor: 'text-cyan-300 border-cyan-400/25',
      icon: (
        <svg className="w-4 h-4 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
        </svg>
      ),
    },
    {
      id: '03',
      title: 'Task Automation',
      description:
        'ML can automate repetitive tasks such as spam filtering, image classification, and recommendation generation.',
      accentGradient: 'from-teal-400 to-sky-500',
      badgeColor: 'text-teal-300 border-teal-400/25',
      icon: (
        <svg className="w-4 h-4 text-teal-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  const challenges = [
    {
      id: '01',
      title: 'Data Quality Requirements',
      description:
        'Many ML applications require sufficient, relevant, high-quality data to perform reliably — garbage in, garbage out.',
      accentGradient: 'from-amber-400 to-orange-500',
      badgeColor: 'text-amber-300 border-amber-400/25',
      icon: (
        <svg className="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 5.625c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
        </svg>
      ),
    },
    {
      id: '02',
      title: 'Bias and Incorrect Predictions',
      description:
        'Biased or unrepresentative training data can lead to unfair or inaccurate predictions.',
      accentGradient: 'from-amber-400 via-orange-400 to-amber-500',
      badgeColor: 'text-amber-300 border-amber-400/25',
      icon: (
        <svg className="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      ),
    },
    {
      id: '03',
      title: 'Cost and Resources',
      description:
        'Some ML models require substantial computing power, development time, and ongoing maintenance — training one large model can take days on powerful hardware.',
      accentGradient: 'from-orange-400 to-amber-500',
      badgeColor: 'text-amber-300 border-amber-400/25',
      icon: (
        <svg className="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6H2.25m0 0v1.5a.75.75 0 00.75.75H3m0 0h1.5a.75.75 0 00.75-.75V6m0 0H7.5m11.25-1.5v.75a.75.75 0 00.75.75h.75m0 0v1.5a.75.75 0 01-.75.75h-.75m0 0h-1.5a.75.75 0 01-.75-.75V6m0 0H16.5m-1.5 6.75a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="col-span-12 pointer-events-auto w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-0 select-none flex flex-col justify-center">
      {/* Slide Header */}
      <div
        className="mb-2 sm:mb-2.5 transition-all duration-700 ease-out"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(-14px)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <div className="apple-glass-pill text-emerald-300 px-3 py-0.5 text-xs sm:text-[13px] font-mono tracking-wider rounded-full inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            SLIDE 7 — PAGE 7
          </div>
          <div className="apple-glass-pill text-zinc-300 px-3 py-0.5 text-xs font-mono tracking-wider rounded-full hidden sm:inline-flex items-center gap-1.5 border-white/10">
            <span className="text-zinc-500">PRESENTER:</span>
            <span className="text-white font-medium">Mahmudul Hasan Nirob</span>
            <span className="text-zinc-500">(263-15-290)</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
          4. <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">Advantages and Challenges</span> of Machine Learning
        </h1>
        <p className="text-zinc-300 text-xs sm:text-sm max-w-4xl mt-1 font-normal leading-relaxed">
          Machine Learning offers many benefits, but its effectiveness also depends on data quality, model complexity, and available resources.
        </p>
      </div>

      {/* 60/40 Split Layout: Left 60% (3 cols), Right 40% (2 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3.5 xl:gap-5 items-center">
        {/* Left Side (60%): 2-Column Comparison Matrix for Advantages & Challenges */}
        <div
          className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 transition-all duration-700 delay-100"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(16px)',
          }}
        >
          {/* Column A: Advantages (3 Cards) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 px-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span className="text-xs font-mono font-semibold tracking-wider text-emerald-300 uppercase">
                Advantages
              </span>
            </div>

            {advantages.map((adv, idx) => (
              <div
                key={adv.id}
                className="rounded-2xl apple-glass-card px-3 py-2 sm:py-2.5 relative overflow-hidden group hover:border-emerald-400/30 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Left Emerald Accent Bar */}
                <div
                  className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${adv.accentGradient} opacity-90`}
                />

                <div className="pl-1.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold ${adv.badgeColor}`}
                      >
                        {idx + 1}
                      </span>
                      <h2 className="text-xs sm:text-[13px] font-bold text-white tracking-tight">
                        {adv.title}
                      </h2>
                    </div>
                    <div className="apple-glass-subtle p-1 rounded-lg border-white/10 shrink-0">
                      {adv.icon}
                    </div>
                  </div>

                  <p className="text-zinc-300 text-[11px] sm:text-[11.5px] leading-snug sm:leading-relaxed font-normal">
                    {adv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Column B: Challenges (3 Cards) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 px-1">
              <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
              <span className="text-xs font-mono font-semibold tracking-wider text-amber-300 uppercase">
                Challenges
              </span>
            </div>

            {challenges.map((chl, idx) => (
              <div
                key={chl.id}
                className="rounded-2xl apple-glass-card px-3 py-2 sm:py-2.5 relative overflow-hidden group hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Left Amber/Warm Accent Bar */}
                <div
                  className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${chl.accentGradient} opacity-90`}
                />

                <div className="pl-1.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold ${chl.badgeColor}`}
                      >
                        {idx + 1}
                      </span>
                      <h2 className="text-xs sm:text-[13px] font-bold text-white tracking-tight">
                        {chl.title}
                      </h2>
                    </div>
                    <div className="apple-glass-subtle p-1 rounded-lg border-white/10 shrink-0">
                      {chl.icon}
                    </div>
                  </div>

                  <p className="text-zinc-300 text-[10.5px] sm:text-[11px] leading-snug sm:leading-relaxed font-normal">
                    {chl.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side (40%): Transparent Balance Scale Visual + Centred Caption */}
        <div
          className="lg:col-span-2 flex flex-col items-center justify-center transition-all duration-700 delay-200"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(16px)',
          }}
        >
          <img
            src="https://res.cloudinary.com/dfse8lyl6/image/upload/v1795533663/Futuristic_Robot_Hologram_Assistant_dztlhu.png"
            alt="Balancing ML Benefits and Challenges Visual"
            loading="eager"
            className="w-auto h-auto max-h-[85%] max-w-full object-contain pointer-events-none select-none"
            style={{
              maxHeight: 'clamp(210px, 34vh, 320px)',
            }}
          />
          <p className="text-zinc-300/90 text-xs sm:text-sm text-center mt-2 font-normal leading-relaxed">
            Two sides of the same scale.
          </p>
        </div>
      </div>

      {/* Thin Takeaway Strip at Bottom (Full width, above navigation) */}
      <div
        className="mt-3.5 sm:mt-4 text-center transition-all duration-700 delay-300"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(12px)',
        }}
      >
        <p className="text-cyan-300 font-medium text-xs sm:text-[13.5px] tracking-wide">
          The goal is not to remove the challenges — it is to design around them with better data, fair checks, and the right resources.
        </p>
      </div>
    </div>
  );
};
