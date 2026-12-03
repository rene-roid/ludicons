import type { SVGProps } from 'react'

export interface BangladeshiTakaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by hand, like armenian-dram: the pen rubs out the bar, rewinds the sign halfway up its stem,
// writes it again down the stem and round into the curl, strikes the bar across, then the sign pops like a
// coin landing on the counter. The top curl and half the stem stay while rewound, so the frame is never empty.
const css = `
.la-bangladeshi-taka .la-bangladeshi-taka__sign { transform-box: view-box; transform-origin: 12px 21px; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__stroke, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__stroke { animation: la-bangladeshi-taka-write 1.25s both; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__bar, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__bar { animation: la-bangladeshi-taka-strike 1.25s both; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__sign, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__sign { animation: la-bangladeshi-taka-ching 1.25s both; }
@keyframes la-bangladeshi-taka-write {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  16%, 19% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .5; animation-timing-function: ease-in-out; }
  46%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bangladeshi-taka-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  9%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: ease-out; }
  59%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-bangladeshi-taka-ching {
  0%, 59% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  69% { transform: translateY(-.4px) scale(1.07) rotate(-7deg); animation-timing-function: ease-in-out; }
  78% { transform: translateY(.3px) scale(.97) rotate(3deg); animation-timing-function: ease-in-out; }
  87% { transform: rotate(-1deg); animation-timing-function: ease-in-out; }
  94% { transform: rotate(.3deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bangladeshi-taka .la-bangladeshi-taka__sign, .la-bangladeshi-taka .la-bangladeshi-taka__stroke, .la-bangladeshi-taka .la-bangladeshi-taka__bar { animation: none !important; } }
`

export function BangladeshiTakaIcon({ size = 24, animate, className, ...props }: BangladeshiTakaIconProps) {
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
      className={`la-bangladeshi-taka${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bangladeshi-taka__sign">
        <path className="la-bangladeshi-taka__stroke" pathLength={1} d="M6 5a2 2 0 0 1 4 0v12a4 4 0 0 0 8 0 2 2 0 0 0-4 0" />
        <path className="la-bangladeshi-taka__bar" pathLength={1} d="M6 9h12" />
      </g>
    </svg>
  )
}

export default BangladeshiTakaIcon
