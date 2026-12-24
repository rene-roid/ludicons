import { type SVGProps } from 'react'

export interface GiftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and wrapped: the bow is pulled undone, the ribbon drops off and the lid lifts clear of the box; the
// lid is set down again, the ribbon is run up round it, and the two loops of the bow are pulled out of the
// knot, bold and tight.
const css = `
.la-gift:hover .la-gift__bow, .la-gift.la-on .la-gift__bow { animation: la-gift-bow 1.05s both; }
.la-gift:hover .la-gift__ribbon, .la-gift.la-on .la-gift__ribbon { animation: la-gift-ribbon 1.05s both; }
.la-gift:hover .la-gift__tie, .la-gift.la-on .la-gift__tie { animation: la-gift-weight 1.05s both; }
.la-gift:hover .la-gift__lid, .la-gift.la-on .la-gift__lid { animation: la-gift-lid 1.05s both; }
@keyframes la-gift-bow {
  0%, 1.9% { stroke-dasharray: 1.05 9; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.24% { stroke-dasharray: 0.05 9; stroke-dashoffset: -0.48; opacity: 1; animation-timing-function: steps(1, end); }
  15.33% { stroke-dasharray: 0.05 9; stroke-dashoffset: -0.48; opacity: 0; animation-timing-function: steps(1, end); }
  60.95% { stroke-dasharray: 0.13 9; stroke-dashoffset: -0.44; opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { stroke-dasharray: 1.05 9; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-gift-ribbon {
  0%, 8.57% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; opacity: 1; animation-timing-function: steps(1, end); }
  20.1% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; opacity: 0; animation-timing-function: steps(1, end); }
  50.48% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  61.9%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-gift-weight {
  0%, 49.52% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.48%, 81.9% { stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.1%, 100% { stroke-width: 2px; }
}
@keyframes la-gift-lid {
  0%, 15.24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33%, 39.05% { transform: translate(0px, -5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51.43%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gift .la-gift__bow, .la-gift .la-gift__ribbon, .la-gift .la-gift__tie, .la-gift .la-gift__lid { animation: none !important; } }
`

export function GiftIcon({ size = 24, animate, className, ...props }: GiftIconProps) {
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
      className={`la-gift${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <g className="la-gift__tie">
        <path className="la-gift__ribbon" pathLength={1} d="M12 7v14" />
        <path className="la-gift__bow" pathLength={1} d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
      </g>
      <g className="la-gift__lid">
        <rect x="3" y="7" width="18" height="4" rx="1" />
      </g>
    </svg>
  )
}

export default GiftIcon
