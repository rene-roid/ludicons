import { type SVGProps, useId } from 'react'

export interface MapPinPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new address: while the pin is plucked up and hangs, the pen writes the address on the ground beside it,
// tipping upright as it goes; the pin drops, sticks by its tip and the hit sends the ink shooting up it until it
// is solid, and the pen swings home as the writing runs out.
const css = `
.la-map-pin-pen .la-map-pin-pen__pin { transform-box: view-box; transform-origin: 10px 22px; }
.la-map-pin-pen .la-map-pin-pen__pen { transform-box: view-box; transform-origin: 13.1px 21.5px; }
.la-map-pin-pen .la-map-pin-pen__fx-word, .la-map-pin-pen .la-map-pin-pen__fx-ink { opacity: 0; }
.la-map-pin-pen:hover .la-map-pin-pen__pin, .la-map-pin-pen.la-on .la-map-pin-pen__pin { animation: la-map-pin-pen-pin 1.15s both; }
.la-map-pin-pen:hover .la-map-pin-pen__dot, .la-map-pin-pen.la-on .la-map-pin-pen__dot { animation: la-map-pin-pen-dot 1.15s both; }
.la-map-pin-pen:hover .la-map-pin-pen__level, .la-map-pin-pen.la-on .la-map-pin-pen__level { animation: la-map-pin-pen-level 1.15s both; }
.la-map-pin-pen:hover .la-map-pin-pen__fx-ink, .la-map-pin-pen.la-on .la-map-pin-pen__fx-ink { animation: la-map-pin-pen-show-ink 1.15s both; }
.la-map-pin-pen:hover .la-map-pin-pen__pen, .la-map-pin-pen.la-on .la-map-pin-pen__pen { animation: la-map-pin-pen-pen 1.15s both; }
.la-map-pin-pen:hover .la-map-pin-pen__fx-word, .la-map-pin-pen.la-on .la-map-pin-pen__fx-word { animation: la-map-pin-pen-show-word 1.15s both; }
@keyframes la-map-pin-pen-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-4.5deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-4.5deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-pen-dot {
  0% { transform: none; animation-timing-function: linear; }
  29.565% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.391% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.348% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  71.304%, 100% { transform: none; }
}
@keyframes la-map-pin-pen-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-pen-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@keyframes la-map-pin-pen-pen {
  0% { transform: translateX(0); animation-timing-function: linear; }
  8.696% { transform: translateX(0); animation-timing-function: linear; }
  35.652% { transform: translateX(6.3px) rotate(-44deg); animation-timing-function: linear; }
  45.217% { transform: translateX(6.3px) rotate(-44deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  78.261%, 100% { transform: none; }
}
@keyframes la-map-pin-pen-show-word {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  8.696% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  35.652% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.174% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  69.565% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  69.652%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-pen .la-map-pin-pen__pin, .la-map-pin-pen .la-map-pin-pen__dot, .la-map-pin-pen .la-map-pin-pen__level, .la-map-pin-pen .la-map-pin-pen__fx-ink, .la-map-pin-pen .la-map-pin-pen__pen, .la-map-pin-pen .la-map-pin-pen__fx-word { animation: none !important; } }
`

export function MapPinPenIcon({ size = 24, animate, className, ...props }: MapPinPenIconProps) {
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
      className={`la-map-pin-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-pen-level-${uid}`}>
          <path className="la-map-pin-pen__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-pen-eye-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-map-pin-pen__dot" cx="10" cy="10" r="2.6" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-map-pin-pen-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-map-pin-pen__pen" fill="#000" stroke="#000" strokeWidth="5" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
          <path className="la-map-pin-pen__fx-word" pathLength={1} stroke="#000" strokeWidth="4.6" d="M13.4 21.5h6" />
        </mask>
      </defs>
      <g className="la-map-pin-pen__pin">
        <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468" />
        <circle className="la-map-pin-pen__dot" cx="10" cy="10" r="3" />
      </g>
      <g mask={`url(#la-map-pin-pen-beside-${uid})`}>
        <g className="la-map-pin-pen__pin">
          <g mask={`url(#la-map-pin-pen-eye-${uid})`}>
            <g clipPath={`url(#la-map-pin-pen-level-${uid})`}>
              <path className="la-map-pin-pen__fx-ink" fill="currentColor" d="M18 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C7.539 20.193 2 14.993 2 10a8 8 0 0 1 16 0z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-map-pin-pen__fx-word" pathLength={1} d="M13.4 21.5h6" />
      <path className="la-map-pin-pen__pen" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default MapPinPenIcon
