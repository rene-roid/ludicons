import type { SVGProps } from 'react'

export interface DuckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Quack, quack: the duck rears its chest up from its tail and throws its head back as the bill snaps open wide, twice,
// then settles back down. The bill is one path, so it opens as two __fx jaws, the exact halves split at the tip, each hinged
// where it meets the head.
const css = `
.la-duck .la-duck__duck { transform-box: view-box; transform-origin: 3px 13px; }
.la-duck .la-duck__fx-upper { transform-box: view-box; transform-origin: 17.744px 6px; }
.la-duck .la-duck__fx-lower { transform-box: view-box; transform-origin: 17.242px 10px; }
.la-duck .la-duck__fx-upper, .la-duck .la-duck__fx-lower { opacity: 0; }
.la-duck:hover .la-duck__duck, .la-duck.la-on .la-duck__duck { animation: la-duck-rear 1.1s both; }
.la-duck:hover .la-duck__bill, .la-duck.la-on .la-duck__bill { animation: la-duck-bill 1.1s both; }
.la-duck:hover .la-duck__fx-upper, .la-duck.la-on .la-duck__fx-upper { animation: la-duck-upper 1.1s both; }
.la-duck:hover .la-duck__fx-lower, .la-duck.la-on .la-duck__fx-lower { animation: la-duck-lower 1.1s both; }
@keyframes la-duck-rear {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  13% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 37% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 58% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-duck-bill {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13% { opacity: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-duck-upper {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 22% { opacity: 1; transform: rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 46% { opacity: 1; transform: rotate(-27deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  56% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-duck-lower {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 22% { opacity: 1; transform: rotate(32deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 37% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41%, 46% { opacity: 1; transform: rotate(36deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  56% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-duck .la-duck__duck, .la-duck .la-duck__bill, .la-duck .la-duck__fx-upper, .la-duck .la-duck__fx-lower { animation: none !important; } }
`

export function DuckIcon({ size = 24, animate, className, ...props }: DuckIconProps) {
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
      className={`la-duck${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-duck__duck">
        <path d="M14 7.5h.01" />
        <path className="la-duck__bill" d="M17.744 6H20a2 2 0 0 1 0 4h-2.758" />
        <path className="la-duck__fx-upper" d="M17.744 6H20a2 2 0 0 1 2 2" />
        <path className="la-duck__fx-lower" d="M22 8a2 2 0 0 1-2 2h-2.758" />
        <path d="M9 18H7a5 5 0 0 1-5-5 1 1 0 0 1 1-1h7.5a.5.5 0 0 0 .3-.9 4.5 4.5 0 1 1 5.117.197A4.75 4.75 0 0 1 20 16a8 6 0 0 1-15.87 1.1" />
      </g>
    </svg>
  )
}

export default DuckIcon
