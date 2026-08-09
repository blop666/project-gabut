"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
}

interface QuizPhaseProps {
  onComplete: () => void;
}

// Ganti/edit pertanyaan ini sesuai kenangan kalian berdua ya!
const QUESTIONS: Question[] = [
  {
    question: "siapa yang ngeselin",
    options: ["aku", "kamu", "mobil"],
    correctIndex: 1,
  },
  {
    question: "siapa yang hebat",
    options: ["aku", "kamu", "mark zuck"],
    correctIndex: 1,
  },
  {
    question: "kalo lagi capek banget enaknya ngapain",
    options: ["tidur", "minum air", "mi ayam"],
    correctIndex: 2,
  },
  {
    question: "ikan ikan apa yang telat sahur",
    options: ["lele", "emas", "ayam"],
    correctIndex: 0,
  },
  {
    question: "designnya bagus ga",
    options: ["jelek", "gokil", "jelas"],
    correctIndex: 2,
  },
  {
    question: "kira2 ni website buat apa",
    options: ["gabut", "gajelas", "penting pasti"],
    correctIndex: 2,
  },
];

const WRONG_MESSAGES = [
  "yang bener dong et deh",
  "tolong difikir secara logika",
  "yang bener plis don joks2",
];

export default function QuizPhase({ onComplete }: QuizPhaseProps) {
  const [index, setIndex] = useState(0);
  const [wrongMsg, setWrongMsg] = useState<string | null>(null);
  const [shake, setShake] = useState(false);

  const current = QUESTIONS[index];

  const handleAnswer = (optionIndex: number) => {
    if (optionIndex === current.correctIndex) {
      setWrongMsg(null);
      if (index + 1 < QUESTIONS.length) {
        setIndex(index + 1);
      } else {
        onComplete();
      }
    } else {
      // Jawaban salah -> tampilkan pesan lucu & shake, tidak lanjut ke soal berikutnya
      const msg =
        WRONG_MESSAGES[Math.floor(Math.random() * WRONG_MESSAGES.length)];
      setWrongMsg(msg);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl px-8 py-10 max-w-md w-full text-center space-y-6 border border-gray">
      {/* <p className="text-xs uppercase tracking-widest text-rose-400 font-semibold">
        pertanyaan {index + 1} dari {QUESTIONS.length}
      </p> */}

      <motion.h2
        key={current.question}
        animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="text-xl font-bold text-red-600"
      >
        {current.question}
      </motion.h2>

      <div className="flex flex-col gap-3">
        {current.options.map((opt, i) => (
          <motion.button
            key={opt}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleAnswer(i)}
            className="bg-rose-100 hover:bg-red-200 text-rose-700 font-medium px-4 py-3 rounded-2xl transition-colors"
          >
            {opt}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {wrongMsg && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm font-semibold text-red-500 bg-red-50 rounded-xl py-2 px-3"
          >
            {wrongMsg}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
