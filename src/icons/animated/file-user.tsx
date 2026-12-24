import { type SVGProps, useId } from 'react'

export interface FileUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Their profile: the page closes in round the person until it is solid with a light avatar on it, stays lit for a beat and
// opens up again.
const css = `
.la-file-user .la-file-user__fx-solid { opacity: 0; }
.la-file-user .la-file-user__hollow-frame { transform-box: view-box; transform-origin: 12px 13px; }
.la-file-user:hover .la-file-user__fx-solid, .la-file-user.la-on .la-file-user__fx-solid { animation: la-file-user-fx-solid 0.95s both; }
.la-file-user:hover .la-file-user__hollow-frame, .la-file-user.la-on .la-file-user__hollow-frame { animation: la-file-user-hollow-frame 0.95s both; }
.la-file-user:hover .la-file-user__person, .la-file-user.la-on .la-file-user__person { animation: la-file-user-person 0.95s both; }
@keyframes la-file-user-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  99.89% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-user-hollow-frame {
  0% { transform: scale(0.93); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.11%, 57.89% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.89% { transform: scale(0.93); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-file-user-person {
  0%, 24.21% { stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.26%, 56.84% { stroke-width: 1; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  77.89%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-file-user .la-file-user__fx-solid, .la-file-user .la-file-user__hollow-frame, .la-file-user .la-file-user__person { animation: none !important; } }
`

export function FileUserIcon({ size = 24, animate, className, ...props }: FileUserIconProps) {
  const id = `la-file-user-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-file-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-file-user__hollow-frame" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
          </g>
          <circle cx="12" cy="15" r="3" fill="#000" stroke="none" />
          <path d="M8.13 21a4 4 0 0 1 7.74 0z" fill="#000" stroke="none" />
          <path d="M15 3.6V7h3.4z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-user__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-file-user__fx-solid-frame" d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      </g>
      <g className="la-file-user__person">
        <path d="M16 22a4 4 0 0 0-8 0" />
        <circle cx="12" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default FileUserIcon
