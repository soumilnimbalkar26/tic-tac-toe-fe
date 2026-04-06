export enum OpCode {
  MOVE = 1,
  UPDATE = 2,
}

export type Mark = "X" | "O" | "";
export type MatchStatus = "waiting" | "active" | "draw" | "won";
export type GameMode = "classic" | "timed";

export interface PlayerInfo {
  userId: string;
  username: string;
  mark: "X" | "O";
}

export interface MatchSnapshot {
  board: Mark[];
  currentTurn: Mark;
  status: MatchStatus;
  winner: Mark;
  moveNumber: number;
  players: PlayerInfo[];
  mode: GameMode;
  turnDeadlineUnix: number;
  reconnectDeadlineMs: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  wins: number;
  losses: number;
  draws: number;
  winStreak: number;
}
