import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Indobox Cinema — Mini Cinema #ScreenForAll",
    template: "%s | Indobox Cinema",
  },
  description:
    "Platform mini cinema Indobox — bioskop dekat Anda dengan tiket terjangkau, peluang investasi Cinema Box, dan kerja sama distribusi film.",
  keywords: [
    "Indobox",
    "mini cinema",
    "bioskop",
    "Cinema Box",
    "investasi bioskop",
    "ScreenForAll",
  ],
  openGraph: {
    title: "Indobox Cinema — #ScreenForAll",
    description:
      "Bioskop mikro modular untuk penonton, investor, dan production house di seluruh Indonesia.",
    type: "website",
    locale: "id_ID",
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
    <html lang="id" className={`${plusJakarta.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
