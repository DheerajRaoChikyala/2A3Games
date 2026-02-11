import React, { useState, useEffect, useMemo } from 'react';
import { 
  X, ChevronRight, Trophy, Calendar, MapPin, Tag, Users, CheckCircle2, ArrowLeft, Upload, Info, 
  Gamepad2, Globe, Monitor, Smartphone, Youtube, Twitch, ShieldCheck, Award, Calculator,
  Clock, CreditCard, PieChart, Layout, Check, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Tournament } from './TournamentCard';
import { toast } from 'sonner';

interface CreateTournamentWizardProps {
  onClose: () => void;
  onComplete: (tournament: Tournament) => void;
}

type WizardStep = 'basics' | 'logistics' | 'pricing' | 'rewards' | 'preview';

interface TournamentDraft {
  name: string;
  sport: string;
  mode: 'offline' | 'online';
  venue: string;
  date: string;
  startTime: string;
  unit: 'players' | 'teams';
  entrantsExpected: number;
  teamSize: number;
  availableStations: number;
  availableHours: number;
  formatSelected: 'KO' | 'RR' | 'Groups-KO' | 'Points';
  ratePerStationPerHour: number;
  opsCost: number;
  rewardPoolTarget: number;
  organiserPayoutTarget: number;
  boostSelected: boolean;
  rewardTemplate: 'Top-heavy' | 'Balanced' | 'Wide-cash';
}

