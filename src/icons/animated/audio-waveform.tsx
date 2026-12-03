import type { SVGProps } from 'react'

export interface AudioWaveformIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A word travels down the line: a ripple runs through the wave from left to right. Each hump in turn
// ducks almost flat, then springs back out past its height (the small outer humps leap, the tall middle
// ones have no headroom and just kick), bounces once and settles, so the pulse visibly travels.
// The single Lucide path is swapped for __fx stand-ins (its arcs and the straight runs between them)
// for the length of the play. Each hump's height lives in a registered custom property, and every arc
// and every run computes its transform from the same properties, so the joints can never come apart.
const css = `
@property --la-audio-waveform-m1 { syntax: "\\3C number\\3E"; inherits: true; initial-value: 1; }
@property --la-audio-waveform-m2 { syntax: "\\3C number\\3E"; inherits: true; initial-value: 1; }
@property --la-audio-waveform-m3 { syntax: "\\3C number\\3E"; inherits: true; initial-value: 1; }
@property --la-audio-waveform-m4 { syntax: "\\3C number\\3E"; inherits: true; initial-value: 1; }
.la-audio-waveform .la-audio-waveform__fx-piece, .la-audio-waveform .la-audio-waveform__fx-e0, .la-audio-waveform .la-audio-waveform__fx-v1, .la-audio-waveform .la-audio-waveform__fx-t1, .la-audio-waveform .la-audio-waveform__fx-v2, .la-audio-waveform .la-audio-waveform__fx-b1, .la-audio-waveform .la-audio-waveform__fx-v3, .la-audio-waveform .la-audio-waveform__fx-t2, .la-audio-waveform .la-audio-waveform__fx-v4, .la-audio-waveform .la-audio-waveform__fx-b2, .la-audio-waveform .la-audio-waveform__fx-v5, .la-audio-waveform .la-audio-waveform__fx-e1 { opacity: 0; }
.la-audio-waveform .la-audio-waveform__fx-v1 { transform-box: view-box; transform-origin: 4px 11px; transform: translateY(calc(0 * 1px)) scaleY(calc(1 + ((-5 * (var(--la-audio-waveform-m1) - 1)) - 0) / -4)); }
.la-audio-waveform .la-audio-waveform__fx-t1 { transform: translateY(calc(-5 * (var(--la-audio-waveform-m1) - 1) * 1px)); }
.la-audio-waveform .la-audio-waveform__fx-v2 { transform-box: view-box; transform-origin: 8px 7px; transform: translateY(calc((-5 * (var(--la-audio-waveform-m1) - 1)) * 1px)) scaleY(calc(1 + ((8 * (var(--la-audio-waveform-m2) - 1)) - (-5 * (var(--la-audio-waveform-m1) - 1))) / 13)); }
.la-audio-waveform .la-audio-waveform__fx-b1 { transform: translateY(calc(8 * (var(--la-audio-waveform-m2) - 1) * 1px)); }
.la-audio-waveform .la-audio-waveform__fx-v3 { transform-box: view-box; transform-origin: 12px 20px; transform: translateY(calc((8 * (var(--la-audio-waveform-m2) - 1)) * 1px)) scaleY(calc(1 + ((-8 * (var(--la-audio-waveform-m3) - 1)) - (8 * (var(--la-audio-waveform-m2) - 1))) / -16)); }
.la-audio-waveform .la-audio-waveform__fx-t2 { transform: translateY(calc(-8 * (var(--la-audio-waveform-m3) - 1) * 1px)); }
.la-audio-waveform .la-audio-waveform__fx-v4 { transform-box: view-box; transform-origin: 16px 4px; transform: translateY(calc((-8 * (var(--la-audio-waveform-m3) - 1)) * 1px)) scaleY(calc(1 + ((5 * (var(--la-audio-waveform-m4) - 1)) - (-8 * (var(--la-audio-waveform-m3) - 1))) / 13)); }
.la-audio-waveform .la-audio-waveform__fx-b2 { transform: translateY(calc(5 * (var(--la-audio-waveform-m4) - 1) * 1px)); }
.la-audio-waveform .la-audio-waveform__fx-v5 { transform-box: view-box; transform-origin: 20px 17px; transform: translateY(calc((5 * (var(--la-audio-waveform-m4) - 1)) * 1px)) scaleY(calc(1 + (0 - (5 * (var(--la-audio-waveform-m4) - 1))) / -4)); }
.la-audio-waveform:hover, .la-audio-waveform.la-on { animation: la-audio-waveform-h1 1.05s both, la-audio-waveform-h2 1.05s both, la-audio-waveform-h3 1.05s both, la-audio-waveform-h4 1.05s both; }
.la-audio-waveform:hover .la-audio-waveform__wave, .la-audio-waveform.la-on .la-audio-waveform__wave { animation: la-audio-waveform-hide 1.05s both; }
.la-audio-waveform:hover .la-audio-waveform__fx-piece, .la-audio-waveform.la-on .la-audio-waveform__fx-piece { animation: la-audio-waveform-show 1.05s both; }
@keyframes la-audio-waveform-h1 {
  0% { --la-audio-waveform-m1: 1; animation-timing-function: ease-in-out; }
  10% { --la-audio-waveform-m1: 1; animation-timing-function: ease-in-out; }
  16% { --la-audio-waveform-m1: 0.15; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { --la-audio-waveform-m1: 1.6; animation-timing-function: ease-in-out; }
  32% { --la-audio-waveform-m1: 0.78; animation-timing-function: ease-in-out; }
  40% { --la-audio-waveform-m1: 1.2; animation-timing-function: ease-in-out; }
  48%, 100% { --la-audio-waveform-m1: 1; }
}
@keyframes la-audio-waveform-h2 {
  0% { --la-audio-waveform-m2: 1; animation-timing-function: ease-in-out; }
  17% { --la-audio-waveform-m2: 1; animation-timing-function: ease-in-out; }
  23% { --la-audio-waveform-m2: 0.15; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { --la-audio-waveform-m2: 1.05; animation-timing-function: ease-in-out; }
  39% { --la-audio-waveform-m2: 0.78; animation-timing-function: ease-in-out; }
  47% { --la-audio-waveform-m2: 1.025; animation-timing-function: ease-in-out; }
  55%, 100% { --la-audio-waveform-m2: 1; }
}
@keyframes la-audio-waveform-h3 {
  0% { --la-audio-waveform-m3: 1; animation-timing-function: ease-in-out; }
  24% { --la-audio-waveform-m3: 1; animation-timing-function: ease-in-out; }
  30% { --la-audio-waveform-m3: 0.15; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { --la-audio-waveform-m3: 1.05; animation-timing-function: ease-in-out; }
  46% { --la-audio-waveform-m3: 0.78; animation-timing-function: ease-in-out; }
  54% { --la-audio-waveform-m3: 1.025; animation-timing-function: ease-in-out; }
  62%, 100% { --la-audio-waveform-m3: 1; }
}
@keyframes la-audio-waveform-h4 {
  0% { --la-audio-waveform-m4: 1; animation-timing-function: ease-in-out; }
  31% { --la-audio-waveform-m4: 1; animation-timing-function: ease-in-out; }
  37% { --la-audio-waveform-m4: 0.15; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { --la-audio-waveform-m4: 1.6; animation-timing-function: ease-in-out; }
  53% { --la-audio-waveform-m4: 0.78; animation-timing-function: ease-in-out; }
  61% { --la-audio-waveform-m4: 1.2; animation-timing-function: ease-in-out; }
  69%, 100% { --la-audio-waveform-m4: 1; }
}
@keyframes la-audio-waveform-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1%, 98% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-audio-waveform-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1%, 98% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-audio-waveform, .la-audio-waveform .la-audio-waveform__wave, .la-audio-waveform .la-audio-waveform__fx-piece, .la-audio-waveform .la-audio-waveform__fx-e0, .la-audio-waveform .la-audio-waveform__fx-v1, .la-audio-waveform .la-audio-waveform__fx-t1, .la-audio-waveform .la-audio-waveform__fx-v2, .la-audio-waveform .la-audio-waveform__fx-b1, .la-audio-waveform .la-audio-waveform__fx-v3, .la-audio-waveform .la-audio-waveform__fx-t2, .la-audio-waveform .la-audio-waveform__fx-v4, .la-audio-waveform .la-audio-waveform__fx-b2, .la-audio-waveform .la-audio-waveform__fx-v5, .la-audio-waveform .la-audio-waveform__fx-e1 { animation: none !important; } }
`

export function AudioWaveformIcon({ size = 24, animate, className, ...props }: AudioWaveformIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-audio-waveform${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-audio-waveform__wave" d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-e0" d="M2 13a2 2 0 0 0 2-2" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-v1" d="M4 11V7" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-t1" d="M4 7a2 2 0 0 1 4 0" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-v2" d="M8 7v13" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-b1" d="M8 20a2 2 0 0 0 4 0" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-v3" d="M12 20V4" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-t2" d="M12 4a2 2 0 0 1 4 0" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-v4" d="M16 4v13" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-b2" d="M16 17a2 2 0 0 0 4 0" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-v5" d="M20 17v-4" />
      <path className="la-audio-waveform__fx-piece la-audio-waveform__fx-e1" d="M20 13a2 2 0 0 1 2-2" />
    </svg>
  )
}

export default AudioWaveformIcon
