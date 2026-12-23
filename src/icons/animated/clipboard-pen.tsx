import type { SVGProps } from 'react'

export interface ClipboardPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filling in the form: the pen reaches in, writes a wavy line across the foot of the board, the hand moving along
// and dragging the board with it where it hangs from its clip; then the ink runs out along its line and the pen goes back.
const css = `
.la-clipboard-pen .la-clipboard-pen__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-pen .la-clipboard-pen__fx-ink { opacity: 0; }
.la-clipboard-pen .la-clipboard-pen__pen { transform-box: view-box; transform-origin: 12.3px 21.8px; }
.la-clipboard-pen:hover .la-clipboard-pen__board, .la-clipboard-pen.la-on .la-clipboard-pen__board { animation: la-clipboard-pen-board 1.1s both; }
.la-clipboard-pen:hover .la-clipboard-pen__fx-ink, .la-clipboard-pen.la-on .la-clipboard-pen__fx-ink { animation: la-clipboard-pen-ink 1.1s both; }
.la-clipboard-pen:hover .la-clipboard-pen__pen, .la-clipboard-pen.la-on .la-clipboard-pen__pen { animation: la-clipboard-pen-pen 1.1s both; }
@keyframes la-clipboard-pen-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-pen-ink {
  0%, 21.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.050; animation-timing-function: linear; }
  24.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.947; animation-timing-function: linear; }
  27.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.859; animation-timing-function: linear; }
  30.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.787; animation-timing-function: linear; }
  33.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.716; animation-timing-function: linear; }
  36.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.628; animation-timing-function: linear; }
  39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.525; animation-timing-function: linear; }
  41.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.422; animation-timing-function: linear; }
  44.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.334; animation-timing-function: linear; }
  47.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.262; animation-timing-function: linear; }
  50.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.191; animation-timing-function: linear; }
  53.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.103; animation-timing-function: linear; }
  56%, 66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.000; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translate(-5px, -3.4px) rotate(2deg); animation-timing-function: linear; }
  24.83% { transform: translate(-4.61px, -3.85px) rotate(2deg); animation-timing-function: linear; }
  27.67% { transform: translate(-4.22px, -4.18px) rotate(2deg); animation-timing-function: linear; }
  30.5% { transform: translate(-3.83px, -4.3px) rotate(2deg); animation-timing-function: linear; }
  33.33% { transform: translate(-3.43px, -4.18px) rotate(2deg); animation-timing-function: linear; }
  36.17% { transform: translate(-3.04px, -3.85px) rotate(2deg); animation-timing-function: linear; }
  39% { transform: translate(-2.65px, -3.4px) rotate(2deg); animation-timing-function: linear; }
  41.83% { transform: translate(-2.26px, -2.95px) rotate(2deg); animation-timing-function: linear; }
  44.67% { transform: translate(-1.87px, -2.62px) rotate(2deg); animation-timing-function: linear; }
  47.5% { transform: translate(-1.48px, -2.5px) rotate(2deg); animation-timing-function: linear; }
  50.33% { transform: translate(-1.08px, -2.62px) rotate(2deg); animation-timing-function: linear; }
  53.17% { transform: translate(-0.69px, -2.95px) rotate(2deg); animation-timing-function: linear; }
  56%, 62% { transform: translate(-0.3px, -3.4px) rotate(2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-pen .la-clipboard-pen__board, .la-clipboard-pen .la-clipboard-pen__fx-ink, .la-clipboard-pen .la-clipboard-pen__pen { animation: none !important; } }
`

export function ClipboardPenIcon({ size = 24, animate, className, ...props }: ClipboardPenIconProps) {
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
      className={`la-clipboard-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-pen__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v2" />
        <path d="M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path className="la-clipboard-pen__fx-ink" pathLength={1} d="M7.3 18.4q1.18 -1.8 2.35 0t2.35 0" />
        <path className="la-clipboard-pen__pen" d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
      </g>
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardPenIcon
