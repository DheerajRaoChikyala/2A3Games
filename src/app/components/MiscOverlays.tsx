import React from 'react';
import { ArrowLeft, X, Bell, HelpCircle, MessageSquare, Phone, Mail, CreditCard, Banknote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface MiscOverlaysProps {
  type: 'notifications' | 'support' | 'payout-settings';
  onClose: () => void;
}

export const MiscOverlays: React.FC<MiscOverlaysProps> = ({ type, onClose }) => {
  const getTitle = () => {
    if (type === 'notifications') return 'Notifications';
    if (type === 'support') return 'Help & Support';
    return 'Payout Settings';
  };

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col">
      <header className="px-5 pt-12 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-400">
            <ArrowLeft size={18} />
          </button>
          <h2 className="font-black text-gray-900 text-sm uppercase tracking-wider">{getTitle()}</h2>
        </div>
        <button onClick={onClose} className="p-2 text-gray-400">
          <X size={20} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto p-5">
        {type === 'notifications' && (
          <div className="space-y-4">
            {[
              { title: 'New Registration', time: '5 mins ago', content: 'Aravind Swamy registered for Summer Open 2026.', icon: Bell, color: 'text-blue-600', bg: 'bg-blue-50' },
              { title: 'Payment Successful', time: '2 hours ago', content: 'You successfully registered for Weekend Smash Series.', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
              { title: 'Schedule Update', time: 'Yesterday', content: 'Your match timing has been updated to 2:30 PM.', icon: MessageSquare, color: 'text-orange-600', bg: 'bg-orange-50' }
            ].map((n, i) => (
              <div key={i} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex gap-4">
                <div className={`p-3 rounded-2xl ${n.bg} ${n.color} h-fit`}>
                  <n.icon size={18} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-black text-gray-900">{n.title}</h4>
                    <span className="text-[10px] text-gray-400 font-bold">{n.time}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{n.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {type === 'support' && (
          <div className="space-y-6">
            <div className="bg-blue-600 rounded-3xl p-6 text-white text-center">
              <h3 className="text-lg font-black mb-1">How can we help?</h3>
              <p className="text-xs text-blue-100 opacity-80">Our team usually responds within 2 hours</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-transform">
                <div className="p-3 bg-gray-50 rounded-2xl text-blue-600"><MessageSquare size={24} /></div>
                <span className="text-xs font-black text-gray-900">Chat with us</span>
              </button>
              <button className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-transform">
                <div className="p-3 bg-gray-50 rounded-2xl text-green-600"><Phone size={24} /></div>
                <span className="text-xs font-black text-gray-900">Call Support</span>
              </button>
            </div>

            <section className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="p-4 border-b border-gray-50"><h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Common Questions</h4></div>
              <div className="divide-y divide-gray-50">
                {['Refund & Cancellation Policy', 'Tournament Registration Issues', 'How to use QR Scanner?', 'Payout Withdrawal Timelines'].map((q, i) => (
                  <button key={i} className="w-full text-left p-4 text-xs font-bold text-gray-700 flex justify-between items-center active:bg-gray-50 transition-colors">
                    {q} <HelpCircle size={14} className="text-gray-300" />
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {type === 'payout-settings' && (
          <div className="space-y-6">
            <div className="bg-green-50 rounded-3xl p-6 border border-green-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center text-white"><Banknote size={24} /></div>
              <div>
                <p className="text-[10px] font-black text-green-700 uppercase tracking-widest opacity-60">Pending Balance</p>
                <p className="text-2xl font-black text-green-600">₹14,250.00</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Withdrawal Methods</h4>
              <div className="p-4 bg-white border-2 border-blue-600 rounded-3xl flex items-center justify-between shadow-sm shadow-blue-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-black">UPI</div>
                  <div>
                    <p className="text-sm font-black text-gray-900">rahul@okaxis</p>
                    <p className="text-[10px] text-green-600 font-bold uppercase">Primary Method</p>
                  </div>
                </div>
                <div className="p-1 bg-blue-600 rounded-full text-white"><ShieldCheck size={14} /></div>
              </div>

              <button className="w-full p-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex items-center justify-center gap-2 text-xs font-bold text-gray-500">
                <CreditCard size={18} /> Link Bank Account
              </button>
            </div>

            <div className="p-4 bg-gray-50 rounded-2xl flex items-start gap-3">
              <HelpCircle size={16} className="text-gray-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                Payouts are processed every Monday for tournaments completed in the previous week. TDS of 1% will be deducted as per government norms.
              </p>
            </div>
          </div>
        )}
      </main>

      {type === 'payout-settings' && (
        <footer className="p-5 border-t border-gray-100 bg-white">
          <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl active:scale-95 transition-transform">Withdraw Funds</button>
        </footer>
      )}
    </div>
  );
};