export const CreateTournamentWizard: React.FC<CreateTournamentWizardProps> = ({ onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<WizardStep>('basics');
  const [loading, setLoading] = useState(false);
  
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const [draft, setDraft] = useState<TournamentDraft>({
    name: '',
    sport: 'Badminton',
    mode: 'offline',
    venue: '',
    date: tomorrowStr,
    startTime: '09:00',
    unit: 'players',
    entrantsExpected: 16,
    teamSize: 1,
    availableStations: 2,
    availableHours: 4,
    formatSelected: 'KO',
    ratePerStationPerHour: 500,
    opsCost: 1000,
    rewardPoolTarget: 5000,
    organiserPayoutTarget: 2000,
    boostSelected: false,
    rewardTemplate: 'Balanced'
  });

  const steps: WizardStep[] = ['basics', 'logistics', 'pricing', 'rewards', 'preview'];
  const stepIndex = steps.indexOf(currentStep) + 1;

  // LOGISTICS LOGIC
  const logistics = useMemo(() => {
    const N = draft.entrantsExpected;
    let matchesTotal = 0;
    let rounds = 0;
    let matchDuration = draft.sport === 'Cricket' ? 60 : draft.sport === 'Badminton' ? 30 : 20;
    
    if (draft.formatSelected === 'KO') {
      matchesTotal = N - 1;
      rounds = Math.ceil(Math.log2(N));
    } else if (draft.formatSelected === 'RR') {
      matchesTotal = (N * (N - 1)) / 2;
      rounds = N - 1;
    } else if (draft.formatSelected === 'Groups-KO') {
      const poolSize = 4;
      const poolsCount = Math.ceil(N / poolSize);
      const rrPerPool = (poolSize * (poolSize - 1)) / 2;
      const rrMatches = poolsCount * rrPerPool;
      const koMatches = poolsCount - 1;
      matchesTotal = rrMatches + koMatches;
    } else if (draft.formatSelected === 'Points') {
      matchesTotal = Math.ceil(N / 100) * 3; // 3 matches per lobby
    }

    const totalDurationMin = (matchesTotal * matchDuration) / draft.availableStations;
    const bufferMin = totalDurationMin * 0.2;
    const totalTimeHours = (totalDurationMin + bufferMin) / 60;
    const feasibility = totalTimeHours <= draft.availableHours ? 'fit' : 'over';
    const requiredHours = totalTimeHours;

    return { matchesTotal, rounds, totalTimeHours, feasibility, requiredHours };
  }, [draft]);

  // PRICING LOGIC
  const pricing = useMemo(() => {
    const N = draft.entrantsExpected;
    const billableHours = Math.ceil(logistics.requiredHours);
    const venueCost = draft.mode === 'offline' ? draft.availableStations * billableHours * draft.ratePerStationPerHour : 0;
    const opsCost = draft.opsCost;
    const R = draft.rewardPoolTarget;
    const O = draft.organiserPayoutTarget;
    const B = draft.boostSelected ? 1000 : 0;
    const PF_PER_ENTRY = 49;
    const PF_TOTAL = PF_PER_ENTRY * N;

    const TOTAL_REQUIRED = venueCost + opsCost + R + O + B + PF_TOTAL;
    
    // Gateway logic
    const pgRate = 0.02;
    const gst = 0.18;
    const pgEffective = pgRate * (1 + gst);
    
    const GROSS_COLLECTION = TOTAL_REQUIRED / (1 - pgEffective);
    const entryFeePerParticipant = Math.ceil((GROSS_COLLECTION / N) / 10) * 10; // Round to nearest 10
    const gatewayFeeTotal = GROSS_COLLECTION - TOTAL_REQUIRED;

    return {
      venueCost,
      opsCost,
      rewardPool: R,
      organizerPayout: O,
      boostCost: B,
      platformFee: PF_TOTAL,
      gatewayFee: gatewayFeeTotal,
      totalRequired: TOTAL_REQUIRED,
      grossCollection: GROSS_COLLECTION,
      entryFeePerParticipant
    };
  }, [draft, logistics]);

  // REWARDS LOGIC
  const rewards = useMemo(() => {
    const R = draft.rewardPoolTarget;
    let breakdown: { label: string; amount: string }[] = [];
    
    if (draft.rewardTemplate === 'Top-heavy') {
      breakdown = [
        { label: 'Winner', amount: `₹${Math.floor(R * 0.7)}` },
        { label: 'Runner Up', amount: `₹${Math.floor(R * 0.3)}` }
      ];
    } else if (draft.rewardTemplate === 'Balanced') {
      breakdown = [
        { label: 'Winner', amount: `₹${Math.floor(R * 0.5)}` },
        { label: 'Runner Up', amount: `₹${Math.floor(R * 0.25)}` },
        { label: 'Semi-Finalists (x2)', amount: `₹${Math.floor(R * 0.125)}` }
      ];
    } else {
      breakdown = [
        { label: 'Winner', amount: `₹${Math.floor(R * 0.4)}` },
        { label: 'Runner Up', amount: `₹${Math.floor(R * 0.2)}` },
        { label: 'Top 4', amount: `₹${Math.floor(R * 0.1)}` },
        { label: 'Top 8', amount: `₹${Math.floor(R * 0.05)}` }
      ];
    }
    return breakdown;
  }, [draft]);

  const nextStep = () => {
    // Validation
    if (currentStep === 'basics') {
      if (!draft.name.trim()) {
        toast.error('Please enter a tournament name');
        return;
      }
      if (draft.mode === 'offline' && !draft.venue.trim()) {
        toast.error('Please enter a venue name');
        return;
      }
      if (!draft.date) {
        toast.error('Please select a tournament date');
        return;
      }
    }

    const nextIdx = steps.indexOf(currentStep) + 1;
    if (nextIdx < steps.length) {
      if (currentStep === 'logistics' && logistics.feasibility === 'over') {
        toast.error('Schedule does not fit. Increase stations or time window.');
        return;
      }
      setCurrentStep(steps[nextIdx]);
    } else {
      handleFinish();
    }
  };

  const prevStep = () => {
    const prevIdx = steps.indexOf(currentStep) - 1;
    if (prevIdx >= 0) setCurrentStep(steps[prevIdx]);
    else onClose();
  };

  const handleFinish = () => {
    setLoading(true);
    
    // Safely parse date
    let regCloseDate = new Date();
    try {
      const tournamentDate = new Date(draft.date);
      if (!isNaN(tournamentDate.getTime())) {
        regCloseDate = new Date(tournamentDate.getTime() - 86400000);
      }
    } catch (e) {
      console.error("Invalid date", e);
    }

    setTimeout(() => {
      const newTournament: Tournament = {
        id: Math.random().toString(36).substr(2, 9),
        name: draft.name || 'Untitled Tournament',
        sport: draft.sport,
        date: draft.date,
        venue: draft.mode === 'offline' ? draft.venue : 'Online Arena',
        fee: `₹${pricing.entryFeePerParticipant}`,
        image: "https://images.unsplash.com/photo-1613918431551-b2ef2720387c",
        spotsLeft: draft.entrantsExpected,
        totalSpots: draft.entrantsExpected,
        category: [draft.formatSelected, draft.sport === 'Esports' ? 'Pro' : 'Open'],
        status: "upcoming",
        organizer: "You",
        mode: draft.mode,
        format: draft.formatSelected,
        startTime: draft.startTime,
        registrationCloseAt: regCloseDate.toISOString(),
        checkInWindow: { open: '08:00 AM', close: '08:45 AM' },
        rules: { critical: ['Valid ID required', 'Fair play policy'], additional: [] },
        refundPolicy: 'Refunds available 48h before start',
        payoutMethod: 'Paid by Organizer',
        payoutTimeline: 'Within 24 hours of event end',
        supportLinks: { phone: '+91 999 000 1111' },
        schedule: [
          { time: draft.startTime, activity: 'Matches Start' },
          { time: 'TBD', activity: 'Finals' }
        ],
        prizes: {
          pool: `₹${draft.rewardPoolTarget}`,
          breakdown: rewards
        },
        pricingInternal: {
          ...pricing
        },
        participantUnit: draft.unit,
        teamSize: draft.teamSize
      };
      setLoading(false);
      onComplete(newTournament);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col">
      <header className="px-5 pt-12 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center gap-3">
          <button onClick={prevStep} className="p-2 bg-gray-50 rounded-full text-gray-400">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="font-black text-gray-900 text-sm uppercase tracking-wider">Tournament Wizard</h2>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Step {stepIndex} of {steps.length} • {currentStep}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 text-gray-400">
          <X size={20} />
        </button>
      </header>

      <div className="w-full h-1 bg-gray-50">
        <motion.div 
          className="h-full bg-blue-600"
          initial={{ width: 0 }}
          animate={{ width: `${(stepIndex / steps.length) * 100}%` }}
        />
      </div>

      <main className="flex-1 overflow-y-auto p-6">
        <AnimatePresence mode="wait">
          {currentStep === 'basics' && (
            <motion.div 
              key="basics"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="p-5 bg-blue-50 rounded-[2rem] border border-blue-100">
                <h3 className="font-bold text-blue-900 mb-1 flex items-center gap-2">
                  <Calculator size={18} /> Basic Setup
                </h3>
                <p className="text-[11px] text-blue-700 opacity-80 leading-relaxed">Establish the core parameters. These affect your logistics and entry fee.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Tournament Name</label>
                  <input 
                    type="text" 
                    value={draft.name}
                    onChange={(e) => setDraft({...draft, name: e.target.value})}
                    placeholder="e.g. Summer Open 2026" 
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-blue-100" 
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Sport</label>
                    <select 
                      value={draft.sport}
                      onChange={(e) => setDraft({...draft, sport: e.target.value})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none"
                    >
                      <option>Badminton</option>
                      <option>Cricket</option>
                      <option>Esports</option>
                      <option>Tennis</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Mode</label>
                    <div className="flex bg-gray-50 p-1 rounded-2xl border border-gray-100">
                      <button 
                        onClick={() => setDraft({...draft, mode: 'offline'})}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${draft.mode === 'offline' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
                      >Offline</button>
                      <button 
                        onClick={() => setDraft({...draft, mode: 'online'})}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase transition-all ${draft.mode === 'online' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
                      >Online</button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Event Date</label>
                    <input 
                      type="date" 
                      value={draft.date}
                      onChange={(e) => setDraft({...draft, date: e.target.value})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Start Time</label>
                    <input 
                      type="time" 
                      value={draft.startTime}
                      onChange={(e) => setDraft({...draft, startTime: e.target.value})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                </div>

                {draft.mode === 'offline' && (
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Venue Name</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                      <input 
                        type="text" 
                        value={draft.venue}
                        onChange={(e) => setDraft({...draft, venue: e.target.value})}
                        placeholder="e.g. City Sports Arena" 
                        className="w-full p-4 pl-12 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-blue-100" 
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {currentStep === 'logistics' && (
            <motion.div 
              key="logistics"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="p-5 bg-orange-50 rounded-[2rem] border border-orange-100">
                <h3 className="font-bold text-orange-900 mb-1 flex items-center gap-2">
                  <Layout size={18} /> Logistics & Format
                </h3>
                <p className="text-[11px] text-orange-700 opacity-80 leading-relaxed">Calculate match volume and venue requirements automatically.</p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Expected Entrants</label>
                    <input 
                      type="number" 
                      value={draft.entrantsExpected}
                      onChange={(e) => setDraft({...draft, entrantsExpected: parseInt(e.target.value) || 0})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Unit</label>
                    <select 
                      value={draft.unit}
                      onChange={(e) => setDraft({...draft, unit: e.target.value as any})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none"
                    >
                      <option value="players">Players</option>
                      <option value="teams">Teams</option>
                    </select>
                  </div>
                </div>

                {draft.unit === 'teams' && (
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Team Size</label>
                    <input 
                      type="number" 
                      value={draft.teamSize}
                      onChange={(e) => setDraft({...draft, teamSize: parseInt(e.target.value) || 1})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">
                      {draft.mode === 'offline' ? 'Courts/Stations' : 'Lobbies'}
                    </label>
                    <input 
                      type="number" 
                      value={draft.availableStations}
                      onChange={(e) => setDraft({...draft, availableStations: parseInt(e.target.value) || 1})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Time Window (Hrs)</label>
                    <input 
                      type="number" 
                      value={draft.availableHours}
                      onChange={(e) => setDraft({...draft, availableHours: parseInt(e.target.value) || 1})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Tournament Format</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'KO', name: 'Knockout', desc: 'Standard elimination' },
                      { id: 'RR', name: 'Round Robin', desc: 'Every one plays every one' },
                      { id: 'Groups-KO', name: 'Groups + KO', desc: 'League stage + Finals' },
                      { id: 'Points', name: 'Points Based', desc: 'Esports style scoring' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setDraft({...draft, formatSelected: f.id as any})}
                        className={`p-4 rounded-[1.5rem] border text-left transition-all ${draft.formatSelected === f.id ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-gray-100 text-gray-600'}`}
                      >
                        <p className="text-xs font-black uppercase mb-1">{f.name}</p>
                        <p className={`text-[9px] font-bold opacity-60`}>{f.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`p-6 rounded-[2rem] border ${logistics.feasibility === 'fit' ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className={`text-[10px] font-black uppercase tracking-widest ${logistics.feasibility === 'fit' ? 'text-green-600' : 'text-red-600'}`}>Logistics Report</p>
                      <h4 className="text-lg font-black text-gray-900">{logistics.matchesTotal} Matches Total</h4>
                    </div>
                    {logistics.feasibility === 'fit' ? <CheckCircle2 className="text-green-500" /> : <AlertTriangle className="text-red-500" />}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/50 p-3 rounded-xl">
                      <p className="text-[9px] font-black text-gray-400 uppercase">Est. Duration</p>
                      <p className="text-xs font-black text-gray-900">{logistics.totalTimeHours.toFixed(1)} Hours</p>
                    </div>
                    <div className="bg-white/50 p-3 rounded-xl">
                      <p className="text-[9px] font-black text-gray-400 uppercase">Feasibility</p>
                      <p className={`text-xs font-black ${logistics.feasibility === 'fit' ? 'text-green-600' : 'text-red-600'}`}>{logistics.feasibility.toUpperCase()}</p>
                    </div>
                  </div>
                  
                  {logistics.feasibility === 'over' && (
                    <p className="mt-4 text-[10px] text-red-700 font-bold bg-white/40 p-3 rounded-xl">
                      Warning: You need at least {Math.ceil(logistics.requiredHours)} hours or more stations to fit this format.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'pricing' && (
            <motion.div 
              key="pricing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="p-5 bg-green-50 rounded-[2rem] border border-green-100">
                <h3 className="font-bold text-green-900 mb-1 flex items-center gap-2">
                  <CreditCard size={18} /> Pricing & Payout
                </h3>
                <p className="text-[11px] text-green-700 opacity-80 leading-relaxed">The calculator merges logistics costs with your targets to derive the entry fee.</p>
              </div>

              <div className="space-y-5 pb-24">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Venue Rate (₹/Hr)</label>
                    <input 
                      type="number" 
                      value={draft.ratePerStationPerHour}
                      onChange={(e) => setDraft({...draft, ratePerStationPerHour: parseInt(e.target.value) || 0})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Ops Cost (₹)</label>
                    <input 
                      type="number" 
                      value={draft.opsCost}
                      onChange={(e) => setDraft({...draft, opsCost: parseInt(e.target.value) || 0})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Reward Pool Target (R)</label>
                  <input 
                    type="number" 
                    value={draft.rewardPoolTarget}
                    onChange={(e) => setDraft({...draft, rewardPoolTarget: parseInt(e.target.value) || 0})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Organiser Payout (O)</label>
                  <input 
                    type="number" 
                    value={draft.organiserPayoutTarget}
                    onChange={(e) => setDraft({...draft, organiserPayoutTarget: parseInt(e.target.value) || 0})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold outline-none" 
                  />
                </div>

                <div className="p-6 bg-gray-900 rounded-[2.5rem] text-white shadow-xl">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Entry Fee Derived</p>
                      <h3 className="text-3xl font-black">₹{pricing.entryFeePerParticipant}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Gross Target</p>
                      <p className="text-sm font-black text-blue-400">₹{Math.ceil(pricing.grossCollection).toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-gray-400">Platform Fee (2A3)</span>
                      <span>₹{pricing.platformFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-gray-400">PG + GST (2.36%)</span>
                      <span>₹{Math.ceil(pricing.gatewayFee).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-blue-400">
                      <span>Total Costs (V + O)</span>
                      <span>₹{(pricing.venueCost + pricing.opsCost).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'rewards' && (
            <motion.div 
              key="rewards"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="p-5 bg-purple-50 rounded-[2rem] border border-purple-100">
                <h3 className="font-bold text-purple-900 mb-1 flex items-center gap-2">
                  <Award size={18} /> Reward Templates
                </h3>
                <p className="text-[11px] text-purple-700 opacity-80 leading-relaxed">Choose how your reward pool is distributed among winners.</p>
              </div>

              <div className="space-y-4">
                {['Top-heavy', 'Balanced', 'Wide-cash'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setDraft({...draft, rewardTemplate: t as any})}
                    className={`w-full p-5 rounded-[2rem] border text-left transition-all ${draft.rewardTemplate === t ? 'bg-purple-600 border-purple-600 text-white shadow-lg' : 'bg-white border-gray-100'}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-xs font-black uppercase tracking-widest">{t}</p>
                      {draft.rewardTemplate === t && <Check size={16} />}
                    </div>
                    <div className="flex gap-2 opacity-60">
                      {t === 'Top-heavy' && <span className="text-[9px] font-bold">Winner 70%, Runner 30%</span>}
                      {t === 'Balanced' && <span className="text-[9px] font-bold">Winner 50%, Runner 25%, Semis 25%</span>}
                      {t === 'Wide-cash' && <span className="text-[9px] font-bold">Payout up to Top 8 ranks</span>}
                    </div>
                  </button>
                ))}

                <div className="mt-8 bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Payout Preview</h4>
                  <div className="space-y-3">
                    {rewards.map((r, i) => (
                      <div key={i} className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                        <span className="text-xs font-bold text-gray-600">{r.label}</span>
                        <span className="text-sm font-black text-gray-900">{r.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 'preview' && (
            <motion.div 
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 pb-24"
            >
              <div className="bg-blue-600 p-8 rounded-[3rem] text-white text-center shadow-xl">
                <Trophy size={48} className="mx-auto mb-4 opacity-50" />
                <h3 className="text-2xl font-black mb-2">{draft.name || 'Summer Smashers'}</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{draft.sport} • {draft.formatSelected} • {draft.mode}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white border border-gray-100 rounded-[2rem] shadow-sm">
                  <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Entry Fee</p>
                  <p className="text-lg font-black text-gray-900">₹{pricing.entryFeePerParticipant}</p>
                  <p className="text-[8px] font-bold text-gray-400">per {draft.unit === 'teams' ? 'team' : 'player'}</p>
                </div>
                <div className="p-4 bg-white border border-gray-100 rounded-[2rem] shadow-sm">
                  <p className="text-[9px] font-black text-gray-400 uppercase mb-1">Prize Pool</p>
                  <p className="text-lg font-black text-blue-600">₹{draft.rewardPoolTarget}</p>
                  <p className="text-[8px] font-bold text-gray-400">{draft.rewardTemplate} split</p>
                </div>
              </div>

              <div className="p-6 bg-white border border-gray-100 rounded-[2.5rem]">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Event Schedule</h4>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                      <Calendar size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-900">{draft.date}</p>
                      <p className="text-[10px] font-bold text-gray-400">Starting at {draft.startTime}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-900">{draft.venue || 'Online Arena'}</p>
                      <p className="text-[10px] font-bold text-gray-400">{draft.mode === 'offline' ? 'Physical Venue' : 'Platform URL'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-yellow-50 border border-yellow-100 rounded-[2rem] flex gap-3">
                <Info size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                <p className="text-[10px] text-yellow-800 font-medium leading-relaxed">
                  By publishing, you agree to our platform terms. Platform fee (₹49/entry) is included in the entry fee.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="p-5 border-t border-gray-100 bg-white/80 backdrop-blur-xl sticky bottom-0 z-20">
        <button 
          onClick={nextStep}
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-[1.5rem] shadow-lg shadow-blue-100 active:scale-95 transition-transform disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              {currentStep === 'preview' ? 'Publish Tournament' : 'Continue'}
              <ChevronRight size={18} />
            </>
          )}
        </button>
      </footer>
    </div>
  );
};
