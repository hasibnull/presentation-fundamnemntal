import React from 'react';

interface RobotHeroVisualProps {
  isExiting: boolean;
  isVisible: boolean;
}

export const RobotHeroVisual: React.FC<RobotHeroVisualProps> = ({
  isExiting,
  isVisible,
}) => {
  return (
    <div className="relative w-full h-full flex items-end justify-end pointer-events-none select-none overflow-hidden">
      {/* Soft atmospheric violet glow behind the robot */}
      <div
        className={`absolute bottom-0 right-0 w-[550px] h-[650px] rounded-full pointer-events-none transition-all duration-500 ${
          isExiting
            ? 'opacity-0 scale-110 filter blur-[50px]'
            : isVisible
            ? 'opacity-100 scale-100 filter blur-[40px]'
            : 'opacity-0 scale-90'
        }`}
        style={{
          background: 'radial-gradient(circle at 60% 60%, rgba(139, 92, 246, 0.22) 0%, rgba(59, 130, 246, 0.12) 45%, transparent 70%)',
        }}
      />

      {/* Robot Container: Slides in smoothly from the right, then STOPS slightly right
          so its arm and hand do not touch or cover the "G" of LEARNING, with a clean clear gap.
          During transition to Page 1: simple, clean motion blur fade out */}
      <div
        className="relative z-10 flex items-end justify-end max-h-[88vh] w-auto"
        style={{
          transform: isExiting
            ? 'translate3d(60px, 0, 0) scale(1.04)'
            : isVisible
            ? 'translate3d(24px, 0, 0) scale(1)'
            : 'translate3d(150px, 0, 0) scale(0.96)',
          opacity: isExiting ? 0 : isVisible ? 1 : 0,
          filter: isExiting
            ? 'blur(10px)'
            : isVisible
            ? 'blur(0px)'
            : 'blur(8px)',
          transition: isExiting
            ? 'transform 450ms ease-out, opacity 400ms ease-out, filter 450ms ease-out'
            : 'transform 1300ms cubic-bezier(0.16, 1, 0.3, 1), opacity 1000ms ease-out, filter 1000ms ease-out',
        }}
      >
        <img
          src="https://res.cloudinary.com/dfse8lyl6/image/upload/v1795338781/robot-binary-brain_cb8fcv.gif"
          alt="Autonomous Robotic Intelligence"
          loading="eager"
          className="h-[79vh] max-h-[790px] w-auto object-contain object-bottom filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)] pointer-events-none select-none"
        />
      </div>
    </div>
  );
};
