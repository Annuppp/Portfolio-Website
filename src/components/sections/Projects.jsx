import { FiGithub, FiExternalLink, FiCheckCircle } from "react-icons/fi";
import { projectsData } from "../../data/portfolioData";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-16 border-t border-stone-800/80 scroll-mt-16"
    >
      <div className="mb-10">
        <h2 className="text-xs font-mono text-orange-400 uppercase tracking-widest mb-2">
          // 02. Featured Work
        </h2>
        <h3 className="text-2xl sm:text-3xl font-bold text-stone-100">
          Featured Architecture
        </h3>
      </div>

      <div className="space-y-12">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="bg-stone-900/40 rounded-2xl border border-stone-800/90 hover:border-stone-700/90 transition-all overflow-hidden shadow-2xl"
          >
            {/* macOS Browser Mockup Top Bar */}
            <div className="bg-[#0c0a09] px-4 py-3 border-b border-stone-800/90 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/70 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/70 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block"></span>
              </div>

              {/* Address Bar */}
              <div className="flex-1 max-w-sm mx-auto bg-stone-900/90 border border-stone-800 text-stone-400 text-xs font-mono px-3 py-1 rounded-md text-center flex items-center justify-center gap-1.5 truncate">
                <span className="text-orange-400 text-[10px]">https://</span>
                {project.browserUrl}
              </div>

              {/* Action Links */}
              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  className="p-1.5 text-stone-400 hover:text-orange-300 hover:bg-stone-850 rounded transition-colors"
                  aria-label="View Source Code"
                  title="Source Code"
                >
                  <FiGithub size={16} />
                </a>
                <a
                  href={project.liveUrl}
                  className="p-1.5 text-stone-400 hover:text-orange-300 hover:bg-stone-850 rounded transition-colors"
                  aria-label="View Live Project"
                  title="Live Demo"
                >
                  <FiExternalLink size={16} />
                </a>
              </div>
            </div>

            {/* Visual Dashboard Mockup UI Preview */}
            <div className="bg-stone-950/70 p-6 border-b border-stone-800/80">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                {project.dashboardStats.map((stat, sIdx) => (
                  <div
                    key={sIdx}
                    className="bg-stone-900/80 border border-stone-800 rounded-lg p-3"
                  >
                    <div className="text-[11px] font-mono text-stone-500">
                      {stat.label}
                    </div>
                    <div className="text-xl font-bold text-stone-100">
                      {stat.value}
                    </div>
                    <div
                      className={`text-[10px] font-mono ${
                        stat.badgeStyle === "emerald"
                          ? "text-emerald-400"
                          : "text-orange-300/90"
                      }`}
                    >
                      {stat.badge}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <span className="inline-block text-xs font-mono text-orange-400/90 uppercase tracking-wider mb-1">
                    {project.tagline}
                  </span>
                  <h4 className="text-2xl font-bold text-stone-100">
                    {project.title}
                  </h4>
                </div>
              </div>

              <p className="mb-6 leading-relaxed text-stone-300">
                {project.description}
              </p>

              {/* Architecture Highlights */}
              <div className="space-y-3 mb-8">
                {project.highlights.map((h, hIdx) => (
                  <div
                    key={hIdx}
                    className="flex items-start gap-3 text-sm text-stone-300"
                  >
                    <FiCheckCircle
                      className="text-orange-400 shrink-0 mt-0.5"
                      size={16}
                    />
                    <span>
                      {h.beforeText}
                      {h.codeHighlight && (
                        <code className="text-orange-300 bg-stone-950 px-1.5 py-0.5 rounded text-xs border border-stone-800">
                          {h.codeHighlight}
                        </code>
                      )}
                      {h.afterText}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-stone-950 rounded-full text-orange-300/90 border border-stone-800/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

