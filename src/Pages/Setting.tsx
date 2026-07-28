import { useState } from "react";
import {
  ArrowLeft,
  LogOut,
  User,
  Wallet,
  Search,
  KeyRound,
  Eye,
  EyeOff,
  ChevronDown,
  MessageSquarePlus,
} from "lucide-react";
import { useNavigate } from "react-router";


export default function SettingPage() {
  const credits = 0; // wire this up to real state later
  const isLowCredits = credits < 10; // adjust threshold as needed

  const [showCurrent, setShowCurrent] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate()

  const handleNaigate = () => {
    navigate(-1)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-white/5">
        <div className="flex items-center gap-1">
          <span className="text-xl font-bold">Dealr</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mb-3" />
        </div>

        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
          <Search className="w-4 h-4" />
          Search
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-400/30 text-emerald-400 text-sm font-medium">
            <Wallet className="w-3.5 h-3.5" />
            {credits} credits
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-sm font-medium">
            <User className="w-3.5 h-3.5" />
            Josh
            <ChevronDown className="w-3.5 h-3.5 text-white/50" />
          </button>
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Back link */}
        <button onClick={handleNaigate} className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to search
        </button>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-start gap-1">
              <h1 className="text-4xl font-bold">Account</h1>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5" />
            </div>
            <p className="text-white/50 mt-1">Manage your Dealr profile</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-sm font-medium hover:bg-white/5 transition-colors">
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>

        {/* Profile card */}
        <div className="bg-[#141414] border border-white/10 rounded-[20px] px-6 py-5 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-emerald-400 text-black font-semibold flex items-center justify-center text-sm shrink-0">
              JO
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-white/50" />
                <span className="font-semibold">Josh</span>
              </div>
              <p className="text-sm text-white/50">joshuaokoronkwo11@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Credits card */}
        <div
          className={`rounded-[20px] px-6 py-5 mb-6 border ${
            isLowCredits
              ? "border-red-500/30 bg-red-950/20"
              : "border-white/10 bg-[#141414]"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Wallet
                className={`w-4 h-4 ${isLowCredits ? "text-red-400" : "text-white/60"}`}
              />
              <span className="font-semibold">Credits</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p
                className={`text-3xl font-bold ${
                  isLowCredits ? "text-red-400" : "text-emerald-400"
                }`}
              >
                {credits} credits
              </p>
              <p className="text-sm text-white/40 mt-1">
                {isLowCredits ? "Insufficient credits to search" : "You're good to go"}
              </p>
              <button className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white/80 transition-colors mt-2">
                <Search className="w-3.5 h-3.5" />
                Go search
              </button>
            </div>
            <button className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black font-semibold text-sm transition-colors">
              Buy credits
            </button>
          </div>
        </div>

        {/* Change password */}
        <div className="bg-[#141414] border border-white/10 rounded-[20px] px-6 py-6">
          <div className="flex items-center gap-2 mb-5">
            <KeyRound className="w-4 h-4 text-white/70" />
            <h2 className="font-semibold">Change Password</h2>
          </div>

          {/* Current password */}
          <label className="block text-sm text-white/50 mb-1.5">
            Current password
          </label>
          <div className="relative mb-5">
            <input
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-emerald-400/50 transition-colors pr-11"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
            >
              {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* New password */}
          <label className="block text-sm text-white/50 mb-1.5">
            New password
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Min 8 characters"
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3.5 text-sm placeholder:text-white/30 outline-none focus:border-emerald-400/50 transition-colors mb-5"
          />

          {/* Confirm password */}
          <label className="block text-sm text-white/50 mb-1.5">
            Confirm new password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3.5 text-sm placeholder:text-white/30 outline-none focus:border-emerald-400/50 transition-colors mb-6"
          />

          <button className="w-full flex items-center justify-center gap-2 border border-white/15 hover:bg-white/5 rounded-xl py-3.5 font-semibold text-sm transition-colors">
            <KeyRound className="w-4 h-4" />
            Update password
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