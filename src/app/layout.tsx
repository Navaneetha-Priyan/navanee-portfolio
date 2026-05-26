import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Navaneetha Priyan K | Full Stack Systems & Cloud Engineer",
  description: "Senior Full Stack Developer and AWS Certified Cloud Practitioner. Explore the NASA Mission Control styled interactive engineering dashboard showcasing clinical livestock diagnostic timelines and chatbot ticketing booking APIs.",
  keywords: [
    "Navaneetha Priyan",
    "Navaneetha Priyan K",
    "Full Stack Developer",
    "Cloud Engineer",
    "AWS Certified Cloud Practitioner",
    "IIT Madras Uzhavu Hackathon Finalist",
    "Spring Boot Systems",
    "FastAPI APIs",
    "React.js Dashboards",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Navaneetha Priyan K" }],
  openGraph: {
    title: "Navaneetha Priyan K | Full Stack Systems & Cloud Engineer",
    description: "NASA Mission Control styled interactive portfolio showing clinical livestock ML diagnostics, chatbot ticketing transaction systems, and Spring Boot CRM frameworks.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-body cosmic-gradient min-h-screen text-foreground relative overflow-x-hidden selection:bg-primary/30`}
      >
        {children}
      </body>
    </html>
  );
}
