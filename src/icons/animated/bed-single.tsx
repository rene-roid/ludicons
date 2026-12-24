import { useId, type SVGProps } from 'react'

export interface BedSingleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bed is made: a thick cover is drawn up from the foot to the pillow in one smooth sweep, solid with a
// white fold along its edge, lies there for a beat and is turned down again.
const css = `
.la-bed-single .la-bed-single__fx-cover { opacity: 0; }
.la-bed-single:hover .la-bed-single__fx-cover, .la-bed-single.la-on .la-bed-single__fx-cover { animation: la-bed-single-cover 0.95s both; }
@keyframes la-bed-single-cover {
  0% { opacity: 0; transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  2.1% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.7%, 62.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.7% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; transform: translate(0px, 9px); }
}
@media (prefers-reduced-motion: reduce) { .la-bed-single .la-bed-single__fx-cover { animation: none !important; } }
`

export function BedSingleIcon({ size = 24, animate, className, ...props }: BedSingleIconProps) {
  const id = `la-bed-single-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-bed-single${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-bed`}>
          <path d="M3.5 18.5V12A1.5 1.5 0 0 1 5 10.5h14a1.5 1.5 0 0 1 1.5 1.5v6.5z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-bed)`}>
        <path className="la-bed-single__fx-cover" fill="currentColor" stroke="none" d="M3 9h18v3.6H3zM3 14h18v5H3z" />
      </g>
      <path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" />
      <path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
      <path d="M3 18h18" />
    </svg>
  )
}

export default BedSingleIcon
