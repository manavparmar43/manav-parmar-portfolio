import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const siteUrl = "https://manavparmar-portfolio.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Manav Parmar",
      url: siteUrl,
      email: "mailto:manavparmar43@gmail.com",
      telephone: "+91-9662771526",
      jobTitle: "Software Developer",
      description:
        "Software Developer with 4+ years of experience in Backend & Full-Stack Engineering and AI Product Development.",
      worksFor: {
        "@type": "Organization",
        name: "RiseoTech",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      sameAs: [
        "https://linkedin.com/in/manav-parmar-a61aa41aa",
        "https://github.com/manavparmar43",
      ],
      knowsAbout: [
        "Python",
        "Django",
        "Django REST Framework",
        "FastAPI",
        "React",
        "Next.js",
        "Node.js",
        "MongoDB",
        "PostgreSQL",
        "Artificial Intelligence",
        "LangChain",
        "Retrieval-Augmented Generation (RAG)",
        "Docker",
        "AWS",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Manav Parmar | Software Developer",
      description:
        "Portfolio of Manav Parmar, Software Developer specializing in Backend, Full-Stack, and AI Product Development.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Manav Parmar | Software Developer & AI Product Builder",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
