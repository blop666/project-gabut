"use client";

import { motion } from "framer-motion";

interface IntroPhaseProps {
  onStart: () => void;
}

export default function IntroPhase({ onStart }: IntroPhaseProps) {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl px-8 py-10 max-w-md w-full text-center space-y-6 border border-red-200">
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
        className="text-6xl"
      >
      </motion.div>

      <h1 className="text-2xl font-bold text-rose-600 leading-snug">
        hmm. punya pertanyaan bentaran dah
      </h1>

      <p className="text-red-400 text-sm">
        jawab ya
      </p>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="bg-red-500 hover:bg-red-400 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-colors"
      >
        mulai
      </motion.button>
    </div>
  );
}
