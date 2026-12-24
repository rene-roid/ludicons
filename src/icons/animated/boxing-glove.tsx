import type { SVGProps } from 'react'

export interface BoxingGloveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A jab: the glove is drawn back, small and cocked, and thrown straight at you; short lines burst off its corners
// where it lands, and it comes back to guard as they fly off.
const css = `
.la-boxing-glove .la-boxing-glove__fx-tick { opacity: 0; }
.la-boxing-glove .la-boxing-glove__glove { transform-box: view-box; transform-origin: 12px 12px; }
.la-boxing-glove:hover .la-boxing-glove__glove, .la-boxing-glove.la-on .la-boxing-glove__glove { animation: la-boxing-glove-glove 1s both; }
.la-boxing-glove:hover .la-boxing-glove__fx-tick, .la-boxing-glove.la-on .la-boxing-glove__fx-tick { animation: la-boxing-glove-tick 1s both; }
@keyframes la-boxing-glove-glove {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  22%, 26% { transform: translate(-1px, 1.5px) rotate(-14deg) scale(.6); stroke-width: 3px; animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  37%, 56% { transform: scale(.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  90%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-boxing-glove-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  34.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  65.5%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-boxing-glove .la-boxing-glove__glove, .la-boxing-glove .la-boxing-glove__fx-tick { animation: none !important; } }
`

export function BoxingGloveIcon({ size = 24, animate, className, ...props }: BoxingGloveIconProps) {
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
      className={`la-boxing-glove${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-boxing-glove__glove">
        <path d="M12 17h3" />
        <path d="M5 7a2 2 0 0 0-2 2v2.5a5.5 5.5 0 0 0 4.1 5.32c.501.132.9.554.9 1.072V20a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2a1 1 0 0 1 .293-.707C20.293 16.293 21 14 21 12V7a5 5 0 0 0-5-5h-4a5 5 0 0 0-5 5z" />
        <path d="M7 7v4" />
      </g>
      <path className="la-boxing-glove__fx-tick" pathLength={1} d="M20.8 2.5l1.7-1.4M21.9 5.6l1.1-.4" />
      <path className="la-boxing-glove__fx-tick" pathLength={1} d="M5.9 3 4.4 1.3M3.4 6.1 1.4 5" />
      <path className="la-boxing-glove__fx-tick" pathLength={1} d="M20.4 20.6l1.7 1.5M21.4 17.4l1.6.7" />
      <path className="la-boxing-glove__fx-tick" pathLength={1} d="M6.2 20.4 4.4 22.2M5 17.7l-2.2.9" />
    </svg>
  )
}

export default BoxingGloveIcon
