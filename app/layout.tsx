import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://xyizhan.github.io"),
  title: {
    default: "Jiaxiang Liu · Tsinghua University",
    template: "%s · Jiaxiang Liu",
  },
  description:
    "Jiaxiang Liu is a PhD student in Information Systems at Tsinghua University, working on recommender systems, causal inference, generative recommendation, LLM agents, and reinforcement learning.",
  icons: {
    icon: "/profile.jpg",
    shortcut: "/profile.jpg",
    apple: "/profile.jpg",
  },
  openGraph: {
    title: "Jiaxiang Liu · Tsinghua University",
    description:
      "Research in recommender systems, causal inference, generative recommendation, LLM agents, and reinforcement learning.",
    url: "https://xyizhan.github.io",
    siteName: "Jiaxiang Liu",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1728,
        height: 910,
        alt: "Jiaxiang Liu, PhD Student in Information Systems at Tsinghua University",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jiaxiang Liu · Tsinghua University",
    description:
      "Research in recommender systems, causal inference, generative recommendation, LLM agents, and reinforcement learning.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
      >
        <header className="site-header">
          <div className="shell nav-shell">
            <Link className="wordmark" href="/" aria-label="Jiaxiang Liu, home">
              JL
            </Link>
            <nav aria-label="Primary navigation">
              <Link href="/">Home</Link>
              <Link href="/research">Research</Link>
              <Link href="/writing">Writing</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="shell footer-inner">
            <p>© 2026 Jiaxiang Liu</p>
            <p>
              PhD Student · Information Systems · Tsinghua University
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
