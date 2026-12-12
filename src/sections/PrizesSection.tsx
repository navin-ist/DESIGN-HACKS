import { Award, Crown, Sparkles, Trophy } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import {
  DOMAIN_CHAMPION_PRIZES,
  PODIUM_PRIZES,
  QUIZ_PRIZE,
  TOTAL_PRIZE_POOL,
} from "../data/prizes";

export function PrizesSection() {
  return (
    <section
      id="prizes"
      className="relative z-30 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6"
    >
      {/* Headline Prize Pool Banner */}
      <Reveal>
        <div className="mb-10 rounded-3xl border border-sky-400/25 bg-gradient-to-br from-[#0A182E]/95 via-[#061022]/95 to-[#040914]/95 p-8 text-center shadow-2xl backdrop-blur-md sm:p-10">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-400/10 px-4 py-1 font-[var(--font-mono)] text-xs tracking-[0.2em] text-[var(--cyan-cad)] uppercase">
            <Trophy className="h-3.5 w-3.5" />
            <span>Total Prize Pool</span>
          </div>
          <h2
            className="text-4xl font-black tracking-wide text-slate-50 sm:text-6xl"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            {TOTAL_PRIZE_POOL}
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Rewarding precision engineering, automation, and real-world impact
          </p>
        </div>
      </Reveal>

      {/* 3-Column Metallic Podium */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PODIUM_PRIZES.map((prize, idx) => (
          <Reveal key={prize.rank} delayMs={idx * 60}>
            <div
              className={`relative flex flex-col items-center rounded-2xl border p-7 text-center backdrop-blur-md transition duration-300 hover:-translate-y-1 ${
                idx === 0
                  ? "border-orange-400/55 bg-gradient-to-b from-[#131C30]/95 to-[#070D1A]/95 shadow-[0_0_28px_rgba(249,115,22,0.12)]"
                  : idx === 1
                    ? "border-slate-400/35 bg-[#070D1A]/92"
                    : "border-violet-400/30 bg-[#070D1A]/92"
              }`}
            >
              <Crown
                className={`mb-3 h-7 w-7 ${
                  idx === 0
                    ? "text-orange-400"
                    : idx === 1
                      ? "text-slate-300"
                      : "text-violet-400"
                }`}
              />
              <p className="font-[var(--font-mono)] text-xs tracking-[0.2em] text-slate-300 uppercase">
                {prize.rank}
              </p>
              <p
                className="mt-2 text-3xl font-extrabold text-slate-50 sm:text-4xl"
                style={{ fontFamily: "var(--font-tech)" }}
              >
                {prize.amount}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Domain Champions (One Per Track) */}
      <div className="mt-8">
        <p className="mb-4 text-center font-[var(--font-mono)] text-xs tracking-[0.22em] text-violet-300 uppercase">
          Domain Champions (One Per Track)
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAIN_CHAMPION_PRIZES.map((domain, idx) => (
            <Reveal key={domain.award} delayMs={idx * 55}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-violet-500/30 bg-[#060A17]/92 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="font-[var(--font-mono)] text-[10px] tracking-widest text-violet-300 uppercase">
                    {domain.track}
                  </span>
                  <Award className="h-4 w-4 text-orange-400" />
                </div>
                <h3
                  className="mt-3 text-base font-bold text-slate-50"
                  style={{ fontFamily: "var(--font-tech)" }}
                >
                  {domain.award}
                </h3>
                <p
                  className="mt-2 text-2xl font-extrabold text-orange-400"
                  style={{ fontFamily: "var(--font-tech)" }}
                >
                  {domain.amount}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Quiz Challenge Prize */}
      <Reveal delayMs={140}>
        <div className="mx-auto mt-6 flex max-w-md items-center justify-between gap-4 rounded-2xl border border-cyan-400/35 bg-gradient-to-r from-[#081428]/95 via-[#0A1832]/95 to-[#081428]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-[var(--cyan-cad)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] text-[var(--cyan-cad)] uppercase">
                {QUIZ_PRIZE.eyebrow}
              </p>
              <h3
                className="text-base font-bold text-slate-50"
                style={{ fontFamily: "var(--font-tech)" }}
              >
                {QUIZ_PRIZE.title}
              </h3>
            </div>
          </div>
          <p
            className="text-2xl font-extrabold text-[var(--cyan-cad)]"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            {QUIZ_PRIZE.amount}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
