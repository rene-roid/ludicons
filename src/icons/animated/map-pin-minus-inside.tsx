import { type SVGProps, useId } from 'react'

export interface MapPinMinusInsideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No entry: the pin is plucked up, hangs, drops and sticks by its tip; the hit sends the ink shooting up it until
// it is solid, and the minus shoots out to both sides in white, a no entry sign planted on the map; then the ink
// runs out.
const css = `
.la-map-pin-minus-inside .la-map-pin-minus-inside__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-minus-inside .la-map-pin-minus-inside__fx-ink { opacity: 0; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__pin, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__pin { animation: la-map-pin-minus-inside-pin 1.15s both; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__level, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__level { animation: la-map-pin-minus-inside-level 1.15s both; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__fx-ink, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__fx-ink { animation: la-map-pin-minus-inside-show-ink 1.15s both; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__mark, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__mark { animation: la-map-pin-minus-inside-mark 1.15s both; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__bar, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__bar { animation: la-map-pin-minus-inside-bar 1.15s both; }
.la-map-pin-minus-inside:hover .la-map-pin-minus-inside__minus, .la-map-pin-minus-inside.la-on .la-map-pin-minus-inside__minus { animation: la-map-pin-minus-inside-minus 1.15s both; }
@keyframes la-map-pin-minus-inside-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20.87% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  29.565% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.261% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: linear; }
  44.348% { transform: rotate(-13deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  74.783%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-minus-inside-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  38.261% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.565% { transform: none; animation-timing-function: linear; }
  76.522% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.913% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  97.391%, 100% { transform: none; }
}
@keyframes la-map-pin-minus-inside-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.261% { opacity: 1; animation-timing-function: steps(1, end); }
  93.913%, 100% { opacity: 0; }
}
@keyframes la-map-pin-minus-inside-mark {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  40.87% { opacity: 0; animation-timing-function: steps(1, end); }
  83.478%, 100% { opacity: 1; }
}
@keyframes la-map-pin-minus-inside-bar {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: -.45; stroke-width: 2.6px; animation-timing-function: steps(1, end); }
  45.304% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: -.45; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.391%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2.6px; }
}
@keyframes la-map-pin-minus-inside-minus {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.609% { stroke-dasharray: .1 3; stroke-dashoffset: -.45; animation-timing-function: linear; }
  40.87% { stroke-dasharray: .1 3; stroke-dashoffset: -.45; animation-timing-function: steps(1, end); }
  52.174%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-minus-inside .la-map-pin-minus-inside__pin, .la-map-pin-minus-inside .la-map-pin-minus-inside__level, .la-map-pin-minus-inside .la-map-pin-minus-inside__fx-ink, .la-map-pin-minus-inside .la-map-pin-minus-inside__mark, .la-map-pin-minus-inside .la-map-pin-minus-inside__bar, .la-map-pin-minus-inside .la-map-pin-minus-inside__minus { animation: none !important; } }
`

export function MapPinMinusInsideIcon({ size = 24, animate, className, ...props }: MapPinMinusInsideIconProps) {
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
      className={`la-map-pin-minus-inside${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-minus-inside-level-${uid}`}>
          <path className="la-map-pin-minus-inside__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-minus-inside-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-map-pin-minus-inside__bar" pathLength={1} stroke="#000" strokeWidth="2.6" d="M7.8 10h8.4" />
        </mask>
      </defs>
      <g className="la-map-pin-minus-inside__pin">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <g className="la-map-pin-minus-inside__mark">
          <path className="la-map-pin-minus-inside__minus" pathLength={1} d="M9 10h6" />
        </g>
        <g mask={`url(#la-map-pin-minus-inside-cut-${uid})`}>
          <g clipPath={`url(#la-map-pin-minus-inside-level-${uid})`}>
            <path className="la-map-pin-minus-inside__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default MapPinMinusInsideIcon
