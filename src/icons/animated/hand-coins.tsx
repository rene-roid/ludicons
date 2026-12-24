import { type SVGProps, useId } from 'react'

export interface HandCoinsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money received: the coin over the palm drops into the hand, the other one hops over into its place and turns
// solid, the hand giving under each of them, and a new coin drops in from above. It comes in over the edge of
// the frame on purpose.
const css = `
.la-hand-coins .la-hand-coins__fx-paid, .la-hand-coins .la-hand-coins__fx-ink, .la-hand-coins .la-hand-coins__fx-next { opacity: 0; }
.la-hand-coins .la-hand-coins, .la-hand-coins { overflow: visible; }
.la-hand-coins .la-hand-coins__fx-ink { transform-box: view-box; transform-origin: 6px 5px; }
.la-hand-coins:hover .la-hand-coins__hand, .la-hand-coins.la-on .la-hand-coins__hand { animation: la-hand-coins-hand 1s both; }
.la-hand-coins:hover .la-hand-coins__one, .la-hand-coins.la-on .la-hand-coins__one { animation: la-hand-coins-one 1s both; }
.la-hand-coins:hover .la-hand-coins__fx-paid, .la-hand-coins.la-on .la-hand-coins__fx-paid { animation: la-hand-coins-paid 1s both; }
.la-hand-coins:hover .la-hand-coins__two, .la-hand-coins.la-on .la-hand-coins__two { animation: la-hand-coins-two 1s both; }
.la-hand-coins:hover .la-hand-coins__fx-ink, .la-hand-coins.la-on .la-hand-coins__fx-ink { animation: la-hand-coins-ink 1s both; }
.la-hand-coins:hover .la-hand-coins__fx-next, .la-hand-coins.la-on .la-hand-coins__fx-next { animation: la-hand-coins-next 1s both; }
@keyframes la-hand-coins-hand {
  0%, 19% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-hand-coins-one {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; }
}
@keyframes la-hand-coins-paid {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  23.1%, 100% { opacity: 0; transform: translate(0px, 8px); }
}
@keyframes la-hand-coins-two {
  0%, 17% { opacity: 1; transform: none; animation-timing-function: linear; }
  21.6% { opacity: 1; transform: translate(2px, -0.67px); animation-timing-function: linear; }
  26.2% { opacity: 1; transform: translate(4px, -0.61px); animation-timing-function: linear; }
  30.8% { opacity: 1; transform: translate(6px, 0.19px); animation-timing-function: linear; }
  35.4% { opacity: 1; transform: translate(8px, 1.73px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(10px, 4px); animation-timing-function: linear; }
  96% { opacity: 1; transform: translate(10px, 4px); animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 1; transform: none; }
}
@keyframes la-hand-coins-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: scale(.05); }
}
@keyframes la-hand-coins-next {
  0% { opacity: 0; transform: translate(0px, -11px); animation-timing-function: steps(1, end); }
  43% { opacity: 1; transform: translate(0px, -11px); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  70% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-coins .la-hand-coins__hand, .la-hand-coins .la-hand-coins__one, .la-hand-coins .la-hand-coins__fx-paid, .la-hand-coins .la-hand-coins__two, .la-hand-coins .la-hand-coins__fx-ink, .la-hand-coins .la-hand-coins__fx-next { animation: none !important; } }
`

export function HandCoinsIcon({ size = 24, animate, className, ...props }: HandCoinsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-hand-coins-above-${uid}`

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
      <defs>
        <clipPath id={aboveId}>
          <path d="M-12-12h48v18L22 9.4l-5.2 4.4L15 13l-1-2h-4l-1.4.6L3 17l-15 6z" />
        </clipPath>
      </defs>
      <g className="la-hand-coins__hand">
        <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
        <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
        <path d="m2 16 6 6" />
      </g>
      <circle className="la-hand-coins__one" cx="16" cy="9" r="2.9" />
      <g clipPath={`url(#${aboveId})`}>
        <circle className="la-hand-coins__fx-paid" cx="16" cy="9" r="2.9" />
      </g>
      <g className="la-hand-coins__two">
        <circle cx="6" cy="5" r="3" />
        <circle className="la-hand-coins__fx-ink" cx="6" cy="5" r="3" fill="currentColor" stroke="none" />
      </g>
      <circle className="la-hand-coins__fx-next" cx="6" cy="5" r="3" />
    </svg>
  )
}

export default HandCoinsIcon
