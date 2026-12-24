import { type SVGProps } from 'react'

export interface NetworkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Data goes out: the top node fills up and sends its ink down the wire as a fat drop, which parts at the
// branch, runs down to both nodes below and fills them; when it has arrived it drains away.
const css = `
.la-network .la-network__top { transform-box: view-box; transform-origin: 12px 2.5px; transform: scaleY(0); }
.la-network .la-network__nodes { transform-box: view-box; transform-origin: 12px 16.5px; transform: scaleY(0); }
.la-network .la-network__fx-ink, .la-network .la-network__fx-drop { opacity: 0; }
.la-network:hover .la-network__top, .la-network.la-on .la-network__top { animation: la-network-top 1.1s both; }
.la-network:hover .la-network__fx-drop, .la-network.la-on .la-network__fx-drop { animation: la-network-drop 1.1s both; }
.la-network:hover .la-network__fx-ink, .la-network.la-on .la-network__fx-ink { animation: la-network-ink 1.1s both; }
.la-network:hover .la-network__nodes, .la-network.la-on .la-network__nodes { animation: la-network-nodes 1.1s both; }
@keyframes la-network-top {
  0% { transform: translateY(5px) scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 24% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 97% { transform: translateY(5px) scaleY(0); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@keyframes la-network-drop {
  0% { opacity: 0; stroke-dasharray: .01 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; stroke-dasharray: .01 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  56% { opacity: 1; stroke-dasharray: .01 3; stroke-dashoffset: -0.99; animation-timing-function: steps(1, end); }
  56.1%, 100% { opacity: 0; stroke-dasharray: .01 3; stroke-dashoffset: -0.99; }
}
@keyframes la-network-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; }
}
@keyframes la-network-nodes {
  0%, 53% { transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 75% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 97% { transform: translateY(5px) scaleY(0); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-network .la-network__top, .la-network .la-network__fx-drop, .la-network .la-network__fx-ink, .la-network .la-network__nodes { animation: none !important; } }
`

export function NetworkIcon({ size = 24, animate, className, ...props }: NetworkIconProps) {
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
      className={`la-network${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-network__top">
        <rect className="la-network__fx-ink" x="9.5" y="2.5" width="5" height="5" fill="currentColor" stroke="none" />
      </g>
      <g className="la-network__nodes">
        <path className="la-network__fx-ink" fill="currentColor" stroke="none" d="M2.5 16.5h5v5h-5zM16.5 16.5h5v5h-5z" />
      </g>
      <rect x="16" y="16" width="6" height="6" rx="1" />
      <rect x="2" y="16" width="6" height="6" rx="1" />
      <rect x="9" y="2" width="6" height="6" rx="1" />
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
      <path d="M12 12V8" />
      <g strokeWidth={5}>
        <path className="la-network__fx-drop" pathLength={1} d="M12 6v6H6a1 1 0 0 0-1 1v5.5" />
        <path className="la-network__fx-drop" pathLength={1} d="M12 6v6h6a1 1 0 0 1 1 1v5.5" />
      </g>
    </svg>
  )
}

export default NetworkIcon
