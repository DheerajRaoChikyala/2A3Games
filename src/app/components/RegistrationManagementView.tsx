import React, { useState } from 'react';
import { ArrowLeft, X, Filter, Search, Check, Trash2, ClipboardList, Info, ShieldCheck, Mail, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

interface RegistrationManagementViewProps {
  onClose: () => void;
}

const INITIAL_REGS = [
  { id: '1', name: 'Aravind Swamy', category: 'MS', date: 'Feb 05', status: 'Pending Approval', phone: '+91 9876543210', fee: '618.32' },
  { id: '2', name: 'Rahul & Priya', category: 'XD', date: 'Feb 05', status: 'Reviewing Proof', phone: '+91 9876543211', fee: '1240.50' },
  { id: '3', name: 'Karthik Raja', category: 'MS', date: 'Feb 04', status: 'Pending Approval', phone: '+91 9876543212', fee: '618.32' },
  { id: '4', name: 'Sonia Gandhi', category: 'WS', date: 'Feb 04', status: 'Pending Approval', phone: '+91 9876543213', fee: '618.32' },
];

export const RegistrationManagementView: React.FC<RegistrationManagementViewProps> = ({ onClose }) => {
  const [regs, setRegs] = useState(INITIAL_REGS);
  const [selectedReg, setSelectedReg] = useState<typeof INITIAL_REGS[0] | null>(null);

  const handleApprove = (id: string) => {
    toast.success('Registration approved');
    setRegs(prev => prev.filter(r => r.id !== id));
    setSelectedReg(null);
  };

  const handleReject = (id: string) => {
    toast.error('Registration rejected');
    setRegs(prev => prev.filter(r => r.id !== id));
    setSelectedReg(null);
  };

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-[100] flex flex-col">
      <header className="px-5 pt-12 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
            <ArrowLeft size={18} />
          </button>
          <h2 className="font-black text-gray-900 text-sm uppercase tracking-wider">Registrations</h2>
        </div>
        <button className="p-2 text-blue-600 bg-blue-50 rounded-xl active:scale-90 transition-transform">
          <Filter size={18} />
        </button>
      </header>

      <div className="p-5 bg-white border-b border-gray-50">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search by name or category..." 
            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-[11px] font-black uppercase tracking-widest focus:bg-white transition-colors outline-none focus:ring-2 focus:ring-blue-100" 
          />
        </div>
      </div>

      <main className="flex-1 overflow-y-auto p-5 pb-10">
        <div className="space-y-4">
          {regs.map((reg) => (
            <button 
              key={reg.id} 
              onClick={() => setSelectedReg(reg)}
              className="w-full bg-white p-5 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all group"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center font-black text-white group-hover:scale-110 transition-transform">
                  {reg.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-black text-gray-900 leading-tight">{reg.name}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{reg.category} • {reg.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-black text-gray-900 mb-1">₹{reg.fee}</p>
                <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${reg.status.includes('Proof') ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                  {reg.status}
                </span>
              </div>
            </button>
          ))}
          
          {regs.length === 0 && (
            <div className="py-24 text-center flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-white rounded-[2rem] border border-gray-100 flex items-center justify-center text-gray-200 shadow-sm">
                <ClipboardList size={40} />
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No pending registrations</p>
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {selectedReg && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-end justify-center p-0">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-md h-[80vh] rounded-t-[3rem] overflow-hidden flex flex-col border-t-4 border-blue-600"
            >
              <div className="p-8 flex-1 overflow-y-auto">
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-900 rounded-[1.5rem] flex items-center justify-center text-white font-black text-2xl italic">
                      {selectedReg.name[0]}
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tighter">{selectedReg.name}</h3>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{selectedReg.phone}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedReg(null)} className="p-3 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 bg-gray-50 rounded-[2rem] border border-gray-100">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Category</p>
                      <p className="text-sm font-black text-gray-900">{selectedReg.category === 'MS' ? "Men's Singles" : "Mixed Doubles"}</p>
                    </div>
                    <div className="p-5 bg-green-50 rounded-[2rem] border border-green-100">
                      <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Entry Fee</p>
                      <p className="text-sm font-black text-green-700 italic">₹{selectedReg.fee}</p>
                    </div>
                  </div>

                  <div className="p-6 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex items-start gap-4">
                    <div className="p-2 bg-white rounded-xl shadow-sm">
                      <ShieldCheck size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-blue-900 uppercase">Skill Eligibility Proof</p>
                      <p className="text-[11px] text-blue-700 mt-1 leading-relaxed font-medium">
                        Participant has provided verification for: <span className="font-black">Advanced Tier</span>. Document authenticity verified by 2A3 Gateway.
                      </p>
                      <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-blue-100">View Document</button>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-900 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5"><Zap size={60} /></div>
                    <h4 className="text-[10px] font-black opacity-50 uppercase tracking-widest mb-4">Financial Audit</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span className="text-gray-500">Gross Paid</span>
                        <span>₹{selectedReg.fee}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-bold">
                        <span className="text-gray-500">Platform Fee (Inc.)</span>
                        <span className="text-blue-400">-₹49.00</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-bold">
                        <span className="text-gray-500">PG + GST (Inc.)</span>
                        <span className="text-blue-400">-₹14.59</span>
                      </div>
                      <div className="pt-3 border-t border-white/5 flex justify-between text-[11px] font-black text-blue-400">
                        <span>Net Settlement</span>
                        <span>₹{(parseFloat(selectedReg.fee) - 63.59).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-white grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleReject(selectedReg.id)}
                  className="bg-white border border-gray-200 text-red-600 font-black py-5 rounded-2xl active:scale-95 transition-transform flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest"
                >
                  <Trash2 size={18} /> Reject
                </button>
                <button 
                  onClick={() => handleApprove(selectedReg.id)}
                  className="bg-blue-600 text-white font-black py-5 rounded-2xl active:scale-95 transition-transform flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest shadow-xl shadow-blue-100"
                >
                  <Check size={18} /> Approve
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
