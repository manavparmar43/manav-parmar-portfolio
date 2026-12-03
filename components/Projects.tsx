import Link from "next/link";
import { PROJECTS, CURRENT_WORK } from "@/lib/portfolio-data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-28 bg-slate-900/40 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8 bg-gradient-to-r from-cyan-500 to-blue-600" />
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
            Projects
          </span>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Things I&apos;ve{" "}
            <span className="gradient-text">Built</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl">
            A selection of production projects, enterprise systems, and AI products I&apos;ve
            engineered from concept to deployment.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              className={`group relative flex flex-col p-6 rounded-2xl bg-gradient-to-br ${project.color} border ${project.border} hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 card-glow`}
            >
              {/* Featured badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold shadow-lg">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Featured
                </div>
              )}

              {/* Project header */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${project.accent} opacity-70`}>
                    {project.company}
                  </span>
                </div>
                <h3 className="text-white font-bold text-xl mb-1">{project.name}</h3>
                <p className={`text-sm font-medium ${project.accent}`}>{project.tagline}</p>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-5 flex-1">
                {project.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-slate-400 text-sm">
                    <svg
                      className={`w-4 h-4 mt-0.5 shrink-0 ${project.accent}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${project.badgeBg}`}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action row */}
              <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-800/60">
                <span className="text-xs text-slate-400 font-medium">
                  {project.availabilityLabel}
                </span>
                <Link
                  href={`/projects#${project.slug}`}
                  className={`flex items-center gap-1.5 text-sm font-medium ${project.accent} hover:opacity-80 transition-opacity duration-200`}
                >
                  View Case Study
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* What I'm Working On Now */}
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/80 border border-cyan-500/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-600" />

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-white animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="text-white font-bold text-lg">{CURRENT_WORK.name}</h3>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  {CURRENT_WORK.status}
                </span>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-4">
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
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Explore detailed project case studies
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
