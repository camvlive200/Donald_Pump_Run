import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RetroButton } from "@/components/ui/retro-button";
import { useSubmitScore } from "@/hooks/use-scores";
import { Loader2, Trophy } from "lucide-react";
import { Input } from "@/components/ui/input";

interface GameOverDialogProps {
  isOpen: boolean;
  score: number;
  onRestart: () => void;
}

export function GameOverDialog({ isOpen, score, onRestart }: GameOverDialogProps) {
  const [username, setUsername] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submitScore = useSubmitScore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    try {
      await submitScore.mutateAsync({ username, score });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    }
  };

  // Reset state when dialog opens
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setUsername("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-card border-2 border-border p-8 rounded-lg max-w-md w-full shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary animate-pulse" />
        
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-retro text-primary mb-2 text-shadow-retro">GAME OVER</h2>
          <p className="text-muted-foreground font-sans">You got pumped!</p>
        </div>

        <div className="bg-background/50 p-6 rounded border border-white/10 mb-8 text-center">
          <div className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Final Score</div>
          <div className="text-5xl font-retro text-white drop-shadow-lg">{score}</div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Enter Name for Leaderboard</label>
              <Input
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength={10}
                className="bg-background border-border font-retro text-center uppercase"
                placeholder="PUMP_KING"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <RetroButton 
                type="button" 
                variant="secondary" 
                onClick={onRestart}
                className="w-full"
              >
                Retry
              </RetroButton>
              <RetroButton 
                type="submit" 
                disabled={submitScore.isPending || !username}
                className="w-full"
              >
                {submitScore.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit"}
              </RetroButton>
            </div>
          </form>
        ) : (
          <div className="text-center space-y-6">
            <div className="flex flex-col items-center justify-center space-y-2 text-secondary animate-bounce">
              <Trophy className="w-12 h-12" />
              <span className="font-retro text-sm">Score Submitted!</span>
            </div>
            <RetroButton onClick={onRestart} className="w-full">
              Play Again
            </RetroButton>
          </div>
        )}
      </motion.div>
    </div>
  );
}
