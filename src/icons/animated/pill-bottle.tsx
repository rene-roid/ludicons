import { type SVGProps, useId } from 'react'

export interface PillBottleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One a day: the cap swings open on its edge, a capsule hops out, turns over and drops back in, and the cap closes on it.
const css = `
.la-pill-bottle { overflow: visible; }
.la-pill-bottle .la-pill-bottle__fx-rim, .la-pill-bottle .la-pill-bottle__fx-capsule { opacity: 0; }
.la-pill-bottle .la-pill-bottle__fx-capsule { transform-box: view-box; transform-origin: 0 0; }
.la-pill-bottle .la-pill-bottle__cap { transform-box: view-box; transform-origin: 4.5px 6.5px; }
.la-pill-bottle:hover .la-pill-bottle__cap, .la-pill-bottle.la-on .la-pill-bottle__cap { animation: la-pill-bottle-cap 1.05s both; }
.la-pill-bottle:hover .la-pill-bottle__fx-rim, .la-pill-bottle.la-on .la-pill-bottle__fx-rim { animation: la-pill-bottle-fx-rim 1.05s both; }
.la-pill-bottle:hover .la-pill-bottle__fx-capsule, .la-pill-bottle.la-on .la-pill-bottle__fx-capsule { animation: la-pill-bottle-fx-capsule 1.05s both; }
@keyframes la-pill-bottle-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  24.76%, 62.86% { transform: rotate(-82deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-pill-bottle-fx-rim {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99.05%, 100% { opacity: 0; }
}
@keyframes la-pill-bottle-fx-capsule {
  0% { opacity: 0; transform: translate(12px, 12px); animation-timing-function: steps(1, end); }
  18.1% { opacity: 1; transform: translate(12px, 12px) rotate(20deg); animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  40.95% { opacity: 1; transform: translate(12px, -1.4px) rotate(110deg); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  63.81% { opacity: 1; transform: translate(12px, 12px) rotate(200deg); animation-timing-function: steps(1, end); }
  63.9%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pill-bottle .la-pill-bottle__cap, .la-pill-bottle .la-pill-bottle__fx-rim, .la-pill-bottle .la-pill-bottle__fx-capsule { animation: none !important; } }
`

export function PillBottleIcon({ size = 24, animate, className, ...props }: PillBottleIconProps) {
  const id = `la-pill-bottle-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-pill-bottle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-out`}>
          <path d="M-6-14h36V6H-6z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-out)`}>
        <g className="la-pill-bottle__fx-capsule">
          <rect className="la-pill-bottle__fx-capsule-shell" x="-4" y="-1.9" width="8" height="3.8" rx="1.9" strokeWidth={1.6} />
          <path className="la-pill-bottle__fx-capsule-half" fill="currentColor" stroke="none" d="M0-2.5h2.1a2.5 2.5 0 0 1 0 5H0z" />
        </g>
      </g>
      <path d="M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4" />
      <path d="M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" />
      <path className="la-pill-bottle__fx-rim" d="M6 7h12" />
      <rect className="la-pill-bottle__cap" width="16" height="5" x="4" y="2" rx="1" />
    </svg>
  )
}

export default PillBottleIcon
