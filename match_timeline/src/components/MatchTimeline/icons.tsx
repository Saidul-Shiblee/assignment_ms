import { ReactNode } from "react";
import { GiWhistle } from "react-icons/gi";
import { IoMdFootball } from "react-icons/io";
import { MdConnectedTv } from "react-icons/md";
import type { MatchEventType } from "@/types/matchEvent";

// Card SVG component (slanted)
const CardIcon = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <rect x="6" y="2" width="12" height="18" rx="2" fill="currentColor" />
  </svg>
);

/**
 * Large icons for event circles
 */
export const eventIcons: Record<MatchEventType, ReactNode> = {
  goal: <IoMdFootball className="w-6 h-6" />,
  foul: <GiWhistle className="w-6 h-6" />,
  "yellow-card": <CardIcon className="w-5 h-5 rotate-12" />,
  "red-card": <CardIcon className="w-5 h-5 rotate-12" />,
  var: <MdConnectedTv className="w-6 h-6" />,
};

/**
 * Small icons for legend and tooltips
 */
export const smallIcons: Record<MatchEventType, ReactNode> = {
  goal: <IoMdFootball className="w-4 h-4" />,
  foul: <GiWhistle className="w-4 h-4" />,
  "yellow-card": <CardIcon className="w-3.5 h-3.5 rotate-12" />,
  "red-card": <CardIcon className="w-3.5 h-3.5 rotate-12" />,
  var: <MdConnectedTv className="w-4 h-4" />,
};

