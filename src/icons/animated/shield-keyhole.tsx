import type { SVGProps } from 'react'

export interface ShieldKeyholeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A vault: the keyhole turns a quarter with the key and the bolts shoot out of both sides of the shield, then it turns
// back and they slide home.
const css = `
.la-shield-keyhole { overflow: visible; }
.la-shield-keyhole .la-shield-keyhole__fx-bolt { opacity: 0; }
.la-shield-keyhole .la-shield-keyhole__lock { transform-box: view-box; transform-origin: 12px 11px; }
.la-shield-keyhole:hover .la-shield-keyhole__lock, .la-shield-keyhole.la-on .la-shield-keyhole__lock { animation: la-shield-keyhole-lock 1.1s both; }
.la-shield-keyhole:hover .la-shield-keyhole__fx-bolt, .la-shield-keyhole.la-on .la-shield-keyhole__fx-bolt { animation: la-shield-keyhole-fx-bolt 1.1s both; }
@keyframes la-shield-keyhole-lock {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  28%, 62% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-keyhole-fx-bolt {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 66% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .97; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-keyhole .la-shield-keyhole__lock, .la-shield-keyhole .la-shield-keyhole__fx-bolt { animation: none !important; } }
`

export function ShieldKeyholeIcon({ size = 24, animate, className, ...props }: ShieldKeyholeIconProps) {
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
      className={`la-shield-keyhole${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shield-keyhole__fx-bolt" d="M4 8.5H-.5" pathLength={1} />
      <path className="la-shield-keyhole__fx-bolt" d="M4 13.5H-.5" pathLength={1} />
      <path className="la-shield-keyhole__fx-bolt" d="M20 8.5h4.5" pathLength={1} />
      <path className="la-shield-keyhole__fx-bolt" d="M20 13.5h4.5" pathLength={1} />
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g className="la-shield-keyhole__lock">
        <path d="M12 13v3" />
        <circle cx="12" cy="11" r="2" />
      </g>
    </svg>
  )
}

export default ShieldKeyholeIcon
