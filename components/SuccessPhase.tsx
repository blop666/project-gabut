"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { motion } from "framer-motion";

export default function SuccessPhase() {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Efek confetti memenuhi layar, sekali jalan (recycle=false) */}
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={280}
        recycle={false}
        gravity={0.25}
      />

      <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl px-8 py-10 max-w-md w-full text-center space-y-5 border border-red-200">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className="text-6xl"
        >
          🎉
        </motion.div>

        <img
          src="maap.jpg"
          alt="cute celebration"
          className="rounded-2xl mx-auto w-full max-w-[280px] shadow-md"
        />

        <h2 className="text-2xl font-bold text-red-600">
          Nahh gitu dongg jan marah2 lagih
        </h2>
        <p className="text-red-500">
          Maaf yah :D
        </p>
      </div>
    </>
  );
}
