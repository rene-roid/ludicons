import type { SVGProps } from 'react'

export interface ShellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hold it to your ear: the sea runs in at the lip of the shell, winds round and round to its heart until it is
// brimming, and washes all the way back out again.
const css = `
.la-shell .la-shell__fx-sea { opacity: 0; }
.la-shell:hover .la-shell__fx-sea, .la-shell.la-on .la-shell__fx-sea { animation: la-shell-sea 1.2s both; }
@keyframes la-shell-sea {
  0% { opacity: 0; stroke-dasharray: 1 3; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; stroke-dasharray: 1 3; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.35, 0, .5, 1); }
  46.67% { opacity: 1; stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  53.33% { opacity: 1; stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .6, 1); }
  96.67% { opacity: 1; stroke-dasharray: 1 3; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  96.75%, 100% { opacity: 0; stroke-dasharray: 1 3; stroke-dashoffset: .99; }
}
@media (prefers-reduced-motion: reduce) { .la-shell .la-shell__fx-sea { animation: none !important; } }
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
      <path className="la-shell__fx-sea" pathLength={1} strokeWidth={2.6} d="M5.4 5.4A9.9 9.9 0 0 0 4 11a8 8 0 0 0 16 0 6 6 0 0 0-12 0 4 4 0 0 0 8 0 2 2 0 0 0-4 0" />
      <path d="M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44" />
    </svg>
  )
}

export default ShellIcon
