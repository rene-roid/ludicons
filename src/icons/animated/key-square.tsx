import { type SVGProps } from 'react'

export interface KeySquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The key is turned: a clean quarter turn, it holds for a moment, unlocked, and turns back. As in key.
const css = `
.la-key-square { overflow: visible; }
.la-key-square .la-key-square__key { transform-box: view-box; transform-origin: 12px 12px; }
.la-key-square:hover .la-key-square__key, .la-key-square.la-on .la-key-square__key { animation: la-key-square-key 0.95s both; }
@keyframes la-key-square-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  40%, 54% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-key-square .la-key-square__key { animation: none !important; } }
`

export function KeySquareIcon({ size = 24, animate, className, ...props }: KeySquareIconProps) {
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
      className={`la-key-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-key-square__key">
        <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z" />
        <path d="m14 7 3 3" />
        <path d="m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" />
      </g>
    </svg>
  )
}

export default KeySquareIcon
