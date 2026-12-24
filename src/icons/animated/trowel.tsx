import { type SVGProps, useId } from 'react'

export interface TrowelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laying mortar: the trowel is drawn back and pushed forward into the mortar, which loads up its blade from the tip,
// and as it is drawn back again the load slides off over the tip.
const css = `
.la-trowel .la-trowel__fx-load { opacity: 0; }
.la-trowel:hover .la-trowel__trowel, .la-trowel.la-on .la-trowel__trowel { animation: la-trowel-trowel 1s both; }
.la-trowel:hover .la-trowel__load, .la-trowel.la-on .la-trowel__load { animation: la-trowel-load 1s both; }
.la-trowel:hover .la-trowel__fx-load, .la-trowel.la-on .la-trowel__fx-load { animation: la-trowel-fx-load 1s both; }
@keyframes la-trowel-trowel {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 23% { transform: translate(-1.1px, 1.1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  45%, 62% { transform: translate(0.7px, -0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-trowel-load {
  0%, 21% { transform: translate(13px, -13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 62% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { transform: translate(13px, -13px); animation-timing-function: steps(1, end); }
  96.1%, 100% { transform: none; }
}
@keyframes la-trowel-fx-load {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-trowel .la-trowel__trowel, .la-trowel .la-trowel__load, .la-trowel .la-trowel__fx-load { animation: none !important; } }
`

export function TrowelIcon({ size = 24, animate, className, ...props }: TrowelIconProps) {
  const id = `la-trowel-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-trowel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-load`}>
          <path className="la-trowel__load" d="M-10-11 30 29 70-11 30-51z" />
        </clipPath>
      </defs>
      <g className="la-trowel__trowel">
        <g clipPath={`url(#${id}-load)`}>
          <path className="la-trowel__fx-load" fill="currentColor" stroke="none" d="M11.612 6.64A1.414 1.414 0 0 0 11 9l6 6a1.414 1.414 0 0 0 2.36-.612l2.602-9.113a1 1 0 0 0-1.237-1.237z" />
        </g>
        <path d="M11.612 6.64A1.414 1.414 0 0 0 11 9l6 6a1.414 1.414 0 0 0 2.36-.612l2.602-9.113a1 1 0 0 0-1.237-1.237z" />
        <path d="M5.627 19.373a1 1 0 0 1-3-3l2.746-2.746a1 1 0 0 1 3 3z" />
        <path d="M8.379 13.621 9 13a1.414 1.414 0 0 1 2 0 1.414 1.414 0 0 0 2 0l3-3" />
      </g>
    </svg>
  )
}

export default TrowelIcon
