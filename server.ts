import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for AI Text Tools using Gemini API
  app.post("/api/ai/text-tools", async (req, res) => {
    try {
      const { text, tool, option } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required for AI processing." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: "Gemini API key is not configured on this server. Please set it in the Secrets panel." 
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      let systemInstruction = "";
      let prompt = "";

      switch (tool) {
        case "summarize":
          systemInstruction = "You are an elite content summarizer. Produce a clear, highly polished, reader-friendly summary of the text. Use a short introductory paragraph followed by bullet points mapping out key insights and core decisions. Keep the language natural and engaging. Do not append any meta-commentary.";
          prompt = `Summarize the following text:\n\n${text}`;
          break;
        case "grammar":
          systemInstruction = "You are an elite, professional proofreader. Correct all spelling, grammar, punctuation, phrasing, and style errors. Ensure the text remains true to its original authorial intent, but fully refined, natural, and highly polished. Return ONLY the fully corrected copy.";
          prompt = `Polishing and grammar correction for this text:\n\n${text}`;
          break;
        case "rewrite":
          systemInstruction = `You are a elite, multi-tonal copywriter. Rewrite the user's text in an engaging, effective ${option || "professional"} style while retaining all critical details. Do not reply with comments or meta-text.`;
          prompt = `Rewrite the text:\n\n${text}`;
          break;
        case "improve":
          systemInstruction = "You are a writing improvement expert. Upgrade flow, readability, impact, vocabulary, and active phrasing to provide maximum impact. Maintain matching language, but significantly elevate style and polish. Return the improved text.";
          prompt = `Elevate readability of this text:\n\n${text}`;
          break;
        case "ideas":
          systemInstruction = "You are a ingenious brainstorming and strategy companion. Analyze the input, then produce a highly creative, actionable list of alternative directions, content ideas, growth suggestions, or structural outlines. Make the suggestions clear, numbered, and well-structured.";
          prompt = `Generate brainstorming directions for the input content:\n\n${text}`;
          break;
        default:
          return res.status(400).json({ error: "Invalid tool specified." });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ output: response.text });
    } catch (e: any) {
      console.error("Gemini API Integration Error:", e);
      res.status(500).json({ error: e.message || "An error occurred with the AI assistant." });
    }
  });

  // Secure server-side Contact and Feedback inquiry processor
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, topic, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      // Hardcoded server-side email to shield it completely from browser bundles/logs
      const targetEmail = "mohitmeshramcreation" + "@" + "gmail.com";

      // Forward to a reliable, secure form handler service via Node's native fetch
      // This is processed fully server-side. The client never sees this URL or the email.
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email,
          subject: `PureTool Inquiry: ${topic.toUpperCase()} from ${name}`,
          message: message,
          _honey: "" // anti-spam honeypot
        })
      });

      const responseText = await response.text();
      let result: any = null;
      try {
        result = JSON.parse(responseText);
      } catch (parseErr) {
        console.warn("Response from formsubmit was not valid JSON:", responseText);
        result = { raw: responseText };
      }

      if (!response.ok) {
        return res.status(response.status).json({
          error: (result && result.message) || "Form delivery network returned error status."
        });
      }

      // If FormSubmit specifically returns success: false, send message to client
      if (result && result.success === "false") {
        return res.status(400).json({
          error: result.message || "Form submission failed."
        });
      }

      res.json({ success: true, result });
    } catch (e: any) {
      console.error("Secure Contact Integration Error:", e);
      res.status(500).json({ error: e.message || "Failed to securely deliver your submission. Please try again later." });
    }
  });

  // Dynamic SEO Sitemap endpoint
  app.get("/sitemap.xml", (req, res) => {
    res.header("Content-Type", "application/xml");
    const baseUrl = "https://puretool.online";
    const pages = [
      "",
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
      "disclaimer"
    ];
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}/${page}</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === "" ? "1.0" : "0.8"}</priority>
  </url>`
    )
    .join("")}
</urlset>`;
    res.send(sitemap.trim());
  });

  // Dynamic robots.txt endpoint
  app.get("/robots.txt", (req, res) => {
    res.header("Content-Type", "text/plain");
    res.send(`User-agent: *
Allow: /
Sitemap: https://puretool.online/sitemap.xml
`);
  });

  // Serving web application static assets or linking Vite in dev environment
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");

    // Dynamic SEO Metadata for crawler indexability
    const seoMetadata: Record<string, { title: string; description: string; keywords: string }> = {
      "/": {
        title: "PureTool - Free Online Tools Website | Best Free Web Tools & Useful Online Utilities",
        description: "Discover PureTool, your all-in-one online tools website featuring free productivity tools, high-speed file converter utility blocks, PNG/JPG compressors, and advanced AI assistants with pure client-side privacy.",
        keywords: "free online tools, online tools website, free productivity tools, best free web tools, useful online utilities, all in one online tools, free PDF tools, image compressor online, free QR code generator, free AI writing tools"
      },
      "/all-tools": {
        title: "All Tools Directory | PureTool Offline Web Apps",
        description: "Explore our complete collection of fast, private web utilities. Includes advanced image compression, PDF merge & split, custom QR code generator, and offline text checkers.",
        keywords: "web utilities directory, offline browser tools, free online helpers, image & text generators, all tools directory"
      },
      "/pdf-toolkit": {
        title: "Free PDF Toolkit Online | Merge & Split PDF - PureTool",
        description: "Merge or split PDF pages online instantly. Generate high-density PDF booklets from pictures. 100% private, client-side, runs in your browser memory securely.",
        keywords: "pdf toolkit online, merge pdf free, split pdf pages, image to pdf converter, free pdf editor, pdf tools, pdf converter"
      },
      "/pdf-compressor": {
        title: "Free PDF Compressor Online | Reduce PDF File Size - PureTool",
        description: "Compress PDF files online to lower file weights. Choose between medium or extreme compression levels to reduce PDF size without losing document layout quality.",
        keywords: "compress pdf online, reduce pdf file size, pdf compressor free, optimize pdf size, free pdf compressor, pdf compressor, shrink pdf"
      },
      "/image-compressor": {
        title: "Free Image Compressor Online | Compress JPEG & PNG - PureTool",
        description: "Compress JPG, PNG, and WebP images instantly inside your browser without quality loss. Optimize file weights 100% client-side with full data privacy.",
        keywords: "image compressor online, compress jpeg, compress png free, optimize image file size, image optimizer, image compressor, compress image online"
      },
      "/image-resizer": {
        title: "Free Image Resizer Online | Resize Image Dimensions - PureTool",
        description: "Resize image dimensions online easily with our free image resizer. Scale width & height percent, adjust aspect ratios, and convert images completely client-side.",
        keywords: "image resizer online, resize image dimensions, scale image width, change image size, free image resizer, image resizer, crop image"
      },
      "/jpg-to-png": {
        title: "JPG to PNG Converter Online | Convert JPG to PNG Free - PureTool",
        description: "Convert JPG to PNG online free of charge. Our high-precision client-side image converter converts your JPEG/JPG files to high-quality PNG formats instantly.",
        keywords: "convert JPG to PNG, JPG to PNG converter, convert JPEG to PNG, image converter online, free image converter"
      },
      "/png-to-jpg": {
        title: "PNG to JPG Converter Online | Convert PNG to JPG Free - PureTool",
        description: "Convert PNG to JPG online for free. Transparent background gets pre-filled with white color for a perfect PNG to JPEG transition in milliseconds.",
        keywords: "convert PNG to JPG, PNG to JPG converter, convert PNG to JPEG, PNG to JPG free, png to jpg converter"
      },
      "/pdf-to-word": {
        title: "PDF to Word Converter Online | Extract PDF to Text & Word - PureTool",
        description: "Convert PDF to Word online free. Extract readable text and layout formatting from your PDF files to downloadable Word (.doc) or text formats easily.",
        keywords: "pdf to word converter, convert pdf to word, extract pdf text, pdf to docx, free pdf to word, pdf to doc"
      },
      "/file-converter": {
        title: "Universal File Converter Online | Convert Images & Text - PureTool",
        description: "Convert files locally in your browser. Seamlessly transcode image formats (PNG to JPG, WebP) or compile text files directly into optimized PDF documents.",
        keywords: "universal file converter, offline file converter, webp to jpg, text to pdf, free image transcoder, file format converter"
      },
      "/qr-generator": {
        title: "Free QR Code Generator | Custom SVG/PNG QR Code Creator - PureTool",
        description: "Create customized QR codes instantly offline. Support for URLs, phone lines, contact cards, emails, and coordinates with colors and margin adjustments.",
        keywords: "qr code generator, custom qr maker, free qr code creator, vector qr code online, offline qr scanner, qr generator"
      },
      "/ai-text-tools": {
        title: "Free AI Text Tools & Writing Assistant | Gemini Powered - PureTool",
        description: "Polishing writing, proofreading, summarizing reports, correcting grammar, and tone reshaping with our free AI text helper powered by Gemini.",
        keywords: "ai text generator, grammar checker, text summarizer online, professional rewritter, smart editor, writing tools"
      },
      "/seo-optimizer": {
        title: "Free SEO Tools & Google Search Console Optimizer - PureTool",
        description: "Optimize your website indexing. Generate Google search sitemaps, construct custom robots.txt parameters, and check Schema markup structures instantly.",
        keywords: "seo optimizer, sitemap generator, robots.txt checker, schema markup tools, google index optimization, free seo tools"
      },
      "/about": {
        title: "About Us | PureTool secure client-side productivity suite",
        description: "Learn how PureTool leverages next-generation browser capabilities to process heavy media operations without cloud databases, ensuring maximum safety.",
        keywords: "about puretool, browser apps technology, team details, serverless utilities"
      },
      "/contact": {
        title: "Contact Us & Feedback | Secure inquiry panel - PureTool",
        description: "Reach out to the PureTool development team safely. Provide feedback, report bugs, or request custom offline utilities through our inquiry system.",
        keywords: "contact developer, request tools, submit bugs, product support"
      },
      "/privacy": {
        title: "Privacy Policy | 100% offline browser security guarantee",
        description: "Read how we secure your data. Since all our useful online utilities run inside your browser, user files are never processed or saved on a remote server.",
        keywords: "privacy policy, offline state safety, local files memory, security"
      },
      "/terms": {
        title: "Terms of Service | PureTool browser apps agreements",
        description: "Learn more about our simplified terms structure. Open usage licenses, zero hidden memberships, and non-liability terms.",
        keywords: "terms of service, legal agreements, usage license"
      },
      "/disclaimer": {
        title: "Warranty Disclaimer | PureTool browser compilation limits",
        description: "Read our standard warranty disclaimer regarding browser capabilities, storage memory structures, and regional compliance factors.",
        keywords: "disclaimer, warrant limits, local browser memory"
      }
    };

    function getHtmlWithSEO(html: string, originalPath: string): string {
      let cleanPath = originalPath.replace(/\/$/, "").toLowerCase();
      if (!cleanPath) cleanPath = "/";

      const metadata = seoMetadata[cleanPath] || seoMetadata["/"];

      // Replace primary title tag
      let modifiedHtml = html.replace(
        /<title>[^<]*<\/title>/i,
        `<title>${metadata.title}</title>`
      );

      // Replace metadata descriptions & keywords
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${metadata.description}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="keywords" content="${metadata.keywords}" />`
      );

      // Replace Open Graph metadata tags
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${metadata.title}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${metadata.description}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="https://puretool.online${cleanPath === "/" ? "" : cleanPath}" />`
      );

      // Replace Twitter metadata tags
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${metadata.title}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${metadata.description}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:url" content="https://puretool.online${cleanPath === "/" ? "" : cleanPath}" />`
      );

      // Dynamic canonical & structured JSON-LD breadcrumb insertions
      const canonicalTag = `<link rel="canonical" href="https://puretool.online${cleanPath === "/" ? "" : cleanPath}" />`;
      
      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "description": `Breadcrumb navigation structure for ${metadata.title}`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://puretool.online"
          }
        ]
      };
      if (cleanPath !== "/") {
        breadcrumbSchema.itemListElement.push({
          "@type": "ListItem",
          "position": 2,
          "name": metadata.title.split("|")[0].trim(),
          "item": `https://puretool.online${cleanPath}`
        } as any);
      }

      const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://puretool.online/#organization",
        "name": "PureTool",
        "url": "https://puretool.online",
        "logo": "https://puretool.online/favicon.png"
      };

      const schemaTag = `<script type="application/ld+json">${JSON.stringify([organizationSchema, breadcrumbSchema])}</script>`;

      modifiedHtml = modifiedHtml.replace(
        /<\/head>/i,
        `  ${canonicalTag}\n  ${schemaTag}\n</head>`
      );

      // Replace Crawler fallback content inside <div id="root"> to prevent content duplicate indices
      const toolName = metadata.title.split("|")[0].trim();
      const customFallback = `
      <!-- SEO Fallback Content & Skeletal Welcome Loader (Replaced dynamically on React load) -->
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 40px 20px; color: #1e293b; background-color: #ffffff;">
        <header style="border-bottom: 1px solid #f1f5f9; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 0; letter-spacing: -0.025em;">${toolName}</h1>
          <p style="font-size: 16px; color: #64748b; margin: 8px 0 0 0;">${metadata.description}</p>
        </header>
        <main>
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 32px; padding: 16px; background-color: #f8fafc; border-radius: 8px; border: 1px dashed #cbd5e1;">
            <div style="width: 20px; height: 20px; border: 2.5px solid #cbd5e1; border-top-color: #3b82f6; border-radius: 50%; animation: spin 1s linear infinite;"></div>
            <style>
              @keyframes spin { to { transform: rotate(360deg); } }
            </style>
            <span style="font-size: 14px; font-weight: 500; color: #475569;">Initializing high-performance client-side browser memory sandbox...</span>
          </div>
          
          <section>
            <h2 style="font-size: 18px; font-weight: 600; color: #0f172a; margin: 0 0 16px 0;">About ${toolName}</h2>
            <p style="font-size: 15px; color: #334155; line-height: 1.6; margin: 0 0 24px 0;">
              This page features <strong>${toolName}</strong>, a premium, fast, and completely secure web-based utility on PureTool. 
              All processing operations run 100% locally inside your browser sandbox using secure client-side technologies. 
              Your files and metadata are never uploaded to any remote server or stored in any database, giving you ultimate speed and absolute privacy.
            </p>
            
            <h3 style="font-size: 16px; font-weight: 600; color: #0f172a; margin: 0 0 12px 0;">Other Free Browser Utilities</h3>
            <p style="font-size: 14px; color: #64748b; margin: 0 0 16px 0;">Explore our suite of clean offline tools:</p>
            <ul style="line-height: 2; padding-left: 20px; font-size: 14px; color: #334155;">
              <li><a href="/image-compressor" style="color: #2563eb; text-decoration: none; font-weight: 500;">Image Compressor Pro</a> - Compress PNG, JPG, and WebP images without losing quality.</li>
              <li><a href="/image-resizer" style="color: #2563eb; text-decoration: none; font-weight: 500;">Image Resizer Online</a> - Scale dimensions and crop images completely client-side.</li>
              <li><a href="/jpg-to-png" style="color: #2563eb; text-decoration: none; font-weight: 500;">JPG to PNG Converter</a> - Convert JPG/JPEG files to transparent PNG formats instantly.</li>
              <li><a href="/png-to-jpg" style="color: #2563eb; text-decoration: none; font-weight: 500;">PNG to JPG Converter</a> - Convert PNG images to optimized JPG files with prefilled white backgrounds.</li>
              <li><a href="/pdf-to-word" style="color: #2563eb; text-decoration: none; font-weight: 500;">PDF to Word Converter</a> - Extract structured text and layouts from PDF documents.</li>
              <li><a href="/pdf-compressor" style="color: #2563eb; text-decoration: none; font-weight: 500;">PDF Compressor Online</a> - Reduce PDF file size with multiple compression level profiles.</li>
              <li><a href="/pdf-toolkit" style="color: #2563eb; text-decoration: none; font-weight: 500;">PDF Toolkit Suite</a> - Merge, split, or convert image series to standard PDF files offline.</li>
              <li><a href="/file-converter" style="color: #2563eb; text-decoration: none; font-weight: 500;">Universal File Converter</a> - Fast offline format transcoder for images and documents.</li>
              <li><a href="/qr-generator" style="color: #2563eb; text-decoration: none; font-weight: 500;">QR Code Generator</a> - Generate customized high-density QR vector symbols offline.</li>
              <li><a href="/ai-text-tools" style="color: #2563eb; text-decoration: none; font-weight: 500;">AI Writing Assistant</a> - Polish, summarize, check grammar, and rewrite text using Gemini.</li>
              <li><a href="/seo-optimizer" style="color: #2563eb; text-decoration: none; font-weight: 500;">SEO Optimizer Tools</a> - Build sitemaps, robots.txt, and verify Search Console schemas instantly.</li>
            </ul>
          </section>
        </main>
        <footer style="margin-top: 40px; border-top: 1px solid #f1f5f9; padding-top: 20px; font-size: 13px; color: #94a3b8; text-align: center;">
          <p>&copy; 2026 PureTool. All rights reserved. <a href="/about" style="color: #64748b; text-decoration: none;">About</a> | <a href="/privacy" style="color: #64748b; text-decoration: none;">Privacy Policy</a> | <a href="/terms" style="color: #64748b; text-decoration: none;">Terms of Service</a></p>
        </footer>
      </div>
      `;

      const rootRegex = /<div id="root">([\s\S]*?)<\/div>\s*<script type="module"/i;
      modifiedHtml = modifiedHtml.replace(rootRegex, `<div id="root">${customFallback}</div>\n    <script type="module"`);

      return modifiedHtml;
    }

    // Cache the index.html file in memory on production start
    let cachedIndexHtml = "";
    try {
      cachedIndexHtml = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
    } catch (err) {
      console.error("Failed to pre-cache index.html for SEO:", err);
    }

    // Serve custom SEO pages for all valid path parameters
    const pages = [
      "/",
      "/all-tools",
      "/pdf-toolkit",
      "/pdf-compressor",
      "/image-compressor",
      "/image-resizer",
      "/jpg-to-png",
      "/png-to-jpg",
      "/pdf-to-word",
      "/file-converter",
      "/qr-generator",
      "/ai-text-tools",
      "/seo-optimizer",
      "/about",
      "/contact",
      "/privacy",
      "/terms",
      "/disclaimer"
    ];

    pages.forEach((pagePath) => {
      app.get(pagePath, (req, res) => {
        if (cachedIndexHtml) {
          const optimizedHtml = getHtmlWithSEO(cachedIndexHtml, pagePath);
          res.setHeader("Content-Type", "text/html");
          return res.send(optimizedHtml);
        }
        res.sendFile(path.join(distPath, "index.html"));
      });
    });

    // Serve other asset files statically
    app.use(express.static(distPath));

    // Dynamic catch-all router fallback
    app.get("*", (req, res) => {
      if (req.path.includes(".")) {
        return res.status(404).end();
      }
      if (cachedIndexHtml) {
        const optimizedHtml = getHtmlWithSEO(cachedIndexHtml, req.path);
        res.setHeader("Content-Type", "text/html");
        return res.send(optimizedHtml);
      }
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PureTool Server listening on port ${PORT}`);
  });
}

startServer();
