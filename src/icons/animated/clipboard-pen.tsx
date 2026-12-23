import { useId, type SVGProps } from 'react'

export interface ClipboardPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filling in the form: the pen reaches in, writes a wavy line across the foot of the board, the hand moving along
// and dragging the board with it where it hangs from its clip; then the ink runs out along its line and the pen goes back.
// A mask riding with the pen keeps the board's edge clear of it where the pen passes over.
const css = `
.la-clipboard-pen .la-clipboard-pen__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-pen .la-clipboard-pen__fx-ink { opacity: 0; }
.la-clipboard-pen .la-clipboard-pen__pen { transform-box: view-box; transform-origin: 12.3px 21.4px; }
.la-clipboard-pen:hover .la-clipboard-pen__board, .la-clipboard-pen.la-on .la-clipboard-pen__board { animation: la-clipboard-pen-board 1.1s both; }
.la-clipboard-pen:hover .la-clipboard-pen__fx-ink, .la-clipboard-pen.la-on .la-clipboard-pen__fx-ink { animation: la-clipboard-pen-ink 1.1s both; }
.la-clipboard-pen .la-clipboard-pen__fx-halo { opacity: 0; }
.la-clipboard-pen:hover .la-clipboard-pen__fx-halo, .la-clipboard-pen.la-on .la-clipboard-pen__fx-halo { animation: la-clipboard-pen-over 1.1s linear both; }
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
  24.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.937; animation-timing-function: linear; }
  27.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.853; animation-timing-function: linear; }
  30.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.787; animation-timing-function: linear; }
  33.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.722; animation-timing-function: linear; }
  36.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.638; animation-timing-function: linear; }
  39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.525; animation-timing-function: linear; }
  41.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.412; animation-timing-function: linear; }
  44.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.328; animation-timing-function: linear; }
  47.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.262; animation-timing-function: linear; }
  50.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.197; animation-timing-function: linear; }
  53.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.113; animation-timing-function: linear; }
  56%, 64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.000; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; }
  78.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-clipboard-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22% { transform: translate(-5.30px, -2.80px) rotate(10.0deg); animation-timing-function: linear; }
  24.83% { transform: translate(-4.78px, -3.58px) rotate(8.2deg); animation-timing-function: linear; }
  27.67% { transform: translate(-4.27px, -4.04px) rotate(6.3deg); animation-timing-function: linear; }
  30.5% { transform: translate(-3.75px, -4.20px) rotate(4.5deg); animation-timing-function: linear; }
  33.33% { transform: translate(-3.23px, -4.04px) rotate(2.7deg); animation-timing-function: linear; }
  36.17% { transform: translate(-2.72px, -3.58px) rotate(0.8deg); animation-timing-function: linear; }
  39% { transform: translate(-2.20px, -2.80px) rotate(-1.0deg); animation-timing-function: linear; }
  41.83% { transform: translate(-1.68px, -2.02px) rotate(-2.8deg); animation-timing-function: linear; }
  44.67% { transform: translate(-1.17px, -1.56px) rotate(-4.7deg); animation-timing-function: linear; }
  47.5% { transform: translate(-0.65px, -1.40px) rotate(-6.5deg); animation-timing-function: linear; }
  50.33% { transform: translate(-0.13px, -1.56px) rotate(-8.3deg); animation-timing-function: linear; }
  53.17% { transform: translate(0.38px, -2.02px) rotate(-10.2deg); animation-timing-function: linear; }
  56%, 62% { transform: translate(0.90px, -2.80px) rotate(-12.0deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-clipboard-pen-over {
  0% { opacity: 0; }
  .1%, 91.9% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-pen .la-clipboard-pen__board, .la-clipboard-pen .la-clipboard-pen__fx-ink, .la-clipboard-pen .la-clipboard-pen__fx-halo, .la-clipboard-pen .la-clipboard-pen__pen { animation: none !important; } }
`

export function ClipboardPenIcon({ size = 24, animate, className, ...props }: ClipboardPenIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      <defs>
        <mask id={`la-clipboard-pen-under-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-clipboard-pen__fx-halo">
            <path className="la-clipboard-pen__pen" d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="#000" stroke="#000" strokeWidth={4.4} />
          </g>
        </mask>
      </defs>
      <g className="la-clipboard-pen__board">
        <g mask={`url(#la-clipboard-pen-under-${id})`}>
          <path d="M16 4h2a2 2 0 0 1 2 2v2" />
        </g>
        <path d="M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path className="la-clipboard-pen__fx-ink" pathLength={1} d="M7 18.6q1.55 -2.8 3.1 0t3.1 0" />
        <path className="la-clipboard-pen__pen" d="M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
      </g>
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardPenIcon
