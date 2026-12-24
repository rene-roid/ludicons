import { type SVGProps, useId } from 'react'

export interface TurntableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing a record: a black disc spreads out over the platter, the arm swings across and comes down on it while light
// runs round the grooves, then the arm goes home and the disc draws in again.
const css = `
.la-turntable .la-turntable__arm { transform-box: view-box; transform-origin: 18px 8px; }
.la-turntable .la-turntable__fx-lp { transform-box: view-box; transform-origin: 10px 12px; }
.la-turntable .la-turntable__shine { transform-box: view-box; transform-origin: 10px 12px; }
.la-turntable .la-turntable__fx-lp { opacity: 0; }
.la-turntable:hover .la-turntable__arm, .la-turntable.la-on .la-turntable__arm { animation: la-turntable-arm 1.1s both; }
.la-turntable:hover .la-turntable__fx-lp, .la-turntable.la-on .la-turntable__fx-lp { animation: la-turntable-lp 1.1s both; }
.la-turntable:hover .la-turntable__platter, .la-turntable.la-on .la-turntable__platter { animation: la-turntable-platter 1.1s both; }
.la-turntable:hover .la-turntable__shine, .la-turntable.la-on .la-turntable__shine { animation: la-turntable-shine 1.1s both; }
.la-turntable:hover .la-turntable__groove, .la-turntable.la-on .la-turntable__groove { animation: la-turntable-groove 1.1s both; }
@keyframes la-turntable-arm {
  0%, 10.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: rotate(26deg); animation-timing-function: linear; }
  70.91% { transform: rotate(32deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.82%, 100% { transform: none; }
}
@keyframes la-turntable-lp {
  0% { opacity: 1; transform: scale(0.33); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.82%, 75.45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27% { opacity: 1; transform: scale(0.33); animation-timing-function: steps(1, end); }
  97.36%, 100% { opacity: 0; transform: none; }
}
@keyframes la-turntable-platter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  21.82% { opacity: 0; animation-timing-function: steps(1, end); }
  75.45%, 100% { opacity: 1; }
}
@keyframes la-turntable-shine {
  0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .5, .9); }
  76.36% { transform: rotate(400deg); animation-timing-function: steps(1, end); }
  97.36%, 100% { transform: none; }
}
@keyframes la-turntable-groove {
  0%, 18.18% { stroke-width: 0px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 63.64% { stroke-width: 1.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.45%, 100% { stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-turntable .la-turntable__arm, .la-turntable .la-turntable__fx-lp, .la-turntable .la-turntable__platter, .la-turntable .la-turntable__shine, .la-turntable .la-turntable__groove { animation: none !important; } }
`

export function TurntableIcon({ size = 24, animate, className, ...props }: TurntableIconProps) {
  const id = `la-turntable-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-turntable${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-vinyl`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="10" cy="12" r="2.2" fill="#000" stroke="none" />
          <g className="la-turntable__groove" strokeWidth={0}>
            <path className="la-turntable__shine" stroke="#000" strokeLinecap="butt" d="M8.37 7.91A4.4 4.4 0 0 1 11.63 7.91M11.63 16.09A4.4 4.4 0 0 1 8.37 16.09" />
          </g>
          <path className="la-turntable__arm" stroke="#000" strokeWidth={4} d="M18 8v4a8 8 0 0 1-1.07 4" />
        </mask>
      </defs>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <circle className="la-turntable__platter" cx="10" cy="12" r="4" />
      <g mask={`url(#${id}-vinyl)`}>
        <circle className="la-turntable__fx-lp" cx="10" cy="12" r="6" fill="currentColor" stroke="none" />
      </g>
      <path d="M10 12.01h.01" />
      <path className="la-turntable__arm" d="M18 8v4a8 8 0 0 1-1.07 4" />
    </svg>
  )
}

export default TurntableIcon
