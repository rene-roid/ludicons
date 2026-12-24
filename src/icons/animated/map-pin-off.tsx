import { type SVGProps, useId } from 'react'

export interface MapPinOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck off the map: the slash draws back and its cuts heal, the pin is plucked up like the rest of map-pin-*,
// drops and sticks by its tip, and the hit sends the ink shooting up it; no sooner is it solid than the slash
// strikes right through it, and the ink runs out of both halves. The gaps are filled by the missing pieces of the
// same outline, shown with steps() as the slash passes them.
const css = `
.la-map-pin-off .la-map-pin-off__pin { transform-box: view-box; transform-origin: 12px 22px; }
.la-map-pin-off .la-map-pin-off__fx-gap-tl, .la-map-pin-off .la-map-pin-off__fx-gap-br, .la-map-pin-off .la-map-pin-off__fx-ink { opacity: 0; }
.la-map-pin-off:hover .la-map-pin-off__sign, .la-map-pin-off.la-on .la-map-pin-off__sign { animation: la-map-pin-off-sign 1.2s both; }
.la-map-pin-off:hover .la-map-pin-off__pin, .la-map-pin-off.la-on .la-map-pin-off__pin { animation: la-map-pin-off-pin 1.2s both; }
.la-map-pin-off:hover .la-map-pin-off__slash, .la-map-pin-off.la-on .la-map-pin-off__slash { animation: la-map-pin-off-slash 1.2s both; }
.la-map-pin-off:hover .la-map-pin-off__level, .la-map-pin-off.la-on .la-map-pin-off__level { animation: la-map-pin-off-level 1.2s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-ink, .la-map-pin-off.la-on .la-map-pin-off__fx-ink { animation: la-map-pin-off-show-ink 1.2s both; }
.la-map-pin-off:hover .la-map-pin-off__dot, .la-map-pin-off.la-on .la-map-pin-off__dot { animation: la-map-pin-off-dot 1.2s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-gap-br, .la-map-pin-off.la-on .la-map-pin-off__fx-gap-br { animation: la-map-pin-off-show-gap-br 1.2s both; }
.la-map-pin-off:hover .la-map-pin-off__fx-gap-tl, .la-map-pin-off.la-on .la-map-pin-off__fx-gap-tl { animation: la-map-pin-off-show-gap-tl 1.2s both; }
@keyframes la-map-pin-off-sign {
  0% { transform: none; animation-timing-function: steps(1, end); }
  65% { transform: translate(.9px, .9px); animation-timing-function: steps(1, end); }
  71.667%, 100% { transform: none; }
}
@keyframes la-map-pin-off-pin {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  11.667% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  29.167% { transform: translateY(-4px) rotate(-10deg) scale(.85); stroke-width: 2.35px; animation-timing-function: ease-in-out; }
  37.5% { transform: translateY(-4px) rotate(-12deg) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.833%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-pin-off-slash {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  15% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: linear; }
  56.667% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  65%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-map-pin-off-level {
  0% { transform: translateY(24px); animation-timing-function: linear; }
  45.833% { transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.667% { transform: none; animation-timing-function: linear; }
  77.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.167% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  97.5%, 100% { transform: none; }
}
@keyframes la-map-pin-off-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  45.833% { opacity: 1; animation-timing-function: steps(1, end); }
  94.167%, 100% { opacity: 0; }
}
@keyframes la-map-pin-off-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  46.667% { opacity: 0; animation-timing-function: steps(1, end); }
  83.333%, 100% { opacity: 1; }
}
@keyframes la-map-pin-off-show-gap-br {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  63.75%, 100% { opacity: 0; }
}
@keyframes la-map-pin-off-show-gap-tl {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.167% { opacity: 1; animation-timing-function: steps(1, end); }
  60.833%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-map-pin-off .la-map-pin-off__sign, .la-map-pin-off .la-map-pin-off__pin, .la-map-pin-off .la-map-pin-off__slash, .la-map-pin-off .la-map-pin-off__level, .la-map-pin-off .la-map-pin-off__fx-ink, .la-map-pin-off .la-map-pin-off__dot, .la-map-pin-off .la-map-pin-off__fx-gap-br, .la-map-pin-off .la-map-pin-off__fx-gap-tl { animation: none !important; } }
`

export function MapPinOffIcon({ size = 24, animate, className, ...props }: MapPinOffIconProps) {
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
      className={`la-map-pin-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-map-pin-off-level-${uid}`}>
          <path className="la-map-pin-off__level" d="M0-6h24v32H0z" />
        </clipPath>
        <mask id={`la-map-pin-off-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-map-pin-off__slash" pathLength={1} stroke="#000" strokeWidth="5" d="m2 2 20 20" />
          <circle cx="12" cy="10" r="2.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-map-pin-off__sign">
        <g className="la-map-pin-off__pin">
          <path d="M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568" />
          <path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533" />
          <g className="la-map-pin-off__dot">
            <path d="M12.75 7.09a3 3 0 0 1 2.16 2.16" />
            <path d="M9.13 9.13a3 3 0 0 0 3.74 3.74" />
            <path className="la-map-pin-off__fx-gap-tl" d="M9.13 9.13A3 3 0 0 1 12.75 7.09" />
            <path className="la-map-pin-off__fx-gap-br" d="M14.91 9.25A3 3 0 0 1 12.87 12.87" />
          </g>
          <path className="la-map-pin-off__fx-gap-tl" d="M5.432 5.432A8 8 0 0 1 8.475 2.818" />
          <path className="la-map-pin-off__fx-gap-br" d="M19.19 13.533C18.652 14.779 17.894 15.98 17.072 17.072" />
        </g>
        <g mask={`url(#la-map-pin-off-cut-${uid})`}>
          <g clipPath={`url(#la-map-pin-off-level-${uid})`}>
            <path className="la-map-pin-off__fx-ink" fill="currentColor" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0z" />
          </g>
        </g>
        <path className="la-map-pin-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MapPinOffIcon
