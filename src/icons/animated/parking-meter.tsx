import { type SVGProps, useId } from 'react'

export interface ParkingMeterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paid for: a coin drops into the top of the meter, the handle is turned and the dial fills up with time, which then
// ticks away, slice by slice, until it has run out.
const css = `
.la-parking-meter { overflow: visible; }
.la-parking-meter .la-parking-meter__fx-coin, .la-parking-meter .la-parking-meter__fx-time { opacity: 0; }
.la-parking-meter .la-parking-meter__knob { transform-box: view-box; transform-origin: 12px 12px; }
.la-parking-meter .la-parking-meter__fx-coin { transform-box: view-box; transform-origin: 12px 0px; }
.la-parking-meter:hover .la-parking-meter__fx-coin, .la-parking-meter.la-on .la-parking-meter__fx-coin { animation: la-parking-meter-prop-coin 1.2s both; }
.la-parking-meter:hover .la-parking-meter__meter, .la-parking-meter.la-on .la-parking-meter__meter { animation: la-parking-meter-meter 1.2s both; }
.la-parking-meter:hover .la-parking-meter__knob, .la-parking-meter.la-on .la-parking-meter__knob { animation: la-parking-meter-knob 1.2s both; }
.la-parking-meter:hover .la-parking-meter__fx-time, .la-parking-meter.la-on .la-parking-meter__fx-time { animation: la-parking-meter-prop-time 1.2s both; }
@keyframes la-parking-meter-prop-coin {
  0% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; transform: translateY(-9px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.5% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  27.58%, 100% { opacity: 0; transform: translateY(5px); }
}
@keyframes la-parking-meter-meter {
  0% { transform: none; animation-timing-function: linear; }
  24.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 100% { transform: none; }
}
@keyframes la-parking-meter-knob {
  0% { transform: none; animation-timing-function: linear; }
  28.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: rotate(75deg); animation-timing-function: linear; }
  40% { transform: rotate(75deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67%, 100% { transform: none; }
}
@keyframes la-parking-meter-prop-time {
  0% { opacity: 0; stroke-dashoffset: 9.74; animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; stroke-dashoffset: 9.54; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { opacity: 1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.67% { opacity: 1; stroke-dashoffset: 1.95; animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; stroke-dashoffset: 3.9; animation-timing-function: steps(1, end); }
  76.67% { opacity: 1; stroke-dashoffset: 5.84; animation-timing-function: steps(1, end); }
  84.17% { opacity: 1; stroke-dashoffset: 7.79; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 0; stroke-dashoffset: 9.74; }
}
@media (prefers-reduced-motion: reduce) { .la-parking-meter .la-parking-meter__fx-coin, .la-parking-meter .la-parking-meter__meter, .la-parking-meter .la-parking-meter__knob, .la-parking-meter .la-parking-meter__fx-time { animation: none !important; } }
`

export function ParkingMeterIcon({ size = 24, animate, className, ...props }: ParkingMeterIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-parking-meter-slot-${uid}`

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
      className={`la-parking-meter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <circle cx="12" cy="9" r="8" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${slotId})`}>
        <path className="la-parking-meter__fx-coin" fill="currentColor" fillRule="evenodd" stroke="none" d="M9 0a3 3 0 0 1 6 0 3 3 0 0 1-6 0zM11.4-1.6v3.2h1.2v-3.2z" />
      </g>
      <g className="la-parking-meter__meter">
        <path className="la-parking-meter__fx-time" strokeWidth={6.2} strokeLinecap="butt" strokeDasharray="9.74 40" d="M8.9 9a3.1 3.1 0 0 1 6.2 0" />
        <g className="la-parking-meter__knob">
          <path d="M11 15h2" />
          <path d="M12 12v3" />
        </g>
        <path d="M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z" />
        <path d="M9 9a3 3 0 1 1 6 0" />
      </g>
      <path d="M12 19v3" />
    </svg>
  )
}

export default ParkingMeterIcon
