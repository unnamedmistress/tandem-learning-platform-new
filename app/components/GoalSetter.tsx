"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Briefcase, Sparkles, TrendingUp, Check, ArrowLeft } from "lucide-react";

interface GoalOption {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  recommendedPath: string;
}

const goals: GoalOption[] = [
  {
    id: "write-better-prompts",
    icon: <Sparkles className="w-5 h-5" />,
    title: "Write Better Prompts",
    description: "Get more useful, accurate AI responses",
    recommendedPath: "missions",
  },
  {
    id: "automate-work",
    icon: <Briefcase className="w-5 h-5" />,
    title: "Automate Repetitive Work",
    description: "Apply AI to my actual job challenges",
    recommendedPath: "challenges",
  },
  {
    id: "learn-ai-fundamentals",
    icon: <Target className="w-5 h-5" />,
    title: "Learn AI Fundamentals",
    description: "Build skills from fundamentals up",
    recommendedPath: "missions",
  },
  {
    id: "creative-projects",
    icon: <TrendingUp className="w-5 h-5" />,
    title: "Creative Projects",
    description: "Explore artistic and creative applications",
    recommendedPath: "challenges",
  },
  {
    id: "professional-communication",
    icon: <Sparkles className="w-5 h-5" />,
    title: "Professional Communication",
    description: "Improve emails, reports, and presentations",
    recommendedPath: "missions",
  },
  {
    id: "technical-problem-solving",
    icon: <Target className="w-5 h-5" />,
    title: "Technical Problem Solving",
    description: "Debug code, analyze data, and optimize systems",
    recommendedPath: "challenges",
  },
];

interface GoalSetterProps {
  onComplete: (goalIds: string[]) => void;
  onSkip?: () => void;
  onBack?: () => void;
  compact?: boolean;
}

export function GoalSetter({ onComplete, onBack, compact = false }: GoalSetterProps) {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  
  const handleSelect = (goalId: string) => {
    setSelectedGoals((prev) => {
      if (prev.includes(goalId)) {
        return prev.filter((id) => id !== goalId);
      }
      return [...prev, goalId];
    });
  };

  const handleComplete = () => {
    if (selectedGoals.length) onComplete(selectedGoals);
  };

  // Spacing based on compact mode
  const spacing = {
    card: compact ? 'p-4' : 'p-6',
    grid: compact ? 'gap-3' : 'gap-4',
    text: {
      title: compact ? 'text-2xl' : 'text-3xl',
      goalTitle: compact ? 'text-base' : 'text-lg',
      goalDesc: compact ? 'text-xs' : 'text-sm',
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <h2 className={`${spacing.text.title} font-bold mb-3 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent`}>
          What do you want to achieve?
        </h2>
        <p className={`${compact ? 'text-base' : 'text-lg'} text-gray-400`}>
          Select all that apply to personalize your experience
        </p>
        <p className={`${compact ? 'text-xs' : 'text-sm'} text-gray-500 mt-1`}>
          You can change these anytime in your profile
        </p>
      </motion.div>

      <div className={`grid ${spacing.grid}`}>
        {goals.map((goal, index) => (
          <motion.button
            key={goal.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 8 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect(goal.id)}
            className={`
              relative w-full rounded-xl text-left transition-all duration-300
              border-2 flex items-center gap-3
              ${selectedGoals.includes(goal.id) 
                ? "border-cyan-500 bg-cyan-500/10 shadow-[0_0_30px_rgba(0,240,255,0.2)]" 
                : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
              }
              ${spacing.card}
            `}
          >
            {/* Icon */}
            <div className={`
              ${compact ? 'w-10 h-10' : 'w-12 h-12'} rounded-xl flex items-center justify-center transition-colors flex-shrink-0
              ${selectedGoals.includes(goal.id) 
                ? "bg-cyan-500 text-white" 
                : "bg-white/10 text-gray-400"
              }
            `}>
              {goal.icon}
            </div>

            {/* Text */}
            <div className="flex-1">
              <h3 className={`
                font-semibold ${spacing.text.goalTitle} transition-colors
                ${selectedGoals.includes(goal.id) ? "text-white" : "text-gray-200"}
              `}>
                {goal.title}
              </h3>
              <p className={`${spacing.text.goalDesc} text-gray-400`}>
                {goal.description}
              </p>
            </div>

            {/* Selection indicator */}
            <AnimatePresence>
              {selectedGoals.includes(goal.id) && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className={`${compact ? 'w-6 h-6' : 'w-8 h-8'} rounded-full bg-cyan-500 flex items-center justify-center flex-shrink-0`}
                >
                  <Check className={`${compact ? 'w-3 h-3' : 'w-5 h-5'} text-white`} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      {/* Complete Selection */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={handleComplete}
        disabled={!selectedGoals.length}
        className={`mt-6 px-6 py-3 rounded-xl font-bold ${compact ? 'text-sm' : 'text-base'} text-white bg-gradient-to-r from-cyan-400 to-pink-500 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed mx-auto block`}
      >
        Continue to Training
      </motion.button>

      {selectedGoals.length === 0 && (
        <p className={`text-center ${compact ? 'text-xs' : 'text-sm'} text-gray-500 mt-4`}>
          Select at least one goal to continue, or skip to use default settings
        </p>
      )}
    </div>
  );
}