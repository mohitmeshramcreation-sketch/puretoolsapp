import { useState } from "react";
import { PageId, ToolItem } from "../types";
import { pageIdToPath } from "../data/seoData";
import {
  Search,
  Layers,
  Minimize,
  FileCode,
  QrCode,
  ClipboardList,
  Sparkles,
  Star,
  ShieldCheck,
  FileDown,
  Maximize2,
  Image,
  FileText,
} from "lucide-react";

interface AllToolsProps {
  onNavigate: (pageId: PageId) => void;
}

export default function AllTools({ onNavigate }: AllToolsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | "PDF" | "Image" | "Format" | "Marketing" | "AI">("All");

  const tools: ToolItem[] = [
    {
      id: "pdf-toolkit",
      name: "PDF Toolkit",
      category: "PDF",
      description: "Merge multiple PDFs, split page ranges, compress streams, or compile JPG, PNG, and WebP images into A4 PDFs locally in your browser.",
      keywords: ["pdf tools online", "pdf merge", "pdf split", "image to pdf"],
      icon: "Layers",
      popular: true,
    },
    {
      id: "pdf-compressor",
      name: "PDF Compressor",
      category: "PDF",
      description: "Reduce PDF file size privately in your browser by cleaning metadata and optimizing internal object streams with zero uploads.",
      keywords: ["compress pdf online", "reduce pdf size", "pdf optimizer"],
      icon: "FileDown",
    },
    {
      id: "pdf-to-word",
      name: "PDF to Word Converter",
      category: "PDF",
      description: "Extract real selectable text from PDF files page by page using PDF.js and download an editable Word-compatible (.doc) file.",
      keywords: ["pdf to word", "extract pdf text", "pdf to doc"],
      icon: "FileText",
      popular: true,
    },
    {
      id: "image-compressor",
      name: "Image Compressor",
      category: "Image",
      description: "Compress JPG, PNG, and WebP images in bulk right inside your browser with adjustable quality, dimension scaling, and format options.",
      keywords: ["image compressor", "compress png", "compress jpeg", "compress webp"],
      icon: "Minimize",
      popular: true,
    },
    {
      id: "image-resizer",
      name: "Image Resizer",
      category: "Image",
      description: "Proportionally scale JPG, PNG, and WebP photo dimensions by percentage in bulk while keeping aspect ratios locked.",
      keywords: ["image resizer", "resize photo", "scale image dimensions"],
      icon: "Maximize2",
    },
    {
      id: "jpg-to-png",
      name: "JPG to PNG Converter",
      category: "Format",
      description: "Convert JPG and JPEG photos into lossless PNG files privately in your browser with no watermarks or daily limits.",
      keywords: ["jpg to png", "jpeg to png", "image converter"],
      icon: "Image",
    },
    {
      id: "png-to-jpg",
      name: "PNG to JPG Converter",
      category: "Format",
      description: "Convert transparent PNG graphics and screenshots into clean JPG files with an automatic white background fill.",
      keywords: ["png to jpg", "png to jpeg", "transparent png"],
      icon: "Image",
    },
    {
      id: "file-converter",
      name: "Universal File Converter",
      category: "Format",
      description: "Convert WebP to JPG, PNG/JPG images, or turn plain text (.txt) files into formatted A4 PDF documents locally.",
      keywords: ["convert files online", "webp to jpg", "txt to pdf"],
      icon: "FileCode",
    },
    {
      id: "qr-generator",
      name: "QR Code Generator",
      category: "Marketing",
      description: "Generate static, never-expiring QR codes for URLs, WiFi networks, emails, phone numbers, and text as crisp PNGs up to 1000px.",
      keywords: ["qr code generator", "wifi qr code", "url qr png"],
      icon: "QrCode",
      popular: true,
    },
    {
      id: "ai-text-tools",
      name: "AI Writing Tools",
      category: "AI",
      description: "Summarize articles, fix grammar and spelling, rewrite tone in 6 voices, enhance clarity, and brainstorm ideas powered by Gemini.",
      keywords: ["ai writing tools", "text summarizer", "grammar checker", "rewriter"],
      icon: "ClipboardList",
    },
    {
      id: "seo-optimizer",
      name: "SEO & Search Console Setup",
      category: "AI",
      description: "Preview Google Search Console verification tags, export an up-to-date sitemap.xml and robots.txt, and review indexing steps.",
      keywords: ["sitemap generator", "robots txt builder", "google search console"],
      icon: "ShieldCheck",
    },
  ];

  const categories: ("All" | "PDF" | "Image" | "Format" | "Marketing" | "AI")[] = ["All", "PDF", "Image", "Format", "Marketing", "AI"];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Layers":
        return Layers;
      case "FileDown":
        return FileDown;
      case "FileText":
        return FileText;
      case "Minimize":
        return Minimize;
      case "Maximize2":
        return Maximize2;
      case "Image":
        return Image;
      case "FileCode":
        return FileCode;
      case "QrCode":
        return QrCode;
      case "ClipboardList":
        return ClipboardList;
      case "ShieldCheck":
        return ShieldCheck;
      default:
        return Sparkles;
    }
  };

  const filteredTools = tools.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = activeCategory === "All" || t.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Title head */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
          All {tools.length} Free Online Tools
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
          Browse every PureTool browser utility—PDF tools, image compressors and resizers, format converters, QR code maker, AI writing tools, and SEO helpers—all with no registration required.
        </p>
      </div>

      {/* Search and category filtering wrapper row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6 pt-2">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 order-2 md:order-1 self-start md:self-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer border ${
                activeCategory === cat
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-2xs"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80 order-1 md:order-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type tool keyword..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:text-white"
          />
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Grid of crawlable tool links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => {
          const IconComponent = getIconComponent(tool.icon);
          return (
            <a
              key={tool.id}
              href={pageIdToPath(tool.id)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(tool.id);
              }}
              className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-950 p-6 rounded-2xl shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-500 group-hover:scale-110 transition duration-300">
                    <IconComponent className="h-5.5 w-5.5" />
                  </div>
                  {tool.popular && (
                    <span className="flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-100/40 dark:border-amber-900 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
                      <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                      Popular
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                    {tool.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-1 text-3xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 opacity-60 group-hover:opacity-100 transition">
                Launch Utility
                <span className="group-hover:translate-x-1 transition duration-300">→</span>
              </div>
            </a>
          );
        })}

        {filteredTools.length === 0 && (
          <div className="col-span-1 md:col-span-3 py-16 text-center border border-dashed border-slate-200 rounded-3xl bg-slate-50 p-6">
            <p className="text-sm font-bold text-slate-500">No matches found for active parameters.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-3 text-xs font-semibold text-indigo-500 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
