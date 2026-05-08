import React from 'react';
import { motion } from 'motion/react';
import { Trophy, RefreshCcw, LayoutDashboard, Share2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface ResultsProps {
  score: number;
  total: number;
  onRetry: () => void;
  onGoToDashboard: () => void;
}

export default function Results({ score, total, onRetry, onGoToDashboard }: ResultsProps) {
  const percentage = Math.round((score / total) * 100);
  
  const getFeedback = () => {
    if (percentage === 100) return { title: "Perfect Game!", desc: "You're a true sports legend.", color: "text-yellow-500" };
    if (percentage >= 70) return { title: "Great Job!", desc: "You definitely know your sports.", color: "text-emerald-500" };
    return { title: "Heads Up!", desc: "Keep practicing to climb the leaderboard.", color: "text-zinc-400" };
  };

  const feedback = getFeedback();

  return (
    <div className="max-w-md mx-auto text-center py-12 px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-8 flex justify-center"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
          <Trophy size={80} className={cn("relative z-10 mx-auto", feedback.color)} />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-2 mb-10"
      >
        <h2 className="text-3xl font-black uppercase tracking-tight">{feedback.title}</h2>
        <p className="text-zinc-500">{feedback.desc}</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 mb-8"
      >
        <div className="grid grid-cols-2 divide-x divide-zinc-800">
          <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Final Score</p>
            <p className="text-4xl font-black font-mono">{score}<span className="text-zinc-600 text-xl">/{total}</span></p>
          </div>
          <div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Percentage</p>
            <p className="text-4xl font-black font-mono">{percentage}%</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-3">
        <button
          onClick={onRetry}
          className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
        >
          <RefreshCcw size={20} />
          Play Again
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onGoToDashboard}
            className="bg-zinc-900 text-white border border-zinc-800 font-bold py-3 rounded-xl hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button
            className="bg-zinc-900 text-white border border-zinc-800 font-bold py-3 rounded-xl hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <Share2 size={18} />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
