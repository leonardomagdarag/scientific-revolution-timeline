import React from 'react';
import { motion } from 'motion/react';
import { HistoricalEra } from '../types';
import { sound } from '../utils/audioSynth';

interface BottomTimelineRailProps {
  eras: HistoricalEra[];
  currentIndex: number;
  onSelectEra: (index: number) => void;
  isDrawerOpen: boolean;
}

export const BottomTimelineRail: React.FC<BottomTimelineRailProps> = ({
  eras,
  currentIndex,
  onSelectEra,
  isDrawerOpen,
}) => {
  return (
    <nav
      id="minimalist-bottom-timeline"
      aria-label="Timeline navigation"
      className={`fixed bottom-0 left-0 right-0 z-30 flex flex-col items-center justify-end px-6 py-5 transition-opacity duration-300 sm:px-12 ${
        isDrawerOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-4xl flex flex-col gap-1.5 rounded-2xl border border-white/20 bg-black/25 px-6 py-2.5 shadow-[0_18px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl">
        {/* Timeline track */}
        <div className="relative w-full flex items-center py-2.5">
          {/* Base line */}
          <div className="h-[2px] w-full rounded-full bg-white/15" />

          {/* Active section */}
          <motion.div
            className="absolute left-0 h-[2px] rounded-full bg-amber-200 shadow-[0_0_12px_rgba(253,230,138,0.9)]"
            style={{
              width: `${(currentIndex / (eras.length - 1)) * 100}%`,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />

          {/* Era buttons */}
          <div className="absolute inset-0 flex justify-between items-center pointer-events-none">
            {eras.map((era, idx) => {
              const isActive = idx === currentIndex;
              const isPast = idx < currentIndex;

              return (
                <button
                  key={era.id}
                  type="button"
                  id={`timeline-node-${era.id}`}
                  onClick={() => {
                    sound.playClick('subtle');
                    onSelectEra(idx);
                  }}
                  className="group relative pointer-events-auto p-2 -m-2 flex flex-col items-center cursor-pointer focus:outline-none"
                  title={`${era.name} (${era.eraRange})`}
                  aria-label={`Jump to ${era.name}`}
                >
                  {/* Era marker */}
                  <div
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-3.5 h-3.5 bg-white ring-4 ring-white/20 shadow-[0_0_10px_rgba(255,255,255,0.9)] scale-110'
                        : isPast
                        ? 'w-2 h-2 bg-white/70 group-hover:scale-125 group-hover:bg-white'
                        : 'w-2 h-2 bg-white/30 group-hover:scale-125 group-hover:bg-white/80'
                    }`}
                  />

                  {/* Era label */}
                  <div
                    className={`absolute bottom-6 whitespace-nowrap transition-all duration-200 text-center pointer-events-none ${
                      isActive
                        ? 'opacity-100 transform translate-y-0'
                        : 'opacity-0 group-hover:opacity-100 transform translate-y-1'
                    }`}
                  >
                    <p className="text-[11px] font-serif font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
                      {era.name}
                    </p>
                    <p className="text-[9px] font-mono text-stone-300 drop-shadow">
                      {era.eraRange}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date labels */}
        <div className="flex justify-between items-center text-[10px] font-mono text-stone-300/80 px-0.5">
          <span>~4500 BCE</span>
          <span className="font-semibold text-white">
            0{currentIndex + 1} / 0{eras.length}
          </span>
          <span>PRESENT</span>
        </div>
      </div>
    </nav>
  );
};
