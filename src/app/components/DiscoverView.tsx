import React, { useState } from 'react';
import { Search, SlidersHorizontal, Bell, MapPin, Trophy } from 'lucide-react';
import { TournamentCard, Tournament } from './TournamentCard';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: "2",
    name: "Premier League T10",
    sport: "Cricket",
    date: "Feb 20-22, 2026",
    venue: "Green Valley Stadium",
    fee: "₹1,200",
    image: "https://images.unsplash.com/photo-1698844013403-b7c4cf0d3b2f",
    spotsLeft: 4,
    totalSpots: 16,
    category: ["Teams", "Open"],
    status: "upcoming",
    organizer: "Sports Pro Events",
    distance: "5.1 km",
    mode: "offline",
    format: "League + Knockout",
    startTime: "07:00 AM",
    registrationCloseAt: "2026-02-18T18:00:00Z",
    checkInWindow: { open: "06:30 AM", close: "07:30 AM" },
    rules: {
      critical: [
        "Standard T10 rules apply",
        "White balls will be used",
        "11 players + 2 subs allowed",
      ],
      additional: ["Umpire's decision is final"],
    },
    refundPolicy: "No refunds after Feb 18th",
    payoutMethod: "Platform Secure Payout",
    payoutTimeline: "Instantly after results",
    supportLinks: { phone: "+919888776655" },
    schedule: [
      { time: "07:00 AM", activity: "Match 1: Group A" },
      { time: "10:00 AM", activity: "Match 2: Group B" },
    ],
    prizes: {
      pool: "₹1,00,000",
      breakdown: [
        { label: "Champions", amount: "₹60,000" },
        { label: "Runners", amount: "₹30,000" },
      ],
    },
  },
  {
    id: "1",
    name: "Summer Badminton Open 2026",
    sport: "Badminton",
    date: "Feb 15, 2026",
    venue: "City Sports Arena, Sector 44",
    fee: "₹499",
    image: "https://images.unsplash.com/photo-1613918431551-b2ef2720387c",
    spotsLeft: 8,
    totalSpots: 32,
    category: ["Singles", "Intermediate"],
    status: "upcoming",
    organizer: "Elite Smashers Club",
    distance: "2.5 km",
    mode: "offline",
    format: "Single Knockout",
    startTime: "09:00 AM",
    registrationCloseAt: "2026-02-13T23:59:59Z",
    checkInWindow: { open: "08:00 AM", close: "08:45 AM" },
    rules: {
      critical: [
        "Non-marking shoes mandatory",
        "Report 30 mins before match",
        "Valid ID proof required",
      ],
      additional: [
        "Mavis 350 shuttles will be used",
        "Standard BWF rules apply",
      ],
    },
    refundPolicy: "Full refund if cancelled 48h before event",
    payoutMethod: "Paid by organizer",
    payoutTimeline: "Within 24 hours of finals",
    supportLinks: { whatsapp: "+919876543210", phone: "+919876543210" },
    schedule: [
      { time: "08:00 AM", activity: "Check-in & Kit Collection" },
      { time: "09:00 AM", activity: "Inauguration & Round 1" },
      { time: "02:00 PM", activity: "Quarter Finals" },
      { time: "05:00 PM", activity: "Finals & Presentation" },
    ],
    prizes: {
      pool: "₹25,000",
      breakdown: [
        { label: "Winner", amount: "₹15,000" },
        { label: "Runner Up", amount: "₹7,000" },
        { label: "Semi-Finalists", amount: "₹1,500" },
      ],
    },
    updates: [
      {
        type: "Announcement",
        time: "2h ago",
        content: "New refreshments partner onboarded!",
        isPinned: true,
      },
    ],
  },
  {
    id: "5",
    name: "BGMI Pro Scrims: Season 4",
    sport: "Esports",
    date: "Feb 14, 2026",
    venue: "Online Tournament",
    fee: "₹200",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
    spotsLeft: 45,
    totalSpots: 100,
    category: ["Squads", "Solos"],
    status: "upcoming",
    organizer: "Esports India Pro",
    distance: "0 km",
    isOnline: true,
    platform: "Mobile (Android/iOS)",
    streamLink: "https://youtube.com/live/bgmi-scrims",
    mode: "online",
    format: "Battle Royale Points",
    startTime: "07:00 PM",
    registrationCloseAt: "2026-02-14T12:00:00Z",
    checkInWindow: { open: "06:00 PM", close: "06:45 PM" },
    rules: {
      critical: [
        "No emulators allowed",
        "Anti-cheat must be enabled",
        "Screen recording mandatory",
      ],
      additional: [
        "Placement points: 15 for 1st",
        "Finish points: 1 per kill",
      ],
    },
    refundPolicy: "No refunds for no-shows",
    payoutMethod: "Platform Secure Payout",
    payoutTimeline: "Within 1 hour of finals",
    supportLinks: { discord: "https://discord.gg/esports-in" },
    schedule: [
      { time: "06:00 PM", activity: "Check-in Window Opens" },
      { time: "06:50 PM", activity: "Lobby Credentials Released" },
      { time: "07:00 PM", activity: "Match 1 - Erangel" },
      { time: "07:45 PM", activity: "Match 2 - Miramar" },
      { time: "08:30 PM", activity: "Match 3 - Sanhok" },
    ],
    prizes: {
      pool: "₹50,000",
      breakdown: [
        { label: "1st Place", amount: "₹25,000" },
        { label: "2nd Place", amount: "₹12,000" },
        { label: "Most Kills", amount: "₹5,000" },
      ],
    },
  },
];

