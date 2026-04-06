import { client } from "./nakama";
import type { Session } from "@heroiclabs/nakama-js";
import type { GameMode, LeaderboardEntry } from "../types/game";

export const gameService = {
  createMatch: async (session: Session, mode: GameMode = "classic") => {
    const rpc = await client.rpc(session, "create_match", { mode });
    return (rpc.payload as { matchId: string }).matchId;
  },

  findOrCreateMatch: async (session: Session, mode: GameMode = "classic") => {
    const rpc = await client.rpc(session, "find_or_create_match", { mode });
    return (rpc.payload as { matchId: string }).matchId;
  },

  getLeaderboard: async (session: Session): Promise<LeaderboardEntry[]> => {
    const rpc = await client.rpc(session, "get_leaderboard", {});
    return (rpc.payload as { entries: LeaderboardEntry[] }).entries;
  }
};
