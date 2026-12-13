import type { SVGProps } from 'react'

export interface ChevronFirstIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Back to the start: the chevron winds well back, then rushes at the bar and smacks into it tip first, squashing
// against it while it shoves the bar back to the left; it springs off the bar, which then eases back
// into place, and it eases back to its own place.
// The chevron scales about its own tip, so the tip is where it meets the bar.
const css = `
.la-chevron-first .la-chevron-first__v { transform-box: view-box; transform-origin: 11px 12px; }
.la-chevron-first:hover .la-chevron-first__v, .la-chevron-first.la-on .la-chevron-first__v { animation: la-chevron-first-rush 1s both; }
.la-chevron-first:hover .la-chevron-first__bar, .la-chevron-first.la-on .la-chevron-first__bar { animation: la-chevron-first-shove 1s both; }
@keyframes la-chevron-first-rush {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateX(-2px) scale(1.1, .95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 50% { transform: translateX(-3.4px) scale(.82, 1.06); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translateX(-1.2px); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-chevron-first-shove {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 54% { transform: translateX(-1.4px); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-first .la-chevron-first__v, .la-chevron-first .la-chevron-first__bar { animation: none !important; } }
`

export function ChevronFirstIcon({ size = 24, animate, className, ...props }: ChevronFirstIconProps) {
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
      className={`la-chevron-first${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-first__v" d="m17 18-6-6 6-6" />
      <path className="la-chevron-first__bar" d="M7 6v12" />
    </svg>
  )
}

export default ChevronFirstIcon
