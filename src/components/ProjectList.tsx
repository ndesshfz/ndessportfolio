'use client';

import { useState } from 'react';
import type { PointerEvent } from 'react';
import { projects, type Project } from '@/data/projects';
import ProjectStudy from './ProjectStudy';
import ProjectDialog from './ProjectDialog';

export default function ProjectList() {
  const [selected, setSelected] = useState<Project | null>(null);
  const magnet = (event: PointerEvent<HTMLButtonElement>) => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.translate = `${(event.clientX - rect.left - rect.width / 2) * 0.012}px ${(event.clientY - rect.top - rect.height / 2) * 0.012}px`;
  };
  const resetMagnet = (event: PointerEvent<HTMLButtonElement>) => { event.currentTarget.style.translate = '0 0'; };
  return <>
    <div className="projects-list">
      {projects.map((project) => <button type="button" className="project-row" key={project.number} onPointerMove={magnet} onPointerLeave={resetMagnet} onClick={() => setSelected(project)}>
        <span className="sr-only">View project details: </span>
        <div className="project-preview" data-reveal="scale" data-parallax="26" data-parallax-scale="0.045" data-parallax-rot="1.4"><ProjectStudy project={project} /></div>
        <div className="project-info" data-reveal><div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
          <h3>{project.name}<span className="project-arrow">↗</span></h3><p>{project.description}</p>
          <div className="project-bottom"><span>{project.technologies.join('  ·  ')}</span><span className="view-project">EXPLORE PROJECT <i>↗</i></span></div>
        </div>
      </button>)}
    </div>
    <ProjectDialog project={selected} onClose={() => setSelected(null)} />
  </>;
}
