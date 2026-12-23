import { type SVGProps, useId } from 'react'

export interface ImageUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploaded: the arrow ducks down into its own shaft while the sun sinks behind the mountain, then the arrow springs
// up and the sun shoots up into the sky with it; the arrow eases back down.
const css = `
.la-image-up:hover .la-image-up__arrow, .la-image-up.la-on .la-image-up__arrow { animation: la-image-up-leap 1.15s both; }
.la-image-up:hover .la-image-up__head, .la-image-up.la-on .la-image-up__head { animation: la-image-up-duck 1.15s both; }
.la-image-up:hover .la-image-up__shaft, .la-image-up.la-on .la-image-up__shaft { animation: la-image-up-shorten 1.15s both; }
.la-image-up:hover .la-image-up__sun, .la-image-up.la-on .la-image-up__sun { animation: la-image-up-day 1.15s both; }
@keyframes la-image-up-leap {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 62% { transform: translate(0px, -2.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-image-up-duck {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  28%, 38% { transform: translate(0px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-image-up-shorten {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .05; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  28%, 38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .595; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-image-up-day {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  30% { transform: translate(6px, 8.5px); animation-timing-function: steps(1, end); }
  38% { transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-up .la-image-up__arrow, .la-image-up .la-image-up__head, .la-image-up .la-image-up__shaft, .la-image-up .la-image-up__sun { animation: none !important; } }
`

export function ImageUpIcon({ size = 24, animate, className, ...props }: ImageUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-up-sky-${uid}`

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
      className={`la-image-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is out of sight behind the mountain and below the bottom of the picture */}
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="white" stroke="none" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21h15z" fill="black" stroke="none" />
        </mask>
      </defs>
      <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
      <g mask={`url(#${skyId})`}>
        <circle className="la-image-up__sun" cx="9" cy="9" r="2" />
      </g>
      <g className="la-image-up__arrow">
        <path className="la-image-up__head" d="m14 19.5 3-3 3 3" />
        <path className="la-image-up__shaft" pathLength={1} d="M17 22v-5.5" />
      </g>
    </svg>
  )
}

export default ImageUpIcon
