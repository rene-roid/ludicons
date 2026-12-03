import { useId, type SVGProps } from 'react'

export interface ArrowDownFromLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Released from the line: the line twangs as it lets go, the arrow drops out from behind it, squashes on landing and bounces twice.
const css = `
.la-arrow-down-from-line__arrow, .la-arrow-down-from-line__line { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrow-down-from-line__line { transform-origin: center; }
.la-arrow-down-from-line:hover .la-arrow-down-from-line__arrow, .la-arrow-down-from-line.la-on .la-arrow-down-from-line__arrow { animation: la-arrow-down-from-line-fall .75s both; }
.la-arrow-down-from-line:hover .la-arrow-down-from-line__line, .la-arrow-down-from-line.la-on .la-arrow-down-from-line__line { animation: la-arrow-down-from-line-release .75s ease-in-out both; }
@keyframes la-arrow-down-from-line-fall {
  0%   { transform: translateY(-18px); animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  42%  { transform: translateY(1px) scaleY(.92); animation-timing-function: ease-out; }
  60%  { transform: translateY(-3px); animation-timing-function: ease-in; }
  76%  { transform: none; animation-timing-function: ease-out; }
  86%  { transform: translateY(-.8px); animation-timing-function: ease-in; }
  100% { transform: none; }
}
@keyframes la-arrow-down-from-line-release {
  0%, 100% { transform: none; }
  10% { transform: translateY(1.4px) scaleX(.92); }
  24% { transform: translateY(-1px) scaleX(1.04); }
  38% { transform: translateY(.5px); }
  52% { transform: translateY(-.2px); }
  64% { transform: none; }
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
