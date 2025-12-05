import { motion } from "framer-motion";
import type { MatchEvent, MatchEventType } from "@/types/matchEvent";
import { eventIcons, smallIcons } from "./icons";
import { formatMinute, capitalize, getIconBgColor } from "@/utils";
import { TYPE_LABELS } from "@/constants";

interface EventsListModalProps {
  events: MatchEvent[];
  type: MatchEventType | null;
  team: "home" | "away";
  onClose: () => void;
  onSelectEvent: (event: MatchEvent) => void;
}

/**
 * EventsListModal - Modal showing list of events filtered by type
 */
export const EventsListModal = ({ events, type, team, onClose, onSelectEvent }: EventsListModalProps) => {
  const filteredEvents = type ? events.filter(e => e.type === type) : events;
  const title = type ? `${TYPE_LABELS[type]}s` : 'All Events';

  return (
    <motion.div
      className="fixed inset-0 bg-slate-950/80 grid place-items-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-slate-800 rounded-2xl border border-slate-700 max-w-[480px] w-full max-h-[80vh] overflow-hidden shadow-2xl text-slate-100"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {type && (
              <span className={`w-10 h-10 rounded-full ${getIconBgColor(type)} flex items-center justify-center text-white`}>
                {eventIcons[type]}
              </span>
            )}
            <div>
              <h3 className="font-bold text-lg">{title}</h3>
              <p className="text-slate-400 text-sm">{capitalize(team)} Team • {filteredEvents.length} events</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Events List */}
        <div className="p-4 overflow-y-auto max-h-[60vh] space-y-2">
          {filteredEvents.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No events of this type</p>
          ) : (
            filteredEvents.map((event) => (
              <button
                key={event.id}
                onClick={() => onSelectEvent(event)}
                className="w-full p-3 bg-slate-900/50 hover:bg-slate-700/50 rounded-xl flex items-center gap-3 transition-colors text-left"
              >
                <span className={`w-10 h-10 rounded-full ${getIconBgColor(event.type)} flex items-center justify-center text-white shrink-0`}>
                  {smallIcons[event.type]}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{event.player}</div>
                  <div className="text-slate-400 text-xs truncate">{event.description}</div>
                </div>
                <span className="text-indigo-400 font-bold text-sm shrink-0">{formatMinute(event.minute)}</span>
              </button>
            ))
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

