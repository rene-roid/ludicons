import type { SVGProps } from 'react'

export interface BelarusianRubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by hand, like armenian-dram: the pen rubs out the crossbar and rewinds the Б back up its stem, then
// writes it again in its natural order (on down the stem, along the bottom and round the bowl back to the
// stem), strikes the crossbar across, and the sign pops like a coin landing on the counter. The d runs
// backwards (it starts mid-stem), so the letter is rewound toward and drawn from its end, the top bar.
const css = `
.la-belarusian-ruble .la-belarusian-ruble__sign { transform-box: view-box; transform-origin: 11px 21px; }
.la-belarusian-ruble:hover .la-belarusian-ruble__letter, .la-belarusian-ruble.la-on .la-belarusian-ruble__letter { animation: la-belarusian-ruble-write 1.25s both; }
.la-belarusian-ruble:hover .la-belarusian-ruble__bar, .la-belarusian-ruble.la-on .la-belarusian-ruble__bar { animation: la-belarusian-ruble-strike 1.25s both; }
.la-belarusian-ruble:hover .la-belarusian-ruble__sign, .la-belarusian-ruble.la-on .la-belarusian-ruble__sign { animation: la-belarusian-ruble-ching 1.25s both; }
@keyframes la-belarusian-ruble-write {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  16% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.6; animation-timing-function: cubic-bezier(.3, .1, .45, 1); }
  46%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-belarusian-ruble-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  8%, 47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-belarusian-ruble-ching {
  0%, 55% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  66% { transform: translateY(-.4px) scale(1.07) rotate(-7deg); animation-timing-function: ease-in-out; }
  78% { transform: translateY(.3px) scale(.97) rotate(3deg); animation-timing-function: ease-in-out; }
  88% { transform: rotate(-1deg); animation-timing-function: ease-in-out; }
  96% { transform: rotate(.3deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-belarusian-ruble .la-belarusian-ruble__sign, .la-belarusian-ruble .la-belarusian-ruble__letter, .la-belarusian-ruble .la-belarusian-ruble__bar { animation: none !important; } }
`

export function BelarusianRubleIcon({ size = 24, animate, className, ...props }: BelarusianRubleIconProps) {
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
      className={`la-belarusian-ruble${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-belarusian-ruble__sign">
        <path className="la-belarusian-ruble__bar" pathLength={1} d="M3 16h10" />
        <path className="la-belarusian-ruble__letter" pathLength={1} d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7" />
      </g>
    </svg>
  )
}

export default BelarusianRubleIcon
