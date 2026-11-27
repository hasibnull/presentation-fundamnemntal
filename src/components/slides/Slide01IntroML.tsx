import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

const BRAIN_ICON_URL =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795343083/brain-icon_ldgzeo.png';
const CAT_IMAGE_URL =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795343112/cat_h4x0pr.png';
const DOG_IMAGE_URL =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795343114/dog_e57t6v.png';
const ROBOT_IMAGE_URL =
  'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795344467/robot-reading-recreate_nkhc4j.gif';

interface Slide01IntroMLProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

// Network constellation nodes concentrated behind the right-side illustration
const NETWORK_NODES = [
  { x: 960, y: 120, r: 2.6 },
  { x: 1090, y: 85, r: 2.2 },
  { x: 1230, y: 140, r: 3.0 },
  { x: 1380, y: 95, r: 2.4 },
  { x: 1510, y: 165, r: 2.8 },
  { x: 1020, y: 255, r: 2.8 },
  { x: 1170, y: 230, r: 2.4 },
  { x: 1315, y: 265, r: 2.6 },
  { x: 1475, y: 295, r: 2.4 },
  { x: 940, y: 390, r: 2.2 },
  { x: 1075, y: 420, r: 2.6 },
  { x: 1490, y: 450, r: 2.8 },
  { x: 990, y: 560, r: 2.4 },
  { x: 1135, y: 615, r: 2.6 },
  { x: 1295, y: 650, r: 3.0 },
  { x: 1465, y: 620, r: 2.6 },
  { x: 1555, y: 545, r: 2.2 },
  { x: 1030, y: 745, r: 2.4 },
  { x: 1215, y: 785, r: 2.8 },
  { x: 1405, y: 760, r: 2.6 },
  { x: 1545, y: 720, r: 2.4 },
  { x: 870, y: 200, r: 2.0 },
  { x: 855, y: 670, r: 2.2 },
];

const NETWORK_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [1, 6], [2, 6], [2, 7], [3, 7], [3, 8], [4, 8],
  [5, 6], [6, 7], [7, 8], [5, 9], [5, 10], [8, 11],
  [9, 10], [9, 12], [10, 12], [10, 13], [11, 15], [11, 16],
  [12, 13], [13, 14], [14, 15], [15, 16],
  [12, 17], [13, 17], [13, 18], [14, 18], [14, 19], [15, 19], [15, 20], [16, 20],
  [17, 18], [18, 19], [19, 20],
  [21, 0], [21, 5], [22, 12], [22, 17],
];

const GreenCheckBadge: React.FC = () => (
  <span
    className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#22C55E] text-[#052e16] shadow-[0_0_8px_rgba(34,197,94,0.75)] shrink-0"
    aria-hidden="true"
  >
    <svg className="w-2.5 h-2.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5L6.5 11.5L12.5 4.8" />
    </svg>
  </span>
);

