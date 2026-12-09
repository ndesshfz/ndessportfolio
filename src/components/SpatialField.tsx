/**
 * Fixed atmospheric layer.
 *
 * Presentation only: the motion that drives it (`--scroll-progress`,
 * `--smooth-x/y`) is published once by `useSpatialMotion`, so this layer stays
 * a plain element and the JS never needs to know its markup.
 */
export default function SpatialField() {
  return <div className="spatial-field" aria-hidden="true">
    <div className="atmosphere" />
    <div className="pointer-glow" />
    <div className="ambient-grid" />
    <span className="dust dust-a" /><span className="dust dust-b" /><span className="dust dust-c" /><span className="dust dust-d" /><span className="dust dust-e" />
    <span className="glyph glyph-ring" /><span className="glyph glyph-square" /><span className="glyph glyph-diamond" />
    <div className="orbital-system">
      <span className="orbit orbit-a" /><span className="orbit orbit-b" />
      <span className="orbital-core"><span /></span><span className="orbit-node" />
    </div>
    <div className="traveller traveller-one" /><div className="traveller traveller-two" />
  </div>;
}
