import { type SVGProps } from 'react'

export interface ToolboxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened: the two catches are flicked up one after the other, the lid lifts off the box and is held open for a beat,
// comes down again, and the catches snap shut.
const css = `
.la-toolbox { overflow: visible; }
.la-toolbox .la-toolbox__fx-lid, .la-toolbox .la-toolbox__fx-base { opacity: 0; }
.la-toolbox:hover .la-toolbox__box, .la-toolbox.la-on .la-toolbox__box { animation: la-toolbox-box 1.05s both; }
.la-toolbox:hover .la-toolbox__lid, .la-toolbox.la-on .la-toolbox__lid { animation: la-toolbox-lid 1.05s both; }
.la-toolbox:hover .la-toolbox__whole, .la-toolbox.la-on .la-toolbox__whole { animation: la-toolbox-whole 1.05s both; }
.la-toolbox:hover .la-toolbox__fx-lid, .la-toolbox.la-on .la-toolbox__fx-lid, .la-toolbox:hover .la-toolbox__fx-base, .la-toolbox.la-on .la-toolbox__fx-base { animation: la-toolbox-fx-lid 1.05s both; }
.la-toolbox:hover .la-toolbox__latch-a, .la-toolbox.la-on .la-toolbox__latch-a { animation: la-toolbox-latch-a 1.05s both; }
.la-toolbox:hover .la-toolbox__latch-b, .la-toolbox.la-on .la-toolbox__latch-b { animation: la-toolbox-latch-b 1.05s both; }
@keyframes la-toolbox-box {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  40%, 54.29% { transform: translate(0px, 1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.24%, 100% { transform: none; }
}
@keyframes la-toolbox-lid {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  40%, 54.29% { transform: translate(0px, -4.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.24%, 100% { transform: none; }
}
@keyframes la-toolbox-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  19.05% { opacity: 0; animation-timing-function: steps(1, end); }
  75.71%, 100% { opacity: 1; }
}
@keyframes la-toolbox-fx-lid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.05% { opacity: 1; animation-timing-function: steps(1, end); }
  75.71%, 100% { opacity: 0; }
}
@keyframes la-toolbox-latch-a {
  0%, 1.9% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12.38%, 75.24% { transform: translate(0px, -2.4px); stroke-dasharray: .5 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.52%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@keyframes la-toolbox-latch-b {
  0%, 8.57% { transform: none; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  19.05%, 81.9% { transform: translate(0px, -2.4px); stroke-dasharray: .5 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-toolbox .la-toolbox__box, .la-toolbox .la-toolbox__lid, .la-toolbox .la-toolbox__whole, .la-toolbox .la-toolbox__fx-lid, .la-toolbox .la-toolbox__fx-base, .la-toolbox .la-toolbox__latch-a, .la-toolbox .la-toolbox__latch-b { animation: none !important; } }
`

export function ToolboxIcon({ size = 24, animate, className, ...props }: ToolboxIconProps) {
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
      className={`la-toolbox${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-toolbox__box">
        <g className="la-toolbox__whole">
          <path d="M17 6a2 2 0 0 1 1.414.586l3 3A2 2 0 0 1 22 11v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 .586-1.414l3-3A2 2 0 0 1 7 6z" />
          <path d="M2 14h20" />
        </g>
        <path className="la-toolbox__fx-base" d="M22 14v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5z" />
        <g className="la-toolbox__lid">
          <path className="la-toolbox__fx-lid" d="M2 14v-3a2 2 0 0 1 .586-1.414l3-3A2 2 0 0 1 7 6h10a2 2 0 0 1 1.414.586l3 3A2 2 0 0 1 22 11v3z" />
          <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path className="la-toolbox__latch-b" pathLength={1} d="M16 12v4" />
          <path className="la-toolbox__latch-a" pathLength={1} d="M8 12v4" />
        </g>
      </g>
    </svg>
  )
}

export default ToolboxIcon
