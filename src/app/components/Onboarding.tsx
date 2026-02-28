import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft } from "lucide-react";

const fitnessLevels = [
  { id: "newbie", label: "NEWBIE", desc: "Just starting out" },
  { id: "beginner", label: "BEGINNER", desc: "0-6 months" },
  { id: "intermediate", label: "INTERMEDIATE", desc: "6-24 months" },
  { id: "advanced", label: "ADVANCED", desc: "2+ years" },
  { id: "pro", label: "PRO", desc: "Competitive level" },
];

const bodyGoals = [
  { id: "lose", label: "LOSE FAT", emoji: "🔥" },
  { id: "muscle", label: "BUILD MUSCLE", emoji: "💪" },
  { id: "endurance", label: "ENDURANCE", emoji: "🏃" },
  { id: "strength", label: "GET STRONG", emoji: "🏋️" },
  { id: "maintain", label: "MAINTAIN", emoji: "⚖️" },
];

const weeklyTargets = [1, 2, 3, 4, 5, 6, 7];

export function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: "",
    height: "",
    weight: "",
    fitnessLevel: "",
    bodyGoal: "",
    weeklyTarget: 3,
  });

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      navigate("/app");
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.age && formData.height && formData.weight;
      case 2:
        return formData.fitnessLevel;
      case 3:
        return formData.bodyGoal;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] px-6 py-8 flex flex-col">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-white/60 text-sm font-bold">STEP {step}/4</span>
          <span className="text-[#CCFF00] text-sm font-bold">{step * 25}% COMPLETE</span>
        </div>
        <div className="h-2 bg-[#1A1A1A] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#CCFF00] to-[#8A2BE2]"
            initial={{ width: "0%" }}
            animate={{ width: `${step * 25}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Steps Content */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-black text-white mb-2">BASIC INFO</h2>
                <p className="text-white/60">Let's get to know you better</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-white font-bold mb-2 block">AGE</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full bg-[#1A1A1A] border-2 border-white/10 rounded-2xl px-6 py-4 text-white text-xl font-bold focus:border-[#CCFF00] focus:outline-none transition-colors"
                    placeholder="25"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-white font-bold mb-2 block">HEIGHT (cm)</label>
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                      className="w-full bg-[#1A1A1A] border-2 border-white/10 rounded-2xl px-6 py-4 text-white text-xl font-bold focus:border-[#CCFF00] focus:outline-none transition-colors"
                      placeholder="175"
                    />
                  </div>
                  <div>
                    <label className="text-white font-bold mb-2 block">WEIGHT (kg)</label>
                    <input
                      type="number"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      className="w-full bg-[#1A1A1A] border-2 border-white/10 rounded-2xl px-6 py-4 text-white text-xl font-bold focus:border-[#CCFF00] focus:outline-none transition-colors"
                      placeholder="70"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-black text-white mb-2">FITNESS LEVEL</h2>
                <p className="text-white/60">Choose your current experience</p>
              </div>

              <div className="space-y-3">
                {fitnessLevels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setFormData({ ...formData, fitnessLevel: level.id })}
                    className={`w-full p-5 rounded-2xl border-3 transition-all ${
                      formData.fitnessLevel === level.id
                        ? "bg-[#CCFF00] border-[#CCFF00] text-[#0F0F0F]"
                        : "bg-[#1A1A1A] border-white/10 text-white hover:border-[#CCFF00]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="font-black text-lg">{level.label}</div>
                        <div className={`text-sm ${formData.fitnessLevel === level.id ? "text-[#0F0F0F]/70" : "text-white/60"}`}>
                          {level.desc}
                        </div>
                      </div>
                      {formData.fitnessLevel === level.id && (
                        <div className="w-6 h-6 bg-[#0F0F0F] rounded-full flex items-center justify-center">
                          <div className="w-3 h-3 bg-[#CCFF00] rounded-full" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-black text-white mb-2">BODY GOAL</h2>
                <p className="text-white/60">What's your main objective?</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {bodyGoals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setFormData({ ...formData, bodyGoal: goal.id })}
                    className={`p-6 rounded-2xl border-3 transition-all ${
                      formData.bodyGoal === goal.id
                        ? "bg-[#8A2BE2] border-[#8A2BE2] text-white"
                        : "bg-[#1A1A1A] border-white/10 text-white hover:border-[#8A2BE2]"
                    }`}
                  >
                    <div className="text-4xl mb-2">{goal.emoji}</div>
                    <div className="font-black text-sm">{goal.label}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-black text-white mb-2">WEEKLY TARGET</h2>
                <p className="text-white/60">How many days can you commit?</p>
              </div>

              <div className="bg-[#1A1A1A] rounded-2xl p-8 border-2 border-white/10">
                <div className="text-center mb-8">
                  <div className="text-7xl font-black text-[#CCFF00] mb-2">
                    {formData.weeklyTarget}
                  </div>
                  <div className="text-white/60 text-sm font-bold">DAYS PER WEEK</div>
                </div>

                <div className="flex justify-between gap-2">
                  {weeklyTargets.map((day) => (
                    <button
                      key={day}
                      onClick={() => setFormData({ ...formData, weeklyTarget: day })}
                      className={`w-12 h-12 rounded-xl font-black transition-all ${
                        formData.weeklyTarget === day
                          ? "bg-[#CCFF00] text-[#0F0F0F] scale-110"
                          : "bg-[#2A2A2A] text-white/40 hover:text-white"
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#CCFF00]/10 to-[#8A2BE2]/10 rounded-2xl p-6 border-2 border-[#CCFF00]/20">
                <p className="text-white/80 text-sm leading-relaxed">
                  💡 <span className="font-bold">Pro Tip:</span> Consistency beats intensity. Start with a realistic target you can maintain!
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 mt-8">
        {step > 1 && (
          <button
            onClick={handleBack}
            className="px-6 py-4 bg-[#1A1A1A] text-white rounded-2xl font-bold border-2 border-white/10 hover:border-white/30 transition-all flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            BACK
          </button>
        )}
        
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`flex-1 py-4 rounded-2xl font-black text-lg tracking-wide border-3 transition-all flex items-center justify-center gap-2 ${
            canProceed()
              ? "bg-[#CCFF00] text-[#0F0F0F] border-[#CCFF00] hover:scale-105"
              : "bg-[#2A2A2A] text-white/30 border-white/10 cursor-not-allowed"
          }`}
        >
          {step === 4 ? "LET'S GO!" : "NEXT"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
