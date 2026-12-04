import type { SVGProps } from 'react'

export interface AnchorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-anchor__anchor { transform-box: view-box; transform-origin: 12px 4px; }
.la-anchor:hover .la-anchor__anchor, .la-anchor.la-on .la-anchor__anchor { animation: la-anchor-sway 1.1s ease-in-out both; }
@keyframes la-anchor-sway {
  0% { transform: none; }
  20% { transform: rotate(12deg); }
  45% { transform: rotate(-9deg); }
  66% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-anchor .la-anchor__anchor { animation: none !important; } }
`

export function AnchorIcon({ size = 24, animate, className, ...props }: AnchorIconProps) {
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
      className={`la-anchor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-anchor__anchor">
        <path d="M12 6v16" />
        <path d="m19 13 2-1a9 9 0 0 1-18 0l2 1" />
        <path d="M9 11h6" />
        <circle cx="12" cy="4" r="2" />
      </g>
    </svg>
  )
}

export default AnchorIcon
