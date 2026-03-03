import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgentForge | Build Your AI Workforce",
  description: "Custom AI agent teams for your industry. Built on OpenClaw. Real estate, law, healthcare, and 20+ industries. Secure, private, deployed in days.",
  keywords: ["AI agents", "automation", "OpenClaw", "business automation", "AI workforce"],
  openGraph: {
    title: "AgentForge | Build Your AI Workforce",
    description: "Custom AI agent teams for your industry. Built on OpenClaw.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentForge | Build Your AI Workforce",
    description: "Custom AI agent teams for your industry. Built on OpenClaw.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
