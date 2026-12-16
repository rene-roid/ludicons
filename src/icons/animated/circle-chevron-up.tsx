import type { SVGProps } from 'react'

export interface CircleChevronUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Toggled (shared by circle-chevron-down and -up), like an accordion button: the panel folds shut: the chevron winds back a little the other way, swings
// half a turn about the ring's centre to point down (so the button becomes circle-chevron-down), holds while the
// panel is open, and swings back. The ring is the button and holds still.
// The chevron's box is centred on (12, 12), so the half turn lands exactly in its own place.
const css = `
.la-circle-chevron-up .la-circle-chevron-up__v { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-chevron-up:hover .la-circle-chevron-up__v, .la-circle-chevron-up.la-on .la-circle-chevron-up__v { animation: la-circle-chevron-up-toggle 1s both; }
@keyframes la-circle-chevron-up-toggle {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevron-up .la-circle-chevron-up__v { animation: none !important; } }
`

export function CircleChevronUpIcon({ size = 24, animate, className, ...props }: CircleChevronUpIconProps) {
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
      className={`la-circle-chevron-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-chevron-up__v" d="m8 14 4-4 4 4" />
    </svg>
  )
}

export default CircleChevronUpIcon
