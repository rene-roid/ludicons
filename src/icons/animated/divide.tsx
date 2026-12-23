import type { SVGProps } from 'react'

export interface DivideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Divided in two: the dots draw back, then punch into the middle of the bar from both sides and break it into two equal halves,
// which fly apart and hang there before everything eases back together.
const css = `
.la-divide .la-divide__fx-left, .la-divide .la-divide__fx-right { opacity: 0; }
.la-divide:hover .la-divide__top, .la-divide.la-on .la-divide__top { animation: la-divide-top 1s both; }
.la-divide:hover .la-divide__bottom, .la-divide.la-on .la-divide__bottom { animation: la-divide-bottom 1s both; }
.la-divide:hover .la-divide__bar, .la-divide.la-on .la-divide__bar { animation: la-divide-bar 1s both; }
.la-divide:hover .la-divide__fx-left, .la-divide.la-on .la-divide__fx-left { animation: la-divide-left 1s both; }
.la-divide:hover .la-divide__fx-right, .la-divide.la-on .la-divide__fx-right { animation: la-divide-right 1s both; }
@keyframes la-divide-top {
  0% { transform: none; animation-timing-function: ease-out; }
  22%, 28% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 62% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-divide-bottom {
  0% { transform: none; animation-timing-function: ease-out; }
  22%, 28% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40%, 62% { transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-divide-bar {
  0%, 37% { opacity: 1; animation-timing-function: steps(1, start); }
  37.1%, 91.9% { opacity: 0; animation-timing-function: steps(1, start); }
  92%, 100% { opacity: 1; }
}
@keyframes la-divide-left {
  0%, 37% { opacity: 0; transform: none; stroke-dasharray: 7.1 40; animation-timing-function: steps(1, start); }
  37.1% { opacity: 1; transform: none; stroke-dasharray: 7.1 40; animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  50%, 62% { opacity: 1; transform: translateX(-3px); stroke-dasharray: 5 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: none; stroke-dasharray: 7.1 40; animation-timing-function: steps(1, start); }
  92.1%, 100% { opacity: 0; transform: none; stroke-dasharray: 7.1 40; }
}
@keyframes la-divide-right {
  0%, 37% { opacity: 0; transform: none; stroke-dasharray: 7.1 40; animation-timing-function: steps(1, start); }
  37.1% { opacity: 1; transform: none; stroke-dasharray: 7.1 40; animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  50%, 62% { opacity: 1; transform: translateX(3px); stroke-dasharray: 5 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: none; stroke-dasharray: 7.1 40; animation-timing-function: steps(1, start); }
  92.1%, 100% { opacity: 0; transform: none; stroke-dasharray: 7.1 40; }
}
@media (prefers-reduced-motion: reduce) { .la-divide .la-divide__top, .la-divide .la-divide__bottom, .la-divide .la-divide__bar, .la-divide .la-divide__fx-left, .la-divide .la-divide__fx-right { animation: none !important; } }
`

export function DivideIcon({ size = 24, animate, className, ...props }: DivideIconProps) {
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
      className={`la-divide${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-divide__top" cx="12" cy="6" r="1" />
      <line className="la-divide__bar" x1="5" x2="19" y1="12" y2="12" />
      <path className="la-divide__fx-left" d="M5 12h7" />
      <path className="la-divide__fx-right" d="M19 12h-7" />
      <circle className="la-divide__bottom" cx="12" cy="18" r="1" />
    </svg>
  )
}

export default DivideIcon
