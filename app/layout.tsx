import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smartshop Digital | Operations Console",
  description: "Prototype dashboard for subsidized commodity distribution operations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
