export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Content Creation Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Convert YouTube Videos to{" "}
          <span className="text-[#58a6ff]">SEO-Optimized Blog Posts</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Paste any YouTube URL and get a fully structured, publish-ready blog article in seconds. Built for YouTubers, content marketers, and course creators.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200"
        >
          Start for $9/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">No credit card required to try. Cancel anytime.</p>
      </section>

      {/* How it works */}
      <section className="mb-20 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { step: "1", title: "Paste a YouTube URL", desc: "Drop in any public YouTube video link." },
          { step: "2", title: "AI Structures the Content", desc: "We extract the transcript and rewrite it into a proper blog post with headings and SEO metadata." },
          { step: "3", title: "Copy & Publish", desc: "Get clean Markdown or HTML ready to paste into your CMS." }
        ].map(({ step, title, desc }) => (
          <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-[#58a6ff] text-2xl font-black mb-2">{step}</div>
            <h3 className="text-white font-semibold mb-1">{title}</h3>
            <p className="text-[#8b949e] text-sm">{desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20 flex justify-center">
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 w-full max-w-sm text-center">
          <h2 className="text-white text-2xl font-extrabold mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to repurpose video content</p>
          <div className="text-5xl font-black text-white mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-xs mb-6">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-2 mb-8">
            {[
              "Unlimited YouTube URL conversions",
              "AI-generated headings & structure",
              "SEO title, meta description & tags",
              "Markdown & HTML export",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold mt-0.5">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-white text-2xl font-extrabold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which YouTube videos are supported?",
              a: "Any public YouTube video with captions or auto-generated subtitles. Private or unlisted videos without captions are not supported."
            },
            {
              q: "How long does conversion take?",
              a: "Most videos are converted in under 30 seconds. Longer videos (60+ minutes) may take up to a minute."
            },
            {
              q: "Can I edit the blog post after it's generated?",
              a: "Yes. You receive editable Markdown or HTML that you can refine before publishing to your blog or CMS."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} YouTube Transcript Blog Converter. All rights reserved.
      </footer>
    </main>
  );
}
