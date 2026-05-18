import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OrbitFlow — AI-native Web3 command center",
  description:
    "OrbitFlow is a MiMo-powered concept site for AI-native Web3 operations, built as a distinct branded submission-ready landing page.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
