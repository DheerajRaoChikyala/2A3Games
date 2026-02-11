import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, DollarSign, Wallet, ArrowDownLeft, ArrowUpRight, Filter, Download, ChevronRight, CheckCircle2, Clock, AlertCircle, Calendar, Plus, ExternalLink, ShieldCheck, Zap, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface OrganizerEarningsViewProps {
  onClose: () => void;
}

const MOCK_DATA = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 6000 },
  { name: 'Thu', value: 8000 },
  { name: 'Fri', value: 5000 },
  { name: 'Sat', value: 11000 },
  { name: 'Sun', value: 14000 },
];

export const OrganizerEarningsView: React.FC<OrganizerEarningsViewProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'payouts' | 'prizes'>('overview');

  const stats = [
    { label: 'Gross Collections', value: '₹45,200', change: '+24%', color: 'text-gray-900', icon: DollarSign, bg: 'bg-blue-50' },
    { label: 'Net Earnings', value: '₹38,420', change: '+18%', color: 'text-blue-600', icon: TrendingUp, bg: 'bg-green-50' },
    { label: 'Platform Fees (2A3)', value: '₹1,130', change: '', color: 'text-red-600', icon: ArrowUpRight, bg: 'bg-red-50' },
    { label: 'PG + GST (2.36%)', value: '₹500', change: '', color: 'text-orange-600', icon: ArrowDownLeft, bg: 'bg-orange-50' }
  ];

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-[100] flex flex-col">
      <header className="px-5 pt-12 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-400">
            <ArrowLeft size={18} />
          </button>
          <h2 className="font-black text-gray-900 text-sm uppercase tracking-wider">Earnings Dashboard</h2>
        </div>
        <button className="p-2 text-blue-600 active:scale-90 transition-transform">
          <Download size={18} />
        </button>
      </header>

      <div className="bg-white border-b border-gray-100 flex px-5 no-scrollbar overflow-x-auto">
        {(['overview', 'transactions', 'payouts', 'prizes'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-4 px-2 text-[10px] font-black uppercase tracking-widest transition-all relative mr-6 whitespace-nowrap ${
              activeTab === tab ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div layoutId="activeTabEarnings" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
            )}
          </button>
        ))}
      </div>

      <main className="flex-1 overflow-y-auto p-5 pb-10">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s, i) => (
                  <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-12 h-12 bg-gray-50 rounded-bl-[2rem] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className={`w-8 h-8 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                      <s.icon size={16} className={s.color} />
                    </div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">{s.label}</p>
                    <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
                    {s.change && <p className="text-[9px] font-black text-green-600 mt-1">{s.change} vs last month</p>}
                  </div>
                ))}
              </div>

              {/* Master Calculator Logic Insight */}
              <div className="bg-gray-900 rounded-[2.5rem] p-6 text-white shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-600 rounded-xl"><Zap size={18} /></div>
                  <h3 className="text-xs font-black uppercase tracking-widest">Pricing Structure</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-gray-400">Platform Fee</span>
                    <span className="text-white">₹49.00 / Participant</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-gray-400">Gateway + GST</span>
                    <span className="text-white">2.36% (Fixed)</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-gray-400">Payout Model</span>
                    <span className="text-blue-400 uppercase">Organizer Direct</span>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 text-[9px] text-gray-500 italic leading-relaxed">
                  * Entry fees are calculated automatically to cover these costs while meeting your Net Earnings target.
                </div>
              </div>

              <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider">Revenue Trend</h3>
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 rounded-lg text-[9px] font-black text-gray-500">
                    <Calendar size={12} /> LAST 7 DAYS
                  </div>
                </div>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_DATA}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#9ca3af', fontWeight: 'bold'}} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', fontSize: '10px', fontWeight: 'bold' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-100 p-6 rounded-[2.5rem]">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle size={18} className="text-orange-600" />
                    <h3 className="font-black text-orange-900 text-sm">Prize Liability</h3>
                  </div>
                  <span className="text-xs font-black text-orange-600">₹8,500 Owed</span>
                </div>
                <p className="text-[11px] text-orange-700 font-medium leading-relaxed mb-4">You have 12 winners across 2 completed tournaments awaiting prize disbursement.</p>
                <button 
                  onClick={() => setActiveTab('prizes')}
                  className="w-full bg-orange-600 text-white font-black py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-orange-100 active:scale-95 transition-transform"
                >
                  Manage Prize Payouts
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'transactions' && (
            <motion.div 
              key="transactions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {[
                { player: 'Rahul Sharma', amount: '₹500', tournament: 'Summer Open', type: 'Entry Fee', date: 'Feb 06, 11:30 AM', status: 'Success' },
                { player: 'Sana Khan', amount: '₹800', tournament: 'Weekend Smash', type: 'Entry Fee', date: 'Feb 05, 09:15 PM', status: 'Success' },
                { player: 'Amit Shah', amount: '₹500', tournament: 'Summer Open', type: 'Refund', date: 'Feb 05, 02:45 PM', status: 'Refunded' },
              ].map((tx, i) => (
                <div key={i} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl ${tx.type === 'Refund' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>
                      {tx.type === 'Refund' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-900">{tx.player}</p>
                      <p className="text-[9px] text-gray-500 font-bold uppercase">{tx.tournament} • {tx.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-black ${tx.type === 'Refund' ? 'text-orange-600' : 'text-gray-900'}`}>{tx.type === 'Refund' ? '-' : ''}{tx.amount}</p>
                    <p className="text-[9px] text-gray-400 font-bold">{tx.date}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'payouts' && (
            <motion.div 
              key="payouts"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Linked Settlement Method</h4>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm font-black text-xs italic uppercase">UPI</div>
                    <div>
                      <p className="text-sm font-black text-blue-900">elitesmash@okaxis</p>
                      <p className="text-[9px] text-green-600 font-bold uppercase tracking-widest">Primary Settlement</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-black text-blue-600 uppercase">Change</button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Settlement History</h4>
                {[
                  { id: 'SETL_9281', amount: '₹14,250', date: 'Feb 02, 2026', status: 'Settled', ref: 'UPI-928172635' },
                  { id: 'SETL_9275', amount: '₹12,800', date: 'Jan 26, 2026', status: 'Settled', ref: 'UPI-192837465' }
                ].map((s, i) => (
                  <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-gray-900">{s.id}</p>
                      <p className="text-[9px] text-gray-500 font-bold uppercase">{s.date} • {s.ref}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-gray-900">{s.amount}</p>
                      <span className="text-[9px] font-black text-green-600 uppercase tracking-widest">Paid</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
                <ShieldCheck size={16} className="text-gray-400 shrink-0 mt-0.5" />
                <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                  Settlements are processed every Monday for tournaments completed in the previous week. TDS of 1% will be deducted as per government norms for organizers with over ₹30k/mo revenue.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'prizes' && (
            <motion.div 
              key="prizes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="bg-gray-900 p-8 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Trophy size={80} /></div>
                <p className="text-[10px] font-black opacity-50 uppercase tracking-[0.2em] mb-1">Total Prize Liability</p>
                <p className="text-4xl font-black italic tracking-tighter">₹8,500.00</p>
                <div className="mt-6 flex gap-2">
                  <span className="bg-white/10 px-3 py-1 rounded-xl text-[9px] font-black uppercase border border-white/5">12 Winners</span>
                  <span className="bg-white/10 px-3 py-1 rounded-xl text-[9px] font-black uppercase border border-white/5">2 Events</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Awaiting Payment</h4>
                {[
                  { winner: 'Karthik Raja', tournament: 'Weekend Smash', prize: '₹2,500', pos: 'Winner', status: 'Approved' },
                  { winner: 'Rahul Swamy', tournament: 'Weekend Smash', prize: '₹1,500', pos: 'Runner-up', status: 'Pending' },
                  { winner: 'Sonia Gandhi', tournament: 'Summer Open', prize: '₹1,000', pos: 'Winner', status: 'Pending' }
                ].map((p, i) => (
                  <div key={i} className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-sm font-black text-gray-900">{p.winner}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase">{p.tournament} • {p.pos}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-sm font-black text-blue-600">{p.prize}</p>
                      <button className="px-4 py-2 bg-gray-900 text-white text-[9px] font-black uppercase rounded-xl active:scale-95 transition-transform shadow-lg shadow-gray-100">
                        Mark Paid
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
