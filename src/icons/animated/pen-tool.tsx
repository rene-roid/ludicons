import type { SVGProps } from 'react'

export interface PenToolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawing a real vector curve: the nib clicks down one anchor point, pulls a straight line out to a second one, then takes
// the line by its middle and draws it up into a perfect arch; the curve runs off and the pen swings back to its place.
const css = `
.la-pen-tool .la-pen-tool__pen { transform-box: view-box; transform-origin: 2px 2px; }
.la-pen-tool .la-pen-tool__fx-curve { opacity: 0; }
.la-pen-tool .la-pen-tool__fx-a, .la-pen-tool .la-pen-tool__fx-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-pen-tool:hover .la-pen-tool__pen, .la-pen-tool.la-on .la-pen-tool__pen { animation: la-pen-tool-pen 1.2s both; }
.la-pen-tool:hover .la-pen-tool__fx-a, .la-pen-tool.la-on .la-pen-tool__fx-a { animation: la-pen-tool-a 1.2s both; }
.la-pen-tool:hover .la-pen-tool__fx-b, .la-pen-tool.la-on .la-pen-tool__fx-b { animation: la-pen-tool-b 1.2s both; }
.la-pen-tool:hover .la-pen-tool__fx-curve, .la-pen-tool.la-on .la-pen-tool__fx-curve { animation: la-pen-tool-curve 1.2s both; }
@keyframes la-pen-tool-pen {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12.5% { transform: translate(1.4px, 7.4px) rotate(22deg) scale(0.5); stroke-width: 4px; animation-timing-function: steps(1, end); }
  15.8% { transform: translate(1.4px, 7.4px) rotate(22deg) scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.3% { transform: translate(18.6px, 7.4px) rotate(68deg) scale(0.5); stroke-width: 4px; animation-timing-function: steps(1, end); }
  32.1% { transform: translate(18.6px, 7.4px) rotate(68deg) scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: translate(10px, 8.8px) rotate(45deg) scale(0.5); stroke-width: 4px; animation-timing-function: steps(1, end); }
  43.3% { transform: translate(10px, 8.8px) rotate(45deg) scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.3% { transform: translate(10px, 2.6px) rotate(45deg) scale(0.5); stroke-width: 4px; animation-timing-function: steps(1, end); }
  70% { transform: translate(10px, 2.6px) rotate(45deg) scale(0.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.5% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pen-tool-a {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  80.4% { opacity: 0; transform: scale(.4); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-pen-tool-b {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  80.4% { opacity: 0; transform: scale(.4); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-pen-tool-curve {
  0% { opacity: 0; d: path("M3.4 9.4C3.4 9.4 20.6 9.4 20.6 9.4"); stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.8% { opacity: 1; d: path("M3.4 9.4C3.4 9.4 20.6 9.4 20.6 9.4"); stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.3% { opacity: 1; d: path("M3.4 9.4C3.4 9.4 20.6 9.4 20.6 9.4"); stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  43.3% { opacity: 1; d: path("M3.4 9.4C3.4 9.4 20.6 9.4 20.6 9.4"); stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.3% { opacity: 1; d: path("M3.4 9.4C3.4 1.13 20.6 1.13 20.6 9.4"); stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; d: path("M3.4 9.4C3.4 1.13 20.6 1.13 20.6 9.4"); stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; d: path("M3.4 9.4C3.4 1.13 20.6 1.13 20.6 9.4"); stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  80.4% { opacity: 0; d: path("M3.4 9.4C3.4 1.13 20.6 1.13 20.6 9.4"); stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
  100% { opacity: 0; d: path("M3.4 9.4C3.4 1.13 20.6 1.13 20.6 9.4"); stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-pen-tool .la-pen-tool__pen, .la-pen-tool .la-pen-tool__fx-a, .la-pen-tool .la-pen-tool__fx-b, .la-pen-tool .la-pen-tool__fx-curve { animation: none !important; } }
`

export function PenToolIcon({ size = 24, animate, className, ...props }: PenToolIconProps) {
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
      className={`la-pen-tool${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pen-tool__fx-curve" pathLength={1} d="M3.4 9.4C3.4 9.4 20.6 9.4 20.6 9.4" />
      <rect className="la-pen-tool__fx-a" x="2.2" y="8.2" width="2.4" height="2.4" fill="currentColor" />
      <rect className="la-pen-tool__fx-b" x="19.4" y="8.2" width="2.4" height="2.4" fill="currentColor" />
      <g className="la-pen-tool__pen">
        <path d="m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18" />
        <path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z" />
        <path d="m3 3 6.586 6.586" />
        <circle cx="11" cy="11" r="2" />
      </g>
    </svg>
  )
}

export default PenToolIcon
