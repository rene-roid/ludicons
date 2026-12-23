import { useId, type SVGProps } from 'react'

export interface ArrowLeftFromLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reloaded and released: the arrow is sucked back behind the line until only its tip peeks out, the line twangs as it lets go, the arrow shoots back out, squashes as it brakes.
const css = `
.la-arrow-left-from-line__arrow, .la-arrow-left-from-line__line { transform-box: fill-box; transform-origin: 0% 50%; }
.la-arrow-left-from-line__line { transform-origin: center; }
.la-arrow-left-from-line:hover .la-arrow-left-from-line__arrow, .la-arrow-left-from-line.la-on .la-arrow-left-from-line__arrow { animation: la-arrow-left-from-line-fly .77s both; }
.la-arrow-left-from-line:hover .la-arrow-left-from-line__line, .la-arrow-left-from-line.la-on .la-arrow-left-from-line__line { animation: la-arrow-left-from-line-release .77s ease-in-out both; }
@keyframes la-arrow-left-from-line-fly {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  10.88%   { transform: translateX(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  27.2%, 34% { transform: translateX(14.5px); animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  57.12%  { transform: scaleX(.9); animation-timing-function: ease-out; }
  78.88%, 100% { transform: none; }
}
@keyframes la-arrow-left-from-line-release {
  0%, 16.32%, 34%, 100% { transform: none; }
  27.2% { transform: translateX(0.8px); }
  42.16% { transform: translateX(-1.4px) scaleY(.92); animation-timing-function: ease-out; }
  62.56% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-left-from-line .la-arrow-left-from-line__arrow, .la-arrow-left-from-line .la-arrow-left-from-line__line { animation: none !important; } }
`

export function ArrowLeftFromLineIcon({ size = 24, animate, className, ...props }: ArrowLeftFromLineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sideId = `la-arrow-left-from-line-side-${uid}`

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
      className={`la-arrow-left-from-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={sideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="19.8" height="24" fill="white" />
        </mask>
      </defs>
      <path className="la-arrow-left-from-line__line" d="M21 19V5" />
      <g mask={`url(#${sideId})`}>
        <g className="la-arrow-left-from-line__arrow">
          <path d="m9 6-6 6 6 6" />
          <path d="M3 12h14" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowLeftFromLineIcon
