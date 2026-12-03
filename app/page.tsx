import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
  SITE_URL,
  PERSON_INFO,
  buildPersonSchema,
  buildWebsiteSchema,
  buildProjectCreativeWorkSchemas,
} from "@/lib/portfolio-data";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildPersonSchema(),
    buildWebsiteSchema(),
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: `${PERSON_INFO.name} | ${PERSON_INFO.jobTitle}`,
      description: PERSON_INFO.shortBio,
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    ...buildProjectCreativeWorkSchemas(),
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
