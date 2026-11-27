import React, { useState, useEffect, useRef } from 'react';
import { SLIDES_DATA } from '../../data/slidesData';
import { Slide00TeamMembers } from '../slides/Slide00TeamMembers';
import { Slide01IntroML } from '../slides/Slide01IntroML';
import { Slide02TraditionalVsML } from '../slides/Slide02TraditionalVsML';
import { Slide03TypesOfML } from '../slides/Slide03TypesOfML';
import { Slide04HowEachTypeLearns } from '../slides/Slide04HowEachTypeLearns';
import { Slide05RealWorldApplications } from '../slides/Slide05RealWorldApplications';
import { Slide06CreatingValue } from '../slides/Slide06CreatingValue';
import { Slide07AdvantagesAndChallenges } from '../slides/Slide07AdvantagesAndChallenges';
import { Slide08BalancingBenefitsChallenges } from '../slides/Slide08BalancingBenefitsChallenges';
import { Slide09FutureOfML } from '../slides/Slide09FutureOfML';
import { Slide10Conclusion } from '../slides/Slide10Conclusion';
import { Slide11ThankYou } from '../slides/Slide11ThankYou';

interface SlideOverlayProps {
  currentSlide: number;
  slide3Stage?: number;
  setSlide3Stage?: (stage: number) => void;
  slide4Type?: number;
  setSlide4Type?: (type: number) => void;
  slide5Index?: number;
  setSlide5Index?: (index: number) => void;
  slide6Quality?: 'good' | 'poor';
  setSlide6Quality?: (quality: 'good' | 'poor') => void;
  reducedMotion?: boolean;
}

