import type { MatchEventType } from "@/types/matchEvent";
import { eventIcons, smallIcons } from "./icons";
import { formatMinute, getCircleColors, getIconBgColor } from "@/utils";
import { TYPE_LABELS } from "@/constants";

interface EventCircleProps {
  type: MatchEventType;
  minute: number;
  player: string;
  /** "top" shows tooltip above (for away events), "bottom" shows below (for home events) */
  tooltipPosition?: "top" | "bottom";
}

/**
 * EventCircle - Colored circle with event icon, minute, and tooltip
 */
export const EventCircle = ({ type, minute, player, tooltipPosition = "top" }: EventCircleProps) => {
  const colors = getCircleColors(type);
  const isTop = tooltipPosition === "top";

  return (
    <div className={`w-14 h-14 rounded-full ${colors} border-2 flex flex-col items-center justify-center shadow-lg relative group`}>
      {/* Icon */}
      <div className="mb-0.5">{eventIcons[type]}</div>
      
      {/* Minute */}
      <span className="text-[10px] font-bold leading-none">{formatMinute(minute)}</span>
      
      {/* Tooltip - position changes based on tooltipPosition prop */}
      <div className={`absolute left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 ${isTop ? "bottom-full mb-3" : "top-full mt-3"}`}>
        <div className="bg-slate-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700/50 min-w-40">
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-6 h-6 rounded-full ${getIconBgColor(type)} flex items-center justify-center text-white`}>
              {smallIcons[type]}
            </span>
            <span className="font-semibold text-sm">{TYPE_LABELS[type]}</span>
          </div>
          <div className="text-slate-300 text-xs">{player}</div>
          <div className="text-indigo-400 text-xs font-bold mt-1">{formatMinute(minute)}</div>
        </div>
        
        {/* Arrow - points up or down based on position */}
        <div className={`absolute left-1/2 -translate-x-1/2 border-8 border-transparent ${isTop ? "top-full border-t-slate-900/95" : "bottom-full border-b-slate-900/95"}`} />
      </div>
    </div>
  );
};

