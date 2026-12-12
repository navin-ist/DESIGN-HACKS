import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { HeroCubeStage3D } from "./components/engineering/HeroCubeStage3D";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { RulesModal } from "./components/modals/RulesModal";
import { ROUTE_SECTION_MAP } from "./config/eventConfig";
import { useLenisGsap } from "./hooks/useLenisGsap";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { AboutPage } from "./pages/AboutPage";
import { AboutAndGallerySection } from "./sections/AboutAndGallerySection";
import { FaqSection } from "./sections/FaqSection";
import { HeroAndCountdownSection } from "./sections/HeroAndCountdownSection";
import { MentorshipBannerSection } from "./sections/MentorshipBannerSection";
import { PrizesSection } from "./sections/PrizesSection";
import { RulesSummarySection } from "./sections/RulesSummarySection";
import { TimelineSection } from "./sections/TimelineSection";
import { TracksShowcaseSection } from "./sections/TracksShowcaseSection";

function AppShell() {
  const reducedMotion = useReducedMotion();
  const [rulesOpen, setRulesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lenisRef = useLenisGsap({
    reducedMotion,
    paused: mobileMenuOpen,
  });

  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = useCallback(
    (sectionId: string) => {
      setRulesOpen(false);
      const target = document.getElementById(sectionId);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -76 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenisRef],
  );

  const scrollToTop = useCallback(() => {
    if (location.pathname !== "/") {
      navigate("/");
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [lenisRef, location.pathname, navigate]);

  useEffect(() => {
    const routeMeta = ROUTE_SECTION_MAP[location.pathname];
    document.title = routeMeta?.title ?? "Design Hacks 2027 | CEG TECH FORUM";

    if (location.pathname === "/about") {
      window.scrollTo(0, 0);
      return;
    }

    if (routeMeta?.openRules) {
      setRulesOpen(true);
      return;
    }

    if (routeMeta?.sectionId) {
      const timer = window.setTimeout(() => scrollToSection(routeMeta.sectionId!), 80);
      return () => window.clearTimeout(timer);
    }

    if (location.pathname === "/" && location.hash) {
      const id = location.hash.replace("#", "");
      const timer = window.setTimeout(() => scrollToSection(id), 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname, location.hash, scrollToSection]);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg-void)] text-[var(--text-ivory)]">
      {/* Exact Reference-Based 3D Glass Cube, Orbit Rings & Engineering Audio */}
      <HeroCubeStage3D />

      {/* Global Navigation */}
      <Navbar
        onOpenRules={() => setRulesOpen(true)}
        onScrollToSection={scrollToSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <Routes>
        {[
          "/",
          "/tracks",
          "/prizes",
          "/timeline",
          "/rules",
          "/mentorship",
          "/faqs",
          "/contact",
        ].map((path) => (
          <Route
            key={path}
            path={path}
            element={
              <main>
                <HeroAndCountdownSection
                  onOpenRules={() => setRulesOpen(true)}
                  onExploreClick={() => navigate("/tracks")}
                  onKnowMoreClick={() => navigate("/about")}
                />
                <AboutAndGallerySection />
                <TracksShowcaseSection />
                <PrizesSection />
                <TimelineSection />
                <MentorshipBannerSection />
                <FaqSection />
                <RulesSummarySection onOpenRules={() => setRulesOpen(true)} />
              </main>
            }
          />
        ))}
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer
        onOpenRules={() => setRulesOpen(true)}
        onScrollToSection={scrollToSection}
      />

      <ScrollToTop onScrollTop={scrollToTop} />

      <RulesModal open={rulesOpen} onOpenChange={setRulesOpen} />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
