import type { SVGProps } from 'react'

export interface TablePropertiesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Setting the properties: the names clear away to make a drawing board with a little ring on it; the first value is
// clicked and it is bigger, the second and it is a heart, the third and it is filled in. Then the rows shoot back.
const css = `
.la-table-properties .la-table-properties__fx-v1, .la-table-properties .la-table-properties__fx-v2, .la-table-properties .la-table-properties__fx-v3, .la-table-properties .la-table-properties__fx-ring, .la-table-properties .la-table-properties__fx-heart, .la-table-properties .la-table-properties__fx-fill { opacity: 0; }
.la-table-properties .la-table-properties__fx-ring { transform-box: view-box; transform-origin: 9px 12px; }
.la-table-properties .la-table-properties__fx-heart { transform-box: view-box; transform-origin: 9px 12px; }
.la-table-properties .la-table-properties__fx-fill { transform-box: view-box; transform-origin: 9px 12px; }
.la-table-properties:hover .la-table-properties__line, .la-table-properties.la-on .la-table-properties__line { animation: la-table-properties-line 1.2s both; }
.la-table-properties:hover .la-table-properties__fx-v1, .la-table-properties.la-on .la-table-properties__fx-v1 { animation: la-table-properties-v1 1.2s both; }
.la-table-properties:hover .la-table-properties__fx-v2, .la-table-properties.la-on .la-table-properties__fx-v2 { animation: la-table-properties-v2 1.2s both; }
.la-table-properties:hover .la-table-properties__fx-v3, .la-table-properties.la-on .la-table-properties__fx-v3 { animation: la-table-properties-v3 1.2s both; }
.la-table-properties:hover .la-table-properties__fx-ring, .la-table-properties.la-on .la-table-properties__fx-ring { animation: la-table-properties-ring 1.2s both; }
.la-table-properties:hover .la-table-properties__fx-heart, .la-table-properties.la-on .la-table-properties__fx-heart { animation: la-table-properties-heart 1.2s both; }
.la-table-properties:hover .la-table-properties__fx-fill, .la-table-properties.la-on .la-table-properties__fx-fill { animation: la-table-properties-fill 1.2s both; }
@keyframes la-table-properties-line {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  10.83%, 80% { stroke-dasharray: 0.3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-table-properties-v1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; animation-timing-function: steps(1, end); }
  30.83%, 100% { opacity: 0; }
}
@keyframes la-table-properties-v2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; }
}
@keyframes la-table-properties-v3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; }
}
@keyframes la-table-properties-ring {
  0% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: scale(.15); stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83%, 22.5% { opacity: 1; transform: scale(.5); stroke-width: 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83%, 36.67% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  36.75%, 100% { opacity: 0; transform: none; stroke-width: 2; }
}
@keyframes la-table-properties-heart {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17%, 72.5% { opacity: 1; transform: scale(.94); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-properties-fill {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50.83% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.33%, 72.5% { opacity: 1; transform: scale(.94); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-table-properties .la-table-properties__line, .la-table-properties .la-table-properties__fx-v1, .la-table-properties .la-table-properties__fx-v2, .la-table-properties .la-table-properties__fx-v3, .la-table-properties .la-table-properties__fx-ring, .la-table-properties .la-table-properties__fx-heart, .la-table-properties .la-table-properties__fx-fill { animation: none !important; } }
`

export function TablePropertiesIcon({ size = 24, animate, className, ...props }: TablePropertiesIconProps) {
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
      className={`la-table-properties${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M15 3v18" />
      <path className="la-table-properties__line" pathLength={1} d="M21 9H3" />
      <path className="la-table-properties__line" pathLength={1} d="M21 15H3" />
      <path className="la-table-properties__fx-v1" fill="currentColor" stroke="none" d="M15.7 3.7h4.6v4.6H15.7z" />
      <path className="la-table-properties__fx-v2" fill="currentColor" stroke="none" d="M15.7 9.7h4.6v4.6H15.7z" />
      <path className="la-table-properties__fx-v3" fill="currentColor" stroke="none" d="M15.7 15.7h4.6v4.6H15.7z" />
      <circle className="la-table-properties__fx-ring" cx="9" cy="12" r="3" />
      <path className="la-table-properties__fx-heart" d="M11.52 12.740c.54-.53 1.08-1.160 1.08-1.980a1.98 1.98 0 0 0-1.98-1.980c-.63 0-1.080.18-1.620.72-.54-.54-.99-.72-1.620-.72a1.98 1.98 0 0 0-1.980 1.980c0 .83.54 1.460 1.080 1.980l2.520 2.520z" />
      <path className="la-table-properties__fx-fill" fill="currentColor" d="M11.52 12.740c.54-.53 1.08-1.160 1.08-1.980a1.98 1.98 0 0 0-1.98-1.980c-.63 0-1.080.18-1.620.72-.54-.54-.99-.72-1.620-.72a1.98 1.98 0 0 0-1.980 1.980c0 .83.54 1.460 1.080 1.980l2.520 2.520z" />
    </svg>
  )
}

export default TablePropertiesIcon
