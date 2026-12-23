import { type SVGProps, useId } from 'react'

export interface FootballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Penalty: the ball is struck and curls away spinning towards the goal, the keeper guesses wrong and throws himself
// to the other side, and it flies into the top corner; the net bulges, the ball drops to the ground behind him, and
// it is kicked back to you. A mask the size of the ball keeps the goal behind it.
const css = `
.la-football .la-football__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-football .la-football__fx-far { opacity: 0; }
.la-football .la-football__fx-goal { opacity: 0; }
.la-football .la-football__fx-goal-keeper { transform-box: view-box; transform-origin: 11.5px 20px; }
.la-football:hover .la-football__ball, .la-football.la-on .la-football__ball { animation: la-football-fly 1.4s both; }
.la-football:hover .la-football__near, .la-football.la-on .la-football__near { animation: la-football-near 1.4s steps(1, end) both; }
.la-football:hover .la-football__fx-far, .la-football.la-on .la-football__fx-far { animation: la-football-far 1.4s steps(1, end) both; }
.la-football:hover .la-football__fx-goal, .la-football.la-on .la-football__fx-goal { animation: la-football-goal 1.4s steps(1, end) both; }
.la-football:hover .la-football__fx-goal-keeper, .la-football.la-on .la-football__fx-goal-keeper { animation: la-football-dive 1.4s both; }
.la-football:hover .la-football__fx-goal-net, .la-football.la-on .la-football__fx-goal-net { animation: la-football-net 1.4s both; }
@keyframes la-football-fly {
  0% { transform: translate(0px, 0px) scale(1) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.43% { transform: translate(0px, 0.6px) scale(0.95) rotate(-14deg); animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  28.57% { transform: translate(5.6px, -3.6px) scale(0.29) rotate(200deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  40% { transform: translate(5px, 4.6px) scale(0.29) rotate(230deg); animation-timing-function: linear; }
  60.71% { transform: translate(3.6px, 4.6px) scale(0.29) rotate(260deg); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  80.71% { transform: translate(0px, 0px) scale(1.04) rotate(360deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.57% { transform: translate(0px, 0px) scale(1) rotate(360deg); animation-timing-function: steps(1, end); }
  88.64%, 100% { transform: none; }
}
@keyframes la-football-near {
  0% { opacity: 1; }
  20.71% { opacity: 0; }
  68.57% { opacity: 1; }
}
@keyframes la-football-far {
  0% { opacity: 0; }
  20.71% { opacity: 1; }
  68.57% { opacity: 0; }
}
@keyframes la-football-goal {
  0% { opacity: 0; }
  12.14% { opacity: 1; }
  75% { opacity: 0; }
}
@keyframes la-football-dive {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.57% { transform: translate(.4px, 1px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  30.71% { transform: translate(2.4px, -1.8px) rotate(-62deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.29%, 100% { transform: translate(2.7px, -1.2px) rotate(-84deg); }
}
@keyframes la-football-net {
  0%, 26.43% { d: path("M7 6Q7 12 7 20M12 6Q12 11 12 20M17 6Q17 10 17 20M3 10Q15 10 21 10M3 15Q15 15 21 15"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.71% { d: path("M7 6Q7.4 12 7 20M12 6Q13.4 11 12 20M17 6Q18.8 10 17 20M3 10Q15 7.6 21 10M3 15Q15 13.8 21 15"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71%, 100% { d: path("M7 6Q7 12 7 20M12 6Q12 11 12 20M17 6Q17 10 17 20M3 10Q15 10 21 10M3 15Q15 15 21 15"); }
}
@media (prefers-reduced-motion: reduce) { .la-football .la-football__ball, .la-football .la-football__near, .la-football .la-football__fx-far, .la-football .la-football__fx-goal, .la-football .la-football__fx-goal-keeper, .la-football .la-football__fx-goal-net { animation: none !important; } }
`

export function FootballIcon({ size = 24, animate, className, ...props }: FootballIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-football-behind-${uid}`
  const clearId = `la-football-clear-${uid}`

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
      className={`la-football${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <circle className="la-football__ball" cx="12" cy="12" r="12.500" fill="#000" stroke="none" />
        </mask>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g className="la-football__fx-goal-keeper" fill="#000" stroke="#000">
            <circle cx="11.500" cy="10.600" r="2.600" stroke="none" />
            <path strokeWidth={4.600} d="M11.500 14v3M11.500 14.300 8 11.500M11.500 14.300l3.500-2.800M11.500 17l-1.700 2.800M11.500 17l1.700 2.800" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <g className="la-football__fx-goal">
          <path className="la-football__fx-goal-net" mask={`url(#${clearId})`} strokeWidth={1} d="M7 6Q7 12 7 20M12 6Q12 11 12 20M17 6Q17 10 17 20M3 10Q15 10 21 10M3 15Q15 15 21 15" />
          <path className="la-football__fx-goal-posts" d="M2 21V6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v15" />
          <g className="la-football__fx-goal-keeper">
            <circle className="la-football__fx-goal-head" cx="11.5" cy="10.6" r="1.7" fill="currentColor" stroke="none" />
            <path className="la-football__fx-goal-torso" strokeWidth={2.2} d="M11.5 14v3" />
            <path className="la-football__fx-goal-limbs" strokeWidth={1.8} d="M11.5 14.3 8 11.5M11.5 14.3l3.5-2.8M11.5 17l-1.7 2.8M11.5 17l1.7 2.8" />
          </g>
        </g>
      </g>
      <g className="la-football__ball">
        <g className="la-football__near">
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
        <path className="la-football__fx-far" fillRule="evenodd" fill="currentColor" stroke="none" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zM12 7.5l-4.3 3.1 1.6 5.1h5.4l1.6-5.1z" />
      </g>
    </svg>
  )
}

export default FootballIcon