export const SlideOverlay: React.FC<SlideOverlayProps> = ({
  currentSlide,
  reducedMotion = false,
}) => {
  // Smooth slide-out exit and slide-in entrance state management
  const [displaySlide, setDisplaySlide] = useState(currentSlide);
  const [animStage, setAnimStage] = useState<'idle' | 'exiting' | 'entering'>('idle');
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (currentSlide === displaySlide) return;

    if (reducedMotion) {
      setDisplaySlide(currentSlide);
      setAnimStage('idle');
      return;
    }

    const newDirection = currentSlide > displaySlide ? 'next' : 'prev';
    setDirection(newDirection);
    setAnimStage('exiting');

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    // 320ms smooth slide-out exit duration matching slide-in fade duration
    timeoutRef.current = setTimeout(() => {
      setDisplaySlide(currentSlide);
      setAnimStage('entering');

      // Next paint: transition smoothly to idle (slide-in)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimStage('idle');
        });
      });
    }, 320);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentSlide, displaySlide, reducedMotion]);

  const current = SLIDES_DATA.find((s) => s.id === displaySlide) || SLIDES_DATA[0];

  // Slide-out and Slide-in CSS Transform & Opacity styles
  const getTransitionStyle = (): React.CSSProperties => {
    if (reducedMotion) return {};

    if (animStage === 'exiting') {
      const xOffset = direction === 'next' ? '-42px' : '42px';
      return {
        opacity: 0,
        transform: `translate3d(${xOffset}, 0, 0) scale(0.985)`,
        filter: 'blur(4px)',
        transition:
          'opacity 320ms cubic-bezier(0.4, 0, 0.2, 1), transform 320ms cubic-bezier(0.4, 0, 0.2, 1), filter 320ms cubic-bezier(0.4, 0, 0.2, 1)',
        pointerEvents: 'none',
      };
    }

    if (animStage === 'entering') {
      const xOffset = direction === 'next' ? '42px' : '-42px';
      return {
        opacity: 0,
        transform: `translate3d(${xOffset}, 0, 0) scale(0.985)`,
        filter: 'blur(4px)',
        transition: 'none',
        pointerEvents: 'none',
      };
    }

    // Idle: fully visible & in position
    return {
      opacity: 1,
      transform: 'translate3d(0, 0, 0) scale(1)',
      filter: 'blur(0px)',
      transition:
        'opacity 320ms cubic-bezier(0.16, 1, 0.3, 1), transform 320ms cubic-bezier(0.16, 1, 0.3, 1), filter 320ms cubic-bezier(0.16, 1, 0.3, 1)',
    };
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-center pointer-events-none select-none overflow-y-auto overflow-x-hidden scrollbar-none">
      {/* PAGE 0.1: OUR TEAM (5 PROFILE CARDS) */}
      {displaySlide === 0 && (
        <div
          className="relative z-20 w-full h-full flex flex-col justify-center"
          style={animStage === 'idle' ? undefined : getTransitionStyle()}
        >
          <Slide00TeamMembers current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 1: SLIDE 1 — Introduction to Machine Learning */}
      {displaySlide === 1 && (
        <div
          className="relative z-20 w-full h-full flex flex-col justify-center"
          style={animStage === 'idle' ? undefined : getTransitionStyle()}
        >
          <Slide01IntroML current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 2: SLIDE 2 — Traditional Programming vs. ML */}
      {displaySlide === 2 && (
        <div
          className="relative z-20 w-full h-full flex flex-col justify-center"
          style={animStage === 'idle' ? undefined : getTransitionStyle()}
        >
          <Slide02TraditionalVsML current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 3: SLIDE 3 — Types of Machine Learning */}
      {displaySlide === 3 && (
        <div
          className="relative z-20 w-full h-full flex flex-col justify-center"
          style={animStage === 'idle' ? undefined : getTransitionStyle()}
        >
          <Slide03TypesOfML current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 4: SLIDE 4 — How the Three Types of Machine Learning Work */}
      {displaySlide === 4 && (
        <div
          className="relative z-20 w-full h-full flex flex-col justify-center"
          style={animStage === 'idle' ? undefined : getTransitionStyle()}
        >
          <Slide04HowEachTypeLearns current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 5: SLIDE 5 — Real-World Applications of Machine Learning */}
      {displaySlide === 5 && (
        <div
          className="relative z-20 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] my-auto py-[clamp(8px,min(1.8vw,2.8vh),36px)] will-change-transform"
          style={getTransitionStyle()}
        >
          <Slide05RealWorldApplications current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 6: SLIDE 6 — How Machine Learning Powers Everyday Technology */}
      {displaySlide === 6 && (
        <div
          className="relative z-20 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] my-auto py-[clamp(8px,min(1.8vw,2.8vh),36px)] will-change-transform"
          style={getTransitionStyle()}
        >
          <Slide06CreatingValue current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 7: SLIDE 7 — 4. Advantages and Challenges of Machine Learning */}
      {displaySlide === 7 && (
        <div
          className="relative z-20 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] my-auto py-[clamp(8px,min(1.8vw,2.8vh),36px)] will-change-transform"
          style={getTransitionStyle()}
        >
          <Slide07AdvantagesAndChallenges current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 8: SLIDE 8 — Balancing the Benefits and Challenges of ML */}
      {displaySlide === 8 && (
        <div
          className="relative z-20 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] my-auto py-[clamp(8px,min(1.8vw,2.8vh),36px)] will-change-transform"
          style={getTransitionStyle()}
        >
          <Slide08BalancingBenefitsChallenges current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 9: SLIDE 9 — 5. Future of Machine Learning */}
      {displaySlide === 9 && (
        <div
          className="relative z-20 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] my-auto py-[clamp(8px,min(1.8vw,2.8vh),36px)] will-change-transform"
          style={getTransitionStyle()}
        >
          <Slide09FutureOfML current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 10: SLIDE 10 — Conclusion: Building a Smarter and More Responsible Future */}
      {displaySlide === 10 && (
        <div
          className="relative z-20 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] my-auto py-[clamp(8px,min(1.8vw,2.8vh),36px)] will-change-transform"
          style={getTransitionStyle()}
        >
          <Slide10Conclusion current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* PAGE 11: SLIDE 11 — Thank You (Final Slide) */}
      {displaySlide === 11 && (
        <div
          className="relative z-20 w-full px-[clamp(16px,min(4.5vw,6vh),96px)] my-auto py-[clamp(8px,min(1.8vw,2.8vh),36px)] will-change-transform"
          style={getTransitionStyle()}
        >
          <Slide11ThankYou current={current} reducedMotion={reducedMotion} />
        </div>
      )}

      {/* Remaining Pages (if any): completely blank canvas, only the background stays */}
      {displaySlide > 11 && (
        <div className="relative z-20 w-full h-full pointer-events-none" />
      )}
    </div>
  );
};
