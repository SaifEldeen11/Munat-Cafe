import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Munat Cafe | Al Malqa, Riyadh",
    template: "%s | Munat Cafe",
  },
  description:
    "Munat Cafe in Al Malqa, Riyadh: coffee, desserts, mojitos, and a quiet sunlit place to settle in.",
  keywords: ["Munat Cafe", "coffee shop", "Al Malqa", "Riyadh", "cafe"],
  icons: {
    icon: "/munat-mark.svg",
  },
  openGraph: {
    title: "Munat Cafe | Al Malqa, Riyadh",
    description:
      "Coffee, desserts, mojitos, and slow neighborhood moments at Munat Cafe.",
    type: "website",
    locale: "en_SA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
