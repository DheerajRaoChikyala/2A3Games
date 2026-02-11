import React, { useState } from 'react';
import { Search, Filter, Calendar, MapPin, ChevronRight, Trophy, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Tournament } from './TournamentCard';
import { ImageWithFallback } from './figma/ImageWithFallback';

const MY_TOURNAMENTS: Tournament[] = [
  {
    id: '1',
    name: 'Summer Badminton Open 2026',
    sport: 'Badminton',
    date: 'Feb 15, 2026',
    venue: 'City Sports Arena, Sector 44',
    fee: '₹499',
    image: 'https://images.unsplash.com/photo-1613918431551-b2ef2720387c',
    spotsLeft: 8,
    totalSpots: 32,
    category: ['Singles', 'Intermediate'],
    status: 'upcoming',
    organizer: 'Elite Smashers Club',
    mode: 'offline',
    format: 'Single Knockout',
    startTime: '09:00 AM',
    registrationCloseAt: '2026-02-13T23:59:59Z',
    checkInWindow: { open: '08:00 AM', close: '08:45 AM' },
    rules: {
      critical: [
        'Non-marking shoes mandatory',
        'Report 30 mins before match',
        'Valid ID proof required',
      ],
      additional: [
        'Mavis 350 shuttles will be used',
        'Standard BWF rules apply',
      ],
    },
    refundPolicy: 'Full refund if cancelled 48h before event',
    payoutMethod: 'Paid by organizer',
    payoutTimeline: 'Within 24 hours of finals',
    supportLinks: { whatsapp: '+919876543210', phone: '+919876543210' },
    schedule: [
      { time: '08:00 AM', activity: 'Check-in & Kit Collection' },
      { time: '09:00 AM', activity: 'Inauguration & Round 1' },
      { time: '02:00 PM', activity: 'Quarter Finals' },
      { time: '05:00 PM', activity: 'Finals & Presentation' },
    ],
    prizes: {
      pool: '₹25,000',
      breakdown: [
        { label: 'Winner', amount: '₹15,000' },
        { label: 'Runner Up', amount: '₹7,000' },
        { label: 'Semi-Finalists', amount: '₹1,500' },
      ],
    },
    registered: true
  },
  {
    id: '2',
    name: 'Premier League T10',
    sport: 'Cricket',
    date: 'Feb 20-22, 2026',
    venue: 'Green Valley Stadium',
    fee: '₹1,200',
    image: 'https://images.unsplash.com/photo-1698844013403-b7c4cf0d3b2f',
    spotsLeft: 4,
    totalSpots: 16,
    category: ['Teams', 'Open'],
    status: 'upcoming',
    organizer: 'Sports Pro Events',
    mode: 'offline',
    format: 'League + Knockout',
    startTime: '07:00 AM',
    registrationCloseAt: '2026-02-18T18:00:00Z',
    checkInWindow: { open: '06:30 AM', close: '07:30 AM' },
    rules: {
      critical: [
        'Standard T10 rules apply',
        'White balls will be used',
        '11 players + 2 subs allowed',
      ],
      additional: ["Umpire's decision is final"],
    },
    refundPolicy: 'No refunds after Feb 18th',
    payoutMethod: 'Platform Secure Payout',
    payoutTimeline: 'Instantly after results',
    supportLinks: { phone: '+919888776655' },
    schedule: [
      { time: '07:00 AM', activity: 'Match 1: Group A' },
      { time: '10:00 AM', activity: 'Match 2: Group B' },
    ],
    prizes: {
      pool: '₹1,00,000',
      breakdown: [
        { label: 'Champions', amount: '₹60,000' },
        { label: 'Runners', amount: '₹30,000' },
      ],
    },
    registered: true
  }
];

interface MyTournamentsViewProps {
  onSelectTournament: (t: Tournament) => void;
}

export const MyTournamentsView: React.FC<MyTournamentsViewProps> = ({ onSelectTournament }) => {
  const [activeTab, setActiveTab] = useState<'Upcoming' | 'Past'>('Upcoming');

  const tournaments = activeTab === 'Upcoming' ? MY_TOURNAMENTS : [];

  return (
    <div className="pb-24">
      <header className="px-5 pt-8 pb-6 bg-white border-b border-gray-100">
        <h1 className="text-2xl font-black text-gray-900 mb-6">My Tournaments</h1>
        
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {(['Upcoming', 'Past'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="p-5">
        <AnimatePresence mode="wait">
          {tournaments.length > 0 ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {tournaments.map((tournament) => (
                <button 
                  key={tournament.id}
                  onClick={() => onSelectTournament(tournament)}
                  className="w-full bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex flex-col active:scale-[0.98] transition-transform"
                >
                  <div className="h-32 w-full relative">
                    <ImageWithFallback src={tournament.image} alt={tournament.name} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1.5 shadow-sm">
                      <Clock size={12} className="text-blue-600" />
                      <span className="text-[10px] font-black text-gray-900 uppercase">In 9 Days</span>
                    </div>
                    <div className="absolute bottom-3 left-3 flex gap-1.5">
                      {tournament.category.map((cat, idx) => (
                        <span key={idx} className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 flex flex-col">
                    <h3 className="text-sm font-bold text-gray-900 text-left mb-3">{tournament.name}</h3>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-500">
                        <MapPin size={12} className="mr-1" />
                        <span className="text-[10px] font-medium">{tournament.venue}</span>
                      </div>
                      <div className="flex items-center text-blue-600">
                        <span className="text-[10px] font-bold mr-1">Tournament Home</span>
                        <ChevronRight size={12} />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center text-gray-400 mb-6">
                <Trophy size={40} />
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2">No {activeTab.toLowerCase()} matches</h3>
              <p className="text-sm text-gray-500 max-w-[240px] leading-relaxed">
                {activeTab === 'Upcoming' 
                  ? "You haven't registered for any upcoming tournaments yet." 
                  : "You haven't participated in any tournaments yet."}
              </p>
              {activeTab === 'Upcoming' && (
                <button className="mt-8 text-blue-600 font-bold text-sm">Explore Tournaments →</button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
