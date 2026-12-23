import type { SVGProps } from 'react'

export interface UsersCollaborationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Working as a team: one person lights up with an idea and the two swing round each other and trade places, arcs
// and all; now it has rubbed off and both are lit, and they swing on round to their own places.
const css = `
.la-users-collaboration .la-users-collaboration__arcs { transform-box: view-box; transform-origin: 12px 12px; }
.la-users-collaboration .la-users-collaboration__fx-lit1, .la-users-collaboration .la-users-collaboration__fx-lit2 { transform-box: fill-box; transform-origin: center; transform: scale(0); opacity: 0; }
.la-users-collaboration:hover .la-users-collaboration__arcs, .la-users-collaboration.la-on .la-users-collaboration__arcs { animation: la-users-collaboration-turn 1.4s linear both; }
.la-users-collaboration:hover .la-users-collaboration__p1, .la-users-collaboration.la-on .la-users-collaboration__p1 { animation: la-users-collaboration-first 1.4s linear both; }
.la-users-collaboration:hover .la-users-collaboration__p2, .la-users-collaboration.la-on .la-users-collaboration__p2 { animation: la-users-collaboration-second 1.4s linear both; }
.la-users-collaboration:hover .la-users-collaboration__fx-lit1, .la-users-collaboration.la-on .la-users-collaboration__fx-lit1 { animation: la-users-collaboration-lit1 1.4s both; }
.la-users-collaboration:hover .la-users-collaboration__fx-lit2, .la-users-collaboration.la-on .la-users-collaboration__fx-lit2 { animation: la-users-collaboration-lit2 1.4s both; }
@keyframes la-users-collaboration-turn {
  0% { transform: none; }
  10% { transform: none; }
  12.83% { transform: rotate(6.98deg); }
  15.67% { transform: rotate(15.33deg); }
  18.5% { transform: rotate(26.44deg); }
  21.33% { transform: rotate(41.67deg); }
  24.17% { transform: rotate(62.4deg); }
  27% { transform: rotate(90deg); }
  29.83% { transform: rotate(117.6deg); }
  32.67% { transform: rotate(138.33deg); }
  35.5% { transform: rotate(153.56deg); }
  38.33% { transform: rotate(164.67deg); }
  41.17% { transform: rotate(173.02deg); }
  44% { transform: rotate(180deg); }
  54% { transform: rotate(180deg); }
  56.83% { transform: rotate(186.98deg); }
  59.67% { transform: rotate(195.33deg); }
  62.5% { transform: rotate(206.44deg); }
  65.33% { transform: rotate(221.67deg); }
  68.17% { transform: rotate(242.4deg); }
  71% { transform: rotate(270deg); }
  73.83% { transform: rotate(297.6deg); }
  76.67% { transform: rotate(318.33deg); }
  79.5% { transform: rotate(333.56deg); }
  82.33% { transform: rotate(344.67deg); }
  85.17% { transform: rotate(353.02deg); }
  88% { transform: rotate(360deg); }
  88.1%, 100% { transform: none; }
}
@keyframes la-users-collaboration-first {
  0% { transform: none; }
  10% { transform: none; }
  12.83% { transform: translate(0.69px, -0.52px); }
  15.67% { transform: translate(1.65px, -0.88px); }
  18.5% { transform: translate(2.98px, -1.01px); }
  21.33% { transform: translate(4.65px, -0.93px); }
  24.17% { transform: translate(6.88px, -1.01px); }
  27% { transform: translate(10px, 0px); }
  29.83% { transform: translate(11.01px, 3.12px); }
  32.67% { transform: translate(10.93px, 5.35px); }
  35.5% { transform: translate(11.01px, 7.02px); }
  38.33% { transform: translate(10.88px, 8.35px); }
  41.17% { transform: translate(10.52px, 9.31px); }
  44% { transform: translate(10px, 10px); }
  54% { transform: translate(10px, 10px); }
  56.83% { transform: translate(9.31px, 10.52px); }
  59.67% { transform: translate(8.35px, 10.88px); }
  62.5% { transform: translate(7.02px, 11.01px); }
  65.33% { transform: translate(5.35px, 10.93px); }
  68.17% { transform: translate(3.12px, 11.01px); }
  71% { transform: translate(0px, 10px); }
  73.83% { transform: translate(-1.01px, 6.88px); }
  76.67% { transform: translate(-0.93px, 4.65px); }
  79.5% { transform: translate(-1.01px, 2.98px); }
  82.33% { transform: translate(-0.88px, 1.65px); }
  85.17% { transform: translate(-0.52px, 0.69px); }
  88%, 100% { transform: none; }
}
@keyframes la-users-collaboration-second {
  0% { transform: none; }
  10% { transform: none; }
  12.83% { transform: translate(-0.69px, 0.52px); }
  15.67% { transform: translate(-1.65px, 0.88px); }
  18.5% { transform: translate(-2.98px, 1.01px); }
  21.33% { transform: translate(-4.65px, 0.93px); }
  24.17% { transform: translate(-6.88px, 1.01px); }
  27% { transform: translate(-10px, 0px); }
  29.83% { transform: translate(-11.01px, -3.12px); }
  32.67% { transform: translate(-10.93px, -5.35px); }
  35.5% { transform: translate(-11.01px, -7.02px); }
  38.33% { transform: translate(-10.88px, -8.35px); }
  41.17% { transform: translate(-10.52px, -9.31px); }
  44% { transform: translate(-10px, -10px); }
  54% { transform: translate(-10px, -10px); }
  56.83% { transform: translate(-9.31px, -10.52px); }
  59.67% { transform: translate(-8.35px, -10.88px); }
  62.5% { transform: translate(-7.02px, -11.01px); }
  65.33% { transform: translate(-5.35px, -10.93px); }
  68.17% { transform: translate(-3.12px, -11.01px); }
  71% { transform: translate(0px, -10px); }
  73.83% { transform: translate(1.01px, -6.88px); }
  76.67% { transform: translate(0.93px, -4.65px); }
  79.5% { transform: translate(1.01px, -2.98px); }
  82.33% { transform: translate(0.88px, -1.65px); }
  85.17% { transform: translate(0.52px, -0.69px); }
  88%, 100% { transform: none; }
}
@keyframes la-users-collaboration-lit1 {
  0% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 88% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  97%, 100% { transform: scale(0); opacity: 1; }
}
@keyframes la-users-collaboration-lit2 {
  0%, 42% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 88% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  97%, 100% { transform: scale(0); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-users-collaboration .la-users-collaboration__arcs, .la-users-collaboration .la-users-collaboration__p1, .la-users-collaboration .la-users-collaboration__p2, .la-users-collaboration .la-users-collaboration__fx-lit1, .la-users-collaboration .la-users-collaboration__fx-lit2 { animation: none !important; } }
`

export function UsersCollaborationIcon({ size = 24, animate, className, ...props }: UsersCollaborationIconProps) {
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
      className={`la-users-collaboration${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-users-collaboration__arcs">
        <path d="M12.925 3.047a9 9 0 0 1 7.616 6.11" />
        <path d="M3.889 15.9a9 9 0 0 0 5.247 4.632" />
      </g>
      <g className="la-users-collaboration__p1">
        <path d="M3 12a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
        <circle cx="7" cy="4" r="2" />
        <circle className="la-users-collaboration__fx-lit1" cx="7" cy="4" r="2" fill="currentColor" />
      </g>
      <g className="la-users-collaboration__p2">
        <path d="M13 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
        <circle cx="17" cy="14" r="2" />
        <circle className="la-users-collaboration__fx-lit2" cx="17" cy="14" r="2" fill="currentColor" />
      </g>
    </svg>
  )
}

export default UsersCollaborationIcon
