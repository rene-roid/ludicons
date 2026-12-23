import type { SVGProps } from 'react'

export interface ClipboardPenLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed on the line: the pen goes back to the start of the line, rules it right across the board, tipping upright as the
// hand moves along and dragging the board with it where it hangs from its clip; then the ink runs out and the pen goes back.
const css = `
.la-clipboard-pen-line .la-clipboard-pen-line__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-pen-line .la-clipboard-pen-line__fx-ink { opacity: 0; }
.la-clipboard-pen-line .la-clipboard-pen-line__pen { transform-box: view-box; transform-origin: 13.3px 17.7px; }
.la-clipboard-pen-line:hover .la-clipboard-pen-line__board, .la-clipboard-pen-line.la-on .la-clipboard-pen-line__board { animation: la-clipboard-pen-line-board 1.1s both; }
.la-clipboard-pen-line:hover .la-clipboard-pen-line__fx-ink, .la-clipboard-pen-line.la-on .la-clipboard-pen-line__fx-ink { animation: la-clipboard-pen-line-ink 1.1s both; }
.la-clipboard-pen-line:hover .la-clipboard-pen-line__pen, .la-clipboard-pen-line.la-on .la-clipboard-pen-line__pen { animation: la-clipboard-pen-line-pen 1.1s both; }
@keyframes la-clipboard-pen-line-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(2deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-pen-line-ink {
  0%, 21.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.050; animation-timing-function: linear; }
  24.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.963; animation-timing-function: linear; }
  27.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.875; animation-timing-function: linear; }
  30.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.787; animation-timing-function: linear; }
  33.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.700; animation-timing-function: linear; }
  36.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.612; animation-timing-function: linear; }
  39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.525; animation-timing-function: linear; }
  41.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.437; animation-timing-function: linear; }
  44.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.350; animation-timing-function: linear; }
  47.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.262; animation-timing-function: linear; }
  50.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.175; animation-timing-function: linear; }
  53.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.087; animation-timing-function: linear; }
  56%, 66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.000; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-line-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translate(-4.8px, 0.3px) rotate(2deg); animation-timing-function: linear; }
  24.83% { transform: translate(-4.26px, 0.3px) rotate(-0.17deg); animation-timing-function: linear; }
  27.67% { transform: translate(-3.72px, 0.3px) rotate(-2.33deg); animation-timing-function: linear; }
  30.5% { transform: translate(-3.18px, 0.3px) rotate(-4.5deg); animation-timing-function: linear; }
  33.33% { transform: translate(-2.63px, 0.3px) rotate(-6.67deg); animation-timing-function: linear; }
  36.17% { transform: translate(-2.09px, 0.3px) rotate(-8.83deg); animation-timing-function: linear; }
  39% { transform: translate(-1.55px, 0.3px) rotate(-11deg); animation-timing-function: linear; }
  41.83% { transform: translate(-1.01px, 0.3px) rotate(-13.17deg); animation-timing-function: linear; }
  44.67% { transform: translate(-0.47px, 0.3px) rotate(-15.33deg); animation-timing-function: linear; }
  47.5% { transform: translate(0.07px, 0.3px) rotate(-17.5deg); animation-timing-function: linear; }
  50.33% { transform: translate(0.62px, 0.3px) rotate(-19.67deg); animation-timing-function: linear; }
  53.17% { transform: translate(1.16px, 0.3px) rotate(-21.83deg); animation-timing-function: linear; }
  56%, 62% { transform: translate(1.7px, 0.3px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-pen-line .la-clipboard-pen-line__board, .la-clipboard-pen-line .la-clipboard-pen-line__fx-ink, .la-clipboard-pen-line .la-clipboard-pen-line__pen { animation: none !important; } }
`

export function ClipboardPenLineIcon({ size = 24, animate, className, ...props }: ClipboardPenLineIconProps) {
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
      className={`la-clipboard-pen-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-pen-line__board">
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5" />
        <path d="M16 4h2a2 2 0 0 1 1.73 1" />
        <path d="M8 18h1" />
        <path className="la-clipboard-pen-line__fx-ink" pathLength={1} d="M8.5 18h6.5" />
        <path className="la-clipboard-pen-line__pen" d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
      </g>
      <rect width="8" height="4" x="8" y="2" rx="1" />
    </svg>
  )
}

export default ClipboardPenLineIcon
