import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Caveat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Zelexto Hearth Cafe — Coffee crafted for slow mornings",
  description:
    "A peaceful cafe designed for conversations, comfort, and handcrafted coffee experiences. Visit our editorial slow-living space in the heart of the city.",
  keywords: ["cafe", "specialty coffee", "slow living", "bakery", "Zelexto"],
};

const themeScript = `(()=>{try{const t=localStorage.getItem('zelexto-theme');const d=window.matchMedia('(prefers-color-scheme: dark)').matches;const v=t==='dark'||(!t&&d);document.documentElement.classList.toggle('dark',v);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${cormorant.variable} ${caveat.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
