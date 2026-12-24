import { type SVGProps, useId } from 'react'

export interface LeafIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sap runs up the stem and into the leaf until it is solid, with its vein showing white; it stays green for a
// beat, then the ink runs on and out through the tip.
const css = `
.la-leaf .la-leaf__fx-on { opacity: 0; }
.la-leaf .la-leaf__fx-grow, .la-leaf .la-leaf__fx-leave { transform-box: view-box; transform-origin: 4.5px 17.5px; transform: scale(0); }
.la-leaf:hover .la-leaf__fx-on, .la-leaf.la-on .la-leaf__fx-on { animation: la-leaf-on 1s both; }
.la-leaf:hover .la-leaf__fx-grow, .la-leaf.la-on .la-leaf__fx-grow { animation: la-leaf-grow 1s both; }
.la-leaf:hover .la-leaf__fx-leave, .la-leaf.la-on .la-leaf__fx-leave { animation: la-leaf-leave 1s both; }
@keyframes la-leaf-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  95.5%, 100% { opacity: 0; }
}
@keyframes la-leaf-grow {
  0% { transform: scale(0); animation-timing-function: linear; }
  3% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-leaf-leave {
  0%, 59% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, .9); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-leaf .la-leaf__fx-on, .la-leaf .la-leaf__fx-grow, .la-leaf .la-leaf__fx-leave { animation: none !important; } }
`

export function LeafIcon({ size = 24, animate, className, ...props }: LeafIconProps) {
  const id = `la-leaf-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-leaf${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-leaf`}>
          <path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle className="la-leaf__fx-leave" cx="4.5" cy="17.5" r="24" fill="#000" stroke="none" />
          <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" stroke="#000" />
        </mask>
        <mask id={`${id}-vein`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <g className="la-leaf__fx-on" clipPath={`url(#${id}-leaf)`}>
            <circle className="la-leaf__fx-grow" cx="4.5" cy="17.5" r="24" fill="#000" stroke="none" />
            <circle className="la-leaf__fx-leave" cx="4.5" cy="17.5" r="24" fill="#fff" stroke="none" />
          </g>
        </mask>
      </defs>
      <path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" />
      <g mask={`url(#${id}-vein)`}>
        <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" />
      </g>
      <g className="la-leaf__fx-on" clipPath={`url(#${id}-leaf)`}>
        <g mask={`url(#${id}-ink)`}>
          <circle className="la-leaf__fx-grow" cx="4.5" cy="17.5" r="24" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default LeafIcon
