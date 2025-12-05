import type { MatchEventType } from "@/types/matchEvent";
import { smallIcons } from "./icons";
import { getIconBgColor } from "@/utils";
import { TYPE_LABELS } from "@/constants";

interface LegendIconProps {
  type: MatchEventType;
  count: number;
  onClick: () => void;
}

/**
 * LegendIcon - Clickable icon button showing event count for a team
 */
export const LegendIcon = ({ type, count, onClick }: LegendIconProps) => {
  const bgColor = getIconBgColor(type);
  const label = TYPE_LABELS[type];
  const pluralLabel = count !== 1 ? `${label}s` : label;

  return (
    <button
      onClick={onClick}
      className={`${bgColor} w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md hover:scale-110 transition-transform cursor-pointer relative group`}
      title={`${count} ${pluralLabel}`}
    >
      {smallIcons[type]}
      
      {/* Count badge */}
      <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-slate-700">
        {count}
      </span>
      
      {/* Tooltip */}
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-slate-700">
        {count} {pluralLabel}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
      </span>
    </button>
  );
};

