import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FeedbackAI — AI-powered customer feedback triage and routing",
  description: "Automatically categorize and prioritize customer feedback, route urgent issues to the right teams. Built for customer success managers and support team leads."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4d1763be-c0f0-4434-8c69-1f6a3d73b08b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
