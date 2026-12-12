import { ExternalLink, Users } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import { MENTOR_FORM_URL_BANNER } from "../config/eventConfig";

export function MentorshipBannerSection() {
  return (
    <section
      id="sponsor-call"
      className="relative z-30 mx-auto w-full max-w-5xl px-4 py-16 sm:px-6"
    >
      <Reveal>
        <div className="rounded-3xl border border-sky-400/25 bg-gradient-to-r from-[#0A182E]/95 via-[#071124]/95 to-[#040914]/95 p-8 text-center shadow-2xl backdrop-blur-md sm:p-12">
          <p className="text-sm text-slate-300 sm:text-base">
            Reach hundreds of students and innovators by mentoring at DESIGN
            HACKS 2027
          </p>

          <h2
            className="mt-3 text-3xl font-black tracking-wide text-[var(--cyan-cad)] uppercase sm:text-5xl"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            WANT TO JOIN US?
          </h2>

          <div className="mt-7 flex justify-center">
            <a
              href={MENTOR_FORM_URL_BANNER}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-orange-400/50 bg-orange-500/15 px-7 py-3 font-[var(--font-mono)] text-xs font-semibold tracking-wider text-orange-300 uppercase transition hover:bg-orange-500 hover:text-white"
            >
              <Users className="h-4 w-4" />
              <span>Call For Mentors</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
