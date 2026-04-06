import { useState, useEffect } from "react";
import { getSession, createSocket } from "./api/nakama";
import { gameService } from "./api/gameService";
import { useGameStore } from "./store/gameStore";
import { Board } from "./components/Game/Board";
import { GameStatus } from "./components/Game/GameStatus";
import { useMatchListener } from "./hooks/useMatchListener";
import { User, Loader2, RotateCcw, Swords, Timer, Trophy as TrophyIcon } from "lucide-react";
import type { GameMode, LeaderboardEntry } from "./types/game";

function App() {
  const [nickname, setNickname] = useState("");
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const { 
    session, setSession, socket, setSocket, matchId, setMatchId, 
    setMatchmaking, isMatchmaking, snapshot, resetGame 
  } = useGameStore();

  useMatchListener();

  const handleAuth = async () => {
    if (!nickname) return;
    try {
      const sess = await getSession(nickname);
      setSession(sess);
      const sock = await createSocket(sess);
      setSocket(sock);
      
      // Fetch initial leaderboard
      const entries = await gameService.getLeaderboard(sess);
      setLeaderboard(entries);
    } catch (e) {
      console.error("Auth failed:", e);
    }
  };

  const startMatch = async (mode: GameMode) => {
    if (!session || !socket) return;
    setMatchmaking(true);
    resetGame();
    
    try {
      const id = await gameService.findOrCreateMatch(session, mode);
      await socket.joinMatch(id);
      setMatchId(id);
      setMatchmaking(false);
    } catch (e) {
      console.error("Failed to start match:", e);
      setMatchmaking(false);
    }
  };

  const isFinished = snapshot?.status === "won" || snapshot?.status === "draw";

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12 animate-in fade-in duration-1000">
        <div className="text-center space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">
            Multiplayer Arena
          </div>
          <h1 className="text-7xl font-black text-white tracking-tighter italic leading-none">LILA</h1>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Global Tic-Tac-Toe</p>
        </div>
        
        <div className="bg-slate-900/40 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl w-full max-w-md backdrop-blur-md">
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Player Identity</label>
              <div className="relative group">
                <User className="absolute left-4 top-4 text-slate-600 h-5 w-5 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Enter your handle"
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/50 transition-all shadow-inner font-medium"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
                />
              </div>
            </div>
            
            <button
              onClick={handleAuth}
              className="w-full bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-black py-5 rounded-2xl transition-all shadow-[0_20px_40px_-15px_rgba(37,99,235,0.4)] flex items-center justify-center gap-3 group"
            >
              Start Playing
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isMatchmaking) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 py-12">
        <div className="relative">
          <div className="h-24 w-24 rounded-full border-4 border-blue-500/10 border-t-blue-500 animate-spin" />
          <Swords className="h-8 w-8 text-blue-400 absolute inset-0 m-auto animate-pulse" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-3xl font-black text-white tracking-tight italic">FINDING MATCH</p>
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] animate-pulse">Assigning authoritative server...</p>
        </div>
      </div>
    );
  }

  if (!matchId) {
    return (
      <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 py-8 animate-in slide-in-from-bottom-4 duration-500">
        {/* Game Modes */}
        <div className="space-y-6">
          <h2 className="text-xl font-black text-white italic px-2">CHOOSE MODE</h2>
          <div className="grid gap-4">
            <button 
              onClick={() => startMatch("classic")}
              className="group bg-slate-900/40 border border-white/5 hover:border-blue-500/50 p-6 rounded-3xl transition-all text-left flex items-center gap-6"
            >
              <div className="h-16 w-16 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                <Swords className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-black text-white text-lg">CLASSIC</h3>
                <p className="text-slate-500 text-xs font-medium">Authoritative 1v1 match. No timer.</p>
              </div>
            </button>

            <button 
              onClick={() => startMatch("timed")}
              className="group bg-slate-900/40 border border-white/5 hover:border-rose-500/50 p-6 rounded-3xl transition-all text-left flex items-center gap-6"
            >
              <div className="h-16 w-16 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-all">
                <Timer className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-black text-white text-lg">TIMED</h3>
                <p className="text-slate-500 text-xs font-medium">30s turn limit. Speed is tactical.</p>
              </div>
            </button>
          </div>
        </div>

        {/* Mini Leaderboard */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-black text-white italic">LEADERBOARD</h2>
            <TrophyIcon className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="bg-slate-950/50 rounded-3xl border border-white/5 overflow-hidden">
            <div className="grid grid-cols-4 px-6 py-4 border-b border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
              <span className="col-span-2">Player</span>
              <span className="text-center">Wins</span>
              <span className="text-center">Streak</span>
            </div>
            <div className="divide-y divide-white/5 max-h-[280px] overflow-y-auto">
              {leaderboard.length === 0 ? (
                <div className="p-12 text-center text-slate-600 font-bold text-xs">NO RECORDS YET</div>
              ) : (
                leaderboard.map((entry, i) => (
                  <div key={entry.userId} className="grid grid-cols-4 px-6 py-4 items-center">
                    <div className="col-span-2 flex items-center gap-3">
                      <span className={`text-[10px] font-black w-4 ${i < 3 ? 'text-yellow-500' : 'text-slate-600'}`}>{i + 1}</span>
                      <span className="text-sm font-bold text-white truncate">{entry.username}</span>
                    </div>
                    <span className="text-center text-sm font-black text-blue-400">{entry.wins}</span>
                    <span className="text-center text-sm font-black text-slate-400">{entry.winStreak}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 py-8 animate-in zoom-in-95 duration-500 max-w-md mx-auto">
      <GameStatus />
      
      <div className="relative">
        <Board />
        
        {/* Play Again Overlay */}
        {isFinished && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center space-y-6 animate-in fade-in zoom-in duration-500 z-30 p-8 text-center">
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-white tracking-tighter italic uppercase">Match Over</h2>
              <p className="text-slate-400 font-bold text-sm tracking-wide">Ready for a rematch?</p>
            </div>
            <button
              onClick={() => setMatchId(null)}
              className="bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-black px-12 py-4 rounded-2xl transition-all flex items-center gap-3 shadow-[0_15px_30px_-10px_rgba(37,99,235,0.5)]"
            >
              <RotateCcw className="h-5 w-5" />
              Return to Lobby
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-2 opacity-30 hover:opacity-100 transition-opacity">
        <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Authoritative Match ID</p>
        <p className="text-[8px] font-mono text-slate-700 truncate w-64 text-center">{matchId}</p>
      </div>
    </div>
  );
}

export default App;