import brandLogo from "@/assets/afb5355d6593cb190dbe30aaf7b6f31f1e3f0291.png";

interface DiscoverViewProps {
  tournaments: Tournament[];
  onSelectTournament: (t: Tournament) => void;
  onNotificationsClick?: () => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({ tournaments, onSelectTournament, onNotificationsClick }) => {
  const [search, setSearch] = useState('');
  const [activeSport, setActiveSport] = useState('All');

  const sports = ['All', 'Badminton', 'Cricket', 'Tennis', 'Esports', 'Basketball', 'Football'];

  const filtered = tournaments.filter(t => 
    (activeSport === 'All' || t.sport === activeSport) &&
    (t.name.toLowerCase().includes(search.toLowerCase()) || t.sport.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="pb-24">
      <header className="px-5 pt-6 pb-4 sticky top-0 bg-[#F8F9FB]/80 backdrop-blur-xl z-30">
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800">
              <img src={brandLogo} alt="2A3 Games" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900 leading-tight uppercase tracking-tighter italic">2A3 Games</h1>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Discover Arena</p>
            </div>
          </div>
          <button className="p-2.5 bg-white rounded-full shadow-sm border border-gray-100 text-gray-600 relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>

        <div className="flex gap-2 mb-5">
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text"
              placeholder="Search tournaments, venues..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm"
            />
          </div>
          <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-600 shadow-sm active:scale-95 transition-transform">
            <SlidersHorizontal size={20} />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5">
          {sports.map((sport) => (
            <button
              key={sport}
              onClick={() => setActiveSport(sport)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeSport === sport 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:border-blue-200'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>
      </header>

      <main className="px-5 mt-4">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-black text-gray-900 text-sm uppercase tracking-widest px-1">Nearby You</h2>
            <button className="text-[10px] font-black text-blue-600 uppercase">View Map</button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-5 px-5 pb-4">
            {tournaments.filter(t => t.distance && parseFloat(t.distance) < 3).map((t) => (
              <div 
                key={`nearby-${t.id}`}
                onClick={() => onSelectTournament(t)}
                className="min-w-[280px] bg-white rounded-[2rem] border border-gray-100 p-4 shadow-sm active:scale-95 transition-transform"
              >
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                    <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 text-sm line-clamp-1">{t.name}</h4>
                    <div className="flex items-center gap-1.5 mt-1">
                      <MapPin size={10} className="text-blue-500" />
                      <span className="text-[10px] font-black text-blue-600">{t.distance}</span>
                      <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                      <span className="text-[10px] font-bold text-gray-400">{t.sport}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h2 className="font-black text-gray-900 text-sm uppercase tracking-widest px-1">All Tournaments</h2>
          <button className="text-[10px] font-black text-blue-600 uppercase">See all</button>
        </div>
        
        {filtered.length > 0 ? (
          filtered.map((t, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={t.id}
            >
              <TournamentCard tournament={t} onClick={onSelectTournament} />
            </motion.div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="text-gray-400" size={24} />
            </div>
            <p className="text-gray-500 font-medium">No tournaments found</p>
            <p className="text-xs text-gray-400 mt-1">Try changing your filters or search query</p>
          </div>
        )}
      </main>
    </div>
  );
};
