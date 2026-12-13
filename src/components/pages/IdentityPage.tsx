import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ImagePlus, RotateCcw } from 'lucide-react';
import { IDENTITY_DATA, type PassportPageId } from '../../data/passportData';
import type { UseGitHubDataResult } from '../../hooks/useGitHubData';

interface IdentityPageProps {
  github: UseGitHubDataResult;
  onNavigate: (pageId: PassportPageId) => void;
}

export const IdentityPage: React.FC<IdentityPageProps> = ({ github, onNavigate }) => {
  const [portraitSrc, setPortraitSrc] = useState<string>(IDENTITY_DATA.portraitPath);
  const [portraitLoaded, setPortraitLoaded] = useState<boolean>(false);
  const [portraitFailed, setPortraitFailed] = useState<boolean>(false);
  const [customPreviewUrl, setCustomPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (customPreviewUrl) {
        URL.revokeObjectURL(customPreviewUrl);
      }
    };
  }, [customPreviewUrl]);

  const handleLocalPreview = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    if (customPreviewUrl) {
      URL.revokeObjectURL(customPreviewUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setCustomPreviewUrl(objectUrl);
    setPortraitSrc(objectUrl);
    setPortraitFailed(false);
    setPortraitLoaded(true);
  };

  const resetPreview = () => {
    if (customPreviewUrl) {
      URL.revokeObjectURL(customPreviewUrl);
      setCustomPreviewUrl(null);
    }
    setPortraitSrc(IDENTITY_DATA.portraitPath);
    setPortraitLoaded(false);
    setPortraitFailed(false);
  };

  const showImage = !portraitFailed;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[620px]">
      {/* LEFT PAGE: Portrait + Primary Identity */}
      <section
        aria-label="Identity portrait and primary details"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 spine-left-shadow" />

        <div>
          {/* Page header index */}
          <div className="flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] text-[#5A564D]">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#1C1B18] text-[#F5F1E8] font-semibold">
              Nº 01
            </span>
            <span>IDENTITY</span>
          </div>

          {/* Portrait + Quick Identity Ledger */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            {/* Passport Portrait Area */}
            <div className="sm:col-span-6">
              <div className="relative pr-2 pb-2">
                {/* Warm coral registration shadow inspired by reference page 01 */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 left-2 right-0 bottom-0 bg-[#E85D68]/85 rounded-sm"
                />

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#EFECE3] border border-[#283B89]/25">
                  {/* Corner registration marks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 z-10 w-3 h-3 border-t-2 border-l-2 border-[#3B50DE]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-2 z-10 w-3 h-3 border-t-2 border-r-2 border-[#3B50DE]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 left-2 z-10 w-3 h-3 border-b-2 border-l-2 border-[#3B50DE]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 right-2 z-10 w-3 h-3 border-b-2 border-r-2 border-[#3B50DE]"
                  />

                  {showImage && (
                    <img
                      src={portraitSrc}
                      alt="Portrait of Amanuel Bereket"
                      referrerPolicy="no-referrer"
                      onLoad={() => setPortraitLoaded(true)}
                      onError={() => {
                        setPortraitLoaded(false);
                        setPortraitFailed(true);
                      }}
                      className={`h-full w-full object-cover object-top transition-opacity duration-200 ${
                        portraitLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}

                  {/* Clearly labeled honest placeholder when real photograph is not yet uploaded */}
                  {(!portraitLoaded || portraitFailed) && (
                    <div className="absolute inset-0 flex flex-col items-center justify-between p-4 text-center bg-[radial-gradient(#3B50DE_0.8px,transparent_0.8px)] [background-size:9px_9px] bg-[#F5F2EA]">
                      <span className="mt-1 text-[10px] font-mono tracking-[0.12em] text-[#283B89] bg-[#F5F2EA]/95 px-2 py-0.5">
                        PHOTO PLACEHOLDER
                      </span>

                      <div className="my-auto flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-[#3B50DE] text-[#F5F1E8] flex items-center justify-center font-extrabold text-xl tracking-wider shadow-sm">
                          AB
                        </div>
                        <div className="mt-2 w-24 h-10 rounded-t-full bg-[#3B50DE]/90" />
                      </div>

                      <div className="w-full bg-[#F5F2EA]/95 py-1.5 px-2 border border-[#283B89]/15">
                        <p className="text-[10px] font-medium text-[#1C1B18] leading-snug">
                          Replace with Amanuel&apos;s photo
                        </p>
                        <p className="text-[9px] font-mono text-[#5A564D] mt-0.5 truncate">
                          /public/amanuel-portrait.jpg
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Subtle local preview control so Amanuel can test his real photo immediately */}
              <div className="mt-2.5 flex items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLocalPreview}
                  className="sr-only"
                  aria-label="Preview your real photograph in the passport portrait frame"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#283B89] hover:text-[#1C1B18] underline-offset-4 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] rounded-sm cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>{customPreviewUrl ? 'Change preview photo' : 'Preview your photo'}</span>
                </button>
                {customPreviewUrl && (
                  <button
                    type="button"
                    onClick={resetPreview}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5A564D] hover:text-[#1C1B18] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            {/* Side Identity Ledger */}
            <div className="sm:col-span-6 space-y-4 pt-1">
              <div className="pb-3 border-b border-[#1C1B18]/12">
                <p className="text-[10px] font-mono tracking-[0.14em] text-[#5A564D]">
                  DEVELOPER IDENTITY
                </p>
                <p className="mt-1 text-lg font-bold text-[#3B50DE] tracking-tight">
                  {IDENTITY_DATA.developerIdentity}
                </p>
              </div>

              <div className="pb-3 border-b border-[#1C1B18]/12">
                <p className="text-[10px] font-mono tracking-[0.14em] text-[#5A564D]">
                  DIRECTION
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1C1B18]">
                  {IDENTITY_DATA.direction}
                </p>
              </div>

              <div className="pb-3 border-b border-[#1C1B18]/12">
                <p className="text-[10px] font-mono tracking-[0.14em] text-[#5A564D]">
                  LOCATION
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1C1B18]">
                  {IDENTITY_DATA.location}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-mono tracking-[0.14em] text-[#5A564D]">
                  CURRENT PATH
                </p>
                <p className="mt-1 text-sm font-medium text-[#1C1B18] leading-snug">
                  {IDENTITY_DATA.currentFocus}
                </p>
              </div>
            </div>
          </div>

          {/* Bold Display Name (homage to reference identity page typography) */}
          <div className="mt-7">
            <h1 className="text-3xl sm:text-[34px] font-extrabold tracking-tight leading-none text-[#3B50DE] [text-shadow:2px_2px_0px_rgba(232,93,104,0.68)]">
              {IDENTITY_DATA.fullName.toUpperCase()}
            </h1>
          </div>
        </div>

        {/* Lower Identity Statement Plate (No MRZ, No fake passport numbers) */}
        <div className="mt-6 pt-5 border-t border-[#1C1B18]/12">
          <div className="rounded-lg bg-[#EAE4D7]/80 px-4 py-3.5 border border-[#1C1B18]/8">
            <p className="text-[10px] font-mono tracking-[0.14em] text-[#5A564D]">
              PERSONAL STATEMENT
            </p>
            <p className="mt-1 font-serif italic text-base sm:text-[17px] text-[#1C1B18] leading-snug">
              &ldquo;{IDENTITY_DATA.statement}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* RIGHT PAGE: Background, GitHub Link & Passport Index */}
      <section
        aria-label="Education, GitHub profile, and chapter index"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#1C1B18]/12"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 spine-right-shadow" />

        {/* Subtle vertical margin dot-lettering echoing the reference book */}
        <div
          aria-hidden="true"
          className="hidden sm:flex pointer-events-none absolute top-10 right-3.5 flex-col items-center gap-1 font-mono text-[10px] tracking-[0.25em] text-[#1C1B18]/28 [writing-mode:vertical-rl]"
        >
          BIG-AMAN
        </div>

        <div className="sm:pr-5">
          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1C1B18] text-balance leading-tight">
            DIGITAL IDENTITY &amp; PORTFOLIO
          </h2>
          <p className="mt-2.5 text-sm sm:text-[15px] text-[#4A463E] leading-relaxed">
            A structured record of my background, technical foundations, software projects, and
            ongoing growth toward AI Engineering.
          </p>

          {/* Clean hairline-ruled identity details */}
          <dl className="mt-6 divide-y divide-[#1C1B18]/12 border-y border-[#1C1B18]/12">
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <dt className="text-xs font-mono tracking-[0.08em] text-[#5A564D]">Education</dt>
              <dd className="text-sm font-semibold text-[#1C1B18] sm:text-right">
                {IDENTITY_DATA.education}
              </dd>
            </div>

            <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <dt className="text-xs font-mono tracking-[0.08em] text-[#5A564D]">Goal</dt>
              <dd className="text-sm font-semibold text-[#1C1B18] sm:text-right">
                {IDENTITY_DATA.currentFocus}
              </dd>
            </div>

            <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <dt className="text-xs font-mono tracking-[0.08em] text-[#5A564D]">GitHub</dt>
              <dd className="sm:text-right">
                <a
                  href={IDENTITY_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#283B89] hover:text-[#1C1B18] underline-offset-4 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] rounded-sm"
                >
                  <span>github.com/{IDENTITY_DATA.githubUsername}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                {!github.loading && github.data?.profile && (
                  <p className="mt-0.5 text-xs font-mono tabular-nums text-[#5A564D]">
                    {github.data.profile.publicRepos} public repositories ·{' '}
                    {github.data.profile.followers} followers
                  </p>
                )}
              </dd>
            </div>
          </dl>

          {/* Interactive chapter stamps */}
          <div className="mt-6">
            <p className="text-[11px] font-mono tracking-[0.12em] text-[#5A564D]">
              EXPLORE PASSPORT CHAPTERS
            </p>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'about', num: '02', label: 'About Me' },
                  { id: 'skills', num: '03', label: 'Skills' },
                  { id: 'projects', num: '04', label: 'Projects' },
                  { id: 'journey', num: '05', label: 'Journey' },
                  { id: 'contact', num: '06', label: 'Contact' },
                ] as const
              ).map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onNavigate(chapter.id)}
                  className="group text-left px-3 py-2.5 rounded-lg border border-[#1C1B18]/14 hover:border-[#283B89] hover:bg-[#283B89]/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] cursor-pointer"
                >
                  <span className="block text-[10px] font-mono tabular-nums text-[#5A564D] group-hover:text-[#283B89]">
                    Page {chapter.num}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-[#1C1B18] whitespace-nowrap truncate">
                    {chapter.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom signature namecard inspired by reference Page 01 */}
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 sm:pr-5">
          <div>
            <p className="font-serif text-sm text-[#3B50DE] leading-snug">
              Learning, building, and improving every day.
            </p>
            <p className="mt-1 text-xs font-mono text-[#5A564D]">
              Wolkite University · Ethiopia
            </p>
          </div>

          {/* Tilted studio namecard */}
          <div
            aria-hidden="true"
            className="w-40 rounded-lg bg-[#E45760] p-1.5 shadow-md -rotate-3 select-none shrink-0"
          >
            <div className="text-center pb-1 text-[#F6F2E9]">
              <p className="text-[11px] font-extrabold tracking-[0.16em] leading-none">HELLO</p>
              <p className="text-[8px] font-serif opacity-90">my name is</p>
            </div>
            <div className="rounded bg-[#FAF7F0] py-2 px-2 text-center">
              <p className="font-serif font-bold text-base tracking-wide text-[#1C1B18]">
                Amanuel
              </p>
            </div>
            <p className="pt-1 text-center text-[7px] font-mono tracking-[0.16em] text-[#F6F2E9]/90">
              BIG-AMAN · ETHIOPIA
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
