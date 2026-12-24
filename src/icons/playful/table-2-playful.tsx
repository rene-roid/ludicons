import type { SVGProps } from 'react'

export interface Table2PlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Battleships: a marker hunts along the column heads and stops, another one down the row heads and stops; both fire
// into the table, and where the column and the row meet: a hit! The table is knocked by the blast, and the markers
// go out.
const css = `
.la-table-2-playful .la-table-2-playful__fx-col, .la-table-2-playful .la-table-2-playful__fx-row, .la-table-2-playful .la-table-2-playful__fx-shot-col, .la-table-2-playful .la-table-2-playful__fx-shot-row, .la-table-2-playful .la-table-2-playful__fx-hit { opacity: 0; }
.la-table-2-playful .la-table-2-playful__fx-shot-col { transform-box: view-box; transform-origin: 15px 9px; }
.la-table-2-playful .la-table-2-playful__fx-shot-row { transform-box: view-box; transform-origin: 9px 15px; }
.la-table-2-playful .la-table-2-playful__fx-hit { transform-box: view-box; transform-origin: 15px 15px; }
.la-table-2-playful:hover .la-table-2-playful__fx-col, .la-table-2-playful.la-on .la-table-2-playful__fx-col { animation: la-table-2-playful-col 1.15s both; }
.la-table-2-playful:hover .la-table-2-playful__fx-row, .la-table-2-playful.la-on .la-table-2-playful__fx-row { animation: la-table-2-playful-row 1.15s both; }
.la-table-2-playful:hover .la-table-2-playful__fx-shot-col, .la-table-2-playful.la-on .la-table-2-playful__fx-shot-col { animation: la-table-2-playful-shot-col 1.15s both; }
.la-table-2-playful:hover .la-table-2-playful__fx-shot-row, .la-table-2-playful.la-on .la-table-2-playful__fx-shot-row { animation: la-table-2-playful-shot-row 1.15s both; }
.la-table-2-playful:hover .la-table-2-playful__fx-hit, .la-table-2-playful.la-on .la-table-2-playful__fx-hit { animation: la-table-2-playful-hit 1.15s both; }
.la-table-2-playful:hover .la-table-2-playful__all, .la-table-2-playful.la-on .la-table-2-playful__all { animation: la-table-2-playful-all 1.15s both; }
@keyframes la-table-2-playful-col {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.78% { opacity: 1; transform: translateX(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48%, 74.78% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.87%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-2-playful-row {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.3% { opacity: 1; transform: translateY(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { opacity: 1; transform: translateY(3.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.17%, 79.13% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.22%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-2-playful-shot-col {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  35.65% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.22%, 48.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  57.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-2-playful-shot-row {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  35.65% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.22%, 48.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.39% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  57.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-2-playful-hit {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  45.22% { opacity: 1; transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.91%, 73.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.48% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  83.57%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-2-playful-all {
  0% { transform: none; animation-timing-function: steps(1, end); }
  46.09% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  50% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  53.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-table-2-playful .la-table-2-playful__fx-col, .la-table-2-playful .la-table-2-playful__fx-row, .la-table-2-playful .la-table-2-playful__fx-shot-col, .la-table-2-playful .la-table-2-playful__fx-shot-row, .la-table-2-playful .la-table-2-playful__fx-hit, .la-table-2-playful .la-table-2-playful__all { animation: none !important; } }
`

export function Table2PlayfulIcon({ size = 24, animate, className, ...props }: Table2PlayfulIconProps) {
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
      className={`la-table-2-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-table-2-playful__all">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 3v18" />
        <path className="la-table-2-playful__fx-col" fill="currentColor" stroke="none" d="M13 3.7h4v4.6H13z" />
        <path className="la-table-2-playful__fx-row" fill="currentColor" stroke="none" d="M3.7 13h4.6v4H3.7z" />
        <path className="la-table-2-playful__fx-shot-col" fill="currentColor" stroke="none" d="M13 9h4v6H13z" />
        <path className="la-table-2-playful__fx-shot-row" fill="currentColor" stroke="none" d="M9 13h6v4H9z" />
        <path className="la-table-2-playful__fx-hit" fill="currentColor" stroke="none" d="M15 10.3L15.96 12.69L18.32 11.68L17.31 14.04L19.7 15L17.31 15.96L18.32 18.32L15.96 17.31L15 19.7L14.04 17.31L11.68 18.32L12.69 15.96L10.3 15L12.69 14.04L11.68 11.68L14.04 12.69z" />
      </g>
    </svg>
  )
}

export default Table2PlayfulIcon
