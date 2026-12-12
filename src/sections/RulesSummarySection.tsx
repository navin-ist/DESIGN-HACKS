import { Download, ShieldCheck } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import {
  EVENT_CONTACTS,
  PPT_TEMPLATE_FILENAME,
  PPT_TEMPLATE_PATH,
  ROUND1_PS_PDF_FILENAME,
  ROUND1_PS_PDF_PATH,
} from "../config/eventConfig";

interface RulesSummarySectionProps {
  onOpenRules: () => void;
}

export function RulesSummarySection({ onOpenRules }: RulesSummarySectionProps) {
  return (
    <section
      id="rules"
      className="relative z-30 mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6"
    >
      <Reveal>
        <div className="rounded-3xl border border-sky-400/20 bg-[#060E1D]/92 p-6 backdrop-blur-md sm:p-10">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-sky-400/15 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-[var(--font-mono)] text-xs tracking-[0.24em] text-[var(--cyan-cad)] uppercase">
                PROTOCOLS &amp; HOSPITALITY
              </p>
              <h2
                className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl"
                style={{ fontFamily: "var(--font-tech)" }}
              >
                Rules &amp; Eligibility
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PPT_TEMPLATE_PATH}
                download={PPT_TEMPLATE_FILENAME}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 font-[var(--font-mono)] text-xs text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Round 1 PPT Template</span>
              </a>

              <a
                href={ROUND1_PS_PDF_PATH}
                download={ROUND1_PS_PDF_FILENAME}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/10 px-4 py-2 font-[var(--font-mono)] text-xs text-blue-300 transition hover:bg-blue-500/20"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Round 1 Problem Statements</span>
              </a>

              <button
                type="button"
                onClick={onOpenRules}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--cyan-cad)]/70 bg-sky-400/15 px-5 py-2 font-[var(--font-mono)] text-xs font-semibold text-[var(--cyan-cad)] transition hover:bg-[var(--cyan-cad)] hover:text-[#040812]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>View Full Rules</span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 text-sm text-slate-300 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-sky-400/15 bg-[#0A1628]/80 p-4">
              <h3 className="font-[var(--font-tech)] text-xs font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Team Rules
              </h3>
              <p className="mt-2 leading-relaxed">
                Teams of 3 to 4 current engineering students (cross-college
                allowed). One track (Mechanical, Civil, EEE, or ECE) throughout
                all 3 rounds.
              </p>
            </div>

            <div className="rounded-xl border border-sky-400/15 bg-[#0A1628]/80 p-4">
              <h3 className="font-[var(--font-tech)] text-xs font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Round 1 &amp; 2 (Online)
              </h3>
              <p className="mt-2 leading-relaxed">
                Free online rounds: Round 1 Open Challenge (ends 2 Jan 2027) and
                Round 2 Concept Arena (4–18 Jan 2027). 32 teams shortlist.
              </p>
            </div>

            <div className="rounded-xl border border-sky-400/15 bg-[#0A1628]/80 p-4">
              <h3 className="font-[var(--font-tech)] text-xs font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Round 3 (Offline Finals)
              </h3>
              <p className="mt-2 leading-relaxed">
                24-hour offline hackathon at CEG, Anna University on 29–30 Jan
                2027 with a live mid-hackathon challenge.
              </p>
            </div>

            <div className="rounded-xl border border-sky-400/15 bg-[#0A1628]/80 p-4">
              <h3 className="font-[var(--font-tech)] text-xs font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Travel &amp; Accommodation
              </h3>
              <p className="mt-2 leading-relaxed">
                Accommodation provided for Jan 29 night (minimal fee) with food
                and refreshments throughout. Contact:{" "}
                <a
                  href={`tel:${EVENT_CONTACTS.accommodationPhone.replace(/\s+/g, "")}`}
                  className="font-[var(--font-mono)] text-xs text-emerald-300 hover:underline"
                >
                  {EVENT_CONTACTS.accommodationPhone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
