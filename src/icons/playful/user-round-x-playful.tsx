import type { SVGProps } from 'react'

export interface UserRoundXPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Kicked out: the X winds up, lunges and boots the person, who goes tumbling off into the far distance and vanishes
// with a twinkle; the X has the place to itself for a moment, then they come hurtling back and land in their place.
const css = `
.la-user-round-x-playful .la-user-round-x-playful__x { transform-box: view-box; transform-origin: 19px 19px; }
.la-user-round-x-playful .la-user-round-x-playful__person { transform-box: view-box; transform-origin: 10px 13px; }
.la-user-round-x-playful .la-user-round-x-playful__fx-twinkle { transform-box: view-box; transform-origin: 4px 4.2px; opacity: 0; }
.la-user-round-x-playful:hover .la-user-round-x-playful__x, .la-user-round-x-playful.la-on .la-user-round-x-playful__x { animation: la-user-round-x-playful-kick 1.2s both; }
.la-user-round-x-playful:hover .la-user-round-x-playful__person, .la-user-round-x-playful.la-on .la-user-round-x-playful__person { animation: la-user-round-x-playful-fly 1.2s both; }
.la-user-round-x-playful:hover .la-user-round-x-playful__fx-twinkle, .la-user-round-x-playful.la-on .la-user-round-x-playful__fx-twinkle { animation: la-user-round-x-playful-twinkle 1.2s both; }
@keyframes la-user-round-x-playful-kick {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 20% { transform: translate(.2px, .2px) rotate(24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27%, 31% { transform: translate(-4px, -3px) rotate(-40deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  46%, 80% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86% { transform: translateY(-1.6px); animation-timing-function: ease-in; }
  94%, 100% { transform: none; }
}
@keyframes la-user-round-x-playful-fly {
  0%, 26% { transform: none; stroke-width: 2; opacity: 1; animation-timing-function: cubic-bezier(.2, .4, .6, 1); }
  49% { transform: translate(-6px, -8.8px) rotate(-300deg) scale(.08); stroke-width: 3.6; opacity: 1; animation-timing-function: steps(1, end); }
  49.1%, 66% { transform: translate(-6px, -8.8px) rotate(-60deg) scale(.08); stroke-width: 3.6; opacity: 0; animation-timing-function: steps(1, end); }
  66.1% { transform: translate(-6px, -8.8px) rotate(-60deg) scale(.08); stroke-width: 3.6; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  82% { transform: translateY(.9px); stroke-width: 2; opacity: 1; animation-timing-function: ease-out; }
  94%, 100% { transform: none; stroke-width: 2; opacity: 1; }
}
@keyframes la-user-round-x-playful-twinkle {
  0%, 48% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  48.1% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { opacity: 1; transform: rotate(45deg); animation-timing-function: ease-in; }
  66%, 100% { opacity: 0; transform: rotate(90deg) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-x-playful .la-user-round-x-playful__x, .la-user-round-x-playful .la-user-round-x-playful__person, .la-user-round-x-playful .la-user-round-x-playful__fx-twinkle { animation: none !important; } }
`

export function UserRoundXPlayfulIcon({ size = 24, animate, className, ...props }: UserRoundXPlayfulIconProps) {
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
      className={`la-user-round-x-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-user-round-x-playful__person">
        <path d="M2 21a8 8 0 0 1 11.531-7.18" />
        <circle cx="10" cy="8" r="5" />
      </g>
      <path className="la-user-round-x-playful__fx-twinkle" fill="currentColor" strokeWidth={1} d="M4 0.8000000000000003l.9 2.5 2.5 .9-2.5 .9-.9 2.5-.9-2.5-2.5-.9 2.5-.9z" />
      <g className="la-user-round-x-playful__x">
        <path d="m16.5 16.5 5 5" />
        <path d="m21.5 16.5-5 5" />
      </g>
    </svg>
  )
}

export default UserRoundXPlayfulIcon
