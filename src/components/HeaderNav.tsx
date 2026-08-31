import React from 'react';
import { Github } from 'lucide-react';

interface HeaderNavProps {
  activePage: 'timeline' | 'conclusion';
  onPageChange: (page: 'timeline' | 'conclusion') => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ activePage, onPageChange }) => {
  return (
    <header
      id="main-app-header"
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between border-b border-white/10 bg-black/10 px-6 py-4 backdrop-blur-md pointer-events-none sm:px-12 sm:py-5"
    >
      {/* Site name */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <div>
          <h1 className="text-xs sm:text-sm font-serif font-bold tracking-widest text-white uppercase drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
            Scientific Revolution
          </h1>
          <p className="text-[10px] font-mono text-stone-300/80 hidden sm:block drop-shadow">
            Chronicles of Discovery
          </p>
        </div>
      </div>

      <div className="pointer-events-auto flex items-center gap-2">
        <nav className="flex items-center rounded-xl border border-white/20 bg-white/[0.08] p-1 shadow-lg backdrop-blur-xl" aria-label="Page navigation">
          {(['timeline', 'conclusion'] as const).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`rounded-lg px-2.5 py-1.5 text-[10px] font-sans font-medium transition-colors sm:px-3 sm:text-xs ${
                activePage === page
                  ? 'bg-white/20 text-white shadow-sm'
                  : 'text-stone-400 hover:text-white'
              }`}
              aria-current={activePage === page ? 'page' : undefined}
            >
              {page === 'timeline' ? 'Timeline' : 'Conclusion'}
            </button>
          ))}
        </nav>
        <a
          id="btn-github-repo"
          href="https://github.com/leonardomagdarag/scientific-revolution-timeline"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-sans font-medium text-white transition-all hover:bg-white/20 hover:scale-105 cursor-pointer"
          title="View source code on GitHub"
          aria-label="GitHub Repository"
        >
          <Github className="h-3.5 w-3.5 text-white" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  );
};
