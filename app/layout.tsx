import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Menu from "./_components/menu";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rkde.su"),
  title: "Ruslan Veselov",
  description:
    "Ruslan Veselov, Computer Science & Data Science graduate in Perth. Android apps, bots and self-hosted media tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="sticky -top-[1px] z-50 bg-gray pt-6">
          <Menu />
        </div>
        <div className="m-auto">{children}</div>
      </body>
    </html>
  );
}
