import React from 'react';
import { SLIDES_DATA } from '../../data/slidesData';

interface TopBarProps {
  currentSlide: number;
  isIntro?: boolean;
  onSelectSlide: (slideId: number) => void;
  onReturnHome: () => void;
  isPresenterOpen: boolean;
  onTogglePresenter: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenHelp: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentSlide,
  isIntro = false,
  onSelectSlide,
  onReturnHome,
  isPresenterOpen,
  onTogglePresenter,
  isFullscreen,
  onToggleFullscreen,
  onOpenHelp,
}) => {
  return (
    <header className="shrink-0 relative z-40 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] pt-[clamp(12px,min(2vw,3vh),32px)] pb-[clamp(6px,min(1vw,1.5vh),16px)] flex items-center justify-between select-none pointer-events-auto">
      {/* Top-left: 3-dot indicator + MACHINE LEARNING wordmark (clickable to return home) */}
      <button
        onClick={onReturnHome}
        className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none group"
        title="Return to Home (0)"
      >
        {/* Subtle 3 dots */}
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_6px_#60a5fa]" />
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60" />
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600/40" />
        </div>
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-zinc-100 group-hover:text-white transition-colors">
          Machine <span className="text-zinc-400 font-normal">Learning</span>
        </span>
      </button>

      {/* Top-center: 0 0.1 01 02 03 ... 14 numbers */}
      <nav
        className="flex items-center gap-2 sm:gap-3 md:gap-3.5 font-mono text-[11px] tracking-wider max-w-[55vw] overflow-x-auto scrollbar-none px-3.5 py-1 apple-glass-pill rounded-full"
        aria-label="Slide Numbers"
      >
        {/* 0: Return to Home Slide button */}
        <button
          onClick={onReturnHome}
          className="group relative py-1 px-1.5 cursor-pointer transition-colors focus:outline-none shrink-0"
          title="Return to Home Screen (0)"
          aria-label="Return to Home Screen"
        >
          <span
            className={`transition-colors ${
              isIntro ? 'text-white font-medium' : 'text-zinc-500 hover:text-white'
            }`}
          >
            0
          </span>
          {isIntro && (
            <span className="absolute bottom-0.5 left-1 right-1 h-[1.5px] bg-cyan-400 rounded-full shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
          )}
        </button>

        {SLIDES_DATA.map((slide) => {
          const isActive = !isIntro && currentSlide === slide.id;
          return (
            <button
              key={slide.id}
              onClick={() => onSelectSlide(slide.id)}
              className="group relative py-1 px-1.5 cursor-pointer transition-colors focus:outline-none shrink-0"
              title={`Slide ${slide.slideNumber} - ${slide.shortTitle}`}
            >
              <span
                className={`transition-colors ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                {slide.slideNumber}
              </span>
              {isActive && (
                <span className="absolute bottom-0.5 left-1 right-1 h-[1.5px] bg-cyan-400 rounded-full shadow-[0_0_6px_rgba(56,189,248,0.8)]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Top-right: Minimal controls */}
      <div className="flex items-center gap-5 text-[11px] font-mono tracking-wider text-zinc-400">
        <button
          onClick={onOpenHelp}
          className="hover:text-white transition-colors cursor-pointer hidden md:inline"
          title="Keyboard shortcuts (?)"
        >
          [?]
        </button>

        <button
          onClick={onTogglePresenter}
          className={`transition-colors cursor-pointer ${
            isPresenterOpen ? 'text-blue-400 font-semibold' : 'hover:text-white'
          }`}
          title="Toggle Presenter Mode (P)"
        >
          Presenter
        </button>

        <button
          onClick={onToggleFullscreen}
          className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer hidden sm:inline-flex text-zinc-300"
          title="Toggle Fullscreen (F)"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
          </svg>
          <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
        </button>
      </div>
    </header>
  );
};
