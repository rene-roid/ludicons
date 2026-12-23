import type { SVGProps } from 'react'

export interface ClipboardPasteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pasted out: the arrow is drawn back inside the board, then shoots out of the slot in its side, and the recoil swings the
// board the other way where it hangs from its clip; the arrow then comes back to its place.
const css = `
.la-clipboard-paste .la-clipboard-paste__board { transform-box: view-box; transform-origin: 12px 4px; }
.la-clipboard-paste:hover .la-clipboard-paste__board, .la-clipboard-paste.la-on .la-clipboard-paste__board { animation: la-clipboard-paste-board 1.1s both; }
.la-clipboard-paste:hover .la-clipboard-paste__arrow, .la-clipboard-paste.la-on .la-clipboard-paste__arrow { animation: la-clipboard-paste-arrow 1.1s both; }
@keyframes la-clipboard-paste-board {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 32% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.15, .7, .4, 1); }
  51% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-clipboard-paste-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 30% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.15, .7, .4, 1); }
  46%, 52% { transform: translateX(4.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-paste .la-clipboard-paste__board, .la-clipboard-paste .la-clipboard-paste__arrow { animation: none !important; } }
`

export function ClipboardPasteIcon({ size = 24, animate, className, ...props }: ClipboardPasteIconProps) {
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
      className={`la-clipboard-paste${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clipboard-paste__board">
        <path d="M16 4h2a2 2 0 0 1 2 2v2.37" />
        <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" />
        <g className="la-clipboard-paste__arrow">
          <path d="M12 14h8" />
          <path d="m17 17 3-3-3-3" />
        </g>
      </g>
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  )
}

export default ClipboardPasteIcon
