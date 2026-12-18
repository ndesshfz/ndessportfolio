/** SONORA interface study: a floating mini-player on frosted glass. Decorative only. */
export default function SonoraPreview() {
  return <div className="pv pv-sonora" aria-hidden="true">
    <span className="so-wash so-wash-a" /><span className="so-wash so-wash-b" />
    <div className="so-player">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="so-art"><img src="/projects/sonora-cover.webp" width={225} height={225} alt="" /></div>
      <div className="so-body">
        <small>Now playing</small>
        <b>Takkan Terganti</b>
        <span className="so-artist">Marcell</span>
        <span className="so-progress"><i /></span>
        <span className="so-controls"><i className="so-prev" /><i className="so-pause" /><i className="so-next" /></span>
      </div>
    </div>
    <span className="so-word">sonora</span>
  </div>;
}
