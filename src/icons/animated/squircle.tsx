import type { SVGProps } from 'react'

export interface SquircleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Between a square and a circle: it squares up until its corners are sharp, then turns over and rounds itself off into a
// full circle, and comes back to rest halfway between the two. The shape-shifter is an `__fx` rect the size of the
// squircle whose corner radius changes (6.15 matches the squircle's corners); the original comes back
// under it at the end and it fades off.
const css = `
.la-squircle .la-squircle__fx-morph { transform-box: view-box; transform-origin: 12px 12px; opacity: 0; }
.la-squircle:hover .la-squircle__shape, .la-squircle.la-on .la-squircle__shape { animation: la-squircle-swap 1.15s both; }
.la-squircle:hover .la-squircle__fx-morph, .la-squircle.la-on .la-squircle__fx-morph { animation: la-squircle-morph 1.15s both; }
@keyframes la-squircle-swap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 1; }
}
@keyframes la-squircle-morph {
  0% { opacity: 0; transform: none; rx: 6.15px; animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: none; rx: 6.15px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22%, 32% { opacity: 1; transform: none; rx: .5px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  58%, 66% { opacity: 1; transform: rotate(90deg); rx: 9px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84% { opacity: 1; transform: rotate(90deg); rx: 6.15px; animation-timing-function: linear; }
  92% { opacity: 0; transform: rotate(90deg); rx: 6.15px; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; transform: none; rx: 6.15px; }
}
@media (prefers-reduced-motion: reduce) { .la-squircle .la-squircle__shape, .la-squircle .la-squircle__fx-morph { animation: none !important; } }
`

export function SquircleIcon({ size = 24, animate, className, ...props }: SquircleIconProps) {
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
      className={`la-squircle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-squircle__shape" d="M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9" />
      <rect className="la-squircle__fx-morph" x="3" y="3" width="18" height="18" rx="6.15" />
    </svg>
  )
}

export default SquircleIcon
