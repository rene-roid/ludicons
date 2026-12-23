import type { SVGProps } from 'react'

export interface HandbagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The handle flops down over the front of the bag with a slap, then it is snatched back up, the bag swings
// from the hand and is set down with a thud.
const css = `
.la-handbag .la-handbag__bag { transform-box: view-box; transform-origin: 12px 12px; }
.la-handbag .la-handbag__handle { transform-box: view-box; transform-origin: 12px 11px; }
.la-handbag:hover .la-handbag__bag, .la-handbag.la-on .la-handbag__bag { animation: la-handbag-bag 1.1s both; }
.la-handbag:hover .la-handbag__handle, .la-handbag.la-on .la-handbag__handle { animation: la-handbag-handle 1.1s both; }
@keyframes la-handbag-bag {
  0% { transform: none; animation-timing-function: step-end; }
  14% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 38% { transform: none; animation-timing-function: ease-in-out; }
  52%, 57% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68%, 74% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-handbag-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 34% { transform: scaleY(-.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-handbag .la-handbag__bag, .la-handbag .la-handbag__handle { animation: none !important; } }
`

export function HandbagIcon({ size = 24, animate, className, ...props }: HandbagIconProps) {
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
      className={`la-handbag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-handbag__bag">
        <path d="M2.048 18.566A2 2 0 0 0 4 21h16a2 2 0 0 0 1.952-2.434l-2-9A2 2 0 0 0 18 8H6a2 2 0 0 0-1.952 1.566z" />
        <path className="la-handbag__handle" d="M8 11V6a4 4 0 0 1 8 0v5" />
      </g>
    </svg>
  )
}

export default HandbagIcon
