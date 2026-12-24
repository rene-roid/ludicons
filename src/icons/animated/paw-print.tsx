import { useId, type SVGProps } from 'react'

export interface PawPrintIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A paw is planted: the big pad comes down solid with weight, the three toes roll down after it, tap, tap, tap, the inky
// print is held, and then it dries from the middle of every pad outwards and leaves the outline.
const css = `
.la-paw-print .la-paw-print__fx-pad, .la-paw-print .la-paw-print__fx-toe-1, .la-paw-print .la-paw-print__fx-toe-2, .la-paw-print .la-paw-print__fx-toe-3 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-paw-print .la-paw-print__dry-pad, .la-paw-print .la-paw-print__dry-1, .la-paw-print .la-paw-print__dry-2, .la-paw-print .la-paw-print__dry-3 { transform-box: fill-box; transform-origin: center; }
.la-paw-print:hover .la-paw-print__fx-pad, .la-paw-print.la-on .la-paw-print__fx-pad { animation: la-paw-print-fx-pad 1.2s both; }
.la-paw-print:hover .la-paw-print__fx-toe-1, .la-paw-print.la-on .la-paw-print__fx-toe-1 { animation: la-paw-print-fx-toe-1 1.2s both; }
.la-paw-print:hover .la-paw-print__fx-toe-2, .la-paw-print.la-on .la-paw-print__fx-toe-2 { animation: la-paw-print-fx-toe-2 1.2s both; }
.la-paw-print:hover .la-paw-print__fx-toe-3, .la-paw-print.la-on .la-paw-print__fx-toe-3 { animation: la-paw-print-fx-toe-3 1.2s both; }
.la-paw-print:hover .la-paw-print__dry-pad, .la-paw-print.la-on .la-paw-print__dry-pad { animation: la-paw-print-dry-pad 1.2s both; }
.la-paw-print:hover .la-paw-print__dry-1, .la-paw-print.la-on .la-paw-print__dry-1 { animation: la-paw-print-dry-1 1.2s both; }
.la-paw-print:hover .la-paw-print__dry-2, .la-paw-print.la-on .la-paw-print__dry-2 { animation: la-paw-print-dry-2 1.2s both; }
.la-paw-print:hover .la-paw-print__dry-3, .la-paw-print.la-on .la-paw-print__dry-3 { animation: la-paw-print-dry-3 1.2s both; }
@keyframes la-paw-print-fx-pad {
  0% { opacity: 0; transform: scale(1.2); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: scale(1.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-paw-print-fx-toe-1 {
  0% { opacity: 0; transform: scale(1.28); animation-timing-function: steps(1, end); }
  18% { opacity: 1; transform: scale(1.28); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-paw-print-fx-toe-2 {
  0% { opacity: 0; transform: scale(1.28); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: scale(1.28); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-paw-print-fx-toe-3 {
  0% { opacity: 0; transform: scale(1.28); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: scale(1.28); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-paw-print-dry-pad {
  0%, 60% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-paw-print-dry-1 {
  0%, 63% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-paw-print-dry-2 {
  0%, 66% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-paw-print-dry-3 {
  0%, 69% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-paw-print .la-paw-print__fx-pad, .la-paw-print .la-paw-print__fx-toe-1, .la-paw-print .la-paw-print__fx-toe-2, .la-paw-print .la-paw-print__fx-toe-3, .la-paw-print .la-paw-print__dry-pad, .la-paw-print .la-paw-print__dry-1, .la-paw-print .la-paw-print__dry-2, .la-paw-print .la-paw-print__dry-3 { animation: none !important; } }
`

export function PawPrintIcon({ size = 24, animate, className, ...props }: PawPrintIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-paw-print${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-paw-print-dry-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-paw-print__dry-pad" fill="#000" stroke="#fff" d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />
          <circle className="la-paw-print__dry-1" fill="#000" stroke="#fff" cx="11" cy="4" r="2" />
          <circle className="la-paw-print__dry-2" fill="#000" stroke="#fff" cx="18" cy="8" r="2" />
          <circle className="la-paw-print__dry-3" fill="#000" stroke="#fff" cx="20" cy="16" r="2" />
        </mask>
      </defs>
      <circle cx="11" cy="4" r="2" />
      <circle cx="18" cy="8" r="2" />
      <circle cx="20" cy="16" r="2" />
      <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />
      {/* the inked pads that press down over the outlines */}
      <g mask={`url(#la-paw-print-dry-${id})`}>
        <path className="la-paw-print__fx-pad" fill="currentColor" d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />
        <circle className="la-paw-print__fx-toe-1" fill="currentColor" cx="11" cy="4" r="2" />
        <circle className="la-paw-print__fx-toe-2" fill="currentColor" cx="18" cy="8" r="2" />
        <circle className="la-paw-print__fx-toe-3" fill="currentColor" cx="20" cy="16" r="2" />
      </g>
    </svg>
  )
}

export default PawPrintIcon
