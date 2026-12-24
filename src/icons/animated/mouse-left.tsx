import { type SVGProps, useId } from 'react'

export interface MouseLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A left click: the left button is pressed in and comes back solid, and from it ink spreads over the whole mouse
// with its wheel in white; it is held for a beat, then the ink draws back into the button and the button opens
// again from the middle.
const css = `
.la-mouse-left .la-mouse-left__dot, .la-mouse-left .la-mouse-left__fx-ink, .la-mouse-left .la-mouse-left__hole, .la-mouse-left .la-mouse-left__spread { transform-box: view-box; transform-origin: 7px 4px; }
.la-mouse-left .la-mouse-left__fx-ink, .la-mouse-left .la-mouse-left__fx-body { opacity: 0; }
.la-mouse-left .la-mouse-left__hole, .la-mouse-left .la-mouse-left__spread { transform: scale(0); }
.la-mouse-left:hover .la-mouse-left__dot, .la-mouse-left.la-on .la-mouse-left__dot { animation: la-mouse-left-dot 0.98s both; }
.la-mouse-left:hover .la-mouse-left__fx-ink, .la-mouse-left.la-on .la-mouse-left__fx-ink { animation: la-mouse-left-ink 0.98s both; }
.la-mouse-left:hover .la-mouse-left__hole, .la-mouse-left.la-on .la-mouse-left__hole { animation: la-mouse-left-hole 0.98s both; }
.la-mouse-left:hover .la-mouse-left__fx-body, .la-mouse-left.la-on .la-mouse-left__fx-body { animation: la-mouse-left-body 0.98s both; }
.la-mouse-left:hover .la-mouse-left__spread, .la-mouse-left.la-on .la-mouse-left__spread { animation: la-mouse-left-spread 0.98s both; }
@keyframes la-mouse-left-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.29% { transform: scale(.55); animation-timing-function: linear; }
  18.37% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  33.67%, 100% { transform: none; }
}
@keyframes la-mouse-left-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  8.16% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.94%, 100% { opacity: 0; transform: none; }
}
@keyframes la-mouse-left-hole {
  0% { transform: scale(0); animation-timing-function: linear; }
  79.59% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.94% { transform: none; animation-timing-function: steps(1, end); }
  97.04%, 100% { transform: scale(0); }
}
@keyframes la-mouse-left-body {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.37% { opacity: 1; animation-timing-function: steps(1, end); }
  89.8% { opacity: 0; animation-timing-function: steps(1, end); }
  89.9%, 100% { opacity: 0; }
}
@keyframes la-mouse-left-spread {
  0% { transform: scale(0); animation-timing-function: linear; }
  18.37% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  45.92% { transform: none; animation-timing-function: linear; }
  60.2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88.78%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-left .la-mouse-left__dot, .la-mouse-left .la-mouse-left__fx-ink, .la-mouse-left .la-mouse-left__hole, .la-mouse-left .la-mouse-left__fx-body, .la-mouse-left .la-mouse-left__spread { animation: none !important; } }
`

export function MouseLeftIcon({ size = 24, animate, className, ...props }: MouseLeftIconProps) {
  const id = `la-mouse-left-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mouse-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-mouse-left__hole" cx="7" cy="4" r="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-body`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <circle className="la-mouse-left__spread" cx="7" cy="4" r="19.5" fill="#fff" stroke="none" />
          <circle cx="7" cy="4" r="4.4" fill="#000" stroke="none" />
          <path d="M12 7.318V10" stroke="#000" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-mouse-left__spread" cx="7" cy="4" r="19.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d="M12 7.318V10" />
      </g>
      <path d="M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7" />
      <g mask={`url(#${id}-body)`}>
        <path className="la-mouse-left__fx-body" fill="currentColor" stroke="none" d="M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7L7 4z" />
      </g>
      <g className="la-mouse-left__dot">
        <circle cx="7" cy="4" r="2" />
        <g mask={`url(#${id}-ink)`}>
          <circle className="la-mouse-left__fx-ink" cx="7" cy="4" r="2" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MouseLeftIcon
