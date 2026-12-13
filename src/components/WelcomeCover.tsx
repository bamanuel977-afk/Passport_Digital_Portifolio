import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IDENTITY_DATA } from '../data/passportData';

interface WelcomeCoverProps {
  onOpenPassport: () => void;
}

/**
 * Original halftone geometric dot emblem representing "AB" (Amanuel Bereket).
 * Inspired by tactile silver foil stamping without copying any external logo or government seal.
 */
const ABDotEmblem: React.FC = () => {
  // 11 cols x 9 rows dot matrix forming clean geometric "A B" motif
  const pattern = [
    '01110011110',
    '11011011011',
    '11011011011',
    '11011011110',
    '11111011011',
    '11011011011',
    '11011011011',
    '11011011110',
  ];

  return (
    <div
      aria-hidden="true"
      className="grid gap-[5px] sm:gap-[6px]"
      style={{ gridTemplateColumns: 'repeat(11, minmax(0, 1fr))' }}
    >
      {pattern.flatMap((row, rIdx) =>
        row.split('').map((cell, cIdx) => (
          <span
            key={`${rIdx}-${cIdx}`}
            className={`w-[8px] h-[8px] sm:w-[10px] sm:h-[10px] rounded-full transition-opacity ${
              cell === '1'
                ? 'bg-gradient-to-br from-[#E2E8FF] via-[#B4C3F5] to-[#7D91D8] shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)]'
                : 'bg-[#19265D]/35'
            }`}
          />
        )),
      )}
    </div>
  );
};

export const WelcomeCover: React.FC<WelcomeCoverProps> = ({ onOpenPassport }) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 9).toFixed(2)),
      rotateY: Number((x * 11).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 w-full max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Interactive Closed Digital Passport Cover */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="relative" style={{ perspective: '1200px' }}>
            {/* Subtle peeking paper bookmark cards behind the cover */}
            <div
              aria-hidden="true"
              className="absolute -top-5 left-12 w-28 h-14 rounded-t-lg bg-[#F5F1E8] border border-black/10 shadow-md -rotate-3 flex items-start px-3 pt-2"
            >
              <span className="font-serif text-[11px] text-[#283B89]">Ethiopia</span>
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-12 -right-5 w-14 h-24 rounded-r-lg bg-[#E85D68] border border-black/10 shadow-md rotate-3 flex items-center justify-center"
            >
              <span className="font-mono text-[10px] font-semibold tracking-widest text-[#F6F2E9] [writing-mode:vertical-rl]">
                BIG-AMAN
              </span>
            </div>

            <motion.button
              ref={cardRef}
              type="button"
              onClick={onOpenPassport}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              aria-label="Open Amanuel Bereket's Digital Passport"
              className="group relative w-[290px] sm:w-[340px] md:w-[370px] aspect-[3/4.15] rounded-l-[10px] rounded-r-[26px] passport-leather text-left shadow-[0_28px_60px_-14px_rgba(9,20,14,0.68),0_10px_24px_-8px_rgba(9,20,14,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F6D25B] cursor-pointer overflow-hidden"
            >
              {/* Left spine groove */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/25 via-white/10 to-transparent border-r border-white/10"
              />

              {/* Stitched perimeter frame */}
              <div
                aria-hidden="true"
                className="absolute inset-3 left-8 rounded-r-[18px] rounded-l-[4px] border border-dashed border-[#8EA3EB]/30 pointer-events-none"
              />

              {/* Cover foil typography and geometric monogram */}
              <div className="relative h-full pl-11 pr-7 py-8 sm:py-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.16em] text-[#CBD6FA]/85">
                    <span>{IDENTITY_DATA.developerIdentity.toUpperCase()}</span>
                    <span>{IDENTITY_DATA.location.toUpperCase()}</span>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="text-2xl sm:text-[28px] font-extrabold tracking-[0.06em] leading-[1.08] text-transparent bg-clip-text bg-gradient-to-b from-[#EFF3FF] via-[#CED8FA] to-[#98ABE8]">
                      DIGITAL
                      <br />
                      PASSPORT
                    </p>
                  </div>
                </div>

                {/* Centered tactile dot monogram */}
                <div className="my-auto py-4 flex flex-col items-center justify-center">
                  <ABDotEmblem />
                  <p className="mt-4 text-[11px] font-mono tracking-[0.14em] text-[#CBD6FA]/70">
                    AI &amp; SOFTWARE PORTFOLIO
                  </p>
                </div>

                {/* Bottom debossed holder name */}
                <div className="text-center">
                  <div className="mx-auto mb-3 w-12 h-px bg-[#9EB2F0]/35" />
                  <p className="text-xs sm:text-[13px] font-semibold tracking-[0.2em] text-[#E8EEFF]/90">
                    {IDENTITY_DATA.fullName.toUpperCase()}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#CBD6FA]/65 group-hover:text-[#F6D25B] transition-colors">
                    Click cover to open
                  </p>
                </div>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Right: Short, friendly welcome introduction */}
        <div className="lg:col-span-6 text-[#F6F2E9] max-w-xl mx-auto lg:mx-0">
          <p className="text-xs font-mono tracking-[0.14em] text-[#F6D25B]">
            PERSONAL DIGITAL IDENTITY · ETHIOPIA
          </p>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.12] text-balance text-[#F6F2E9]">
            Hey! Welcome to my digital space.
          </h1>

          <div className="mt-5 space-y-3.5 text-base sm:text-[17px] leading-relaxed text-[#F6F2E9]/88">
            <p>
              I&apos;m Amanuel — a Software Engineering student exploring AI and building software.
            </p>
            <p className="text-[#F6F2E9]/78">
              Take a look at what I&apos;m learning, creating, and working toward.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenPassport}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F6F2E9] text-[#1C1B18] text-sm font-bold tracking-tight shadow-lg hover:bg-white transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open My Passport</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenPassport}
              className="px-4 py-3 text-sm font-medium text-[#F6F2E9]/80 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B] rounded-lg cursor-pointer"
            >
              Skip intro
            </button>
          </div>

          {/* Quiet factual index preview — no pills, clean typographic separators */}
          <div className="mt-9 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#F6F2E9]/70 font-mono">
            <span>01 Identity</span>
            <span aria-hidden="true">·</span>
            <span>02 About</span>
            <span aria-hidden="true">·</span>
            <span>03 Skills</span>
            <span aria-hidden="true">·</span>
            <span>04 Projects &amp; GitHub</span>
            <span aria-hidden="true">·</span>
            <span>05 Journey</span>
            <span aria-hidden="true">·</span>
            <span>06 Contact</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
