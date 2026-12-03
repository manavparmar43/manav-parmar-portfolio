import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SITE_URL,
  PROJECTS,
  CURRENT_WORK,
  buildPersonSchema,
  buildBreadcrumbSchema,
  buildProjectCreativeWorkSchemas,
} from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Projects & Case Studies — Backend, SaaS & AI Systems",
  description:
    "Explore backend and AI engineering case studies by Manav Parmar: HRMS/CRM/DOV SaaS suite, AI Dental Insurance System, IndlyURLs for TATA, Beenello, and HoneyDeck.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Case Studies | Manav Parmar — Backend Developer",
    description:
      "Production backend systems and AI products engineered by Manav Parmar using Python, Django, FastAPI, React, Node.js, OpenAI, and LangChain.",
    url: `${SITE_URL}/projects`,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Manav Parmar — Backend Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Case Studies | Manav Parmar — Backend Developer",
    description:
      "Production case studies: HRMS/CRM/DOV, AI Dental Insurance System, IndlyURLs (TATA), Beenello, and HoneyDeck.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildPersonSchema(),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ]),
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/projects#collection`,
      url: `${SITE_URL}/projects`,
      name: "Projects & Case Studies — Manav Parmar",
      description:
        "Production software development projects and AI systems built by Manav Parmar.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${SITE_URL}/projects#${project.slug}`,
          name: project.name,
        })),
      },
    },
    ...buildProjectCreativeWorkSchemas(),
  ],
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1 pt-24 pb-20">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400 mb-6">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-cyan-400 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-cyan-400 font-medium">Projects</li>
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Backend, SaaS &amp; AI <span className="gradient-text">Case Studies</span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed">
            Production systems, enterprise SaaS platforms, and AI automation products I have
            architected and shipped across RiseoTech, SolGuruz LLP, and CitrusBug Technolabs.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              id={project.slug}
              className={`p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${project.color} border ${project.border} scroll-mt-24`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${project.accent}`}
                  >
                    {project.company} &middot; {project.availabilityLabel}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    {project.name}
                  </h2>
                  <p className={`text-sm font-medium ${project.accent} mt-1`}>
                    {project.tagline}
                  </p>
                </div>
                {project.featured && (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold">
                    Featured
                  </span>
                )}
              </div>

              <p className="text-slate-300 text-base leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/60">
                  <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-2">
                    Problem Solved
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/60">
                  <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-2">
                    Developer Contribution
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
                  Key Features
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-slate-300 text-sm"
                    >
                      <span className={`mt-1 shrink-0 ${project.accent}`}>&#10003;</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${project.badgeBg}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}

          {/* Current Active Work */}
          <article className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/80 border border-cyan-500/20">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {CURRENT_WORK.name}
              </h2>
              <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                {CURRENT_WORK.status}
              </span>
            </div>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-4">
              {CURRENT_WORK.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {CURRENT_WORK.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 mt-12 border-t border-slate-800/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/experience"
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              &larr; View Work Experience
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Discuss a Project or Role &rarr;
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
