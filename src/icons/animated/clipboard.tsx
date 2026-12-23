import type { SVGProps } from 'react'

export interface ClipboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hung up by its clip: the board is pulled aside, let go, and swings from the clip like a sign on a hook until it hangs
// straight again. The clip itself never moves, so the board clearly hangs from it.
const css = `
.la-clipboard .la-clipboard__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard:hover .la-clipboard__board, .la-clipboard.la-on .la-clipboard__board { animation: la-clipboard-board 1.1s both; }
@keyframes la-clipboard-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard .la-clipboard__board { animation: none !important; } }
`

export function ClipboardIcon({ size = 24, animate, className, ...props }: ClipboardIconProps) {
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
      className={`la-clipboard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      </g>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    </svg>
  )
}

export default ClipboardIcon
