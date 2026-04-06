import React from "react";
import { useGameStore } from "../../store/gameStore";
import { OpCode } from "../../types/game";

export const Board: React.FC = () => {
  const { snapshot, socket, matchId, myMark } = useGameStore();

  if (!snapshot) return null;

  const isMyTurn = snapshot.currentTurn === myMark && snapshot.status === "active";
  const isFinished = snapshot.status === "won" || snapshot.status === "draw";

  const handleCellClick = (index: number) => {
    if (snapshot.board[index] !== "" || !isMyTurn || isFinished) return;
    
    // Backend expects OpCode 1 and { "cell": index }
    socket?.sendMatchState(matchId!, OpCode.MOVE, JSON.stringify({ cell: index }));
  };

  return (
    <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto mt-4 p-4 bg-white/5 rounded-2xl shadow-inner border border-white/10 relative">
      {snapshot.board.map((cell, idx) => (
        <button
          key={idx}
          onClick={() => handleCellClick(idx)}
          className={`h-20 w-20 flex items-center justify-center text-4xl font-bold rounded-xl transition-all duration-200 transform
            ${cell === "" && isMyTurn ? "hover:bg-white/10 hover:scale-105 cursor-pointer" : "cursor-default"}
            ${cell !== "" ? "bg-white/5" : "bg-white/5 border border-dashed border-white/10"}
            ${cell === "X" ? "text-blue-400 shadow-[0_0_15px_-3px_rgba(96,165,250,0.5)]" : cell === "O" ? "text-rose-400 shadow-[0_0_15px_-3px_rgba(248,113,113,0.5)]" : ""}
            ${!isMyTurn && cell === "" ? "opacity-30" : ""}
          `}
          disabled={cell !== "" || !isMyTurn || isFinished}
        >
          {cell}
        </button>
      ))}
      
      {/* Active turn visual feedback */}
      {isMyTurn && (
        <div className="absolute -inset-1 rounded-3xl border-2 border-blue-500/20 animate-pulse pointer-events-none"></div>
      )}
    </div>
  );
};
