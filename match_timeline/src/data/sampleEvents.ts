import { MatchEvent } from "@/types/matchEvent";

// Initial events within the first 15 minutes - timeline will expand as more events are added
export const sampleEvents: MatchEvent[] = [
  {
    id: "evt-01",
    minute: 4,
    type: "foul",
    team: "away",
    player: "L. Duarte",
    description:
      "Clipped Rivera to stop a wide break, gifting a dangerous free kick.",
  },
  {
    id: "evt-02",
    minute: 9,
    type: "goal",
    team: "home",
    player: "A. Smith",
    assist: "M. Reyes",
    scoreline: "1-0",
    description: "Arrived late to the box and volleyed home the cut-back.",
  },
  {
    id: "evt-03",
    minute: 14,
    type: "yellow-card",
    team: "away",
    player: "J. Pinto",
    description: "Booked for persistent fouls on the edge of the area.",
  },
];
