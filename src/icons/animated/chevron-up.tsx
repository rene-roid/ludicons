import type { SVGProps } from 'react'

export interface ChevronUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The section folds shut: the chevron winds back a little the other way, then swings round half a turn to point down while
// the panel is closed, holds, and swings back up as it opens again (chevron-down's toggle, the other way up).
// The chevron's box is centred on (12, 12), so the half turn lands exactly in its own place, pointing down.
const css = `
.la-chevron-up .la-chevron-up__v { transform-box: view-box; transform-origin: 12px 12px; }
.la-chevron-up:hover .la-chevron-up__v, .la-chevron-up.la-on .la-chevron-up__v { animation: la-chevron-up-toggle 1s both; }
@keyframes la-chevron-up-toggle {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 58% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-up .la-chevron-up__v { animation: none !important; } }
`

export function ChevronUpIcon({ size = 24, animate, className, ...props }: ChevronUpIconProps) {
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
      className={`la-chevron-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-up__v" d="m18 15-6-6-6 6" />
    </svg>
  )
}

export default ChevronUpIcon
