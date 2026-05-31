import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#020617" }],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pdfconversortool.online"),
  title: { default: "PDF Conversor Tool — Herramientas PDF Gratis", template: "%s | PDFConversorTool" },
  description: "Herramientas PDF gratuitas: unir, comprimir, dividir, rotar PDFs, convertir JPG a PDF y PDF a Word. Sin registro, sin límites.",
  keywords: ["conversor pdf", "unir pdf", "comprimir pdf", "dividir pdf", "jpg a pdf", "pdf a word", "pdf gratis", "herramientas pdf online"],
  authors: [{ name: "PDFConversorTool" }],
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "es_ES", url: "https://www.pdfconversortool.online", siteName: "PDFConversorTool", title: "PDF Conversor Tool — Herramientas PDF Gratuitas", description: "Unir, comprimir, dividir PDFs y más. Gratis, sin registro." },
  twitter: { card: "summary_large_image", title: "PDF Conversor Tool — Gratis", description: "Todas las herramientas PDF que necesitas. Gratis." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Google AdSense */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4188117780979840" crossOrigin="anonymous" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
