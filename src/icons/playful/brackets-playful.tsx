import type { SVGProps } from 'react'

export interface BracketsPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// [ ] means to do, [x] means done: the arms reach out until the brackets close into a checkbox, a fat tick is
// flicked into it, the box dips under the pen, and it opens up again.
const css = `
.la-brackets-playful .la-brackets-playful__fx-arm-l, .la-brackets-playful .la-brackets-playful__fx-arm-r, .la-brackets-playful .la-brackets-playful__fx-tick { opacity: 0; }
.la-brackets-playful:hover .la-brackets-playful__dip, .la-brackets-playful.la-on .la-brackets-playful__dip { animation: la-brackets-playful-dip 1.15s both; }
.la-brackets-playful:hover .la-brackets-playful__fx-arm-l, .la-brackets-playful.la-on .la-brackets-playful__fx-arm-l { animation: la-brackets-playful-arm-l 1.15s both; }
.la-brackets-playful:hover .la-brackets-playful__fx-arm-r, .la-brackets-playful.la-on .la-brackets-playful__fx-arm-r { animation: la-brackets-playful-arm-r 1.15s both; }
.la-brackets-playful:hover .la-brackets-playful__fx-tick, .la-brackets-playful.la-on .la-brackets-playful__fx-tick { animation: la-brackets-playful-tick 1.15s both; }
@keyframes la-brackets-playful-dip {
  0%, 16.52% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.43% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.04%, 40.87% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.09% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.13%, 100% { transform: none; }
}
@keyframes la-brackets-playful-arm-l {
  0% { opacity: 0; transform: translateX(-4px); animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; transform: translateX(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52%, 76.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { opacity: 1; transform: translateX(-4px); animation-timing-function: steps(1, end); }
  95.74%, 100% { opacity: 0; transform: translateX(-4px); }
}
@keyframes la-brackets-playful-arm-r {
  0% { opacity: 0; transform: translateX(4px); animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; transform: translateX(4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.52%, 76.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { opacity: 1; transform: translateX(4px); animation-timing-function: steps(1, end); }
  95.74%, 100% { opacity: 0; transform: translateX(4px); }
}
@keyframes la-brackets-playful-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: steps(1, end); }
  26.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: linear; }
  32.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.62; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87%, 64.35% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  79.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  79.22%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-brackets-playful .la-brackets-playful__dip, .la-brackets-playful .la-brackets-playful__fx-arm-l, .la-brackets-playful .la-brackets-playful__fx-arm-r, .la-brackets-playful .la-brackets-playful__fx-tick { animation: none !important; } }
`

export function BracketsPlayfulIcon({ size = 24, animate, className, ...props }: BracketsPlayfulIconProps) {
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
      className={`la-brackets-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brackets-playful__dip">
        <path d="M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3" />
        <path d="M8 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3" />
        <path className="la-brackets-playful__fx-arm-l" d="M9 3h3M9 21h3" />
        <path className="la-brackets-playful__fx-arm-r" d="M15 3h-3M15 21h-3" />
        <path className="la-brackets-playful__fx-tick" pathLength={1} strokeWidth="2.5" d="m8 12.3 2.8 2.9L16 9" />
      </g>
    </svg>
  )
}

export default BracketsPlayfulIcon
