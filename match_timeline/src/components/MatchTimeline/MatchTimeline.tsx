'use client';

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { MatchEvent, MatchEventType } from "@/types/matchEvent";

// Sub-components
import { GoalPost } from "./GoalPost";
import { Scoreline } from "./Scoreline";
import { TeamLegend } from "./TeamLegend";
import { EventCircle } from "./EventCircle";
import { EventDetailModal } from "./EventDetailModal";
import { EventsListModal } from "./EventsListModal";

// Utils and constants
import { sortByMinute, getEventCounts, getScoreTally, buildNextEvent } from "@/utils";
import {
  MINUTE_WIDTH,
  TRACK_PADDING,
  TIMELINE_START_MINUTE,
  MIN_TIMELINE_SPAN,
  AUTO_EVENT_INTERVAL,
} from "@/constants";

interface MatchTimelineProps {
  events: MatchEvent[];
  totalMinutes?: number;
}

/**
 * MatchTimeline - Interactive horizontal timeline for football match events
 */
export function MatchTimeline({ events, totalMinutes }: MatchTimelineProps) {
  // State
  const [liveEvents, setLiveEvents] = useState<MatchEvent[]>(() => sortByMinute(events));
  const [activeEvent, setActiveEvent] = useState<MatchEvent | null>(null);
  const [listModal, setListModal] = useState<{ type: MatchEventType | null; team: "home" | "away" } | null>(null);
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Refs
  const viewportRef = useRef<HTMLDivElement>(null);
  const eventRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const initialEventCountRef = useRef(events.length);

  // Derived state
  const homeEvents = liveEvents.filter((e) => e.team === "home");
  const awayEvents = liveEvents.filter((e) => e.team === "away");
  const score = getScoreTally(liveEvents);
  const homeEventCounts = getEventCounts(homeEvents);
  const awayEventCounts = getEventCounts(awayEvents);

  // Timeline dimensions
  const baselineEndMinute = totalMinutes ?? TIMELINE_START_MINUTE + MIN_TIMELINE_SPAN;
  const highestMinute = liveEvents.length > 0
    ? Math.max(baselineEndMinute, ...liveEvents.map((event) => Math.ceil(event.minute)))
    : baselineEndMinute;
  const paddedTop = Math.max(highestMinute + 5, TIMELINE_START_MINUTE + MIN_TIMELINE_SPAN);
  const roundedDuration = Math.ceil(paddedTop / 10) * 10;
  const minuteSpan = Math.max(roundedDuration - TIMELINE_START_MINUTE, MIN_TIMELINE_SPAN);
  const trackSpan = minuteSpan * MINUTE_WIDTH;
  const totalWidth = trackSpan + TRACK_PADDING * 2 + 40;

  const latestEventId = liveEvents.at(-1)?.id;

  // Sync Effect: Keep liveEvents in sync with the events prop
  useEffect(() => {
    setLiveEvents(sortByMinute(events));
  }, [events]);

  // Auto-Event Generator: Simulates live match updates
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setLiveEvents((prev) => {
        const nextEvent = buildNextEvent(prev);
        if (!nextEvent) return prev;
        return sortByMinute([...prev, nextEvent]);
      });
    }, AUTO_EVENT_INTERVAL);
    return () => window.clearInterval(intervalId);
  }, []);

  // Initial Scroll Position: Reset timeline to start on mount
  useEffect(() => {
    const scrollToStart = () => {
      if (viewportRef.current) viewportRef.current.scrollLeft = 0;
    };
    scrollToStart();
    const frame = requestAnimationFrame(scrollToStart);
    const timeout = setTimeout(scrollToStart, 50);
    return () => { cancelAnimationFrame(frame); clearTimeout(timeout); };
  }, []);

  // Auto-Scroll Activation: Enable auto-scroll after new events arrive
  useEffect(() => {
    if (liveEvents.length > initialEventCountRef.current) setAutoScrollEnabled(true);
  }, [liveEvents.length]);

  // Horizontal Scroll Handler: Convert vertical mouse wheel to horizontal scroll
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const handleWheel = (e: WheelEvent) => { e.preventDefault(); viewport.scrollLeft += e.deltaY; };
    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', handleWheel);
  }, []);

  // Follow Latest Event: Auto-scroll to newest event (pauses when hovering)
  useEffect(() => {
    if (!latestEventId || !autoScrollEnabled || isHovering) return;
    const scrollToLatest = () => {
      if (isHovering) return;
      const node = eventRefs.current[latestEventId];
      node?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    };
    scrollToLatest();
    const id = window.setInterval(scrollToLatest, 5000);
    return () => window.clearInterval(id);
  }, [latestEventId, autoScrollEnabled, isHovering]);

  // Keyboard Navigation: Close modals with Escape key
  useEffect(() => {
    if (!activeEvent && !listModal) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActiveEvent(null); setListModal(null); }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [activeEvent, listModal]);

  // Ref registration for event buttons
  const registerRef = (eventId: string) => (node: HTMLButtonElement | null) => {
    if (!node) { delete eventRefs.current[eventId]; return; }
    eventRefs.current[eventId] = node;
  };

  return (
    <section className="relative bg-linear-to-br from-slate-900 to-slate-800 rounded-3xl p-8 overflow-hidden border border-slate-700/50 shadow-2xl">
      {/* Geometric background pattern */}
      <div className="absolute inset-0 opacity-[0.05]">
        <svg className="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="geo-pattern" width="200" height="200" patternUnits="userSpaceOnUse">
              <polygon points="100,10 190,80 160,180 40,180 10,80" fill="none" stroke="currentColor" strokeWidth="1" />
              <polygon points="100,50 150,90 130,150 70,150 50,90" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geo-pattern)" className="text-slate-400" />
        </svg>
      </div>

      {/* Scoreline */}
      <Scoreline home={score.home} away={score.away} />

      {/* Home Team Legend */}
      <TeamLegend
        title="Home Team"
        eventCounts={homeEventCounts}
        onIconClick={(type) => setListModal({ type, team: "home" })}
        className="mb-6"
      />

      {/* Timeline Viewport */}
      <div ref={viewportRef} className="relative overflow-x-auto overflow-y-visible py-4 timeline-scrollbar">
        <div className="relative" style={{ width: totalWidth, minHeight: 220 }}>
          {/* Green Track */}
          <div
            className="absolute h-8 bg-emerald-600 rounded-sm z-0"
            style={{ left: TRACK_PADDING, right: 40, top: '50%', transform: 'translateY(-50%)' }}
          >
            <div className="absolute inset-0 bg-linear-to-r from-emerald-700 via-emerald-500 to-emerald-600 rounded-sm" />
          </div>

          {/* Goal Post */}
          <div className="absolute z-10" style={{ right: 0, top: '50%', transform: 'translateY(-50%)' }}>
            <GoalPost />
          </div>

          {/* Home events (above track) */}
          {homeEvents.map((event, index) => {
            const offsetMinutes = Math.max(0, event.minute - TIMELINE_START_MINUTE);
            const position = TRACK_PADDING + offsetMinutes * MINUTE_WIDTH;
            return (
              <motion.div
                key={event.id}
                className="absolute -translate-x-1/2 z-10"
                style={{ left: position, top: 'calc(50% - 60px)', willChange: 'transform' }}
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: [0, -3, -6, -3, 0] }}
                transition={{
                  opacity: { duration: 0.4 },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }
                }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <button
                  ref={registerRef(event.id)}
                  className="cursor-pointer hover:scale-110 transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-full"
                  style={{ transform: 'translateZ(0)' }}
                  onClick={() => setActiveEvent(event)}
                >
                  <EventCircle type={event.type} minute={event.minute} player={event.player} tooltipPosition="bottom" />
                </button>
              </motion.div>
            );
          })}

          {/* Away events (below track) */}
          {awayEvents.map((event, index) => {
            const offsetMinutes = Math.max(0, event.minute - TIMELINE_START_MINUTE);
            const position = TRACK_PADDING + offsetMinutes * MINUTE_WIDTH;
            return (
              <motion.div
                key={event.id}
                className="absolute -translate-x-1/2 z-10"
                style={{ left: position, top: 'calc(50% + 4px)', willChange: 'transform' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: [0, 3, 6, 3, 0] }}
                transition={{
                  opacity: { duration: 0.4 },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }
                }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <button
                  ref={registerRef(event.id)}
                  className="cursor-pointer hover:scale-110 transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-full"
                  style={{ transform: 'translateZ(0)' }}
                  onClick={() => setActiveEvent(event)}
                >
                  <EventCircle type={event.type} minute={event.minute} player={event.player} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Away Team Legend */}
      <TeamLegend
        title="Away Team"
        eventCounts={awayEventCounts}
        onIconClick={(type) => setListModal({ type, team: "away" })}
        className="mt-6"
      />

      {/* Event Detail Modal */}
      <AnimatePresence>
        {activeEvent && (
          <EventDetailModal event={activeEvent} onClose={() => setActiveEvent(null)} />
        )}
      </AnimatePresence>

      {/* Events List Modal */}
      <AnimatePresence>
        {listModal && (
          <EventsListModal
            events={listModal.team === "home" ? homeEvents : awayEvents}
            type={listModal.type}
            team={listModal.team}
            onClose={() => setListModal(null)}
            onSelectEvent={(event) => { setListModal(null); setActiveEvent(event); }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

