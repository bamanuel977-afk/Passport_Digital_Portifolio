import React, { useState } from 'react';
import { SKILL_CATEGORIES, type SkillLevel } from '../../data/passportData';

const LEVEL_DEFINITIONS: { level: SkillLevel; meaning: string }[] = [
  { level: 'Project experience', meaning: 'Applied directly while building hands-on software.' },
  { level: 'Practicing', meaning: 'Actively sharpening through regular exercises and code.' },
  { level: 'Familiar with', meaning: 'Comfortable using in coursework and day-to-day workflows.' },
  { level: 'Learning', meaning: 'Currently studying fundamentals and exploring concepts.' },
];

export const SkillsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const totalSkills = SKILL_CATEGORIES.reduce((sum, cat) => sum + cat.skills.length, 0);
  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[620px]">
      {/* LEFT PAGE: Warm Ochre Pigment Paper inspired by reference Page 04 */}
      <section
        aria-label="Technical skills overview and honest level guide"
        className="relative bg-[#EBC137] text-[#1C1B18] p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 spine-left-shadow" />

        <div>
          <div className="flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] text-[#1C1B18]/80">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#1C1B18] text-[#F5F1E8] font-semibold">
              Nº 03
            </span>
            <span>TECHNICAL SKILLS</span>
          </div>

          <div className="mt-7">
            <p className="text-6xl sm:text-7xl font-extrabold tracking-tight tabular-nums leading-none text-[#1C1B18]">
              {SKILL_CATEGORIES.length}
            </p>
            <p className="mt-3 font-serif text-xl sm:text-2xl leading-snug text-[#1C1B18] text-balance">
              core domains across {totalSkills} technologies I am learning and practicing.
            </p>
          </div>

          <div className="mt-6 h-px bg-[#1C1B18]/25" />

          {/* Honest progression legend — no fake percentages */}
          <div className="mt-6">
            <p className="text-[11px] font-mono font-semibold tracking-[0.12em] text-[#1C1B18]/80">
              HONEST SKILL LABELS
            </p>
            <dl className="mt-3 space-y-3">
              {LEVEL_DEFINITIONS.map((item) => (
                <div key={item.level} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
                  <dt className="sm:col-span-5 text-xs font-mono font-semibold text-[#1C1B18]">
                    {item.level}
                  </dt>
                  <dd className="sm:col-span-7 text-xs text-[#1C1B18]/82 leading-relaxed">
                    {item.meaning}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p className="mt-8 text-xs font-medium text-[#1C1B18]/80 leading-relaxed">
          No inflated percentages or expert claims — this ledger reflects what I actively study and
          practice as a Software Engineering student.
        </p>
      </section>

      {/* RIGHT PAGE: Filterable Technical Skills Ledger */}
      <section
        aria-label="Categorized technical skills list"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col border-t lg:border-t-0 lg:border-l border-[#1C1B18]/12"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 spine-right-shadow" />

        <div>
          <h2 className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1C1B18]">
            Toolkit &amp; active study areas.
          </h2>
          <p className="mt-1 text-xs font-mono tracking-[0.06em] text-[#5A564D]">
            FILTER BY CATEGORY TO INSPECT EACH DISCIPLINE
          </p>

          {/* Interactive filter tabs (functional buttons, cleanly segmented) */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mt-4 flex flex-wrap gap-1.5 pb-4 border-b border-[#1C1B18]/14"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] ${
                selectedCategory === 'all'
                  ? 'bg-[#1C1B18] text-[#F5F1E8]'
                  : 'text-[#4A463E] hover:bg-[#1C1B18]/8 hover:text-[#1C1B18]'
              }`}
            >
              All ({totalSkills})
            </button>

            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] ${
                  selectedCategory === category.id
                    ? 'bg-[#1C1B18] text-[#F5F1E8]'
                    : 'text-[#4A463E] hover:bg-[#1C1B18]/8 hover:text-[#1C1B18]'
                }`}
              >
                {category.title === 'AI & AI Integration'
                  ? 'AI Integration'
                  : category.title === 'Application Development'
                    ? 'App Dev'
                    : category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable clean taxonomy list — zero pill clutter */}
        <div className="mt-4 flex-1 overflow-y-auto passport-scroll lg:max-h-[420px] pr-1 space-y-5">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#1C1B18]/15">
                <h3 className="text-sm font-bold text-[#1C1B18] tracking-tight">
                  {category.title}
                </h3>
                <span className="text-[11px] font-mono tabular-nums text-[#5A564D]">
                  {category.skills.length} {category.skills.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#5A564D]">{category.summary}</p>

              <ul className="mt-2 divide-y divide-[#1C1B18]/8">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="py-2 flex items-baseline justify-between gap-3 text-sm"
                  >
                    <span className="font-medium text-[#1C1B18]">{skill.name}</span>
                    <span className="text-xs font-mono text-[#283B89] whitespace-nowrap shrink-0">
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
