import type { SVGProps } from 'react'

export interface MedalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hanging on a chest: the ribbon stays pinned along its top edge while the medal is drawn aside and let go; it
// swings right across, part way back, and comes to hang straight. The ribbon leans by skewing from its pinned edge
// and the disc rides on its end, turning with it but keeping its round shape.
const css = `
.la-medal .la-medal__ribbon { transform-box: view-box; transform-origin: 12px 2px; }
.la-medal .la-medal__disc { transform-box: view-box; transform-origin: 12px 17px; }
.la-medal:hover .la-medal__ribbon, .la-medal.la-on .la-medal__ribbon { animation: la-medal-ribbon 1.2s both; }
.la-medal:hover .la-medal__disc, .la-medal.la-on .la-medal__disc { animation: la-medal-disc 1.2s both; }
@keyframes la-medal-ribbon {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 23% { transform: skewX(-14deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  46% { transform: skewX(14deg); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  70% { transform: skewX(-7deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-medal-disc {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 23% { transform: translateX(-3.74px) rotate(14deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  46% { transform: translateX(3.74px) rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  70% { transform: translateX(-1.84px) rotate(7deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-medal .la-medal__ribbon, .la-medal .la-medal__disc { animation: none !important; } }
`

export function MedalIcon({ size = 24, animate, className, ...props }: MedalIconProps) {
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
      className={`la-medal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-medal__ribbon">
        <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
        <path d="M11 12 5.12 2.2" />
        <path d="m13 12 5.88-9.8" />
        <path d="M8 7h8" />
      </g>
      <g className="la-medal__disc">
        <circle cx="12" cy="17" r="5" />
        <path d="M12 18v-2h-.5" />
      </g>
    </svg>
  )
}

export default MedalIcon
