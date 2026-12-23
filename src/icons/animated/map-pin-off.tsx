import type { SVGProps } from 'react'

export interface MapPinOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash draws back and its cuts heal; the pin is plucked up like the rest of map-pin-*, but as it drops
// the slash strikes down with it, cuts it through and nails it dead.
// The gaps are filled by the missing pieces of the same outline, shown with steps() as the slash's tip passes them.
const css = `
.la-map-pin-off .la-map-pin-off__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-off .la-map-pin-off__fx-gap-tl, .la-map-pin-off .la-map-pin-off__fx-gap-br { opacity: 0; }
.la-map-pin-off:hover .la-map-pin-off__sign, .la-map-pin-off.la-on .la-map-pin-off__sign { animation: la-map-pin-off-jolt 1s both; }
.la-map-pin-off:hover .la-map-pin-off__pin, .la-map-pin-off.la-on .la-map-pin-off__pin { animation: la-map-pin-off-drop 1s both; }
.la-map-pin-off:hover .la-map-pin-off__slash, .la-map-pin-off.la-on .la-map-pin-off__slash { animation: la-map-pin-off-slash 1s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-gap-br, .la-map-pin-off.la-on .la-map-pin-off__fx-gap-br { animation: la-map-pin-off-heal-br 1s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-gap-tl, .la-map-pin-off.la-on .la-map-pin-off__fx-gap-tl { animation: la-map-pin-off-heal-tl 1s both; }
@keyframes la-map-pin-off-jolt {
  0%, 70% { transform: none; animation-timing-function: steps(1, end); }
  70.1% { transform: translate(.9px, .9px); animation-timing-function: steps(1, end); }
  79%, 100% { transform: none; }
}
@keyframes la-map-pin-off-drop {
  0%, 14% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  40% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  54% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  18%, 57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  70%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-map-pin-off-heal-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  68.5%, 100% { opacity: 0; }
}
@keyframes la-map-pin-off-heal-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-off .la-map-pin-off__sign, .la-map-pin-off .la-map-pin-off__pin, .la-map-pin-off .la-map-pin-off__slash, .la-map-pin-off .la-map-pin-off__fx-gap-br, .la-map-pin-off .la-map-pin-off__fx-gap-tl { animation: none !important; } }
`

export function MapPinOffIcon({ size = 24, animate, className, ...props }: MapPinOffIconProps) {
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
      className={`la-map-pin-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-map-pin-off__sign">
        <g className="la-map-pin-off__pin">
          <path d="M12.75 7.09a3 3 0 0 1 2.16 2.16" />
          <path d="M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568" />
          <path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533" />
          <path d="M9.13 9.13a3 3 0 0 0 3.74 3.74" />
          <path className="la-map-pin-off__fx-gap-tl" d="M5.432 5.432A8 8 0 0 1 8.475 2.818M9.13 9.13A3 3 0 0 1 12.75 7.09" />
          <path className="la-map-pin-off__fx-gap-br" d="M19.19 13.533C18.652 14.779 17.894 15.98 17.072 17.072M14.91 9.25A3 3 0 0 1 12.87 12.87" />
        </g>
        <path className="la-map-pin-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MapPinOffIcon
