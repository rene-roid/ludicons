import type { SVGProps } from 'react'

export interface SquareFunctionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A function call: the crossbar is the argument. It draws back to the left, taking the letter with it, then is shot
// through the stem to come out on the right, and the f leans over with the blow before both slide back.
const css = `
.la-square-function .la-square-function__f { transform-box: view-box; transform-origin: 10.5px 17px; }
.la-square-function:hover .la-square-function__f, .la-square-function.la-on .la-square-function__f { animation: la-square-function-lean .95s both; }
.la-square-function:hover .la-square-function__bar, .la-square-function.la-on .la-square-function__bar { animation: la-square-function-shoot .95s both; }
@keyframes la-square-function-lean {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 31% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 52% { transform: rotate(13deg); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-square-function-shoot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 31% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41%, 52% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-function .la-square-function__f, .la-square-function .la-square-function__bar { animation: none !important; } }
`

export function SquareFunctionIcon({ size = 24, animate, className, ...props }: SquareFunctionIconProps) {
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
      className={`la-square-function${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <g className="la-square-function__f">
        <path d="M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3" />
        <path className="la-square-function__bar" d="M9 11.2h5.7" />
      </g>
    </svg>
  )
}

export default SquareFunctionIcon
