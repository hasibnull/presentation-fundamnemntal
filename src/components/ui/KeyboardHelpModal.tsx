import React from 'react';

interface KeyboardHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardHelpModal: React.FC<KeyboardHelpModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '→ / Space', desc: 'Advance to next slide' },
    { key: '←', desc: 'Return to previous slide' },
    { key: '0', desc: 'Return to Home Screen' },
    { key: 'P', desc: 'Toggle Presenter Console' },
    { key: 'F', desc: 'Toggle Fullscreen' },
    { key: 'Home / End', desc: 'First / Final slide' },
    { key: 'M', desc: 'Toggle reduced motion' },
    { key: 'Mouse Wheel', desc: 'Scroll up/down to navigate' },
    { key: '? / Esc', desc: 'Close shortcuts guide' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard Shortcuts"
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-150 select-none"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm apple-glass-card rounded-3xl p-6 shadow-2xl text-zinc-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-200 font-medium">
            Keyboard Shortcuts
          </div>
          <button
            onClick={onClose}
            className="text-xs font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            [Esc]
          </button>
        </div>

        <div className="space-y-2.5">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs py-1"
            >
              <kbd className="px-2.5 py-1 apple-glass-pill rounded-lg font-mono text-zinc-200 border-white/15">
                {s.key}
              </kbd>
              <span className="text-zinc-400 font-normal">{s.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
