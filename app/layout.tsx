import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "pospolite — create account",
  description: "Create your pospolite account.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}