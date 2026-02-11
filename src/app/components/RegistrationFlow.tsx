import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ChevronRight,
  CreditCard,
  ShieldCheck,
  User,
  Mail,
  Phone,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Lock,
  Smartphone,
  Heart,
  AlertCircle,
} from "lucide-react";
import { Tournament } from "./TournamentCard";
import { toast } from "sonner";

interface RegistrationFlowProps {
  tournament: Tournament;
  onClose: () => void;
  onComplete: () => void;
}

type Step = "info" | "eligibility" | "payment" | "confirmation";

export const RegistrationFlow: React.FC<
  RegistrationFlowProps
> = ({ tournament, onClose, onComplete }) => {
  const [step, setStep] = useState<Step>("info");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    category: tournament.category[0],
    healthDeclaration: false,
    experience: "Intermediate",
    tshirtSize: "M",
    gameId: "",
    ign: "",
    platform: tournament.platform || "Mobile",
    role: "All-Rounder", // Added for Cricket
  });

  const handleNext = () => {
    if (step === "info") {
      if (
        tournament.sport === "Esports" &&
        (!formData.gameId || !formData.ign)
      ) {
        toast.error("Please enter your Game ID and IGN");
        return;
      }
      setStep("eligibility");
    } else if (step === "eligibility") {
      if (!formData.healthDeclaration) {
        toast.error("Please accept the health declaration");
        return;
      }
      setStep("payment");
    }
  };

  const handlePayment = () => {
    setLoading(true);
    // Mock Stripe/Razorpay Flow
    setTimeout(() => {
      setLoading(false);
      setStep("confirmation");
      toast.success("Payment Received!");
    }, 2000);
  };

  const renderInfo = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
        <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">
          Active Tournament
        </h4>
        <h3 className="text-lg font-black text-gray-900">
          {tournament.name}
        </h3>
        <p className="text-[10px] text-blue-500 font-bold uppercase mt-1">
          {tournament.date} • {tournament.sport}
        </p>
      </div>

      <div className="space-y-4">
        {tournament.sport === "Cricket" && (
          <label className="block">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
              Player Role
            </span>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {["Batsman", "Bowler", "All-Rounder", "Wicket Keeper"].map((role) => (
                <button
                  key={role}
                  onClick={() =>
                    setFormData({ ...formData, role: role })
                  }
                  className={`py-4 rounded-2xl text-xs font-black border transition-all ${
                    formData.role === role
                      ? "bg-blue-600 border-blue-600 text-white shadow-lg"
                      : "bg-white border-gray-100 text-gray-500"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </label>
        )}

        <label className="block">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
            Select Category
          </span>
          <div className="grid grid-cols-2 gap-3 mt-2">
            {tournament.category.map((cat) => (
              <button
                key={cat}
                onClick={() =>
                  setFormData({ ...formData, category: cat })
                }
                className={`py-4 rounded-2xl text-xs font-black border transition-all ${
                  formData.category === cat
                    ? "bg-blue-600 border-blue-600 text-white shadow-lg"
                    : "bg-white border-gray-100 text-gray-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="space-y-2">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
              T-Shirt Size
            </span>
            <select
              value={formData.tshirtSize}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  tshirtSize: e.target.value,
                })
              }
              className="w-full bg-white border border-gray-100 rounded-2xl py-4 px-4 text-xs font-black outline-none appearance-none"
            >
              {["S", "M", "L", "XL", "XXL"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
              Skill Level
            </span>
            <select
              value={formData.experience}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  experience: e.target.value,
                })
              }
              className="w-full bg-white border border-gray-100 rounded-2xl py-4 px-4 text-xs font-black outline-none appearance-none"
            >
              {["Beginner", "Intermediate", "Pro"].map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {tournament.sport === "Esports" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 p-5 bg-gray-50 rounded-[2rem] border border-gray-100"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Smartphone size={16} />
            </div>
            <h5 className="font-black text-gray-900 text-xs uppercase tracking-widest">
              Game Credentials
            </h5>
          </div>

          <div className="space-y-4">
            <label className="block space-y-2">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
                In-Game Name (IGN)
              </span>
              <input
                type="text"
                value={formData.ign}
                onChange={(e) =>
                  setFormData({ ...formData, ign: e.target.value })
                }
                placeholder="e.g. Mortal_OP"
                className="w-full bg-white border border-gray-100 rounded-2xl py-4 px-6 text-xs font-black outline-none focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
                Character ID / UID
              </span>
              <input
                type="text"
                value={formData.gameId}
                onChange={(e) =>
                  setFormData({ ...formData, gameId: e.target.value })
                }
                placeholder="e.g. 5123456789"
                className="w-full bg-white border border-gray-100 rounded-2xl py-4 px-6 text-xs font-black outline-none focus:ring-2 focus:ring-blue-100"
              />
            </label>
          </div>
        </motion.div>
      )}

      <button
        onClick={handleNext}
        className="w-full bg-gray-900 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-2 active:scale-95 transition-transform"
      >
        Continue to Eligibility <ArrowRight size={18} />
      </button>
    </motion.div>
  );

  const renderEligibility = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="bg-orange-50 p-6 rounded-[2rem] border border-orange-100 flex gap-4">
        <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h4 className="font-black text-gray-900 text-sm">
            Eligibility Verification
          </h4>
          <p className="text-[10px] text-gray-500 font-medium leading-relaxed mt-1">
            This tournament is restricted to players aged 18-35.
            By proceeding, you confirm your eligibility.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {tournament.rules.critical.map((rule, i) => (
          <button
            key={i}
            onClick={() =>
              setFormData({
                ...formData,
                healthDeclaration: !formData.healthDeclaration,
              })
            }
            className={`w-full p-5 rounded-[2rem] border-2 flex items-start gap-4 transition-all ${
              formData.healthDeclaration
                ? "border-blue-600 bg-blue-50/50"
                : "border-gray-100 bg-white"
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                formData.healthDeclaration
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-gray-200"
              }`}
            >
              {formData.healthDeclaration && <CheckCircle2 size={14} />}
            </div>
            <div className="text-left">
              <h5 className="font-black text-gray-900 text-[10px] uppercase tracking-widest">
                Acknowledge Rule #{i + 1}
              </h5>
              <p className="text-[10px] text-gray-500 font-medium leading-relaxed mt-1">
                {rule}
              </p>
            </div>
          </button>
        ))}

        <div className="p-5 bg-gray-50 rounded-[2rem] border border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <AlertCircle size={16} className="text-gray-400" />
            <h5 className="font-black text-gray-900 text-xs uppercase tracking-widest">
              Waiver & Terms
            </h5>
          </div>
          <p className="text-[9px] text-gray-400 font-medium leading-relaxed">
            {tournament.refundPolicy}. By registering, you waive the
            organizer's liability for on-field injuries or digital losses.
          </p>
        </div>
      </div>

      <button
        onClick={handleNext}
        className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-2 active:scale-95 transition-transform"
      >
        Proceed to Payment <CreditCard size={18} />
      </button>
    </motion.div>
  );

  const [selectedMethod, setSelectedMethod] = useState("UPI");

  const renderPayment = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
          Payment Summary
        </h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">
              Registration Fee ({formData.category})
            </span>
            <span className="text-xs font-black text-gray-900">
              {tournament.fee}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-gray-500">
              Platform Convenience Fee
            </span>
            <span className="text-xs font-black text-gray-900">
              ₹49
            </span>
          </div>
          <div className="pt-3 border-t border-gray-50 flex justify-between items-center">
            <span className="text-sm font-black text-gray-900 uppercase">
              Total Payable
            </span>
            <span className="text-lg font-black text-blue-600">
              ₹
              {parseInt(tournament.fee.replace(/\D/g, "")) + 49}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">
          Secure Payment Options
        </p>
        <div className="grid grid-cols-3 gap-3">
          {["UPI", "Card", "Wallet"].map((method) => (
            <button
              key={method}
              onClick={() => setSelectedMethod(method)}
              className={`py-4 border rounded-2xl flex flex-col items-center gap-2 active:scale-95 transition-all ${
                selectedMethod === method
                  ? "bg-blue-50 border-blue-600"
                  : "bg-white border-gray-100"
              }`}
            >
              <Smartphone
                size={20}
                className={
                  selectedMethod === method
                    ? "text-blue-600"
                    : "text-blue-500"
                }
              />
              <span className="text-[10px] font-black text-gray-900 uppercase">
                {method}
              </span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-2 active:scale-95 transition-transform disabled:opacity-50"
      >
        {loading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear",
            }}
            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
          />
        ) : (
          `Pay via ${selectedMethod} • ₹${
            parseInt(tournament.fee.replace(/\D/g, "")) + 49
          }`
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-gray-400">
        <Lock size={12} />
        <span className="text-[9px] font-bold uppercase tracking-widest">
          256-bit SSL Encrypted
        </span>
      </div>
    </motion.div>
  );

  const renderConfirmation = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center py-6"
    >
      <div className="w-24 h-24 bg-green-500 rounded-[2.5rem] flex items-center justify-center text-white mb-8 shadow-xl shadow-green-100">
        <CheckCircle2 size={48} />
      </div>
      <h2 className="text-2xl font-black text-gray-900">
        Registration Confirmed!
      </h2>
      <p className="text-gray-500 mt-2 font-medium px-8 leading-relaxed">
        You're all set for the {tournament.name}. Your digital
        pass has been generated.
      </p>

      <div className="w-full mt-10 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
        <div className="flex justify-between items-start mb-6 pt-2">
          <div className="text-left">
            <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
              Digital Pass
            </h5>
            <p className="text-lg font-black text-gray-900">
              #TRN-
              {Math.random()
                .toString(36)
                .substr(2, 6)
                .toUpperCase()}
            </p>
          </div>
          <Smartphone className="text-gray-300" size={24} />
        </div>

        <div className="w-48 h-48 bg-gray-50 rounded-2xl mx-auto mb-6 flex items-center justify-center border-2 border-dashed border-gray-200">
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <Smartphone
              size={80}
              className="text-gray-900 opacity-20"
            />
            <p className="text-[8px] font-black uppercase text-center mt-2">
              Scan on Entry
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-gray-50 pt-6">
          <div className="text-left">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
              Player
            </span>
            <p className="text-xs font-black text-gray-900">
              Rahul Sharma
            </p>
          </div>
          <div className="text-right">
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
              Category
            </span>
            <p className="text-xs font-black text-gray-900">
              {formData.category}
            </p>
          </div>
        </div>

        {tournament.sport === "Esports" && (
          <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <div className="text-left">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                IGN
              </span>
              <p className="text-xs font-black text-blue-600">
                {formData.ign}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                Game ID
              </span>
              <p className="text-xs font-black text-gray-900">
                {formData.gameId}
              </p>
            </div>
          </div>
        )}

        {tournament.sport === "Cricket" && (
          <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <div className="text-left">
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                Role
              </span>
              <p className="text-xs font-black text-blue-600">
                {formData.role}
              </p>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={onComplete}
        className="w-full mt-10 bg-gray-900 text-white font-black py-5 rounded-[2rem] active:scale-95 transition-transform"
      >
        Go to My Tournaments
      </button>
    </motion.div>
  );

  return (
    <div className="fixed inset-0 bg-white z-[250] flex flex-col">
      <header className="px-5 pt-12 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="p-2 bg-gray-50 rounded-full text-gray-400 active:scale-90 transition-transform"
          >
            <X size={20} />
          </button>
          <h1 className="text-xl font-black text-gray-900">
            Registration
          </h1>
        </div>
        <div className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">
          Step{" "}
          {step === "info"
            ? 1
            : step === "eligibility"
              ? 2
              : step === "payment"
                ? 3
                : 4}
          /4
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-10 no-scrollbar">
        <AnimatePresence mode="wait">
          {step === "info" && renderInfo()}
          {step === "eligibility" && renderEligibility()}
          {step === "payment" && renderPayment()}
          {step === "confirmation" && renderConfirmation()}
        </AnimatePresence>
      </div>
    </div>
  );
};