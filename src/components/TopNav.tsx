import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PassportPageId } from '../data/passportData';

interface NavLinkItem {
  label: string;
  pageId: PassportPageId;
}

const NAV_ITEMS: NavLinkItem[] = [
  { label: 'Home', pageId: 'identity' },
  { label: 'About', pageId: 'about' },
  { label: 'Projects', pageId: 'projects' },
  { label: 'Skills', pageId: 'skills' },
  { label: 'Journey', pageId: 'journey' },
  { label: 'Contact', pageId: 'contact' },
];

interface TopNavProps {
  isOpen: boolean;
  activePage: PassportPageId;
  onSelectPage: (pageId: PassportPageId) => void;
  onToggleCover: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  isOpen,
  activePage,
  onSelectPage,
  onToggleCover,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (pageId: PassportPageId) => {
    onSelectPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="relative z-30 w-full">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('identity')}
          className="text-base sm:text-lg font-bold tracking-tight text-[#F6F2E9] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B] rounded-sm"
        >
          Amanuel Bereket
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Passport navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = isOpen && activePage === item.pageId;
            return (
              <button
                key={item.pageId}
                type="button"
                onClick={() => handleNavClick(item.pageId)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B] rounded-sm ${
                  isCurrent
                    ? 'text-[#F6F2E9]'
                    : 'text-[#F6F2E9]/75 hover:text-[#F6F2E9]'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#F6D25B] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleCover}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#1C1B18] bg-[#F6F2E9] hover:bg-white rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B]"
          >
            {isOpen ? 'Close Cover' : 'Open Passport'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F6F2E9] hover:bg-white/10 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D25B]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mx-4 mb-3 rounded-2xl bg-[#1D3E2B]/95 backdrop-blur-md border border-white/15 p-4 shadow-2xl">
          <nav aria-label="Mobile passport navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isCurrent = isOpen && activePage === item.pageId;
              return (
                <button
                  key={item.pageId}
                  type="button"
                  onClick={() => handleNavClick(item.pageId)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isCurrent
                      ? 'bg-[#F6F2E9] text-[#1C1B18]'
                      : 'text-[#F6F2E9]/90 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-white/15">
              <button
                type="button"
                onClick={() => {
                  onToggleCover();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-3 py-2.5 rounded-lg text-sm font-semibold text-[#1C1B18] bg-[#F6D25B] hover:bg-[#f8db78] transition-colors"
              >
                {isOpen ? 'Close Passport Cover' : 'Open My Passport'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
