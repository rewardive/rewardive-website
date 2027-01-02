import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AndroidAppBanner } from "@/components/android-app-banner";
import "./globals.css";
import logo from "../components/images/logo.png";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#14532d" },
    { media: "(prefers-color-scheme: dark)", color: "#15603a" },
  ],
};

export const metadata: Metadata = {
  title: "Rewardive - Maximize Your Credit Card Rewards & Cashback",
  description:
    "Find the best credit card for every purchase. We collect coupons and offers from across the web and recommend the right card to maximize your savings.",
  icons: {
    icon: logo.src,
    shortcut: logo.src,
    apple: logo.src,
  },
  openGraph: {
    title: "Rewardive - Maximize Your Credit Card Rewards",
    description:
      "Find the best card for every purchase. Coupons and offers collected from HDFC, ICICI, SBI, Axis & more.",
    images: [logo.src],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rewardive - Maximize Your Credit Card Rewards",
    description:
      "Find the best card for every purchase. Coupons and offers collected from HDFC, ICICI, SBI, Axis & more.",
    images: [logo.src],
  },
  itunes: {
    appId: "6756065738",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,300..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AndroidAppBanner />
          {children}
        </ThemeProvider>
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
