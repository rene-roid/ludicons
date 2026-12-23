import { useId } from 'react'
import type { SVGProps } from 'react'

export interface Heading4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking a heading level: the number clicks round like a counter from 4 to 5 to 6, and at each click the H steps
// down to a smaller heading size; then the counter runs back to 4 and the H returns to its own size with it.
const css = `
.la-heading-4__h { transform-box: view-box; transform-origin: 12px 18px; }
.la-heading-4__fx-level { opacity: 0; }
.la-heading-4:hover .la-heading-4__h, .la-heading-4.la-on .la-heading-4__h { animation: la-heading-4-resize 1.1s both; }
.la-heading-4:hover .la-heading-4__reel, .la-heading-4.la-on .la-heading-4__reel { animation: la-heading-4-roll 1.1s both; }
.la-heading-4:hover .la-heading-4__fx-level, .la-heading-4.la-on .la-heading-4__fx-level { animation: la-heading-4-show 1.1s both; }
@keyframes la-heading-4-resize {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  17%, 27% { transform: scale(0.82); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  44%, 62% { transform: scale(0.64); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-heading-4-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  17%, 27% { transform: translateY(-12px); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  44%, 62% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.5, 0, .15, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-heading-4-show {
  0%, 90% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-heading-4 .la-heading-4__h, .la-heading-4 .la-heading-4__reel, .la-heading-4 .la-heading-4__fx-level { animation: none !important; } }
`

export function Heading4Icon({ size = 24, animate, className, ...props }: Heading4IconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-heading-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <linearGradient id={`${id}-fade`} gradientUnits="userSpaceOnUse" x1="0" y1="7" x2="0" y2="21">
          <stop offset="0" stopColor="#000" />
          <stop offset=".13" stopColor="#fff" />
          <stop offset=".87" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={`${id}-window`} maskUnits="userSpaceOnUse" x="13" y="0" width="11" height="24">
          <rect x="13" y="0" width="11" height="24" fill={`url(#${id}-fade)`} stroke="none" />
        </mask>
      </defs>
      <g className="la-heading-4__h">
        <path d="M4 12h8" />
        <path d="M4 18V6" />
        <path d="M12 18V6" />
      </g>
      <g mask={`url(#${id}-window)`}>
        <g className="la-heading-4__reel">
          <path d="M17 10v3a1 1 0 0 0 1 1h3" />
          <path d="M21 10v8" />
          <g className="la-heading-4__fx-level" transform="translate(0 12)">
            <path className="la-heading-4__fx-level-digit" d="M17 13v-3h4" />
            <path className="la-heading-4__fx-level-digit" d="M17 17.7c.4.2.8.3 1.3.3 1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17" />
          </g>
          <g className="la-heading-4__fx-level" transform="translate(0 24)">
            <circle className="la-heading-4__fx-level-digit" cx="19" cy="16" r="2" />
            <path className="la-heading-4__fx-level-digit" d="M20 10c-2 2-3 3.5-3 6" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default Heading4Icon
