import type { SVGProps } from 'react'

export interface CodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Every kind of bracket there is: the two are squeezed together like a key being hit, and out jumps the next pair,
// curly, round, square, and the angle brackets again, one keystroke each.
const css = `
.la-code .la-code__fx-curly { opacity: 0; }
.la-code .la-code__fx-round { opacity: 0; }
.la-code .la-code__fx-square { opacity: 0; }
.la-code:hover .la-code__left, .la-code.la-on .la-code__left { animation: la-code-press-left 1.2s both; }
.la-code:hover .la-code__right, .la-code.la-on .la-code__right { animation: la-code-press-right 1.2s both; }
.la-code:hover .la-code__fx-curly, .la-code.la-on .la-code__fx-curly { animation: la-code-curly-show 1.2s both; }
.la-code:hover .la-code__fx-round, .la-code.la-on .la-code__fx-round { animation: la-code-round-show 1.2s both; }
.la-code:hover .la-code__fx-square, .la-code.la-on .la-code__fx-square { animation: la-code-square-show 1.2s both; }
.la-code:hover .la-code__angle, .la-code.la-on .la-code__angle { animation: la-code-angle 1.2s both; }
@keyframes la-code-press-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: translate(2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { transform: none; animation-timing-function: linear; }
  23.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17% { transform: translate(2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: linear; }
  45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.83% { transform: translate(2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5% { transform: translate(2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-code-press-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: translate(-2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.33% { transform: none; animation-timing-function: linear; }
  23.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.17% { transform: translate(-2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: linear; }
  45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.83% { transform: translate(-2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5% { transform: translate(-2.4px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-code-curly-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  29.17%, 100% { opacity: 0; }
}
@keyframes la-code-round-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.17% { opacity: 1; animation-timing-function: steps(1, end); }
  50.83%, 100% { opacity: 0; }
}
@keyframes la-code-square-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50.83% { opacity: 1; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 0; }
}
@keyframes la-code-angle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-code .la-code__left, .la-code .la-code__right, .la-code .la-code__fx-curly, .la-code .la-code__fx-round, .la-code .la-code__fx-square, .la-code .la-code__angle { animation: none !important; } }
`

export function CodeIcon({ size = 24, animate, className, ...props }: CodeIconProps) {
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
      className={`la-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-code__left">
        <path className="la-code__angle" d="m8 6-6 6 6 6" />
        <path className="la-code__fx-curly" d="M8.5 4.5H8a2.6 2.6 0 0 0-2.6 2.6v2.3A2.6 2.6 0 0 1 2.8 12a2.6 2.6 0 0 1 2.6 2.6v2.3A2.6 2.6 0 0 0 8 19.5h.5" />
        <path className="la-code__fx-round" d="M7.5 4.5a11 11 0 0 0 0 15" />
        <path className="la-code__fx-square" d="M8 4.5H3.5v15H8" />
      </g>
      <g className="la-code__right">
        <path className="la-code__angle" d="m16 18 6-6-6-6" />
        <path className="la-code__fx-curly" transform="matrix(-1 0 0 1 24 0)" d="M8.5 4.5H8a2.6 2.6 0 0 0-2.6 2.6v2.3A2.6 2.6 0 0 1 2.8 12a2.6 2.6 0 0 1 2.6 2.6v2.3A2.6 2.6 0 0 0 8 19.5h.5" />
        <path className="la-code__fx-round" transform="matrix(-1 0 0 1 24 0)" d="M7.5 4.5a11 11 0 0 0 0 15" />
        <path className="la-code__fx-square" transform="matrix(-1 0 0 1 24 0)" d="M8 4.5H3.5v15H8" />
      </g>
    </svg>
  )
}

export default CodeIcon
