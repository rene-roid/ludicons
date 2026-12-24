import { type SVGProps, useId } from 'react'

export interface HourglassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned over: sand settles in the bottom, the glass is turned once, unhurried, and the sand runs down through the
// neck and piles up underneath until the last of it has gone.
const css = `
.la-hourglass { overflow: visible; }
.la-hourglass .la-hourglass__glass { transform-box: view-box; transform-origin: 12px 12px; }
.la-hourglass .la-hourglass__fx-pile { opacity: 0; }
.la-hourglass .la-hourglass__fx-top { opacity: 0; }
.la-hourglass .la-hourglass__fx-stream { opacity: 0; }
.la-hourglass:hover .la-hourglass__glass, .la-hourglass.la-on .la-hourglass__glass { animation: la-hourglass-glass 1.1s both; }
.la-hourglass:hover .la-hourglass__fx-pile, .la-hourglass.la-on .la-hourglass__fx-pile { animation: la-hourglass-pile 1.1s both; }
.la-hourglass:hover .la-hourglass__fx-top, .la-hourglass.la-on .la-hourglass__fx-top { animation: la-hourglass-top 1.1s both; }
.la-hourglass:hover .la-hourglass__fx-stream, .la-hourglass.la-on .la-hourglass__fx-stream { animation: la-hourglass-stream 1.1s both; }
@keyframes la-hourglass-glass {
  0%, 15.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  45.45% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  45.55%, 100% { transform: none; }
}
@keyframes la-hourglass-pile {
  0% { transform: translateY(9px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.45%, 45.45% { transform: translateY(-6px); opacity: 1; animation-timing-function: steps(1, end); }
  45.55%, 49.09% { transform: translateY(9px); opacity: 1; animation-timing-function: linear; }
  74.55%, 77.27% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: translateY(9px); opacity: 1; }
}
@keyframes la-hourglass-top {
  0% { transform: translateY(-11px); opacity: 1; animation-timing-function: steps(1, end); }
  45.45%, 46.36% { transform: none; opacity: 1; animation-timing-function: linear; }
  73.64%, 100% { transform: translateY(9.5px); opacity: 1; }
}
@keyframes la-hourglass-stream {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.06; opacity: 1; animation-timing-function: steps(1, end); }
  45.45% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.06; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  50.91%, 71.82% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  77.27%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hourglass .la-hourglass__glass, .la-hourglass .la-hourglass__fx-pile, .la-hourglass .la-hourglass__fx-top, .la-hourglass .la-hourglass__fx-stream { animation: none !important; } }
`

export function HourglassIcon({ size = 24, animate, className, ...props }: HourglassIconProps) {
  const id = `la-hourglass-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-hourglass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-upper`}><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2z" /></clipPath>
        <clipPath id={`${id}-lower`}><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22z" /></clipPath>
      </defs>
      <g className="la-hourglass__glass">
        <g clipPath={`url(#${id}-upper)`}>
          <path className="la-hourglass__fx-top" fill="currentColor" stroke="none" d="M6 2h12v11H6z" />
        </g>
        <g clipPath={`url(#${id}-lower)`}>
          <path className="la-hourglass__fx-pile" fill="currentColor" stroke="none" d="M5 31V18.5Q9 14.5 12 13.5q3 1 7 5V31z" />
        </g>
        <path className="la-hourglass__fx-stream" pathLength={1} strokeWidth={1.6} strokeLinecap="butt" d="M12 11v10" />
        <path d="M5 22h14" />
        <path d="M5 2h14" />
        <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
        <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
      </g>
    </svg>
  )
}

export default HourglassIcon
