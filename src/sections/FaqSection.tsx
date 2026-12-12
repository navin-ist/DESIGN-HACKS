import { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import {
  FAQ_CATEGORIES,
  FAQS,
  type FaqCategory,
} from "../data/faqs";

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>("ALL");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    selectedCategory === "ALL"
      ? FAQS
      : FAQS.filter((item) => item.category === selectedCategory);

  const visibleFaqs =
    selectedCategory === "ALL" && !showAll ? filtered.slice(0, 7) : filtered;

  return (
    <section
      id="faqs"
      className="relative z-30 mx-auto w-full max-w-4xl px-4 py-20 sm:px-6"
    >
      <Reveal>
        <div className="mb-10 text-center">
          <h2
            className="text-3xl font-bold text-slate-50 sm:text-4xl"
            style={{ fontFamily: "var(--font-tech)" }}
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Decode everything about Design Hacks 2027 — tracks, rounds, rules,
            and logistics.
          </p>
        </div>
      </Reveal>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="mb-8 flex flex-wrap items-center justify-center gap-2"
      >
        {FAQ_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(category);
                if (category !== "ALL") setShowAll(false);
              }}
              className={`rounded-lg border px-4 py-1.5 font-[var(--font-mono)] text-[11px] tracking-wider uppercase transition ${
                active
                  ? "border-[var(--cyan-cad)] bg-sky-400/15 text-[var(--cyan-cad)]"
                  : "border-sky-400/15 bg-[#060E1D]/85 text-slate-300 hover:border-sky-400/40 hover:text-slate-100"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <Accordion.Root type="single" collapsible className="space-y-3">
        {visibleFaqs.map((faq) => (
          <Accordion.Item
            key={faq.id}
            value={faq.id}
            className="overflow-hidden rounded-2xl border border-sky-400/20 bg-[#060E1D]/92 backdrop-blur-md transition data-[state=open]:border-[var(--cyan-cad)]/65"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-100 transition hover:text-[var(--cyan-cad)] sm:px-6 sm:text-base">
                <span>{faq.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--cyan-cad)] transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="border-t border-sky-400/10 px-5 py-4 text-sm leading-relaxed text-slate-300 sm:px-6">
              {faq.answer}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>

      {/* SHOW ALL / SHOW LESS Toggle */}
      {selectedCategory === "ALL" && filtered.length > 7 && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-xl border border-sky-400/35 bg-[#0A1628]/90 px-6 py-2.5 font-[var(--font-mono)] text-xs tracking-widest text-[var(--cyan-cad)] uppercase transition hover:border-[var(--cyan-cad)]"
          >
            {showAll ? "SHOW LESS" : `SHOW ALL (${filtered.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
