import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import {
  SITE_URL,
  buildPersonSchema,
  buildBreadcrumbSchema,
} from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Contact — Hire Software & AI Developer",
  description:
    "Contact Manav Parmar for full-time Software Developer roles, AI/RAG product development, backend architecture consulting, or full-stack freelance projects.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Manav Parmar | Software Developer",
    description:
      "Reach out via email, LinkedIn, or phone for software engineering roles and AI/full-stack projects.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Manav Parmar | Software Developer",
    description:
      "Available for full-time roles, AI product development, and backend consulting.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildPersonSchema(),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#contactpage`,
      url: `${SITE_URL}/contact`,
      name: "Contact Manav Parmar",
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

export default function ContactPage() {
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
              <li className="text-cyan-400 font-medium">Contact</li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Contact <span className="gradient-text">Manav Parmar</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed">
            Open to full-time Software Developer roles, AI/RAG product builds, and backend
            architecture consulting. Based in Ahmedabad, India (IST, UTC+5:30).
          </p>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  );
}
