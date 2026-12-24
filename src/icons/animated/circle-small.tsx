import { type SVGProps, useId } from 'react'

export interface CircleSmallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the small ring closes in to a solid dot, which grows to a big bold one, holds for a beat, then
// settles to its own size and opens up again from the middle.
const css = `
.la-circle-small .la-circle-small__fx-disc { opacity: 0; }
.la-circle-small .la-circle-small__size, .la-circle-small .la-circle-small__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-small:hover .la-circle-small__size, .la-circle-small.la-on .la-circle-small__size { animation: la-circle-small-size 0.86s both; }
.la-circle-small:hover .la-circle-small__hole, .la-circle-small.la-on .la-circle-small__hole { animation: la-circle-small-hole 0.86s both; }
.la-circle-small:hover .la-circle-small__fx-disc, .la-circle-small.la-on .la-circle-small__fx-disc { animation: la-circle-small-disc 0.86s both; }
@keyframes la-circle-small-size {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.26%, 27.91% { transform: scale(0.72); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  48.84%, 65.12% { transform: scale(1.28); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.37%, 100% { transform: none; }
}
@keyframes la-circle-small-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.26% { transform: scale(0); animation-timing-function: linear; }
  62.79% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.35%, 100% { transform: none; }
}
@keyframes la-circle-small-disc {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.12% { opacity: 1; animation-timing-function: steps(1, end); }
  97.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-small .la-circle-small__size, .la-circle-small .la-circle-small__hole, .la-circle-small .la-circle-small__fx-disc { animation: none !important; } }
`

export function CircleSmallIcon({ size = 24, animate, className, ...props }: CircleSmallIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ringId = `la-circle-small-ring-${uid}`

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
      className={`la-circle-small${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={ringId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-circle-small__hole" cx="12" cy="12" r="5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-circle-small__size">
        <circle cx="12" cy="12" r="6" />
        <circle className="la-circle-small__fx-disc" cx="12" cy="12" r="7" fill="currentColor" stroke="none" mask={`url(#${ringId})`} />
      </g>
    </svg>
  )
}

export default CircleSmallIcon
