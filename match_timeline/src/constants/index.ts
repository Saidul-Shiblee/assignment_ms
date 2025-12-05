import type { MatchEventType } from "@/types/matchEvent";

// Timeline layout constants
export const MINUTE_WIDTH = 50;
export const TRACK_PADDING = 60;
export const TIMELINE_START_MINUTE = 0;
export const MIN_TIMELINE_SPAN = 20;
export const MAX_MATCH_MINUTE = 95;
export const AUTO_EVENT_INTERVAL = 3_000;

// Event type caps for demo simulation
export const LIMITED_TYPE_CAPS: Partial<Record<MatchEventType, number>> = {
    goal: 4,
    "yellow-card": 6,
    "red-card": 2,
};

export const UNLIMITED_TYPES: MatchEventType[] = ["foul", "var"];

// Player names for demo simulation
export const HOME_PLAYERS = [
    "A. Smith", "D. Navarro", "M. Reyes", "J. Lemar", "I. Okoro", "C. Mbaye",
];

export const AWAY_PLAYERS = [
    "S. Kagawa", "J. Pinto", "L. Duarte", "R. Okoye", "T. Mensah", "A. Silva",
];

// Event descriptions for demo simulation
export const EVENT_DESCRIPTIONS: Record<MatchEventType, string[]> = {
    goal: [
        "{player} lifts it over the keeper with a composed finish.",
        "{player} rifles home from the edge of the box.",
        "{player} arrives late to steer in a low cross.",
    ],
    foul: [
        "{player} halts the break with a tactical tug.",
        "{player} bundles over the runner near halfway.",
        "{player} clips the heels to stop the counter.",
    ],
    "yellow-card": [
        "{player} goes into the book for dissent.",
        "{player} is cautioned after a late slide.",
        "{player} earns a yellow for persistent fouling.",
    ],
    "red-card": [
        "{player} is dismissed for a last-man challenge.",
        "{player} sees red after a reckless lunge.",
        "{player} receives marching orders for violent conduct.",
    ],
    var: [
        "VAR checks a potential {team} penalty incident.",
        "Officials review a possible handball against the {team}.",
        "VAR confirms no clear error involving the {team}.",
    ],
};

// Human-readable labels for event types
export const TYPE_LABELS: Record<MatchEventType, string> = {
    goal: "Goal",
    foul: "Foul",
    "yellow-card": "Yellow Card",
    "red-card": "Red Card",
    var: "VAR Review",
};

