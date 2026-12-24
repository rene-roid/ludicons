import type { SVGProps } from 'react'

export interface ChevronLastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On to the last page: two pages are leafed back, each one dealt off the bar while the chevron steps aside to make
// room; then the chevron winds up and rushes all the way on, sweeping both pages up onto the last one and knocking it
// on a little, and they ease home (chevron-first, mirrored).
const css = `
.la-chevron-last .la-chevron-last__fx-page { opacity: 0; }
.la-chevron-last:hover .la-chevron-last__bar, .la-chevron-last.la-on .la-chevron-last__bar { animation: la-chevron-last-bar 1.1s both; }
.la-chevron-last:hover .la-chevron-last__chevron, .la-chevron-last.la-on .la-chevron-last__chevron { animation: la-chevron-last-chevron 1.1s both; }
.la-chevron-last:hover .la-chevron-last__fx-page-1, .la-chevron-last.la-on .la-chevron-last__fx-page-1 { animation: la-chevron-last-page-1 1.1s both; }
.la-chevron-last:hover .la-chevron-last__fx-page-2, .la-chevron-last.la-on .la-chevron-last__fx-page-2 { animation: la-chevron-last-page-2 1.1s both; }
@keyframes la-chevron-last-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 22.73% { transform: translate(1.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 54.55% { transform: translate(2.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { transform: translate(2.5px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.82% { transform: translate(4.5px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.82% { transform: translate(4.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-chevron-last-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 22.73% { transform: translate(-2.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 42.73% { transform: translate(-5.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.91% { transform: translate(-5.9px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { transform: translate(4.1px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.82% { transform: translate(5.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.82% { transform: translate(5.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-chevron-last-page-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 22.73% { opacity: 1; transform: translate(-2.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 60.36% { opacity: 1; transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { opacity: 1; transform: translate(2.5px, 0px); animation-timing-function: steps(1, end); }
  62.82%, 100% { opacity: 0; transform: translate(2.5px, 0px); }
}
@keyframes la-chevron-last-page-2 {
  0% { opacity: 0; transform: translate(-2.8px, 0px); animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; transform: translate(-2.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 57.45% { opacity: 1; transform: translate(-5.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { opacity: 1; transform: translate(2.5px, 0px); animation-timing-function: steps(1, end); }
  62.82%, 100% { opacity: 0; transform: translate(2.5px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-last .la-chevron-last__bar, .la-chevron-last .la-chevron-last__chevron, .la-chevron-last .la-chevron-last__fx-page-1, .la-chevron-last .la-chevron-last__fx-page-2 { animation: none !important; } }
`

export function ChevronLastIcon({ size = 24, animate, className, ...props }: ChevronLastIconProps) {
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
      className={`la-chevron-last${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevron-last__bar" d="M17 6v12" />
      <path className="la-chevron-last__fx-page la-chevron-last__fx-page-1" d="M17 6v12" />
      <path className="la-chevron-last__fx-page la-chevron-last__fx-page-2" d="M17 6v12" />
      <path className="la-chevron-last__chevron" d="m7 18 6-6-6-6" />
    </svg>
  )
}

export default ChevronLastIcon
