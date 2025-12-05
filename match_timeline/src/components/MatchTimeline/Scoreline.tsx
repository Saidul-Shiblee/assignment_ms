interface ScorelineProps {
  home: number;
  away: number;
}

/**
 * Scoreline - Displays current match score in top-right corner
 */
export const Scoreline = ({ home, away }: ScorelineProps) => (
  <div className="absolute top-6 right-6 z-20">
    <div className="bg-slate-900/90 backdrop-blur-sm rounded-2xl px-6 py-3 border border-slate-700/50 shadow-xl">
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Home</div>
          <div className="text-2xl font-bold text-white">{home}</div>
        </div>
        <div className="text-slate-500 text-xl font-light">-</div>
        <div className="text-left">
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Away</div>
          <div className="text-2xl font-bold text-white">{away}</div>
        </div>
      </div>
    </div>
  </div>
);

