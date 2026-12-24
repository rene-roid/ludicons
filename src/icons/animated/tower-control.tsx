import { type SVGProps, useId } from 'react'

export interface TowerControlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cleared for take-off: a plane taxis up behind the tower and waits; the mast calls twice, the cabin lighting up
// each time, and the plane roars off and climbs away.
const css = `
.la-tower-control { overflow: visible; }
.la-tower-control .la-tower-control__fx-run { opacity: 0; }
.la-tower-control .la-tower-control__fx-run-plane { transform-origin: 0 0; }
.la-tower-control .la-tower-control__fx-lamp { opacity: 0; }
.la-tower-control .la-tower-control__fx-near { opacity: 0; }
.la-tower-control .la-tower-control__fx-far { opacity: 0; }
.la-tower-control:hover .la-tower-control__fx-run-plane, .la-tower-control.la-on .la-tower-control__fx-run-plane { animation: la-tower-control-fly 1.25s both; }
.la-tower-control:hover .la-tower-control__fx-run, .la-tower-control.la-on .la-tower-control__fx-run { animation: la-tower-control-run-show 1.25s both; }
.la-tower-control:hover .la-tower-control__fx-lamp, .la-tower-control.la-on .la-tower-control__fx-lamp { animation: la-tower-control-lamp-show 1.25s both; }
.la-tower-control:hover .la-tower-control__bars, .la-tower-control.la-on .la-tower-control__bars { animation: la-tower-control-bars-hide 1.25s both; }
.la-tower-control:hover .la-tower-control__fx-near, .la-tower-control.la-on .la-tower-control__fx-near { animation: la-tower-control-near-show 1.25s both; }
.la-tower-control:hover .la-tower-control__fx-far, .la-tower-control.la-on .la-tower-control__fx-far { animation: la-tower-control-far-show 1.25s both; }
@keyframes la-tower-control-fly {
  0% { transform: translate(-3px, 20.6px) rotate(0deg) scale(0.3); animation-timing-function: linear; }
  3.2% { transform: translate(-3px, 20.6px) rotate(0deg) scale(0.3); animation-timing-function: cubic-bezier(.3, .5, .4, 1); }
  31.2% { transform: translate(5.2px, 20px) rotate(0deg) scale(1); animation-timing-function: linear; }
  44.8% { transform: translate(5.2px, 20px) rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  60.8% { transform: translate(17px, 19.4px) rotate(-4deg) scale(1); animation-timing-function: linear; }
  68% { transform: translate(24px, 16.5px) rotate(-20deg) scale(0.85); animation-timing-function: linear; }
  78.4%, 100% { transform: translate(32px, 10.5px) rotate(-26deg) scale(0.35); }
}
@keyframes la-tower-control-run-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; animation-timing-function: steps(1, end); }
  78.24%, 100% { opacity: 0; }
}
@keyframes la-tower-control-lamp-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  26.4% { opacity: 0; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; animation-timing-function: steps(1, end); }
  67.2%, 100% { opacity: 0; }
}
@keyframes la-tower-control-bars-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  26.4% { opacity: 1; animation-timing-function: steps(1, end); }
  34.4% { opacity: 0; animation-timing-function: steps(1, end); }
  67.2%, 100% { opacity: 1; }
}
@keyframes la-tower-control-near-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  26.4% { opacity: 0; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; animation-timing-function: steps(1, end); }
  49.6% { opacity: 0; animation-timing-function: steps(1, end); }
  52.8% { opacity: 1; animation-timing-function: steps(1, end); }
  67.2%, 100% { opacity: 0; }
}
@keyframes la-tower-control-far-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17.6% { opacity: 1; animation-timing-function: steps(1, end); }
  26.4% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; animation-timing-function: steps(1, end); }
  49.6% { opacity: 0; animation-timing-function: steps(1, end); }
  58.4% { opacity: 1; animation-timing-function: steps(1, end); }
  67.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tower-control .la-tower-control__fx-run-plane, .la-tower-control .la-tower-control__fx-run, .la-tower-control .la-tower-control__fx-lamp, .la-tower-control .la-tower-control__bars, .la-tower-control .la-tower-control__fx-near, .la-tower-control .la-tower-control__fx-far { animation: none !important; } }
`

export function TowerControlIcon({ size = 24, animate, className, ...props }: TowerControlIconProps) {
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
      className={`la-tower-control${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-tower-control-legs-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-tower-control__fx-run">
            <path className="la-tower-control__fx-run-plane" fill="#000" stroke="#000" strokeWidth={3} d="M-4 1H3.4V6H-4zM-4.6-1.2H2.2C3.9-1.2 5-.2 5 .5 5 1.1 4.2 1.4 3 1.4h-.9L-1.4 3.4h-1.5l1.4-2h-1.8c-.8 0-1.2-.5-1.3-1.2L-5.4-3.6h1.6l1.6 2.4z" />
          </g>
        </mask>
        <mask id={`la-tower-control-bars-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" d="m9 6 1 7M15 6l-1 7" />
        </mask>
      </defs>
      <path d="M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z" />
      <path className="la-tower-control__fx-lamp" mask={`url(#la-tower-control-bars-${uid})`} fill="currentColor" stroke="none" d="M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z" />
      <g mask={`url(#la-tower-control-legs-${uid})`}>
        <path d="M8 13v9" />
        <path d="M16 22v-9" />
      </g>
      <g className="la-tower-control__bars">
        <path d="m9 6 1 7" />
        <path d="m15 6-1 7" />
      </g>
      <path d="M12 6V2" />
      <path d="M13 2h-2" />
      <path className="la-tower-control__fx-near" d="M15.31 -0.59A4.2 4.2 0 0 1 16.04 3.16M8.69 -0.59A4.2 4.2 0 0 0 7.96 3.16" />
      <path className="la-tower-control__fx-far" d="M17.99 -2.68A7.6 7.6 0 0 1 19.51 3.19M6.01 -2.68A7.6 7.6 0 0 0 4.49 3.19" />
      <g className="la-tower-control__fx-run">
        <path className="la-tower-control__fx-run-plane" fill="currentColor" strokeWidth={.6} d="M-4.6-1.2H2.2C3.9-1.2 5-.2 5 .5 5 1.1 4.2 1.4 3 1.4h-.9L-1.4 3.4h-1.5l1.4-2h-1.8c-.8 0-1.2-.5-1.3-1.2L-5.4-3.6h1.6l1.6 2.4z" />
      </g>
    </svg>
  )
}

export default TowerControlIcon
