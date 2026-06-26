import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ToastContainer } from "@/components/ui/Toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Infinity Trade Hub | Premium Minimalist Workspace & Travel Gear",
  description: "Curated premium workspace accessories and luxury travel gear for digital creators. Experience fast UK delivery and outstanding British customer support.",
  keywords: "premium travel, carbon wallet, minimalist workspace, merino desk pad, luxury cabin luggage, UK express delivery",
  openGraph: {
    title: "Infinity Trade Hub | Premium Minimalist Workspace & Travel Gear",
    description: "Curated premium workspace accessories and luxury travel gear for digital creators.",
    url: "https://infinitytradehub.co.uk",
    siteName: "Infinity Trade Hub",
    locale: "en_GB",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <AppProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <ToastContainer />
        </AppProvider>
      </body>
    </html>
  );
}
