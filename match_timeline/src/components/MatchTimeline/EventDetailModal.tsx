import { motion } from "framer-motion";
import type { MatchEvent } from "@/types/matchEvent";
import { eventIcons } from "./icons";
import { formatMinute, capitalize, getIconBgColor, getBadgeColors } from "@/utils";
import { TYPE_LABELS } from "@/constants";

interface EventDetailModalProps {
  event: MatchEvent;
  onClose: () => void;
}

/**
 * EventDetailModal - Full-screen modal showing detailed event information
 */
export const EventDetailModal = ({ event, onClose }: EventDetailModalProps) => (
  <motion.div
    className="fixed inset-0 bg-slate-950/80 grid place-items-center z-40 p-4 backdrop-blur-sm"
    onClick={onClose}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <motion.div
      className="bg-slate-800 rounded-2xl border border-slate-700 max-w-[420px] w-full p-6 shadow-2xl text-slate-100"
      onClick={(e) => e.stopPropagation()}
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Header */}
      <header className="flex justify-between items-start gap-4 mb-4 pb-4 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <span className={`w-12 h-12 rounded-full ${getIconBgColor(event.type)} flex items-center justify-center text-white`}>
            {eventIcons[event.type]}
          </span>
          <div>
            <span className={`inline-block px-2 py-0.5 text-xs font-semibold rounded mb-1 ${getBadgeColors(event.type)}`}>
              {TYPE_LABELS[event.type]}
            </span>
            <h2 className="text-xl font-bold">{event.player}</h2>
          </div>
        </div>
        <span className="text-2xl font-bold text-indigo-400">{formatMinute(event.minute)}</span>
      </header>

      {/* Meta info */}
      <dl className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-900/50 rounded-lg p-3">
          <dt className="text-xs font-medium text-slate-400 uppercase tracking-wide">Team</dt>
          <dd className="text-sm font-semibold mt-0.5">{capitalize(event.team)}</dd>
        </div>
        {event.scoreline && (
          <div className="bg-slate-900/50 rounded-lg p-3">
            <dt className="text-xs font-medium text-slate-400 uppercase tracking-wide">Score</dt>
            <dd className="text-sm font-semibold mt-0.5">{event.scoreline}</dd>
          </div>
        )}
        {event.assist && (
          <div className="bg-slate-900/50 rounded-lg p-3 col-span-2">
            <dt className="text-xs font-medium text-slate-400 uppercase tracking-wide">Assist</dt>
            <dd className="text-sm font-semibold mt-0.5">{event.assist}</dd>
          </div>
        )}
      </dl>

      {/* Description */}
      <p className="text-slate-300 mb-6 leading-relaxed">
        {event.description ?? "No additional details available."}
      </p>

      {/* Close button */}
      <button
        type="button"
        className="w-full rounded-xl py-3 px-4 font-semibold bg-linear-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 transition-colors"
        onClick={onClose}
      >
        Close
      </button>
    </motion.div>
  </motion.div>
);

