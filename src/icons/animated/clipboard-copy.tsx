import type { SVGProps } from 'react'

export interface ClipboardCopyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied in: the arrow winds back at the slot in the board's side, darts in and rams the far wall, and the blow sends the
// board swinging from its clip as the arrow slides back to its place.
const css = `
.la-clipboard-copy .la-clipboard-copy__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-copy:hover .la-clipboard-copy__board, .la-clipboard-copy.la-on .la-clipboard-copy__board { animation: la-clipboard-copy-board 1.1s both; }
.la-clipboard-copy:hover .la-clipboard-copy__arrow, .la-clipboard-copy.la-on .la-clipboard-copy__arrow { animation: la-clipboard-copy-arrow 1.1s both; }
@keyframes la-clipboard-copy-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.15, .7, .4, 1); }
  51% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-copy-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 23% { transform: translateX(1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32%, 40% { transform: translateX(-5.7px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-copy .la-clipboard-copy__board, .la-clipboard-copy .la-clipboard-copy__arrow { animation: none !important; } }
`

export function ClipboardCopyIcon({ size = 24, animate, className, ...props }: ClipboardCopyIconProps) {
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
      className={`la-clipboard-copy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-copy__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v4" />
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        <g className="la-clipboard-copy__arrow">
          <path d="m15 11-3 3 3 3" />
          <path d="M20 14h-8" />
        </g>
      </g>
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardCopyIcon
