"use client";
import { useEffect, useRef, useState } from "react";

export default function EyeCareTimer() {
  const [ringing, setRinging] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // trigger every 20 minutes (20 * 60 * 1000 ms)
    const interval = setInterval(() => {
      if (audioRef.current) {
        audioRef.current.play();
        setRinging(true);
      }
    }, 20 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const stopRing = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setRinging(false);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-gray-100">
      <h1 className="text-2xl font-bold">20-20-20 Eye Rule Reminder</h1>

      {ringing ? (
        <button
          onClick={stopRing}
          className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-600 transition"
        >
          Stop Ringing
        </button>
      ) : (
        <p className="text-gray-600">Relax, timer is running…</p>
      )}

      {/* hidden audio element */}
      <audio ref={audioRef} src="/bell.mp3" preload="auto" />
    </div>
  );
}
