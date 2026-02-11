import React from 'react';
import { MapPin, Calendar, Users, Trophy, Smartphone } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface Tournament {
  id: string;
  name: string;
  sport: string;
  date: string;
  venue: string;
  fee: string;
  image: string;
  spotsLeft: number;
  totalSpots: number;
  category: string[];
  status: "upcoming" | "ongoing" | "completed";
  organizer: string;
  distance?: string;
  isOnline?: boolean;
  platform?: string;
  streamLink?: string;
  // New single source of truth fields
  mode: "offline" | "online";
  format: string;
  startTime: string;
  registrationCloseAt: string;
  checkInWindow: { open: string; close: string };
  rules: { critical: string[]; additional: string[] };
  refundPolicy: string;
  payoutMethod: string;
  payoutTimeline: string;
  supportLinks: { discord?: string; whatsapp?: string; phone?: string };
  schedule: { time: string; activity: string }[];
  prizes: { pool: string; breakdown: { label: string; amount: string }[] };
  // New Calculator Fields
  cashingRangeLabel?: string;
  winningsChart?: { label: string; amount: string; count?: number }[];
  participantUnit?: "players" | "teams";
  teamSize?: number;
  pricingInternal?: {
    venueCost: number;
    opsCost: number;
    rewardPool: number;
    organizerPayout: number;
    boostCost: number;
    platformFee: number;
    gatewayFee: number;
    totalRequired: number;
    grossCollection: number;
    entryFeePerParticipant: number;
  };
  registered?: boolean;
  isFull?: boolean;
  approvalRequired?: boolean;
  updates?: {
    type: string;
    time: string;
    content: string;
    isPinned?: boolean;
  }[];
}

interface TournamentCardProps {
  tournament: Tournament;
  onClick: (t: Tournament) => void;
}

export const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, onClick }) => {
  return (
    <div 
      onClick={() => onClick(tournament)}
      className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 mb-4 active:scale-[0.98] transition-transform cursor-pointer relative"
    >
      <div className="relative h-44">
        <ImageWithFallback
          src={tournament.image}
          alt={tournament.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[10px] font-black text-blue-700 shadow-sm border border-white/20 uppercase tracking-widest">
          {tournament.fee === 'Free' ? 'FREE' : tournament.fee}
        </div>
        {tournament.distance && !tournament.isOnline && (
          <div className="absolute top-3 left-3 bg-gray-900/80 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[9px] font-black text-white shadow-sm border border-white/10 flex items-center gap-1.5">
            <MapPin size={10} className="text-blue-400" />
            {tournament.distance}
          </div>
        )}
        {tournament.isOnline && (
          <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[9px] font-black text-white shadow-sm border border-white/10 flex items-center gap-1.5">
            <Smartphone size={10} className="text-white" />
            ONLINE
          </div>
        )}
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {tournament.category.map((cat, idx) => (
            <span key={idx} className="bg-white/20 backdrop-blur-md text-white text-[9px] px-2.5 py-1 rounded-xl font-black uppercase tracking-widest border border-white/10">
              {cat}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-black text-gray-900 text-lg leading-tight mb-1">{tournament.name}</h3>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.1em]">{tournament.sport}</span>
              <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.1em]">{tournament.organizer}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-50">
          <div className="flex items-center text-gray-500 text-[11px] font-bold">
            <Calendar size={14} className="mr-2 text-blue-500" />
            <span>{tournament.date}</span>
          </div>
          <div className="flex items-center text-gray-500 text-[11px] font-bold">
            <Users size={14} className="mr-2 text-blue-500" />
            <span>{tournament.spotsLeft} left</span>
          </div>
        </div>
      </div>
    </div>
  );
};
