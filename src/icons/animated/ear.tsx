import type { SVGProps } from 'react'

export interface EarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Music to its ear: a note floats up, is sucked in through the open side, and the ear swallows it: a bulge runs up
// round the inner curl and then along the whole outline down to the lobe.
const css = `
.la-ear { overflow: visible; }
.la-ear .la-ear__fx-note { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-ear .la-ear__fx-gulp-in, .la-ear .la-ear__fx-gulp-out { opacity: 0; }
.la-ear:hover .la-ear__fx-note, .la-ear.la-on .la-ear__fx-note { animation: la-ear-note 1.2s both; }
.la-ear:hover .la-ear__fx-gulp-in, .la-ear.la-on .la-ear__fx-gulp-in { animation: la-ear-gulp-in 1.2s both; }
.la-ear:hover .la-ear__fx-gulp-out, .la-ear.la-on .la-ear__fx-gulp-out { animation: la-ear-gulp-out 1.2s both; }
@keyframes la-ear-note {
  0% { opacity: 0; transform: translate(-5px, 15px) scale(0.4); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translate(-5px, 15px) rotate(-20deg) scale(0.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { opacity: 1; transform: translate(-1.6px, 11.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { opacity: 1; transform: translate(-2.4px, 12.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { opacity: 1; transform: translate(9px, 13px) scale(0.35); animation-timing-function: steps(1, end); }
  36.1%, 100% { opacity: 0; transform: translate(9px, 13px) scale(0.35); }
}
@keyframes la-ear-gulp-in {
  0%, 34.83% { opacity: 0; stroke-dasharray: 13 200; stroke-dashoffset: -87; stroke-width: 2; animation-timing-function: steps(1, end); }
  34.92% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: -87; stroke-width: 2; animation-timing-function: linear; }
  40% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: -55; stroke-width: 4; animation-timing-function: linear; }
  49.17% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: 0; stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  55.08%, 100% { opacity: 0; stroke-dasharray: 13 200; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-ear-gulp-out {
  0%, 48.25% { opacity: 0; stroke-dasharray: 13 200; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: steps(1, end); }
  48.33% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: linear; }
  55% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: -14; stroke-width: 4; animation-timing-function: linear; }
  79.17% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: -76; stroke-width: 4; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  94.17% { opacity: 1; stroke-dasharray: 13 200; stroke-dashoffset: -87; stroke-width: 2; animation-timing-function: steps(1, end); }
  94.25%, 100% { opacity: 0; stroke-dasharray: 13 200; stroke-dashoffset: -87; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-ear .la-ear__fx-note, .la-ear .la-ear__fx-gulp-in, .la-ear .la-ear__fx-gulp-out { animation: none !important; } }
`

export function EarIcon({ size = 24, animate, className, ...props }: EarIconProps) {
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
      className={`la-ear${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
      <path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
      {/* the bulge of the swallowed sound, and the note itself */}
      <path className="la-ear__fx-gulp-in" pathLength={100} strokeWidth={4} d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" />
      <path className="la-ear__fx-gulp-out" pathLength={100} strokeWidth={4} d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" />
      <path className="la-ear__fx-note" d="M-2.1 2.7a.95 .95 0 1 0 1.9 0a.95 .95 0 1 0-1.9 0M-.2 2.7V-3.4c.2 1.8 3 1.9 3 4.4" />
    </svg>
  )
}

export default EarIcon
