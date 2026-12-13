import React from 'react';

const HORIZONTAL_MARKS = Array.from({ length: 18 }, (_, i) => i + 1);
const VERTICAL_MARKS = Array.from({ length: 10 }, (_, i) => i + 1);

export const CuttingMatBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden cutting-mat-surface select-none"
    >
      {/* Subtle framed cutting mat ruler border visible on larger screens */}
      <div className="hidden lg:block absolute inset-5 border border-white/20 rounded-sm">
        {/* Top ruler numbers */}
        <div className="absolute -top-5 inset-x-6 flex justify-between text-[10px] font-mono tabular-nums text-white/45">
          {HORIZONTAL_MARKS.map((n) => (
            <span key={`t-${n}`}>{n}</span>
          ))}
        </div>

        {/* Bottom ruler numbers */}
        <div className="absolute -bottom-5 inset-x-6 flex justify-between text-[10px] font-mono tabular-nums text-white/45">
          {HORIZONTAL_MARKS.map((n) => (
            <span key={`b-${n}`}>{n}</span>
          ))}
        </div>

        {/* Left ruler numbers */}
        <div className="absolute -left-5 inset-y-6 flex flex-col justify-between text-[10px] font-mono tabular-nums text-white/45">
          {VERTICAL_MARKS.map((n) => (
            <span key={`l-${n}`}>{n}</span>
          ))}
        </div>

        {/* Right ruler numbers */}
        <div className="absolute -right-5 inset-y-6 flex flex-col justify-between text-[10px] font-mono tabular-nums text-white/45">
          {VERTICAL_MARKS.map((n) => (
            <span key={`r-${n}`}>{n}</span>
          ))}
        </div>

        {/* Subtle corner registration crosshairs */}
        <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/30" />
        <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-white/30" />
        <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/30" />
        <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/30" />
      </div>

      {/* Organic sunlit canopy shadow cast gently over the studio mat */}
      <div className="absolute inset-0 canopy-shadow" />
    </div>
  );
};
