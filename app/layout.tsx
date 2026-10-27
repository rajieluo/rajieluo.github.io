import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const overpass = localFont({
  src: "./fonts/Overpass-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-overpass",
});

export const metadata: Metadata = {
  title: "Roger Luo, full-stack software engineer",
  description:
    "Full-stack software engineer: enterprise backends at JPMorgan Chase and SBB Research Group, and founder of CardCata, a marketplace app for trading card shows.",
  openGraph: {
    title: "Roger Luo, full-stack software engineer",
    description: "Enterprise backends at JPMorgan Chase, and a product of my own, CardCata.",
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#14212e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={overpass.variable}>
      <body>{children}</body>
    </html>
  );
}
