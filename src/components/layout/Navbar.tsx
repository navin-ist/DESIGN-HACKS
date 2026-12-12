import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Award,
  BookOpen,
  Calendar,
  Compass,
  HelpCircle,
  Layers,
  Mail,
  Menu,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { EXTERNAL_LINKS, NAV_ITEMS } from "../../config/eventConfig";
import { EngineeringAudioController } from "../audio/EngineeringAudioController";

interface NavbarProps {
  onOpenRules: () => void;
  onScrollToSection: (sectionId: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const NAV_ICONS: Record<string, typeof Compass> = {
  About: BookOpen,
  Prizes: Award,
  Tracks: Layers,
  Timeline: Calendar,
  Rules: ShieldCheck,
  Mentorship: Users,
  FAQs: HelpCircle,
  Contact: Mail,
};

export function Navbar({
  onOpenRules,
  onScrollToSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    if ("isRulesModal" in item && item.isRulesModal) {
      navigate("/rules");
      onOpenRules();
      return;
    }

    if (item.path.startsWith("/#") && "targetId" in item) {
      if (location.pathname !== "/") {
        navigate(item.path);
      } else {
        onScrollToSection(item.targetId);
      }
      return;
    }

    if ("targetId" in item && location.pathname === item.path) {
      onScrollToSection(item.targetId);
    } else {
      navigate(item.path);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border-gold-hairline)] bg-[#040914]/92 shadow-[0_8px_32px_rgba(2,6,23,0.65)] backdrop-blur-xl"
            : "border-b border-sky-400/10 bg-gradient-to-b from-[#040812]/90 via-[#040812]/60 to-transparent backdrop-blur-sm"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8"
        >
          {/* Left: CTF Brand Logo */}
          <a
            href={EXTERNAL_LINKS.ctfHome}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex shrink-0 items-center transition duration-200 hover:opacity-90"
          >
            <img
              src="/ctf-navbar-logo.png"
              alt="CEG Tech Forum — An ISO 9001:2015 certified organisation"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>

          {/* Desktop Nav Links + Sound Toggle after Contact + Mobile Hamburger */}
          <div className="flex items-center gap-2 xl:gap-3">
            <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className="relative px-3 py-2 font-[var(--font-mono)] text-xs font-medium tracking-[0.14em] text-slate-200 uppercase transition-colors duration-200 after:absolute after:right-3 after:bottom-1 after:left-3 after:h-[1.5px] after:origin-center after:scale-x-0 after:bg-[var(--cyan-cad)] after:transition-transform after:duration-200 hover:text-[var(--cyan-cad)] hover:after:scale-x-100"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <EngineeringAudioController />

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="flex items-center gap-2 rounded-lg border border-sky-400/30 bg-[#0A1628]/90 px-4 py-2 font-[var(--font-mono)] text-xs font-semibold tracking-wider text-slate-100 transition hover:border-[var(--cyan-cad)] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4 text-[var(--cyan-cad)]" />
              ) : (
                <Menu className="h-4 w-4 text-[var(--cyan-cad)]" />
              )}
              <span>MENU</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
          className="cad-grid-bg fixed inset-0 z-50 flex flex-col justify-between bg-[#040812]/96 px-6 pt-20 pb-8 backdrop-blur-xl lg:hidden"
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close Menu"
            className="absolute top-4 right-4 flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-[#0A1628] px-3.5 py-2 font-[var(--font-mono)] text-xs text-slate-200 hover:border-[var(--cyan-cad)] hover:text-[var(--cyan-cad)]"
          >
            <X className="h-4 w-4" />
            <span>CLOSE</span>
          </button>

          <ul className="grid grid-cols-1 gap-2 overflow-y-auto py-2">
            {NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.label] ?? Compass;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className="flex w-full items-center gap-3.5 rounded-xl border border-sky-400/15 bg-[#091426]/90 px-4 py-3.5 text-left font-[var(--font-mono)] text-xs font-medium tracking-widest text-slate-100 uppercase transition hover:border-[var(--cyan-cad)] hover:text-[var(--cyan-cad)]"
                  >
                    <Icon className="h-4 w-4 text-[var(--cyan-cad)]" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-sky-400/15 pt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/about");
              }}
              className="font-[var(--font-mono)] text-xs tracking-wider text-[var(--cyan-cad)] underline-offset-4 hover:underline"
            >
              Read Full Story on /about →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
