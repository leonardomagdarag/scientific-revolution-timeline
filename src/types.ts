export interface KeyEventAchievement {
  title: string;
  periodOrDate: string;
  description: string;
  category?: string;
}

export interface ContributionImpact {
  area: string;
  ancientInnovation: string;
  legacyAndImpact: string;
}

export interface HistoricalEra {
  id: string;
  index: number;
  name: string;
  eraRange: string;
  tagline: string;
  summary: string;
  location: string;
  accentColor: string;
  bgImageUrl: string;
  ambientTone: 'desert-wind' | 'chimes' | 'nile-water' | 'lyre' | 'temple-bell' | 'monastery-chant' | 'clockwork';
  keyEventsAchievements: KeyEventAchievement[];
  contributionImpact: ContributionImpact[];
  isConclusion?: boolean;
  conclusion?: {
    surprise: string;
    changedThinking: string;
  };
}
