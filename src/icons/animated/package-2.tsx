import { type SVGProps, useId } from 'react'

export interface Package2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed and sealed: the box fills up solid from the floor to the lid, and a white strip of tape is run over
// the top and down the front; it stands ready for a beat and the ink sinks away.
const css = `
.la-package-2 .la-package-2__fx-tape, .la-package-2 .la-package-2__fx-solid { opacity: 0; }
.la-package-2 .la-package-2__fx-level { opacity: 0; transform: translateY(20px); }
.la-package-2:hover .la-package-2__fx-solid, .la-package-2.la-on .la-package-2__fx-solid { animation: la-package-2-solid 0.95s both; }
.la-package-2:hover .la-package-2__fx-level, .la-package-2.la-on .la-package-2__fx-level { animation: la-package-2-level 0.95s both; }
.la-package-2:hover .la-package-2__fx-tape, .la-package-2.la-on .la-package-2__fx-tape { animation: la-package-2-tape 0.95s both; }
@keyframes la-package-2-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; animation-timing-function: steps(1, end); }
  96.84%, 100% { opacity: 0; }
}
@keyframes la-package-2-level {
  0%, 2.11% { opacity: 1; transform: translate(0px, 20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.68%, 73.68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { opacity: 1; transform: translate(0px, 20px); }
}
@keyframes la-package-2-tape {
  0% { opacity: 0; stroke-dasharray: .1 9; animation-timing-function: steps(1, end); }
  34.74% { opacity: 1; stroke-dasharray: .1 9; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  52.63%, 96.84% { opacity: 1; stroke-dasharray: 11.5 9; animation-timing-function: steps(1, end); }
  97.37%, 100% { opacity: 0; stroke-dasharray: 11.5 9; }
}
@media (prefers-reduced-motion: reduce) { .la-package-2 .la-package-2__fx-solid, .la-package-2 .la-package-2__fx-level, .la-package-2 .la-package-2__fx-tape { animation: none !important; } }
`

export function Package2Icon({ size = 24, animate, className, ...props }: Package2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-package-2-ink-${uid}`
  const artId = `la-package-2-art-${uid}`
  const cutId = `la-package-2-cut-${uid}`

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
      className={`la-package-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={inkId}>
          <path className="la-package-2__fx-level" d="M0 2h24v20H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={artId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path className="la-package-2__fx-level" d="M0 2h24v20H0z" fill="#000" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={cutId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path d="M4.4 9h5M14.6 9h5" stroke="#000" strokeWidth={1.7} strokeLinecap="butt" />
          <path className="la-package-2__fx-tape" d="M12 3v11.5" stroke="#000" strokeWidth={3.6} strokeLinecap="butt" />
        </mask>
      </defs>
      <g mask={`url(#${artId})`}>
        <path d="M12 3v6" />
        <path d="M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z" />
        <path d="M3.054 9.013h17.893" />
      </g>
      <g className="la-package-2__fx-solid" clipPath={`url(#${inkId})`}>
        <path className="la-package-2__fx-solid-in" fill="currentColor" mask={`url(#${cutId})`} d="M16.76 3a2 2 0 0 1 1.8 1.1l2.23 4.479a2 2 0 0 1 .21.891V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.472a2 2 0 0 1 .211-.894L5.45 4.1A2 2 0 0 1 7.24 3z" />
      </g>
    </svg>
  )
}

export default Package2Icon
