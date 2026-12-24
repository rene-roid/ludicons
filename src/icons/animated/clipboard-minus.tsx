import { type SVGProps } from 'react'

export interface ClipboardMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken off the list: the minus opens into a list of three lines, then the top line is wiped away and the bottom one
// after it, until only the minus is left.
const css = `
.la-clipboard-minus .la-clipboard-minus__fx-row-1, .la-clipboard-minus .la-clipboard-minus__fx-row-2 { opacity: 0; }
.la-clipboard-minus:hover .la-clipboard-minus__fx-row-1, .la-clipboard-minus.la-on .la-clipboard-minus__fx-row-1 { animation: la-clipboard-minus-row-1 0.96s both; }
.la-clipboard-minus:hover .la-clipboard-minus__fx-row-2, .la-clipboard-minus.la-on .la-clipboard-minus__fx-row-2 { animation: la-clipboard-minus-row-2 0.96s both; }
@keyframes la-clipboard-minus-row-1 {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1.04% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.08%, 43.75% { opacity: 1; transform: translateY(-4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  66.67% { opacity: 1; transform: translateY(-4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  66.88%, 100% { opacity: 0; transform: translateY(-4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-clipboard-minus-row-2 {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1.04% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.08%, 60.42% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  85.42% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  85.63%, 100% { opacity: 0; transform: translateY(4px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-minus .la-clipboard-minus__fx-row-1, .la-clipboard-minus .la-clipboard-minus__fx-row-2 { animation: none !important; } }
`

export function ClipboardMinusIcon({ size = 24, animate, className, ...props }: ClipboardMinusIconProps) {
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
      className={`la-clipboard-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 14h6" />
      <path className="la-clipboard-minus__fx-row-1" pathLength={1} d="M9 14h6" />
      <path className="la-clipboard-minus__fx-row-2" pathLength={1} d="M9 14h6" />
    </svg>
  )
}

export default ClipboardMinusIcon
