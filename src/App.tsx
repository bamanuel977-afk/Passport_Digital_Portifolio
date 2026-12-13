import { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { CuttingMatBackdrop } from './components/CuttingMatBackdrop';
import { TopNav } from './components/TopNav';
import { WelcomeCover } from './components/WelcomeCover';
import { PassportBook } from './components/PassportBook';
import {
  IDENTITY_DATA,
  PASSPORT_PAGES,
  type PassportPageId,
} from './data/passportData';
import { useGitHubData } from './hooks/useGitHubData';

export default function App() {
  const [isPassportOpen, setIsPassportOpen] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<PassportPageId>('identity');
  const [turnDirection, setTurnDirection] = useState<number>(1);
  const github = useGitHubData();

  const handleOpenPassport = useCallback(() => {
    setTurnDirection(1);
    setActivePage('identity');
    setIsPassportOpen(true);
  }, []);

  const handleToggleCover = useCallback(() => {
    setIsPassportOpen((prev) => !prev);
  }, []);

  const handleSelectPage = useCallback(
    (nextPage: PassportPageId) => {
      const currentIdx = PASSPORT_PAGES.findIndex((p) => p.id === activePage);
      const nextIdx = PASSPORT_PAGES.findIndex((p) => p.id === nextPage);
      setTurnDirection(nextIdx >= currentIdx ? 1 : -1);
      setActivePage(nextPage);
      setIsPassportOpen(true);
    },
    [activePage],
  );

  const handlePrevPage = useCallback(() => {
    const currentIdx = PASSPORT_PAGES.findIndex((p) => p.id === activePage);
    if (currentIdx > 0) {
      setTurnDirection(-1);
      setActivePage(PASSPORT_PAGES[currentIdx - 1].id);
    }
  }, [activePage]);

  const handleNextPage = useCallback(() => {
    const currentIdx = PASSPORT_PAGES.findIndex((p) => p.id === activePage);
    if (currentIdx < PASSPORT_PAGES.length - 1) {
      setTurnDirection(1);
      setActivePage(PASSPORT_PAGES[currentIdx + 1].id);
    }
  }, [activePage]);

  return (
    <div className="relative min-h-screen flex flex-col text-[#1C1B18]">
      <CuttingMatBackdrop />

      <TopNav
        isOpen={isPassportOpen}
        activePage={activePage}
        onSelectPage={handleSelectPage}
        onToggleCover={handleToggleCover}
      />

      <main className="relative z-10 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isPassportOpen ? (
            <WelcomeCover key="cover" onOpenPassport={handleOpenPassport} />
          ) : (
            <PassportBook
              key="book"
              activePage={activePage}
              direction={turnDirection}
              github={github}
              onSelectPage={handleSelectPage}
              onPrevPage={handlePrevPage}
              onNextPage={handleNextPage}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 w-full">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F6F2E9]/70">
          <span>
            {IDENTITY_DATA.fullName} ({IDENTITY_DATA.developerIdentity}) · {IDENTITY_DATA.location}
          </span>
          <a
            href={IDENTITY_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono hover:text-[#F6F2E9] transition-colors underline-offset-4 hover:underline"
          >
            github.com/{IDENTITY_DATA.githubUsername}
          </a>
        </div>
      </footer>
    </div>
  );
}
