import { useCallback, useEffect, useRef } from "react";
import { Download, ExternalLink, ShieldCheck, X } from "lucide-react";
import {
  PPT_TEMPLATE_FILENAME,
  PPT_TEMPLATE_PATH,
  ROUND1_PS_PDF_FILENAME,
  ROUND1_PS_PDF_PATH,
  UNSTOP_REGISTRATION_URL,
} from "../../config/eventConfig";
import { RULES_SECTIONS } from "../../data/rules";

interface RulesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RulesModal({ open, onOpenChange }: RulesModalProps) {
  const pushedHistoryRef = useRef(false);

  const closeCleanly = useCallback(() => {
    if (pushedHistoryRef.current && window.history.state?.rulesModal) {
      pushedHistoryRef.current = false;
      window.history.back();
      return;
    }
    onOpenChange(false);
  }, [onOpenChange]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!window.history.state?.rulesModal) {
      window.history.pushState({ rulesModal: true }, "");
      pushedHistoryRef.current = true;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCleanly();
      }
    };

    const onPopState = () => {
      pushedHistoryRef.current = false;
      onOpenChange(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [open, onOpenChange, closeCleanly]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
      aria-describedby="rules-modal-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCleanly();
      }}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#02050B]/85 px-3 pt-20 pb-4 backdrop-blur-md sm:px-6 sm:pt-24 sm:pb-6"
    >
      <div
        data-lenis-prevent
        className="flex max-h-[calc(100dvh-7rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-sky-400/30 bg-[#071022] text-slate-100 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sky-400/20 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[var(--cyan-cad)]" />
            <h2
              id="rules-modal-title"
              className="text-lg font-bold tracking-wide text-slate-100 sm:text-xl"
              style={{ fontFamily: "var(--font-tech)" }}
            >
              Rules &amp; Eligibility
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCleanly}
            aria-label="Close Rules Modal"
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-[#0A1628] px-3 py-1.5 font-[var(--font-mono)] text-xs text-slate-200 transition hover:border-[var(--cyan-cad)] hover:text-[var(--cyan-cad)]"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        <p id="rules-modal-desc" className="sr-only">
          Official Design Hacks 2027 eligibility criteria, Round 1, Round 2, and
          Round 3 rules, team formation, and accommodation details.
        </p>

        {/* Scrollable Body */}
        <div
          data-lenis-prevent
          className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-300"
        >
          {RULES_SECTIONS.map((section) => (
            <div
              key={section.id}
              className="rounded-xl border border-sky-400/15 bg-[#0A1628]/80 p-4 sm:p-5"
            >
              <h3 className="mb-3 font-[var(--font-tech)] text-sm font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                {section.title}
              </h3>
              <ol className="list-decimal space-y-2 pl-5 text-slate-200">
                {section.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ol>

              {(section.hasTemplateDownload || section.hasRegisterCta) && (
                <div className="mt-4 flex flex-wrap items-center gap-3 pt-2">
                  {section.hasTemplateDownload && (
                    <>
                      <a
                        href={PPT_TEMPLATE_PATH}
                        download={PPT_TEMPLATE_FILENAME}
                        className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-4 py-2 font-[var(--font-mono)] text-xs text-emerald-300 transition hover:bg-emerald-500/25"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download Round 1 PPT Template</span>
                      </a>
                      <a
                        href={ROUND1_PS_PDF_PATH}
                        download={ROUND1_PS_PDF_FILENAME}
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-400/35 bg-blue-500/12 px-4 py-2 font-[var(--font-mono)] text-xs text-blue-300 transition hover:bg-blue-500/25"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Round 1 Problem Statements (PDF)</span>
                      </a>
                    </>
                  )}
                  {section.hasRegisterCta && (
                    <a
                      href={UNSTOP_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--cyan-cad)]/70 bg-[var(--cyan-cad)]/90 px-5 py-2 font-[var(--font-mono)] text-xs font-bold text-[#040812] transition hover:bg-[var(--cyan-cad)]"
                    >
                      <span>Register</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Close Strip */}
        <div className="flex items-center justify-end border-t border-sky-400/20 bg-[#040914] px-6 py-3">
          <button
            type="button"
            onClick={closeCleanly}
            className="rounded-lg border border-sky-400/25 px-5 py-1.5 font-[var(--font-mono)] text-xs tracking-wider text-slate-200 uppercase transition hover:border-[var(--cyan-cad)] hover:text-[var(--cyan-cad)]"
          >
            Back to Page
          </button>
        </div>
      </div>
    </div>
  );
}
