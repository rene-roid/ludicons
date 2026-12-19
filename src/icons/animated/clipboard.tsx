import type { SVGProps } from 'react'

export interface ClipboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clipped: the spring clip at the top is pushed down 2u, opening its jaw, and held there; then it is let go and
// snaps back shut, accelerating, and the clack knocks the whole board up a little before it settles. The board's
// top edge meets the clip at its sides, which still cover it with the clip pushed down.
const css = `
.la-clipboard:hover .la-clipboard__clip, .la-clipboard.la-on .la-clipboard__clip { animation: la-clipboard-press 1s both; }
.la-clipboard:hover .la-clipboard__board, .la-clipboard.la-on .la-clipboard__board { animation: la-clipboard-clack 1s both; }
@keyframes la-clipboard-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24%, 42% { transform: translateY(2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { transform: none; }
}
@keyframes la-clipboard-clack {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(-.9px); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard .la-clipboard__clip, .la-clipboard .la-clipboard__board { animation: none !important; } }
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
        <rect className="la-clipboard__clip" width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      </g>
    </svg>
  )
}

export default ClipboardIcon
