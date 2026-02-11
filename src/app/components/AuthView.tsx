import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Smartphone, CheckCircle2, ChevronLeft, Trophy, MapPin, Activity } from 'lucide-react';
import { toast } from 'sonner';

import brandLogo from "@/assets/afb5355d6593cb190dbe30aaf7b6f31f1e3f0291.png";

interface AuthViewProps {
  onLogin: (role: 'player' | 'organizer') => void;
}

type AuthMode = 'selection' | 'login' | 'signup' | 'otp' | 'details';

export const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<AuthMode>('selection');
  const [role, setRole] = useState<'player' | 'organizer'>('player');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  
  // Signup Details
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    experience: 'Intermediate'
  });

  const handleRoleSelection = (selectedRole: 'player' | 'organizer') => {
    setRole(selectedRole);
    setMode('login');
  };

  const handleSendOtp = (isSignup: boolean = false) => {
    if (phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }
    setLoading(true);
    setIsNewUser(isSignup);
    // Mock API call
    setTimeout(() => {
      setLoading(false);
      setMode('otp');
      toast.success('OTP sent to your phone');
    }, 1200);
  };

  const handleVerifyOtp = () => {
    if (otp.join('').length < 4) {
      toast.error('Please enter the 4-digit code');
      return;
    }
    setLoading(true);
    // Mock API call
    setTimeout(() => {
      setLoading(false);
      if (isNewUser) {
        setMode('details');
      } else {
        onLogin(role);
        toast.success(`Welcome back, ${role === 'player' ? 'Champion' : 'Partner'}!`);
      }
    }, 1200);
  };

  const handleCompleteSignup = () => {
    if (!formData.name.trim() || !formData.city.trim()) {
      toast.error('Please fill in all details');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin(role);
      toast.success('Account created successfully!');
    }, 1500);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const renderSelection = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col h-full p-8 pt-20"
    >
      <div className="mb-12">
        <div className="w-20 h-20 bg-gray-900 rounded-[2rem] flex items-center justify-center text-white mb-6 shadow-xl shadow-gray-200 overflow-hidden border border-gray-800">
          <img src={brandLogo} alt="2A3 Games" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-black text-gray-900 leading-tight uppercase italic tracking-tighter">2A3 Games</h1>
        <p className="text-gray-500 mt-3 font-medium leading-relaxed">Choose your journey to get started with India's premier sports platform.</p>
      </div>

      <div className="space-y-4">
        <button 
          onClick={() => handleRoleSelection('player')}
          className="w-full bg-white p-6 rounded-[2.5rem] border-2 border-transparent hover:border-blue-600 shadow-sm flex items-center gap-5 transition-all active:scale-[0.98]"
        >
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
            <User size={28} />
          </div>
          <div className="text-left">
            <h3 className="font-black text-gray-900 text-lg">I'm a Player</h3>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-0.5">Find & Win Tournaments</p>
          </div>
          <ArrowRight className="ml-auto text-gray-300" size={20} />
        </button>

        <button 
          onClick={() => handleRoleSelection('organizer')}
          className="w-full bg-white p-6 rounded-[2.5rem] border-2 border-transparent hover:border-blue-600 shadow-sm flex items-center gap-5 transition-all active:scale-[0.98]"
        >
          <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center shrink-0">
            <ShieldCheck size={28} />
          </div>
          <div className="text-left">
            <h3 className="font-black text-gray-900 text-lg">I'm an Organizer</h3>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-0.5">Host & Manage Events</p>
          </div>
          <ArrowRight className="ml-auto text-gray-300" size={20} />
        </button>
      </div>

      <p className="mt-auto text-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] pt-10">
        Trusted by 10,000+ athletes
      </p>
    </motion.div>
  );

  const renderLoginOrSignup = (isSignup: boolean) => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full p-8 pt-12"
    >
      <button onClick={() => setMode('selection')} className="p-2 bg-gray-50 w-fit rounded-full text-gray-400 mb-8 active:scale-90 transition-transform">
        <ChevronLeft size={20} />
      </button>

      <div className="mb-10">
        <h2 className="text-2xl font-black text-gray-900">{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
        <p className="text-gray-500 mt-2 font-medium">{isSignup ? 'Join the community of champions.' : 'Sign in to your tournament profile.'}</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Mobile Number</label>
          <div className="relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-gray-100 pr-3">
              <span className="text-sm font-black text-gray-900">+91</span>
            </div>
            <input 
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="00000 00000"
              className="w-full bg-white border border-gray-100 rounded-[2rem] py-5 pl-20 pr-6 text-sm font-black text-gray-900 placeholder:text-gray-300 focus:ring-2 focus:ring-blue-100 outline-none shadow-sm"
            />
          </div>
        </div>

        <button 
          onClick={() => handleSendOtp(isSignup)}
          disabled={loading}
          className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-blue-100 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {loading ? (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : (
            <>
              {isSignup ? 'Register Now' : 'Send Verification Code'}
              <ArrowRight size={18} />
            </>
          )}
        </button>

        <div className="text-center">
          <button 
            onClick={() => setMode(isSignup ? 'login' : 'signup')}
            className="text-[10px] font-black text-blue-600 uppercase tracking-widest"
          >
            {isSignup ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </button>
        </div>
      </div>

      <div className="mt-auto p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
          <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderOtp = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full p-8 pt-12"
    >
      <button onClick={() => setMode(isNewUser ? 'signup' : 'login')} className="p-2 bg-gray-50 w-fit rounded-full text-gray-400 mb-8 active:scale-90 transition-transform">
        <ChevronLeft size={20} />
      </button>

      <div className="mb-10">
        <h2 className="text-2xl font-black text-gray-900">Verify Code</h2>
        <p className="text-gray-500 mt-2 font-medium">Sent to +91 {phone}</p>
      </div>

      <div className="space-y-8">
        <div className="flex justify-between gap-4">
          {otp.map((digit, idx) => (
            <input 
              key={idx}
              id={`otp-${idx}`}
              type="tel"
              value={digit}
              onChange={(e) => handleOtpChange(idx, e.target.value)}
              className="w-full h-16 bg-white border border-gray-100 rounded-2xl text-center text-xl font-black text-gray-900 focus:ring-2 focus:ring-blue-100 outline-none shadow-sm"
              maxLength={1}
            />
          ))}
        </div>

        <div className="text-center">
          <p className="text-xs font-bold text-gray-400">Didn't receive code?</p>
          <button className="text-xs font-black text-blue-600 mt-1 uppercase tracking-widest">Resend OTP</button>
        </div>

        <button 
          onClick={handleVerifyOtp}
          disabled={loading}
          className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-blue-100 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {loading ? (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : (
            'Verify & Continue'
          )}
        </button>
      </div>
    </motion.div>
  );

  const renderDetails = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full p-8 pt-12"
    >
      <div className="mb-10">
        <h2 className="text-2xl font-black text-gray-900">One last step</h2>
        <p className="text-gray-500 mt-2 font-medium">Tell us a bit about yourself.</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
          <div className="relative">
            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="John Doe"
              className="w-full bg-white border border-gray-100 rounded-[2rem] py-5 pl-14 pr-6 text-sm font-black text-gray-900 placeholder:text-gray-300 focus:ring-2 focus:ring-blue-100 outline-none shadow-sm"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">City</label>
          <div className="relative">
            <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
              placeholder="Bangalore, India"
              className="w-full bg-white border border-gray-100 rounded-[2rem] py-5 pl-14 pr-6 text-sm font-black text-gray-900 placeholder:text-gray-300 focus:ring-2 focus:ring-blue-100 outline-none shadow-sm"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Experience Level</label>
          <div className="grid grid-cols-3 gap-3">
            {['Beginner', 'Intermediate', 'Pro'].map((level) => (
              <button
                key={level}
                onClick={() => setFormData({...formData, experience: level})}
                className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                  formData.experience === level 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' 
                  : 'bg-white border-gray-100 text-gray-400'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={handleCompleteSignup}
          disabled={loading}
          className="w-full bg-gray-900 text-white font-black py-5 rounded-[2rem] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
        >
          {loading ? (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            />
          ) : (
            'Complete Profile'
          )}
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="fixed inset-0 bg-[#F8F9FB] z-[200] overflow-y-auto no-scrollbar">
      <AnimatePresence mode="wait">
        {mode === 'selection' && renderSelection()}
        {(mode === 'login' || mode === 'signup') && renderLoginOrSignup(mode === 'signup')}
        {mode === 'otp' && renderOtp()}
        {mode === 'details' && renderDetails()}
      </AnimatePresence>
    </div>
  );
};
