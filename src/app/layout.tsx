import type { Metadata } from "next";
import { Saira } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import ClientScrollHandler from "@/components/client-scroll-handler";
import { ThemeProvider } from "@/components/layout/theme-provider";
import Footer from "@/components/layout/footer";

const sairaSans = Saira({
  variable: "--font-saira-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sunrise Grid",
  description:
    "Your smarter alternative 🌱☀️ Affordable solar. Trusted service. Powering homes & businesses in Nigeria.",
  icons: {
    icon: "icon.png",
  },
  keywords: [
    "solar",
    "solar panels",
    "solar panel",
    "battery",
    "inverter",
    "solar energy",
    "solar power",
    "solar installation",
    "solar panel installation",
    "solar battery installation",
    "solar inverter installation",
    "solar maintenance",
    "solar panel maintenance",
    "solar battery maintenance",
    "solar inverter maintenance",
    "solar panel repair",
    "solar battery repair",
    "solar inverter repair",
    "solar panel replacement",
    "solar battery replacement",
    "solar inverter replacement",
    "solar panel installation",
    "solar battery installation",
    "solar inverter installation",
    "solar maintenance",
    "solar panel maintenance",
    "solar battery maintenance",
    "solar inverter maintenance",
    "solar panel repair",
    "solar battery repair",
    "solar inverter repair",
    "solar panel replacement",
    "solar battery replacement",
    "solar inverter replacement",
  ],
  openGraph: {
    title: "Sunrise Grid",
    description:
      "Your smarter alternative 🌱☀️ Affordable solar. Trusted service. Powering homes & businesses in Nigeria.",
    images: [
      {
        url: "https://sunrisegrid.com/og.png",
        width: 800,
        height: 600,
        alt: "Sunrise Grid",
      },
    ],
    siteName: "Sunrise Grid",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sairaSans.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ClientScrollHandler />
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
