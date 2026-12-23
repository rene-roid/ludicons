import { useId, type SVGProps } from 'react'

export interface CarrotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Crunch, crunch: two bites come off the tip, each one jerking the carrot and flicking its leaves, until half the root
// is gone; then it grows back out to its point. One round bite cuts the root and its edge is drawn with an __fx arc.
const css = `
.la-carrot__carrot, .la-carrot__leaves { transform-box: view-box; transform-origin: 15px 9px; }
.la-carrot__fx-bite { transform-box: view-box; opacity: 0; }
.la-carrot:hover .la-carrot__carrot, .la-carrot.la-on .la-carrot__carrot { animation: la-carrot-jerk 1.2s both; }
.la-carrot:hover .la-carrot__leaves, .la-carrot.la-on .la-carrot__leaves { animation: la-carrot-flick 1.2s both; }
.la-carrot:hover .la-carrot__fx-bite, .la-carrot.la-on .la-carrot__fx-bite { animation: la-carrot-bite 1.2s both, la-carrot-edge 1.2s steps(1, end) both; }
.la-carrot:hover .la-carrot__notch, .la-carrot.la-on .la-carrot__notch { animation: la-carrot-notch 1.2s steps(1, end) both; }
@keyframes la-carrot-bite {
  0%, 13.9% { transform: translate(-6.3px, 6.3px); }
  14%, 35.9% { transform: translate(-1.8px, 1.8px); }
  36%, 56% { transform: translate(1.5px, -1.5px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  94%, 100% { transform: translate(-6.3px, 6.3px); }
}
@keyframes la-carrot-edge {
  0% { opacity: 0; }
  13.9%, 94% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@keyframes la-carrot-notch {
  0% { opacity: 1; }
  36% { opacity: 0; }
  66%, 100% { opacity: 1; }
}
@keyframes la-carrot-jerk {
  0%, 13.9% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18% { transform: translate(-1.2px, 1.2px) rotate(-5deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 35.9% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  40% { transform: translate(-1.6px, 1.6px) rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-carrot-flick {
  0%, 13.9% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  20% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34%, 35.9% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  42% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-carrot .la-carrot__carrot, .la-carrot .la-carrot__leaves, .la-carrot .la-carrot__fx-bite, .la-carrot .la-carrot__notch { animation: none !important; } }
`

export function CarrotIcon({ size = 24, animate, className, ...props }: CarrotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const biteId = `la-carrot-bite-${uid}`
  const rootId = `la-carrot-root-${uid}`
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
      className={`la-carrot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={biteId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-carrot__fx-bite">
            <circle cx="3" cy="21" r="5.5" fill="#000" stroke="none" />
            <path d="m3 21-9 9" stroke="#000" strokeWidth={11} />
          </g>
        </mask>
        <clipPath id={rootId}>
          <path d="M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16z" />
        </clipPath>
      </defs>
      <g className="la-carrot__carrot">
        <g mask={`url(#${biteId})`}>
          <path d="M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16l-3-3" />
          <path className="la-carrot__notch" d="m8 15-2.58-2.58" />
        </g>
        <g clipPath={`url(#${rootId})`}>
          <path className="la-carrot__fx-bite" d="M-.889 17.111A5.5 5.5 0 0 1 6.889 24.889" />
        </g>
        <path className="la-carrot__leaves" d="M15 9q4 4 7 0-3-4-7 0 4-4 0-7-4 3 0 7" />
      </g>
    </svg>
  )
}

export default CarrotIcon
