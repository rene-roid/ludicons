import { type SVGProps, useId } from 'react'

export interface RotateCcwKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked: a round lock closes up behind the key, white in the dark; it is wound up and turned anticlockwise, a
// quarter and a click, then all the way round with the arrow, and the lock springs open from the keyhole outwards
// and leaves the key free.
const css = `
.la-rotate-ccw-key .la-rotate-ccw-key__bore, .la-rotate-ccw-key .la-rotate-ccw-key__plug { transform: scale(0); }
.la-rotate-ccw-key .la-rotate-ccw-key__fx-lock { opacity: 0; }
.la-rotate-ccw-key .la-rotate-ccw-key__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-key .la-rotate-ccw-key__turn { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-key .la-rotate-ccw-key__plug { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-key .la-rotate-ccw-key__bore { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__fit, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__fit { animation: la-rotate-ccw-key-fit 1.2s both; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__turn, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__turn { animation: la-rotate-ccw-key-turn 1.2s both; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__fx-lock, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__fx-lock { animation: la-rotate-ccw-key-lock 1.2s both; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__plug, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__plug { animation: la-rotate-ccw-key-plug 1.2s both; }
.la-rotate-ccw-key:hover .la-rotate-ccw-key__bore, .la-rotate-ccw-key.la-on .la-rotate-ccw-key__bore { animation: la-rotate-ccw-key-bore 1.2s both; }
@keyframes la-rotate-ccw-key-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 51.67% { transform: scale(.86); animation-timing-function: ease-in-out; }
  71.67%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-key-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16.67% { transform: rotate(25deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  28.33%, 34.17% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  71.67% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  71.83%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-key-lock {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-rotate-ccw-key-plug {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  3.33% { transform: scale(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83%, 91.25% { transform: none; animation-timing-function: steps(1, end); }
  91.67%, 100% { transform: scale(0); }
}
@keyframes la-rotate-ccw-key-bore {
  0%, 73.33% { transform: scale(0); animation-timing-function: steps(1, end); }
  73.42% { transform: scale(.1); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  91.25% { transform: none; animation-timing-function: steps(1, end); }
  91.67%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-ccw-key .la-rotate-ccw-key__fit, .la-rotate-ccw-key .la-rotate-ccw-key__turn, .la-rotate-ccw-key .la-rotate-ccw-key__fx-lock, .la-rotate-ccw-key .la-rotate-ccw-key__plug, .la-rotate-ccw-key .la-rotate-ccw-key__bore { animation: none !important; } }
`

export function RotateCcwKeyIcon({ size = 24, animate, className, ...props }: RotateCcwKeyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const freeId = `la-rotate-ccw-key-free-${uid}`
  const lockId = `la-rotate-ccw-key-lock-${uid}`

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
      className={`la-rotate-ccw-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={freeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-rotate-ccw-key__plug" cx="12" cy="12" r="8.5" fill="#000" stroke="none" />
          <circle className="la-rotate-ccw-key__bore" cx="12" cy="12" r="9" fill="#fff" stroke="none" />
        </mask>
        <mask id={lockId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-rotate-ccw-key__plug" cx="12" cy="12" r="8.5" fill="#fff" stroke="none" />
          <circle className="la-rotate-ccw-key__bore" cx="12" cy="12" r="9" fill="#000" stroke="none" />
          <path stroke="#000" d="M12 7v6M12 9h2M12 13a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
          <path stroke="#000" strokeWidth={4.6} d="M3 3v5h5" />
        </mask>
      </defs>
      <g className="la-rotate-ccw-key__fit">
        <g className="la-rotate-ccw-key__turn">
          <path d="M3 12a9 9 0 1 0 9-9 9.74 9.74 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <g mask={`url(#${freeId})`}>
            <path d="M12 7v6" />
            <path d="M12 9h2" />
            <circle cx="12" cy="15" r="2" />
          </g>
          <circle className="la-rotate-ccw-key__fx-lock" cx="12" cy="12" r="8.5" fill="currentColor" stroke="none" mask={`url(#${lockId})`} />
        </g>
      </g>
    </svg>
  )
}

export default RotateCcwKeyIcon
