import { motion } from "motion/react";
import { Flame, Trophy, Users, Zap, ChevronRight, Target } from "lucide-react";
import { useNavigate } from "react-router";

export function Home() {
  const navigate = useNavigate();
  
  const currentStreak = 7;
  const monthlyPoints = 2450;
  const rank = "GOLD";
  const weeklyProgress = 3;
  const weeklyGoal = 5;
  
  const teammates = [
    { name: "Alex", avatar: "A", status: "active", lastWorkout: "2h ago" },
    { name: "Jordan", avatar: "J", status: "active", lastWorkout: "5h ago" },
    { name: "Sam", avatar: "S", status: "inactive", lastWorkout: "Yesterday" },
  ];

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4 py-6">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-black text-white">IRONPULSE</h1>
            <p className="text-white/60 text-sm font-bold">Command Center</p>
          </div>
          
          <button onClick={() => navigate("/app/team")} className="p-3 bg-[#1A1A1A] rounded-2xl border-2 border-white/10">
            <Users className="w-6 h-6 text-[#CCFF00]" />
          </button>
        </motion.div>

        {/* Rank & Points Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#CCFF00]/20 to-[#8A2BE2]/20 rounded-3xl p-6 border-2 border-[#CCFF00]/30"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#CCFF00]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#8A2BE2]/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] rounded-2xl flex items-center justify-center">
                  <Trophy className="w-7 h-7 text-[#0F0F0F]" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-[#CCFF00] text-xs font-bold">CURRENT LEAGUE</div>
                  <div className="text-white text-2xl font-black">{rank} TIER</div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-white/60 text-xs font-bold">MONTHLY XP</div>
                <div className="text-[#CCFF00] text-3xl font-black">{monthlyPoints}</div>
              </div>
            </div>
            
            <div className="bg-[#0F0F0F]/50 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60 font-bold">Next: PLATINUM</span>
                <span className="text-[#CCFF00] font-bold">550 XP to go</span>
              </div>
              <div className="h-2 bg-[#1A1A1A] rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#CCFF00] to-[#8A2BE2] w-3/4 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Active Streak */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1A1A1A] rounded-3xl p-6 border-2 border-white/10"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ 
                  rotate: [0, -10, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Flame className="w-10 h-10 text-[#FF6B35]" fill="#FF6B35" />
              </motion.div>
              <div>
                <div className="text-white text-xl font-black">{currentStreak} DAY STREAK</div>
                <div className="text-white/60 text-sm">Don't break it!</div>
              </div>
            </div>
            
            <div className="text-[#FF6B35] text-3xl font-black">🔥</div>
          </div>
          
          {/* Heat Map */}
          <div className="flex gap-2">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-12 rounded-xl ${
                  i < currentStreak ? "bg-[#FF6B35]" : "bg-[#2A2A2A]"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Weekly Challenge */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#8A2BE2]/20 to-[#8A2BE2]/5 rounded-3xl p-6 border-2 border-[#8A2BE2]/30"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8 text-[#8A2BE2]" strokeWidth={2.5} />
              <div>
                <div className="text-white text-lg font-black">WEEKLY CHALLENGE</div>
                <div className="text-white/60 text-sm">Complete 5 workouts</div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-[#8A2BE2] text-2xl font-black">+500</div>
              <div className="text-white/60 text-xs font-bold">XP</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white font-bold">{weeklyProgress}/{weeklyGoal} Workouts</span>
              <span className="text-[#8A2BE2] font-bold">{(weeklyProgress/weeklyGoal*100).toFixed(0)}%</span>
            </div>
            <div className="h-3 bg-[#0F0F0F]/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#8A2BE2] rounded-full transition-all duration-500"
                style={{ width: `${(weeklyProgress/weeklyGoal)*100}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Squad Health Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#1A1A1A] rounded-3xl p-6 border-2 border-white/10"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-[#CCFF00]" strokeWidth={2.5} />
              <div>
                <div className="text-white text-lg font-black">SQUAD HEALTH</div>
                <div className="text-white/60 text-sm">Your team's activity</div>
              </div>
            </div>
            
            <button 
              onClick={() => navigate("/app/team")}
              className="text-[#CCFF00] text-sm font-bold flex items-center gap-1"
            >
              View <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-3">
            {teammates.map((teammate, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 bg-[#0F0F0F]/50 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-[#0F0F0F] ${
                    teammate.status === "active" ? "bg-[#CCFF00]" : "bg-[#2A2A2A] text-white/40"
                  }`}>
                    {teammate.avatar}
                  </div>
                  <div>
                    <div className="text-white font-bold">{teammate.name}</div>
                    <div className={`text-xs font-semibold ${
                      teammate.status === "active" ? "text-[#CCFF00]" : "text-white/40"
                    }`}>
                      {teammate.lastWorkout}
                    </div>
                  </div>
                </div>
                
                {teammate.status === "active" ? (
                  <Zap className="w-5 h-5 text-[#CCFF00]" fill="#CCFF00" />
                ) : (
                  <div className="text-red-500 text-xs font-bold px-2 py-1 bg-red-500/10 rounded-lg">
                    -50 XP
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate("/app/workout")}
            className="bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] p-6 rounded-3xl text-[#0F0F0F] font-black text-lg border-3 border-transparent hover:border-white transition-all"
          >
            START WORKOUT
          </button>
          
          <button
            onClick={() => navigate("/app/leaderboard")}
            className="bg-[#1A1A1A] p-6 rounded-3xl text-white font-black text-lg border-2 border-white/10 hover:border-[#CCFF00] transition-all"
          >
            LEADERBOARD
          </button>
        </div>
      </div>
    </div>
  );
}
