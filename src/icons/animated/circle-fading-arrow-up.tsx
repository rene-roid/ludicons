import type { SVGProps } from 'react'

export interface CircleFadingArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then up: circle-fading-check's spin: the progress ring winds back, whirls a full turn the way its fading
// tail trails and slows to a stop. While it slows the arrow is pulled down, loading up; once the ring has stopped
// it shoots up, stretching, stops a unit clear of the ring, holds a beat and eases back down into place.
// Every piece of the ring lies on the circle of radius 10 round (12, 12), so the turn never leaves the frame.
const css = `
.la-circle-fading-arrow-up .la-circle-fading-arrow-up__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__ring, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__ring { animation: la-circle-fading-arrow-up-spin 1.3s both; }
@keyframes la-circle-fading-arrow-up-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  60% { transform: rotate(-360deg); }
  60.01%, 100% { transform: none; }
}
.la-circle-fading-arrow-up .la-circle-fading-arrow-up__arrow { transform-box: view-box; transform-origin: 12px 16px; }
.la-circle-fading-arrow-up:hover .la-circle-fading-arrow-up__arrow, .la-circle-fading-arrow-up.la-on .la-circle-fading-arrow-up__arrow { animation: la-circle-fading-arrow-up-launch 1.3s both; }
@keyframes la-circle-fading-arrow-up-launch {
  0%, 30% { transform: none; animation-timing-function: ease-in-out; }
  58%, 60% { transform: translateY(1.6px) scaleY(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translateY(-3px) scaleY(1.05); animation-timing-function: ease-out; }
  72% { transform: translateY(-3.1px); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-arrow-up .la-circle-fading-arrow-up__ring, .la-circle-fading-arrow-up .la-circle-fading-arrow-up__arrow { animation: none !important; } }
`

export function CircleFadingArrowUpIcon({ size = 24, animate, className, ...props }: CircleFadingArrowUpIconProps) {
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
      className={`la-circle-fading-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-fading-arrow-up__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <g className="la-circle-fading-arrow-up__arrow">
        <path d="m16 12-4-4-4 4" />
        <path d="M12 16V8" />
      </g>
    </svg>
  )
}

export default CircleFadingArrowUpIcon
