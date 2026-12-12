import { useEffect, useState } from "react";
import { Calendar, Check } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import { TIMELINE_MILESTONES } from "../data/timeline";

function getActiveMilestoneIndex(nowMs: number): number {
  const idx = TIMELINE_MILESTONES.findIndex(
    (m) => new Date(m.targetIso).getTime() >= nowMs,
  );
  return idx === -1 ? TIMELINE_MILESTONES.length - 1 : idx;
}

export function TimelineSection() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const activeIdx = getActiveMilestoneIndex(nowMs);

  return (
    <section
      id="timeline"
      className="relative z-30 mx-auto w-full max-w-5xl px-4 py-20 sm:px-6"
    >
      <Reveal>
        <div className="mb-12 text-center">
          <h2
            className="text-3xl font-bold text-slate-50 sm:text-4xl"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            Timeline
          </h2>
        </div>
      </Reveal>

      {/* Circuit-Style Engineering Process Timeline */}
      <div className="relative mx-auto max-w-3xl">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-transparent via-[var(--cyan-cad)]/70 to-transparent md:left-1/2 md:-translate-x-px"
        />

        <ol className="space-y-6">
          {TIMELINE_MILESTONES.map((item, idx) => {
            const isRight = idx % 2 === 1;
            const isCompleted = idx < activeIdx;
            const isActive = idx === activeIdx;

            return (
              <li
                key={item.id}
                className={`relative flex items-center md:justify-between ${
                  isRight ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Circuit Node — Completed (emerald check), Active (glowing orange), Upcoming (cyan) */}
                <span
                  aria-hidden="true"
                  className={`absolute left-5 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-sm border-2 md:left-1/2 ${
                    isActive
                      ? "animate-pulse border-orange-400 bg-orange-400 shadow-[0_0_18px_rgba(249,115,22,0.85)]"
                      : isCompleted
                        ? "border-emerald-400 bg-emerald-500/25 text-emerald-300"
                        : "border-[var(--cyan-cad)] bg-[#040914]"
                  }`}
                >
                  {isCompleted && <Check className="h-3 w-3 stroke-[3]" />}
                </span>

                {/* High-Contrast Engineering Card */}
                <div className="ml-12 w-full md:ml-0 md:w-[45%]">
                  <Reveal delayMs={idx * 60}>
                    <div
                      className={`rounded-2xl border p-5 shadow-xl backdrop-blur-md transition duration-300 hover:border-[var(--cyan-cad)]/70 ${
                        isActive
                          ? "border-orange-400/60 bg-[#0D1022]/95 shadow-[0_0_24px_rgba(249,115,22,0.16)]"
                          : isCompleted
                            ? "border-emerald-500/30 bg-[#060E18]/90"
                            : "border-slate-700/50 bg-[#060A17]/95"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs font-bold ${
                            isActive
                              ? "text-orange-400"
                              : isCompleted
                                ? "text-emerald-300"
                                : "text-[var(--cyan-cad)]"
                          }`}
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{item.date}</span>
                        </span>
                        <span
                          className={`rounded-md border px-2.5 py-0.5 font-[var(--font-mono)] text-[10px] font-medium tracking-widest uppercase ${
                            isActive
                              ? "border-orange-400/40 bg-orange-500/15 text-orange-300"
                              : isCompleted
                                ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                                : "border-sky-400/20 bg-[#0A1628] text-slate-200"
                          }`}
                        >
                          {isActive
                            ? "Current"
                            : isCompleted
                              ? "Completed"
                              : item.phase}
                        </span>
                      </div>
                      <h3
                        className="mt-2.5 text-base font-bold tracking-wide text-slate-50 sm:text-lg"
                        style={{ fontFamily: "var(--font-tech)" }}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </Reveal>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
