import type { MatchEventType } from "@/types/matchEvent";
import { LegendIcon } from "./LegendIcon";

interface TeamLegendProps {
  title: string;
  eventCounts: Record<MatchEventType, number>;
  onIconClick: (type: MatchEventType) => void;
  className?: string;
}

/**
 * TeamLegend - Displays team name and event type icons with counts
 */
export const TeamLegend = ({ title, eventCounts, onIconClick, className = "" }: TeamLegendProps) => {
  const entries = Object.entries(eventCounts) as [MatchEventType, number][];

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <h2 className="text-lg font-bold text-slate-100 tracking-wider mb-3">{title}</h2>
      <div className="flex gap-3">
        {entries.map(([type, count]) => (
          <LegendIcon
            key={type}
            type={type}
            count={count}
            onClick={() => onIconClick(type)}
          />
        ))}
        {entries.length === 0 && (
          <span className="text-slate-500 text-sm">No events yet</span>
        )}
      </div>
    </div>
  );
};

