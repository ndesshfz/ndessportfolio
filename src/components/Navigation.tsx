'use client';

import { useEffect, useState } from 'react';

const links = [
  ['COVER', 'index'], ['ABOUT', 'about'], ['STACK', 'expertise'], ['WORK', 'work'], ['LAB', 'experiments'], ['JOURNEY', 'journey'], ['CONTACT', 'contact'],
];

export default function Navigation() {
  const [active, setActive] = useState('index');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActive(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <header className="site-header">
    <a className="brand" href="#index" aria-label="ndess home">ndess<span className="brand-period">.</span></a>
    <span className="header-coordinate">FULL-STACK <i>/</i> DEVELOPER</span>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
      <span>{open ? 'CLOSE' : 'MENU'}</span><span className="menu-glyph" aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    <nav id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
      {links.map(([label, id], index) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
        <span className="nav-index">0{index + 1}</span>{label}<span className="nav-active" />
      </a>)}
    </nav>
  </header>;
}
