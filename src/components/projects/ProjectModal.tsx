import { useEffect } from 'react';
import type { ProjectItem } from '../../types/portfolio';
import { BrutalBadge } from '../ui/BrutalBadge';
import { BrutalButton } from '../ui/BrutalButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="brutal-border brutal-shadow max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-[#fff8e7] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <BrutalBadge className="bg-[#ffd23f]">
                {project.category}
              </BrutalBadge>
              <span className="text-xs font-bold text-[#111111]/70">
                {project.period}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="text-2xl font-black text-[#111111]"
            >
              {project.title}
            </h2>
          </div>

          <BrutalButton
            type="button"
            variant="secondary"
            onClick={onClose}
            className="px-3 py-1 text-sm"
            aria-label="Tutup modal"
          >
            ✕
          </BrutalButton>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-[#111111]/85 sm:text-base">
          {project.summary}
        </p>

        <div className="brutal-border mb-5 rounded-lg bg-white p-4">
          <h3 className="mb-2 text-sm font-black uppercase tracking-wide">
            Poin Utama
          </h3>
          <ul className="list-inside list-disc space-y-1.5 text-sm text-[#111111]/90">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="mb-2 text-sm font-black uppercase tracking-wide">
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <BrutalBadge key={tech} className="bg-white">
                {tech}
              </BrutalBadge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              <BrutalButton variant="primary">Buka Demo ↗</BrutalButton>
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              <BrutalButton variant="mint">Lihat Repository ↗</BrutalButton>
            </a>
          )}
          <BrutalButton variant="secondary" onClick={onClose}>
            Tutup
          </BrutalButton>
        </div>
      </div>
    </div>
  );
}
