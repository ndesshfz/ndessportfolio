import type { CSSProperties } from 'react';
import FloatingText from './FloatingText';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function About() {
  return <section className="about section-frame" id="about" aria-labelledby="about-title">
    <FloatingText text="PROFILE" className="float-design" duration={21} rotate={5} depth={7} />
    <div className="section-head" data-reveal><span className="eyebrow"><i>01</i> DEVELOPER PROFILE</span><span className="section-count">INDONESIA</span></div>
    <div className="about-layout">
      <h2 id="about-title" data-reveal="mask">
        <span className="mask-line"><span>BEHIND</span></span>
        <span className="mask-line" style={{ '--li': 1 } as CSSProperties}><span><em>the code.</em></span></span>
      </h2>
      <div className="about-copy">
        <div className="sheet clip-a" data-reveal data-parallax-x="-10"><p className="about-lead">Full-Stack Developer.</p><p>Interested in frontend engineering and backend architecture.</p></div>
        <div className="sheet clip-b" data-reveal style={delay(120)}><p>I enjoy building functional, scalable and visually distinctive web applications.</p></div>
        <div className="sheet clip-c" data-reveal style={delay(220)}><p>Curious about different programming languages and technologies.</p></div>
        <div className="sheet clip-d" data-reveal style={delay(300)}><p>Focused on continuous learning and practical project development.</p></div>
        <span className="note about-note" data-parallax="26">learn by building!</span>
      </div>
    </div>
  </section>;
}
