import { type SVGProps, useId } from 'react'

export interface IdCardLanyardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pass is made out: the strap is pulled up out of its slot and the photo drops out of the badge; the new
// holder comes up into it, solid, head first and shoulders just behind, and the strap comes down and clips in
// with a click; then the ink drains back to the outline.
const css = `
.la-id-card-lanyard .la-id-card-lanyard__fx-solid { opacity: 0; }
.la-id-card-lanyard:hover .la-id-card-lanyard__strap, .la-id-card-lanyard.la-on .la-id-card-lanyard__strap { animation: la-id-card-lanyard-strap 0.98s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__slot, .la-id-card-lanyard.la-on .la-id-card-lanyard__slot { animation: la-id-card-lanyard-slot 0.98s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__head, .la-id-card-lanyard.la-on .la-id-card-lanyard__head { animation: la-id-card-lanyard-head 0.98s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__shoulders, .la-id-card-lanyard.la-on .la-id-card-lanyard__shoulders { animation: la-id-card-lanyard-shoulders 0.98s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__fx-solid, .la-id-card-lanyard.la-on .la-id-card-lanyard__fx-solid { animation: la-id-card-lanyard-solid 0.98s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__level, .la-id-card-lanyard.la-on .la-id-card-lanyard__level { animation: la-id-card-lanyard-level 0.98s both; }
@keyframes la-id-card-lanyard-strap {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.27% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.98; opacity: 1; animation-timing-function: steps(1, end); }
  13.37% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.98; opacity: 0; animation-timing-function: steps(1, end); }
  53.06% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  63.27%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-id-card-lanyard-slot {
  0% { transform: none; animation-timing-function: steps(1, end); }
  63.27% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.55%, 100% { transform: none; }
}
@keyframes la-id-card-lanyard-head {
  0%, 4.08% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  22.45%, 25.51% { transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  46.94%, 100% { transform: none; }
}
@keyframes la-id-card-lanyard-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  17.35%, 30.61% { transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  51.02%, 100% { transform: none; }
}
@keyframes la-id-card-lanyard-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.47% { opacity: 1; animation-timing-function: steps(1, end); }
  96.02%, 100% { opacity: 0; }
}
@keyframes la-id-card-lanyard-level {
  0%, 71.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92% { transform: translate(0px, 14px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-id-card-lanyard .la-id-card-lanyard__strap, .la-id-card-lanyard .la-id-card-lanyard__slot, .la-id-card-lanyard .la-id-card-lanyard__head, .la-id-card-lanyard .la-id-card-lanyard__shoulders, .la-id-card-lanyard .la-id-card-lanyard__fx-solid, .la-id-card-lanyard .la-id-card-lanyard__level { animation: none !important; } }
`

export function IdCardLanyardIcon({ size = 24, animate, className, ...props }: IdCardLanyardIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cardId = `la-id-card-lanyard-card-${uid}`
  const inkId = `la-id-card-lanyard-ink-${uid}`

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
      className={`la-id-card-lanyard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={cardId}>
          <rect x="5" y="4" width="14" height="18" rx="2" />
        </clipPath>
        <clipPath id={inkId}>
          <path className="la-id-card-lanyard__level" d="M5 9h14v14H5z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${cardId})`}>
        <path className="la-id-card-lanyard__shoulders" d="M16 22a4 4 0 0 0-8 0" />
        <circle className="la-id-card-lanyard__head" cx="12" cy="15" r="3" />
        <g className="la-id-card-lanyard__fx-solid" clipPath={`url(#${inkId})`} fill="currentColor">
          <path className="la-id-card-lanyard__shoulders la-id-card-lanyard__fx-solid-body" d="M16 22a4 4 0 0 0-8 0z" />
          <circle className="la-id-card-lanyard__head la-id-card-lanyard__fx-solid-head" cx="12" cy="15" r="3" />
        </g>
      </g>
      <path className="la-id-card-lanyard__slot" d="M13.5 8h-3" />
      <path d="m15 2-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3" />
      <path className="la-id-card-lanyard__strap" pathLength={1} d="m9 2 3 6" />
    </svg>
  )
}

export default IdCardLanyardIcon
