import { useId, type SVGProps } from 'react'

export interface SpoolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Wound full: a thread comes in from the right and is wound on, climbing the bare spool turn by turn until it is fat
// and black with thread, and its tail is drawn in; then somebody pulls the end and it all runs off again. The thread
// is let run out of the frame.
const css = `
.la-spool { overflow: visible; }
.la-spool .la-spool__fx-edge, .la-spool .la-spool__fx-show, .la-spool .la-spool__fx-feed, .la-spool .la-spool__fx-thread { opacity: 0; }
.la-spool:hover .la-spool__fx-edge, .la-spool.la-on .la-spool__fx-edge { animation: la-spool-wind 1.2s both; }
.la-spool:hover .la-spool__fx-show, .la-spool.la-on .la-spool__fx-show { animation: la-spool-show 1.2s both; }
.la-spool:hover .la-spool__fx-feed, .la-spool.la-on .la-spool__fx-feed { animation: la-spool-feed 1.2s both; }
.la-spool:hover .la-spool__fx-thread, .la-spool.la-on .la-spool__fx-thread { animation: la-spool-thread 1.2s both; }
@keyframes la-spool-wind {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  46.67%, 63.33% { opacity: 1; transform: translate(0px, -12.5px); animation-timing-function: linear; }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-spool-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.75% { opacity: 1; animation-timing-function: steps(1, end); }
  89.92%, 100% { opacity: 0; }
}
@keyframes la-spool-feed {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.08%, 11.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  46.67%, 63.33% { opacity: 1; transform: translate(0px, -8.2px); animation-timing-function: linear; }
  90% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-spool-thread {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.5%, 45% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.02; opacity: 1; animation-timing-function: steps(1, end); }
  53.42% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.02; opacity: 0; animation-timing-function: steps(1, end); }
  61.67% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.02; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70%, 86.67% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.5% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; opacity: 1; animation-timing-function: steps(1, end); }
  92.58%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-spool .la-spool__fx-edge, .la-spool .la-spool__fx-show, .la-spool .la-spool__fx-feed, .la-spool .la-spool__fx-thread { animation: none !important; } }
`

export function SpoolIcon({ size = 24, animate, className, ...props }: SpoolIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const woundId = `la-spool-wound-${uid}`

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
      className={`la-spool${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={woundId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-spool__fx-edge" fill="#fff" stroke="none" d="M2 20.5 22 14.7V40H2z" />
        </mask>
      </defs>
      <path d="M17 13.44 4.442 17.082A2 2 0 0 0 4.982 21H19a2 2 0 0 0 .558-3.921l-1.115-.32A2 2 0 0 1 17 14.837V7.66" />
      <path d="m7 10.56 12.558-3.642A2 2 0 0 0 19.018 3H5a2 2 0 0 0-.558 3.921l1.115.32A2 2 0 0 1 7 9.163v7.178" />
      <g mask={`url(#${woundId})`}>
        <path className="la-spool__fx-show" fill="currentColor" stroke="none" d="M5.6 7.6h12.8a1.4 1.4 0 0 1 1.4 1.4v6a1.4 1.4 0 0 1-1.4 1.4H5.6a1.4 1.4 0 0 1-1.4-1.4V9A1.4 1.4 0 0 1 5.6 7.6z" />
      </g>
      <g className="la-spool__fx-feed">
        <path className="la-spool__fx-thread" pathLength={1} d="M35 13.6 18.6 15.8" />
      </g>
    </svg>
  )
}

export default SpoolIcon
