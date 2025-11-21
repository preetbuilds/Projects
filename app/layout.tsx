import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discovrr.ai - Track How AI Sees Your Brand",
  description: "Track how AI sees your brand. Across every LLM, every language, every answer. Own your AI presence.",
  keywords: ["AI", "brand visibility", "LLM tracking", "ChatGPT", "Perplexity", "search optimization"],
  authors: [{ name: "Discovrr.ai" }],
  openGraph: {
    title: "Discovrr.ai - Track How AI Sees Your Brand",
    description: "Track how AI sees your brand across every LLM, every language, every answer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
