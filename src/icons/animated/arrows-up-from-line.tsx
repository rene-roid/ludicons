import { useId, type SVGProps } from 'react'

export interface ArrowsUpFromLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Double barrel: both arrows are sucked down behind the line until only their tips peek out, then fire one after the other; the line twangs with each shot and the arrows squash as they brake.
const css = `
.la-arrows-up-from-line__arrow { transform-box: fill-box; transform-origin: 50% 0%; }
.la-arrows-up-from-line__line, .la-arrows-up-from-line__line-2 { transform-box: fill-box; transform-origin: center; }
.la-arrows-up-from-line:hover .la-arrows-up-from-line__arrow, .la-arrows-up-from-line.la-on .la-arrows-up-from-line__arrow { animation: la-arrows-up-from-line-fall 1.05s both; }
.la-arrows-up-from-line:hover .la-arrows-up-from-line__arrow-2, .la-arrows-up-from-line.la-on .la-arrows-up-from-line__arrow-2 { animation-delay: .16s; }
.la-arrows-up-from-line:hover .la-arrows-up-from-line__line, .la-arrows-up-from-line.la-on .la-arrows-up-from-line__line { animation: la-arrows-up-from-line-release 1.05s ease-in-out both; }
.la-arrows-up-from-line:hover .la-arrows-up-from-line__line-2, .la-arrows-up-from-line.la-on .la-arrows-up-from-line__line-2 { animation: la-arrows-up-from-line-release 1.05s .16s ease-in-out both; }
@keyframes la-arrows-up-from-line-fall {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  8%   { transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  20%, 25% { transform: translateY(11px); animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  42%  { transform: scaleY(.9); animation-timing-function: ease-out; }
  58%, 100% { transform: none; }
}
@keyframes la-arrows-up-from-line-release {
  0%, 25%, 100% { transform: none; }
  31% { transform: translateY(-1.4px) scaleX(.92); animation-timing-function: ease-out; }
  46% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrows-up-from-line .la-arrows-up-from-line__arrow, .la-arrows-up-from-line .la-arrows-up-from-line__arrow-2, .la-arrows-up-from-line .la-arrows-up-from-line__line, .la-arrows-up-from-line .la-arrows-up-from-line__line-2 { animation: none !important; } }
`

export function ArrowsUpFromLineIcon({ size = 24, animate, className, ...props }: ArrowsUpFromLineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-arrows-up-from-line-above-${uid}`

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
      className={`la-arrows-up-from-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={aboveId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="19.8" fill="white" />
        </mask>
      </defs>
      <g className="la-arrows-up-from-line__line-2">
        <path className="la-arrows-up-from-line__line" d="M4 21h16" />
      </g>
      <g mask={`url(#${aboveId})`}>
        <g className="la-arrows-up-from-line__arrow">
          <path d="m4 6 3-3 3 3" />
          <path d="M7 17V3" />
        </g>
        <g className="la-arrows-up-from-line__arrow la-arrows-up-from-line__arrow-2">
          <path d="m14 6 3-3 3 3" />
          <path d="M17 17V3" />
        </g>
      </g>
    </svg>
  )
}

export default ArrowsUpFromLineIcon
