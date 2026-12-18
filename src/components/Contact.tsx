'use client';

import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { siteConfig } from '@/data/site-config';
import FloatingText from './FloatingText';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function Contact() {
  const cta = useRef<HTMLAnchorElement>(null);
  const onMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
    event.currentTarget.style.translate = `${dx * rect.width * 0.06}px ${dy * rect.height * 0.16}px`;
    event.currentTarget.style.rotate = `${dx * 1.4}deg`;
  };
  const onLeave = () => { if (cta.current) { cta.current.style.translate = '0 0'; cta.current.style.rotate = '0deg'; } };
  return <section className="contact section-frame" id="contact" aria-labelledby="contact-title">
    <FloatingText text="CREATE" className="float-create" duration={23} rotate={6} depth={9} />
    <div className="section-head" data-reveal><span className="eyebrow"><i>06</i> THE LAST PAGE</span><span className="section-count">LET’S BUILD SOMETHING</span></div>
    <div className="contact-object" aria-hidden="true" data-parallax="18" data-parallax-x="-10"><span /><i /></div>
    <h2 id="contact-title" data-reveal="mask">
      <span className="mask-line"><span>LET’S MAKE</span></span>
      <span className="mask-line" style={{ '--li': 1 } as CSSProperties}><span><em>something</em></span></span>
      <span className="mask-line" style={{ '--li': 2 } as CSSProperties}><span className="contact-outline">THAT MATTERS.</span></span>
    </h2>
    <div className="contact-bottom sheet">
      <p data-reveal style={delay(160)}>Good ideas begin as a conversation.<br />Bring yours along.</p>
      <div className="contact-links" data-reveal style={delay(240)}>
        {siteConfig.email && <a ref={cta} className="contact-cta" href={`mailto:${siteConfig.email}`} aria-label={`Email ${siteConfig.email}`} onPointerMove={onMove} onPointerLeave={onLeave}>{siteConfig.email}<span>↗</span></a>}
        <div className="social-links">{[{ label: 'GITHUB', url: siteConfig.github }, { label: 'INSTAGRAM', url: siteConfig.instagram }, ...siteConfig.otherSocials].filter((item) => item.url).map((item) => <a href={item.url} key={item.label} target="_blank" rel="noreferrer">{item.label} ↗</a>)}</div>
      </div>
    </div>
  </section>;
}
