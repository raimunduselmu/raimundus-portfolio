import { useMemo, useState } from 'react';
import { BrutalContainer } from '../layout/BrutalContainer';
import { CategoryFilter } from '../projects/CategoryFilter';
import { ProjectCard } from '../projects/ProjectCard';
import { ProjectModal } from '../projects/ProjectModal';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return projects;
    return projects.filter((item) => item.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="proyek" className="py-10">
      <BrutalContainer>
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-[#ff5c35]">
              Arsip Karya
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Proyek Pilihan
            </h2>
          </div>

          <CategoryFilter
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </BrutalContainer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
