import { type SVGProps } from 'react'

export interface BalloonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blown up: the balloon lets its air out and sinks down to the knot, then is blown up again in two breaths, back to
// full size.
const css = `
.la-balloon .la-balloon__body { transform-box: view-box; transform-origin: 12px 16px;; }
.la-balloon:hover .la-balloon__body, .la-balloon.la-on .la-balloon__body { animation: la-balloon-breaths 1.1s both; }
@keyframes la-balloon-breaths {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 32% { transform: scale(.4); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52%, 57% { transform: scale(.72); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-balloon .la-balloon__body { animation: none !important; } }
`

export function BalloonIcon({ size = 24, animate, className, ...props }: BalloonIconProps) {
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
      className={`la-balloon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 16v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1" />
      <g className="la-balloon__body">
        <path d="M18 8c0 4-3.5 8-6 8s-6-4-6-8a6 6 0 0 1 12 0" />
        <path d="M12 6a2 2 0 0 1 2 2" />
      </g>
    </svg>
  )
}

export default BalloonIcon
