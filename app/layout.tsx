import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sf-like",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-elegant-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Auracurates | AI Video Creator",
  description:
    "Premium AI-generated video for global audiences. Where technology meets artistry.",
  openGraph: {
    title: "Auracurates | AI Video Creator",
    description:
      "Premium AI-generated video for global audiences. Where technology meets artistry.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cormorant.variable} font-sans antialiased bg-[#050505] text-[var(--foreground)]`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
