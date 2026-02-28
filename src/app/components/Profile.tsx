import { motion } from "motion/react";
import { Settings, Share2, Award, Flame, Trophy, Zap, Calendar, Target } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const workoutData = [
  { day: "Mon", workouts: 1 },
  { day: "Tue", workouts: 0 },
  { day: "Wed", workouts: 1 },
  { day: "Thu", workouts: 1 },
  { day: "Fri", workouts: 0 },
  { day: "Sat", workouts: 1 },
  { day: "Sun", workouts: 1 },
];

const badges = [
  { id: 1, name: "First Workout", icon: "🔥", unlocked: true },
  { id: 2, name: "7 Day Streak", icon: "⚡", unlocked: true },
  { id: 3, name: "50 Workouts", icon: "💪", unlocked: true },
  { id: 4, name: "Gold League", icon: "🏆", unlocked: true },
  { id: 5, name: "Squad Leader", icon: "👥", unlocked: false },
  { id: 6, name: "100 Day Streak", icon: "🔥", unlocked: false },
];

const recentWorkouts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400",
    date: "Today",
    xp: 250,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    date: "Yesterday",
    xp: 250,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400",
    date: "2 days ago",
    xp: 275,
  },
];

export function Profile() {
  const userLevel = 24;
  const currentXP = 2450;
  const nextLevelXP = 3000;
  const streak = 7;
  const totalWorkouts = 67;

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0F0F0F]/95 backdrop-blur-xl border-b border-white/10 px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-black text-white">PROFILE</h1>
            <div className="flex gap-2">
              <button className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center border-2 border-white/10 hover:border-[#CCFF00] transition-colors">
                <Share2 className="w-5 h-5 text-white" />
              </button>
              <button className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center border-2 border-white/10 hover:border-[#CCFF00] transition-colors">
                <Settings className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Profile Header */}
        <div className="px-4 py-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-[#CCFF00]/20 to-[#8A2BE2]/20 rounded-3xl p-6 border-2 border-[#CCFF00]/30">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] rounded-2xl flex items-center justify-center font-black text-4xl text-[#0F0F0F] relative">
                  Y
                  <div className="absolute -bottom-2 -right-2 bg-[#FFD700] text-[#0F0F0F] w-8 h-8 rounded-full flex items-center justify-center font-black text-sm border-2 border-[#0F0F0F]">
                    {userLevel}
                  </div>
                </div>

                <div className="flex-1">
                  <h2 className="text-white text-2xl font-black mb-1">You</h2>
                  <div className="text-white/60 text-sm font-bold mb-2">Iron Pulse Athlete</div>
                  
                  <div className="flex items-center gap-2">
                    <div className="bg-[#FFD700]/20 text-[#FFD700] px-3 py-1 rounded-full text-xs font-black border border-[#FFD700]/30">
                      GOLD LEAGUE
                    </div>
                  </div>
                </div>
              </div>

              {/* Level Progress */}
              <div className="bg-[#0F0F0F]/50 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <div className="flex justify-between mb-2">
                  <span className="text-white text-sm font-bold">Level {userLevel}</span>
                  <span className="text-[#CCFF00] text-sm font-bold">
                    {currentXP}/{nextLevelXP} XP
                  </span>
                </div>
                <div className="h-3 bg-[#1A1A1A] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#CCFF00] to-[#8A2BE2] rounded-full transition-all"
                    style={{ width: `${(currentXP / nextLevelXP) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="px-4 pb-6">
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#1A1A1A] rounded-2xl p-5 border-2 border-white/10"
            >
              <Flame className="w-8 h-8 text-[#FF6B35] mb-2" fill="#FF6B35" />
              <div className="text-[#FF6B35] text-3xl font-black mb-1">{streak}</div>
              <div className="text-white/60 text-sm font-bold">Day Streak</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-[#1A1A1A] rounded-2xl p-5 border-2 border-white/10"
            >
              <Zap className="w-8 h-8 text-[#CCFF00] mb-2" fill="#CCFF00" />
              <div className="text-[#CCFF00] text-3xl font-black mb-1">{totalWorkouts}</div>
              <div className="text-white/60 text-sm font-bold">Total Workouts</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#1A1A1A] rounded-2xl p-5 border-2 border-white/10"
            >
              <Trophy className="w-8 h-8 text-[#8A2BE2] mb-2" />
              <div className="text-[#8A2BE2] text-3xl font-black mb-1">{currentXP}</div>
              <div className="text-white/60 text-sm font-bold">Total XP</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-[#1A1A1A] rounded-2xl p-5 border-2 border-white/10"
            >
              <Target className="w-8 h-8 text-[#00D9FF] mb-2" />
              <div className="text-[#00D9FF] text-3xl font-black mb-1">5/7</div>
              <div className="text-white/60 text-sm font-bold">Weekly Goal</div>
            </motion.div>
          </div>
        </div>

        {/* Workout Frequency Graph */}
        <div className="px-4 pb-6">
          <h3 className="text-xl font-black text-white mb-4">WORKOUT FREQUENCY</h3>
          
          <div className="bg-[#1A1A1A] rounded-3xl p-5 border-2 border-white/10">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={workoutData}>
                <defs>
                  <linearGradient id="colorWorkouts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#CCFF00" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#CCFF00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  stroke="#ffffff40"
                  style={{ fontSize: "12px", fontWeight: "bold" }}
                />
                <YAxis stroke="#ffffff40" style={{ fontSize: "12px", fontWeight: "bold" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1A1A1A",
                    border: "2px solid #CCFF00",
                    borderRadius: "12px",
                    fontWeight: "bold",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="workouts"
                  stroke="#CCFF00"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorWorkouts)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trophy Cabinet */}
        <div className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-black text-white">TROPHY CABINET</h3>
            <span className="text-white/60 text-sm font-bold">
              {badges.filter((b) => b.unlocked).length}/{badges.length}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {badges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`aspect-square rounded-2xl p-4 border-2 flex flex-col items-center justify-center ${
                  badge.unlocked
                    ? "bg-gradient-to-br from-[#CCFF00]/20 to-[#8A2BE2]/20 border-[#CCFF00]/30"
                    : "bg-[#1A1A1A] border-white/10 opacity-40"
                }`}
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <div className="text-white text-xs font-bold text-center leading-tight">
                  {badge.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Posts Grid */}
        <div className="px-4 pb-6">
          <h3 className="text-xl font-black text-white mb-4">RECENT POSTS</h3>

          <div className="grid grid-cols-3 gap-2">
            {recentWorkouts.map((workout, index) => (
              <motion.div
                key={workout.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="relative aspect-square rounded-2xl overflow-hidden border-2 border-white/10 group cursor-pointer"
              >
                <img
                  src={workout.image}
                  alt="Workout"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="text-[#CCFF00] text-xs font-black">+{workout.xp} XP</div>
                  <div className="text-white text-[10px] font-bold">{workout.date}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
