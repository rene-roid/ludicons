import type { SVGProps } from 'react'

export interface ScanSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lens looks around inside the viewfinder: the brackets spread, the magnifier circles once through the
// whole frame, leaning as it goes, and they lock when it is back in the middle.
const css = `
.la-scan-search .la-scan-search__tl { --x: -1; --y: -1; }
.la-scan-search .la-scan-search__tr { --x: 1; --y: -1; }
.la-scan-search .la-scan-search__br { --x: 1; --y: 1; }
.la-scan-search .la-scan-search__bl { --x: -1; --y: 1; }
.la-scan-search .la-scan-search__lens { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-search:hover .la-scan-search__corner, .la-scan-search.la-on .la-scan-search__corner { animation: la-scan-search-lock 1.1s both; }
.la-scan-search:hover .la-scan-search__lens, .la-scan-search.la-on .la-scan-search__lens { animation: la-scan-search-roam 1.1s both; }
@keyframes la-scan-search-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-search-roam {
  0% { transform: none; }
  3.86% { transform: translate(-0.79px, -0.21px) rotate(-3.3deg); }
  7.71% { transform: translate(-1.92px, -1.30px) rotate(-8.2deg); }
  11.57% { transform: translate(-1.66px, -2.67px) rotate(-7.0deg); }
  15.43% { transform: translate(-0.17px, -3.10px) rotate(-0.7deg); }
  19.29% { transform: translate(1.49px, -2.77px) rotate(6.3deg); }
  23.14% { transform: translate(2.80px, -1.64px) rotate(11.9deg); }
  27% { transform: translate(3.30px, -0.00px) rotate(14.0deg); }
  30.86% { transform: translate(2.80px, 1.64px) rotate(11.9deg); }
  34.71% { transform: translate(1.49px, 2.77px) rotate(6.3deg); }
  38.57% { transform: translate(-0.17px, 3.10px) rotate(-0.7deg); }
  42.43% { transform: translate(-1.66px, 2.67px) rotate(-7.0deg); }
  46.29% { transform: translate(-1.92px, 1.30px) rotate(-8.2deg); }
  50.14% { transform: translate(-0.79px, 0.21px) rotate(-3.3deg); }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-search .la-scan-search__corner, .la-scan-search .la-scan-search__lens { animation: none !important; } }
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
        <circle cx="12" cy="12" r="3" />
        <path d="m16 16-1.9-1.9" />
      </g>
    </svg>
  )
}

export default ScanSearchIcon
