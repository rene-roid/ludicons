import { type SVGProps, useId } from 'react'

export interface HospitalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heart monitor: the tower goes dark as a screen and the cross lights up white on it; it flattens into a line right
// across, two heartbeats run along, and the patient is fine: the line springs back up as the cross and the lights
// come on again. The trace is clipped to the inside of the tower walls.
const css = `
.la-hospital .la-hospital__bar, .la-hospital .la-hospital__up { transform-box: view-box; transform-origin: 12px 9px; }
.la-hospital .la-hospital__fx-trace { opacity: 0; }
.la-hospital .la-hospital__fx-dark { opacity: 0; transform: translate(0px, -18.5px); }
.la-hospital:hover .la-hospital__up, .la-hospital.la-on .la-hospital__up { animation: la-hospital-up 1.3s both; }
.la-hospital:hover .la-hospital__bar, .la-hospital.la-on .la-hospital__bar { animation: la-hospital-bar 1.3s both; }
.la-hospital:hover .la-hospital__fx-trace, .la-hospital.la-on .la-hospital__fx-trace { animation: la-hospital-run 1.3s both; }
.la-hospital:hover .la-hospital__fx-dark, .la-hospital.la-on .la-hospital__fx-dark { animation: la-hospital-dark 1.3s both; }
@keyframes la-hospital-up {
  0% { transform: none; animation-timing-function: linear; }
  16.92% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: scaleY(0); animation-timing-function: linear; }
  73.08% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.54%, 100% { transform: none; }
}
@keyframes la-hospital-bar {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  16.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.15% { opacity: 1; transform: scaleX(2.2); animation-timing-function: steps(1, end); }
  26.23% { opacity: 0; transform: scaleX(2.2); animation-timing-function: steps(1, end); }
  72.31% { opacity: 1; transform: scaleX(2.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.77%, 100% { opacity: 1; transform: none; }
}
@keyframes la-hospital-run {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  26.23% { opacity: 1; transform: none; animation-timing-function: linear; }
  72.31% { opacity: 1; transform: translate(-24px, 0px); animation-timing-function: steps(1, end); }
  72.38%, 100% { opacity: 0; transform: translate(-24px, 0px); }
}
@keyframes la-hospital-dark {
  0% { opacity: 1; transform: translate(0px, -18.5px); animation-timing-function: linear; }
  1.54% { opacity: 1; transform: translate(0px, -18.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.92% { opacity: 1; transform: none; animation-timing-function: linear; }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.69%, 100% { opacity: 1; transform: translate(0px, -18.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-hospital .la-hospital__up, .la-hospital .la-hospital__bar, .la-hospital .la-hospital__fx-trace, .la-hospital .la-hospital__fx-dark { animation: none !important; } }
`

export function HospitalIcon({ size = 24, animate, className, ...props }: HospitalIconProps) {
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
      className={`la-hospital${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-hospital-facade-${uid}`}>
          <path d="M6.5 4h11v11h-11z" />
        </clipPath>
        <mask id={`la-hospital-day-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path className="la-hospital__fx-dark" fill="#000" stroke="none" d="M6 3h12v18H6z" />
        </mask>
        <mask id={`la-hospital-screen-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M8 3h8a2 2 0 0 1 2 2v16h-4v-3a2 2 0 0 0-4 0v3H6V5a2 2 0 0 1 2-2z" />
          <g stroke="#000">
            <g clipPath={`url(#la-hospital-facade-${uid})`}>
              <path className="la-hospital__up" d="M12 7v4" />
              <path className="la-hospital__bar" d="M14 9h-4" />
              <path className="la-hospital__fx-trace" d="M5 9h13.5l1.5-3.3 2.5 7 1.5-3.7h5.5l1.5-3.3 2.5 7 1.5-3.7H44" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-hospital-day-${uid})`}>
        <g clipPath={`url(#la-hospital-facade-${uid})`}>
          <path className="la-hospital__up" d="M12 7v4" />
          <path className="la-hospital__bar" d="M14 9h-4" />
          <path className="la-hospital__fx-trace" d="M5 9h13.5l1.5-3.3 2.5 7 1.5-3.7h5.5l1.5-3.3 2.5 7 1.5-3.7H44" />
        </g>
      </g>
      <g mask={`url(#la-hospital-screen-${uid})`}>
        <path className="la-hospital__fx-dark" fill="currentColor" stroke="none" d="M6 3h12v18H6z" />
      </g>
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" />
      <path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16" />
    </svg>
  )
}

export default HospitalIcon
