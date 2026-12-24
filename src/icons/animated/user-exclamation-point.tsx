import { type SVGProps, useId } from 'react'

export interface UserExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Needs attention: the ! pulls up and hammers down on its dot twice, and each blow flashes the person solid like an
// alert light; then the ink drains away.
const css = `
.la-user-exclamation-point .la-user-exclamation-point__fx-solid { opacity: 0; }
.la-user-exclamation-point:hover .la-user-exclamation-point__stem, .la-user-exclamation-point.la-on .la-user-exclamation-point__stem { animation: la-user-exclamation-point-stem 1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__fx-solid, .la-user-exclamation-point.la-on .la-user-exclamation-point__fx-solid { animation: la-user-exclamation-point-fx-solid 1s steps(1, end) both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__fx-solid-level, .la-user-exclamation-point.la-on .la-user-exclamation-point__fx-solid-level { animation: la-user-exclamation-point-fx-solid-level 1s both; }
@keyframes la-user-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23%, 27% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 54% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-user-exclamation-point-fx-solid {
  0% { opacity: 0; }
  23% { opacity: 1; }
  35% { opacity: 0; }
  50% { opacity: 1; }
  93% { opacity: 0; }
}
@keyframes la-user-exclamation-point-fx-solid-level {
  0%, 72% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93%, 100% { transform: translateY(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-user-exclamation-point .la-user-exclamation-point__stem, .la-user-exclamation-point .la-user-exclamation-point__fx-solid, .la-user-exclamation-point .la-user-exclamation-point__fx-solid-level { animation: none !important; } }
`

export function UserExclamationPointIcon({ size = 24, animate, className, ...props }: UserExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-user-exclamation-point-level-${uid}`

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
      className={`la-user-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={levelId}>
          <rect className="la-user-exclamation-point__fx-solid-level" x="0" y="1" width="24" height="22" />
        </clipPath>
      </defs>
      <path d="M15 15H9a4 4 0 0 0-4 4v2" />
      <path className="la-user-exclamation-point__stem" d="M18.988 13v4" />
      <path d="M18.988 21h.01" />
      <circle cx="12" cy="7" r="4" />
      <g className="la-user-exclamation-point__fx-solid" clipPath={`url(#${levelId})`} fill="currentColor">
        <path className="la-user-exclamation-point__fx-solid-body" d="M15 15H9a4 4 0 0 0-4 4v2h10z" />
        <circle className="la-user-exclamation-point__fx-solid-head" cx="12" cy="7" r="4" />
      </g>
    </svg>
  )
}

export default UserExclamationPointIcon
