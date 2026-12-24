import { type SVGProps, useId } from 'react'

export interface UserCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set up the account: the cog winds back and lets the person down until only the top of the head shows, then turns two hard
// clicks: the first jacks them up to the shoulders, the second all the way back.
const css = `
.la-user-cog .la-user-cog__cog { transform-box: view-box; transform-origin: 18px 15px; }
.la-user-cog:hover .la-user-cog__cog, .la-user-cog.la-on .la-user-cog__cog { animation: la-user-cog-cog 0.9s both; }
.la-user-cog:hover .la-user-cog__person, .la-user-cog.la-on .la-user-cog__person { animation: la-user-cog-person 0.9s both; }
@keyframes la-user-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 30% { transform: rotate(-180deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  55%, 63% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-user-cog-person {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 30% { transform: translateY(13px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  55%, 63% { transform: translateY(5px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-cog .la-user-cog__cog, .la-user-cog .la-user-cog__person { animation: none !important; } }
`

export function UserCogIcon({ size = 24, animate, className, ...props }: UserCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const floorId = `la-user-cog-floor-${uid}`
  const clearId = `la-user-cog-clear-${uid}`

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
      className={`la-user-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={floorId}>
          <rect x="0" y="0" width="24" height="22" />
        </clipPath>
        <mask id={clearId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="18" cy="15" r="5.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${floorId})`} mask={`url(#${clearId})`}>
        <g className="la-user-cog__person">
          <path d="M10 15H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
        </g>
      </g>
      <g className="la-user-cog__cog">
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

export default UserCogIcon
