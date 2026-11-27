import { useEffect, useRef, useState, useCallback } from 'react';

interface UsePresentationControlsProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (id: number) => void;
  onReturnHome?: () => void;
  onTogglePresenter: () => void;
  onToggleHelp: () => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const usePresentationControls = ({
  currentSlide: _currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onSelectSlide,
  onReturnHome,
  onTogglePresenter,
  onToggleHelp,
  setReducedMotion,
}: UsePresentationControlsProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const lastWheelTime = useRef<number>(0);
  const touchStartX = useRef<number | null>(null);

  // Fullscreen toggle handler
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  }, []);

  // Listen for fullscreen change events (e.g. user pressed Esc)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      switch (e.key) {
        case '0':
          e.preventDefault();
          if (onReturnHome) {
            onReturnHome();
          } else {
            onSelectSlide(1);
          }
          break;
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          onNext();
          break;
        case ' ': // Spacebar
          e.preventDefault();
          onNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          onPrev();
          break;
        case 'Home':
          e.preventDefault();
          if (onReturnHome) {
            onReturnHome();
          } else {
            onSelectSlide(1);
          }
          break;
        case 'End':
          e.preventDefault();
          onSelectSlide(totalSlides > 1 ? totalSlides - 1 : 1);
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          onTogglePresenter();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'm':
        case 'M':
          e.preventDefault();
          setReducedMotion((prev) => !prev);
          break;
        case '?':
        case 'h':
        case 'H':
          e.preventDefault();
          onToggleHelp();
          break;
        case 'Escape':
          // Handled by modals
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev, onSelectSlide, onReturnHome, onTogglePresenter, toggleFullscreen, onToggleHelp, setReducedMotion, totalSlides]);

  // Debounced mouse wheel navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime.current < 650) return; // 650ms cooldown

      if (Math.abs(e.deltaY) > 25) {
        lastWheelTime.current = now;
        if (e.deltaY > 0) {
          onNext();
        } else {
          onPrev();
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [onNext, onPrev]);

  // Touch gesture navigation (swipe left / right)
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartX.current === null) return;
      const touchEndX = e.changedTouches[0].clientX;
      const diffX = touchStartX.current - touchEndX;

      if (Math.abs(diffX) > 60) {
        if (diffX > 0) {
          onNext(); // swipe left -> advance
        } else {
          onPrev(); // swipe right -> previous
        }
      }
      touchStartX.current = null;
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onNext, onPrev]);

  return {
    isFullscreen,
    toggleFullscreen,
  };
};
