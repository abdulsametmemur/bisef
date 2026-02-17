import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Bi'Şef - Mahallenin Yeni Nesil Şef Platformu | Tanıtım Sitesi",
  description: "Bi'Şef nedir? Evinizdeki mutfakları dijital restorantlara dönüştüren sosyal bir girişim modelidir. Mahallenin yeni nesil şef platformu hakkında bilgi edinin.",
  keywords: ["Bi'Şef", "şef platformu", "aşçı", "yemek", "mahalle", "yerel lezzet", "ev yapımı yemek", "dijital restoran", "sosyal girişim"],
  authors: [{ name: "Bi'Şef" }],
  creator: "Bi'Şef",
  publisher: "Bi'Şef",
  metadataBase: new URL("https://bisef.com"),
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
    },
  },
  openGraph: {
    title: "Bi'Şef - Mahallenin Yeni Nesil Şef Platformu",
    description: "Evinizdeki mutfakları dijital restorantlara dönüştüren sosyal bir girişim modelidir.",
    url: "https://bisef.com",
    siteName: "Bi'Şef",
    locale: "tr_TR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
