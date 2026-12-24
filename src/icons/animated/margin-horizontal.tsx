import type { SVGProps } from 'react'

export interface MarginHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keep your distance: the box stretches out until it touches the edges on both sides; then the margins inflate out
// of the left and the right edge like airbags, solid black, and squeeze it flat between them, and let go, leaving
// just the right amount of white space.
const css = `
.la-margin-horizontal .la-margin-horizontal__fx-left, .la-margin-horizontal .la-margin-horizontal__fx-right { opacity: 0; }
.la-margin-horizontal:hover .la-margin-horizontal__box, .la-margin-horizontal.la-on .la-margin-horizontal__box { animation: la-margin-horizontal-box 1.15s both; }
.la-margin-horizontal:hover .la-margin-horizontal__fx-left, .la-margin-horizontal.la-on .la-margin-horizontal__fx-left { animation: la-margin-horizontal-show-left 1.15s both; }
.la-margin-horizontal:hover .la-margin-horizontal__fx-right, .la-margin-horizontal.la-on .la-margin-horizontal__fx-right { animation: la-margin-horizontal-show-right 1.15s both; }
@keyframes la-margin-horizontal-box {
  0% { x: 9px; y: 9px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.478% { x: 3px; y: 9px; width: 18px; height: 6px; animation-timing-function: linear; }
  31.304% { x: 3px; y: 9px; width: 18px; height: 6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { x: 10px; y: 9px; width: 4px; height: 6px; animation-timing-function: linear; }
  63.478% { x: 10px; y: 9px; width: 4px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348%, 100% { x: 9px; y: 9px; width: 6px; height: 6px; }
}
@keyframes la-margin-horizontal-show-left {
  0% { opacity: 0; x: 2px; width: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; x: 2px; width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; x: 2px; width: 4.5px; animation-timing-function: linear; }
  63.478% { opacity: 1; x: 2px; width: 4.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; x: 2px; width: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; x: 2px; width: 2px; }
}
@keyframes la-margin-horizontal-show-right {
  0% { opacity: 0; x: 20px; width: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; x: 20px; width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; x: 17.5px; width: 4.5px; animation-timing-function: linear; }
  63.478% { opacity: 1; x: 17.5px; width: 4.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; x: 20px; width: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; x: 20px; width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-horizontal .la-margin-horizontal__box, .la-margin-horizontal .la-margin-horizontal__fx-left, .la-margin-horizontal .la-margin-horizontal__fx-right { animation: none !important; } }
`

export function MarginHorizontalIcon({ size = 24, animate, className, ...props }: MarginHorizontalIconProps) {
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
      className={`la-margin-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-horizontal__box" x="9" y="9" width="6" height="6" rx="1" />
      <path d="M3 3v18" />
      <rect className="la-margin-horizontal__fx-left" x="2" y="2" width="2" height="20" rx="1" fill="currentColor" stroke="none" />
      <path d="M21 3v18" />
      <rect className="la-margin-horizontal__fx-right" x="20" y="2" width="2" height="20" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MarginHorizontalIcon
