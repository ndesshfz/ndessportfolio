import Marquee from './Marquee';

const used = ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'React', 'Next.js', 'Node.js', 'Git', 'GitHub'];

const groups = [
  { id: 'frontend', title: 'FRONTEND', items: ['UI Development', 'Responsive Design', 'Interactive Interfaces', 'Frontend Architecture'] },
  { id: 'backend', title: 'BACKEND', items: ['API Development', 'Authentication', 'Database Integration', 'Server-side Logic'] },
  { id: 'infra', title: 'TOOLS & INFRASTRUCTURE', items: ['Git & GitHub', 'Deployment', 'Version Control', 'Development Environments'] },
];

export default function Expertise() {
  return <section className="expertise section-frame" id="expertise" aria-labelledby="expertise-title">
    <div className="section-head" data-reveal><span className="eyebrow"><i>02</i> FULL-STACK ARCHITECTURE</span><span className="section-count">FIG. A — HOW IT CONNECTS</span></div>
    <h2 id="expertise-title" data-reveal>One system,<br /><em>end to end.</em></h2>
    <Marquee className="stack-marquee" speed={42} reverse>
      {used.flatMap((name) => [<span key={name} className="stack-word">{name}</span>, <span key={`${name}-sep`} className="marquee-sep" aria-hidden="true">✳</span>])}
    </Marquee>
    <div className="diagram">
      <svg className="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M24 28 C38 12 52 46 68 36" /><path d="M76 52 C80 72 60 62 58 80" /><path d="M22 52 C16 76 36 70 44 84" /><path d="M68 36 C92 20 96 64 86 78" />
      </svg>
      {groups.map((group) => <div key={group.id} className={`sheet node node-${group.id}`} data-reveal>
        <h3>{group.title}</h3>
        <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>)}
      <span className="wire-tag tag-api" aria-hidden="true">API ⇄</span>
      <span className="wire-tag tag-db" aria-hidden="true">DATABASE</span>
      <span className="wire-tag tag-ship" aria-hidden="true">DEPLOY ↗</span>
    </div>
    <p className="exploring" data-reveal><span className="mono-label">ALSO EXPLORING</span> Tauri · Swift · Python · Vercel</p>
  </section>;
}
