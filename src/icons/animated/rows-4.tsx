import { type SVGProps, useId } from 'react'

export interface Rows4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laid out: ink runs along the four rows one after another, leaving white gutters between them; the full layout is
// held for a beat, and then the ink runs out at the far side in the same order.
const css = `
.la-rows-4 .la-rows-4__fx-lane-1, .la-rows-4 .la-rows-4__fx-lane-2, .la-rows-4 .la-rows-4__fx-lane-3, .la-rows-4 .la-rows-4__fx-lane-4 { transform: translateX(-17px); }
.la-rows-4 .la-rows-4__fx-lane-1 { opacity: 0; }
.la-rows-4 .la-rows-4__fx-lane-2 { opacity: 0; }
.la-rows-4 .la-rows-4__fx-lane-3 { opacity: 0; }
.la-rows-4 .la-rows-4__fx-lane-4 { opacity: 0; }
.la-rows-4:hover .la-rows-4__fx-lane-1, .la-rows-4.la-on .la-rows-4__fx-lane-1 { animation: la-rows-4-fx-lane-1 1.02s both; }
.la-rows-4:hover .la-rows-4__fx-lane-2, .la-rows-4.la-on .la-rows-4__fx-lane-2 { animation: la-rows-4-fx-lane-2 1.02s both; }
.la-rows-4:hover .la-rows-4__fx-lane-3, .la-rows-4.la-on .la-rows-4__fx-lane-3 { animation: la-rows-4-fx-lane-3 1.02s both; }
.la-rows-4:hover .la-rows-4__fx-lane-4, .la-rows-4.la-on .la-rows-4__fx-lane-4 { animation: la-rows-4-fx-lane-4 1.02s both; }
@keyframes la-rows-4-fx-lane-1 {
  0%, 1.96% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  27.45%, 60.78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84.31%, 100% { opacity: 1; transform: translateX(17px); }
}
@keyframes la-rows-4-fx-lane-2 {
  0%, 9.31% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  34.8%, 65.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  88.73%, 100% { opacity: 1; transform: translateX(17px); }
}
@keyframes la-rows-4-fx-lane-3 {
  0%, 16.67% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  42.16%, 69.61% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  93.14%, 100% { opacity: 1; transform: translateX(17px); }
}
@keyframes la-rows-4-fx-lane-4 {
  0%, 24.02% { opacity: 1; transform: translateX(-17px); animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  49.51%, 74.02% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  97.55%, 100% { opacity: 1; transform: translateX(17px); }
}
@media (prefers-reduced-motion: reduce) { .la-rows-4 .la-rows-4__fx-lane-1, .la-rows-4 .la-rows-4__fx-lane-2, .la-rows-4 .la-rows-4__fx-lane-3, .la-rows-4 .la-rows-4__fx-lane-4 { animation: none !important; } }
`

export function Rows4Icon({ size = 24, animate, className, ...props }: Rows4IconProps) {
  const id = `la-rows-4-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rows-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
            <path className="la-rows-4__fx-lane-2" d="M3.5 6.3V11h17V6.3z" />
            <path className="la-rows-4__fx-lane-3" d="M3.5 10.8V15.5h17V10.8z" />
            <path className="la-rows-4__fx-lane-4" d="M3.5 15.3V20.3h17V15.3z" />
          </g>
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M21 7.5H3" />
        <path d="M21 12H3" />
        <path d="M21 16.5H3" />
      </g>
      <g clipPath={`url(#${id}-box)`} fill="currentColor" stroke="none">
        <path className="la-rows-4__fx-lane-1" d="M3.5 3.7V6.5h17V3.7z" />
        <path className="la-rows-4__fx-lane-2" d="M3.5 8.5V11h17V8.5z" />
        <path className="la-rows-4__fx-lane-3" d="M3.5 13V15.5h17V13z" />
        <path className="la-rows-4__fx-lane-4" d="M3.5 17.5V20.3h17V17.5z" />
      </g>
    </svg>
  )
}

export default Rows4Icon
