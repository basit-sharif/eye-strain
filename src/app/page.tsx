"use client";
import { useEffect, useRef, useState } from "react";

export default function EyeCareTimer() {
  const [started, setStarted] = useState(false);
  const [ringing, setRinging] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20 * 60);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!started) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (audioRef.current) {
            audioRef.current.play().catch(() => {});
          }
          setRinging(true);
          return 20 * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started]);

  const stopRing = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setRinging(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!started) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <button
          onClick={() => setStarted(true)}
          className="cursor-pointer px-10 py-5 bg-green-500 hover:bg-green-600 text-white rounded-2xl text-2xl font-bold shadow-xl transition transform hover:scale-105"
        >
          ✅ Start Eye Care Timer
        </button>
        <audio ref={audioRef} src="/bell.mp3" preload="auto" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-400 text-white">
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-2xl shadow-2xl text-center">
        <h1 className="text-3xl font-extrabold mb-4 drop-shadow-lg">
          👀 20-20-20 Eye Care Reminder
        </h1>

        <div className="text-6xl font-mono mb-6">{formatTime(timeLeft)}</div>

        {ringing ? (
          <button
            onClick={stopRing}
            className="cursor-pointer px-8 py-4 bg-red-600 hover:bg-red-700 rounded-full text-lg font-bold shadow-lg transition transform hover:scale-105"
          >
            🔕 Stop Ringing
          </button>
        ) : (
          <p className="text-lg font-medium opacity-90">
            ⏳ Relax, your reminder is coming…
          </p>
        )}
      </div>

      <audio ref={audioRef} src="/bell.mp3" preload="auto" />
    </div>
  );
}
