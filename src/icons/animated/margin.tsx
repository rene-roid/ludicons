import type { SVGProps } from 'react'

export interface MarginIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keep your distance: the box swells until it fills the whole page; then the margins inflate out of all four edges
// like airbags, solid black, and squeeze it down to a little square, and let go, leaving just the right amount of
// white space.
const css = `
.la-margin .la-margin__fx-top, .la-margin .la-margin__fx-right, .la-margin .la-margin__fx-bottom, .la-margin .la-margin__fx-left { opacity: 0; }
.la-margin:hover .la-margin__box, .la-margin.la-on .la-margin__box { animation: la-margin-box 1.15s both; }
.la-margin:hover .la-margin__fx-top, .la-margin.la-on .la-margin__fx-top { animation: la-margin-show-top 1.15s both; }
.la-margin:hover .la-margin__fx-right, .la-margin.la-on .la-margin__fx-right { animation: la-margin-show-right 1.15s both; }
.la-margin:hover .la-margin__fx-bottom, .la-margin.la-on .la-margin__fx-bottom { animation: la-margin-show-bottom 1.15s both; }
.la-margin:hover .la-margin__fx-left, .la-margin.la-on .la-margin__fx-left { animation: la-margin-show-left 1.15s both; }
@keyframes la-margin-box {
  0% { x: 9px; y: 9px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.478% { x: 3px; y: 3px; width: 18px; height: 18px; animation-timing-function: linear; }
  31.304% { x: 3px; y: 3px; width: 18px; height: 18px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { x: 10px; y: 10px; width: 4px; height: 4px; animation-timing-function: linear; }
  63.478% { x: 10px; y: 10px; width: 4px; height: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348%, 100% { x: 9px; y: 9px; width: 6px; height: 6px; }
}
@keyframes la-margin-show-top {
  0% { opacity: 0; y: 2px; height: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; y: 2px; height: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; y: 2px; height: 4.5px; animation-timing-function: linear; }
  63.478% { opacity: 1; y: 2px; height: 4.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; y: 2px; height: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; y: 2px; height: 2px; }
}
@keyframes la-margin-show-right {
  0% { opacity: 0; x: 20px; width: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; x: 20px; width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; x: 17.5px; width: 4.5px; animation-timing-function: linear; }
  63.478% { opacity: 1; x: 17.5px; width: 4.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; x: 20px; width: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; x: 20px; width: 2px; }
}
@keyframes la-margin-show-bottom {
  0% { opacity: 0; y: 20px; height: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; y: 20px; height: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; y: 17.5px; height: 4.5px; animation-timing-function: linear; }
  63.478% { opacity: 1; y: 17.5px; height: 4.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; y: 20px; height: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; y: 20px; height: 2px; }
}
@keyframes la-margin-show-left {
  0% { opacity: 0; x: 2px; width: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; x: 2px; width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; x: 2px; width: 4.5px; animation-timing-function: linear; }
  63.478% { opacity: 1; x: 2px; width: 4.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; x: 2px; width: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; x: 2px; width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-margin .la-margin__box, .la-margin .la-margin__fx-top, .la-margin .la-margin__fx-right, .la-margin .la-margin__fx-bottom, .la-margin .la-margin__fx-left { animation: none !important; } }
`

export function MarginIcon({ size = 24, animate, className, ...props }: MarginIconProps) {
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
      className={`la-margin${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin__box" x="9" y="9" width="6" height="6" rx="1" />
      <path d="M6 3h12" />
      <rect className="la-margin__fx-top" x="5" y="2" width="14" height="2" rx="1" fill="currentColor" stroke="none" />
      <path d="M21 6v12" />
      <rect className="la-margin__fx-right" x="20" y="5" width="2" height="14" rx="1" fill="currentColor" stroke="none" />
      <path d="M6 21h12" />
      <rect className="la-margin__fx-bottom" x="5" y="20" width="14" height="2" rx="1" fill="currentColor" stroke="none" />
      <path d="M3 6v12" />
      <rect className="la-margin__fx-left" x="2" y="5" width="2" height="14" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MarginIcon
