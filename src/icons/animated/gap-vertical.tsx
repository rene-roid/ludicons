import { type SVGProps, useId } from 'react'

export interface GapVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wider gap: the two boxes above and below close in a little on the dashed line, then move well apart, so the space
// between them grows; it stays wide for a beat and settles back. Their outer ends stay where they are: longer stand-ins
// slide behind a window, whose edge is finished with round caps.
const css = `
.la-gap-vertical .la-gap-vertical__fx-caps, .la-gap-vertical .la-gap-vertical__fx-a, .la-gap-vertical .la-gap-vertical__fx-b { opacity: 0; }
.la-gap-vertical:hover .la-gap-vertical__rest, .la-gap-vertical.la-on .la-gap-vertical__rest { animation: la-gap-vertical-rest .95s steps(1, end) both; }
.la-gap-vertical:hover .la-gap-vertical__fx-caps, .la-gap-vertical.la-on .la-gap-vertical__fx-caps { animation: la-gap-vertical-moving .95s steps(1, end) both; }
.la-gap-vertical:hover .la-gap-vertical__fx-a, .la-gap-vertical.la-on .la-gap-vertical__fx-a { animation: la-gap-vertical-a .95s both, la-gap-vertical-moving .95s steps(1, end) both; }
.la-gap-vertical:hover .la-gap-vertical__fx-b, .la-gap-vertical.la-on .la-gap-vertical__fx-b { animation: la-gap-vertical-b .95s both, la-gap-vertical-moving .95s steps(1, end) both; }
@keyframes la-gap-vertical-rest {
  0% { opacity: 1; }
  .1% { opacity: 0; }
  96%, 100% { opacity: 1; }
}
@keyframes la-gap-vertical-moving {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@keyframes la-gap-vertical-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 60% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-gap-vertical-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(1px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 60% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gap-vertical .la-gap-vertical__rest, .la-gap-vertical .la-gap-vertical__fx-caps, .la-gap-vertical .la-gap-vertical__fx-a, .la-gap-vertical .la-gap-vertical__fx-b { animation: none !important; } }
`

export function GapVerticalIcon({ size = 24, animate, className, ...props }: GapVerticalIconProps) {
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
      className={`la-gap-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-gap-vertical-window-${id}`}>
          <rect x="0" y="3" width="24" height="18" />
        </clipPath>
      </defs>
      <path d="M2 12h2" />
      <path d="M8 12h2" />
      <path d="M14 12h2" />
      <path d="M20 12h2" />
      <g className="la-gap-vertical__rest">
        <path d="M3 21v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3" />
        <path d="M3 3v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3" />
      </g>
      <path className="la-gap-vertical__fx-caps" d="M3 3h0M21 3h0M3 21h0M21 21h0" />
      <g clipPath={`url(#la-gap-vertical-window-${id})`}>
        <path className="la-gap-vertical__fx-a" d="M3 25v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7" />
        <path className="la-gap-vertical__fx-b" d="M3 -1v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      </g>
    </svg>
  )
}

export default GapVerticalIcon
