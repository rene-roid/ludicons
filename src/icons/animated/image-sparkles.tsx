import { type SVGProps, useId } from 'react'

export interface ImageSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The picture is made anew: the sun goes down, the mountain is drawn back in under the sparkles and they dwindle to a
// glint; then they flare up one after the other, the mountain runs out from beneath them and the sun rises over it.
const css = `
.la-image-sparkles .la-image-sparkles__small { transform-box: view-box; transform-origin: 14px 3px; }
.la-image-sparkles .la-image-sparkles__big { transform-box: view-box; transform-origin: 20px 6px; }
.la-image-sparkles:hover .la-image-sparkles__sun, .la-image-sparkles.la-on .la-image-sparkles__sun { animation: la-image-sparkles-sun 1.05s both; }
.la-image-sparkles:hover .la-image-sparkles__ridge, .la-image-sparkles.la-on .la-image-sparkles__ridge { animation: la-image-sparkles-ridge 1.05s both; }
.la-image-sparkles:hover .la-image-sparkles__big, .la-image-sparkles.la-on .la-image-sparkles__big { animation: la-image-sparkles-big 1.05s both; }
.la-image-sparkles:hover .la-image-sparkles__small, .la-image-sparkles.la-on .la-image-sparkles__small { animation: la-image-sparkles-small 1.05s both; }
@keyframes la-image-sparkles-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  24% { transform: translate(6px, 8.5px); animation-timing-function: steps(1, end); }
  58% { transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-image-sparkles-ridge {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: .025; animation-timing-function: steps(1, end); }
  12% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  36%, 42% { stroke-dasharray: 1.05 3; stroke-dashoffset: -.998; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  69%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-image-sparkles-big {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32%, 36% { transform: scale(.3); animation-timing-function: cubic-bezier(.3, .4, .2, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-image-sparkles-small {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 48% { transform: scale(.3); animation-timing-function: cubic-bezier(.3, .4, .2, 1); }
  68%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-sparkles .la-image-sparkles__sun, .la-image-sparkles .la-image-sparkles__ridge, .la-image-sparkles .la-image-sparkles__big, .la-image-sparkles .la-image-sparkles__small { animation: none !important; } }
`

export function ImageSparklesIcon({ size = 24, animate, className, ...props }: ImageSparklesIconProps) {
  const id = `la-image-sparkles-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-sky`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="#fff" stroke="none" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21h15z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-image-sparkles__small">
        <path d="M13 3h2" />
        <path d="M14 2v2" />
      </g>
      <g className="la-image-sparkles__big">
        <path d="M18 6h4" />
        <path d="M20 4v4" />
      </g>
      <path d="M21 11.873V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path className="la-image-sparkles__ridge" pathLength={1} d="m6 21 9.086-9.086a2 2 0 0 1 2.828 0L21 15" />
      <g mask={`url(#${id}-sky)`}>
        <circle className="la-image-sparkles__sun" cx="9" cy="9" r="2" />
      </g>
    </svg>
  )
}

export default ImageSparklesIcon
