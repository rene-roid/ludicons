import { type SVGProps, useId } from 'react'

export interface SquareStackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paste, paste: the pile is undone, a square at a time, until only the first is left; it is selected and turns solid, as in copy, and
// the solid copy leaps off it and lands, leaving its outline behind, and leaps again; the third one lies there solid until it is let go.
// Only the whole square moves; it stands in for each of the others while it is on their place, so the steps are exact.
const css = `
.la-square-stack .la-square-stack__fx-ink { opacity: 0; }
.la-square-stack:hover .la-square-stack__tile, .la-square-stack.la-on .la-square-stack__tile { animation: la-square-stack-leap 1.2s both; }
.la-square-stack:hover .la-square-stack__mid, .la-square-stack.la-on .la-square-stack__mid { animation: la-square-stack-mid 1.2s both; }
.la-square-stack:hover .la-square-stack__fx-ink, .la-square-stack.la-on .la-square-stack__fx-ink { animation: la-square-stack-ink-show 1.2s both, la-square-stack-ink 1.2s both; }
@keyframes la-square-stack-leap {
  0%, 5% { transform: none; animation-timing-function: steps(1, end); }
  6%, 14% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  15%, 34% { transform: translate(-12px, -12px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  46%, 52% { transform: translate(-6px, -6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-square-stack-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  46%, 100% { opacity: 1; }
}
@keyframes la-square-stack-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; }
}
@keyframes la-square-stack-ink {
  0%, 20% { transform: translate(0, -11px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  29%, 76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 100% { transform: translate(0, 11px); }
}
@media (prefers-reduced-motion: reduce) { .la-square-stack .la-square-stack__tile, .la-square-stack .la-square-stack__mid, .la-square-stack .la-square-stack__fx-ink { animation: none !important; } }
`

export function SquareStackIcon({ size = 24, animate, className, ...props }: SquareStackIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-square-stack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-square-stack-face-${uid}`}>
          <rect width="8" height="8" x="14" y="14" rx="2" />
        </clipPath>
      </defs>
      <path d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" />
      <path className="la-square-stack__mid" d="M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" />
      <g className="la-square-stack__tile">
        <g clipPath={`url(#la-square-stack-face-${uid})`}>
          <rect className="la-square-stack__fx-ink" x="13" y="13" width="10" height="10" fill="currentColor" stroke="none" />
        </g>
        <rect width="8" height="8" x="14" y="14" rx="2" />
      </g>
    </svg>
  )
}

export default SquareStackIcon
