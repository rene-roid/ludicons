import type { SVGProps } from 'react'

export interface SquareRadicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The square root of four: the bar is reeled back to the sign's peak, a 4 drops into the open space, and the bar shoots out over it;
// then the sign runs off along its own line, the 4 shrinks away with it, and what it comes to is left standing in the box: a big 2.
// Then the sign is written again.
const css = `
.la-square-radical .la-square-radical__fx-four { opacity: 0; transform-box: view-box; transform-origin: 16.3px 13.5px; }
.la-square-radical .la-square-radical__fx-two { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-square-radical:hover .la-square-radical__sign, .la-square-radical.la-on .la-square-radical__sign { animation: la-square-radical-sign 1.3s both; }
.la-square-radical:hover .la-square-radical__fx-four, .la-square-radical.la-on .la-square-radical__fx-four { animation: la-square-radical-four 1.3s both; }
.la-square-radical:hover .la-square-radical__fx-two, .la-square-radical.la-on .la-square-radical__fx-two { animation: la-square-radical-two 1.3s both; }
@keyframes la-square-radical-sign {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.54%, 25.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31.54%, 43.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  53.15% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  79.23% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.85%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-radical-four {
  0% { opacity: 0; transform: translateY(-6.3px) scale(.4); animation-timing-function: steps(1, end); }
  8.46% { opacity: 1; transform: translateY(-6.3px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.62% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.31%, 45.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.08% { opacity: 1; transform: translate(-3px, -1px) scale(.3); animation-timing-function: steps(1, end); }
  53.15%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-square-radical-two {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  53.15% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.54%, 73.85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.23% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  79.31%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-square-radical .la-square-radical__sign, .la-square-radical .la-square-radical__fx-four, .la-square-radical .la-square-radical__fx-two { animation: none !important; } }
`

export function SquareRadicalIcon({ size = 24, animate, className, ...props }: SquareRadicalIconProps) {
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
      className={`la-square-radical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-radical__sign" pathLength={1} d="M7 12h2l2 5 2-10h4" />
      <path className="la-square-radical__fx-four" d="M17.4 16.6v-6.1l-2.8 4.1h3.8" />
      <path className="la-square-radical__fx-two" d="M8.7 10a3.4 3.4 0 0 1 6.8.4c0 3-5.8 3.8-6.8 6.6h7" />
    </svg>
  )
}

export default SquareRadicalIcon
