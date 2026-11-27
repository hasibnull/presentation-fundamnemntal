import React, { useState, useEffect } from 'react';
import { SLIDES_DATA } from '../../data/slidesData';

interface PresenterConsoleProps {
  currentSlide: number;
  totalSlides: number;
  onClose: () => void;
  onSelectSlide: (slideId: number) => void;
}

export const PresenterConsole: React.FC<PresenterConsoleProps> = ({
  currentSlide,
  totalSlides,
  onClose,
  onSelectSlide,
}) => {
  const currentIdx = SLIDES_DATA.findIndex((s) => s.id === currentSlide);
  const current = SLIDES_DATA[currentIdx >= 0 ? currentIdx : 0];
  const nextSlide = currentIdx >= 0 && currentIdx < SLIDES_DATA.length - 1 ? SLIDES_DATA[currentIdx + 1] : null;

  // Presentation stopwatch (5 minutes target = 300s)
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const [startSec, endSec] = current.suggestedTimingSeconds;
  const isOverTime = seconds > endSec;
  const isAhead = seconds < startSec;

  return (
    <aside
      aria-label="Presenter Mode Console"
      className="fixed inset-y-0 right-0 z-50 w-full sm:w-[460px] bg-[#070512]/85 border-l border-white/10 backdrop-blur-2xl flex flex-col text-zinc-300 shadow-2xl animate-in slide-in-from-right duration-200 select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-200 font-medium">
            Presenter Notes
          </span>
          <span className="text-[10px] font-mono text-zinc-500">· Audience Hidden</span>
        </div>

        <button
          onClick={onClose}
          className="text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          [Esc]
        </button>
      </div>

      {/* Stopwatch & Pacing Bar */}
      <div className="px-6 py-3.5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3">
          <span className="text-white font-medium tracking-wider tabular-nums text-sm">
            {formatTime(seconds)}
          </span>
          <span className="text-zinc-500">/ 05:00</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={() => setSeconds(0)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Target pacing status */}
      <div className="px-6 py-2 border-b border-white/5 flex items-center justify-between text-[11px] font-mono">
        <span className="text-zinc-400">
          Target: <span className="text-zinc-200">{current.suggestedDuration}</span>
        </span>
        <span
          className={
            isOverTime ? 'text-amber-400' : isAhead ? 'text-blue-400' : 'text-emerald-400'
          }
        >
          {isOverTime ? 'Over Pace' : isAhead ? 'Ahead' : 'On Track'}
        </span>
      </div>

      {/* Main Speaker Notes Area */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 notes-scrollbar">
        <div>
          <div className="text-[11px] font-mono text-cyan-400 mb-1">
            SLIDE {current.slideNumber} / {String(totalSlides).padStart(2, '0')}
          </div>
          <h2 className="text-lg font-medium text-white tracking-tight">
            {current.title}
          </h2>
        </div>

        {/* Verbatim Script */}
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-3">
            Verbatim Spoken Script
          </div>

          <div className="p-4 rounded-2xl apple-glass-subtle text-zinc-200 text-sm leading-relaxed whitespace-pre-line font-normal selection:bg-blue-500/30">
            {current.speakerNotes}
          </div>
        </div>

        {/* Next Slide Preview */}
        {nextSlide ? (
          <div
            onClick={() => onSelectSlide(nextSlide.id)}
            className="p-4 rounded-2xl apple-glass-subtle hover:apple-glass-card transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1">
              <span className="text-cyan-400">NEXT SLIDE ({nextSlide.slideNumber})</span>
              <span>{nextSlide.suggestedDuration}</span>
            </div>
            <h4 className="font-medium text-sm text-zinc-200 group-hover:text-white transition-colors">
              {nextSlide.title}
            </h4>
          </div>
        ) : (
          <div className="p-3 apple-glass-subtle rounded-2xl text-center text-xs font-mono text-zinc-500">
            Final Slide · End of Presentation
          </div>
        )}
      </div>

      {/* Footer controls hint */}
      <div className="px-6 py-3 border-t border-white/10 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
        <span>Press [P] to close</span>
        <span>[← / →] to navigate</span>
      </div>
    </aside>
  );
};
