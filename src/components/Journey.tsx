import { journey } from '@/data/journey';

export default function Journey() {
  return <section className="journey section-frame" id="journey" aria-labelledby="journey-title">
    <div className="section-head" data-reveal><span className="eyebrow"><i>05</i> DEVELOPMENT JOURNEY</span><span className="section-count">FROM THE ARCHIVE</span></div>
    <h2 id="journey-title" data-reveal>The back<br /><em>issues.</em></h2>
    <ol className="timeline">
      {journey.map((entry) => <li key={entry.title} data-reveal>
        <span className="stamp">{entry.date}</span>
        <article className="sheet"><h3>{entry.title}</h3><p>{entry.text}</p></article>
      </li>)}
    </ol>
  </section>;
}
