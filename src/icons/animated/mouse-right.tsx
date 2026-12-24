import { type SVGProps, useId } from 'react'

export interface MouseRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A right click: the right button is pressed in and comes back solid, and from it ink spreads over the whole mouse
// with its wheel in white; it is held for a beat, then the ink draws back into the button and the button opens
// again from the middle.
const css = `
.la-mouse-right .la-mouse-right__dot, .la-mouse-right .la-mouse-right__fx-ink, .la-mouse-right .la-mouse-right__hole, .la-mouse-right .la-mouse-right__spread { transform-box: view-box; transform-origin: 17px 4px; }
.la-mouse-right .la-mouse-right__fx-ink, .la-mouse-right .la-mouse-right__fx-body { opacity: 0; }
.la-mouse-right .la-mouse-right__hole, .la-mouse-right .la-mouse-right__spread { transform: scale(0); }
.la-mouse-right:hover .la-mouse-right__dot, .la-mouse-right.la-on .la-mouse-right__dot { animation: la-mouse-right-dot 0.98s both; }
.la-mouse-right:hover .la-mouse-right__fx-ink, .la-mouse-right.la-on .la-mouse-right__fx-ink { animation: la-mouse-right-ink 0.98s both; }
.la-mouse-right:hover .la-mouse-right__hole, .la-mouse-right.la-on .la-mouse-right__hole { animation: la-mouse-right-hole 0.98s both; }
.la-mouse-right:hover .la-mouse-right__fx-body, .la-mouse-right.la-on .la-mouse-right__fx-body { animation: la-mouse-right-body 0.98s both; }
.la-mouse-right:hover .la-mouse-right__spread, .la-mouse-right.la-on .la-mouse-right__spread { animation: la-mouse-right-spread 0.98s both; }
@keyframes la-mouse-right-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.29% { transform: scale(.55); animation-timing-function: linear; }
  18.37% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  33.67%, 100% { transform: none; }
}
@keyframes la-mouse-right-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  8.16% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.94%, 100% { opacity: 0; transform: none; }
}
@keyframes la-mouse-right-hole {
  0% { transform: scale(0); animation-timing-function: linear; }
  79.59% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.94% { transform: none; animation-timing-function: steps(1, end); }
  97.04%, 100% { transform: scale(0); }
}
@keyframes la-mouse-right-body {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.37% { opacity: 1; animation-timing-function: steps(1, end); }
  89.8% { opacity: 0; animation-timing-function: steps(1, end); }
  89.9%, 100% { opacity: 0; }
}
@keyframes la-mouse-right-spread {
  0% { transform: scale(0); animation-timing-function: linear; }
  18.37% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  45.92% { transform: none; animation-timing-function: linear; }
  60.2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88.78%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-right .la-mouse-right__dot, .la-mouse-right .la-mouse-right__fx-ink, .la-mouse-right .la-mouse-right__hole, .la-mouse-right .la-mouse-right__fx-body, .la-mouse-right .la-mouse-right__spread { animation: none !important; } }
`

export function MouseRightIcon({ size = 24, animate, className, ...props }: MouseRightIconProps) {
  const id = `la-mouse-right-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-mouse-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-mouse-right__hole" cx="17" cy="4" r="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-body`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <circle className="la-mouse-right__spread" cx="17" cy="4" r="19.5" fill="#fff" stroke="none" />
          <circle cx="17" cy="4" r="4.4" fill="#000" stroke="none" />
          <path d="M12 7.318V10" stroke="#000" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-mouse-right__spread" cx="17" cy="4" r="19.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d="M12 7.318V10" />
      </g>
      <path d="M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7" />
      <g mask={`url(#${id}-body)`}>
        <path className="la-mouse-right__fx-body" fill="currentColor" stroke="none" d="M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7l6 2z" />
      </g>
      <g className="la-mouse-right__dot">
        <circle cx="17" cy="4" r="2" />
        <g mask={`url(#${id}-ink)`}>
          <circle className="la-mouse-right__fx-ink" cx="17" cy="4" r="2" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MouseRightIcon
