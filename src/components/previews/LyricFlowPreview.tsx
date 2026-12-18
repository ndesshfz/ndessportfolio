/**
 * LyricFlow interface study: compact player plus floating lyrics. The lines are
 * original placeholder text. The archived stamp is part of the study, so it
 * travels with the preview wherever it is shown.
 */
export default function LyricFlowPreview() {
  return <div className="pv pv-lyric" aria-hidden="true">
    <div className="ly-player">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ly-art" src="/projects/lyricflow-cover.webp" width={480} height={480} alt="" />
      <span className="ly-track"><b>Sure Thing</b><small>Miguel</small></span>
      <span className="ly-line"><i /></span>
      <span className="ly-play" />
    </div>
    <div className="ly-float">
      <span>the city turns down low</span>
      <strong>every word arrives<br />right on <em>time</em></strong>
      <span>and the room begins to glow</span>
    </div>
    <span className="ly-stamp">Archived</span>
  </div>;
}
