import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

interface ScrollToTopProps {
  onScrollTop: () => void;
}

export function ScrollToTop({ onScrollTop }: ScrollToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onScrollTop}
      aria-label="Scroll to top"
      className="fixed right-5 bottom-5 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/35 bg-[#071022]/90 text-[var(--cyan-cad)] shadow-lg backdrop-blur-md transition hover:border-[var(--cyan-cad)] hover:bg-[var(--cyan-cad)]/15"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
