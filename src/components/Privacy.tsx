export default function Privacy() {
  return (
    <div id="privacy_policy_page" className="max-w-3xl mx-auto py-12 px-4 space-y-8 select-text">
      <div className="space-y-3">
        <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-3xs text-slate-400 font-mono font-bold uppercase tracking-widest leading-none">
          Last Updated: December 25, 2026
        </p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none text-xs text-slate-600 dark:text-slate-400 space-y-6 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            1. Overview &amp; Core Philosophy
          </h2>
          <p>
            PureTool is designed to keep your files private. Most of our utilities run directly inside your web browser using JavaScript, PDF.js, pdf-lib, and the HTML5 Canvas API. When you use those local tools, your documents and images remain inside your browser tab&apos;s memory and are released when you close or reload the page.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            2. Local Tools vs. AI Text Tools
          </h2>
          <p>
            <strong>Local File Tools (PDF, Image, Converter, QR):</strong> Files selected in PDF Toolkit, PDF Compressor, PDF to Word, Image Compressor, Image Resizer, JPG to PNG, PNG to JPG, File Converter, and QR Code Generator are processed locally in your browser and are not uploaded to PureTool servers.
          </p>
          <p>
            <strong>AI Text Tools:</strong> When you submit text on the AI Writing Tools page, that text is sent to our server-side Gemini API endpoint solely to generate the requested output. Please do not enter passwords, payment details, or confidential secrets into AI prompts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            3. Browser Storage &amp; Preferences
          </h2>
          <p>
            PureTool stores lightweight preferences in your browser&apos;s <code className="font-mono">localStorage</code>, such as your light/dark theme choice. PureTool itself does not create user accounts or sell personal data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            4. Third-Party Advertising &amp; Cookies (Google AdSense)
          </h2>
          <p>
            To keep PureTool free to use, we display ads served by Google AdSense. Third-party vendors, including Google, may use cookies or similar technologies to serve ads based on a visitor&apos;s prior visits to this site or other websites, subject to Google&apos;s Privacy Policy and regional consent settings. Visitors in the EEA, UK, or other applicable regions can manage ad personalization preferences through Google&apos;s Ad Settings and applicable consent notices.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            5. Contact Form Inquiries
          </h2>
          <p>
            If you contact us using the <a href="/contact" className="text-indigo-600 dark:text-indigo-400 hover:underline">Contact page</a>, the name, email, topic, and message you submit are used only to respond to your inquiry and are never sold to third parties.
          </p>
        </section>
      </div>
    </div>
  );
}
