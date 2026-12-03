import { useId, type SVGProps } from 'react'

export interface ArrowRightFromLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reloaded and released: the arrow is sucked back behind the line until only its tip peeks out, the line twangs as it lets go, the arrow shoots back out, squashes as it brakes and rocks to rest.
const css = `
.la-arrow-right-from-line__arrow, .la-arrow-right-from-line__line { transform-box: fill-box; transform-origin: 100% 50%; }
.la-arrow-right-from-line__line { transform-origin: center; }
.la-arrow-right-from-line:hover .la-arrow-right-from-line__arrow, .la-arrow-right-from-line.la-on .la-arrow-right-from-line__arrow { animation: la-arrow-right-from-line-fly 1.05s both; }
.la-arrow-right-from-line:hover .la-arrow-right-from-line__line, .la-arrow-right-from-line.la-on .la-arrow-right-from-line__line { animation: la-arrow-right-from-line-release 1.05s ease-in-out both; }
@keyframes la-arrow-right-from-line-fly {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  8%   { transform: translateX(1px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  20%, 25% { transform: translateX(-14.5px); animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  44%  { transform: translateX(1.2px) scaleX(.9); animation-timing-function: ease-in-out; }
  58%  { transform: translateX(-2.4px); animation-timing-function: ease-in-out; }
  72%  { transform: translateX(0.5px); animation-timing-function: ease-in-out; }
  85%  { transform: translateX(-0.2px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-arrow-right-from-line-release {
  0%, 12%, 25%, 100% { transform: none; }
  20% { transform: translateX(-0.8px); }
  31% { transform: translateX(1.4px) scaleY(.92); }
  41% { transform: translateX(-1px) scaleY(1.04); }
  51% { transform: translateX(0.5px); }
  61% { transform: translateX(-0.2px); }
  70% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-right-from-line .la-arrow-right-from-line__arrow, .la-arrow-right-from-line .la-arrow-right-from-line__line { animation: none !important; } }
`

export function ArrowRightFromLineIcon({ size = 24, animate, className, ...props }: ArrowRightFromLineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sideId = `la-arrow-right-from-line-side-${uid}`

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
      className={`la-arrow-right-from-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={sideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="4.2" y="0" width="19.8" height="24" fill="white" />
        </mask>
      </defs>
      <path className="la-arrow-right-from-line__line" d="M3 5v14" />
      <g mask={`url(#${sideId})`}>
        <g className="la-arrow-right-from-line__arrow">
          <path d="M21 12H7" />
          <path d="m15 18 6-6-6-6" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowRightFromLineIcon
