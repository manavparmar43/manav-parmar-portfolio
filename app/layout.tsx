import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = "https://manavparmar-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Manav Parmar | Software Developer & AI Product Builder",
    template: "%s | Manav Parmar",
  },
  description:
    "Manav Parmar is a Software Developer with 4+ years of experience in Backend & Full-Stack Engineering and AI Product Development. Specializing in Python, Django, FastAPI, React, Next.js, Node.js, and AI/RAG pipelines. Based in Ahmedabad, India.",
  keywords: [
    "Manav Parmar",
    "Manav Parmar portfolio",
    "Manav Parmar Software Developer",
    "Software Developer Ahmedabad",
    "Backend Engineer India",
    "Full Stack Developer",
    "Python Developer",
    "Django Developer",
    "FastAPI Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "AI Product Developer",
    "LangChain RAG Developer",
    "Ahmedabad",
    "India",
  ],
  authors: [{ name: "Manav Parmar", url: siteUrl }],
  creator: "Manav Parmar",
  publisher: "Manav Parmar",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Manav Parmar | Software Developer & AI Product Builder",
    description:
      "Software Developer with 4+ years of experience specializing in Backend, Full-Stack Engineering, and AI Product Development in Ahmedabad, India.",
    siteName: "Manav Parmar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manav Parmar | Software Developer & AI Product Builder",
    description:
      "Software Developer with 4+ years of experience specializing in Backend, Full-Stack Engineering, and AI Product Development.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        className={`${inter.className} bg-slate-950 text-slate-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
