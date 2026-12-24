import type { SVGProps } from 'react'

export interface RatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It draws its tail in round the curl and lets it slide out again behind it, with a blink in between.
const css = `
.la-rat .la-rat__eye { transform-box: view-box; transform-origin: 16px 9px; }
.la-rat:hover .la-rat__tail, .la-rat.la-on .la-rat__tail { animation: la-rat-tail 0.95s both; }
.la-rat:hover .la-rat__eye, .la-rat.la-on .la-rat__eye { animation: la-rat-eye 0.95s both; }
@keyframes la-rat-tail {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  36.84%, 45.26% { stroke-dasharray: 1.05 3; stroke-dashoffset: -0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-rat-eye {
  0% { transform: none; animation-timing-function: steps(1, end); }
  31.58% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.05%, 45.26% { transform: scale(1.35, .12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rat .la-rat__tail, .la-rat .la-rat__eye { animation: none !important; } }
`

export function RatIcon({ size = 24, animate, className, ...props }: RatIconProps) {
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
      className={`la-rat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-rat__tail" pathLength={1} d="M13 22H4a2 2 0 0 1 0-4h12" />
      <path d="M13.236 18a3 3 0 0 0-2.2-5" />
      <path className="la-rat__eye" d="M16 9h.01" />
      <path d="M16.82 3.94a3 3 0 1 1 3.237 4.868l1.815 2.587a1.5 1.5 0 0 1-1.5 2.1l-2.872-.453a3 3 0 0 0-3.5 3" />
      <path d="M17 4.988a3 3 0 1 0-5.2 2.052A7 7 0 0 0 4 14.015 4 4 0 0 0 8 18" />
    </svg>
  )
}

export default RatIcon
