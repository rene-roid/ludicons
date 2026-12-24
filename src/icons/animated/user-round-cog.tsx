import { type SVGProps, useId } from 'react'

export interface UserRoundCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set up the account: the cog winds back and lets the person down until only the top of the head shows, then turns two hard
// clicks: the first jacks them up to the shoulders, the second all the way back.
const css = `
.la-user-round-cog .la-user-round-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-user-round-cog:hover .la-user-round-cog__cog, .la-user-round-cog.la-on .la-user-round-cog__cog { animation: la-user-round-cog-cog 0.9s both; }
.la-user-round-cog:hover .la-user-round-cog__person, .la-user-round-cog.la-on .la-user-round-cog__person { animation: la-user-round-cog-person 0.9s both; }
@keyframes la-user-round-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 30% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  55%, 63% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-user-round-cog-person {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 30% { transform: translateY(13px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  55%, 63% { transform: translateY(5px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-cog .la-user-round-cog__cog, .la-user-round-cog .la-user-round-cog__person { animation: none !important; } }
`

export function UserRoundCogIcon({ size = 24, animate, className, ...props }: UserRoundCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-round-cog-floor-${uid}`
  const clearId = `la-user-round-cog-clear-${uid}`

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
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="18" cy="18" r="5.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${floorId})`} mask={`url(#${clearId})`}>
        <g className="la-user-round-cog__person">
          <path d="M2 21a8 8 0 0 1 10.434-7.62" />
          <circle cx="10" cy="8" r="5" />
        </g>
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
