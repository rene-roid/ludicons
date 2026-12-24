import { type SVGProps, useId } from 'react'

export interface ShieldIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Protection on: the shield fills up solid from its point to its rim, a glint of light runs across the polished face,
// and the ink sinks away again.
const css = `
.la-shield .la-shield__fx-ink { opacity: 0; }
.la-shield:hover .la-shield__fx-ink, .la-shield.la-on .la-shield__fx-ink { animation: la-shield-fx-ink 1s both; }
.la-shield:hover .la-shield__glint, .la-shield.la-on .la-shield__glint { animation: la-shield-glint 1s both; }
@keyframes la-shield-fx-ink {
  0% { opacity: 1; transform: translateY(21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { opacity: 1; transform: none; animation-timing-function: linear; }
  66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: translateY(21px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translateY(21px); }
}
@keyframes la-shield-glint {
  0% { transform: translateX(-14px); animation-timing-function: steps(1, end); }
  29% { transform: translateX(-14px); animation-timing-function: linear; }
  65% { transform: translateX(14px); animation-timing-function: steps(1, end); }
  96.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield .la-shield__fx-ink, .la-shield .la-shield__glint { animation: none !important; } }
`

export function ShieldIcon({ size = 24, animate, className, ...props }: ShieldIconProps) {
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
      className={`la-shield${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shield-face-${uid}`}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </clipPath>
        <mask id={`la-shield-shine-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-shield__glint" stroke="#000" strokeWidth={3} d="M17-1 7 25" />
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g mask={`url(#la-shield-shine-${uid})`}>
        <g clipPath={`url(#la-shield-face-${uid})`}>
          <path className="la-shield__fx-ink" fill="currentColor" stroke="none" d="M0 1.5h24V24H0z" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldIcon
