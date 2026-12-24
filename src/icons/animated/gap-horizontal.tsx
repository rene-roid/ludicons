import { type SVGProps, useId } from 'react'

export interface GapHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wider gap: the two boxes on either side close in a little on the dashed line, then move well apart, so the space
// between them grows; it stays wide for a beat and settles back. Their outer ends stay where they are: longer stand-ins
// slide behind a window, whose edge is finished with round caps.
const css = `
.la-gap-horizontal .la-gap-horizontal__fx-caps, .la-gap-horizontal .la-gap-horizontal__fx-a, .la-gap-horizontal .la-gap-horizontal__fx-b { opacity: 0; }
.la-gap-horizontal:hover .la-gap-horizontal__rest, .la-gap-horizontal.la-on .la-gap-horizontal__rest { animation: la-gap-horizontal-rest .95s steps(1, end) both; }
.la-gap-horizontal:hover .la-gap-horizontal__fx-caps, .la-gap-horizontal.la-on .la-gap-horizontal__fx-caps { animation: la-gap-horizontal-moving .95s steps(1, end) both; }
.la-gap-horizontal:hover .la-gap-horizontal__fx-a, .la-gap-horizontal.la-on .la-gap-horizontal__fx-a { animation: la-gap-horizontal-a .95s both, la-gap-horizontal-moving .95s steps(1, end) both; }
.la-gap-horizontal:hover .la-gap-horizontal__fx-b, .la-gap-horizontal.la-on .la-gap-horizontal__fx-b { animation: la-gap-horizontal-b .95s both, la-gap-horizontal-moving .95s steps(1, end) both; }
@keyframes la-gap-horizontal-rest {
  0% { opacity: 1; }
  .1% { opacity: 0; }
  96%, 100% { opacity: 1; }
}
@keyframes la-gap-horizontal-moving {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@keyframes la-gap-horizontal-a {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 60% { transform: translateX(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-gap-horizontal-b {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateX(1px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46%, 60% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gap-horizontal .la-gap-horizontal__rest, .la-gap-horizontal .la-gap-horizontal__fx-caps, .la-gap-horizontal .la-gap-horizontal__fx-a, .la-gap-horizontal .la-gap-horizontal__fx-b { animation: none !important; } }
`

export function GapHorizontalIcon({ size = 24, animate, className, ...props }: GapHorizontalIconProps) {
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
      className={`la-gap-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-gap-horizontal-window-${id}`}>
          <rect x="3" y="0" width="18" height="24" />
        </clipPath>
      </defs>
      <path d="M12 2v2" />
      <path d="M12 8v2" />
      <path d="M12 14v2" />
      <path d="M12 20v2" />
      <g className="la-gap-horizontal__rest">
        <path d="M21 3h-3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
        <path d="M3 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3" />
      </g>
      <path className="la-gap-horizontal__fx-caps" d="M3 3h0M21 3h0M3 21h0M21 21h0" />
      <g clipPath={`url(#la-gap-horizontal-window-${id})`}>
        <path className="la-gap-horizontal__fx-a" d="M25 3h-7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7" />
        <path className="la-gap-horizontal__fx-b" d="M-1 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
      </g>
    </svg>
  )
}

export default GapHorizontalIcon
