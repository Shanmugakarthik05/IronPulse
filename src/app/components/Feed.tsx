import { motion } from "motion/react";
import { Heart, MessageCircle, Share2, Flame, Trophy } from "lucide-react";
import { useState } from "react";

const feedPosts = [
  {
    id: 1,
    user: { name: "Alex Martinez", avatar: "A", level: 24 },
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    time: "2h ago",
    xp: 250,
    streak: 12,
    likes: 47,
    comments: 8,
  },
  {
    id: 2,
    user: { name: "Jordan Lee", avatar: "J", level: 18 },
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
    time: "4h ago",
    xp: 300,
    streak: 8,
    likes: 63,
    comments: 12,
  },
  {
    id: 3,
    user: { name: "Sam Rivera", avatar: "S", level: 31 },
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
    time: "6h ago",
    xp: 275,
    streak: 20,
    likes: 89,
    comments: 15,
  },
];

export function Feed() {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());

  const handleLike = (postId: number) => {
    setLikedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] pb-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#0F0F0F]/95 backdrop-blur-xl border-b border-white/10 px-4 py-4">
          <h1 className="text-2xl font-black text-white">THE ARENA</h1>
          <p className="text-white/60 text-sm font-bold">Community workouts</p>
        </div>

        {/* Feed */}
        <div className="px-4 pt-4 space-y-6">
          {feedPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1A1A1A] rounded-3xl overflow-hidden border-2 border-white/10"
            >
              {/* Post Header */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] rounded-full flex items-center justify-center font-black text-[#0F0F0F]">
                    {post.user.avatar}
                  </div>
                  <div>
                    <div className="text-white font-bold">{post.user.name}</div>
                    <div className="text-white/60 text-sm font-semibold">
                      Level {post.user.level} • {post.time}
                    </div>
                  </div>
                </div>

                {/* Live Badge */}
                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-black flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  LIVE
                </div>
              </div>

              {/* Image */}
              <div className="relative aspect-[4/5]">
                <img
                  src={post.image}
                  alt="Workout"
                  className="w-full h-full object-cover"
                />
                
                {/* XP & Streak Overlays */}
                <div className="absolute top-3 left-3 bg-[#0F0F0F]/80 backdrop-blur-md rounded-full px-3 py-2 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-[#CCFF00]" />
                  <span className="text-[#CCFF00] font-black text-sm">+{post.xp} XP</span>
                </div>

                {post.streak > 0 && (
                  <div className="absolute top-3 right-3 bg-[#0F0F0F]/80 backdrop-blur-md rounded-full px-3 py-2 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#FF6B35]" fill="#FF6B35" />
                    <span className="text-[#FF6B35] font-black text-sm">{post.streak} Days</span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-2 group"
                  >
                    <motion.div
                      whileTap={{ scale: 1.2 }}
                    >
                      <Heart
                        className={`w-7 h-7 transition-colors ${
                          likedPosts.has(post.id)
                            ? "text-[#CCFF00] fill-[#CCFF00]"
                            : "text-white/60 group-hover:text-[#CCFF00]"
                        }`}
                        strokeWidth={2.5}
                      />
                    </motion.div>
                    <span className="text-white font-bold">
                      {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                    </span>
                  </button>

                  <button className="flex items-center gap-2 group">
                    <MessageCircle
                      className="w-7 h-7 text-white/60 group-hover:text-[#8A2BE2] transition-colors"
                      strokeWidth={2.5}
                    />
                    <span className="text-white font-bold">{post.comments}</span>
                  </button>

                  <button className="flex items-center gap-2 group ml-auto">
                    <Share2
                      className="w-6 h-6 text-white/60 group-hover:text-white transition-colors"
                      strokeWidth={2.5}
                    />
                  </button>
                </div>

                <div className="text-white/60 text-sm">
                  <span className="font-bold text-white">{post.likes + (likedPosts.has(post.id) ? 1 : 0)} respects</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State Hint */}
        <div className="px-4 py-8 text-center">
          <p className="text-white/40 text-sm font-bold">
            That's all for now. Get moving! 💪
          </p>
        </div>
      </div>
    </div>
  );
}
