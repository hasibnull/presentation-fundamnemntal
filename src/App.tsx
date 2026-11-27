import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES_DATA } from './data/slidesData';
import { PresentationCanvas } from './components/3d/PresentationCanvas';
import { TitleSequenceScreen } from './components/intro/TitleSequenceScreen';
import { TopBar } from './components/ui/TopBar';
import { SlideOverlay } from './components/ui/SlideOverlay';
import { Navigation } from './components/ui/Navigation';
import { PresenterConsole } from './components/ui/PresenterConsole';
import { KeyboardHelpModal } from './components/ui/KeyboardHelpModal';
import { usePresentationControls } from './hooks/usePresentationControls';

export default function App() {
  // Opening Title Sequence State (starts true, independent of Slide 01)
  const [isIntro, setIsIntro] = useState(true);
  const [isIntroExiting, setIsIntroExiting] = useState(false);

  // Main presentation slide state (0 to 14, where 0 is Page 0.1)
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = SLIDES_DATA.length;

  // Slide-specific interactive states
  const [slide3Stage, setSlide3Stage] = useState(0);
  const [slide4Type, setSlide4Type] = useState(0);
  const [slide5Index, setSlide5Index] = useState(0);
  const [slide6Quality, setSlide6Quality] = useState<'good' | 'poor'>('good');

  // UI modal states
  const [isPresenterOpen, setIsPresenterOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check system prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setReducedMotion(true);
    }
  }, []);

  // Simple, clean motion blur transition from Page 0 to Page 0.1
  const handleEnterPresentation = useCallback(() => {
    if (isIntroExiting || !isIntro) return;
    setIsIntroExiting(true);
    setCurrentSlide(0);

    const tComplete = setTimeout(() => {
      setIsIntro(false);
      setIsIntroExiting(false);
    }, 420);

    return () => clearTimeout(tComplete);
  }, [isIntro, isIntroExiting]);

  const handleNext = useCallback(() => {
    if (isIntro) {
      handleEnterPresentation();
      return;
    }
    const maxSlide = totalSlides > 1 ? totalSlides - 1 : 10;
    setCurrentSlide((prev) => (prev < maxSlide ? prev + 1 : prev));
  }, [isIntro, handleEnterPresentation, totalSlides]);

  // Return to Home Screen (Slide 0)
  const handleReturnHome = useCallback(() => {
    setIsIntro(true);
    setIsIntroExiting(false);
  }, []);

  const handlePrev = useCallback(() => {
    if (isIntro) return;
    if (currentSlide === 0) {
      handleReturnHome();
      return;
    }
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, [isIntro, currentSlide, handleReturnHome]);

  const handleSelectSlide = useCallback((id: number) => {
    const maxSlide = totalSlides > 1 ? totalSlides - 1 : 10;
    if (id >= 0 && id <= maxSlide) {
      setIsIntro(false);
      setCurrentSlide(id);
    }
  }, [totalSlides]);

  const handleTogglePresenter = useCallback(() => {
    if (isIntro) return;
    setIsPresenterOpen((prev) => !prev);
  }, [isIntro]);

  const handleToggleHelp = useCallback(() => {
    if (isIntro) return;
    setIsHelpOpen((prev) => !prev);
  }, [isIntro]);

  const { isFullscreen, toggleFullscreen } = usePresentationControls({
    currentSlide,
    totalSlides,
    onPrev: handlePrev,
    onNext: handleNext,
    onSelectSlide: handleSelectSlide,
    onReturnHome: handleReturnHome,
    onTogglePresenter: handleTogglePresenter,
    onToggleHelp: handleToggleHelp,
    reducedMotion,
    setReducedMotion,
  });

  const currentSlideData = SLIDES_DATA.find((s) => s.id === currentSlide) || SLIDES_DATA[0];

  return (
    <div
      className={`relative w-screen h-screen overflow-hidden text-zinc-100 flex flex-col justify-between selection:bg-blue-500/30 selection:text-white transition-all duration-700 ease-out ${
        isFullscreen ? 'fullscreen-mode' : ''
      } ${
        isIntro
          ? 'slide-bg-title'
          : (currentSlideData.bgGradientClass || 'slide-bg-team')
      }`}
    >
      {/* 3D WebGL Canvas Layer (Active only on Page 0 Opening Sequence) */}
      {isIntro && (
        <PresentationCanvas
          currentSlide={currentSlide}
          isIntro={isIntro}
          isIntroExiting={isIntroExiting}
          slide3Stage={slide3Stage}
          setSlide3Stage={setSlide3Stage}
          slide4Type={slide4Type}
          setSlide4Type={setSlide4Type}
          slide5Index={slide5Index}
          setSlide5Index={setSlide5Index}
          slide6Quality={slide6Quality}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Atmospheric Micro Texture & Vignette across slides for depth */}
      <div className="absolute inset-0 pointer-events-none atmospheric-noise opacity-30 z-0" />
      <div className="absolute inset-0 pointer-events-none subtle-vignette z-0" />

      {/* ====================================================
          OPENING TITLE SEQUENCE (Page 0)
          ==================================================== */}
      {isIntro && (
        <TitleSequenceScreen
          onEnterPresentation={handleEnterPresentation}
          isExiting={isIntroExiting}
          reducedMotion={reducedMotion}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {/* ====================================================
          MAIN PRESENTATION INTERFACE (Page 1)
          Simple, elegant motion graphics fade-in
          ==================================================== */}
      {(!isIntro || isIntroExiting) && (
        <div
          className={`relative z-20 flex-1 min-h-0 h-full flex flex-col justify-between transition-all duration-500 overflow-hidden ${
            isIntroExiting
              ? 'opacity-0 scale-[0.98] pointer-events-none'
              : 'opacity-100 scale-100'
          }`}
        >
          {/* Top Bar: Minimal wordmark + 0 / 01-07 numbers + controls */}
          <TopBar
            currentSlide={currentSlide}
            isIntro={isIntro}
            onSelectSlide={handleSelectSlide}
            onReturnHome={handleReturnHome}
            isPresenterOpen={isPresenterOpen}
            onTogglePresenter={handleTogglePresenter}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
            onOpenHelp={() => setIsHelpOpen(true)}
          />

          {/* Main Art-Directed Editorial Slide Content */}
          <main className="relative flex-1 min-h-0 w-full overflow-hidden flex flex-col justify-center z-20">
            <SlideOverlay
              currentSlide={currentSlide}
              slide3Stage={slide3Stage}
              setSlide3Stage={setSlide3Stage}
              slide4Type={slide4Type}
              setSlide4Type={setSlide4Type}
              slide5Index={slide5Index}
              setSlide5Index={setSlide5Index}
              slide6Quality={slide6Quality}
              setSlide6Quality={setSlide6Quality}
              reducedMotion={reducedMotion}
            />
          </main>

          {/* Bottom Bar: Hairline progress indicator + nav controls */}
          <Navigation
            currentSlide={currentSlide}
            totalSlides={totalSlides}
            onPrev={handlePrev}
            onNext={handleNext}
          />

          {/* Presenter Mode Console (Toggled with P) */}
          {isPresenterOpen && (
            <PresenterConsole
              currentSlide={currentSlide}
              totalSlides={totalSlides}
              onClose={() => setIsPresenterOpen(false)}
              onSelectSlide={handleSelectSlide}
            />
          )}

          {/* Keyboard Shortcuts Modal (Toggled with ?) */}
          <KeyboardHelpModal
            isOpen={isHelpOpen}
            onClose={() => setIsHelpOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
