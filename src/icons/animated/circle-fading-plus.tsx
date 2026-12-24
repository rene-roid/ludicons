import { type SVGProps, useId } from 'react'

export interface CircleFadingPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding: the plus is pressed, which sets the progress ring whirling, and while it goes round the ring fills up with
// ink from the bottom like a download, the plus turning white as it goes under. Full: the plus gives a jump, shines,
// and the ink clears from the middle.
const css = `
.la-circle-fading-plus .la-circle-fading-plus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus .la-circle-fading-plus__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus .la-circle-fading-plus__fx-level { opacity: 0; }
.la-circle-fading-plus .la-circle-fading-plus__fx-hole { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-fading-plus:hover .la-circle-fading-plus__sign, .la-circle-fading-plus.la-on .la-circle-fading-plus__sign { animation: la-circle-fading-plus-press 1.35s both; }
.la-circle-fading-plus:hover .la-circle-fading-plus__ring, .la-circle-fading-plus.la-on .la-circle-fading-plus__ring { animation: la-circle-fading-plus-spin 1.35s both; }
.la-circle-fading-plus:hover .la-circle-fading-plus__fx-level, .la-circle-fading-plus.la-on .la-circle-fading-plus__fx-level { animation: la-circle-fading-plus-level 1.35s both, la-circle-fading-plus-level-show 1.35s both; }
.la-circle-fading-plus:hover .la-circle-fading-plus__fx-hole, .la-circle-fading-plus.la-on .la-circle-fading-plus__fx-hole { animation: la-circle-fading-plus-clear 1.35s both; }
@keyframes la-circle-fading-plus-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.67% { transform: scale(0.72); animation-timing-function: linear; }
  9.63% { transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.78% { transform: none; animation-timing-function: linear; }
  57.78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.96% { transform: scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.37% { transform: scale(1.2); animation-timing-function: linear; }
  77.04% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.85%, 100% { transform: none; }
}
@keyframes la-circle-fading-plus-spin {
  0% { transform: none; animation-timing-function: linear; }
  2.22% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  9.63% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  63.7% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  63.78%, 100% { transform: none; }
}
@keyframes la-circle-fading-plus-level {
  0% { transform: translate(0px, 23.5px); animation-timing-function: linear; }
  11.11% { transform: translate(0px, 23.5px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  62.96% { transform: none; animation-timing-function: linear; }
  95.56% { transform: none; animation-timing-function: steps(1, end); }
  95.63%, 100% { transform: translate(0px, 23.5px); }
}
@keyframes la-circle-fading-plus-level-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.37% { opacity: 1; animation-timing-function: steps(1, end); }
  99.93%, 100% { opacity: 0; }
}
@keyframes la-circle-fading-plus-clear {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  77.04% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.19% { transform: none; animation-timing-function: steps(1, end); }
  95.56%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-plus .la-circle-fading-plus__sign, .la-circle-fading-plus .la-circle-fading-plus__ring, .la-circle-fading-plus .la-circle-fading-plus__fx-level, .la-circle-fading-plus .la-circle-fading-plus__fx-hole { animation: none !important; } }
`

export function CircleFadingPlusIcon({ size = 24, animate, className, ...props }: CircleFadingPlusIconProps) {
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
      className={`la-circle-fading-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-circle-fading-plus-dry-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <rect className="la-circle-fading-plus__fx-level" x="0" y="0" width="24" height="24" fill="#000" stroke="none" />
          <circle className="la-circle-fading-plus__fx-hole" cx="12" cy="12" r="11" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-circle-fading-plus-wet-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <circle cx="12" cy="12" r="11" fill="#fff" stroke="none" />
          <circle className="la-circle-fading-plus__fx-hole" cx="12" cy="12" r="11" fill="#000" stroke="none" />
          <g stroke="#000">
            <g className="la-circle-fading-plus__sign">
              <path d="M12 8v8" />
              <path d="M16 12H8" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-circle-fading-plus-dry-${uid})`}>
        <g className="la-circle-fading-plus__sign">
          <path d="M12 8v8" />
          <path d="M16 12H8" />
        </g>
      </g>
      <g mask={`url(#la-circle-fading-plus-wet-${uid})`}>
        <rect className="la-circle-fading-plus__fx-level" x="0" y="0" width="24" height="24" fill="currentColor" stroke="none" />
      </g>
      <g className="la-circle-fading-plus__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
    </svg>
  )
}

export default CircleFadingPlusIcon
