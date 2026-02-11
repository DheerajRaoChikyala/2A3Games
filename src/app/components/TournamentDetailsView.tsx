import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, MapPin, Calendar, Info, Users, ShieldCheck, Share2, 
  Award, ChevronRight, Trophy, ListChecks, HelpCircle, Smartphone, 
  Youtube, Twitch, MessageCircle, Clock, AlertCircle, ExternalLink, 
  Zap, Download, Lock
} from 'lucide-react';
import { Tournament } from './TournamentCard';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BracketView } from './BracketView';
import { toast } from 'sonner';

interface TournamentDetailsViewProps {
  tournament: Tournament;
  onBack: () => void;
  onRegister: (t: Tournament) => void;
  onViewMyTournament?: (t: Tournament) => void;
}

export const TournamentDetailsView: React.FC<TournamentDetailsViewProps> = ({ 
  tournament, 
  onBack, 
  onRegister,
  onViewMyTournament 
}) => {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = useMemo(() => {
    const base = ['Overview', 'Schedule', 'Rules', 'Prizes'];
    if (tournament.format === 'Battle Royale Points') {
      base.push('Standings');
    } else {
      base.push('Brackets');
    }
    return base;
  }, [tournament.format]);

  const isEsport = tournament.sport === 'Esports';
  const isRegistered = tournament.registered;
  const isFull = tournament.spotsLeft === 0;
  
  const getCTAConfig = () => {
    if (isRegistered) return { label: 'View My Tournament', action: () => onViewMyTournament?.(tournament), variant: 'primary' };
    if (isFull) return { label: 'Join Waitlist', action: () => onRegister(tournament), variant: 'outline' };
    if (tournament.approvalRequired) return { label: 'Request to Join', action: () => onRegister(tournament), variant: 'primary' };
    
    const feeLabel = tournament.fee === 'Free' ? 'Free' : tournament.fee;
    return { label: `Register • ${feeLabel}`, action: () => onRegister(tournament), variant: 'primary' };
  };

  const cta = getCTAConfig();

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-white z-[60] overflow-y-auto pb-24"
    >
      {/* Hero Section */}
      <div className="relative h-80">
        <ImageWithFallback
          src={tournament.image}
          alt={tournament.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80"></div>
        
        <button 
          onClick={onBack}
          className="absolute top-12 left-5 p-2.5 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/10 active:scale-90 transition-transform"
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="absolute top-12 right-5 flex gap-2">
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: tournament.name,
                  text: `Check out this tournament: ${tournament.name}`,
                  url: window.location.href,
                }).catch(() => toast.error('Share failed'));
              } else {
                toast.success('Link copied to clipboard');
              }
            }}
            className="p-2.5 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/10 active:scale-90 transition-transform"
          >
            <Share2 size={20} />
          </button>
        </div>

        <div className="absolute bottom-6 left-5 right-5 text-white">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="bg-blue-600 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-lg shadow-blue-900/20">
              {tournament.sport}
            </span>
            <span className="bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border border-white/10">
              {tournament.format}
            </span>
            {isEsport && (
              <span className="bg-indigo-600 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-lg shadow-indigo-900/20 flex items-center gap-1.5">
                <Smartphone size={10} /> {tournament.platform}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-black leading-tight drop-shadow-xl">{tournament.name}</h1>
          <p className="text-xs font-bold text-white/70 mt-2 flex items-center gap-2">
            By <span className="text-white underline decoration-white/30">{tournament.organizer}</span>
          </p>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100 bg-gray-50/30">
        <div className="text-center">
          <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Fee</p>
          <p className="text-sm font-black text-gray-900">{tournament.fee}</p>
        </div>
        <div className="h-8 w-px bg-gray-200"></div>
        <div className="text-center">
          <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Spots Left</p>
          <p className={`text-sm font-black ${tournament.spotsLeft < 5 ? 'text-orange-600' : 'text-gray-900'}`}>{tournament.spotsLeft} / {tournament.totalSpots}</p>
        </div>
        <div className="h-8 w-px bg-gray-200"></div>
        <div className="text-center">
          <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-1">Status</p>
          <p className="text-sm font-black text-blue-600 uppercase">Upcoming</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 bg-white z-20 flex border-b border-gray-100 px-5 no-scrollbar overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-4 px-2 text-sm font-bold transition-all relative mr-6 whitespace-nowrap ${
              activeTab === tab ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div 
                layoutId="activeTabDetails"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" 
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-5">
        <AnimatePresence mode="wait">
          {activeTab === 'Overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Key Facts Card */}
              <section className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-900">{tournament.date}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase mt-0.5">Start Time: {tournament.startTime}</p>
                      <p className="text-[10px] text-red-500 font-bold uppercase mt-2">Registration Closes: {new Date(tournament.registrationCloseAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                      {isEsport ? <Smartphone size={20} /> : <MapPin size={20} />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-black text-gray-900">{tournament.venue}</p>
                      <p className="text-[10px] text-gray-500 font-bold mt-0.5">
                        {isEsport ? 'Lobby credentials released after check-in' : 'Pullela Gopichand Badminton Academy'}
                      </p>
                      {!isEsport && (
                        <button 
                          onClick={() => {
                            window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tournament.venue)}`, '_blank');
                            toast.success('Opening Google Maps');
                          }}
                          className="flex items-center gap-1.5 text-[10px] text-blue-600 font-black uppercase mt-2 active:scale-95 transition-transform"
                        >
                          <ExternalLink size={12} /> Open in Maps
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* How it Works */}
              <section>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 ml-1">How it Works</h3>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { step: '1', title: 'Register', desc: isEsport ? 'Enter your UID and IGN correctly' : 'Pay fee and receive digital pass' },
                    { step: '2', title: 'Check-in', desc: `App check-in opens ${tournament.checkInWindow.open}` },
                    { step: '3', title: 'Play', desc: isEsport ? 'Lobby starts exactly at 7 PM' : 'Follow court assignments in app' }
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100/50">
                      <div className="w-6 h-6 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-[10px] font-black text-gray-900 shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-gray-900">{step.title}</h4>
                        <p className="text-[10px] text-gray-500 font-medium mt-0.5 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Organizer Card */}
              <section className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white font-black text-lg">
                    {tournament.organizer[0]}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-black text-gray-900">{tournament.organizer}</h4>
                      <div className="bg-green-100 text-green-600 p-0.5 rounded-full">
                        <ShieldCheck size={10} />
                      </div>
                    </div>
                    <p className="text-[10px] text-green-600 font-bold uppercase tracking-wider mt-0.5">Verified Organizer</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-5">
                  <button 
                    onClick={() => toast.success('Redirecting to WhatsApp Support')}
                    className="flex items-center justify-center gap-2 bg-green-50 text-green-600 py-2.5 rounded-xl text-[10px] font-black uppercase transition-colors active:bg-green-100"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </button>
                  {isEsport && tournament.supportLinks.discord && (
                    <button 
                      onClick={() => {
                        window.open(tournament.supportLinks.discord, '_blank');
                        toast.success('Joining Discord Community');
                      }}
                      className="flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 py-2.5 rounded-xl text-[10px] font-black uppercase transition-colors active:bg-indigo-100"
                    >
                      <MessageCircle size={14} /> Discord
                    </button>
                  )}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'Schedule' && (
            <motion.div 
              key="schedule"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center gap-3">
                <Clock size={18} className="text-blue-600" />
                <p className="text-[10px] text-blue-700 font-bold uppercase tracking-wider">Times are in IST (GMT+5:30)</p>
              </div>

              <div className="space-y-6 relative ml-4 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-gray-100">
                {tournament.schedule?.map((item, i) => (
                  <div key={i} className="relative pl-8">
                    <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-blue-600 border-2 border-white ring-4 ring-blue-50"></div>
                    <div>
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{item.time}</p>
                      <p className="text-sm font-black text-gray-900 mt-0.5">{item.activity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {isEsport && (
                <div className="p-5 bg-indigo-50 border border-indigo-100 rounded-3xl space-y-3">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Smartphone size={16} />
                    <h4 className="text-[10px] font-black uppercase tracking-widest">Lobby Rules</h4>
                  </div>
                  <ul className="space-y-2">
                    <li className="text-[10px] text-indigo-700 font-medium leading-relaxed">• Room ID/Pass released 10 mins before start</li>
                    <li className="text-[10px] text-indigo-700 font-medium leading-relaxed">• Late joiners will not be accommodated</li>
                    <li className="text-[10px] text-indigo-700 font-medium leading-relaxed">• Matches will start exactly as per schedule</li>
                  </ul>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'Rules' && (
            <motion.div 
              key="rules"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck size={16} className="text-red-600" />
                  <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Critical - Required to Accept</h3>
                </div>
                <div className="space-y-3">
                  {tournament.rules.critical.map((rule, i) => (
                    <div key={i} className="p-4 bg-red-50/30 border border-red-100 rounded-2xl flex gap-3">
                      <div className="w-5 h-5 bg-red-100 text-red-600 rounded-md flex items-center justify-center text-[10px] font-black shrink-0">!</div>
                      <p className="text-xs text-gray-700 font-bold leading-relaxed">{rule}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Info size={16} className="text-blue-600" />
                  <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Additional Guidelines</h3>
                </div>
                <div className="space-y-3">
                  {tournament.rules.additional.map((rule, i) => (
                    <div key={i} className="flex gap-4 p-4 border border-gray-100 rounded-2xl">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                      <p className="text-xs text-gray-600 font-medium leading-relaxed">{rule}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="p-5 bg-gray-50 border border-gray-100 rounded-3xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-xl border border-gray-100">
                    <AlertCircle size={18} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-900">Refund Policy</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">{tournament.refundPolicy}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            </motion.div>
          )}

          {activeTab === 'Prizes' && (
            <motion.div 
              key="prizes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="bg-yellow-50 border border-yellow-100 p-8 rounded-[2.5rem] text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12"><Award size={120} /></div>
                <p className="text-[10px] font-black text-yellow-800 uppercase tracking-[0.2em] opacity-60 mb-2">Total Prize Pool</p>
                <p className="text-4xl font-black text-gray-900">{tournament.prizes.pool}</p>
                <div className="mt-6 flex items-center justify-center gap-2">
                  <span className="bg-white/50 px-3 py-1 rounded-full text-[9px] font-black text-yellow-900 uppercase tracking-widest border border-yellow-200">
                    {tournament.payoutMethod}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                {tournament.prizes.breakdown.map((prize, i) => (
                  <div key={i} className="flex justify-between items-center p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white mr-4 shadow-sm font-black ${
                        i === 0 ? 'bg-yellow-400' : i === 1 ? 'bg-gray-400' : 'bg-orange-300'
                      }`}>
                        {i + 1}
                      </div>
                      <span className="font-bold text-sm text-gray-900">{prize.label}</span>
                    </div>
                    <span className="font-black text-gray-900 text-sm">{prize.amount}</span>
                  </div>
                ))}
              </div>

              <div className="p-5 bg-blue-50 border border-blue-100 rounded-3xl space-y-3">
                <div className="flex items-center gap-2 text-blue-600">
                  <Lock size={16} />
                  <h4 className="text-[10px] font-black uppercase tracking-widest">Payout Security</h4>
                </div>
                <p className="text-[10px] text-blue-700 font-medium leading-relaxed">
                  Payouts are handled: <span className="font-black underline">{tournament.payoutMethod}</span>. 
                  Expect funds {tournament.payoutTimeline}.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'Standings' && (
            <motion.div 
              key="standings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Points System</h3>
                <div className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  Standard BR
                </div>
              </div>
              
              <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Rank</th>
                      <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Points</th>
                      <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Kills</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { rank: '1st', pts: '15', kills: '1' },
                      { rank: '2nd', pts: '12', kills: '1' },
                      { rank: '3rd', pts: '10', kills: '1' },
                      { rank: '4th', pts: '8', kills: '1' }
                    ].map((row, i) => (
                      <tr key={i}>
                        <td className="px-4 py-4 text-xs font-black text-gray-900">{row.rank}</td>
                        <td className="px-4 py-4 text-xs font-bold text-gray-600">{row.pts}</td>
                        <td className="px-4 py-4 text-xs font-bold text-gray-600">{row.kills}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-indigo-50/50 border border-dashed border-indigo-200 rounded-2xl">
                <p className="text-[10px] text-indigo-400 text-center italic">
                  * Live standings will appear here once the first round matches conclude and results are verified.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'Brackets' && (
            <motion.div 
              key="brackets"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Match Brackets</h3>
                <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  {tournament.category[0]}
                </div>
              </div>
              <BracketView />
              <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-[10px] text-gray-400 text-center italic">
                  * Final fixtures will be released 12 hours before the tournament start date.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 flex items-center gap-4 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.04)]">
        <div className="flex-1">
          <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Registration ends</p>
          <p className="text-xs font-black text-red-600">
            {new Date(tournament.registrationCloseAt).toLocaleDateString()} • 11:59 PM
          </p>
        </div>
        <button 
          onClick={cta.action}
          className={`flex-[2] py-4 rounded-2xl font-black text-sm shadow-xl transition-all active:scale-95 ${
            cta.variant === 'primary' 
              ? 'bg-blue-600 text-white shadow-blue-200' 
              : 'bg-white text-blue-600 border-2 border-blue-600 shadow-sm'
          }`}
        >
          {cta.label}
        </button>
      </div>
    </motion.div>
  );
};
