import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  Search,
  Wallet,
  ChevronDown,
  TrendingUp,
  MessageSquarePlus,
  Ban,
  Icon,
} from "lucide-react";
import {
  ChevronUp,
  Settings,
  LayoutGrid,
  ListFilter,
  MessageSquareWarning,
  Database,
  Users,
  User,
  Radio,
  Boxes,
  LogOut,
} from "lucide-react";

const MENU_ITEMS = [
  {
    label: "Account Settings",
    icon: Settings,
    accent: false,
  },
  // { label: "Admin Dashboard", icon: LayoutGrid, accent: true },
  // { label: "Classification logs", icon: ListFilter, accent: true },
  // { label: "Search feedback", icon: MessageSquareWarning, accent: true },
  // { label: "Suggestions", icon: MessageSquarePlus, accent: true },
  // { label: "Brand KB", icon: Database, accent: true },
  // { label: "Users", icon: Users, accent: true },
  // { label: "Scrapers", icon: Radio, accent: true },
  // { label: "System", icon: Boxes, accent: true },
];
const LOCATIONS = ["Lagos", "Abuja", "Port Harcourt", "All Nigeria"];
const POPULAR = [
  "iPhone 15",
  "Air Force 1",
  "Ankara fabric",
  "Lenovo laptop",
  "PS5",
];

export default function DealrHome() {
  const [product, setProduct] = useState("");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [noBudget, setNoBudget] = useState(false);
  const [location, setLocation] = useState("All Nigeria");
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
  });
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-white/5">
        <div className="flex items-center gap-1">
          <span className="text-xl font-bold">Dealr</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mb-3" />
        </div>

        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-400 text-black font-medium text-sm hover:bg-emerald-300 transition-colors">
          <Search className="w-4 h-4" />
          Search
        </button>

        <div className="flex items-center gap-3">
          <Link to="/Setting" className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-400/30 text-emerald-400 text-sm font-medium">
            <Wallet className="w-3.5 h-3.5" />
            9,989 credits
          </Link>
          <div ref={ref} className="relative">
            <button
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-sm font-medium"
              onClick={() => setOpen((o) => !o)}
            >
              <User className="w-4 h-4" />
              joshuaokoronk...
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
                    JO
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      joshuaokoronkwo54...
                    </p>
                    <p className="text-xs text-white/40 truncate">
                      joshuaokoronkwo52@gm
                    </p>
                  </div>
                </div>
                <div className="border-t border-white/10">
                  {/* Menu Items */}
                  <div className="py-2">
                    {MENU_ITEMS.map(({ label, icon: Icon, accent }) => (
                      <Link
                        to="/Setting"
                        key={label}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/5 ${accent ? "text-[#D4845A]" : "text-white"}`}
                      >
                        <Icon className="w-4 h-4"></Icon>
                        {label}
                      </Link>
                    ))}
                  </div>
                  <div className="border-t border-white/10">
                    {/* Sign Out */}
                    <button
                      onClick={() => setOpen(false)}
                      className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-red-700 hover:bg-white/5 transition-colors"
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

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-4 pt-16 pb-12">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-start gap-1">
            <h1 className="text-6xl font-bold tracking-tight">Dealr</h1>
            <span className="w-2 h-2 rounded-full bg-emerald-400 mt-2" />
          </div>
          <div className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-emerald-400/30 text-emerald-400 text-sm font-medium">
            <Wallet className="w-3.5 h-3.5" />
            9989 credits
          </div>
        </div>

        <p className="text-white/50 mb-8">
          Nigerian market price scout — find vendor deals on Instagram.
        </p>

        {/* Search card */}
        <div className="bg-[#141414] border border-white/10 rounded-[20px] p-8">
          {/* Product */}
          <label className="block text-sm font-medium text-white/80 mb-2">
            Product
          </label>
          <input
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="e.g. Lenovo laptop, Jordan 4, ankara fabric"
            className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3.5 text-sm placeholder:text-white/30 outline-none focus:border-emerald-400/50 transition-colors mb-6"
          />

          {/* Budget */}
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-white/80">
              Budget (₦)
            </label>
            <button
              onClick={() => setNoBudget(!noBudget)}
              className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white/80 transition-colors"
            >
              <span
                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  noBudget
                    ? "border-emerald-400 bg-emerald-400/20"
                    : "border-white/30"
                }`}
              >
                {noBudget && <Ban className="w-3 h-3 text-emerald-400" />}
              </span>
              I don't have a budget
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <span className="block text-xs text-white/40 mb-1.5">
                Min (₦) — optional
              </span>
              <div className="flex items-center bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3.5">
                <span className="text-white/40 text-sm mr-1">₦</span>
                <input
                  disabled={noBudget}
                  value={minBudget}
                  onChange={(e) => setMinBudget(e.target.value)}
                  placeholder="0"
                  className="w-full bg-transparent text-sm placeholder:text-white/30 outline-none disabled:opacity-40"
                />
              </div>
            </div>
            <div>
              <span className="block text-xs text-white/40 mb-1.5">
                Max (₦) — required
              </span>
              <div className="flex items-center bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3.5">
                <span className="text-white/40 text-sm mr-1">₦</span>
                <input
                  disabled={noBudget}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                  placeholder="e.g. 50,000"
                  className="w-full bg-transparent text-sm placeholder:text-white/30 outline-none disabled:opacity-40"
                />
              </div>
            </div>
          </div>

          {/* Location */}
          <label className="block text-sm font-medium text-white/80 mb-3">
            Location
          </label>
          <div className="flex flex-wrap gap-3 mb-8">
            {LOCATIONS.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocation(loc)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${
                  location === loc
                    ? "border-emerald-400 text-emerald-400 bg-emerald-400/10"
                    : "border-white/10 text-white/70 hover:border-white/25"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          {/* CTA */}
          <button className="w-full flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-black font-semibold rounded-xl py-4 transition-colors">
            <Search className="w-4 h-4" />
            Find Deals
            <span className="ml-1 px-2.5 py-0.5 rounded-full bg-black/15 text-xs font-mediu text-white">
              8 credits
            </span>
          </button>
        </div>

        {/* Popular */}
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <span className="text-xs font-semibold text-white/40 tracking-wide mr-1">
            POPULAR
          </span>
          {POPULAR.map((tag) => (
            <button
              key={tag}
              onClick={() => setProduct(tag)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 text-sm text-white/70 hover:border-white/25 hover:text-white transition-colors"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Floating action button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full border border-emerald-400/40 bg-[#0a0a0a] flex items-center justify-center hover:bg-emerald-400/10 transition-colors">
        <MessageSquarePlus className="w-5 h-5 text-emerald-400" />
      </button>
    </div>
  );
}
