import { type SVGProps } from 'react'

export interface KeyRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The key is turned: a clean quarter turn, it holds for a moment, unlocked, and turns back. As in key.
const css = `
.la-key-round { overflow: visible; }
.la-key-round .la-key-round__key { transform-box: view-box; transform-origin: 12px 12px; }
.la-key-round:hover .la-key-round__key, .la-key-round.la-on .la-key-round__key { animation: la-key-round-key 0.95s both; }
@keyframes la-key-round-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  40%, 54% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-key-round .la-key-round__key { animation: none !important; } }
`

export function KeyRoundIcon({ size = 24, animate, className, ...props }: KeyRoundIconProps) {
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
      className={`la-key-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-key-round__key">
        <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
        <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
      </g>
    </svg>
  )
}

export default KeyRoundIcon
