import { useId, type SVGProps } from 'react'

export interface BedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bed is made: a thick cover is drawn along the mattress from the foot to the pillow in one smooth sweep, solid with a
// white fold along its edge, lies there for a beat and is turned down again.
const css = `
.la-bed .la-bed__fx-cover { opacity: 0; }
.la-bed:hover .la-bed__fx-cover, .la-bed.la-on .la-bed__fx-cover { animation: la-bed-cover 0.95s both; }
@keyframes la-bed-cover {
  0% { opacity: 0; transform: translate(16.5px, 0px); animation-timing-function: steps(1, end); }
  2.1% { opacity: 1; transform: translate(16.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.7%, 62.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.7% { opacity: 1; transform: translate(16.5px, 0px); animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; transform: translate(16.5px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-bed .la-bed__fx-cover { animation: none !important; } }
`

export function BedIcon({ size = 24, animate, className, ...props }: BedIconProps) {
  const id = `la-bed-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-bed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-bed`}>
          <path d="M6.5 8.5H20a1.5 1.5 0 0 1 1.5 1.5v7.5h-15z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-bed)`}>
        <path className="la-bed__fx-cover" fill="currentColor" stroke="none" d="M6 8h4v10H6zM11.6 8H22v10H11.6z" />
      </g>
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </svg>
  )
}

export default BedIcon
