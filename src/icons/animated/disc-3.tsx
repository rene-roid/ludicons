import { useId } from 'react'
import type { SVGProps } from 'react'

export interface Disc3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun up: the disc is flicked, and as it gets going a solid shadow closes in over it from the rim, so that its two
// shine marks turn into bright streaks racing round on black; as it slows, the black draws back out to the rim and
// the marks glide to a stop where they started.
const css = `
.la-disc-3 .la-disc-3__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc-3 .la-disc-3__iris { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc-3 .la-disc-3__fx-disc { opacity: 0; }
.la-disc-3:hover .la-disc-3__spin, .la-disc-3.la-on .la-disc-3__spin { animation: la-disc-3-whirl 1.2s both; }
.la-disc-3:hover .la-disc-3__iris, .la-disc-3.la-on .la-disc-3__iris { animation: la-disc-3-iris 1.2s both; }
.la-disc-3:hover .la-disc-3__fx-disc, .la-disc-3.la-on .la-disc-3__fx-disc { animation: la-disc-3-disc 1.2s both; }
@keyframes la-disc-3-whirl {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(-45deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  96%, 99.9% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-disc-3-iris {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  36%, 64% { transform: scale(0); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-disc-3-disc {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-disc-3 .la-disc-3__spin, .la-disc-3 .la-disc-3__iris, .la-disc-3 .la-disc-3__fx-disc { animation: none !important; } }
`

export function Disc3Icon({ size = 24, animate, className, ...props }: Disc3IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-disc-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-disc-3-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-disc-3__iris" cx="12" cy="12" r="10.2" fill="#000" stroke="none" />
          <circle cx="12" cy="12" r="1" fill="#000" stroke="none" />
          <g className="la-disc-3__spin">
            <path d="M6 12c0-1.7.7-3.2 1.8-4.2" stroke="#000" strokeWidth={2.4} />
            <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" stroke="#000" strokeWidth={2.4} />
          </g>
        </mask>
        <mask id={`la-disc-3-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-disc-3__iris" cx="12" cy="12" r="10.2" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="2" />
      <g mask={`url(#la-disc-3-lit-${uid})`}>
        <g className="la-disc-3__spin">
          <path d="M6 12c0-1.7.7-3.2 1.8-4.2" />
          <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />
        </g>
      </g>
      <g mask={`url(#la-disc-3-dark-${uid})`}>
        <circle className="la-disc-3__fx-disc" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default Disc3Icon
