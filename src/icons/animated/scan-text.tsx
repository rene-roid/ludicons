import type { SVGProps } from 'react'

export interface ScanTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Text recognition: the brackets spread and wipe the page back to the margin, the three lines are read out one
// after another from left to right, and the brackets lock on the finished text.
const css = `
.la-scan-text .la-scan-text__tl { --x: -1; --y: -1; }
.la-scan-text .la-scan-text__tr { --x: 1; --y: -1; }
.la-scan-text .la-scan-text__br { --x: 1; --y: 1; }
.la-scan-text .la-scan-text__bl { --x: -1; --y: 1; }
.la-scan-text:hover .la-scan-text__corner, .la-scan-text.la-on .la-scan-text__corner { animation: la-scan-text-lock 1.1s both; }
.la-scan-text:hover .la-scan-text__one, .la-scan-text.la-on .la-scan-text__one { animation: la-scan-text-read-one 1.1s both; }
.la-scan-text:hover .la-scan-text__two, .la-scan-text.la-on .la-scan-text__two { animation: la-scan-text-read-two 1.1s both; }
.la-scan-text:hover .la-scan-text__three, .la-scan-text.la-on .la-scan-text__three { animation: la-scan-text-read-three 1.1s both; }
@keyframes la-scan-text-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-text-read-one {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.86; }
  14% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.86; animation-timing-function: ease-out; }
  26%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-scan-text-read-two {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.86; }
  26% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.86; animation-timing-function: ease-out; }
  41%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-scan-text-read-three {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.86; }
  41% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.86; animation-timing-function: ease-out; }
  52%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-text .la-scan-text__corner, .la-scan-text .la-scan-text__one, .la-scan-text .la-scan-text__two, .la-scan-text .la-scan-text__three { animation: none !important; } }
`

export function ScanTextIcon({ size = 24, animate, className, ...props }: ScanTextIconProps) {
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
      className={`la-scan-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-text__corner la-scan-text__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-text__corner la-scan-text__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-text__corner la-scan-text__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-text__corner la-scan-text__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path className="la-scan-text__one" pathLength={1} d="M7 8h8" />
      <path className="la-scan-text__two" pathLength={1} d="M7 12h10" />
      <path className="la-scan-text__three" pathLength={1} d="M7 16h6" />
    </svg>
  )
}

export default ScanTextIcon
