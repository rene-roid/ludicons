import { type SVGProps, useId } from 'react'

export interface Rows3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: ink runs along the three rows one after another, leaving white gutters between them; the full layout
// is held for a beat, and then the ink runs out at the far side in the same order.
const css = `
.la-rows-3 .la-rows-3__fx-lane-1, .la-rows-3 .la-rows-3__fx-lane-2, .la-rows-3 .la-rows-3__fx-lane-3 { transform: translateX(-17px); }
.la-rows-3 .la-rows-3__fx-lane-1 { opacity: 0; }
.la-rows-3 .la-rows-3__fx-lane-2 { opacity: 0; }
.la-rows-3 .la-rows-3__fx-lane-3 { opacity: 0; }
.la-rows-3:hover .la-rows-3__fx-lane-1, .la-rows-3.la-on .la-rows-3__fx-lane-1 { animation: la-rows-3-fx-lane-1 1.02s both; }
.la-rows-3:hover .la-rows-3__fx-lane-2, .la-rows-3.la-on .la-rows-3__fx-lane-2 { animation: la-rows-3-fx-lane-2 1.02s both; }
.la-rows-3:hover .la-rows-3__fx-lane-3, .la-rows-3.la-on .la-rows-3__fx-lane-3 { animation: la-rows-3-fx-lane-3 1.02s both; }
@keyframes la-rows-3-fx-lane-1 {
  0%, 1.96% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  27.45%, 60.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84.31%, 100% { opacity: 1; transform: translateX(17px); }
}
@keyframes la-rows-3-fx-lane-2 {
  0%, 10.78% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  36.27%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90.2%, 100% { opacity: 1; transform: translateX(17px); }
}
@keyframes la-rows-3-fx-lane-3 {
  0%, 19.61% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  45.1%, 72.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96.08%, 100% { opacity: 1; transform: translateX(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-rows-3 .la-rows-3__fx-lane-1, .la-rows-3 .la-rows-3__fx-lane-2, .la-rows-3 .la-rows-3__fx-lane-3 { animation: none !important; } }
`

export function Rows3Icon({ size = 24, animate, className, ...props }: Rows3IconProps) {
  const id = `la-rows-3-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rows-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-box`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-box)`} fill="#000" stroke="none">
            <path className="la-rows-3__fx-lane-2" d="M3.5 7.8V14h17V7.8z" />
            <path className="la-rows-3__fx-lane-3" d="M3.5 13.8V20.3h17V13.8z" />
          </g>
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M21 9H3" />
        <path d="M21 15H3" />
      </g>
      <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
        <path className="la-rows-3__fx-lane-1" d="M3.5 3.7V8h17V3.7z" />
        <path className="la-rows-3__fx-lane-2" d="M3.5 10V14h17V10z" />
        <path className="la-rows-3__fx-lane-3" d="M3.5 16V20.3h17V16z" />
      </g>
    </svg>
  )
}

export default Rows3Icon
