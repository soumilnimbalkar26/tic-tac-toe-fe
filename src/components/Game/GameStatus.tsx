import React, { useState, useEffect } from "react";
import { useGameStore } from "../../store/gameStore";
import { Trophy, Clock, AlertCircle } from "lucide-react";

export const GameStatus: React.FC = () => {
  const { snapshot, myMark } = useGameStore();
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!snapshot || snapshot.mode === "classic" || snapshot.status !== "active") {
      setTimeLeft(0);
      return;
    }

    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((snapshot.turnDeadlineUnix - Date.now()) / 1000));
      setTimeLeft(remaining);
    }, 1000);

    return () => clearInterval(timer);
  }, [snapshot]);

  if (!snapshot) return null;

  const isMyTurn = snapshot.currentTurn === myMark;
  const isFinished = snapshot.status === "won" || snapshot.status === "draw";
  const opponent = snapshot.players.find(p => p.mark !== myMark);

  // Check for reconnect grace period
  const isGraceActive = snapshot.reconnectDeadlineMs > Date.now();
  const graceTime = Math.max(0, Math.ceil((snapshot.reconnectDeadlineMs - Date.now()) / 1000));

  const getStatusText = () => {
    if (isGraceActive) return `Opponent disconnected! Reconnecting in ${graceTime}s...`;
    if (snapshot.status === "waiting") return "Waiting for a challenger...";
    if (snapshot.status === "draw") return "Stalemate! It's a draw.";
    if (snapshot.status === "won") {
      return snapshot.winner === myMark ? "Victory is yours! 🎉" : "Defeat! Better luck next time.";
    }
    return isMyTurn ? "Your turn to move" : `${opponent?.username || 'Opponent'}'s turn`;
  };

  return (
    <div className="w-full max-w-sm mx-auto space-y-6">
      {/* Visual Turn Indicator */}
      <div className="flex items-center justify-between px-2">
        <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${myMark === snapshot.currentTurn ? "scale-110" : "opacity-40"}`}>
          <div className={`h-14 w-14 rounded-2xl border-2 flex items-center justify-center text-2xl font-black ${myMark === 'X' ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-rose-500 bg-rose-500/10 text-rose-400'}`}>
            {myMark}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">You</span>
        </div>

        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-slate-700 to-transparent mx-4" />

        <div className={`flex flex-col items-center gap-2 transition-all duration-300 ${opponent?.mark === snapshot.currentTurn ? "scale-110" : "opacity-40"}`}>
          <div className={`h-14 w-14 rounded-2xl border-2 flex items-center justify-center text-2xl font-black ${opponent?.mark === 'X' ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-rose-500 bg-rose-500/10 text-rose-400'}`}>
            {opponent?.mark || (myMark === 'X' ? 'O' : 'X')}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 truncate max-w-[60px]">
            {opponent?.username || 'Opponent'}
          </span>
        </div>
      </div>

      {/* Dynamic Status Banner */}
      <div className={`py-3 px-6 rounded-2xl border text-sm font-bold flex items-center justify-center gap-3 shadow-xl transition-all duration-500
        ${snapshot.status === "won" ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-400" : 
          isGraceActive ? "bg-rose-500/20 border-rose-500/50 text-rose-400 animate-pulse" :
          "bg-slate-800/80 border-slate-700 text-slate-200"}
      `}>
        {snapshot.status === "won" && <Trophy className="h-4 w-4" />}
        {snapshot.status === "active" && !isGraceActive && <Clock className="h-4 w-4 text-blue-400" />}
        {isGraceActive && <AlertCircle className="h-4 w-4" />}
        
        <span className="tracking-tight">{getStatusText()}</span>

        {timeLeft > 0 && (
          <span className="ml-auto bg-slate-900/80 px-2 py-0.5 rounded-lg text-xs font-mono border border-white/5">
            {timeLeft}s
          </span>
        )}
      </div>
    </div>
  );
};
