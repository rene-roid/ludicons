import type { SVGProps } from 'react'

export interface PilcrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Letterpress: the mark is lifted and struck down onto the page, where it prints with its bowl inked solid; then
// the ink drains back out to the outline as it rises to rest.
const css = `
.la-pilcrow__fx-ink { opacity: 0; }
.la-pilcrow__fx-ink, .la-pilcrow__mark { transform-box: view-box; transform-origin: 13px 8.5px; }
.la-pilcrow:hover .la-pilcrow__mark, .la-pilcrow.la-on .la-pilcrow__mark { animation: la-pilcrow-strike 1s both; }
.la-pilcrow:hover .la-pilcrow__fx-ink, .la-pilcrow.la-on .la-pilcrow__fx-ink { animation: la-pilcrow-ink 1s both; }
@keyframes la-pilcrow-strike {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 26% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 62% { transform: translateY(2px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-pilcrow-ink {
  0%, 34.5% { opacity: 0; transform: none; animation-timing-function: linear; }
  34.51%, 62% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  82% { opacity: 1; transform: scale(0, 1); animation-timing-function: linear; }
  82.01%, 100% { opacity: 0; transform: scale(0, 1); }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow .la-pilcrow__mark, .la-pilcrow .la-pilcrow__fx-ink { animation: none !important; } }
`

export function PilcrowIcon({ size = 24, animate, className, ...props }: PilcrowIconProps) {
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
      className={`la-pilcrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pilcrow__mark">
        <path className="la-pilcrow__fx-ink" d="M13 4H9.5a4.5 4.5 0 0 0 0 9H13Z" fill="currentColor" stroke="none" />
        <path d="M13 4v16" />
        <path d="M17 4v16" />
        <path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13" />
      </g>
    </svg>
  )
}

export default PilcrowIcon
