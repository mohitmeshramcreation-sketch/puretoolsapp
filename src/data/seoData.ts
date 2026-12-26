import { PageId, FAQItem } from "../types";

export const SITE_URL = "https://puretool.online";
export const SITE_NAME = "PureTool";
export const LAST_UPDATED = "2026-12-25";

export interface PageSEOConfig {
  id: PageId;
  path: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  appCategory?: string;
  appName?: string;
  steps?: { title: string; detail: string }[];
  notes?: { title: string; detail: string }[];
  faqs?: FAQItem[];
}

export const ALL_PAGE_IDS: PageId[] = [
  "home",
  "all-tools",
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
  "seo-optimizer",
  "about",
  "contact",
  "privacy",
  "terms",
  "disclaimer",
];

export const PAGE_SEO: Record<PageId, PageSEOConfig> = {
  home: {
    id: "home",
    path: "/",
    label: "Home",
    title: "PureTool – Free Private Online PDF, Image & AI Tools",
    description:
      "Use free browser-based PDF tools, image compressors, file converters, QR generators, and AI writing tools. No account or file uploads needed.",
    h1: "Free Online Tools To Make Your Work Easier",
    subtitle:
      "Fast, registration-free browser utilities for PDFs, images, file conversions, QR codes, and AI writing—built with privacy first.",
    faqs: [
      {
        question: "Are these free online tools safe for private files?",
        answer:
          "Yes. PureTool processes PDF operations, image compression, resizing, format conversions, and QR generation locally in your browser memory—your files are never uploaded to our servers. Only the AI Text Tools send text prompts to the server-side AI API to generate responses.",
      },
      {
        question: "Do I need an account or subscription to use PureTool?",
        answer:
          "No. Every tool on PureTool is free to use with no sign-up, no login walls, and no artificial daily download queues.",
      },
      {
        question: "Which devices and browsers work best?",
        answer:
          "PureTool runs in modern desktop and mobile browsers including Chrome, Edge, Firefox, and Safari. Larger PDFs or image batches process fastest on devices with more available memory.",
      },
      {
        question: "Do you store or retain my uploaded documents?",
        answer:
          "No. Files processed by our client-side tools stay strictly inside your current browser tab and are cleared when you close or reload the page.",
      },
    ],
  },
  "all-tools": {
    id: "all-tools",
    path: "/all-tools",
    label: "All Tools",
    title: "All Free Online Tools Directory | PureTool",
    description:
      "Browse every free PureTool utility in one place: PDF merge, split, compress, image compressor, resizer, converters, QR maker, and AI writing.",
    h1: "All Free Online Tools & Browser Utilities",
    subtitle:
      "Launch any dedicated PDF, image, converter, QR code, AI writing, or SEO utility with no registration required.",
  },
  "pdf-toolkit": {
    id: "pdf-toolkit",
    path: "/pdf-toolkit",
    label: "PDF Toolkit",
    title: "Free PDF Toolkit – Merge, Split & Image to PDF | PureTool",
    description:
      "Merge PDFs, split page ranges, or convert JPG, PNG, and WebP images to A4 PDFs directly in your browser. Free, unlimited, and zero uploads.",
    h1: "Free Online PDF Toolkit",
    subtitle:
      "Merge multiple PDFs, extract custom page ranges, optimize PDF streams, or compile JPG, PNG, and WebP images into A4 PDFs privately in your browser.",
    appName: "PureTool PDF Toolkit",
    appCategory: "BusinessApplication",
    steps: [
      {
        title: "Choose your PDF operation",
        detail:
          "Pick PDF Merge, PDF Split, PDF Compress, or Image to PDF from the tab bar above.",
      },
      {
        title: "Add files from your device",
        detail:
          "Select one or more PDF documents or image files. Everything loads directly into local browser memory with zero server uploads.",
      },
      {
        title: "Process and download instantly",
        detail:
          "Click the action button to compile your file using pdf-lib inside your browser, then download the finished PDF right away.",
      },
    ],
    notes: [
      {
        title: "Client-Side Privacy",
        detail:
          "Contracts, invoices, academic papers, and ID scans never leave your computer or phone.",
      },
      {
        title: "Clean Page Ranges",
        detail:
          "When splitting PDFs, combine individual pages and ranges such as 1-3, 5 to extract exactly what you need.",
      },
      {
        title: "Automatic A4 Image Layout",
        detail:
          "JPG, PNG, and WebP images are scaled to fit neatly inside standard A4 margins without stretching or distortion.",
      },
    ],
    faqs: [
      {
        question: "How do I merge multiple PDF files without uploading them?",
        answer:
          "Open the PDF Merge tab, select two or more PDF files from your device, and click Merge Files Now. The pdf-lib engine joins all pages inside your browser and creates an instant download.",
      },
      {
        question: "Does splitting a PDF preserve fonts and formatting?",
        answer:
          "Yes. PureTool copies the original PDF pages directly rather than rasterizing them, keeping text selectable and graphics crisp.",
      },
      {
        question: "Can I convert JPG, PNG, or WebP photos into a single PDF?",
        answer:
          "Yes. Switch to the Image to PDF tab, add multiple JPG, PNG, or WebP images in order, and click Compile Images to PDF to generate a multi-page A4 document.",
      },
      {
        question: "Why might a password-protected PDF fail to open?",
        answer:
          "Encrypted PDFs with restricted permissions cannot be merged or split until they are unlocked. Try saving an unlocked copy first if you own the document.",
      },
    ],
  },
  "pdf-compressor": {
    id: "pdf-compressor",
    path: "/pdf-compressor",
    label: "PDF Compressor",
    title: "Free PDF Compressor Online – Reduce PDF Size | PureTool",
    description:
      "Reduce PDF file size privately in your browser by cleaning metadata and optimizing object streams. Free, instant, and no uploads required.",
    h1: "Free PDF Compressor Online",
    subtitle:
      "Shrink PDF metadata and optimize internal object streams right inside your browser—ideal for email attachments and confidential documents.",
    appName: "PureTool PDF Compressor",
    appCategory: "UtilitiesApplication",
    steps: [
      {
        title: "Upload your PDF document",
        detail:
          "Drop a PDF into the upload box to load it safely in your browser without sending it over the network.",
      },
      {
        title: "Select compression profile",
        detail:
          "Choose Standard Compact Stream for compressed object streams and wide compatibility, or Deep Cleanup Stream to strip optional overhead.",
      },
      {
        title: "Compress and save",
        detail:
          "Click Compress Document Size and download your optimized PDF immediately.",
      },
    ],
    notes: [
      {
        title: "What Browser Compression Optimizes",
        detail:
          "PureTool removes redundant document metadata (title, author, creator, producer) and re-serializes PDF object streams cleanly.",
      },
      {
        title: "Honest Limit on Image-Heavy PDFs",
        detail:
          "Because processing is 100% client-side without server re-encoding, scanned or photo-heavy PDFs may shrink only slightly. To cut image weight sharply, compress images first before converting them to PDF.",
      },
      {
        title: "Safe for Sensitive Files",
        detail:
          "Zero remote uploads make this useful for HR paperwork, bank statements, tax forms, and official applications.",
      },
    ],
    faqs: [
      {
        question: "Is it safe to compress confidential PDFs online here?",
        answer:
          "Yes. Your PDF stays inside your browser tab at all times and is never uploaded to any remote server or stored in a database.",
      },
      {
        question: "Why did my scanned PDF barely shrink in size?",
        answer:
          "Scanned PDFs store each page as a large embedded image. Client-side object-stream cleanup cannot downsample internal JPEG scans automatically. For smaller files, compress the source images with our Image Compressor first and rebuild the PDF.",
      },
      {
        question: "Will PDF compression change how my document looks?",
        answer:
          "No. Text, layout, vector lines, and page dimensions remain intact; only metadata fields and internal PDF structure are cleaned up.",
      },
      {
        question: "Can I reduce PDF size for email or online forms?",
        answer:
          "Yes. It is useful for Gmail, Outlook, government portals, and job applications when trimming unnecessary document overhead before sending.",
      },
    ],
  },
  "image-compressor": {
    id: "image-compressor",
    path: "/image-compressor",
    label: "Image Compressor",
    title: "Free Image Compressor – JPG, PNG & WebP | PureTool",
    description:
      "Compress JPG, PNG, and WebP images in bulk right inside your browser. Adjust quality to cut file size while keeping visuals sharp and private.",
    h1: "Free Online Image Compressor (JPG, PNG & WebP)",
    subtitle:
      "Reduce image file size in bulk using adjustable quality, scaling, and format controls—100% client-side with zero uploads.",
    appName: "PureTool Image Compressor",
    appCategory: "DesignApplication",
    steps: [
      {
        title: "Select one or multiple images",
        detail:
          "Upload JPG, PNG, or WebP files in bulk. Previews and processing happen locally in your browser.",
      },
      {
        title: "Dial in quality & optional format",
        detail:
          "Set the quality slider (70–85% usually balances crisp visuals and big savings). Optionally convert PNGs to JPG or WebP for much smaller web files.",
      },
      {
        title: "Download individually or in bulk",
        detail:
          "Review the before/after sizes, percentage saved, and output pixel dimensions, then download each image or click Bulk Download.",
      },
    ],
    notes: [
      {
        title: "Web Performance & Core Web Vitals",
        detail:
          "Smaller compressed images directly improve page load speed (LCP) for blogs, Shopify/WooCommerce stores, and portfolios.",
      },
      {
        title: "Tip for PNG File Sizes",
        detail:
          "Canvas PNG encoding is lossless, so converting photographic PNGs to WebP or JPG inside the format dropdown delivers the largest size reductions.",
      },
      {
        title: "No File Size Paywalls",
        detail:
          "Process batches without hitting arbitrary daily limits, watermarks, or sign-up gates.",
      },
    ],
    faqs: [
      {
        question: "What quality setting gives the best compression without visible loss?",
        answer:
          "For JPG and WebP photos, 75% to 85% typically reduces file size significantly while looking nearly identical to the original on desktop and mobile screens.",
      },
      {
        question: "Why didn't my PNG file get much smaller?",
        answer:
          "PNG is a lossless format. If your PNG is a photograph or screenshot with millions of colors, switching the output format to JPG or WebP will usually cut the file size dramatically.",
      },
      {
        question: "Can I compress images to smaller KB sizes for forms or exams?",
        answer:
          "Yes. Lower the quality slider and, if needed, reduce the Scale Dimensions slider until the processed file size indicator meets your upload limit.",
      },
      {
        question: "Do my photos get uploaded to a server?",
        answer:
          "No. Compression runs completely inside your browser using the HTML5 Canvas API, so personal or client images never leave your device.",
      },
    ],
  },
  "image-resizer": {
    id: "image-resizer",
    path: "/image-resizer",
    label: "Image Resizer",
    title: "Free Image Resizer Online – Scale Photos Fast | PureTool",
    description:
      "Scale JPG, PNG, and WebP image dimensions by percentage in bulk with zero server uploads. Adjust quality and convert formats for free.",
    h1: "Free Online Image Resizer",
    subtitle:
      "Proportionally scale JPG, PNG, and WebP photos by percentage in bulk to shrink pixel dimensions without stretching or uploading files.",
    appName: "PureTool Image Resizer",
    appCategory: "DesignApplication",
    steps: [
      {
        title: "Add photos to resize",
        detail:
          "Drag and drop one or many JPG, PNG, or WebP images into the uploader.",
      },
      {
        title: "Set your scale percentage",
        detail:
          "Use the Scale Dimensions slider (10%–100%, pre-set to 75%) to shrink width and height proportionally while locking the aspect ratio.",
      },
      {
        title: "Export and verify pixel size",
        detail:
          "Run the tool to see the exact resulting width × height pixels and file weight before downloading.",
      },
    ],
    notes: [
      {
        title: "Automatic Aspect-Ratio Lock",
        detail:
          "Both width and height scale by the same percentage so portraits, product shots, and screenshots never stretch or squash.",
      },
      {
        title: "Great for Web, Email & Marketplaces",
        detail:
          "Downscale oversized 4000px camera photos quickly so they upload faster to websites, CVs, real estate listings, and email attachments.",
      },
      {
        title: "Optional Format Optimization",
        detail:
          "Combine dimension scaling with WebP or JPG conversion in a single pass for maximum weight savings.",
      },
    ],
    faqs: [
      {
        question: "Will resizing distort my photo's aspect ratio?",
        answer:
          "No. Because PureTool scales both width and height equally by the percentage you select, the original aspect ratio is always preserved.",
      },
      {
        question: "How do I resize an image to fit a smaller KB upload limit?",
        answer:
          "Start at 75% or 50% scale and adjust the quality slider downward. Check the processed file size displayed next to each output until it fits your target.",
      },
      {
        question: "Can I resize multiple images at the same time?",
        answer:
          "Yes. You can queue multiple JPG, PNG, or WebP images and resize them all in one click using Bulk Download.",
      },
      {
        question: "Are resized images watermarked or stored online?",
        answer:
          "Never. All resizing takes place locally inside your browser with zero watermarks and zero cloud storage.",
      },
    ],
  },
  "jpg-to-png": {
    id: "jpg-to-png",
    path: "/jpg-to-png",
    label: "JPG to PNG",
    title: "JPG to PNG Converter Online – Free & Private | PureTool",
    description:
      "Convert JPG and JPEG photos to PNG directly in your browser. No uploads, no watermarks, and no signup—fast, private local conversion.",
    h1: "JPG to PNG Converter Online",
    subtitle:
      "Turn JPG and JPEG images into lossless PNG files right in your browser—no uploads, no registration, and instant downloads.",
    appName: "PureTool JPG to PNG Converter",
    appCategory: "UtilitiesApplication",
    steps: [
      {
        title: "Select your JPG or JPEG file",
        detail:
          "Click the drop zone to pick a JPG or JPEG image from your computer or phone.",
      },
      {
        title: "Confirm JPEG to PNG target",
        detail:
          "The converter automatically locks onto PNG output for `.jpg` and `.jpeg` files.",
      },
      {
        title: "Convert and download PNG",
        detail:
          "Click Generate File Format Change and save your new lossless PNG instantly.",
      },
    ],
    notes: [
      {
        title: "Lossless Editing Format",
        detail:
          "Converting a JPG to PNG prevents further compression artifacts during repeated edits, annotations, or design workflows.",
      },
      {
        title: "Why File Size May Increase",
        detail:
          "PNG stores pixel data losslessly, so a converted JPG photo is normally larger than the original JPG—that is expected for lossless formats.",
      },
      {
        title: "100% Client-Side Conversion",
        detail:
          "Your original resolution is retained and processed locally inside your browser with zero server uploads.",
      },
    ],
    faqs: [
      {
        question: "Does converting JPG to PNG improve original photo quality?",
        answer:
          "It preserves the exact pixels currently in the JPG without adding new compression loss, though it cannot restore detail that was already lost when the JPG was saved.",
      },
      {
        question: "Will the output PNG have a transparent background?",
        answer:
          "No. Because JPG files do not store transparency, the converted PNG keeps the original opaque background.",
      },
      {
        question: "Why is the PNG file larger than my JPG?",
        answer:
          "JPG uses lossy compression to discard subtle color detail, whereas PNG uses lossless compression to preserve every pixel intact.",
      },
      {
        question: "Is there a limit on conversions or file uploads?",
        answer:
          "No daily limits, no account requirement, and no server uploads—everything runs locally in your browser.",
      },
    ],
  },
  "png-to-jpg": {
    id: "png-to-jpg",
    path: "/png-to-jpg",
    label: "PNG to JPG",
    title: "PNG to JPG Converter – White Background Free | PureTool",
    description:
      "Convert transparent PNG images to JPG with a clean white background right in your browser. Reduce file size instantly with zero uploads.",
    h1: "PNG to JPG Converter Online",
    subtitle:
      "Convert PNG files—including transparent graphics and screenshots—into clean, widely compatible JPG images with an automatic white background.",
    appName: "PureTool PNG to JPG Converter",
    appCategory: "UtilitiesApplication",
    steps: [
      {
        title: "Upload your PNG image",
        detail:
          "Drop a PNG file into the converter box. It stays inside your local browser memory.",
      },
      {
        title: "Automatic white background fill",
        detail:
          "Because JPG does not support transparency, transparent areas are automatically filled with pure white (#FFFFFF) instead of turning black.",
      },
      {
        title: "Generate and download JPG",
        detail:
          "Click Generate File Format Change and download your JPG immediately.",
      },
    ],
    notes: [
      {
        title: "Avoids Ugly Black Backgrounds",
        detail:
          "Many basic converters turn transparent PNG cutouts black; PureTool cleanly composites them onto solid white.",
      },
      {
        title: "Ideal for Older Apps & Portals",
        detail:
          "JPG is accepted everywhere—government upload forms, print shops, email attachments, and legacy CMS editors.",
      },
      {
        title: "Need Even Smaller File Size?",
        detail:
          "After converting to JPG, you can further lower file weight with our Image Compressor quality slider.",
      },
    ],
    faqs: [
      {
        question: "What happens to transparent areas when converting PNG to JPG?",
        answer:
          "JPG does not support alpha transparency, so PureTool automatically fills any transparent pixels with a clean white background before exporting.",
      },
      {
        question: "Will converting PNG to JPG make my file smaller?",
        answer:
          "Usually yes, especially for screenshots, photos, and high-resolution graphics. If you need even smaller sizes, run the output through our Image Compressor.",
      },
      {
        question: "Is my PNG sent to a remote server?",
        answer:
          "No. Conversion executes locally in your browser using the HTML5 Canvas API.",
      },
      {
        question: "Can I also convert WebP files to JPG?",
        answer:
          "Yes. Upload a .webp file here or on our File Converter page and it will automatically select WebP to JPEG.",
      },
    ],
  },
  "pdf-to-word": {
    id: "pdf-to-word",
    path: "/pdf-to-word",
    label: "PDF to Word",
    title: "Free PDF to Word Converter – Extract Text | PureTool",
    description:
      "Extract real text from PDF files and download an editable Word (.doc) document directly in your browser. Free, private, and no server uploads.",
    h1: "Free PDF to Word Converter",
    subtitle:
      "Extract real selectable text page by page from your PDF documents and export an editable Word-compatible (.doc) file locally in your browser.",
    appName: "PureTool PDF to Word Converter",
    appCategory: "UtilitiesApplication",
    steps: [
      {
        title: "Select a text-based PDF",
        detail:
          "Upload a PDF document from your device. It is parsed locally using PDF.js inside your browser—zero server uploads.",
      },
      {
        title: "Extract text across all pages",
        detail:
          "Click Convert PDF to Word to read selectable text from each page and organize paragraphs into Word-compatible sections.",
      },
      {
        title: "Preview and download .doc",
        detail:
          "Review the live extracted text preview and page count, then download the editable .doc file or copy the extracted text directly.",
      },
    ],
    notes: [
      {
        title: "Real Client-Side PDF Parsing",
        detail:
          "Text extraction is powered by Mozilla's PDF.js directly inside your browser sandbox, protecting private documents from cloud uploads.",
      },
      {
        title: "Text-Based vs. Scanned PDFs",
        detail:
          "Digital PDFs created in Word, Google Docs, or browsers extract cleanly. Scanned image-only PDFs contain no embedded text layer and require OCR software.",
      },
      {
        title: "Opens in Word, Google Docs & LibreOffice",
        detail:
          "Exported .doc files open directly in Microsoft Word, LibreOffice Writer, Apple Pages, and Google Docs for quick editing.",
      },
    ],
    faqs: [
      {
        question: "Does this actually extract real text from my PDF?",
        answer:
          "Yes. PureTool parses the actual text layer of every page locally using PDF.js and shows you a preview of the extracted content before you download the Word (.doc) file.",
      },
      {
        question: "Why did my scanned PDF return little or no text?",
        answer:
          "Scanned PDFs are pictures of pages rather than digital text. Because this tool runs privately in your browser without server OCR, it extracts embedded text layers only.",
      },
      {
        question: "Will complex tables, multi-column designs, or embedded graphics stay identical?",
        answer:
          "Simple text layouts, paragraphs, and headings transfer cleanly for editing. Complex multi-column magazines or heavy graphic designs may require manual formatting adjustments in Word.",
      },
      {
        question: "Are my PDF documents uploaded anywhere?",
        answer:
          "No. Parsing and Word export happen completely in your local browser memory.",
      },
    ],
  },
  "file-converter": {
    id: "file-converter",
    path: "/file-converter",
    label: "File Converter",
    title: "Free File Converter – WebP to JPG & TXT to PDF | PureTool",
    description:
      "Convert WebP to JPG, PNG or JPG images, and plain TXT files into A4 PDF documents privately in your browser. Free with no registration.",
    h1: "Free Online File Converter (WebP & TXT to PDF)",
    subtitle:
      "Switch between PNG, JPG, and WebP formats or turn plain text (.txt) files into formatted A4 PDF documents—completely client-side.",
    appName: "PureTool Universal File Converter",
    appCategory: "UtilitiesApplication",
    steps: [
      {
        title: "Drop a supported file",
        detail:
          "Upload a PNG, JPG/JPEG, WebP, or TXT file. PureTool automatically detects the matching conversion option.",
      },
      {
        title: "Confirm output format",
        detail:
          "Choose PNG to JPG, JPG to PNG, WebP to JPG, or Raw Text to PDF Booklet based on your uploaded file.",
      },
      {
        title: "Convert and download",
        detail:
          "Click Generate File Format Change and download the converted file right away with size comparison details.",
      },
    ],
    notes: [
      {
        title: "Supported Conversions",
        detail:
          "PNG → JPG (white background fill), JPG/JPEG → PNG, WebP → JPG, and plain UTF-8 TXT → A4 PDF with automatic word wrapping and pagination.",
      },
      {
        title: "Zero Server File Transfers",
        detail:
          "Conversions execute using local Canvas and pdf-lib engines inside your browser—fast even on slower connections.",
      },
      {
        title: "WebP Compatibility",
        detail:
          "Convert downloaded WebP images into universal JPG files so older photo viewers, Office apps, and upload forms accept them.",
      },
    ],
    faqs: [
      {
        question: "Which file formats can this converter handle?",
        answer:
          "It currently supports PNG to JPG, JPG/JPEG to PNG, WebP to JPG, and plain text (.txt) to A4 PDF—all processed locally in your browser.",
      },
      {
        question: "How does TXT to PDF formatting work?",
        answer:
          "PureTool wraps long lines automatically to fit A4 margins with standard Helvetica typography and creates new pages automatically for longer notes or logs.",
      },
      {
        question: "Are there file queues, wait timers, or watermarks?",
        answer:
          "No. Conversions run immediately on your device with no watermarks, no sign-ups, and no server queues.",
      },
      {
        question: "Is WebP to JPG conversion private?",
        answer:
          "Yes. Your WebP image is decoded and re-saved as JPG strictly inside browser memory without being uploaded.",
      },
    ],
  },
  "qr-generator": {
    id: "qr-generator",
    path: "/qr-generator",
    label: "QR Generator",
    title: "Free QR Code Generator – URL, WiFi & Text PNG | PureTool",
    description:
      "Create static, never-expiring QR codes for URLs, WiFi, email, phone, and text. Customize colors and download crisp PNGs up to 1000px free.",
    h1: "Free QR Code Generator",
    subtitle:
      "Generate static, never-expiring QR codes for websites, WiFi networks, emails, phone numbers, and plain text—customize colors and download PNGs up to 1000px.",
    appName: "PureTool QR Code Generator",
    appCategory: "UtilitiesApplication",
    steps: [
      {
        title: "Pick your QR content type",
        detail:
          "Choose Plain Text, Website URL, Email Address, Phone Line, or WiFi Access (WPA/WPA2, WEP, or open).",
      },
      {
        title: "Customize colors and resolution",
        detail:
          "Match your brand with foreground and background color pickers and choose 200px, 350px, 600px, or 1000px PNG resolution.",
      },
      {
        title: "Copy or download your PNG",
        detail:
          "Preview live, then click Copy PNG or Download PNG to save your print-ready QR code with no expiration.",
      },
    ],
    notes: [
      {
        title: "Static Codes Never Expire",
        detail:
          "Your data is encoded directly inside the QR pattern—no redirect trackers, no monthly subscriptions, and no broken links if a service stops.",
      },
      {
        title: "WiFi Password Privacy",
        detail:
          "WiFi QR codes are generated entirely inside your browser, so your home, cafe, or office network password never leaves your device.",
      },
      {
        title: "Scanning Contrast Tip",
        detail:
          "Always keep the foreground code noticeably darker than the background so phone cameras scan quickly in dim lighting.",
      },
    ],
    faqs: [
      {
        question: "Do QR codes created on PureTool expire?",
        answer:
          "No. PureTool generates static QR codes that embed your URL, WiFi details, phone number, email, or text directly—they work forever without redirect servers.",
      },
      {
        question: "Is it safe to create a WiFi QR code here?",
        answer:
          "Yes. QR generation runs locally in your browser using the qrcode library, so your WiFi SSID and password are never sent over the internet.",
      },
      {
        question: "What resolution should I pick for printing?",
        answer:
          "For flyers, table tents, menus, or posters, select 600px or 1000px PNG and always do a quick test scan with your phone camera before printing in bulk.",
      },
      {
        question: "Can I download SVG files?",
        answer:
          "Currently PureTool exports high-resolution PNG images up to 1000×1000 pixels and copies PNG images straight to your clipboard.",
      },
    ],
  },
  "ai-text-tools": {
    id: "ai-text-tools",
    path: "/ai-text-tools",
    label: "AI Writing Tools",
    title: "Free AI Writing Tools – Summarizer & Grammar | PureTool",
    description:
      "Summarize long articles, fix grammar, rewrite tone, improve readability, and brainstorm ideas online for free with our AI writing suite.",
    h1: "Free AI Writing Assistant & Text Tools",
    subtitle:
      "Summarize dense text, fix grammar and spelling, rewrite tone, improve clarity, and brainstorm outlines online—no account required.",
    appName: "PureTool AI Text Tools",
    appCategory: "UtilitiesApplication",
    steps: [
      {
        title: "Select a writing mode",
        detail:
          "Choose Summarizer, Grammar Corrector, Smart Rewriter, Style Enhancer, or Idea Generator across the top bar.",
      },
      {
        title: "Paste your text (up to 6,000 chars)",
        detail:
          "Paste an email, essay paragraph, notes, or article excerpt—or click Insert Practice Text to test the tool first.",
      },
      {
        title: "Generate and copy results",
        detail:
          "Click Unlock AI Magic to receive a refined result powered by Gemini, review it carefully, and copy with one click.",
      },
    ],
    notes: [
      {
        title: "6 Smart Rewriter Tones",
        detail:
          "Switch seamlessly between Professional, Casual, Creative, Persuasive, Academic, and Punchy/Summarized voices.",
      },
      {
        title: "Privacy Transparency",
        detail:
          "Unlike our offline file tools, AI Text Tools send your submitted text securely to our backend Gemini API endpoint to generate the response. Do not paste passwords or highly sensitive secrets.",
      },
      {
        title: "Always Review AI Drafts",
        detail:
          "Treat outputs as a helpful drafting assistant—double-check facts, names, dates, and numbers before publishing.",
      },
    ],
    faqs: [
      {
        question: "What writing tools are included in this suite?",
        answer:
          "You get five modes in one page: Summarizer, Grammar Corrector, Smart Rewriter (with 6 tones), Style Enhancer, and Idea Generator.",
      },
      {
        question: "Is my text processed offline like the PDF and image tools?",
        answer:
          "No. AI Text Tools require server-side processing via the Gemini API to generate responses, so avoid entering passwords, financial secrets, or confidential client records.",
      },
      {
        question: "What is the character limit per request?",
        answer:
          "You can paste up to 6,000 characters at a time—roughly 900 to 1,000 English words—per run.",
      },
      {
        question: "Can I use the outputs for work, school, or marketing?",
        answer:
          "Yes. Always proofread and fact-check generated copy to ensure it fits your voice, requirements, and accuracy standards.",
      },
    ],
  },
  "seo-optimizer": {
    id: "seo-optimizer",
    path: "/seo-optimizer",
    label: "SEO & Search Console",
    title: "SEO & Search Console Setup Helper | PureTool",
    description:
      "Generate XML sitemaps, build robots.txt files, preview Google Search Console verification tags, and follow a clean indexing checklist.",
    h1: "SEO & Google Search Console Setup Helper",
    subtitle:
      "Preview verification tags, export an up-to-date sitemap.xml and robots.txt, and follow practical indexing steps for search visibility.",
  },
  about: {
    id: "about",
    path: "/about",
    label: "About Us",
    title: "About PureTool – Private Browser-Based Web Tools",
    description:
      "Learn how PureTool delivers free, registration-free PDF, image, converter, QR, and AI utilities with client-side privacy as a core principle.",
    h1: "About PureTool",
    subtitle:
      "Our privacy-first mission to build fast, practical browser utilities without sign-ups, watermarks, or unnecessary uploads.",
  },
  contact: {
    id: "contact",
    path: "/contact",
    label: "Contact Us",
    title: "Contact PureTool – Support, Feedback & Requests",
    description:
      "Send feedback, report a bug, or request a new free online tool from the PureTool team. We review inquiries and aim to respond promptly.",
    h1: "Contact PureTool",
    subtitle:
      "Report bugs, suggest new utilities, or send partnership questions directly to the PureTool team.",
  },
  privacy: {
    id: "privacy",
    path: "/privacy",
    label: "Privacy Policy",
    title: "Privacy Policy – Local Processing & Data | PureTool",
    description:
      "Read how PureTool handles local browser file processing, Gemini API text tool requests, localStorage theme preferences, and Google AdSense.",
    h1: "Privacy Policy",
    subtitle:
      "Clear details on local browser processing, AI API usage, cookies, and Google AdSense.",
  },
  terms: {
    id: "terms",
    path: "/terms",
    label: "Terms of Service",
    title: "Terms of Service – Free Usage License | PureTool",
    description:
      "Review PureTool terms for free personal, academic, and commercial use of our browser-based PDF, image, converter, QR, and AI text tools.",
    h1: "Terms & Conditions",
    subtitle: "Usage license, ownership rights, and service boundaries for PureTool.",
  },
  disclaimer: {
    id: "disclaimer",
    path: "/disclaimer",
    label: "Disclaimer",
    title: "Disclaimer – Browser Processing Limits | PureTool",
    description:
      "Read PureTool's warranty disclaimer covering client-side browser memory limits, file processing expectations, and AI-generated outputs.",
    h1: "Warranty Disclaimer",
    subtitle: "Local browser processing limits and third-party AI output notes.",
  },
};

