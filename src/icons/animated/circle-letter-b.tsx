import { type SVGProps, useId } from 'react'

export interface CircleLetterBIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked: ink closes in from the ring over the B, which is pressed in and turns white as the ink passes over it; the
// B stands there on a solid button for a beat, and the button opens up again from the middle.
const css = `
.la-circle-letter-b .la-circle-letter-b__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-letter-b .la-circle-letter-b__fx-ink { opacity: 0; }
.la-circle-letter-b .la-circle-letter-b__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-letter-b:hover .la-circle-letter-b__hole, .la-circle-letter-b.la-on .la-circle-letter-b__hole { animation: la-circle-letter-b-hole 1s both; }
.la-circle-letter-b:hover .la-circle-letter-b__fx-ink, .la-circle-letter-b.la-on .la-circle-letter-b__fx-ink { animation: la-circle-letter-b-ink 1s both; }
.la-circle-letter-b:hover .la-circle-letter-b__letter, .la-circle-letter-b.la-on .la-circle-letter-b__letter { animation: la-circle-letter-b-letter 1s both; }
@keyframes la-circle-letter-b-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  20%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-circle-letter-b-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-b-letter {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: scale(0.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-b .la-circle-letter-b__hole, .la-circle-letter-b .la-circle-letter-b__fx-ink, .la-circle-letter-b .la-circle-letter-b__letter { animation: none !important; } }
`

export function CircleLetterBIcon({ size = 24, animate, className, ...props }: CircleLetterBIconProps) {
  const id = `la-circle-letter-b-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-letter-b${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-circle-letter-b__letter">
              <path d="M9 12h4.846a2.24 2.24 0 0 1 1.523.586 2 2 0 0 1 .001 2.828 2.24 2.24 0 0 1-1.524.586H9.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H13a2 2 0 0 1 0 4" />
            </g>
          </g>
          <circle className="la-circle-letter-b__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-letter-b__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-letter-b__hole" cx="12" cy="12" r="9.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-circle-letter-b__letter">
          <path d="M9 12h4.846a2.24 2.24 0 0 1 1.523.586 2 2 0 0 1 .001 2.828 2.24 2.24 0 0 1-1.524.586H9.5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5H13a2 2 0 0 1 0 4" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-letter-b__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleLetterBIcon
