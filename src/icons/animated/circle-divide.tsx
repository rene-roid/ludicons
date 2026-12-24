import { type SVGProps } from 'react'

export interface CircleDivideIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Division: the bar and both dots rush together into one big whole, a solid disc. Then the bar cuts straight through
// it and splits it in two: the halves are flung apart, up and down, hang there a beat, and shrink into the two dots of
// the sign.
const css = `
.la-circle-divide .la-circle-divide__fx-half-a, .la-circle-divide .la-circle-divide__fx-half-b, .la-circle-divide .la-circle-divide__fx-cut { opacity: 0; }
.la-circle-divide .la-circle-divide__dot-a, .la-circle-divide .la-circle-divide__fx-half-a { transform-box: view-box; transform-origin: 12px 8px; }
.la-circle-divide .la-circle-divide__dot-b, .la-circle-divide .la-circle-divide__fx-half-b { transform-box: view-box; transform-origin: 12px 16px; }
.la-circle-divide:hover .la-circle-divide__bar, .la-circle-divide.la-on .la-circle-divide__bar { animation: la-circle-divide-bar 1.15s both; }
.la-circle-divide:hover .la-circle-divide__dot-a, .la-circle-divide.la-on .la-circle-divide__dot-a { animation: la-circle-divide-dot-a 1.15s both; }
.la-circle-divide:hover .la-circle-divide__dot-b, .la-circle-divide.la-on .la-circle-divide__dot-b { animation: la-circle-divide-dot-b 1.15s both; }
.la-circle-divide:hover .la-circle-divide__fx-half-a, .la-circle-divide.la-on .la-circle-divide__fx-half-a { animation: la-circle-divide-show-half-a 1.15s both; }
.la-circle-divide:hover .la-circle-divide__fx-half-b, .la-circle-divide.la-on .la-circle-divide__fx-half-b { animation: la-circle-divide-show-half-b 1.15s both; }
.la-circle-divide:hover .la-circle-divide__fx-cut, .la-circle-divide.la-on .la-circle-divide__fx-cut { animation: la-circle-divide-show-cut 1.15s both; }
@keyframes la-circle-divide-bar {
  0% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.3% { opacity: 1; stroke-dasharray: .01 30; stroke-dashoffset: -4; animation-timing-function: steps(1, end); }
  11.39% { opacity: 0; stroke-dasharray: 8 30; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  99.91%, 100% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: 0; }
}
@keyframes la-circle-divide-dot-a {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.17% { opacity: 1; transform: translateY(4px) scale(1.8); animation-timing-function: steps(1, end); }
  12.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17%, 100% { opacity: 1; transform: none; }
}
@keyframes la-circle-divide-dot-b {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.17% { opacity: 1; transform: translateY(-4px) scale(1.8); animation-timing-function: steps(1, end); }
  12.26% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.17%, 100% { opacity: 1; transform: none; }
}
@keyframes la-circle-divide-show-half-a {
  0% { opacity: 0; transform: translateY(3px) scale(.35); animation-timing-function: steps(1, end); }
  12.09% { opacity: 1; transform: translateY(3px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.35%, 35.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96%, 64.35% { opacity: 1; transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: translateY(1px) scale(.35); animation-timing-function: steps(1, end); }
  80.09%, 100% { opacity: 0; transform: translateY(1px) scale(.35); }
}
@keyframes la-circle-divide-show-half-b {
  0% { opacity: 0; transform: translateY(-3px) scale(.35); animation-timing-function: steps(1, end); }
  12.09% { opacity: 1; transform: translateY(-3px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.35%, 35.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96%, 64.35% { opacity: 1; transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: translateY(-1px) scale(.35); animation-timing-function: steps(1, end); }
  80.09%, 100% { opacity: 0; transform: translateY(-1px) scale(.35); }
}
@keyframes la-circle-divide-show-cut {
  0% { opacity: 0; stroke-dasharray: 1 30; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; stroke-dasharray: 1 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.61%, 64.35% { opacity: 1; stroke-dasharray: 13 30; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: -2.5; animation-timing-function: steps(1, end); }
  99.91% { opacity: 1; stroke-dasharray: 8 30; stroke-dashoffset: -2.5; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 8 30; stroke-dashoffset: -2.5; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-divide .la-circle-divide__bar, .la-circle-divide .la-circle-divide__dot-a, .la-circle-divide .la-circle-divide__dot-b, .la-circle-divide .la-circle-divide__fx-half-a, .la-circle-divide .la-circle-divide__fx-half-b, .la-circle-divide .la-circle-divide__fx-cut { animation: none !important; } }
`

export function CircleDivideIcon({ size = 24, animate, className, ...props }: CircleDivideIconProps) {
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
      className={`la-circle-divide${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <line className="la-circle-divide__bar" x1="8" x2="16" y1="12" y2="12" />
      <line className="la-circle-divide__dot-b" x1="12" x2="12" y1="16" y2="16" />
      <line className="la-circle-divide__dot-a" x1="12" x2="12" y1="8" y2="8" />
      <path className="la-circle-divide__fx-half-a" fill="currentColor" stroke="none" d="M6.51 12.3a5.5 5.5 0 0 1 11 0z" />
      <path className="la-circle-divide__fx-half-b" fill="currentColor" stroke="none" d="M6.51 11.7a5.5 5.5 0 0 0 11 0z" />
      <path className="la-circle-divide__fx-cut" d="M5.5 12h13" />
    </svg>
  )
}

export default CircleDivideIcon
