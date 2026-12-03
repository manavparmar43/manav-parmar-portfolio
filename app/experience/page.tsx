import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Experience from "@/components/Experience";
import {
  SITE_URL,
  buildPersonSchema,
  buildBreadcrumbSchema,
} from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Work Experience — 4+ Years in Backend, Full-Stack & AI",
  description:
    "Career timeline of Manav Parmar across RiseoTech, SolGuruz LLP, and CitrusBug Technolabs — building enterprise SaaS, e-commerce backends, and AI/RAG products.",
  alternates: {
    canonical: "/experience",
  },
  openGraph: {
    title: "Work Experience | Manav Parmar",
    description:
      "4+ years of software development experience across RiseoTech, SolGuruz LLP, and CitrusBug Technolabs.",
    url: `${SITE_URL}/experience`,
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work Experience | Manav Parmar",
    description:
      "Career timeline covering RiseoTech, SolGuruz LLP, and CitrusBug Technolabs.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildPersonSchema(),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Experience", path: "/experience" },
    ]),
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/experience#profilepage`,
      url: `${SITE_URL}/experience`,
      name: "Work Experience — Manav Parmar",
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

export default function ExperiencePage() {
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
              <li className="text-cyan-400 font-medium">Experience</li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed">
            Over 4 years of hands-on engineering across startups and product companies in
            Ahmedabad, India — delivering enterprise SaaS platforms, scalable REST APIs, and
            production AI automation systems.
          </p>
        </section>

        <Experience />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              View Project Case Studies &rarr;
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Get in Touch &rarr;
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
