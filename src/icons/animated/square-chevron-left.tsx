import type { SVGProps } from 'react'

export interface SquareChevronLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Go left: the chevron is drawn back, then dashes left the way it points and stops dead just short of the wall, and its
// momentum shoves the whole button left with it; they hang there a beat and ease home together.
// The chevron rides inside the button's group, so the ~1.5u gap to the wall is kept while both are shoved.
const css = `
.la-square-chevron-left .la-square-chevron-left__v { transform-box: view-box; transform-origin: 10px 12px; }
.la-square-chevron-left:hover .la-square-chevron-left__box, .la-square-chevron-left.la-on .la-square-chevron-left__box { animation: la-square-chevron-left-shove .95s both; }
.la-square-chevron-left:hover .la-square-chevron-left__v, .la-square-chevron-left.la-on .la-square-chevron-left__v { animation: la-square-chevron-left-dash .95s both; }
@keyframes la-square-chevron-left-dash {
  0% { transform: none; animation-timing-function: ease-in-out; }
  25% { transform: translateX(2.6px) scale(0.94, 1.03); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translateX(-3px) scale(1.1, 0.96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 53% { transform: translateX(-3.5px) scale(0.94, 1.03); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevron-left-shove {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 53% { transform: translateX(-2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chevron-left .la-square-chevron-left__box, .la-square-chevron-left .la-square-chevron-left__v { animation: none !important; } }
`

export function SquareChevronLeftIcon({ size = 24, animate, className, ...props }: SquareChevronLeftIconProps) {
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
      className={`la-square-chevron-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-chevron-left__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-chevron-left__v" d="m14 16-4-4 4-4" />
      </g>
    </svg>
  )
}

export default SquareChevronLeftIcon
