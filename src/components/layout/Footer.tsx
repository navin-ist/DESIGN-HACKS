import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Mail, Phone, Send } from "lucide-react";
import {
  EVENT_CONTACTS,
  EXTERNAL_LINKS,
  FORMSUBMIT_ENDPOINT,
  MENTOR_FORM_URL_FOOTER,
} from "../../config/eventConfig";

interface FooterProps {
  onOpenRules: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Footer({ onOpenRules }: FooterProps) {
  const [querySubmitted, setQuerySubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const iframeFormRef = useRef<HTMLFormElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("querysubmitted") === "true") {
      setQuerySubmitted(true);
    }
  }, [location.search]);

  const ajaxEndpoint = FORMSUBMIT_ENDPOINT.replace(
    "https://formsubmit.co/",
    "https://formsubmit.co/ajax/",
  );

  const handleQuerySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const cleanEmail = email.trim();
    const cleanQuery = query.trim();
    if (!cleanEmail || !cleanQuery) return;

    setSubmitting(true);
    setSubmitError(null);
    setQuerySubmitted(false);

    try {
      const res = await fetch(ajaxEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: cleanEmail,
          _replyto: cleanEmail,
          message: cleanQuery,
          Source: "Design Hacks 2027 Site - Footer Query Response",
          _subject: "Design Hacks 2027 - Website form - New Submission",
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        success?: string | boolean;
      };
      if (res.ok && (data.success === true || data.success === "true")) {
        setQuerySubmitted(true);
        setEmail("");
        setQuery("");
        return;
      }

      // Fallback: submit via hidden iframe form POST (supports FormSubmit activation & localhost)
      if (iframeFormRef.current) {
        iframeFormRef.current.submit();
        setQuerySubmitted(true);
        setEmail("");
        setQuery("");
        return;
      }

      throw new Error("Failed to send query");
    } catch {
      if (iframeFormRef.current) {
        iframeFormRef.current.submit();
        setQuerySubmitted(true);
        setEmail("");
        setQuery("");
      } else {
        setSubmitError(
          "Could not send right now. Please email designhacks@cegtechforum.in directly.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="footer"
      className="relative z-30 border-t border-sky-400/20 bg-gradient-to-b from-[#061022] via-[#040914] to-[#02050B] text-slate-100"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: CTF Emblem & Ask Us Form */}
          <div className="space-y-5">
            <a
              href={EXTERNAL_LINKS.ctfPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3.5 transition hover:opacity-90"
            >
              <img
                src="/ctf-footer-logo.png"
                alt="CTF — CEG Tech Forum"
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="font-[var(--font-tech)] text-sm font-bold tracking-wider uppercase">
                  CEG Tech Forum
                </p>
                <p className="font-[var(--font-mono)] text-[11px] text-slate-400">
                  Anna University, Chennai
                </p>
              </div>
            </a>

            <div className="rounded-2xl border border-sky-400/20 bg-[#081224]/90 p-5">
              <h3 className="mb-3 font-[var(--font-tech)] text-sm font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Ask Us
              </h3>

              {querySubmitted && (
                <div
                  role="status"
                  className="mb-3 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300"
                >
                  Thank you! Your query has been submitted to designhacks@cegtechforum.in.
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mb-3 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
                >
                  {submitError}
                </div>
              )}

              <form onSubmit={handleQuerySubmit} className="space-y-3">
                <div>
                  <label htmlFor="footer-email" className="sr-only">
                    Your Email
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    name="Email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full rounded-lg border border-sky-400/20 bg-[#040914] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[var(--cyan-cad)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="footer-query" className="sr-only">
                    Your Query
                  </label>
                  <textarea
                    id="footer-query"
                    name="Query"
                    required
                    rows={3}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Your Query"
                    className="w-full resize-none rounded-lg border border-sky-400/20 bg-[#040914] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[var(--cyan-cad)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--cyan-cad)]/60 bg-[var(--cyan-cad)]/15 px-4 py-2.5 font-[var(--font-mono)] text-xs font-semibold tracking-wider text-[var(--cyan-cad)] uppercase transition hover:bg-[var(--cyan-cad)] hover:text-[#040812] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? "Sending..." : "Send"}</span>
                </button>
              </form>

              {/* Hidden background fallback form for FormSubmit standard POST */}
              <iframe
                name="askus-bg-frame"
                title="Background query submission"
                className="hidden"
              />
              <form
                ref={iframeFormRef}
                action={FORMSUBMIT_ENDPOINT}
                method="POST"
                target="askus-bg-frame"
                className="hidden"
              >
                <input type="hidden" name="email" value={email.trim()} />
                <input type="hidden" name="_replyto" value={email.trim()} />
                <input type="hidden" name="message" value={query.trim()} />
                <input
                  type="hidden"
                  name="Source"
                  value="Design Hacks 2027 Site - Footer Query Response"
                />
                <input
                  type="hidden"
                  name="_subject"
                  value="Design Hacks 2027 - Website form - New Submission"
                />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
              </form>
            </div>
          </div>

          {/* Column 2: Kurukshetra '27 & Quick Links */}
          <div className="space-y-3">
            <a
              href={EXTERNAL_LINKS.kurukshetra}
              target="_blank"
              rel="noopener noreferrer"
              className="-mt-2 inline-block transition hover:opacity-90"
            >
              <img
                src="/about-kurukshetra-logo.png"
                alt="Kurukshetra — The Battle of Brains"
                className="h-18 w-auto object-contain sm:h-20"
              />
            </a>

            <div>
              <h3 className="mb-3 font-[var(--font-tech)] text-sm font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Quick Links
              </h3>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/about")}
                    className="transition hover:text-[var(--cyan-cad)]"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/prizes")}
                    className="transition hover:text-[var(--cyan-cad)]"
                  >
                    Prizes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/tracks")}
                    className="transition hover:text-[var(--cyan-cad)]"
                  >
                    Tracks
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/faqs")}
                    className="transition hover:text-[var(--cyan-cad)]"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate("/timeline")}
                    className="transition hover:text-[var(--cyan-cad)]"
                  >
                    Timeline
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      navigate("/rules");
                      onOpenRules();
                    }}
                    className="transition hover:text-[var(--cyan-cad)]"
                  >
                    Rules
                  </button>
                </li>
                <li>
                  <a
                    href={MENTOR_FORM_URL_FOOTER}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 transition hover:underline"
                  >
                    Call for Mentors
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Get in Touch & Coordinators */}
          <div className="space-y-5">
            <div>
              <h3 className="mb-3 font-[var(--font-tech)] text-sm font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Get in Touch
              </h3>
              <div className="space-y-2 text-sm text-slate-300">
                <a
                  href={`mailto:${EVENT_CONTACTS.email}`}
                  className="flex items-center gap-2 transition hover:text-[var(--cyan-cad)]"
                >
                  <Mail className="h-4 w-4 text-[var(--cyan-cad)]" />
                  <span>{EVENT_CONTACTS.email}</span>
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: "Instagram", href: EXTERNAL_LINKS.instagram },
                  { label: "Facebook", href: EXTERNAL_LINKS.facebook },
                  { label: "X / Twitter", href: EXTERNAL_LINKS.twitterX },
                  { label: "LinkedIn", href: EXTERNAL_LINKS.linkedin },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-sky-400/20 bg-[#081224] px-3 py-1 font-[var(--font-mono)] text-[11px] text-slate-300 transition hover:border-[var(--cyan-cad)] hover:text-[var(--cyan-cad)]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-[var(--font-tech)] text-sm font-semibold tracking-wider text-[var(--cyan-cad)] uppercase">
                Contact Us
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {EVENT_CONTACTS.coordinators.map((c) => (
                  <li key={c.phone} className="flex items-center justify-between gap-2">
                    <span className="text-slate-100">{c.name}</span>
                    <a
                      href={`tel:${c.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-xs text-[var(--cyan-cad)] hover:underline"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{c.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-sky-400/15 pt-6 font-[var(--font-mono)] text-xs text-slate-400 sm:flex-row">
          <a
            href={EXTERNAL_LINKS.ctfPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--cyan-cad)] hover:underline"
          >
            Design Hacks 2027
          </a>
          <a
            href={EXTERNAL_LINKS.ctfPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-slate-100"
          >
            © CEG Tech Forum 2026
          </a>
        </div>
      </div>
    </footer>
  );
}
