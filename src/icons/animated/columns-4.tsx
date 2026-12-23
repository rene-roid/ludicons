import type { SVGProps } from 'react'

export interface Columns4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Interlocking teeth: the outer dividers are drawn up into the top edge and the middle one down into the bottom edge
// until only their tips show, then the outer pair drops and hits the floor and the middle one shoots up between them
// and hits the ceiling, each blow knocking the frame its own way.
const css = `
.la-columns-4:hover .la-columns-4__body, .la-columns-4.la-on .la-columns-4__body { animation: la-columns-4-jolt 1.05s both; }
.la-columns-4:hover .la-columns-4__outer, .la-columns-4.la-on .la-columns-4__outer { animation: la-columns-4-drop 1.05s both; }
.la-columns-4:hover .la-columns-4__middle, .la-columns-4.la-on .la-columns-4__middle { animation: la-columns-4-rise 1.05s both; }
@keyframes la-columns-4-jolt {
  0%, 47.9% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(2px); animation-timing-function: steps(1, end); }
  53% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  57%, 67.9% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(-2px); animation-timing-function: steps(1, end); }
  73% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  77%, 100% { transform: none; }
}
@keyframes la-columns-4-drop {
  0% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 36% { stroke-dasharray: 18.1 60; stroke-dashoffset: 15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@keyframes la-columns-4-rise {
  0%, 4% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  30%, 56% { stroke-dasharray: 18.1 60; stroke-dashoffset: -15; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 100% { stroke-dasharray: 18.1 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-4 .la-columns-4__body, .la-columns-4 .la-columns-4__outer, .la-columns-4 .la-columns-4__middle { animation: none !important; } }
`

export function Columns4Icon({ size = 24, animate, className, ...props }: Columns4IconProps) {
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
      className={`la-columns-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-columns-4__body">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-columns-4__outer" d="M7.5 3v18" />
        <path className="la-columns-4__middle" d="M12 3v18" />
        <path className="la-columns-4__outer" d="M16.5 3v18" />
      </g>
    </svg>
  )
}

export default Columns4Icon
