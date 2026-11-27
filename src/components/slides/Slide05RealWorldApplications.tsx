import React, { useState, useEffect } from 'react';
import { ArtDirectedSlideData } from '../../data/slidesData';

interface Slide05RealWorldApplicationsProps {
  current: ArtDirectedSlideData;
  reducedMotion?: boolean;
}

export const Slide05RealWorldApplications: React.FC<Slide05RealWorldApplicationsProps> = ({
  reducedMotion = false,
}) => {
  const [mounted, setMounted] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const applicationDomains = [
    {
      id: '01',
      title: 'Healthcare',
      accentGradient: 'from-rose-400 to-pink-500',
      badgeColor: 'text-rose-300 border-rose-400/25',
      icon: (
        <svg className="w-4.5 h-4.5 text-rose-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
      description: 'Helps analyze medical images and supports disease detection and diagnosis.',
      tag: 'Medical Imaging',
    },
    {
      id: '02',
      title: 'Banking',
      accentGradient: 'from-amber-400 to-emerald-500',
      badgeColor: 'text-amber-300 border-amber-400/25',
      icon: (
        <svg className="w-4.5 h-4.5 text-amber-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: 'Detects suspicious transactions and helps identify potential financial fraud.',
      tag: 'Fraud Detection',
    },
    {
      id: '03',
      title: 'Education',
      accentGradient: 'from-sky-400 to-blue-500',
      badgeColor: 'text-sky-300 border-sky-400/25',
      icon: (
        <svg className="w-4.5 h-4.5 text-sky-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
      ),
      description: 'Supports personalized learning based on students\' needs and progress.',
      tag: 'Adaptive Learning',
    },
    {
      id: '04',
      title: 'E-commerce',
      accentGradient: 'from-purple-400 to-indigo-500',
      badgeColor: 'text-purple-300 border-purple-400/25',
      icon: (
        <svg className="w-4.5 h-4.5 text-purple-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      ),
      description: 'Recommends products based on customer interests and browsing behavior.',
      tag: 'Product Discovery',
    },
    {
      id: '05',
      title: 'Transportation',
      accentGradient: 'from-cyan-400 to-teal-500',
      badgeColor: 'text-cyan-300 border-cyan-400/25',
      icon: (
        <svg className="w-4.5 h-4.5 text-cyan-300" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.25V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V14.25m11.25-6.75h3.375a1.125 1.125 0 011.025.666l1.636 3.659c.148.33.224.688.224 1.05v.9" />
        </svg>
      ),
      description: 'Supports self-driving technology, object recognition, and driver-assistance systems.',
      tag: 'Autonomous Systems',
    },
  ];

  return (
    <div className="col-span-12 pointer-events-auto w-full max-w-[1520px] mx-auto px-4 sm:px-8 py-1 sm:py-2 select-none flex flex-col justify-center">
      {/* Slide Header */}
      <div
        className="mb-2 sm:mb-2.5 transition-all duration-700 ease-out"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(-16px)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <div className="apple-glass-pill text-blue-300 px-3.5 py-0.5 text-xs sm:text-[13px] font-mono tracking-wider rounded-full inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            SLIDE 5 — PAGE 5
          </div>
          <div className="apple-glass-pill text-zinc-300 px-3 py-0.5 text-xs font-mono tracking-wider rounded-full hidden sm:inline-flex items-center gap-1.5 border-white/10">
            <span className="text-zinc-500">PRESENTER:</span>
            <span className="text-white font-medium">SM Muhit Hasan Parosh</span>
            <span className="text-zinc-500">(263-15-206)</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
          3. <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">Applications of Machine Learning</span>
        </h1>
        <p className="text-zinc-300 text-xs sm:text-sm max-w-4xl mt-1 font-normal leading-relaxed">
          Where is Machine Learning used in everyday life?
        </p>
      </div>

      {/* 60/40 Split Layout: Left 60% (3 cols), Right 40% (2 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 xl:gap-6 items-stretch">
        {/* Left Side (60%): Five Compact Glass Cards */}
        <div
          className="lg:col-span-3 flex flex-col justify-between gap-2 sm:gap-2.5 transition-all duration-700 delay-100"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          {applicationDomains.map((item, index) => (
            <div
              key={item.id}
              className="rounded-2xl apple-glass-card p-2.5 sm:p-3 relative overflow-hidden group hover:border-white/25 transition-all duration-300 flex items-center justify-between gap-3"
            >
              {/* Left Accent Bar */}
              <div
                className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${item.accentGradient} opacity-90`}
              />

              <div className="flex-1 pl-2">
                {/* Header Row: Title & Badge */}
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className={`flex items-center justify-center w-5 h-5 rounded-md apple-glass-pill font-mono text-[11px] font-semibold ${item.badgeColor}`}
                  >
                    {index + 1}
                  </span>
                  <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {item.title}
                  </h2>
                </div>

                {/* Educational Content */}
                <p className="text-zinc-300 text-[11px] sm:text-xs leading-relaxed font-normal pl-7">
                  {item.description}
                </p>
              </div>

              {/* Domain Tag */}
              <div className="hidden sm:flex items-center gap-1.5 apple-glass-subtle px-2.5 py-1 rounded-full text-[11px] font-mono text-zinc-300 border-white/10 shrink-0">
                {item.icon}
                <span>{item.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side (40%): Transparent Animated Visual + Muted Subtitle Caption */}
        <div
          className="lg:col-span-2 flex flex-col items-center justify-center transition-all duration-700 delay-200"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <img
            src="https://res.cloudinary.com/dfse8lyl6/image/upload/v1795529479/ml-applications-visual_d59ibu.gif"
            alt="Real-World Machine Learning Applications Visual"
            loading="eager"
            className="w-auto h-auto max-h-[85%] max-w-full object-contain pointer-events-none select-none"
            style={{
              maxHeight: 'clamp(240px, 40vh, 380px)',
            }}
          />
          <p className="text-zinc-300/90 text-xs sm:text-sm text-center mt-2 sm:mt-2.5 font-normal leading-relaxed">
            One intelligent system — learning from data in every field.
          </p>
        </div>
      </div>

      {/* Thin Takeaway Strip at Bottom (Above navigation) */}
      <div
        className="mt-3 sm:mt-3.5 text-center transition-all duration-700 delay-300"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0)' : 'translateY(14px)',
        }}
      >
        <p className="text-cyan-300 font-medium text-xs sm:text-[13.5px] tracking-wide">
          Machine Learning is not the future — it is already in your hospital, your bank, your classroom and your phone.
        </p>
      </div>
    </div>
  );
};
