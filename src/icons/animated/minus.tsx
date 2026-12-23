import { type SVGProps } from 'react'

export interface MinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Takes away: a piece is knocked off the end of the bar and drops, then another, each blow driving the bar back,
// until only a stub is left, and the bar shoots back out to its full length.
const css = `
.la-minus__fx-one, .la-minus__fx-two { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-minus:hover .la-minus__bar, .la-minus.la-on .la-minus__bar { animation: la-minus-less 1.1s both, la-minus-knock 1.1s both; }
.la-minus:hover .la-minus__fx-one, .la-minus.la-on .la-minus__fx-one { animation: la-minus-drop-one 1.1s both; }
.la-minus:hover .la-minus__fx-two, .la-minus.la-on .la-minus__fx-two { animation: la-minus-drop-two 1.1s both; }
@keyframes la-minus-less {
  0%, 9.9% { stroke-dasharray: 1.05 1.05; animation-timing-function: steps(1, end); }
  10%, 29.9% { stroke-dasharray: 0.5 1.05; animation-timing-function: steps(1, end); }
  30%, 54% { stroke-dasharray: 0.07 1.05; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  88%, 100% { stroke-dasharray: 1.05 1.05; }
}
@keyframes la-minus-knock {
  0%, 9% { transform: none; animation-timing-function: ease-out; }
  13% { transform: translateX(-1.5px); animation-timing-function: ease-in-out; }
  26%, 29% { transform: none; animation-timing-function: ease-out; }
  33%, 54% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-minus-drop-one {
  0%, 9.9% { opacity: 0; transform: none; }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  35% { opacity: 1; }
  38%, 100% { opacity: 0; transform: translateY(9px) rotate(28deg); }
}
@keyframes la-minus-drop-two {
  0%, 29.9% { opacity: 0; transform: none; }
  30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  55% { opacity: 1; }
  58%, 100% { opacity: 0; transform: translateY(9px) rotate(28deg); }
}
@media (prefers-reduced-motion: reduce) { .la-minus .la-minus__bar, .la-minus .la-minus__fx-one, .la-minus .la-minus__fx-two { animation: none !important; } }
`

export function MinusIcon({ size = 24, animate, className, ...props }: MinusIconProps) {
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
      className={`la-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-minus__bar" pathLength={1} d="M5 12h14" />
      <path className="la-minus__fx-one" d="M15.5 12H19" />
      <path className="la-minus__fx-two" d="M9.5 12H12" />
    </svg>
  )
}

export default MinusIcon
