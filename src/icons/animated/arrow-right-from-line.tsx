import { useId, type SVGProps } from 'react'

export interface ArrowRightFromLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reloaded and released: the arrow is sucked back behind the line, the line twangs as it lets go, the arrow shoots back out, squashes as it brakes and bounces twice.
const css = `
.la-arrow-right-from-line__arrow, .la-arrow-right-from-line__line { transform-box: fill-box; transform-origin: 100% 50%; }
.la-arrow-right-from-line__line { transform-origin: center; }
.la-arrow-right-from-line:hover .la-arrow-right-from-line__arrow, .la-arrow-right-from-line.la-on .la-arrow-right-from-line__arrow { animation: la-arrow-right-from-line-fly 1.05s both; }
.la-arrow-right-from-line:hover .la-arrow-right-from-line__line, .la-arrow-right-from-line.la-on .la-arrow-right-from-line__line { animation: la-arrow-right-from-line-release 1.05s ease-in-out both; }
@keyframes la-arrow-right-from-line-fly {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  8%   { transform: translateX(1px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  22%, 30% { transform: translateX(-18px); animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  56%  { transform: translateX(1px) scaleX(.92); animation-timing-function: ease-out; }
  69%  { transform: translateX(-3px); animation-timing-function: ease-in; }
  81%  { transform: none; animation-timing-function: ease-out; }
  89%  { transform: translateX(-0.8px); animation-timing-function: ease-in; }
  100% { transform: none; }
}
@keyframes la-arrow-right-from-line-release {
  0%, 16%, 30%, 100% { transform: none; }
  22% { transform: translateX(-0.8px); }
  36% { transform: translateX(1.4px) scaleY(.92); }
  46% { transform: translateX(-1px) scaleY(1.04); }
  56% { transform: translateX(0.5px); }
  66% { transform: translateX(-0.2px); }
  74% { transform: none; }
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
