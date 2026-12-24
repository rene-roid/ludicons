import { type SVGProps, useId } from 'react'

export interface UserRoundExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Needs attention: the ! pulls up and hammers down on its dot twice, and each blow flashes the person solid like an
// alert light; then the ink drains away.
const css = `
.la-user-round-exclamation-point .la-user-round-exclamation-point__fx-solid { opacity: 0; }
.la-user-round-exclamation-point:hover .la-user-round-exclamation-point__stem, .la-user-round-exclamation-point.la-on .la-user-round-exclamation-point__stem { animation: la-user-round-exclamation-point-stem 1s both; }
.la-user-round-exclamation-point:hover .la-user-round-exclamation-point__fx-solid, .la-user-round-exclamation-point.la-on .la-user-round-exclamation-point__fx-solid { animation: la-user-round-exclamation-point-fx-solid 1s steps(1, end) both; }
.la-user-round-exclamation-point:hover .la-user-round-exclamation-point__fx-solid-level, .la-user-round-exclamation-point.la-on .la-user-round-exclamation-point__fx-solid-level { animation: la-user-round-exclamation-point-fx-solid-level 1s both; }
@keyframes la-user-round-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23%, 27% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 54% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-user-round-exclamation-point-fx-solid {
  0% { opacity: 0; }
  23% { opacity: 1; }
  35% { opacity: 0; }
  50% { opacity: 1; }
  93% { opacity: 0; }
}
@keyframes la-user-round-exclamation-point-fx-solid-level {
  0%, 72% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-exclamation-point .la-user-round-exclamation-point__stem, .la-user-round-exclamation-point .la-user-round-exclamation-point__fx-solid, .la-user-round-exclamation-point .la-user-round-exclamation-point__fx-solid-level { animation: none !important; } }
`

export function UserRoundExclamationPointIcon({ size = 24, animate, className, ...props }: UserRoundExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-user-round-exclamation-point-level-${uid}`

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
      className={`la-user-round-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={levelId}>
          <rect className="la-user-round-exclamation-point__fx-solid-level" x="0" y="1" width="24" height="22" />
        </clipPath>
      </defs>
      <path d="M4 21a8 8 0 0 1 11.99-6.934" />
      <path className="la-user-round-exclamation-point__stem" d="M19.99 13v4" />
      <path d="M19.99 21H20" />
      <circle cx="12" cy="8" r="5" />
      <g className="la-user-round-exclamation-point__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
        <path className="la-user-round-exclamation-point__fx-solid-body" d="M4 21a8 8 0 0 1 11.99-6.934V21z" />
        <circle className="la-user-round-exclamation-point__fx-solid-head" cx="12" cy="8" r="5" />
      </g>
    </svg>
  )
}

export default UserRoundExclamationPointIcon
