import type { SVGProps } from 'react'

export interface ContrastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Inverted: the half disc is turned over to the other side like a dial. It is wound back, swung round half a turn
// so it stops facing left, held there, wound back again and swung on round the rest of the turn to face right, where
// it started. It turns about the ring's centre, and a whole turn is the identical picture, so it ends on none.
const css = `
.la-contrast__half { transform-box: view-box; transform-origin: 12px 12px; }
.la-contrast:hover .la-contrast__half, .la-contrast.la-on .la-contrast__half { animation: la-contrast-turn 1.25s both; }
@keyframes la-contrast-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  10% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  34%, 50% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  58% { transform: rotate(158deg); animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  86% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  86.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-contrast .la-contrast__half { animation: none !important; } }
`

export function ContrastIcon({ size = 24, animate, className, ...props }: ContrastIconProps) {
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
      className={`la-contrast${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-contrast__half" d="M12 18a6 6 0 0 0 0-12z" />
    </svg>
  )
}

export default ContrastIcon
