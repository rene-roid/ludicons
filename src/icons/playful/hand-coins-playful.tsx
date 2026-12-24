import type { SVGProps } from 'react'

export interface HandCoinsPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money to juggle with: the hand tosses the coin off its palm high over the other one, which drops into the palm in
// its place; then that one is thrown up and the first comes back down, each caught with a little give.
const css = `
.la-hand-coins-playful { overflow: visible; }
.la-hand-coins-playful:hover .la-hand-coins-playful__coin, .la-hand-coins-playful.la-on .la-hand-coins-playful__coin { animation: la-hand-coins-playful-coin 1.25s both; }
.la-hand-coins-playful:hover .la-hand-coins-playful__other, .la-hand-coins-playful.la-on .la-hand-coins-playful__other { animation: la-hand-coins-playful-other 1.25s both; }
.la-hand-coins-playful:hover .la-hand-coins-playful__hand, .la-hand-coins-playful.la-on .la-hand-coins-playful__hand { animation: la-hand-coins-playful-toss 1.25s both; }
@keyframes la-hand-coins-playful-coin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.8% { transform: translate(0px, 1.3px); animation-timing-function: linear; }
  13.6% { transform: none; animation-timing-function: linear; }
  17.6% { transform: translate(-1.25px, -5.09px); animation-timing-function: linear; }
  21.6% { transform: translate(-2.5px, -8.88px); animation-timing-function: linear; }
  25.6% { transform: translate(-3.75px, -11.34px); animation-timing-function: linear; }
  29.6% { transform: translate(-5px, -12.5px); animation-timing-function: linear; }
  33.6% { transform: translate(-6.25px, -12.34px); animation-timing-function: linear; }
  37.6% { transform: translate(-7.5px, -10.88px); animation-timing-function: linear; }
  41.6% { transform: translate(-8.75px, -8.09px); animation-timing-function: linear; }
  45.6% { transform: translate(-10px, -4px); animation-timing-function: linear; }
  61.6% { transform: translate(-10px, -4px); animation-timing-function: linear; }
  65.07% { transform: translate(-8.33px, -4.22px); animation-timing-function: linear; }
  68.53% { transform: translate(-6.67px, -4.09px); animation-timing-function: linear; }
  72% { transform: translate(-5px, -3.6px); animation-timing-function: linear; }
  75.47% { transform: translate(-3.33px, -2.76px); animation-timing-function: linear; }
  78.93% { transform: translate(-1.67px, -1.56px); animation-timing-function: linear; }
  82.4% { transform: none; animation-timing-function: linear; }
  87.2% { transform: translate(0px, 1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { transform: none; }
}
@keyframes la-hand-coins-playful-other {
  0% { transform: none; animation-timing-function: linear; }
  24.8% { transform: none; animation-timing-function: linear; }
  28.27% { transform: translate(1.67px, -0.22px); animation-timing-function: linear; }
  31.73% { transform: translate(3.33px, -0.09px); animation-timing-function: linear; }
  35.2% { transform: translate(5px, 0.4px); animation-timing-function: linear; }
  38.67% { transform: translate(6.67px, 1.24px); animation-timing-function: linear; }
  42.13% { transform: translate(8.33px, 2.44px); animation-timing-function: linear; }
  45.6% { transform: translate(10px, 4px); animation-timing-function: linear; }
  48% { transform: translate(10px, 5.2px); animation-timing-function: linear; }
  50.4% { transform: translate(10px, 4px); animation-timing-function: linear; }
  54.4% { transform: translate(8.75px, -1.09px); animation-timing-function: linear; }
  58.4% { transform: translate(7.5px, -4.88px); animation-timing-function: linear; }
  62.4% { transform: translate(6.25px, -7.34px); animation-timing-function: linear; }
  66.4% { transform: translate(5px, -8.5px); animation-timing-function: linear; }
  70.4% { transform: translate(3.75px, -8.34px); animation-timing-function: linear; }
  74.4% { transform: translate(2.5px, -6.88px); animation-timing-function: linear; }
  78.4% { transform: translate(1.25px, -4.09px); animation-timing-function: linear; }
  82.4%, 100% { transform: none; }
}
@keyframes la-hand-coins-playful-toss {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.8% { transform: translate(0px, 1.3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.4% { transform: translate(0px, -0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.8% { transform: none; animation-timing-function: linear; }
  45.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translate(0px, -0.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.6% { transform: none; animation-timing-function: linear; }
  82.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.2% { transform: translate(0px, 1.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-coins-playful .la-hand-coins-playful__coin, .la-hand-coins-playful .la-hand-coins-playful__other, .la-hand-coins-playful .la-hand-coins-playful__hand { animation: none !important; } }
`

export function HandCoinsPlayfulIcon({ size = 24, animate, className, ...props }: HandCoinsPlayfulIconProps) {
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
      className={`la-hand-coins-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-coins-playful__hand">
        <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" />
        <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
        <path d="m2 16 6 6" />
      </g>
      <circle className="la-hand-coins-playful__coin" cx="16" cy="9" r="2.9" />
      <circle className="la-hand-coins-playful__other" cx="6" cy="5" r="3" />
    </svg>
  )
}

export default HandCoinsPlayfulIcon
