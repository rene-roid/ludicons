import { type SVGProps, useId } from 'react'

export interface SpellCheck2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spelling corrected: the letter topples over into a typo, upside down, and gets a wavy line scribbled under it; it
// turns itself the right way up, the line goes, and it earns its tick. Then the line runs on to the next mistake.
const css = `
.la-spell-check-2 .la-spell-check-2__fx-tick, .la-spell-check-2 .la-spell-check-2__fx-halo { opacity: 0; }
.la-spell-check-2 .la-spell-check-2__letter { transform-box: view-box; transform-origin: 12px 10px; }
.la-spell-check-2:hover .la-spell-check-2__letter, .la-spell-check-2.la-on .la-spell-check-2__letter { animation: la-spell-check-2-letter 1.2s both; }
.la-spell-check-2:hover .la-spell-check-2__jolt, .la-spell-check-2.la-on .la-spell-check-2__jolt { animation: la-spell-check-2-jolt 1.2s both; }
.la-spell-check-2:hover .la-spell-check-2__line, .la-spell-check-2.la-on .la-spell-check-2__line { animation: la-spell-check-2-line 1.2s both; }
.la-spell-check-2:hover .la-spell-check-2__fx-tick, .la-spell-check-2.la-on .la-spell-check-2__fx-tick { animation: la-spell-check-2-prop-tick 1.2s both; }
.la-spell-check-2:hover .la-spell-check-2__fx-halo, .la-spell-check-2.la-on .la-spell-check-2__fx-halo { animation: la-spell-check-2-prop-halo 1.2s both; }
@keyframes la-spell-check-2-letter {
  0% { transform: none; animation-timing-function: linear; }
  7.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: rotate(180deg); animation-timing-function: linear; }
  50.83% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  68.42%, 100% { transform: none; }
}
@keyframes la-spell-check-2-jolt {
  0% { transform: none; animation-timing-function: linear; }
  74.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.5% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-spell-check-2-line {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  9.25% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  25.83% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  41.67% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  50% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  60.08% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  86.67% { opacity: 1; stroke-dasharray: 0.04 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  99.17%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-spell-check-2-prop-tick {
  0% { opacity: 0; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  85.83% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  92.58%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; }
}
@keyframes la-spell-check-2-prop-halo {
  0% { opacity: 0; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  85.83% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.5% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  92.58%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-spell-check-2 .la-spell-check-2__letter, .la-spell-check-2 .la-spell-check-2__jolt, .la-spell-check-2 .la-spell-check-2__line, .la-spell-check-2 .la-spell-check-2__fx-tick, .la-spell-check-2 .la-spell-check-2__fx-halo { animation: none !important; } }
`

export function SpellCheck2Icon({ size = 24, animate, className, ...props }: SpellCheck2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-spell-check-2-clear-${uid}`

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
      className={`la-spell-check-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-spell-check-2__fx-halo" pathLength={1} stroke="black" strokeWidth={5} d="m22 14.5-5.5 5.5L14 17.5" />
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <g className="la-spell-check-2__jolt">
          <g className="la-spell-check-2__letter">
            <path d="m6 16 6-12 6 12" />
            <path d="M8 12h8" />
          </g>
        </g>
        <path className="la-spell-check-2__line" pathLength={1} d="M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1" />
      </g>
      <path className="la-spell-check-2__fx-tick" pathLength={1} d="m22 14.5-5.5 5.5L14 17.5" />
    </svg>
  )
}

export default SpellCheck2Icon
