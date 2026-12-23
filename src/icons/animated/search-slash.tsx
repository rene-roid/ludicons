import type { SVGProps } from 'react'

export interface SearchSlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hunting around: the magnifier sweeps to one side and to the other in a loop, swung by its handle, its slash
// wiped off the glass; nothing there: the slash strikes across and the lens is knocked back.
const css = `
.la-search-slash .la-search-slash__swing { transform-box: view-box; transform-origin: 21px 21px; }
.la-search-slash:hover .la-search-slash__reach, .la-search-slash.la-on .la-search-slash__reach { animation: la-search-slash-reach 1.15s both; }
.la-search-slash:hover .la-search-slash__swing, .la-search-slash.la-on .la-search-slash__swing { animation: la-search-slash-swing 1.15s both; }
.la-search-slash:hover .la-search-slash__slash, .la-search-slash.la-on .la-search-slash__slash { animation: la-search-slash-strike 1.15s both; }
@keyframes la-search-slash-reach {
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
@keyframes la-search-slash-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-search-slash-strike {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  2% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -0.9; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-search-slash .la-search-slash__reach, .la-search-slash .la-search-slash__swing, .la-search-slash .la-search-slash__slash { animation: none !important; } }
`

export function SearchSlashIcon({ size = 24, animate, className, ...props }: SearchSlashIconProps) {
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
      className={`la-search-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-search-slash__reach">
        <g className="la-search-slash__swing">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <path className="la-search-slash__slash" pathLength={1} d="m13.5 8.5-5 5" />
        </g>
      </g>
    </svg>
  )
}

export default SearchSlashIcon
