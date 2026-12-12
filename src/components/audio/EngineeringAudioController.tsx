import { useEffect, useRef, useState } from "react";
import ambientAudioUrl from "./villatic_music-ambient-corporate-soft-education-background-257041.mp3";

/**
 * Background Ambient Audio Controller:
 * - Always defaults to ON on page load/refresh and loops the ambient MP3
 * - Unlocks immediately on mount or first user gesture if autoplay-blocked
 * - Renders as a minimalist circular 4-bar animated equalizer toggle
 */
export function EngineeringAudioController() {
  const [enabled, setEnabled] = useState<boolean>(true);
  const enabledRef = useRef<boolean>(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    const audio = new Audio(ambientAudioUrl);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "auto";
    audioRef.current = audio;

    const tryPlay = () => {
      if (!enabledRef.current) return;
      if (audio.paused) {
        void audio.play().catch(() => {
          // Browser blocked autoplay until first user gesture
        });
      }
    };

    const onFirstInteraction = () => {
      tryPlay();
    };

    window.addEventListener("pointerdown", onFirstInteraction, { passive: true });
    window.addEventListener("keydown", onFirstInteraction, { passive: true });
    window.addEventListener("touchstart", onFirstInteraction, { passive: true });
    window.addEventListener("wheel", onFirstInteraction, { passive: true });

    tryPlay();

    return () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
      window.removeEventListener("touchstart", onFirstInteraction);
      window.removeEventListener("wheel", onFirstInteraction);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const handleToggle = () => {
    const next = !enabled;
    enabledRef.current = next;
    setEnabled(next);

    const audio = audioRef.current;
    if (!audio) return;

    if (next) {
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const bars = [
    { anim: "eqPulse1 0.85s ease-in-out infinite", staticH: "h-1.5" },
    { anim: "eqPulse2 0.72s ease-in-out infinite", staticH: "h-1.5" },
    { anim: "eqPulse3 0.95s ease-in-out infinite", staticH: "h-1.5" },
    { anim: "eqPulse4 0.78s ease-in-out infinite", staticH: "h-1.5" },
  ];

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={enabled ? "Mute background audio" : "Unmute background audio"}
      aria-pressed={enabled}
      title={enabled ? "Audio On (Click to Mute)" : "Audio Off (Click to Play)"}
      className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 ${
        enabled
          ? "border-amber-100/45 bg-[#080D1A]/75 hover:border-amber-100/85 hover:bg-[#0D1528]/90"
          : "border-rose-400/40 bg-rose-500/10 hover:border-rose-300/75"
      }`}
    >
      <span className="flex h-4 items-end gap-[2.5px]">
        {bars.map((bar, idx) => (
          <span
            key={idx}
            className={`w-[2.5px] rounded-[1px] transition-colors duration-200 ${
              enabled ? "bg-[#F7F5EE]" : `${bar.staticH} bg-rose-400/80`
            }`}
            style={enabled ? { animation: bar.anim } : undefined}
          />
        ))}
      </span>
    </button>
  );
}
