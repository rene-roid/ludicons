import { type SVGProps, useId } from 'react'

export interface MapPinPlusInsideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add it to the map: the pin is plucked up and the upright of its plus falls over, a minus for as long as it hangs
// there; it drops and sticks by its tip, the hit sends the ink shooting up it until it is solid, and the upright
// swings up again: a big white plus.
const css = `
.la-map-pin-plus-inside .la-map-pin-plus-inside__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-plus-inside .la-map-pin-plus-inside__bar { transform-box: view-box; transform-origin: 12px 10px; }
.la-map-pin-plus-inside .la-map-pin-plus-inside__fx-ink { opacity: 0; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__pin, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__pin { animation: la-map-pin-plus-inside-pin 1.15s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__bar, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__bar { animation: la-map-pin-plus-inside-bar 1.15s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__mark, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__mark { animation: la-map-pin-plus-inside-mark 1.15s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__level, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__level { animation: la-map-pin-plus-inside-level 1.15s both; }
.la-map-pin-plus-inside:hover .la-map-pin-plus-inside__fx-ink, .la-map-pin-plus-inside.la-on .la-map-pin-plus-inside__fx-ink { animation: la-map-pin-plus-inside-show-ink 1.15s both; }
@keyframes la-map-pin-plus-inside-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-plus-inside-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.87% { transform: rotate(90deg); animation-timing-function: linear; }
  42.609% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.913%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-inside-mark {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  40.87% { opacity: 0; animation-timing-function: steps(1, end); }
  80.87%, 100% { opacity: 1; }
}
@keyframes la-map-pin-plus-inside-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  73.913% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.304% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.783%, 100% { transform: none; }
}
@keyframes la-map-pin-plus-inside-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  91.304%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-plus-inside .la-map-pin-plus-inside__pin, .la-map-pin-plus-inside .la-map-pin-plus-inside__bar, .la-map-pin-plus-inside .la-map-pin-plus-inside__mark, .la-map-pin-plus-inside .la-map-pin-plus-inside__level, .la-map-pin-plus-inside .la-map-pin-plus-inside__fx-ink { animation: none !important; } }
`

export function MapPinPlusInsideIcon({ size = 24, animate, className, ...props }: MapPinPlusInsideIconProps) {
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
      className={`la-map-pin-plus-inside${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-plus-inside-level-${uid}`}>
          <path className="la-map-pin-plus-inside__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-plus-inside-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="2.4" d="M8.4 10h7.2" />
          <path className="la-map-pin-plus-inside__bar" stroke="#000" strokeWidth="2.4" d="M12 6.4v7.2" />
        </mask>
      </defs>
      <g className="la-map-pin-plus-inside__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <g className="la-map-pin-plus-inside__mark">
          <path className="la-map-pin-plus-inside__bar" d="M12 7v6" />
          <path d="M9 10h6" />
        </g>
        <g mask={`url(#la-map-pin-plus-inside-cut-${uid})`}>
          <g clipPath={`url(#la-map-pin-plus-inside-level-${uid})`}>
            <path className="la-map-pin-plus-inside__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default MapPinPlusInsideIcon
