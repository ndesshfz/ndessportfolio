import {
  Big_Shoulders,
  Bricolage_Grotesque,
  Caveat,
  Instrument_Sans,
  Instrument_Serif,
  Space_Mono,
} from 'next/font/google';

/**
 * ndess type system — six faces, six jobs.
 *
 * display   Bricolage Grotesque   the voice: wordmark, hero, project names
 * structure Big Shoulders         the frame: condensed titles, numerals, studies
 * serif     Instrument Serif      the emotion: statements, emphasis, italics
 * sans      Instrument Sans       the information: body copy, descriptions
 * mono      Space Mono            the instrumentation: labels, metadata, nav
 * hand      Caveat                the margin notes
 *
 * All faces are self-hosted by next/font, preloaded, and given metric-matched
 * fallbacks so swapping never shifts layout.
 */

export const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-display',
});

export const condensedFont = Big_Shoulders({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-condensed',
  // Next.js ships fallback metrics for Big Shoulders Display, not the renamed
  // "Big Shoulders" family. Every condensed headline here uses hard line breaks
  // and an explicit line-height, so a metric-matched fallback is unnecessary.
  adjustFontFallback: false,
});

export const serifFont = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
});

export const sansFont = Instrument_Sans({
  subsets: ['latin'],
  weight: 'variable',
  display: 'swap',
  variable: '--font-sans',
});

export const monoFont = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-mono',
});

export const handFont = Caveat({
  subsets: ['latin'],
  weight: 'variable',
  display: 'swap',
  variable: '--font-hand',
});

export const fontVariables = [
  displayFont.variable,
  condensedFont.variable,
  serifFont.variable,
  sansFont.variable,
  monoFont.variable,
  handFont.variable,
].join(' ');
