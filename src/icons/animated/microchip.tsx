import { type SVGProps, useId } from 'react'

export interface MicrochipIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Working: data comes in through the pins on the left, row by row, the chip lights up solid from the edges, and it
// goes out through the pins on the right; then the chip opens up again from the middle.
const css = `
.la-microchip .la-microchip__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-microchip .la-microchip__in-1, .la-microchip .la-microchip__in-2, .la-microchip .la-microchip__in-3 { transform-box: view-box; transform-origin: 6px 12px; }
.la-microchip .la-microchip__out-1, .la-microchip .la-microchip__out-2, .la-microchip .la-microchip__out-3 { transform-box: view-box; transform-origin: 18px 12px; }
.la-microchip .la-microchip__fx-ink { opacity: 0; }
.la-microchip:hover .la-microchip__hole, .la-microchip.la-on .la-microchip__hole { animation: la-microchip-hole 1.06s both; }
.la-microchip:hover .la-microchip__fx-ink, .la-microchip.la-on .la-microchip__fx-ink { animation: la-microchip-ink 1.06s both; }
.la-microchip:hover .la-microchip__in-1, .la-microchip.la-on .la-microchip__in-1 { animation: la-microchip-in-1 1.06s both; }
.la-microchip:hover .la-microchip__in-2, .la-microchip.la-on .la-microchip__in-2 { animation: la-microchip-in-2 1.06s both; }
.la-microchip:hover .la-microchip__in-3, .la-microchip.la-on .la-microchip__in-3 { animation: la-microchip-in-3 1.06s both; }
.la-microchip:hover .la-microchip__out-1, .la-microchip.la-on .la-microchip__out-1 { animation: la-microchip-out-1 1.06s both; }
.la-microchip:hover .la-microchip__out-2, .la-microchip.la-on .la-microchip__out-2 { animation: la-microchip-out-2 1.06s both; }
.la-microchip:hover .la-microchip__out-3, .la-microchip.la-on .la-microchip__out-3 { animation: la-microchip-out-3 1.06s both; }
@keyframes la-microchip-hole {
  0% { transform: none; animation-timing-function: linear; }
  5.66% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  28.3% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.92% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.17%, 100% { transform: none; }
}
@keyframes la-microchip-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.26%, 100% { opacity: 0; }
}
@keyframes la-microchip-in-1 {
  0% { transform: none; animation-timing-function: linear; }
  0.09% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  10.47% { transform: scaleX(1.9); animation-timing-function: linear; }
  14.25% { transform: scaleX(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.23%, 100% { transform: none; }
}
@keyframes la-microchip-in-2 {
  0% { transform: none; animation-timing-function: linear; }
  6.6% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  16.98% { transform: scaleX(1.9); animation-timing-function: linear; }
  20.75% { transform: scaleX(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.74%, 100% { transform: none; }
}
@keyframes la-microchip-in-3 {
  0% { transform: none; animation-timing-function: linear; }
  13.21% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  23.58% { transform: scaleX(1.9); animation-timing-function: linear; }
  27.36% { transform: scaleX(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.34%, 100% { transform: none; }
}
@keyframes la-microchip-out-1 {
  0% { transform: none; animation-timing-function: linear; }
  39.62% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  50% { transform: scaleX(1.9); animation-timing-function: linear; }
  53.77% { transform: scaleX(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.75%, 100% { transform: none; }
}
@keyframes la-microchip-out-2 {
  0% { transform: none; animation-timing-function: linear; }
  46.23% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  56.6% { transform: scaleX(1.9); animation-timing-function: linear; }
  60.38% { transform: scaleX(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.36%, 100% { transform: none; }
}
@keyframes la-microchip-out-3 {
  0% { transform: none; animation-timing-function: linear; }
  52.83% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  63.21% { transform: scaleX(1.9); animation-timing-function: linear; }
  66.98% { transform: scaleX(1.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-microchip .la-microchip__hole, .la-microchip .la-microchip__fx-ink, .la-microchip .la-microchip__in-1, .la-microchip .la-microchip__in-2, .la-microchip .la-microchip__in-3, .la-microchip .la-microchip__out-1, .la-microchip .la-microchip__out-2, .la-microchip .la-microchip__out-3 { animation: none !important; } }
`

export function MicrochipIcon({ size = 24, animate, className, ...props }: MicrochipIconProps) {
  const id = `la-microchip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-microchip${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M10 12h4" />
            <path d="M10 17h4" />
            <path d="M10 7h4" />
            <path className="la-microchip__hole" fill="#000" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-microchip__hole" fill="#fff" stroke="#fff" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
        </mask>
      </defs>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M10 12h4" />
        <path d="M10 17h4" />
        <path d="M10 7h4" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-microchip__fx-ink" fill="currentColor" stroke="none" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
      </g>
      <path className="la-microchip__in-1" d="M4 6h2" />
      <path className="la-microchip__out-1" d="M18 6h2" />
      <path className="la-microchip__in-2" d="M4 12h2" />
      <path className="la-microchip__out-2" d="M18 12h2" />
      <path className="la-microchip__in-3" d="M4 18h2" />
      <path className="la-microchip__out-3" d="M18 18h2" />
    </svg>
  )
}

export default MicrochipIcon
