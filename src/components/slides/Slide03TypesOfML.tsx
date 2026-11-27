import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

const SLIDE3_ROBOT_GIF_URL =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795356434/ml-robots-teacher-v2_aud1il.gif';

interface Slide03TypesOfMLProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide03TypesOfML: React.FC<Slide03TypesOfMLProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = SLIDE3_ROBOT_GIF_URL;

    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const learningTypes = [
    {
      id: '01',
      num: '1',
      title: 'Supervised Learning',
      description: 'Learns from labeled data, where correct answers are provided during training.',
      example: 'Email spam detection.',
      tag: 'Labeled Ground Truth',
      // Electric blue/cyan luminous left-edge glass theme
      borderGradient:
        'linear-gradient(95deg, rgba(125, 211, 252, 0.85) 0%, rgba(56, 189, 248, 0.42) 22%, rgba(148, 163, 184, 0.24) 65%, rgba(96, 165, 250, 0.42) 100%)',
      surfaceGradient:
        'linear-gradient(92deg, rgba(56, 189, 248, 0.34) 0%, rgba(59, 130, 246, 0.16) 14%, rgba(18, 28, 56, 0.72) 34%, rgba(19, 29, 58, 0.64) 76%, rgba(44, 62, 118, 0.56) 100%)',
      leftAura:
        'radial-gradient(ellipse 30% 110% at 0% 50%, rgba(56, 189, 248, 0.46) 0%, rgba(59, 130, 246, 0.18) 52%, transparent 82%)',
      outerShadow:
        '0 18px 40px -12px rgba(2, 6, 23, 0.65), -8px 0 28px -6px rgba(56, 189, 248, 0.28)',
      hoverShadow:
        '0 22px 46px -10px rgba(2, 6, 23, 0.72), -10px 0 36px -4px rgba(56, 189, 248, 0.44)',
      dotColor: '#38BDF8',
      dotGlow: 'rgba(56, 189, 248, 0.85)',
      icon: (
        <svg className="w-4 h-4 text-[#38BDF8] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
        </svg>
      ),
    },
    {
      id: '02',
      num: '2',
      title: 'Unsupervised Learning',
      description: 'Finds hidden patterns and groups in data without predefined labels.',
      example: 'Customer grouping.',
      tag: 'Pattern Discovery',
      // Luminous lavender-purple left-edge glass theme
      borderGradient:
        'linear-gradient(95deg, rgba(216, 180, 254, 0.85) 0%, rgba(168, 85, 247, 0.45) 22%, rgba(148, 163, 184, 0.22) 65%, rgba(167, 139, 250, 0.42) 100%)',
      surfaceGradient:
        'linear-gradient(92deg, rgba(168, 85, 247, 0.34) 0%, rgba(139, 92, 246, 0.18) 14%, rgba(28, 22, 54, 0.74) 34%, rgba(28, 25, 56, 0.66) 76%, rgba(45, 38, 86, 0.62) 100%)',
      leftAura:
        'radial-gradient(ellipse 30% 110% at 0% 50%, rgba(192, 132, 252, 0.46) 0%, rgba(139, 92, 246, 0.18) 52%, transparent 82%)',
      outerShadow:
        '0 18px 40px -12px rgba(2, 6, 23, 0.65), -8px 0 28px -6px rgba(168, 85, 247, 0.28)',
      hoverShadow:
        '0 22px 46px -10px rgba(2, 6, 23, 0.72), -10px 0 36px -4px rgba(168, 85, 247, 0.44)',
      dotColor: '#A78BFA',
      dotGlow: 'rgba(167, 139, 250, 0.85)',
      icon: (
        <svg className="w-4 h-4 text-[#C084FC] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      ),
    },
    {
      id: '03',
      num: '3',
      title: 'Reinforcement Learning',
      description: 'Learns by taking actions and receiving rewards or penalties.',
      example: 'Game-playing AI.',
      tag: 'Reward Feedback',
      // Luminous aqua-mint / emerald left-edge transitioning to deep sapphire-blue right edge
      borderGradient:
        'linear-gradient(95deg, rgba(153, 246, 228, 0.88) 0%, rgba(45, 212, 191, 0.46) 24%, rgba(56, 189, 248, 0.28) 64%, rgba(96, 165, 250, 0.56) 100%)',
      surfaceGradient:
        'linear-gradient(92deg, rgba(45, 212, 191, 0.34) 0%, rgba(20, 184, 166, 0.18) 14%, rgba(16, 36, 48, 0.72) 34%, rgba(19, 34, 58, 0.66) 72%, rgba(37, 74, 146, 0.58) 100%)',
      leftAura:
        'radial-gradient(ellipse 32% 110% at 0% 50%, rgba(45, 212, 191, 0.46) 0%, rgba(16, 185, 129, 0.18) 52%, transparent 82%)',
      outerShadow:
        '0 18px 40px -12px rgba(2, 6, 23, 0.65), -8px 0 28px -6px rgba(45, 212, 191, 0.28)',
      hoverShadow:
        '0 22px 46px -10px rgba(2, 6, 23, 0.72), -10px 0 36px -4px rgba(45, 212, 191, 0.44)',
      dotColor: '#34D399',
      dotGlow: 'rgba(52, 211, 153, 0.85)',
      icon: (
        <svg className="w-4 h-4 text-[#34D399] shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="relative pointer-events-auto w-full h-full overflow-hidden select-none">
      {/* ========================================================
          SILKY FLOWING LIQUID-GLASS LIGHT-WAVE BACKDROP
          Inspired by the reference Glassmorphic Dashboard image
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <svg
          className="w-full h-full"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            {/* Primary upper-right deep royal blue silky ribbon */}
            <linearGradient id="s3WaveMain" x1="35%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f172a" stopOpacity="0" />
              <stop offset="32%" stopColor="#1e3a8a" stopOpacity="0.42" />
              <stop offset="68%" stopColor="#2563eb" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.65" />
            </linearGradient>

            {/* Secondary lower-right sapphire-to-indigo sweeping fold */}
            <linearGradient id="s3WaveFold" x1="20%" y1="90%" x2="100%" y2="35%">
              <stop offset="0%" stopColor="#0b132b" stopOpacity="0" />
              <stop offset="35%" stopColor="#1e1b4b" stopOpacity="0.55" />
              <stop offset="72%" stopColor="#3b82f6" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.62" />
            </linearGradient>

            {/* Luminous top crest highlight along upper ribbon */}
            <linearGradient id="s3WaveCrest" x1="55%" y1="45%" x2="100%" y2="5%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="45%" stopColor="#60a5fa" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.65" />
            </linearGradient>

            {/* Vibrant bottom-right electric violet/magenta ribbon edge */}
            <linearGradient id="s3WaveVioletEdge" x1="55%" y1="98%" x2="100%" y2="74%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
              <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.65" />
              <stop offset="82%" stopColor="#c084fc" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#e879f9" stopOpacity="0.95" />
            </linearGradient>

            {/* Lower-left dark silk depth wave */}
            <linearGradient id="s3WaveLeft" x1="0%" y1="70%" x2="70%" y2="95%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#1d4ed8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </linearGradient>

            <filter id="s3BlurSoft" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="34" />
            </filter>
            <filter id="s3BlurMed" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
            <filter id="s3BlurLine" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          {/* Soft ambient upper-right royal-blue silk sweep */}
          <path
            d="M 540 900 C 780 650 990 360 1290 190 C 1430 110 1530 55 1620 -20 L 1620 920 Z"
            fill="url(#s3WaveMain)"
            filter="url(#s3BlurSoft)"
            opacity="0.85"
          />

          {/* Sculpted crisp glossy ribbon layer 1 (sweeps across right side) */}
          <path
            d="M 620 920 C 820 700 1010 380 1285 205 C 1430 112 1535 64 1620 18 L 1620 560 C 1460 610 1265 660 1070 765 C 950 830 840 890 740 920 Z"
            fill="url(#s3WaveMain)"
            opacity="0.62"
          />

          {/* Sculpted ribbon fold 2 (lower-right deeper indigo/violet sweep) */}
          <path
            d="M 520 920 C 780 810 1020 710 1275 630 C 1410 588 1525 545 1620 495 L 1620 920 Z"
            fill="url(#s3WaveFold)"
            opacity="0.72"
          />

          {/* Lower-left sweeping dark glass curve */}
          <path
            d="M -20 680 C 220 780 510 770 820 740 C 1020 720 1210 740 1390 920 L -20 920 Z"
            fill="url(#s3WaveLeft)"
            filter="url(#s3BlurMed)"
            opacity="0.68"
          />

          {/* Upper specular light ridge */}
          <path
            d="M 960 400 C 1140 285 1335 165 1610 15"
            stroke="url(#s3WaveCrest)"
            strokeWidth="3.5"
            filter="url(#s3BlurLine)"
            opacity="0.85"
          />

          {/* Secondary subtle curving glass sheen */}
          <path
            d="M 880 790 C 1110 675 1360 585 1615 510"
            stroke="#60a5fa"
            strokeOpacity="0.22"
            strokeWidth="2.5"
            filter="url(#s3BlurLine)"
          />

          {/* Signature bottom-right glowing violet/magenta light streak */}
          <path
            d="M 1080 915 C 1265 845 1445 780 1620 725"
            stroke="url(#s3WaveVioletEdge)"
            strokeWidth="5"
            filter="url(#s3BlurLine)"
            opacity="0.92"
          />
          <path
            d="M 1110 915 C 1280 850 1455 785 1620 730"
            stroke="#e9d5ff"
            strokeOpacity="0.62"
            strokeWidth="1.4"
          />
        </svg>

        {/* Soft luminous cobalt aura on right edge matching reference glow */}
        <div
          className="absolute right-[-6%] top-[16%] w-[38vw] max-w-[540px] h-[54vh] max-h-[520px] rounded-full blur-[120px] opacity-40"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.55) 0%, rgba(99, 102, 241, 0.25) 55%, transparent 76%)',
          }}
        />
      </div>

      {/* ========================================================
          MAIN CONTENT CONTAINER (my-auto prevents top/bottom clipping)
          ======================================================== */}
      <div className="relative z-10 w-full h-full flex flex-col overflow-y-auto overflow-x-hidden scrollbar-none">
        <div className="w-full max-w-[1540px] mx-auto my-auto px-[clamp(18px,min(4.8vw,6vh),92px)] py-[clamp(8px,1.5vh,20px)] flex flex-col">
          {/* Slide Header */}
          <div
            className="mb-[clamp(12px,2vh,24px)] transition-all duration-700 ease-out"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(-14px)',
            }}
          >
            {/* Header Pills matching reference */}
            <div className="flex flex-wrap items-center gap-2.5 mb-[clamp(8px,1.2vh,14px)]">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-mono tracking-wider text-[#67E8F9] whitespace-nowrap"
                style={{
                  background: 'rgba(13, 30, 62, 0.62)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(56, 189, 248, 0.45)',
                  boxShadow:
                    '0 0 18px rgba(56, 189, 248, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                <span>SLIDE 3 — PAGE 3</span>
              </div>

              <div
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-mono tracking-wide text-slate-200 whitespace-nowrap"
                style={{
                  background: 'rgba(15, 23, 46, 0.56)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                }}
              >
                <svg
                  className="w-3.5 h-3.5 text-slate-300 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="17" rx="2.5" />
                  <path d="M8 2.5v3M16 2.5v3M3 9.5h18" strokeLinecap="round" />
                </svg>
                <span className="text-slate-400">PRESENTER:</span>
                <span className="text-white font-semibold">Shajedul Islam</span>
                <span className="text-slate-400">(263-15-252)</span>
              </div>
            </div>

            {/* Title: "2. Types of" in white + "Machine Learning" in cyan-to-purple gradient */}
            <h1
              className="font-extrabold tracking-tight leading-[1.08] text-white"
              style={{
                fontSize: 'clamp(26px, min(3.5vw, 5vh), 54px)',
              }}
            >
              <span>2. Types of </span>
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#C084FC] bg-clip-text text-transparent">
                Machine Learning
              </span>
            </h1>

            <p
              className="text-slate-200/90 max-w-3xl mt-[clamp(4px,0.8vh,10px)] font-normal leading-relaxed"
              style={{
                fontSize: 'clamp(12px, min(1.1vw, 1.75vh), 17px)',
              }}
            >
              Machine Learning has three main learning approaches, each using a different method to learn from data or experience.
            </p>
          </div>

          {/* 60/40 Split Layout: Left 3 Luminous-Edge Glass Cards + Right Animated Robot GIF */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(16px,2.2vw,32px)] items-center">
            {/* Left Side (7 cols ~58%): Three Reference-Inspired Luminous-Edge Glass Cards */}
            <div
              className="lg:col-span-7 flex flex-col gap-[clamp(10px,1.7vh,20px)] transition-all duration-700 delay-100"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(18px)',
              }}
            >
              {learningTypes.map((item) => {
                const isHovered = hoveredCard === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredCard(item.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="relative rounded-[22px] p-[1.25px] transition-all duration-300"
                    style={{
                      background: item.borderGradient,
                      boxShadow: isHovered ? item.hoverShadow : item.outerShadow,
                      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                    }}
                  >
                    {/* Inner Frosted Translucent Glass Panel */}
                    <div
                      className="relative rounded-[20.75px] overflow-hidden px-[clamp(16px,1.8vw,26px)] py-[clamp(12px,1.65vh,20px)]"
                      style={{
                        background: item.surfaceGradient,
                        backdropFilter: 'blur(26px) saturate(150%)',
                        WebkitBackdropFilter: 'blur(26px) saturate(150%)',
                      }}
                    >
                      {/* Signature Left-Edge Soft Luminous Wash */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: item.leftAura }}
                        aria-hidden="true"
                      />

                      {/* Subtle top specular glass sheen */}
                      <div
                        className="absolute top-0 left-4 right-8 h-[1px] bg-gradient-to-r from-white/55 via-white/20 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />

                      {/* Card Layout: Left Number Medallion + Vertical Hairline Divider + Right Content */}
                      <div className="relative z-10 flex items-center gap-[clamp(12px,1.5vw,22px)]">
                        {/* Frosted Circular Number Badge */}
                        <div className="flex items-center gap-[clamp(12px,1.5vw,22px)] shrink-0">
                          <div
                            className="flex items-center justify-center rounded-full font-bold text-white shrink-0"
                            style={{
                              width: 'clamp(36px, 4.6vh, 46px)',
                              height: 'clamp(36px, 4.6vh, 46px)',
                              fontSize: 'clamp(14px, 1.85vh, 18px)',
                              background:
                                'linear-gradient(145deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.06) 100%)',
                              border: '1px solid rgba(255, 255, 255, 0.24)',
                              boxShadow:
                                'inset 0 1px 1px rgba(255, 255, 255, 0.35), 0 4px 12px rgba(0, 0, 0, 0.22)',
                            }}
                          >
                            {item.num}
                          </div>

                          {/* Subtle Vertical Divider matching reference */}
                          <div
                            className="w-[1px] self-stretch min-h-[58px] bg-gradient-to-b from-transparent via-white/28 to-transparent shrink-0"
                            aria-hidden="true"
                          />
                        </div>

                        {/* Card Text, Tag Pill & Example Pill */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-3 mb-1">
                            <h2
                              className="font-bold text-white tracking-tight leading-snug"
                              style={{ fontSize: 'clamp(15px, min(1.4vw, 2.25vh), 22px)' }}
                            >
                              {item.title}
                            </h2>

                            <span
                              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium text-slate-100 whitespace-nowrap shrink-0"
                              style={{
                                background: 'rgba(15, 23, 46, 0.45)',
                                border: '1px solid rgba(255, 255, 255, 0.16)',
                                boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                              }}
                            >
                              {item.icon}
                              <span>{item.tag}</span>
                            </span>
                          </div>

                          <p
                            className="text-slate-200/90 leading-snug font-normal mb-[clamp(7px,1.1vh,11px)]"
                            style={{ fontSize: 'clamp(12px, min(1vw, 1.65vh), 15px)' }}
                          >
                            {item.description}
                          </p>

                          {/* Example Pill */}
                          <div
                            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-mono"
                            style={{
                              fontSize: 'clamp(11px, min(0.88vw, 1.45vh), 13.5px)',
                              background: 'rgba(10, 18, 38, 0.56)',
                              border: '1px solid rgba(255, 255, 255, 0.12)',
                              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08)',
                            }}
                          >
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{
                                backgroundColor: item.dotColor,
                                boxShadow: `0 0 8px ${item.dotGlow}`,
                              }}
                            />
                            <span className="font-semibold text-white">Example:</span>
                            <span className="text-slate-200">{item.example}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Side (5 cols ~42%): Animated Robots Teacher GIF floating cleanly over silky wave backdrop */}
            <div
              className="lg:col-span-5 flex items-center justify-center transition-all duration-700 delay-200"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? 'translateY(0)' : 'translateY(18px)',
              }}
            >
              <img
                src={SLIDE3_ROBOT_GIF_URL}
                alt="Animated Machine Learning Robots Teacher — Types of Machine Learning"
                loading="eager"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-w-[580px] object-contain select-none pointer-events-none"
                style={{
                  maxHeight: 'clamp(320px, 58vh, 540px)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
