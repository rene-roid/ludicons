import { type SVGProps, useId } from 'react'

export interface HandTruckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loading: the truck is stood upright, the parcel on its plate turns solid from the floor up, taken on, and the
// truck is tipped back onto its wheel with it, ready to roll; then the ink slides off the parcel.
const css = `
.la-hand-truck .la-hand-truck__fx-line, .la-hand-truck .la-hand-truck__fx-load { opacity: 0; }
.la-hand-truck .la-hand-truck__truck { transform-box: view-box; transform-origin: 10px 20px; }
.la-hand-truck:hover .la-hand-truck__truck, .la-hand-truck.la-on .la-hand-truck__truck { animation: la-hand-truck-tip 1s both; }
.la-hand-truck:hover .la-hand-truck__fx-load, .la-hand-truck.la-on .la-hand-truck__fx-load { animation: la-hand-truck-load 1s both; }
.la-hand-truck:hover .la-hand-truck__fx-line, .la-hand-truck.la-on .la-hand-truck__fx-line { animation: la-hand-truck-line 1s both; }
@keyframes la-hand-truck-tip {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  23%, 43% { transform: translate(-2.6px, 0px) rotate(23deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-hand-truck-load {
  0% { opacity: 0; transform: translate(5px, 10.8px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translate(5px, 10.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: translate(5px, 10.8px); animation-timing-function: steps(1, end); }
  95.5%, 100% { opacity: 0; transform: translate(5px, 10.8px); }
}
@keyframes la-hand-truck-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-truck .la-hand-truck__truck, .la-hand-truck .la-hand-truck__fx-load, .la-hand-truck .la-hand-truck__fx-line { animation: none !important; } }
`

export function HandTruckIcon({ size = 24, animate, className, ...props }: HandTruckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const parcelId = `la-hand-truck-parcel-${uid}`
  const tapeId = `la-hand-truck-tape-${uid}`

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
      className={`la-hand-truck${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={parcelId}>
          <path d="M13.499 2.578a1 1 0 0 0-1.329-.484l-2.3 1.073a1 1 0 0 0-.484 1.33l4.783 10.247a1 1 0 0 0 1.329.483l5.925-2.765a1 1 0 0 0 .483-1.329l-2.245-4.81a1 1 0 0 0-1.329-.484L15.614 7.108z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={tapeId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path className="la-hand-truck__fx-line" d="m16 6.93-3.8 1.77" stroke="#000" strokeWidth={1.7} strokeLinecap="butt" />
        </mask>
      </defs>
      <g className="la-hand-truck__truck">
        <g mask={`url(#${tapeId})`}>
          <g clipPath={`url(#${parcelId})`}>
            <path className="la-hand-truck__fx-load" fill="currentColor" stroke="none" d="m6 4.5 9-4.2 9 10-10 6.5z" />
          </g>
          <path d="m15.614 7.108-2.115-4.53a1 1 0 0 0-1.329-.484l-2.3 1.073a1 1 0 0 0-.484 1.33l4.783 10.247a1 1 0 0 0 1.329.483l5.925-2.765a1 1 0 0 0 .483-1.329l-2.245-4.81a1 1 0 0 0-1.329-.484l-6.831 3.188" />
        </g>
        <path d="M2 3.268a2 2 0 0 1 2.812.886l7 15a2 2 0 0 0 2.659.967L20 17.54" />
        <circle cx="10" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default HandTruckIcon
