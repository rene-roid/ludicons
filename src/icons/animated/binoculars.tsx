import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BinocularsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Focusing: the eyepieces are turned in, the lenses fill with dark glass, a glint of light sweeps across them from
// one to the other, and they clear again as the eyepieces come back out.
const css = `
.la-binoculars .la-binoculars__fx-glass, .la-binoculars .la-binoculars__fx-glint { opacity: 0; }
.la-binoculars:hover .la-binoculars__eyepiece, .la-binoculars.la-on .la-binoculars__eyepiece { animation: la-binoculars-eyepiece 1.1s both; }
.la-binoculars:hover .la-binoculars__fx-glass, .la-binoculars.la-on .la-binoculars__fx-glass { animation: la-binoculars-glass 1.1s both; }
.la-binoculars:hover .la-binoculars__fx-glint, .la-binoculars.la-on .la-binoculars__fx-glint { animation: la-binoculars-glint 1.1s both; }
@keyframes la-binoculars-eyepiece {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  20%, 58.18% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  81.82%, 100% { transform: none; }
}
@keyframes la-binoculars-glass {
  0% { opacity: 0; transform: translateY(6.5px); animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; transform: translateY(6.5px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  30%, 63.64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  94.55% { opacity: 1; transform: translateY(6.5px); animation-timing-function: steps(1, end); }
  95%, 100% { opacity: 0; transform: translateY(6.5px); }
}
@keyframes la-binoculars-glint {
  0% { opacity: 0; transform: translateX(-13px); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: translateX(-13px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  65.45% { opacity: 1; transform: translateX(13px); animation-timing-function: steps(1, end); }
  65.91%, 100% { opacity: 0; transform: translateX(13px); }
}
@media (prefers-reduced-motion: reduce) { .la-binoculars .la-binoculars__eyepiece, .la-binoculars .la-binoculars__fx-glass, .la-binoculars .la-binoculars__fx-glint { animation: none !important; } }
`

export function BinocularsIcon({ size = 24, animate, className, ...props }: BinocularsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const topId = `la-binoculars-top-${uid}`
  const barrelsId = `la-binoculars-barrels-${uid}`
  const glintId = `la-binoculars-glint-${uid}`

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
      className={`la-binoculars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={topId}>
          <path d="M0 0h24v7H0z" />
        </clipPath>
        <clipPath id={barrelsId}>
          <path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" />
          <path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" />
        </clipPath>
        <mask id={glintId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-binoculars__fx-glint" stroke="#000" strokeWidth="2.4" d="m9 24 6-10" />
        </mask>
      </defs>
      <path d="M10 10h4" />
      <g clipPath={`url(#${topId})`}>
        <g className="la-binoculars__eyepiece">
          <path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
          <path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3" />
        </g>
      </g>
      <g mask={`url(#${glintId})`}>
        <g clipPath={`url(#${barrelsId})`}>
          <path className="la-binoculars__fx-glass" fill="currentColor" stroke="none" d="M0 16h24v6.5H0z" />
        </g>
      </g>
      <path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" />
      <path d="M22 16H2" />
      <path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" />
    </svg>
  )
}

export default BinocularsIcon
