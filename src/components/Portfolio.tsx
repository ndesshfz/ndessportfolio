'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { siteConfig } from '@/data/site-config';
import { useReveal } from '@/lib/useReveal';
import { useSpatialMotion } from '@/lib/useSpatialMotion';
import TechLayer from './TechLayer';
import Expertise from './Expertise';
import Journey from './Journey';
import ProjectStudy from './ProjectStudy';
import { projects } from '@/data/projects';
import SpatialField from './SpatialField';
import ProjectList from './ProjectList';
import About from './About';
import Experiments from './Experiments';
import Contact from './Contact';
import Footer from './Footer';
import Marquee from './Marquee';
import FloatingText from './FloatingText';

const roles = [
  { label: 'FULL-STACK DEVELOPER', tone: 'heavy' },
  { label: 'interfaces', tone: 'serif' },
  { label: 'RELIABLE SYSTEMS', tone: 'outline' },
  { label: 'CREATIVE ENGINEERING', tone: 'accent' },
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function Portfolio() {
  useReveal();
  useSpatialMotion();
  const cursor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = cursor.current;
    if (!node) return;
    node.style.transform = 'translate3d(-100px,-100px,0)';
    let raf = 0, x = -100, y = -100, tx = x, ty = y;
    const tick = () => {
      x += (tx - x) * 0.25;
      y += (ty - y) * 0.25;
      node.style.transform = `translate3d(${x}px,${y}px,0)`;
      const settled = Math.abs(tx - x) < 0.4 && Math.abs(ty - y) < 0.4;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  return <>
    <span className="custom-cursor" ref={cursor} aria-hidden="true"><i /></span>
    <div className="scroll-progress" aria-hidden="true" />
    <SpatialField />
    <TechLayer />
    <main id="main">
      <section className="hero section-frame" id="index" aria-labelledby="hero-title" data-hero>
        <div className="hero-grid" data-reveal aria-hidden="true"><span>ISSUE No. 01</span><span>THE DEVELOPER COVER</span><span>{siteConfig.location}</span></div>
        <div className="hero-title-wrap">
          <p className="hero-wordmark" data-reveal="hero-mask" style={delay(100)}>ndess</p>
          <span className="eyebrow hero-eyebrow" data-reveal style={delay(200)}>ndess — Full-Stack Developer</span>
        </div>
        <div className="hero-lower">
          <h1 id="hero-title" data-reveal style={delay(300)}>BUILDING <em>digital</em> EXPERIENCES, <span>FROM FRONT TO BACK.</span></h1>
          <div className="sheet hero-intro" data-reveal style={delay(420)}>
            <p>I build digital experiences by combining thoughtful interfaces, reliable systems, and creative engineering.</p>
            <a href="#work" className="scroll-cue">OPEN THE ARCHIVE <b>↓</b></a>
          </div>
        </div>
        <div className="hero-previews" aria-hidden="true">
          {projects.filter((p) => p.tier === 'featured').map((p, i) => <div key={p.number} className={`hero-preview preview-${i + 1}`} data-parallax={i ? -38 : 44} data-parallax-rot={i ? -3 : 7}><ProjectStudy project={p} /><span className="note">{p.name}</span></div>)}
        </div>
        <span className="note hero-note" aria-hidden="true">front ↔ back</span>
      </section>

      <Marquee className="roles-marquee" speed={48}>
        {roles.map((role) => <span key={role.label} className="role" data-tone={role.tone}>{role.label}</span>).flatMap((item, index) => [item, <span key={`sep-${index}`} className="marquee-sep" aria-hidden="true">✳</span>])}
      </Marquee>

      <About />
      <Expertise />

      <section className="work" id="work" aria-labelledby="work-title">
        <ProjectList />
      </section>

      <Experiments />
      <Journey />
      <Contact />
    </main>
    <Footer />
  </>;
}
