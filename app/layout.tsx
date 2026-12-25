import type { Metadata, Viewport } from "next";
import { Inter, Jersey_10 } from "next/font/google";
import Menu from "./_components/menu";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const jersey = Jersey_10({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jersey",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rkde.su"),
  title: "Ruslan Veselov",
  description:
    "Ruslan Veselov, Computer Science & Data Science graduate in Perth. Android apps, bots and self-hosted media tools.",
};

export const viewport: Viewport = { themeColor: "#1c1826" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${jersey.variable} flex min-h-svh flex-col`}
      >
        <div className="sky fixed inset-x-0 top-0 -z-10 h-lvh" />
        <Menu />
        <div className="flex w-full flex-grow flex-col">{children}</div>
      </body>
    </html>
  );
}
