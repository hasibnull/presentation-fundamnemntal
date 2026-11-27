import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide06CreatingValueProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide06CreatingValue: React.FC<Slide06CreatingValueProps> = ({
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

  const topRowCards = [
    {
      id: '01',
      title: 'Healthcare',
      subtitleLine: 'Health On Your Wrist',
      accentGradient: 'from-rose-500 via-pink-500 to-rose-400',
      badgeColor: 'text-rose-300 border-rose-400/30',
      subtitleColor: 'text-rose-300/90',
      description:
        'Your smartwatch watches your heartbeat all day. If it spots an irregular rhythm, it warns you before you feel anything wrong.',
      bottomTagLine: 'Wearable health monitoring',
      examplePill: 'e.g. Apple Watch heart alerts',
      iconUrl:
        'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795529960/heart_hnuzqi.gif',
      iconAlt: 'Heart animation icon',
    },
    {
      id: '02',
      title: 'Banking',
      subtitleLine: 'Loans Without The Wait',
      accentGradient: 'from-teal-400 via-emerald-400 to-teal-300',
      badgeColor: 'text-teal-300 border-teal-400/30',
      subtitleColor: 'text-teal-300/90',
      description:
        'Banks study your spending pattern to work out your credit score — so a loan decision that once took days can now take minutes.',
      bottomTagLine: 'Credit scoring',
      examplePill: 'e.g. instant loan approval',
      iconUrl:
        'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795529974/shield_bwrtor.gif',
      iconAlt: 'Shield animation icon',
    },
    {
      id: '03',
      title: 'Education',
      subtitleLine: 'Instant Feedback',
      accentGradient: 'from-blue-500 via-indigo-400 to-sky-400',
      badgeColor: 'text-blue-300 border-blue-400/30',
      subtitleColor: 'text-blue-300/90',
      description:
        'Online exams and learning apps check your answers the moment you submit — you get your result and your feedback right away.',
      bottomTagLine: 'Automated grading',
      examplePill: 'e.g. online exam apps',
      iconUrl:
        'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795529986/cap_ibuakx.gif',
      iconAlt: 'Graduation cap animation icon',
    },
  ];

  const bottomRowCards = [
    {
      id: '04',
      title: 'E-commerce',
      subtitleLine: 'Help At 2 AM',
      accentGradient: 'from-purple-500 via-fuchsia-500 to-purple-400',
      badgeColor: 'text-purple-300 border-purple-400/30',
      subtitleColor: 'text-purple-300/90',
      description:
        'Online shops use chatbots that answer your questions any time — even at 2 in the morning, when no human is online.',
      bottomTagLine: 'Customer-service chatbots',
      examplePill: 'e.g. Daraz chatbot',
      iconUrl:
        'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795529997/bag_axa3g8.gif',
      iconAlt: 'Shopping bag animation icon',
    },
    {
      id: '05',
      title: 'Transportation',
      subtitleLine: 'Your Ride, Found In Seconds',
      accentGradient: 'from-cyan-400 via-teal-300 to-cyan-500',
      badgeColor: 'text-cyan-300 border-cyan-400/30',
      subtitleColor: 'text-cyan-300/90',
      description:
        'Ride apps find the nearest driver for you and tell you the fare before you book — no bargaining, no waiting on the road.',
      bottomTagLine: 'Ride matching & fare prediction',
      examplePill: 'e.g. Pathao / Uber',
      iconUrl: '', // Configurable placeholder for Car GIF
      iconAlt: 'Car icon',
    },
  ];

  return (
    <div className="col-span-12 pointer-events-auto w-full max-w-[1480px] mx-auto px-3 sm:px-6 py-0 select-none flex flex-col justify-center">
      {/* Slide Header with Chips */}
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
            SLIDE 6 — PAGE 6
          </div>
          <div className="apple-glass-pill text-zinc-300 px-3 py-0.5 text-xs font-mono tracking-wider rounded-full hidden sm:inline-flex items-center gap-1.5 border-white/10">
            <span className="text-zinc-500">PRESENTER:</span>
            <span className="text-white font-medium">SM Muhit Hasan Parosh</span>
            <span className="text-zinc-500">(263-15-206)</span>
          </div>
        </div>

        {/* Title in two lines */}
        <h1 className="text-xl sm:text-2xl lg:text-[30px] font-extrabold tracking-tight text-white leading-snug">
          How Machine Learning <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
            Powers Everyday Technology
          </span>
        </h1>
        <p className="text-zinc-300 text-xs sm:text-[13px] max-w-4xl mt-0.5 font-normal leading-relaxed">
          Turning real-world data into actionable predictions, automated protection, and adaptive personal experiences.
        </p>
      </div>

      {/* 5 Glass Cards in 3 + 2 Grid */}
      <div className="space-y-2 sm:space-y-2.5">
        {/* Row 1: 3 Cards (Healthcare, Banking, Education) */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-2.5 transition-all duration-700 delay-100"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
          }}
        >
          {topRowCards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl apple-glass-card p-3 sm:p-3.5 relative overflow-hidden group hover:border-white/25 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top Accent Gradient Border */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accentGradient} opacity-95`}
              />

              <div>
                {/* Header Row: Number Chip + Title & GIF Icon in Top-Right */}
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold ${card.badgeColor}`}
                    >
                      {card.id}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {card.title}
                    </h2>
                  </div>

                  {/* Top-Right GIF Icon (small 44-48px, fully transparent, no box/border/shadow) */}
                  <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center pointer-events-none select-none">
                    <img
                      src={card.iconUrl}
                      alt={card.iconAlt}
                      className="w-10 h-10 sm:w-11 sm:h-11 object-contain"
                      loading="eager"
                    />
                  </div>
                </div>

                {/* Subtitle line */}
                <div className={`text-[11px] sm:text-xs font-mono font-medium ${card.subtitleColor} mb-1.5`}>
                  {card.subtitleLine}
                </div>

                {/* Description */}
                <p className="text-zinc-200 text-xs sm:text-[12.5px] leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>

              {/* Bottom Tag Line & Example Pill */}
              <div className="mt-2.5 pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-zinc-300 font-mono text-[10.5px] sm:text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{card.bottomTagLine}</span>
                </div>
                <div className="apple-glass-pill px-2 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono text-zinc-400 border-white/10">
                  {card.examplePill}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: 2 Cards (E-commerce, Transportation) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-2.5 transition-all duration-700 delay-200"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
          }}
        >
          {bottomRowCards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl apple-glass-card p-3 sm:p-3.5 relative overflow-hidden group hover:border-white/25 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top Accent Gradient Border */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accentGradient} opacity-95`}
              />

              <div>
                {/* Header Row: Number Chip + Title & GIF Icon in Top-Right */}
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold ${card.badgeColor}`}
                    >
                      {card.id}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {card.title}
                    </h2>
                  </div>

                  {/* Top-Right GIF Icon (small 44-48px, fully transparent, no box/border/shadow) */}
                  <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center pointer-events-none select-none">
                    {card.iconUrl ? (
                      <img
                        src={card.iconUrl}
                        alt={card.iconAlt}
                        className="w-10 h-10 sm:w-11 sm:h-11 object-contain"
                        loading="eager"
                      />
                    ) : (
                      /* High-fidelity transparent line-art car icon for Card 05 */
                      <svg
                        className="w-9 h-9 sm:w-10 sm:h-10 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.4)]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.25V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V14.25m11.25-6.75h3.375a1.125 1.125 0 011.025.666l1.636 3.659c.148.33.224.688.224 1.05v.9"
                        />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Subtitle line */}
                <div className={`text-[11px] sm:text-xs font-mono font-medium ${card.subtitleColor} mb-1.5`}>
                  {card.subtitleLine}
                </div>

                {/* Description */}
                <p className="text-zinc-200 text-xs sm:text-[12.5px] leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>

              {/* Bottom Tag Line & Example Pill */}
              <div className="mt-2.5 pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-zinc-300 font-mono text-[10.5px] sm:text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>{card.bottomTagLine}</span>
                </div>
                <div className="apple-glass-pill px-2 py-0.5 rounded-full text-[10px] sm:text-[10.5px] font-mono text-zinc-400 border-white/10">
                  {card.examplePill}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Key Takeaway Strip */}
        <div
          className="rounded-2xl apple-glass-card px-3.5 py-2.5 sm:py-3 relative overflow-hidden border-blue-400/25 bg-gradient-to-r from-blue-950/25 via-zinc-900/40 to-indigo-950/25 transition-all duration-700 delay-300"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <div className="flex items-center gap-2 shrink-0">
              <span className="apple-glass-pill px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold text-blue-300 border-blue-400/30 flex items-center gap-1.5">
                <svg
                  className="w-3.5 h-3.5 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18v-5.25m0 0a6.002 6.002 0 00-4-5.659V5a2 2 0 114 0v2.091a6.002 6.002 0 004 5.659V18m-4-5.25h.01"
                  />
                </svg>
                KEY TAKEAWAY
              </span>
            </div>

            <p className="text-zinc-200 text-[11.5px] sm:text-xs lg:text-[12.5px] font-normal leading-relaxed">
              Machine Learning turns data into useful predictions and personalized experiences across many industries. Its output supports human decisions, and its reliability depends on data quality and appropriate evaluation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
