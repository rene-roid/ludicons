import { type SVGProps, useId } from 'react'

export interface PinIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pinned up: the pin is pulled out, a sheet of paper slips in under it, and it is driven home through the middle of
// the sheet, which jumps with the blow and stays put; then it is pulled again, the sheet whisks away and the pin
// drops back.
const css = `
.la-pin { overflow: visible; }
.la-pin .la-pin__fx-note, .la-pin .la-pin__fx-hole { opacity: 0; }
.la-pin .la-pin__fx-note { transform-box: view-box; transform-origin: 12px 19px; }
.la-pin:hover .la-pin__pin, .la-pin.la-on .la-pin__pin { animation: la-pin-pin 1.2s both; }
.la-pin:hover .la-pin__fx-note, .la-pin.la-on .la-pin__fx-note { animation: la-pin-prop-note 1.2s both; }
.la-pin:hover .la-pin__fx-hole, .la-pin.la-on .la-pin__fx-hole { animation: la-pin-prop-hole 1.2s both; }
@keyframes la-pin-pin {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { transform: translateY(-9px); animation-timing-function: linear; }
  31.67% { transform: translateY(-9.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.17% { transform: translateY(-4px); animation-timing-function: linear; }
  70% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.5% { transform: translateY(-6.5px); animation-timing-function: linear; }
  81.67% { transform: translateY(-6.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: none; }
}
@keyframes la-pin-prop-note {
  0% { opacity: 0; transform: translate(16px, 3px) rotate(20deg) scale(.5); animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; transform: translate(16px, 3px) rotate(20deg) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; transform: none; animation-timing-function: linear; }
  38.75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: none; animation-timing-function: linear; }
  73.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85% { opacity: 1; transform: translate(-16px, 3px) rotate(-20deg) scale(.5); animation-timing-function: steps(1, end); }
  85.08%, 100% { opacity: 0; transform: translate(-16px, 3px) rotate(-20deg) scale(.5); }
}
@keyframes la-pin-prop-hole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  37.92% { opacity: 1; animation-timing-function: steps(1, end); }
  71.67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pin .la-pin__pin, .la-pin .la-pin__fx-note, .la-pin .la-pin__fx-hole { animation: none !important; } }
`

export function PinIcon({ size = 24, animate, className, ...props }: PinIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-pin-hole-${uid}`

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
      className={`la-pin${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-pin__fx-hole" stroke="black" strokeWidth={4.4} d="M12 12v6" />
        </mask>
      </defs>
      <g mask={`url(#${holeId})`}>
        <path className="la-pin__fx-note" fill="currentColor" strokeWidth={1} d="M6.6 15.6h15.4l-4.6 7.2H2z" />
      </g>
      <g className="la-pin__pin">
        <path d="M12 17v5" />
        <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
      </g>
    </svg>
  )
}

export default PinIcon
