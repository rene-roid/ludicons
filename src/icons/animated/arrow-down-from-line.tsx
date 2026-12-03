import { useId, type SVGProps } from 'react'

export interface ArrowDownFromLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Released from the line: the arrow slides out from behind it, falls into place with a small bounce, and the line springs as it lets go.
const css = `
.la-arrow-down-from-line:hover .la-arrow-down-from-line__arrow, .la-arrow-down-from-line.la-on .la-arrow-down-from-line__arrow { animation: la-arrow-down-from-line-fall .6s both; }
.la-arrow-down-from-line:hover .la-arrow-down-from-line__line, .la-arrow-down-from-line.la-on .la-arrow-down-from-line__line { animation: la-arrow-down-from-line-release .6s ease-in-out both; }
@keyframes la-arrow-down-from-line-fall {
  0%   { transform: translateY(-18px); animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  55%  { transform: none; animation-timing-function: ease-out; }
  74%  { transform: translateY(-1.5px); animation-timing-function: ease-in; }
  100% { transform: none; }
}
@keyframes la-arrow-down-from-line-release {
  0%, 60%, 100% { transform: none; }
  14% { transform: translateY(.8px); }
  34% { transform: translateY(-.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-down-from-line .la-arrow-down-from-line__arrow, .la-arrow-down-from-line .la-arrow-down-from-line__line { animation: none !important; } }
`

export function ArrowDownFromLineIcon({ size = 24, animate, className, ...props }: ArrowDownFromLineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const belowId = `la-arrow-down-from-line-below-${uid}`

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
      className={`la-arrow-down-from-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={belowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="4.2" width="24" height="19.8" fill="white" />
        </mask>
      </defs>
      <path className="la-arrow-down-from-line__line" d="M19 3H5" />
      <g mask={`url(#${belowId})`}>
        <g className="la-arrow-down-from-line__arrow">
          <path d="M12 21V7" />
          <path d="m6 15 6 6 6-6" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowDownFromLineIcon
