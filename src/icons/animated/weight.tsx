import { type SVGProps, useId } from 'react'

export interface WeightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heavier and heavier: the weight is loaded in three steps, a third, two thirds, full, and it drops a little
// under each one; it stands there solid and heavy for a beat, then the ink sinks out and it rises back.
const css = `
.la-weight .la-weight__fx-ink { opacity: 0; }
.la-weight:hover .la-weight__fx-ink, .la-weight.la-on .la-weight__fx-ink { animation: la-weight-ink 0.98s both; }
.la-weight:hover .la-weight__weight, .la-weight.la-on .la-weight__weight { animation: la-weight-drop 0.98s both; }
@keyframes la-weight-ink {
  0% { opacity: 0; transform: translate(0px, 15px); animation-timing-function: steps(1, end); }
  2.04% { opacity: 1; transform: translate(0px, 15px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  13.27%, 21.43% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  32.65%, 40.82% { opacity: 1; transform: translate(0px, 4.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52.04%, 71.43% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9% { opacity: 1; transform: translate(0px, 15px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translate(0px, 15px); }
}
@keyframes la-weight-drop {
  0%, 6.12% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.27%, 25.51% { transform: translate(0px, 0.65px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.65%, 44.9% { transform: translate(0px, 1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.04%, 71.43% { transform: translate(0px, 1.95px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-weight .la-weight__fx-ink, .la-weight .la-weight__weight { animation: none !important; } }
`

export function WeightIcon({ size = 24, animate, className, ...props }: WeightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-weight-body-${uid}`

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
      className={`la-weight${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bodyId}>
          <path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />
        </clipPath>
      </defs>
      <g className="la-weight__weight">
        <circle cx="12" cy="5" r="3" />
        <path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />
        <g clipPath={`url(#${bodyId})`}>
          <path className="la-weight__fx-ink" fill="currentColor" stroke="none" d="M1 7h22v15H1z" />
        </g>
      </g>
    </svg>
  )
}

export default WeightIcon
