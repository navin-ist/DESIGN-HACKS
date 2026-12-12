import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RoboticArm3DCanvas } from "../components/engineering/RoboticArm3DCanvas";
import { Satellite3DCanvas } from "../components/engineering/Satellite3DCanvas";
import { Reveal } from "../components/ui/Reveal";
import { ABOUT_SNIPPET } from "../data/about";

export function AboutAndGallerySection() {
  const navigate = useNavigate();

  return (
    <section
      id="about"
      className="relative z-30 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6"
    >
      {/* Reference 3-Column About Strip: Robotic Arm | About Copy | 45° Orbital Satellite */}
      <Reveal>
        <div className="grid grid-cols-1 items-stretch gap-6 rounded-3xl border border-slate-700/50 bg-[#050814]/94 p-5 shadow-2xl backdrop-blur-md lg:grid-cols-12 lg:p-8">
          {/* Left: Live 3D Robotic Arm */}
          <div className="flex flex-col lg:col-span-4">
            <RoboticArm3DCanvas />
          </div>

          {/* Center: About K! Hacks Content */}
          <div className="flex flex-col justify-center rounded-2xl border border-slate-800/80 bg-[#070B19]/85 p-6 lg:col-span-4">
            <p className="font-[var(--font-mono)] text-xs tracking-[0.24em] text-purple-400 uppercase">
              ABOUT
            </p>
            <h2
              className="mt-2 text-2xl font-bold text-slate-50 sm:text-3xl"
              style={{ fontFamily: "var(--font-tech)" }}
            >
              {ABOUT_SNIPPET.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {ABOUT_SNIPPET.body}
            </p>
            <p className="mt-3 font-[var(--font-tech)] text-xs font-semibold tracking-wider text-orange-400 uppercase">
              {ABOUT_SNIPPET.callout}
            </p>

            <button
              type="button"
              onClick={() => navigate("/about")}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/12 px-5 py-2.5 font-[var(--font-mono)] text-xs tracking-wider text-purple-300 uppercase transition hover:border-purple-400 hover:bg-purple-500 hover:text-white"
            >
              <span>Explore More</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right: Live 3D Orbital Satellite over Top Watermark */}
          <div className="relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-slate-700/50 bg-gradient-to-br from-[#0B1226] via-[#060A18] to-[#03050C] lg:col-span-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-0 flex items-start justify-center px-5 pt-4 select-none"
            >
              <p
                className="text-center text-xl leading-tight font-black tracking-widest text-slate-200/18 uppercase sm:text-2xl"
                style={{ fontFamily: "var(--font-tech)" }}
              >
                DESIGN BEYOND LIMITS
              </p>
            </div>
            <Satellite3DCanvas />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
