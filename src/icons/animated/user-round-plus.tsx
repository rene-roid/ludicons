import { type SVGProps, useId } from 'react'

export interface UserRoundPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A friend is added: the plus is pressed in and gone, and a real second person springs up beside the first, exactly
// the pair of the users-round icon; they stand together for a beat, then the friend ducks away and the plus pops back
// out.
const css = `
.la-user-round-plus .la-user-round-plus__sym { transform-box: view-box; transform-origin: 19px 19px; }
.la-user-round-plus .la-user-round-plus__fx-friend { opacity: 0; transform: translateY(21px); }
.la-user-round-plus .la-user-round-plus__fx-side { opacity: 0; }
.la-user-round-plus:hover .la-user-round-plus__sym, .la-user-round-plus.la-on .la-user-round-plus__sym { animation: la-user-round-plus-press 1.15s both; }
.la-user-round-plus:hover .la-user-round-plus__fx-friend, .la-user-round-plus.la-on .la-user-round-plus__fx-friend { animation: la-user-round-plus-spring 1.15s both; }
.la-user-round-plus:hover .la-user-round-plus__person, .la-user-round-plus.la-on .la-user-round-plus__person { animation: la-user-round-plus-greet 1.15s both; }
.la-user-round-plus:hover .la-user-round-plus__fx-side, .la-user-round-plus.la-on .la-user-round-plus__fx-side { animation: la-user-round-plus-side 1.15s both; }
@keyframes la-user-round-plus-press {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { opacity: 1; transform: rotate(-30deg) scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: rotate(90deg) scale(.2); }
  20.09% { opacity: 0; transform: rotate(90deg) scale(.2); }
  80.78% { opacity: 0; transform: rotate(-90deg) scale(.2); }
  80.87% { opacity: 1; transform: rotate(-90deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97.39% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-user-round-plus-spring {
  0% { opacity: 0; transform: translateY(21px); }
  18.17% { opacity: 0; transform: translateY(21px); }
  18.26% { opacity: 1; transform: translateY(21px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  36.52% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.09% { opacity: 1; transform: none; }
  67.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.87% { opacity: 1; transform: translateY(21px); }
  80.96% { opacity: 0; transform: translateY(21px); }
  100% { opacity: 0; transform: translateY(21px); }
}
@keyframes la-user-round-plus-greet {
  0% { transform: none; }
  28.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-round-plus-side {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  17.3% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  17.39% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: ease-out; }
  27.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  69.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  79.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  79.22% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-plus .la-user-round-plus__sym, .la-user-round-plus .la-user-round-plus__fx-friend, .la-user-round-plus .la-user-round-plus__person, .la-user-round-plus .la-user-round-plus__fx-side { animation: none !important; } }
`

export function UserRoundPlusIcon({ size = 24, animate, className, ...props }: UserRoundPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-round-plus-floor-${uid}`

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
      className={`la-user-round-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
      </defs>
      <g className="la-user-round-plus__person">
        <path d="M2 21a8 8 0 0 1 13.292-6" />
        <path className="la-user-round-plus__fx-side" pathLength={1} d="M15.292 15A8 8 0 0 1 18 21" />
        <circle cx="10" cy="8" r="5" />
      </g>
      <g className="la-user-round-plus__sym">
        <path d="M19 16v6" />
        <path d="M22 19h-6" />
      </g>
      <g clipPath={`url(#${floorId})`}>
        <g className="la-user-round-plus__fx-friend">
          <path className="la-user-round-plus__fx-friend-shape" d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
        </g>
      </g>
    </svg>
  )
}

export default UserRoundPlusIcon
