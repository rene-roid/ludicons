import type { SVGProps } from 'react'

export interface MarginTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keep your distance: the box stretches out until it touches the top edge; then the margin inflates out of that
// edge like an airbag, solid black, shoves the box clear off it, and let go, leaving just the right amount of
// white space.
const css = `
.la-margin-top .la-margin-top__fx-top { opacity: 0; }
.la-margin-top:hover .la-margin-top__box, .la-margin-top.la-on .la-margin-top__box { animation: la-margin-top-box 1.15s both; }
.la-margin-top:hover .la-margin-top__fx-top, .la-margin-top.la-on .la-margin-top__fx-top { animation: la-margin-top-show-top 1.15s both; }
@keyframes la-margin-top-box {
  0% { x: 9px; y: 9px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.478% { x: 9px; y: 3px; width: 6px; height: 12px; animation-timing-function: linear; }
  31.304% { x: 9px; y: 3px; width: 6px; height: 12px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { x: 9px; y: 13.5px; width: 6px; height: 5.5px; animation-timing-function: linear; }
  63.478% { x: 9px; y: 13.5px; width: 6px; height: 5.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348%, 100% { x: 9px; y: 9px; width: 6px; height: 6px; }
}
@keyframes la-margin-top-show-top {
  0% { opacity: 0; y: 2px; height: 2px; animation-timing-function: steps(1, end); }
  30.435% { opacity: 1; y: 2px; height: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; y: 2px; height: 9px; animation-timing-function: linear; }
  63.478% { opacity: 1; y: 2px; height: 9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.348% { opacity: 1; y: 2px; height: 2px; animation-timing-function: steps(1, end); }
  84.435%, 100% { opacity: 0; y: 2px; height: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-margin-top .la-margin-top__box, .la-margin-top .la-margin-top__fx-top { animation: none !important; } }
`

export function MarginTopIcon({ size = 24, animate, className, ...props }: MarginTopIconProps) {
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
      className={`la-margin-top${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-margin-top__box" x="9" y="9" width="6" height="6" rx="1" />
      <path d="M3 3h18" />
      <rect className="la-margin-top__fx-top" x="2" y="2" width="20" height="2" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MarginTopIcon
