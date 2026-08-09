"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface UltimatePhaseProps {
  onForgive: () => void;
}

// Teks tombol "Nggak!" yang berubah tiap kali kabur, biar makin ngegemesin
const NO_TEXTS = ["ga", "males", "ngapain", "skip"];

// Perkiraan ukuran tombol "Nggak!" (dipakai untuk menghitung batas gerak)
const NO_BUTTON_WIDTH = 100;
const NO_BUTTON_HEIGHT = 44;

export default function UltimatePhase({ onForgive }: UltimatePhaseProps) {
  // PENTING: ref ini harus dipasang di div yang SAMA dengan parent
  // positioning tombol absolute (bukan di card terluar), karena
  // getBoundingClientRect()-nya dipakai untuk menghitung batas gerak.
  const trackRef = useRef<HTMLDivElement>(null);

  const [noPos, setNoPos] = useState({ x: 24, y: 90 });
  const [isNoNear, setIsNoNear] = useState(false);
  const [dodgeCount, setDodgeCount] = useState(0);

  const moveNoButton = () => {
    const track = trackRef.current;
    if (!track) return;

    const { width, height } = track.getBoundingClientRect();

    const maxX = Math.max(width - NO_BUTTON_WIDTH, 0);
    const maxY = Math.max(height - NO_BUTTON_HEIGHT, 0);

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoPos({ x: newX, y: newY });
    setDodgeCount((c) => c + 1);

    setIsNoNear(true);
    setTimeout(() => setIsNoNear(false), 300);
  };

  return (
    <div className="relative bg-white/80 backdrop-blur-md rounded-3xl shadow-xl px-8 py-10 max-w-md w-full min-h-[440px] text-center space-y-6 border border-red-200 overflow-hidden">
      <h2 className="text-xl font-bold text-red-600 leading-relaxed">
        Maapin ga masalah kemaren nich
      </h2>

      <p className="text-red-500 font-semibold text-lg">dimaapin?</p>

      {/* Area khusus untuk dua tombol. ref DAN overflow-hidden dipasang di sini
          supaya batas gerak tombol "Nggak!" dihitung & dibatasi dari area ini,
          bukan dari card luar yang punya padding besar. */}
      <div
        ref={trackRef}
        className="relative h-44 flex items-center justify-center overflow-hidden"
      >
        <motion.button
          animate={{
            scale: isNoNear ? 1 + Math.min(dodgeCount * 0.06, 0.7) : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          onClick={onForgive}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg z-10"
        >
          yes opkors
        </motion.button>

        <motion.button
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
          animate={{ x: noPos.x, y: noPos.y }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="absolute top-0 left-0 bg-gray-200 hover:bg-gray-300 text-gray-600 font-medium px-6 py-3 rounded-full shadow whitespace-nowrap"
        >
          {NO_TEXTS[Math.min(dodgeCount, NO_TEXTS.length - 1)]}
        </motion.button>
      </div>

      {dodgeCount > 3 && (
        <p className="text-xs text-red-300 italic">
          fix abis ini pencet iya
        </p>
      )}
    </div>
  );
}
