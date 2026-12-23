import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import ProjectMockup from './ProjectMockup';

export default function ProjectModal({ selectedProject, setSelectedProject, setFormData, navigateToSection }) {
  return (
    <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0D1117] border border-white/15 shadow-2xl">
            {/* Modal Header Visual */}
            <div className="relative h-56 border-b border-white/10">
              <ProjectMockup type={selectedProject.mockupType} />
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-bold text-white mt-3">
                  {selectedProject.name}
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {selectedProject.overview}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#05070B] border border-white/10 p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-rose-300 mb-2">
                    The Challenge
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#05070B] border border-white/10 p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-2">
                    The Solution
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
                  Key Deliverables
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {selectedProject.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.05] text-slate-200 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => {
                    const projectType =
                      selectedProject.category === 'E-commerce'
                        ? 'E-commerce Website'
                        : selectedProject.category === 'Web Applications'
                        ? 'Web Application'
                        : selectedProject.category === 'Landing Pages'
                        ? 'Landing Page'
                        : selectedProject.category === 'Custom Solutions'
                        ? 'Custom Website'
                        : 'Business Website';
                    setFormData((prev) => ({ ...prev, websiteType: projectType }));
                    setSelectedProject(null);
                    navigateToSection('#contact');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                >
                  Start a Similar Project
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 rounded-full text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      
  );
}
