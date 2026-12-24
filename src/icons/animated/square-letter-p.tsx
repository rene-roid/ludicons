import { type SVGProps, useId } from 'react'

export interface SquareLetterPIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Parking: ink closes in from the frame over the P, which is pressed in and turns white as the ink passes over it;
// the parking sign stands there solid for a beat, and opens up again from the middle.
const css = `
.la-square-letter-p .la-square-letter-p__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-letter-p .la-square-letter-p__fx-ink { opacity: 0; }
.la-square-letter-p .la-square-letter-p__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-letter-p:hover .la-square-letter-p__hole, .la-square-letter-p.la-on .la-square-letter-p__hole { animation: la-square-letter-p-hole 1s both; }
.la-square-letter-p:hover .la-square-letter-p__fx-ink, .la-square-letter-p.la-on .la-square-letter-p__fx-ink { animation: la-square-letter-p-ink 1s both; }
.la-square-letter-p:hover .la-square-letter-p__letter, .la-square-letter-p.la-on .la-square-letter-p__letter { animation: la-square-letter-p-letter 1s both; }
@keyframes la-square-letter-p-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, .8); }
  20%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-square-letter-p-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; }
}
@keyframes la-square-letter-p-letter {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: scale(0.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-p .la-square-letter-p__hole, .la-square-letter-p .la-square-letter-p__fx-ink, .la-square-letter-p .la-square-letter-p__letter { animation: none !important; } }
`

export function SquareLetterPIcon({ size = 24, animate, className, ...props }: SquareLetterPIconProps) {
  const id = `la-square-letter-p-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-letter-p${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <g className="la-square-letter-p__letter">
              <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
            </g>
          </g>
          <rect className="la-square-letter-p__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-square-letter-p__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#000" stroke="none" />
          <rect className="la-square-letter-p__hole" x="3.3" y="3.3" width="17.4" height="17.4" rx="1.7" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-square-letter-p__letter">
          <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-letter-p__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareLetterPIcon
