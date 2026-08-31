import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin } from 'lucide-react';
import { HistoricalEra } from '../types';
import { sound } from '../utils/audioSynth';

interface ContentDrawerProps {
  era: HistoricalEra;
  isOpen: boolean;
  onClose: () => void;
  totalEras: number;
}

export const ContentDrawer: React.FC<ContentDrawerProps> = ({
  era,
  isOpen,
  onClose,
  totalEras,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        id="civilization-popup-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            sound.playClick('close');
            onClose();
          }
        }}
      >
        {/* Drawer card */}
        <motion.div
          id="civilization-popup-card"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 260 }}
          className="relative w-full max-w-4xl max-h-[88vh] sm:max-h-[85vh] rounded-3xl bg-stone-950/75 backdrop-blur-2xl border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.25)] flex flex-col overflow-hidden text-white"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Background accents */}
          <div
            className="absolute -top-32 -right-32 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20"
            style={{ backgroundColor: era.accentColor }}
          />
          <div
            className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-15"
            style={{ backgroundColor: era.accentColor }}
          />

          {/* Drawer header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/[0.04] backdrop-blur-xl sticky top-0 z-20">
            {/* Title and date */}
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="w-2.5 h-8 rounded-full shadow-sm shrink-0"
                style={{ backgroundColor: era.accentColor }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2
                    id="popup-era-name"
                    className="text-lg sm:text-2xl font-serif font-bold text-white tracking-tight truncate"
                  >
                    {era.name}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-white/10 text-amber-200/90 border border-white/15 shrink-0">
                    {era.eraRange}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-stone-300/80 font-serif italic mt-0.5">
                  <MapPin className="w-3 h-3 text-stone-400" />
                  <span>{era.location}</span>
                </div>
              </div>
            </div>

            {/* Close button */}
            <button
              id="btn-close-popup"
              type="button"
              onClick={() => {
                sound.playClick('close');
                onClose();
              }}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 active:bg-white/30 border border-white/15 text-stone-200 hover:text-white transition-all shadow-sm cursor-pointer ml-3 shrink-0"
              title="Close (Esc)"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-8 scroll-smooth">
            {/* Era overview */}
            <div className="relative overflow-hidden rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 p-5 sm:p-6 shadow-inner">
              <div
                className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
                style={{ backgroundColor: era.accentColor }}
              />
              <blockquote className="text-sm sm:text-base font-serif italic text-amber-100/95 leading-snug mb-2.5">
                "{era.tagline}"
              </blockquote>
              <p className="text-xs sm:text-sm font-sans text-stone-300 leading-relaxed">
                {era.summary}
              </p>
            </div>

            {era.isConclusion && era.conclusion ? (
              <div className="space-y-5">
                <h3 className="text-base sm:text-lg font-serif font-bold text-white">
                  Final Reflection
                </h3>
                <section className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                  <h4 className="mb-2 text-sm font-serif font-bold text-amber-200">
                    What surprised me about the scientific revolution?
                  </h4>
                  <p className="text-sm font-sans text-stone-200 leading-relaxed">
                    {era.conclusion.surprise}
                  </p>
                </section>
                <section className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                  <h4 className="mb-2 text-sm font-serif font-bold text-amber-200">
                    How did these discoveries change the way people thought about the world?
                  </h4>
                  <p className="text-sm font-sans text-stone-200 leading-relaxed">
                    {era.conclusion.changedThinking}
                  </p>
                </section>
              </div>
            ) : (
              <>
            {/* Key events */}
            <div id="section-key-events" className="space-y-4">
              <div className="pb-2 border-b border-white/10">
                <h3 className="text-base sm:text-lg font-serif font-bold text-white tracking-wide">
                  Key Events & Achievements
                </h3>
                <p className="text-[11px] font-sans text-stone-400">
                  Pivotal milestones, discoveries, and technological breakthroughs of {era.name}
                </p>
              </div>

              {/* Event cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {era.keyEventsAchievements?.map((event, idx) => (
                  <div
                    key={idx}
                    id={`key-event-card-${idx}`}
                    className="relative group rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] backdrop-blur-md border border-white/10 hover:border-white/20 p-4 sm:p-5 transition-all duration-300 flex flex-col justify-start shadow-sm"
                  >
                    <div>
                      {/* Event tags */}
                      <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                        <span className="text-[11px] font-mono font-medium text-stone-300 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                          {event.periodOrDate}
                        </span>
                        <span className="text-[10px] font-mono tracking-wider uppercase text-amber-200/80 bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/15 font-semibold">
                          {event.category}
                        </span>
                      </div>

                      {/* Event title */}
                      <h4 className="text-sm sm:text-base font-semibold text-white font-serif group-hover:text-amber-100 transition-colors leading-snug mb-2">
                        {event.title}
                      </h4>

                      {/* Event description */}
                      <p className="text-xs sm:text-sm font-sans text-stone-300/90 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contributions */}
            <div id="section-contribution-impact" className="space-y-4">
              <div className="pb-2 border-b border-white/10">
                <h3 className="text-base sm:text-lg font-serif font-bold text-white tracking-wide">
                  Contribution & Impact
                </h3>
                <p className="text-[11px] font-sans text-stone-400">
                  How innovations from this era shaped world history and modern civilization
                </p>
              </div>

              {/* Contribution cards */}
              <div className="space-y-3.5 sm:space-y-4">
                {era.contributionImpact?.map((item, idx) => (
                  <div
                    key={idx}
                    id={`contribution-card-${idx}`}
                    className="rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] backdrop-blur-md border border-white/10 hover:border-white/20 p-5 transition-all duration-300 shadow-sm"
                  >
                    {/* Domain */}
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: era.accentColor }}
                      />
                      <h4 className="text-sm sm:text-base font-serif font-bold text-white">
                        {item.area}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                      {/* Early work */}
                      <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex flex-col justify-start">
                        <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-stone-400 mb-2">
                          Historical Breakthrough
                        </div>
                        <p className="text-xs sm:text-sm font-sans text-stone-200 leading-relaxed">
                          {item.ancientInnovation}
                        </p>
                      </div>

                      {/* Lasting impact */}
                      <div className="rounded-xl bg-amber-400/[0.07] border border-amber-400/20 p-3.5 flex flex-col justify-start">
                        <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-300 mb-2">
                          Modern Global Legacy
                        </div>
                        <p className="text-xs sm:text-sm font-sans text-stone-200 leading-relaxed">
                          {item.legacyAndImpact}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
              </>
            )}
          </div>

          {/* Drawer footer */}
          <div className="px-6 py-3 border-t border-white/10 bg-white/[0.02] backdrop-blur-md flex items-center justify-between text-xs text-stone-400 font-mono">
            <span className="hidden sm:inline">
              Civilization Timeline Index &bull; Era {era.index + 1} of {totalEras}
            </span>
            <button
              type="button"
              onClick={() => {
                sound.playClick('close');
                onClose();
              }}
              className="ml-auto px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/25 text-white font-sans text-xs transition-all border border-white/15 cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
