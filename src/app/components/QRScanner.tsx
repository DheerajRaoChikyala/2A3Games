import React, { useState, useEffect } from 'react';
import { X, Camera, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QRScannerProps {
  onClose: () => void;
  onScan: (id: string) => void;
}

export const QRScanner: React.FC<QRScannerProps> = ({ onClose, onScan }) => {
  const [scanning, setScanning] = useState(true);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    if (scanning) {
      const timer = setTimeout(() => {
        setScanning(false);
        setResult('REG-129-440');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [scanning]);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      <div className="p-6 flex justify-between items-center text-white">
        <div>
          <h2 className="font-bold text-lg">Check-in Scanner</h2>
          <p className="text-xs text-white/60">Scanning for participant QR...</p>
        </div>
        <button onClick={onClose} className="p-2 bg-white/10 rounded-full">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative">
        {/* Scanner Overlay */}
        <div className="w-64 h-64 border-2 border-white/20 rounded-3xl relative">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-xl"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-xl"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-xl"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-xl"></div>
          
          {scanning && (
            <motion.div 
              className="absolute top-0 left-0 right-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]"
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </div>

        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-10 left-6 right-6 bg-white rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Rahul Sharma</h3>
                  <p className="text-xs text-gray-500">Reg ID: {result}</p>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Category</span>
                  <span className="font-bold text-gray-900">Men's Singles</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Status</span>
                  <span className="font-bold text-green-600">Paid & Approved</span>
                </div>
              </div>
              <button 
                onClick={() => {
                  onScan(result);
                  onClose();
                }}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
              >
                Confirm Check-in <Zap size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-10 text-center">
        <p className="text-white/40 text-xs font-medium">Keep the QR code within the frame to scan</p>
      </div>
    </div>
  );
};
