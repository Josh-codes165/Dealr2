import { useState } from "react";
import {
  ArrowLeft,
  Wallet,
  Info,
  CreditCard,
  Zap,
  MessageSquarePlus,
} from "lucide-react";

const TIERS = [
  { credits: 50, price: 220 },
  { credits: 110, price: 500 },
  { credits: 300, price: 850 },
];

export default function BuyCreditsPage() {
  const currentBalance = 0;
  const [selectedTier, setSelectedTier] = useState(0); // index into TIERS

  const selected = TIERS[selectedTier];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
     
      {/* Main content */}
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Back link */}
        <button className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to account
        </button>

        {/* Header */}
        <div className="flex items-start gap-1 mb-1">
          <h1 className="text-4xl font-bold">Buy credits</h1>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5" />
        </div>
        <p className="text-white/50 mb-6">
          Top up with card or bank transfer via Korapay
        </p>

        {/* Current balance */}
        <div className="flex items-center gap-3 bg-emerald-950/30 border border-emerald-400/20 rounded-2xl px-6 py-4 mb-4">
          <Wallet className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <p className="text-sm text-white/50">Current balance</p>
            <p className="text-2xl font-bold text-emerald-400">
              {currentBalance} credits
            </p>
          </div>
        </div>

        {/* Info banner */}
        <div className="flex items-center gap-2.5 bg-sky-950/30 border border-sky-400/20 rounded-2xl px-5 py-3.5 mb-6">
          <Info className="w-4 h-4 text-sky-400 shrink-0" />
          <p className="text-sm text-sky-300">
            Pick a tier, pay securely with Korapay, and your credits land automatically.
          </p>
        </div>

        {/* Tier selection card */}
        <div className="bg-[#141414] border border-white/10 rounded-[20px] p-6">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-4 h-4 text-white/70" />
            <h2 className="font-semibold">Choose a tier</h2>
          </div>

          <div className="flex flex-col gap-3 mb-6">
            {TIERS.map((tier, i) => {
              const isSelected = i === selectedTier;
              return (
                <button
                  key={tier.credits}
                  onClick={() => setSelectedTier(i)}
                  className={`flex items-center justify-between px-5 py-4 rounded-2xl border text-left transition-colors ${
                    isSelected
                      ? "border-emerald-400 bg-emerald-950/30"
                      : "border-white/10 bg-[#1a1a1a] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Zap
                      className={`w-4 h-4 ${
                        isSelected ? "text-emerald-400" : "text-white/50"
                      }`}
                    />
                    <span className="font-semibold text-sm">
                      {tier.credits} credits
                    </span>
                  </div>
                  <span
                    className={`font-semibold text-sm ${
                      isSelected ? "text-emerald-400" : "text-white/60"
                    }`}
                  >
                    ₦{tier.price.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Pay button */}
          <button className="w-full flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-black font-semibold rounded-xl py-4 transition-colors">
            <CreditCard className="w-4 h-4" />
            Pay ₦{selected.price.toLocaleString()}
          </button>
        </div>
      </div>

      {/* Floating action button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full border border-emerald-400/40 bg-[#0a0a0a] flex items-center justify-center hover:bg-emerald-400/10 transition-colors">
        <MessageSquarePlus className="w-5 h-5 text-emerald-400" />
      </button>
    </div>
  );
}