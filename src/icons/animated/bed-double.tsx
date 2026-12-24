import { type SVGProps, useId } from 'react'

export interface BedDoubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bed is made: a thick cover is drawn up from the foot to the pillows in one smooth sweep, solid with a
// white fold along its edge, lies there for a beat and is turned down again.
const css = `
.la-bed-double .la-bed-double__fx-cover { opacity: 0; }
.la-bed-double:hover .la-bed-double__fx-cover, .la-bed-double.la-on .la-bed-double__fx-cover { animation: la-bed-double-cover 0.95s both; }
@keyframes la-bed-double-cover {
  0% { opacity: 0; transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.74%, 62.11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74% { opacity: 1; transform: translate(0px, 9px); animation-timing-function: steps(1, end); }
  95.26%, 100% { opacity: 0; transform: translate(0px, 9px); }
}
@media (prefers-reduced-motion: reduce) { .la-bed-double .la-bed-double__fx-cover { animation: none !important; } }
`

export function BedDoubleIcon({ size = 24, animate, className, ...props }: BedDoubleIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bedId = `la-bed-double-bed-${uid}`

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
      className={`la-bed-double${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bedId}>
          <path d="M2.5 18.5V12A1.5 1.5 0 0 1 4 10.5h16a1.5 1.5 0 0 1 1.5 1.5v6.5z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${bedId})`}>
        <path className="la-bed-double__fx-cover" fill="currentColor" stroke="none" d="M2 9h20v3.6H2zM2 14h20v5H2z" />
      </g>
      <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
      <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
      <path d="M12 4v6" />
      <path d="M2 18h20" />
    </svg>
  )
}

export default BedDoubleIcon
