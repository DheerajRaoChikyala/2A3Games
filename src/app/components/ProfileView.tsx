import React from 'react';
import { User, Shield, CreditCard, Bell, LogOut, ChevronRight, HelpCircle, FileText, Wallet, TrendingUp, Award, Clock, Users, Zap, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileViewProps {
  role: 'player' | 'organizer';
  onSwitchRole: () => void;
  onOverlayClick?: (type: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ role, onSwitchRole, onOverlayClick }) => {
  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="px-5 pt-12 pb-10 text-center bg-white border-b border-gray-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>
        <div className="relative inline-block mb-4 mt-4">
          <div className="w-24 h-24 bg-gray-900 rounded-[2.5rem] flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-gray-200 mx-auto border-4 border-white">
            {role === 'player' ? 'RS' : 'ES'}
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-600 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
            <ShieldCheck size={14} className="text-white" />
          </div>
        </div>
        <h2 className="text-2xl font-black text-gray-900 leading-tight tracking-tighter uppercase italic">
          {role === 'player' ? 'Rahul Sharma' : 'Elite Smashers Academy'}
        </h2>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">
            {role === 'player' ? 'Intermediate Player' : 'Premium Organizer'}
          </span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bangalore, IN</span>
        </div>
        
        <button 
          onClick={onSwitchRole}
          className="mt-8 px-8 py-3 bg-gray-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full active:scale-95 transition-all shadow-xl shadow-gray-100 flex items-center gap-2 mx-auto"
        >
          <Zap size={14} className="text-blue-400" />
          Switch to {role === 'player' ? 'Organizer' : 'Player'} Mode
        </button>
      </header>

      <main className="p-5 space-y-6">
        {/* Stats Section */}
        <section className="flex gap-4">
          <button 
            onClick={() => onOverlayClick?.(role === 'player' ? 'mates' : 'dashboard')}
            className="flex-1 bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center active:scale-95 transition-transform"
          >
            <div className={`w-12 h-12 ${role === 'player' ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-900'} rounded-2xl flex items-center justify-center mb-3`}>
              {role === 'player' ? <Users size={24} /> : <Award size={24} />}
            </div>
            <p className="text-lg font-black text-gray-900 leading-none">{role === 'player' ? '12' : '4.8'}</p>
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">{role === 'player' ? 'My Mates' : 'Org Rating'}</p>
          </button>
          <button 
            onClick={() => onOverlayClick?.(role === 'player' ? 'player-winnings' : 'organizer-earnings')}
            className="flex-1 bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center active:scale-95 transition-transform"
          >
            <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-2xl flex items-center justify-center mb-3">
              <Trophy size={24} />
            </div>
            <p className="text-lg font-black text-gray-900 leading-none">{role === 'player' ? '4' : '15+'}</p>
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">{role === 'player' ? 'Trophies' : 'Events Hosted'}</p>
          </button>
        </section>

        {/* Financial Overview Card */}
        {role === 'player' ? (
          <section 
            onClick={() => onOverlayClick?.('player-winnings')}
            className="bg-gray-900 border border-gray-800 rounded-[2.5rem] p-6 shadow-xl shadow-gray-200 active:scale-[0.98] transition-transform cursor-pointer overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12"><Award size={100} /></div>
            <div className="relative z-10 text-white">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-600 rounded-xl">
                    <Wallet size={18} />
                  </div>
                  <h3 className="font-black text-xs uppercase tracking-widest">Winnings Wallet</h3>
                </div>
                <ChevronRight size={16} className="text-white/30" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[24px] font-black tracking-tight italic">₹12,450</p>
                  <p className="text-[9px] font-bold text-blue-400 uppercase tracking-widest mt-0.5">Earned Payouts</p>
                </div>
                <div className="text-right border-l border-white/10 pl-4">
                  <p className="text-[24px] font-black text-yellow-500 tracking-tight italic">₹1,500</p>
                  <p className="text-[9px] font-bold text-yellow-500/60 uppercase tracking-widest mt-0.5">Pending Approval</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[9px] font-bold text-gray-500 uppercase">
                <div className="flex items-center gap-1.5"><Clock size={12} /> Last settlement 2d ago</div>
                <span className="text-blue-400">View History</span>
              </div>
            </div>
          </section>
        ) : (
          <section 
            onClick={() => onOverlayClick?.('organizer-earnings')}
            className="bg-blue-600 rounded-[2.5rem] p-6 shadow-xl shadow-blue-100 active:scale-[0.98] transition-transform cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10"><TrendingUp size={100} /></div>
            <div className="relative z-10 text-white">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-white/20 text-white rounded-xl">
                    <TrendingUp size={18} />
                  </div>
                  <h3 className="font-black text-white/90 text-xs uppercase tracking-widest">Earnings Dashboard</h3>
                </div>
                <ChevronRight size={16} className="text-white/50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[24px] font-black tracking-tight italic">₹45,200</p>
                  <p className="text-[9px] font-bold opacity-70 uppercase tracking-widest mt-0.5">Gross Collections</p>
                </div>
                <div className="text-right border-l border-white/10 pl-4">
                  <p className="text-[24px] font-black text-blue-100 tracking-tight italic">₹38,420</p>
                  <p className="text-[9px] font-bold opacity-70 uppercase tracking-widest mt-0.5">Net Earnings</p>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[9px] font-bold text-white/40 uppercase">
                <div className="flex items-center gap-1.5"><ShieldCheck size={12} /> Verified by 2A3 Audit</div>
                <span className="text-white">Full Report</span>
              </div>
            </div>
          </section>
        )}

        {/* Action List */}
        <section className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-50">
            {[
              { icon: User, label: 'Edit Profile', color: 'text-blue-600', onClick: () => {} },
              { icon: Bell, label: 'Notifications', color: 'text-orange-600', badge: '3', onClick: () => onOverlayClick?.('notifications') },
              { 
                icon: CreditCard, 
                label: role === 'player' ? 'Payment History' : 'Payout Settings', 
                color: 'text-green-600', 
                onClick: () => role === 'organizer' ? onOverlayClick?.('payout-settings') : {} 
              },
              { icon: Shield, label: 'Account Security', color: 'text-purple-600', onClick: () => {} },
            ].map((item, idx) => (
              <button 
                key={idx} 
                onClick={item.onClick}
                className="w-full flex items-center p-5 hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                <div className={`p-3 rounded-2xl mr-4 bg-gray-50 ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-black text-gray-900">{item.label}</p>
                </div>
                {item.badge && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full mr-2">
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={16} className="text-gray-300" />
              </button>
            ))}
          </div>
        </section>

        {/* Info List */}
        <section className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-50">
            {[
              { icon: HelpCircle, label: 'Support & Help', color: 'text-gray-400', onClick: () => onOverlayClick?.('support') },
              { icon: FileText, label: 'Terms of Service', color: 'text-gray-400', onClick: () => {} },
              { icon: LogOut, label: 'Log Out', color: 'text-red-500', onClick: () => onOverlayClick?.('logout') },
            ].map((item, idx) => (
              <button 
                key={idx} 
                onClick={item.onClick}
                className="w-full flex items-center p-5 hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                <div className={`p-3 rounded-2xl mr-4 bg-gray-50 ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div className="flex-1 text-left">
                  <p className={`text-sm font-black ${item.label === 'Log Out' ? 'text-red-500' : 'text-gray-900'}`}>
                    {item.label}
                  </p>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </button>
            ))}
          </div>
        </section>
        
        <p className="text-center text-[9px] font-black text-gray-300 uppercase tracking-[0.4em] pt-4">
          POWERED BY FIGMA MAKE • V1.0.0
        </p>
      </main>
    </div>
  );
};
