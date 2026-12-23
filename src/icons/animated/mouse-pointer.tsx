import type { SVGProps } from 'react'

export interface MousePointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A click: the arrowhead slides back down its tail, swallowing it like a loaded spring, then shoots out to the corner
// and clicks, turning solid for a moment as it hits, and lets go. The tail is shortened with a dash on the same
// keyframes as the head, so the two never come apart.
const css = `
.la-mouse-pointer .la-mouse-pointer__head { transform-box: view-box; transform-origin: 21px 21px; }
.la-mouse-pointer .la-mouse-pointer__fx-solid { opacity: 0; }
.la-mouse-pointer:hover .la-mouse-pointer__head, .la-mouse-pointer.la-on .la-mouse-pointer__head { animation: la-mouse-pointer-load 0.95s both; }
.la-mouse-pointer:hover .la-mouse-pointer__tail, .la-mouse-pointer.la-on .la-mouse-pointer__tail { animation: la-mouse-pointer-swallow 0.95s both; }
.la-mouse-pointer:hover .la-mouse-pointer__fx-solid, .la-mouse-pointer.la-on .la-mouse-pointer__fx-solid { animation: la-mouse-pointer-click 0.95s steps(1, end) both; }
@keyframes la-mouse-pointer-load {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 42% { transform: translate(2px, 2px) scale(.88); animation-timing-function: cubic-bezier(.7, 0, 1, .6); }
  51%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-swallow {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.386; animation-timing-function: cubic-bezier(.7, 0, 1, .6); }
  51%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-pointer-click {
  0% { opacity: 0; }
  51% { opacity: 1; }
  71%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer .la-mouse-pointer__head, .la-mouse-pointer .la-mouse-pointer__tail, .la-mouse-pointer .la-mouse-pointer__fx-solid { animation: none !important; } }
`

export function MousePointerIcon({ size = 24, animate, className, ...props }: MousePointerIconProps) {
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
      className={`la-mouse-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-pointer__head">
        <path d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01z" />
        <path className="la-mouse-pointer__fx-solid" fill="currentColor" d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01z" />
      </g>
      <path className="la-mouse-pointer__tail" pathLength={1} d="M13.47 13.47 21 21" />
    </svg>
  )
}

export default MousePointerIcon
