import { useId, type SVGProps } from 'react'

export interface CarPlugIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plugged in to charge: the plug slides all the way down out of its socket (its cable bunching up under it), hangs a
// beat, then is shoved back home with a click that jolts the car up a pixel; charge then pours into the car from the
// bottom in three gulps, like car-battery's level, until the whole car is solid (the wheel's hub stays clear); it
// holds, then the level runs back down and out.
const css = `
.la-car-plug .la-car-plug__fx-level { opacity: 0; }
.la-car-plug .la-car-plug__cable { transform-box: view-box; transform-origin: 5px 18px; }
.la-car-plug:hover .la-car-plug__plug, .la-car-plug.la-on .la-car-plug__plug { animation: la-car-plug-plug 1.3s both; }
.la-car-plug:hover .la-car-plug__cable, .la-car-plug.la-on .la-car-plug__cable { animation: la-car-plug-cable 1.3s both; }
.la-car-plug:hover .la-car-plug__car, .la-car-plug.la-on .la-car-plug__car { animation: la-car-plug-jolt 1.3s both; }
.la-car-plug:hover .la-car-plug__fx-level, .la-car-plug.la-on .la-car-plug__fx-level { animation: la-car-plug-charge 1.3s both, la-car-plug-on 1.3s steps(1, end) both; }
@keyframes la-car-plug-plug {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13%, 20% { transform: translateY(4.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 100% { transform: none; }
}
@keyframes la-car-plug-cable {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13%, 20% { transform: translateY(4.5px) scaleY(.01); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 100% { transform: none; }
}
@keyframes la-car-plug-jolt {
  0%, 27% { transform: none; animation-timing-function: steps(1, end); }
  27.1%, 31% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-car-plug-on {
  0% { opacity: 0; }
  30%, 96% { opacity: 1; }
  96.5%, 100% { opacity: 0; }
}
@keyframes la-car-plug-charge {
  0%, 30% { transform: translateY(12.5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40%, 43% { transform: translateY(8.3px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  53%, 56% { transform: translateY(4.7px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  63% { transform: translateY(1.6px); }
  63.1%, 77% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .85, .6); }
  95%, 100% { transform: translateY(12.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-car-plug .la-car-plug__plug, .la-car-plug .la-car-plug__cable, .la-car-plug .la-car-plug__car, .la-car-plug .la-car-plug__fx-level { animation: none !important; } }
`

export function CarPlugIcon({ size = 24, animate, className, ...props }: CarPlugIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bodyId = `la-car-plug-body-${uid}`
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
      className={`la-car-plug${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the inside of the car, along the outline's own curves; it keeps a unit clear of the plug and its prongs, never
            reaching past the outline's rear end, and round the wheel's hub */}
        <clipPath id={bodyId}>
          <path d="M5 7H12c.7 0 1.3.3 1.8.7L16 10l4.5 1.1A2 2 0 0 1 22 13v3a1 1 0 0 1-1 1h-2.5a1.5 1.5 0 0 0-3 0h-3.584v1H10.2V9H4.287V7.2A1.4 1.4 0 0 1 5 7z" />
        </clipPath>
      </defs>
      <g className="la-car-plug__car">
        <g clipPath={`url(#${bodyId})`}>
          <rect className="la-car-plug__fx-level" x="1" y="6" width="22" height="13" fill="currentColor" stroke="none" />
        </g>
        <path d="M11.916 17H15" />
        <path d="M19 17h2a1 1 0 0 0 1-1v-3a2 2 0 0 0-1.5-1.9A112 112 0 0 0 16 10a109 109 0 0 0-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5a1.4 1.4 0 0 0-.713.2" />
        <circle cx="17" cy="17" r="2" />
      </g>
      <path className="la-car-plug__cable" d="M5 21v-3" />
      <g className="la-car-plug__plug">
        <path d="M3 13h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1v-2" />
        <path d="M7 13v-2" />
      </g>
    </svg>
  )
}

export default CarPlugIcon
