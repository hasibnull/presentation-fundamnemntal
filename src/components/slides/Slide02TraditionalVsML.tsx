import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

const ICONS = {
  laptopTraditional:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346494/p2-laptop_hfzqnk.png',
  brainMlPink:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346497/p2-brain-pink_sknybo.png',
  docPencil:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346560/p2-doc-pencil_fss0mz.png',
  neuralNetwork:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346523/p2-neural-network_e5v8if.png',
  inboxDownload:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346589/p2-inbox-download_qtp2st.png',
  databaseAlgorithm:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346658/p2-database-algorithm_oaybdt.png',
  inboxUpload:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346597/p2-inbox-upload_g4o7yj.png',
  cpuChip:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346557/p2-cpu-chip_le9dbp.png',
  target:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346612/p2-target_dqh7qs.png',
  chartGrowth:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346663/p2-chart-growth_u2g1vm.png',
  calculator:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346631/p2-calculator_ewoc03.png',
  envelopeShield:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346687/p2-envelope-shield_b5hin0.png',
  apiChip:
    'https://res.cloudinary.com/dfse8lyl6/image/upload/v1795346690/p2-api-chip_znat83.png',
};

interface Slide02TraditionalVsMLProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

// Top-right neural network node constellation (matching reference image)
const TOP_RIGHT_NODES = [
  { x: 1125, y: 42, r: 2.6, c: '#22D3EE' },
  { x: 1205, y: 12, r: 2.2, c: '#38BDF8' },
  { x: 1285, y: 82, r: 2.8, c: '#60A5FA' },
  { x: 1380, y: 36, r: 2.5, c: '#A855F7' },
  { x: 1500, y: 112, r: 4.5, c: '#67E8F9' },
  { x: 1585, y: 68, r: 2.6, c: '#C084FC' },
  { x: 1368, y: 192, r: 3.4, c: '#38BDF8' },
  { x: 1532, y: 184, r: 2.6, c: '#22D3EE' },
  { x: 1598, y: 206, r: 3.2, c: '#E879F9' },
  { x: 1452, y: 266, r: 3.0, c: '#C084FC' },
  { x: 1530, y: 306, r: 2.6, c: '#38BDF8' },
  { x: 1592, y: 288, r: 2.4, c: '#E879F9' },
  { x: 1315, y: 278, r: 2.2, c: '#60A5FA' },
];

const TOP_RIGHT_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 6], [3, 4], [3, 6],
  [4, 5], [4, 6], [4, 7], [4, 8], [5, 8], [6, 7], [6, 9], [6, 12],
  [7, 8], [7, 9], [7, 10], [8, 10], [8, 11], [9, 10], [10, 11], [9, 12],
];

// Subtle bottom-left network constellation echo
const BOTTOM_LEFT_NODES = [
  { x: 46, y: 632, r: 3.2, c: '#22D3EE' },
  { x: 126, y: 678, r: 2.4, c: '#38BDF8' },
  { x: 24, y: 754, r: 3.0, c: '#E879F9' },
  { x: 112, y: 786, r: 2.4, c: '#A855F7' },
  { x: 218, y: 842, r: 2.6, c: '#60A5FA' },
  { x: 356, y: 816, r: 2.6, c: '#38BDF8' },
  { x: 404, y: 882, r: 3.0, c: '#22D3EE' },
];

const BOTTOM_LEFT_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [4, 5], [4, 6], [5, 6],
];

const COMPARISON_ROWS = [
  {
    id: 'rules',
    leftIcon: ICONS.docPencil,
    leftAlt: 'Document with pencil icon',
    leftText: 'Humans write specific rules.',
    rightIcon: ICONS.neuralNetwork,
    rightAlt: 'Neural network icon',
    rightText: 'Algorithms learn patterns from data.',
  },
  {
    id: 'inputs',
    leftIcon: ICONS.inboxDownload,
    leftAlt: 'Download into inbox icon',
    leftText: 'Data & Rules',
    rightIcon: ICONS.databaseAlgorithm,
    rightAlt: 'Database and algorithm chip icon',
    rightText: 'Data & ML Algorithm',
  },
  {
    id: 'outputs',
    leftIcon: ICONS.inboxUpload,
    leftAlt: 'Upload from inbox icon',
    leftText: 'Output & Result',
    rightIcon: ICONS.cpuChip,
    rightAlt: 'CPU chip icon',
    rightText: 'Output: Trained Model',
  },
  {
    id: 'suitability',
    leftIcon: ICONS.target,
    leftAlt: 'Target with arrow icon',
    leftText: 'Best for clearly defined logic.',
    rightIcon: ICONS.chartGrowth,
    rightAlt: 'Rising growth chart icon',
    rightText: 'Useful for complex patterns and predictions.',
  },
  {
    id: 'examples',
    leftIcon: ICONS.calculator,
    leftAlt: 'Calculator icon',
    leftText: 'Math/Logic Calculator',
    rightIcon: ICONS.envelopeShield,
    rightAlt: 'Envelope with shield icon',
    rightText: 'Example: Email spam detection',
  },
];

