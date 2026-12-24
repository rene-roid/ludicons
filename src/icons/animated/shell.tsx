import { type SVGProps } from 'react'

export interface ShellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The shell grows: its spiral is wound back in to the small coil it started from, and then it grows out again ring
// by ring to its full size and closes at the lip.
const css = `
.la-shell:hover .la-shell__coil, .la-shell.la-on .la-shell__coil { animation: la-shell-coil 1.05s both; }
@keyframes la-shell-coil {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  31.43%, 35.24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: cubic-bezier(.4, 0, .25, 1); }
  95.24%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shell .la-shell__coil { animation: none !important; } }
`

export function ShellIcon({ size = 24, animate, className, ...props }: ShellIconProps) {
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
      className={`la-shell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shell__coil" pathLength={1} d="M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44" />
    </svg>
  )
}

export default ShellIcon
