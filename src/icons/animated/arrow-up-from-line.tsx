import { useId, type SVGProps } from 'react'

export interface ArrowUpFromLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reloaded and released: the arrow is sucked down behind the line until only its tip peeks out, the line twangs as it lets go, the arrow shoots back out, squashes as it brakes.
const css = `
.la-arrow-up-from-line__arrow, .la-arrow-up-from-line__line { transform-box: fill-box; transform-origin: 50% 0%; }
.la-arrow-up-from-line__line { transform-origin: center; }
.la-arrow-up-from-line:hover .la-arrow-up-from-line__arrow, .la-arrow-up-from-line.la-on .la-arrow-up-from-line__arrow { animation: la-arrow-up-from-line-fall .77s both; }
.la-arrow-up-from-line:hover .la-arrow-up-from-line__line, .la-arrow-up-from-line.la-on .la-arrow-up-from-line__line { animation: la-arrow-up-from-line-release .77s ease-in-out both; }
@keyframes la-arrow-up-from-line-fall {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  10.88%   { transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  27.2%, 34% { transform: translateY(14.5px); animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  57.12%  { transform: scaleY(.9); animation-timing-function: ease-out; }
  78.88%, 100% { transform: none; }
}
@keyframes la-arrow-up-from-line-release {
  0%, 16.32%, 34%, 100% { transform: none; }
  27.2% { transform: translateY(0.8px); }
  42.16% { transform: translateY(-1.4px) scaleX(.92); animation-timing-function: ease-out; }
  62.56% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-from-line .la-arrow-up-from-line__arrow, .la-arrow-up-from-line .la-arrow-up-from-line__line { animation: none !important; } }
`

export function ArrowUpFromLineIcon({ size = 24, animate, className, ...props }: ArrowUpFromLineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-arrow-up-from-line-above-${uid}`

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
      className={`la-arrow-up-from-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={aboveId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="19.8" fill="white" />
        </mask>
      </defs>
      <path className="la-arrow-up-from-line__line" d="M5 21h14" />
      <g mask={`url(#${aboveId})`}>
        <g className="la-arrow-up-from-line__arrow">
          <path d="m18 9-6-6-6 6" />
          <path d="M12 3v14" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowUpFromLineIcon
