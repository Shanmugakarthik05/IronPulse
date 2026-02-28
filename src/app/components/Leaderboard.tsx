import { motion } from "motion/react";
import { Trophy, Medal, Award, ChevronRight } from "lucide-react";
import { useState } from "react";

const leagues = [
  { name: "Wood", color: "#8B4513", min: 0 },
  { name: "Bronze", color: "#CD7F32", min: 500 },
  { name: "Silver", color: "#C0C0C0", min: 1000 },
  { name: "Gold", color: "#FFD700", min: 2000 },
  { name: "Platinum", color: "#E5E4E2", min: 3000 },
  { name: "Diamond", color: "#00D9FF", min: 5000 },
  { name: "Elite", color: "#8A2BE2", min: 10000 },
];

const soloLeaderboard = [
  { rank: 1, name: "Phoenix_Flex", avatar: "P", xp: 15240, streak: 45, reward: "Whey Protein" },
  { rank: 2, name: "IronGiant", avatar: "I", xp: 14890, streak: 38, reward: "Creatine" },
  { rank: 3, name: "ThunderMuscle", avatar: "T", xp: 14220, streak: 42, reward: "Pre-Workout" },
  { rank: 4, name: "ZenWarrior", avatar: "Z", xp: 13800, streak: 30 },
  { rank: 5, name: "BlazeRunner", avatar: "B", xp: 13450, streak: 28 },
  { rank: 6, name: "SteelCore", avatar: "S", xp: 12990, streak: 25 },
  { rank: 7, name: "VelocityViper", avatar: "V", xp: 12560, streak: 22 },
  { rank: 8, name: "You", avatar: "Y", xp: 2450, streak: 7, isCurrentUser: true },
];

const duoLeaderboard = [
  { rank: 1, team: ["Alex", "Jordan"], xp: 28500, streak: 35 },
  { rank: 2, team: ["Sam", "Riley"], xp: 27200, streak: 32 },
  { rank: 3, team: ["Casey", "Morgan"], xp: 25800, streak: 28 },
];

const squadLeaderboard = [
  { rank: 1, name: "Iron Squad", members: 5, xp: 52300, streak: 40 },
  { rank: 2, name: "Fitness Fam", members: 5, xp: 49800, streak: 35 },
  { rank: 3, name: "Gym Rats", members: 5, xp: 47600, streak: 38 },
];

export function Leaderboard() {
  const [activeTab, setActiveTab] = useState<"solo" | "duo" | "squad">("solo");

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return (
          <div className="w-10 h-10 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center shadow-lg shadow-[#FFD700]/50">
            <Trophy className="w-6 h-6 text-[#0F0F0F]" strokeWidth={2.5} />
          </div>
        );
      case 2:
        return (
          <div className="w-10 h-10 bg-gradient-to-br from-[#C0C0C0] to-[#808080] rounded-full flex items-center justify-center shadow-lg shadow-[#C0C0C0]/50">
            <Medal className="w-6 h-6 text-[#0F0F0F]" strokeWidth={2.5} />
          </div>
        );
      case 3:
        return (
          <div className="w-10 h-10 bg-gradient-to-br from-[#CD7F32] to-[#8B4513] rounded-full flex items-center justify-center shadow-lg shadow-[#CD7F32]/50">
            <Award className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 bg-[#2A2A2A] rounded-full flex items-center justify-center">
            <span className="text-white/60 font-black">{rank}</span>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0F0F0F]/95 backdrop-blur-xl border-b border-white/10 px-4 py-4">
          <h1 className="text-2xl font-black text-white mb-3">LEADERBOARD</h1>
          
          {/* Tabs */}
          <div className="flex gap-2">
            {[
              { id: "solo", label: "Solo" },
              { id: "duo", label: "Duo" },
              { id: "squad", label: "Squad" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 rounded-2xl font-black text-sm transition-all ${
                  activeTab === tab.id
                    ? "bg-[#CCFF00] text-[#0F0F0F]"
                    : "bg-[#1A1A1A] text-white/60 border-2 border-white/10 hover:border-[#CCFF00]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        {activeTab === "solo" && (
          <div className="px-4 py-6">
            <div className="flex items-end justify-center gap-4 mb-6">
              {/* 2nd Place */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex-1"
              >
                <div className="bg-gradient-to-br from-[#C0C0C0]/20 to-[#808080]/20 rounded-3xl p-4 border-2 border-[#C0C0C0]/30">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#C0C0C0] to-[#808080] rounded-full flex items-center justify-center font-black text-2xl text-[#0F0F0F] mx-auto mb-2">
                    {soloLeaderboard[1].avatar}
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold text-sm mb-1">{soloLeaderboard[1].name}</div>
                    <div className="text-[#C0C0C0] text-xl font-black">{soloLeaderboard[1].xp}</div>
                    <div className="text-white/60 text-xs">XP</div>
                  </div>
                  <div className="mt-2 bg-[#0F0F0F]/50 rounded-full px-2 py-1 text-center">
                    <div className="text-[#C0C0C0] text-xs font-bold">2ND</div>
                  </div>
                </div>
              </motion.div>

              {/* 1st Place */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 -mt-4"
              >
                <div className="bg-gradient-to-br from-[#FFD700]/20 to-[#FFA500]/20 rounded-3xl p-4 border-2 border-[#FFD700]/50 relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#FFD700] text-[#0F0F0F] px-3 py-1 rounded-full text-xs font-black">
                    👑 CHAMPION
                  </div>
                  <div className="w-20 h-20 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center font-black text-3xl text-[#0F0F0F] mx-auto mb-2 shadow-lg shadow-[#FFD700]/50">
                    {soloLeaderboard[0].avatar}
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold mb-1">{soloLeaderboard[0].name}</div>
                    <div className="text-[#FFD700] text-2xl font-black">{soloLeaderboard[0].xp}</div>
                    <div className="text-white/60 text-xs">XP</div>
                  </div>
                  <div className="mt-2 bg-[#FFD700] text-[#0F0F0F] rounded-full px-2 py-1 text-center">
                    <div className="text-xs font-black">{soloLeaderboard[0].reward}</div>
                  </div>
                </div>
              </motion.div>

              {/* 3rd Place */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex-1"
              >
                <div className="bg-gradient-to-br from-[#CD7F32]/20 to-[#8B4513]/20 rounded-3xl p-4 border-2 border-[#CD7F32]/30">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#CD7F32] to-[#8B4513] rounded-full flex items-center justify-center font-black text-2xl text-white mx-auto mb-2">
                    {soloLeaderboard[2].avatar}
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold text-sm mb-1">{soloLeaderboard[2].name}</div>
                    <div className="text-[#CD7F32] text-xl font-black">{soloLeaderboard[2].xp}</div>
                    <div className="text-white/60 text-xs">XP</div>
                  </div>
                  <div className="mt-2 bg-[#0F0F0F]/50 rounded-full px-2 py-1 text-center">
                    <div className="text-[#CD7F32] text-xs font-bold">3RD</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Rankings List */}
        <div className="px-4 pb-6 space-y-3">
          {activeTab === "solo" &&
            soloLeaderboard.slice(3).map((player, index) => (
              <motion.div
                key={player.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  player.isCurrentUser
                    ? "bg-[#CCFF00]/10 border-[#CCFF00]"
                    : "bg-[#1A1A1A] border-white/10"
                }`}
              >
                <div className="flex items-center gap-4">
                  {getRankBadge(player.rank)}

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`font-bold ${player.isCurrentUser ? "text-[#CCFF00]" : "text-white"}`}>
                        {player.name}
                      </span>
                      {player.isCurrentUser && (
                        <span className="bg-[#CCFF00] text-[#0F0F0F] px-2 py-0.5 rounded-full text-xs font-black">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="text-white/60 text-sm font-semibold">
                      {player.xp.toLocaleString()} XP • {player.streak} day streak
                    </div>
                  </div>

                  {player.reward && (
                    <div className="bg-[#8A2BE2]/20 text-[#8A2BE2] px-3 py-1 rounded-full text-xs font-bold">
                      🎁 {player.reward}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

          {activeTab === "duo" &&
            duoLeaderboard.map((duo, index) => (
              <motion.div
                key={duo.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#1A1A1A] p-4 rounded-2xl border-2 border-white/10"
              >
                <div className="flex items-center gap-4">
                  {getRankBadge(duo.rank)}

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-white">{duo.team.join(" & ")}</span>
                    </div>
                    <div className="text-white/60 text-sm font-semibold">
                      {duo.xp.toLocaleString()} XP • {duo.streak} day streak
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

          {activeTab === "squad" &&
            squadLeaderboard.map((squad, index) => (
              <motion.div
                key={squad.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#1A1A1A] p-4 rounded-2xl border-2 border-white/10"
              >
                <div className="flex items-center gap-4">
                  {getRankBadge(squad.rank)}

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-white">{squad.name}</span>
                      <span className="text-white/60 text-xs">({squad.members} members)</span>
                    </div>
                    <div className="text-white/60 text-sm font-semibold">
                      {squad.xp.toLocaleString()} XP • {squad.streak} day streak
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Leagues Section */}
        <div className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-black text-white">LEAGUES</h3>
          </div>

          <div className="space-y-2">
            {leagues.map((league, index) => (
              <div
                key={league.name}
                className="bg-[#1A1A1A] rounded-2xl p-4 border-2 border-white/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full"
                    style={{ backgroundColor: league.color }}
                  />
                  <div>
                    <div className="text-white font-bold">{league.name}</div>
                    <div className="text-white/60 text-sm">{league.min.toLocaleString()}+ XP</div>
                  </div>
                </div>

                <ChevronRight className="w-5 h-5 text-white/40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
