import { useId, type SVGProps } from 'react'

export interface SmartphoneUserRoundPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Video call: the screen lights up, a friend pops up on it and waves, and the person in front of the phone hops for joy
// to see them; then the call is over and the screen goes dark.
const css = `
.la-smartphone-user-round-playful .la-smartphone-user-round-playful__fx-call { opacity: 0; }
.la-smartphone-user-round-playful .la-smartphone-user-round-playful__arm { transform-box: view-box; transform-origin: 6.7px 10.7px; }
.la-smartphone-user-round-playful:hover .la-smartphone-user-round-playful__fx-call, .la-smartphone-user-round-playful.la-on .la-smartphone-user-round-playful__fx-call { animation: la-smartphone-user-round-playful-fx-call 1.2s steps(1, end) both; }
.la-smartphone-user-round-playful:hover .la-smartphone-user-round-playful__screen, .la-smartphone-user-round-playful.la-on .la-smartphone-user-round-playful__screen { animation: la-smartphone-user-round-playful-screen 1.2s both; }
.la-smartphone-user-round-playful:hover .la-smartphone-user-round-playful__friend, .la-smartphone-user-round-playful.la-on .la-smartphone-user-round-playful__friend { animation: la-smartphone-user-round-playful-friend 1.2s both; }
.la-smartphone-user-round-playful:hover .la-smartphone-user-round-playful__arm, .la-smartphone-user-round-playful.la-on .la-smartphone-user-round-playful__arm { animation: la-smartphone-user-round-playful-arm 1.2s both; }
.la-smartphone-user-round-playful:hover .la-smartphone-user-round-playful__user, .la-smartphone-user-round-playful.la-on .la-smartphone-user-round-playful__user { animation: la-smartphone-user-round-playful-user 1.2s both; }
.la-smartphone-user-round-playful:hover .la-smartphone-user-round-playful__dot, .la-smartphone-user-round-playful.la-on .la-smartphone-user-round-playful__dot { animation: la-smartphone-user-round-playful-dot 1.2s steps(1, end) both; }
@keyframes la-smartphone-user-round-playful-fx-call {
  0% { opacity: 0; }
  3.33% { opacity: 1; }
  94.17%, 100% { opacity: 0; }
}
@keyframes la-smartphone-user-round-playful-screen {
  0% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  3.33% { transform: translateY(20px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { transform: none; animation-timing-function: steps(1, end); }
  81.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.75% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-smartphone-user-round-playful-friend {
  0% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  15.83% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5%, 100% { transform: none; }
}
@keyframes la-smartphone-user-round-playful-arm {
  0% { transform: rotate(-24deg); animation-timing-function: steps(1, end); }
  25% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.33% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { transform: rotate(-24deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-smartphone-user-round-playful-user {
  0% { transform: none; animation-timing-function: steps(1, end); }
  36.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.33% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.5% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65%, 100% { transform: none; }
}
@keyframes la-smartphone-user-round-playful-dot {
  0% { opacity: 1; }
  5% { opacity: 0; }
  93.33%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-user-round-playful .la-smartphone-user-round-playful__fx-call, .la-smartphone-user-round-playful .la-smartphone-user-round-playful__screen, .la-smartphone-user-round-playful .la-smartphone-user-round-playful__friend, .la-smartphone-user-round-playful .la-smartphone-user-round-playful__arm, .la-smartphone-user-round-playful .la-smartphone-user-round-playful__user, .la-smartphone-user-round-playful .la-smartphone-user-round-playful__dot { animation: none !important; } }
`

export function SmartphoneUserRoundPlayfulIcon({ size = 24, animate, className, ...props }: SmartphoneUserRoundPlayfulIconProps) {
  const id = `la-smartphone-user-round-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-smartphone-user-round-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-friend`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-smartphone-user-round-playful__friend">
            <circle cx="10.6" cy="6.9" r="2.1" fill="#000" stroke="none" />
            <path fill="#000" stroke="none" d="M7.2 13a3.4 3.4 0 0 1 6.8 0z" />
            <path className="la-smartphone-user-round-playful__arm" stroke="#000" strokeWidth={1.5} d="M8.4 12.3 6.7 10.7V7.4" />
          </g>
          <circle cx="9" cy="17.4" r="1.4" fill="#000" stroke="none" />
          <g className="la-smartphone-user-round-playful__user" fill="#000" stroke="#000" strokeWidth={5}>
            <circle cx="17" cy="15" r="3" />
            <path d="M21 22a4 4 0 0 0-8 0z" />
          </g>
        </mask>
        <clipPath id={`${id}-screen`}>
          <path d="M6 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
        </clipPath>
      </defs>
      <g className="la-smartphone-user-round-playful__dot"><path d="M10 18h.01" /></g>
      <path d="M9 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
      <g className="la-smartphone-user-round-playful__fx-call" mask={`url(#${id}-friend)`} fill="currentColor" stroke="none">
        <g clipPath={`url(#${id}-screen)`}><path className="la-smartphone-user-round-playful__fx-call-art la-smartphone-user-round-playful__screen" d="M4 2h12v20H4z" /></g>
      </g>
      <g className="la-smartphone-user-round-playful__user">
        <path d="M21 22a4 4 0 0 0-8 0" />
        <circle cx="17" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default SmartphoneUserRoundPlayfulIcon
