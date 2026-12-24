import { useId, type SVGProps } from 'react'

export interface NutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cap comes off: the acorn draws in a little, its cap is popped off along its stem and shows the smooth
// round top of the nut; it is held for a beat, set back on and pressed home.
const css = `
.la-nut .la-nut__acorn { transform-box: view-box; transform-origin: 12px 12px; }
.la-nut .la-nut__fx-dome { opacity: 0; }
.la-nut:hover .la-nut__acorn, .la-nut.la-on .la-nut__acorn { animation: la-nut-acorn 1s both; }
.la-nut:hover .la-nut__cap, .la-nut.la-on .la-nut__cap { animation: la-nut-cap 1s both; }
.la-nut:hover .la-nut__nut, .la-nut.la-on .la-nut__nut { animation: la-nut-nut 1s both; }
.la-nut:hover .la-nut__under, .la-nut.la-on .la-nut__under { animation: la-nut-under 1s both; }
.la-nut:hover .la-nut__fx-dome, .la-nut.la-on .la-nut__fx-dome { animation: la-nut-dome 1s both; }
@keyframes la-nut-acorn {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 72% { transform: scale(.84); stroke-width: 2.38px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-nut-cap {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 50% { transform: translate(-2.6px, -2.6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-nut-nut {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 50% { transform: translate(1.9px, 1.9px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-nut-under {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 50% { transform: translate(-4.5px, -4.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-nut-dome {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nut .la-nut__acorn, .la-nut .la-nut__cap, .la-nut .la-nut__nut, .la-nut .la-nut__under, .la-nut .la-nut__fx-dome { animation: none !important; } }
`

export function NutIcon({ size = 24, animate, className, ...props }: NutIconProps) {
  const id = `la-nut-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-nut${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-under`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-nut__under">
            <path d="M18.21 5.43c-1.71.69-5.07 1.07-6.71 1.07.46 1.38.91 2.74.61 4.88a.88.88 0 0 1-.73.74c-1.78.28-3.54-.17-4.88-.62 0 1.64-.38 5-1.07 6.71-.21.52-.82.55-1.17.12A10 10 0 0 1 18.33 4.26c.43.35.4.97-.12 1.17" fill="#000" stroke="#000" />
          </g>
        </mask>
      </defs>
      <g className="la-nut__acorn">
      <g className="la-nut__nut">
        <g mask={`url(#${id}-under)`}>
          <path className="la-nut__fx-dome" d="M16.847 5.847C13.6 5.9 11.2 7 9.1 9.1 7 11.2 5.9 13.6 5.847 16.847" />
        </g>
        <path d="M16.847 5.847 20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1-1 1h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153" />
      </g>
      <g className="la-nut__cap">
        <path d="M18.21 5.43c-1.71.69-5.07 1.07-6.71 1.07.46 1.38.91 2.74.61 4.88a.88.88 0 0 1-.73.74c-1.78.28-3.54-.17-4.88-.62 0 1.64-.38 5-1.07 6.71-.21.52-.82.55-1.17.12A10 10 0 0 1 18.33 4.26c.43.35.4.97-.12 1.17" />
        <path d="M4.93 4.93 3 3a.7.7 0 0 1 0-1" />
      </g>
      </g>
    </svg>
  )
}

export default NutIcon
