import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, Question } from '../constants';
import { ChevronRight, Timer, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface QuizProps {
  category: string;
  onComplete: (score: number, total: number) => void;
  onCancel: () => void;
}

export default function Quiz({ category, onComplete, onCancel }: QuizProps) {
  const quizData = CATEGORIES[category as keyof typeof CATEGORIES];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !isAnswered) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(-1); // Timeout
    }
  }, [timeLeft, isAnswered]);

  const handleAnswer = (optionIndex: number) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    if (optionIndex === quizData.questions[currentIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < quizData.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(15);
    } else {
      onComplete(score, quizData.questions.length);
    }
  };

  const currentQuestion = quizData.questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <span className={cn(
            "text-xs font-bold uppercase tracking-widest px-2 py-1 rounded",
            category === 'football' ? "bg-emerald-500/20 text-emerald-500" : "bg-sky-500/20 text-sky-500"
          )}>
            {quizData.title} Quiz
          </span>
          <h2 className="text-zinc-500 text-sm mt-1">Question {currentIndex + 1} of {quizData.questions.length}</h2>
        </div>
        <div className={cn(
          "flex items-center gap-2 font-mono font-bold text-xl",
          timeLeft < 5 ? "text-red-500 animate-pulse" : "text-zinc-300"
        )}>
          <Timer size={20} />
          {timeLeft}s
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800">
          <motion.div 
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / quizData.questions.length) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <h3 className="text-xl md:text-2xl font-bold leading-tight">
              {currentQuestion.text}
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={isAnswered}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all duration-200 group flex items-center justify-between",
                    !isAnswered && "border-zinc-800 hover:border-blue-500 hover:bg-blue-500/5",
                    isAnswered && idx === currentQuestion.correctAnswer && "border-emerald-500 bg-emerald-500/10 text-emerald-500",
                    isAnswered && idx === selectedOption && idx !== currentQuestion.correctAnswer && "border-red-500 bg-red-500/10 text-red-500",
                    isAnswered && idx !== currentQuestion.correctAnswer && idx !== selectedOption && "border-zinc-800 opacity-50"
                  )}
                >
                  <span className="font-medium">{option}</span>
                  {!isAnswered && (
                    <ChevronRight size={18} className="text-zinc-700 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-transform" />
                  )}
                </button>
              ))}
            </div>

            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-4"
              >
                <button
                  onClick={nextQuestion}
                  className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                >
                  {currentIndex === quizData.questions.length - 1 ? 'See Results' : 'Next Question'}
                  <ChevronRight size={20} />
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        onClick={onCancel}
        className="mt-8 text-zinc-500 hover:text-white transition-colors text-sm underline underline-offset-4 decoration-zinc-700"
      >
        Quit Quiz
      </button>
    </div>
  );
}
