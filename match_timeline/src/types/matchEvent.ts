export type MatchEventType =
  | "goal"
  | "foul"
  | "yellow-card"
  | "red-card"
  | "var";

export interface MatchEvent {
  id: string;
  minute: number;
  type: MatchEventType;
  team: "home" | "away";
  player: string;
  description?: string;
  detail?: string;
  assist?: string;
  scoreline?: string;
}

