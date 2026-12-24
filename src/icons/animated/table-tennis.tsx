import { type SVGProps, useId } from 'react'

export interface TableTennisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keepie-uppie: the ball hops up onto the bat and is kept in the air, tock, tock, tock: seen from above, it comes at you
// and drops back, the bat gives under every tap and a ring runs out across the rubber, which is solid for as long as
// the ball is in play. Then it drops back to its corner.
// The bat is cut where the ball covers it; an __fx edge closes the piece Lucide leaves out for the ball.
const css = `
.la-table-tennis .la-table-tennis__ball, .la-table-tennis .la-table-tennis__hole { transform-box: view-box; transform-origin: 18px 18px; }
.la-table-tennis .la-table-tennis__bat { transform-box: view-box; transform-origin: 12px 12px; }
.la-table-tennis .la-table-tennis__fx-edge { opacity: 0; }
.la-table-tennis .la-table-tennis__fx-spread { transform-box: view-box; transform-origin: 12px 10px; transform: scale(0); }
.la-table-tennis .la-table-tennis__fx-ring { opacity: 0; }
.la-table-tennis:hover .la-table-tennis__ball, .la-table-tennis.la-on .la-table-tennis__ball { animation: la-table-tennis-ball 1.2s both; }
.la-table-tennis:hover .la-table-tennis__hole, .la-table-tennis.la-on .la-table-tennis__hole { animation: la-table-tennis-ball 1.2s both; }
.la-table-tennis:hover .la-table-tennis__bat, .la-table-tennis.la-on .la-table-tennis__bat { animation: la-table-tennis-bat 1.2s both; }
.la-table-tennis:hover .la-table-tennis__fx-edge, .la-table-tennis.la-on .la-table-tennis__fx-edge { animation: la-table-tennis-fx-edge 1.2s both; }
.la-table-tennis:hover .la-table-tennis__fx-spread, .la-table-tennis.la-on .la-table-tennis__fx-spread { animation: la-table-tennis-fx-spread 1.2s both; }
.la-table-tennis:hover .la-table-tennis__fx-ring, .la-table-tennis.la-on .la-table-tennis__fx-ring { animation: la-table-tennis-fx-ring 1.2s both; }
@keyframes la-table-tennis-ball {
  0% { transform: none; animation-timing-function: ease-out; }
  10.83% { transform: translate(-1px, -6px) scale(1.2); animation-timing-function: ease-in; }
  22.5% { transform: translate(-6px, -8px) scale(.72); animation-timing-function: ease-out; }
  33.33% { transform: translate(-5.4px, -8px) scale(1.3); animation-timing-function: ease-in; }
  44.17% { transform: translate(-4.6px, -7.6px) scale(.72); animation-timing-function: ease-out; }
  54.17% { transform: translate(-5px, -7.8px) scale(1.2); animation-timing-function: ease-in; }
  64.17% { transform: translate(-5.6px, -7.8px) scale(.72); animation-timing-function: ease-out; }
  75% { transform: translate(-1.6px, -5px) scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-table-tennis-bat {
  0%, 22.08% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: scale(.94); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 43.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { transform: scale(.94); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67%, 63.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { transform: scale(.94); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-table-tennis-fx-edge {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.25% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-table-tennis-fx-spread {
  0%, 22.5% { transform: scale(0); animation-timing-function: ease-out; }
  31.67%, 65.83% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: scale(0); }
}
@keyframes la-table-tennis-fx-ring {
  0%, 23.33% { opacity: 0; r: 3px; animation-timing-function: steps(1, end); }
  23.42% { opacity: 1; r: 3px; animation-timing-function: ease-out; }
  41.67% { opacity: 0; r: 11px; animation-timing-function: steps(1, end); }
  45% { opacity: 1; r: 3px; animation-timing-function: ease-out; }
  62.5% { opacity: 0; r: 11px; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 0; r: 11px; }
}
@media (prefers-reduced-motion: reduce) { .la-table-tennis .la-table-tennis__ball, .la-table-tennis .la-table-tennis__hole, .la-table-tennis .la-table-tennis__bat, .la-table-tennis .la-table-tennis__fx-edge, .la-table-tennis .la-table-tennis__fx-spread, .la-table-tennis .la-table-tennis__fx-ring { animation: none !important; } }
`

export function TableTennisIcon({ size = 24, animate, className, ...props }: TableTennisIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ballOverId = `la-table-tennis-ballOver-${uid}`
  const rubberId = `la-table-tennis-rubber-${uid}`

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
      className={`la-table-tennis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={ballOverId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-table-tennis__hole" cx="18" cy="18" r="4" fill="#000" stroke="none" />
        </mask>
        <mask id={rubberId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <circle className="la-table-tennis__fx-spread" cx="12" cy="10" r="14" fill="#fff" stroke="none" />
          <circle className="la-table-tennis__fx-ring" cx="12.6" cy="10.2" r="3" stroke="#000" strokeWidth="1.2" />
        </mask>
      </defs>
      <g mask={`url(#${ballOverId})`}>
        <g className="la-table-tennis__bat">
          <g mask={`url(#${rubberId})`}>
            <path className="la-table-tennis__fx-spread-rubber" fill="currentColor" stroke="none" d="M20.925 15.271A9 9 0 0 0 6.636 4.636L4.775 6.497Q4 7.3 3.79 7.79L16.21 20.21Q17 19.8 17.503 19.225L19.364 17.364A9 9 0 0 0 20.925 15.271Z" />
          </g>
          <path d="M20.925 15.271A9 9 0 0 0 6.636 4.636L4.775 6.497a6 6 0 0 0 0 8.486l.267.267a.5.5 0 0 1 0 .707l-2.416 2.416a1 1 0 1 0 3.001 3l2.42-2.422a.5.5 0 0 1 .708 0l.267.267a6 6 0 0 0 6.03 1.487" />
          <path d="M3.79 7.79 14 18" />
          <path className="la-table-tennis__fx-edge" d="M15.052 20.705A6 6 0 0 0 17.503 19.225L19.364 17.364A9 9 0 0 0 20.925 15.271M14 18l2.21 2.21" />
        </g>
      </g>
      <circle className="la-table-tennis__ball" cx="18" cy="18" r="4" />
    </svg>
  )
}

export default TableTennisIcon
