import type { SVGProps } from 'react'

export interface ScanHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heart-rate reading: the brackets spread to watch the heart, it thumps twice, lub-dub, and they lock in on the
// beat.
const css = `
.la-scan-heart .la-scan-heart__tl { --x: -1; --y: -1; }
.la-scan-heart .la-scan-heart__tr { --x: 1; --y: -1; }
.la-scan-heart .la-scan-heart__br { --x: 1; --y: 1; }
.la-scan-heart .la-scan-heart__bl { --x: -1; --y: 1; }
.la-scan-heart .la-scan-heart__heart { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-heart:hover .la-scan-heart__corner, .la-scan-heart.la-on .la-scan-heart__corner { animation: la-scan-heart-lock 1.1s both; }
.la-scan-heart:hover .la-scan-heart__heart, .la-scan-heart.la-on .la-scan-heart__heart { animation: la-scan-heart-beat 1.1s both; }
@keyframes la-scan-heart-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-heart-beat {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: scale(.88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19%, 22% { transform: scale(1.26); animation-timing-function: ease-in-out; }
  31% { transform: scale(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 43% { transform: scale(1.32); animation-timing-function: ease-in-out; }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-heart .la-scan-heart__corner, .la-scan-heart .la-scan-heart__heart { animation: none !important; } }
`

export function ScanHeartIcon({ size = 24, animate, className, ...props }: ScanHeartIconProps) {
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
      className={`la-scan-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-heart__corner la-scan-heart__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-heart__corner la-scan-heart__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-heart__corner la-scan-heart__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-heart__corner la-scan-heart__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path className="la-scan-heart__heart" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z" />
    </svg>
  )
}

export default ScanHeartIcon
