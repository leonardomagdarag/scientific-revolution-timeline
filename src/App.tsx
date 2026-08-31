/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { HISTORICAL_ERAS } from './data/timelineData';
import { HeaderNav } from './components/HeaderNav';
import { HeroViewport } from './components/HeroViewport';
import { BottomTimelineRail } from './components/BottomTimelineRail';
import { ContentDrawer } from './components/ContentDrawer';
import { ConclusionView } from './components/ConclusionView';
import { sound } from './utils/audioSynth';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const currentEra = HISTORICAL_ERAS[currentIndex];
  const isConclusionPage = currentEra.isConclusion === true;

  // Change era and play its short chime.
  const handleSelectEra = useCallback((index: number) => {
    if (index >= 0 && index < HISTORICAL_ERAS.length) {
      setCurrentIndex(index);
      setIsDrawerOpen(false);
      const targetEra = HISTORICAL_ERAS[index];
      sound.playTransitionChime(targetEra.ambientTone);
    }
  }, []);

  const handleNextEra = useCallback(() => {
    if (currentIndex < HISTORICAL_ERAS.length - 1) {
      handleSelectEra(currentIndex + 1);
    }
  }, [currentIndex, handleSelectEra]);

  const handlePrevEra = useCallback(() => {
    if (currentIndex > 0) {
      handleSelectEra(currentIndex - 1);
    }
  }, [currentIndex, handleSelectEra]);

  const handlePageChange = useCallback((page: 'timeline' | 'conclusion') => {
    if (page === 'timeline') {
      handleSelectEra(0);
    } else {
      handleSelectEra(HISTORICAL_ERAS.length - 1);
    }
  }, [handleSelectEra]);

  // Keep the timeline usable from the keyboard.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextEra();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevEra();
      } else if (e.key === 'ArrowUp' || e.key === 'Enter') {
        e.preventDefault();
        sound.playClick('open');
        setIsDrawerOpen(true);
      } else if (e.key === 'ArrowDown' || e.key === 'Escape') {
        e.preventDefault();
        sound.playClick('close');
        setIsDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextEra, handlePrevEra]);

  // Support simple swipe navigation on touch screens.
  const touchStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;

    // Horizontal swipes change eras.
    if (Math.abs(deltaX) > 60 && Math.abs(deltaY) < 50) {
      if (deltaX < 0) {
        handleNextEra();
      } else {
        handlePrevEra();
      }
    }

    // An upward swipe opens the details drawer.
    if (deltaY < -70 && Math.abs(deltaX) < 60 && !isDrawerOpen) {
      sound.playClick('open');
      setIsDrawerOpen(true);
    }
  };

  return (
    <div
      id="scientific-revolution-app-root"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-screen bg-stone-950 text-white overflow-hidden font-sans select-none"
    >
      {/* Site header */}
      <HeaderNav activePage={isConclusionPage ? 'conclusion' : 'timeline'} onPageChange={handlePageChange} />

      {/* Main era view */}
      <main className="w-full h-full">
        {currentEra.isConclusion && currentEra.conclusion ? (
          <ConclusionView conclusion={currentEra.conclusion} />
        ) : (
          <HeroViewport
            currentEra={currentEra}
            currentIndex={currentIndex}
            totalEras={HISTORICAL_ERAS.length}
            onNextEra={handleNextEra}
            onPrevEra={handlePrevEra}
            onExpandDrawer={() => setIsDrawerOpen(true)}
            isDrawerOpen={isDrawerOpen}
          />
        )}
      </main>

      {/* Era timeline */}
      {!isConclusionPage && (
        <BottomTimelineRail
          eras={HISTORICAL_ERAS.filter((era) => !era.isConclusion)}
          currentIndex={currentIndex}
          onSelectEra={handleSelectEra}
          isDrawerOpen={isDrawerOpen}
        />
      )}

      {/* Repository credit */}
      <a
        id="author-watermark"
        href="https://github.com/leonardomagdarag/scientific-revolution-timeline"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2.5 sm:bottom-3.5 left-3 sm:left-4 z-40 flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-black/40 hover:bg-black/70 backdrop-blur-md border border-white/10 text-[10px] sm:text-[11px] font-mono text-stone-400 hover:text-stone-200 transition-all shadow-sm tracking-wide cursor-pointer select-none"
        title="Created by Leonardo Magdarag - View Repository"
      >
        <span>&copy; {new Date().getFullYear()} leonardo magdarag</span>
      </a>

      {/* Era details */}
      {!currentEra.isConclusion && (
        <ContentDrawer
          era={currentEra}
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          totalEras={HISTORICAL_ERAS.length}
        />
      )}
    </div>
  );
}
