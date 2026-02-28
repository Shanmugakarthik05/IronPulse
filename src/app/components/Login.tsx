import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Dumbbell, Chrome, Github } from "lucide-react";

export function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0F0F0F] relative overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F]/90 via-[#0F0F0F]/70 to-[#0F0F0F]" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center text-center"
        >
          <motion.div
            animate={{ 
              boxShadow: [
                "0 0 20px #CCFF00",
                "0 0 40px #CCFF00",
                "0 0 20px #CCFF00",
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-8"
          >
            <Dumbbell className="w-20 h-20 text-[#CCFF00]" strokeWidth={2.5} />
          </motion.div>
          
          <h1 className="text-6xl font-black mb-4 tracking-tighter">
            <span className="text-white">IRON</span>
            <span className="text-[#CCFF00]">PULSE</span>
          </h1>
          
          <p className="text-[#CCFF00] text-2xl font-black mb-2 tracking-wide">
            DON'T SKIP
          </p>
          
          <p className="text-white/70 text-lg max-w-md">
            Train with your squad. Compete globally. Earn real rewards.
          </p>
        </motion.div>
        
        {/* Login Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-sm space-y-4"
        >
          <button
            onClick={() => navigate("/onboarding")}
            className="w-full bg-[#CCFF00] text-[#0F0F0F] py-4 rounded-2xl font-black text-lg tracking-wide border-4 border-[#CCFF00] hover:bg-transparent hover:text-[#CCFF00] transition-all duration-300"
          >
            START YOUR JOURNEY
          </button>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#0F0F0F] text-white/50 font-semibold">OR CONTINUE WITH</span>
            </div>
          </div>
          
          <button
            onClick={() => navigate("/onboarding")}
            className="w-full bg-[#1A1A1A] text-white py-4 rounded-2xl font-bold text-base tracking-wide border-2 border-white/10 hover:border-[#CCFF00] transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Chrome className="w-5 h-5" />
            Google
          </button>
          
          <button
            onClick={() => navigate("/onboarding")}
            className="w-full bg-[#1A1A1A] text-white py-4 rounded-2xl font-bold text-base tracking-wide border-2 border-white/10 hover:border-[#8A2BE2] transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Github className="w-5 h-5" />
            GitHub
          </button>
          
          <p className="text-white/40 text-xs text-center pt-4">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </motion.div>
      </div>
    </div>
  );
}
