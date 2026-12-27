import type { ProjectItem } from '../../types/portfolio';
import { BrutalBadge } from '../ui/BrutalBadge';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onOpen: (project: ProjectItem) => void;
}

const categoryColors: Record<ProjectItem['category'], string> = {
  'Data Science': 'bg-[#5ce1a6]',
  'Web Dev': 'bg-[#60a5fa] text-white',
  Hardware: 'bg-[#ffd23f]',
};

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <article
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="brutal-border brutal-shadow brutal-press flex h-full cursor-pointer flex-col justify-between rounded-xl bg-white p-5"
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <BrutalBadge className={categoryColors[project.category]}>
            {project.category}
          </BrutalBadge>
          <span className="text-xs font-bold text-[#111111]/70">
            {project.period}
          </span>
        </div>

        <h3 className="mb-2 text-xl font-black leading-snug text-[#111111]">
          {project.title}
        </h3>

        <p className="mb-4 text-sm leading-relaxed text-[#111111]/80">
          {project.summary}
        </p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <BrutalBadge key={tech} className="bg-[#fff8e7]">
              {tech}
            </BrutalBadge>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t-2 border-[#111111] pt-3">
        <span className="font-mono text-lg font-black">{numberLabel}</span>
        <span className="text-sm font-black">Lihat Detail →</span>
      </div>
    </article>
  );
}
