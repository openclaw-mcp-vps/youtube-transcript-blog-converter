import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Transcript Blog Converter – Turn Videos into SEO Blog Posts",
  description: "Convert YouTube videos into SEO-optimized blog posts in seconds. Paste a URL, get a fully structured article ready to publish."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="101fa0a9-0355-46dd-9083-e88ceb19bdce"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
