import { useId, type SVGProps } from 'react'

export interface TurtleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Danger! The turtle pulls its head in and the shell drops flat on the ground over its legs. A moment later the head peeks out
// to check, and it stands up again.
const css = `
.la-turtle .la-turtle__fx-turtle { opacity: 0; }
.la-turtle:hover .la-turtle__fx-turtle, .la-turtle.la-on .la-turtle__fx-turtle { animation: la-turtle-fx-turtle 1.3s both; }
.la-turtle:hover .la-turtle__turtle, .la-turtle.la-on .la-turtle__turtle { animation: la-turtle-turtle 1.3s both; }
.la-turtle:hover .la-turtle__fx-turtle-shell, .la-turtle.la-on .la-turtle__fx-turtle-shell { animation: la-turtle-fx-turtle-shell 1.3s both; }
.la-turtle:hover .la-turtle__fx-turtle-head, .la-turtle.la-on .la-turtle__fx-turtle-head { animation: la-turtle-fx-turtle-head 1.3s both; }
.la-turtle:hover .la-turtle__cover, .la-turtle.la-on .la-turtle__cover { animation: la-turtle-cover 1.3s both; }
@keyframes la-turtle-fx-turtle {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-turtle-turtle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 1; }
}
@keyframes la-turtle-fx-turtle-shell {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26%, 68% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-turtle-fx-turtle-head {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17%, 40% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 64% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-turtle-cover {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26%, 68% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-turtle .la-turtle__fx-turtle, .la-turtle .la-turtle__turtle, .la-turtle .la-turtle__fx-turtle-shell, .la-turtle .la-turtle__fx-turtle-head, .la-turtle .la-turtle__cover { animation: none !important; } }
`

export function TurtleIcon({ size = 24, animate, className, ...props }: TurtleIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-turtle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-turtle-legs-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect className="la-turtle__cover" x="-12" y="14" width="48" height="24" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-turtle-dome-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M18 14.9V14a8 8 0 1 0-16 0v.9z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-turtle__turtle">
        <path d="m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4z" />
        <path d="M4.82 7.9 8 10" />
        <path d="M15.18 7.9 12 10" />
        <path d="M16.93 10H20a2 2 0 0 1 0 4H2" />
      </g>
      {/* the same turtle in pieces: the shell slides down over the legs, the head slides into the shell */}
      <g className="la-turtle__fx-turtle">
        <g mask={`url(#la-turtle-legs-${id})`}>
          <path className="la-turtle__fx-turtle-legs" d="M2 14v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3M14 14v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3" />
        </g>
        <g className="la-turtle__fx-turtle-shell">
          <g mask={`url(#la-turtle-dome-${id})`}>
            <path className="la-turtle__fx-turtle-head" d="M16.93 10H20a2 2 0 0 1 0 4H16" />
          </g>
          <path className="la-turtle__fx-turtle-dome" d="M18 14a8 8 0 1 0-16 0zM6 14l2-4h4l2 4M4.82 7.9 8 10M15.18 7.9 12 10" />
        </g>
      </g>
    </svg>
  )
}

export default TurtleIcon
