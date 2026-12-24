import { type SVGProps, useId } from 'react'

export interface UserRoundExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Startled: the exclamation mark leaps up, and the person ducks into their collar with wide eyes and their hair standing on
// end; as the mark comes down they calm down, the hair settles and they straighten up.
const css = `
.la-user-round-exclamation-point .la-user-round-exclamation-point__fx-hair { transform-box: view-box; transform-origin: 12px 8px; opacity: 0; transform: scale(0.6); }
.la-user-round-exclamation-point .la-user-round-exclamation-point__fx-eye { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-user-round-exclamation-point:hover .la-user-round-exclamation-point__stem, .la-user-round-exclamation-point.la-on .la-user-round-exclamation-point__stem { animation: la-user-round-exclamation-point-stem 1.08s both; }
.la-user-round-exclamation-point:hover .la-user-round-exclamation-point__person, .la-user-round-exclamation-point.la-on .la-user-round-exclamation-point__person { animation: la-user-round-exclamation-point-person 1.08s both; }
.la-user-round-exclamation-point:hover .la-user-round-exclamation-point__fx-hair, .la-user-round-exclamation-point.la-on .la-user-round-exclamation-point__fx-hair { animation: la-user-round-exclamation-point-fx-hair 1.08s both; }
.la-user-round-exclamation-point:hover .la-user-round-exclamation-point__fx-eye, .la-user-round-exclamation-point.la-on .la-user-round-exclamation-point__fx-eye { animation: la-user-round-exclamation-point-fx-eye 1.08s both; }
@keyframes la-user-round-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  8.33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  21.3%, 33.33% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  46.3%, 100% { transform: none; }
}
@keyframes la-user-round-exclamation-point-person {
  0%, 10.19% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  22.22%, 59.26% { transform: translateY(2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.59%, 100% { transform: none; }
}
@keyframes la-user-round-exclamation-point-fx-hair {
  0% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  11.11% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  26.85%, 57.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.89% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  88.98%, 100% { opacity: 0; transform: scale(0.6); }
}
@keyframes la-user-round-exclamation-point-fx-eye {
  0%, 11.11% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  25%, 62.96% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.33%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-exclamation-point .la-user-round-exclamation-point__stem, .la-user-round-exclamation-point .la-user-round-exclamation-point__person, .la-user-round-exclamation-point .la-user-round-exclamation-point__fx-hair, .la-user-round-exclamation-point .la-user-round-exclamation-point__fx-eye { animation: none !important; } }
`

export function UserRoundExclamationPointIcon({ size = 24, animate, className, ...props }: UserRoundExclamationPointIconProps) {
  const id = `la-user-round-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-crown`} maskUnits="userSpaceOnUse" x="0" y="-3" width="24" height="24">
          <rect y="-3" width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="8" r="5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-user-round-exclamation-point__person">
        <path d="M4 21a8 8 0 0 1 11.99-6.934" />
        <circle cx="12" cy="8" r="5" />
        <g mask={`url(#${id}-crown)`}>
          <path className="la-user-round-exclamation-point__fx-hair" d="M8.4 6.25L6.79 5.46L6.06 2.06L9.1 2.98L9.64 -0.79L12 2.2L14.36 -0.79L14.9 2.98L17.94 2.06L17.21 5.46L15.6 6.25z" fill="currentColor" strokeWidth={.6} />
        </g>
        <circle className="la-user-round-exclamation-point__fx-eye" cx="10.35" cy="7.8" r="1.16" fill="currentColor" stroke="none" />
        <circle className="la-user-round-exclamation-point__fx-eye" cx="13.65" cy="7.8" r="1.16" fill="currentColor" stroke="none" />
      </g>
      <path className="la-user-round-exclamation-point__stem" d="M19.99 13v4" />
      <path d="M19.99 21H20" />
    </svg>
  )
}

export default UserRoundExclamationPointIcon
