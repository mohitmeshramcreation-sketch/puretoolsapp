import { PageId } from "../types";
import { Fingerprint, Lock, Zap, Award } from "lucide-react";

interface AboutProps {
  onNavigate: (pageId: PageId) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div id="about_us_page" className="max-w-4xl mx-auto py-12 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About PureTool
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Built and maintained by PureTool, our platform provides free, registration-free browser utilities focused on speed, simplicity, and honest privacy practices.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 relative overflow-hidden shadow-xs space-y-5">
        <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-full blur-2xl -z-10" />

        <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white">
          Why We Built Privacy-First Browser Tools
        </h2>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Many online file converters require account sign-ups, enforce strict daily quotas, or upload sensitive personal and business documents to remote servers just to merge a PDF or resize a photo.
        </p>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          PureTool keeps file processing directly inside your browser whenever possible. PDF merging, splitting, compression, PDF-to-Word text extraction (via PDF.js), image compression and resizing, format conversion, and static QR code generation all run locally in your tab with zero file uploads. Only the optional AI Writing Tools send submitted text prompts to our server-side Gemini API endpoint to generate responses.
        </p>
      </div>

      {/* Core values block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {[
          {
            title: "Local File Processing",
            desc: "For PDF, image, converter, and QR tools, your files are read inside local browser memory and cleared when you close or reload the tab.",
            icon: Lock,
          },
          {
            title: "No Artificial Queues",
            desc: "Process files without hitting login walls, download wait timers, or watermarks on your outputs.",
            icon: Zap,
          },
          {
            title: "No Account Required",
            desc: "Open any utility directly and finish your task with no sign-up, password, or email verification.",
            icon: Fingerprint,
          },
          {
            title: "Clear, Honest Disclosures",
            desc: "We clearly note where browser processing has limits—such as scanned PDFs or image-heavy PDF compression—and keep pages free via non-intrusive ads.",
            icon: Award,
          },
        ].map((val, idx) => {
          const IconComponent = val.icon;
          return (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 p-6 rounded-2xl flex items-start gap-4"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white dark:bg-slate-900 text-indigo-500 shadow-3xs shrink-0">
                <IconComponent className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">{val.title}</h3>
                <p className="text-3xs text-slate-500 dark:text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        <a
          href="/all-tools"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("all-tools");
          }}
          className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition cursor-pointer"
        >
          Explore All Tools
        </a>
        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("contact");
          }}
          className="px-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl transition cursor-pointer"
        >
          Contact PureTool Team
        </a>
      </div>
    </div>
  );
}
