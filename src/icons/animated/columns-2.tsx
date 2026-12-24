import { type SVGProps, useId } from 'react'

export interface Columns2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: ink runs down the two columns one after another, leaving white gutters between them; the full layout is
// held for a beat, and then the ink runs out through the floor in the same order.
const css = `
.la-columns-2 .la-columns-2__fx-lane-1, .la-columns-2 .la-columns-2__fx-lane-2 { opacity: 0; }
.la-columns-2:hover .la-columns-2__fx-lane-1, .la-columns-2.la-on .la-columns-2__fx-lane-1 { animation: la-columns-2-lane-1 1.02s both; }
.la-columns-2:hover .la-columns-2__fx-lane-2, .la-columns-2.la-on .la-columns-2__fx-lane-2 { animation: la-columns-2-lane-2 1.02s both; }
@keyframes la-columns-2-lane-1 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  1.96% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  27.45%, 60.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84.31% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  84.51%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-columns-2-lane-2 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  12.75% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  38.24%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90.2% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  90.39%, 100% { opacity: 0; transform: translateY(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-columns-2 .la-columns-2__fx-lane-1, .la-columns-2 .la-columns-2__fx-lane-2 { animation: none !important; } }
`

export function Columns2Icon({ size = 24, animate, className, ...props }: Columns2IconProps) {
  const id = `la-columns-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-columns-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-box`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-box)`}>
            <path className="la-columns-2__fx-lane-2" fill="#000" stroke="none" d="M10.8 3.5H20.3v17H10.8z" />
          </g>
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M12 3v18" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
          <path className="la-columns-2__fx-lane-1" d="M3.7 3.5H11v17H3.7z" />
          <path className="la-columns-2__fx-lane-2" d="M13 3.5H20.3v17H13z" />
        </g>
      </g>
    </svg>
  )
}

export default Columns2Icon
