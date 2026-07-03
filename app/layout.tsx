import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPARK",
  description: "Landing page metodologi pengembangan software untuk coding agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full bg-blueprint-bg font-sans text-blueprint-text">
        {children}
      </body>
    </html>
  );
}
