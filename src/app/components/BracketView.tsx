import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Trophy, Search } from 'lucide-react';

interface MatchProps {
  player1: string;
  player2: string;
  score1?: number;
  score2?: number;
  winner?: 1 | 2;
  status: 'upcoming' | 'live' | 'completed';
  isPlayerMatch?: boolean;
}

const Match: React.FC<MatchProps> = ({ player1, player2, score1, score2, winner, status, isPlayerMatch }) => (
  <div className={`w-48 bg-white border ${isPlayerMatch ? 'border-blue-600 ring-1 ring-blue-600 shadow-blue-50' : 'border-gray-100'} rounded-xl shadow-sm overflow-hidden mb-4 relative`}>
    {isPlayerMatch && (
      <div className="absolute top-0 right-0 p-1">
        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
      </div>
    )}
    <div className={`flex justify-between items-center p-2.5 px-3 ${winner === 1 ? 'bg-blue-50/50' : ''}`}>
      <span className={`text-[11px] font-bold ${winner === 1 ? 'text-blue-700' : 'text-gray-900'} truncate mr-2`}>
        {player1}
      </span>
      <span className={`text-[11px] font-black ${winner === 1 ? 'text-blue-600' : 'text-gray-400'}`}>{score1 ?? '-'}</span>
    </div>
    <div className="h-px bg-gray-50"></div>
    <div className={`flex justify-between items-center p-2.5 px-3 ${winner === 2 ? 'bg-blue-50/50' : ''}`}>
      <span className={`text-[11px] font-bold ${winner === 2 ? 'text-blue-700' : 'text-gray-900'} truncate mr-2`}>
        {player2}
      </span>
      <span className={`text-[11px] font-black ${winner === 2 ? 'text-blue-600' : 'text-gray-400'}`}>{score2 ?? '-'}</span>
    </div>
    {status === 'live' && (
      <div className="bg-red-500 text-white text-[8px] font-black uppercase text-center py-0.5 tracking-[0.2em]">
        Live
      </div>
    )}
  </div>
);

export const BracketView: React.FC = () => {
  const [category, setCategory] = useState("Men's Singles");
  
  return (
    <div className="flex flex-col h-full">
      {/* Category Selector */}
      <div className="flex items-center justify-between mb-6">
        <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm text-xs font-black text-gray-900 uppercase tracking-widest active:scale-95 transition-transform">
          {category} <ChevronDown size={14} className="text-gray-400" />
        </button>
        <button className="p-2.5 bg-white rounded-xl border border-gray-100 text-gray-400"><Search size={16} /></button>
      </div>

      <div className="overflow-x-auto no-scrollbar -mx-5 px-5 py-4">
        <div className="flex gap-10 min-w-max">
          {/* Round 1 (Hidden in mobile view usually, but here for demo) */}
          <div className="flex flex-col justify-around">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Round of 16</p>
            <Match player1="R. Sharma" player2="A. Kumar" score1={21} score2={18} winner={1} status="completed" isPlayerMatch />
            <Match player1="S. Singh" player2="M. Verma" score1={15} score2={21} winner={2} status="completed" />
            <Match player1="V. Kohli" player2="R. Pant" score1={21} score2={12} winner={1} status="completed" />
            <Match player1="K. Rahul" player2="M. Shami" score1={19} score2={21} winner={2} status="completed" />
          </div>

          {/* Quarter Finals */}
          <div className="flex flex-col justify-around">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Quarter Finals</p>
            <Match player1="R. Sharma" player2="M. Verma" status="live" isPlayerMatch />
            <Match player1="V. Kohli" player2="M. Shami" status="upcoming" />
          </div>

          {/* Semi Finals */}
          <div className="flex flex-col justify-around">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Semi Finals</p>
            <div className="w-48 h-12 border-2 border-dashed border-gray-100 rounded-xl flex items-center justify-center text-[10px] font-bold text-gray-300 mb-4">
              TBD vs TBD
            </div>
            <div className="w-48 h-12 border-2 border-dashed border-gray-100 rounded-xl flex items-center justify-center text-[10px] font-bold text-gray-300 mb-4">
              TBD vs TBD
            </div>
          </div>

          {/* Finals */}
          <div className="flex flex-col justify-center">
            <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest mb-6">Grand Finals</p>
            <div className="relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-2xl animate-bounce">🏆</div>
              <Match player1="TBD" player2="TBD" status="upcoming" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center gap-3">
        <Trophy size={18} className="text-blue-600 shrink-0" />
        <p className="text-[10px] text-blue-800 font-medium leading-relaxed">
          Your path is highlighted in blue. You are currently playing in the Quarter Finals.
        </p>
      </div>
    </div>
  );
};
