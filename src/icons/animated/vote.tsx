import { type SVGProps, useId } from 'react'

export interface VoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cast a vote: the ballot drops through the slot into the box, a blank one comes up in its place, and the tick is put
// on it.
const css = `
.la-vote:hover .la-vote__ballot, .la-vote.la-on .la-vote__ballot { animation: la-vote-ballot 1.05s both; }
.la-vote:hover .la-vote__check, .la-vote.la-on .la-vote__check { animation: la-vote-check 1.05s both; }
@keyframes la-vote-ballot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.48% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  34.29%, 36.19% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  70.48%, 100% { transform: none; }
}
@keyframes la-vote-check {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.76% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-vote .la-vote__ballot, .la-vote .la-vote__check { animation: none !important; } }
`

export function VoteIcon({ size = 24, animate, className, ...props }: VoteIconProps) {
  const id = `la-vote-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-vote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}>
          <path d="M0 0h24v19H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <g className="la-vote__ballot">
          <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5z" />
          <path className="la-vote__check" pathLength={1} d="m9 12 2 2 4-4" />
        </g>
      </g>
      <path d="M22 19H2" />
    </svg>
  )
}

export default VoteIcon
