import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Promptwatch - AI Search Visibility Platform",
  description: "Track and optimize visibility in ChatGPT, Gemini and other AI Search engines",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
