import { type SVGProps, useId } from 'react'

export interface Rows2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: ink runs along the two rows one after another, leaving white gutters between them; the full layout is
// held for a beat, and then the ink runs out at the far side in the same order.
const css = `
.la-rows-2 .la-rows-2__fx-lane-1, .la-rows-2 .la-rows-2__fx-lane-2 { transform: translateX(-17px); }
.la-rows-2 .la-rows-2__fx-lane-1 { opacity: 0; }
.la-rows-2 .la-rows-2__fx-lane-2 { opacity: 0; }
.la-rows-2:hover .la-rows-2__fx-lane-1, .la-rows-2.la-on .la-rows-2__fx-lane-1 { animation: la-rows-2-fx-lane-1 1.02s both; }
.la-rows-2:hover .la-rows-2__fx-lane-2, .la-rows-2.la-on .la-rows-2__fx-lane-2 { animation: la-rows-2-fx-lane-2 1.02s both; }
@keyframes la-rows-2-fx-lane-1 {
  0%, 1.96% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  27.45%, 60.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84.31%, 100% { opacity: 1; transform: translateX(17px); }
}
@keyframes la-rows-2-fx-lane-2 {
  0%, 12.75% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  38.24%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90.2%, 100% { opacity: 1; transform: translateX(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-rows-2 .la-rows-2__fx-lane-1, .la-rows-2 .la-rows-2__fx-lane-2 { animation: none !important; } }
`

export function Rows2Icon({ size = 24, animate, className, ...props }: Rows2IconProps) {
  const id = `la-rows-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rows-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-box`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-box)`} fill="#000" stroke="none">
            <path className="la-rows-2__fx-lane-2" d="M3.5 10.8V20.3h17V10.8z" />
          </g>
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M3 12h18" />
      </g>
      <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
        <path className="la-rows-2__fx-lane-1" d="M3.5 3.7V11h17V3.7z" />
        <path className="la-rows-2__fx-lane-2" d="M3.5 13V20.3h17V13z" />
      </g>
    </svg>
  )
}

export default Rows2Icon
