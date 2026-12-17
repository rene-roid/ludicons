import type { SVGProps } from 'react'

export interface CircleFadingPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then play: circle-fading-check's spin: the progress ring winds back, whirls a full turn the way its fading
// tail trails and slows to a stop. While it slows the play triangle is cocked back to the left, squashed against its
// flat side, 2u back; once the ring has stopped it kicks forward to the right, the way it points, stretching, travels
// over 4u, stops 1.5u clear of the ring, holds a beat and eases back into place.
// Every piece of the ring lies on the circle of radius 10 round (12, 12), so the turn never leaves the frame.
const css = `
.la-circle-fading-play .la-circle-fading-play__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-play:hover .la-circle-fading-play__ring, .la-circle-fading-play.la-on .la-circle-fading-play__ring { animation: la-circle-fading-play-spin 1.3s both; }
@keyframes la-circle-fading-play-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  60% { transform: rotate(-360deg); }
  60.01%, 100% { transform: none; }
}
.la-circle-fading-play .la-circle-fading-play__play { transform-box: view-box; transform-origin: 9px 12px; }
.la-circle-fading-play:hover .la-circle-fading-play__play, .la-circle-fading-play.la-on .la-circle-fading-play__play { animation: la-circle-fading-play-kick 1.3s both; }
@keyframes la-circle-fading-play-kick {
  0%, 30% { transform: none; animation-timing-function: ease-in-out; }
  58%, 60% { transform: translateX(-2px) scaleX(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translateX(2.2px) scaleX(1.04); animation-timing-function: ease-out; }
  72% { transform: translateX(2.3px); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-play .la-circle-fading-play__ring, .la-circle-fading-play .la-circle-fading-play__play { animation: none !important; } }
`

export function CircleFadingPlayIcon({ size = 24, animate, className, ...props }: CircleFadingPlayIconProps) {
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
      className={`la-circle-fading-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-fading-play__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <g className="la-circle-fading-play__play">
        <path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" />
      </g>
    </svg>
  )
}

export default CircleFadingPlayIcon
