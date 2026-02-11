import React from 'react';
import { ArrowLeft, Download, Info, TrendingUp, DollarSign, Wallet, ArrowUpRight, ArrowDownLeft, ShieldCheck, ClipboardList, Users, CreditCard } from 'lucide-react';
import { Tournament } from './TournamentCard';
import { motion } from 'motion/react';

interface TournamentFinanceViewProps {
  tournament: Tournament;
  onClose: () => void;
}

export const TournamentFinanceView: React.FC<TournamentFinanceViewProps> = ({ tournament, onClose }) => {
  const internal = tournament.pricingInternal;
  const collectedTotal = internal ? Math.ceil(internal.grossCollection) : 28500;
  const pgFee = internal ? Math.ceil(internal.gatewayFee) : 850;
  const platformFee = internal ? internal.platformFee : 712.5;
  const rewardsLiability = internal ? internal.rewardPool : 15000;
  const netRevenue = internal ? (internal.organizerPayout + internal.venueCost + internal.opsCost) : 25737.5;

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-[100] flex flex-col">
      <header className="px-5 pt-12 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-400">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h2 className="font-black text-gray-900 text-sm uppercase tracking-wider">Event Finance</h2>
            <p className="text-[10px] text-gray-400 font-bold truncate max-w-[150px]">{tournament.name}</p>
          </div>
        </div>
        <button className="p-2 text-blue-600">
          <Download size={18} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-5 pb-20">
        <section className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Registrations</p>
            <p className="text-xl font-black text-gray-900">{tournament.totalSpots - tournament.spotsLeft} / {tournament.totalSpots}</p>
            <div className="mt-2 w-full h-1 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600" 
                style={{ width: `${((tournament.totalSpots - tournament.spotsLeft) / tournament.totalSpots) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Net Earnings</p>
            <p className="text-xl font-black text-blue-600">₹{netRevenue.toLocaleString()}</p>
            <p className="text-[9px] font-black text-green-600 mt-1">Settlement Pending</p>
          </div>
        </section>

        <section className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm mb-6">
          <h4 className="font-black text-gray-900 text-sm uppercase tracking-wider mb-6">Revenue Breakdown</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-xs font-bold text-gray-500">
              <div className="flex items-center gap-2">
                <Users size={14} className="text-blue-600" />
                <span>Gross Collected (Est.)</span>
              </div>
              <span className="text-gray-900">₹{collectedTotal.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between items-center text-xs font-bold text-gray-500">
              <div className="flex items-center gap-2">
                <CreditCard size={14} className="text-orange-600" />
                <span>Processing Fees (PG)</span>
              </div>
              <span className="text-red-600">-₹{pgFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-green-600" />
                <span>Platform Fee (2A3)</span>
              </div>
              <span className="text-red-600">-₹{platformFee.toLocaleString()}</span>
            </div>
            <div className="h-px bg-gray-50 my-2"></div>
            <div className="flex justify-between items-center text-sm font-black text-gray-900 pt-2">
              <span>Net to Organizer</span>
              <span className="text-blue-600">₹{netRevenue.toLocaleString()}</span>
            </div>
          </div>
        </section>

        <section className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm mb-6">
          <h4 className="font-black text-gray-900 text-sm uppercase tracking-wider mb-6">Prize Pool Status</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-xs font-bold text-gray-500">
              <span>Declared Prize Pool</span>
              <span className="text-gray-900">₹{rewardsLiability.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold text-gray-500">
              <span>Prizes Paid Out</span>
              <span className="text-green-600">₹0.00</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold text-gray-500">
              <span>Remaining Liability</span>
              <span className="text-orange-600">₹{rewardsLiability.toLocaleString()}</span>
            </div>
          </div>
          <button className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl mt-6 active:scale-95 transition-transform flex items-center justify-center gap-2">
            <DollarSign size={18} /> Settle Prizes
          </button>
        </section>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <button className="bg-white border border-gray-200 text-xs font-black uppercase text-gray-700 p-4 rounded-2xl active:scale-95 transition-transform">
            Export CSV
          </button>
          <button className="bg-white border border-gray-200 text-xs font-black uppercase text-gray-700 p-4 rounded-2xl active:scale-95 transition-transform">
            Reconcile
          </button>
        </div>

        <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
          <Info size={16} className="text-gray-400 shrink-0 mt-0.5" />
          <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
            Final settlement for this tournament will be initiated once the status is marked as 'Completed' and all brackets are finalized.
          </p>
        </div>
      </main>
    </div>
  );
};
