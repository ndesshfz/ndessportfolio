'use client';

import { useState, type FocusEvent, type PointerEvent } from 'react';
import { projects, type Project } from '@/data/projects';
import ProjectStudy from './ProjectStudy';
import ProjectDialog from './ProjectDialog';

/**
 * The project archive. On large screens the section pins and vertical scrolling
 * moves the sheet sideways (`data-rail` publishes --layer-progress); elsewhere
 * it is a plain stacked list. Scrolling itself is never intercepted.
 */
export default function ProjectList() {
  const [selected, setSelected] = useState<Project | null>(null);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--tx', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty('--ty', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };
  const reset = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tx', '0');
    event.currentTarget.style.setProperty('--ty', '0');
  };

  /** Keyboard focus on an off-screen card scrolls the page to bring it in. */
  const follow = (event: FocusEvent<HTMLElement>) => {
    const rail = event.currentTarget;
    const track = rail.querySelector<HTMLElement>('.rail-track');
    const card = (event.target as HTMLElement).closest<HTMLElement>('.project-card');
    if (!track || !card || getComputedStyle(rail.firstElementChild as Element).position !== 'sticky') return;
    if (!(event.target as HTMLElement).matches(':focus-visible')) return;
    let left = 0;
    for (let node: HTMLElement | null = card; node && node !== track; node = node.offsetParent as HTMLElement | null) left += node.offsetLeft;
    const range = Math.max(1, track.scrollWidth - innerWidth);
    const progress = Math.min(1, Math.max(0, (left - (innerWidth - card.offsetWidth) / 2) / range));
    scrollTo({ top: rail.getBoundingClientRect().top + scrollY + progress * (rail.offsetHeight - innerHeight) });
  };

  const card = (project: Project) => <article key={project.number} className={`project-card is-${project.tier}`} data-project={project.visual}>
    <button type="button" className="project-row" onClick={() => setSelected(project)} onPointerMove={tilt} onPointerLeave={reset}>
      <span className="sr-only">View project details: </span>
      <span className="project-preview"><ProjectStudy project={project} /></span>
      <span className="project-info">
        <span className="project-meta"><span>{project.number} / {project.category}</span>{project.status && <span className="status-stamp" data-status={project.status}>{project.status}</span>}</span>
        <span className="project-name">{project.name}<span className="project-arrow" aria-hidden="true">↗</span></span>
        <span className="project-text">{project.description}</span>
        {project.technologies.length > 0 && <span className="project-bottom">{project.technologies.join('  ·  ')}</span>}
      </span>
    </button>
    {(project.repo || project.live) && <div className="project-links">
      {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">GITHUB ↗</a>}
      {project.live && <a href={project.live} target="_blank" rel="noreferrer">LIVE ↗</a>}
    </div>}
  </article>;

  return <>
    <div className="rail" data-rail onFocus={follow}>
      <div className="rail-view">
        <div className="rail-track">
          <header className="rail-intro">
            <span className="eyebrow"><i>03</i> PROJECT ARCHIVE</span>
            <h2 id="work-title">Filed<br /><em>under</em><br />built.</h2>
            <p>Two lead stories, then the smaller clippings.</p>
            <span className="note">keep scrolling →</span>
          </header>
          {projects.filter((p) => p.tier === 'featured').map(card)}
          <div className="rail-secondary">
            <span className="mono-label">ALSO IN THE FILE</span>
            {projects.filter((p) => p.tier === 'secondary').map(card)}
          </div>
        </div>
        <span className="rail-meter" aria-hidden="true"><i /></span>
      </div>
    </div>
    <ProjectDialog project={selected} onClose={() => setSelected(null)} />
  </>;
}
