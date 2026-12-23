import type { SVGProps } from 'react'

export interface HandCoinsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payday: the hand dips and tosses the coin off its palm high into the air while the other coin drops beside it,
// then the tossed coin falls back and is caught, the hand giving under its weight.
const css = `
.la-hand-coins .la-hand-coins__hand { transform-box: view-box; transform-origin: 5px 19px; }
.la-hand-coins:hover .la-hand-coins__hand, .la-hand-coins.la-on .la-hand-coins__hand { animation: la-hand-coins-toss 1.1s both; }
.la-hand-coins:hover .la-hand-coins__coin, .la-hand-coins.la-on .la-hand-coins__coin { animation: la-hand-coins-fly 1.1s both; }
.la-hand-coins:hover .la-hand-coins__other, .la-hand-coins.la-on .la-hand-coins__other { animation: la-hand-coins-drop 1.1s both; }
@keyframes la-hand-coins-toss {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(1px) rotate(5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(-.4px) rotate(-2deg); animation-timing-function: ease-in-out; }
  45%, 61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69%, 72% { transform: translateY(1px) rotate(5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-hand-coins-fly {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 44% { transform: translateY(-4.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69%, 72% { transform: translateY(2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-hand-coins-drop {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  42%, 47% { transform: translate(-1.6px, 2.6px); animation-timing-function: ease-in-out; }
  70% { transform: translateY(-.8px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-coins .la-hand-coins__hand, .la-hand-coins .la-hand-coins__coin, .la-hand-coins .la-hand-coins__other { animation: none !important; } }
`

export function HandCoinsIcon({ size = 24, animate, className, ...props }: HandCoinsIconProps) {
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
      className={`la-hand-coins${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-coins__hand">
        <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
        <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
        <path d="m2 16 6 6" />
      </g>
      <circle className="la-hand-coins__coin" cx="16" cy="9" r="2.9" />
      <circle className="la-hand-coins__other" cx="6" cy="5" r="3" />
    </svg>
  )
}

export default HandCoinsIcon
