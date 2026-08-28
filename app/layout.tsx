import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zaid Ziad Almaiah | Offensive Security Engineer",
  description:
    "Portfolio of Zaid Ziad Almaiah — offensive security engineer, penetration tester, CTF player, and cybersecurity specialist based in Amman, Jordan.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
