import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {
  ALL_PAGE_IDS,
  LAST_UPDATED,
  PAGE_SEO,
  SITE_URL,
  buildCanonicalUrl,
  buildSchemasForPage,
  isKnownPath,
  pageIdToPath,
  pathToPageId,
} from "./src/data/seoData";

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
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_PAGE_IDS.map((pageId) => {
  const loc = buildCanonicalUrl(pageId);
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LAST_UPDATED}</lastmod>
  </url>`;
}).join("\n")}
</urlset>`;
    res.send(sitemap);
  });

  // Dynamic robots.txt endpoint
  app.get("/robots.txt", (req, res) => {
    res.header("Content-Type", "text/plain");
    res.send(`User-agent: *
Allow: /
Sitemap: ${SITE_URL}/sitemap.xml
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

    function escapeHtml(value: string): string {
      return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function buildToolLinksHtml(): string {
      const toolIds = ALL_PAGE_IDS.filter(
        (id) => !["home", "about", "contact", "privacy", "terms", "disclaimer"].includes(id)
      );
      return toolIds
        .map((id) => {
          const item = PAGE_SEO[id];
          return `<li><a href="${pageIdToPath(id)}" style="color: #2563eb; text-decoration: none; font-weight: 500;">${escapeHtml(item.label)}</a> – ${escapeHtml(item.description)}</li>`;
        })
        .join("\n              ");
    }

    function getHtmlWithSEO(html: string, originalPath: string, isNotFound = false): string {
      if (isNotFound) {
        const notFoundTitle = "Page Not Found | PureTool";
        const notFoundDesc = "The page you requested could not be found. Browse all free browser-based PDF, image, converter, QR, and AI tools on PureTool.";
        let modified = html
          .replace(/<title>[^<]*<\/title>/i, `<title>${notFoundTitle}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="description" content="${notFoundDesc}" />`
          )
          .replace(
            /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
            `<meta name="robots" content="noindex, nofollow" />`
          );
        if (!/<meta\s+name="robots"/i.test(modified)) {
          modified = modified.replace(/<\/head>/i, `  <meta name="robots" content="noindex, nofollow" />\n</head>`);
        }
        const notFoundFallback = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 48px 20px; color: #1e293b; background-color: #ffffff;">
        <header style="border-bottom: 1px solid #f1f5f9; padding-bottom: 20px; margin-bottom: 28px;">
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 0;">404 – Page Not Found</h1>
          <p style="font-size: 16px; color: #64748b; margin: 8px 0 0 0;">${notFoundDesc}</p>
        </header>
        <main>
          <p style="font-size: 15px; margin: 0 0 20px 0;"><a href="/" style="color: #2563eb; font-weight: 600;">Return to PureTool Home</a> or explore our tools:</p>
          <ul style="line-height: 2; padding-left: 20px; font-size: 14px; color: #334155;">
              ${buildToolLinksHtml()}
          </ul>
        </main>
      </div>`;
        const rootRegex = /<div id="root">([\s\S]*?)<\/div>\s*<\/body>/i;
        return modified.replace(rootRegex, `<div id="root">${notFoundFallback}\n    </div>\n  </body>`);
      }

      const pageId = pathToPageId(originalPath);
      const cfg = PAGE_SEO[pageId] || PAGE_SEO.home;
      const canonicalUrl = buildCanonicalUrl(cfg.id);
      const schemas = buildSchemasForPage(cfg.id);

      const safeTitle = escapeHtml(cfg.title);
      const safeDesc = escapeHtml(cfg.description);
      const safeH1 = escapeHtml(cfg.h1);
      const safeSubtitle = escapeHtml(cfg.subtitle);

      let modifiedHtml = html.replace(/<title>[^<]*<\/title>/i, `<title>${safeTitle}</title>`);
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${safeDesc}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${safeTitle}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${safeDesc}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${canonicalUrl}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${safeTitle}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${safeDesc}" />`
      );
      modifiedHtml = modifiedHtml.replace(
        /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:url" content="${canonicalUrl}" />`
      );

      // Update or inject canonical link
      const canonicalTag = `<link rel="canonical" href="${canonicalUrl}" />`;
      if (/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i.test(modifiedHtml)) {
        modifiedHtml = modifiedHtml.replace(
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
          canonicalTag
        );
      } else {
        modifiedHtml = modifiedHtml.replace(/<\/head>/i, `  ${canonicalTag}\n</head>`);
      }

      // Inject structured JSON-LD with matching ID so client SEOHead replaces cleanly without duplicates
      const schemaPayload = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas).replace(
        /</g,
        "\\u003c"
      );
      const schemaTag = `<script id="puretool-ld-schema" type="application/ld+json">${schemaPayload}</script>`;
      modifiedHtml = modifiedHtml.replace(/<\/head>/i, `  ${schemaTag}\n</head>`);

      const stepsHtml =
        cfg.steps && cfg.steps.length > 0
          ? `<section style="margin-top: 24px;">
            <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin: 0 0 12px 0;">How to use ${safeH1}</h2>
            <ol style="line-height: 1.7; padding-left: 20px; font-size: 14px; color: #334155;">
              ${cfg.steps
                .map(
                  (step) =>
                    `<li><strong>${escapeHtml(step.title)}:</strong> ${escapeHtml(step.detail)}</li>`
                )
                .join("\n              ")}
            </ol>
          </section>`
          : "";

      const faqsHtml =
        cfg.faqs && cfg.faqs.length > 0
          ? `<section style="margin-top: 24px;">
            <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin: 0 0 12px 0;">Frequently Asked Questions</h2>
            ${cfg.faqs
              .map(
                (faq) =>
                  `<div style="margin-bottom: 12px;">
              <h3 style="font-size: 15px; font-weight: 600; color: #0f172a; margin: 0 0 4px 0;">${escapeHtml(faq.question)}</h3>
              <p style="font-size: 14px; color: #475569; margin: 0; line-height: 1.6;">${escapeHtml(faq.answer)}</p>
            </div>`
              )
              .join("\n            ")}
          </section>`
          : "";

      const customFallback = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 820px; margin: 0 auto; padding: 40px 20px; color: #1e293b; background-color: #ffffff;">
        <header style="border-bottom: 1px solid #f1f5f9; padding-bottom: 20px; margin-bottom: 28px;">
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 0; letter-spacing: -0.025em;">${safeH1}</h1>
          <p style="font-size: 16px; color: #64748b; margin: 8px 0 0 0; line-height: 1.5;">${safeSubtitle}</p>
        </header>
        <main>
          <p style="font-size: 15px; color: #334155; line-height: 1.6; margin: 0 0 16px 0;">${safeDesc}</p>
          ${stepsHtml}
          ${faqsHtml}
          <section style="margin-top: 28px;">
            <h2 style="font-size: 17px; font-weight: 700; color: #0f172a; margin: 0 0 12px 0;">Explore PureTool Utilities</h2>
            <ul style="line-height: 2; padding-left: 20px; font-size: 14px; color: #334155;">
              ${buildToolLinksHtml()}
            </ul>
          </section>
        </main>
        <footer style="margin-top: 40px; border-top: 1px solid #f1f5f9; padding-top: 20px; font-size: 13px; color: #94a3b8; text-align: center;">
          <p>&copy; 2026 PureTool. <a href="/about" style="color: #64748b; text-decoration: none;">About</a> | <a href="/contact" style="color: #64748b; text-decoration: none;">Contact</a> | <a href="/privacy" style="color: #64748b; text-decoration: none;">Privacy Policy</a> | <a href="/terms" style="color: #64748b; text-decoration: none;">Terms</a> | <a href="/disclaimer" style="color: #64748b; text-decoration: none;">Disclaimer</a></p>
        </footer>
      </div>`;

      const rootRegex = /<div id="root">([\s\S]*?)<\/div>\s*<\/body>/i;
      modifiedHtml = modifiedHtml.replace(
        rootRegex,
        `<div id="root">${customFallback}\n    </div>\n  </body>`
      );

      return modifiedHtml;
    }

    // Cache index.html in memory on production start
    let cachedIndexHtml = "";
    try {
      cachedIndexHtml = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");
    } catch (err) {
      console.error("Failed to pre-cache index.html for SEO:", err);
    }

    // Serve SSR SEO pages for all known routes
    ALL_PAGE_IDS.map(pageIdToPath).forEach((pagePath) => {
      app.get(pagePath, (req, res) => {
        if (cachedIndexHtml) {
          const optimizedHtml = getHtmlWithSEO(cachedIndexHtml, pagePath);
          res.setHeader("Content-Type", "text/html");
          return res.send(optimizedHtml);
        }
        res.sendFile(path.join(distPath, "index.html"));
      });
    });

    // Serve static assets
    app.use(express.static(distPath));

    // Catch-all handler: return real HTTP 404 for unknown routes to prevent soft 404s
    app.get("*", (req, res) => {
      if (req.path.includes(".")) {
        return res.status(404).end();
      }
      if (isKnownPath(req.path)) {
        if (cachedIndexHtml) {
          const optimizedHtml = getHtmlWithSEO(cachedIndexHtml, req.path);
          res.setHeader("Content-Type", "text/html");
          return res.send(optimizedHtml);
        }
        return res.sendFile(path.join(distPath, "index.html"));
      }
      if (cachedIndexHtml) {
        const notFoundHtml = getHtmlWithSEO(cachedIndexHtml, req.path, true);
        res.status(404).setHeader("Content-Type", "text/html");
        return res.send(notFoundHtml);
      }
      res.status(404).send("Page Not Found");
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PureTool Server listening on port ${PORT}`);
  });
}

startServer();
