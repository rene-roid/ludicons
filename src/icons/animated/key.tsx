import type { SVGProps } from 'react'

export interface KeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned in the lock: the key is wound back against the stop, then cranked hard over the other way, clunks home
// and is held there, and is turned back. It is re-centred as it turns so it never leaves the frame.
const css = `
.la-key .la-key__key { transform-box: view-box; transform-origin: 12px 12px; }
.la-key:hover .la-key__key, .la-key.la-on .la-key__key { animation: la-key-turn 1.1s both; }
@keyframes la-key-turn {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 25% { transform: translateY(-.252px) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  48%, 62% { transform: translateX(.98px) rotate(14deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-key .la-key__key { animation: none !important; } }
`

export function KeyIcon({ size = 24, animate, className, ...props }: KeyIconProps) {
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
      className={`la-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-key__key">
        <path d="m2 21 9.6-9.6" />
        <path d="m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19" />
        <circle cx="15.5" cy="7.5" r="5.5" />
      </g>
    </svg>
  )
}

export default KeyIcon
