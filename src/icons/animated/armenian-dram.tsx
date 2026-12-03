import { type SVGProps } from 'react'

export interface ArmenianDramIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Written by hand: the arch is drawn up from the right foot and over, then the two bars are struck through.
const css = `
.la-armenian-dram:hover .la-armenian-dram__arch, .la-armenian-dram.la-on .la-armenian-dram__arch { animation: la-armenian-dram-draw .5s ease-in-out both; }
.la-armenian-dram:hover .la-armenian-dram__bar1, .la-armenian-dram.la-on .la-armenian-dram__bar1 { animation: la-armenian-dram-draw .2s .42s ease-out both; }
.la-armenian-dram:hover .la-armenian-dram__bar2, .la-armenian-dram.la-on .la-armenian-dram__bar2 { animation: la-armenian-dram-draw .2s .56s ease-out both; }
@keyframes la-armenian-dram-draw {
  from { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.05; }
  to   { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-armenian-dram .la-armenian-dram__arch, .la-armenian-dram .la-armenian-dram__bar1, .la-armenian-dram .la-armenian-dram__bar2 { animation: none !important; } }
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
      <path className="la-armenian-dram__bar1" pathLength={1} d="M11 10h8" />
      <path className="la-armenian-dram__bar2" pathLength={1} d="M11 14h8" />
      <path className="la-armenian-dram__arch" pathLength={1} d="M17 20V10a6 6 0 0 0-12 0" />
    </svg>
  )
}

export default ArmenianDramIcon
