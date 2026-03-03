import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VAST | ZenTech",
  description: "Minimalist AI Interior Vision",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050505] text-[#888] antialiased selection:bg-red-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
