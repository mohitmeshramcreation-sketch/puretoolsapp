import { useState, useRef, useEffect, ChangeEvent } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Upload, Download, FileText, Check, AlertCircle, RefreshCw, File, Copy } from "lucide-react";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

interface ExtractedPage {
  pageNumber: number;
  lines: string[];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function groupTextItemsIntoLines(items: Array<{ str?: string; transform?: number[] }>): string[] {
  const rows: { y: number; parts: { x: number; text: string }[] }[] = [];
  const yTolerance = 4;

  for (const item of items) {
    const str = (item.str || "").trim();
    if (!str) continue;
    const x = item.transform ? item.transform[4] : 0;
    const y = item.transform ? item.transform[5] : 0;

    let row = rows.find((r) => Math.abs(r.y - y) <= yTolerance);
    if (!row) {
      row = { y, parts: [] };
      rows.push(row);
    }
    row.parts.push({ x, text: item.str || "" });
  }

  rows.sort((a, b) => b.y - a.y);

  return rows
    .map((row) => {
      row.parts.sort((a, b) => a.x - b.x);
      return row.parts
        .map((p) => p.text)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
    })
    .filter(Boolean);
}

export default function PDFToWord() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedPages, setExtractedPages] = useState<ExtractedPage[]>([]);
  const [plainTextPreview, setPlainTextPreview] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [convertedDocUrl, setConvertedDocUrl] = useState("");
  const [convertedDocName, setConvertedDocName] = useState("");
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (convertedDocUrl) {
        URL.revokeObjectURL(convertedDocUrl);
      }
    };
  }, [convertedDocUrl]);

  const clearState = () => {
    if (convertedDocUrl) {
      URL.revokeObjectURL(convertedDocUrl);
    }
    setSelectedFile(null);
    setExtractedPages([]);
    setPlainTextPreview("");
    setWordCount(0);
    setConvertedDocUrl("");
    setConvertedDocName("");
    setCopied(false);
    setErrorMsg("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        setErrorMsg("Please upload a valid PDF document.");
        return;
      }
      if (convertedDocUrl) {
        URL.revokeObjectURL(convertedDocUrl);
      }
      setSelectedFile(file);
      setExtractedPages([]);
      setPlainTextPreview("");
      setWordCount(0);
      setConvertedDocUrl("");
      setConvertedDocName("");
      setCopied(false);
      setErrorMsg("");
    }
  };

  const executePDFToWordConversion = async () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setErrorMsg("");
    setExtractedPages([]);
    setPlainTextPreview("");
    setWordCount(0);
    if (convertedDocUrl) {
      URL.revokeObjectURL(convertedDocUrl);
      setConvertedDocUrl("");
    }

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
      const pdfDoc = await loadingTask.promise;

      const pages: ExtractedPage[] = [];
      let totalWords = 0;

      for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
        const page = await pdfDoc.getPage(pageNum);
        const textContent = await page.getTextContent();
        const lines = groupTextItemsIntoLines(
          textContent.items as Array<{ str?: string; transform?: number[] }>
        );
        pages.push({ pageNumber: pageNum, lines });
        for (const line of lines) {
          totalWords += line.split(/\s+/).filter(Boolean).length;
        }
      }

      if (totalWords === 0) {
        setErrorMsg(
          "No selectable text layer was found in this PDF. Scanned image-only PDFs require OCR software to convert to Word."
        );
        return;
      }

      const nameWithoutExt = selectedFile.name.replace(/\.[^/.]+$/, "");
      const safeTitle = escapeHtml(nameWithoutExt);
      const finalDocName = `${nameWithoutExt}_puretool.doc`;

      const previewText = pages
        .map((p) => `--- Page ${p.pageNumber} ---\n${p.lines.join("\n")}`)
        .join("\n\n");

      const bodyHtml = pages
        .map((p) => {
          const paragraphs =
            p.lines.length > 0
              ? p.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("\n")
              : "<p><em>(No text on this page)</em></p>";
          return `<section class="page-block">
            <h2>Page ${p.pageNumber}</h2>
            ${paragraphs}
          </section>`;
        })
        .join("\n<hr/>\n");

      const docHtmlContent = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="UTF-8" />
  <title>${safeTitle}</title>
  <style>
    body { font-family: Calibri, Arial, sans-serif; line-height: 1.5; color: #111827; padding: 20px; }
    h1 { font-size: 18pt; color: #1e293b; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-bottom: 16px; }
    h2 { font-size: 12pt; color: #4f46e5; margin-top: 18px; margin-bottom: 8px; }
    p { font-size: 11pt; margin: 0 0 8px 0; }
    hr { border: none; border-top: 1px solid #e2e8f0; margin: 20px 0; }
  </style>
</head>
<body>
  <h1>${safeTitle}</h1>
  ${bodyHtml}
</body>
</html>`;

      const blob = new Blob([docHtmlContent], { type: "application/msword;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      setExtractedPages(pages);
      setPlainTextPreview(previewText);
      setWordCount(totalWords);
      setConvertedDocUrl(url);
      setConvertedDocName(finalDocName);
    } catch (err: unknown) {
      console.error(err);
      const message =
        err instanceof Error && err.name === "PasswordException"
          ? "This PDF is password-protected. Please unlock it first before converting."
          : "Failed to read this PDF file. Please verify it is a valid, unlocked PDF document.";
      setErrorMsg(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const triggerDownload = () => {
    if (!convertedDocUrl) return;
    const link = document.createElement("a");
    link.href = convertedDocUrl;
    link.download = convertedDocName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyText = async () => {
    if (!plainTextPreview) return;
    try {
      await navigator.clipboard.writeText(plainTextPreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setErrorMsg("Could not copy text to clipboard. You can select and copy directly from the preview.");
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div id="pdf_to_word_tool" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-500" />
            Upload PDF Document
          </h2>

          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 rounded-2xl p-10 bg-slate-50/40 dark:bg-slate-950/20 hover:bg-slate-50 dark:hover:bg-slate-950/40 cursor-pointer transition select-none text-center"
          >
            <Upload className="h-10 w-10 text-slate-400 dark:text-slate-600 mb-3" />
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Click to select your PDF file, or <span className="text-indigo-500 hover:underline">browse</span>
            </h3>
            <p className="text-3xs text-slate-400 mt-2">
              Real text extraction powered by PDF.js inside your browser—zero server uploads.
            </p>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,application/pdf"
              className="hidden"
            />
          </div>

          {selectedFile && (
            <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <div className="flex items-center gap-3 overflow-hidden">
                <File className="h-5 w-5 text-indigo-500 shrink-0" />
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{selectedFile.name}</p>
                  <p className="text-3xs text-slate-400 mt-0.5">{formatFileSize(selectedFile.size)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={clearState}
                className="text-xs font-bold text-rose-500 hover:underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="mt-4 p-3 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-100 dark:border-rose-900/30 text-xs flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {selectedFile && !convertedDocUrl && (
            <button
              type="button"
              onClick={executePDFToWordConversion}
              disabled={isProcessing}
              className="w-full mt-6 py-4 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer shadow-sm"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Extracting PDF Text...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" /> Convert PDF to Word
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Results preview & download column */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex-1 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Extracted Preview & Output
              </h2>
              {convertedDocUrl && (
                <span className="text-3xs font-mono font-bold text-slate-500 dark:text-slate-400">
                  {extractedPages.length} {extractedPages.length === 1 ? "page" : "pages"} · {wordCount.toLocaleString()} words
                </span>
              )}
            </div>

            {!convertedDocUrl && !isProcessing && (
              <div className="h-52 flex flex-col items-center justify-center text-center text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                <FileText className="h-8 w-8 mb-2 stroke-1 opacity-60" />
                <p className="text-xs font-medium">Ready to extract selectable PDF text</p>
                <p className="text-3xs mt-1">Upload a text-based PDF on the left to begin.</p>
              </div>
            )}

            {isProcessing && (
              <div className="h-52 flex flex-col items-center justify-center text-center text-slate-500">
                <RefreshCw className="h-8 w-8 animate-spin text-indigo-500 mb-2" />
                <p className="text-xs font-semibold">Reading PDF pages locally...</p>
                <p className="text-3xs text-slate-400 mt-1">No files are uploaded to any server.</p>
              </div>
            )}

            {convertedDocUrl && (
              <div className="space-y-3">
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-xl border border-emerald-100/60 dark:border-emerald-900/30 text-xs flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0" />
                  Extracted {wordCount.toLocaleString()} words from {extractedPages.length}{" "}
                  {extractedPages.length === 1 ? "page" : "pages"}.
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/70 dark:border-slate-800">
                  <p className="text-3xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Preview ({convertedDocName})
                  </p>
                  <pre className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap break-words font-sans max-h-56 overflow-y-auto leading-relaxed">
                    {plainTextPreview}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {convertedDocUrl && (
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleCopyText}
                className="py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy Text"}
              </button>
              <button
                type="button"
                onClick={triggerDownload}
                className="flex-1 py-3 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-sm"
              >
                <Download className="h-4 w-4" /> Download Word (.doc)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
