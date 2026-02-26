"use client";

import { motion } from "framer-motion";

interface ScoreBarProps {
  score: number;
}

export default function ScoreBar({ score }: ScoreBarProps) {
  const getLevel = () => {
    if (score < 30) return "Beginner";
    if (score < 60) return "Active";
    if (score < 85) return "Pro";
    return "Elite";
  };

  return (
    <div className="w-full">
      <div className="flex justify-between flex-col mb-2 text-center">
        <span className="text-sm text-zinc-400">DevPulse Score</span>
        <span className="text-sm font-semibold text-white">
          {getLevel()} · {score}/100
        </span>
      </div>

      <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-linear-to-r from-purple-500 to-blue-500"
        />
      </div>
    </div>
  );
}
