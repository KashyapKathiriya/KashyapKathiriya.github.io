import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";
import { site } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { COLORS } from "@/components/theme";

const sans = localFont({ src: "../fonts/geist.woff2", variable: "--sans", weight: "100 900" });
const mono = localFont({ src: "../fonts/geist-mono.woff2", variable: "--mono", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: { type: "website", siteName: site.name, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: COLORS.dark },
  ],
};

const csp =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'self'; form-action 'none'; object-src 'none'; upgrade-insecure-requests";

// Runs before paint so a saved or system theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}t=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;addEventListener("DOMContentLoaded",function(){document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=t==="dark"?"${COLORS.dark}":"${COLORS.light}"})})`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={csp} />}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="wrap top">
          <Link href="/" className="brand">{site.name}</Link>
          <nav aria-label="Main">
            <Link href="/#work">Projects</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/resume/">Résumé</Link>
          </nav>
          <ThemeToggle />
        </header>
        <main id="main">{children}</main>
        <footer className="wrap foot">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="foot-links">
            <a href={site.github}>GitHub</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={`mailto:${site.email}`}>Email</a>
          </span>
        </footer>
      </body>
    </html>
  );
}
