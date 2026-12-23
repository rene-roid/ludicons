import { type SVGProps, useId } from 'react'

export interface ImageUpscaleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Enlarged: the arrow winds back and shoots out into its corner, and the small picture grows after it until it fills
// the whole dashed frame; it stays full size for a beat, then shrinks back and the arrow comes out again. The line
// width is kept at 2 while the picture scales.
const css = `
.la-image-upscale .la-image-upscale__picture { transform-box: view-box; transform-origin: 3px 21px; }
.la-image-upscale:hover .la-image-upscale__picture, .la-image-upscale.la-on .la-image-upscale__picture { animation: la-image-upscale-grow 1.2s both; }
.la-image-upscale:hover .la-image-upscale__frame, .la-image-upscale.la-on .la-image-upscale__frame { animation: la-image-upscale-widen 1.2s both; }
.la-image-upscale:hover .la-image-upscale__arrow, .la-image-upscale.la-on .la-image-upscale__arrow { animation: la-image-upscale-shoot 1.2s both; }
.la-image-upscale:hover .la-image-upscale__tail, .la-image-upscale.la-on .la-image-upscale__tail { animation: la-image-upscale-spend 1.2s both; }
.la-image-upscale:hover .la-image-upscale__corner, .la-image-upscale.la-on .la-image-upscale__corner { animation: la-image-upscale-give-way 1.2s steps(1, end) both; }
@keyframes la-image-upscale-grow {
  0%, 20% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.7, 0, .6, 1); }
  42%, 58% { transform: scale(1.8); stroke-width: 1.111px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-image-upscale-widen {
  0%, 20% { x: 3px; y: 11px; width: 10px; height: 10px; rx: 1px; ry: 1px; animation-timing-function: cubic-bezier(.7, 0, .6, 1); }
  42%, 58% { x: 3px; y: 3px; width: 18px; height: 18px; rx: 2px; ry: 2px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86%, 100% { x: 3px; y: 11px; width: 10px; height: 10px; rx: 1px; ry: 1px; }
}
@keyframes la-image-upscale-shoot {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16%, 20% { transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 100% { transform: none; }
}
@keyframes la-image-upscale-spend {
  0%, 26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  38%, 64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-image-upscale-give-way {
  0% { opacity: 1; }
  40% { opacity: 0; }
  60%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-image-upscale .la-image-upscale__picture, .la-image-upscale .la-image-upscale__frame, .la-image-upscale .la-image-upscale__arrow, .la-image-upscale .la-image-upscale__tail, .la-image-upscale .la-image-upscale__corner { animation: none !important; } }
`

export function ImageUpscaleIcon({ size = 24, animate, className, ...props }: ImageUpscaleIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-image-upscale-inside-${uid}`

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
      className={`la-image-upscale${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={insideId}>
          <rect x="2" y="2" width="19.6" height="20" />
        </clipPath>
      </defs>
      <path d="M17 21h2a2 2 0 0 0 2-2" />
      <path d="M21 12v3" />
      <path d="M3 7V5a2 2 0 0 1 2-2" />
      <path d="M9 3h3" />
      <g className="la-image-upscale__arrow">
        <path className="la-image-upscale__corner" d="M16 3h5v5" />
        <path className="la-image-upscale__tail" pathLength={1} d="m21 3-5 5" />
      </g>
      <g clipPath={`url(#${insideId})`}>
        <path className="la-image-upscale__picture" d="m5 21 4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19" />
      </g>
      <rect className="la-image-upscale__frame" x="3" y="11" width="10" height="10" rx="1" />
    </svg>
  )
}

export default ImageUpscaleIcon
