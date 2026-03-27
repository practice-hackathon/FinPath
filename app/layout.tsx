import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinPath — Your Personalized Financial Journey",
  description:
    "Turn financial confusion into confident action. AI-powered personalized roadmaps, real-world simulations, and 24/7 coaching.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
