import type { SVGProps } from 'react'

export interface KeyRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heads up, catch: the key is tossed into the air, spinning end over end once, and is caught again with a dip of
// the hand. It leaves the frame a little at the top of the throw.
const css = `
.la-key-round { overflow: visible; }
.la-key-round .la-key-round__toss { transform-box: view-box; transform-origin: 12px 12px; }
.la-key-round .la-key-round__key { transform-box: view-box; transform-origin: 11.3px 12.7px; }
.la-key-round:hover .la-key-round__toss, .la-key-round.la-on .la-key-round__toss { animation: la-key-round-toss 1.05s both; }
.la-key-round:hover .la-key-round__key, .la-key-round.la-on .la-key-round__key { animation: la-key-round-spin 1.05s both; }
@keyframes la-key-round-toss {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  14% { transform: translate(-.6px, 1px); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  42% { transform: translate(.5px, -2px); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  70% { transform: ; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75%, 80% { transform: translate(-.6px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-key-round-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  14% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.35, .3, .65, .7); }
  70%, 99.8% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-key-round .la-key-round__toss, .la-key-round .la-key-round__key { animation: none !important; } }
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
      <g className="la-key-round__toss">
        <g className="la-key-round__key">
          <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
          <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default KeyRoundIcon
