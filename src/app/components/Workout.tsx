import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, Camera, Check, X, Lock, Unlock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router";

export function Workout() {
  const navigate = useNavigate();
  const [isRunning, setIsRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [showCamera, setShowCamera] = useState(false);
  const [privacy, setPrivacy] = useState<"public" | "friends" | "private">("public");
  const [showSuccess, setShowSuccess] = useState(false);

  const minWorkoutTime = 30 * 60; // 30 minutes in seconds
  const canVerify = time >= minWorkoutTime;

  useEffect(() => {
    let interval: number | undefined;
    if (isRunning) {
      interval = window.setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleVerify = () => {
    setShowCamera(true);
  };

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => {
      navigate("/app");
    }, 3000);
  };

  const privacyOptions = [
    { value: "public", label: "Public", icon: Unlock },
    { value: "friends", label: "Friends", icon: Users },
    { value: "private", label: "Private", icon: Lock },
  ];

  if (showSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen bg-[#0F0F0F] flex items-center justify-center px-4"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="w-32 h-32 bg-gradient-to-br from-[#CCFF00] to-[#8A2BE2] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-16 h-16 text-[#0F0F0F]" strokeWidth={3} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-4xl font-black text-white mb-2">WORKOUT</h2>
            <h2 className="text-4xl font-black text-[#CCFF00] mb-4">VERIFIED!</h2>
            <p className="text-white/60 text-lg mb-6">+250 XP earned</p>
            
            {/* Confetti Effect */}
            <div className="flex justify-center gap-2">
              {["🎉", "💪", "🔥", "⚡", "🏆"].map((emoji, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ 
                    y: [-20, -60],
                    opacity: [1, 0],
                    x: [(i - 2) * 30, (i - 2) * 50]
                  }}
                  transition={{ 
                    duration: 1,
                    delay: i * 0.1,
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                  className="text-4xl"
                >
                  {emoji}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (showCamera) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] px-4 py-6">
        <div className="max-w-md mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-white">VERIFY WORKOUT</h2>
            <button
              onClick={() => setShowCamera(false)}
              className="w-10 h-10 bg-[#1A1A1A] rounded-full flex items-center justify-center"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Camera View Mock */}
          <div className="relative aspect-[3/4] bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] rounded-3xl border-2 border-[#CCFF00] overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <Camera className="w-20 h-20 text-white/20" strokeWidth={1.5} />
            </div>
            
            {/* Live Badge */}
            <div className="absolute top-4 left-4">
              <motion.div
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-red-500 text-white px-4 py-2 rounded-full font-black text-sm flex items-center gap-2"
              >
                <div className="w-2 h-2 bg-white rounded-full" />
                LIVE ONLY
              </motion.div>
            </div>

            {/* Overlay Text */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-[#0F0F0F]/80 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <p className="text-white text-center font-bold">
                  Take a gym selfie to verify
                </p>
                <p className="text-white/60 text-sm text-center mt-1">
                  Camera access required • No gallery uploads
                </p>
              </div>
            </div>
          </div>

          {/* Privacy Toggle */}
          <div>
            <label className="text-white font-bold mb-3 block">VISIBILITY</label>
            <div className="grid grid-cols-3 gap-3">
              {privacyOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    onClick={() => setPrivacy(option.value as any)}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      privacy === option.value
                        ? "bg-[#CCFF00] border-[#CCFF00] text-[#0F0F0F]"
                        : "bg-[#1A1A1A] border-white/10 text-white hover:border-[#CCFF00]"
                    }`}
                  >
                    <Icon className="w-6 h-6 mx-auto mb-1" />
                    <div className="text-xs font-bold">{option.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-[#CCFF00] to-[#8A2BE2] text-[#0F0F0F] py-5 rounded-2xl font-black text-lg border-3 border-transparent hover:scale-105 transition-transform"
          >
            SUBMIT & VERIFY
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-4 py-6">
      <div className="max-w-md mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-black text-white mb-2">ACTIVE SESSION</h1>
          <p className="text-white/60 text-sm font-bold">
            {canVerify ? "Ready to verify!" : "Minimum 30 minutes required"}
          </p>
        </motion.div>

        {/* Timer Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] rounded-[3rem] p-12 border-4 border-white/10 relative overflow-hidden">
            {/* Animated Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-8 border-transparent border-t-[#CCFF00] rounded-[3rem] opacity-20"
            />
            
            <div className="relative z-10 text-center">
              <div className="text-7xl font-black text-white mb-4 font-mono tracking-tight">
                {formatTime(time)}
              </div>
              
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <div className="text-white/60 text-xs font-bold mb-1">MINIMUM</div>
                  <div className="text-[#8A2BE2] font-black">{formatTime(minWorkoutTime)}</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="text-center">
                  <div className="text-white/60 text-xs font-bold mb-1">PROGRESS</div>
                  <div className={`font-black ${canVerify ? "text-[#CCFF00]" : "text-white"}`}>
                    {Math.min(100, Math.floor((time / minWorkoutTime) * 100))}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Ring */}
          <div className="mt-6">
            <div className="h-3 bg-[#1A1A1A] rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full transition-all duration-1000 ${
                  canVerify 
                    ? "bg-gradient-to-r from-[#CCFF00] to-[#8A2BE2]"
                    : "bg-gradient-to-r from-[#8A2BE2] to-[#CCFF00]"
                }`}
                style={{ width: `${Math.min(100, (time / minWorkoutTime) * 100)}%` }}
              />
            </div>
          </div>
        </motion.div>

        {/* Control Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`w-full py-6 rounded-2xl font-black text-xl border-3 transition-all ${
              isRunning
                ? "bg-[#FF6B35] border-[#FF6B35] text-white"
                : "bg-[#CCFF00] border-[#CCFF00] text-[#0F0F0F]"
            }`}
          >
            <div className="flex items-center justify-center gap-3">
              {isRunning ? (
                <>
                  <Pause className="w-7 h-7" fill="currentColor" />
                  PAUSE
                </>
              ) : (
                <>
                  <Play className="w-7 h-7" fill="currentColor" />
                  {time > 0 ? "RESUME" : "START"}
                </>
              )}
            </div>
          </button>

          <button
            onClick={handleVerify}
            disabled={!canVerify}
            className={`w-full py-6 rounded-2xl font-black text-xl border-3 transition-all flex items-center justify-center gap-3 ${
              canVerify
                ? "bg-gradient-to-r from-[#CCFF00] to-[#8A2BE2] border-[#CCFF00] text-[#0F0F0F] hover:scale-105"
                : "bg-[#1A1A1A] border-white/10 text-white/30 cursor-not-allowed"
            }`}
          >
            <Camera className="w-7 h-7" />
            VERIFY WORKOUT
          </button>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1A1A1A] rounded-2xl p-4 border-2 border-white/10">
            <div className="text-white/60 text-xs font-bold mb-1">POTENTIAL XP</div>
            <div className="text-[#CCFF00] text-2xl font-black">+250</div>
          </div>
          
          <div className="bg-[#1A1A1A] rounded-2xl p-4 border-2 border-white/10">
            <div className="text-white/60 text-xs font-bold mb-1">STREAK BONUS</div>
            <div className="text-[#FF6B35] text-2xl font-black">+50</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Users({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}
