'use client';

import { useState, type CSSProperties } from 'react';
import FloatingText from './FloatingText';

const palette = [
  { name: 'STONE BLUE', value: '#639CC5' },
  { name: 'SCARLET RED', value: '#EB2F33' },
  { name: 'PAPER', value: '#F4F7FA' },
  { name: 'EGYPTIAN BLUE', value: '#03203D' },
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function Experiments() {
  const [typeScale, setTypeScale] = useState(50);
  const [colorIndex, setColorIndex] = useState(0);
  return <section className="experiments section-frame" id="experiments" aria-labelledby="experiments-title">
    <FloatingText text="EXPERIMENT" className="float-experiment" duration={28} rotate={-4} depth={12} />
    <div className="section-head" data-reveal><span className="eyebrow"><i>03</i> EXPERIMENTS / PLAYGROUND</span><span className="section-count">LIVE INPUT / LOCAL ONLY</span></div>
    <div className="section-title-line">
      <h2 id="experiments-title" data-reveal="mask">
        <span className="mask-line"><span>Small</span></span>
        <span className="mask-line" style={{ '--li': 1 } as CSSProperties}><span><em>worlds.</em></span></span>
      </h2>
      <p data-reveal="focus" data-parallax-x="-12" style={delay(280)}>Two tiny systems. Move a little,<br />see what changes.</p>
    </div>
    <div className="experiment-grid">
      <article className="experiment-panel type-panel" aria-labelledby="type-title" data-reveal data-parallax="18" style={delay(120)}>
        <div className="experiment-top"><span className="mono-label">STUDY 001 / VARIABLE TYPE</span><span className="experiment-state"><i /> INTERACTIVE</span></div>
        <div className="type-playfield"><span className="type-ghost">MOVE</span><h3 id="type-title" style={{ transform: `scale(${0.82 + typeScale / 260})`, letterSpacing: `${-0.06 + typeScale / 2500}em` }}>MOVE<br />THROUGH<br />TYPE<span>.</span></h3><span className="type-coord">X 0{Math.round(typeScale)} / Y 0{100 - typeScale}</span></div>
        <label className="range-control"><span>LETTER TENSION</span><input type="range" min="0" max="100" value={typeScale} onChange={(event) => setTypeScale(Number(event.target.value))} aria-label="Adjust letter tension" /><span>{String(typeScale).padStart(3, '0')}</span></label>
      </article>
      <article className="experiment-panel color-panel" aria-labelledby="color-title" data-parallax="24" data-tone={colorIndex} style={{ '--study-accent': palette[colorIndex].value, '--d': '220ms' } as CSSProperties} data-reveal>
        <div className="experiment-top"><span className="mono-label">STUDY 002 / COLOR FIELD</span><span className="experiment-state"><i /> INTERACTIVE</span></div>
        <button className="color-field" type="button" onClick={() => setColorIndex((colorIndex + 1) % palette.length)}>
          <span className="sr-only">Explore the next color state. </span>
          <span className="color-orbit" /><span className="color-core" /><span className="color-readout">{palette[colorIndex].value}<br />{palette[colorIndex].name} / 0{colorIndex + 1}</span><span className="color-click">CLICK / TAP TO SHIFT <b>↗</b></span>
        </button>
        <div className="color-caption"><h3 id="color-title">Color, in motion.</h3><p>A small palette that changes the atmosphere around it.</p></div>
      </article>
    </div>
  </section>;
}
