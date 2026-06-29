import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Itieoboro Eyika — Social Media Manager & Content Strategist",
  description: "Results-driven Social Media Manager and Content Strategist with 6+ years of experience helping brands grow through strategic content, video editing, and community management.",
  keywords: ["social media manager", "content strategist", "video editor", "digital marketing", "content marketing", "remote"],
  authors: [{ name: "Itieoboro Eyika" }],
  openGraph: {
    title: "Itieoboro Eyika — Social Media Manager & Content Strategist",
    description: "Helping brands grow through strategic content, storytelling, and video that drives real results.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
