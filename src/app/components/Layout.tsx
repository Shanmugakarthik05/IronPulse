import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Users, PlayCircle, Trophy, User } from "lucide-react";
import { motion } from "motion/react";

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: "home", label: "Home", icon: Home, path: "/app" },
    { id: "feed", label: "Feed", icon: Users, path: "/app/feed" },
    { id: "workout", label: "Workout", icon: PlayCircle, path: "/app/workout", primary: true },
    { id: "leaderboard", label: "Ranks", icon: Trophy, path: "/app/leaderboard" },
    { id: "profile", label: "Profile", icon: User, path: "/app/profile" },
  ];

  const isActive = (path: string) => {
    if (path === "/app") {
      return location.pathname === "/app";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] pb-24">
      <Outlet />
      
      {/* Floating Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 px-4 pb-6 pt-2 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F] to-transparent pointer-events-none">
        <div className="max-w-md mx-auto bg-[#1A1A1A] rounded-3xl border-2 border-white/10 shadow-2xl pointer-events-auto backdrop-blur-xl">
          <div className="flex items-center justify-around px-2 py-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = isActive(tab.path);
              
              if (tab.primary) {
                return (
                  <button
                    key={tab.id}
                    onClick={() => navigate(tab.path)}
                    className="relative -mt-8"
                  >
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      className="w-16 h-16 bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] rounded-full flex items-center justify-center shadow-lg shadow-[#CCFF00]/50"
                    >
                      <Icon className="w-8 h-8 text-[#0F0F0F]" strokeWidth={2.5} />
                    </motion.div>
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                      <span className="text-[10px] font-black text-[#CCFF00]">START</span>
                    </div>
                  </button>
                );
              }
              
              return (
                <button
                  key={tab.id}
                  onClick={() => navigate(tab.path)}
                  className="flex flex-col items-center gap-1 py-2 px-3 transition-colors"
                >
                  <Icon 
                    className={`w-6 h-6 ${active ? "text-[#CCFF00]" : "text-white/40"}`}
                    strokeWidth={active ? 2.5 : 2}
                  />
                  <span className={`text-[10px] font-bold ${active ? "text-[#CCFF00]" : "text-white/40"}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
