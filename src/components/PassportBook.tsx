import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PASSPORT_PAGES,
  type PassportPageId,
} from '../data/passportData';
import type { UseGitHubDataResult } from '../hooks/useGitHubData';
import { IdentityPage } from './pages/IdentityPage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { JourneyPage } from './pages/JourneyPage';
import { ContactPage } from './pages/ContactPage';

interface PassportBookProps {
  activePage: PassportPageId;
  direction: number;
  github: UseGitHubDataResult;
  onSelectPage: (pageId: PassportPageId) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
}

const SPINE_STITCHES = [14, 32, 50, 68, 86];

export const PassportBook: React.FC<PassportBookProps> = ({
  activePage,
  direction,
  github,
  onSelectPage,
  onPrevPage,
  onNextPage,
}) => {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const currentIndex = PASSPORT_PAGES.findIndex((p) => p.id === activePage);
  const currentMeta = PASSPORT_PAGES[currentIndex] ?? PASSPORT_PAGES[0];
  const isFirst = currentIndex <= 0;
  const isLast = currentIndex >= PASSPORT_PAGES.length - 1;

  // Keyboard arrow navigation (ignores inputs & textareas)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight' && !isLast) {
        event.preventDefault();
        onNextPage();
      } else if (event.key === 'ArrowLeft' && !isFirst) {
        event.preventDefault();
        onPrevPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFirst, isLast, onNextPage, onPrevPage]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !bookRef.current) return;
    if (activePage === 'contact') {
      if (tilt.rotateX !== 0 || tilt.rotateY !== 0) {
        setTilt({ rotateX: 0, rotateY: 0 });
      }
      return;
    }
    const rect = bookRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 2.2).toFixed(2)),
      rotateY: Number((x * 2.6).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      if (dx < 0 && !isLast) {
        onNextPage();
      } else if (dx > 0 && !isFirst) {
        onPrevPage();
      }
    }
  };

  const renderSpread = () => {
    switch (activePage) {
      case 'identity':
        return <IdentityPage github={github} onNavigate={onSelectPage} />;
      case 'about':
        return <AboutPage onNavigate={onSelectPage} />;
      case 'skills':
        return <SkillsPage />;
      case 'projects':
        return <ProjectsPage github={github} />;
      case 'journey':
        return <JourneyPage />;
      case 'contact':
        return <ContactPage />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 w-full max-w-[1140px] mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-8"
    >
      {/* 3D Perspective Stage */}
      <div style={{ perspective: '1600px' }}>
        <motion.div
          ref={bookRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          animate={{
            rotateX: tilt.rotateX,
            rotateY: tilt.rotateY,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
          className="relative rounded-[22px] sm:rounded-[26px] p-[5px] sm:p-[6px] bg-[#1F2F78] shadow-[0_32px_68px_-16px_rgba(7,18,12,0.72),0_12px_28px_-10px_rgba(7,18,12,0.48)]"
        >
          {/* Subtle peeking paper bookmark tab at top edge */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-3 right-20 w-24 h-3 rounded-t-md bg-[#EFECE3] border-x border-t border-black/15"
          />

          {/* Inner Document Spread */}
          <div className="relative overflow-hidden rounded-[18px] sm:rounded-[21px] bg-[#F5F1E8]">
            {/* Realistic stitched center spine visible on desktop 2-page spread */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-20 w-[3px] bg-gradient-to-b from-[#1F2F78]/35 via-[#1C1B18]/18 to-[#1F2F78]/35"
            >
              {SPINE_STITCHES.map((topPercent) => (
                <span
                  key={topPercent}
                  style={{ top: `${topPercent}%` }}
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-[#FAF7F1] shadow-[0_0_2px_rgba(0,0,0,0.45)]"
                />
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={activePage}
                custom={direction}
                initial={{
                  opacity: 0,
                  x: direction >= 0 ? 28 : -28,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: direction >= 0 ? -24 : 24,
                }}
                transition={{
                  duration: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {renderSpread()}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Bottom Interactive Passport Page Indicator & Turn Controls */}
      <nav
        aria-label="Passport page controls"
        className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="flex items-center gap-2 order-2 sm:order-1">
          <button
            type="button"
            onClick={onPrevPage}
            disabled={isFirst}
            aria-label="Previous passport page"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1A3B28]/85 hover:bg-[#142F20] disabled:opacity-40 disabled:cursor-not-allowed text-[#F6F2E9] border border-white/15 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={onNextPage}
            disabled={isLast}
            aria-label="Next passport page"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1A3B28]/85 hover:bg-[#142F20] disabled:opacity-40 disabled:cursor-not-allowed text-[#F6F2E9] border border-white/15 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B]"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Animated Page Tabs */}
        <div className="order-1 sm:order-2 flex items-center gap-1 p-1 rounded-xl bg-[#1A3B28]/85 border border-white/15 backdrop-blur-sm overflow-x-auto max-w-full">
          {PASSPORT_PAGES.map((page) => {
            const isActive = page.id === activePage;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => onSelectPage(page.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B] ${
                  isActive ? 'text-[#1C1B18]' : 'text-[#F6F2E9]/80 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="passport-active-page"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#F6F2E9] shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="font-mono tabular-nums text-[11px] opacity-75">
                    {page.pageNumber}
                  </span>
                  <span className="hidden md:inline font-semibold">{page.shortTitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Quiet page indicator readout */}
        <div className="hidden lg:flex items-center gap-2 order-3 text-xs font-mono tabular-nums text-[#F6F2E9]/75 whitespace-nowrap shrink-0">
          <span>
            Page {currentMeta.pageNumber} / 0{PASSPORT_PAGES.length}
          </span>
        </div>
      </nav>
    </motion.div>
  );
};
