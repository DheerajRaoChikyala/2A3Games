import React from 'react';
import { Plus, Users, Trophy, DollarSign, ChevronRight, QrCode, ClipboardList, Settings, TrendingUp, Bell, LayoutDashboard, Wallet, Smartphone, Youtube, ShieldCheck, Calendar, MapPin, Zap, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Tournament } from './TournamentCard';
import brandLogo from "@/assets/afb5355d6593cb190dbe30aaf7b6f31f1e3f0291.png";

const MOCK_DATA = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 1100 },
  { name: 'Sun', value: 1400 },
];

interface OrganizerDashboardProps {
  tournaments: Tournament[];
  onScanClick: () => void;
  onActionClick?: (action: string, data?: any) => void;
}

export const OrganizerDashboard: React.FC<OrganizerDashboardProps> = ({ tournaments, onScanClick, onActionClick }) => {
  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <header className="px-5 pt-10 pb-6 bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>
        <div className="flex justify-between items-center mb-6 mt-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-900 rounded-[1.25rem] flex items-center justify-center text-white overflow-hidden border border-gray-800 shadow-lg shadow-gray-200">
              <img src={brandLogo} alt="2A3 Games" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-gray-900 leading-tight italic uppercase tracking-tighter italic">2A3 Games</h1>
              <div className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-1.5 animate-pulse"></span>
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Organizer Arena</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => onActionClick?.('notifications')}
              className="p-3 bg-gray-50 rounded-2xl text-gray-600 border border-gray-100 active:scale-95 transition-transform hover:bg-white hover:border-blue-100 relative"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => onActionClick?.('create')}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-[1.25rem] font-black text-[11px] uppercase tracking-widest shadow-xl shadow-blue-100 active:scale-95 transition-all hover:bg-blue-700"
          >
            <Plus size={18} />
            Create Event
          </button>
          <button 
            onClick={onScanClick}
            className="flex items-center justify-center gap-2 bg-white text-gray-900 border border-gray-200 py-4 rounded-[1.25rem] font-black text-[11px] uppercase tracking-widest active:scale-95 transition-all hover:border-blue-600 hover:text-blue-600 shadow-sm shadow-gray-100"
          >
            <QrCode size={18} />
            Scan QR
          </button>
        </div>
      </header>

      <main className="p-5 space-y-6">
        {/* Collections Overview */}
        <section 
          onClick={() => onActionClick?.('earnings')}
          className="bg-gray-900 rounded-[2.5rem] p-6 text-white shadow-2xl shadow-gray-300 active:scale-[0.98] transition-all relative overflow-hidden group cursor-pointer"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12 group-hover:opacity-10 transition-opacity"><TrendingUp size={120} /></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] font-black opacity-50 uppercase tracking-[0.3em] mb-1">Weekly Collections</p>
                <p className="text-4xl font-black italic tracking-tighter italic">₹45,200</p>
              </div>
              <div className="p-3 bg-white/10 rounded-2xl border border-white/5 backdrop-blur-md">
                <ArrowUpRight size={24} className="text-blue-400" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                <p className="text-[9px] font-bold opacity-40 uppercase tracking-widest mb-1">Net Earnings</p>
                <p className="text-base font-black italic text-blue-400">₹38,420</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                <p className="text-[9px] font-bold opacity-40 uppercase tracking-widest mb-1">Active Players</p>
                <p className="text-base font-black italic">128</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-bold text-gray-500 uppercase">
              <span className="flex items-center gap-2"><Zap size={12} className="text-blue-400" /> +₹2.4k today</span>
              <span className="text-white flex items-center gap-1">Full Report <ChevronRight size={14} /></span>
            </div>
          </div>
        </section>

        {/* Tournament Management */}
        <section>
          <div className="flex justify-between items-center mb-5 px-1">
            <h3 className="font-black text-gray-900 text-[11px] uppercase tracking-widest">Active Tournaments</h3>
            <button className="text-[10px] font-black text-blue-600 uppercase tracking-wider">View All</button>
          </div>
          <div className="space-y-4">
            {tournaments.slice(0, 3).map((t) => (
              <button 
                key={t.id}
                onClick={() => onActionClick?.('finance', t)}
                className="w-full bg-white p-5 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-4 active:scale-[0.98] transition-all text-left group"
              >
                <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden bg-gray-100 shrink-0 border border-gray-50">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-black text-gray-900 truncate tracking-tight">{t.name}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-1 text-gray-400">
                      <Calendar size={12} />
                      <span className="text-[10px] font-bold uppercase">{t.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-blue-600/60">
                      <Users size={12} />
                      <span className="text-[10px] font-bold uppercase">{t.totalSpots - t.spotsLeft}/{t.totalSpots}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-gray-900 italic">₹{t.fee}</p>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest mt-1 block ${t.status === 'Live' ? 'bg-red-500 text-white shadow-lg shadow-red-100' : 'bg-blue-50 text-blue-600'}`}>
                    {t.status}
                  </span>
                </div>
              </button>
            ))}
            
            {/* Drafts Section */}
            <div className="p-5 bg-white border-2 border-dashed border-gray-200 rounded-[2.5rem] group hover:border-blue-200 transition-colors">
              <div className="flex items-center justify-between mb-4 px-1">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Saved Drafts</span>
                <span className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-black text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">1</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between border border-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-300">
                    <ClipboardList size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-900 italic tracking-tight">Winter Blitz 2026</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">Badminton • Draft</p>
                  </div>
                </div>
                <button className="p-2 text-gray-400 group-hover:text-blue-600 transition-colors"><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
        </section>

        {/* Action Queue */}
        <section className="bg-orange-50 border border-orange-100 rounded-[2.5rem] p-6 shadow-sm shadow-orange-100/50">
          <div className="flex justify-between items-center mb-5">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white rounded-xl text-orange-600 shadow-sm">
                <ClipboardList size={18} />
              </div>
              <h3 className="font-black text-orange-900 text-sm uppercase tracking-wider">Action Queue</h3>
            </div>
            <span className="bg-orange-600 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg shadow-orange-200 animate-bounce">3</span>
          </div>
          <div className="space-y-3">
            {[
              { label: '12 Pending Approvals', desc: 'Review registrations for Summer Open', action: 'registrations', urgency: 'Medium' },
              { label: '4 Unscored Matches', desc: 'Weekend Smash Round 1 needs scores', action: 'scoring', urgency: 'High' },
              { label: 'Lobby ID Required', desc: 'Broadcast for BGMI Pro Scrims', action: 'esports-ops', urgency: 'Critical', icon: Smartphone }
            ].map((task, i) => (
              <button 
                key={i}
                onClick={() => task.action && onActionClick?.(task.action)}
                className="w-full bg-white p-4 rounded-2xl border border-orange-100 flex items-center justify-between shadow-sm active:scale-95 transition-all hover:border-orange-200 group"
              >
                <div className="flex items-center gap-4">
                  {task.icon && <task.icon size={16} className="text-indigo-600" />}
                  <div className="text-left">
                    <p className="text-sm font-black text-gray-900">{task.label}</p>
                    <p className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">{task.desc}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-orange-300 group-hover:text-orange-600 transition-colors" />
              </button>
            ))}
          </div>
        </section>

        {/* Quick Operations List */}
        <section className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-50 flex items-center justify-between">
            <h3 className="font-black text-gray-900 text-sm uppercase tracking-wider">Operational Hub</h3>
            <Settings size={16} className="text-gray-300" />
          </div>
          <div className="divide-y divide-gray-50">
            {[
              { icon: Wallet, label: 'Earnings Dashboard', desc: 'Settlements & Payouts', color: 'text-blue-600', action: 'earnings' },
              { icon: Smartphone, label: 'Esports Hub', desc: 'Manage Stream & Lobby IDs', color: 'text-indigo-600', action: 'esports-ops' },
              { icon: ClipboardList, label: 'Manage Registrations', desc: '12 pending approvals', color: 'text-orange-600', action: 'registrations' },
              { icon: LayoutDashboard, label: 'Tournament Finance', desc: 'Per-event breakdown', color: 'text-purple-600', action: 'finance', data: { id: 't1', name: 'Summer Open 2026' } },
              { icon: DollarSign, label: 'Payout Settings', desc: 'Link UPI or Bank Account', color: 'text-green-600', action: 'payout' },
            ].map((action, idx) => (
              <button 
                key={idx} 
                onClick={() => action.action && onActionClick?.(action.action, action.data)}
                className="w-full flex items-center p-5 hover:bg-gray-50 active:bg-gray-100 transition-all group"
              >
                <div className={`p-3 rounded-2xl mr-4 bg-gray-50 ${action.color} group-hover:scale-110 transition-transform`}>
                  <action.icon size={20} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-black text-gray-900">{action.label}</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">{action.desc}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
