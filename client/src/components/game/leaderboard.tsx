import { useScores } from "@/hooks/use-scores";
import { Loader2, Medal } from "lucide-react";

export function Leaderboard() {
  const { data: scores, isLoading, error } = useScores();

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-destructive text-center font-retro text-xs p-4">
        Failed to load scores
      </div>
    );
  }

  return (
    <div className="bg-card/50 backdrop-blur border border-white/10 rounded-lg p-4 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/10">
        <Medal className="w-5 h-5 text-yellow-400" />
        <h3 className="font-retro text-sm text-yellow-400 uppercase tracking-wider">Top Pumpers</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-2">
        {scores?.length === 0 ? (
          <div className="text-center text-muted-foreground text-xs py-8">
            No scores yet. Be the first!
          </div>
        ) : (
          scores?.sort((a, b) => b.score - a.score).map((score, idx) => (
            <div 
              key={score.id} 
              className={`flex items-center justify-between p-2 rounded text-sm font-mono ${
                idx < 3 ? 'bg-white/5 border border-white/5' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-6 text-center font-bold ${
                  idx === 0 ? 'text-yellow-400' : 
                  idx === 1 ? 'text-gray-400' : 
                  idx === 2 ? 'text-amber-600' : 
                  'text-muted-foreground'
                }`}>
                  #{idx + 1}
                </span>
                <span className="text-foreground truncate max-w-[120px]">{score.username}</span>
              </div>
              <span className="text-primary font-bold">{score.score}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
