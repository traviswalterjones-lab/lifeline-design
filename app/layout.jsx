import { Inter, Cutive_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import FixedBrand from "@/components/FixedBrand2";
import Splash from "@/components/Splash";

// Variable fonts — loaded without a fixed weight so the design's fine-grained
// weight axis (320 / 340 / 480 / 540 …) resolves correctly.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Cutive Mono ships in a single regular weight.
const cutiveMono = Cutive_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cutive-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.johndonnellyauthor.com"),
  title: "John Donnelly — Lifeline",
  description:
    "Lifeline: The Story of PEPFAR, the Greatest Humanitarian Initiative of Our Time — the new book from journalist John Donnelly. HarperCollins, October 2026.",
  icons: { icon: "/favicon-book.png", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: "John Donnelly — Lifeline",
    description:
      "The riveting story of how the US built PEPFAR and saved more than 26 million lives. By John Donnelly. HarperCollins, October 2026.",
    type: "book",
    // Share picture for link previews (Messages, social, Slack…) — without one,
    // apps grab the first image on the page (the WSJ logo on the landing).
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "LIFELINE by John Donnelly" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#1b0f3d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cutiveMono.variable}`}>
      <body>
        <div className="imprint" aria-hidden="true" />
        {children}
        <FixedBrand />
        <Splash />
        <Analytics />
      </body>
    </html>
  );
}
