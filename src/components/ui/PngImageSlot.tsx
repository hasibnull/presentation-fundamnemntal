import React, { useState, useEffect, useRef } from 'react';

interface PngImageSlotProps {
  storageKey: string;
  slotTitle: string;
  recommendedSubject: string;
  caption?: string;
}

export const PngImageSlot: React.FC<PngImageSlotProps> = ({
  storageKey,
  slotTitle,
  recommendedSubject,
  caption,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setImageSrc(saved);
      }
    } catch {
      // Ignore localStorage read errors
    }
  }, [storageKey]);

  // Handle file selection
  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setImageSrc(result);
        try {
          localStorage.setItem(storageKey, result);
        } catch {
          // If storage full, keep in memory state
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageSrc(null);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore error
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div
      className={`relative w-full h-full min-h-[240px] sm:min-h-[290px] lg:min-h-[340px] xl:min-h-[390px] max-h-[480px] rounded-3xl apple-glass-card flex flex-col justify-center items-center p-4 sm:p-6 transition-all duration-300 group overflow-hidden ${
        isDragging
          ? 'border-cyan-400/60 bg-cyan-950/20 shadow-[0_0_30px_rgba(34,211,238,0.2)]'
          : 'hover:border-white/20'
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/webp,image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {imageSrc ? (
        // Inserted Transparent PNG Display
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          <div className="relative flex-1 w-full flex items-center justify-center p-2 sm:p-3">
            <img
              src={imageSrc}
              alt={slotTitle}
              className="max-h-[240px] sm:max-h-[300px] lg:max-h-[370px] max-w-full object-contain filter drop-shadow-[0_16px_32px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>

          {/* Hover Controls for quick replace / remove */}
          <div className="absolute top-2 right-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="apple-glass-pill text-[11px] font-mono text-zinc-200 hover:text-white px-2.5 py-1 rounded-full cursor-pointer transition-all hover:bg-white/10"
              title="Replace PNG"
            >
              Replace
            </button>
            <button
              onClick={handleRemove}
              className="apple-glass-pill text-[11px] font-mono text-rose-300 hover:text-rose-200 px-2.5 py-1 rounded-full cursor-pointer transition-all hover:bg-rose-500/20"
              title="Remove PNG"
            >
              Clear
            </button>
          </div>

          {caption && (
            <div className="text-center text-xs font-mono text-zinc-400 mt-1.5">
              {caption}
            </div>
          )}
        </div>
      ) : (
        // Dedicated Empty Reserved Area for Manual PNG Insertion
        <div
          onClick={() => fileInputRef.current?.click()}
          className="relative w-full h-full flex flex-col items-center justify-center text-center cursor-pointer p-4 sm:p-5 rounded-2xl border border-dashed border-white/15 hover:border-cyan-400/40 hover:bg-white/[0.02] transition-all duration-300"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute w-36 h-36 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />

          {/* Minimal Icon */}
          <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl apple-glass-subtle flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-300 border border-white/10 group-hover:border-cyan-400/30">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-300/80 group-hover:text-cyan-300 transition-colors"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
              />
            </svg>
          </div>

          {/* Area Reservation Label */}
          <span className="apple-glass-pill px-3 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider text-cyan-300 mb-1.5 border-cyan-400/20">
            40% RESERVED VISUAL AREA
          </span>

          <h4 className="text-sm sm:text-base font-semibold text-white tracking-tight mb-1">
            {slotTitle}
          </h4>

          <p className="text-xs text-zinc-300 max-w-[280px] leading-relaxed mb-3 font-normal">
            {recommendedSubject}
          </p>

          <div className="flex items-center gap-2">
            <span className="apple-glass-pill px-3 py-1.5 text-xs font-medium text-cyan-200 group-hover:text-white group-hover:bg-cyan-500/20 rounded-xl transition-all flex items-center gap-1.5 border-white/10">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Insert Transparent PNG
            </span>
          </div>

          <span className="text-[11px] font-mono text-zinc-500 mt-2">
            Drag & drop or click to upload
          </span>
        </div>
      )}
    </div>
  );
};
