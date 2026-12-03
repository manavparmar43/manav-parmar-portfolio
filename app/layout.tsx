import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { SITE_URL, PERSON_INFO } from "@/lib/portfolio-data";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PERSON_INFO.name} | ${PERSON_INFO.jobTitle}`,
    template: `%s | ${PERSON_INFO.name}`,
  },
  description:
    "Portfolio of Manav Parmar, a Backend Developer in Gujarat, India with 4+ years of experience in Python, Django, FastAPI, Node.js, React, and AI/RAG systems.",
  keywords: [
    "Manav Parmar",
    "Manav Parmar portfolio",
    "Manav Parmar Backend Developer",
    "Backend Developer Gujarat",
    "Backend Developer India",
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
    "Gujarat",
    "India",
  ],
  authors: [{ name: PERSON_INFO.name, url: SITE_URL }],
  creator: PERSON_INFO.name,
  publisher: PERSON_INFO.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: `${PERSON_INFO.name} | ${PERSON_INFO.jobTitle}`,
    description:
      "Backend Developer in Gujarat, India with 4+ years of experience specializing in Python, Django, FastAPI, Node.js, Full-Stack Engineering, and AI/RAG pipelines.",
    siteName: `${PERSON_INFO.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON_INFO.name} | ${PERSON_INFO.jobTitle}`,
    description:
      "Backend Developer in Gujarat, India with 4+ years of experience in Python, Django, FastAPI, Node.js, and AI/RAG systems.",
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
