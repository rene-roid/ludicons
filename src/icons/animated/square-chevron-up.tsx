import type { SVGProps } from 'react'

export interface SquareChevronUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Go up: the chevron is drawn back, then dashes up the way it points and stops dead just short of the wall, and its
// momentum shoves the whole button up with it; they hang there a beat and ease home together.
// The chevron rides inside the button's group, so the ~1.5u gap to the wall is kept while both are shoved.
const css = `
.la-square-chevron-up .la-square-chevron-up__v { transform-box: view-box; transform-origin: 12px 10px; }
.la-square-chevron-up:hover .la-square-chevron-up__box, .la-square-chevron-up.la-on .la-square-chevron-up__box { animation: la-square-chevron-up-shove .95s both; }
.la-square-chevron-up:hover .la-square-chevron-up__v, .la-square-chevron-up.la-on .la-square-chevron-up__v { animation: la-square-chevron-up-dash .95s both; }
@keyframes la-square-chevron-up-dash {
  0% { transform: none; animation-timing-function: ease-in-out; }
  25% { transform: translateY(2.6px) scale(1.03, 0.94); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translateY(-3px) scale(0.96, 1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 53% { transform: translateY(-3.5px) scale(1.03, 0.94); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-square-chevron-up-shove {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43%, 53% { transform: translateY(-2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-chevron-up .la-square-chevron-up__box, .la-square-chevron-up .la-square-chevron-up__v { animation: none !important; } }
`

export function SquareChevronUpIcon({ size = 24, animate, className, ...props }: SquareChevronUpIconProps) {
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
      className={`la-square-chevron-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-chevron-up__box">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-chevron-up__v" d="m8 14 4-4 4 4" />
      </g>
    </svg>
  )
}

export default SquareChevronUpIcon
