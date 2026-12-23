import type { SVGProps } from 'react'

export interface CircleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snaps to attention: the exclamation mark nods off, its stem tipping slowly over to the right about its dot, and
// slumps there a beat; then it wakes with a start: the stem whips upright and the whole mark jumps off the ground,
// hangs, and drops back onto its spot, sinking a touch with the landing before it stands still. The stem turns about
// the dot's centre and both keep their size; at the top of the jump the cap stays 1.6u clear of the ring.
const css = `
.la-circle-exclamation-point .la-circle-exclamation-point__stem { transform-box: view-box; transform-origin: 12px 16px; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__stem, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__stem { animation: la-circle-exclamation-point-nod 1.1s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__mark, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__mark { animation: la-circle-exclamation-point-jump 1.1s both; }
@keyframes la-circle-exclamation-point-nod {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  30%, 42% { transform: rotate(58deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-circle-exclamation-point-jump {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  56%, 62% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71%, 75% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-exclamation-point .la-circle-exclamation-point__stem, .la-circle-exclamation-point .la-circle-exclamation-point__mark { animation: none !important; } }
`

export function CircleExclamationPointIcon({ size = 24, animate, className, ...props }: CircleExclamationPointIconProps) {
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
      className={`la-circle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <g className="la-circle-exclamation-point__mark">
        <line className="la-circle-exclamation-point__stem" x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </g>
    </svg>
  )
}

export default CircleExclamationPointIcon
