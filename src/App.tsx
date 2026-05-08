import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  LayoutDashboard, 
  Gamepad2, 
  Github, 
  ShieldCheck, 
  Box,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import Quiz from './components/Quiz';
import Results from './components/Results';
import Dashboard from './components/Dashboard';
import { CATEGORIES } from './constants';
import { cn } from './lib/utils';

type ViewState = 'landing' | 'quiz' | 'results' | 'dashboard';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<{ score: number; total: number } | null>(null);

  const startQuiz = (cat: string) => {
    setSelectedCategory(cat);
    setView('quiz');
  };

  const handleQuizComplete = (score: number, total: number) => {
    setLastResult({ score, total });
    setView('results');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500 selection:text-white font-sans">
      {/* Background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-zinc-900 bg-black/50 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5 rounded-lg">
            <Trophy size={20} className="text-white" />
          </div>
          <span className="font-black text-xl italic tracking-tighter uppercase">SportQ</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {[
            { id: 'landing', label: 'Quizzes', icon: Gamepad2 },
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewState)}
              className={cn(
                "flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-colors",
                view === item.id ? "text-blue-500" : "text-zinc-500 hover:text-white"
              )}
            >
              <item.icon size={16} />
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/example/sportq" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
            <Github size={20} />
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              {/* Hero */}
              <div className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-400 uppercase tracking-widest mb-6"
                >
                  <Box size={14} className="text-blue-500" /> Dockerized & GitHub Integrated
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.9] mb-8">
                  The Arena for <span className="text-blue-500">Sport</span> Fanatics.
                </h1>
                <p className="text-zinc-500 text-lg md:text-xl max-w-xl leading-relaxed">
                  Challenge yourself with curated questions from the world of Football and Cricket. Track your progress with our analytics dashboard.
                </p>
              </div>

              {/* Quiz Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(CATEGORIES).map(([id, cat], i) => (
                  <motion.button
                    key={id}
                    onClick={() => startQuiz(id)}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-left overflow-hidden hover:border-zinc-700 transition-all"
                  >
                    <div className={cn(
                      "absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20 transition-opacity group-hover:opacity-40",
                      id === 'football' ? "bg-emerald-500" : "bg-sky-500"
                    )} />
                    
                    <div className="relative z-10">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center mb-6",
                        id === 'football' ? "bg-emerald-500/10 text-emerald-500" : "bg-sky-500/10 text-sky-500"
                      )}>
                        <Gamepad2 />
                      </div>
                      <h3 className="text-3xl font-black uppercase mb-2">{cat.title}</h3>
                      <p className="text-zinc-500 mb-8 max-w-[240px]">
                        {id === 'football' ? 'Test your knowledge on FIFA, UEFA, and League history.' : 'Prove your mastery of test, ODI, and T20 cricket.'}
                      </p>
                      <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
                        Start Quiz <ChevronRight size={18} />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Tooling Showcase */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-zinc-900">
                {[
                  { icon: ShieldCheck, title: "Automated Testing", desc: "Integrated Vitest for rigorous question validation and UI testing." },
                  { icon: Box, title: "Docker Ready", desc: "Containerized architecture ensuring consistent deployment everywhere." },
                  { icon: Github, title: "Git Managed", desc: "Full version control and collaboration through GitHub integration." },
                ].map((item, i) => (
                  <div key={i} className="space-y-4">
                    <div className="text-blue-500"><item.icon size={24} /></div>
                    <h4 className="font-bold uppercase tracking-wider">{item.title}</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'quiz' && selectedCategory && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Quiz 
                category={selectedCategory} 
                onComplete={handleQuizComplete} 
                onCancel={() => setView('landing')}
              />
            </motion.div>
          )}

          {view === 'results' && lastResult && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Results 
                score={lastResult.score} 
                total={lastResult.total} 
                onRetry={() => setView('landing')}
                onGoToDashboard={() => setView('dashboard')}
              />
            </motion.div>
          )}

          {view === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div>
                <h1 className="text-4xl font-black uppercase mb-2">Performance Dashboard</h1>
                <p className="text-zinc-500">Your journey to becoming a sports expert.</p>
              </div>
              <Dashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-900 py-12 px-6 mt-24">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 opacity-50">
              <Trophy size={16} />
              <span className="font-black italic uppercase text-sm">SportQ</span>
            </div>
            <p className="text-xs text-zinc-600">© 2026 SportQ Analytics. Built for the modern athlete.</p>
          </div>
          <div className="flex gap-8 items-center text-xs font-bold uppercase tracking-widest text-zinc-600">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
