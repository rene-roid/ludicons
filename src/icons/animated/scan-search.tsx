import { type SVGProps } from 'react'

export interface ScanSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking for it: the brackets spread, the magnifier looks in one corner, swings over to the other, and comes
// back to the middle, where it finds it: the brackets snap in on the lens and it lights up solid.
const css = `
.la-scan-search .la-scan-search__tl { --x: -1; --y: -1; }
.la-scan-search .la-scan-search__tr { --x: 1; --y: -1; }
.la-scan-search .la-scan-search__br { --x: 1; --y: 1; }
.la-scan-search .la-scan-search__bl { --x: -1; --y: 1; }
.la-scan-search:hover .la-scan-search__corner, .la-scan-search.la-on .la-scan-search__corner { animation: la-scan-search-corner 1s both; }
.la-scan-search:hover .la-scan-search__lens, .la-scan-search.la-on .la-scan-search__lens { animation: la-scan-search-lens 1s both; }
.la-scan-search:hover .la-scan-search__ring, .la-scan-search.la-on .la-scan-search__ring { animation: la-scan-search-ring 1s both; }
@keyframes la-scan-search-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 53% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59%, 74% { transform: translate(calc(var(--x) * -1.7px), calc(var(--y) * -1.7px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-scan-search-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: translate(-3px, -2.4px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  30% { transform: translate(0px, -3.4px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  42% { transform: translate(2.2px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-scan-search-ring {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  59% { fill: currentColor; animation-timing-function: steps(1, end); }
  79%, 100% { fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-search .la-scan-search__corner, .la-scan-search .la-scan-search__lens, .la-scan-search .la-scan-search__ring { animation: none !important; } }
`

export function ScanSearchIcon({ size = 24, animate, className, ...props }: ScanSearchIconProps) {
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
      className={`la-scan-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-search__corner la-scan-search__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-search__corner la-scan-search__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-search__corner la-scan-search__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-search__corner la-scan-search__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g className="la-scan-search__lens">
        <circle className="la-scan-search__ring" cx="12" cy="12" r="3" />
        <path d="m16 16-1.9-1.9" />
      </g>
    </svg>
  )
}

export default ScanSearchIcon
