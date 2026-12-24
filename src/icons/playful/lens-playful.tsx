import { type SVGProps, useId } from 'react'

export interface LensPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming in: a duck far away is brought closer, and closer again, until its face fills the whole lens; it notices,
// looks straight at you and blinks. Then the lens zooms back out and there is only the glass.
const css = `
.la-lens-playful .la-lens-playful__fx-duck { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-lens-playful .la-lens-playful__fx-duck-lid { transform-box: view-box; transform-origin: 0 -.3px; }
.la-lens-playful:hover .la-lens-playful__shine, .la-lens-playful.la-on .la-lens-playful__shine { animation: la-lens-playful-shine 1.3s both; }
.la-lens-playful:hover .la-lens-playful__spot, .la-lens-playful.la-on .la-lens-playful__spot { animation: la-lens-playful-spot 1.3s steps(1, end) both; }
.la-lens-playful:hover .la-lens-playful__fx-duck, .la-lens-playful.la-on .la-lens-playful__fx-duck { animation: la-lens-playful-zoom 1.3s both; }
.la-lens-playful:hover .la-lens-playful__fx-duck-look, .la-lens-playful.la-on .la-lens-playful__fx-duck-look { animation: la-lens-playful-look 1.3s both; }
.la-lens-playful:hover .la-lens-playful__fx-duck-lid, .la-lens-playful.la-on .la-lens-playful__fx-duck-lid { animation: la-lens-playful-blink 1.3s both; }
@keyframes la-lens-playful-shine {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.69% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  7.77% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  83.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-lens-playful-spot {
  0% { opacity: 1; }
  4.62% { opacity: 0; }
  90.77% { opacity: 1; }
}
@keyframes la-lens-playful-zoom {
  0% { opacity: 0; transform: translate(13.2px, 11.5px) scale(0.15); animation-timing-function: steps(1, end); }
  6.92% { opacity: 1; transform: translate(13.2px, 11.5px) scale(0.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.38% { opacity: 1; transform: translate(13.6px, 11px) scale(0.5); animation-timing-function: linear; }
  24.62% { opacity: 1; transform: translate(13.6px, 11px) scale(0.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.31% { opacity: 1; transform: translate(14.8px, 9.4px) scale(1); animation-timing-function: linear; }
  41.54% { opacity: 1; transform: translate(14.8px, 9.4px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.77% { opacity: 1; transform: translate(10.6px, 11.6px) scale(2.5); animation-timing-function: linear; }
  76.15% { opacity: 1; transform: translate(10.6px, 11.6px) scale(2.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.62% { opacity: 1; transform: translate(13.2px, 11.5px) scale(0.15); animation-timing-function: steps(1, end); }
  84.69% { opacity: 0; transform: translate(13.2px, 11.5px) scale(0.15); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(13.2px, 11.5px) scale(0.15); }
}
@keyframes la-lens-playful-look {
  0% { transform: translateX(.35px); animation-timing-function: linear; }
  53.85% { transform: translateX(.35px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.46% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-lens-playful-blink {
  0% { transform: none; animation-timing-function: linear; }
  63.85% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.92% { transform: scaleY(.12); animation-timing-function: linear; }
  69.23% { transform: scaleY(.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.31% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-lens-playful .la-lens-playful__shine, .la-lens-playful .la-lens-playful__spot, .la-lens-playful .la-lens-playful__fx-duck, .la-lens-playful .la-lens-playful__fx-duck-look, .la-lens-playful .la-lens-playful__fx-duck-lid { animation: none !important; } }
`

export function LensPlayfulIcon({ size = 24, animate, className, ...props }: LensPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const glassId = `la-lens-playful-glass-${uid}`
  const eyeId = `la-lens-playful-eye-${uid}`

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
      className={`la-lens-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={glassId}>
          <circle cx="12" cy="12" r="8.200" />
        </clipPath>
        <mask id={eyeId} maskUnits="userSpaceOnUse" x="-12" y="-6" width="24" height="24">
          <rect x="-12" y="-6" width="24" height="24" fill="white" stroke="none" />
          <g className="la-lens-playful__fx-duck-lid">
            <path fill="black" stroke="none" d="M-0.45 -0.3a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0z" />
            <path className="la-lens-playful__fx-duck-look" fill="white" stroke="none" d="M0.05 -0.3a0.45 0.45 0 1 0 0.9 0a0.45 0.45 0 1 0 -0.9 0z" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${glassId})`}>
        <g className="la-lens-playful__fx-duck">
          <path className="la-lens-playful__fx-duck-body" fill="currentColor" stroke="none" mask={`url(#${eyeId})`} d="M-2.5 0A2.5 2.5 0 0 1 2.3-.9L4.6.1a.5.5 0 0 1-.1.95L2.2 1.3C2 2.1 1.5 2.7 1.5 3.3c1 .6 1.5 1.5 1.5 2.5C3 8-.2 9-3.5 9-7 9-9.2 7-9.4 3.8c1.2.9 2.2 1.2 3.4 1.2C-4 5-2 4.2-1.6 2.8-1.7 2-2.5 1.2-2.5 0z" />
        </g>
      </g>
      <path className="la-lens-playful__spot" d="M15.725 7.296h.01" />
      <path className="la-lens-playful__shine" pathLength={1} d="M6 12a6 6 0 0 1 6-6" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default LensPlayfulIcon
