import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import { site } from "@/content/site";
import { THEME_PALETTES } from "@/content/themes";
import { CursorFollower } from "@/components/CursorFollower";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://raiyyantanweer.vercel.app",
  ),
  title: site.metadata.title,
  description: site.metadata.description,
  authors: [{ name: site.name, url: site.links.github }],
  keywords: [
    "Raiyyan Tanweer",
    "Computer Science",
    "Data Science",
    "AI Projects",
    "Portfolio",
  ],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: site.metadata.title,
    description: site.metadata.description,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.metadata.title,
    description: site.metadata.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const palettePayload = JSON.stringify(
  Object.fromEntries(
    THEME_PALETTES.map((p) => [
      p.id,
      {
        mode: p.mode,
        vars: {
          "--bg": p.bg,
          "--surface": p.surface,
          "--ink": p.ink,
          "--muted": p.muted,
          "--accent": p.accent,
          "--line": p.line,
          "--grid": p.grid,
          "--glow": p.glow,
          "--cursor-glow": p.cursorGlow,
          "--nav-bg": p.navBg,
          "--accent-ink": p.accentInk,
        },
      },
    ]),
  ),
);

const themeInitScript = `
(function() {
  var palettes = ${palettePayload};
  try {
    var root = document.documentElement;
    var storedPalette = window.localStorage.getItem('theme-palette');
    if (storedPalette && palettes[storedPalette]) {
      var entry = palettes[storedPalette];
      root.setAttribute('data-theme', entry.mode);
      root.setAttribute('data-palette', storedPalette);
      var keys = Object.keys(entry.vars);
      for (var i = 0; i < keys.length; i++) {
        root.style.setProperty(keys[i], entry.vars[keys[i]]);
      }
      return;
    }
    var stored = window.localStorage.getItem('theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.setAttribute('data-theme', theme);
  } catch (e) {
    try {
      var fallback = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', fallback);
    } catch (_) {}
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}
