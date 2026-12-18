import type { Project } from '@/data/projects';
import LyricFlowPreview from './previews/LyricFlowPreview';
import NotchlyPreview from './previews/NotchlyPreview';
import SonoraPreview from './previews/SonoraPreview';
import './previews/previews.css';
import './previews/selyux-photo.css';

export default function ProjectStudy({ project, large = false }: { project: Project; large?: boolean }) {
  const shot = project.screenshots?.[0];
  if (shot) {
    return <div className={`project-study study-photo photo-${project.visual} ${large ? 'study-large' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="study-shot" src={shot} width={2924} height={1742} alt={`${project.name} homepage screenshot`} loading="lazy" />
      <span className="photo-caption">SCREENSHOT / HOMEPAGE</span>
    </div>;
  }
  return <div className={`project-study study-${project.visual} ${large ? 'study-large' : ''}`} role="img" aria-label={`${project.name} illustrative interface study${project.status === 'ARCHIVED' ? ', archived project' : ''}`}>
    <div className="study-topline"><span>ndess / {project.number}</span><span>INTERFACE STUDY / NOT A SCREENSHOT</span></div>
    {project.visual === 'sonora' && <SonoraPreview />}
    {project.visual === 'notchly' && <NotchlyPreview />}
    {project.visual === 'selyux' && <div className="server-screen"><div className="server-sidebar"><span className="pixel-mark">S</span><i /><i /><i /><i /></div><div className="server-main"><small>WORLD / SEASON 04</small><strong>Find your<br />next world.</strong><div className="server-tiles"><i /><i /><i /></div><span className="server-button">ENTER ECOSYSTEM ↗</span></div><div className="server-sun" /></div>}
    {project.visual === 'lyricflow' && <LyricFlowPreview />}
    {project.visual === 'ndess' && <div className="cover-stage"><span className="cover-tape" /><strong>ndess</strong><small>THE SCRAPBOOK EDITION</small><i /><i /><i /></div>}
    <span className="study-corner" aria-hidden="true">↗</span>
  </div>;
}