export function pathToPageId(pathname: string): PageId {
  const clean = pathname.replace(/\/+$/, "").toLowerCase();
  if (clean === "" || clean === "/") return "home";
  const slug = clean.replace(/^\//, "") as PageId;
  return ALL_PAGE_IDS.includes(slug) ? slug : "home";
}

export function isKnownPath(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, "").toLowerCase();
  if (clean === "" || clean === "/") return true;
  const slug = clean.replace(/^\//, "") as PageId;
  return ALL_PAGE_IDS.includes(slug);
}

export function pageIdToPath(pageId: PageId): string {
  return pageId === "home" ? "/" : `/${pageId}`;
}

export function buildCanonicalUrl(pageId: PageId): string {
  return pageId === "home" ? `${SITE_URL}/` : `${SITE_URL}/${pageId}`;
}

export function buildSchemasForPage(pageId: PageId): Record<string, unknown>[] {
  const cfg = PAGE_SEO[pageId];
  const canonicalUrl = buildCanonicalUrl(pageId);

  const organizationSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/favicon.png`,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${SITE_URL}/contact`,
    },
  };

  const websiteSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "en",
    description: cfg.description,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const breadcrumbItems: Record<string, unknown>[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
  ];
  if (pageId !== "home") {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: cfg.label,
      item: canonicalUrl,
    });
  }
  const breadcrumbSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  const schemas: Record<string, unknown>[] = [
    organizationSchema,
    ...(pageId === "home" ? [websiteSchema] : []),
    breadcrumbSchema,
  ];

  if (cfg.appName && cfg.appCategory) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: cfg.appName,
      url: canonicalUrl,
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript in a modern browser",
      applicationCategory: cfg.appCategory,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: cfg.description,
      provider: { "@id": `${SITE_URL}/#organization` },
    });
  }

  // Only emit FAQPage schema when matching FAQs are visibly rendered on the page
  if (cfg.faqs && cfg.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: cfg.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}
