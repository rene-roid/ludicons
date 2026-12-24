import { type SVGProps, useId } from 'react'

export interface UserKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Access granted: the key swings level and is pushed into the person, who fills up solid round it as it goes home;
// then the ink drains and the key is drawn out and swings back up.
const css = `
.la-user-key .la-user-key__key { transform-box: view-box; transform-origin: 20px 19px; }
.la-user-key .la-user-key__halo { transform-box: view-box; transform-origin: 20px 19px; }
.la-user-key .la-user-key__fx-solid { opacity: 0; }
.la-user-key .la-user-key__fx-solid-level { transform: translateY(22px); }
.la-user-key:hover .la-user-key__key, .la-user-key.la-on .la-user-key__key { animation: la-user-key-key 1.05s both; }
.la-user-key:hover .la-user-key__halo, .la-user-key.la-on .la-user-key__halo { animation: la-user-key-key 1.05s both; }
.la-user-key:hover .la-user-key__fx-solid, .la-user-key.la-on .la-user-key__fx-solid { animation: la-user-key-fx-solid 1.05s steps(1, end) both; }
.la-user-key:hover .la-user-key__fx-solid-level, .la-user-key.la-on .la-user-key__fx-solid-level { animation: la-user-key-fx-solid-level 1.05s both; }
@keyframes la-user-key-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  9.52% { transform: translateX(1px) rotate(-42deg); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  18.1% { transform: translateX(1px) rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.71%, 65.71% { transform: translateX(-1px) rotate(-90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.33% { transform: translateX(1px) rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  80.95% { transform: translateX(1px) rotate(-42deg); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  92.38%, 100% { transform: none; }
}
@keyframes la-user-key-fx-solid {
  0% { opacity: 0; }
  25.71% { opacity: 1; }
  81.9% { opacity: 0; }
}
@keyframes la-user-key-fx-solid-level {
  0%, 25.71% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  41.9%, 60.95% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-key .la-user-key__key, .la-user-key .la-user-key__halo, .la-user-key .la-user-key__fx-solid, .la-user-key .la-user-key__fx-solid-level { animation: none !important; } }
`

export function UserKeyIcon({ size = 24, animate, className, ...props }: UserKeyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-user-key-level-${uid}`
  const gapId = `la-user-key-gap-${uid}`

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
      className={`la-user-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={levelId}>
          <rect className="la-user-key__fx-solid-level" x="0" y="1" width="24" height="22" />
        </clipPath>
        <mask id={gapId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-user-key__halo" stroke="#000" strokeWidth={4.6}>
            <path d="M20 11v6" />
            <path d="M20 13h2" />
            <circle cx="20" cy="19" r="2" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${gapId})`}>
        <path d="M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578" />
        <circle cx="10" cy="7" r="4" />
        <g className="la-user-key__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
          <path className="la-user-key__fx-solid-body" d="M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2z" />
          <circle className="la-user-key__fx-solid-head" cx="10" cy="7" r="4" />
        </g>
      </g>
      <g className="la-user-key__key">
        <path d="M20 11v6" />
        <path d="M20 13h2" />
        <circle cx="20" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default UserKeyIcon
