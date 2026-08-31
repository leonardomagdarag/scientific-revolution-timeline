import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  MapPin,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { HistoricalEra } from '../types';
import { ParticleCanvas } from './ParticleCanvas';
import { sound } from '../utils/audioSynth';

interface HeroViewportProps {
  currentEra: HistoricalEra;
  currentIndex: number;
  totalEras: number;
  onNextEra: () => void;
  onPrevEra: () => void;
  onExpandDrawer: () => void;
  isDrawerOpen: boolean;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const FALLBACK_BACKGROUNDS: Record<string, string> = {
  sumeria: 'https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=2560&q=85',
  babylonia: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=2560&q=85',
  egypt: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=2560&q=85',
  'greco-roman': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=2560&q=85',
  china: 'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=2560&q=85',
  medieval: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=2560&q=85',
  modern: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=2560&q=85',
};

const ALTERNATE_PATHS: Record<string, string[]> = {
  sumeria: ['/images/sumeria.jpg', '/sumeria.jpg', '/src/images/sumeria.jpg'],
  babylonia: ['/images/babylonia.jpg', '/babylonia.jpg', '/src/images/babylonia.jpg'],
  egypt: ['/images/egypt.jpg', '/images/egyot.jpg', '/egypt.jpg', '/egyot.jpg', '/src/images/egypt.jpg'],
  'greco-roman': ['/images/greek-roman.jpg', '/images/greco-roman.jpg', '/greek-roman.jpg', '/src/images/greek-roman.jpg'],
  china: ['/images/china.jpg', '/images/chhina.jpg', '/china.jpg', '/chhina.jpg', '/src/images/china.jpg'],
  medieval: ['/images/medieval.jpg', '/medieval.jpg', '/src/images/medieval.jpg'],
  modern: ['/images/modern.jpg', '/modern.jpg', '/src/images/modern.jpg'],
  conclusion: ['/images/modern.jpg', '/modern.jpg', '/src/images/modern.jpg'],
};

export const HeroViewport: React.FC<HeroViewportProps> = ({
  currentEra,
  currentIndex,
  totalEras,
  onNextEra,
  onPrevEra,
  onExpandDrawer,
  isDrawerOpen,
}) => {
  const fallbackUrl = FALLBACK_BACKGROUNDS[currentEra.id] || FALLBACK_BACKGROUNDS.sumeria;
  const [activeBg, setActiveBg] = useState<string>(currentEra.bgImageUrl || fallbackUrl);

  useEffect(() => {
    let isCancelled = false;
    const candidates = [
      currentEra.bgImageUrl,
      ...(ALTERNATE_PATHS[currentEra.id] || []),
      fallbackUrl,
    ].filter(Boolean);

    const tryLoadNext = (index: number) => {
      if (index >= candidates.length || isCancelled) return;
      const candidate = candidates[index];
      const img = new Image();
      img.onload = () => {
        if (!isCancelled) {
          setActiveBg(candidate);
        }
      };
      img.onerror = () => {
        if (!isCancelled) {
          tryLoadNext(index + 1);
        }
      };
      img.src = candidate;
    };

    tryLoadNext(0);

    return () => {
      isCancelled = true;
    };
  }, [currentEra.id, currentEra.bgImageUrl, fallbackUrl]);

  return (
    <section
      id="hero-stage-viewport"
      aria-label={`${currentEra.name} hero showcase`}
      className="relative w-full h-screen overflow-hidden flex items-end justify-start select-none"
    >
      {/* Era background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentEra.id}-${activeBg}`}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 z-0 bg-cover bg-center filter sepia-[0.12] brightness-[0.90] contrast-[1.05] saturate-[1.12] hue-rotate-[-4deg]"
          style={{ backgroundImage: `url("${activeBg}")` }}
        >
          {/* Dark overlay for readable text */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
          {/* Era color tint */}
          <div
            className="absolute inset-0 mix-blend-overlay opacity-25 pointer-events-none"
            style={{ backgroundColor: currentEra.accentColor }}
          />
          {/* Soft glow */}
          <div className="absolute inset-0 bg-amber-500/5 mix-blend-color-dodge pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Floating particles */}
      <ParticleCanvas accentColor={currentEra.accentColor} />

      {/* Era introduction */}
      <div
        className={`relative z-20 w-full max-w-xl px-6 sm:px-12 md:px-16 pb-24 sm:pb-28 transition-all duration-500 text-left ${
          isDrawerOpen ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentEra.id}
            initial={{ opacity: 0, x: -16, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -12, y: -8 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start"
          >
            {/* Era and date */}
            <div className="mb-2 flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[9px] sm:text-[10px] font-mono font-semibold tracking-wider text-white shadow-xs">
                ERA {ROMAN_NUMERALS[currentIndex] || currentIndex + 1}
              </span>
              <span className="text-[11px] sm:text-xs font-mono text-amber-200/90 font-medium tracking-wide drop-shadow">
                {currentEra.eraRange}
              </span>
            </div>

            {/* Civilization name */}
            <h1
              id="hero-era-title"
              className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight leading-tight mb-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
            >
              {currentEra.name}
            </h1>

            {/* Region */}
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-serif italic text-stone-300/90 mb-2.5 drop-shadow">
              <MapPin className="w-3 h-3 text-stone-300 opacity-80" />
              <span>{currentEra.location}</span>
            </div>

            {/* Short introduction */}
            <p className="text-[11px] sm:text-xs font-sans text-stone-200/90 leading-relaxed max-w-md line-clamp-3 mb-4 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              {currentEra.summary}
            </p>

            {/* Details button */}
            <button
              id="hero-explore-drawer-btn"
              type="button"
              onClick={() => {
                sound.playClick('open');
                onExpandDrawer();
              }}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full font-sans font-medium text-xs text-white bg-white/15 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/25 transition-all shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5"
            >
              <BookOpen className="w-3.5 h-3.5 text-white/90" />
              <span>Explore Era Details</span>
              <ArrowRight className="w-3 h-3 text-white/80 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Previous and next controls */}
      <button
        type="button"
        onClick={() => {
          if (currentIndex > 0) {
            sound.playClick('subtle');
            onPrevEra();
          }
        }}
        disabled={currentIndex === 0}
        className={`absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-black/25 hover:bg-black/40 backdrop-blur-md border border-white/15 text-white transition-all z-20 ${
          currentIndex === 0
            ? 'opacity-0 pointer-events-none'
            : 'opacity-70 hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer'
        }`}
        title="Previous Era (Left Arrow)"
        aria-label="Previous Era"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <button
        type="button"
        onClick={() => {
          if (currentIndex < totalEras - 1) {
            sound.playClick('subtle');
            onNextEra();
          }
        }}
        disabled={currentIndex === totalEras - 1}
        className={`absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-black/25 hover:bg-black/40 backdrop-blur-md border border-white/15 text-white transition-all z-20 ${
          currentIndex === totalEras - 1
            ? 'opacity-0 pointer-events-none'
            : 'opacity-70 hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer'
        }`}
        title="Next Era (Right Arrow)"
        aria-label="Next Era"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </section>
  );
};
