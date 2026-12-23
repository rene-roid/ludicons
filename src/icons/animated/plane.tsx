import type { SVGProps } from 'react'

export interface PlaneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Holding pattern: the plane eases back, then banks into a full left-hand turn, flying a complete circle around
// a point off its left wing and rolling out on its original heading.
const css = `
.la-plane { overflow: visible; }
.la-plane__fly { transform-box: view-box; transform-origin: 8px 8px; }
.la-plane:hover .la-plane__fly, .la-plane.la-on .la-plane__fly { animation: la-plane-fly 1.2s both; }
@keyframes la-plane-fly {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  96% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-plane .la-plane__fly { animation: none !important; } }
`

export function PlaneIcon({ size = 24, animate, className, ...props }: PlaneIconProps) {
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
      className={`la-plane${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-plane__fly" d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />
    </svg>
  )
}

export default PlaneIcon
