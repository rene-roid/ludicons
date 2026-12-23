import { type SVGProps } from 'react'

export interface ArmenianDramIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by hand: the pen takes the sign back down to a stub of its foot, writes the arch up and over in one stroke,
// then strikes the two bars through it, slash, slash, each blow knocking the whole sign a little to the right.
const css = `
.la-armenian-dram__sign { transform-box: view-box; transform-origin: 12px 20px; }
.la-armenian-dram:hover .la-armenian-dram__arch, .la-armenian-dram.la-on .la-armenian-dram__arch { animation: la-armenian-dram-arch 1.15s both; }
.la-armenian-dram:hover .la-armenian-dram__bar1, .la-armenian-dram.la-on .la-armenian-dram__bar1 { animation: la-armenian-dram-bar1 1.15s both; }
.la-armenian-dram:hover .la-armenian-dram__bar2, .la-armenian-dram.la-on .la-armenian-dram__bar2 { animation: la-armenian-dram-bar2 1.15s both; }
.la-armenian-dram:hover .la-armenian-dram__sign, .la-armenian-dram.la-on .la-armenian-dram__sign { animation: la-armenian-dram-ching 1.15s both; }
@keyframes la-armenian-dram-arch {
  0%, 7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  20%, 24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .88; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-armenian-dram-bar1 {
  0%, 2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  9%, 57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-armenian-dram-bar2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  6%, 69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-armenian-dram-ching {
  0%, 60% { transform: none; }
  64%, 72% { transform: translateX(1px); }
  76%, 82% { transform: translateX(2.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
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
