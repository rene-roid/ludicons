import type { SVGProps } from 'react'

export interface SearchCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hunting around: the magnifier sweeps to one side and to the other in a loop, swung by its handle; it finds a
// tag: the angle brackets part, a slash strikes down between them and the lens jolts, then they close up again.
const css = `
.la-search-code .la-search-code__swing { transform-box: view-box; transform-origin: 21px 21px; }
.la-search-code .la-search-code__fx-slash { opacity: 0; }
.la-search-code:hover .la-search-code__reach, .la-search-code.la-on .la-search-code__reach { animation: la-search-code-reach 1.15s both; }
.la-search-code:hover .la-search-code__swing, .la-search-code.la-on .la-search-code__swing { animation: la-search-code-swing 1.15s both; }
.la-search-code:hover .la-search-code__open, .la-search-code.la-on .la-search-code__open { animation: la-search-code-left 1.15s both; }
.la-search-code:hover .la-search-code__close, .la-search-code.la-on .la-search-code__close { animation: la-search-code-right 1.15s both; }
.la-search-code:hover .la-search-code__fx-slash, .la-search-code.la-on .la-search-code__fx-slash { animation: la-search-code-slash 1.15s both; }
@keyframes la-search-code-reach {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translate(1.6px, 1.6px); animation-timing-function: ease-in-out; }
  17% { transform: none; animation-timing-function: ease-out; }
  28.5% { transform: translate(-1.6px, -1.6px); animation-timing-function: ease-in; }
  40% { transform: none; animation-timing-function: ease-out; }
  47% { transform: translate(1.4px, 1.4px); animation-timing-function: ease-in-out; }
  54% { transform: none; }
  61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 70% { transform: translate(1.7px, 1.7px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-search-code-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-search-code-left {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 79% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-search-code-right {
  0%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59%, 79% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-search-code-slash {
  0%, 56% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  56.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%, 74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.8; animation-timing-function: steps(1, end); }
  79.5%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-search-code .la-search-code__reach, .la-search-code .la-search-code__swing, .la-search-code .la-search-code__open, .la-search-code .la-search-code__close, .la-search-code .la-search-code__fx-slash { animation: none !important; } }
`

export function SearchCodeIcon({ size = 24, animate, className, ...props }: SearchCodeIconProps) {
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
      className={`la-search-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-search-code__reach">
        <g className="la-search-code__swing">
          <path d="m21 21-4.3-4.3" />
          <circle cx="11" cy="11" r="8" />
          <path className="la-search-code__open" d="M9 8.5 7 11l2 2.5" />
          <path className="la-search-code__close" d="m13 13.5 2-2.5-2-2.5" />
          <path className="la-search-code__fx-slash" pathLength={1} strokeWidth={1.8} d="M12 8l-2 6" />
        </g>
      </g>
    </svg>
  )
}

export default SearchCodeIcon
