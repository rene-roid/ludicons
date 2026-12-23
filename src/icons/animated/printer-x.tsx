import { useId, type SVGProps } from 'react'

export interface PrinterXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paper jam: the sheet is pulled in from the tray and the printer climbs up the page like its siblings, but the page
// buckles into a concertina and it sticks there, until the X slams down and cancels the job.
const css = `
.la-printer-x .la-printer-x__fx-long, .la-printer-x .la-printer-x__fx-flat, .la-printer-x .la-printer-x__fx-right, .la-printer-x .la-printer-x__fx-crumpled { opacity: 0; }
.la-printer-x .la-printer-x__fx-ink { opacity: 0; }
.la-printer-x:hover .la-printer-x__fx-ink, .la-printer-x.la-on .la-printer-x__fx-ink { opacity: 1; }
.la-printer-x .la-printer-x__x { transform-box: view-box; transform-origin: 19px 19px; }
.la-printer-x:hover .la-printer-x__printer, .la-printer-x.la-on .la-printer-x__printer { animation: la-printer-x-printer 1.2s both; }
.la-printer-x:hover .la-printer-x__counter, .la-printer-x.la-on .la-printer-x__counter { animation: la-printer-x-counter 1.2s both; }
.la-printer-x:hover .la-printer-x__sheet, .la-printer-x.la-on .la-printer-x__sheet { animation: la-printer-x-sheet 1.2s both; }
.la-printer-x:hover .la-printer-x__page, .la-printer-x.la-on .la-printer-x__page { animation: la-printer-x-page 1.2s both; }
.la-printer-x:hover .la-printer-x__fx-long, .la-printer-x.la-on .la-printer-x__fx-long { animation: la-printer-x-fx-long 1.2s both; }
.la-printer-x:hover .la-printer-x__fx-flat, .la-printer-x.la-on .la-printer-x__fx-flat { animation: la-printer-x-fx-flat 1.2s both; }
.la-printer-x:hover .la-printer-x__fx-right, .la-printer-x.la-on .la-printer-x__fx-right { animation: la-printer-x-fx-right 1.2s both; }
.la-printer-x:hover .la-printer-x__fx-crumpled, .la-printer-x.la-on .la-printer-x__fx-crumpled { animation: la-printer-x-fx-crumpled 1.2s both; }
.la-printer-x:hover .la-printer-x__x, .la-printer-x.la-on .la-printer-x__x { animation: la-printer-x-x 1.2s both; }
@keyframes la-printer-x-printer {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 18% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 32% { transform: translateY(-1.667px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 46% { transform: translateY(-3.333px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57%, 76% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-x-counter {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 18% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28%, 32% { transform: translateY(1.667px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  42%, 46% { transform: translateY(3.333px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  57%, 76% { transform: translateY(5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-x-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13%, 76% { transform: translateY(8.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-printer-x-page {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 1; }
}
@keyframes la-printer-x-fx-long {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; }
}
@keyframes la-printer-x-fx-flat {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  45% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-printer-x-fx-right {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; }
}
@keyframes la-printer-x-fx-crumpled {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  45% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-printer-x-x {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  56%, 60% { transform: translate(0, -.5px) rotate(-30deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-printer-x .la-printer-x__printer, .la-printer-x .la-printer-x__counter, .la-printer-x .la-printer-x__sheet, .la-printer-x .la-printer-x__page, .la-printer-x .la-printer-x__fx-long, .la-printer-x .la-printer-x__fx-flat, .la-printer-x .la-printer-x__fx-right, .la-printer-x .la-printer-x__fx-crumpled, .la-printer-x .la-printer-x__x { animation: none !important; } }
`

export function PrinterXIcon({ size = 24, animate, className, ...props }: PrinterXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const trayId = `la-printer-x-tray-${uid}`
  const slotId = `la-printer-x-slot-${uid}`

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
      className={`la-printer-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
      <g className="la-printer-x__printer">
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.5" />
        <g clipPath={`url(#${trayId})`}>
          <path className="la-printer-x__sheet" d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
        </g>
      </g>
      <g className="la-printer-x__page"><path d="M12.531 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6.377" /></g>
      {/* the page while it is printed: its foot stays put and the printer climbs up it */}
      <g className="la-printer-x__fx-long">
        <path className="la-printer-x__fx-ink" d="M12.531 22H7a1 1 0 0 1-1-1v-.3" />
        <g className="la-printer-x__printer">
          <path className="la-printer-x__fx-ink" d="M6 15a1 1 0 0 1 1-1h6.377" />
          <path className="la-printer-x__fx-right" d="M13.377 14H17a1 1 0 0 1 1 1" />
          <g clipPath={`url(#${slotId})`}>
            <g className="la-printer-x__counter">
              <path className="la-printer-x__fx-flat" d="M6 9v12" />
              <g className="la-printer-x__fx-right"><path className="la-printer-x__fx-flat" d="M18 9v4" /></g>
              <path className="la-printer-x__fx-crumpled" d="M6 21v-1.5l3-2.7-3.5-2.8 3-2.7-2.5-1.8V8M18 8v1.5l-2.5 1.8 2.5 1.7" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-printer-x__x">
        <path d="m16.5 16.5 5 5" />
        <path d="m16.5 21.5 5-5" />
      </g>
    </svg>
  )
}

export default PrinterXIcon
