import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  X,
} from 'lucide-react';
import { projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import { ProjectThumbnail } from './ProjectThumbnail';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [gridRef, gridVisible] = useReveal();

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-[#e4e8ef] bg-[#f4f6f9] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          title="Featured Projects"
          description="Selected web applications covering accessibility auditing, geolocation-based security, and full-stack music discovery."
        />

        {/* Project cards grid */}
        <div
          ref={gridRef}
          className={`reveal ${gridVisible ? 'is-visible' : ''} mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}
        >
          {projects.map((project) => (
            <article
              key={project.id}
              className="card-elevated group flex h-full flex-col overflow-hidden rounded-2xl"
            >
              {/* Technical preview thumbnail */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="relative block h-[222px] w-full overflow-hidden border-b border-[#e4e8ef] text-left focus-visible:outline-offset-[-2px]"
                aria-label={`View details for ${project.title}`}
              >
                <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                  <ProjectThumbnail type={project.thumbnailType} />
                </div>
              </button>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-md bg-[#eff4ff] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#1d4ed8]">
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-xl font-bold text-[#0f2544]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left transition-colors hover:text-[#1d4ed8]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#475569]">
                  {project.summary}
                </p>

                {project.note && (
                  <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-[#e4e8ef] bg-[#fafbfc] px-2.5 py-2 text-[12px] leading-snug text-[#526075]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" />
                    <span>{project.note}</span>
                  </p>
                )}

                {/* Key features preview (first 3) */}
                <ul className="mt-4 space-y-1.5 text-[13px] text-[#344054]">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <ul className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-[#eef1f5]">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[#e4e8ef] bg-[#fafbfc] px-2 py-1 font-mono text-[11px] font-medium text-[#344054]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {/* Actions footer */}
                <div className="mt-auto pt-5 flex flex-wrap items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2544] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#17345e]"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0f2544] transition-colors hover:border-[#0f2544] hover:bg-[#f8fafc]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-[13px] font-semibold text-[#1d4ed8] transition-colors hover:bg-[#eff4ff]"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0a192f]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#e4e8ef] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dedicated modal header bar so close button never overlaps preview visuals */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#e4e8ef] bg-white/95 px-6 py-3.5 backdrop-blur-xs">
              <span className="inline-block truncate rounded-md bg-[#eff4ff] px-2.5 py-1 text-[11.5px] font-semibold text-[#1d4ed8]">
                {selectedProject.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#d6deea] bg-white text-[#0f2544] transition-colors hover:bg-[#f4f6f9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="h-[228px] w-full border-b border-[#e4e8ef]">
              <ProjectThumbnail type={selectedProject.thumbnailType} />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-[#0f2544]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#344054]">
                {selectedProject.summary}
              </p>

              <div className="mt-5 rounded-xl border border-[#e4e8ef] bg-[#fafbfc] p-4">
                <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0f2544]">
                  Problem It Addresses
                </h4>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#475569]">
                  {selectedProject.problemSolved}
                </p>
              </div>

              {selectedProject.note && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#bfdbfe] bg-[#eff4ff] px-4 py-3 text-[13.5px] text-[#1e3a8a]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" />
                  <span>{selectedProject.note}</span>
                </div>
              )}

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0f2544]">
                  Key Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[14px] text-[#344054]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0f2544]">
                  Technology Stack
                </h4>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-[#e4e8ef] bg-[#fafbfc] px-3 py-1.5 font-mono text-[12px] font-medium text-[#1e293b]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#e4e8ef] pt-5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0f2544] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17345e]"
                  >
                    Open Live Demo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0f2544] transition-colors hover:border-[#0f2544] hover:bg-[#f8fafc]"
                  >
                    <Github className="h-4 w-4" />
                    View on GitHub
                  </a>
                )}
                {!selectedProject.liveUrl && !selectedProject.githubUrl && (
                  <p className="text-[13px] text-[#6b7a90]">
                    Repository and live deployment links have not been published yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
