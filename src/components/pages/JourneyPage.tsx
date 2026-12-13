import React from 'react';
import { JOURNEY_STEPS } from '../../data/passportData';

export const JourneyPage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[620px]">
      {/* LEFT PAGE: Electric Cobalt Editorial Spread inspired by reference Page 05 */}
      <section
        aria-label="Learning direction overview"
        className="relative bg-[#3B50DE] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 spine-left-shadow" />

        <div>
          <div className="flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] text-white/85">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#F5F1E8] text-[#283B89] font-semibold">
              Nº 05
            </span>
            <span>MY JOURNEY</span>
          </div>

          <div className="mt-8">
            <p className="text-sm font-medium text-white/85">Step by step, building toward</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-[46px] font-semibold leading-[1.08] tracking-tight text-balance">
              <span className="block text-white">AI Engineering</span>
              <span className="block text-[#F6D25B]">&amp; software craft.</span>
            </h2>
          </div>

          {/* Original compass/progression SVG supporting the journey theme */}
          <div className="mt-8 flex justify-center sm:justify-start">
            <svg
              viewBox="0 0 280 140"
              className="w-full max-w-[280px] h-auto"
              role="img"
              aria-label="Progression diagram from software engineering foundations to AI engineering"
            >
              <line
                x1="24"
                y1="108"
                x2="256"
                y2="28"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d="M 24 108 C 84 102, 120 76, 172 58 C 204 47, 232 36, 256 28"
                fill="none"
                stroke="#F6D25B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Milestone nodes */}
              <circle cx="24" cy="108" r="5" fill="#FFFFFF" />
              <circle cx="96" cy="86" r="5" fill="#FFFFFF" fillOpacity="0.85" />
              <circle cx="172" cy="58" r="5.5" fill="#F6D25B" />
              <circle cx="256" cy="28" r="7" fill="#F6D25B" />
              <circle
                cx="256"
                cy="28"
                r="13"
                fill="none"
                stroke="#F6D25B"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />

              <text
                x="18"
                y="128"
                fill="rgba(255,255,255,0.82)"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                FOUNDATIONS
              </text>
              <text
                x="130"
                y="80"
                fill="rgba(255,255,255,0.82)"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                BACKEND &amp; DATA
              </text>
              <text
                x="186"
                y="16"
                fill="#F6D25B"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                AI ENGINEER GOAL
              </text>
            </svg>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/20">
          <p className="text-sm text-white/90 leading-relaxed">
            Every chapter builds on fundamentals: university study, clean code, databases, AI tools,
            and hands-on project experiments.
          </p>
          <p className="mt-2 text-xs font-mono tracking-[0.08em] text-[#F6D25B]">
            WOLKITE UNIVERSITY · ETHIOPIA
          </p>
        </div>
      </section>

      {/* RIGHT PAGE: Clean Chronological Milestone Timeline (No invented dates) */}
      <section
        aria-label="Development journey timeline"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col border-t lg:border-t-0 lg:border-l border-[#1C1B18]/12"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 spine-right-shadow" />

        <div>
          <h3 className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1C1B18]">
            Development timeline.
          </h3>
          <p className="mt-1 text-xs font-mono tracking-[0.06em] text-[#5A564D]">
            SEVEN MILESTONES SHAPING MY PATH
          </p>
        </div>

        <ol className="mt-5 flex-1 overflow-y-auto passport-scroll lg:max-h-[455px] pr-2 space-y-4">
          {JOURNEY_STEPS.map((item, idx) => {
            const isLast = idx === JOURNEY_STEPS.length - 1;
            return (
              <li key={item.step} className="relative pl-9">
                {/* Vertical connector line */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-6 bottom-[-18px] w-px bg-[#1C1B18]/18"
                  />
                )}

                {/* Numbered milestone marker */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0.5 w-6 h-6 rounded-full text-[10px] font-mono font-semibold tabular-nums flex items-center justify-center ${
                    isLast
                      ? 'bg-[#3B50DE] text-white'
                      : 'bg-[#EAE4D7] text-[#1C1B18] border border-[#1C1B18]/18'
                  }`}
                >
                  {item.step}
                </span>

                <div className="pb-3 border-b border-[#1C1B18]/10 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <h4 className="text-sm font-bold text-[#1C1B18] leading-snug">{item.title}</h4>
                    <span className="text-[11px] font-mono text-[#283B89]">{item.stage}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A463E] leading-relaxed">{item.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
};
