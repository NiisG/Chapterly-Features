import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chapterly — Your Reading Sanctuary on iPhone & iPad",
  description:
    "Track your books, capture sticky-note quotes, climb the ABC Trek Pomodoro focus timer, and personalize your reading life with 5 editorial themes and Dark Mode.",
  metadataBase: new URL("https://www.chapterly.xyz"),
  openGraph: {
    title: "Chapterly — Your Reading Sanctuary on iPhone & iPad",
    description:
      "Track progress, save sticky-note quotes, and stay focused on iPhone and iPad.",
    url: "https://www.chapterly.xyz",
    siteName: "Chapterly",
    images: [{ url: "/v12/iphone-home.png", width: 1206, height: 2622 }],
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#FAF9F6] text-stone-900`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
