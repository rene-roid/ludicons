import { type SVGProps, useId } from 'react'

export interface FootballPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Goal! The ball is struck and flies away spinning into the top corner of the goal, the net bulges, the ball drops to the ground
// and is played back, coming up in front of the goal until it hides it. A mask the size of the ball keeps the goal behind it.
const css = `
.la-football-playful .la-football-playful__fx-goal, .la-football-playful .la-football-playful__fx-far { opacity: 0; }
.la-football-playful .la-football-playful__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-football-playful .la-football-playful__fx-goal { transform-box: view-box; transform-origin: 12px 12px; }
.la-football-playful:hover .la-football-playful__ball, .la-football-playful.la-on .la-football-playful__ball { animation: la-football-playful-ball 1.05s both; }
.la-football-playful:hover .la-football-playful__near, .la-football-playful.la-on .la-football-playful__near { animation: la-football-playful-near 1.05s both; }
.la-football-playful:hover .la-football-playful__fx-far, .la-football-playful.la-on .la-football-playful__fx-far { animation: la-football-playful-far 1.05s both; }
.la-football-playful:hover .la-football-playful__fx-goal, .la-football-playful.la-on .la-football-playful__fx-goal { animation: la-football-playful-goal 1.05s both; }
.la-football-playful:hover .la-football-playful__fx-goal-net, .la-football-playful.la-on .la-football-playful__fx-goal-net { animation: la-football-playful-goal-net 1.05s both; }
.la-football-playful:hover .la-football-playful__fx-goal-hit, .la-football-playful.la-on .la-football-playful__fx-goal-hit { animation: la-football-playful-goal-hit 1.05s both; }
@keyframes la-football-playful-ball {
  0% { transform: translate(0px, 0px) scale(1) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.667% { transform: translate(0px, .6px) scale(.95) rotate(-14deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  32.381% { transform: translate(5.6px, -3.6px) scale(.32) rotate(200deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  43.81% { transform: translate(5px, 4.6px) scale(.32) rotate(230deg); animation-timing-function: linear; }
  57.143% { transform: translate(4.4px, 4.6px) scale(.32) rotate(260deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  90.476% { transform: translate(0px, 0px) scale(1) rotate(360deg); animation-timing-function: steps(1, end); }
  90.571%, 100% { transform: none; }
}
@keyframes la-football-playful-near {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.952% { opacity: 0; animation-timing-function: steps(1, end); }
  65.714%, 100% { opacity: 1; }
}
@keyframes la-football-playful-far {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.952% { opacity: 1; animation-timing-function: steps(1, end); }
  65.714%, 100% { opacity: 0; }
}
@keyframes la-football-playful-goal {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  5.7% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; transform: none; animation-timing-function: linear; }
  57.143% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  80% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-football-playful-goal-net {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  31.429% { opacity: 0; animation-timing-function: steps(1, end); }
  43.81%, 100% { opacity: 1; }
}
@keyframes la-football-playful-goal-hit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.429% { opacity: 1; animation-timing-function: steps(1, end); }
  43.81%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-football-playful .la-football-playful__ball, .la-football-playful .la-football-playful__near, .la-football-playful .la-football-playful__fx-far, .la-football-playful .la-football-playful__fx-goal, .la-football-playful .la-football-playful__fx-goal-net, .la-football-playful .la-football-playful__fx-goal-hit { animation: none !important; } }
`

export function FootballPlayfulIcon({ size = 24, animate, className, ...props }: FootballPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-football-playful-behind-${uid}`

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
      className={`la-football-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-football-playful__ball" cx="12" cy="12" r="12.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <g className="la-football-playful__fx-goal">
          <path className="la-football-playful__fx-goal-net" strokeWidth={1} d="M7 6v14M12 6v14M17 6v14M3 10h18M3 15h18" />
          <path className="la-football-playful__fx-goal-hit" strokeWidth={1} d="M7 6q.8 5 0 14M12 6q2.8 4 0 14M17 6q3.6 3 0 14M3 10q12-4.8 18 0M3 15q12-2.4 18 0" />
          <path className="la-football-playful__fx-goal-p" d="M2 21V6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v15" />
        </g>
      </g>
      <g className="la-football-playful__ball">
        <g className="la-football-playful__near">
          <path d="m12 7.055-4.703 3.417-2.905-.944" />
          <path d="m15.651 21.312 1.051-2.84-1.795-2.471 1.797-5.53L12 7.056V4" />
          <path d="m16.702 18.472 3.026-.122" />
          <path d="m16.704 10.472 2.905-.944.819-2.915" />
          <path d="m19.609 9.528 2.376 1.877" />
          <path d="m3.573 6.612.819 2.916-2.376 1.877" />
          <path d="M7.297 10.472 9.094 16h5.813" />
          <path d="m8.35 21.312-1.052-2.84-3.026-.122" />
          <path d="m9.094 16-1.796 2.472" />
          <path d="M9.48 2.32 12 4l2.52-1.68" />
          <circle cx="12" cy="12" r="10" />
        </g>
        <path className="la-football-playful__fx-far" fillRule="evenodd" fill="currentColor" stroke="none" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zM12 7.5l-4.3 3.1 1.6 5.1h5.4l1.6-5.1z" />
      </g>
    </svg>
  )
}

export default FootballPlayfulIcon
