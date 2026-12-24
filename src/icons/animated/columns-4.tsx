import { type SVGProps, useId } from 'react'

export interface Columns4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: ink runs down the four columns one after another, leaving white gutters between them; the full layout is
// held for a beat, and then the ink runs out through the floor in the same order.
const css = `
.la-columns-4 .la-columns-4__fx-lane-1, .la-columns-4 .la-columns-4__fx-lane-2, .la-columns-4 .la-columns-4__fx-lane-3, .la-columns-4 .la-columns-4__fx-lane-4 { opacity: 0; }
.la-columns-4:hover .la-columns-4__fx-lane-1, .la-columns-4.la-on .la-columns-4__fx-lane-1 { animation: la-columns-4-lane-1 1.02s both; }
.la-columns-4:hover .la-columns-4__fx-lane-2, .la-columns-4.la-on .la-columns-4__fx-lane-2 { animation: la-columns-4-lane-2 1.02s both; }
.la-columns-4:hover .la-columns-4__fx-lane-3, .la-columns-4.la-on .la-columns-4__fx-lane-3 { animation: la-columns-4-lane-3 1.02s both; }
.la-columns-4:hover .la-columns-4__fx-lane-4, .la-columns-4.la-on .la-columns-4__fx-lane-4 { animation: la-columns-4-lane-4 1.02s both; }
@keyframes la-columns-4-lane-1 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  1.96% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  27.45%, 60.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84.31% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  84.51%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-columns-4-lane-2 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  9.31% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  34.8%, 65.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  88.73% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  88.92%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-columns-4-lane-3 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  42.16%, 69.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  93.14% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  93.33%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-columns-4-lane-4 {
  0% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  24.02% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  49.51%, 74.02% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  97.55% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  97.75%, 100% { opacity: 0; transform: translateY(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-columns-4 .la-columns-4__fx-lane-1, .la-columns-4 .la-columns-4__fx-lane-2, .la-columns-4 .la-columns-4__fx-lane-3, .la-columns-4 .la-columns-4__fx-lane-4 { animation: none !important; } }
`

export function Columns4Icon({ size = 24, animate, className, ...props }: Columns4IconProps) {
  const id = `la-columns-4-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-columns-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
            <path className="la-columns-4__fx-lane-2" fill="#000" stroke="none" d="M6.3 3.5H11v17H6.3z" />
            <path className="la-columns-4__fx-lane-3" fill="#000" stroke="none" d="M10.8 3.5H15.5v17H10.8z" />
            <path className="la-columns-4__fx-lane-4" fill="#000" stroke="none" d="M15.3 3.5H20.3v17H15.3z" />
          </g>
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M7.5 3v18" />
        <path d="M12 3v18" />
        <path d="M16.5 3v18" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
          <path className="la-columns-4__fx-lane-1" d="M3.7 3.5H6.5v17H3.7z" />
          <path className="la-columns-4__fx-lane-2" d="M8.5 3.5H11v17H8.5z" />
          <path className="la-columns-4__fx-lane-3" d="M13 3.5H15.5v17H13z" />
          <path className="la-columns-4__fx-lane-4" d="M17.5 3.5H20.3v17H17.5z" />
        </g>
      </g>
    </svg>
  )
}

export default Columns4Icon
