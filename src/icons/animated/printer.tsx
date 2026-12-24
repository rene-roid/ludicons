import { useId, type SVGProps } from 'react'

export interface PrinterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Printing: the finished sheet goes back in, the blank one is fed down through the printer from the top and
// comes out of the slot at the front with a bold line of text on it, and the next blank sheet comes up.
const css = `
.la-printer .la-printer__fx-slot, .la-printer .la-printer__fx-text { opacity: 0; }
.la-printer:hover .la-printer__top, .la-printer.la-on .la-printer__top { animation: la-printer-feed 1.05s both; }
.la-printer:hover .la-printer__sheet, .la-printer.la-on .la-printer__sheet { animation: la-printer-out 1.05s both; }
.la-printer:hover .la-printer__fx-slot, .la-printer.la-on .la-printer__fx-slot { animation: la-printer-slot 1.05s both; }
.la-printer:hover .la-printer__fx-text, .la-printer.la-on .la-printer__fx-text { animation: la-printer-text 1.05s both; }
@keyframes la-printer-feed {
  0% { transform: none; animation-timing-function: linear; }
  20% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  53.33%, 57.14% { transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.81%, 100% { transform: none; }
}
@keyframes la-printer-out {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.14%, 20% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  53.33%, 100% { transform: none; }
}
@keyframes la-printer-slot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.81% { opacity: 1; animation-timing-function: steps(1, end); }
  59.05%, 100% { opacity: 0; }
}
@keyframes la-printer-text {
  0% { opacity: 0; stroke-width: 3px; animation-timing-function: steps(1, end); }
  19.52% { opacity: 1; stroke-width: 3px; animation-timing-function: linear; }
  72.38% { opacity: 1; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; stroke-width: 0px; animation-timing-function: steps(1, end); }
  95.33%, 100% { opacity: 0; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-printer .la-printer__top, .la-printer .la-printer__sheet, .la-printer .la-printer__fx-slot, .la-printer .la-printer__fx-text { animation: none !important; } }
`

export function PrinterIcon({ size = 24, animate, className, ...props }: PrinterIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-printer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-printer-above-${uid}`}>
          <path d="M0 0h24v9H0z" />
        </clipPath>
        <clipPath id={`la-printer-front-${uid}`}>
          <path d="M0 13h24v11H0z" />
        </clipPath>
      </defs>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path className="la-printer__fx-slot" d="M7 14h10" />
      <g clipPath={`url(#la-printer-above-${uid})`}>
        <path className="la-printer__top" d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
      </g>
      <g clipPath={`url(#la-printer-front-${uid})`}>
        <g className="la-printer__sheet">
          <rect x="6" y="14" width="12" height="8" rx="1" />
          <path className="la-printer__fx-text" d="M10 18h4" />
        </g>
      </g>
    </svg>
  )
}

export default PrinterIcon
