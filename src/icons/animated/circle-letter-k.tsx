import { type SVGProps, useId } from 'react'

export interface CircleLetterKIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked: ink closes in from the ring over the K, which is pressed in and turns white as the ink passes over it; the
// K stands there on a solid button for a beat, and the button opens up again from the middle.
const css = `
.la-circle-letter-k .la-circle-letter-k__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-letter-k .la-circle-letter-k__fx-ink { opacity: 0; }
.la-circle-letter-k .la-circle-letter-k__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-letter-k:hover .la-circle-letter-k__hole, .la-circle-letter-k.la-on .la-circle-letter-k__hole { animation: la-circle-letter-k-hole 1s both; }
.la-circle-letter-k:hover .la-circle-letter-k__fx-ink, .la-circle-letter-k.la-on .la-circle-letter-k__fx-ink { animation: la-circle-letter-k-ink 1s both; }
.la-circle-letter-k:hover .la-circle-letter-k__letter, .la-circle-letter-k.la-on .la-circle-letter-k__letter { animation: la-circle-letter-k-letter 1s both; }
@keyframes la-circle-letter-k-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  20%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-circle-letter-k-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-k-letter {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: scale(0.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-k .la-circle-letter-k__hole, .la-circle-letter-k .la-circle-letter-k__fx-ink, .la-circle-letter-k .la-circle-letter-k__letter { animation: none !important; } }
`

export function CircleLetterKIcon({ size = 24, animate, className, ...props }: CircleLetterKIconProps) {
  const id = `la-circle-letter-k-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-letter-k${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-circle-letter-k__letter">
              <path d="M9 16V8" />
              <path d="m11 12 4 4" />
              <path d="m15 8-6 6" />
            </g>
          </g>
          <circle className="la-circle-letter-k__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-letter-k__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-letter-k__hole" cx="12" cy="12" r="9.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-circle-letter-k__letter">
          <path d="M9 16V8" />
          <path d="m11 12 4 4" />
          <path d="m15 8-6 6" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-letter-k__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleLetterKIcon
