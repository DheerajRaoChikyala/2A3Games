import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, MapPin, Calendar, Info, Users, ShieldCheck, Share2, 
  Award, ChevronRight, Trophy, Bell, MessageSquare, Map as MapIcon, 
  ScrollText, HelpCircle, CheckCircle2, QrCode, Clock, ExternalLink, 
  Wallet, TrendingUp, DollarSign, Download, Phone, CreditCard, LayoutDashboard,
  Search, Filter, Plus, AlertCircle, PlayCircle, MoreHorizontal, FileText, CheckCircle, X, Send, MessageCircle
} from 'lucide-react';
import { Tournament } from './TournamentCard';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BracketView } from './BracketView';
import { toast } from 'sonner';

type TabKey = 'matches' | 'matchday' | 'bracket' | 'info' | 'updates' | 'winnings' | 'finance';

interface TournamentHomeViewProps {
  tournament: Tournament;
  role: 'player' | 'organizer';
  onBack: () => void;
  onSupportClick?: () => void;
  onFinanceClick?: () => void;
  onScoreMatch?: () => void;
  onScanClick?: () => void;
}

// Data & State Rules
type TournamentStatus = 'draft' | 'published' | 'live' | 'completed' | 'cancelled';
type RegStatus = 'pending' | 'approved' | 'paid' | 'checked_in' | 'eliminated';

export const TournamentHomeView: React.FC<TournamentHomeViewProps> = ({ 
  tournament, 
  role, 
  onBack, 
  onSupportClick,
  onFinanceClick,
  onScoreMatch,
  onScanClick
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>(
    role === 'organizer' ? 'matchday' : 'matches'
  );
  const [winningsView, setWinningsView] = useState<'match' | 'placement'>('match');
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [announcementText, setAnnouncementText] = useState('');
  
  // Mock Tournament States
  const tourneyStatus: TournamentStatus = 'live';
  const playerRegStatus: RegStatus = 'checked_in';
  
  const tabs: { key: TabKey; label: string }[] = useMemo(() => {
    const isBattleRoyale = tournament.format === 'Battle Royale Points';
    const bracketLabel = isBattleRoyale ? 'Standings' : 'Bracket';
    
    if (role === 'player') {
      return [
        { key: 'matches' as TabKey, label: 'My Matches' },
        { key: 'bracket' as TabKey, label: bracketLabel },
        { key: 'info' as TabKey, label: 'Info' },
        { key: 'updates' as TabKey, label: 'Updates' },
        { key: 'winnings' as TabKey, label: 'Winnings' },
      ];
    } else {
      return [
        { key: 'matchday' as TabKey, label: 'Matchday' },
        { key: 'bracket' as TabKey, label: bracketLabel },
        { key: 'info' as TabKey, label: 'Info' },
        { key: 'updates' as TabKey, label: 'Updates' },
        { key: 'finance' as TabKey, label: 'Finance' },
      ];
    }
  }, [role, tournament.format]);

  const getStatusChip = () => {
    if (role === 'organizer') {
      const colors = {
        draft: 'bg-gray-100 text-gray-600',
        published: 'bg-blue-50 text-blue-600',
        live: 'bg-green-50 text-green-600',
        completed: 'bg-gray-900 text-white',
        cancelled: 'bg-red-50 text-red-600'
      };
      return <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${colors[tourneyStatus]}`}>{tourneyStatus}</span>;
    } else {
      const colors = {
        pending: 'bg-orange-50 text-orange-600',
        approved: 'bg-blue-50 text-blue-600',
        paid: 'bg-green-50 text-green-600',
        checked_in: 'bg-blue-600 text-white',
        eliminated: 'bg-gray-100 text-gray-400'
      };
      return <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${colors[playerRegStatus]}`}>{playerRegStatus.replace('_', ' ')}</span>;
    }
  };

  const handlePostAnnouncement = () => {
    if (!announcementText.trim()) return;
    toast.success('Announcement posted to all participants');
    // Mock updating state by adding to current updates
    tournament.updates = [
      {
        type: 'Organizer',
        time: 'Just now',
        content: announcementText,
      },
      ...(tournament.updates || []),
    ];
    setAnnouncementText('');
    setShowAnnouncementModal(false);
  };

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-50 overflow-y-auto pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-5 pt-12 pb-6">
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="p-2 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
            <ArrowLeft size={20} />
          </button>
          <div className="flex gap-2">
            <button className="p-2 bg-gray-50 rounded-full text-gray-400"><Share2 size={18} /></button>
            <button onClick={onSupportClick} className="p-2 bg-gray-50 rounded-full text-gray-400"><HelpCircle size={18} /></button>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
            <ImageWithFallback src={tournament.image} alt={tournament.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-black text-gray-900 leading-tight">{tournament.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              {getStatusChip()}
              <span className="text-[10px] font-bold text-gray-400 uppercase">• {tournament.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 bg-white z-20 flex border-b border-gray-100 px-5 no-scrollbar overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`py-4 px-2 text-sm font-bold transition-all relative mr-6 whitespace-nowrap ${
              activeTab === tab.key ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            {tab.label}
            {activeTab === tab.key && (
              <motion.div layoutId="activeTabHome" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
            )}
          </button>
        ))}
      </div>

      <div className="p-5">
        <AnimatePresence mode="wait">
          {/* PLAYER: MY MATCHES */}
          {activeTab === 'matches' && (
            <motion.div key="matches" className="space-y-6">
              {tournament.sport === 'Cricket' ? (
                <div className="bg-gray-900 rounded-[2.5rem] p-6 text-white shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12"><Trophy size={100} /></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 text-blue-400">Match 1 • Group A</span>
                      <span className="flex items-center gap-1.5 px-2 py-1 bg-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest animate-pulse">Live Score</span>
                    </div>
                    
                    <div className="flex justify-between items-center gap-4 mb-6">
                      <div className="flex flex-col items-center flex-1">
                        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center font-black text-lg mb-2">RS</div>
                        <span className="text-[10px] font-black truncate w-full text-center">Rising Stars</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-black text-white">42</span>
                          <span className="text-xl font-black text-gray-500">/</span>
                          <span className="text-2xl font-black text-red-500">3</span>
                        </div>
                        <span className="text-[10px] font-bold text-gray-500 mt-1 uppercase">Overs 4.2</span>
                      </div>
                      <div className="flex flex-col items-center flex-1 opacity-40">
                        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center font-black text-lg mb-2">SK</div>
                        <span className="text-[10px] font-black truncate w-full text-center">Super Kings</span>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
                        <MapPin size={12} /> Green Valley Ground
                      </div>
                      <div className="text-[10px] font-black text-blue-400 uppercase">Target: 124</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Trophy size={80} /></div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Round of 32 • #28</span>
                      <span className="bg-white/20 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">Scheduled</span>
                    </div>
                    <div className="flex justify-between items-center gap-4 mb-6">
                      <div className="flex flex-col items-center flex-1">
                        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center font-black text-lg mb-2">RS</div>
                        <span className="text-[10px] font-black truncate w-full text-center">Rahul S.</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] font-bold opacity-60 mb-1">VS</span>
                        <div className="px-4 py-1.5 bg-white text-blue-600 rounded-xl text-xs font-black">14:30</div>
                      </div>
                      <div className="flex flex-col items-center flex-1">
                        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center font-black text-lg mb-2">KR</div>
                        <span className="text-[10px] font-black truncate w-full text-center">Karthik R.</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold">
                        <MapPin size={12} /> Court 3 • PGBA Gachibowli
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-100">
                        <Clock size={12} /> Be there by 14:15
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">My Schedule</h3>
                  <button className="text-[10px] font-bold text-blue-600 flex items-center gap-1">Live updates 2m ago <Clock size={10} /></button>
                </div>
                {[
                  { id: '12', round: 'Round 1', time: '09:00 AM', court: '1', opponent: 'Sana Khan', status: 'Completed', result: 'Won (2-0)' },
                  { id: '28', round: 'Round of 32', time: '02:30 PM', court: '3', opponent: 'Karthik Reddy', status: 'Upcoming', result: '-' }
                ].map((m) => (
                  <div key={m.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between active:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-[10px] ${m.status === 'Completed' ? 'bg-gray-50 text-gray-400' : 'bg-blue-50 text-blue-600'}`}>#{m.id}</div>
                      <div>
                        <p className="text-sm font-black text-gray-900">{m.round} vs {m.opponent}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">Court {m.court} • {m.time} • {m.status}</p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-2">
                      {m.status === 'Completed' && <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">{m.result}</span>}
                      <ChevronRight size={14} className="text-gray-300" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ORGANIZER: MATCHDAY */}
          {activeTab === 'matchday' && (
            <motion.div key="matchday" className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2 text-blue-600"><Users size={16} /><span className="text-[10px] font-black uppercase tracking-widest">Presence</span></div>
                  <p className="text-2xl font-black text-gray-900">42 / 64</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Players Checked In</p>
                </div>
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2 text-orange-600"><Clock size={16} /><span className="text-[10px] font-black uppercase tracking-widest">On Court</span></div>
                  <p className="text-2xl font-black text-gray-900">4</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Active Matches</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Scorers</h3>
                  <button className="text-[10px] font-black text-blue-600 uppercase">View All</button>
                </div>
                {[
                  { id: '14', p1: 'Sana Khan', p2: 'Rahul Swamy', court: '1', score: '21-18, 14-12', stage: 'R1' },
                  { id: '15', p1: 'Amit Shah', p2: 'Priya Reddy', court: '2', score: '0-0', stage: 'R1' }
                ].map((m) => (
                  <div key={m.id} className="bg-white p-5 rounded-3xl border border-blue-100 shadow-sm flex items-center justify-between border-l-4 border-l-blue-600">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xs">C{m.court}</div>
                      <div>
                        <p className="text-sm font-black text-gray-900">{m.p1} vs {m.p2}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">{m.stage} • Match #{m.id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-black text-blue-600 mb-1">{m.score}</p>
                      <button 
                        onClick={onScoreMatch}
                        className="bg-gray-900 text-white text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest active:scale-90 transition-transform"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-start gap-3">
                <AlertCircle size={16} className="text-orange-600 shrink-0 mt-0.5" />
                <p className="text-[10px] text-orange-700 font-medium leading-relaxed">
                  3 players have not checked in yet for matches starting in 15 mins. <button onClick={() => toast.info('Reminders sent to 3 players')} className="font-black underline">Send reminders</button>
                </p>
              </div>

              <button 
                onClick={onScanClick}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-100 active:scale-95 transition-transform"
              >
                <QrCode size={18} /> Open Scanner for Check-in
              </button>
            </motion.div>
          )}

          {/* BRACKET / STANDINGS */}
          {activeTab === 'bracket' && (
            <motion.div key="bracket" className="space-y-6">
              {tournament.format === 'Battle Royale Points' ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center px-1">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Leaderboard</h3>
                    <div className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                      <Zap size={10} /> Round 1 of 3
                    </div>
                  </div>
                  
                  <div className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50 text-left border-b border-gray-100">
                          <th className="px-5 py-4 text-[9px] font-black text-gray-400 uppercase tracking-widest">#</th>
                          <th className="px-5 py-4 text-[9px] font-black text-gray-400 uppercase tracking-widest">Squad</th>
                          <th className="px-5 py-4 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Place</th>
                          <th className="px-5 py-4 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Kills</th>
                          <th className="px-5 py-4 text-[9px] font-black text-blue-600 uppercase tracking-widest text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {[
                          { pos: 1, name: 'Soul Esports', place: 15, kills: 12, total: 27 },
                          { pos: 2, name: 'GodLike', place: 12, kills: 14, total: 26 },
                          { pos: 3, name: 'Team XSpark', place: 10, kills: 8, total: 18 },
                          { pos: 4, name: 'Global Esports', place: 8, kills: 9, total: 17 }
                        ].map((row) => (
                          <tr key={row.pos} className={row.name === 'Soul Esports' ? 'bg-blue-50/30' : ''}>
                            <td className="px-5 py-5 text-xs font-black text-gray-400">{row.pos}</td>
                            <td className="px-5 py-5 text-xs font-black text-gray-900">{row.name}</td>
                            <td className="px-5 py-5 text-xs font-bold text-gray-500 text-center">{row.place}</td>
                            <td className="px-5 py-5 text-xs font-bold text-gray-500 text-center">{row.kills}</td>
                            <td className="px-5 py-5 text-xs font-black text-blue-600 text-right">{row.total}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 bg-gray-100 rounded-2xl flex items-start gap-3">
                    <Info size={16} className="text-gray-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-gray-500 font-medium leading-relaxed italic">
                      Points: 1st (15), 2nd (12), 3rd (10), 4th (8). Kills: 1 pt each.
                    </p>
                  </div>
                </div>
              ) : (
                <BracketView />
              )}
            </motion.div>
          )}

          {/* INFO */}
          {activeTab === 'info' && (
            <motion.div key="info" className="space-y-6">
              <section className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                    {tournament.mode === 'online' ? <Smartphone size={18} /> : <MapIcon size={18} />}
                  </div>
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider">
                    {tournament.mode === 'online' ? 'Lobby & Access' : 'Venue & Access'}
                  </h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-black text-gray-900">{tournament.venue}</p>
                    <p className="text-[10px] text-gray-500 font-medium leading-relaxed mt-1">
                      {tournament.mode === 'online' 
                        ? 'Room ID & Password will be revealed here 10-15 minutes before match start.' 
                        : 'Please enter from the main athlete entrance. Carry your digital pass for QR scanning.'}
                    </p>
                  </div>
                  {tournament.mode === 'offline' && (
                    <div className="flex gap-2">
                      <button className="flex-1 bg-gray-50 text-gray-900 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-transform"><ExternalLink size={14} /> Open Maps</button>
                    </div>
                  )}
                  {tournament.mode === 'online' && (
                    <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black text-indigo-400 uppercase">Lobby Status</span>
                        <span className="text-[10px] font-black text-indigo-600 uppercase">Not Started</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="flex-1 bg-white/50 p-3 rounded-xl border border-indigo-100 blur-[2px] select-none">ID: ********</div>
                        <div className="flex-1 bg-white/50 p-3 rounded-xl border border-indigo-100 blur-[2px] select-none">Pass: *****</div>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              <section className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-orange-50 text-orange-600 rounded-xl"><ScrollText size={18} /></div>
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-wider">Tournament Handbook</h4>
                </div>
                <div className="divide-y divide-gray-50">
                  <div className="py-4 space-y-3">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Critical Rules</p>
                    {tournament.rules?.critical?.map((rule, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <div className="w-1 h-1 bg-red-400 rounded-full mt-1.5 shrink-0"></div>
                        <p className="text-[11px] text-gray-600 font-medium">{rule}</p>
                      </div>
                    ))}
                  </div>
                  <div className="py-4 space-y-3">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Additional Info</p>
                    {tournament.rules?.additional?.map((rule, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <div className="w-1 h-1 bg-gray-300 rounded-full mt-1.5 shrink-0"></div>
                        <p className="text-[11px] text-gray-500 font-medium">{rule}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white font-black text-sm">{tournament.organizer[0]}</div>
                    <div>
                      <p className="text-xs font-black text-gray-900">{tournament.organizer}</p>
                      <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Verified Organizer</p>
                    </div>
                  </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tournament.venue)}`, '_blank');
                      toast.success('Opening Google Maps');
                    }}
                    className="p-2.5 bg-green-50 text-green-600 rounded-xl active:scale-90 transition-transform"
                  >
                    <MessageCircle size={18} />
                  </button>
                  <button 
                    onClick={() => {
                      window.location.href = `tel:${tournament.supportLinks.phone}`;
                    }}
                    className="p-2.5 bg-blue-50 text-blue-600 rounded-xl active:scale-90 transition-transform"
                  >
                    <Phone size={18} />
                  </button>
                </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* UPDATES */}
          {activeTab === 'updates' && (
            <motion.div key="updates" className="space-y-6">
              {role === 'organizer' && (
                <button 
                  onClick={() => setShowAnnouncementModal(true)}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-100 active:scale-95 transition-transform mb-4"
                >
                  <Plus size={18} /> Create Announcement
                </button>
              )}

              <div className="space-y-6 relative ml-3 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-gray-100">
                <div className="relative pl-8">
                  <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-blue-600 ring-4 ring-blue-50"></div>
                  <div className="bg-blue-600 p-5 rounded-3xl text-white shadow-lg shadow-blue-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Bell size={40} /></div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[9px] font-black px-2 py-0.5 bg-white/20 rounded uppercase tracking-widest">Pinned</span>
                      <span className="text-[10px] font-bold opacity-60">10:00 AM</span>
                    </div>
                    <h4 className="text-sm font-black mb-1">Schedule Update: R32 Starts 2 PM</h4>
                    <p className="text-xs text-blue-100 font-medium leading-relaxed">Due to matches running long on court 4, all R32 matches for Men's Singles are moved to Court 1 and 3 starting 2:00 PM.</p>
                  </div>
                </div>

                {[
                  { type: 'Match Call', time: '11:45 AM', content: 'Match #28: John Doe vs Karthik Reddy called on Court 3.', color: 'text-orange-600', bg: 'bg-orange-50' },
                  { type: 'Result', time: '11:30 AM', content: 'Match #12 result: Rahul Swamy wins 21-18, 21-15.', color: 'text-green-600', bg: 'bg-green-50' },
                  { type: 'Prize', time: '09:00 AM', content: 'Prize distribution for all categories will be held at 6 PM on the main podium.', color: 'text-purple-600', bg: 'bg-purple-50' }
                ].map((update, i) => (
                  <div key={i} className="relative pl-8">
                    <div className="absolute left-[-3px] top-2 w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                      <div className="flex justify-between items-start mb-2">
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest ${update.bg} ${update.color}`}>{update.type}</span>
                        <span className="text-[10px] text-gray-400 font-bold">{update.time}</span>
                      </div>
                      <p className="text-xs text-gray-500 font-medium leading-relaxed">{update.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* PLAYER: WINNINGS */}
          {activeTab === 'winnings' && (
            <motion.div key="winnings" className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-100 p-6 rounded-[2.5rem] text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12"><Award size={100} /></div>
                <div className="w-16 h-16 bg-yellow-400/20 rounded-2xl flex items-center justify-center text-yellow-600 mx-auto mb-4"><Award size={32} /></div>
                <h3 className="text-sm font-black text-yellow-900 uppercase tracking-widest opacity-60">Earnings Summary</h3>
                <p className="text-3xl font-black text-gray-900">₹1,500.00</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <div className="bg-white/50 p-3 rounded-2xl border border-yellow-200">
                    <p className="text-[8px] font-black text-yellow-800 uppercase tracking-widest">Paid to Date</p>
                    <p className="text-sm font-black text-yellow-600">₹0</p>
                  </div>
                  <div className="bg-white/50 p-3 rounded-2xl border border-yellow-200">
                    <p className="text-[8px] font-black text-yellow-800 uppercase tracking-widest">Pending</p>
                    <p className="text-sm font-black text-yellow-600">₹1,500</p>
                  </div>
                </div>
                <p className="text-[9px] text-yellow-800 mt-5 font-bold uppercase tracking-widest">Payout Method: Organizer Direct</p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Earnings Ledger</h3>
                  <div className="flex bg-gray-100 p-1 rounded-xl">
                    <button onClick={() => setWinningsView('match')} className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${winningsView === 'match' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}>Match-wise</button>
                    <button onClick={() => setWinningsView('placement')} className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all ${winningsView === 'placement' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}>Placement</button>
                  </div>
                </div>
                
                <AnimatePresence mode="wait">
                  {winningsView === 'match' ? (
                    <motion.div key="mv" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                      {[
                        { round: 'Round 1', match: '#12', result: 'Won (2-0)', amount: '500', status: 'Earned' },
                        { round: 'Round of 32', match: '#28', result: 'Won (2-0)', amount: '1,000', status: 'Earned' }
                      ].map((w, i) => (
                        <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                          <div>
                            <p className="text-sm font-black text-gray-900">{w.round}</p>
                            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Match {w.match} • {w.result}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black text-gray-900">₹{w.amount}</p>
                            <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest">{w.status}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div key="pv" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-10 text-center flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300"><Trophy size={32} /></div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Final placement prize computed after event completion.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="bg-blue-50 border border-blue-100 p-5 rounded-3xl flex items-start gap-3">
                <Info size={16} className="text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-blue-900 font-black uppercase">Payout Policy</p>
                  <p className="text-[10px] text-blue-700 leading-relaxed mt-1 font-medium">
                    Prizes for this event are paid directly by the organizer. Expected window: 24-48 hours post-event. If delayed, please contact support.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ORGANIZER: FINANCE */}
          {activeTab === 'finance' && (
            <motion.div key="finance" className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Gross Collections</p>
                  <p className="text-xl font-black text-gray-900">₹45,200</p>
                  <div className="mt-2 text-[9px] font-black text-green-600">64 Paid Entries</div>
                </div>
                <div className="bg-blue-600 p-5 rounded-3xl text-white shadow-lg shadow-blue-100">
                  <p className="text-[9px] font-black opacity-60 uppercase tracking-widest mb-1">Prize Owed</p>
                  <p className="text-xl font-black">₹18,500</p>
                  <div className="mt-2 text-[9px] font-black opacity-60">12 Pending Payouts</div>
                </div>
              </div>

              <section className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-5">
                <h4 className="font-black text-gray-900 text-sm uppercase tracking-wider">Financial Snapshot</h4>
                <div className="space-y-4">
                  {[
                    { label: 'Entry Fees Collected', val: '₹45,200', color: 'text-gray-900' },
                    { label: 'Refunds Issued', val: '-₹1,500', color: 'text-orange-600' },
                    { label: 'Platform Fee (2.5%)', val: '-₹1,130', color: 'text-red-600' },
                    { label: 'Net Receivable', val: '₹42,570', color: 'text-blue-600', bold: true }
                  ].map((row, i) => (
                    <div key={i} className={`flex justify-between items-center text-xs ${row.bold ? 'font-black' : 'font-bold text-gray-500'}`}>
                      <span>{row.label}</span>
                      <span className={row.color}>{row.val}</span>
                    </div>
                  ))}
                </div>
              </section>

              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Winner Disbursement</h3>
                <div className="space-y-3">
                  {[
                    { winner: 'John Doe', prize: '₹2,500', status: 'Pending', category: 'MS' },
                    { winner: 'Karthik Raja', prize: '₹1,500', status: 'Paid', category: 'MD' }
                  ].map((p, i) => (
                    <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                      <div>
                        <p className="text-sm font-black text-gray-900">{p.winner}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{p.category} Category</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="text-sm font-black text-gray-900">{p.prize}</p>
                        {p.status === 'Pending' ? (
                          <button className="px-4 py-2 bg-gray-900 text-white text-[9px] font-black uppercase rounded-xl active:scale-95 transition-transform">Mark Paid</button>
                        ) : (
                          <div className="flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1.5 rounded-xl">
                            <CheckCircle size={14} /><span className="text-[9px] font-black uppercase">Paid</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={onFinanceClick}
                className="w-full bg-gray-50 border-2 border-dashed border-gray-200 text-gray-500 font-black py-5 rounded-[2.5rem] flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
              >
                <LayoutDashboard size={20} className="mb-1" />
                <span className="text-[10px] uppercase tracking-widest">Full Financial Dashboard</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ANNOUNCEMENT MODAL */}
      <AnimatePresence>
        {showAnnouncementModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                <h3 className="font-black text-gray-900 uppercase tracking-widest text-sm">Post Update</h3>
                <button onClick={() => setShowAnnouncementModal(false)} className="p-2 bg-gray-50 rounded-full text-gray-400"><X size={18} /></button>
              </div>
              <div className="p-6">
                <textarea 
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  placeholder="e.g. Semi-finals for MS starting now on Court 2..."
                  className="w-full h-32 p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-0 focus:border-blue-200 outline-none resize-none mb-6"
                />
                <button 
                  onClick={handlePostAnnouncement}
                  disabled={!announcementText.trim()}
                  className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-100 active:scale-95 transition-transform disabled:opacity-50"
                >
                  <Send size={18} /> Send to All
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
