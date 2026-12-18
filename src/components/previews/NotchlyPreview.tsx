/** NOTCHLY interface study: an expanding notch with eyes. Tiles are deliberately unlabelled. */
export default function NotchlyPreview() {
  return <div className="pv pv-notchly" aria-hidden="true">
    <div className="no-screen">
      <div className="no-island">
        <span className="no-eyes"><span className="no-eye"><i /></span><span className="no-eye"><i /></span></span>
        <span className="no-tiles"><i /><i /><i /></span>
      </div>
      <span className="no-word">notchly<em>.</em></span>
    </div>
  </div>;
}
