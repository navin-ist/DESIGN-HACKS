import { useEffect, useState } from "react";
import { ArrowRight, Building2, Cog, Cpu, ExternalLink, X, Zap } from "lucide-react";
import { BurjKhalifaCardCanvas } from "../components/engineering/BurjKhalifaCardCanvas";
import { DigitalTwinCardCanvas } from "../components/engineering/DigitalTwinCardCanvas";
import { RoboticBlueprintSvg } from "../components/engineering/RoboticBlueprintSvg";
import { Reveal } from "../components/ui/Reveal";
import { UNSTOP_REGISTRATION_URL } from "../config/eventConfig";
import { HACKATHON_TRACKS, type HackathonTrack } from "../data/tracks";

const TRACK_ICONS = {
  mechanical: Cog,
  civil: Building2,
  eee: Zap,
  ece: Cpu,
} as const;

const TRACK_STYLES = {
  ece: {
    border: "border-purple-500/35 hover:border-purple-400",
    iconBg: "border-purple-500/40 bg-purple-500/15 text-purple-300",
    accent: "text-purple-300",
    pill: "border-purple-500/30 bg-purple-500/10 text-purple-200",
    badge: "TRACK 01",
    topics: ["Embedded Systems", "IoT Networks", "Signal Processing", "VLSI & Sensors"],
  },
  eee: {
    border: "border-amber-500/35 hover:border-amber-400",
    iconBg: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    accent: "text-amber-300",
    pill: "border-amber-500/30 bg-amber-500/10 text-amber-200",
    badge: "TRACK 02",
    topics: ["Smart Grids", "Power Electronics", "Electric Machines", "Renewable Energy"],
  },
  mechanical: {
    border: "border-orange-500/35 hover:border-orange-400",
    iconBg: "border-orange-500/40 bg-orange-500/15 text-orange-300",
    accent: "text-orange-300",
    pill: "border-orange-500/30 bg-orange-500/10 text-orange-200",
    badge: "TRACK 03",
    topics: [
      "Mechanisms & Linkages",
      "CAD & Manufacturing",
      "Thermal & Fluid Systems",
      "Automation & Robotics",
    ],
  },
  civil: {
    border: "border-blue-500/35 hover:border-blue-400",
    iconBg: "border-blue-500/40 bg-blue-500/15 text-blue-300",
    accent: "text-blue-300",
    pill: "border-blue-500/30 bg-blue-500/10 text-blue-200",
    badge: "TRACK 04",
    topics: [
      "Structural Engineering",
      "Smart Transportation",
      "Geotechnical & Water",
      "Sustainable Infrastructure",
    ],
  },
} as const;

