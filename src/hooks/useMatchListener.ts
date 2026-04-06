import { useEffect } from "react";
import { useGameStore } from "../store/gameStore";
import { OpCode } from "../types/game";
import type { MatchSnapshot } from "../types/game";

export const useMatchListener = () => {
  const { socket, setSnapshot, setMyMark, session, matchId } = useGameStore();

  useEffect(() => {
    if (!socket || !matchId) return;

    socket.onmatchdata = (result) => {
      if (result.op_code === OpCode.UPDATE) {
        const snapshot = JSON.parse(new TextDecoder().decode(result.data)) as MatchSnapshot;
        setSnapshot(snapshot);

        // Determine my mark (X or O) based on session userId
        const me = snapshot.players.find(p => p.userId === session?.user_id);
        if (me) {
          setMyMark(me.mark);
        }
      }
    };

    return () => {
      // In a real app, we might want to keep the listener if we support reconnect,
      // but for this assignment, we clean up on match exit.
      socket.onmatchdata = undefined;
    };
  }, [socket, matchId, session, setSnapshot, setMyMark]);
};
