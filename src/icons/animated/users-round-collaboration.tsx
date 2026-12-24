import { type SVGProps, useId } from 'react'

export interface UsersRoundCollaborationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Working together: the line at the top runs over to the person on the right, whose outline closes in on itself into a solid
// avatar; the line at the bottom runs back and the person on the left does the same; then both open up again.
const css = `
.la-users-round-collaboration .la-users-round-collaboration__fx-solid { opacity: 0; }
.la-users-round-collaboration .la-users-round-collaboration__hollow-right-body { transform-box: view-box; transform-origin: 17px 23px; }
.la-users-round-collaboration .la-users-round-collaboration__hollow-right-head { transform-box: view-box; transform-origin: 17px 15px; }
.la-users-round-collaboration .la-users-round-collaboration__hollow-left-body { transform-box: view-box; transform-origin: 7px 13px; }
.la-users-round-collaboration .la-users-round-collaboration__hollow-left-head { transform-box: view-box; transform-origin: 7px 5px; }
.la-users-round-collaboration:hover .la-users-round-collaboration__arc-top, .la-users-round-collaboration.la-on .la-users-round-collaboration__arc-top { animation: la-users-round-collaboration-arc-top 1.15s both; }
.la-users-round-collaboration:hover .la-users-round-collaboration__arc-bottom, .la-users-round-collaboration.la-on .la-users-round-collaboration__arc-bottom { animation: la-users-round-collaboration-arc-bottom 1.15s both; }
.la-users-round-collaboration:hover .la-users-round-collaboration__fx-solid, .la-users-round-collaboration.la-on .la-users-round-collaboration__fx-solid { animation: la-users-round-collaboration-fx-solid 1.15s both; }
.la-users-round-collaboration:hover .la-users-round-collaboration__hollow-right-body, .la-users-round-collaboration.la-on .la-users-round-collaboration__hollow-right-body { animation: la-users-round-collaboration-hollow-right-body 1.15s both; }
.la-users-round-collaboration:hover .la-users-round-collaboration__hollow-right-head, .la-users-round-collaboration.la-on .la-users-round-collaboration__hollow-right-head { animation: la-users-round-collaboration-hollow-right-body 1.15s both; }
.la-users-round-collaboration:hover .la-users-round-collaboration__hollow-left-body, .la-users-round-collaboration.la-on .la-users-round-collaboration__hollow-left-body { animation: la-users-round-collaboration-hollow-left-body 1.15s both; }
.la-users-round-collaboration:hover .la-users-round-collaboration__hollow-left-head, .la-users-round-collaboration.la-on .la-users-round-collaboration__hollow-left-head { animation: la-users-round-collaboration-hollow-left-body 1.15s both; }
@keyframes la-users-round-collaboration-arc-top {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.39% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; animation-timing-function: steps(1, end); }
  37.48%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-users-round-collaboration-arc-bottom {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28.7% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.09% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; animation-timing-function: steps(1, end); }
  66.17%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-users-round-collaboration-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.61% { opacity: 1; animation-timing-function: steps(1, end); }
  99.13% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-users-round-collaboration-hollow-right-body {
  0%, 22.61% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.48%, 71.3% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  93.91%, 99.91% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-users-round-collaboration-hollow-left-body {
  0%, 52.17% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  71.3%, 75.65% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.13%, 99.91% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-users-round-collaboration .la-users-round-collaboration__arc-top, .la-users-round-collaboration .la-users-round-collaboration__arc-bottom, .la-users-round-collaboration .la-users-round-collaboration__fx-solid, .la-users-round-collaboration .la-users-round-collaboration__hollow-right-body, .la-users-round-collaboration .la-users-round-collaboration__hollow-right-head, .la-users-round-collaboration .la-users-round-collaboration__hollow-left-body, .la-users-round-collaboration .la-users-round-collaboration__hollow-left-head { animation: none !important; } }
`

export function UsersRoundCollaborationIcon({ size = 24, animate, className, ...props }: UsersRoundCollaborationIconProps) {
  const id = `la-users-round-collaboration-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-users-round-collaboration${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-users-round-collaboration__hollow-right-body" d="M21 24v-2a4 4 0 0 0-8 0v2z" />
            <circle className="la-users-round-collaboration__hollow-right-head" cx="17" cy="15" r="3" />
            <path className="la-users-round-collaboration__hollow-left-body" d="M3 14v-2a4 4 0 0 1 7.963-.543v2.543z" />
            <circle className="la-users-round-collaboration__hollow-left-head" cx="7" cy="5" r="3" />
          </g>
        </mask>
      </defs>
      <path className="la-users-round-collaboration__arc-top" pathLength={1} d="M20.453 8.911a9 9 0 0 0-6.696-5.738" />
      <path className="la-users-round-collaboration__arc-bottom" pathLength={1} d="M3.889 15.9a9 9 0 0 0 5.247 4.632" />
      <path d="M21 22a4 4 0 0 0-8 0" />
      <path d="M3 12a4 4 0 0 1 7.963-.543" />
      <circle cx="17" cy="15" r="3" />
      <circle cx="7" cy="5" r="3" />
      <g className="la-users-round-collaboration__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-users-round-collaboration__fx-solid-right-body" d="M21 23v-1a4 4 0 0 0-8 0v1z" />
        <circle className="la-users-round-collaboration__fx-solid-right-head" cx="17" cy="15" r="3" />
        <path className="la-users-round-collaboration__fx-solid-left-body" d="M3 13v-1a4 4 0 0 1 7.963-.543v1.543z" />
        <circle className="la-users-round-collaboration__fx-solid-left-head" cx="7" cy="5" r="3" />
      </g>
    </svg>
  )
}

export default UsersRoundCollaborationIcon
