import React, { useState } from 'react';
import { ArrowLeft, X, Trophy, Wallet, ChevronRight, Award, TrendingUp, Filter, MessageSquare, Info, CheckCircle2, Clock, AlertCircle, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PlayerWinningsViewProps {
  onClose: () => void;
}

const WINNINGS_DATA = [
  {
    id: 't1',
    tournament: 'Weekend Smash Series',
    date: 'Feb 01, 2026',
    category: 'Men\'s Singles',
    placement: 'Semi-finalist',
    totalAmount: 3500,
    status: 'Paid',
    type: 'Placement + Match Wins',
    breakdown: [
      { round: 'Round 1', result: 'Won (2-0)', reward: 500 },
      { round: 'Quarter Final', result: 'Won (2-1)', reward: 1000 },
      { round: 'Semi Final', result: 'Lost (1-2)', reward: 2000 }
    ]
  },
  {
    id: 't2',
    tournament: 'Summer Open 2026',
    date: 'Upcoming',
    category: 'Men\'s Singles',
    placement: 'Quarter-finalist (Ongoing)',
    totalAmount: 1500,
    status: 'Pending Approval',
    type: 'Per-match Bonus',
    breakdown: [
      { round: 'Round 1', result: 'Won (2-0)', reward: 500 },
      { round: 'Round of 32', result: 'Won (2-0)', reward: 1000 }
    ]
  }
];

export const PlayerWinningsView: React.FC<PlayerWinningsViewProps> = ({ onClose }) => {
  const [selectedTournament, setSelectedTournament] = useState<typeof WINNINGS_DATA[0] | null>(null);

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-[100] flex flex-col">
      <header className="px-5 pt-12 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
            <ArrowLeft size={18} />
          </button>
          <h2 className="font-black text-gray-900 text-sm uppercase tracking-wider">My Winnings</h2>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-5 pb-10">
        <section className="bg-gray-900 rounded-[3rem] p-8 text-white shadow-2xl shadow-gray-200 mb-8 overflow-hidden relative border border-gray-800">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] font-black opacity-50 uppercase tracking-[0.3em] mb-1">Lifetime Earnings</p>
                <p className="text-4xl font-black italic tracking-tighter">₹12,450.00</p>
              </div>
              <div className="p-3 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md">
                <Trophy size={24} className="text-yellow-500" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-[2rem] p-5 border border-white/5 backdrop-blur-md">
                <p className="text-[9px] font-bold opacity-40 uppercase tracking-widest mb-1">Cleared</p>
                <p className="text-lg font-black italic">₹10,950</p>
              </div>
              <div className="bg-white/5 rounded-[2rem] p-5 border border-white/5 backdrop-blur-md">
                <p className="text-[9px] font-bold opacity-40 uppercase tracking-widest mb-1">Pending</p>
                <p className="text-lg font-black text-yellow-500 italic">₹1,500</p>
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-between items-center mb-5 px-1">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Earnings Ledger</h3>
          <button className="text-blue-600 bg-white p-2 rounded-xl border border-gray-100 shadow-sm active:scale-90 transition-transform"><Filter size={16} /></button>
        </div>

        <div className="space-y-4">
          {WINNINGS_DATA.map((item) => (
            <button 
              key={item.id}
              onClick={() => setSelectedTournament(item)}
              className="w-full bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all text-left group"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${item.status === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                    {item.status}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.date}</span>
                </div>
                <p className="text-base font-black text-gray-900 leading-tight mb-1 group-hover:text-blue-600 transition-colors">{item.tournament}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{item.category} • {item.placement}</p>
              </div>
              <div className="text-right ml-4">
                <p className="text-base font-black text-gray-900 italic">₹{item.totalAmount}</p>
                <div className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center mt-2 ml-auto group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <ChevronRight size={16} />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Info Card */}
        <div className="mt-8 p-6 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
            <Zap size={20} />
          </div>
          <div>
            <p className="text-xs font-black text-blue-900 uppercase mb-1">Prize Assurance</p>
            <p className="text-[11px] text-blue-700 font-medium leading-relaxed">
              Entry fees include a platform contribution of ₹49. This ensures 2A3 Audit trails for prize money distribution and dispute resolution.
            </p>
          </div>
        </div>
      </main>

      <AnimatePresence>
        {selectedTournament && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-end justify-center p-0">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-md h-[90vh] rounded-t-[3rem] overflow-hidden flex flex-col border-t-4 border-blue-600"
            >
              <div className="p-8 flex-1 overflow-y-auto">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">{selectedTournament.date}</span>
                    <h3 className="text-2xl font-black text-gray-900 mt-2 italic tracking-tighter uppercase">{selectedTournament.tournament}</h3>
                    <p className="text-xs font-bold text-gray-500 uppercase mt-1">{selectedTournament.category}</p>
                  </div>
                  <button onClick={() => setSelectedTournament(null)} className="p-3 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
                    <X size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-gray-50 p-5 rounded-[2rem] border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Placement</p>
                    <p className="text-base font-black text-gray-900">{selectedTournament.placement}</p>
                  </div>
                  <div className="bg-blue-50 p-5 rounded-[2rem] border border-blue-100">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Total Prizing</p>
                    <p className="text-xl font-black text-blue-600 italic">₹{selectedTournament.totalAmount}</p>
                  </div>
                </div>

                <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4 px-1">Per-Match Breakdown</h4>
                <div className="space-y-3 mb-8">
                  {selectedTournament.breakdown.map((match, i) => (
                    <div key={i} className="flex items-center justify-between p-5 bg-white border border-gray-100 rounded-[1.5rem] shadow-sm">
                      <div>
                        <p className="text-sm font-black text-gray-900">{match.round}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">{match.result}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-base font-black text-green-600 italic">+ ₹{match.reward}</p>
                        <span className="text-[8px] font-black text-gray-300 uppercase">Match Bonus</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-900 p-6 rounded-[2.5rem] mb-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5"><Wallet size={60} /></div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-600 rounded-xl"><Wallet size={16} /></div>
                    <p className="text-xs font-black uppercase tracking-widest">Payout Information</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-gray-500 uppercase tracking-widest text-[9px]">Payout Model</span>
                      <span className="font-black">Organizer Direct</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-gray-500 uppercase tracking-widest text-[9px]">Settlement Ref</span>
                      <span className="font-black text-gray-400">{selectedTournament.status === 'Paid' ? 'TRX_2831920' : 'TBD'}</span>
                    </div>
                    <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase text-gray-500">Status</span>
                      <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${selectedTournament.status === 'Paid' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                        {selectedTournament.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-orange-50 rounded-[2rem] border border-orange-100 mb-6">
                  <AlertCircle size={20} className="text-orange-600 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-orange-800 font-medium leading-relaxed">
                    If payment is delayed beyond 48 hours of event completion, please raise a dispute via the Help section.
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-white grid grid-cols-2 gap-4">
                <button className="bg-gray-50 border border-gray-100 text-gray-900 font-black py-5 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform text-[11px] uppercase tracking-widest">
                  <MessageSquare size={18} className="text-blue-600" /> Contact Org
                </button>
                <button className="bg-blue-600 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform text-[11px] uppercase tracking-widest shadow-xl shadow-blue-100">
                  <Award size={18} /> Share Result
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
