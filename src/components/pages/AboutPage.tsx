import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_PARAGRAPHS, IDENTITY_DATA, type PassportPageId } from '../../data/passportData';

interface AboutPageProps {
  onNavigate: (pageId: PassportPageId) => void;
}

const FOCUS_PILLARS = [
  {
    index: '01',
    title: 'Python & Backend Foundations',
    note: 'Building clear server-side logic with Python, FastAPI, and relational databases.',
  },
  {
    index: '02',
    title: 'AI Exploration & Integration',
    note: 'Learning how intelligent systems work using tools like Ollama and Groq API.',
  },
  {
    index: '03',
    title: 'Practical Software Projects',
    note: 'Turning ideas into desktop, Android, and automation concepts to learn by doing.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[620px]">
      {/* LEFT PAGE: Editorial Reflection & Core Interests */}
      <section
        aria-label="About summary and focus areas"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 spine-left-shadow" />

        <div>
          <div className="flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] text-[#5A564D]">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#1C1B18] text-[#F5F1E8] font-semibold">
              Nº 02
            </span>
            <span>ABOUT ME</span>
          </div>

          <h2 className="mt-7 font-serif text-3xl sm:text-[34px] font-semibold tracking-tight leading-[1.18] text-[#1C1B18] text-balance">
            Curious about intelligent systems and practical software.
          </h2>

          <p className="mt-4 text-sm text-[#5A564D] leading-relaxed">
            {IDENTITY_DATA.education} · {IDENTITY_DATA.location}
          </p>

          {/* Clean editorial focus pillars separated by hairline dividers */}
          <div className="mt-8 divide-y divide-[#1C1B18]/12 border-y border-[#1C1B18]/12">
            {FOCUS_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-4 flex gap-4 items-start">
                <span className="text-xs font-mono tabular-nums text-[#3B50DE] font-semibold pt-0.5">
                  {pillar.index}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#1C1B18]">{pillar.title}</h3>
                  <p className="mt-1 text-[13px] text-[#4A463E] leading-relaxed">{pillar.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quiet archival footer note */}
        <div className="mt-8 flex items-center justify-between gap-4 text-xs text-[#5A564D]">
          <span className="font-mono">DEVELOPER HANDLE · {IDENTITY_DATA.developerIdentity}</span>
          <span className="font-serif italic text-[#1C1B18]">Growing through code</span>
        </div>
      </section>

      {/* RIGHT PAGE: Exact About Me Introduction */}
      <section
        aria-label="About Amanuel Bereket"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#1C1B18]/12"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 spine-right-shadow" />

        <div className="sm:pr-4">
          <p className="text-[11px] font-mono tracking-[0.14em] text-[#5A564D]">
            PERSONAL INTRODUCTION
          </p>

          <div className="mt-5 space-y-4 text-[15px] sm:text-[15.5px] leading-[1.72] text-[#24221E] max-w-[62ch]">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={idx === 0 ? 'font-medium text-[#1C1B18]' : 'text-[#2E2C27]'}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#1C1B18]/12 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-serif text-base font-semibold text-[#1C1B18]">
              {IDENTITY_DATA.fullName}
            </p>
            <p className="text-xs font-mono text-[#5A564D] mt-0.5">
              {IDENTITY_DATA.currentFocus}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('skills')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1B18] text-[#F5F1E8] text-xs font-semibold hover:bg-[#283B89] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] cursor-pointer"
          >
            <span>Explore Technical Skills</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
