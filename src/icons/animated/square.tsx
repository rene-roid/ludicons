import type { SVGProps } from 'react'

export interface SquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn with the shape tool: the square closes up to a small one at its top left corner, and is dragged out to full size from the bottom right.
// The stroke gets thicker as the square gets smaller, so its line stays the same width.
const css = `
.la-square .la-square__box { transform-box: view-box; transform-origin: 3px 3px; }
.la-square:hover .la-square__box, .la-square.la-on .la-square__box { animation: la-square-box 0.85s both; }
@keyframes la-square-box {
  0% { transform: scale(1); stroke-width: 2; animation-timing-function: linear; }
  4.5% { transform: scale(0.995); stroke-width: 2.009; animation-timing-function: linear; }
  9% { transform: scale(0.963); stroke-width: 2.078; animation-timing-function: linear; }
  13.5% { transform: scale(0.873); stroke-width: 2.29; animation-timing-function: linear; }
  18% { transform: scale(0.7); stroke-width: 2.857; animation-timing-function: linear; }
  22.5% { transform: scale(0.527); stroke-width: 3.798; animation-timing-function: linear; }
  27% { transform: scale(0.438); stroke-width: 4.571; animation-timing-function: linear; }
  31.5% { transform: scale(0.405); stroke-width: 4.942; animation-timing-function: linear; }
  36% { transform: scale(0.4); stroke-width: 5; animation-timing-function: linear; }
  46% { transform: scale(0.4); stroke-width: 5; animation-timing-function: linear; }
  51.75% { transform: scale(0.405); stroke-width: 4.942; animation-timing-function: linear; }
  57.5% { transform: scale(0.438); stroke-width: 4.571; animation-timing-function: linear; }
  63.25% { transform: scale(0.527); stroke-width: 3.798; animation-timing-function: linear; }
  69% { transform: scale(0.7); stroke-width: 2.857; animation-timing-function: linear; }
  74.75% { transform: scale(0.873); stroke-width: 2.29; animation-timing-function: linear; }
  80.5% { transform: scale(0.963); stroke-width: 2.078; animation-timing-function: linear; }
  86.25% { transform: scale(0.995); stroke-width: 2.009; animation-timing-function: linear; }
  92% { transform: scale(1); stroke-width: 2; animation-timing-function: linear; }
  100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-square .la-square__box { animation: none !important; } }
`

export function SquareIcon({ size = 24, animate, className, ...props }: SquareIconProps) {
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
      className={`la-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-square__box" width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareIcon
