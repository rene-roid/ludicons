import type { SVGProps } from 'react'

export interface VariableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// x takes a value: the brackets open, clap shut on the x and spring apart with a 7 in its place, then clap again and the x
// is back.
const css = `
.la-variable .la-variable__x { transform-box: view-box; transform-origin: 12px 12px; }
.la-variable .la-variable__fx-seven { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-variable:hover .la-variable__left, .la-variable.la-on .la-variable__left { animation: la-variable-left 1.1s both; }
.la-variable:hover .la-variable__right, .la-variable.la-on .la-variable__right { animation: la-variable-right 1.1s both; }
.la-variable:hover .la-variable__x, .la-variable.la-on .la-variable__x { animation: la-variable-x 1.1s both; }
.la-variable:hover .la-variable__fx-seven, .la-variable.la-on .la-variable__fx-seven { animation: la-variable-seven 1.1s both; }
@keyframes la-variable-left {
  0% { transform: none; animation-timing-function: ease-out; }
  10% { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 23% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 60% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 73% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-variable-right {
  0% { transform: none; animation-timing-function: ease-out; }
  10% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 23% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 60% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 73% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-variable-x {
  0%, 14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: scale(.7); animation-timing-function: steps(1, start); }
  21%, 71% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, start); }
  72%, 73% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { opacity: 1; transform: none; }
}
@keyframes la-variable-seven {
  0%, 20% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, start); }
  21%, 23% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71% { opacity: 1; transform: scale(.7); animation-timing-function: steps(1, start); }
  72%, 100% { opacity: 0; transform: scale(.7); }
}
@media (prefers-reduced-motion: reduce) { .la-variable .la-variable__left, .la-variable .la-variable__right, .la-variable .la-variable__x, .la-variable .la-variable__fx-seven { animation: none !important; } }
`

export function VariableIcon({ size = 24, animate, className, ...props }: VariableIconProps) {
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
      className={`la-variable${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-variable__left" d="M8 21s-4-3-4-9 4-9 4-9" />
      <path className="la-variable__right" d="M16 3s4 3 4 9-4 9-4 9" />
      <path className="la-variable__fx-seven" d="M9 7.5h6L10.5 16.5" />
      <g className="la-variable__x">
        <line x1="15" x2="9" y1="9" y2="15" />
        <line x1="9" x2="15" y1="9" y2="15" />
      </g>
    </svg>
  )
}

export default VariableIcon
