import React, { useEffect, useRef } from 'react';

interface HomeBinaryAtmosphereProps {
  reducedMotion?: boolean;
}

interface BinaryCharacter {
  char: '0' | '1';
  nextChar: '0' | '1';
  transitionProgress: number; // 0 to 1 when flipping
  isFlipping: boolean;
  colIndex: number;
  rowOffset: number; // normalized Y offset in column
  x: number; // normalized X
  y: number; // normalized Y
  layer: 0 | 1 | 2; // 0: back, 1: mid, 2: fore
  fontSize: number;
  baseOpacity: number;
  currentOpacity: number;
  targetOpacity: number;
  revealDelay: number; // ms delay for opening sequence reveal
  driftPhase: number;
  driftSpeed: number;
  flipTimer: number;
  flipInterval: number;
  pulseFactor: number;
}

interface StreamColumn {
  x: number; // normalized X (0 to 1)
  speedY: number; // subtle vertical float
  offsetY: number;
  charCount: number;
  layer: 0 | 1 | 2;
}

export const HomeBinaryAtmosphere: React.FC<HomeBinaryAtmosphereProps> = ({
  reducedMotion = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const characters: BinaryCharacter[] = [];
    const columns: StreamColumn[] = [];

    const initStreams = (w: number, h: number) => {
      characters.length = 0;
      columns.length = 0;

      // Responsive column count based on viewport width
      // 1920px -> ~32-38 vertical streams
      // 1366px -> ~24-28 streams
      // Mobile  -> ~12-16 streams
      const numColumns = Math.max(12, Math.min(38, Math.floor((w / 1920) * 36)));

      // Generate streams with organic horizontal spacing and varied lengths
      for (let c = 0; c < numColumns; c++) {
        // Organic horizontal distribution with slight clustering & gaps
        const baseNormX = (c + 0.5) / numColumns;
        const jitterX = (Math.random() * 0.5 - 0.25) / numColumns;
        const normX = Math.max(0.02, Math.min(0.98, baseNormX + jitterX));

        const layerRand = Math.random();
        let layer: 0 | 1 | 2 = 0;
        if (layerRand > 0.72) layer = 2; // Foreground (28%)
        else if (layerRand > 0.38) layer = 1; // Middle (34%)
        else layer = 0; // Background (38%)

        // Each stream contains 3 to 7 characters vertically
        const charCount = layer === 0 ? 3 + Math.floor(Math.random() * 3) : 4 + Math.floor(Math.random() * 4);

        columns.push({
          x: normX,
          speedY: (Math.random() * 0.08 + 0.02) * (Math.random() > 0.5 ? 1 : -1) * (reducedMotion ? 0 : 1),
          offsetY: Math.random() * 20,
          charCount,
          layer,
        });

        // Generate characters in this column stream
        for (let r = 0; r < charCount; r++) {
          const rowSpacing = 0.14 + (layer === 0 ? 0.04 : 0.02);
          const normY = 0.08 + r * rowSpacing + (Math.random() * 0.04 - 0.02);

          let fontSize = 9.5;
          let baseOpacity = 0.12 + Math.random() * 0.06; // Background: 10-18%

          if (layer === 1) {
            fontSize = 11.5;
            baseOpacity = 0.22 + Math.random() * 0.08; // Middle: 20-30%
          } else if (layer === 2) {
            fontSize = 13.5;
            // Rare highlight up to 50%, most around 32-42%
            baseOpacity = Math.random() > 0.8 ? 0.48 : 0.32 + Math.random() * 0.1;
          }

          // Choreographed opening sequence staggered reveal:
          // 0-500ms: background loads
          // 500-1200ms: first wave
          // 1200-1800ms: second wave
          // 1800ms+: full idle
          const revealWave = Math.random();
          let revealDelay = 450 + Math.random() * 700; // Wave 1 (500-1150ms)
          if (revealWave > 0.45) {
            revealDelay = 1100 + Math.random() * 700; // Wave 2 (1100-1800ms)
          }

          characters.push({
            char: Math.random() > 0.5 ? '1' : '0',
            nextChar: '0',
            transitionProgress: 1,
            isFlipping: false,
            colIndex: c,
            rowOffset: r,
            x: normX,
            y: normY,
            layer,
            fontSize,
            baseOpacity,
            currentOpacity: 0,
            targetOpacity: baseOpacity,
            revealDelay,
            driftPhase: Math.random() * Math.PI * 2,
            driftSpeed: 0.0008 + Math.random() * 0.0012,
            flipTimer: 2500 + Math.random() * 7000,
            flipInterval: 3500 + Math.random() * 6500,
            pulseFactor: 0,
          });
        }
      }
    };

    const handleResize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      initStreams(width, height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseRef.current.targetX = nx;
      mouseRef.current.targetY = ny;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let lastTime = performance.now();
    const appStartTime = performance.now();

    const render = (time: number) => {
      const delta = Math.min(time - lastTime, 100);
      lastTime = time;
      const totalElapsed = time - appStartTime;

      // Parallax smooth interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      // Parallax shifts per depth layer:
      // Background: 1-2px
      // Middle: 2-4px
      // Foreground: 3-5px
      const parallaxOffsets = [
        { x: mouseRef.current.x * 1.6, y: mouseRef.current.y * 1.0 },
        { x: mouseRef.current.x * 3.2, y: mouseRef.current.y * 2.0 },
        { x: mouseRef.current.x * 5.0, y: mouseRef.current.y * 3.2 },
      ];

      // Update Column subtle drift
      columns.forEach((col) => {
        if (!reducedMotion) {
          col.offsetY += (col.speedY * delta) / 16;
          if (Math.abs(col.offsetY) > 18) {
            col.speedY *= -1;
          }
        }
      });

      // Render all binary stream characters
      for (let i = 0; i < characters.length; i++) {
        const c = characters[i];
        const col = columns[c.colIndex];

        // 1. Opening sequence staggered reveal handling
        if (totalElapsed < c.revealDelay) {
          c.currentOpacity = 0;
          continue;
        } else if (totalElapsed < c.revealDelay + 800) {
          // Fade in curve
          const progress = (totalElapsed - c.revealDelay) / 800;
          c.targetOpacity = c.baseOpacity * Math.min(1, Math.sin((progress * Math.PI) / 2));
        } else {
          c.targetOpacity = c.baseOpacity;
        }

        // 2. Continuous independent bit-flip transitions
        c.flipTimer -= delta;
        if (c.flipTimer <= 0 && !c.isFlipping) {
          c.isFlipping = true;
          c.nextChar = c.char === '0' ? '1' : '0';
          c.transitionProgress = 0;
          c.flipTimer = c.flipInterval + Math.random() * 5000;
          // Brief subtle brightness surge on transition
          c.pulseFactor = 0.15;
        }

        if (c.isFlipping) {
          c.transitionProgress += delta / 180; // short 180ms smooth transition
          if (c.transitionProgress >= 1) {
            c.char = c.nextChar;
            c.isFlipping = false;
            c.transitionProgress = 1;
          }
        }

        // Pulse decay
        c.pulseFactor *= 0.92;

        // Smooth opacity interpolation
        c.currentOpacity += (c.targetOpacity - c.currentOpacity) * 0.05;

        // Position with vertical stream drift + micro floating wave
        const floatY = reducedMotion ? 0 : Math.sin(totalElapsed * c.driftSpeed + c.driftPhase) * 3.5;
        const parallax = parallaxOffsets[c.layer];

        const posX = c.x * width + parallax.x;
        const posY = c.y * height + (col ? col.offsetY : 0) + floatY + parallax.y;

        // 3. Vertical boundary falloff (Top visible, Middle subtle, Bottom almost invisible)
        const verticalFade = Math.max(0, Math.min(1, Math.pow(1 - posY / (height * 0.92), 1.3)));

        // Opacity computation (Strictly capped at max 0.50)
        const finalOpacity = Math.min(
          0.50,
          Math.max(0.02, (c.currentOpacity + c.pulseFactor) * verticalFade)
        );

        if (finalOpacity <= 0.01 || posY < -10 || posY > height + 10) continue;

        // Technical Monospaced Typography Styling
        ctx.font = `${c.layer === 2 ? '500' : '400'} ${c.fontSize}px 'JetBrains Mono', 'IBM Plex Mono', 'Roboto Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';

        // Electric Blue / Blue-Violet Color Palette matching the dark violet presentation canvas:
        // Background: Soft deep blue-violet tint
        // Middle: Cool electric blue
        // Foreground: Crisp electric white-blue with delicate glow
        if (c.layer === 0) {
          ctx.fillStyle = `rgba(165, 180, 252, ${finalOpacity * 0.85})`; // Indigo-blue 10-15%
        } else if (c.layer === 1) {
          ctx.fillStyle = `rgba(147, 197, 253, ${finalOpacity})`; // Cool electric blue 20-30%
        } else {
          // Foreground (30-50%)
          if (c.pulseFactor > 0.05) {
            ctx.fillStyle = `rgba(224, 242, 254, ${finalOpacity})`;
            // Subtle glow on foreground characters
            ctx.shadowColor = 'rgba(56, 189, 248, 0.4)';
            ctx.shadowBlur = 6;
          } else {
            ctx.fillStyle = `rgba(186, 230, 253, ${finalOpacity})`;
            ctx.shadowColor = 'rgba(96, 165, 250, 0.25)';
            ctx.shadowBlur = 3;
          }
        }

        // Draw character (with crossfade rendering during bit-flip)
        if (c.isFlipping && c.transitionProgress < 1) {
          // Cross-fade between old and new character
          const fadeOut = (1 - c.transitionProgress);
          const fadeIn = c.transitionProgress;

          ctx.save();
          ctx.globalAlpha = fadeOut;
          ctx.fillText(c.char, posX, posY);
          ctx.restore();

          ctx.save();
          ctx.globalAlpha = fadeIn;
          ctx.fillText(c.nextChar, posX, posY);
          ctx.restore();
        } else {
          ctx.fillText(c.char, posX, posY);
        }

        // Reset shadow
        ctx.shadowBlur = 0;
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 h-[22vh] min-h-[120px] max-h-[220px] overflow-hidden z-10 select-none"
      style={{
        maskImage:
          'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0.25) 75%, rgba(0, 0, 0, 0) 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.85) 30%, rgba(0, 0, 0, 0.25) 75%, rgba(0, 0, 0, 0) 100%)',
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
