import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  RefreshCw,
  Star,
} from 'lucide-react';
import { IDENTITY_DATA, PROJECTS } from '../../data/passportData';
import type { UseGitHubDataResult } from '../../hooks/useGitHubData';

interface ProjectsPageProps {
  github: UseGitHubDataResult;
}

type RightTab = 'dossier' | 'github';

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ github }) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [rightTab, setRightTab] = useState<RightTab>('dossier');

  const selectedProject = PROJECTS[selectedIndex];

  const handleSelectProject = (index: number) => {
    setSelectedIndex(index);
    setRightTab('dossier');
  };

  const handlePrevProject = () => {
    setSelectedIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
    setRightTab('dossier');
  };

  const handleNextProject = () => {
    setSelectedIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
    setRightTab('dossier');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[620px]">
      {/* LEFT PAGE: Coral Editorial Project Index inspired by reference Page 02 */}
      <section
        aria-label="Selected software projects index"
        className="relative bg-[#EC636B] text-[#1C1B18] p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 spine-left-shadow" />

        <div>
          <div className="flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] text-[#1C1B18]/85">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#1C1B18] text-[#F5F1E8] font-semibold">
              Nº 04
            </span>
            <span>PROJECTS</span>
          </div>

          <div className="mt-5 flex items-baseline gap-4">
            <span className="text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums leading-none text-[#1C1B18]">
              {PROJECTS.length}
            </span>
            <p className="font-serif text-lg sm:text-xl leading-snug text-[#1C1B18]">
              concepts &amp; active builds.
            </p>
          </div>

          {/* Interactive Project Selector Ledger */}
          <div
            role="listbox"
            aria-label="Select a project to inspect"
            className="mt-6 divide-y divide-[#1C1B18]/18 border-y border-[#1C1B18]/18"
          >
            {PROJECTS.map((project, index) => {
              const isSelected = index === selectedIndex && rightTab === 'dossier';
              return (
                <button
                  key={project.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectProject(index)}
                  className={`w-full text-left py-3 px-2.5 -mx-2.5 rounded-md transition-colors flex items-baseline justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1B18] ${
                    isSelected
                      ? 'bg-[#1C1B18] text-[#F5F1E8]'
                      : 'hover:bg-[#1C1B18]/10 text-[#1C1B18]'
                  }`}
                >
                  <div className="min-w-0 flex items-baseline gap-2.5">
                    <span
                      className={`text-[11px] font-mono tabular-nums shrink-0 ${
                        isSelected ? 'text-[#F6D25B]' : 'text-[#1C1B18]/70'
                      }`}
                    >
                      {project.code}
                    </span>
                    <span className="text-sm font-bold truncate">{project.name}</span>
                  </div>
                  <span
                    className={`text-[11px] font-mono whitespace-nowrap shrink-0 ${
                      isSelected ? 'text-[#F5F1E8]/80' : 'text-[#1C1B18]/75'
                    }`}
                  >
                    {project.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-xs text-[#1C1B18]/85 leading-relaxed">
          All statuses are listed honestly. Unfinished ideas and experiments are marked as concepts
          or works in progress rather than completed releases.
        </p>
      </section>

      {/* RIGHT PAGE: Selected Project Dossier + Live GitHub Feed */}
      <section
        aria-label="Project details and live GitHub repositories"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col border-t lg:border-t-0 lg:border-l border-[#1C1B18]/12"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 spine-right-shadow" />

        {/* Interactive Tab Switcher: Project Dossier vs Live GitHub */}
        <div
          role="tablist"
          aria-label="Projects view mode"
          className="flex items-center gap-1 p-1 rounded-lg bg-[#EAE4D7] border border-[#1C1B18]/10 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={rightTab === 'dossier'}
            onClick={() => setRightTab('dossier')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] ${
              rightTab === 'dossier'
                ? 'bg-[#1C1B18] text-[#F5F1E8] shadow-sm'
                : 'text-[#4A463E] hover:text-[#1C1B18]'
            }`}
          >
            Project Entry
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={rightTab === 'github'}
            onClick={() => setRightTab('github')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] ${
              rightTab === 'github'
                ? 'bg-[#1C1B18] text-[#F5F1E8] shadow-sm'
                : 'text-[#4A463E] hover:text-[#1C1B18]'
            }`}
          >
            Live GitHub
            {github.data?.repos ? ` (${github.data.repos.length})` : ''}
          </button>
        </div>

        {rightTab === 'dossier' ? (
          <div className="mt-6 flex-1 flex flex-col justify-between">
            <div>
              {/* Quiet metadata line — unboxed text with typographic separators */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5A564D]">
                <span>Entry {selectedProject.code}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#283B89]">{selectedProject.status}</span>
              </div>

              <h2 className="mt-3 text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1C1B18] text-balance leading-tight">
                {selectedProject.name}
              </h2>

              <p className="mt-4 text-[15px] leading-[1.7] text-[#2E2C27]">
                {selectedProject.summary}
              </p>

              {/* Focus areas cleanly listed without pill boxes */}
              <div className="mt-6 pt-5 border-t border-[#1C1B18]/12">
                <p className="text-[11px] font-mono tracking-[0.12em] text-[#5A564D]">
                  CORE FOCUS AREAS
                </p>
                <p className="mt-2 text-sm font-medium text-[#1C1B18]">
                  {selectedProject.focusAreas.join('  ·  ')}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#1C1B18]/12">
                <p className="text-[11px] font-mono tracking-[0.12em] text-[#5A564D]">
                  PUBLIC AVAILABILITY
                </p>
                <p className="mt-2 text-xs text-[#4A463E] leading-relaxed">
                  No standalone live demo link is attached for this entry yet. Switch to the{' '}
                  <button
                    type="button"
                    onClick={() => setRightTab('github')}
                    className="font-semibold text-[#283B89] underline underline-offset-4 hover:text-[#1C1B18] cursor-pointer"
                  >
                    Live GitHub
                  </button>{' '}
                  tab to browse verified public repositories on{' '}
                  <a
                    href={IDENTITY_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#283B89] underline underline-offset-4 hover:text-[#1C1B18]"
                  >
                    @{IDENTITY_DATA.githubUsername}
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Project entry prev/next controls */}
            <div className="mt-8 pt-4 border-t border-[#1C1B18]/12 flex items-center justify-between gap-4">
              <span className="text-xs font-mono tabular-nums text-[#5A564D]">
                {selectedIndex + 1} / {PROJECTS.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevProject}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#1C1B18]/18 text-xs font-semibold text-[#1C1B18] hover:bg-[#1C1B18]/6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextProject}
                  aria-label="Next project"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#1C1B18]/18 text-xs font-semibold text-[#1C1B18] hover:bg-[#1C1B18]/6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89]"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* LIVE GITHUB TAB */
          <div className="mt-5 flex-1 flex flex-col min-h-0">
            {/* GitHub Profile Strip */}
            <div className="pb-4 border-b border-[#1C1B18]/14 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {github.data?.profile.avatarUrl ? (
                  <img
                    src={github.data.profile.avatarUrl}
                    alt={`GitHub avatar for ${IDENTITY_DATA.githubUsername}`}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-[#1C1B18]/15 shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#283B89] text-[#F5F1E8] flex items-center justify-center text-xs font-bold shrink-0">
                    AB
                  </div>
                )}
                <div className="min-w-0">
                  <a
                    href={github.data?.profile.htmlUrl || IDENTITY_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#1C1B18] hover:text-[#283B89] transition-colors truncate"
                  >
                    <span>@{github.data?.profile.login || IDENTITY_DATA.githubUsername}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  {github.data?.profile ? (
                    <p className="text-xs font-mono tabular-nums text-[#5A564D]">
                      {github.data.profile.publicRepos} public repos ·{' '}
                      {github.data.profile.followers} followers ·{' '}
                      {github.data.profile.following} following
                    </p>
                  ) : (
                    <p className="text-xs font-mono text-[#5A564D]">GitHub REST API</p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={github.refresh}
                disabled={github.loading}
                aria-label="Refresh GitHub repositories"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#1C1B18]/15 text-xs font-medium text-[#1C1B18] hover:bg-[#1C1B18]/6 disabled:opacity-50 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89]"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${github.loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            {github.data?.profile.bio && (
              <p className="mt-3 text-xs text-[#4A463E] leading-relaxed">
                {github.data.profile.bio}
              </p>
            )}

            {/* Loading / Error / Empty / Repos list */}
            <div className="mt-4 flex-1 overflow-y-auto passport-scroll lg:max-h-[360px] pr-1">
              {github.loading && !github.data && (
                <div className="space-y-3 py-2" aria-live="polite">
                  {[0, 1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="py-3 border-b border-[#1C1B18]/10 animate-pulse space-y-2"
                    >
                      <div className="h-3.5 w-40 rounded bg-[#1C1B18]/12" />
                      <div className="h-3 w-full rounded bg-[#1C1B18]/8" />
                    </div>
                  ))}
                </div>
              )}

              {!github.loading && github.error && (
                <div
                  role="alert"
                  className="mt-2 p-4 rounded-lg border border-[#C83E4D]/30 bg-[#C83E4D]/6"
                >
                  <p className="text-sm font-semibold text-[#8E2330]">
                    {github.rateLimited
                      ? 'GitHub API rate limit reached'
                      : 'Unable to load GitHub repositories'}
                  </p>
                  <p className="mt-1 text-xs text-[#4A463E] leading-relaxed">{github.error}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={github.refresh}
                      className="px-3 py-1.5 rounded-md bg-[#1C1B18] text-[#F5F1E8] text-xs font-semibold hover:bg-[#283B89] transition-colors cursor-pointer"
                    >
                      Try again
                    </button>
                    <a
                      href={IDENTITY_DATA.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#283B89] hover:underline"
                    >
                      <span>Open GitHub profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {!github.loading && !github.error && github.data && github.data.repos.length === 0 && (
                <div className="py-8 text-center">
                  <p className="text-sm font-semibold text-[#1C1B18]">
                    No public repositories listed yet.
                  </p>
                  <p className="mt-1 text-xs text-[#5A564D]">
                    Public repositories added to @{IDENTITY_DATA.githubUsername} will appear here
                    automatically.
                  </p>
                  <a
                    href={IDENTITY_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#283B89] hover:underline"
                  >
                    <span>Visit GitHub profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {github.data && github.data.repos.length > 0 && (
                <ul className="divide-y divide-[#1C1B18]/12">
                  {github.data.repos.map((repo) => (
                    <li key={repo.id} className="py-3.5 first:pt-1">
                      <div className="flex items-start justify-between gap-3">
                        <a
                          href={repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-sm font-bold text-[#1C1B18] hover:text-[#283B89] transition-colors break-words"
                        >
                          <span>{repo.name}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-65 group-hover:opacity-100" />
                        </a>

                        <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums text-[#5A564D] shrink-0">
                          <Star className="w-3 h-3" />
                          <span>{repo.stargazersCount}</span>
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#4A463E] leading-relaxed">
                        {repo.description || 'No description provided on GitHub yet.'}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[#5A564D]">
                        <span>{repo.language || 'Repository'}</span>
                        {repo.fork && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Fork</span>
                          </>
                        )}
                        {repo.updatedAt && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              Updated{' '}
                              {new Date(repo.updatedAt).toLocaleDateString('en-US', {
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
