import { useState } from "react";
import { ChevronDown, CheckCircle2, HelpCircle } from "lucide-react";
import { PageId } from "../types";
import { PAGE_SEO } from "../data/seoData";

interface ToolSEOContentProps {
  pageId: PageId;
  placement: "header" | "details";
}

const TOOL_PAGE_IDS: ReadonlySet<PageId> = new Set([
  "pdf-toolkit",
  "pdf-compressor",
  "image-compressor",
  "image-resizer",
  "jpg-to-png",
  "png-to-jpg",
  "pdf-to-word",
  "file-converter",
  "qr-generator",
  "ai-text-tools",
]);

export default function ToolSEOContent({ pageId, placement }: ToolSEOContentProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!TOOL_PAGE_IDS.has(pageId)) return null;
  const cfg = PAGE_SEO[pageId];
  if (!cfg) return null;

  if (placement === "header") {
    return (
      <div className="max-w-3xl mx-auto text-center mb-8 space-y-2.5">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {cfg.h1}
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          {cfg.subtitle}
        </p>
      </div>
    );
  }

  const hasSteps = Boolean(cfg.steps && cfg.steps.length > 0);
  const hasNotes = Boolean(cfg.notes && cfg.notes.length > 0);
  const hasFaqs = Boolean(cfg.faqs && cfg.faqs.length > 0);

  if (!hasSteps && !hasNotes && !hasFaqs) return null;

  return (
    <div className="max-w-4xl mx-auto mt-14 space-y-10">
      {hasSteps && (
        <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
            How to Use {cfg.label}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.steps!.map((step, idx) => (
              <div key={step.title} className="space-y-2">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-sm font-bold">
                  {idx + 1}
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {hasNotes && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cfg.notes!.map((note) => (
            <div
              key={note.title}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 space-y-2 shadow-sm"
            >
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {note.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {note.detail}
              </p>
            </div>
          ))}
        </section>
      )}

      {hasFaqs && (
        <section className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {cfg.faqs!.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180 text-indigo-600 dark:text-indigo-400" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
