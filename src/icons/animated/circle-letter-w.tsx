import { type SVGProps, useId } from 'react'

export interface CircleLetterWIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked: ink closes in from the ring over the W, which is pressed in and turns white as the ink passes over it; the
// W stands there on a solid button for a beat, and the button opens up again from the middle.
const css = `
.la-circle-letter-w .la-circle-letter-w__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-letter-w .la-circle-letter-w__fx-ink { opacity: 0; }
.la-circle-letter-w .la-circle-letter-w__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-letter-w:hover .la-circle-letter-w__hole, .la-circle-letter-w.la-on .la-circle-letter-w__hole { animation: la-circle-letter-w-hole 1s both; }
.la-circle-letter-w:hover .la-circle-letter-w__fx-ink, .la-circle-letter-w.la-on .la-circle-letter-w__fx-ink { animation: la-circle-letter-w-ink 1s both; }
.la-circle-letter-w:hover .la-circle-letter-w__letter, .la-circle-letter-w.la-on .la-circle-letter-w__letter { animation: la-circle-letter-w-letter 1s both; }
@keyframes la-circle-letter-w-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  20%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-circle-letter-w-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; }
}
@keyframes la-circle-letter-w-letter {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: scale(0.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-w .la-circle-letter-w__hole, .la-circle-letter-w .la-circle-letter-w__fx-ink, .la-circle-letter-w .la-circle-letter-w__letter { animation: none !important; } }
`

export function CircleLetterWIcon({ size = 24, animate, className, ...props }: CircleLetterWIconProps) {
  const id = `la-circle-letter-w-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-letter-w${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-circle-letter-w__letter">
              <path d="m16 8-1.591 7.598a.497.497 0 0 1-.97.038l-.96-3.276a.5.5 0 0 0-.959 0l-.96 3.276a.496.496 0 0 1-.969-.038L8 8" />
            </g>
          </g>
          <circle className="la-circle-letter-w__hole" cx="12" cy="12" r="9.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-letter-w__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-letter-w__hole" cx="12" cy="12" r="9.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-circle-letter-w__letter">
          <path d="m16 8-1.591 7.598a.497.497 0 0 1-.97.038l-.96-3.276a.5.5 0 0 0-.959 0l-.96 3.276a.496.496 0 0 1-.969-.038L8 8" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-letter-w__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CircleLetterWIcon
