import type { SVGProps } from 'react'

export interface ImageSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Conjured up: the big sparkle dives down to the foot of the mountain as the ridge vanishes, then runs up along it
// like a wand, drawing the mountain behind it, and flies off the summit back to its corner while the far slope runs
// down on its own. The small sparkle twinkles as it passes.
const css = `
.la-image-sparkles .la-image-sparkles__small { transform-box: view-box; transform-origin: 14px 3px; }
.la-image-sparkles:hover .la-image-sparkles__big, .la-image-sparkles.la-on .la-image-sparkles__big { animation: la-image-sparkles-wand 1.25s both; }
.la-image-sparkles:hover .la-image-sparkles__hill, .la-image-sparkles.la-on .la-image-sparkles__hill { animation: la-image-sparkles-draw 1.25s both; }
.la-image-sparkles:hover .la-image-sparkles__small, .la-image-sparkles.la-on .la-image-sparkles__small { animation: la-image-sparkles-twinkle 1.25s both; }
@keyframes la-image-sparkles-wand {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  28%, 30% { transform: translate(-10.8px, 11.8px); animation-timing-function: linear; }
  54.2% { transform: translate(-4.91px, 5.91px); animation-timing-function: linear; }
  58.3% { transform: translate(-3.5px, 5.33px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-image-sparkles-draw {
  0%, 3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.005; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.005; animation-timing-function: linear; }
  54.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .635; animation-timing-function: cubic-bezier(.3, .4, .4, 1); }
  74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-image-sparkles-twinkle {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  88%, 99.9% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-sparkles .la-image-sparkles__big, .la-image-sparkles .la-image-sparkles__hill, .la-image-sparkles .la-image-sparkles__small { animation: none !important; } }
`

export function ImageSparklesIcon({ size = 24, animate, className, ...props }: ImageSparklesIconProps) {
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
      className={`la-image-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 11.873V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path className="la-image-sparkles__hill" pathLength={1} d="m6 21 9.086-9.086a2 2 0 0 1 2.828 0L21 15" />
      <circle cx="9" cy="9" r="2" />
      <g className="la-image-sparkles__small">
        <path d="M13 3h2" />
        <path d="M14 2v2" />
      </g>
      <g className="la-image-sparkles__big">
        <path d="M18 6h4" />
        <path d="M20 4v4" />
      </g>
    </svg>
  )
}

export default ImageSparklesIcon
