import type { SVGProps } from 'react'
import { useId } from 'react'

export interface HospitalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heart monitor: the cross flattens into a line right across the facade, two heartbeats run along it, and the line
// pulls together and springs back up as the cross. The trace is clipped to the inside of the tower walls.
const css = `
.la-hospital .la-hospital__bar { transform-box: view-box; transform-origin: 12px 9px; }
.la-hospital .la-hospital__up { transform-box: view-box; transform-origin: 12px 9px; }
.la-hospital .la-hospital__fx-trace { opacity: 0; }
.la-hospital:hover .la-hospital__bar, .la-hospital.la-on .la-hospital__bar { animation: la-hospital-bar 1.2s both; }
.la-hospital:hover .la-hospital__up, .la-hospital.la-on .la-hospital__up { animation: la-hospital-up 1.2s both; }
.la-hospital:hover .la-hospital__fx-trace, .la-hospital.la-on .la-hospital__fx-trace { animation: la-hospital-run 1.2s both; }
@keyframes la-hospital-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  14%, 82% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-hospital-bar {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  16% { opacity: 1; transform: scaleX(2.2); animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; transform: scaleX(2.2); animation-timing-function: steps(1, end); }
  78% { opacity: 1; transform: scaleX(2.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { opacity: 1; transform: none; }
}
@keyframes la-hospital-run {
  0%, 16% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  16.1% { opacity: 1; transform: none; animation-timing-function: linear; }
  78% { opacity: 1; transform: translateX(-24px); animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: translateX(-24px); }
}
@media (prefers-reduced-motion: reduce) { .la-hospital .la-hospital__bar, .la-hospital .la-hospital__up, .la-hospital .la-hospital__fx-trace { animation: none !important; } }
`

export function HospitalIcon({ size = 24, animate, className, ...props }: HospitalIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-hospital${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-hospital-facade`}>
          <path d="M6.5 4h11v11h-11z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-hospital-facade)`}>
        <path className="la-hospital__up" d="M12 7v4" />
        <path className="la-hospital__bar" d="M14 9h-4" />
        <path className="la-hospital__fx-trace" d="M5 9h13.5l1.5-3.3 2.5 7 1.5-3.7h5.5l1.5-3.3 2.5 7 1.5-3.7H44" />
      </g>
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
      <path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

export default HospitalIcon
