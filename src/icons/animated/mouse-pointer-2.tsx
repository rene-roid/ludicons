import type { SVGProps } from 'react'

export interface MousePointer2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pointing somewhere else: the pointer winds back, swings a quarter turn to aim at the opposite top corner, clicks
// there, pinching in to its tip and turning solid, and swings back to where it was. It turns about the centre of the
// circle round its three corners, so it stays in the frame.
const css = `
.la-mouse-pointer-2 .la-mouse-pointer-2__aim { transform-box: view-box; transform-origin: 10.7px 10.7px; }
.la-mouse-pointer-2 .la-mouse-pointer-2__press { transform-box: view-box; transform-origin: 3px 3px; }
.la-mouse-pointer-2 .la-mouse-pointer-2__fx-solid { opacity: 0; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__aim, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__aim { animation: la-mouse-pointer-2-aim 1.15s both; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__press, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__press { animation: la-mouse-pointer-2-press 1.15s both; }
.la-mouse-pointer-2:hover .la-mouse-pointer-2__fx-solid, .la-mouse-pointer-2.la-on .la-mouse-pointer-2__fx-solid { animation: la-mouse-pointer-2-click 1.15s steps(1, end) both; }
@keyframes la-mouse-pointer-2-aim {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  12% { transform: translate(1px, 1px) rotate(-12deg) scale(.96); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 62% { transform: translate(1.3px, 1.3px) rotate(90deg) scale(.95); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-2-press {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 56% { transform: scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-2-click {
  0% { opacity: 0; }
  44% { opacity: 1; }
  57%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-2 .la-mouse-pointer-2__aim, .la-mouse-pointer-2 .la-mouse-pointer-2__press, .la-mouse-pointer-2 .la-mouse-pointer-2__fx-solid { animation: none !important; } }
`

export function MousePointer2Icon({ size = 24, animate, className, ...props }: MousePointer2IconProps) {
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
      className={`la-mouse-pointer-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-pointer-2__aim">
        <g className="la-mouse-pointer-2__press">
          <path d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
          <path className="la-mouse-pointer-2__fx-solid" fill="currentColor" d="M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z" />
        </g>
      </g>
    </svg>
  )
}

export default MousePointer2Icon
