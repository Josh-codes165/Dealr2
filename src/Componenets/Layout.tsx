import { Outlet } from "react-router";
import { MessageSquarePlus } from "lucide-react";
import Navbar from "./NavBar";

const CURRENT_USER = {
  credits: 0,
  username: "joshuaokoronk...",
  email: "joshuaokoronkwo54@gm...",
};

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar
        credits={CURRENT_USER.credits}
        username={CURRENT_USER.username}
        email={CURRENT_USER.email}
      />

      <Outlet />

      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full border border-emerald-400/40 bg-[#0a0a0a] flex items-center justify-center hover:bg-emerald-400/10 transition-colors">
        <MessageSquarePlus className="w-5 h-5 text-emerald-400" />
      </button>
    </div>
  );
}