export const Slide01IntroML: React.FC<Slide01IntroMLProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  useEffect(() => {
    [BRAIN_ICON_URL, CAT_IMAGE_URL, DOG_IMAGE_URL, ROBOT_IMAGE_URL].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const steps = [
    {
      num: '01',
      title: 'Collect Data',
      desc: 'Gather raw examples (e.g. cat/dog images)',
      accent: '#22D3EE',
      icon: (
        <svg className="w-5 h-5 xl:w-6 xl:h-6 text-[#22D3EE]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7a2 2 0 0 1 2-2h4.2l1.8 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
          <circle cx="9" cy="12" r="1.25" />
          <path d="M21 15l-4.2-4.2a1.2 1.2 0 0 0-1.7 0L10 16l-2.1-2.1a1.2 1.2 0 0 0-1.7 0L3.5 16.5" />
        </svg>
      ),
    },
    {
      num: '02',
      title: 'Train Algorithm',
      desc: 'Feed data to pattern-finding algorithm',
      accent: '#A855F7',
      icon: (
        <svg className="w-5 h-5 xl:w-6 xl:h-6 text-[#A855F7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="14" height="12" rx="2" />
          <path d="M7 8h4M7 11.5h3" />
          <circle cx="17.5" cy="16.5" r="2.2" />
          <path d="M17.5 12.8v1.2M17.5 19v1.2M13.8 16.5H15M20 16.5h1.2M14.9 13.9l.85.85M19.25 18.25l.85.85M20.1 13.9l-.85.85M15.75 18.25l-.85.85" />
        </svg>
      ),
    },
    {
      num: '03',
      title: 'Learned Model',
      desc: 'Extract rules & feature weights automatically',
      accent: '#3B82F6',
      icon: (
        <svg className="w-5 h-5 xl:w-6 xl:h-6 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="5" cy="7" r="2" />
          <circle cx="5" cy="17" r="2" />
          <circle cx="12" cy="5.5" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="12" cy="18.5" r="2" />
          <circle cx="19" cy="12" r="2.2" />
          <path d="M7 7l3-1M7 7l3 4.5M7 17l3-4.5M7 17l3 1M14 6.2l3.2 4.3M14 12h2.8M14 17.8l3.2-4.3" />
        </svg>
      ),
    },
    {
      num: '04',
      title: 'Make Predictions',
      desc: 'Classify new unseen input accurately',
      accent: '#22C55E',
      icon: (
        <svg className="w-5 h-5 xl:w-6 xl:h-6 text-[#22C55E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z" />
          <path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7.5" />
          <path d="M16 5h2a2 2 0 0 1 2 2v5" />
          <path d="M8 10h5M8 13.5h3.5" />
          <circle cx="17.5" cy="17.5" r="3.5" />
          <path d="M16 17.5l1 1 2.1-2.2" />
        </svg>
      ),
    },
  ];

  return (
    <div className="relative pointer-events-auto w-full h-full overflow-hidden select-none">
      {/* ========================================================
          SUBTLE FUTURISTIC NETWORK-NODES CONSTELLATION BACKDROP
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <svg
          className="w-full h-full opacity-55"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="mlNetLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.25" />
            </linearGradient>
            <filter id="mlNodeGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {NETWORK_EDGES.map(([a, b], i) => (
            <line
              key={i}
              x1={NETWORK_NODES[a].x}
              y1={NETWORK_NODES[a].y}
              x2={NETWORK_NODES[b].x}
              y2={NETWORK_NODES[b].y}
              stroke="url(#mlNetLineGrad)"
              strokeWidth="1.1"
            />
          ))}

          {NETWORK_NODES.map((node, i) => (
            <g key={i} filter="url(#mlNodeGlow)">
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r}
                fill={i % 3 === 0 ? '#22D3EE' : i % 3 === 1 ? '#60A5FA' : '#C084FC'}
                opacity="0.72"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* ========================================================
          MAIN 16:9 CONTENT CONTAINER (my-auto prevents top clipping!)
          ======================================================== */}
      <div className="relative z-10 w-full h-full flex flex-col overflow-y-auto overflow-x-hidden scrollbar-none">
        <div className="w-full max-w-[1640px] mx-auto my-auto px-[clamp(18px,min(4.2vw,5.5vh),88px)] py-[clamp(8px,1.4vh,20px)] flex flex-col">
        {/* SLIDE HEADER: Pills + Large Gradient Title + Subtitle */}
        <div
          className="mb-[clamp(8px,1.5vh,18px)] transition-all duration-700 ease-out shrink-0"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(-12px)',
          }}
        >
          <div className="flex flex-wrap items-center gap-2 mb-[clamp(4px,0.8vh,10px)]">
            <div
              className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[10.5px] sm:text-[11.5px] font-mono tracking-wider text-[#67E8F9] whitespace-nowrap"
              style={{
                background: 'rgba(11, 26, 48, 0.72)',
                border: '1px solid rgba(34, 211, 238, 0.5)',
                boxShadow: '0 0 14px rgba(34, 211, 238, 0.2), inset 0 1px 0 rgba(255,255,255,0.12)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
              <span>SLIDE 1 — PAGE 1</span>
            </div>

            <div
              className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10.5px] sm:text-[11.5px] font-mono tracking-wider text-slate-300 whitespace-nowrap"
              style={{
                background: 'rgba(15, 25, 45, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
              }}
            >
              <span className="text-slate-400">PRESENTER:</span>
              <span className="text-white font-semibold">Sayeed Tasneem Ahmad</span>
              <span className="text-slate-400">(263-15-203)</span>
            </div>
          </div>

          <div className="relative inline-block">
            <h1
              className="font-extrabold tracking-tight leading-[1.06] text-white"
              style={{
                fontSize: 'clamp(22px, min(3vw, 4.3vh), 46px)',
              }}
            >
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#67E8F9] to-[#3B82F6] bg-clip-text text-transparent">
                1. Introduction to Machine Learning
              </span>
            </h1>
            <div className="w-full max-w-[640px] h-[2px] mt-0.5 bg-gradient-to-r from-[#22D3EE]/70 via-[#3B82F6]/60 to-transparent rounded-full shadow-[0_0_12px_rgba(34,211,238,0.45)]" />
          </div>

          <p
            className="text-slate-300 max-w-3xl mt-1 font-normal leading-snug"
            style={{
              fontSize: 'clamp(11px, min(1vw, 1.65vh), 14.5px)',
            }}
          >
            How computers learn patterns from data to make predictions and decisions without explicit programming.
          </p>
        </div>

        {/* TWO-COLUMN 16:9 SPLIT: Left Educational Glass Stack (~57%) + Right Robot Illustration (~43%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(14px,2vw,28px)] items-center">
          {/* ====================================================
              LEFT COLUMN: 3 FUTURISTIC GLASSMORPHISM CARDS
              ==================================================== */}
          <div
            className="lg:col-span-7 flex flex-col gap-[clamp(8px,1.35vh,16px)] transition-all duration-700 delay-100"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(14px)',
            }}
          >
            {/* --------------------------------------------------
                CARD 01: What is Machine Learning? + Brain Icon Top-Right
                -------------------------------------------------- */}
            <div
              className="relative rounded-[16px] px-4 sm:px-5 py-[clamp(9px,1.35vh,16px)] overflow-hidden transition-all duration-300"
              style={{
                background:
                  'linear-gradient(145deg, rgba(16, 29, 54, 0.78) 0%, rgba(11, 18, 34, 0.84) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(56, 189, 248, 0.36)',
                boxShadow:
                  '0 10px 28px rgba(0, 0, 0, 0.42), 0 0 20px rgba(34, 211, 238, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
              }}
            >
              <div className="absolute top-2.5 bottom-2.5 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#22D3EE] via-[#38BDF8] to-[#3B82F6] shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
              <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-[#22D3EE]/60 via-white/30 to-[#22D3EE]/50 pointer-events-none" />

              <div className="flex items-start justify-between gap-3.5 pl-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md font-mono text-[10.5px] font-semibold text-[#67E8F9] tabular-nums"
                      style={{
                        background: 'rgba(34, 211, 238, 0.12)',
                        border: '1px solid rgba(34, 211, 238, 0.42)',
                      }}
                    >
                      01
                    </span>
                    <h2
                      className="font-bold text-white tracking-tight"
                      style={{ fontSize: 'clamp(13px, min(1.1vw, 1.85vh), 16px)' }}
                    >
                      What is Machine Learning?
                    </h2>
                  </div>

                  <p
                    className="text-slate-200 leading-[1.45] font-normal"
                    style={{ fontSize: 'clamp(11.5px, min(0.95vw, 1.62vh), 14px)' }}
                  >
                    <strong className="text-[#22D3EE] font-semibold">Machine Learning (ML)</strong> is a branch of{' '}
                    <strong className="text-[#22D3EE] font-semibold">Artificial Intelligence (AI)</strong> that enables computers to learn patterns from data and make predictions or decisions without requiring explicit programming for every individual task.
                  </p>
                </div>

                {/* Brain Icon (transparent PNG, top-right corner of Card 01) */}
                <img
                  src={BRAIN_ICON_URL}
                  alt="Neural Network Brain"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="object-contain shrink-0 select-none pointer-events-none drop-shadow-[0_0_12px_rgba(34,211,238,0.55)]"
                  style={{
                    width: 'clamp(34px, 4.6vh, 48px)',
                    height: 'clamp(34px, 4.6vh, 48px)',
                  }}
                />
              </div>
            </div>

            {/* --------------------------------------------------
                CARD 02: How Does ML Work in Simple Terms?
                4 Steps with Glowing Connecting Line + Visual Flow Bar
                -------------------------------------------------- */}
            <div
              className="relative rounded-[16px] px-4 sm:px-5 py-[clamp(9px,1.35vh,16px)] overflow-hidden transition-all duration-300"
              style={{
                background:
                  'linear-gradient(145deg, rgba(16, 29, 54, 0.78) 0%, rgba(11, 18, 34, 0.84) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(96, 165, 250, 0.28)',
                boxShadow:
                  '0 10px 28px rgba(0, 0, 0, 0.42), 0 0 18px rgba(59, 130, 246, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
              }}
            >
              <div className="absolute top-2.5 bottom-2.5 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#38BDF8] via-[#3B82F6] to-[#A855F7] shadow-[0_0_10px_rgba(59,130,246,0.7)]" />

              <div className="pl-2">
                {/* Card 02 Header Row */}
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md font-mono text-[10.5px] font-semibold text-[#93C5FD] tabular-nums"
                      style={{
                        background: 'rgba(59, 130, 246, 0.14)',
                        border: '1px solid rgba(59, 130, 246, 0.42)',
                      }}
                    >
                      02
                    </span>
                    <h2
                      className="font-bold text-white tracking-tight"
                      style={{ fontSize: 'clamp(13px, min(1.1vw, 1.85vh), 16px)' }}
                    >
                      How Does ML Work in Simple Terms?
                    </h2>
                  </div>

                  <span
                    className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-mono text-[#7DD3FC] whitespace-nowrap"
                    style={{
                      background: 'rgba(34, 211, 238, 0.09)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                    }}
                  >
                    Learning from Examples
                  </span>
                </div>

                <p
                  className="text-slate-200 leading-snug mb-[clamp(7px,1.2vh,13px)]"
                  style={{ fontSize: 'clamp(11.5px, min(0.95vw, 1.6vh), 13.8px)' }}
                >
                  Machine Learning works by{' '}
                  <strong className="text-[#22D3EE] font-semibold">learning from examples</strong> instead of relying only on manually written rules.
                </p>

                {/* 4 Steps Row with Curved Neon Connecting Pipes */}
                <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5 xl:gap-3 mb-[clamp(7px,1.2vh,13px)]">
                  {steps.map((step, idx) => {
                    const isActive = activeStep === idx;
                    return (
                      <div
                        key={step.num}
                        onMouseEnter={() => setActiveStep(idx)}
                        onMouseLeave={() => setActiveStep(null)}
                        className="relative flex flex-col transition-transform duration-200"
                        style={{
                          transform: isActive ? 'translateY(-2px)' : 'translateY(0)',
                        }}
                      >
                        {/* Top Icon + Number Badge + Curved Connector to Next Step */}
                        <div className="relative flex items-center gap-1.5 mb-1.5">
                          <span
                            className="inline-flex items-center justify-center px-1.5 py-0.5 rounded font-mono text-[9.5px] font-semibold tabular-nums"
                            style={{
                              color: step.accent,
                              background: 'rgba(15, 23, 42, 0.78)',
                              border: `1px solid ${step.accent}55`,
                            }}
                          >
                            {step.num}
                          </span>
                          <div
                            className="flex items-center justify-center w-6 h-6 xl:w-7 xl:h-7 rounded-lg shrink-0"
                            style={{
                              filter: `drop-shadow(0 0 7px ${step.accent}66)`,
                            }}
                          >
                            {step.icon}
                          </div>

                          {idx < 3 && (
                            <svg
                              className="hidden sm:block flex-1 h-6 -mr-2 overflow-visible pointer-events-none"
                              viewBox="0 0 64 26"
                              fill="none"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                            >
                              <defs>
                                <linearGradient id={`pipeGrad-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor={step.accent} />
                                  <stop offset="100%" stopColor={steps[idx + 1].accent} />
                                </linearGradient>
                              </defs>
                              <path
                                d="M 2 9 L 24 9 C 31 9 31 22 38 22 C 45 22 45 9 52 9 L 62 9"
                                stroke={`url(#pipeGrad-${idx})`}
                                strokeWidth="2"
                                strokeLinecap="round"
                                style={{
                                  filter: `drop-shadow(0 0 4px ${step.accent}88)`,
                                }}
                              />
                            </svg>
                          )}
                        </div>

                        <h3
                          className="font-bold text-white leading-tight mb-0.5"
                          style={{ fontSize: 'clamp(11px, min(0.92vw, 1.55vh), 13.5px)' }}
                        >
                          {step.title}
                        </h3>
                        <p
                          className="text-slate-400 leading-tight"
                          style={{ fontSize: 'clamp(9.5px, min(0.76vw, 1.3vh), 11.5px)' }}
                        >
                          {step.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Visual Flow Summary Bar */}
                <div
                  className="px-3 py-[clamp(5px,0.85vh,9px)] rounded-xl font-mono flex flex-wrap items-center justify-between gap-2"
                  style={{
                    fontSize: 'clamp(10.5px, min(0.85vw, 1.45vh), 12.5px)',
                    background: 'rgba(7, 14, 28, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <span className="font-semibold text-white">Visual Flow:</span>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[#22D3EE] font-medium">Data</span>
                    <span className="text-slate-500">→</span>
                    <span className="text-[#60A5FA] font-medium">Training</span>
                    <span className="text-slate-500">→</span>
                    <span className="text-[#93C5FD] font-medium">Learned Model</span>
                    <span className="text-slate-500">→</span>
                    <span className="text-[#22C55E] font-semibold">Prediction</span>
                  </div>
                </div>
              </div>
            </div>

            {/* --------------------------------------------------
                CARD 03 (EXAMPLE): ML Learning from Cat & Dog Images
                3 Panels: Training Data | Model Learns | Prediction
                -------------------------------------------------- */}
            <div
              className="relative rounded-[16px] px-4 sm:px-5 py-[clamp(8px,1.25vh,14px)] overflow-hidden transition-all duration-300"
              style={{
                background:
                  'linear-gradient(145deg, rgba(16, 29, 54, 0.78) 0%, rgba(11, 18, 34, 0.84) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(56, 189, 248, 0.24)',
                boxShadow:
                  '0 10px 28px rgba(0, 0, 0, 0.42), 0 0 18px rgba(34, 197, 94, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
              }}
            >
              <div className="absolute top-2.5 bottom-2.5 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-[#22D3EE] via-[#10B981] to-[#22C55E] shadow-[0_0_10px_rgba(34,197,94,0.7)]" />

              <div className="pl-2">
                {/* Example Header */}
                <div className="flex items-center justify-between gap-2 mb-[clamp(6px,1vh,10px)]">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded-md font-mono text-[9.5px] font-bold tracking-wider text-slate-200"
                      style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                      }}
                    >
                      EXAMPLE
                    </span>
                    <h3
                      className="font-bold text-white tracking-tight"
                      style={{ fontSize: 'clamp(12px, min(1vw, 1.7vh), 14.5px)' }}
                    >
                      ML Learning from Cat & Dog Images
                    </h3>
                  </div>
                  <span className="text-[10.5px] text-slate-400 font-mono hidden sm:inline">
                    Image Classifier
                  </span>
                </div>

                {/* 3 Structured Sub-Panels */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-stretch text-center">
                  {/* Panel 1: 1. TRAINING DATA (Cat + Dog transparent PNGs with green checks) */}
                  <div
                    className="rounded-xl p-[clamp(6px,1vh,11px)] flex flex-col items-center justify-between"
                    style={{
                      background: 'rgba(8, 16, 32, 0.68)',
                      border: '1px solid rgba(56, 189, 248, 0.18)',
                    }}
                  >
                    <span className="text-[9.5px] font-mono font-semibold tracking-wider text-[#22D3EE] mb-1">
                      1. TRAINING DATA
                    </span>

                    <div className="flex items-end justify-center gap-3 my-0.5">
                      <div className="flex flex-col items-center">
                        <img
                          src={CAT_IMAGE_URL}
                          alt="Cat training example"
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="object-contain select-none drop-shadow-[0_4px_10px_rgba(34,211,238,0.22)]"
                          style={{
                            width: 'clamp(36px, 5.2vh, 50px)',
                            height: 'clamp(38px, 5.5vh, 54px)',
                          }}
                        />
                        <div className="flex items-center gap-1 -mt-1.5 relative z-10">
                          <span
                            className="px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold text-white leading-none"
                            style={{
                              background: 'rgba(14, 48, 72, 0.88)',
                              border: '1px solid rgba(34, 211, 238, 0.55)',
                            }}
                          >
                            Cat
                          </span>
                          <GreenCheckBadge />
                        </div>
                      </div>

                      <div className="flex flex-col items-center">
                        <img
                          src={DOG_IMAGE_URL}
                          alt="Dog training example"
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="object-contain select-none drop-shadow-[0_4px_10px_rgba(245,158,11,0.22)]"
                          style={{
                            width: 'clamp(36px, 5.2vh, 50px)',
                            height: 'clamp(38px, 5.5vh, 54px)',
                          }}
                        />
                        <div className="flex items-center gap-1 -mt-1.5 relative z-10">
                          <span
                            className="px-1.5 py-0.5 rounded-full text-[9.5px] font-semibold text-white leading-none"
                            style={{
                              background: 'rgba(66, 40, 12, 0.88)',
                              border: '1px solid rgba(245, 158, 11, 0.6)',
                            }}
                          >
                            Dog
                          </span>
                          <GreenCheckBadge />
                        </div>
                      </div>
                    </div>

                    <span className="text-[10.5px] text-slate-300 mt-1">Labeled Examples</span>
                  </div>

                  {/* Panel 2: 2. MODEL LEARNS (Brain PNG + glowing neural circuit traces) */}
                  <div
                    className="rounded-xl p-[clamp(6px,1vh,11px)] flex flex-col items-center justify-between relative overflow-hidden"
                    style={{
                      background: 'rgba(8, 16, 32, 0.68)',
                      border: '1px solid rgba(59, 130, 246, 0.2)',
                    }}
                  >
                    <span className="text-[9.5px] font-mono font-semibold tracking-wider text-[#60A5FA] mb-1">
                      2. MODEL LEARNS
                    </span>

                    <div
                      className="relative w-full flex items-center justify-center my-0.5"
                      style={{ height: 'clamp(42px, 6.2vh, 60px)' }}
                    >
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        viewBox="0 0 180 64"
                        fill="none"
                        preserveAspectRatio="xMidYMid meet"
                        aria-hidden="true"
                      >
                        <path d="M12 16 H42 L56 26 H68" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="1.2" />
                        <path d="M8 32 H66" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.2" />
                        <path d="M16 48 H44 L56 38 H68" stroke="#A855F7" strokeOpacity="0.6" strokeWidth="1.2" />
                        <circle cx="12" cy="16" r="2" fill="#22D3EE" />
                        <circle cx="8" cy="32" r="2" fill="#3B82F6" />
                        <circle cx="16" cy="48" r="2" fill="#A855F7" />

                        <path d="M168 16 H138 L124 26 H112" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="1.2" />
                        <path d="M172 32 H114" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.2" />
                        <path d="M164 48 H136 L124 38 H112" stroke="#A855F7" strokeOpacity="0.6" strokeWidth="1.2" />
                        <circle cx="168" cy="16" r="2" fill="#22D3EE" />
                        <circle cx="172" cy="32" r="2" fill="#3B82F6" />
                        <circle cx="164" cy="48" r="2" fill="#A855F7" />
                      </svg>

                      <img
                        src={BRAIN_ICON_URL}
                        alt="Model learns patterns"
                        loading="eager"
                        referrerPolicy="no-referrer"
                        className="relative z-10 object-contain select-none drop-shadow-[0_0_14px_rgba(59,130,246,0.65)]"
                        style={{
                          width: 'clamp(38px, 5.4vh, 52px)',
                          height: 'clamp(38px, 5.4vh, 52px)',
                        }}
                      />
                    </div>

                    <span className="text-[10.5px] text-slate-300 mt-1">Extracts Patterns</span>
                  </div>

                  {/* Panel 3: 3. PREDICTION (Cat PNG in target corner-bracket frame + Cat (98%) badge) */}
                  <div
                    className="rounded-xl p-[clamp(6px,1vh,11px)] flex flex-col items-center justify-between"
                    style={{
                      background: 'rgba(8, 16, 32, 0.68)',
                      border: '1px solid rgba(34, 197, 94, 0.28)',
                    }}
                  >
                    <span className="text-[9.5px] font-mono font-semibold tracking-wider text-[#22C55E] mb-1">
                      3. PREDICTION
                    </span>

                    <div
                      className="flex items-center justify-center gap-2 my-0.5"
                      style={{ height: 'clamp(42px, 6.2vh, 60px)' }}
                    >
                      <div className="relative p-1 flex items-center justify-center">
                        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#22D3EE] rounded-tl-[2px]" />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#22C55E] rounded-tr-[2px]" />
                        <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#22D3EE] rounded-bl-[2px]" />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#22C55E] rounded-br-[2px]" />

                        <img
                          src={CAT_IMAGE_URL}
                          alt="Unseen cat image prediction"
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="object-contain select-none drop-shadow-[0_4px_10px_rgba(34,197,94,0.28)]"
                          style={{
                            width: 'clamp(34px, 4.8vh, 46px)',
                            height: 'clamp(36px, 5.2vh, 50px)',
                          }}
                        />
                      </div>

                      <span
                        className="px-2 py-0.5 rounded-lg font-mono text-[10.5px] font-bold text-[#86EFAC] whitespace-nowrap"
                        style={{
                          background: 'rgba(20, 83, 45, 0.45)',
                          border: '1px solid rgba(34, 197, 94, 0.55)',
                          boxShadow: '0 0 12px rgba(34, 197, 94, 0.22)',
                        }}
                      >
                        Cat (98%)
                      </span>
                    </div>

                    <span className="text-[10.5px] text-slate-300 mt-1">Unseen Image</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ====================================================
              RIGHT COLUMN: LARGE TRANSPARENT ROBOT READING GIF
              Floats cleanly over the network-nodes dark navy background
              ==================================================== */}
          <div
            className="lg:col-span-5 flex items-center justify-center transition-all duration-700 delay-200"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(14px)',
            }}
          >
            <img
              src={ROBOT_IMAGE_URL}
              alt="Robot reading Machine Learning book surrounded by Supervised, Unsupervised, and Reinforcement Learning visuals"
              loading="eager"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-w-[660px] object-contain select-none pointer-events-none"
              style={{
                maxHeight: 'clamp(320px, 60vh, 560px)',
              }}
            />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};
