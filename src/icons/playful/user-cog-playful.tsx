import type { SVGProps } from 'react'

export interface UserCogPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reconfigured part by part: the cog cranks round one hard click and the head snaps into a robot head with an
// antenna, a second click squares off the shoulders, the robot blinks, and the cog spins back and puts the person
// right again.
const css = `
.la-user-cog-playful .la-user-cog-playful__cog { transform-box: view-box; transform-origin: 18px 15px; }
.la-user-cog-playful .la-user-cog-playful__fx-bothead { opacity: 0; transform-box: view-box; transform-origin: 9px 8px; }
.la-user-cog-playful .la-user-cog-playful__fx-botbody { opacity: 0; }
.la-user-cog-playful:hover .la-user-cog-playful__cog, .la-user-cog-playful.la-on .la-user-cog-playful__cog { animation: la-user-cog-playful-crank 1.2s both; }
.la-user-cog-playful:hover .la-user-cog-playful__head, .la-user-cog-playful.la-on .la-user-cog-playful__head { animation: la-user-cog-playful-head 1.2s steps(1, end) both; }
.la-user-cog-playful:hover .la-user-cog-playful__body, .la-user-cog-playful.la-on .la-user-cog-playful__body { animation: la-user-cog-playful-body 1.2s steps(1, end) both; }
.la-user-cog-playful:hover .la-user-cog-playful__fx-bothead, .la-user-cog-playful.la-on .la-user-cog-playful__fx-bothead { animation: la-user-cog-playful-bothead 1.2s both; }
.la-user-cog-playful:hover .la-user-cog-playful__fx-botbody, .la-user-cog-playful.la-on .la-user-cog-playful__fx-botbody { animation: la-user-cog-playful-botbody 1.2s steps(1, end) both; }
.la-user-cog-playful:hover .la-user-cog-playful__fx-bothead-eyes, .la-user-cog-playful.la-on .la-user-cog-playful__fx-bothead-eyes { animation: la-user-cog-playful-blink 1.2s steps(1, end) both; }
@keyframes la-user-cog-playful-crank {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.67% { transform: rotate(90deg); }
  27.5% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.67% { transform: rotate(180deg); }
  66.67% { transform: rotate(180deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  91.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-cog-playful-head {
  0% { opacity: 1; }
  15.83% { opacity: 0; }
  75% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-user-cog-playful-body {
  0% { opacity: 1; }
  35.83% { opacity: 0; }
  75% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-user-cog-playful-bothead {
  0% { opacity: 0; transform: scale(.8); }
  15.75% { opacity: 0; transform: scale(.8); }
  15.83% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.17% { opacity: 1; transform: none; }
  74.92% { opacity: 1; transform: none; }
  75% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-user-cog-playful-botbody {
  0% { opacity: 0; }
  35.83% { opacity: 1; }
  75% { opacity: 0; }
}
@keyframes la-user-cog-playful-blink {
  0% { opacity: 1; }
  50% { opacity: 0; }
  57.5% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-user-cog-playful .la-user-cog-playful__cog, .la-user-cog-playful .la-user-cog-playful__head, .la-user-cog-playful .la-user-cog-playful__body, .la-user-cog-playful .la-user-cog-playful__fx-bothead, .la-user-cog-playful .la-user-cog-playful__fx-botbody, .la-user-cog-playful .la-user-cog-playful__fx-bothead-eyes { animation: none !important; } }
`

export function UserCogPlayfulIcon({ size = 24, animate, className, ...props }: UserCogPlayfulIconProps) {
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
      className={`la-user-cog-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-cog-playful__body" d="M10 15H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-cog-playful__head" cx="9" cy="7" r="4" />
      <g className="la-user-cog-playful__fx-bothead">
        <rect className="la-user-cog-playful__fx-bothead-box" x="4.5" y="4.5" width="9" height="7" rx="1" />
        <path className="la-user-cog-playful__fx-bothead-antenna" d="M9 4.5v-3" />
        <path className="la-user-cog-playful__fx-bothead-eyes" d="M7.5 8h.01M10.5 8h.01" />
      </g>
      <path className="la-user-cog-playful__fx-botbody" d="M10 15H3a1 1 0 0 0-1 1v5" />
      <g className="la-user-cog-playful__cog">
        <path d="m14.305 16.53.923-.382" />
        <path d="m15.228 13.852-.923-.383" />
        <path d="m16.852 12.228-.383-.923" />
        <path d="m16.852 17.772-.383.924" />
        <path d="m19.148 12.228.383-.923" />
        <path d="m19.53 18.696-.382-.924" />
        <path d="m20.772 13.852.924-.383" />
        <path d="m20.772 16.148.924.383" />
        <circle cx="18" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default UserCogPlayfulIcon
