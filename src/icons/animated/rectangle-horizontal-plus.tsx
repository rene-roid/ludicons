import type { SVGProps } from 'react'

export interface RectangleHorizontalPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more card: the plus is lifted off the card, tilted and bigger as it comes closer, then slammed down square, and the
// card takes the hit with a rigid 2.5px dip before it eases back up.
const css = `
.la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__plus { transform-box: view-box; transform-origin: 12px 12px; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__card, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__card { animation: la-rectangle-horizontal-plus-hit 1s both; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__plus, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__plus { animation: la-rectangle-horizontal-plus-slam 1s both; }
@keyframes la-rectangle-horizontal-plus-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 40% { transform: rotate(-22deg) scale(1.35); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 100% { transform: none; }
}
@keyframes la-rectangle-horizontal-plus-hit {
  0%, 50% { transform: none; animation-timing-function: linear; }
  54%, 64% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__card, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__plus { animation: none !important; } }
`

export function RectangleHorizontalPlusIcon({ size = 24, animate, className, ...props }: RectangleHorizontalPlusIconProps) {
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
      className={`la-rectangle-horizontal-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rectangle-horizontal-plus__card">
        <g className="la-rectangle-horizontal-plus__plus">
          <path d="M12 9v6" />
          <path d="M9 12h6" />
        </g>
        <rect x="2" y="5" width="20" height="14" rx="2" />
      </g>
    </svg>
  )
}

export default RectangleHorizontalPlusIcon
