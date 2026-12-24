import type { SVGProps } from 'react'

export interface ChevronFirstIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Back to page one: two pages are leafed forward, each one dealt off the bar while the chevron steps on to make room;
// then the chevron winds up and rushes all the way back, sweeping both pages up onto the first one and knocking it on
// a little, and they ease home.
const css = `
.la-chevron-first .la-chevron-first__fx-page { opacity: 0; }
.la-chevron-first:hover .la-chevron-first__bar, .la-chevron-first.la-on .la-chevron-first__bar { animation: la-chevron-first-bar 1.1s both; }
.la-chevron-first:hover .la-chevron-first__chevron, .la-chevron-first.la-on .la-chevron-first__chevron { animation: la-chevron-first-chevron 1.1s both; }
.la-chevron-first:hover .la-chevron-first__fx-page-1, .la-chevron-first.la-on .la-chevron-first__fx-page-1 { animation: la-chevron-first-page-1 1.1s both; }
.la-chevron-first:hover .la-chevron-first__fx-page-2, .la-chevron-first.la-on .la-chevron-first__fx-page-2 { animation: la-chevron-first-page-2 1.1s both; }
@keyframes la-chevron-first-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 22.73% { transform: translate(-1.2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 54.55% { transform: translate(-2.5px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { transform: translate(-2.5px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.82% { transform: translate(-4.5px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.82% { transform: translate(-4.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-chevron-first-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.45% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 22.73% { transform: translate(2.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 42.73% { transform: translate(5.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.91% { transform: translate(5.9px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { transform: translate(-4.1px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.82% { transform: translate(-5.3px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.82% { transform: translate(-5.3px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-chevron-first-page-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 22.73% { opacity: 1; transform: translate(2.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 60.36% { opacity: 1; transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { opacity: 1; transform: translate(-2.5px, 0px); animation-timing-function: steps(1, end); }
  62.82%, 100% { opacity: 0; transform: translate(-2.5px, 0px); }
}
@keyframes la-chevron-first-page-2 {
  0% { opacity: 0; transform: translate(2.8px, 0px); animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; transform: translate(2.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 57.45% { opacity: 1; transform: translate(5.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.73% { opacity: 1; transform: translate(-2.5px, 0px); animation-timing-function: steps(1, end); }
  62.82%, 100% { opacity: 0; transform: translate(-2.5px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-chevron-first .la-chevron-first__bar, .la-chevron-first .la-chevron-first__chevron, .la-chevron-first .la-chevron-first__fx-page-1, .la-chevron-first .la-chevron-first__fx-page-2 { animation: none !important; } }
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
      <path className="la-chevron-first__bar" d="M7 6v12" />
      <path className="la-chevron-first__fx-page la-chevron-first__fx-page-1" d="M7 6v12" />
      <path className="la-chevron-first__fx-page la-chevron-first__fx-page-2" d="M7 6v12" />
      <path className="la-chevron-first__chevron" d="m17 18-6-6 6-6" />
    </svg>
  )
}

export default ChevronFirstIcon
