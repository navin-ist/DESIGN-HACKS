import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Clock, MapPin } from "lucide-react";
import { EXTERNAL_LINKS, UNSTOP_REGISTRATION_URL } from "../config/eventConfig";

interface HeroAndCountdownSectionProps {
  onOpenRules: () => void;
  onExploreClick: () => void;
  onKnowMoreClick: () => void;
}

interface CountdownSchedule {
  label: string;
  targetIso: string;
}

const COUNTDOWN_SCHEDULE: readonly CountdownSchedule[] = [
  { label: "Round 1 Registration Starts in", targetIso: "2026-12-02T00:00:00+05:30" },
  { label: "Round 1 Registration Ends in", targetIso: "2027-01-02T23:59:59+05:30" },
  { label: "Round 1 Results & Round 2 Start in", targetIso: "2027-01-04T09:00:00+05:30" },
  { label: "Round 2 Submission Ends in", targetIso: "2027-01-18T23:59:59+05:30" },
  { label: "Round 2 Results Announcement in", targetIso: "2027-01-21T18:00:00+05:30" },
  { label: "Design Hacks 2027 Finals Start in", targetIso: "2027-01-29T09:00:00+05:30" },
];

interface TimeRemaining {
  label: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  ended: boolean;
}

function computeRemaining(): TimeRemaining {
  const now = Date.now();
  const active =
    COUNTDOWN_SCHEDULE.find((item) => new Date(item.targetIso).getTime() > now) ??
    COUNTDOWN_SCHEDULE[COUNTDOWN_SCHEDULE.length - 1];

  const targetMs = new Date(active.targetIso).getTime();
  const diff = Math.max(0, targetMs - now);

  if (diff <= 0 || Number.isNaN(targetMs)) {
    return {
      label: "Design Hacks 2027 Finals Concluded",
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
      ended: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    label: active.label,
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    ended: false,
  };
}

export function HeroAndCountdownSection({
  onExploreClick,
}: HeroAndCountdownSectionProps) {
  const [time, setTime] = useState<TimeRemaining>(() => computeRemaining());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeRemaining());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative z-30 mx-auto flex min-h-[100dvh] w-full max-w-7xl flex-col items-start justify-center px-4 pt-24 pb-16 sm:px-8"
    >
      <div className="w-full max-w-xl lg:max-w-2xl">
        {/* Architectural Bracketed Eyebrow (links to CTF website) */}
        <a
          href={EXTERNAL_LINKS.ctfHome}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-col items-start"
          style={{ animation: "heroFadeRise 0.6s ease-out both" }}
        >
          <div className="flex items-center gap-3 font-[var(--font-tech)] text-xs font-bold tracking-[0.26em] uppercase sm:text-sm">
            <span className="text-sky-400 transition-transform duration-300 group-hover:-translate-x-1">
              [
            </span>
            <span className="text-amber-300 transition-colors duration-300 group-hover:text-amber-200">
              CEG Tech Forum Presents
            </span>
            <span className="text-sky-400 transition-transform duration-300 group-hover:translate-x-1">
              ]
            </span>
          </div>
          <span
            aria-hidden="true"
            className="mt-2 h-[1.5px] w-24 bg-gradient-to-r from-amber-400 via-sky-400 to-transparent transition-all duration-500 group-hover:w-full"
          />
        </a>

        {/* Design Hacks Logo (preserved as-is, generous breathing room) */}
        <h1 className="sr-only">Design Hacks 2027 — Beyond The Blueprint</h1>
        <div
          className="mt-7 mb-10 transition duration-300 hover:scale-[1.015]"
          style={{ animation: "heroFadeRise 0.75s ease-out 0.08s both" }}
        >
          <img
            src="/design-hacks-logo.png"
            alt="Design Hacks — Beyond The Blueprint"
            className="h-auto w-full max-w-[490px] object-contain drop-shadow-[0_0_28px_rgba(59,130,246,0.3)]"
          />
        </div>

        {/* Architectural Telemetry Strip */}
        <div
          className="flex flex-wrap items-center gap-x-7 gap-y-3 border-l-2 border-amber-400/70 py-1 pl-5"
          style={{ animation: "heroFadeRise 0.85s ease-out 0.16s both" }}
        >
          <a
            href={EXTERNAL_LINKS.annaUniversityMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 py-1 font-[var(--font-mono)] text-xs font-semibold tracking-wider text-amber-200 transition-colors duration-300 hover:text-amber-100 sm:text-sm"
          >
            <MapPin className="h-4 w-4 text-amber-400 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span>CEG, Anna University</span>
            <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-amber-400 transition-all duration-300 group-hover:w-full" />
          </a>

          <span
            aria-hidden="true"
            className="hidden text-slate-600 sm:inline-block"
          >
            /
          </span>

          <span className="group inline-flex cursor-default items-center gap-2.5 py-1 font-[var(--font-mono)] text-xs font-semibold tracking-wider text-sky-300 transition-colors duration-300 hover:text-sky-200 sm:text-sm">
            <Clock className="h-4 w-4 text-sky-400 transition-transform duration-500 group-hover:rotate-45" />
            <span>24-Hour National Hackathon</span>
          </span>
        </div>

        {/* Chamfered Gradient Register CTA */}
        <div
          className="mt-9"
          style={{ animation: "heroFadeRise 0.9s ease-out 0.22s both" }}
        >
          <a
            href={UNSTOP_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              clipPath:
                "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
            }}
            className="group relative inline-flex items-center gap-3.5 overflow-hidden bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 px-8 py-4 font-[var(--font-tech)] text-xs font-extrabold tracking-[0.22em] text-white uppercase shadow-[0_10px_32px_rgba(59,130,246,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:from-sky-400 hover:via-blue-500 hover:to-violet-500 hover:shadow-[0_14px_40px_rgba(139,92,246,0.42)] sm:text-sm"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              style={{ animation: "heroSheen 3.4s ease-in-out infinite" }}
            />
            <span className="relative z-10">Register Now</span>
            <ArrowUpRight className="relative z-10 h-4 w-4 text-amber-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Architectural Chronometer Countdown */}
        <div
          className="mt-11"
          style={{ animation: "heroFadeRise 0.95s ease-out 0.28s both" }}
        >
          <p className="inline-flex items-center gap-2.5 font-[var(--font-mono)] text-[11px] font-semibold tracking-[0.24em] text-orange-400 uppercase sm:text-xs">
            <span className="h-1.5 w-4 bg-orange-400" />
            <span>{time.label}</span>
          </p>

          <div className="mt-4 flex max-w-xl items-center gap-2 sm:gap-3.5">
            {[
              { value: time.days, label: "Days", numColor: "text-sky-300" },
              { value: time.hours, label: "Hours", numColor: "text-amber-300" },
              { value: time.minutes, label: "Mins", numColor: "text-violet-300" },
              { value: time.seconds, label: "Secs", numColor: "text-emerald-300" },
            ].map((cell, idx) => (
              <div key={cell.label} className="flex items-center gap-2 sm:gap-3.5">
                <div className="group relative flex min-w-[66px] flex-col items-center border-y border-sky-400/35 bg-[#060C1C]/75 px-3 py-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400/75 sm:min-w-[88px] sm:px-4">
                  {/* Precision CAD corner ticks */}
                  <span className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-amber-400/85" />
                  <span className="absolute right-0 bottom-0 h-2 w-2 border-r-2 border-b-2 border-sky-400/85" />
                  <span
                    className={`text-2xl font-black tracking-wider tabular-nums transition-transform duration-300 group-hover:scale-105 sm:text-3xl ${cell.numColor}`}
                    style={{ fontFamily: "var(--font-tech)" }}
                  >
                    {cell.value}
                  </span>
                  <span className="mt-1.5 font-[var(--font-mono)] text-[9px] tracking-[0.22em] text-slate-300 uppercase sm:text-[10px]">
                    {cell.label}
                  </span>
                </div>
                {idx < 3 && (
                  <span
                    aria-hidden="true"
                    className="animate-pulse font-[var(--font-tech)] text-lg font-bold text-sky-400/70 sm:text-xl"
                  >
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Cue */}
        <button
          type="button"
          onClick={onExploreClick}
          className="mt-10 inline-flex items-center gap-2 font-[var(--font-mono)] text-xs tracking-widest text-sky-300/80 uppercase transition hover:-translate-y-0.5 hover:text-amber-300"
        >
          <span>Scroll to Explore</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-amber-400" />
        </button>
      </div>
    </section>
  );
}
