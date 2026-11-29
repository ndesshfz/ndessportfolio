'use client';

import { useEffect, useRef } from 'react';
import type { Project } from '@/data/projects';
import ProjectStudy from './ProjectStudy';

export default function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (project && !node.open) node.showModal();
    if (!project && node.open) node.close();
  }, [project]);

  return <dialog ref={dialog} className="project-dialog" aria-labelledby="dialog-title" onClose={onClose} onClick={(event) => { if (event.target === dialog.current) onClose(); }}>
    {project && <div className="dialog-content">
      <div className="dialog-top"><span className="mono-label">PROJECT {project.number} / {project.category}</span><button className="dialog-close" type="button" onClick={onClose} aria-label="Close project details">CLOSE <span>×</span></button></div>
      <ProjectStudy project={project} large />
      <div className="dialog-description"><div><span className="mono-label">{project.year}{project.status ? ` / ${project.status}` : ''}</span><h2 id="dialog-title">{project.name}</h2></div><p>{project.description}</p></div>
      <div className="dialog-tech"><span className="mono-label">TECHNOLOGY</span><span>{project.technologies.join(' / ')}</span></div>
    </div>}
  </dialog>;
}
