"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroPhase from "@/components/IntroPhase";
import QuizPhase from "@/components/QuizPhase";
import UltimatePhase from "@/components/UltimatePhase";
import SuccessPhase from "@/components/SuccessPhase";

// Empat fase perjalanan: intro -> quiz -> ultimate (trick button) -> success
export type Step = "intro" | "quiz" | "ultimate" | "success";

export default function Home() {
  const [step, setStep] = useState<Step>("intro");

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-black via-blue-200 to-white p-4 overflow-hidden">
      {/* Dekorasi background bintang/hati mengambang, biar makin cute */}
      {/* <FloatingHearts /> */}

      <AnimatePresence mode="wait">
        {step === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <IntroPhase onStart={() => setStep("quiz")} />
          </motion.div>
        )}

        {step === "quiz" && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <QuizPhase onComplete={() => setStep("ultimate")} />
          </motion.div>
        )}

        {step === "ultimate" && (
          <motion.div
            key="ultimate"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
          >
            <UltimatePhase onForgive={() => setStep("success")} />
          </motion.div>
        )}

        {step === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <SuccessPhase />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

// function FloatingHearts() {
//   const hearts = ["💖", "✨", "💕", "🌸", "💗"];
//   return (
//     <div className="pointer-events-none absolute inset-0 overflow-hidden">
//       {Array.from({ length: 12 }).map((_, i) => (
//         <motion.span
//           key={i}
//           className="absolute text-2xl select-none opacity-40"
//           style={{
//             left: `${(i * 37) % 100}%`,
//             top: `${(i * 53) % 100}%`,
//           }}
//           animate={{ y: [0, -20, 0], rotate: [0, 15, -15, 0] }}
//           transition={{
//             duration: 4 + (i % 3),
//             repeat: Infinity,
//             delay: i * 0.3,
//           }}
//         >
//           {hearts[i % hearts.length]}
//         </motion.span>
//       ))}
//     </div>
//   );
// }