export const Slide02TraditionalVsML: React.FC<Slide02TraditionalVsMLProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  useEffect(() => {
    Object.values(ICONS).forEach((src) => {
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

  return (
    <div className="relative pointer-events-auto w-full h-full overflow-hidden select-none">
      {/* ========================================================
          GLOWING NEURAL-NETWORK NODE PATTERN (TOP-RIGHT + FAINT BOTTOM-LEFT)
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <svg
          className="w-full h-full opacity-75"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="s2NetGradTR" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.38" />
              <stop offset="52%" stopColor="#818CF8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#E879F9" stopOpacity="0.42" />
            </linearGradient>
            <linearGradient id="s2NetGradBL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.28" />
            </linearGradient>
            <filter id="s2NodeGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle dashed geometric network arcs in top-right */}
          <line x1="1150" y1="0" x2="1600" y2="260" stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="4 6" />
          <line x1="1260" y1="0" x2="1600" y2="190" stroke="#C084FC" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="1120" y1="210" x2="1600" y2="40" stroke="#22D3EE" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 6" />

          {TOP_RIGHT_EDGES.map(([a, b], i) => (
            <line
              key={`tr-e-${i}`}
              x1={TOP_RIGHT_NODES[a].x}
              y1={TOP_RIGHT_NODES[a].y}
              x2={TOP_RIGHT_NODES[b].x}
              y2={TOP_RIGHT_NODES[b].y}
              stroke="url(#s2NetGradTR)"
              strokeWidth="1.15"
            />
          ))}
          {TOP_RIGHT_NODES.map((n, i) => (
            <g key={`tr-n-${i}`} filter="url(#s2NodeGlow)">
              <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} opacity="0.88" />
            </g>
          ))}

          {BOTTOM_LEFT_EDGES.map(([a, b], i) => (
            <line
              key={`bl-e-${i}`}
              x1={BOTTOM_LEFT_NODES[a].x}
              y1={BOTTOM_LEFT_NODES[a].y}
              x2={BOTTOM_LEFT_NODES[b].x}
              y2={BOTTOM_LEFT_NODES[b].y}
              stroke="url(#s2NetGradBL)"
              strokeWidth="1.05"
            />
          ))}
          {BOTTOM_LEFT_NODES.map((n, i) => (
            <g key={`bl-n-${i}`} filter="url(#s2NodeGlow)">
              <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} opacity="0.72" />
            </g>
          ))}
        </svg>
      </div>

      {/* ========================================================
          MAIN CONTENT CONTAINER (my-auto prevents top/bottom clipping)
          ======================================================== */}
      <div className="relative z-10 w-full h-full flex flex-col overflow-y-auto overflow-x-hidden scrollbar-none">
        <div className="w-full max-w-[1540px] mx-auto my-auto px-[clamp(18px,min(4.8vw,6vh),92px)] py-[clamp(6px,1.2vh,18px)] flex flex-col">
          {/* SLIDE HEADER */}
          <div
            className="mb-[clamp(10px,1.8vh,22px)] transition-all duration-700 ease-out shrink-0"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(-12px)',
            }}
          >
            {/* SLIDE 2 — PAGE 2 Pill */}
            <div className="mb-[clamp(6px,1vh,12px)]">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-0.5 rounded-full text-[10.5px] sm:text-[12px] font-mono tracking-wider text-[#7DD3FC] whitespace-nowrap"
                style={{
                  background: 'rgba(13, 28, 52, 0.72)',
                  border: '1px solid rgba(56, 189, 248, 0.55)',
                  boxShadow:
                    '0 0 16px rgba(34, 211, 238, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#22D3EE]" />
                <span>SLIDE 2 — PAGE 2</span>
              </div>
            </div>

            {/* Title: Traditional Programming (white) vs. (grey) Machine Learning (cyan-to-purple gradient) */}
            <h1
              className="font-extrabold tracking-tight leading-[1.08] mb-[clamp(4px,0.8vh,10px)]"
              style={{
                fontSize: 'clamp(24px, min(3.35vw, 4.8vh), 52px)',
              }}
            >
              <span className="text-white">Traditional Programming </span>
              <span className="text-slate-400 font-light">vs. </span>
              <span
                className="bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#C084FC] bg-clip-text text-transparent"
                style={{
                  filter: 'drop-shadow(0 0 16px rgba(56, 189, 248, 0.25))',
                }}
              >
                Machine Learning
              </span>
            </h1>

            {/* Subtitle: 3. Difference Between Traditional Programming and Machine Learning */}
            <div
              className="flex items-center gap-2.5 text-[#67E8F9] font-medium leading-snug"
              style={{
                fontSize: 'clamp(12px, min(1.15vw, 1.85vh), 18px)',
              }}
            >
              <span
                className="inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs font-semibold text-[#67E8F9] shrink-0"
                style={{
                  background: 'rgba(15, 28, 52, 0.75)',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                }}
              >
                3
              </span>
              <span>3. Difference Between Traditional Programming and Machine Learning</span>
            </div>
          </div>

          {/* ========================================================
              MAIN LARGE ROUNDED GLASS CARD WITH SPLIT CYAN / PURPLE GLOW BORDER
              ======================================================== */}
          <div
            className="relative rounded-[24px] p-[1.5px] transition-all duration-700 delay-100"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(16px)',
              background:
                'linear-gradient(90deg, rgba(34, 211, 238, 0.85) 0%, rgba(56, 189, 248, 0.55) 36%, rgba(168, 85, 247, 0.65) 66%, rgba(232, 121, 249, 0.9) 100%)',
              boxShadow:
                '-18px 0 42px -10px rgba(34, 211, 238, 0.28), 18px 0 44px -10px rgba(217, 70, 239, 0.30), 0 24px 54px rgba(0, 0, 0, 0.55)',
            }}
          >
            {/* Outer subtle top rim glow bar (cyan left -> magenta right) */}
            <div
              className="absolute -top-[1px] left-[8%] right-[8%] h-[2px] rounded-full pointer-events-none blur-[2px] opacity-90"
              style={{
                background:
                  'linear-gradient(90deg, #22D3EE 0%, #38BDF8 35%, #A855F7 68%, #E879F9 100%)',
              }}
              aria-hidden="true"
            />

            {/* Inner Frosted Glass Surface */}
            <div
              className="relative rounded-[22.5px] overflow-hidden"
              style={{
                background:
                  'linear-gradient(105deg, rgba(16, 33, 56, 0.84) 0%, rgba(15, 23, 44, 0.88) 48%, rgba(30, 22, 58, 0.84) 100%)',
                backdropFilter: 'blur(26px) saturate(145%)',
                WebkitBackdropFilter: 'blur(26px) saturate(145%)',
              }}
            >
              {/* Soft internal cyan/purple ambient glows inside the card */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse 42% 45% at 15% 18%, rgba(34, 211, 238, 0.14) 0%, transparent 72%), radial-gradient(ellipse 42% 45% at 86% 18%, rgba(217, 70, 239, 0.16) 0%, transparent 72%), radial-gradient(ellipse 35% 32% at 22% 95%, rgba(34, 211, 238, 0.10) 0%, transparent 70%), radial-gradient(ellipse 35% 32% at 78% 95%, rgba(192, 132, 252, 0.12) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />

              {/* --------------------------------------------------
                  COLUMN HEADERS (CYAN-TINTED LEFT | PURPLE-TINTED RIGHT)
                  -------------------------------------------------- */}
              <div className="relative z-10 grid grid-cols-2 border-b border-white/15">
                {/* Left Column Header — Cyan Tint */}
                <div
                  className="relative flex items-center gap-[clamp(10px,1.2vw,18px)] px-[clamp(16px,2.2vw,32px)] py-[clamp(10px,1.55vh,18px)]"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(34, 211, 238, 0.24) 0%, rgba(56, 189, 248, 0.14) 60%, rgba(30, 58, 95, 0.12) 100%)',
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-xl shrink-0 p-1.5"
                    style={{
                      width: 'clamp(42px, 5.4vh, 56px)',
                      height: 'clamp(42px, 5.4vh, 56px)',
                      background: 'rgba(148, 215, 240, 0.16)',
                      border: '1px solid rgba(125, 211, 252, 0.32)',
                      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.16)',
                    }}
                  >
                    <img
                      src={ICONS.laptopTraditional}
                      alt="Traditional Programming laptop icon"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain select-none pointer-events-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2
                      className="font-bold text-white tracking-tight leading-tight"
                      style={{ fontSize: 'clamp(14.5px, min(1.35vw, 2.2vh), 21px)' }}
                    >
                      Traditional Programming
                    </h2>
                    <p
                      className="font-mono text-slate-200/85 leading-snug mt-0.5"
                      style={{ fontSize: 'clamp(10.5px, min(0.86vw, 1.45vh), 13.5px)' }}
                    >
                      Deterministic Rule-Based Logic
                    </p>
                  </div>
                  {/* Subtle vertical divider between headers */}
                  <div className="absolute right-0 top-3 bottom-3 w-[1px] bg-white/20" />
                </div>

                {/* Right Column Header — Purple/Magenta Tint */}
                <div
                  className="relative flex items-center gap-[clamp(10px,1.2vw,18px)] px-[clamp(16px,2.2vw,32px)] py-[clamp(10px,1.55vh,18px)] overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(139, 92, 246, 0.14) 0%, rgba(168, 85, 247, 0.24) 55%, rgba(217, 70, 239, 0.30) 100%)',
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-xl shrink-0 p-1.5"
                    style={{
                      width: 'clamp(42px, 5.4vh, 56px)',
                      height: 'clamp(42px, 5.4vh, 56px)',
                      background: 'rgba(192, 132, 252, 0.16)',
                      border: '1px solid rgba(232, 121, 249, 0.34)',
                      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.16)',
                    }}
                  >
                    <img
                      src={ICONS.brainMlPink}
                      alt="Machine Learning brain icon"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain select-none pointer-events-none"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2
                      className="font-bold text-white tracking-tight leading-tight"
                      style={{ fontSize: 'clamp(14.5px, min(1.35vw, 2.2vh), 21px)' }}
                    >
                      Machine Learning
                    </h2>
                    <p
                      className="font-mono text-[#67E8F9] leading-snug mt-0.5"
                      style={{ fontSize: 'clamp(10.5px, min(0.86vw, 1.45vh), 13.5px)' }}
                    >
                      Data-Driven Pattern Learning
                    </p>
                  </div>
                </div>
              </div>

              {/* --------------------------------------------------
                  5 COMPARISON ROWS (EQUAL HEIGHTS + THIN DIVIDERS)
                  -------------------------------------------------- */}
              <div className="relative z-10 divide-y divide-white/[0.11]">
                {COMPARISON_ROWS.map((row, idx) => {
                  const isHovered = hoveredRow === idx;
                  return (
                    <div
                      key={row.id}
                      onMouseEnter={() => setHoveredRow(idx)}
                      onMouseLeave={() => setHoveredRow(null)}
                      className="grid grid-cols-2 items-center transition-colors duration-200"
                      style={{
                        background: isHovered
                          ? 'linear-gradient(90deg, rgba(34, 211, 238, 0.08) 0%, rgba(255, 255, 255, 0.04) 50%, rgba(217, 70, 239, 0.09) 100%)'
                          : idx % 2 === 1
                            ? 'rgba(255, 255, 255, 0.018)'
                            : 'transparent',
                      }}
                    >
                      {/* Left Cell */}
                      <div className="relative flex items-center gap-[clamp(12px,1.3vw,20px)] px-[clamp(16px,2.2vw,32px)] py-[clamp(8px,1.25vh,15px)] h-full">
                        <img
                          src={row.leftIcon}
                          alt={row.leftAlt}
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="object-contain shrink-0 select-none pointer-events-none"
                          style={{
                            width: 'clamp(34px, 4.7vh, 48px)',
                            height: 'clamp(34px, 4.7vh, 48px)',
                          }}
                        />
                        <span
                          className="text-slate-100 font-medium leading-snug"
                          style={{ fontSize: 'clamp(12.5px, min(1.12vw, 1.85vh), 18px)' }}
                        >
                          {row.leftText}
                        </span>
                        {/* Subtle centered short vertical separator matching reference */}
                        <div className="absolute right-0 top-[26%] bottom-[26%] w-[1px] bg-white/15" />
                      </div>

                      {/* Right Cell */}
                      <div className="flex items-center gap-[clamp(12px,1.3vw,20px)] px-[clamp(16px,2.2vw,32px)] py-[clamp(8px,1.25vh,15px)] h-full">
                        <img
                          src={row.rightIcon}
                          alt={row.rightAlt}
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="object-contain shrink-0 select-none pointer-events-none"
                          style={{
                            width: 'clamp(34px, 4.7vh, 48px)',
                            height: 'clamp(34px, 4.7vh, 48px)',
                          }}
                        />
                        <span
                          className="text-slate-100 font-medium leading-snug"
                          style={{ fontSize: 'clamp(12.5px, min(1.12vw, 1.85vh), 18px)' }}
                        >
                          {row.rightText}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* --------------------------------------------------
                  BOTTOM OF CARD: TWO FLOW PILLS
                  -------------------------------------------------- */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-[clamp(12px,1.6vw,22px)] px-[clamp(16px,2.2vw,30px)] py-[clamp(10px,1.55vh,20px)] border-t border-white/[0.12]">
                {/* Traditional Flow Pill */}
                <div
                  className="rounded-2xl px-[clamp(14px,1.6vw,22px)] py-[clamp(8px,1.2vh,14px)] flex items-center justify-between gap-3 font-mono"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(16, 38, 62, 0.62) 0%, rgba(20, 32, 56, 0.56) 100%)',
                    border: '1px solid rgba(103, 232, 249, 0.34)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 18px rgba(34, 211, 238, 0.08)',
                    fontSize: 'clamp(11px, min(0.92vw, 1.5vh), 14.5px)',
                  }}
                >
                  <span className="text-slate-300 whitespace-nowrap">Traditional Flow:</span>

                  {/* Connecting subtle horizontal arrow */}
                  <div className="hidden sm:flex flex-1 items-center min-w-[32px] mx-1" aria-hidden="true">
                    <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-400/50 to-slate-200/80" />
                    <svg className="w-3 h-3 text-slate-200/85 -ml-1 shrink-0" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6H10M7 3L10 6L7 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  <span className="text-slate-100 font-semibold whitespace-nowrap">
                    Data + Rules → Output
                  </span>
                </div>

                {/* ML Flow Pill with API chip PNG */}
                <div
                  className="rounded-2xl px-[clamp(14px,1.6vw,22px)] py-[clamp(6px,0.9vh,11px)] flex items-center justify-between gap-2.5 font-mono"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(24, 28, 58, 0.62) 0%, rgba(44, 24, 68, 0.58) 100%)',
                    border: '1px solid rgba(192, 132, 252, 0.42)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 20px rgba(192, 132, 252, 0.12)',
                    fontSize: 'clamp(11px, min(0.92vw, 1.5vh), 14.5px)',
                  }}
                >
                  <span className="text-slate-300 whitespace-nowrap">ML Flow:</span>

                  {/* Left cyan line + API chip icon + right magenta arrow */}
                  <div className="flex flex-1 items-center justify-center gap-1.5 min-w-[68px]">
                    <div
                      className="hidden sm:block h-[1.5px] flex-1 bg-gradient-to-r from-[#22D3EE]/35 to-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <img
                      src={ICONS.apiChip}
                      alt="API chip icon"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="object-contain shrink-0 select-none pointer-events-none"
                      style={{
                        width: 'clamp(34px, 4.6vh, 46px)',
                        height: 'clamp(34px, 4.6vh, 46px)',
                      }}
                    />
                    <div className="hidden sm:flex flex-1 items-center" aria-hidden="true">
                      <div className="h-[1.5px] flex-1 bg-gradient-to-r from-[#C084FC] to-[#E879F9]" />
                      <svg className="w-3 h-3 text-[#E879F9] -ml-1 shrink-0" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6H10M7 3L10 6L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  <span className="text-[#22D3EE] font-semibold whitespace-nowrap">
                    Data + Output → Model/Rules
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
