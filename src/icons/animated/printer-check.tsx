import { useId, type SVGProps } from 'react'

export interface PrinterCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Printed and approved: the sheet is pulled in from the tray, the printer climbs line by line up a page of text, and
// the tick is flicked on when the page is done; then it settles back over the page.
const css = `
.la-printer-check .la-printer-check__fx-long, .la-printer-check .la-printer-check__fx-text { opacity: 0; }
.la-printer-check .la-printer-check__fx-ink, .la-printer-check .la-printer-check__fx-line { opacity: 0; }
.la-printer-check:hover .la-printer-check__fx-ink, .la-printer-check.la-on .la-printer-check__fx-ink, .la-printer-check:hover .la-printer-check__fx-line, .la-printer-check.la-on .la-printer-check__fx-line { opacity: 1; }
.la-printer-check:hover .la-printer-check__printer, .la-printer-check.la-on .la-printer-check__printer { animation: la-printer-check-printer 1.2s both; }
.la-printer-check:hover .la-printer-check__counter, .la-printer-check.la-on .la-printer-check__counter { animation: la-printer-check-counter 1.2s both; }
.la-printer-check:hover .la-printer-check__sheet, .la-printer-check.la-on .la-printer-check__sheet { animation: la-printer-check-sheet 1.2s both; }
.la-printer-check:hover .la-printer-check__page, .la-printer-check.la-on .la-printer-check__page { animation: la-printer-check-page 1.2s both; }
.la-printer-check:hover .la-printer-check__fx-long, .la-printer-check.la-on .la-printer-check__fx-long { animation: la-printer-check-fx-long 1.2s both; }
.la-printer-check:hover .la-printer-check__fx-text, .la-printer-check.la-on .la-printer-check__fx-text { animation: la-printer-check-fx-text 1.2s both; }
.la-printer-check:hover .la-printer-check__fx-line, .la-printer-check.la-on .la-printer-check__fx-line { animation: la-printer-check-fx-line 1.2s both; }
.la-printer-check:hover .la-printer-check__check, .la-printer-check.la-on .la-printer-check__check { animation: la-printer-check-check 1.2s both; }
@keyframes la-printer-check-printer {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 18% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 32% { transform: translateY(-0.333px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 46% { transform: translateY(-2.667px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57%, 76% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-check-counter {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 18% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 32% { transform: translateY(0.333px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 46% { transform: translateY(2.667px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57%, 76% { transform: translateY(5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-check-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13%, 76% { transform: translateY(8.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-check-page {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; }
}
@keyframes la-printer-check-fx-long {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-printer-check-fx-text {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-printer-check-fx-line {
  0%, 74% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  88%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; }
}
@keyframes la-printer-check-check {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  13%, 58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-printer-check .la-printer-check__printer, .la-printer-check .la-printer-check__counter, .la-printer-check .la-printer-check__sheet, .la-printer-check .la-printer-check__page, .la-printer-check .la-printer-check__fx-long, .la-printer-check .la-printer-check__fx-text, .la-printer-check .la-printer-check__fx-line, .la-printer-check .la-printer-check__check { animation: none !important; } }
`

export function PrinterCheckIcon({ size = 24, animate, className, ...props }: PrinterCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const trayId = `la-printer-check-tray-${uid}`
  const slotId = `la-printer-check-slot-${uid}`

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
      className={`la-printer-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
      <g className="la-printer-check__printer">
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2" />
        <g clipPath={`url(#${trayId})`}>
          <path className="la-printer-check__sheet" d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
        </g>
      </g>
      <g className="la-printer-check__page"><path d="M13.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5" /></g>
      {/* the page while it is printed: its foot stays put and the printer climbs up it */}
      <g className="la-printer-check__fx-long">
        <path className="la-printer-check__fx-ink" d="M13.5 22H7a1 1 0 0 1-1-1v-2" />
        <g className="la-printer-check__printer">
          <path className="la-printer-check__fx-ink" d="M6 15a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1" />
          <g clipPath={`url(#${slotId})`}>
            <g className="la-printer-check__counter">
              <path className="la-printer-check__fx-ink" d="M6 9v12M18 7v8.5" />
              <g className="la-printer-check__fx-text">
                <path className="la-printer-check__fx-ink" d="M9.8 13.5h4.4" />
                <path className="la-printer-check__fx-line" pathLength={1} d="M9.8 17.5h2.4" />
              </g>
            </g>
          </g>
        </g>
      </g>
      <path className="la-printer-check__check" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default PrinterCheckIcon
