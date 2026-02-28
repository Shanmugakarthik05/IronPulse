import { motion } from "motion/react";
import { UserPlus, Flame, Zap, X, TrendingUp, Award } from "lucide-react";
import { useNavigate } from "react-router";

const teammates = [
  {
    id: 1,
    name: "Alex Martinez",
    avatar: "A",
    level: 24,
    status: "active",
    lastWorkout: "2h ago",
    weeklyWorkouts: 5,
    streak: 12,
    xp: 2450,
  },
  {
    id: 2,
    name: "Jordan Lee",
    avatar: "J",
    level: 18,
    status: "active",
    lastWorkout: "5h ago",
    weeklyWorkouts: 4,
    streak: 8,
    xp: 1890,
  },
  {
    id: 3,
    name: "Sam Rivera",
    avatar: "S",
    level: 31,
    status: "inactive",
    lastWorkout: "Yesterday",
    weeklyWorkouts: 2,
    streak: 0,
    xp: 3120,
    penalty: -50,
  },
];

export function Team() {
  const navigate = useNavigate();
  const totalTeamXP = teammates.reduce((sum, member) => sum + member.xp, 0);
  const activeMembers = teammates.filter((m) => m.status === "active").length;

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0F0F0F]/95 backdrop-blur-xl border-b border-white/10 px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-black text-white">MY SQUAD</h1>
              <p className="text-white/60 text-sm font-bold">
                {activeMembers}/{teammates.length} active today
              </p>
            </div>
            
            <button
              onClick={() => navigate("/app")}
              className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Team Stats */}
        <div className="px-4 py-6 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-[#CCFF00]/20 to-[#8A2BE2]/20 rounded-3xl p-6 border-2 border-[#CCFF00]/30"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-white/60 text-sm font-bold mb-1">TOTAL SQUAD XP</div>
                <div className="text-[#CCFF00] text-4xl font-black">
                  {totalTeamXP.toLocaleString()}
                </div>
              </div>
              
              <div className="w-16 h-16 bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] rounded-2xl flex items-center justify-center">
                <Award className="w-9 h-9 text-[#0F0F0F]" strokeWidth={2.5} />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#0F0F0F]/50 backdrop-blur-sm rounded-2xl p-3 border border-white/10 text-center">
                <div className="text-white text-xl font-black">{teammates.length}</div>
                <div className="text-white/60 text-xs font-bold">MEMBERS</div>
              </div>
              <div className="bg-[#0F0F0F]/50 backdrop-blur-sm rounded-2xl p-3 border border-white/10 text-center">
                <div className="text-[#CCFF00] text-xl font-black">{activeMembers}</div>
                <div className="text-white/60 text-xs font-bold">ACTIVE</div>
              </div>
              <div className="bg-[#0F0F0F]/50 backdrop-blur-sm rounded-2xl p-3 border border-white/10 text-center">
                <div className="text-[#8A2BE2] text-xl font-black">
                  {teammates.reduce((sum, m) => sum + m.weeklyWorkouts, 0)}
                </div>
                <div className="text-white/60 text-xs font-bold">WORKOUTS</div>
              </div>
            </div>
          </motion.div>

          {/* Invite Button */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="w-full bg-[#1A1A1A] p-4 rounded-2xl border-2 border-[#CCFF00] hover:bg-[#CCFF00]/10 transition-all flex items-center justify-center gap-3 group"
          >
            <UserPlus className="w-6 h-6 text-[#CCFF00]" strokeWidth={2.5} />
            <span className="text-[#CCFF00] font-black text-lg">INVITE TEAMMATE</span>
          </motion.button>
        </div>

        {/* Team Members */}
        <div className="px-4 pb-6 space-y-4">
          <h3 className="text-xl font-black text-white mb-2">SQUAD ROSTER</h3>

          {teammates.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`rounded-3xl p-5 border-2 transition-all ${
                member.status === "active"
                  ? "bg-[#1A1A1A] border-white/10"
                  : "bg-red-500/5 border-red-500/30"
              }`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl relative ${
                    member.status === "active"
                      ? "bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] text-[#0F0F0F]"
                      : "bg-[#2A2A2A] text-white/40"
                  }`}
                >
                  {member.avatar}
                  {member.status === "active" && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#00FF00] rounded-full border-2 border-[#0F0F0F]" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-white font-black text-lg">{member.name}</h4>
                    {member.status === "active" ? (
                      <Zap className="w-5 h-5 text-[#CCFF00]" fill="#CCFF00" />
                    ) : (
                      <div className="bg-red-500/20 text-red-500 px-2 py-1 rounded-full text-xs font-black">
                        {member.penalty} XP
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <div className="bg-[#8A2BE2]/20 text-[#8A2BE2] px-2 py-1 rounded-lg text-xs font-bold">
                      LVL {member.level}
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        member.status === "active" ? "text-[#CCFF00]" : "text-red-500"
                      }`}
                    >
                      {member.lastWorkout}
                    </div>
                  </div>

                  {/* Member Stats */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-[#0F0F0F]/50 rounded-xl p-2 text-center">
                      <div className="text-white text-sm font-black">{member.xp}</div>
                      <div className="text-white/60 text-[10px] font-bold">XP</div>
                    </div>
                    <div className="bg-[#0F0F0F]/50 rounded-xl p-2 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Flame className="w-3 h-3 text-[#FF6B35]" fill={member.streak > 0 ? "#FF6B35" : "none"} />
                        <span className={`text-sm font-black ${member.streak > 0 ? "text-[#FF6B35]" : "text-white/40"}`}>
                          {member.streak}
                        </span>
                      </div>
                      <div className="text-white/60 text-[10px] font-bold">STREAK</div>
                    </div>
                    <div className="bg-[#0F0F0F]/50 rounded-xl p-2 text-center">
                      <div className="text-white text-sm font-black">{member.weeklyWorkouts}</div>
                      <div className="text-white/60 text-[10px] font-bold">WEEK</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance Bar */}
              {member.status === "inactive" && (
                <div className="bg-red-500/10 rounded-xl p-3 border border-red-500/20">
                  <div className="flex items-center gap-2 text-red-400 text-xs font-bold">
                    <X className="w-4 h-4" />
                    Skipped workout - Squad XP penalty applied
                  </div>
                </div>
              )}

              {member.status === "active" && member.weeklyWorkouts >= 4 && (
                <div className="bg-[#CCFF00]/10 rounded-xl p-3 border border-[#CCFF00]/20">
                  <div className="flex items-center gap-2 text-[#CCFF00] text-xs font-bold">
                    <TrendingUp className="w-4 h-4" />
                    On fire! Squad bonus active
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Team Challenges */}
        <div className="px-4 pb-6">
          <h3 className="text-xl font-black text-white mb-4">TEAM CHALLENGES</h3>

          <div className="bg-gradient-to-br from-[#8A2BE2]/20 to-[#8A2BE2]/5 rounded-3xl p-5 border-2 border-[#8A2BE2]/30">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-white font-black text-lg">SQUAD SYNERGY</div>
                <div className="text-white/60 text-sm">All members work out same day</div>
              </div>
              <div className="text-[#8A2BE2] text-2xl font-black">+500</div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white font-bold">Progress</span>
                <span className="text-[#8A2BE2] font-bold">{activeMembers}/{teammates.length} active</span>
              </div>
              <div className="h-3 bg-[#0F0F0F]/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8A2BE2] rounded-full transition-all"
                  style={{ width: `${(activeMembers / teammates.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
