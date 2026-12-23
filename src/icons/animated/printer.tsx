import { useId, type SVGProps } from 'react'

export interface PrinterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Prints a smile: the blank sheet is pulled in from the tray while the printer sits down, then it climbs line by line
// up the page it is printing and a smiling face comes out; a new sheet slides up and it settles back.
const css = `
.la-printer .la-printer__fx-long, .la-printer .la-printer__fx-face { opacity: 0; }
.la-printer .la-printer__fx-ink, .la-printer .la-printer__fx-mouth { opacity: 0; }
.la-printer:hover .la-printer__fx-ink, .la-printer.la-on .la-printer__fx-ink, .la-printer:hover .la-printer__fx-mouth, .la-printer.la-on .la-printer__fx-mouth { opacity: 1; }
.la-printer:hover .la-printer__printer, .la-printer.la-on .la-printer__printer { animation: la-printer-printer 1.2s both; }
.la-printer:hover .la-printer__counter, .la-printer.la-on .la-printer__counter { animation: la-printer-counter 1.2s both; }
.la-printer:hover .la-printer__sheet, .la-printer.la-on .la-printer__sheet { animation: la-printer-sheet 1.2s both; }
.la-printer:hover .la-printer__page, .la-printer.la-on .la-printer__page { animation: la-printer-page 1.2s both; }
.la-printer:hover .la-printer__fx-long, .la-printer.la-on .la-printer__fx-long { animation: la-printer-fx-long 1.2s both; }
.la-printer:hover .la-printer__fx-face, .la-printer.la-on .la-printer__fx-face { animation: la-printer-fx-face 1.2s both; }
.la-printer:hover .la-printer__fx-mouth, .la-printer.la-on .la-printer__fx-mouth { animation: la-printer-fx-mouth 1.2s both; }
@keyframes la-printer-printer {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 18% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 32% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 46% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57%, 76% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-counter {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 18% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 32% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 46% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57%, 76% { transform: translateY(5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13%, 76% { transform: translateY(8.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-page {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; }
}
@keyframes la-printer-fx-long {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-printer-fx-face {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-printer-fx-mouth {
  0%, 76% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  90%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-printer .la-printer__printer, .la-printer .la-printer__counter, .la-printer .la-printer__sheet, .la-printer .la-printer__page, .la-printer .la-printer__fx-long, .la-printer .la-printer__fx-face, .la-printer .la-printer__fx-mouth { animation: none !important; } }
`

export function PrinterIcon({ size = 24, animate, className, ...props }: PrinterIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const trayId = `la-printer-tray-${uid}`
  const slotId = `la-printer-slot-${uid}`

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
        <clipPath id={trayId}>
          <rect x="0" y="-12" width="24" height="21" />
        </clipPath>
        <clipPath id={slotId}>
          <rect x="0" y="15" width="24" height="24" />
        </clipPath>
      </defs>
      <g className="la-printer__printer">
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <g clipPath={`url(#${trayId})`}>
          <path className="la-printer__sheet" d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
        </g>
      </g>
      <g className="la-printer__page"><rect x="6" y="14" width="12" height="8" rx="1" /></g>
      {/* the page while it is printed: its foot stays put and the printer climbs up it */}
      <g className="la-printer__fx-long">
        <path className="la-printer__fx-ink" d="M6 19v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2" />
        <g className="la-printer__printer">
          <path className="la-printer__fx-ink" d="M6 15a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1" />
          <g clipPath={`url(#${slotId})`}>
            <g className="la-printer__counter">
              <path className="la-printer__fx-ink" d="M6 9v12M18 9v12" />
              <g className="la-printer__fx-face">
                <path className="la-printer__fx-ink" strokeWidth={2.5} d="M9.8 13.7v.01M14.2 13.7v.01" />
                <path className="la-printer__fx-mouth" pathLength={1} d="M9 16.9a3.2 3.2 0 0 0 6 0" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PrinterIcon
