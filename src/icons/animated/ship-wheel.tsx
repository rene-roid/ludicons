import type { SVGProps } from 'react'

export interface ShipWheelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hard over: a hand grips the top handle, winds back a touch and hauls the wheel most of half a turn, holds it
// there, then lets go and the wheel runs back to midships.
const css = `
.la-ship-wheel__wheel { transform-box: view-box; transform-origin: 12px 12px; }
.la-ship-wheel__fx-hand { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-ship-wheel:hover .la-ship-wheel__wheel, .la-ship-wheel.la-on .la-ship-wheel__wheel { animation: la-ship-wheel-haul 1.2s both; }
.la-ship-wheel:hover .la-ship-wheel__fx-hand, .la-ship-wheel.la-on .la-ship-wheel__fx-hand { animation: la-ship-wheel-grip 1.2s both; }
@keyframes la-ship-wheel-haul {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  18% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50% { transform: rotate(165deg); animation-timing-function: linear; }
  59% { transform: rotate(165deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-ship-wheel-grip {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 55% { transform: scale(1); animation-timing-function: ease-in; }
  64%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-ship-wheel .la-ship-wheel__wheel, .la-ship-wheel .la-ship-wheel__fx-hand { animation: none !important; } }
`

export function ShipWheelIcon({ size = 24, animate, className, ...props }: ShipWheelIconProps) {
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
      className={`la-ship-wheel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ship-wheel__wheel">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 2v7.5" />
        <path d="m19 5-5.23 5.23" />
        <path d="M22 12h-7.5" />
        <path d="m19 19-5.23-5.23" />
        <path d="M12 14.5V22" />
        <path d="M10.23 13.77 5 19" />
        <path d="M9.5 12H2" />
        <path d="M10.23 10.23 5 5" />
        <circle cx="12" cy="12" r="2.5" />
        {/* the helmsman's fist on the top handle: only there while the wheel is hauled over */}
        <circle className="la-ship-wheel__fx-hand" cx="12" cy="2.9" r="2.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ShipWheelIcon
