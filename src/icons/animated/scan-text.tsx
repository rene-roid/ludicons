import { type SVGProps } from 'react'

export interface ScanTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The text is read: the brackets spread and the lines draw back, a scanner line sweeps down the page and writes each line out again as
// it passes it, and the brackets snap in: done. Then they open out again.
const css = `
.la-scan-text .la-scan-text__fx-laser { opacity: 0; }
.la-scan-text .la-scan-text__tl { --x: -1; --y: -1; }
.la-scan-text .la-scan-text__tr { --x: 1; --y: -1; }
.la-scan-text .la-scan-text__br { --x: 1; --y: 1; }
.la-scan-text .la-scan-text__bl { --x: -1; --y: 1; }
.la-scan-text:hover .la-scan-text__corner, .la-scan-text.la-on .la-scan-text__corner { animation: la-scan-text-corner 0.96s both; }
.la-scan-text:hover .la-scan-text__one, .la-scan-text.la-on .la-scan-text__one { animation: la-scan-text-one 0.96s both; }
.la-scan-text:hover .la-scan-text__two, .la-scan-text.la-on .la-scan-text__two { animation: la-scan-text-two 0.96s both; }
.la-scan-text:hover .la-scan-text__three, .la-scan-text.la-on .la-scan-text__three { animation: la-scan-text-three 0.96s both; }
.la-scan-text:hover .la-scan-text__fx-laser, .la-scan-text.la-on .la-scan-text__fx-laser { animation: la-scan-text-laser 0.96s both; }
@keyframes la-scan-text-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.54%, 68.75% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 78.13% { transform: translate(calc(var(--x) * -1.6px), calc(var(--y) * -1.6px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.88%, 100% { transform: none; }
}
@keyframes la-scan-text-one {
  0%, 0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.46% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11.67% { opacity: 0; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30.21% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.83%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-scan-text-two {
  0%, 2.6% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.06% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.27% { opacity: 0; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  42.71% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.33%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-scan-text-three {
  0%, 5.21% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.67% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.88% { opacity: 0; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55.21% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-scan-text-laser {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  14.58% { opacity: 1; transform: translateY(-7px); animation-timing-function: linear; }
  60.42% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  60.94%, 100% { opacity: 0; transform: translateY(8px); }
}
@media (prefers-reduced-motion: reduce) { .la-scan-text .la-scan-text__corner, .la-scan-text .la-scan-text__one, .la-scan-text .la-scan-text__two, .la-scan-text .la-scan-text__three, .la-scan-text .la-scan-text__fx-laser { animation: none !important; } }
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
      <path className="la-scan-text__fx-laser" d="M6 12h12" />
    </svg>
  )
}

export default ScanTextIcon
