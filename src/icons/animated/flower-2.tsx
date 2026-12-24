import { type SVGProps, useId } from 'react'

export interface Flower2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In colour: the petals turn solid one after another, once round, and clear again one after another the same way
// round. The ink is a thick ring drawn by dash and clipped to the petals.
const css = `
.la-flower-2 .la-flower-2__fx-turn, .la-flower-2 .la-flower-2__fx-bare { opacity: 0; }
.la-flower-2:hover .la-flower-2__fx-turn, .la-flower-2.la-on .la-flower-2__fx-turn, .la-flower-2:hover .la-flower-2__fx-bare, .la-flower-2.la-on .la-flower-2__fx-bare { animation: la-flower-2-turn 1.05s both; }
@keyframes la-flower-2-turn {
  0% { opacity: 0; stroke-dasharray: 0 1 0 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.95% { opacity: 1; stroke-dasharray: 0 0 0 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  41.9%, 53.33% { opacity: 1; stroke-dasharray: 0 0 1.01 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  94.29% { opacity: 1; stroke-dasharray: 0 1.01 0 9; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.48%, 100% { opacity: 0; stroke-dasharray: 0 1.01 0 9; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flower-2 .la-flower-2__fx-turn, .la-flower-2 .la-flower-2__fx-bare { animation: none !important; } }
`

export function Flower2Icon({ size = 24, animate, className, ...props }: Flower2IconProps) {
  const id = `la-flower-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-flower-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-petals`}>
          <path d="M12 5a3 3 0 1 1 3 3a3 3 0 1 1-3 3a3 3 0 1 1-3-3a3 3 0 1 1 3-3" />
        </clipPath>
        <mask id={`${id}-middle`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="8" r="4.1" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-disc`}>
          <circle cx="12" cy="8" r="4.1" />
        </clipPath>
        <mask id={`${id}-lines`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-disc)`}>
            <path className="la-flower-2__fx-bare" stroke="#000" pathLength={1} strokeWidth={8} strokeLinecap="butt" d="M12 4a4 4 0 0 1 0 8 4 4 0 0 1 0-8" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${id}-petals)`}>
        <g mask={`url(#${id}-middle)`}>
          <path className="la-flower-2__fx-turn" pathLength={1} strokeWidth={8} strokeLinecap="butt" d="M12 4a4 4 0 0 1 0 8 4 4 0 0 1 0-8" />
        </g>
      </g>
      <circle cx="12" cy="8" r="2" />
      <g mask={`url(#${id}-lines)`}>
        <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
        <path d="M12 10v12" />
        <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5" />
        <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5" />
      </g>
    </svg>
  )
}

export default Flower2Icon
