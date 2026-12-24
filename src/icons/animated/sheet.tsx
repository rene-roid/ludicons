import { type SVGProps, useId } from 'react'

export interface SheetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// From sheet to chart: a cell is picked and the selection dragged out over all six; with a snap the cells drop and
// shoot up again as three rising bars, a chart under its title. It stands a moment, the bars sink away and the grid
// is ruled again.
const css = `
.la-sheet .la-sheet__fx-a, .la-sheet .la-sheet__fx-b, .la-sheet .la-sheet__fx-c, .la-sheet .la-sheet__fx-bar-1, .la-sheet .la-sheet__fx-bar-2, .la-sheet .la-sheet__fx-bar-3, .la-sheet .la-sheet__fx-ma, .la-sheet .la-sheet__fx-mb, .la-sheet .la-sheet__fx-mc { opacity: 0; }
.la-sheet .la-sheet__fx-bar-1 { transform-box: view-box; transform-origin: 6.5px 20.5px; }
.la-sheet .la-sheet__fx-bar-2 { transform-box: view-box; transform-origin: 12px 20.5px; }
.la-sheet .la-sheet__fx-bar-3 { transform-box: view-box; transform-origin: 17.5px 20.5px; }
.la-sheet:hover .la-sheet__fx-a, .la-sheet.la-on .la-sheet__fx-a { animation: la-sheet-a 1.2s both; }
.la-sheet:hover .la-sheet__fx-b, .la-sheet.la-on .la-sheet__fx-b { animation: la-sheet-b 1.2s both; }
.la-sheet:hover .la-sheet__fx-c, .la-sheet.la-on .la-sheet__fx-c { animation: la-sheet-c 1.2s both; }
.la-sheet:hover .la-sheet__fx-ma, .la-sheet.la-on .la-sheet__fx-ma { animation: la-sheet-ma 1.2s both; }
.la-sheet:hover .la-sheet__fx-mb, .la-sheet.la-on .la-sheet__fx-mb { animation: la-sheet-mb 1.2s both; }
.la-sheet:hover .la-sheet__fx-mc, .la-sheet.la-on .la-sheet__fx-mc { animation: la-sheet-mc 1.2s both; }
.la-sheet:hover .la-sheet__fx-bar-1, .la-sheet.la-on .la-sheet__fx-bar-1 { animation: la-sheet-bar-1 1.2s both; }
.la-sheet:hover .la-sheet__fx-bar-2, .la-sheet.la-on .la-sheet__fx-bar-2 { animation: la-sheet-bar-2 1.2s both; }
.la-sheet:hover .la-sheet__fx-bar-3, .la-sheet.la-on .la-sheet__fx-bar-3 { animation: la-sheet-bar-3 1.2s both; }
.la-sheet:hover .la-sheet__down, .la-sheet.la-on .la-sheet__down { animation: la-sheet-down 1.2s both; }
.la-sheet:hover .la-sheet__across, .la-sheet.la-on .la-sheet__across { animation: la-sheet-across 1.2s both; }
@keyframes la-sheet-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  31.67%, 100% { opacity: 0; }
}
@keyframes la-sheet-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  31.67%, 100% { opacity: 0; }
}
@keyframes la-sheet-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; animation-timing-function: steps(1, end); }
  31.67%, 100% { opacity: 0; }
}
@keyframes la-sheet-ma {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  85.83%, 100% { opacity: 0; }
}
@keyframes la-sheet-mb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.83% { opacity: 1; animation-timing-function: steps(1, end); }
  85.83%, 100% { opacity: 0; }
}
@keyframes la-sheet-mc {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; animation-timing-function: steps(1, end); }
  85.83%, 100% { opacity: 0; }
}
@keyframes la-sheet-bar-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; transform: scaleY(1.09); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5%, 39.17% { opacity: 1; transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67%, 71.67% { opacity: 1; transform: scaleY(0.356); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.83% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  80.92%, 100% { opacity: 0; transform: none; }
}
@keyframes la-sheet-bar-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; transform: scaleY(1.09); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5%, 44.17% { opacity: 1; transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67%, 74.17% { opacity: 1; transform: scaleY(0.644); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  83.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-sheet-bar-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; transform: scaleY(1.09); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5%, 49.17% { opacity: 1; transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67%, 76.67% { opacity: 1; transform: scaleY(0.956); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.83% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  85.92%, 100% { opacity: 0; transform: none; }
}
@keyframes la-sheet-down {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  85.83% { stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.67%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-sheet-across {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  87.5% { stroke-dasharray: 0.02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  99.17%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sheet .la-sheet__fx-a, .la-sheet .la-sheet__fx-b, .la-sheet .la-sheet__fx-c, .la-sheet .la-sheet__fx-ma, .la-sheet .la-sheet__fx-mb, .la-sheet .la-sheet__fx-mc, .la-sheet .la-sheet__fx-bar-1, .la-sheet .la-sheet__fx-bar-2, .la-sheet .la-sheet__fx-bar-3, .la-sheet .la-sheet__down, .la-sheet .la-sheet__across { animation: none !important; } }
`

export function SheetIcon({ size = 24, animate, className, ...props }: SheetIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pickedId = `la-sheet-picked-${uid}`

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
      className={`la-sheet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={pickedId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-sheet__fx-ma" fill="#000" stroke="none" d="M4 10h4v4H4z" />
          <path className="la-sheet__fx-mb" fill="#000" stroke="none" d="M4 10h10v10H4z" />
          <path className="la-sheet__fx-mc" fill="#000" stroke="none" d="M4 10h16v10H4z" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <line x1="3" x2="21" y1="9" y2="9" />
      <g mask={`url(#${pickedId})`}>
        <line className="la-sheet__across" pathLength={1} x1="3" x2="21" y1="15" y2="15" />
        <line className="la-sheet__down" pathLength={1} x1="9" x2="9" y1="9" y2="21" />
        <line className="la-sheet__down" pathLength={1} x1="15" x2="15" y1="9" y2="21" />
      </g>
      <path className="la-sheet__fx-a" fill="currentColor" stroke="none" d="M3.7 9.7h4.3v4.3H3.7z" />
      <path className="la-sheet__fx-b" fill="currentColor" stroke="none" d="M10 9.7h4v4.3H10zM3.7 16h4.3v4.3H3.7zM10 16h4v4.3H10z" />
      <path className="la-sheet__fx-c" fill="currentColor" stroke="none" d="M16 9.7h4.3v4.3H16zM16 16h4.3v4.3H16z" />
      <path className="la-sheet__fx-bar-1" fill="currentColor" stroke="none" d="M5 11.5h3v9H5z" />
      <path className="la-sheet__fx-bar-2" fill="currentColor" stroke="none" d="M10.5 11.5h3v9H10.5z" />
      <path className="la-sheet__fx-bar-3" fill="currentColor" stroke="none" d="M16 11.5h3v9H16z" />
    </svg>
  )
}

export default SheetIcon
