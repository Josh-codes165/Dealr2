import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  Search,
  Wallet,
  ChevronDown,
  ChevronUp,
  Settings,
  User,
  LogOut,
} from "lucide-react";

const MENU_ITEMS = [
  { label: "Account Settings", icon: Settings, accent: false },
];

interface NavbarProps {
  credits: number;
  username: string;
  email: string;
}

export default function Navbar({ credits, username, email }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const initials = username.slice(0, 2).toUpperCase();

  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-white/5 sticky top-0 bg-[#0a0a0a] z-40">
      <Link to="/" className="flex items-center gap-1">
        <span className="text-xl font-bold">Dealr</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mb-3" />
      </Link>

      <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-400 text-black font-medium text-sm hover:bg-emerald-300 transition-colors">
        <Search className="w-4 h-4" />
        Search
      </button>

      <div className="flex items-center gap-3">
        <Link
          to="/CreditPage"
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-400/30 text-emerald-400 text-sm font-medium hover:bg-emerald-400/10 transition-colors"
        >
          <Wallet className="w-3.5 h-3.5" />
          {credits.toLocaleString()} credits
        </Link>

        <div ref={ref} className="relative">
          <button
            className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-sm font-medium"
            onClick={() => setOpen((o) => !o)}
          >
            <User className="w-4 h-4" />
            {username}
            {open ? (
              <ChevronUp className="w-3.5 h-3.5 text-white/50" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-white/50" />
            )}
          </button>

          {open && (
            <div className="absolute right-0 top-full mt-2 w-72 bg-[#141414] border border-white/10 rounded-2xl shadow-xl overflow-hidden z-50">
              <div className="flex items-center gap-3 px-4 py-4">
                <div className="w-9 h-9 rounded-full bg-emerald-400 text-black font-semibold flex items-center justify-center text-sm shrink-0">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {username}
                  </p>
                  <p className="text-xs text-white/40 truncate">{email}</p>
                </div>
              </div>

              <div className="border-t border-white/10">
                <div className="py-2">
                  {MENU_ITEMS.map(({ label, icon: Icon, accent }) => (
                    <Link
                      to="/Setting"
                      key={label}
                      onClick={() => setOpen(false)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/5 ${
                        accent ? "text-[#D4845A]" : "text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-white/10">
                  <button
                    onClick={() => setOpen(false)}
                    className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-red-800 hover:bg-red-400 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}