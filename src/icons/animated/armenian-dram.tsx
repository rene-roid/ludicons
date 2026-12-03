import { type SVGProps } from 'react'

export interface ArmenianDramIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by hand: the arch rises from the right foot and curls over, the two bars are struck through, then the sign pops like a coin landing on the counter.
const css = `
.la-armenian-dram__sign { transform-box: view-box; transform-origin: 12px 20px; }
.la-armenian-dram:hover .la-armenian-dram__arch, .la-armenian-dram.la-on .la-armenian-dram__arch { animation: la-armenian-dram-draw .45s ease-in-out both; }
.la-armenian-dram:hover .la-armenian-dram__bar1, .la-armenian-dram.la-on .la-armenian-dram__bar1 { animation: la-armenian-dram-draw .16s .38s ease-out both; }
.la-armenian-dram:hover .la-armenian-dram__bar2, .la-armenian-dram.la-on .la-armenian-dram__bar2 { animation: la-armenian-dram-draw .16s .5s ease-out both; }
.la-armenian-dram:hover .la-armenian-dram__sign, .la-armenian-dram.la-on .la-armenian-dram__sign { animation: la-armenian-dram-ching 1s both; }
@keyframes la-armenian-dram-draw {
  from { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  to   { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-armenian-dram-ching {
  0%, 64% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  74% { transform: translateY(-.5px) scale(1.1) rotate(-7deg); animation-timing-function: ease-in-out; }
  84% { transform: translateY(.3px) scale(.97) rotate(3deg); animation-timing-function: ease-in-out; }
  92% { transform: rotate(-1deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-armenian-dram .la-armenian-dram__sign, .la-armenian-dram .la-armenian-dram__arch, .la-armenian-dram .la-armenian-dram__bar1, .la-armenian-dram .la-armenian-dram__bar2 { animation: none !important; } }
`

export function ArmenianDramIcon({ size = 24, animate, className, ...props }: ArmenianDramIconProps) {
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
      className={`la-armenian-dram${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-armenian-dram__sign">
        <path className="la-armenian-dram__bar1" pathLength={1} d="M11 10h8" />
        <path className="la-armenian-dram__bar2" pathLength={1} d="M11 14h8" />
        <path className="la-armenian-dram__arch" pathLength={1} d="M17 20V10a6 6 0 0 0-12 0" />
      </g>
    </svg>
  )
}

export default ArmenianDramIcon
