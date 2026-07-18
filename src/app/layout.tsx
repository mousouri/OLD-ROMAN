import type { Metadata } from "next";
import { Cinzel, EB_Garamond } from "next/font/google";
import "./globals.css";
import VictorianClientLayout from "@/components/victorian/client-layout";
import { Toaster } from "@/components/ui/toaster";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hawthorne & Co. — Fine Curiosities & Antiquities, Est. 1887",
  description:
    "Purveyors of the finest curiosities, antiquities, and rare artefacts since 1887. A Victorian emporium of extraordinary distinction.",
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${ebGaramond.variable} antialiased bg-parchment text-ink`}
      >
        <VictorianClientLayout>{children}</VictorianClientLayout>
        <Toaster />
      </body>
    </html>
  );
}