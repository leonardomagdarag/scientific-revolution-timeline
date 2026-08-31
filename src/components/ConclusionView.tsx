import React from 'react';
import { HistoricalEra } from '../types';

interface ConclusionViewProps {
  conclusion: NonNullable<HistoricalEra['conclusion']>;
}

export const ConclusionView: React.FC<ConclusionViewProps> = ({ conclusion }) => (
  <main className="relative z-20 flex h-full w-full items-start justify-center overflow-y-auto bg-stone-950 px-6 pb-28 pt-36 text-stone-200 sm:px-12 sm:pt-40">
    <div
      className="pointer-events-none fixed inset-0 -z-10 scale-110 bg-cover bg-center opacity-35 blur-2xl"
      style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/modern.jpg')` }}
      aria-hidden="true"
    />
    <div className="pointer-events-none fixed inset-0 -z-10 bg-stone-950/75" aria-hidden="true" />
    <article className="relative w-full max-w-3xl space-y-10">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-amber-300">
          Final reflection
        </p>
        <h1 className="font-serif text-4xl font-bold text-white sm:text-6xl">
          Looking back and ahead
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-stone-400 sm:text-base">
          The Scientific Revolution is a story about how small human choices grew into the world we live in today.
        </p>
      </header>

      <div className="space-y-8 border-t border-white/15 pt-8">
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-white sm:text-2xl">
            What surprised me about the scientific revolution?
          </h2>
          <p className="text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">
            {conclusion.surprise}
          </p>
        </section>

        <section className="space-y-3 border-t border-white/10 pt-8">
          <h2 className="font-serif text-xl font-bold text-white sm:text-2xl">
            How did these discoveries change the way people thought about the world?
          </h2>
          <p className="text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">
            {conclusion.changedThinking}
          </p>
        </section>
      </div>
    </article>
  </main>
);
