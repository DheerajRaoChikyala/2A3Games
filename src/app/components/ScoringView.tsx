import React, { useState } from 'react';
import { ArrowLeft, X, Save, Trophy, Play, CheckCircle2, AlertCircle, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface ScoringViewProps {
  onClose: () => void;
  sport?: 'Badminton' | 'Cricket' | 'Esports';
}

export const ScoringView: React.FC<ScoringViewProps> = ({ onClose, sport = 'Badminton' }) => {
  const [activeMatch, setActiveMatch] = useState<any>(null);
  const [scores, setScores] = useState({ 
    p1: 0, p2: 0, 
    s1_p1: 21, s1_p2: 15, // Badminton
    runs: 42, wickets: 3, overs: '4.2', target: 124, // Cricket
    p1_wickets: 0, p2_wickets: 0
  });

  const MATCHES = [
    { id: '1', p1: 'Rising Stars', p2: 'Super Kings', category: 'Open T20', court: 'Pitch A', status: 'Live', sport: 'Cricket' },
    { id: '2', p1: 'John Doe', p2: 'Amit Shah', category: 'MS', court: '3', status: 'Live', sport: 'Badminton' },
    { id: '3', p1: 'Rahul R', p2: 'Suresh K', category: 'MS', court: '1', status: 'Upcoming', sport: 'Badminton' },
  ];

  const handleUpdateScore = () => {
    toast.success('Scores updated and brackets synced');
    setActiveMatch(null);
  };

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-[100] flex flex-col">
      <header className="px-5 pt-12 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
            <ArrowLeft size={18} />
          </button>
          <h2 className="font-black text-gray-900 text-sm uppercase tracking-wider">Scoring Arena</h2>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-xl">
          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Connected</span>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-5 pb-10">
        {!activeMatch ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Active Matches</h3>
              <span className="text-[10px] font-black text-blue-600 uppercase">Court View</span>
            </div>
            <div className="space-y-4">
              {MATCHES.map((match) => (
                <button 
                  key={match.id}
                  onClick={() => setActiveMatch(match)}
                  className="w-full bg-white p-5 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-5 active:scale-[0.98] transition-all group"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black italic text-lg shadow-inner ${match.status === 'Live' ? 'bg-gray-900 text-white shadow-xl shadow-gray-200' : 'bg-gray-50 text-gray-300'}`}>
                    {match.court[0]}{match.court.slice(-1)}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-base font-black text-gray-900 leading-tight uppercase italic tracking-tighter group-hover:text-blue-600 transition-colors">{match.p1} vs {match.p2}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1.5">{match.category} • {match.sport}</p>
                  </div>
                  {match.status === 'Live' ? (
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Play size={18} />
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 text-gray-300 rounded-2xl">
                      <Play size={18} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {activeMatch.sport === 'Cricket' ? (
              <div className="space-y-8">
                <div className="text-center">
                  <span className="text-[10px] font-black text-red-600 bg-red-50 px-4 py-1.5 rounded-full uppercase tracking-[0.2em] border border-red-100">1st Innings • Over 5</span>
                  <div className="flex items-center justify-center gap-8 mt-10">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 bg-gray-900 rounded-[2rem] flex items-center justify-center text-white text-2xl font-black italic shadow-2xl border-4 border-white">{activeMatch.p1[0]}</div>
                      <p className="text-sm font-black text-gray-900 mt-2 uppercase italic">{activeMatch.p1}</p>
                    </div>
                    <div className="text-3xl font-black text-gray-200 italic">VS</div>
                    <div className="flex flex-col items-center opacity-40">
                      <div className="w-20 h-20 bg-gray-100 rounded-[2rem] flex items-center justify-center text-gray-900 text-2xl font-black italic">{activeMatch.p2[0]}</div>
                      <p className="text-sm font-black text-gray-900 mt-2 uppercase italic">{activeMatch.p2}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900 rounded-[3rem] p-10 text-center shadow-2xl shadow-gray-300 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12"><Trophy size={120} /></div>
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-4">Live Scoreboard</p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-7xl font-black text-white italic tracking-tighter">{scores.runs}</span>
                    <span className="text-4xl font-black text-gray-700 italic">/</span>
                    <span className="text-5xl font-black text-red-500 italic tracking-tighter">{scores.wickets}</span>
                  </div>
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <div className="px-4 py-1.5 bg-white/5 rounded-xl border border-white/5">
                      <p className="text-[10px] font-bold text-gray-500 uppercase">Overs</p>
                      <p className="text-base font-black text-white italic">{scores.overs}</p>
                    </div>
                    <div className="px-4 py-1.5 bg-white/5 rounded-xl border border-white/5">
                      <p className="text-[10px] font-bold text-gray-500 uppercase">Target</p>
                      <p className="text-base font-black text-blue-400 italic">{scores.target}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {[0, 1, 2, 3, 4, 6, 'W', 'Wd'].map((val) => (
                    <button 
                      key={val}
                      onClick={() => {
                        if (val === 'W') setScores(s => ({...s, wickets: s.wickets + 1}));
                        else if (val === 'Wd') setScores(s => ({...s, runs: s.runs + 1}));
                        else setScores(s => ({...s, runs: s.runs + (val as number)}));
                        toast.success(`Registered ${val}`);
                      }}
                      className={`h-16 rounded-[1.25rem] flex items-center justify-center font-black text-xl active:scale-90 transition-all shadow-sm ${
                        val === 'W' ? 'bg-red-600 text-white shadow-red-100' : 
                        val === 6 || val === 4 ? 'bg-blue-600 text-white shadow-blue-100' : 'bg-white text-gray-900 border border-gray-100 hover:border-blue-200'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="text-center">
                  <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-[0.2em] border border-blue-100 italic">Set 2 In Progress</span>
                  <div className="flex items-center justify-center gap-8 mt-10">
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 bg-gray-900 rounded-[2.5rem] flex items-center justify-center text-white text-2xl font-black italic shadow-2xl border-4 border-white">{activeMatch.p1[0]}</div>
                      <p className="text-sm font-black text-gray-900 mt-2 uppercase italic">{activeMatch.p1}</p>
                    </div>
                    <div className="text-3xl font-black text-gray-200 italic">VS</div>
                    <div className="flex flex-col items-center">
                      <div className="w-20 h-20 bg-gray-100 rounded-[2.5rem] flex items-center justify-center text-gray-900 text-2xl font-black italic border-2 border-gray-100 shadow-xl">{activeMatch.p2[0]}</div>
                      <p className="text-sm font-black text-gray-900 mt-2 uppercase italic">{activeMatch.p2}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-10 px-4">
                  <div className="flex flex-col items-center gap-4">
                    <button 
                      onClick={() => setScores(s => ({...s, p1: s.p1 + 1}))} 
                      className="w-24 h-24 bg-blue-600 rounded-[2.5rem] text-white text-4xl font-black italic shadow-2xl shadow-blue-200 active:scale-95 transition-all flex items-center justify-center hover:bg-blue-700"
                    >
                      {scores.p1}
                    </button>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Points P1</p>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <button 
                      onClick={() => setScores(s => ({...s, p2: s.p2 + 1}))} 
                      className="w-24 h-24 bg-white border-2 border-gray-100 rounded-[2.5rem] text-gray-900 text-4xl font-black italic shadow-xl shadow-gray-100 active:scale-95 transition-all flex items-center justify-center hover:border-blue-200"
                    >
                      {scores.p2}
                    </button>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Points P2</p>
                  </div>
                </div>

                <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
                  <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6 text-center">Live Score Breakdown</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100 opacity-60">
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Set 1</span>
                      <div className="flex gap-6 font-black italic text-lg">
                        <span className="text-gray-900">21</span>
                        <span className="text-gray-300">-</span>
                        <span className="text-gray-900">15</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center bg-blue-50 p-5 rounded-2xl border border-blue-100 shadow-sm">
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Set 2</span>
                      <div className="flex gap-6 font-black italic text-2xl">
                        <motion.span key={scores.p1} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="text-blue-600">{scores.p1}</motion.span>
                        <span className="text-blue-200">-</span>
                        <motion.span key={scores.p2} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="text-gray-900">{scores.p2}</motion.span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="p-6 bg-orange-50 rounded-[2rem] border border-orange-100 flex items-start gap-4">
              <AlertCircle size={20} className="text-orange-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-orange-800 font-medium leading-relaxed">
                Matches are synced in real-time with the <span className="font-black">2A3 Player App</span>. Finalizing this set will automatically update brackets and notify participants.
              </p>
            </div>

            <button 
              onClick={handleUpdateScore}
              className="w-full bg-gray-900 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-2xl shadow-gray-300 active:scale-95 transition-all text-[11px] uppercase tracking-[0.2em]"
            >
              <Save size={20} className="text-blue-400" /> Save & Broadcast Results
            </button>
          </motion.div>
        )}
      </main>
    </div>
  );
};
