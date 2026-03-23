import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import { ConsultationProvider } from "@/components/ConsultationModal/ConsultationContext";
import { Footer } from "@/components/Footer/Footer";
import { Navbar } from "@/components/Navbar/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";
import { WhatsAppFloat } from "@/components/WhatsAppFloat/WhatsAppFloat";
import { SITE_SLOGAN } from "@/lib/brand";
import "./globals.css";
import styles from "./layout.module.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorantStat = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-stat",
  display: "swap",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eafinancesolutions.example.com"),
  title: {
    default: "E.A. Finance Solutions",
    template: "%s | E.A. Finance Solutions",
  },
  description: `${SITE_SLOGAN} Professional financial advisory, consulting, and compliance-aware support for clients in Ghana.`,
  openGraph: {
    type: "website",
    locale: "en_GH",
    siteName: "E.A. Finance Solutions",
    title: "E.A. Finance Solutions",
    description: `${SITE_SLOGAN} Advisory and consulting for individuals, SMEs, and corporates in Ghana.`,
  },
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${cormorantStat.variable}`}
    >
      <body className={styles.body}>
        <a href="#main-content" className="skipLink">
          Skip to content
        </a>
        <ConsultationProvider>
          <Navbar />
          <main id="main-content" className="pageMain pageEnter">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
          <WhatsAppFloat />
        </ConsultationProvider>
      </body>
    </html>
  );
}
