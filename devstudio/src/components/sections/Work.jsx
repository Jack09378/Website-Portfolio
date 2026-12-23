import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/content';
import ProjectMockup from '../ui/ProjectMockup';

export default function Work({ setSelectedProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);
  return (
    <>
      <section
          id="work"
          className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
                  <span className="w-6 h-[1px] bg-indigo-400" />
                  Selected Work
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Projects Crafted for Real Business Impact
                </h2>
                <p className="text-slate-400">
                  Explore representative projects across business websites, e-commerce, and custom
                  full-stack applications.
                </p>
              </div>

              {/* Interactive Pill Category Filters */}
              <div className="flex flex-wrap gap-2">
                {PROJECT_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                          : 'bg-[#0D1117] text-slate-400 border border-white/10 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl bg-[#0D1117] border border-white/[0.08] hover:border-indigo-500/35 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Custom Rich UI Mockup Preview */}
                  <div className="h-52 border-b border-white/[0.08] overflow-hidden">
                    <ProjectMockup type={project.mockupType} />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-400/20">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-5">
                        {project.overview}
                      </p>
                    </div>

                    <div>
                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.04] text-slate-300 border border-white/[0.06]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Card Actions */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-indigo-400 transition-colors cursor-pointer"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        >
                          Live Preview
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
    </>
  );
}
