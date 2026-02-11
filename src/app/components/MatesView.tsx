import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, Search, UserPlus, MessageSquare, Trophy, 
  ChevronRight, Star, Filter, User, Check, X, Users,
  Activity, Zap, Target
} from 'lucide-react';
import { toast } from 'sonner';

interface Mate {
  id: string;
  name: string;
  avatar: string;
  level: string;
  winRate: string;
  status: 'friend' | 'pending' | 'none';
  recentSport: string;
}

interface MatesViewProps {
  onBack: () => void;
}

const MOCK_MATES: Mate[] = [
  { id: '1', name: 'Arjun Mehta', avatar: 'AM', level: 'Pro', winRate: '78%', status: 'friend', recentSport: 'Badminton' },
  { id: '2', name: 'Sana Khan', avatar: 'SK', level: 'Intermediate', winRate: '62%', status: 'friend', recentSport: 'Tennis' },
  { id: '3', name: 'Rahul Reddy', avatar: 'RR', level: 'Beginner', winRate: '45%', status: 'pending', recentSport: 'Badminton' },
  { id: '4', name: 'Priya Das', avatar: 'PD', level: 'Pro', winRate: '85%', status: 'none', recentSport: 'Table Tennis' },
  { id: '5', name: 'Vikram Singh', avatar: 'VS', level: 'Intermediate', winRate: '55%', status: 'none', recentSport: 'Badminton' },
];

export const MatesView: React.FC<MatesViewProps> = ({ onBack }) => {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'my-mates' | 'discover'>('my-mates');
  const [mates, setMates] = useState<Mate[]>(MOCK_MATES);

  const handleAddFriend = (id: string) => {
    setMates(prev => prev.map(m => m.id === id ? { ...m, status: 'pending' } : m));
    toast.success('Friend request sent!');
  };

  const filteredMates = mates.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) && 
    (activeTab === 'my-mates' ? m.status !== 'none' : m.status === 'none')
  );

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-6 border-b border-gray-100">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} className="p-2 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-black text-gray-900">Mates Hub</h1>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or sport..."
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-gray-900 focus:ring-2 focus:ring-blue-100 outline-none"
          />
        </div>

        <div className="flex bg-gray-50 p-1 rounded-2xl">
          <button 
            onClick={() => setActiveTab('my-mates')}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'my-mates' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'
            }`}
          >
            My Mates ({mates.filter(m => m.status !== 'none').length})
          </button>
          <button 
            onClick={() => setActiveTab('discover')}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'discover' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'
            }`}
          >
            Discover Nearby
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-4 no-scrollbar">
        {filteredMates.length > 0 ? (
          filteredMates.map((mate) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={mate.id}
              className="bg-white p-5 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-lg shadow-lg shadow-blue-100">
                {mate.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-black text-gray-900 text-sm">{mate.name}</h3>
                  {mate.level === 'Pro' && <Zap size={12} className="text-orange-500 fill-orange-500" />}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{mate.recentSport}</span>
                  <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                  <div className="flex items-center gap-1">
                    <Target size={10} className="text-green-500" />
                    <span className="text-[10px] font-black text-green-600">{mate.winRate} WR</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {mate.status === 'friend' && (
                  <button className="p-3 bg-blue-50 text-blue-600 rounded-xl active:scale-90 transition-transform">
                    <MessageSquare size={18} />
                  </button>
                )}
                {mate.status === 'pending' && (
                  <div className="px-3 py-2 bg-gray-50 text-gray-400 rounded-xl text-[9px] font-black uppercase">
                    Pending
                  </div>
                )}
                {mate.status === 'none' && (
                  <button 
                    onClick={() => handleAddFriend(mate.id)}
                    className="p-3 bg-gray-900 text-white rounded-xl active:scale-90 transition-transform"
                  >
                    <UserPlus size={18} />
                  </button>
                )}
              </div>
            </motion.div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-200 mb-6">
              <Users size={40} />
            </div>
            <h3 className="text-lg font-black text-gray-900 mb-2">No Mates Found</h3>
            <p className="text-sm text-gray-500 max-w-[200px] leading-relaxed">Search for players by name or invite your friends to compete.</p>
          </div>
        )}

        {/* Suggested Section (if Discover) */}
        {activeTab === 'discover' && (
          <div className="mt-8">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 px-1">Nearby You (Within 5km)</h3>
            <div className="p-5 bg-blue-600 rounded-[2.5rem] text-white relative overflow-hidden shadow-xl shadow-blue-100">
              <div className="absolute top-0 right-0 p-4 opacity-10"><MapPin size={80} /></div>
              <div className="relative z-10">
                <h4 className="font-black text-lg mb-1">Local Pros</h4>
                <p className="text-xs text-blue-100 font-medium leading-relaxed mb-4">There are 12 pro-level players training at Elite Academy today.</p>
                <button className="bg-white text-blue-600 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform">
                  View Heatmap
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