export function TracksShowcaseSection() {
  const [activeTrack, setActiveTrack] = useState<HackathonTrack | null>(null);

  useEffect(() => {
    if (!activeTrack) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTrack(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTrack]);

  const byId = (id: string) =>
    HACKATHON_TRACKS.find((t) => t.id === id) ?? HACKATHON_TRACKS[0];

  const ece = byId("ece");
  const eee = byId("eee");
  const mechanical = byId("mechanical");
  const civil = byId("civil");

  const renderTrackCard = (
    track: HackathonTrack,
    keyId: keyof typeof TRACK_STYLES,
  ) => {
    const Icon = TRACK_ICONS[keyId];
    const style = TRACK_STYLES[keyId];
    return (
      <button
        type="button"
        onClick={() => setActiveTrack(track)}
        aria-haspopup="dialog"
        className={`group flex h-full w-full flex-col justify-between rounded-2xl border bg-[#070B19]/90 p-6 text-left transition-all duration-300 hover:-translate-y-1 ${style.border}`}
      >
        <div>
          <div className="flex w-full items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border transition group-hover:scale-105 ${style.iconBg}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span className="rounded-md border border-slate-700/60 bg-[#0A1124] px-2.5 py-1 font-[var(--font-mono)] text-[10px] tracking-widest text-slate-300">
              {style.badge}
            </span>
          </div>

          <h3
            className="mt-5 text-xl font-bold text-slate-50 sm:text-2xl"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            {track.title}
          </h3>
          <p className={`mt-1.5 font-[var(--font-mono)] text-xs ${style.accent}`}>
            {track.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {track.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {style.topics.map((topic) => (
              <span
                key={topic}
                className={`rounded-lg border px-2.5 py-1 font-[var(--font-mono)] text-[11px] ${style.pill}`}
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 border-t border-slate-800/80 pt-4 font-[var(--font-mono)] text-xs tracking-wider text-slate-200 uppercase transition group-hover:text-[var(--cyan-cad)]">
          <span>View Track Details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </div>
      </button>
    );
  };

  const ActiveIcon = activeTrack
    ? TRACK_ICONS[activeTrack.id as keyof typeof TRACK_ICONS] ?? Cog
    : Cog;

  return (
    <section
      id="tracks"
      className="relative z-30 mx-auto w-full max-w-7xl px-4 pt-6 pb-20 sm:px-6"
    >
      <Reveal>
        <div className="mb-10 text-center">
          <p className="font-[var(--font-mono)] text-xs tracking-[0.26em] text-[var(--cyan-cad)] uppercase">
            FOUR INDEPENDENT ENGINEERING DOMAINS
          </p>
          <h2
            className="mt-2 text-3xl font-black text-slate-50 sm:text-5xl"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            Tracks
          </h2>
        </div>
      </Reveal>

      <div className="space-y-10">
        {/* Card 1: ECE | 3D Digital Twin | EEE */}
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-6 rounded-3xl border border-slate-700/50 bg-[#050814]/94 p-5 shadow-2xl backdrop-blur-md lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-4">{renderTrackCard(ece, "ece")}</div>
            <div className="lg:col-span-4">
              <DigitalTwinCardCanvas />
            </div>
            <div className="lg:col-span-4">{renderTrackCard(eee, "eee")}</div>
          </div>
        </Reveal>

        {/* Card 2: Mechanical | CAD Blueprint + Fast-Build Burj Khalifa Tower | Civil */}
        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 items-stretch gap-6 rounded-3xl border border-slate-700/50 bg-[#050814]/94 p-5 shadow-2xl backdrop-blur-md lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-4">
              {renderTrackCard(mechanical, "mechanical")}
            </div>
            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
              <RoboticBlueprintSvg />
              <BurjKhalifaCardCanvas />
            </div>
            <div className="lg:col-span-4">{renderTrackCard(civil, "civil")}</div>
          </div>
        </Reveal>
      </div>

      {/* Track Detail Modal */}
      {activeTrack && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="track-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveTrack(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040A]/85 p-4 backdrop-blur-md"
        >
          <div
            data-lenis-prevent
            className="w-full max-w-lg rounded-2xl border border-blue-500/35 bg-[#070C1A] p-6 text-slate-100 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/40 bg-blue-500/15 text-blue-400">
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-[var(--font-mono)] text-[11px] tracking-widest text-violet-300 uppercase">
                    {TRACK_STYLES[activeTrack.id as keyof typeof TRACK_STYLES]?.badge ??
                      `TRACK ${activeTrack.number}`}
                  </span>
                  <h3
                    id="track-modal-title"
                    className="mt-0.5 text-xl font-bold text-slate-50 sm:text-2xl"
                    style={{ fontFamily: "var(--font-tech)" }}
                  >
                    {activeTrack.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveTrack(null)}
                aria-label="Close Track Details"
                className="rounded-lg border border-slate-600/50 p-1.5 text-slate-300 transition hover:border-blue-400 hover:text-blue-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 font-[var(--font-mono)] text-xs text-orange-400">
              {activeTrack.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              {activeTrack.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => setActiveTrack(null)}
                className="rounded-lg border border-slate-600/50 px-4 py-2 font-[var(--font-mono)] text-xs text-slate-200 uppercase transition hover:border-slate-400"
              >
                Back to Tracks
              </button>

              <a
                href={UNSTOP_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-400/70 bg-blue-500/90 px-5 py-2 font-[var(--font-mono)] text-xs font-bold text-white uppercase transition hover:bg-blue-500"
              >
                <span>Submit Idea on Unstop</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
