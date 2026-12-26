import { PageId } from "../types";
import { pageIdToPath } from "../data/seoData";
import { Clock, ShieldCheck, Heart, ArrowRight } from "lucide-react";

interface FooterProps {
  onNavigate: (pageId: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const toolLinks: { id: PageId; label: string }[] = [
    { id: "pdf-toolkit", label: "PDF Toolkit" },
    { id: "pdf-compressor", label: "PDF Compressor" },
    { id: "pdf-to-word", label: "PDF to Word" },
    { id: "image-compressor", label: "Image Compressor" },
    { id: "image-resizer", label: "Image Resizer" },
    { id: "jpg-to-png", label: "JPG to PNG" },
    { id: "png-to-jpg", label: "PNG to JPG" },
    { id: "file-converter", label: "File Converter" },
    { id: "qr-generator", label: "QR Code Generator" },
    { id: "ai-text-tools", label: "AI Writing Tools" },
    { id: "seo-optimizer", label: "SEO Optimizer" },
  ];

  const legalLinks: { id: PageId; label: string }[] = [
    { id: "all-tools", label: "All Tools" },
    { id: "about", label: "About Us" },
    { id: "contact", label: "Contact Us" },
    { id: "privacy", label: "Privacy Policy" },
    { id: "terms", label: "Terms of Service" },
    { id: "disclaimer", label: "Disclaimer" },
  ];

  return (
    <footer className="w-full bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 transition-all pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Core Description Column */}
        <div className="md:col-span-4 space-y-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
            }}
            className="inline-flex items-center gap-2 cursor-pointer group"
          >
            <img
              src="/favicon.png"
              alt="PureTool Logo"
              className="h-8 w-8 rounded-lg object-contain shadow-xs group-hover:scale-105 transition-all duration-300"
            />
            <span className="font-display text-sm font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 transition">
              PureTool
            </span>
          </a>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
            PureTool offers 11 free browser utilities covering PDF editing, compression, PDF-to-Word text extraction, image optimization, format conversions, static QR codes, AI writing, and SEO setup—with no registration required.
          </p>

          <div className="flex flex-wrap gap-4 text-slate-400 text-3xs pt-2">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-indigo-500" /> Local File Processing
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4 text-indigo-500" /> Free &amp; No Sign-Up
            </span>
          </div>
        </div>

        {/* Tools Shortcut Quick Links */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-3xs font-bold font-mono text-slate-400 uppercase tracking-widest">
            All Utilities
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {toolLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={pageIdToPath(link.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className="text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 cursor-pointer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company & Legal Links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-3xs font-bold font-mono text-slate-400 uppercase tracking-widest">
            Information
          </h4>
          <ul className="space-y-2.5">
            {legalLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={pageIdToPath(link.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className="text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 cursor-pointer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Feedback / Suggest a Tool */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-3xs font-bold font-mono text-slate-400 uppercase tracking-widest">
            Feedback
          </h4>
          <p className="text-3xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Found a bug or want to request a new browser utility? Send a message directly to the PureTool team.
          </p>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("contact");
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-3xs font-bold transition shadow-2xs"
          >
            Contact Support <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <hr className="my-10 border-slate-200/40 dark:border-slate-900 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" />

      {/* Copyright row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-3xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
        <span>© {currentYear} PureTool. All Rights Reserved.</span>
        <span className="flex items-center gap-1.5 leading-none">
          Built with <Heart className="h-3 w-3 text-rose-500 fill-rose-500" /> for fast, private web workflows
        </span>
      </div>
    </footer>
  );
}
