import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { CommandPalette } from "@/components/CommandPalette";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    template: "%s | CareerOS AI",
    default: "CareerOS AI — Personal Career Operating System",
  },
  description:
    "Track opportunities, optimize resumes, generate learning roadmaps, and land your dream role with AI-powered career intelligence.",
  keywords: [
    "internships",
    "jobs",
    "career",
    "ATS resume",
    "interview prep",
    "tech careers",
    "AI career coach",
  ],
  authors: [{ name: "CareerOS AI" }],
  openGraph: {
    title: "CareerOS AI — Personal Career Operating System",
    description:
      "Track opportunities, optimize resumes, generate learning roadmaps, and land your dream role.",
    url: "https://careeros.ai",
    siteName: "CareerOS AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerOS AI",
    description:
      "Track opportunities, optimize resumes, generate learning roadmaps, and land your dream role.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link
          rel="preload"
          href="/fonts/Inter-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/JetBrainsMono-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ("serviceWorker" in navigator) {
                window.addEventListener("load", () => {
                  navigator.serviceWorker.register("/sw.js");
                });
              }
            `,
          }}
        />
        <Providers>
          <CommandPalette />
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex flex-1 flex-col">
              <TopBar />
              <main
                id="main-content"
                className="flex-1 overflow-y-auto px-6 py-4"
              >
                <div className="mx-auto max-w-7xl">{children}</div>
              </main>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
