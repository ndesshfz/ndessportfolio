'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { siteConfig } from '@/data/site-config';
import { useReveal } from '@/lib/useReveal';
import { useSpatialMotion } from '@/lib/useSpatialMotion';
import ShaderArt from './ui/shader-art';
import SpatialField from './SpatialField';
import ProjectList from './ProjectList';
import About from './About';
import Experiments from './Experiments';
import Contact from './Contact';
import Footer from './Footer';
import Marquee from './Marquee';
import FloatingText from './FloatingText';

const roles = [
  { label: 'UI/UX DEVELOPER', tone: 'heavy' },
  { label: 'FULLSTACK DEVELOPER', tone: 'light' },
  { label: 'CREATIVE DEVELOPER', tone: 'outline' },
  { label: 'FRONTEND DEVELOPER' },
  { label: 'Interactive Designer', tone: 'serif' },
  { label: 'DIGITAL CREATOR', tone: 'accent' },
];

const manifesto = [
  { label: 'DESIGN WITH INTENTION', tone: 'outline' },
  { label: 'BUILD WITH CURIOSITY' },
  { label: 'Explore what’s next', tone: 'serif' },
];

const stack = ['TypeScript', 'React', 'Next.js', 'Tauri', 'Swift', 'Python', 'Git', 'Vercel'];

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
    <main id="main">
      <section className="hero section-frame" id="index" aria-labelledby="hero-title" data-hero>
        <ShaderArt className="hero-field" speed={0.45} intensity={0.34} scale={1.15} interactive={false} />
        <div className="hero-grid" data-reveal aria-hidden="true"><span>INDEX / 01</span><span>EXPERIMENTAL PRACTICE</span><span>INDONESIA</span></div>
        <div className="hero-title-wrap">
          <span className="eyebrow hero-eyebrow" data-reveal style={delay(70)}><i className="status-dot" /> DIGITAL CREATOR <span>/</span> DEVELOPER</span>
          <h1 id="hero-title" data-reveal="hero-mask" style={delay(150)}>ndess</h1>
          <div className="hero-sculpture" aria-hidden="true" data-parallax="44" data-parallax-rot="7"><span className="sculpture-loop loop-one" /><span className="sculpture-loop loop-two" /><span className="sculpture-ball" /><span className="sculpture-pin" /></div>
        </div>
        <div className="hero-lower">
          <h2 data-reveal style={delay(330)}>BUILDING DIGITAL EXPERIENCES.<br /><span>EXPLORING WHAT’S NEXT.</span></h2>
          <p className="hero-description" data-reveal style={delay(440)}>An independent developer exploring the intersection of technology, design, and creative experimentation.</p>
          <div className="hero-foot" data-reveal style={delay(540)}><span className="availability"><i className="status-dot" />{siteConfig.availability}</span><span>{siteConfig.location}</span><a href="#work" className="scroll-cue">SCROLL TO EXPLORE <b>↓</b></a></div>
        </div>
        <div className="hero-index" aria-hidden="true"><span>FIELD NOTE</span><b>NO. 001</b></div>
      </section>

      <Marquee className="roles-marquee" speed={52}>
        {roles.map((role) => <span key={role.label} className="role" data-tone={role.tone}>{role.label}</span>).flatMap((item, index) => [item, <span key={`sep-${index}`} className="marquee-sep" aria-hidden="true">✳</span>])}
      </Marquee>

      <section className="work section-frame" id="work" aria-labelledby="work-title">
        <FloatingText text="DEVELOP" className="float-develop" duration={26} rotate={-7} depth={11} />
        <div className="section-head" data-reveal><span className="eyebrow"><i>01</i> SELECTED WORK</span><span className="section-count">A FEW THINGS MADE <b>↘</b></span></div>
        <div className="section-title-line">
          <h2 id="work-title" data-reveal="mask">
            <span className="mask-line"><span>Selected</span></span>
            <span className="mask-line" style={{ '--li': 1 } as CSSProperties}><span><em>work.</em></span></span>
          </h2>
          <p data-reveal style={delay(280)}>Digital products, interface ideas,<br />and the spaces between them.</p>
        </div>
        <FloatingText text="WORK" className="float-work" duration={31} rotate={4} depth={6} />
        <ProjectList />
        <div className="work-end"><span>FOUR PROJECTS / SELECTED</span><span>SCROLL TO CONTINUE ↓</span></div>
      </section>

      <About />
      <Marquee className="manifesto-marquee" speed={34} reverse>
        {manifesto.map((item) => <span key={item.label} className="manifesto" data-tone={item.tone}>{item.label}</span>).flatMap((item, index) => [item, <span key={`msep-${index}`} className="manifesto-sep" aria-hidden="true" />])}
      </Marquee>
      <Experiments />

      <section className="stack section-frame" aria-label="Technologies of interest">
        <div className="stack-label" data-reveal><span className="eyebrow"><i>04</i> TOOLS / IN PROGRESS</span><span>TECHNOLOGIES OF INTEREST</span></div>
        <div className="stack-words">{stack.map((item, index) => <span key={item} data-reveal style={delay(index * 45)}><i>0{index + 1}</i>{item}</span>)}</div>
        <p data-reveal style={delay(340)}>Tools I’m exploring and learning with.</p>
      </section>

      <Contact />
    </main>
    <Footer />
  </>;
}
