import type { MatchEvent, MatchEventType } from "@/types/matchEvent";
import {
    LIMITED_TYPE_CAPS,
    UNLIMITED_TYPES,
    HOME_PLAYERS,
    AWAY_PLAYERS,
    EVENT_DESCRIPTIONS,
    TIMELINE_START_MINUTE,
    MAX_MATCH_MINUTE,
} from "@/constants";

/**
 * Format minute display (e.g., "45'" or "90+3'")
 */
export const formatMinute = (minute: number): string => {
    if (minute <= 90) return `${minute}'`;
    const extra = minute - 90;
    return `90+${extra}'`;
};

/**
 * Capitalize first letter of a string
 */
export const capitalize = (value: string): string =>
    value.charAt(0).toUpperCase() + value.slice(1);

/**
 * Sort events by minute ascending
 */
export const sortByMinute = (list: MatchEvent[]): MatchEvent[] =>
    [...list].sort((a, b) => a.minute - b.minute);

/**
 * Get random item from array
 */
export const randomFrom = <T>(list: T[]): T =>
    list[Math.floor(Math.random() * list.length)];

/**
 * Count events by type
 */
export const getEventCounts = (events: MatchEvent[]): Record<MatchEventType, number> =>
    events.reduce(
        (acc, event) => {
            acc[event.type] = (acc[event.type] ?? 0) + 1;
            return acc;
        },
        {} as Record<MatchEventType, number>,
    );

/**
 * Calculate current score from events
 */
export const getScoreTally = (events: MatchEvent[]): { home: number; away: number } =>
    events.reduce(
        (acc, event) => {
            if (event.type === "goal") {
                if (event.team === "home") acc.home += 1;
                else acc.away += 1;
            }
            return acc;
        },
        { home: 0, away: 0 },
    );

/**
 * Get next minute for new event (random 1-8 minutes after last)
 */
const nextMinute = (events: MatchEvent[]): number => {
    const lastMinute = events.length > 0 ? events[events.length - 1].minute : TIMELINE_START_MINUTE;
    const next = lastMinute + Math.max(1, Math.ceil(Math.random() * 8));
    return Math.min(next, MAX_MATCH_MINUTE);
};

/**
 * Format description template with player and team
 */
const formatDescription = (template: string, player: string, team: "home" | "away"): string => {
    const teamLabel = team === "home" ? "home side" : "away side";
    return template.replace(/\{player\}/g, player).replace(/\{team\}/g, teamLabel);
};

/**
 * Maybe generate an assist for a goal (45% chance)
 */
const maybeAssist = (team: "home" | "away", scorer: string): string | undefined => {
    if (Math.random() < 0.55) return undefined;
    const pool = (team === "home" ? HOME_PLAYERS : AWAY_PLAYERS).filter((name) => name !== scorer);
    return pool.length ? randomFrom(pool) : undefined;
};

/**
 * Select next event type based on caps
 */
const selectEventType = (counts: Record<MatchEventType, number>): MatchEventType => {
    const limitedCandidates = Object.entries(LIMITED_TYPE_CAPS).reduce<MatchEventType[]>(
        (acc, [type, cap]) => {
            if (cap === undefined) return acc;
            const typed = type as MatchEventType;
            if ((counts[typed] ?? 0) < cap) acc.push(typed);
            return acc;
        },
        [],
    );
    const pool = [...limitedCandidates, ...UNLIMITED_TYPES];
    return pool.length ? randomFrom(pool) : randomFrom(UNLIMITED_TYPES);
};

/**
 * Build next random event for demo simulation
 */
export const buildNextEvent = (history: MatchEvent[]): MatchEvent | null => {
    const lastMinute = history.length > 0 ? history[history.length - 1].minute : 0;
    if (lastMinute >= MAX_MATCH_MINUTE) return null;

    const counts = getEventCounts(history);
    const type = selectEventType(counts);
    const team = randomFrom<"home" | "away">(["home", "away"]);
    const playerPool = team === "home" ? HOME_PLAYERS : AWAY_PLAYERS;
    const player = randomFrom(playerPool);
    const minute = nextMinute(history);

    if (minute > MAX_MATCH_MINUTE) return null;

    const id = `evt-${minute}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const description = formatDescription(randomFrom(EVENT_DESCRIPTIONS[type]), player, team);

    if (type === "goal") {
        const tally = getScoreTally(history);
        const updatedHome = tally.home + (team === "home" ? 1 : 0);
        const updatedAway = tally.away + (team === "away" ? 1 : 0);
        return { id, minute, type, team, player, description, assist: maybeAssist(team, player), scoreline: `${updatedHome}-${updatedAway}` };
    }

    return { id, minute, type, team, player, description };
};

/**
 * Get Tailwind classes for event circle colors
 */
export const getCircleColors = (type: MatchEventType): string => {
    switch (type) {
        case "goal": return "bg-emerald-500 text-white border-emerald-400";
        case "yellow-card": return "bg-amber-400 text-white border-amber-300";
        case "red-card": return "bg-red-500 text-white border-red-400";
        case "foul": return "bg-blue-500 text-white border-blue-400";
        case "var": return "bg-purple-500 text-white border-purple-400";
        default: return "bg-slate-500 text-white border-slate-400";
    }
};

/**
 * Get Tailwind classes for icon background colors
 */
export const getIconBgColor = (type: MatchEventType): string => {
    switch (type) {
        case "goal": return "bg-emerald-500";
        case "yellow-card": return "bg-amber-400 text-white";
        case "red-card": return "bg-red-500";
        case "foul": return "bg-blue-500";
        case "var": return "bg-purple-500";
        default: return "bg-slate-500";
    }
};

/**
 * Get Tailwind classes for modal badge colors
 */
export const getBadgeColors = (type: MatchEventType): string => {
    switch (type) {
        case "goal": return "bg-emerald-500/20 text-emerald-400";
        case "yellow-card": return "bg-amber-500/20 text-amber-400";
        case "red-card": return "bg-red-500/20 text-red-400";
        case "var": return "bg-purple-500/20 text-purple-400";
        default: return "bg-blue-500/20 text-blue-400";
    }
};

