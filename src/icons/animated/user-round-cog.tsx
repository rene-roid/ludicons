import { type SVGProps, useId } from 'react'

export interface UserRoundCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reconfigured: the cog turns, and as it does the head and shoulders square off into a robot with an antenna and two
// eyes; it holds for a moment, and the cog turns back and rounds the person off again.
const css = `
.la-user-round-cog .la-user-round-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-user-round-cog .la-user-round-cog__fx-robot { opacity: 0; }
.la-user-round-cog .la-user-round-cog__fx-robot-eye { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-user-round-cog:hover .la-user-round-cog__cog, .la-user-round-cog.la-on .la-user-round-cog__cog { animation: la-user-round-cog-cog 1.15s both; }
.la-user-round-cog:hover .la-user-round-cog__person, .la-user-round-cog.la-on .la-user-round-cog__person { animation: la-user-round-cog-person 1.15s both; }
.la-user-round-cog:hover .la-user-round-cog__fx-robot, .la-user-round-cog.la-on .la-user-round-cog__fx-robot { animation: la-user-round-cog-fx-robot 1.15s both; }
.la-user-round-cog:hover .la-user-round-cog__fx-robot-head, .la-user-round-cog.la-on .la-user-round-cog__fx-robot-head { animation: la-user-round-cog-fx-robot-head 1.15s both; }
.la-user-round-cog:hover .la-user-round-cog__fx-robot-body, .la-user-round-cog.la-on .la-user-round-cog__fx-robot-body { animation: la-user-round-cog-fx-robot-body 1.15s both; }
.la-user-round-cog:hover .la-user-round-cog__fx-robot-end, .la-user-round-cog.la-on .la-user-round-cog__fx-robot-end { animation: la-user-round-cog-fx-robot-end 1.15s both; }
.la-user-round-cog:hover .la-user-round-cog__fx-robot-antenna, .la-user-round-cog.la-on .la-user-round-cog__fx-robot-antenna { animation: la-user-round-cog-fx-robot-antenna 1.15s both; }
.la-user-round-cog:hover .la-user-round-cog__fx-robot-eye, .la-user-round-cog.la-on .la-user-round-cog__fx-robot-eye { animation: la-user-round-cog-fx-robot-eye 1.15s both; }
@keyframes la-user-round-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.78%, 57.39% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.17%, 100% { transform: none; }
}
@keyframes la-user-round-cog-person {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.48% { opacity: 0; animation-timing-function: steps(1, end); }
  93.91% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-user-round-cog-fx-robot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.48% { opacity: 1; animation-timing-function: steps(1, end); }
  93.91% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-round-cog-fx-robot-head {
  0%, 3.48% { x: 5px; y: 3px; width: 10px; height: 10px; rx: 5px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.04%, 59.13% { x: 5px; y: 5.4px; width: 10px; height: 7.6px; rx: 1.8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.43%, 100% { x: 5px; y: 3px; width: 10px; height: 10px; rx: 5px; }
}
@keyframes la-user-round-cog-fx-robot-body {
  0%, 3.48% { rx: 8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.04%, 59.13% { rx: 1.8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.43%, 100% { rx: 8px; }
}
@keyframes la-user-round-cog-fx-robot-end {
  0%, 3.48% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.04%, 59.13% { transform: translateY(-0.38px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90.43%, 100% { transform: none; }
}
@keyframes la-user-round-cog-fx-robot-antenna {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  21.74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  37.39%, 53.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  68.7% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; animation-timing-function: steps(1, end); }
  68.78%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .99; }
}
@keyframes la-user-round-cog-fx-robot-eye {
  0%, 25.22% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  37.39%, 53.91% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  66.09%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-cog .la-user-round-cog__cog, .la-user-round-cog .la-user-round-cog__person, .la-user-round-cog .la-user-round-cog__fx-robot, .la-user-round-cog .la-user-round-cog__fx-robot-head, .la-user-round-cog .la-user-round-cog__fx-robot-body, .la-user-round-cog .la-user-round-cog__fx-robot-end, .la-user-round-cog .la-user-round-cog__fx-robot-antenna, .la-user-round-cog .la-user-round-cog__fx-robot-eye { animation: none !important; } }
`

export function UserRoundCogIcon({ size = 24, animate, className, ...props }: UserRoundCogIconProps) {
  const id = `la-user-round-cog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-round-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-bust`}>
          <path d="M0 11H12.434V21H0z" />
        </clipPath>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="5.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-user-round-cog__person">
        <path d="M2 21a8 8 0 0 1 10.434-7.62" />
        <circle cx="10" cy="8" r="5" />
      </g>
      <g className="la-user-round-cog__fx-robot">
        <g mask={`url(#${id}-clear)`}>
          <g clipPath={`url(#${id}-bust)`}>
            <rect className="la-user-round-cog__fx-robot-body" x="2" y="13" width="16" height="16" rx="8" />
          </g>
          <path d="M2 21h.01" className="la-user-round-cog__fx-robot-foot" />
          <circle className="la-user-round-cog__fx-robot-end" cx="12.434" cy="13.38" r="1" fill="currentColor" stroke="none" />
        </g>
        <rect className="la-user-round-cog__fx-robot-head" x="5" y="3" width="10" height="10" rx="5" />
        <path className="la-user-round-cog__fx-robot-antenna" pathLength={1} d="M10 5.4V2.3" />
        <circle className="la-user-round-cog__fx-robot-eye" cx="8" cy="9.2" r="1.05" fill="currentColor" stroke="none" />
        <circle className="la-user-round-cog__fx-robot-eye" cx="12" cy="9.2" r="1.05" fill="currentColor" stroke="none" />
      </g>
      <g className="la-user-round-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.228 16.852-.923-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.772 16.852.924-.383" />
        <path d="m20.772 19.148.924.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default UserRoundCogIcon
