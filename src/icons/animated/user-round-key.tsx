import { type SVGProps, useId } from 'react'

export interface UserRoundKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Access granted: the key swings level and is pushed into the person, and as it goes home their outline closes in on itself
// into a solid avatar round it; then the key is drawn out and swings back up while the avatar opens again.
const css = `
.la-user-round-key .la-user-round-key__key { transform-box: view-box; transform-origin: 19px 19px; }
.la-user-round-key .la-user-round-key__halo { transform-box: view-box; transform-origin: 19px 19px; }
.la-user-round-key .la-user-round-key__fx-solid { opacity: 0; }
.la-user-round-key .la-user-round-key__hollow-body { transform-box: view-box; transform-origin: 10px 22px; }
.la-user-round-key .la-user-round-key__hollow-head { transform-box: view-box; transform-origin: 10px 8px; }
.la-user-round-key:hover .la-user-round-key__key, .la-user-round-key.la-on .la-user-round-key__key { animation: la-user-round-key-key 1.08s both; }
.la-user-round-key:hover .la-user-round-key__halo, .la-user-round-key.la-on .la-user-round-key__halo { animation: la-user-round-key-key 1.08s both; }
.la-user-round-key:hover .la-user-round-key__fx-solid, .la-user-round-key.la-on .la-user-round-key__fx-solid { animation: la-user-round-key-fx-solid 1.08s both; }
.la-user-round-key:hover .la-user-round-key__hollow-body, .la-user-round-key.la-on .la-user-round-key__hollow-body { animation: la-user-round-key-hollow-body 1.08s both; }
.la-user-round-key:hover .la-user-round-key__hollow-head, .la-user-round-key.la-on .la-user-round-key__hollow-head { animation: la-user-round-key-hollow-head 1.08s both; }
@keyframes la-user-round-key-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.59% { transform: translateX(1px) rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  26.39%, 61.11% { transform: translateX(-1px) rotate(-90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.07% { transform: translateX(1px) rotate(-90deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-user-round-key-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  88.89% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-round-key-hollow-body {
  0%, 25% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.3%, 59.26% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  83.33%, 99.91% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-round-key-hollow-head {
  0%, 30.56% { transform: scale(0.85); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.85%, 64.81% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88.89%, 99.91% { transform: scale(0.85); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-key .la-user-round-key__key, .la-user-round-key .la-user-round-key__halo, .la-user-round-key .la-user-round-key__fx-solid, .la-user-round-key .la-user-round-key__hollow-body, .la-user-round-key .la-user-round-key__hollow-head { animation: none !important; } }
`

export function UserRoundKeyIcon({ size = 24, animate, className, ...props }: UserRoundKeyIconProps) {
  const id = `la-user-round-key-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-round-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user-round-key__hollow-body" d="M2 23v-2a8 8 0 0 1 12.868-6.349L19 17v6z" />
            <circle className="la-user-round-key__hollow-head" cx="10" cy="8" r="5" />
          </g>
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-user-round-key__halo" stroke="#000" strokeWidth={4.6}>
            <path d="M19 11v6" />
            <path d="M19 13h2" />
            <circle cx="19" cy="19" r="2" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-gap)`}>
        <path d="M2 21a8 8 0 0 1 12.868-6.349" />
        <circle cx="10" cy="8" r="5" />
        <g className="la-user-round-key__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
          <path className="la-user-round-key__fx-solid-body" d="M2 22v-1a8 8 0 0 1 16 0v1z" />
          <circle className="la-user-round-key__fx-solid-head" cx="10" cy="8" r="5" />
        </g>
      </g>
      <g className="la-user-round-key__key">
        <path d="M19 11v6" />
        <path d="M19 13h2" />
        <circle cx="19" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default UserRoundKeyIcon
