import type { Project } from '@/data/projects';

export default function ProjectStudy({ project, large = false }: { project: Project; large?: boolean }) {
  return <div className={`project-study study-${project.visual} ${large ? 'study-large' : ''}`} aria-label={`${project.name} illustrative interface study`}>
    <div className="study-topline"><span>ndess / {project.number}</span><span>INTERFACE STUDY / NOT A SCREENSHOT</span></div>
    {project.visual === 'sonora' && <div className="sonora-window">
      <div className="sonora-cover"><span className="cover-ring" /><span className="cover-disc" /><small>SONORA / 01</small></div>
      <div className="sonora-meta"><b>now, in motion</b><span>Track details · visual study</span><div className="audio-line"><i /></div><div className="control-line"><span>Ⅱ</span><span>00:42 <i>—————————— 03:18</i></span><span>↗</span></div></div>
    </div>}
    {project.visual === 'notchly' && <div className="notch-stage"><div className="notch-frame"><div className="notch-island"><span className="eye eye-left" /><span className="eye eye-right" /><i /></div><span className="notch-spark">✳</span><div className="notch-readout"><span>NOW PLAYING</span><b>AMBIENT / 01</b><span className="notch-bars"><i /><i /><i /><i /><i /></span></div><span className="notch-label">SYSTEM / 01</span></div><span className="notch-crosshair">+</span></div>}
    {project.visual === 'selyux' && <div className="server-screen"><div className="server-sidebar"><span className="pixel-mark">S</span><i /><i /><i /><i /></div><div className="server-main"><small>WORLD / SEASON 04</small><strong>Find your<br />next world.</strong><div className="server-tiles"><i /><i /><i /></div><span className="server-button">ENTER ECOSYSTEM ↗</span></div><div className="server-sun" /></div>}
    {project.visual === 'lyricflow' && <div className="lyric-stage"><span className="lyric-time">03:14 — STUDY 04</span><div className="lyric-words"><i>Somewhere</i><strong>between<br />the <em>notes</em></strong><i>the room becomes light.</i></div><span className="lyric-wave">∿ ∿ ∿ ∿ ∿ ∿ ∿</span></div>}
    <span className="study-corner" aria-hidden="true">↗</span>
  </div>;
}
