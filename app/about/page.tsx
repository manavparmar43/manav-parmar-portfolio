import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";
import Skills from "@/components/Skills";
import {
  SITE_URL,
  PERSON_INFO,
  buildPersonSchema,
  buildBreadcrumbSchema,
} from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "About — Software Developer & AI Engineer",
  description:
    "Learn about Manav Parmar, a Software Developer in Ahmedabad with 4+ years of experience in Python, Django, FastAPI, React, Node.js, and AI/RAG engineering.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Manav Parmar | Software Developer",
    description:
      "4+ years of experience building scalable backend systems, full-stack web apps, and AI/RAG products. MCA from Gujarat University.",
    url: `${SITE_URL}/about`,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Manav Parmar | Software Developer",
    description:
      "Software Developer specializing in Python, Django, FastAPI, React, Node.js, and AI/RAG systems.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildPersonSchema(),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#aboutpage`,
      url: `${SITE_URL}/about`,
      name: "About Manav Parmar",
      description:
        "Background, education, engineering philosophy, and technical skills of Manav Parmar.",
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1 pt-24">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400 mb-6">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cyan-400 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-cyan-400 font-medium">About</li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            About <span className="gradient-text">{PERSON_INFO.name}</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed">
            {PERSON_INFO.shortBio}
          </p>
        </section>

        <About />
        <Skills />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/experience"
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Explore Work Experience &rarr;
            </Link>
            <Link
              href="/projects"
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              View Production Projects &rarr;
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
