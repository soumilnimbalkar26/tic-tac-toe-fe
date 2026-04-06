import { create } from "zustand";
import type { MatchSnapshot, Mark } from "../types/game";
import type { Session, Socket } from "@heroiclabs/nakama-js";

interface GameStore {
  session: Session | null;
  socket: Socket | null;
  matchId: string | null;
  snapshot: MatchSnapshot | null;
  myMark: Mark | null;
  isMatchmaking: boolean;

  setSession: (session: Session) => void;
  setSocket: (socket: Socket) => void;
  setMatchId: (matchId: string | null) => void;
  setMatchmaking: (status: boolean) => void;
  setSnapshot: (snapshot: MatchSnapshot | null) => void;
  setMyMark: (mark: Mark) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
  session: null,
  socket: null,
  matchId: null,
  snapshot: null,
  myMark: null,
  isMatchmaking: false,

  setSession: (session) => set({ session }),
  setSocket: (socket) => set({ socket }),
  setMatchId: (matchId) => set({ matchId }),
  setMatchmaking: (isMatchmaking) => set({ isMatchmaking }),
  setSnapshot: (snapshot) => set({ snapshot }),
  setMyMark: (myMark) => set({ myMark }),
  resetGame: () => set({ 
    snapshot: null, 
    matchId: null, 
    isMatchmaking: false, 
    myMark: null 
  }),
}));
