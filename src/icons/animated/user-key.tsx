import { type SVGProps, useId } from 'react'

export interface UserKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Access granted: the key swings level and is pushed into the person, and as it goes home their outline closes in on itself
// into a solid avatar round it; then the key is drawn out and swings back up while the avatar opens again.
const css = `
.la-user-key .la-user-key__key { transform-box: view-box; transform-origin: 20px 19px; }
.la-user-key .la-user-key__halo { transform-box: view-box; transform-origin: 20px 19px; }
.la-user-key .la-user-key__fx-solid { opacity: 0; }
.la-user-key .la-user-key__hollow-body { transform-box: view-box; transform-origin: 10px 22px; }
.la-user-key .la-user-key__hollow-head { transform-box: view-box; transform-origin: 10px 7px; }
.la-user-key:hover .la-user-key__key, .la-user-key.la-on .la-user-key__key { animation: la-user-key-key 1.08s both; }
.la-user-key:hover .la-user-key__halo, .la-user-key.la-on .la-user-key__halo { animation: la-user-key-key 1.08s both; }
.la-user-key:hover .la-user-key__fx-solid, .la-user-key.la-on .la-user-key__fx-solid { animation: la-user-key-fx-solid 1.08s both; }
.la-user-key:hover .la-user-key__hollow-body, .la-user-key.la-on .la-user-key__hollow-body { animation: la-user-key-hollow-body 1.08s both; }
.la-user-key:hover .la-user-key__hollow-head, .la-user-key.la-on .la-user-key__hollow-head { animation: la-user-key-hollow-head 1.08s both; }
@keyframes la-user-key-key {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.59% { transform: translateX(1px) rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  26.39%, 61.11% { transform: translateX(-1px) rotate(-90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.07% { transform: translateX(1px) rotate(-90deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-user-key-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  88.89% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-user-key-hollow-body {
  0%, 25% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.3%, 59.26% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  83.33%, 99.91% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-user-key-hollow-head {
  0%, 30.56% { transform: scale(0.81); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.85%, 64.81% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88.89%, 99.91% { transform: scale(0.81); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-key .la-user-key__key, .la-user-key .la-user-key__halo, .la-user-key .la-user-key__fx-solid, .la-user-key .la-user-key__hollow-body, .la-user-key .la-user-key__hollow-head { animation: none !important; } }
`

export function UserKeyIcon({ size = 24, animate, className, ...props }: UserKeyIconProps) {
  const id = `la-user-key-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-user-key__hollow-body" d="M3 23v-4a4 4 0 0 1 4-4h11v8z" />
            <circle className="la-user-key__hollow-head" cx="10" cy="7" r="4" />
          </g>
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-user-key__halo" stroke="#000" strokeWidth={4.6}>
            <path d="M20 11v6" />
            <path d="M20 13h2" />
            <circle cx="20" cy="19" r="2" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-gap)`}>
        <path d="M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578" />
        <circle cx="10" cy="7" r="4" />
        <g className="la-user-key__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
          <path className="la-user-key__fx-solid-body" d="M3 22v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3z" />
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
