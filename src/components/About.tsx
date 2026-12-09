import type { CSSProperties } from 'react';
import FloatingText from './FloatingText';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function About() {
  return <section className="about section-frame" id="about" aria-labelledby="about-title">
    <FloatingText text="DESIGN" className="float-design" duration={21} rotate={5} depth={7} />
    <div className="section-head" data-reveal><span className="eyebrow"><i>02</i> A LITTLE ABOUT ME</span><span className="section-count">INDEPENDENT / INDONESIA</span></div>
    <div className="about-layout">
      <h2 id="about-title" data-reveal="mask">
        <span className="mask-line"><span>Technology</span></span>
        <span className="mask-line" style={{ '--li': 1 } as CSSProperties}><span>becomes an</span></span>
        <span className="mask-line" style={{ '--li': 2 } as CSSProperties}><span><em>experience.</em></span></span>
      </h2>
      <div className="about-copy"><span className="about-orbit" aria-hidden="true" data-parallax="26">ndess · ndess · ndess ·</span>
        <p className="about-lead" data-reveal="focus" data-parallax-x="-10" style={delay(220)}>I’m interested in how technology becomes an experience.</p>
        <p data-reveal style={delay(300)}>I enjoy experimenting with software, exploring interfaces, and turning ideas into functional digital products.</p>
        <p data-reveal style={delay(380)}>For me, development is not only about making things work. It’s about making them <em>feel right.</em></p>
        <div className="about-signature" data-reveal style={delay(460)}><span>CREATIVE PRACTICE</span><b>Curious by design<span>↗</span></b></div>
      </div>
    </div>
    <div className="interests" data-reveal><span className="mono-label">CURRENT CURIOSITIES</span><div>{['INTERFACE SYSTEMS', 'DESKTOP SOFTWARE', 'CREATIVE CODE', 'MOTION & DETAIL'].map((item, i) => <span key={item}><i>0{i + 1}</i>{item}</span>)}</div></div>
  </section>;
}
