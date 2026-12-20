/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WorksSection } from './components/WorksSection';
import { TimelineSection } from './components/TimelineSection';
import { BibliographySection } from './components/BibliographySection';
import { DesignSystemSection } from './components/DesignSystemSection';
import { Footer } from './components/Footer';
import { NAV_ITEMS } from './data/adamSmithContent';

const THEME_STORAGE_KEY = 'adam-smith-theme';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return false;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>(NAV_ITEMS[0].id);
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [copyToast, setCopyToast] = useState<string | null>(null);
  const scrollLockTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const showCopyNotice = useCallback((message = 'Kopyalandı') => {
    setCopyToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopyToast(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const handleNavigate = useCallback((sectionId: string, headerOffset = 68) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const breathingGap = 12;
    const top = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerOffset - breathingGap
    );

    isProgrammaticScrollRef.current = true;
    setActiveSection(sectionId);

    if (scrollLockTimerRef.current !== null) {
      window.clearTimeout(scrollLockTimerRef.current);
    }

    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    window.history.replaceState(null, '', `#${sectionId}`);

    scrollLockTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      scrollLockTimerRef.current = null;
    }, prefersReducedMotion ? 50 : 750);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      if (scrollLockTimerRef.current !== null) {
        window.clearTimeout(scrollLockTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-paper text-ink transition-colors duration-200">
      <a
        href="#ana-sayfa"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate('ana-sayfa');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-accent-contrast"
      >
        İçeriğe atla
      </a>

      <Header
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={handleNavigate}
        onCopied={() => showCopyNotice('Kopyalandı')}
      />

      <main className="w-full min-w-0">
        <HeroSection />
        <AboutSection />
        <WorksSection />
        <TimelineSection />
        <BibliographySection onCopied={() => showCopyNotice('Kopyalandı')} />
        <DesignSystemSection />
      </main>

      <Footer />

      {/* Accessible global copy confirmation toast */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`no-print fixed bottom-5 left-1/2 z-50 -translate-x-1/2 transition-all duration-200 ${
          copyToast
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        {copyToast && (
          <div className="inline-flex max-w-[calc(100vw-2rem)] items-center gap-2 border border-hairline-strong bg-ink px-4 py-2.5 text-xs font-medium tracking-wide text-paper shadow-sm">
            <Check className="h-3.5 w-3.5 shrink-0 text-brass-rule" aria-hidden="true" />
            <span>{copyToast}</span>
          </div>
        )}
      </div>
    </div>
  );
}
