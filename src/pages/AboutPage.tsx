import { useNavigate } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ABOUT_PAGE_BLOCKS } from "../data/about";

export function AboutPage() {
  const navigate = useNavigate();

  return (
    <main className="relative z-30 mx-auto min-h-screen max-w-5xl px-4 pt-28 pb-20 sm:px-6">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="mb-8 inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-[#0A1628]/90 px-4 py-2 font-[var(--font-mono)] text-xs tracking-wider text-[var(--cyan-cad)] uppercase transition hover:border-[var(--cyan-cad)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Home</span>
      </button>

      <div className="mb-12">
        <p className="font-[var(--font-mono)] text-xs tracking-[0.24em] text-emerald-300 uppercase">
          CEG TECH FORUM • ANNA UNIVERSITY
        </p>
        <h1
          className="mt-2 text-3xl font-black text-slate-50 sm:text-5xl"
          style={{ fontFamily: "var(--font-tech)" }}
        >
          About Design Hacks 2027, CTF &amp; Kurukshetra
        </h1>
      </div>

      <div className="space-y-10">
        {ABOUT_PAGE_BLOCKS.map((block, idx) => (
          <article
            key={block.id}
            className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-sky-400/20 bg-[#060E1D]/92 p-6 backdrop-blur-md md:grid-cols-12 md:p-8"
          >
            <div
              className={`md:col-span-5 ${idx % 2 === 1 ? "md:order-2" : ""}`}
            >
              <div className="cad-grid-bg flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border border-sky-400/25 bg-[#081326] p-3">
                {block.imageSrc && (
                  <img
                    src={block.imageSrc}
                    alt={block.imageAlt ?? block.title}
                    className="h-full w-full object-contain"
                  />
                )}
              </div>
            </div>

            <div
              className={`md:col-span-7 ${idx % 2 === 1 ? "md:order-1" : ""}`}
            >
              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.2em] text-[var(--cyan-cad)] uppercase">
                {block.eyebrow}
              </span>
              <h2
                className="mt-1.5 text-2xl font-bold text-slate-50 sm:text-3xl"
                style={{ fontFamily: "var(--font-tech)" }}
              >
                {block.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {block.body}
              </p>

              {block.points && (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-200">
                  {block.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}

              {block.ctaLabel && block.ctaUrl && (
                <a
                  href={block.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-5 py-2 font-[var(--font-mono)] text-xs font-semibold text-emerald-300 transition hover:bg-emerald-400 hover:text-[#040812]"
                >
                  <span>{block.ctaLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
